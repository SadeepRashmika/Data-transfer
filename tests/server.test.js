'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const http = require('node:http');
const { spawn, execFileSync } = require('node:child_process');

const qr = require('../public/qr.js');

const PROJECT_DIR = path.resolve(__dirname, '..');

function startTestServer(shareDir, port) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      process.execPath,
      [path.join(PROJECT_DIR, 'server.js'), '--port', String(port), '--dir', shareDir],
      { cwd: PROJECT_DIR, stdio: ['ignore', 'pipe', 'pipe'] }
    );
    let output = '';
    const timer = setTimeout(() => reject(new Error('Server start timeout:\n' + output)), 8000);
    proc.stdout.on('data', (d) => {
      output += d.toString();
      if (output.includes('Press Ctrl+C to stop the server')) {
        clearTimeout(timer);
        resolve(proc);
      }
    });
    proc.stderr.on('data', (d) => {
      output += d.toString();
    });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Server exited early (${code}):\n${output}`));
    });
  });
}

function testSSE(baseUrl) {
  return new Promise((resolve, reject) => {
    const req = http.get(`${baseUrl}/api/events`, (res) => {
      assert.equal(res.statusCode, 200);
      assert(res.headers['content-type'].includes('text/event-stream'));
      let buf = '';
      res.on('data', (chunk) => {
        buf += chunk.toString();
        if (buf.includes('event: devices') && buf.includes('event: stats')) {
          req.destroy();
          resolve();
        }
      });
    });
    req.on('error', (err) => {
      if (err.code !== 'ECONNRESET') reject(err);
    });
    setTimeout(() => {
      req.destroy();
      reject(new Error('SSE timeout'));
    }, 4000);
  });
}

test('QR code generator produces valid matrix and SVG', () => {
  const shortMat = qr.generateMatrix('HELLO');
  assert.equal(shortMat.version, 1);
  assert.equal(shortMat.size, 21);
  // Top-left finder corners and dark module check
  assert.equal(shortMat.modules[0][0], 1);
  assert.equal(shortMat.modules[1][1], 0);
  assert.equal(shortMat.modules[3][3], 1);
  assert.equal(shortMat.modules[shortMat.size - 8][8], 1);
  // Timing pattern at row 6
  assert.equal(shortMat.modules[6][8], 1);
  assert.equal(shortMat.modules[6][9], 0);

  const urlSvg = qr.renderSvg('http://192.168.1.15:3000', 128);
  assert(urlSvg.startsWith('<svg '));
  assert(urlSvg.includes('<path d="'));
});

test('LocalShare Studio end-to-end API, resumable chunks, hash, move, and ZIP streaming', async () => {
  const testRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'localshare-e2e-'));
  const shareDir = path.join(testRoot, 'share');
  const extractDir = path.join(testRoot, 'extract');
  const zipPath = path.join(testRoot, 'out.zip');
  fs.mkdirSync(shareDir, { recursive: true });
  fs.mkdirSync(extractDir, { recursive: true });

  const port = 35100 + Math.floor(Math.random() * 500);
  let proc;

  try {
    proc = await startTestServer(shareDir, port);
    const base = `http://127.0.0.1:${port}`;

    // Static assets
    assert.equal((await fetch(`${base}/`)).status, 200);
    assert.equal((await fetch(`${base}/qr.js`)).status, 200);
    assert.equal((await fetch(`${base}/style.css`)).status, 200);
    assert.equal((await fetch(`${base}/app.js`)).status, 200);

    // /api/info + disk stats
    const infoRes = await fetch(`${base}/api/info`);
    assert.equal(infoRes.status, 200);
    const info = await infoRes.json();
    assert.equal(info.authorized, true);
    assert(info.disk && info.disk.totalBytes > 0);

    // SSE stream
    await testSSE(base);

    // mkdir & direct upload
    const mkRes = await fetch(`${base}/api/mkdir`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ parent: '', name: 'Pack' }),
    });
    assert.equal(mkRes.status, 200);

    const textPayload = Buffer.from('ආයුබෝවන් LocalShare Studio!\nLine 2\n', 'utf8');
    const upText = await fetch(`${base}/api/upload`, {
      method: 'POST',
      headers: {
        'X-Target-Dir': encodeURIComponent('Pack'),
        'X-Relative-Path': encodeURIComponent('සිංහල.txt'),
        'X-Conflict': 'overwrite',
      },
      body: textPayload,
    });
    assert.equal(upText.status, 200);

    // Resumable chunked upload (3 chunks + mismatch check)
    const bigBuf = crypto.randomBytes(300 * 1024 + 17);
    const expectedSha = crypto.createHash('sha256').update(bigBuf).digest('hex');
    const uploadId = 'a1b2c3d4e5f60708';

    const st0 = await (await fetch(`${base}/api/upload-status?id=${uploadId}`)).json();
    assert.equal(st0.exists, false);
    assert.equal(st0.offset, 0);

    const c1 = bigBuf.subarray(0, 100 * 1024);
    const c2 = bigBuf.subarray(100 * 1024, 220 * 1024);
    const c3 = bigBuf.subarray(220 * 1024);

    const r1 = await fetch(`${base}/api/upload-chunk`, {
      method: 'POST',
      headers: {
        'X-Upload-Id': uploadId,
        'X-Offset': '0',
        'X-Total-Size': String(bigBuf.length),
        'X-Target-Dir': encodeURIComponent('Pack'),
        'X-Relative-Path': encodeURIComponent('Sub/chunked.bin'),
        'X-Conflict': 'overwrite',
      },
      body: c1,
    });
    assert.equal(r1.status, 200);
    const d1 = await r1.json();
    assert.equal(d1.completed, false);
    assert.equal(d1.offset, c1.length);

    // Verify resume status
    const st1 = await (await fetch(`${base}/api/upload-status?id=${uploadId}`)).json();
    assert.equal(st1.exists, true);
    assert.equal(st1.offset, c1.length);

    // Wrong offset returns 409 with expectedOffset
    const badOffset = await fetch(`${base}/api/upload-chunk`, {
      method: 'POST',
      headers: {
        'X-Upload-Id': uploadId,
        'X-Offset': '0',
        'X-Total-Size': String(bigBuf.length),
        'X-Target-Dir': encodeURIComponent('Pack'),
        'X-Relative-Path': encodeURIComponent('Sub/chunked.bin'),
      },
      body: c2,
    });
    assert.equal(badOffset.status, 409);

    const r2 = await fetch(`${base}/api/upload-chunk`, {
      method: 'POST',
      headers: {
        'X-Upload-Id': uploadId,
        'X-Offset': String(c1.length),
        'X-Total-Size': String(bigBuf.length),
        'X-Target-Dir': encodeURIComponent('Pack'),
        'X-Relative-Path': encodeURIComponent('Sub/chunked.bin'),
        'X-Conflict': 'overwrite',
      },
      body: c2,
    });
    assert.equal(r2.status, 200);

    const r3 = await fetch(`${base}/api/upload-chunk`, {
      method: 'POST',
      headers: {
        'X-Upload-Id': uploadId,
        'X-Offset': String(c1.length + c2.length),
        'X-Total-Size': String(bigBuf.length),
        'X-Target-Dir': encodeURIComponent('Pack'),
        'X-Relative-Path': encodeURIComponent('Sub/chunked.bin'),
        'X-Conflict': 'overwrite',
      },
      body: c3,
    });
    assert.equal(r3.status, 200);
    const d3 = await r3.json();
    assert.equal(d3.completed, true);

    // SHA-256 verification
    const hashRes = await fetch(`${base}/api/hash?path=${encodeURIComponent('Pack/Sub/chunked.bin')}`);
    assert.equal(hashRes.status, 200);
    const hashData = await hashRes.json();
    assert.equal(hashData.sha256, expectedSha);

    // Ensure .dt-resume is hidden from /api/list
    const rootList = await (await fetch(`${base}/api/list?path=`)).json();
    assert(!rootList.items.some((i) => i.name === '.dt-resume'));

    // Move file into Sub & reject moving folder into itself
    const badMove = await fetch(`${base}/api/move`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paths: ['Pack'], destDir: 'Pack/Sub' }),
    });
    assert.equal(badMove.status, 400);

    const goodMove = await fetch(`${base}/api/move`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paths: ['Pack/සිංහල.txt'], destDir: 'Pack/Sub' }),
    });
    assert.equal(goodMove.status, 200);

    // Rename & preview
    const renRes = await fetch(`${base}/api/rename`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: 'Pack/Sub/සිංහල.txt', newName: 'moved_සිංහල.txt' }),
    });
    assert.equal(renRes.status, 200);

    const prevRes = await fetch(`${base}/api/preview?path=${encodeURIComponent('Pack/Sub/moved_සිංහල.txt')}`);
    assert.equal(prevRes.status, 200);
    assert(prevRes.headers.get('content-disposition').startsWith('inline'));
    assert.equal(await prevRes.text(), textPayload.toString('utf8'));

    // Range download
    const rangeRes = await fetch(`${base}/api/download?path=${encodeURIComponent('Pack/Sub/chunked.bin')}`, {
      headers: { Range: 'bytes=100-149' },
    });
    assert.equal(rangeRes.status, 206);
    assert(Buffer.from(await rangeRes.arrayBuffer()).equals(bigBuf.subarray(100, 150)));

    // Streaming ZIP download + verify extraction
    const zipRes = await fetch(`${base}/api/download-zip?path=${encodeURIComponent('Pack')}`);
    assert.equal(zipRes.status, 200);
    fs.writeFileSync(zipPath, Buffer.from(await zipRes.arrayBuffer()));
    if (process.platform === 'win32') {
      execFileSync('powershell', [
        '-NoProfile',
        '-Command',
        `Add-Type -AssemblyName System.IO.Compression.FileSystem; [System.IO.Compression.ZipFile]::ExtractToDirectory('${zipPath}', '${extractDir}')`,
      ]);
    } else {
      execFileSync('unzip', ['-q', zipPath, '-d', extractDir]);
    }
    assert(fs.readFileSync(path.join(extractDir, 'Pack', 'Sub', 'chunked.bin')).equals(bigBuf));
    assert(fs.readFileSync(path.join(extractDir, 'Pack', 'Sub', 'moved_සිංහල.txt')).equals(textPayload));

    // Snippets & Runtime PIN
    const snipRes = await fetch(`${base}/api/snippet`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'https://localhost-share.test' }),
    });
    assert.equal(snipRes.status, 200);
    const snip = await snipRes.json();
    assert.equal((await fetch(`${base}/api/snippet/delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: snip.snippet.id }),
    })).status, 200);

    await fetch(`${base}/api/pin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin: '4321' }),
    });
    assert.equal((await fetch(`${base}/api/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin: '0000' }),
    })).status, 401);
    assert.equal((await fetch(`${base}/api/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin: '4321' }),
    })).status, 200);

    // Alphanumeric password setup via /api/password, /api/info, /api/logout, and rate limiting
    const setPwdRes = await fetch(`${base}/api/password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'MySecret#2026' }),
    });
    assert.equal(setPwdRes.status, 200);
    const setPwdData = await setPwdRes.json();
    assert.equal(setPwdData.passwordRequired, true);
    assert.equal(setPwdData.currentPassword, 'MySecret#2026');

    const hostInfoAfter = await (await fetch(`${base}/api/info`)).json();
    assert.equal(hostInfoAfter.passwordRequired, true);
    assert.equal(hostInfoAfter.currentPassword, 'MySecret#2026');

    const okAuth = await fetch(`${base}/api/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'MySecret#2026' }),
    });
    assert.equal(okAuth.status, 200);
    const setCookie = okAuth.headers.get('set-cookie') || '';
    assert(setCookie.includes('dt_token='));

    const logoutRes = await fetch(`${base}/api/logout`, {
      method: 'POST',
      headers: { Cookie: setCookie.split(';')[0] },
    });
    assert.equal(logoutRes.status, 200);

    // Rate limit kicks in after 5 failed attempts
    for (let i = 0; i < 5; i++) {
      const bad = await fetch(`${base}/api/auth`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: 'wrong' }),
      });
      assert.equal(bad.status, 401);
    }
    const lockedRes = await fetch(`${base}/api/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'wrong' }),
    });
    assert.equal(lockedRes.status, 429);

    // Clear password resets rate limit and restores open mode
    const clearPwdRes = await fetch(`${base}/api/password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: '' }),
    });
    assert.equal(clearPwdRes.status, 200);
    assert.equal((await clearPwdRes.json()).passwordRequired, false);

    // Upload order preservation (regardless of file name or client mtime)
    await fetch(`${base}/api/mkdir`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ parent: '', name: 'OrderTest' }),
    });
    const orderFiles = [
      { name: 'z-first.txt', mtime: '1600000000000' },
      { name: 'a-second.txt', mtime: '1700000000000' },
      { name: 'm-third.txt', mtime: '1500000000000' },
    ];
    for (const f of orderFiles) {
      const up = await fetch(`${base}/api/upload`, {
        method: 'POST',
        headers: {
          'X-Target-Dir': encodeURIComponent('OrderTest'),
          'X-Relative-Path': encodeURIComponent(f.name),
          'X-Mtime': f.mtime,
          'X-Conflict': 'overwrite',
        },
        body: Buffer.from(f.name, 'utf8'),
      });
      assert.equal(up.status, 200);
    }
    const orderList = await (await fetch(`${base}/api/list?path=OrderTest`)).json();
    assert.deepEqual(
      orderList.items.map((it) => it.name),
      ['z-first.txt', 'a-second.txt', 'm-third.txt']
    );
    assert(orderList.items[0].uploadOrder < orderList.items[1].uploadOrder);
    assert(orderList.items[1].uploadOrder < orderList.items[2].uploadOrder);

    // Path traversal blocked
    assert.equal((await fetch(`${base}/api/download?path=${encodeURIComponent('../server.js')}`)).status, 500);

    // Delete
    assert.equal((await fetch(`${base}/api/delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paths: ['Pack', 'OrderTest'] }),
    })).status, 200);
  } finally {
    if (proc && !proc.killed) proc.kill();
    fs.rmSync(testRoot, { recursive: true, force: true });
  }
});

test('Auto-clean removes session uploads on server stop without deleting pre-existing or downloaded files', async () => {
  const testRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'localshare-clean-'));
  const shareDir = path.join(testRoot, 'share');
  fs.mkdirSync(shareDir, { recursive: true });
  const preExistingPath = path.join(shareDir, 'keep-existing.txt');
  fs.writeFileSync(preExistingPath, 'important-preexisting-file', 'utf8');

  const port = 35700 + Math.floor(Math.random() * 500);
  let proc;

  try {
    proc = await startTestServer(shareDir, port);
    const base = `http://127.0.0.1:${port}`;

    // Upload a file and a nested folder file during this session
    assert.equal((await fetch(`${base}/api/upload`, {
      method: 'POST',
      headers: { 'X-Relative-Path': encodeURIComponent('temp-upload.txt') },
      body: Buffer.from('temp-1', 'utf8'),
    })).status, 200);

    assert.equal((await fetch(`${base}/api/upload`, {
      method: 'POST',
      headers: { 'X-Relative-Path': encodeURIComponent('TempFolder/inside.txt') },
      body: Buffer.from('temp-2', 'utf8'),
    })).status, 200);

    // Download the pre-existing file
    const dlRes = await fetch(`${base}/api/download?path=${encodeURIComponent('keep-existing.txt')}`);
    assert.equal(dlRes.status, 200);
    assert.equal(await dlRes.text(), 'important-preexisting-file');

    // Verify /api/list marks session uploads vs pre-existing
    const listData = await (await fetch(`${base}/api/list?path=`)).json();
    const keepItem = listData.items.find((i) => i.name === 'keep-existing.txt');
    const tempItem = listData.items.find((i) => i.name === 'temp-upload.txt');
    assert.equal(keepItem.isSessionUpload, false);
    assert.equal(tempItem.isSessionUpload, true);

    // Stop server via /api/shutdown -> cleans session uploads, keeps pre-existing
    const stopRes = await fetch(`${base}/api/shutdown`, { method: 'POST' });
    assert.equal(stopRes.status, 200);
    const stopData = await stopRes.json();
    assert.equal(stopData.removedFiles, 2);

    assert.equal(fs.existsSync(preExistingPath), true);
    assert.equal(fs.existsSync(path.join(shareDir, 'temp-upload.txt')), false);
    assert.equal(fs.existsSync(path.join(shareDir, 'TempFolder')), false);
  } finally {
    if (proc && !proc.killed) proc.kill();
    fs.rmSync(testRoot, { recursive: true, force: true });
  }
});
