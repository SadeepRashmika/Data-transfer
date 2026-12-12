'use strict';

const I18N = {
  en: {
    zeroDataBadge: '0% Internet Data • Local Wi-Fi',
    liveSync: 'Live Sync',
    statDevices: 'Connected Devices',
    statTransferred: 'Session Data Moved',
    statFolderItems: 'Current Folder',
    statDisk: 'Host Disk Free',
    statSecurity: 'Access Security',
    verifySha: 'Verify SHA-256',
    moveSelected: 'Move',
    promptMoveDest: 'Enter destination folder path (empty for root folder):',
    setPin: 'Set PIN',
    changePin: 'Change PIN',
    pinTitle: 'PIN Required',
    pinDesc: 'Enter the security PIN shown on the host laptop to access shared folders.',
    unlock: 'Unlock',
    connectTitle: 'Open on your other laptop (Mac or Windows):',
    connectSub: 'Same Wi-Fi network required • No app install needed on the other device.',
    sharedFolderLabel: 'Shared Folder:',
    changeFolder: 'Change Folder',
    dropTitle: 'Drag & drop folders or files here',
    dropDesc: 'Streams directly to disk over Wi-Fi with zero memory bloat.',
    uploadFolder: 'Upload Folder',
    uploadFiles: 'Upload Files',
    conflictRename: 'Keep both',
    conflictOverwrite: 'Overwrite',
    conflictSkip: 'Skip',
    cancel: 'Cancel',
    newFolder: '+ New Folder',
    downloadFolderZip: 'Folder (.zip)',
    downloadSelectedZip: 'Download Selected (.zip)',
    deleteSelected: 'Delete',
    colName: 'Name',
    colSize: 'Size',
    colModified: 'Modified',
    colActions: 'Actions',
    quickTextTitle: 'Quick Text & Link Drop',
    quickTextDesc: 'Send commands, links, or notes instantly across Wi-Fi.',
    sendNote: 'Send',
    activityTitle: 'Live Activity Feed',
    noActivity: 'Waiting for transfers...',
    copy: 'Copy',
    copied: 'Copied to clipboard!',
    download: 'Download',
    downloadZip: 'ZIP',
    preview: 'Preview',
    rename: 'Rename',
    deleteBtn: 'Delete',
    emptyFolder: 'This folder is empty. Drop files or folders above to upload.',
    filterPlaceholder: 'Filter files...',
    promptFolderName: 'Enter new folder name:',
    promptRename: 'Enter new name:',
    promptSetPin: 'Enter a 4-6 digit PIN (leave empty to disable PIN):',
    confirmDelete: 'Delete selected item(s)? This cannot be undone.',
    uploadDone: 'Upload completed!',
    uploadCancelled: 'Upload cancelled.',
  },
  si: {
    zeroDataBadge: 'Internet Data 0% • Local Wi-Fi',
    liveSync: 'සජීවී සම්බන්ධතාව',
    statDevices: 'සම්බන්ධිත උපාංග',
    statTransferred: 'හුවමාරු කළ Data',
    statFolderItems: 'වත්මන් Folder එක',
    statDisk: 'ඉතිරි Disk ඉඩ',
    statSecurity: 'ආරක්ෂාව (PIN)',
    verifySha: 'SHA-256 පරීක්ෂාව',
    moveSelected: 'Move කරන්න',
    promptMoveDest: 'ගෙන යා යුතු Folder path එක ලියන්න (මුල් Folder එකට නම් හිස්ව OK ඔබන්න):',
    setPin: 'PIN දමන්න',
    changePin: 'PIN මාරු කරන්න',
    pinTitle: 'PIN අංකය අවශ්‍යයි',
    pinDesc: 'Shared folders වෙත පිවිසීමට ප්‍රධාන ලැප්ටොප් එකේ PIN අංකය ඇතුළත් කරන්න.',
    unlock: 'විවෘත කරන්න',
    connectTitle: 'අනිත් ලැප්ටොප් එකේ (Mac හෝ Windows) Browser එකෙන් මෙය විවෘත කරන්න:',
    connectSub: 'ලැප්ටොප් දෙකම එකම Wi-Fi ජාලයේ තිබිය යුතුයි • අනිත් ලැප්ටොප් එකේ App එකක් අවශ්‍ය නැත.',
    sharedFolderLabel: 'Shared Folder එක:',
    changeFolder: 'වෙනස් කරන්න',
    dropTitle: 'Folders හෝ Files මෙතනට Drag & Drop කරන්න',
    dropDesc: 'RAM පිරෙන්නේ නැතුව Wi-Fi හරහා කෙලින්ම Disk එකට Stream වේ.',
    uploadFolder: 'Folder එකක් Upload',
    uploadFiles: 'Files Upload',
    conflictRename: 'දෙකම තබාගන්න',
    conflictOverwrite: 'Replace කරන්න',
    conflictSkip: 'Skip කරන්න',
    cancel: 'නවත්වන්න',
    newFolder: '+ අලුත් Folder',
    downloadFolderZip: 'Folder (.zip)',
    downloadSelectedZip: 'තෝරාගත් ඒවා (.zip)',
    deleteSelected: 'මකන්න',
    colName: 'නම',
    colSize: 'ප්‍රමාණය',
    colModified: 'වෙනස් කළ දිනය',
    colActions: 'ක්‍රියා',
    quickTextTitle: 'ක්ෂණික Text සහ Link හුවමාරුව',
    quickTextDesc: 'Wi-Fi හරහා Links, Commands හෝ Notes ඉක්මනින් යවන්න.',
    sendNote: 'යවන්න',
    activityTitle: 'සජීවී ක්‍රියාකාරකම්',
    noActivity: 'තවම හුවමාරු කිසිවක් නැත...',
    copy: 'Copy',
    copied: 'Copy කරන ලදී!',
    download: 'Download',
    downloadZip: 'ZIP',
    preview: 'බලන්න',
    rename: 'නම වෙනස්',
    deleteBtn: 'මකන්න',
    emptyFolder: 'මෙම Folder එක හිස්ය. ඉහත Drop Zone එකෙන් Files හෝ Folders Upload කරන්න.',
    filterPlaceholder: 'නමින් සොයන්න...',
    promptFolderName: 'අලුත් Folder එකේ නම ලියන්න:',
    promptRename: 'අලුත් නම ලියන්න:',
    promptSetPin: 'PIN අංකයක් ලබා දෙන්න (PIN ඉවත් කිරීමට හිස්ව OK ඔබන්න):',
    confirmDelete: 'තෝරාගත් Item(s) මැකීමට ඔබට විශ්වාසද?',
    uploadDone: 'Upload සම්පූර්ණයි!',
    uploadCancelled: 'Upload නවත්වන ලදී.',
  },
};

let lang = localStorage.getItem('dt_lang') || 'en';
let theme = localStorage.getItem('dt_theme') || 'dark';
let viewMode = localStorage.getItem('dt_view') || 'list';
let soundEnabled = localStorage.getItem('dt_sound') !== 'off';
let sortKey = 'name';
let sortAsc = true;
const DEFAULT_TITLE = 'LocalShare Studio — Zero-Data Wi-Fi Folder Transfer';
let previewingItem = null;

let currentPath = '';
let currentItems = [];
let currentFolderSize = 0;
let rootLabel = 'Shared';
let selectedPaths = new Set();
let activeUploadController = null;
let serverInfo = null;
let sseSource = null;

const $ = (id) => document.getElementById(id);

function t(key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  $('themeToggle').textContent = theme === 'dark' ? '☀ Light' : '🌙 Dark';
}

function applySoundLabel() {
  $('soundToggle').textContent = soundEnabled ? '🔔 Sound' : '🔕 Muted';
}

function playNotificationChime() {
  if (!soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.23);
  } catch {}
}

function renderDiskStats(disk) {
  if (!disk || !disk.totalBytes) {
    $('statDiskFree').textContent = '—';
    $('statDiskTotal').textContent = '';
    return;
  }
  $('statDiskFree').textContent = formatBytes(disk.freeBytes);
  $('statDiskTotal').textContent = `of ${formatBytes(disk.totalBytes)}`;
}

function renderQrForUrl(url) {
  if (!window.LocalShareQR || !url) return;
  try {
    $('qrBox').innerHTML = window.LocalShareQR.renderSvg(url, 128);
    $('qrLabel').textContent = url.replace(/^https?:\/\//, '');
    $('qrPanel').classList.remove('hidden');
  } catch {
    $('qrPanel').classList.add('hidden');
  }
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  $('searchInput').placeholder = t('filterPlaceholder');
  renderBreadcrumbs();
  renderExplorer();
}

function showToast(msg) {
  const toast = $('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add('hidden'), 2600);
}

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  const val = bytes / Math.pow(1024, i);
  return `${val >= 100 || i === 0 ? val.toFixed(0) : val.toFixed(2)} ${units[i]}`;
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '';
  if (seconds < 60) return `${Math.ceil(seconds)}s left`;
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}m ${s}s left`;
}

function formatDate(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  return d.toLocaleString(undefined, {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getFileIcon(item) {
  if (item.isDirectory) return '📁';
  const ext = (item.name.split('.').pop() || '').toLowerCase();
  if (['mp4', 'mkv', 'mov', 'avi', 'webm'].includes(ext)) return '🎬';
  if (['mp3', 'wav', 'flac', 'm4a', 'ogg'].includes(ext)) return '🎵';
  if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'].includes(ext)) return '🖼️';
  if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) return '🗜️';
  if (['pdf'].includes(ext)) return '📕';
  if (['js', 'ts', 'py', 'html', 'css', 'json', 'md', 'sh', 'bat'].includes(ext)) return '💻';
  return '📄';
}

function isPreviewable(name) {
  const ext = (name.split('.').pop() || '').toLowerCase();
  return [
    'png', 'jpg', 'jpeg', 'gif', 'webp', 'svg',
    'mp4', 'webm', 'mov',
    'mp3', 'wav', 'm4a', 'ogg',
    'pdf',
    'txt', 'md', 'json', 'js', 'ts', 'css', 'html', 'log', 'csv', 'py',
  ].includes(ext);
}

async function apiJson(url, options = {}) {
  const res = await fetch(url, options);
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) {
    $('pinOverlay').classList.remove('hidden');
    throw new Error(data.error || 'Unauthorized');
  }
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

// --- Telemetry & Live Updates ---
function renderDevices(devices = []) {
  $('statDevicesCount').textContent = String(Math.max(1, devices.length));
  const wrap = $('deviceBadges');
  wrap.innerHTML = '';
  const unique = [];
  const seen = new Set();
  for (const d of devices) {
    const label = `${d.os} (${d.browser})`;
    if (!seen.has(label)) {
      seen.add(label);
      unique.push(label);
    }
  }
  for (const label of unique.slice(0, 3)) {
    const span = document.createElement('span');
    span.className = 'device-tag';
    span.textContent = label;
    wrap.appendChild(span);
  }
}

function renderStats(stats) {
  if (!stats) return;
  const total = (stats.uploadedBytes || 0) + (stats.downloadedBytes || 0);
  $('statTotalMoved').textContent = formatBytes(total);
  $('statFilesCount').textContent = `${stats.filesTransferred || 0} transfers`;
}

function renderPinStatus(pinRequired) {
  $('statPinLabel').textContent = pinRequired ? 'PIN Protected' : 'Open LAN';
  if (serverInfo && serverInfo.isLocalhost) {
    $('togglePinBtn').classList.remove('hidden');
    $('togglePinBtn').textContent = pinRequired ? t('changePin') : t('setPin');
  }
}

function renderSnippets(snippets = []) {
  const list = $('snippetList');
  list.innerHTML = '';
  if (snippets.length === 0) {
    list.innerHTML = '<div class="muted empty-mini">No shared notes yet.</div>';
    return;
  }
  for (const s of snippets) {
    const card = document.createElement('div');
    card.className = 'snippet-item';
    card.innerHTML = `
      <pre class="snippet-text">${escapeHtml(s.text)}</pre>
      <div class="snippet-footer">
        <span>${escapeHtml(s.os)} • ${formatDate(s.time)}</span>
        <div style="display:flex;gap:4px">
          <button class="btn btn-secondary btn-xs copy-snip">${escapeHtml(t('copy'))}</button>
          <button class="btn btn-ghost btn-xs del-snip">✕</button>
        </div>
      </div>
    `;
    card.querySelector('.copy-snip').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(s.text);
        showToast(t('copied'));
      } catch {
        prompt('Copy text:', s.text);
      }
    });
    card.querySelector('.del-snip').addEventListener('click', async () => {
      await apiJson('/api/snippet/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: s.id }),
      }).catch(() => {});
    });
    list.appendChild(card);
  }
}

function renderActivity(entries = []) {
  const list = $('activityList');
  list.innerHTML = '';
  if (entries.length === 0) {
    list.innerHTML = `<div class="muted empty-mini">${escapeHtml(t('noActivity'))}</div>`;
    return;
  }
  for (const e of entries.slice(0, 15)) {
    const row = document.createElement('div');
    row.className = 'activity-item';
    const sizeText = e.bytes > 0 ? ` (${formatBytes(e.bytes)})` : '';
    row.innerHTML = `
      <div class="activity-top">
        <strong>${escapeHtml(e.actor)}</strong>
        <span class="muted">${escapeHtml(e.action)}${escapeHtml(sizeText)}</span>
      </div>
      <div class="activity-target">${escapeHtml(e.target)}</div>
    `;
    list.appendChild(row);
  }
}

function connectSSE() {
  if (sseSource) sseSource.close();
  sseSource = new EventSource('/api/events');

  sseSource.addEventListener('open', () => {
    $('sseStatusPill').textContent = t('liveSync');
  });

  sseSource.addEventListener('devices', (e) => {
    renderDevices(JSON.parse(e.data));
  });

  sseSource.addEventListener('stats', (e) => {
    renderStats(JSON.parse(e.data));
  });

  sseSource.addEventListener('snippets', (e) => {
    renderSnippets(JSON.parse(e.data));
  });

  sseSource.addEventListener('activity', (e) => {
    const entry = JSON.parse(e.data);
    if (!serverInfo.activity) serverInfo.activity = [];
    serverInfo.activity.unshift(entry);
    if (serverInfo.activity.length > 30) serverInfo.activity.length = 30;
    renderActivity(serverInfo.activity);
    playNotificationChime();
  });

  sseSource.addEventListener('settings', (e) => {
    const s = JSON.parse(e.data);
    renderPinStatus(s.pinRequired);
    if (s.sharedRoot && $('rootPathInput')) {
      $('rootPathInput').value = s.sharedRoot;
    }
  });

  sseSource.addEventListener('fs-change', () => {
    if (!activeUploadController) {
      loadFolder(currentPath, true);
    }
  });

  sseSource.onerror = () => {
    $('sseStatusPill').textContent = 'Reconnecting...';
  };
}

async function loadInfo() {
  const info = await apiJson('/api/info');
  serverInfo = info;

  if (!info.authorized && info.pinRequired) {
    $('pinOverlay').classList.remove('hidden');
    return false;
  }

  $('pinOverlay').classList.add('hidden');
  $('hostMeta').textContent = `Host: ${info.hostName} (${info.platform === 'darwin' ? 'macOS' : info.platform === 'win32' ? 'Windows' : info.platform})`;

  renderPinStatus(info.pinRequired);
  renderStats(info.stats);
  renderDiskStats(info.disk);
  renderDevices(info.devices || []);
  renderSnippets(info.snippets || []);
  renderActivity(info.activity || []);

  if (info.urls && info.urls.length > 0) {
    $('connectionCard').classList.remove('hidden');
    const urlList = $('urlList');
    urlList.innerHTML = '';
    const allLinks = [...info.urls];
    if (info.mdnsUrl) {
      allLinks.push({ name: 'mDNS (Mac/Win)', url: info.mdnsUrl });
    }
    renderQrForUrl(info.urls[0].url);
    for (const u of allLinks) {
      const chip = document.createElement('div');
      chip.className = 'url-chip';
      chip.innerHTML = `
        <code>${escapeHtml(u.url)}</code>
        <span class="iface">${escapeHtml(u.name)}</span>
        <button class="btn btn-secondary btn-xs">${escapeHtml(t('copy'))}</button>
      `;
      chip.querySelector('code').style.cursor = 'pointer';
      chip.querySelector('code').title = 'Show QR Code';
      chip.querySelector('code').addEventListener('click', () => renderQrForUrl(u.url));
      chip.querySelector('button').addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(u.url);
          showToast(t('copied'));
        } catch {
          prompt('Copy URL:', u.url);
        }
      });
      urlList.appendChild(chip);
    }
  }

  if (info.isLocalhost && info.sharedRoot) {
    $('hostRootBar').classList.remove('hidden');
    $('rootPathInput').value = info.sharedRoot;
  }

  connectSSE();
  return true;
}

// --- Folder Explorer ---
async function loadFolder(dirPath = '', silent = false) {
  if (!silent) {
    selectedPaths.clear();
    updateBulkBar();
  }
  currentPath = dirPath;
  try {
    const data = await apiJson(`/api/list?path=${encodeURIComponent(dirPath)}`);
    currentPath = data.path;
    rootLabel = data.rootName || 'Shared';
    currentItems = data.items || [];
    currentFolderSize = data.totalSize || 0;
    $('statFolderSize').textContent = formatBytes(currentFolderSize);
    $('statFolderCount').textContent = `${currentItems.length} items`;
    renderBreadcrumbs();
    renderExplorer();
  } catch (err) {
    if (!silent) showToast(err.message);
  }
}

function renderBreadcrumbs() {
  const nav = $('breadcrumbs');
  nav.innerHTML = '';

  const rootBtn = document.createElement('span');
  rootBtn.className = `crumb ${currentPath === '' ? 'current' : ''}`;
  rootBtn.textContent = `🏠 ${rootLabel}`;
  if (currentPath !== '') {
    rootBtn.addEventListener('click', () => loadFolder(''));
  }
  nav.appendChild(rootBtn);

  if (!currentPath) return;
  const parts = currentPath.split('/');
  let acc = '';
  parts.forEach((part, idx) => {
    const sep = document.createElement('span');
    sep.className = 'crumb-sep';
    sep.textContent = '/';
    nav.appendChild(sep);

    acc = acc ? `${acc}/${part}` : part;
    const target = acc;
    const el = document.createElement('span');
    const isLast = idx === parts.length - 1;
    el.className = `crumb ${isLast ? 'current' : ''}`;
    el.textContent = part;
    if (!isLast) {
      el.addEventListener('click', () => loadFolder(target));
    }
    nav.appendChild(el);
  });
}

function updateBulkBar() {
  const count = selectedPaths.size;
  if (count > 0) {
    $('bulkBar').classList.remove('hidden');
    $('selectedCount').textContent = `${count} selected`;
  } else {
    $('bulkBar').classList.add('hidden');
  }
  $('selectAllCheck').checked =
    currentItems.length > 0 && currentItems.every((it) => selectedPaths.has(it.path));
}

function getFilteredSortedItems() {
  const query = $('searchInput').value.trim().toLowerCase();
  const list = query
    ? currentItems.filter((it) => it.name.toLowerCase().includes(query))
    : [...currentItems];

  list.sort((a, b) => {
    if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1;
    let cmp = 0;
    if (sortKey === 'size') cmp = a.size - b.size;
    else if (sortKey === 'mtime') cmp = a.mtime - b.mtime;
    else cmp = a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
    return sortAsc ? cmp : -cmp;
  });
  return list;
}

function renderExplorer() {
  const items = getFilteredSortedItems();
  if (viewMode === 'grid') {
    $('listViewWrap').classList.add('hidden');
    $('gridViewWrap').classList.remove('hidden');
    renderGridView(items);
  } else {
    $('gridViewWrap').classList.add('hidden');
    $('listViewWrap').classList.remove('hidden');
    renderListView(items);
  }
}

async function handleRename(item) {
  const nextName = prompt(t('promptRename'), item.name);
  if (!nextName || !nextName.trim() || nextName.trim() === item.name) return;
  try {
    await apiJson('/api/rename', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: item.path, newName: nextName.trim() }),
    });
    await loadFolder(currentPath);
  } catch (err) {
    showToast(err.message);
  }
}

async function handleDelete(item) {
  if (!confirm(t('confirmDelete'))) return;
  try {
    await apiJson('/api/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paths: [item.path] }),
    });
    await loadFolder(currentPath);
  } catch (err) {
    showToast(err.message);
  }
}

function renderListView(items) {
  const tbody = $('fileListBody');
  if (items.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">${escapeHtml(t('emptyFolder'))}</td></tr>`;
    return;
  }

  tbody.innerHTML = '';
  for (const item of items) {
    const tr = document.createElement('tr');

    const tdCheck = document.createElement('td');
    tdCheck.className = 'col-check';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = selectedPaths.has(item.path);
    cb.addEventListener('change', () => {
      if (cb.checked) selectedPaths.add(item.path);
      else selectedPaths.delete(item.path);
      updateBulkBar();
    });
    tdCheck.appendChild(cb);

    const tdName = document.createElement('td');
    const link = document.createElement('a');
    link.className = 'item-link';
    link.href = item.isDirectory ? '#' : `/api/download?path=${encodeURIComponent(item.path)}`;
    link.innerHTML = `<span>${getFileIcon(item)}</span><span>${escapeHtml(item.name)}</span>`;
    if (item.isDirectory) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        loadFolder(item.path);
      });
    } else if (isPreviewable(item.name)) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openPreview(item);
      });
    }
    tdName.appendChild(link);

    const tdSize = document.createElement('td');
    tdSize.className = 'col-size';
    tdSize.textContent = item.isDirectory ? 'Folder' : formatBytes(item.size);

    const tdDate = document.createElement('td');
    tdDate.className = 'col-date';
    tdDate.textContent = formatDate(item.mtime);

    const tdActions = document.createElement('td');
    tdActions.className = 'col-actions';
    const wrap = document.createElement('div');
    wrap.className = 'row-actions';

    if (!item.isDirectory && isPreviewable(item.name)) {
      const prevBtn = document.createElement('button');
      prevBtn.className = 'btn btn-ghost btn-xs';
      prevBtn.textContent = '👁';
      prevBtn.title = t('preview');
      prevBtn.addEventListener('click', () => openPreview(item));
      wrap.appendChild(prevBtn);
    }

    const dlBtn = document.createElement('a');
    dlBtn.className = 'btn btn-secondary btn-xs';
    dlBtn.href = item.isDirectory
      ? `/api/download-zip?path=${encodeURIComponent(item.path)}`
      : `/api/download?path=${encodeURIComponent(item.path)}`;
    dlBtn.textContent = item.isDirectory ? `⬇ ${t('downloadZip')}` : `⬇ ${t('download')}`;
    wrap.appendChild(dlBtn);

    const renBtn = document.createElement('button');
    renBtn.className = 'btn btn-ghost btn-xs';
    renBtn.textContent = '✎';
    renBtn.title = t('rename');
    renBtn.addEventListener('click', () => handleRename(item));
    wrap.appendChild(renBtn);

    const delBtn = document.createElement('button');
    delBtn.className = 'btn btn-ghost btn-xs';
    delBtn.textContent = '🗑';
    delBtn.title = t('deleteBtn');
    delBtn.addEventListener('click', () => handleDelete(item));
    wrap.appendChild(delBtn);

    tdActions.appendChild(wrap);
    tr.append(tdCheck, tdName, tdSize, tdDate, tdActions);
    tbody.appendChild(tr);
  }
}

function renderGridView(items) {
  const grid = $('gridViewWrap');
  if (items.length === 0) {
    grid.innerHTML = `<div class="empty-cell" style="grid-column:1/-1">${escapeHtml(t('emptyFolder'))}</div>`;
    return;
  }
  grid.innerHTML = '';
  for (const item of items) {
    const card = document.createElement('div');
    card.className = 'grid-card';

    const top = document.createElement('div');
    top.className = 'grid-card-top';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = selectedPaths.has(item.path);
    cb.addEventListener('change', () => {
      if (cb.checked) selectedPaths.add(item.path);
      else selectedPaths.delete(item.path);
      updateBulkBar();
    });

    const icon = document.createElement('span');
    icon.className = 'grid-icon';
    icon.textContent = getFileIcon(item);
    icon.addEventListener('click', () => {
      if (item.isDirectory) loadFolder(item.path);
      else if (isPreviewable(item.name)) openPreview(item);
    });
    top.append(icon, cb);

    const name = document.createElement('div');
    name.className = 'grid-name';
    name.textContent = item.name;
    name.addEventListener('click', () => {
      if (item.isDirectory) loadFolder(item.path);
      else if (isPreviewable(item.name)) openPreview(item);
    });

    const meta = document.createElement('div');
    meta.className = 'grid-meta';
    meta.textContent = item.isDirectory ? 'Folder' : formatBytes(item.size);

    const actions = document.createElement('div');
    actions.className = 'grid-actions';
    const dl = document.createElement('a');
    dl.className = 'btn btn-secondary btn-xs';
    dl.style.flex = '1';
    dl.href = item.isDirectory
      ? `/api/download-zip?path=${encodeURIComponent(item.path)}`
      : `/api/download?path=${encodeURIComponent(item.path)}`;
    dl.textContent = item.isDirectory ? '⬇ ZIP' : '⬇ Save';
    actions.appendChild(dl);

    const del = document.createElement('button');
    del.className = 'btn btn-ghost btn-xs';
    del.textContent = '🗑';
    del.addEventListener('click', () => handleDelete(item));
    actions.appendChild(del);

    card.append(top, name, meta, actions);
    grid.appendChild(card);
  }
}

// --- Media & Text Preview Modal ---
async function openPreview(item) {
  previewingItem = item;
  const overlay = $('previewOverlay');
  const body = $('previewBody');
  const hashBar = $('previewHashBar');
  const url = `/api/preview?path=${encodeURIComponent(item.path)}`;
  const ext = (item.name.split('.').pop() || '').toLowerCase();

  hashBar.classList.add('hidden');
  hashBar.textContent = '';
  $('previewFileName').textContent = item.name;
  $('previewFileMeta').textContent = `${formatBytes(item.size)} • ${formatDate(item.mtime)}`;
  $('previewDownloadBtn').href = `/api/download?path=${encodeURIComponent(item.path)}`;
  body.innerHTML = '<span class="muted">Loading preview...</span>';
  overlay.classList.remove('hidden');

  if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'].includes(ext)) {
    body.innerHTML = `<img src="${url}" alt="${escapeHtml(item.name)}" />`;
  } else if (['mp4', 'webm', 'mov'].includes(ext)) {
    body.innerHTML = `<video src="${url}" controls autoplay></video>`;
  } else if (['mp3', 'wav', 'm4a', 'ogg'].includes(ext)) {
    body.innerHTML = `<audio src="${url}" controls autoplay></audio>`;
  } else if (ext === 'pdf') {
    body.innerHTML = `<iframe src="${url}" title="PDF Preview"></iframe>`;
  } else {
    try {
      const res = await fetch(url, { headers: { Range: 'bytes=0-262143' } });
      const text = await res.text();
      const pre = document.createElement('pre');
      pre.className = 'preview-code';
      pre.textContent = text + (item.size > 262144 ? '\n\n... [Preview truncated at 256 KB]' : '');
      body.innerHTML = '';
      body.appendChild(pre);
    } catch (err) {
      body.innerHTML = `<span class="error-text">${escapeHtml(err.message)}</span>`;
    }
  }
}

function closePreview() {
  previewingItem = null;
  $('previewOverlay').classList.add('hidden');
  $('previewBody').innerHTML = '';
  $('previewHashBar').classList.add('hidden');
}

// --- Speed Sparkline Chart ---
function drawSpeedSparkline(samples) {
  const canvas = $('speedChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (!samples || samples.length < 2) return;
  const maxVal = Math.max(1, ...samples) * 1.15;

  ctx.beginPath();
  samples.forEach((val, idx) => {
    const x = (idx / (samples.length - 1)) * w;
    const y = h - (val / maxVal) * (h - 6) - 3;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(16, 185, 129, 0.35)');
  grad.addColorStop(1, 'rgba(16, 185, 129, 0.02)');
  ctx.fillStyle = grad;
  ctx.fill();
}

// --- Recursive Drag & Drop + Upload Queue ---
async function readAllDirectoryEntries(dirReader) {
  const all = [];
  while (true) {
    const batch = await new Promise((resolve, reject) => dirReader.readEntries(resolve, reject));
    if (!batch || batch.length === 0) break;
    all.push(...batch);
  }
  return all;
}

async function traverseEntry(entry, prefix = '') {
  if (entry.isFile) {
    const file = await new Promise((resolve, reject) => entry.file(resolve, reject));
    const relPath = prefix ? `${prefix}/${entry.name}` : entry.name;
    return [{ file, relPath }];
  }
  if (entry.isDirectory) {
    const reader = entry.createReader();
    const children = await readAllDirectoryEntries(reader);
    const nextPrefix = prefix ? `${prefix}/${entry.name}` : entry.name;
    const collected = [];
    for (const child of children) {
      const sub = await traverseEntry(child, nextPrefix);
      collected.push(...sub);
    }
    return collected;
  }
  return [];
}

async function collectDroppedItems(dataTransfer) {
  const items = dataTransfer.items ? Array.from(dataTransfer.items) : [];
  const entries = items
    .map((item) => (item.webkitGetAsEntry ? item.webkitGetAsEntry() : null))
    .filter(Boolean);

  if (entries.length > 0) {
    const queue = [];
    for (const entry of entries) {
      const res = await traverseEntry(entry, '');
      queue.push(...res);
    }
    return queue;
  }

  return Array.from(dataTransfer.files || []).map((file) => ({
    file,
    relPath: file.webkitRelativePath || file.name,
  }));
}

const CHUNK_THRESHOLD = 4 * 1024 * 1024; // Use resumable chunked upload above 4 MB
const CHUNK_SIZE = 8 * 1024 * 1024;

function computeDeterministicUploadId(targetDir, relPath, file) {
  const raw = `${targetDir}|${relPath}|${file.size}|${file.lastModified || 0}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (ch + i), 0x85ebca6b) >>> 0;
  }
  return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
}

function sendChunkXhr(url, headers, body, onProgress, abortSignal) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url, true);
    for (const [k, v] of Object.entries(headers)) {
      xhr.setRequestHeader(k, v);
    }

    const onAbort = () => {
      xhr.abort();
      reject(new Error('ABORTED'));
    };
    if (abortSignal) {
      if (abortSignal.aborted) return reject(new Error('ABORTED'));
      abortSignal.addEventListener('abort', onAbort, { once: true });
    }

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(e.loaded);
    };

    xhr.onload = () => {
      if (abortSignal) abortSignal.removeEventListener('abort', onAbort);
      let parsed = {};
      try { parsed = JSON.parse(xhr.responseText); } catch {}
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(parsed);
      } else {
        const err = new Error(parsed.error || `Upload failed (${xhr.status})`);
        err.status = xhr.status;
        err.data = parsed;
        reject(err);
      }
    };

    xhr.onerror = () => {
      if (abortSignal) abortSignal.removeEventListener('abort', onAbort);
      reject(new Error('Network error during upload'));
    };

    xhr.send(body);
  });
}

async function uploadSingleFile(item, targetDir, conflictMode, onProgress, abortSignal) {
  const commonHeaders = {
    'X-Target-Dir': encodeURIComponent(targetDir),
    'X-Relative-Path': encodeURIComponent(item.relPath),
    'X-Conflict': conflictMode,
  };
  if (item.file.lastModified) {
    commonHeaders['X-Mtime'] = String(item.file.lastModified);
  }

  if (item.file.size <= CHUNK_THRESHOLD) {
    await sendChunkXhr(
      '/api/upload',
      commonHeaders,
      item.file,
      (loaded) => onProgress(loaded),
      abortSignal
    );
    onProgress(item.file.size);
    return;
  }

  // Resumable chunked upload for large files
  const uploadId = computeDeterministicUploadId(targetDir, item.relPath, item.file);
  let offset = 0;
  try {
    const status = await apiJson(`/api/upload-status?id=${uploadId}`);
    if (status.exists && status.offset > 0 && status.offset <= item.file.size) {
      offset = status.offset;
      onProgress(offset);
    }
  } catch {}

  while (offset < item.file.size) {
    if (abortSignal && abortSignal.aborted) throw new Error('ABORTED');
    const end = Math.min(item.file.size, offset + CHUNK_SIZE);
    const slice = item.file.slice(offset, end);
    try {
      const res = await sendChunkXhr(
        '/api/upload-chunk',
        {
          ...commonHeaders,
          'X-Upload-Id': uploadId,
          'X-Offset': String(offset),
          'X-Total-Size': String(item.file.size),
        },
        slice,
        (chunkLoaded) => onProgress(offset + chunkLoaded),
        abortSignal
      );
      offset = res.offset !== undefined ? res.offset : end;
      onProgress(offset);
      if (res.completed) break;
    } catch (err) {
      if (err.status === 409 && err.data && typeof err.data.expectedOffset === 'number') {
        offset = err.data.expectedOffset;
        continue;
      }
      throw err;
    }
  }
}

async function startUploadQueue(queue) {
  if (!queue || queue.length === 0) return;

  const targetDir = currentPath;
  const conflictMode = $('conflictSelect').value;
  const totalBytes = queue.reduce((sum, it) => sum + (it.file.size || 0), 0);
  const totalFiles = queue.length;

  const panel = $('progressPanel');
  const overallBar = $('overallBar');
  const summaryEl = $('progressSummary');
  const speedEl = $('progressSpeed');
  const peakEl = $('progressPeak');
  const etaEl = $('progressEta');
  const fileLabelEl = $('currentFileLabel');
  const bytesEl = $('progressBytes');

  panel.classList.remove('hidden');
  activeUploadController = new AbortController();
  const signal = activeUploadController.signal;

  const startTime = Date.now();
  let lastSampleTime = startTime;
  let lastSampleBytes = 0;
  let peakBps = 0;
  const speedSamples = [0];
  let completedBytes = 0;
  let completedFiles = 0;

  const updateUi = (currentLoaded, currentFileName) => {
    const now = Date.now();
    const doneBytes = completedBytes + currentLoaded;
    const pct = totalBytes > 0 ? Math.min(100, (doneBytes / totalBytes) * 100) : 100;
    const dt = (now - lastSampleTime) / 1000;
    let instantBps = (doneBytes / Math.max(0.2, (now - startTime) / 1000));

    if (dt >= 0.35) {
      instantBps = Math.max(0, (doneBytes - lastSampleBytes) / dt);
      lastSampleTime = now;
      lastSampleBytes = doneBytes;
      speedSamples.push(instantBps);
      if (speedSamples.length > 36) speedSamples.shift();
      drawSpeedSparkline(speedSamples);
    }

    if (instantBps > peakBps) peakBps = instantBps;
    const avgBps = doneBytes / Math.max(0.2, (now - startTime) / 1000);
    const remainingSec = avgBps > 0 ? (totalBytes - doneBytes) / avgBps : 0;

    overallBar.style.width = `${pct.toFixed(1)}%`;
    document.title = `[${pct.toFixed(0)}%] LocalShare Studio`;
    summaryEl.textContent = `${completedFiles} / ${totalFiles} files (${pct.toFixed(0)}%)`;
    speedEl.textContent = `${formatBytes(instantBps)}/s`;
    peakEl.textContent = `Peak: ${formatBytes(peakBps)}/s`;
    etaEl.textContent = formatDuration(remainingSec);
    fileLabelEl.textContent = currentFileName;
    bytesEl.textContent = `${formatBytes(doneBytes)} / ${formatBytes(totalBytes)}`;
  };

  try {
    for (const item of queue) {
      if (signal.aborted) throw new Error('ABORTED');
      updateUi(0, item.relPath);
      await uploadSingleFile(
        item,
        targetDir,
        conflictMode,
        (loaded) => updateUi(loaded, item.relPath),
        signal
      );
      completedBytes += item.file.size || 0;
      completedFiles += 1;
      updateUi(0, item.relPath);
    }
    showToast(t('uploadDone'));
  } catch (err) {
    if (err.message === 'ABORTED') showToast(t('uploadCancelled'));
    else showToast(err.message);
  } finally {
    activeUploadController = null;
    document.title = DEFAULT_TITLE;
    setTimeout(() => panel.classList.add('hidden'), 1800);
    await loadFolder(currentPath);
    try {
      const info = await apiJson('/api/info');
      renderDiskStats(info.disk);
    } catch {}
  }
}

// --- Event Listeners ---
$('soundToggle').addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  localStorage.setItem('dt_sound', soundEnabled ? 'on' : 'off');
  applySoundLabel();
});

$('themeToggle').addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('dt_theme', theme);
  applyTheme();
});

$('langToggle').addEventListener('click', () => {
  lang = lang === 'en' ? 'si' : 'en';
  localStorage.setItem('dt_lang', lang);
  applyTranslations();
});

$('listViewBtn').addEventListener('click', () => {
  viewMode = 'list';
  localStorage.setItem('dt_view', viewMode);
  $('listViewBtn').classList.add('active');
  $('gridViewBtn').classList.remove('active');
  renderExplorer();
});

$('gridViewBtn').addEventListener('click', () => {
  viewMode = 'grid';
  localStorage.setItem('dt_view', viewMode);
  $('gridViewBtn').classList.add('active');
  $('listViewBtn').classList.remove('active');
  renderExplorer();
});

document.querySelectorAll('.sortable').forEach((th) => {
  th.addEventListener('click', () => {
    const key = th.getAttribute('data-sort');
    if (sortKey === key) sortAsc = !sortAsc;
    else {
      sortKey = key;
      sortAsc = true;
    }
    renderExplorer();
  });
});

$('pinForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('pinError').classList.add('hidden');
  try {
    await apiJson('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin: $('pinInput').value }),
    });
    const ok = await loadInfo();
    if (ok) await loadFolder('');
  } catch (err) {
    $('pinError').textContent = err.message;
    $('pinError').classList.remove('hidden');
  }
});

$('togglePinBtn').addEventListener('click', async () => {
  const nextPin = prompt(t('promptSetPin'));
  if (nextPin === null) return;
  try {
    const res = await apiJson('/api/pin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin: nextPin.trim() }),
    });
    renderPinStatus(res.pinRequired);
    showToast(res.pinRequired ? 'PIN protection enabled' : 'PIN protection removed');
  } catch (err) {
    showToast(err.message);
  }
});

$('changeRootBtn').addEventListener('click', async () => {
  const dir = $('rootPathInput').value.trim();
  if (!dir) return;
  try {
    const res = await apiJson('/api/set-root', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dir }),
    });
    $('rootPathInput').value = res.sharedRoot;
    await loadFolder('');
    showToast('Shared folder updated');
  } catch (err) {
    showToast(err.message);
  }
});

$('snippetForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = $('snippetInput').value.trim();
  if (!text) return;
  try {
    await apiJson('/api/snippet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    $('snippetInput').value = '';
  } catch (err) {
    showToast(err.message);
  }
});

$('previewHashBtn').addEventListener('click', async () => {
  if (!previewingItem) return;
  const bar = $('previewHashBar');
  bar.classList.remove('hidden');
  bar.textContent = 'Computing SHA-256 checksum...';
  try {
    const res = await apiJson(`/api/hash?path=${encodeURIComponent(previewingItem.path)}`);
    bar.textContent = `SHA-256: ${res.sha256}`;
  } catch (err) {
    bar.textContent = `Error: ${err.message}`;
  }
});

$('closePreviewBtn').addEventListener('click', closePreview);
$('previewOverlay').addEventListener('click', (e) => {
  if (e.target === $('previewOverlay')) closePreview();
});

$('pickFolderBtn').addEventListener('click', () => $('folderInput').click());
$('pickFilesBtn').addEventListener('click', () => $('filesInput').click());

$('folderInput').addEventListener('change', (e) => {
  const files = Array.from(e.target.files || []).map((file) => ({
    file,
    relPath: file.webkitRelativePath || file.name,
  }));
  e.target.value = '';
  startUploadQueue(files);
});

$('filesInput').addEventListener('change', (e) => {
  const files = Array.from(e.target.files || []).map((file) => ({
    file,
    relPath: file.name,
  }));
  e.target.value = '';
  startUploadQueue(files);
});

const dropZone = $('dropZone');
dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('dragover');
});
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone.addEventListener('drop', async (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  const queue = await collectDroppedItems(e.dataTransfer);
  startUploadQueue(queue);
});

$('cancelUploadBtn').addEventListener('click', () => {
  if (activeUploadController) activeUploadController.abort();
});

$('searchInput').addEventListener('input', renderExplorer);
$('refreshBtn').addEventListener('click', () => loadFolder(currentPath));

$('newFolderBtn').addEventListener('click', async () => {
  const name = prompt(t('promptFolderName'));
  if (!name || !name.trim()) return;
  try {
    await apiJson('/api/mkdir', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ parent: currentPath, name: name.trim() }),
    });
    await loadFolder(currentPath);
  } catch (err) {
    showToast(err.message);
  }
});

$('downloadCurrentZipBtn').addEventListener('click', () => {
  window.location.href = `/api/download-zip?path=${encodeURIComponent(currentPath)}`;
});

$('selectAllCheck').addEventListener('change', (e) => {
  if (e.target.checked) currentItems.forEach((it) => selectedPaths.add(it.path));
  else selectedPaths.clear();
  updateBulkBar();
  renderExplorer();
});

$('downloadSelectedBtn').addEventListener('click', () => {
  if (selectedPaths.size === 0) return;
  const params = new URLSearchParams();
  for (const p of selectedPaths) params.append('paths', p);
  window.location.href = `/api/download-zip?${params.toString()}`;
});

$('moveSelectedBtn').addEventListener('click', async () => {
  if (selectedPaths.size === 0) return;
  const destDir = prompt(t('promptMoveDest'), currentPath);
  if (destDir === null) return;
  try {
    await apiJson('/api/move', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paths: Array.from(selectedPaths), destDir: destDir.trim() }),
    });
    await loadFolder(currentPath);
    showToast('Moved successfully');
  } catch (err) {
    showToast(err.message);
  }
});

$('deleteSelectedBtn').addEventListener('click', async () => {
  if (selectedPaths.size === 0) return;
  if (!confirm(t('confirmDelete'))) return;
  try {
    await apiJson('/api/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paths: Array.from(selectedPaths) }),
    });
    await loadFolder(currentPath);
  } catch (err) {
    showToast(err.message);
  }
});

// Global Ctrl+V / Cmd+V Paste Upload (Screenshots & Quick Text)
window.addEventListener('paste', async (e) => {
  const tag = (document.activeElement && document.activeElement.tagName) || '';
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA';
  const items = e.clipboardData ? Array.from(e.clipboardData.items || []) : [];

  const imgItem = items.find((it) => it.type && it.type.startsWith('image/'));
  if (imgItem) {
    e.preventDefault();
    const blob = imgItem.getAsFile();
    if (!blob) return;
    const ext = (blob.type.split('/')[1] || 'png').replace(/[^a-z0-9]/gi, '');
    const file = new File([blob], `pasted-image-${Date.now()}.${ext}`, { type: blob.type });
    startUploadQueue([{ file, relPath: file.name }]);
    return;
  }

  if (!isTyping && e.clipboardData) {
    const text = e.clipboardData.getData('text/plain');
    if (text && text.trim()) {
      e.preventDefault();
      try {
        await apiJson('/api/snippet', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: text.trim() }),
        });
        showToast('Pasted text shared!');
      } catch (err) {
        showToast(err.message);
      }
    }
  }
});

// Init
(async function init() {
  applyTheme();
  applySoundLabel();
  if (viewMode === 'grid') {
    $('gridViewBtn').classList.add('active');
    $('listViewBtn').classList.remove('active');
  }
  applyTranslations();
  try {
    const ok = await loadInfo();
    if (ok) await loadFolder('');
  } catch (err) {
    showToast(err.message);
  }
})();
