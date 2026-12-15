// Make the still pictures of the 3D scene that the page uses:
//   assets/film/poster.jpg, poster-phone.jpg   shown at the top until the live scene has drawn (and when WebGL is missing)
//   assets/stills/<id>.jpg, <id>-s.jpg         one course's droplet: the stage beside the course list, and the phone thumbnail
// Run after adding a course or changing the scene:
//   node tools/capture.mjs            everything
//   node tools/capture.mjs ai rwa     only these courses' stills
//   node tools/capture.mjs poster     only the two posters
// Needs a Chromium: set CHROME to its path, or have Playwright's Chromium installed (npx playwright install chromium).
// It serves this folder itself and drives the browser over the DevTools protocol; nothing to install with npm.
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const args = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const base = path.join(os.homedir(), process.platform === 'win32' ? 'AppData/Local/ms-playwright' : process.platform === 'darwin' ? 'Library/Caches/ms-playwright' : '.cache/ms-playwright');
  const dirs = fs.existsSync(base) ? fs.readdirSync(base).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse() : [];
  for (const d of dirs) {
    for (const rel of ['chrome-win64/chrome.exe', 'chrome-win/chrome.exe', 'chrome-linux/chrome', 'chrome-mac/Chromium.app/Contents/MacOS/Chromium']) {
      const p = path.join(base, d, rel); if (fs.existsSync(p)) return p;
    }
  }
  throw new Error('No Chromium found. Set CHROME to a Chrome or Chromium executable.');
}

// course ids, read from courses.js
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'courses.js'), 'utf8'), ctx);
const ids = ctx.window.PATHS.courses.map((c) => c.id);
const wantPoster = !args.length || args.includes('poster');
const wantIds = !args.length ? ids : ids.filter((id) => args.includes(id));

// a small static server for this folder
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = 'http://127.0.0.1:' + server.address().port;

const port = 9300 + Math.floor(Math.random() * 500);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'dl-capture-'));
const chrome = spawn(findChrome(), ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });

let ws, seq = 0; const pending = new Map();
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++seq; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true })).result.value;

async function shoot({ url, width, height, scale = 1, mobile = false, out, quality = 84, clip }) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile });
  await send('Page.navigate', { url: origin + url });
  let frames = 0;
  for (let i = 0; i < 240 && frames < 8; i++) { await sleep(500); frames = (await evaluate('window.__dlFrames || 0').catch(() => 0)) || 0; }
  if (frames < 8) throw new Error('the scene did not draw: ' + url);
  for (const o of [].concat(out)) {
    const img = await send('Page.captureScreenshot', { format: 'jpeg', quality: o.quality || quality, ...(o.clip ? { clip: o.clip } : {}) });
    fs.mkdirSync(path.dirname(path.join(ROOT, o.file)), { recursive: true });
    fs.writeFileSync(path.join(ROOT, o.file), Buffer.from(img.data, 'base64'));
    console.log(o.file, Math.round(fs.statSync(path.join(ROOT, o.file)).size / 1024) + ' KB');
  }
}

let failed = false;
try {
  let wsUrl;
  for (let i = 0; i < 80 && !wsUrl; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); wsUrl = (l.find((t) => t.type === 'page') || {}).webSocketDebuggerUrl; } catch {}
    await sleep(250);
  }
  if (!wsUrl) throw new Error('could not reach the browser');
  ws = new WebSocket(wsUrl); await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (m) => { const d = JSON.parse(m.data); const p = d.id && pending.get(d.id); if (p) { pending.delete(d.id); d.error ? p.rej(new Error(d.error.message)) : p.res(d.result); } };

  if (wantPoster) {
    await shoot({ url: '/?bare&snap&t=1.5', width: 1920, height: 1080, out: [{ file: 'assets/film/poster.jpg' }] });
    await shoot({ url: '/?bare&snap&t=1.5', width: 430, height: 932, scale: 2, mobile: true, out: [{ file: 'assets/film/poster-phone.jpg', quality: 80 }] });
  }
  // The droplet sits at (50%, 38%) of a 1000 x 1000 frame (stillShot in scene.js). The thumbnail is a square around it.
  for (const id of wantIds) {
    await shoot({ url: `/?bare&snap&t=3&shot=course:${id}`, width: 1000, height: 1000, out: [
      { file: `assets/stills/${id}.jpg`, quality: 82 },
      { file: `assets/stills/${id}-s.jpg`, quality: 82, clip: { x: 290, y: 170, width: 420, height: 420, scale: 192 / 420 } }
    ] });
  }
} catch (e) { failed = true; console.error('ERROR', e.message); }
finally {
  try { ws.close(); } catch {}
  chrome.kill(); server.close(); await sleep(600);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  process.exit(failed ? 1 : 0);
}
