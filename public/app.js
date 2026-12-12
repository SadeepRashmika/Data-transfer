'use strict';

const I18N = {
  en: {
    zeroDataBadge: '0% Internet Data • Local Wi-Fi',
    liveSync: 'Live Sync',
    hostAdmin: 'Host Admin',
    logout: 'Log Out',
    statDevices: 'Connected Devices',
    statTransferred: 'Session Data Moved',
    statFolderItems: 'Current Folder',
    statDisk: 'Host Disk Free',
    statSecurity: 'Access Security',
    verifySha: 'Verify SHA-256',
    moveSelected: 'Move',
    promptMoveDest: 'Enter destination folder path (empty for root folder):',
    setPin: 'Set Password',
    changePin: 'Change Password',
    pinTitle: 'Password Required',
    pinDesc: 'Enter the access password set on the host laptop to log in and view shared folders.',
    loginPlaceholder: 'Enter password...',
    unlock: 'Log In',
    capsLockOn: 'Caps Lock is ON',
    pwdModalTitle: 'Set Access Password',
    pwdModalDesc: 'Give this password to the other person so they must log in before viewing or uploading files.',
    pwdFieldLabel: 'Access Password',
    pwdSetupHint: 'Updating the password will automatically require all other devices to log in again.',
    generatePwd: 'Generate',
    removePwd: 'Remove Password',
    savePwd: 'Save Password',
    openBannerTitle: 'No Password Set Yet',
    openBannerDesc: 'Anyone on the same Wi-Fi can open this link without logging in. Set a password to protect your shared files.',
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
    copied: 'Copied!',
    download: 'Download',
    downloadZip: 'ZIP',
    preview: 'Preview',
    rename: 'Rename',
    deleteBtn: 'Delete',
    emptyFolder: 'This folder is empty. Drop files or folders above to upload.',
    filterPlaceholder: 'Filter files...',
    promptFolderName: 'Enter new folder name:',
    promptRename: 'Enter new name:',
    confirmDelete: 'Delete selected item(s)? This cannot be undone.',
    uploadDone: 'Upload completed!',
    uploadCancelled: 'Upload cancelled.',
    pwdRequiredErr: 'Please enter a password (or click Remove Password).',
    pwdSavedToast: 'Access password enabled! Other devices must now log in.',
    pwdRemovedToast: 'Password removed (Open LAN mode).',
    authChangedNotice: 'Password updated by host. Please log in again.',
    loggedOutToast: 'Logged out successfully.',
    sortUploadAsc: 'Upload Order',
    sortUploadDesc: 'Latest First',
    sortNameAsc: 'Name (A–Z)',
    sortSizeDesc: 'Largest First',
    sortMtimeDesc: 'Newest Modified',
    autoCleanLabel: 'Auto-clean session uploads on server exit (downloads kept)',
    clearUploadsBtn: 'Clear Session Uploads',
    stopServerBtn: 'Stop & Clean Server',
    sessionBadge: 'Session',
    clearUploadsConfirm: 'Remove temporary files uploaded during this session? Pre-existing and downloaded files will NOT be deleted.',
    stopServerConfirm: 'Stop the transfer server now? Temporary session uploads will be cleaned (downloaded & pre-existing files stay safe).',
    serverStoppedNotice: 'Server stopped and session uploads cleaned.',
  },
  si: {
    zeroDataBadge: 'Internet Data 0% • Local Wi-Fi',
    liveSync: 'සජීවී සම්බන්ධතාව',
    hostAdmin: 'ප්‍රධාන ලැප්ටොප්',
    logout: 'Log Out',
    statDevices: 'සම්බන්ධිත උපාංග',
    statTransferred: 'හුවමාරු කළ Data',
    statFolderItems: 'වත්මන් Folder එක',
    statDisk: 'ඉතිරි Disk ඉඩ',
    statSecurity: 'Password ආරක්ෂාව',
    verifySha: 'SHA-256 පරීක්ෂාව',
    moveSelected: 'Move කරන්න',
    promptMoveDest: 'ගෙන යා යුතු Folder path එක ලියන්න (මුල් Folder එකට නම් හිස්ව OK ඔබන්න):',
    setPin: 'Password දමන්න',
    changePin: 'Password මාරු',
    pinTitle: 'Password එක අවශ්‍යයි',
    pinDesc: 'Shared folders වෙත පිවිසීමට ප්‍රධාන ලැප්ටොප් එකෙන් ලබා දුන් Password එක ඇතුළත් කර Log වන්න.',
    loginPlaceholder: 'Password එක ලියන්න...',
    unlock: 'Log වන්න',
    capsLockOn: 'Caps Lock ON වී ඇත',
    pwdModalTitle: 'පිවිසුම් Password එක සකසන්න',
    pwdModalDesc: 'අනිත් පුද්ගලයාට Files බැලීමට හෝ Upload කිරීමට පෙර Log වීමට අවශ්‍ය Password එක මෙතන ලබා දෙන්න.',
    pwdFieldLabel: 'Access Password එක',
    pwdSetupHint: 'Password එක වෙනස් කළ විට අනිත් සියලු උපාංග නැවත Log විය යුතුය.',
    generatePwd: 'අලුත් එකක්',
    removePwd: 'Password ඉවත් කරන්න',
    savePwd: 'Password Save කරන්න',
    openBannerTitle: 'තවම Password එකක් දමා නැත',
    openBannerDesc: 'එකම Wi-Fi ජාලයේ ඕනෑම අයෙකුට Password නැතිව පිවිසිය හැක. ආරක්ෂාව සඳහා Password එකක් සකසන්න.',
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
    cancel: 'අවලංගු කරන්න',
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
    confirmDelete: 'තෝරාගත් Item(s) මැකීමට ඔබට විශ්වාසද?',
    uploadDone: 'Upload සම්පූර්ණයි!',
    uploadCancelled: 'Upload නවත්වන ලදී.',
    pwdRequiredErr: 'කරුණාකර Password එකක් ඇතුළත් කරන්න.',
    pwdSavedToast: 'Password ආරක්ෂාව සක්‍රීය කරන ලදී!',
    pwdRemovedToast: 'Password ඉවත් කරන ලදී (Open LAN).',
    authChangedNotice: 'Host විසින් Password එක වෙනස් කර ඇත. කරුණාකර නැවත Log වන්න.',
    loggedOutToast: 'සාර්ථකව Log Out විය.',
    sortUploadAsc: 'Upload කළ පිළිවෙල',
    sortUploadDesc: 'අලුත්ම ඒවා මුලින්',
    sortNameAsc: 'නම (A–Z)',
    sortSizeDesc: 'විශාලම ඒවා මුලින්',
    sortMtimeDesc: 'අලුතින් වෙනස් කළ',
    autoCleanLabel: 'Server එක වැසූ විට Upload කළ files මකන්න (Download කළ ඒවා රැඳේ)',
    clearUploadsBtn: 'Upload කළ ඒවා මකන්න',
    stopServerBtn: 'Server නවත්වන්න',
    sessionBadge: 'Session',
    clearUploadsConfirm: 'මෙම session එකේ upload කළ තාවකාලික files මකන්නද? කලින් තිබූ හා Download කළ files මැකෙන්නේ නැත.',
    stopServerConfirm: 'Server එක නවත්වන්නද? මෙම session එකේ upload කළ files ඉවත් වන අතර download කළ හා පෙර තිබූ files සුරක්ෂිතව පවතී.',
    serverStoppedNotice: 'Server එක නවත්වන ලදී.',
  },
};

let lang = localStorage.getItem('dt_lang') || 'en';
let theme = localStorage.getItem('dt_theme') || 'dark';
let viewMode = localStorage.getItem('dt_view') || 'list';
let soundEnabled = localStorage.getItem('dt_sound') !== 'off';
let sortKey = localStorage.getItem('dt_sort_key') || 'upload';
let sortAsc = localStorage.getItem('dt_sort_asc') !== 'desc';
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
let currentHostPassword = '';
let hostPeekVisible = false;
let autoPromptShown = false;

const $ = (id) => document.getElementById(id);

function t(key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  const label = theme === 'dark' ? '☀ Light' : '🌙 Dark';
  $('themeToggle').textContent = label;
  if ($('loginThemeToggle')) $('loginThemeToggle').textContent = label;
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
    $('diskUsedBar').style.width = '0%';
    return;
  }
  $('statDiskFree').textContent = formatBytes(disk.freeBytes);
  $('statDiskTotal').textContent = `of ${formatBytes(disk.totalBytes)}`;
  const usedPct = Math.max(0, Math.min(100, ((disk.totalBytes - disk.freeBytes) / disk.totalBytes) * 100));
  $('diskUsedBar').style.width = `${usedPct.toFixed(1)}%`;
}

function renderQrForUrl(url) {
  if (!window.LocalShareQR || !url) return;
  try {
    $('qrBox').innerHTML = window.LocalShareQR.renderSvg(url, 128);
    $('qrLabel').textContent = url.replace(/^https?:\/\//, '');
    $('qrPanel').classList.remove('hidden');
    document.querySelectorAll('.url-chip').forEach((chip) => {
      chip.classList.toggle('active-qr', chip.dataset.url === url);
    });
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
  $('pinInput').placeholder = t('loginPlaceholder');
  if (serverInfo) {
    renderPinStatus(Boolean(serverInfo.passwordRequired || serverInfo.pinRequired));
  }
  renderBreadcrumbs();
  renderExplorer();
}

function showToast(msg) {
  const toast = $('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add('hidden'), 2800);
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

function linkifyText(str) {
  const escaped = escapeHtml(str);
  return escaped.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
}

function getFileIconBadge(item) {
  if (item.isDirectory) {
    return `<span class="file-icon-badge icon-folder"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></span>`;
  }
  const ext = (item.name.split('.').pop() || '').toLowerCase();
  if (['mp4', 'mkv', 'mov', 'avi', 'webm'].includes(ext)) {
    return `<span class="file-icon-badge icon-video"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg></span>`;
  }
  if (['mp3', 'wav', 'flac', 'm4a', 'ogg'].includes(ext)) {
    return `<span class="file-icon-badge icon-audio"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></span>`;
  }
  if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'].includes(ext)) {
    return `<span class="file-icon-badge icon-image"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></span>`;
  }
  if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) {
    return `<span class="file-icon-badge icon-zip"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8v13H3V8"/><path d="M1 3h22v5H1z"/><path d="M10 12h4"/></svg></span>`;
  }
  if (ext === 'pdf') {
    return `<span class="file-icon-badge icon-pdf"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></span>`;
  }
  if (['js', 'ts', 'py', 'html', 'css', 'json', 'md', 'sh', 'bat'].includes(ext)) {
    return `<span class="file-icon-badge icon-code"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span>`;
  }
  return `<span class="file-icon-badge icon-file"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg></span>`;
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

function showLoginScreen(hostName = '') {
  if (sseSource) {
    sseSource.close();
    sseSource = null;
  }
  $('appShell').classList.add('hidden');
  $('pinOverlay').classList.remove('hidden');
  if (hostName) {
    $('loginHostBadge').textContent = `Host: ${hostName}`;
    $('loginHostBadge').classList.remove('hidden');
  }
  $('pinInput').value = '';
  $('pinError').classList.add('hidden');
  setTimeout(() => $('pinInput').focus(), 40);
}

async function apiJson(url, options = {}) {
  const res = await fetch(url, options);
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && url !== '/api/auth') {
    showLoginScreen(serverInfo && serverInfo.hostName);
    throw new Error(data.error || 'Unauthorized');
  }
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

// --- In-App Action Modal (replaces native prompt & confirm) ---
function openActionModal({ title, desc = '', defaultValue = '', showInput = false, confirmText = 'OK', danger = false }) {
  return new Promise((resolve) => {
    const overlay = $('actionModalOverlay');
    const input = $('actionModalInput');
    const confirmBtn = $('actionModalConfirmBtn');

    $('actionModalTitle').textContent = title;
    $('actionModalDesc').textContent = desc;
    confirmBtn.textContent = confirmText;
    confirmBtn.className = danger ? 'btn btn-danger' : 'btn btn-primary';

    if (showInput) {
      input.classList.remove('hidden');
      input.value = defaultValue;
    } else {
      input.classList.add('hidden');
      input.value = '';
    }

    overlay.classList.remove('hidden');
    if (showInput) {
      setTimeout(() => {
        input.focus();
        input.select();
      }, 30);
    } else {
      setTimeout(() => confirmBtn.focus(), 30);
    }

    const cleanup = () => {
      overlay.classList.add('hidden');
      $('actionModalForm').removeEventListener('submit', onSubmit);
      $('actionModalCancelBtn').removeEventListener('click', onCancel);
      $('closeActionModalBtn').removeEventListener('click', onCancel);
      overlay.removeEventListener('click', onBackdrop);
    };

    const onSubmit = (e) => {
      e.preventDefault();
      const val = showInput ? input.value : true;
      cleanup();
      resolve(val);
    };

    const onCancel = () => {
      cleanup();
      resolve(null);
    };

    const onBackdrop = (e) => {
      if (e.target === overlay) onCancel();
    };

    $('actionModalForm').addEventListener('submit', onSubmit);
    $('actionModalCancelBtn').addEventListener('click', onCancel);
    $('closeActionModalBtn').addEventListener('click', onCancel);
    overlay.addEventListener('click', onBackdrop);
  });
}

// --- Host Password Setup Modal ---
function generateReadablePassword() {
  const words = ['NOVA', 'LUNA', 'STAR', 'WIFI', 'FAST', 'LINK', 'BLUE', 'SYNC'];
  const word = words[Math.floor(Math.random() * words.length)];
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${word}-${num}`;
}

function openPasswordModal() {
  const overlay = $('passwordModalOverlay');
  const input = $('hostPwdInput');
  $('pwdSetupError').classList.add('hidden');
  input.value = currentHostPassword || '';
  input.type = 'password';
  if (currentHostPassword) {
    $('disablePwdBtn').classList.remove('hidden');
  } else {
    $('disablePwdBtn').classList.add('hidden');
  }
  overlay.classList.remove('hidden');
  setTimeout(() => input.focus(), 40);
}

function closePasswordModal(markSkipped = false) {
  $('passwordModalOverlay').classList.add('hidden');
  if (markSkipped) {
    sessionStorage.setItem('dt_pwd_prompt_skipped', '1');
  }
}

async function saveHostPassword(nextPassword) {
  const res = await apiJson('/api/password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: nextPassword }),
  });
  currentHostPassword = res.currentPassword || '';
  if (serverInfo) {
    serverInfo.pinRequired = Boolean(res.pinRequired);
    serverInfo.passwordRequired = Boolean(res.passwordRequired);
  }
  renderPinStatus(Boolean(res.passwordRequired));
  closePasswordModal(false);
  showToast(res.passwordRequired ? t('pwdSavedToast') : t('pwdRemovedToast'));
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

function renderHostPasswordPeek(passwordRequired) {
  const row = $('hostPwdPeekRow');
  if (!serverInfo || !serverInfo.isLocalhost || !passwordRequired || !currentHostPassword) {
    row.classList.add('hidden');
    return;
  }
  row.classList.remove('hidden');
  $('hostPwdValue').textContent = hostPeekVisible
    ? currentHostPassword
    : '•'.repeat(Math.max(6, Math.min(12, currentHostPassword.length)));
}

function renderPinStatus(pinRequired) {
  $('statPinLabel').textContent = pinRequired ? 'Password Locked' : 'Open LAN';
  $('statPinIcon').textContent = pinRequired ? '🔒' : '🔓';
  if (serverInfo && serverInfo.isLocalhost) {
    $('togglePinBtn').classList.remove('hidden');
    $('togglePinBtn').textContent = pinRequired ? t('changePin') : t('setPin');
    $('openSecurityBanner').classList.toggle('hidden', pinRequired);
    $('logoutBtn').classList.add('hidden');
    renderHostPasswordPeek(pinRequired);
  } else {
    // Allow setting initial password from any device when none is set yet
    $('togglePinBtn').classList.toggle('hidden', pinRequired);
    $('togglePinBtn').textContent = t('setPin');
    $('openSecurityBanner').classList.toggle('hidden', pinRequired);
    $('hostPwdPeekRow').classList.add('hidden');
    $('logoutBtn').classList.toggle('hidden', !pinRequired);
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
      <pre class="snippet-text">${linkifyText(s.text)}</pre>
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

function getActivityDotClass(action) {
  if (action === 'uploaded') return 'dot-upload';
  if (action === 'deleted') return 'dot-delete';
  if (action.includes('password') || action === 'logged-in') return 'dot-auth';
  return '';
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
    const dotClass = getActivityDotClass(e.action || '');
    row.innerHTML = `
      <div class="activity-top">
        <span class="activity-actor"><span class="activity-dot ${dotClass}"></span><strong>${escapeHtml(e.actor)}</strong></span>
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
    if (s.currentPassword !== undefined) {
      currentHostPassword = s.currentPassword;
    }
    if (serverInfo) {
      serverInfo.pinRequired = Boolean(s.pinRequired);
      serverInfo.passwordRequired = Boolean(s.passwordRequired || s.pinRequired);
    }
    renderPinStatus(Boolean(s.pinRequired || s.passwordRequired));
    if (s.sharedRoot && $('rootPathInput')) {
      $('rootPathInput').value = s.sharedRoot;
    }
    if (s.autoCleanOnExit !== undefined || s.sessionUploadCount !== undefined) {
      renderHostSessionBar(
        s.autoCleanOnExit !== undefined ? s.autoCleanOnExit : $('autoCleanToggle').checked,
        s.sessionUploadCount !== undefined ? s.sessionUploadCount : 0
      );
    }
  });

  sseSource.addEventListener('server-stopping', () => {
    showToast(t('serverStoppedNotice'));
    $('sseStatusPill').textContent = 'Stopped';
  });

  sseSource.addEventListener('auth-required', () => {
    showLoginScreen(serverInfo && serverInfo.hostName);
    showToast(t('authChangedNotice'));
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
  const pwdRequired = Boolean(info.passwordRequired || info.pinRequired);

  if (!info.authorized && pwdRequired) {
    showLoginScreen(info.hostName);
    return false;
  }

  $('pinOverlay').classList.add('hidden');
  $('appShell').classList.remove('hidden');

  if (info.isLocalhost) {
    currentHostPassword = info.currentPassword || '';
    $('hostRolePill').classList.remove('hidden');
  } else {
    currentHostPassword = '';
    $('hostRolePill').classList.add('hidden');
  }

  $('hostMeta').textContent = `Host: ${info.hostName} (${info.platform === 'darwin' ? 'macOS' : info.platform === 'win32' ? 'Windows' : info.platform})`;

  renderPinStatus(pwdRequired);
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
    for (const u of allLinks) {
      const chip = document.createElement('div');
      chip.className = 'url-chip';
      chip.dataset.url = u.url;
      chip.innerHTML = `
        <code>${escapeHtml(u.url)}</code>
        <span class="iface">${escapeHtml(u.name)}</span>
        <button class="btn btn-secondary btn-xs">${escapeHtml(t('copy'))}</button>
      `;
      chip.querySelector('code').style.cursor = 'pointer';
      chip.querySelector('code').title = 'Show QR Code';
      chip.querySelector('code').addEventListener('click', () => renderQrForUrl(u.url));
      const copyBtn = chip.querySelector('button');
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(u.url);
          copyBtn.textContent = '✓ ' + t('copied');
          setTimeout(() => { copyBtn.textContent = t('copy'); }, 1500);
        } catch {
          prompt('Copy URL:', u.url);
        }
      });
      urlList.appendChild(chip);
    }
    renderQrForUrl(info.urls[0].url);
  }

  if (info.isLocalhost && info.sharedRoot) {
    $('hostRootBar').classList.remove('hidden');
    $('rootPathInput').value = info.sharedRoot;
    $('hostSessionBar').classList.remove('hidden');
    renderHostSessionBar(info.autoCleanOnExit !== false, info.sessionUploadCount || 0);
  } else {
    $('hostSessionBar').classList.add('hidden');
  }

  if (info.isLocalhost && !pwdRequired && !autoPromptShown && !sessionStorage.getItem('dt_pwd_prompt_skipped')) {
    autoPromptShown = true;
    openPasswordModal();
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
    if (sortKey === 'upload') {
      cmp = (a.uploadOrder || a.mtime || 0) - (b.uploadOrder || b.mtime || 0);
      if (cmp === 0) cmp = a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
    } else if (sortKey === 'size') {
      cmp = a.size - b.size;
    } else if (sortKey === 'mtime') {
      cmp = a.mtime - b.mtime;
    } else {
      cmp = a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
    }
    return sortAsc ? cmp : -cmp;
  });
  return list;
}

function syncSortSelect() {
  const select = $('sortSelect');
  if (!select) return;
  const val = `${sortKey}:${sortAsc ? 'asc' : 'desc'}`;
  const hasOption = Array.from(select.options).some((opt) => opt.value === val);
  if (hasOption) select.value = val;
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
  const nextName = await openActionModal({
    title: t('rename'),
    desc: t('promptRename'),
    defaultValue: item.name,
    showInput: true,
    confirmText: t('rename'),
  });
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
  const ok = await openActionModal({
    title: t('deleteBtn'),
    desc: `${t('confirmDelete')} (${item.name})`,
    showInput: false,
    confirmText: t('deleteBtn'),
    danger: true,
  });
  if (!ok) return;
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
    const sessionTag = item.isSessionUpload
      ? `<span class="session-tag" title="Auto-cleans on server exit">${escapeHtml(t('sessionBadge'))}</span>`
      : '';
    link.innerHTML = `${getFileIconBadge(item)}<span>${escapeHtml(item.name)}</span>${sessionTag}`;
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
    icon.innerHTML = getFileIconBadge(item);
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

const CHUNK_THRESHOLD = 4 * 1024 * 1024;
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

function toggleThemeHandler() {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('dt_theme', theme);
  applyTheme();
}

function toggleLangHandler() {
  lang = lang === 'en' ? 'si' : 'en';
  localStorage.setItem('dt_lang', lang);
  applyTranslations();
}

$('themeToggle').addEventListener('click', toggleThemeHandler);
$('loginThemeToggle').addEventListener('click', toggleThemeHandler);
$('langToggle').addEventListener('click', toggleLangHandler);
$('loginLangToggle').addEventListener('click', toggleLangHandler);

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
    localStorage.setItem('dt_sort_key', sortKey);
    localStorage.setItem('dt_sort_asc', sortAsc ? 'asc' : 'desc');
    syncSortSelect();
    renderExplorer();
  });
});

$('sortSelect').addEventListener('change', (e) => {
  const [key, dir] = String(e.target.value || 'upload:asc').split(':');
  sortKey = key || 'upload';
  sortAsc = dir !== 'desc';
  localStorage.setItem('dt_sort_key', sortKey);
  localStorage.setItem('dt_sort_asc', sortAsc ? 'asc' : 'desc');
  renderExplorer();
});

// Login password visibility + Caps Lock detection
$('toggleLoginPwdVis').addEventListener('click', () => {
  const input = $('pinInput');
  input.type = input.type === 'password' ? 'text' : 'password';
});

$('pinInput').addEventListener('keyup', (e) => {
  if (typeof e.getModifierState === 'function') {
    $('capsLockHint').classList.toggle('hidden', !e.getModifierState('CapsLock'));
  }
});

$('pinForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('pinError').classList.add('hidden');
  const submitBtn = $('loginSubmitBtn');
  submitBtn.disabled = true;
  try {
    await apiJson('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: $('pinInput').value }),
    });
    $('pinInput').value = '';
    const ok = await loadInfo();
    if (ok) await loadFolder('');
  } catch (err) {
    $('pinError').textContent = err.message;
    $('pinError').classList.remove('hidden');
    const card = $('loginCard');
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
  } finally {
    submitBtn.disabled = false;
  }
});

$('logoutBtn').addEventListener('click', async () => {
  try {
    await apiJson('/api/logout', { method: 'POST' });
  } catch {}
  showLoginScreen(serverInfo && serverInfo.hostName);
  showToast(t('loggedOutToast'));
});

// Host Password Modal listeners
$('togglePinBtn').addEventListener('click', openPasswordModal);
$('bannerSetPwdBtn').addEventListener('click', openPasswordModal);
$('closePwdModalBtn').addEventListener('click', () => closePasswordModal(true));
$('skipPwdBtn').addEventListener('click', () => closePasswordModal(true));
$('passwordModalOverlay').addEventListener('click', (e) => {
  if (e.target === $('passwordModalOverlay')) closePasswordModal(true);
});

$('toggleHostPwdVis').addEventListener('click', () => {
  const input = $('hostPwdInput');
  input.type = input.type === 'password' ? 'text' : 'password';
});

$('genPwdBtn').addEventListener('click', () => {
  const input = $('hostPwdInput');
  input.value = generateReadablePassword();
  input.type = 'text';
  $('pwdSetupError').classList.add('hidden');
});

$('copyModalPwdBtn').addEventListener('click', async () => {
  const val = $('hostPwdInput').value.trim();
  if (!val) return;
  try {
    await navigator.clipboard.writeText(val);
    showToast(t('copied'));
  } catch {
    prompt('Copy password:', val);
  }
});

$('pwdSetupForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('pwdSetupError').classList.add('hidden');
  const nextPwd = $('hostPwdInput').value.trim();
  if (!nextPwd) {
    $('pwdSetupError').textContent = t('pwdRequiredErr');
    $('pwdSetupError').classList.remove('hidden');
    return;
  }
  try {
    await saveHostPassword(nextPwd);
  } catch (err) {
    $('pwdSetupError').textContent = err.message;
    $('pwdSetupError').classList.remove('hidden');
  }
});

$('disablePwdBtn').addEventListener('click', async () => {
  try {
    await saveHostPassword('');
  } catch (err) {
    $('pwdSetupError').textContent = err.message;
    $('pwdSetupError').classList.remove('hidden');
  }
});

$('togglePeekVisBtn').addEventListener('click', () => {
  hostPeekVisible = !hostPeekVisible;
  renderHostPasswordPeek(Boolean(serverInfo && (serverInfo.passwordRequired || serverInfo.pinRequired)));
});

function renderHostSessionBar(autoClean, count) {
  const toggle = $('autoCleanToggle');
  const pill = $('sessionUploadCountPill');
  const clearBtn = $('clearUploadsBtn');
  if (toggle) toggle.checked = Boolean(autoClean);
  if (pill) pill.textContent = `${count} session upload${count === 1 ? '' : 's'}`;
  if (clearBtn) clearBtn.disabled = count === 0;
}

$('autoCleanToggle').addEventListener('change', async (e) => {
  try {
    const res = await apiJson('/api/auto-clean', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled: e.target.checked }),
    });
    renderHostSessionBar(res.autoCleanOnExit, res.sessionUploadCount || 0);
    showToast(res.autoCleanOnExit ? 'Auto-clean on exit: ON' : 'Auto-clean on exit: OFF (uploads will be kept)');
  } catch (err) {
    showToast(err.message);
  }
});

$('clearUploadsBtn').addEventListener('click', async () => {
  const ok = await openActionModal({
    title: t('clearUploadsBtn'),
    desc: t('clearUploadsConfirm'),
    showInput: false,
    confirmText: t('clearUploadsBtn'),
    danger: true,
  });
  if (!ok) return;
  try {
    const res = await apiJson('/api/clear-uploads', { method: 'POST' });
    renderHostSessionBar($('autoCleanToggle').checked, res.sessionUploadCount || 0);
    await loadFolder(currentPath);
    showToast(`Cleared ${res.removedFiles || 0} session upload(s)`);
  } catch (err) {
    showToast(err.message);
  }
});

$('stopServerBtn').addEventListener('click', async () => {
  const ok = await openActionModal({
    title: t('stopServerBtn'),
    desc: t('stopServerConfirm'),
    showInput: false,
    confirmText: t('stopServerBtn'),
    danger: true,
  });
  if (!ok) return;
  try {
    await apiJson('/api/shutdown', { method: 'POST' });
    showToast(t('serverStoppedNotice'));
  } catch (err) {
    showToast(err.message);
  }
});

$('copyHostPwdBtn').addEventListener('click', async () => {
  if (!currentHostPassword) return;
  try {
    await navigator.clipboard.writeText(currentHostPassword);
    showToast(t('copied'));
  } catch {
    prompt('Copy password:', currentHostPassword);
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
  const name = await openActionModal({
    title: t('newFolder'),
    desc: t('promptFolderName'),
    showInput: true,
    confirmText: 'Create',
  });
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
  const destDir = await openActionModal({
    title: t('moveSelected'),
    desc: t('promptMoveDest'),
    defaultValue: currentPath,
    showInput: true,
    confirmText: t('moveSelected'),
  });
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
  const ok = await openActionModal({
    title: t('deleteSelected'),
    desc: `${t('confirmDelete')} (${selectedPaths.size} item(s))`,
    showInput: false,
    confirmText: t('deleteSelected'),
    danger: true,
  });
  if (!ok) return;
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
  if (!$('pinOverlay').classList.contains('hidden')) return;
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
  syncSortSelect();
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
