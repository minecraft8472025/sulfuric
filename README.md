# Sulfuric Proxy ⚡

A static **web proxy + games** site. You don't host a backend; proxy traffic uses a public Wisp server. The default theme is sulfur yellow. No ads.

## Features
- **Tabbed proxy browser** with **Ultraviolet + Scramjet** engine toggle
- **Public Wisp server presets + custom Wisp URL** (no backend you host)
- **Games library** (175+ included, plus more loaded from public lists when available) with search, categories, favorites
- **Apps** shortcuts opened through the proxy
- **Themes**: Electric (sulfur yellow, default), Signal, Cherri, Interstellar, Lucide, Dark, Light, AMOLED
- **Custom theme builder** (pick your own colors)
- **Cloaking tools**: about:blank opener, tab title/favicon cloak presets, auto-cloak, confirm-leave, panic key + redirect
- **Tab-off cover**: while the tab is inactive, the whole tab hides behind a fake Google Drive page (configurable cover), optionally returning to Home when you come back; startup can open Home only, and the Home button’s action is configurable
- **Customizable particle background** and cursor glow
- **No ads**

## How it works (no backend you host)
This is a static frontend. The web proxy engines (UV/Scramjet) use a **public/external Wisp server** (configurable in Settings). That means you do not host a backend, but proxy reliability depends on the Wisp server you choose.

> Note: Service-worker proxies are more reliable on a normal static origin (like GitHub Pages). jsDelivr is static-only; this build is set up to work from jsDelivr where possible, but proxy/SW support may vary by browser/origin rules.

## Access (jsDelivr)
- Loader (open this — full-screen launcher):  
  `https://cdn.jsdelivr.net/gh/minecraft8472025/sulfuric@main/loader.svg`
- Loader (HTML version):  
  `https://cdn.jsdelivr.net/gh/minecraft8472025/sulfuric@main/loader.html`
- Site itself:  
  `https://cdn.jsdelivr.net/gh/minecraft8472025/sulfuric@main/index.svg`  
  `https://cdn.jsdelivr.net/gh/minecraft8472025/sulfuric@main/index.html`

## Deploying (more reliable proxying)
Deploy as a static site on **GitHub Pages** (or Cloudflare Pages/Netlify). No backend needed.

## Settings tips
- If pages don't load, switch **Engine** (UV/Scramjet) or change **Wisp server** in Settings.
- Use **about:blank** cloak for a cleaner tab.
- Set a **panic key** (default `` ` ``) and panic URL.

## Project structure
- `loader.html` / `loader.svg` - full-screen loader/launcher (opens the site cloaked in about:blank)
- `index.html` / `index.svg` - the site itself (`index.svg` is generated from `index.html`; regenerate it after editing `index.html`)
- `sw.js` - service worker (UV + Scramjet routing)
- `uv/` - Ultraviolet assets/config
- `scram/` - Scramjet assets
- `baremux/` - BareMux + Epoxy transport
- `assets/` - app JS/CSS/data
- `assets/data/games.json` - bundled game catalog

## Credits / Inspiration
Inspired by the UI/features of projects like DogeUB, Cherri, Interstellar, and UV-Static projects.  
Proxy tech built on Ultraviolet / Scramjet / BareMux / Epoxy (TitaniumNetwork & Mercury Workshop ecosystems).

## Disclaimer
For educational/personal use. You are responsible for how you use this.
