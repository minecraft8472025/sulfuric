# PikachuProxy - Finalized Plan (pre-build)

## Summary
**PikachuProxy** is a modern, static (no-backend-you-host) web game + proxy site with a PikachuFan847-inspired theme, no ads, and "best-of" features from DogeUB/Cherri/UV-Static style projects.

- Repo name (planned): `pikachuproxy` (public GitHub repo, owner: `minecraft8472025`)
- Local repo: initialized (`/home/pikachufan847pi/pikachuproxy`)
- Build/push status: **not pushed yet** (waiting for final go-ahead after plan confirmation)

## Confirmed choices (from user)
1. **No backend:** OK. Site is static; proxy uses a public/external Wisp server (configurable presets + custom).
2. **Scope:** Everything (Home + Proxy/Browser + Games + Apps + Settings).
3. **Name:** PikachuProxy.
4. **Games:** Lots of games (large catalog).
5. **Proxy engines:** Both UV + Scramjet.
6. **Hosting/access:** User said "fine GH Pages if you must but i can only access it from jsdelivr". (Needs a deployment workaround; see notes below.)
7. **Features:** All the good ones (cloak/about:blank/panic/themes/particles/favorites/search/categories/etc.).
8. **Content:** OK.
9. **Theme:** PikachuFan847 theme using **#0000FF (blue)** and **#00FF00 (green)**.

## Hosting / jsDelivr constraint (important)
A real UV/Scramjet proxy is service-worker based and must run on a proper app origin/scope. It works best on **GitHub Pages** (static). Running the full SW proxy directly from a `cdn.jsdelivr.net` URL is likely unreliable/broken due to SW scope/origin/path behavior.

**Planned workaround (to support jsDelivr-only access):**
- Primary working deployment: **GitHub Pages** (full app, SW proxy works).
- Add a **jsDelivr-accessible launcher** (e.g. `launcher.html` / `index.html` entry) hosted in the repo so it can be opened via jsDelivr. Launcher will:
  - provide an "Open PikachuProxy" button that opens the app in an **about:blank** tab (cloaked) or new window,
  - attempt to load the GH Pages version first (best for proxy), and also support a jsDelivr/static mode for the UI/games where possible.
- Make all asset paths relative so the site works when hosted on GH Pages and when mirrored.
- If GH Pages is blocked but jsDelivr is not, the launcher can still be used from jsDelivr; proxy functionality may depend on whether the SW can register in that mode. (We will test/handle gracefully and show clear status.)

**Need final confirmation:** Is this acceptable? Specifically: can you access `*.github.io` URLs at all, or is jsDelivr literally the only domain? This determines the best launcher strategy.

## Feature spec

### Global / UX
- No ads, no tracking bloat.
- Modern glassy/electric UI, responsive (desktop + mobile).
- Pikachu/PikachuFan847 branding: logo/wordmark, favicon, loading screen.
- Particle background (electric sparks/nodes) with toggle + reduced-motion/perf mode.
- Smooth transitions, toasts/notifications, keyboard shortcuts.
- PWA-friendly metadata where possible (static).

### Theme system
- Default theme: **PikachuFan847** (blue `#0000FF`, green `#00FF00`, dark base).
- Extra themes: Dark (default neutral), Light, AMOLED, Pikachu Yellow, custom accent picker.
- Settings stored in `localStorage` (with import/export/reset).

### Home
- Hero/branding + quick search/omnibox.
- Quick links (editable).
- Recent games / recent proxy sites.
- Favorites.
- Clock/greeting, status (proxy ready / SW registered / selected engine).

### Proxy / Browser
- Tabbed browser UI (new/close/switch tabs).
- Omnibox (URL or search query).
- Controls: back, forward, reload, home, open in about:blank, fullscreen, copy URL.
- Engine toggle: **Ultraviolet** and **Scramjet**.
- Transport: BareMux + Wisp; configurable Wisp URL presets + custom input + test/save.
- Search engine selector (Google, DuckDuckGo, Bing, Brave, etc.).
- Loading indicator, error handling, "proxy not configured/SW not ready" messages.
- Optional ad/tracker blocking rules in SW layer (best-effort, from Cherri-style patterns).

### Games
- Large game catalog (loaded from public JSON/CDN source(s) at runtime).
- Grid cards with icons/thumbnails, name, category.
- Search, category filters, featured section, random game.
- Favorites and recents (localStorage).
- Game player page/modal with fullscreen, theater mode, open-in-new-tab/about:blank, controls.
- Lazy loading/pagination for performance (lots of games).

### Apps
- Curated app shortcuts (YouTube, Discord, TikTok, Reddit, Twitch, Spotify, Google, etc.).
- Launch via proxy/player where appropriate.

### Settings / privacy tools
- Tab cloak (title + favicon presets/custom).
- about:blank cloaker (manual + auto-cloak option).
- Confirm-leave prompt toggle.
- Panic key + configurable redirect URL.
- Default proxy engine, default search engine, default Wisp server.
- Particle/cursor/animation toggles (performance).
- Clear data / reset settings / export-import settings JSON.

## Tech plan
- **Frontend:** Vite + vanilla JS (fast, simple, static build). HTML/CSS/JS output to `dist/`.
- **Proxy libs:** Ultraviolet bundle + Scramjet bundle + BareMux (copied into public assets). SW registration for UV/Scramjet.
- **Games data:** Fetch a large public games catalog JSON (primary + fallback source) and normalize to local schema; cache in localStorage/IndexedDB metadata.
- **Storage:** localStorage for settings/favorites/recents/selected wisp.
- **No backend required.** No secrets.

## Proposed file structure
```text
pikachuproxy/
  README.md
  RESEARCH.md
  package.json
  vite.config.js
  .gitignore
  public/
    favicon.svg
    icons/
    uv/...
    scram/...
    baremux/...
    sw.js
  src/
    main.js
    styles.css
    app/ (router/state/ui)
    pages/ (home/proxy/games/apps/settings)
    lib/ (proxy/games/settings/cloak/particles)
    data/ (apps.json, themes.json, wisp-presets.json)
```

## Risks / notes
- Public Wisp endpoints can go down/be blocked; presets + custom input are required.
- Large external game catalogs depend on third-party CDNs being available.
- Some sites/apps will not work perfectly through web proxies (logins/CAPTCHAs/DRM/complex apps).
- jsDelivr-only access may limit SW-proxy functionality; GH Pages is the reliable mode.

## Final "go build" checklist (need your OK)
- [ ] Confirm hosting workaround is acceptable (GH Pages main + jsDelivr launcher/entry).
- [ ] Confirm PikachuFan847 theme = blue/green (`#0000FF`/`#00FF00`) with dark/electric style.
- [ ] Confirm "a lot of games" via public catalog source is OK.
- [ ] Confirm I should start building now (I will not push to GitHub until you say so).

## Theme plan (updated)
- Built-in themes (lots):
  - Pikachu (yellow/black/red electric)
  - PikachuFan847 (blue #0000FF + green #00FF00 neon, dark base) [default option]
  - Cherri-inspired set: Default Cherri, Coral, Dunes, Ember, Forest, Golden, Lavendar, Lime, Magenta, Midnight, Mint, Neon, Ocean, Royal Blue, Sea, Violet, Void
  - Interstellar (space/dark navy + cyan/purple glow)
  - Lucide (clean dark + blue/violet accent)
  - Plus: Dark, Light, AMOLED
- **Custom theme builder**: user can pick custom colors (bg, surface, text, accent1, accent2, glow/particle) and save as custom theme; stored in localStorage, export/import included.
- Implementation: CSS variables + theme preset JSON/JS; no copied third-party code/assets required.
