'use strict';

const http = require('http');
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { URL } = require('url');
const { streamZipArchive } = require('./lib/zip-stream');

const DEFAULT_PORT = 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

function parseArgs(argv) {
  const opts = {
    port: Number(process.env.PORT) || DEFAULT_PORT,
    dir: process.env.SHARE_DIR || path.join(__dirname, 'shared'),
    pin: process.env.SHARE_PASSWORD || process.env.SHARE_PIN || '',
    keepUploads: process.env.KEEP_UPLOADS === '1',
  };

  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if ((arg === '--port' || arg === '-p') && argv[i + 1]) {
      opts.port = Number(argv[++i]) || DEFAULT_PORT;
    } else if ((arg === '--dir' || arg === '-d') && argv[i + 1]) {
      opts.dir = argv[++i];
    } else if ((arg === '--pin' || arg === '--password' || arg === '--pass') && argv[i + 1]) {
      opts.pin = String(argv[++i]);
    } else if (arg === '--keep-uploads') {
      opts.keepUploads = true;
    } else if (!arg.startsWith('-') && !opts.positionalDirUsed) {
      opts.dir = arg;
      opts.positionalDirUsed = true;
    }
  }
  return opts;
}

const config = parseArgs(process.argv);
let sharedRoot = path.resolve(config.dir);
let pinCode = config.pin.trim();
let autoCleanOnExit = !config.keepUploads;
const validTokens = new Set();
const authFailures = new Map();
const uploadOrderMap = new Map();
const sessionUploadedFiles = new Set();
const sessionCreatedDirs = new Set();
let lastUploadOrder = 0;

function trackNewDirectories(targetDir) {
  let cur = path.resolve(targetDir);
  const rootResolved = path.resolve(sharedRoot);
  while (cur !== rootResolved && cur.startsWith(rootResolved + path.sep)) {
    if (!fs.existsSync(cur)) {
      sessionCreatedDirs.add(cur);
    }
    cur = path.dirname(cur);
  }
}

function cleanupSessionUploads() {
  let removedFiles = 0;
  let removedDirs = 0;

  for (const filePath of Array.from(sessionUploadedFiles)) {
    try {
      if (fs.existsSync(filePath)) {
        fs.rmSync(filePath, { force: true });
        removedFiles += 1;
      }
    } catch {
      // Ignore locked or already deleted files
    }
    sessionUploadedFiles.delete(filePath);
  }

  // Clean up temporary resumable upload chunks
  try {
    const resumeDir = path.join(sharedRoot, '.dt-resume');
    if (fs.existsSync(resumeDir)) {
      fs.rmSync(resumeDir, { recursive: true, force: true });
    }
  } catch {}

  // Remove empty directories that were created during this session (deepest first)
  const dirsDesc = Array.from(sessionCreatedDirs).sort((a, b) => b.length - a.length);
  for (const dirPath of dirsDesc) {
    try {
      if (fs.existsSync(dirPath) && fs.readdirSync(dirPath).length === 0) {
        fs.rmdirSync(dirPath);
        removedDirs += 1;
      }
    } catch {
      // Keep non-empty directories intact
    }
    sessionCreatedDirs.delete(dirPath);
  }

  return { removedFiles, removedDirs };
}

function nextUploadOrder() {
  const now = Date.now() * 1000;
  lastUploadOrder = now > lastUploadOrder ? now : lastUploadOrder + 1;
  return lastUploadOrder;
}

function recordUploadOrder(relPath) {
  const clean = sanitizeRelativePath(relPath);
  if (!clean) return;
  const parts = clean.split('/');
  let acc = '';
  for (let i = 0; i < parts.length - 1; i++) {
    acc = acc ? `${acc}/${parts[i]}` : parts[i];
    if (!uploadOrderMap.has(acc)) {
      uploadOrderMap.set(acc, nextUploadOrder());
    }
  }
  uploadOrderMap.set(clean, nextUploadOrder());
}

if (!fs.existsSync(sharedRoot)) {
  fs.mkdirSync(sharedRoot, { recursive: true });
}

// --- Real-time SSE, Connected Devices, Snippets & Telemetry ---
const sseClients = new Set();
const activityLog = [];
const sharedSnippets = [];
const sessionStats = {
  startedAt: Date.now(),
  uploadedBytes: 0,
  downloadedBytes: 0,
  filesTransferred: 0,
};

function getClientMeta(req) {
  const rawIp = req.socket && req.socket.remoteAddress ? req.socket.remoteAddress : 'unknown';
  const ip = rawIp.startsWith('::ffff:') ? rawIp.slice(7) : rawIp;
  const ua = String(req.headers['user-agent'] || '');

  let osName = 'Unknown OS';
  if (/Macintosh|Mac OS X/i.test(ua)) osName = 'macOS';
  else if (/Windows/i.test(ua)) osName = 'Windows';
  else if (/iPhone|iPad|iPod/i.test(ua)) osName = 'iOS';
  else if (/Android/i.test(ua)) osName = 'Android';
  else if (/Linux/i.test(ua)) osName = 'Linux';

  let browser = 'Browser';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) browser = 'Chrome';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';
  else if (/Safari\//i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
  else if (/curl/i.test(ua)) browser = 'curl';

  return {
    ip,
    os: osName,
    browser,
    isHost: isHostAddress(ip),
    label: `${osName} • ${ip === '::1' ? 'localhost' : ip}`,
  };
}

function getConnectedDevicesSnapshot() {
  const byKey = new Map();
  for (const client of sseClients) {
    const key = `${client.meta.ip}|${client.meta.os}|${client.meta.browser}`;
    if (!byKey.has(key)) {
      byKey.set(key, {
        ip: client.meta.ip,
        os: client.meta.os,
        browser: client.meta.browser,
        isHost: client.meta.isHost,
        connectedAt: client.connectedAt,
      });
    }
  }
  return Array.from(byKey.values());
}

function broadcastEvent(eventName, payload) {
  const frame = `event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const client of sseClients) {
    if (!client.res.writableEnded && !client.res.destroyed) {
      client.res.write(frame);
    }
  }
}

function recordActivity(actorMeta, action, target, bytes = 0) {
  const entry = {
    id: crypto.randomBytes(6).toString('hex'),
    time: Date.now(),
    actor: actorMeta.label,
    os: actorMeta.os,
    action,
    target,
    bytes,
  };
  activityLog.unshift(entry);
  if (activityLog.length > 30) activityLog.length = 30;
  broadcastEvent('activity', entry);
  broadcastEvent('stats', sessionStats);
}

// Periodic heartbeat for SSE clients
setInterval(() => {
  for (const client of sseClients) {
    if (!client.res.writableEnded && !client.res.destroyed) {
      client.res.write(': ping\n\n');
    }
  }
}, 20000).unref();

function getLocalIPv4Addresses() {
  const interfaces = os.networkInterfaces();
  const results = [];
  for (const [name, addrs] of Object.entries(interfaces)) {
    if (!addrs) continue;
    for (const addr of addrs) {
      if (addr.family === 'IPv4' && !addr.internal) {
        const lower = name.toLowerCase();
        const isVirtual =
          lower.includes('virtual') ||
          lower.includes('vmware') ||
          lower.includes('vbox') ||
          lower.includes('wsl') ||
          lower.includes('hyper-v') ||
          lower.includes('vethernet') ||
          lower.includes('docker');
        const isWifiOrEth =
          lower.includes('wi-fi') ||
          lower.includes('wifi') ||
          lower.includes('wlan') ||
          lower.includes('en0') ||
          lower.includes('ethernet');
        results.push({
          name,
          address: addr.address,
          priority: isVirtual ? 3 : isWifiOrEth ? 1 : 2,
        });
      }
    }
  }
  results.sort((a, b) => a.priority - b.priority);
  return results;
}

function isHostAddress(ip) {
  const clean = String(ip || '').startsWith('::ffff:') ? String(ip).slice(7) : String(ip || '');
  if (clean === '127.0.0.1' || clean === '::1') return true;
  const interfaces = os.networkInterfaces();
  for (const addrs of Object.values(interfaces)) {
    if (!addrs) continue;
    for (const addr of addrs) {
      if (addr.address === clean) return true;
    }
  }
  return false;
}

function isLocalhostRequest(req) {
  const remote = req.socket && req.socket.remoteAddress ? req.socket.remoteAddress : '';
  return isHostAddress(remote);
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      out[k] = decodeURIComponent(v);
    }
  }
  return out;
}

function verifyPassword(input, expected) {
  if (!expected) return true;
  const a = Buffer.from(String(input || ''), 'utf8');
  const b = Buffer.from(String(expected), 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function isAuthorized(req, urlObj) {
  if (!pinCode) return true;
  if (isLocalhostRequest(req)) return true;
  const cookies = parseCookies(req);
  if (cookies.dt_token && validTokens.has(cookies.dt_token)) return true;
  const headerPin = req.headers['x-password'] || req.headers['x-pin'];
  if (headerPin && verifyPassword(String(headerPin), pinCode)) return true;
  const queryPin = urlObj.searchParams.get('password') || urlObj.searchParams.get('pin');
  if (queryPin && verifyPassword(queryPin, pinCode)) return true;
  return false;
}

function sanitizeRelativePath(relPath) {
  if (!relPath) return '';
  if (relPath.includes('\0')) throw new Error('Invalid path');
  const normalized = String(relPath).replace(/\\/g, '/').replace(/^\/+/, '');
  const parts = normalized.split('/').filter((p) => p.length > 0 && p !== '.');
  for (const part of parts) {
    if (part === '..') throw new Error('Path traversal is not allowed');
  }
  return parts.join('/');
}

function resolveInsideRoot(relPath) {
  const cleanRel = sanitizeRelativePath(relPath);
  const fullPath = path.resolve(sharedRoot, cleanRel);
  const check = path.relative(sharedRoot, fullPath);
  if (check.startsWith('..') || path.isAbsolute(check)) {
    throw new Error('Access denied outside shared folder');
  }
  return { cleanRel, fullPath };
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        req.destroy();
        return reject(new Error('Request body too large'));
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function encodeContentDisposition(filename, inline = false) {
  const asciiFallback = filename.replace(/[^\x20-\x7e]/g, '_').replace(/["\\]/g, '_');
  const utf8Encoded = encodeURIComponent(filename).replace(/['()*!]/g, (c) =>
    '%' + c.charCodeAt(0).toString(16).toUpperCase()
  );
  const disp = inline ? 'inline' : 'attachment';
  return `${disp}; filename="${asciiFallback}"; filename*=UTF-8''${utf8Encoded}`;
}

async function getDiskStats() {
  try {
    if (typeof fsp.statfs === 'function') {
      const st = await fsp.statfs(sharedRoot);
      const bsize = Number(st.bsize || 0);
      return {
        freeBytes: Number(st.bavail || 0) * bsize,
        totalBytes: Number(st.blocks || 0) * bsize,
      };
    }
  } catch {
    // Fallback if statfs is unsupported
  }
  return null;
}

async function collectZipEntries(relPaths) {
  const entries = [];
  let totalBytes = 0;

  async function walk(fullPath, zipPath) {
    const base = path.basename(fullPath);
    if (base === '.dt-resume' || base.startsWith('.dt-uploading-')) return;
    const stat = await fsp.lstat(fullPath);
    if (stat.isSymbolicLink()) return;

    if (stat.isDirectory()) {
      const children = await fsp.readdir(fullPath);
      entries.push({
        zipPath,
        fullPath,
        isDirectory: true,
        size: 0,
        mtime: stat.mtime,
      });
      children.sort((a, b) => a.localeCompare(b));
      for (const child of children) {
        if (child === '.dt-resume' || child.startsWith('.dt-uploading-')) continue;
        await walk(path.join(fullPath, child), `${zipPath}/${child}`);
      }
    } else if (stat.isFile()) {
      totalBytes += stat.size;
      entries.push({
        zipPath,
        fullPath,
        isDirectory: false,
        size: stat.size,
        mtime: stat.mtime,
      });
    }
  }

  for (const rawRel of relPaths) {
    const { cleanRel, fullPath } = resolveInsideRoot(rawRel);
    const stat = await fsp.lstat(fullPath);
    if (stat.isDirectory()) {
      const baseName = cleanRel ? path.basename(fullPath) : path.basename(sharedRoot) || 'shared';
      if (!cleanRel) {
        const children = await fsp.readdir(fullPath);
        children.sort((a, b) => a.localeCompare(b));
        for (const child of children) {
          await walk(path.join(fullPath, child), `${baseName}/${child}`);
        }
      } else {
        await walk(fullPath, baseName);
      }
    } else if (stat.isFile()) {
      await walk(fullPath, path.basename(fullPath));
    }
  }

  return { entries, totalBytes };
}

async function getUniqueFilePath(targetPath) {
  if (!fs.existsSync(targetPath)) return targetPath;
  const dir = path.dirname(targetPath);
  const ext = path.extname(targetPath);
  const base = path.basename(targetPath, ext);
  let counter = 1;
  while (true) {
    const candidate = path.join(dir, `${base} (${counter})${ext}`);
    if (!fs.existsSync(candidate)) return candidate;
    counter++;
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
  '.log': 'text/plain; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.ts': 'text/plain; charset=utf-8',
  '.py': 'text/plain; charset=utf-8',
};

function serveFileWithRange(req, res, fullPath, fileSize, inline, actorMeta, relPath) {
  const fileName = path.basename(fullPath);
  const ext = path.extname(fileName).toLowerCase();
  const contentType = inline
    ? (MIME_TYPES[ext] || 'application/octet-stream')
    : 'application/octet-stream';
  const range = req.headers.range;

  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!match) {
      res.writeHead(416, { 'Content-Range': `bytes */${fileSize}` });
      return res.end();
    }
    const start = match[1] ? Number(match[1]) : 0;
    const end = match[2] ? Math.min(Number(match[2]), fileSize - 1) : fileSize - 1;
    if (start >= fileSize || start > end || start < 0) {
      res.writeHead(416, { 'Content-Range': `bytes */${fileSize}` });
      return res.end();
    }
    const chunkLen = end - start + 1;
    res.writeHead(206, {
      'Content-Type': contentType,
      'Content-Length': chunkLen,
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Disposition': encodeContentDisposition(fileName, inline),
    });
    const rs = fs.createReadStream(fullPath, { start, end, highWaterMark: 256 * 1024 });
    rs.on('data', (c) => {
      sessionStats.downloadedBytes += c.length;
    });
    rs.on('error', () => {
      if (!res.headersSent) res.writeHead(500);
      res.destroy();
    });
    res.on('close', () => rs.destroy());
    rs.pipe(res);
  } else {
    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': fileSize,
      'Accept-Ranges': 'bytes',
      'Content-Disposition': encodeContentDisposition(fileName, inline),
    });
    const rs = fs.createReadStream(fullPath, { highWaterMark: 256 * 1024 });
    rs.on('data', (c) => {
      sessionStats.downloadedBytes += c.length;
    });
    rs.on('end', () => {
      if (!inline) {
        sessionStats.filesTransferred += 1;
        recordActivity(actorMeta, 'downloaded', relPath, fileSize);
      }
    });
    rs.on('error', () => {
      if (!res.headersSent) res.writeHead(500);
      res.destroy();
    });
    res.on('close', () => rs.destroy());
    rs.pipe(res);
  }
}

async function handleRequest(req, res) {
  const hostHeader = req.headers.host || `localhost:${activePort}`;
  const urlObj = new URL(req.url, `http://${hostHeader}`);
  const pathname = urlObj.pathname;
  const actorMeta = getClientMeta(req);

  // Serve UI static files without auth so login screen can render
  if (req.method === 'GET' && !pathname.startsWith('/api/')) {
    const relStatic = pathname === '/' ? 'index.html' : sanitizeRelativePath(pathname);
    const filePath = path.resolve(PUBLIC_DIR, relStatic);
    const check = path.relative(PUBLIC_DIR, filePath);
    if (!check.startsWith('..') && !path.isAbsolute(check) && fs.existsSync(filePath)) {
      const stat = fs.statSync(filePath);
      if (stat.isFile()) {
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
          'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
          'Content-Length': stat.size,
          'Cache-Control': 'no-cache',
        });
        fs.createReadStream(filePath).pipe(res);
        return;
      }
    }
    res.writeHead(404);
    res.end('Not Found');
    return;
  }

  // Public info endpoint
  if (req.method === 'GET' && pathname === '/api/info') {
    const authed = isAuthorized(req, urlObj);
    const isHost = isLocalhostRequest(req);
    const ips = getLocalIPv4Addresses();
    const urls = ips.map((ip) => ({
      name: ip.name,
      address: ip.address,
      url: `http://${ip.address}:${activePort}`,
    }));
    const rawHost = os.hostname().replace(/\.local$/i, '');
    const disk = authed ? await getDiskStats() : undefined;
    sendJson(res, 200, {
      authorized: authed,
      pinRequired: Boolean(pinCode),
      passwordRequired: Boolean(pinCode),
      currentPassword: isHost ? pinCode : undefined,
      isLocalhost: isHost,
      hostName: os.hostname(),
      mdnsUrl: `http://${rawHost}.local:${activePort}`,
      platform: process.platform,
      port: activePort,
      sharedRoot: authed ? sharedRoot : undefined,
      autoCleanOnExit: authed ? autoCleanOnExit : undefined,
      sessionUploadCount: authed ? sessionUploadedFiles.size : undefined,
      disk,
      urls: authed ? urls : undefined,
      stats: authed ? sessionStats : undefined,
      devices: authed ? getConnectedDevicesSnapshot() : undefined,
      activity: authed ? activityLog : undefined,
      snippets: authed ? sharedSnippets : undefined,
    });
    return;
  }

  if (req.method === 'POST' && pathname === '/api/auth') {
    try {
      const clientKey = actorMeta.ip || 'unknown';
      const now = Date.now();
      const failureState = authFailures.get(clientKey);
      if (failureState && failureState.lockedUntil > now) {
        const retryAfter = Math.ceil((failureState.lockedUntil - now) / 1000);
        return sendJson(res, 429, {
          error: `Too many failed attempts. Try again in ${retryAfter}s.`,
          retryAfter,
        });
      }

      const body = await readJsonBody(req);
      const candidate = body.password !== undefined ? body.password : body.pin;
      if (!pinCode || verifyPassword(String(candidate || ''), pinCode)) {
        authFailures.delete(clientKey);
        const token = crypto.randomBytes(24).toString('hex');
        validTokens.add(token);
        if (pinCode && !isLocalhostRequest(req)) {
          recordActivity(actorMeta, 'logged-in', 'Password verified', 0);
        }
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          'Set-Cookie': `dt_token=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax`,
        });
        res.end(JSON.stringify({ ok: true }));
      } else {
        const nextCount = (failureState ? failureState.count : 0) + 1;
        if (nextCount >= 5) {
          authFailures.set(clientKey, { count: 0, lockedUntil: now + 15000 });
        } else {
          authFailures.set(clientKey, { count: nextCount, lockedUntil: 0 });
        }
        sendJson(res, 401, { error: 'Incorrect password' });
      }
    } catch (err) {
      sendJson(res, 400, { error: err.message });
    }
    return;
  }

  if (req.method === 'POST' && pathname === '/api/logout') {
    const cookies = parseCookies(req);
    if (cookies.dt_token) {
      validTokens.delete(cookies.dt_token);
    }
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Set-Cookie': 'dt_token=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax',
    });
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  if (!isAuthorized(req, urlObj)) {
    sendJson(res, 401, { error: 'Password required' });
    return;
  }

  try {
    // Real-time Server-Sent Events stream
    if (req.method === 'GET' && pathname === '/api/events') {
      req.setTimeout(0);
      res.setTimeout(0);
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
      });
      const client = { res, meta: actorMeta, connectedAt: Date.now() };
      sseClients.add(client);

      // Send initial snapshot and notify others
      res.write(`event: devices\ndata: ${JSON.stringify(getConnectedDevicesSnapshot())}\n\n`);
      res.write(`event: stats\ndata: ${JSON.stringify(sessionStats)}\n\n`);
      broadcastEvent('devices', getConnectedDevicesSnapshot());

      req.on('close', () => {
        sseClients.delete(client);
        broadcastEvent('devices', getConnectedDevicesSnapshot());
      });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/list') {
      const reqPath = urlObj.searchParams.get('path') || '';
      const { cleanRel, fullPath } = resolveInsideRoot(reqPath);
      const stat = await fsp.stat(fullPath);
      if (!stat.isDirectory()) {
        return sendJson(res, 400, { error: 'Not a directory' });
      }

      const dirents = await fsp.readdir(fullPath, { withFileTypes: true });
      const items = [];
      let totalFolderSize = 0;
      for (const d of dirents) {
        if (d.name === '.dt-resume' || d.name.startsWith('.dt-uploading-')) continue;
        const childFull = path.join(fullPath, d.name);
        try {
          const st = await fsp.lstat(childFull);
          if (st.isSymbolicLink()) continue;
          const isDir = st.isDirectory();
          const size = isDir ? 0 : st.size;
          totalFolderSize += size;
          const itemRel = cleanRel ? `${cleanRel}/${d.name}` : d.name;
          const fallbackOrder = Math.floor((st.birthtimeMs || st.ctimeMs || st.mtimeMs || 0) * 1000);
          items.push({
            name: d.name,
            path: itemRel,
            isDirectory: isDir,
            size,
            mtime: st.mtimeMs,
            uploadOrder: uploadOrderMap.has(itemRel) ? uploadOrderMap.get(itemRel) : fallbackOrder,
            isSessionUpload: sessionUploadedFiles.has(childFull) || sessionCreatedDirs.has(childFull),
          });
        } catch {
          // Skip unreadable files
        }
      }

      items.sort((a, b) => {
        if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1;
        if (a.uploadOrder !== b.uploadOrder) return a.uploadOrder - b.uploadOrder;
        return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
      });

      return sendJson(res, 200, {
        path: cleanRel,
        rootName: path.basename(sharedRoot) || sharedRoot,
        totalSize: totalFolderSize,
        items,
      });
    }

    if (req.method === 'GET' && (pathname === '/api/download' || pathname === '/api/preview')) {
      req.setTimeout(0);
      res.setTimeout(0);
      const reqPath = urlObj.searchParams.get('path') || '';
      const { cleanRel, fullPath } = resolveInsideRoot(reqPath);
      const stat = await fsp.stat(fullPath);
      if (!stat.isFile()) {
        return sendJson(res, 400, { error: 'Requested item is not a file' });
      }
      const inline = pathname === '/api/preview';
      serveFileWithRange(req, res, fullPath, stat.size, inline, actorMeta, cleanRel);
      return;
    }

    if ((req.method === 'GET' || req.method === 'POST') && pathname === '/api/download-zip') {
      req.setTimeout(0);
      res.setTimeout(0);

      let paths = [];
      let zipName = 'download.zip';

      if (req.method === 'GET') {
        const singlePath = urlObj.searchParams.get('path');
        const multi = urlObj.searchParams.getAll('paths');
        if (multi.length > 0) {
          paths = multi;
        } else if (singlePath !== null) {
          paths = [singlePath];
        } else {
          paths = [''];
        }
        const customName = urlObj.searchParams.get('name');
        if (customName) {
          zipName = customName.endsWith('.zip') ? customName : `${customName}.zip`;
        } else if (paths.length === 1) {
          const base = paths[0] ? path.basename(paths[0]) : path.basename(sharedRoot) || 'shared';
          zipName = `${base}.zip`;
        }
      } else {
        const body = await readJsonBody(req);
        paths = Array.isArray(body.paths) ? body.paths : [];
        if (body.name) {
          zipName = body.name.endsWith('.zip') ? body.name : `${body.name}.zip`;
        }
      }

      if (paths.length === 0) {
        return sendJson(res, 400, { error: 'No paths specified' });
      }

      const { entries, totalBytes } = await collectZipEntries(paths);
      const ac = new AbortController();
      res.on('close', () => {
        if (!res.writableEnded) ac.abort();
      });

      res.writeHead(200, {
        'Content-Type': 'application/zip',
        'Content-Disposition': encodeContentDisposition(zipName),
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });

      await streamZipArchive(entries, res, ac.signal);
      if (!res.writableEnded) res.end();

      const fileCount = entries.filter((e) => !e.isDirectory).length;
      sessionStats.downloadedBytes += totalBytes;
      sessionStats.filesTransferred += Math.max(1, fileCount);
      recordActivity(actorMeta, 'downloaded-zip', zipName, totalBytes);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/upload') {
      req.setTimeout(0);
      res.setTimeout(0);

      const rawTargetDir = req.headers['x-target-dir']
        ? decodeURIComponent(String(req.headers['x-target-dir']))
        : '';
      const rawRelPath = req.headers['x-relative-path']
        ? decodeURIComponent(String(req.headers['x-relative-path']))
        : '';
      const conflictMode = String(req.headers['x-conflict'] || 'rename');
      const mtimeHeader = Number(req.headers['x-mtime'] || 0);

      if (!rawRelPath) {
        return sendJson(res, 400, { error: 'Missing X-Relative-Path header' });
      }

      const combinedRel = rawTargetDir
        ? `${sanitizeRelativePath(rawTargetDir)}/${sanitizeRelativePath(rawRelPath)}`
        : sanitizeRelativePath(rawRelPath);

      const { fullPath } = resolveInsideRoot(combinedRel);
      const parentDir = path.dirname(fullPath);
      trackNewDirectories(parentDir);
      await fsp.mkdir(parentDir, { recursive: true });

      let finalPath = fullPath;
      if (fs.existsSync(fullPath)) {
        if (conflictMode === 'skip') {
          req.resume();
          return sendJson(res, 200, { ok: true, skipped: true, path: combinedRel });
        } else if (conflictMode === 'rename') {
          finalPath = await getUniqueFilePath(fullPath);
        }
      }

      const tempName = `.dt-uploading-${crypto.randomBytes(8).toString('hex')}.part`;
      const tempPath = path.join(parentDir, tempName);
      let writtenBytes = 0;

      await new Promise((resolve, reject) => {
        const ws = fs.createWriteStream(tempPath, { highWaterMark: 256 * 1024 });
        let cleaned = false;

        const cleanupTemp = () => {
          if (cleaned) return;
          cleaned = true;
          fs.unlink(tempPath, () => {});
        };

        req.on('data', (chunk) => {
          writtenBytes += chunk.length;
        });

        req.on('aborted', () => {
          ws.destroy();
          cleanupTemp();
          reject(new Error('Upload aborted by client'));
        });

        req.on('error', (err) => {
          ws.destroy();
          cleanupTemp();
          reject(err);
        });

        ws.on('error', (err) => {
          cleanupTemp();
          reject(err);
        });

        ws.on('finish', resolve);
        req.pipe(ws);
      });

      await fsp.rename(tempPath, finalPath);
      if (mtimeHeader > 0 && Number.isFinite(mtimeHeader)) {
        const dt = new Date(mtimeHeader);
        await fsp.utimes(finalPath, dt, dt).catch(() => {});
      }

      const savedRel = path.relative(sharedRoot, finalPath).replace(/\\/g, '/');
      sessionUploadedFiles.add(finalPath);
      recordUploadOrder(savedRel);
      sessionStats.uploadedBytes += writtenBytes;
      sessionStats.filesTransferred += 1;
      recordActivity(actorMeta, 'uploaded', savedRel, writtenBytes);
      broadcastEvent('fs-change', { action: 'upload', dir: sanitizeRelativePath(rawTargetDir) });
      broadcastEvent('settings', {
        sharedRoot,
        pinRequired: Boolean(pinCode),
        passwordRequired: Boolean(pinCode),
        autoCleanOnExit,
        sessionUploadCount: sessionUploadedFiles.size,
      });

      return sendJson(res, 200, { ok: true, path: savedRel });
    }

    if (req.method === 'GET' && pathname === '/api/upload-status') {
      const id = String(urlObj.searchParams.get('id') || '');
      if (!/^[a-f0-9]{16,64}$/i.test(id)) {
        return sendJson(res, 400, { error: 'Invalid upload ID' });
      }
      const partPath = path.join(sharedRoot, '.dt-resume', `${id}.part`);
      try {
        const st = await fsp.stat(partPath);
        return sendJson(res, 200, { exists: true, offset: st.size });
      } catch {
        return sendJson(res, 200, { exists: false, offset: 0 });
      }
    }

    if (req.method === 'POST' && pathname === '/api/upload-chunk') {
      req.setTimeout(0);
      res.setTimeout(0);

      const id = String(req.headers['x-upload-id'] || '');
      if (!/^[a-f0-9]{16,64}$/i.test(id)) {
        return sendJson(res, 400, { error: 'Invalid X-Upload-Id header' });
      }
      const offset = Number(req.headers['x-offset'] || 0);
      const totalSize = Number(req.headers['x-total-size'] || 0);
      const rawTargetDir = req.headers['x-target-dir']
        ? decodeURIComponent(String(req.headers['x-target-dir']))
        : '';
      const rawRelPath = req.headers['x-relative-path']
        ? decodeURIComponent(String(req.headers['x-relative-path']))
        : '';
      const conflictMode = String(req.headers['x-conflict'] || 'rename');
      const mtimeHeader = Number(req.headers['x-mtime'] || 0);

      if (!rawRelPath || !Number.isFinite(offset) || offset < 0 || !Number.isFinite(totalSize) || totalSize < 0) {
        return sendJson(res, 400, { error: 'Invalid chunk upload headers' });
      }

      const combinedRel = rawTargetDir
        ? `${sanitizeRelativePath(rawTargetDir)}/${sanitizeRelativePath(rawRelPath)}`
        : sanitizeRelativePath(rawRelPath);

      const { fullPath } = resolveInsideRoot(combinedRel);
      const resumeDir = path.join(sharedRoot, '.dt-resume');
      await fsp.mkdir(resumeDir, { recursive: true });
      const partPath = path.join(resumeDir, `${id}.part`);

      let currentOffset = 0;
      if (fs.existsSync(partPath)) {
        currentOffset = (await fsp.stat(partPath)).size;
      }

      if (offset !== currentOffset) {
        req.resume();
        return sendJson(res, 409, { error: 'Offset mismatch', expectedOffset: currentOffset });
      }

      if (fs.existsSync(fullPath) && conflictMode === 'skip') {
        req.resume();
        await fsp.rm(partPath, { force: true }).catch(() => {});
        return sendJson(res, 200, { ok: true, completed: true, skipped: true, path: combinedRel });
      }

      let chunkWritten = 0;
      await new Promise((resolve, reject) => {
        const ws = fs.createWriteStream(partPath, {
          flags: offset === 0 ? 'w' : 'a',
          highWaterMark: 256 * 1024,
        });
        req.on('data', (chunk) => {
          chunkWritten += chunk.length;
        });
        req.on('aborted', () => {
          ws.destroy();
          reject(new Error('Chunk upload aborted'));
        });
        req.on('error', (err) => {
          ws.destroy();
          reject(err);
        });
        ws.on('error', reject);
        ws.on('finish', resolve);
        req.pipe(ws);
      });

      const newOffset = currentOffset + chunkWritten;
      sessionStats.uploadedBytes += chunkWritten;

      if (newOffset >= totalSize) {
        const parentDir = path.dirname(fullPath);
        trackNewDirectories(parentDir);
        await fsp.mkdir(parentDir, { recursive: true });
        let finalPath = fullPath;
        if (fs.existsSync(fullPath) && conflictMode === 'rename') {
          finalPath = await getUniqueFilePath(fullPath);
        }
        await fsp.rename(partPath, finalPath);
        if (mtimeHeader > 0 && Number.isFinite(mtimeHeader)) {
          const dt = new Date(mtimeHeader);
          await fsp.utimes(finalPath, dt, dt).catch(() => {});
        }
        const savedRel = path.relative(sharedRoot, finalPath).replace(/\\/g, '/');
        sessionUploadedFiles.add(finalPath);
        recordUploadOrder(savedRel);
        sessionStats.filesTransferred += 1;
        recordActivity(actorMeta, 'uploaded', savedRel, totalSize);
        broadcastEvent('fs-change', { action: 'upload', dir: sanitizeRelativePath(rawTargetDir) });
        broadcastEvent('settings', {
          sharedRoot,
          pinRequired: Boolean(pinCode),
          passwordRequired: Boolean(pinCode),
          autoCleanOnExit,
          sessionUploadCount: sessionUploadedFiles.size,
        });
        return sendJson(res, 200, { ok: true, completed: true, offset: newOffset, path: savedRel });
      }

      broadcastEvent('stats', sessionStats);
      return sendJson(res, 200, { ok: true, completed: false, offset: newOffset });
    }

    if (req.method === 'GET' && pathname === '/api/hash') {
      req.setTimeout(0);
      res.setTimeout(0);
      const reqPath = urlObj.searchParams.get('path') || '';
      const { cleanRel, fullPath } = resolveInsideRoot(reqPath);
      const stat = await fsp.stat(fullPath);
      if (!stat.isFile()) {
        return sendJson(res, 400, { error: 'Hash is only supported for files' });
      }
      const hash = crypto.createHash('sha256');
      await new Promise((resolve, reject) => {
        const rs = fs.createReadStream(fullPath, { highWaterMark: 256 * 1024 });
        rs.on('data', (chunk) => hash.update(chunk));
        rs.on('end', resolve);
        rs.on('error', reject);
      });
      return sendJson(res, 200, {
        path: cleanRel,
        size: stat.size,
        sha256: hash.digest('hex'),
      });
    }

    if (req.method === 'POST' && pathname === '/api/move') {
      const body = await readJsonBody(req);
      const paths = Array.isArray(body.paths) ? body.paths : [];
      const destDirRaw = String(body.destDir || '');
      if (paths.length === 0) {
        return sendJson(res, 400, { error: 'No paths provided' });
      }
      const { cleanRel: destCleanRel, fullPath: destDirFull } = resolveInsideRoot(destDirRaw);
      const destStat = await fsp.stat(destDirFull);
      if (!destStat.isDirectory()) {
        return sendJson(res, 400, { error: 'Destination is not a directory' });
      }

      for (const p of paths) {
        const { cleanRel, fullPath } = resolveInsideRoot(p);
        if (!cleanRel) {
          return sendJson(res, 403, { error: 'Cannot move root shared folder' });
        }
        const itemName = path.basename(fullPath);
        const targetFull = path.join(destDirFull, itemName);
        if (targetFull === fullPath) continue;
        // Prevent moving a folder into itself or its descendant
        const relToSrc = path.relative(fullPath, destDirFull);
        if (relToSrc === '' || (!relToSrc.startsWith('..') && !path.isAbsolute(relToSrc))) {
          return sendJson(res, 400, { error: 'Cannot move a folder into itself' });
        }
        if (fs.existsSync(targetFull)) {
          return sendJson(res, 409, { error: `Item "${itemName}" already exists in destination` });
        }
        await fsp.rename(fullPath, targetFull);
        if (sessionUploadedFiles.has(fullPath)) {
          sessionUploadedFiles.delete(fullPath);
          sessionUploadedFiles.add(targetFull);
        }
        if (sessionCreatedDirs.has(fullPath)) {
          sessionCreatedDirs.delete(fullPath);
          sessionCreatedDirs.add(targetFull);
        }
        const destRel = destCleanRel ? `${destCleanRel}/${itemName}` : itemName;
        if (uploadOrderMap.has(cleanRel)) {
          uploadOrderMap.set(destRel, uploadOrderMap.get(cleanRel));
          uploadOrderMap.delete(cleanRel);
        }
      }
      recordActivity(actorMeta, 'moved', `${paths.length} item(s) -> /${destCleanRel}`, 0);
      broadcastEvent('fs-change', { action: 'move' });
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'POST' && pathname === '/api/mkdir') {
      const body = await readJsonBody(req);
      const parent = body.parent || '';
      const name = String(body.name || '').trim();
      if (!name || name.includes('/') || name.includes('\\') || name === '.' || name === '..') {
        return sendJson(res, 400, { error: 'Invalid folder name' });
      }
      const rel = parent ? `${parent}/${name}` : name;
      const { cleanRel, fullPath } = resolveInsideRoot(rel);
      trackNewDirectories(fullPath);
      await fsp.mkdir(fullPath, { recursive: true });
      recordUploadOrder(cleanRel);
      recordActivity(actorMeta, 'mkdir', cleanRel, 0);
      broadcastEvent('fs-change', { action: 'mkdir', dir: sanitizeRelativePath(parent) });
      return sendJson(res, 200, { ok: true, path: cleanRel });
    }

    if (req.method === 'POST' && pathname === '/api/rename') {
      const body = await readJsonBody(req);
      const srcPath = String(body.path || '');
      const newName = String(body.newName || '').trim();
      if (!newName || newName.includes('/') || newName.includes('\\') || newName === '.' || newName === '..') {
        return sendJson(res, 400, { error: 'Invalid new name' });
      }
      const { cleanRel, fullPath } = resolveInsideRoot(srcPath);
      if (!cleanRel) {
        return sendJson(res, 403, { error: 'Cannot rename root shared folder' });
      }
      const parentRel = path.posix.dirname(cleanRel) === '.' ? '' : path.posix.dirname(cleanRel);
      const destRel = parentRel ? `${parentRel}/${newName}` : newName;
      const { fullPath: destFullPath } = resolveInsideRoot(destRel);
      if (fs.existsSync(destFullPath) && destFullPath.toLowerCase() !== fullPath.toLowerCase()) {
        return sendJson(res, 409, { error: 'An item with that name already exists' });
      }
      await fsp.rename(fullPath, destFullPath);
      if (sessionUploadedFiles.has(fullPath)) {
        sessionUploadedFiles.delete(fullPath);
        sessionUploadedFiles.add(destFullPath);
      }
      if (sessionCreatedDirs.has(fullPath)) {
        sessionCreatedDirs.delete(fullPath);
        sessionCreatedDirs.add(destFullPath);
      }
      if (uploadOrderMap.has(cleanRel)) {
        uploadOrderMap.set(destRel, uploadOrderMap.get(cleanRel));
        uploadOrderMap.delete(cleanRel);
      }
      recordActivity(actorMeta, 'renamed', `${cleanRel} -> ${newName}`, 0);
      broadcastEvent('fs-change', { action: 'rename', dir: parentRel });
      return sendJson(res, 200, { ok: true, path: destRel });
    }

    if (req.method === 'POST' && pathname === '/api/delete') {
      const body = await readJsonBody(req);
      const paths = Array.isArray(body.paths) ? body.paths : [];
      if (paths.length === 0) {
        return sendJson(res, 400, { error: 'No paths provided' });
      }
      for (const p of paths) {
        const { cleanRel, fullPath } = resolveInsideRoot(p);
        if (!cleanRel) {
          return sendJson(res, 403, { error: 'Cannot delete root shared folder' });
        }
        await fsp.rm(fullPath, { recursive: true, force: true });
        sessionUploadedFiles.delete(fullPath);
        sessionCreatedDirs.delete(fullPath);
      }
      recordActivity(actorMeta, 'deleted', `${paths.length} item(s)`, 0);
      broadcastEvent('fs-change', { action: 'delete' });
      broadcastEvent('settings', {
        sharedRoot,
        pinRequired: Boolean(pinCode),
        passwordRequired: Boolean(pinCode),
        autoCleanOnExit,
        sessionUploadCount: sessionUploadedFiles.size,
      });
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'POST' && pathname === '/api/snippet') {
      const body = await readJsonBody(req);
      const text = String(body.text || '').trim();
      if (!text) {
        return sendJson(res, 400, { error: 'Text cannot be empty' });
      }
      const snippet = {
        id: crypto.randomBytes(6).toString('hex'),
        text: text.slice(0, 10000),
        author: actorMeta.label,
        os: actorMeta.os,
        time: Date.now(),
      };
      sharedSnippets.unshift(snippet);
      if (sharedSnippets.length > 30) sharedSnippets.length = 30;
      broadcastEvent('snippets', sharedSnippets);
      recordActivity(actorMeta, 'shared-note', text.slice(0, 40), Buffer.byteLength(text));
      return sendJson(res, 200, { ok: true, snippet });
    }

    if (req.method === 'POST' && pathname === '/api/snippet/delete') {
      const body = await readJsonBody(req);
      const id = String(body.id || '');
      const idx = sharedSnippets.findIndex((s) => s.id === id);
      if (idx !== -1) {
        sharedSnippets.splice(idx, 1);
        broadcastEvent('snippets', sharedSnippets);
      }
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'POST' && pathname === '/api/set-root') {
      if (!isLocalhostRequest(req)) {
        return sendJson(res, 403, { error: 'Only the host laptop can change the shared folder' });
      }
      const body = await readJsonBody(req);
      const nextDir = String(body.dir || '').trim();
      if (!nextDir) {
        return sendJson(res, 400, { error: 'Folder path is required' });
      }
      const resolved = path.resolve(nextDir);
      const stat = await fsp.stat(resolved);
      if (!stat.isDirectory()) {
        return sendJson(res, 400, { error: 'Path is not a directory' });
      }
      sharedRoot = resolved;
      recordActivity(actorMeta, 'changed-root', sharedRoot, 0);
      broadcastEvent('settings', {
        sharedRoot,
        pinRequired: Boolean(pinCode),
        passwordRequired: Boolean(pinCode),
      });
      broadcastEvent('fs-change', { action: 'root' });
      return sendJson(res, 200, { ok: true, sharedRoot });
    }

    if (req.method === 'POST' && (pathname === '/api/pin' || pathname === '/api/password')) {
      const isHost = isLocalhostRequest(req);
      if (!isHost && pinCode) {
        return sendJson(res, 403, { error: 'Only the host laptop can change an existing password' });
      }
      const body = await readJsonBody(req);
      const nextPwd = body.password !== undefined ? body.password : body.pin;
      const trimmedPwd = String(nextPwd || '').trim();
      if (!isHost && !trimmedPwd) {
        return sendJson(res, 400, { error: 'Password cannot be empty' });
      }
      pinCode = trimmedPwd;
      validTokens.clear();
      authFailures.clear();

      // If a non-host device just set the initial password, keep that device signed in
      const callerCookies = parseCookies(req);
      let issuedCookieHeader = null;
      let callerToken = null;
      if (!isHost && pinCode) {
        callerToken = crypto.randomBytes(24).toString('hex');
        validTokens.add(callerToken);
        issuedCookieHeader = `dt_token=${encodeURIComponent(callerToken)}; Path=/; HttpOnly; SameSite=Lax`;
      }

      const settingsPayload = {
        sharedRoot,
        pinRequired: Boolean(pinCode),
        passwordRequired: Boolean(pinCode),
      };
      for (const client of Array.from(sseClients)) {
        if (client.res.writableEnded || client.res.destroyed) continue;
        const sameNonHostCaller = !isHost && client.meta.ip === actorMeta.ip && client.meta.browser === actorMeta.browser;
        if (!client.meta.isHost && pinCode && !sameNonHostCaller) {
          client.res.write(`event: auth-required\ndata: ${JSON.stringify({ reason: 'password-changed' })}\n\n`);
          client.res.end();
          sseClients.delete(client);
        } else {
          const payload = client.meta.isHost
            ? { ...settingsPayload, currentPassword: pinCode }
            : settingsPayload;
          client.res.write(`event: settings\ndata: ${JSON.stringify(payload)}\n\n`);
        }
      }

      if (pinCode) {
        recordActivity(actorMeta, 'password-set', 'Access lock enabled', 0);
      } else {
        recordActivity(actorMeta, 'password-cleared', 'Open LAN access', 0);
      }

      const responseBody = JSON.stringify({
        ok: true,
        pinRequired: Boolean(pinCode),
        passwordRequired: Boolean(pinCode),
        currentPassword: isHost ? pinCode : undefined,
      });
      const headers = {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(responseBody),
        'Cache-Control': 'no-store',
      };
      if (issuedCookieHeader) {
        headers['Set-Cookie'] = issuedCookieHeader;
      }
      res.writeHead(200, headers);
      res.end(responseBody);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/auto-clean') {
      if (!isLocalhostRequest(req)) {
        return sendJson(res, 403, { error: 'Only the host laptop can change auto-clean settings' });
      }
      const body = await readJsonBody(req);
      autoCleanOnExit = Boolean(body.enabled);
      broadcastEvent('settings', {
        sharedRoot,
        pinRequired: Boolean(pinCode),
        passwordRequired: Boolean(pinCode),
        autoCleanOnExit,
        sessionUploadCount: sessionUploadedFiles.size,
      });
      return sendJson(res, 200, { ok: true, autoCleanOnExit, sessionUploadCount: sessionUploadedFiles.size });
    }

    if (req.method === 'POST' && pathname === '/api/clear-uploads') {
      if (!isLocalhostRequest(req)) {
        return sendJson(res, 403, { error: 'Only the host laptop can clear session uploads' });
      }
      const result = cleanupSessionUploads();
      recordActivity(actorMeta, 'cleared-uploads', `${result.removedFiles} file(s) removed`, 0);
      broadcastEvent('fs-change', { action: 'clear-uploads' });
      broadcastEvent('settings', {
        sharedRoot,
        pinRequired: Boolean(pinCode),
        passwordRequired: Boolean(pinCode),
        autoCleanOnExit,
        sessionUploadCount: sessionUploadedFiles.size,
      });
      return sendJson(res, 200, { ok: true, ...result, sessionUploadCount: sessionUploadedFiles.size });
    }

    if (req.method === 'POST' && pathname === '/api/shutdown') {
      if (!isLocalhostRequest(req)) {
        return sendJson(res, 403, { error: 'Only the host laptop can stop the server' });
      }
      const result = autoCleanOnExit ? cleanupSessionUploads() : { removedFiles: 0, removedDirs: 0 };
      broadcastEvent('server-stopping', { removedFiles: result.removedFiles });
      sendJson(res, 200, { ok: true, ...result });
      setTimeout(() => handleShutdown('API'), 150);
      return;
    }

    sendJson(res, 404, { error: 'API endpoint not found' });
  } catch (err) {
    if (!res.headersSent) {
      sendJson(res, 500, { error: err.message || 'Server error' });
    } else if (!res.writableEnded) {
      res.destroy();
    }
  }
}

let activePort = config.port;
const server = http.createServer(handleRequest);
server.requestTimeout = 0;
server.headersTimeout = 60000;
server.keepAliveTimeout = 60000;

function startServer(portToTry, retriesLeft = 10) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && retriesLeft > 0) {
      startServer(portToTry + 1, retriesLeft - 1);
    } else {
      console.error('Failed to start server:', err.message);
      process.exit(1);
    }
  });

  server.listen(portToTry, '0.0.0.0', () => {
    activePort = portToTry;
    const ips = getLocalIPv4Addresses();
    console.log('\n======================================================');
    console.log('  LocalShare Wi-Fi — Zero-Data Folder Transfer Server!');
    console.log('======================================================');
    console.log(`  Shared Folder : ${sharedRoot}`);
    console.log(`  Password Lock : ${pinCode ? 'YES' : 'No (Set from Host UI)'}`);
    console.log(`  Exit AutoClean: ${autoCleanOnExit ? 'YES (Session uploads cleaned on exit; downloads kept)' : 'No'}`);
    console.log(`  This Laptop   : http://localhost:${activePort}`);
    if (ips.length > 0) {
      console.log('\n  Open one of these URLs on your other laptop (Mac/Windows):');
      for (const ip of ips) {
        console.log(`   -> http://${ip.address}:${activePort}   (${ip.name})`);
      }
    } else {
      console.log('\n  No active Wi-Fi/LAN IPv4 found. Connect to Wi-Fi and refresh.');
    }
    console.log('\n  Press Ctrl+C to stop the server.');
    console.log('======================================================\n');
  });
}

let shuttingDown = false;
function handleShutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  if (autoCleanOnExit && signal !== 'API') {
    const { removedFiles } = cleanupSessionUploads();
    if (removedFiles > 0) {
      console.log(`\n[Cleanup] Removed ${removedFiles} session upload(s). Pre-existing & downloaded files kept intact.`);
    }
  }
  for (const client of sseClients) {
    try {
      client.res.end();
    } catch {}
  }
  sseClients.clear();
  try {
    server.close(() => process.exit(0));
  } catch {
    process.exit(0);
  }
  setTimeout(() => process.exit(0), 600).unref();
}

process.on('SIGINT', () => handleShutdown('SIGINT'));
process.on('SIGTERM', () => handleShutdown('SIGTERM'));
process.on('SIGHUP', () => handleShutdown('SIGHUP'));

startServer(activePort);
