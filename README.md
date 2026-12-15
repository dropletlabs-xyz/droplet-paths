# Droplet Paths

> 🔗 **Live** — <https://paths.dropletlabs.xyz/> (repo `dropletlabs-xyz/droplet-paths`, GitHub Pages from `main`; push = deploy. The `CNAME` file sets the address; DNS is a CNAME record in Cloudflare to `dropletlabs-xyz.github.io`)
>
> The courses themselves are served from <https://evidex-cloud.github.io/>. The earlier version of this page is still at that address, and it is the only place where offline saving works.

The landing page for every Droplet Labs course. It follows the design system of the main site (<https://dropletlabs.xyz>) in the Paths night colours: a pinned film at the top, a rounded sheet that slides over it, a course list with a stage beside it, and the same footer.

The film is the live Three.js scene: a night sky over a sea of clouds, a river of stardust spiralling out of the 3D Droplet mark, and one glowing orb per course. A still poster shows first and the scene fades in once it is drawing. One slow shot, pushed in a little by scrolling; drawing stops as soon as the page covers it.

Static site, no build step. Three.js 0.170 is served from `vendor/three` through the import map in `index.html`.

## Files

| File | What it holds |
|---|---|
| `courses.js` | **All content.** Course list, colours, links, stats, and every line of EN / 中文 copy. |
| `index.html` | Page skeleton: nav, phone menu, film, hero text, the sheet (courses, promise, how it works, tiles, footer). |
| `styles.css` | The v3 system in Paths colours: tokens, nav, film, list and stage, rows, tiles, footer, phone layout. |
| `search.js` | Course search: ranks every related course across names, subjects, tags, keywords and descriptions in both languages. |
| `main.js` | Fills the page from `courses.js`: language switch, course list and stage, search, phone menu, footer, scroll state. Loads `scene.js`. |
| `scene.js` | The 3D film: sky, stars, clouds, river, Droplet mark, course orbs, bloom, camera. |
| `assets/film/` | Hero posters (desktop and phone), shown until the scene is drawing. |
| `assets/stills/` | One still per course for the stage (`<id>.jpg`) and a small one for the phone list (`<id>-s.jpg`). |
| `assets/` | Droplet Labs logos and icons. |
| `tools/capture.mjs` | Renders the posters and course stills from the live scene with headless Chromium. |
| `offline.js` | "Save all courses for offline use" row in the footer: lists every file of the hub and each course (GitHub API, falls back to `offline-files.json`), caches them, re-saves only changed files. |
| `sw.js` | Service worker, registered only after a visitor saves. Serves saved files cache-first (refreshing them quietly when online) for the hub and every course under this origin. |
| `pwa-shell.js` | Home Screen app helpers: keeps same-site links inside the app and adds a small "All paths" button on course pages (injected by `sw.js`). No effect in a normal tab. |
| `manifest.webmanifest` | Web app manifest (Add to Home Screen). |
| `vendor/three/` | three.js 0.170 (MIT) and the addons the scene uses, served locally so the 3D page works offline. |
| `offline-files.json` | Fallback file list for offline saving; regenerate with `python tools/build-offline-list.py` after a push. |

## Add a course

1. Open `courses.js` and copy one object in `courses`.
2. Change `id`, `color`, `name`, `subject`, `line`, `stages / lessons / demos`, `tags`, `keywords` and `url`.
3. Render its pictures: `node tools/capture.mjs <id>` writes `assets/stills/<id>.jpg` and `<id>-s.jpg`. Adding a course also moves the orbs in the film, so refresh the posters too: `node tools/capture.mjs poster`. (`node tools/capture.mjs` with no arguments redoes everything.)
4. Save. The hero headline ("Nine courses…"), totals, list, stage, search, film orbs, phone menu and footer all rebuild from the list. Array order is page order.

`tools/capture.mjs` needs Node 22+ and a Chromium; it uses Playwright's copy if installed, or the one in the `CHROME` environment variable.

Copy rules, shared with the main site: plain words, no full stop after headings or short lines, 智能体 for "agent" in Chinese, no prices or paid tiers (courses are free forever).

## Run locally

```
python tools/serve.py 8791
```

The launch config `droplet-labs-paths` in `C:\claude-projects\.claude\launch.json` does the same.

Query parameters:

- `?lang=zh|en` sets the language (otherwise the saved choice, then the browser language).
- `?q=bitcoin` opens the page with that search already run (shareable).
- `?nooffline` shows the page as it looks where offline saving is not possible (see below).
- `?static` keeps the poster and never loads the 3D scene; `?menu` opens the phone menu.
- For captures: `?bare` shows the film alone, `?snap` removes camera easing, `?t=<seconds>` freezes time, `?shot=course:<id>` frames one orb.

## Offline (iPhone and elsewhere)

Offline saving works only where this page and the courses are served under one address, because a service worker cannot serve another site. That is the case at <https://evidex-cloud.github.io/>. Anywhere else the page hides the offline row and swaps the two lines of copy that mention it (`alt` and `fAlt` in `courses.js`).

1. Open the site in Safari, Share → **Add to Home Screen**, then open it from the Home Screen (that app keeps its own storage).
2. Scroll to the bottom of the page (or open the menu and tap the offline link) and tap **Save all courses for offline use** (about 80 MB).
3. Test once in airplane mode before you rely on it.

Saved files are served from the cache first and refreshed in the background when online, so a new course version appears one visit later; **Check for updates** fetches only files whose git sha changed. **Remove** deletes the copy and the service worker.

To test the whole flow locally, `python tools/serve-pages.py 8797` serves the hub and every local course clone the way GitHub Pages does (`/<repo>/`). Add `?offlist=local` to save from `offline-files.json` instead of the GitHub API, and `?standalone` to see the Home Screen helpers in a normal tab.
