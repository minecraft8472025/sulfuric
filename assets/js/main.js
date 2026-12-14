/* Sulfuric Proxy - main app (static, no backend) */
(() => {
  'use strict';

  // ---------- Config / State ----------
  const APP_NAME = 'Sulfuric Proxy';
  const SETTINGS_KEY = 'pikachuproxy_settings_v1';
  const FAV_KEY = 'pikachuproxy_favorites_v1';
  const RECENT_KEY = 'pikachuproxy_recents_v1';
  const GAME_FAV_KEY = 'pikachuproxy_gamefav_v1';

  const DEFAULTS = {
    theme: 'electric',
    customTheme: { bg:'#0a0a12', bg2:'#121225', bg3:'#181833', surface:'#171733', surface2:'#1d1d3a', text:'#eef2ff', muted:'#9bb0d0', accent:'#00ff00', accent2:'#0000ff', glow:'#00ff66' },
    engine: 'ultraviolet', // ultraviolet | scramjet (uv more reliable default)
    searchEngine: 'https://duckduckgo.com/?q=',
    wispUrl: 'wss://anura.pro/wisp/',
    wispMigratedV2: true,
    autoCloak: false,
    confirmLeave: false,
    hideOnTabSwitch: true,
    hiddenCloak: 'drive',
    returnHomeOnVisible: true,
    startupHomeOnly: true,
    homeButtonAction: 'home',
    homeButtonUrl: 'https://duckduckgo.com/',
    panicKey: '`',
    panicUrl: 'https://classroom.google.com',
    particles: true,
    particleOptions: { style: 'web', density: 1, speed: 1, size: 1, opacity: 0.85, colorMode: 'theme', customColor: '#e6e33a' },
    cursor: true,
    compact: false,
    animations: true,
    openMode: 'embed',
    cloakTitle: '',
    cloakIcon: ''
  };

  const WISP_PRESETS = [
    { name: 'RHW', url: 'wss://wisp.rhw.one/' },
    { name: 'Mercury', url: 'wss://wisp.mercurywork.shop/' },
    { name: 'Anura', url: 'wss://anura.pro/wisp/' },
    { name: 'Terbium', url: 'wss://wisp.terbiumon.top/wisp/' },
    { name: 'Plox', url: 'wss://wisp.plo.xz/wisp/' }
  ];

  const SEARCH_ENGINES = [
    { name: 'DuckDuckGo (default)', url: 'https://duckduckgo.com/?q=' },
    { name: 'Google', url: 'https://www.google.com/search?q=' },
    { name: 'Bing', url: 'https://www.bing.com/search?q=' },
    { name: 'Brave', url: 'https://search.brave.com/search?q=' },
    { name: 'Startpage', url: 'https://www.startpage.com/search?q=' },
    { name: 'Yahoo', url: 'https://search.yahoo.com/search?p=' }
  ];

  const QUICK_LINKS = [
    { name: 'YouTube', url: 'https://www.youtube.com', icon: '▶️', color: '#ff4444' },
    { name: 'Google', url: 'https://www.google.com', icon: '🔎', color: '#4285f4' },
    { name: 'Discord', url: 'https://discord.com/app', icon: '💬', color: '#5865f2' },
    { name: 'TikTok', url: 'https://www.tiktok.com', icon: '🎵', color: '#ff2d55' },
    { name: 'Spotify', url: 'https://open.spotify.com', icon: '🎧', color: '#1db954' },
    { name: 'Reddit', url: 'https://www.reddit.com', icon: '🟠', color: '#ff4500' },
    { name: 'Twitch', url: 'https://www.twitch.tv', icon: '🎮', color: '#9146ff' },
    { name: 'GitHub', url: 'https://github.com', icon: '🐙', color: '#e6edf3' },
    { name: 'X / Twitter', url: 'https://x.com', icon: '𝕏', color: '#e7e9ea' },
    { name: 'Netflix', url: 'https://www.netflix.com', icon: '🎬', color: '#e50914' },
    { name: 'DuckDuckGo', url: 'https://duckduckgo.com', icon: '🦆', color: '#de5833' },
    { name: 'Wikipedia', url: 'https://en.wikipedia.org', icon: '📚', color: '#ffffff' }
  ];

  const APPS = [
    ...QUICK_LINKS,
    { name: 'Instagram', url: 'https://www.instagram.com', icon: '📸', color: '#e1306c' },
    { name: 'Pinterest', url: 'https://www.pinterest.com', icon: '📌', color: '#e60023' },
    { name: 'Snapchat', url: 'https://www.snapchat.com', icon: '👻', color: '#fffc00' },
    { name: 'Roblox', url: 'https://www.roblox.com', icon: '🟥', color: '#e2231a' },
    { name: 'Monkeytype', url: 'https://monkeytype.com', icon: '⌨️', color: '#e2b714' },
    { name: 'SoundCloud', url: 'https://soundcloud.com', icon: '☁️', color: '#ff5500' },
    { name: 'YouTube Music', url: 'https://music.youtube.com', icon: '🎶', color: '#ff0000' },
    { name: 'Gmail', url: 'https://mail.google.com', icon: '✉️', color: '#ea4335' },
    { name: 'Prime Video', url: 'https://www.primevideo.com', icon: '📺', color: '#00a8e1' },
    { name: 'GeForce NOW', url: 'https://play.geforcenow.com', icon: '☁️', color: '#76b900' },
    { name: 'Coolmath', url: 'https://www.coolmathgames.com', icon: '🧮', color: '#4db6ff' },
    { name: 'Chess.com', url: 'https://www.chess.com', icon: '♟️', color: '#81b64c' }
  ];

  // Theme definitions
  const THEMES = [
    { id:'electric', name:'Electric', desc:'Sulfur yellow electric (default)', colors:{ bg:'#131106',bg2:'#1d1c0b',bg3:'#2a2a12',surface:'#201f0e',surface2:'#2e2d15',text:'#fdffe9',muted:'#c9c78e',accent:'#e6e33a',accent2:'#f2e14c',glow:'#eef06a',accentRgb:'230,227,58',accent2Rgb:'242,225,76' } },
    { id:'signal', name:'Signal', desc:'Blue and green accent', colors:{ bg:'#070712',bg2:'#0e0e22',bg3:'#16163a',surface:'#12122a',surface2:'#1a1a3d',text:'#eef6ff',muted:'#97a8d2',accent:'#00ff00',accent2:'#0000ff',glow:'#00ff66',accentRgb:'0,255,0',accent2Rgb:'0,0,255' } },
    { id:'cherri', name:'Cherri', desc:'Pink cherry vibe', colors:{ bg:'#220f17',bg2:'#3f1e2b',bg3:'#57293c',surface:'#341925',surface2:'#4a2435',text:'#f5e8ec',muted:'#c9a9b6',accent:'#e2588d',accent2:'#c44ac4',glow:'#ff7ab3',accentRgb:'226,88,141',accent2Rgb:'196,74,196' } },
    { id:'void', name:'Void', desc:'Monochrome dark', colors:{ bg:'#0c0c0c',bg2:'#131313',bg3:'#272727',surface:'#161616',surface2:'#232323',text:'#f0f0f0',muted:'#b0b0b0',accent:'#ffffff',accent2:'#adadad',glow:'#ffffff',accentRgb:'255,255,255',accent2Rgb:'173,173,173' } },
    { id:'midnight', name:'Midnight', desc:'Deep indigo night', colors:{ bg:'#0d0d1a',bg2:'#1a1a2f',bg3:'#252542',surface:'#151527',surface2:'#222242',text:'#e8e8ff',muted:'#b8b8d0',accent:'#7a7aff',accent2:'#9f66e0',glow:'#8a8aff',accentRgb:'122,122,255',accent2Rgb:'159,102,224' } },
    { id:'neon', name:'Neon', desc:'Cyan glow', colors:{ bg:'#101418',bg2:'#1a2228',bg3:'#243038',surface:'#182026',surface2:'#233038',text:'#e8f8ff',muted:'#a8c0cc',accent:'#00e5ff',accent2:'#00c7e0',glow:'#00f2ff',accentRgb:'0,229,255',accent2Rgb:'0,199,224' } },
    { id:'ocean', name:'Ocean', desc:'Blue waves', colors:{ bg:'#09131d',bg2:'#112233',bg3:'#19324a',surface:'#0f1d2e',surface2:'#18304a',text:'#e6f3ff',muted:'#9fb9d3',accent:'#4db6ff',accent2:'#2f8fff',glow:'#6fd0ff',accentRgb:'77,182,255',accent2Rgb:'47,143,255' } },
    { id:'forest', name:'Forest', desc:'Green and earthy', colors:{ bg:'#0d1510',bg2:'#16261a',bg3:'#213a28',surface:'#142018',surface2:'#1f3326',text:'#eaf7ee',muted:'#a7c7b1',accent:'#5fd47a',accent2:'#3bb36a',glow:'#7aff9a',accentRgb:'95,212,122',accent2Rgb:'59,179,106' } },
    { id:'ember', name:'Ember', desc:'Warm orange fire', colors:{ bg:'#170f0b',bg2:'#2a1a12',bg3:'#3f261a',surface:'#231510',surface2:'#382218',text:'#fff1e8',muted:'#d2b3a1',accent:'#ff8a4c',accent2:'#ff5e5e',glow:'#ffad6b',accentRgb:'255,138,76',accent2Rgb:'255,94,94' } },
    { id:'coral', name:'Coral', desc:'Soft coral pink', colors:{ bg:'#1a1113',bg2:'#2d1d21',bg3:'#402931',surface:'#25181d',surface2:'#38252d',text:'#fff0f2',muted:'#d2b5bd',accent:'#ff7a90',accent2:'#ff5f7a',glow:'#ff9aaa',accentRgb:'255,122,144',accent2Rgb:'255,95,122' } },
    { id:'golden', name:'Golden', desc:'Gold luxury', colors:{ bg:'#17140c',bg2:'#262113',bg3:'#38301a',surface:'#211c10',surface2:'#332c16',text:'#fff9dd',muted:'#d1c28e',accent:'#f5c84c',accent2:'#ffad33',glow:'#ffd96a',accentRgb:'245,200,76',accent2Rgb:'255,173,51' } },
    { id:'lavendar', name:'Lavender', desc:'Soft purple', colors:{ bg:'#14121a',bg2:'#231f30',bg3:'#342d47',surface:'#1e1a2a',surface2:'#2f2842',text:'#f6f1ff',muted:'#c6badf',accent:'#c59cff',accent2:'#9f7aea',glow:'#d5b3ff',accentRgb:'197,156,255',accent2Rgb:'159,122,234' } },
    { id:'lime', name:'Lime', desc:'Zesty green', colors:{ bg:'#10140c',bg2:'#1b2414',bg3:'#27351c',surface:'#171f11',surface2:'#24311a',text:'#f4ffe8',muted:'#bfd0a2',accent:'#b7ff4a',accent2:'#7dff5a',glow:'#d0ff70',accentRgb:'183,255,74',accent2Rgb:'125,255,90' } },
    { id:'magenta', name:'Magenta', desc:'Hot magenta', colors:{ bg:'#170b17',bg2:'#2a132a',bg3:'#3f1b3f',surface:'#231023',surface2:'#381a38',text:'#ffeefe',muted:'#d6b3d3',accent:'#ff4fd8',accent2:'#d94dff',glow:'#ff7ae8',accentRgb:'255,79,216',accent2Rgb:'217,77,255' } },
    { id:'mint', name:'Mint', desc:'Fresh mint', colors:{ bg:'#0b1513',bg2:'#132522',bg3:'#1b3732',surface:'#10201d',surface2:'#1a332e',text:'#ebfffa',muted:'#a9d1c7',accent:'#6dffcf',accent2:'#3fe0b0',glow:'#8affde',accentRgb:'109,255,207',accent2Rgb:'63,224,176' } },
    { id:'royal-blue', name:'Royal Blue', desc:'Bold royal blue', colors:{ bg:'#0a1020',bg2:'#121c38',bg3:'#1a2952',surface:'#101833',surface2:'#19264a',text:'#edf3ff',muted:'#afc1e6',accent:'#5a8dff',accent2:'#7a6dff',glow:'#7aa3ff',accentRgb:'90,141,255',accent2Rgb:'122,109,255' } },
    { id:'sea', name:'Sea', desc:'Teal ocean', colors:{ bg:'#091417',bg2:'#112327',bg3:'#18343a',surface:'#0f1f23',surface2:'#173136',text:'#eafcff',muted:'#a8cfd6',accent:'#4fd6e2',accent2:'#2fb8c8',glow:'#7aeaf3',accentRgb:'79,214,226',accent2Rgb:'47,184,200' } },
    { id:'violet', name:'Violet', desc:'Deep violet', colors:{ bg:'#120d1b',bg2:'#1f1630',bg3:'#2f2147',surface:'#1a1329',surface2:'#2a1f40',text:'#f3edff',muted:'#c2b2df',accent:'#9b6dff',accent2:'#c05dff',glow:'#b78aff',accentRgb:'155,109,255',accent2Rgb:'192,93,255' } },
    { id:'dunes', name:'Dunes', desc:'Sandy warm', colors:{ bg:'#16130e',bg2:'#262118',bg3:'#383021',surface:'#201b14',surface2:'#322b1f',text:'#fbf5e8',muted:'#d0c4a7',accent:'#e2c07a',accent2:'#d49a5a',glow:'#f0d08e',accentRgb:'226,192,122',accent2Rgb:'212,154,90' } },
    { id:'interstellar', name:'Interstellar', desc:'Monochrome starfield (gointerstellar.app)', colors:{ bg:'#171717',bg2:'#1f1f1f',bg3:'#2a2a2a',surface:'#222222',surface2:'#2e2e2e',text:'#ffffff',muted:'#a8a8a8',accent:'#ffffff',accent2:'#9fb4c8',glow:'#ffffff',accentRgb:'255,255,255',accent2Rgb:'159,180,200' } },
    { id:'lucide', name:'Lucide', desc:'Clean dark blue (Lucide vibe)', colors:{ bg:'#0f1115',bg2:'#171a21',bg3:'#21262f',surface:'#16191f',surface2:'#20252e',text:'#f3f6fb',muted:'#a8b3c7',accent:'#7aa2ff',accent2:'#a78bfa',glow:'#8fb2ff',accentRgb:'122,162,255',accent2Rgb:'167,139,250' } },
    { id:'dark', name:'Dark', desc:'Simple dark', colors:{ bg:'#0f1115',bg2:'#171a20',bg3:'#222733',surface:'#161a22',surface2:'#202633',text:'#f2f5fa',muted:'#a7b1c4',accent:'#7dd3fc',accent2:'#60a5fa',glow:'#7dd3fc',accentRgb:'125,211,252',accent2Rgb:'96,165,250' } },
    { id:'light', name:'Light', desc:'Clean light mode', colors:{ bg:'#f4f7fb',bg2:'#eaf0f8',bg3:'#dde7f3',surface:'#ffffff',surface2:'#f2f7fc',text:'#172033',muted:'#5e6f8a',accent:'#2563eb',accent2:'#0ea5a4',glow:'#60a5fa',accentRgb:'37,99,235',accent2Rgb:'14,165,164' } },
    { id:'amoled', name:'AMOLED', desc:'Pure black', colors:{ bg:'#000000',bg2:'#0a0a0a',bg3:'#141414',surface:'#080808',surface2:'#121212',text:'#f5f5f5',muted:'#a3a3a3',accent:'#00ff88',accent2:'#00c8ff',glow:'#00ff88',accentRgb:'0,255,136',accent2Rgb:'0,200,255' } },
    { id:'custom', name:'Custom', desc:'Your own colors', colors:null }
  ];
  // ---------- State ----------
  let settings = loadSettings();
  let recents = loadJSON(RECENT_KEY, []);
  let favorites = loadJSON(FAV_KEY, []);
  let gameFavorites = loadJSON(GAME_FAV_KEY, []);
  let allGames = [];
  let filteredGames = [];
  let gamesShown = 0;
  const GAMES_PAGE = 60;
  let currentGame = null;
  let tabs = [];
  let activeTabId = null;
  // Built-in page tabs (browser-style): which sulfuric:// pages are open + active
  const PAGE_ORDER = ['home', 'games', 'apps', 'settings'];
  let openPageTabs = settings.startupHomeOnly ? ['home'] : [...PAGE_ORDER];
  let activePageTab = 'home';
  let tabSeq = 1;
  let bareMuxConn = null;
  let proxyReady = false;
  let particleRAF = null;
  let mouseX = 0, mouseY = 0;

  // ---------- Helpers ----------
  function loadJSON(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
  }
  function saveJSON(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
  function loadSettings() {
    const s = loadJSON(SETTINGS_KEY, {});
    const merged = { ...DEFAULTS, ...s, customTheme: { ...DEFAULTS.customTheme, ...(s.customTheme || {}) }, particleOptions: { ...DEFAULTS.particleOptions, ...(s.particleOptions || {}) } };
    // Migrate the old default theme id to the new yellow default.
    // (Old id kept here only for migration; it is not shown in the UI.)
    if (merged.theme === 'pikachufan847' || merged.theme === 'pikachu') merged.theme = 'electric';
    // Wisp migration: the old defaults (RHW unreachable, Mercury rejects
    // WebSocket handshakes from the cdn.jsdelivr.net origin) break proxied
    // loads when the site runs on jsDelivr. Anura accepts that origin.
    if (!s.wispMigratedV2) {
      if (merged.wispUrl === 'wss://wisp.rhw.one/' || merged.wispUrl === 'wss://wisp.mercurywork.shop/') {
        merged.wispUrl = 'wss://anura.pro/wisp/';
      }
      merged.wispMigratedV2 = true;
    }
    if (!THEMES.some(t => t.id === merged.theme)) merged.theme = DEFAULTS.theme;
    if (!SEARCH_ENGINES.some(s => s.url === merged.searchEngine)) merged.searchEngine = DEFAULTS.searchEngine;
    return merged;
  }
  function saveSettings() { saveJSON(SETTINGS_KEY, settings); }
  function $(id) { return document.getElementById(id); }
  // In index.svg the page body lives inside <foreignObject>, so
  // document.body is null there. Fall back to the XHTML body element.
  function bodyEl() { return document.body || document.querySelector('body'); }
  // In index.svg (an SVG document) createElement() returns SVG elements
  // (no dataset/className semantics). Create real XHTML elements instead.
  function mkEl(tag) {
    return document.documentElement.namespaceURI === 'http://www.w3.org/2000/svg'
      ? document.createElementNS('http://www.w3.org/1999/xhtml', tag)
      : document.createElement(tag);
  }
  window.__mkEl = mkEl;
  function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function uid() { return 't' + Date.now().toString(36) + Math.random().toString(36).slice(2,7); }
  function normalizeUrl(input) {
    const v = input.trim();
    if (!v) return '';
    if (/^sulfuric:\/\//i.test(v)) return v;
    if (/^https?:\/\//i.test(v)) return v;
    if (/^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+/.test(v) && !v.includes(' ')) return 'https://' + v;
    return (settings.searchEngine || DEFAULTS.searchEngine) + encodeURIComponent(v);
  }
  function shortHost(url) { try { return new URL(url).hostname.replace(/^www\./,''); } catch { return url; } }
  function faviconFor(url) {
    try { const u = new URL(url); return `https://www.google.com/s2/favicons?domain=${u.hostname}&sz=64`; } catch { return ''; }
  }
  function showToast(msg, type='info') {
    const wrap = $('toastContainer');
    const t = mkEl('div');
    t.className = `toast toast-${type}`;
    t.textContent = msg;
    wrap.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 250); }, 2600);
  }
  function setStatus(text, mode='ok') {
    $('statusText').textContent = text;
    const dot = $('statusDot');
    dot.className = 'status-dot' + (mode==='warn' ? ' warn' : mode==='err' ? ' err' : '');
    $('proxyStatusLeft').textContent = text;
  }
  // ---------- Themes ----------
  function hexToRgbTriplet(hex) {
    const h = (hex||'').replace('#','').trim();
    const full = h.length===3 ? h.split('').map(x=>x+x).join('') : h;
    const n = parseInt(full,16);
    if (Number.isNaN(n) || (full.length!==6)) return '230,227,58';
    return `${(n>>16)&255},${(n>>8)&255},${n&255}`;
  }
  function applyTheme(id) {
    const theme = THEMES.find(t=>t.id===id) || THEMES[0];
    let c = theme.colors;
    if (theme.id === 'custom') c = buildCustomColors();
    const r = document.documentElement;
    r.style.setProperty('--bg', c.bg);
    r.style.setProperty('--bg2', c.bg2);
    r.style.setProperty('--bg3', c.bg3 || c.surface2 || c.bg2);
    r.style.setProperty('--surface', c.surface);
    r.style.setProperty('--surface2', c.surface2);
    r.style.setProperty('--surface-hover', c.surface2);
    r.style.setProperty('--text', c.text);
    r.style.setProperty('--muted', c.muted);
    r.style.setProperty('--accent', c.accent);
    r.style.setProperty('--accent2', c.accent2);
    r.style.setProperty('--glow', c.glow || c.accent);
    r.style.setProperty('--accent-rgb', c.accentRgb || hexToRgbTriplet(c.accent));
    r.style.setProperty('--accent2-rgb', c.accent2Rgb || hexToRgbTriplet(c.accent2));
    bodyEl()?.classList.toggle('light-theme', theme.id === 'light');
    const bel = bodyEl();
    if (bel) {
      [...bel.classList].forEach(c => { if (c.startsWith('theme-')) bel.classList.remove(c); });
      bel.classList.add('theme-' + theme.id);
    }
    settings.theme = theme.id;
    saveSettings();
    renderThemeGrid();
    syncHomeMeta();
  }
  function buildCustomColors() {
    const ct = settings.customTheme;
    return {
      bg: ct.bg, bg2: ct.bg2 || ct.bg, bg3: ct.bg3 || ct.surface, surface: ct.surface, surface2: ct.surface2 || ct.surface,
      text: ct.text, muted: ct.muted, accent: ct.accent, accent2: ct.accent2, glow: ct.glow || ct.accent,
      accentRgb: hexToRgbTriplet(ct.accent), accent2Rgb: hexToRgbTriplet(ct.accent2)
    };
  }
  function renderThemeGrid() {
    const grid = $('themeGrid');
    grid.innerHTML = THEMES.map(t => {
      const c = t.id === 'custom' ? buildCustomColors() : t.colors;
      const active = settings.theme === t.id ? 'active' : '';
      return `
        <button class="theme-card ${active}" onclick="window.__setTheme('${t.id}')" title="${esc(t.desc)}">
          <div class="theme-swatch">
            <span style="background:${c.bg}"></span>
            <span style="background:${c.surface}"></span>
            <span style="background:${c.accent}"></span>
            <span style="background:${c.accent2}"></span>
          </div>
          <div class="theme-name">${esc(t.name)}</div>
        </button>`;
    }).join('');
  }
  function applyCustomTheme() {
    settings.customTheme = {
      bg: $('ct-bg').value,
      bg2: shade($('ct-bg').value, 10),
      bg3: shade($('ct-surface').value, 8),
      surface: $('ct-surface').value,
      surface2: shade($('ct-surface').value, 12),
      text: $('ct-text').value,
      muted: mix($('ct-text').value, $('ct-bg').value, 0.45),
      accent: $('ct-accent').value,
      accent2: $('ct-accent2').value,
      glow: $('ct-glow').value
    };
    saveSettings();
    applyTheme('custom');
    showToast('Custom theme applied!', 'success');
  }
  function shade(hex, amt) {
    const h = hex.replace('#','');
    const full = h.length===3 ? h.split('').map(x=>x+x).join('') : h;
    const n = parseInt(full,16); if (Number.isNaN(n)) return hex;
    const r = Math.min(255, ((n>>16)&255)+amt);
    const g = Math.min(255, ((n>>8)&255)+amt);
    const b = Math.min(255, (n&255)+amt);
    return '#' + [r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
  }
  function mix(a,b,t){
    const pa=(h)=>{h=h.replace('#',''); if(h.length===3)h=h.split('').map(x=>x+x).join(''); const n=parseInt(h,16); return [(n>>16)&255,(n>>8)&255,n&255];};
    try{const [r1,g1,b1]=pa(a),[r2,g2,b2]=pa(b); const m=(x,y)=>Math.round(x+(y-x)*t); return '#'+[m(r1,r2),m(g1,g2),m(b1,b2)].map(v=>v.toString(16).padStart(2,'0')).join('');}catch{return '#9bb0d0'}
  }
  window.__setTheme = applyTheme;
  // ---------- Navigation / UI ----------
  function renderPageTabs() {
    document.querySelectorAll('.nav-item[data-page]').forEach(el => {
      const p = el.dataset.page;
      el.classList.toggle('closed', !openPageTabs.includes(p));
      el.classList.toggle('active', activePageTab === p);
    });
    document.querySelectorAll('.browser-tab').forEach(el => {
      el.classList.toggle('active', activePageTab === 'browser' && el.dataset.id === activeTabId);
    });
    document.querySelectorAll('.newtab-tile').forEach(t => {
      t.classList.toggle('is-closed', !openPageTabs.includes(t.dataset.page));
    });
  }
  window.renderPageTabs = renderPageTabs;

  function closePageTab(name) {
    if (name === 'newtab') {
      if (activeTabId) closeProxyTab(activeTabId); else showPage('home');
      return;
    }
    openPageTabs = openPageTabs.filter(p => p !== name);
    if (activePageTab === name) {
      const idx = PAGE_ORDER.indexOf(name);
      const next = [...PAGE_ORDER.slice(idx + 1), ...PAGE_ORDER.slice(0, idx)]
        .find(p => openPageTabs.includes(p));
      if (next) showPage(next);
      else if (tabs.length) switchProxyTab(tabs[0].id);
      else openBrowserTab();
    } else {
      renderPageTabs();
    }
  }
  window.closePageTab = closePageTab;

  // The one omnibox lives in the main toolbar. Built-in pages show their
  // sulfuric:// address; browser tabs show the URL you actually entered
  // (empty for a New Tab, ready for you to type a link into).
  function syncOmnibox() {
    const inp = $('proxyAddress');
    if (!inp) return;
    if (activePageTab === 'browser') {
      const tab = getTab(activeTabId);
      inp.value = tab?.url || '';
      inp.placeholder = 'Search or enter a URL';
    } else {
      inp.value = `sulfuric://${activePageTab}`;
      inp.placeholder = 'Search or enter a URL';
    }
  }
  window.syncOmnibox = syncOmnibox;

  function omniboxGo() {
    const inp = $('proxyAddress');
    const raw = inp ? inp.value.trim() : '';
    if (!raw) return;
    const m = raw.match(/^sulfuric:\/\/(home|games|apps|settings|newtab|proxy)$/i);
    if (m) {
      const p = m[1].toLowerCase();
      if (p === 'newtab') {
        // Stay in this tab: turn it back into a New Tab page.
        if (activePageTab === 'browser') proxyHome(); else openBrowserTab();
      } else if (p === 'proxy') {
        if (activePageTab !== 'browser') openBrowserTab();
      } else if (activePageTab === 'browser') {
        // Stay in this tab: it morphs into the built-in page.
        morphToBuiltIn(p);
      } else {
        showPage(p);
      }
      return;
    }
    if (activePageTab === 'browser') { proxyNavigate(raw); return; }
    const cur = getTab(activeTabId);
    if (cur && !cur.url) { switchProxyTab(cur.id); proxyNavigate(raw); }
    else createProxyTab(raw);
  }
  window.omniboxGo = omniboxGo;

  // Navigating to a sulfuric:// built-in page from inside a browser tab
  // transforms that tab into the built-in page (same tab, new content),
  // rather than activating a different tab.
  function morphToBuiltIn(p) {
    const id = activeTabId;
    if (id) {
      const idx = tabs.findIndex(t => t.id === id);
      if (idx >= 0) tabs.splice(idx, 1);
      getTabEl(id)?.remove();
      getFrame(id)?.remove();
      activeTabId = tabs.length ? tabs[tabs.length - 1].id : null;
    }
    showPage(p);
  }
  window.morphToBuiltIn = morphToBuiltIn;

  function openBrowserTab(initialUrl) {
    return createProxyTab(initialUrl || undefined);
  }
  window.openBrowserTab = openBrowserTab;

  function openLinkInBrowser(url) {
    const cur = getTab(activeTabId);
    if (cur && !cur.url && activePageTab === 'browser') {
      proxyNavigate(url);
    } else if (cur && !cur.url) {
      switchProxyTab(cur.id);
      proxyNavigate(url);
    } else {
      createProxyTab(url);
    }
  }
  window.openLinkInBrowser = openLinkInBrowser;

  function showPage(name) {
    // There is no standalone proxy page anymore: "proxy" just means
    // "show me a browser tab" in the main tab bar.
    if (name === 'proxy' || name === 'newtab') { openBrowserTab(); return; }
    if (!PAGE_ORDER.includes(name)) return;
    // Opening a built-in page (re)opens its tab in the main tab bar.
    if (!openPageTabs.includes(name)) {
      openPageTabs.push(name);
      openPageTabs.sort((a, b) => PAGE_ORDER.indexOf(a) - PAGE_ORDER.indexOf(b));
    }
    activePageTab = name;
    document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === `page-${name}`));
    renderPageTabs();
    syncOmnibox();
    if (name === 'games' && allGames.length === 0) loadGames();
    if (name === 'apps') renderApps();
    // close mobile sidebar
    document.querySelector('.sidebar')?.classList.remove('open');
  }
  window.showPage = showPage;

  function toggleSidebar() { document.querySelector('.sidebar').classList.toggle('open'); }
  window.toggleSidebar = toggleSidebar;

  function showSettingsTab(name, btn) {
    document.querySelectorAll('.settings-tab').forEach(t => t.classList.toggle('active', t.id === `settings-${name}`));
    document.querySelectorAll('.settings-nav-btn').forEach(b => b.classList.toggle('active', b === btn));
  }
  window.showSettingsTab = showSettingsTab;
  function openSettingsTo(tab) {
    showPage('settings');
    const btn = document.querySelector(`.settings-nav-btn[data-settings="${tab}"]`);
    if (btn) showSettingsTab(tab, btn);
  }
  window.openSettingsTo = openSettingsTo;

  // Message of the day: motd.txt in the repo root wins when present;
  // otherwise show a simple tip that rotates once per day.
  function renderMotd() {
    const el = $('motdText');
    if (!el) return;
    const tips = [
      'Tip: press the + in the tab bar to open a new tab.',
      'Tip: games open right in the proxy — just click one.',
      `Tip: press ${settings.panicKey || '`'} to jump to your panic page.`,
      'Tip: switch away from this tab and it hides behind a fake Drive page.',
      'Tip: the expand button in the top bar makes Sulfuric full screen.',
      'Tip: type a web address in the bar at the top to open it here.',
      'Tip: type sulfuric://games in the top bar to jump straight to Games.'
    ];
    const now = new Date();
    const day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    el.textContent = tips[day % tips.length];
    fetch(BASE + 'motd.txt', { cache: 'no-store' })
      .then(r => (r.ok ? r.text() : ''))
      .then(t => {
        t = (t || '').trim();
        if (t) el.textContent = t.slice(0, 300);
      })
      .catch(() => {});
  }
  window.renderMotd = renderMotd;

  function updateClock() {
    const d = new Date();
    $('clock').textContent = d.toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' });
  }

  function toggleThemeQuick() {
    const idx = THEMES.findIndex(t => t.id === settings.theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id);
    showToast(`Theme: ${next.name}`);
  }
  window.toggleThemeQuick = toggleThemeQuick;

  // Fullscreen the whole website (the framed app window). In index.svg
  // the app lives inside a foreignObject, so fall back to the document
  // element (the SVG root) if the app element refuses.
  function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen();
        return;
      }
      const app = document.querySelector('.app');
      const attempt = (el) => {
        if (!el || typeof el.requestFullscreen !== 'function') return Promise.reject(new Error('no fs'));
        return el.requestFullscreen();
      };
      attempt(app).catch(() => attempt(document.documentElement).catch(() => {}));
    } catch (e) {
      try { document.documentElement.requestFullscreen(); } catch {}
    }
  }
  window.toggleFullscreen = toggleFullscreen;

  function syncFullscreenState() {
    bodyEl()?.classList.toggle('is-fullscreen', !!document.fullscreenElement);
  }
  document.addEventListener('fullscreenchange', syncFullscreenState);
  // ---------- Settings UI ----------
  function updateSetting(key, value) {
    settings[key] = value;
    saveSettings();
    applyRuntimeSettings();
    if (key === 'searchEngine' || key === 'engine' || key === 'wispUrl') syncHomeMeta();
    showToast('Setting saved');
  }
  window.updateSetting = updateSetting;

  function applyRuntimeSettings() {
    bodyEl()?.classList.toggle('no-animations', !settings.animations);
    bodyEl()?.classList.toggle('compact', !!settings.compact);
    $('cursorGlow').style.display = settings.cursor ? 'block' : 'none';
    syncParticleUI();
    if (settings.particles) { stopParticles(); startParticles(); } else stopParticles();
    $('setParticles').checked = !!settings.particles;
    $('setCursor').checked = !!settings.cursor;
    $('setAnimations').checked = !!settings.animations;
    $('setCompact').checked = !!settings.compact;
    $('setAutoCloak').checked = !!settings.autoCloak;
    $('setConfirmLeave').checked = !!settings.confirmLeave;
    if ($('setHideOnSwitch')) $('setHideOnSwitch').checked = !!settings.hideOnTabSwitch;
    if ($('setReturnHome')) $('setReturnHome').checked = !!settings.returnHomeOnVisible;
    if ($('hiddenCloakSelect')) $('hiddenCloakSelect').value = settings.hiddenCloak || 'drive';
    if ($('startupTabsSelect')) $('startupTabsSelect').value = settings.startupHomeOnly ? 'homeonly' : 'all';
    if ($('homeButtonSelect')) $('homeButtonSelect').value = settings.homeButtonAction || 'home';
    if ($('homeButtonUrlInput')) {
      $('homeButtonUrlInput').value = settings.homeButtonUrl || 'https://duckduckgo.com/';
      $('homeButtonUrlInput').disabled = settings.homeButtonAction !== 'custom';
    }
    $('wispInput').value = settings.wispUrl || '';
    $('panicKeyInput').value = settings.panicKey || '`';
    $('panicUrlInput').value = settings.panicUrl || '';
    $('openModeSelect').value = settings.openMode || 'embed';
    $('searchEngineSelect').value = settings.searchEngine;
    syncEngineUI();
    syncHomeMeta();
    applyCloakToDocument(settings.cloakTitle, settings.cloakIcon, false);
  }

  function syncEngineUI() {
    document.querySelectorAll('.engine-btn').forEach(b => b.classList.remove('active'));
    const active = $(`engine-${settings.engine}`);
    if (active) active.classList.add('active');
    const badge = $('proxyEngineBadge');
    if (badge) badge.textContent = settings.engine === 'scramjet' ? 'SJ' : 'UV';
    const metaEngine = $('metaEngine');
    if (metaEngine) metaEngine.textContent = `Engine: ${settings.engine === 'scramjet' ? 'Scramjet' : 'Ultraviolet'}`;
    const metaWisp = $('metaWisp');
    if (metaWisp) metaWisp.textContent = `Wisp: ${settings.wispUrl ? shortHost(settings.wispUrl) : 'not set'}`;
  }

  function syncHomeMeta() {
    $('homeEngine').textContent = settings.engine === 'scramjet' ? 'Scramjet' : 'Ultraviolet';
    $('homeWisp').textContent = settings.wispUrl ? shortHost(settings.wispUrl) : 'not set';
    const th = THEMES.find(t=>t.id===settings.theme);
    $('homeTheme').textContent = th ? th.name : settings.theme;
  }

  function setEngine(engine) {
    settings.engine = engine;
    saveSettings();
    syncEngineUI();
    syncHomeMeta();
    showToast(`Engine set to ${engine === 'scramjet' ? 'Scramjet' : 'Ultraviolet'}`);
  }
  window.setEngine = setEngine;

  function renderWispPresets() {
    const wrap = $('wispPresets');
    wrap.innerHTML = WISP_PRESETS.map(p => `
      <button class="preset-btn ${settings.wispUrl === p.url ? 'active' : ''}" onclick="window.__setWisp('${p.url}')">
        <span class="preset-name">${esc(p.name)}</span>
        <span class="preset-url">${esc(p.url)}</span>
      </button>`).join('');
  }
  function setWisp(url) {
    settings.wispUrl = url;
    saveSettings();
    $('wispInput').value = url;
    renderWispPresets();
    syncEngineUI();
    syncHomeMeta();
    showToast('Wisp server saved');
  }
  window.__setWisp = setWisp;

  async function saveWisp() {
    const v = $('wispInput').value.trim();
    if (!v) return showToast('Enter a Wisp URL', 'error');
    settings.wispUrl = v;
    saveSettings();
    renderWispPresets();
    syncEngineUI();
    syncHomeMeta();
    showToast('Wisp server saved', 'success');
  }
  window.saveWisp = saveWisp;

  async function testWisp() {
    const url = $('wispInput').value.trim() || settings.wispUrl;
    if (!url) return showToast('No Wisp URL set', 'error');
    const badge = $('wispStatusBadge');
    badge.textContent = 'Testing...';
    badge.className = 'status-badge warn';
    try {
      await probeWisp(url);
      badge.textContent = 'Reachable';
      badge.className = 'status-badge ok';
      showToast('Wisp server reachable!', 'success');
    } catch (e) {
      badge.textContent = 'Failed';
      badge.className = 'status-badge err';
      showToast('Wisp test failed (may still work in SW): ' + (e.message||e), 'error');
    }
  }
  window.testWisp = testWisp;

  function probeWisp(url) {
    return new Promise((resolve, reject) => {
      let ws;
      try { ws = new WebSocket(url); } catch (e) { return reject(e); }
      const t = setTimeout(() => { try{ws.close();}catch{} reject(new Error('timeout')); }, 4000);
      ws.onopen = () => { clearTimeout(t); try{ws.close();}catch{} resolve(true); };
      ws.onerror = () => { clearTimeout(t); reject(new Error('connection error')); };
    });
  }
  // ---------- Cloaking / Panic / About:blank ----------
  // Cover page shown while the browser tab is inactive (visibility cloak).
  const HIDDEN_CLOAKS = {
    drive: { name: 'Google Drive', title: 'Google Drive', icon: 'https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_32dp.png', color: '#1a73e8' },
    classroom: { name: 'Google Classroom', title: 'Google Classroom', icon: 'https://ssl.gstatic.com/classroom/favicon.png', color: '#1a73e8' },
    gmail: { name: 'Gmail', title: 'Gmail', icon: 'https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico', color: '#d93025' },
    docs: { name: 'Google Docs', title: 'Google Docs', icon: 'https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico', color: '#4285f4' },
    wikipedia: { name: 'Wikipedia', title: 'Wikipedia', icon: 'https://en.wikipedia.org/static/favicon/wikipedia.ico', color: '#202122' },
    blank: { name: 'Google', title: 'Google', icon: 'https://www.google.com/favicon.ico', color: '#4285f4' }
  };

  function applyTabHiddenCloak() {
    const ov = $('tabCloakOverlay');
    if (!ov) return;
    const preset = HIDDEN_CLOAKS[settings.hiddenCloak] || HIDDEN_CLOAKS.drive;
    const isDrive = (settings.hiddenCloak || 'drive') === 'drive';
    const driveApp = $('driveApp');
    const generic = $('genericCloak');
    if (driveApp) driveApp.hidden = !isDrive;
    if (generic) {
      generic.hidden = isDrive;
      if (!isDrive) {
        ov.style.setProperty('--cloak-accent', preset.color);
        const n = $('genericCloakName'); if (n) n.textContent = preset.name;
        const t = $('genericCloakTitle'); if (t) t.textContent = preset.name;
      }
    }
    ov.hidden = false;
    document.title = preset.title;
    const link = $('favicon');
    if (link) link.href = preset.icon;
  }
  window.applyTabHiddenCloak = applyTabHiddenCloak;

  function removeTabHiddenCloak() {
    const ov = $('tabCloakOverlay');
    if (ov) ov.hidden = true;
    applyCloakToDocument(settings.cloakTitle, settings.cloakIcon, false);
    if (settings.returnHomeOnVisible) showPage('home');
  }
  window.removeTabHiddenCloak = removeTabHiddenCloak;

  function applyCloak(title, icon) {
    settings.cloakTitle = title;
    settings.cloakIcon = icon;
    saveSettings();
    applyCloakToDocument(title, icon, true);
  }
  window.applyCloak = applyCloak;

  function applyCloakToDocument(title, icon, notify) {
    if (title) document.title = title;
    else document.title = 'Sulfuric Proxy';
    const link = $('favicon');
    if (icon) link.href = icon;
    else link.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23131106'/%3E%3Cpath d='M38 12 22 34h10l-6 18 20-24H34z' fill='%23e6e33a'/%3E%3C/svg%3E";
    if ($('cloakTitleInput')) $('cloakTitleInput').value = settings.cloakTitle || '';
    if ($('cloakIconInput')) $('cloakIconInput').value = settings.cloakIcon || '';
    if (notify) showToast('Tab cloak applied', 'success');
  }

  function applyCustomCloak() {
    const t = $('cloakTitleInput').value.trim();
    const i = $('cloakIconInput').value.trim();
    applyCloak(t, i);
  }
  window.applyCustomCloak = applyCustomCloak;

  function resetCloak() {
    applyCloak('', '');
    showToast('Cloak reset', 'success');
  }
  window.resetCloak = resetCloak;

  function openAboutBlank(url) {
    const target = url || window.location.href;
    const win = window.open('about:blank', '_blank');
    if (!win) { showToast('Popup blocked. Allow popups and try again.', 'error'); return; }
    const doc = win.document;
    const title = settings.cloakTitle || 'Google';
    const icon = settings.cloakIcon || 'https://www.google.com/favicon.ico';
    doc.title = title;
    const link = doc.createElement('link');
    link.rel = 'icon';
    link.href = icon;
    doc.head.appendChild(link);
    doc.body.style.margin = '0';
    doc.body.style.height = '100vh';
    doc.body.style.background = '#111';
    const iframe = doc.createElement('iframe');
    iframe.src = target;
    iframe.style.border = 'none';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    doc.body.appendChild(iframe);
    try { window.location.replace(settings.panicUrl || 'https://www.google.com/'); } catch {}
  }
  window.openAboutBlank = () => openAboutBlank(window.location.href);

  function openPanic() {
    const url = settings.panicUrl || 'https://classroom.google.com';
    window.location.replace(url);
  }
  window.openPanic = openPanic;

  function handlePanicKey(e) {
    if (!settings.panicKey) return;
    const key = settings.panicKey.toLowerCase();
    const pressed = e.key.toLowerCase();
    if (pressed === key) {
      e.preventDefault();
      openPanic();
    }
  }

  function setupConfirmLeave() {
    window.addEventListener('beforeunload', (e) => {
      if (!settings.confirmLeave) return;
      e.preventDefault();
      e.returnValue = '';
    });
  }
  // ---------- Proxy (BareMux + UV + Scramjet) ----------
  function getBasePath() {
    // Works for GH pages (/repo/) and jsDelivr (/gh/user/repo@main/)
    const p = location.pathname;
    // if ends with /something.html, strip file
    if (p.endsWith('/')) return p;
    return p.replace(/\/[^\/]*$/, '/');
  }
  const BASE = getBasePath();

  async function ensureProxyReady() {
    if (proxyReady) return true;
    try {
      setStatus('Initializing proxy...', 'warn');
      // Register SW
      if ('serviceWorker' in navigator) {
        // Register from a versioned filename (sw-v2.js is a copy of sw.js):
        // a fresh path is never in browser/CDN caches, so clients stuck on
        // an older broken worker fetch the fixed script immediately instead
        // of waiting out SW update throttles / long HTTP cache lifetimes.
        // Bump to sw-v3.js (copying sw.js) when sw.js changes materially.
        const swUrl = BASE + 'sw-v2.js';
        await navigator.serviceWorker.register(swUrl, { scope: BASE });
        await navigator.serviceWorker.ready;
      } else {
        showToast('Service workers not supported in this browser. Proxy will not work.', 'error');
        setStatus('SW unsupported', 'err');
        return false;
      }

      // BareMux connection
      const workerUrl = BASE + 'baremux/worker.js';
      bareMuxConn = new BareMux.BareMuxConnection(workerUrl);

      // Set transport (epoxy with Wisp)
      await setProxyTransport();

      // Init Scramjet controller
      initScramjet();

      proxyReady = true;
      setStatus('Proxy ready');
      syncEngineUI();
      return true;
    } catch (e) {
      console.error('Proxy init error', e);
      setStatus('Proxy init failed', 'err');
      showToast('Proxy init failed: ' + (e.message || e) + '. Try another Wisp or use GitHub Pages.', 'error');
      return false;
    }
  }

  async function setProxyTransport() {
    if (!bareMuxConn) return;
    const wisp = settings.wispUrl || WISP_PRESETS[0].url;
    const epoxyUrl = BASE + 'baremux/epoxy.mjs';
    try {
      await bareMuxConn.setTransport(epoxyUrl, [{ wisp: wisp }]);
      console.log('Transport set', epoxyUrl, wisp);
    } catch (e) {
      console.error('setTransport failed', e);
      // fallback: try libcurl-like not present; show error
      throw e;
    }
  }

  let scramjetCtl = null;
  function initScramjet() {
    if (scramjetCtl) return;
    try {
      if (typeof $scramjetLoadController !== 'function') {
        console.warn('Scramjet controller not available');
        return;
      }
      const { ScramjetController } = $scramjetLoadController();
      scramjetCtl = new ScramjetController({
        files: {
          wasm: BASE + 'scram/scramjet.wasm.wasm',
          all: BASE + 'scram/scramjet.all.js',
          sync: BASE + 'scram/scramjet.sync.js'
        },
        prefix: BASE + 'scram/service/'
      });
      scramjetCtl.init();
      window.__scramjet = scramjetCtl;
    } catch (e) {
      console.warn('Scramjet init failed', e);
    }
  }

  function encodeProxyUrl(url) {
    if (settings.engine === 'scramjet' && scramjetCtl) {
      return scramjetCtl.encodeUrl(url);
    }
    if (settings.engine === 'scramjet' && !scramjetCtl) {
      showToast('Scramjet not ready, falling back to Ultraviolet', 'warn');
    }
    // UV fallback/default
    if (typeof __uv$config !== 'undefined' && typeof Ultraviolet !== 'undefined') {
      const prefix = __uv$config.prefix;
      return prefix + Ultraviolet.codec.xor.encode(url);
    }
    throw new Error('No proxy engine available');
  }

  function decodeProxyUrl(url) {
    try {
      if (settings.engine === 'scramjet' && scramjetCtl) {
        return scramjetCtl.decodeUrl(url);
      }
      if (typeof __uv$config !== 'undefined') {
        const prefix = __uv$config.prefix;
        if (url.includes(prefix)) {
          const encoded = url.split(prefix)[1];
          return Ultraviolet.codec.xor.decode(encoded);
        }
      }
    } catch {}
    return '';
  }
  // ---------- Tabs / Browser ----------
  function createProxyTab(initialUrl) {
    const id = uid();
    const tab = { id, title: 'New Tab', url: '', history: [], historyIndex: -1, loading: false };
    tabs.push(tab);

    const tabEl = mkEl('div');
    tabEl.className = 'nav-item browser-tab';
    tabEl.dataset.id = id;
    tabEl.innerHTML = `<span class="browser-tab-favicon"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 10-12h-7l0 0z" fill="currentColor" stroke="none"/></svg></span><span class="nav-label browser-tab-title">New Tab</span><span class="tab-x" title="Close tab" role="button" aria-hidden="true">×</span>`;
    tabEl.addEventListener('click', (e) => {
      if (e.target.closest('.tab-x')) { closeProxyTab(id); return; }
      switchProxyTab(id);
    });
    $('browserTabs').appendChild(tabEl);

    const iframe = mkEl('iframe');
    iframe.className = 'proxy-iframe';
    iframe.dataset.id = id;
    iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads allow-pointer-lock allow-presentation');
    iframe.setAttribute('allow', 'fullscreen; autoplay; clipboard-read; clipboard-write; gamepad; geolocation; microphone; camera');
    iframe.referrerPolicy = 'no-referrer';
    iframe.addEventListener('load', () => onFrameLoad(id));
    $('proxyFrameWrap').appendChild(iframe);

    switchProxyTab(id);
    if (initialUrl) proxyNavigate(initialUrl);
    return id;
  }
  window.createProxyTab = createProxyTab;

  function getTab(id) { return tabs.find(t => t.id === id); }
  function getTabEl(id) { return $('browserTabs')?.querySelector(`.browser-tab[data-id="${id}"]`); }
  function getFrame(id) { return $('proxyFrameWrap').querySelector(`.proxy-iframe[data-id="${id}"]`); }

  function switchProxyTab(id) {
    activeTabId = id;
    activePageTab = 'browser';
    const tab = getTab(id);
    document.querySelectorAll('.proxy-iframe').forEach(el => el.classList.toggle('active', el.dataset.id === id && !!getTab(el.dataset.id)?.url));
    // Empty browser tabs show the New Tab page; loaded tabs show the viewport.
    document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === (tab?.url ? 'page-proxy' : 'page-newtab')));
    renderPageTabs();
    syncOmnibox();
    updateProxyStatus();
  }
  window.switchProxyTab = switchProxyTab;

  function closeProxyTab(id) {
    const idx = tabs.findIndex(t => t.id === id);
    if (idx === -1) return;
    const wasActive = activeTabId === id;
    tabs.splice(idx, 1);
    getTabEl(id)?.remove();
    getFrame(id)?.remove();
    if (wasActive) {
      const cand = tabs[idx] || tabs[idx - 1];
      if (cand) {
        switchProxyTab(cand.id);
      } else {
        const nextBuiltIn = PAGE_ORDER.find(p => openPageTabs.includes(p));
        if (nextBuiltIn) showPage(nextBuiltIn);
        else openBrowserTab();
      }
    } else {
      renderPageTabs();
    }
  }
  window.closeProxyTab = closeProxyTab;

  function updateTabUI(id) {
    const tab = getTab(id); if (!tab) return;
    const el = getTabEl(id); if (!el) return;
    el.querySelector('.browser-tab-title').textContent = tab.loading ? 'Loading...' : (tab.title || shortHost(tab.url) || 'New Tab');
    const fav = el.querySelector('.browser-tab-favicon');
    if (tab.url) {
      const ico = faviconFor(tab.url);
      fav.innerHTML = `<img src="${esc(ico)}" alt="" onerror="this.remove()" />`;
    }
    if (activeTabId === id && activePageTab === 'browser') {
      syncOmnibox();
      document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === (tab.url ? 'page-proxy' : 'page-newtab')));
    }
  }

  function onFrameLoad(id) {
    const tab = getTab(id); if (!tab) return;
    tab.loading = false;
    const frame = getFrame(id);
    // Try to update URL/title from iframe (may fail cross-origin)
    try {
      const loc = frame.contentWindow.location.href;
      const decoded = decodeProxyUrl(loc);
      if (decoded) {
        tab.url = decoded;
        try { tab.title = frame.contentDocument.title || shortHost(decoded); } catch { tab.title = shortHost(decoded); }
        addRecent(decoded, tab.title);
      } else {
        try { tab.title = frame.contentDocument.title || tab.title; } catch {}
      }
    } catch {
      if (tab.url) tab.title = shortHost(tab.url);
    }
    updateTabUI(id);
    updateProxyStatus();
  }

  async function proxyNavigate(input) {
    const raw = (typeof input === 'string' ? input : $('proxyAddress').value).trim();
    if (!raw) return;
    const url = normalizeUrl(raw);
    if (!activeTabId) createProxyTab();
    const tab = getTab(activeTabId);
    const frame = getFrame(activeTabId);
    if (!tab || !frame) return;
    if (activePageTab !== 'browser') switchProxyTab(activeTabId);

    const ok = await ensureProxyReady();
    if (!ok) { showToast('Proxy is not ready. Check Wisp settings.', 'error'); return; }

    // ensure transport uses latest wisp
    try { await setProxyTransport(); } catch (e) { console.warn('transport set failed', e); }

    tab.url = url;
    tab.loading = true;
    tab.history.push(url);
    tab.historyIndex = tab.history.length - 1;
    frame.classList.add('active');
    updateTabUI(activeTabId);
    updateProxyStatus(`Loading ${shortHost(url)}...`);

    try {
      const proxied = encodeProxyUrl(url);
      frame.src = proxied;
    } catch (e) {
      console.error('Navigate error', e);
      tab.loading = false;
      frame.classList.remove('active');
      updateTabUI(activeTabId);
      showToast('Failed to open URL: ' + (e.message||e), 'error');
    }
  }
  window.proxyNavigate = () => proxyNavigate();

  function proxyBack() {
    if (activePageTab !== 'browser') { try { history.back(); } catch {} return; }
    const frame = getFrame(activeTabId);
    try { frame?.contentWindow?.history.back(); } catch { showToast('Cannot go back in this tab'); }
  }
  function proxyForward() {
    if (activePageTab !== 'browser') { try { history.forward(); } catch {} return; }
    const frame = getFrame(activeTabId);
    try { frame?.contentWindow?.history.forward(); } catch { showToast('Cannot go forward in this tab'); }
  }
  function proxyReload() {
    if (activePageTab !== 'browser') { location.reload(); return; }
    const frame = getFrame(activeTabId);
    try { frame?.contentWindow?.location.reload(); } catch { if (frame?.src) frame.src = frame.src; }
  }
  function proxyHome() {
    // Configurable in Settings > Proxy > Home button.
    const action = settings.homeButtonAction || 'home';
    if (action === 'custom') {
      const url = normalizeUrl(settings.homeButtonUrl || 'https://duckduckgo.com/');
      if (/^sulfuric:\/\//i.test(url)) {
        const inp = $('proxyAddress');
        if (inp) inp.value = url;
        omniboxGo();
      } else {
        openLinkInBrowser(url);
      }
      return;
    }
    if (action === 'newtab') {
      // On a browser tab, Home goes back to that tab's New Tab page.
      // On a built-in page, Home opens a browser New Tab.
      if (activePageTab !== 'browser') { openBrowserTab(); return; }
      const tab = getTab(activeTabId);
      if (tab) { tab.url = ''; tab.title = 'New Tab'; }
      const frame = getFrame(activeTabId);
      if (frame) { frame.removeAttribute('src'); frame.classList.remove('active'); }
      updateTabUI(activeTabId);
      switchProxyTab(activeTabId);
      updateProxyStatus();
      return;
    }
    showPage('home');
  }
  function proxyFullscreen() {
    const frame = getFrame(activeTabId);
    if (frame?.requestFullscreen) frame.requestFullscreen();
  }
  function proxyOpenAboutBlank() {
    const tab = getTab(activeTabId);
    if (!tab?.url) return showToast('No page open');
    // open proxied URL in about:blank
    const proxied = encodeProxyUrl(tab.url);
    const full = new URL(proxied, location.href).href;
    openAboutBlank(full);
  }
  window.proxyBack = proxyBack;
  window.proxyForward = proxyForward;
  window.proxyReload = proxyReload;
  window.proxyHome = proxyHome;
  window.proxyFullscreen = proxyFullscreen;
  window.proxyOpenAboutBlank = proxyOpenAboutBlank;

  function updateProxyStatus(msg) {
    const tab = getTab(activeTabId);
    $('proxyStatusLeft').textContent = msg || (tab?.url ? (tab.loading ? 'Loading...' : `Loaded ${shortHost(tab.url)}`) : 'Ready');
    $('proxyStatusRight').textContent = `${settings.engine === 'scramjet' ? 'Scramjet' : 'Ultraviolet'} • ${shortHost(settings.wispUrl || 'no wisp')}`;
  }
  // ---------- Home / Recents / Quick links ----------
  function renderQuickLinks() {
    const q = $('quickLinks');
    q.innerHTML = QUICK_LINKS.map(item => `
      <button class="quick-link" onclick="window.__openQuick('${esc(item.url)}')" title="${esc(item.name)}">
        <div class="quick-link-icon" style="background:linear-gradient(135deg, ${item.color}22, ${item.color}11); border-color:${item.color}33">
          <img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(shortHost(item.url))}&amp;sz=64" alt="" onerror="this.style.display='none';this.parentNode.textContent='${item.icon}'" />
        </div>
        <span class="quick-link-name">${esc(item.name)}</span>
      </button>`).join('');

    const pq = $('proxyQuickGrid');
    if (pq) pq.innerHTML = QUICK_LINKS.slice(0,8).map(item => `
      <button class="proxy-quick-item" onclick="window.__openQuick('${esc(item.url)}')">${esc(item.name)}</button>`).join('');

    const nt = $('newtabQuickLinks');
    if (nt) nt.innerHTML = q.innerHTML;
  }
  function openQuick(url) {
    if (/^sulfuric:\/\//i.test(url)) {
      const inp = $('proxyAddress');
      if (inp) inp.value = url;
      omniboxGo();
      return;
    }
    openLinkInBrowser(url);
  }
  window.__openQuick = openQuick;

  function addRecent(url, title) {
    if (!url) return;
    const item = { url, title: title || shortHost(url), ts: Date.now() };
    recents = recents.filter(r => r.url !== url);
    recents.unshift(item);
    recents = recents.slice(0, 12);
    saveJSON(RECENT_KEY, recents);
    renderRecents();
  }
  function renderRecents() {
    const wrap = $('recentList');
    const ntWrap = $('newtabRecentList');
    if (!recents.length) {
      const empty = '<div class="empty-note">No recent sites yet. Search something above!</div>';
      wrap.innerHTML = empty;
      if (ntWrap) ntWrap.innerHTML = empty;
      return;
    }
    const html = recents.map(r => `
      <div class="recent-item" onclick="window.__openQuick('${esc(r.url)}')">
        <div class="recent-icon"><img src="${esc(faviconFor(r.url))}" alt="" onerror="this.style.display='none';this.parentNode.textContent='🌐'" /></div>
        <div class="recent-meta">
          <div class="recent-title">${esc(r.title || shortHost(r.url))}</div>
          <div class="recent-url">${esc(shortHost(r.url))}</div>
        </div>
      </div>`).join('');
    wrap.innerHTML = html;
    if (ntWrap) ntWrap.innerHTML = html;
  }
  function clearRecents() {
    recents = []; saveJSON(RECENT_KEY, recents); renderRecents(); showToast('Recents cleared');
  }
  window.clearRecents = clearRecents;

  function homeSearchGo() {
    const v = $('homeSearch').value.trim();
    if (!v) return;
    openQuick(normalizeUrl(v));
  }
  window.homeSearchGo = homeSearchGo;

  function newtabSearchGo() {
    const el = $('newtabSearch');
    const v = el ? el.value.trim() : '';
    if (!v) return;
    openQuick(normalizeUrl(v));
  }
  window.newtabSearchGo = newtabSearchGo;
  // ---------- Games ----------
  async function loadGames() {
    const grid = $('gamesGrid');
    grid.innerHTML = '<div class="loading-msg">Loading games catalog...</div>';
    try {
      // Local catalog (bundled static)
      const res = await fetch(BASE + 'assets/data/games.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to load games.json');
      const data = await res.json();
      allGames = normalizeGames(data);
      // Try to augment with remote catalog (optional, best-effort)
      try { await augmentGamesFromRemote(); } catch (e) { console.warn('remote games augment failed', e); }
      buildCategories();
      applyGameFilters();
      renderFeatured();
      $('statGames').textContent = allGames.length + '+';
      $('gamesCountLabel').textContent = `${allGames.length} games available. Click one to play.`;
    } catch (e) {
      console.error(e);
      grid.innerHTML = `<div class="loading-msg">Could not load games. ${esc(e.message||e)}</div>`;
    }
  }

  function normalizeGames(list) {
    return (list || []).map((g, i) => ({
      id: g.id || slug(g.name || ('game-' + i)),
      name: g.name || 'Untitled Game',
      url: g.url || g.link || g.src || '',
      category: g.category || g.type || 'Other',
      image: g.image || g.thumb || g.thumbnail || g.img || '',
      featured: !!g.featured,
      popular: g.popular ?? (1000 - i)
    })).filter(g => g.url);
  }

  function slug(s){ return String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }

  async function augmentGamesFromRemote() {
    // Best-effort: load a public game list if accessible. Fails silently.
    const sources = [
      'https://raw.githubusercontent.com/swarmintelli/Unblocked-Games-CDN/main/games.json',
      'https://cdn.jsdelivr.net/gh/3kh0/website-v3@main/assets/json/games.json'
    ];
    for (const src of sources) {
      try {
        const r = await fetch(src, { cache: 'no-store' });
        if (!r.ok) continue;
        const data = await r.json();
        const items = Array.isArray(data) ? data : (data.games || data.items || []);
        const mapped = items.map((g, i) => {
          // handle 3kh0-ish formats
          const name = g.name || g.title || g.game || '';
          let url = g.url || g.link || g.src || g.embed || '';
          // if it's a relative path on a known repo, turn into absolute playable URL
          if (!url && g.directory) url = `https://3kh0.github.io/website-v3/projects/${g.directory}/index.html`;
          if (!url && g.slug) url = `https://3kh0.github.io/website-v3/projects/${g.slug}/index.html`;
          const img = g.image || g.img || g.thumbnail || (g.directory ? `https://3kh0.github.io/website-v3/projects/${g.directory}/icon.png` : '');
          return { name, url, category: g.category || 'Arcade', image: img, featured:false };
        }).filter(g => g.name && g.url && /^https?:/i.test(g.url));
        mergeGames(mapped);
        if (allGames.length > 250) break; // enough
      } catch (e) { /* ignore */ }
    }
  }

  function mergeGames(list) {
    const seen = new Set(allGames.map(g => g.name.toLowerCase().trim()));
    for (const g of normalizeGames(list)) {
      const k = g.name.toLowerCase().trim();
      if (seen.has(k)) continue;
      seen.add(k);
      allGames.push(g);
    }
  }

  function buildCategories() {
    const cats = ['all', ...Array.from(new Set(allGames.map(g => g.category))).sort()];
    const bar = $('categoryBar');
    bar.innerHTML = cats.map(c => `
      <button class="cat-btn ${c==='all'?'active':''}" data-cat="${esc(c)}" onclick="window.__filterGames('${esc(c)}', this)">
        ${c === 'all' ? 'All' : esc(c)}
      </button>`).join('');
  }

  let activeCategory = 'all';
  function filterGames(cat, btn) {
    activeCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('active', b === btn));
    applyGameFilters();
  }
  window.__filterGames = filterGames;

  function applyGameFilters() {
    const q = ($('gameSearch').value || '').trim().toLowerCase();
    const sort = $('gameSort').value;
    filteredGames = allGames.filter(g => {
      const matchCat = activeCategory === 'all' || g.category === activeCategory;
      const matchQ = !q || g.name.toLowerCase().includes(q) || g.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    if (sort === 'az') filteredGames.sort((a,b)=>a.name.localeCompare(b.name));
    else if (sort === 'new') filteredGames.sort((a,b)=>(b.id||'').localeCompare(a.id||''));
    else filteredGames.sort((a,b)=>(b.popular||0)-(a.popular||0) || a.name.localeCompare(b.name));
    gamesShown = 0;
    $('gamesGrid').innerHTML = '';
    loadMoreGames();
  }

  function loadMoreGames() {
    const grid = $('gamesGrid');
    const slice = filteredGames.slice(gamesShown, gamesShown + GAMES_PAGE);
    if (gamesShown === 0 && slice.length === 0) {
      grid.innerHTML = '<div class="loading-msg">No games found.</div>';
      $('loadMoreGames').style.display = 'none';
      return;
    }
    grid.insertAdjacentHTML('beforeend', slice.map(g => gameCardHTML(g)).join(''));
    gamesShown += slice.length;
    $('loadMoreGames').style.display = gamesShown < filteredGames.length ? 'inline-flex' : 'none';
    $('gamesCountLabel').textContent = `Showing ${Math.min(gamesShown, filteredGames.length)} of ${filteredGames.length} games (${allGames.length} total)`;
  }
  window.loadMoreGames = loadMoreGames;

  function gameIconUrl(g) {
    if (g.image) return g.image;
    try {
      const host = new URL(g.url).hostname;
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=128`;
    } catch { return ''; }
  }

  function gameCardHTML(g) {
    const icon = gameIconUrl(g);
    const thumb = icon ? `<img class="${g.image ? 'game-thumb' : 'game-thumb-icon'}" src="${esc(icon)}" alt="${esc(g.name)} icon" loading="lazy" onerror="this.style.display='none'" />` : '';
    const fallback = `<div class="game-thumb-fallback"><span>${esc(g.name.slice(0,1))}</span></div>`;
    const fav = gameFavorites.includes(g.id) ? '★' : '☆';
    return `
      <div class="game-card" onclick="window.__openGame('${esc(g.id)}')" title="${esc(g.name)}">
        <div class="game-thumb-wrap">
          ${thumb}${fallback}
          <div class="game-card-overlay"><span class="play-pill">▶ Play</span></div>
        </div>
        <div class="game-card-body">
          <div class="game-card-title">${esc(g.name)}</div>
          <div class="game-card-meta">
            <span class="game-cat">${esc(g.category)}</span>
            <button class="game-fav-btn" onclick="event.stopPropagation();window.__toggleGameFav('${esc(g.id)}')" title="Favorite">${fav}</button>
          </div>
        </div>
      </div>`;
  }

  function renderFeatured() {
    const wrap = $('featuredGames');
    const picks = (allGames.filter(g=>g.featured).slice(0,6).length ? allGames.filter(g=>g.featured) : allGames).slice(0,6);
    wrap.innerHTML = picks.map(g => {
      const icon = gameIconUrl(g);
      const img = icon ? `<img class="mini-game-thumb" src="${esc(icon)}" alt="${esc(g.name)} icon" loading="lazy" style="${g.image ? '' : 'object-fit:contain;padding:18px;'}" onerror="this.replaceWith(Object.assign(window.__mkEl('div'),{className:'mini-game-thumb',style:'display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:900;color:var(--accent)',textContent:'${esc(g.name.slice(0,1))}'}))" />`
        : `<div class="mini-game-thumb" style="display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:900;color:var(--accent)">${esc(g.name.slice(0,1))}</div>`;
      return `<div class="mini-game-card" onclick="window.__openGame('${esc(g.id)}')">${img}<div class="mini-game-name">${esc(g.name)}</div></div>`;
    }).join('');
  }

  function openGame(id) {
    const g = allGames.find(x => x.id === id);
    if (!g) return;
    currentGame = g;
    // Games open in the proxy itself, in a main-tab-bar browser tab.
    openLinkInBrowser(g.url);
    addRecent(g.url, g.name);
  }
  window.__openGame = openGame;

  function closeGameModal() {
    $('gameModal').classList.remove('open');
    $('gameFrame').src = 'about:blank';
    currentGame = null;
  }
  window.closeGameModal = closeGameModal;

  function fullscreenGame() {
    const f = $('gameFrame');
    if (f.requestFullscreen) f.requestFullscreen();
    else if (f.webkitRequestFullscreen) f.webkitRequestFullscreen();
  }
  window.fullscreenGame = fullscreenGame;

  function openGameNewTab() {
    if (currentGame?.url) window.open(currentGame.url, '_blank');
  }
  window.openGameNewTab = openGameNewTab;

  function openGameAboutBlank() {
    if (!currentGame?.url) return;
    openAboutBlank(currentGame.url);
  }
  window.openGameAboutBlank = openGameAboutBlank;

  function favoriteCurrentGame() {
    if (!currentGame) return;
    toggleGameFav(currentGame.id);
  }
  window.favoriteCurrentGame = favoriteCurrentGame;

  function toggleGameFav(id) {
    const i = gameFavorites.indexOf(id);
    if (i >= 0) gameFavorites.splice(i,1); else gameFavorites.push(id);
    saveJSON(GAME_FAV_KEY, gameFavorites);
    applyGameFilters();
    showToast(i >= 0 ? 'Removed from favorites' : 'Added to favorites');
  }
  window.__toggleGameFav = toggleGameFav;
  // ---------- Apps ----------
  function renderApps() {
    const grid = $('appsGrid');
    grid.innerHTML = APPS.map(a => `
      <button class="app-card" onclick="window.__openQuick('${esc(a.url)}')" title="${esc(a.name)}">
        <div class="app-icon" style="background:linear-gradient(135deg, ${a.color}22, ${a.color}11); border-color:${a.color}33">
          <img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(shortHost(a.url))}&amp;sz=64" alt="" onerror="this.style.display='none';this.parentNode.textContent='${a.icon}'" />
        </div>
        <div class="app-name">${esc(a.name)}</div>
      </button>`).join('');
  }

  // ---------- Data / Import / Export ----------
  function exportSettings() {
    const data = { settings, recents, favorites, gameFavorites, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = mkEl('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sulfuric-settings.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('Settings exported', 'success');
  }
  window.exportSettings = exportSettings;

  function importSettings(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (data.settings) { settings = { ...DEFAULTS, ...data.settings, customTheme: { ...DEFAULTS.customTheme, ...(data.settings.customTheme||{}) }, particleOptions: { ...DEFAULTS.particleOptions, ...(data.settings.particleOptions||{}) } }; saveSettings(); }
        if (data.recents) { recents = data.recents; saveJSON(RECENT_KEY, recents); }
        if (data.favorites) { favorites = data.favorites; saveJSON(FAV_KEY, favorites); }
        if (data.gameFavorites) { gameFavorites = data.gameFavorites; saveJSON(GAME_FAV_KEY, gameFavorites); }
        applyTheme(settings.theme);
        applyRuntimeSettings();
        renderWispPresets();
        renderRecents();
        showToast('Settings imported', 'success');
      } catch (e) { showToast('Import failed: ' + e.message, 'error'); }
    };
    reader.readAsText(file);
  }
  window.importSettings = importSettings;

  function clearLocalData() {
    if (!confirm('Clear recents and favorites?')) return;
    recents = []; favorites = []; gameFavorites = [];
    saveJSON(RECENT_KEY, recents); saveJSON(FAV_KEY, favorites); saveJSON(GAME_FAV_KEY, gameFavorites);
    renderRecents();
    applyGameFilters();
    showToast('Local data cleared', 'success');
  }
  window.clearLocalData = clearLocalData;

  function resetAllSettings() {
    if (!confirm('Reset all settings to defaults?')) return;
    settings = JSON.parse(JSON.stringify(DEFAULTS));
    saveSettings();
    applyTheme(settings.theme);
    applyRuntimeSettings();
    renderWispPresets();
    showToast('Settings reset', 'success');
  }
  window.resetAllSettings = resetAllSettings;
  // ---------- Particles ----------
  function particleOpts() {
    return { ...DEFAULTS.particleOptions, ...(settings.particleOptions || {}) };
  }

  function syncParticleUI() {
    const o = particleOpts();
    const set = (id, v) => { const el = $(id); if (el) el.value = v; };
    const pct = (id, v) => { const el = $(id); if (el) el.textContent = Math.round(v * 100) + '%'; };
    set('particleStyle', o.style);
    set('particleDensity', Math.round(o.density * 100)); pct('particleDensityVal', o.density);
    set('particleSpeed', Math.round(o.speed * 100)); pct('particleSpeedVal', o.speed);
    set('particleSize', Math.round(o.size * 100)); pct('particleSizeVal', o.size);
    set('particleOpacity', Math.round(o.opacity * 100)); pct('particleOpacityVal', o.opacity);
    set('particleColorMode', o.colorMode);
    if (/^#[0-9a-f]{6}$/i.test(o.customColor || '')) set('particleCustomColor', o.customColor);
  }

  function updateParticleOption(key, value) {
    settings.particleOptions = { ...particleOpts(), [key]: value };
    saveSettings();
    applyRuntimeSettings();
  }
  window.updateParticleOption = updateParticleOption;

  function startParticles() {
    const canvas = $('particle-canvas');
    if (!canvas) return;
    if (particleRAF) return;
    const ctx = canvas.getContext('2d');
    const o = particleOpts();
    let w = 0, h = 0, particles = [];
    const density = Math.min(2.2, Math.max(0.05, +o.density || 1));
    const speed = Math.min(3, Math.max(0, +o.speed || 0));
    const sizeMul = Math.min(2.6, Math.max(0.2, +o.size || 1));
    const opacity = Math.min(1, Math.max(0.05, +o.opacity || 0.85));
    const style = ['web', 'stars', 'embers', 'drift'].includes(o.style) ? o.style : 'web';

    function count() {
      const base = (window.innerWidth * window.innerHeight) / 18000;
      const cap = style === 'web' ? 110 : 240;
      return Math.max(0, Math.min(cap, Math.floor(base * density)));
    }
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      particles = Array.from({ length: count() }, mk);
    }
    function mk() {
      const p = {
        x: Math.random() * w, y: Math.random() * h,
        phase: Math.random() * Math.PI * 2,
        tw: 0.5 + Math.random() * 1.5,
        a: Math.random() * 0.5 + 0.25
      };
      if (style === 'embers') {
        p.vy = -(0.25 + Math.random() * 0.9);
        p.vx = (Math.random() - 0.5) * 0.3;
        p.r = Math.random() * 1.8 + 0.6;
      } else if (style === 'drift') {
        p.vx = (Math.random() - 0.5) * 0.25;
        p.vy = -(0.08 + Math.random() * 0.3);
        p.r = Math.random() * 9 + 3;
        p.a = Math.random() * 0.16 + 0.05;
      } else if (style === 'stars') {
        p.vx = (Math.random() - 0.5) * 0.06;
        p.vy = (Math.random() - 0.5) * 0.06;
        p.r = Math.random() * 1.4 + 0.4;
      } else {
        p.vx = (Math.random() - 0.5) * 0.35;
        p.vy = (Math.random() - 0.5) * 0.35;
        p.r = Math.random() * 2.2 + 0.6;
      }
      return p;
    }
    function color() {
      if (o.colorMode === 'custom' && o.customColor) return o.customColor;
      if (o.colorMode === 'white') return '#ffffff';
      if (o.colorMode === 'sulfur') return '#e6e33a';
      const cs = getComputedStyle(document.documentElement);
      const prop = o.colorMode === 'accent' ? '--accent' : '--glow';
      return cs.getPropertyValue(prop).trim() || '#eef06a';
    }
    function draw(ts) {
      if (!settings.particles) { stopParticles(); return; }
      const t = (ts || 0) / 1000;
      const c = color();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = c;
      ctx.globalAlpha = 1;
      for (const p of particles) {
        if (style === 'embers') {
          p.y += p.vy * speed;
          p.x += (p.vx + Math.sin(t * 1.7 + p.phase) * 0.18) * speed;
          if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
          if (p.x < -12) p.x = w + 12; if (p.x > w + 12) p.x = -12;
          const flicker = 0.55 + 0.45 * Math.sin(t * 4 * p.tw + p.phase);
          ctx.globalAlpha = Math.max(0, p.a * flicker) * opacity;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * sizeMul, 0, Math.PI * 2); ctx.fill();
        } else if (style === 'stars') {
          p.x += p.vx * speed; p.y += p.vy * speed;
          if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * p.tw * 2 + p.phase));
          ctx.globalAlpha = p.a * twinkle * opacity;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * sizeMul, 0, Math.PI * 2); ctx.fill();
        } else if (style === 'drift') {
          p.x += (p.vx + Math.sin(t * 0.6 + p.phase) * 0.12) * speed;
          p.y += p.vy * speed;
          if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
          if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20;
          ctx.globalAlpha = p.a * opacity;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * sizeMul, 0, Math.PI * 2); ctx.fill();
        } else {
          p.x += p.vx * speed; p.y += p.vy * speed;
          if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
          ctx.globalAlpha = p.a * opacity;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * sizeMul, 0, Math.PI * 2); ctx.fill();
        }
      }
      if (style === 'web') {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = c;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < 120) {
              ctx.globalAlpha = (1 - d / 120) * 0.18 * opacity;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }
      ctx.globalAlpha = 1;
      particleRAF = requestAnimationFrame(draw);
    }
    if (window.__particleResize) window.removeEventListener('resize', window.__particleResize);
    window.__particleResize = resize;
    window.addEventListener('resize', resize);
    resize();
    particleRAF = requestAnimationFrame(draw);
  }
  function stopParticles() {
    if (particleRAF) { cancelAnimationFrame(particleRAF); particleRAF = null; }
    const canvas = $('particle-canvas');
    if (canvas) { const ctx = canvas.getContext('2d'); ctx && ctx.clearRect(0,0,canvas.width,canvas.height); }
  }

  // Cursor glow
  function setupCursorGlow() {
    const g = $('cursorGlow');
    window.addEventListener('pointermove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      if (!settings.cursor) return;
      g.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });
  }
  // ---------- Init ----------
  function bindEvents() {
    $('homeSearch').addEventListener('keydown', (e)=>{ if(e.key==='Enter') homeSearchGo(); });
    const ntSearch = $('newtabSearch');
    if (ntSearch) ntSearch.addEventListener('keydown', (e)=>{ if(e.key==='Enter') newtabSearchGo(); });
    $('proxyAddress')?.addEventListener('keydown', (e)=>{ if(e.key==='Enter') omniboxGo(); });
    $('gameSearch').addEventListener('input', ()=> applyGameFilters());
    $('gameSort').addEventListener('change', ()=> applyGameFilters());
    document.addEventListener('keydown', handlePanicKey);
    // Tab-off cover: hide everything behind the chosen cover page while
    // this tab is not being viewed; optionally land back on Home.
    document.addEventListener('visibilitychange', () => {
      if (!settings.hideOnTabSwitch) return;
      if (document.hidden) applyTabHiddenCloak();
      else removeTabHiddenCloak();
    });
    document.addEventListener('keydown', (e)=>{
      if (e.altKey && e.key.toLowerCase()==='h') { e.preventDefault(); showPage('home'); }
      if (e.altKey && e.key.toLowerCase()==='g') { e.preventDefault(); showPage('games'); }
      if (e.altKey && e.key.toLowerCase()==='p') { e.preventDefault(); openBrowserTab(); }
      if (e.altKey && e.key.toLowerCase()==='t') { e.preventDefault(); openBrowserTab(); }
      if (e.altKey && e.key.toLowerCase()==='s') { e.preventDefault(); showPage('settings'); }
    });
    $('gameModal').addEventListener('click', (e)=>{ if(e.target === $('gameModal')) closeGameModal(); });

    // search engine select
    const sel = $('searchEngineSelect');
    sel.innerHTML = SEARCH_ENGINES.map(s=>`<option value="${esc(s.url)}">${esc(s.name)}</option>`).join('');
    sel.value = settings.searchEngine;

    // auto-cloak
    setupConfirmLeave();
  }

  function firstRunAutoCloak() {
    if (settings.autoCloak && !sessionStorage.getItem('pp_autocloaked')) {
      sessionStorage.setItem('pp_autocloaked','1');
      // open cloaked copy then redirect this page
      setTimeout(() => openAboutBlank(window.location.href), 250);
    }
  }

  function init() {
    bindEvents();
    renderThemeGrid();
    applyTheme(settings.theme);
    // sync custom inputs
    $('ct-bg').value = settings.customTheme.bg;
    $('ct-surface').value = settings.customTheme.surface;
    $('ct-text').value = settings.customTheme.text;
    $('ct-accent').value = settings.customTheme.accent;
    $('ct-accent2').value = settings.customTheme.accent2;
    $('ct-glow').value = settings.customTheme.glow;

    applyRuntimeSettings();
    renderWispPresets();
    renderQuickLinks();
    renderRecents();
    renderApps();
    updateClock();
    renderMotd();
    setInterval(updateClock, 1000*15);
    setupCursorGlow();
    // default to UV if scramjet didn't load (more reliable on static hosts)
    if (typeof $scramjetLoadController !== 'function' && settings.engine === 'scramjet') {
      settings.engine = 'ultraviolet';
      saveSettings();
    }
    // No browser tab at startup: they are created by the + button,
    // links, games, or by typing in the omnibox.

    // show home
    showPage('home');
    // lazy load games for home featured
    loadGames();
    // auto cloak
    firstRunAutoCloak();

    // SW/proxy warmup (best effort)
    ensureProxyReady().then(ok => {
      if (ok) setStatus('Proxy ready'); else setStatus('Proxy needs setup', 'warn');
    });

    console.log(`${APP_NAME} loaded. Base: ${BASE}`);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
