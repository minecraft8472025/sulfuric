export const APP_NAME = 'Sulfuric Proxy';
export const STORAGE_KEY = 'pikachuproxy_settings_v1';
export const FAVORITES_KEY = 'pikachuproxy_favorites_v1';
export const RECENTS_KEY = 'pikachuproxy_recents_v1';

export const DEFAULT_SETTINGS = {
  theme: 'electric',
  customTheme: {
    bg: '#0a0a12',
    bg2: '#121225',
    surface: '#171733',
    text: '#e8f7ff',
    muted: '#9bb0d0',
    accent: '#00ff00',
    accent2: '#0000ff',
    glow: '#00ff88',
    particle: '#00ff66'
  },
  engine: 'scramjet', // 'scramjet' | 'ultraviolet'
  searchEngine: 'https://duckduckgo.com/?q=',
  wispUrl: 'wss://wisp.mercurywork.shop/',
  wispPresets: [
    'wss://wisp.rhw.one/',
    'wss://wisp.mercurywork.shop/',
    'wss://anura.pro/wisp/',
    'wss://wisp.terbiumon.top/wisp/'
  ],
  cloakTitle: 'Sulfuric Proxy',
  cloakIcon: '',
  autoCloak: false,
  confirmLeave: false,
  panicKey: '`',
  panicUrl: 'https://classroom.google.com',
  particles: true,
  cursor: true,
  compact: false,
  animations: true,
  openMode: 'embed', // embed or aboutblank
  homepage: 'home'
};

export const SEARCH_ENGINES = [
  { name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
  { name: 'Google', url: 'https://www.google.com/search?q=' },
  { name: 'Bing', url: 'https://www.bing.com/search?q=' },
  { name: 'Brave', url: 'https://search.brave.com/search?q=' },
  { name: 'Startpage', url: 'https://www.startpage.com/search?q=' }
];

export const GAME_SOURCES = [
  // large catalogs (public). first one is primary.
  { name: 'GameHub JSON', type: 'gamehub', url: 'https://cdn.jsdelivr.net/gh/gn-math/assets@main/zones.json' },
  { name: '3kh0 assets', type: '3kh0', url: 'https://cdn.jsdelivr.net/gh/3kh0/3kh0-assets@main/games.json' }
];
