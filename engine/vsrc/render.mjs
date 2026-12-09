// Usage: node render.mjs ep <out.mp4> '["sh-<slug>-NN",1080]'      (ASPECT=portrait|landscape, HI=1 for 48 fps smooth stream)
//        node render.mjs epStills <outDir> '["sh-<slug>-NN",360,[0,50,100]]'
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (rel === '/') rel = '/index.html';
  const f = path.join(ROOT, rel);
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
// Browser: CHROME_PATH env, else google-chrome / chromium / chromium-browser on PATH, else common install locations.
import { execSync } from 'node:child_process';
function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for (const c of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
    try { const p = execSync(`command -v ${c}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); if (p) return p; } catch {}
  }
  for (const p of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']) if (fs.existsSync(p)) return p;
  throw new Error('No Chrome/Chromium found. Set CHROME_PATH=/path/to/chrome');
}
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: 'new', protocolTimeout: 600000, args: ['--no-sandbox', '--disable-gpu'] });
const page = await browser.newPage();
page.on('console', (m) => console.log('[page]', m.text()));
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
// ASPECT=landscape -> 16:9 (1920x1080 design space); default portrait 9:16 (1080x1920 design space)
const ASPECT = process.env.ASPECT === 'landscape' ? 'landscape' : 'portrait';
await page.goto(`http://127.0.0.1:${server.address().port}/?aspect=${ASPECT}`);
await page.waitForFunction('window.ready === true', { timeout: 30000 });
export async function call(fn, args) { return page.evaluate((fn, args) => window.M[fn](...args), fn, args); }
const [fn, out, a] = process.argv.slice(2);
if (fn === 'ep') {
  // ep: 24 fps integer-frame mp4 (used for audio mix, SFX events and the 1x master).
  // HI=1 (smooth mode): also writes out.hi.mp4 at 48 fps, adding a half-frame sample (t = i + 0.5) between frames.
  const { spawn } = await import('node:child_process');
  const [id, w] = JSON.parse(a); const t0 = Date.now();
  const HI = process.env.HI === '1';
  const n = await call('epSetup', [id, w]);
  const mk = (fr, o) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fr), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'medium', '-movflags', '+faststart', o], { stdio: ['pipe', 'inherit', 'inherit'] });
  const ff = mk(24, out), hi = HI ? mk(48, out.replace(/\.mp4$/, '.hi.mp4')) : null;
  const wr = async (p, buf) => { if (!p.stdin.write(buf)) await new Promise((r) => p.stdin.once('drain', r)); };
  for (let i = 0; i < n; i++) {
    const buf = Buffer.from((await call('epFrame', [i])).split(',')[1], 'base64');
    await wr(ff, buf);
    if (hi) {
      await wr(hi, buf);
      let hb = buf; if (i < n - 1) { try { hb = Buffer.from((await call('epFrame', [i + 0.5])).split(',')[1], 'base64'); } catch (e) { hb = buf; } }
      await wr(hi, hb);
    }
    if (i % 240 === 0) console.log(`${id}: ${i}/${n} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); if (hi) hi.stdin.end();
  await Promise.all([new Promise((r) => ff.on('close', r)), ...(hi ? [new Promise((r) => hi.on('close', r))] : [])]);
  fs.writeFileSync(out.replace(/\.mp4$/, '.events.json'), await call('epEvents', []));
  console.log(`ep ${id}: ${n} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
} else if (fn === 'epStills') {
  // node render.mjs epStills outDir '["03",1280,[0,100,200]]'
  const [id, w, frames] = JSON.parse(a); const t0 = Date.now();
  for (const f of frames) { const url = await call('epStill', [id, w, f]); fs.writeFileSync(`${out}/s${id}-${String(f).padStart(4, '0')}.png`, Buffer.from(url.split(',')[1], 'base64')); }
  console.log(`stills ${frames.length} in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
} else {
  const t0 = Date.now();
  const url = await call(fn, a ? JSON.parse(a) : []);
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));
  console.log(`${fn} -> ${out} in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
await browser.close(); server.close();
