// Episode engine: shots on a timeline, camera, actors with auto blink/breath/pose snaps, labels, captions, SFX events.
import { INK, rng, lerp, clamp, stroke, shape, fill, ellipsePts, rrect, glow, linGrad, layer, grain, vignette, blotches, smooth, path, dryBrush } from '../ink.js';
import { drawCharacter } from '../chars-kit.js';
// Orientation: portrait 9:16 (design space 1080x1920, Shorts) or landscape 16:9 (design space 1920x1080, long videos).
// render.mjs opens index.html?aspect=landscape|portrait ; index.html sets globalThis.__STICKY_ASPECT before this module loads.
export const ASPECT = (globalThis.__STICKY_ASPECT === 'landscape') ? 'landscape' : 'portrait';
export const PORTRAIT = ASPECT === 'portrait';
export const G = PORTRAIT
  ? { OW: 720, OH: 1280, K: 720 / 1080, f: 0, D: null, DW: 1080, DH: 1920 }
  : { OW: 1280, OH: 720, K: 1280 / 1920, f: 0, D: null, DW: 1920, DH: 1080 };
export function setRes(w) {
  if (PORTRAIT) { G.DW = 1080; G.DH = 1920; G.OW = w; G.OH = Math.round(w * 16 / 9); G.K = w / 1080; }
  else { G.DW = 1920; G.DH = 1080; G.OW = w; G.OH = Math.round(w * 9 / 16); G.K = w / 1920; }
}
export const ss = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
export const ease = (t) => { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const eout = (t) => { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); };
export const back = (t) => { t = clamp(t, 0, 1); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
export { INK, rng, lerp, clamp, stroke, shape, fill, ellipsePts, rrect, glow, linGrad, layer, smooth, path, blotches, dryBrush };

// ---------- SFX events (collected while frames render in order) ----------
export const EV = []; const seen = new Set();
export function sfx(type, gain = 0, key = null) {
  const k = `${type}|${G.f}|${key}`; if (seen.has(k)) return; seen.add(k);
  EV.push({ type, f: G.f, gain });
}
export const at0 = (lf, at) => lf === at; // exact frame helper

// ---------- cues ----------
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
export function cueMaker(D) {
  let last = 0;
  const words = D.words.map((w) => norm(w.t));
  const c = (phrase, off = -2, from = null) => {
    const toks = phrase.split(/\s+/).map(norm).filter(Boolean);
    for (let i = from == null ? last : from; i < words.length; i++) {
      if (toks.every((t, k) => words[i + k] === t)) { last = i + 1; return Math.max(0, D.words[i].f0 + off); }
    }
    throw new Error(`cue not found: "${phrase}" in scene ${D.id} after word ${last}`);
  };
  c.end = (phrase, off = 0) => { const f0 = c(phrase, 0); const i = last - 1 + phrase.split(/\s+/).length - 1; return D.words[Math.min(i, D.words.length - 1)].f1 + off; };
  c.reset = (i = 0) => { last = i; };
  return c;
}

// ---------- cache ----------
const CACHE = new Map();
export function cached(key, w, h, fn) {
  if (CACHE.has(key)) return CACHE.get(key);
  const c = layer(w, h); fn(c.getContext('2d'), c); CACHE.set(key, c); return c;
}

// ---------- camera ----------
// cam = {cx, cy, z}; keys: [[lf, cx, cy, z], ...]
export function camAt(keys, lf) {
  if (!keys) return { cx: G.DW / 2, cy: G.DH / 2, z: 1 };
  if (lf <= keys[0][0]) return { cx: keys[0][1], cy: keys[0][2], z: keys[0][3] };
  for (let i = 0; i < keys.length - 1; i++) {
    const [f0, x0, y0, z0] = keys[i], [f1, x1, y1, z1] = keys[i + 1];
    if (lf <= f1) { const t = ease((lf - f0) / Math.max(1, f1 - f0)); return { cx: lerp(x0, x1, t), cy: lerp(y0, y1, t), z: lerp(z0, z1, t) }; }
  }
  const k = keys[keys.length - 1]; return { cx: k[1], cy: k[2], z: k[3] };
}
// set ctx transform for a parallax layer p (1 = character plane)
export function camXform(ctx, cam, p = 1) {
  const sL = 1 + (cam.z - 1) * p;
  const HX = G.DW / 2, HY = G.DH / 2; const lcx = HX + (cam.cx - HX) * p, lcy = HY + (cam.cy - HY) * p;
  const B = G.base || [1, 0, 0, 1, 0, 0];
  ctx.setTransform(B[0], B[1], B[2], B[3], B[4], B[5]); ctx.translate(HX, HY); ctx.scale(sL, sL); ctx.translate(-lcx, -lcy);
}
export function screen(ctx) { const B = G.base; ctx.setTransform(B[0], B[1], B[2], B[3], B[4], B[5]); }

// ---------- actors ----------
const BL = [0.55, 1, 1, 0.6, 0.2];
export function blinkAuto(f, seed) { const per = 74 + (seed * 37) % 46, d = (f + seed * 13) % per; return d < 5 ? BL[d] : 0; }
export function hop(d, H = 46) {
  if (d < 0 || d > 20) return null;
  if (d < 3) { const t = d / 3; return { lift: 0, sx: lerp(1, 1.07, t), sy: lerp(1, 0.91, t) }; }
  if (d < 11) { const t = (d - 3) / 8; return { lift: Math.sin(Math.PI * t) * H, sx: lerp(0.95, 1, t), sy: lerp(1.08, 1, t) }; }
  if (d < 15) { const t = (d - 11) / 4; return { lift: 0, sx: lerp(1.09, 1.02, t), sy: lerp(0.9, 0.98, t) }; }
  const t = (d - 15) / 5; return { lift: 0, sx: lerp(1.02, 1, ss(t)), sy: lerp(0.98, 1, ss(t)) };
}

// Calm talk-mouth track. The raw D.mouth track flips shape on letters and loudness dips; this keeps the mouth
// open through short dips, rounds 'O'/'wide' only when held, and eases to 'small' once per word, so it never changes faster than the speech.
const MIN_HOLD = 6;
function calmMouth(D) {
  if (D._calm) return D._calm;
  const src = D.mouth || [];
  const runs = (a) => { const o = []; for (const x of a) { if (o.length && o[o.length - 1][0] === x) o[o.length - 1][1]++; else o.push([x, 1]); } return o; };
  let r = runs(src.map((m) => m || null));
  // short wide/O blips become plain 'open'
  r.forEach((x) => { if ((x[0] === 'wide' || x[0] === 'O') && x[1] < MIN_HOLD) x[0] = 'open'; });
  r = runs(r.flatMap(([m, n]) => Array(n).fill(m)));
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 0; i < r.length; i++) {
      const [m, n] = r[i];
      if (m === null || n >= MIN_HOLD) continue;
      const prev = i > 0 ? r[i - 1][0] : null, next = i + 1 < r.length ? r[i + 1][0] : null;
      // a short 'closed' or 'small' dip between two speaking shapes keeps the mouth open instead of snapping shut
      r[i][0] = prev !== null ? prev : next !== null ? next : m;
    }
    r = runs(r.flatMap(([m, n]) => Array(n).fill(m)));
  }
  const out = r.flatMap(([m, n]) => Array(n).fill(m));
  // one gentle open-and-ease-closed per word (about 2-3 cycles/sec, slower than the syllable rate):
  // the last 4 frames of each longer word relax to 'small' so the mouth breathes with the narration, never chatters
  for (const w of D.words || []) {
    if (w.f1 - w.f0 < 10) continue;
    for (let i = w.f1 - 4; i < w.f1; i++) if (out[i] && out[i] !== 'closed') out[i] = 'small';
  }
  D._calm = out;
  return D._calm;
}
// a: {who, x, y, R, keys:[[lf, pose, expr, look?, {hop, mouth, prop...}]], talk, seed, flip, enter:{at, kind}, exit, ...drawCharacter opts}
export function actor(ctx, a, t) {
  const lf = t.lf, f = G.f;
  const keys = a.keys || [[0, a.pose || 'idle', a.expr || 'calm']];
  let ki = 0; for (let i = 0; i < keys.length; i++) if (lf >= keys[i][0]) ki = i;
  const k = keys[ki], prev = keys[Math.max(0, ki - 1)];
  const d = lf - k[0];
  let pose = k[1], expr = k[2], look = k[3] || a.look, ex = k[4] || {};
  const o = { ...a, ...ex };
  let pose2 = null, mix = 0;
  if (ki > 0 && prev[1] !== pose && d < 2 && !ex.noSnap) { pose2 = pose; pose = prev[1]; mix = d === 0 ? 0.55 : 1.12; }
  if (ki > 0 && d === 0 && !ex.silent) sfx('tick', -28, a.who + a.x);
  let sx = 1, sy = 1, lift = 0;
  if (ki > 0 && !ex.noSnap) { if (d < 4) { const q = d / 4; sx = lerp(1.05, 1, q); sy = lerp(0.95, 1, q); } }
  const h = ex.hop ? hop(d, ex.hop) : null; if (h) { sx = h.sx; sy = h.sy; lift = h.lift; }
  // entrance
  let x = a.x, y = a.y, alpha = 1;
  if (a.enter) {
    const e = lf - (a.enter.at || 0);
    if (e < 0) return;
    if (a.enter.kind === 'pop') { const q = back(e / 9); sx *= q; sy *= q; if (e === 0) sfx('pop', -22, a.who); }
    if (a.enter.kind === 'slideL' || a.enter.kind === 'slideR') { const q = eout(e / 12); x = lerp(a.x + (a.enter.kind === 'slideL' ? -900 : 900), a.x, q); if (e < 12) { pose = 'run'; } if (e === 0) sfx('whoosh', -26, a.who); }
    if (a.enter.kind === 'drop') { const q = clamp(e / 8, 0, 1); y = lerp(a.y - 900, a.y, q * q); if (e >= 8) { const hh = hop(e - 8 + 11, 30); if (hh) { sx *= hh.sx; sy *= hh.sy; } } if (e === 8) sfx('thud', -22, a.who); }
    if (a.enter.kind === 'fade') alpha = clamp(e / 8, 0, 1);
  }
  const seed = a.seed || (a.who.length * 7 + Math.round(a.x));
  const breath = 1 + 0.015 * Math.sin((f / 72) * Math.PI * 2 + seed);
  let mouth = ex.mouth || null;
  if (a.talk) { const mt = calmMouth(G.D)[Math.floor(f)]; if (mt) mouth = mt; } // floor(f): SMOOTH=1 renders half-frames (f = i + 0.5), which used to miss the track and fall back to the expression mouth every other 48 fps frame
  ctx.save(); if (alpha < 1) ctx.globalAlpha *= alpha;
  if (a.flip) { ctx.translate(x, 0); ctx.scale(-1, 1); ctx.translate(-x, 0); }
  drawCharacter(ctx, a.who, { ...o, x, y, R: a.R, pose, pose2, mix, expr, look, blink: a.noBlink ? 0 : Math.max(blinkAuto(f, seed), ex.blink || 0), lift, sx: sx * (a.sx || 1), scaleY: sy * breath, mouth });
  ctx.restore();
}

// ---------- text + labels ----------
export function txt(ctx, s, x, y, o = {}) {
  const { size = 60, font = 'Luckiest', fill: fc = '#FFF3DC', line = INK, lw = size * 0.14, align = 'center', shadow = true, base = 'alphabetic', grad = null } = o;
  ctx.save(); ctx.font = `${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = base; ctx.lineJoin = 'round';
  if (shadow) { ctx.fillStyle = 'rgba(20,12,8,0.45)'; ctx.fillText(s, x + size * 0.06, y + size * 0.09); }
  if (line) { ctx.lineWidth = lw; ctx.strokeStyle = line; ctx.strokeText(s, x, y); }
  if (grad) { const g = ctx.createLinearGradient(0, y - size * 0.8, 0, y); g.addColorStop(0, grad[0]); g.addColorStop(1, grad[1]); ctx.fillStyle = g; } else ctx.fillStyle = fc;
  ctx.fillText(s, x, y); ctx.restore();
}
export function popScale(e, dur = 9) { return e < 0 ? 0 : back(e / dur); }
// paper tag with tape, pops in at frame `at` (local)
export function tag(ctx, s, x, y, lf, at, o = {}) {
  const e = lf - at; if (e < 0) return;
  if (o.until != null && lf > o.until) return;
  const { size = 46, rot = -0.04, font = 'Luckiest', bg = '#FFF3DC', color = INK, sub = null, w: fw = null, snd = 'pop' } = o;
  if (e === 0 && snd) sfx(snd, o.gain ?? -20, s);
  const sc = popScale(e, 9);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = `${size}px ${font}`; const lines = String(s).split('\n');
  const tw = fw || Math.max(...lines.map((l) => ctx.measureText(l).width)) + size * 1.0;
  const th = size * (1.25 * lines.length + 0.25) + (sub ? size * 0.62 : 0);
  const p = rrect(-tw / 2, -th / 2, tw, th, size * 0.18);
  ctx.save(); ctx.filter = `blur(${size * 0.12}px)`; fill(ctx, p.map(([a, b]) => [a + size * 0.12, b + size * 0.18]), 'rgba(20,10,5,0.4)'); ctx.restore();
  shape(ctx, p, { base: bg, shade: 'rgba(120,80,40,0.25)', shadeOff: [-size * 0.12, -size * 0.12], line: size * 0.09 });
  // tape
  fill(ctx, rrect(-size * 0.7, -th / 2 - size * 0.22, size * 1.4, size * 0.42, 3).map(([a, b]) => [a, b]), 'rgba(240,225,170,0.75)');
  ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((l, i) => ctx.fillText(l, 0, -th / 2 + size * (0.62 + 1.25 * i) + size * 0.08));
  if (sub) { ctx.font = `${size * 0.52}px Patrick`; ctx.fillStyle = '#6A4A36'; ctx.fillText(sub, 0, th / 2 - size * 0.42); }
  ctx.restore();
}
// rubber stamp, slams in
export function stampT(ctx, s, x, y, lf, at, o = {}) {
  const e = lf - at; if (e < 0) return;
  const { size = 70, rot = -0.12, color = '#C8402A', snd = 'stamp' } = o;
  if (e === 0 && snd) sfx(snd, o.gain ?? -16, s);
  const sc = e < 4 ? lerp(1.9, 0.94, eout(e / 4)) : lerp(0.94, 1, ss((e - 4) / 4));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(e / 2 + 0.3, 0, 1) * (o.alpha ?? 0.92);
  ctx.font = `${size}px Luckiest`; const lines = String(s).split('\n');
  const tw = Math.max(...lines.map((l) => ctx.measureText(l).width)) + size * 0.8, th = size * 1.12 * lines.length + size * 0.4;
  if (o.back) { ctx.save(); ctx.globalAlpha *= 0.94; ctx.fillStyle = o.back === true ? '#F4E8CF' : o.back; ctx.beginPath(); path(ctx, rrect(-tw / 2, -th / 2, tw, th, size * 0.15)); ctx.fill(); ctx.restore(); }  // QA fix: paper backing for legibility on dark/busy sets
  ctx.strokeStyle = color; ctx.lineWidth = size * 0.1; ctx.lineJoin = 'round';
  ctx.beginPath(); path(ctx, rrect(-tw / 2, -th / 2, tw, th, size * 0.15)); ctx.stroke();
  ctx.lineWidth = size * 0.035; ctx.beginPath(); path(ctx, rrect(-tw / 2 + size * 0.14, -th / 2 + size * 0.14, tw - size * 0.28, th - size * 0.28, size * 0.1)); ctx.stroke();
  ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((l, i) => ctx.fillText(l, 0, -th / 2 + size * 0.2 + size * 1.12 * (i + 0.5) + size * 0.06));
  // ink wear
  if (o.back) { ctx.restore(); return; }
  ctx.globalCompositeOperation = 'destination-out'; const r = rng(s.length * 7 + 3);
  for (let i = 0; i < 60; i++) { ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc((r() - 0.5) * tw, (r() - 0.5) * th, 1 + r() * size * 0.05, 0, 7); ctx.fill(); }
  ctx.restore();
}
// big date / place card
export function dateCard(ctx, place, big, x, y, lf, at, o = {}) {
  const e = lf - at; if (e < 0) return;
  if (e === 0) sfx('whoosh', -22, big);
  const sc = popScale(e, 10), { size = 170, rot = -0.05, col = ['#FFF8E8', '#FFC46A'] } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  if (place) txt(ctx, place, 0, -size * 0.78, { size: size * 0.36, fill: '#FFF3DC' });
  txt(ctx, big, 0, size * 0.32, { size, grad: col, lw: size * 0.12 });
  ctx.restore();
}
// counter that rolls up
export function counter(ctx, val, x, y, lf, at, dur, o = {}) {
  const e = lf - at; if (e < 0) return;
  const t = eout(e / dur); const v = Math.round(val * t);
  if (e < dur && e % 3 === 0) sfx('tick', -30, 'c' + x + y);
  if (e === dur) sfx('ding', -20, 'cd' + x);
  const s = (o.prefix || '') + v.toLocaleString('en-US') + (o.suffix || '');
  ctx.save(); ctx.translate(x, y); const sc = popScale(e, 8); ctx.scale(sc, sc);
  txt(ctx, s, 0, 0, { size: o.size || 120, grad: o.grad || ['#FFF8E8', '#FFC46A'] }); ctx.restore();
}
// hand-drawn arrow drawn on
export function arrow(ctx, pts, lf, at, o = {}) {
  const e = lf - at; if (e < 0) return;
  const t = eout(e / (o.dur || 8)); const sp = smooth(pts, false, 10); const n = Math.max(2, Math.round(sp.length * t));
  const pp = sp.slice(0, n); const w = o.w || 12;
  stroke(ctx, pp, { w, color: o.color || INK, raw: true, taper: [0.05, 0.1] });
  if (t > 0.95) { const [a, b] = [sp[sp.length - 3], sp[sp.length - 1]]; const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    for (const s of [-1, 1]) stroke(ctx, [b, [b[0] - Math.cos(ang + s * 0.5) * w * 4, b[1] - Math.sin(ang + s * 0.5) * w * 4]], { w, color: o.color || INK, raw: true, taper: [0.05, 0.3] }); }
}
// red brush X drawn on
export function bigX(ctx, x, y, s, lf, at) {
  const e = lf - at; if (e < 0) return; if (e === 0) sfx('scratch', -20, 'x' + x);
  const t1 = eout(e / 5), t2 = eout((e - 4) / 5);
  stroke(ctx, [[x - s, y - s], [x - s + 2 * s * t1, y - s + 2 * s * t1]], { w: s * 0.22, color: '#D23A26', raw: true, taper: [0.1, 0.3] });
  if (e > 4) stroke(ctx, [[x + s, y - s], [x + s - 2 * s * t2, y - s + 2 * s * t2]], { w: s * 0.22, color: '#D23A26', raw: true, taper: [0.1, 0.3] });
}
export function check(ctx, x, y, s, lf, at) {
  const e = lf - at; if (e < 0) return; if (e === 0) sfx('ding', -22, 'ck' + x);
  const t = eout(e / 7); const p = [[x - s, y], [x - s * 0.3, y + s * 0.7], [x + s, y - s * 0.8]]; const sp = smooth(p, false, 8);
  stroke(ctx, sp.slice(0, Math.max(2, Math.round(sp.length * t))), { w: s * 0.24, color: '#3BA55C', raw: true });
}
// thought bubble
export function bubble(ctx, x, y, w, h, lf, at, inner, o = {}) {
  const e = lf - at; if (e < 0) return; if (e === 0) sfx('pop', -22, 'b' + x);
  const sc = popScale(e, 10);
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  const pts = []; const n = 14;
  for (let i = 0; i < n * 8; i++) { const a = (i / (n * 8)) * Math.PI * 2; const k = 1 + 0.06 * Math.abs(Math.sin(a * n / 2)); pts.push([Math.cos(a) * w / 2 * k, Math.sin(a) * h / 2 * k]); }
  ctx.save(); ctx.filter = 'blur(8px)'; fill(ctx, pts.map(([a, b]) => [a + 10, b + 14]), 'rgba(20,10,5,0.35)'); ctx.restore();
  shape(ctx, pts, { base: o.bg || '#FFF8EC', shade: 'rgba(150,110,70,0.18)', shadeOff: [-14, -14], line: 7 });
  const tx = o.tail || [-w * 0.35, h * 0.62];
  for (const [k, r] of [[0.0, 26], [0.45, 16], [0.8, 10]]) shape(ctx, ellipsePts(lerp(-w * 0.28, tx[0], k + 0.2), lerp(h * 0.45, tx[1], k + 0.2), r, r * 0.85, 20), { base: o.bg || '#FFF8EC', line: 5 });
  ctx.save(); path(ctx, pts); ctx.clip(); inner && inner(ctx, e); ctx.restore();
  ctx.restore();
}

// ---------- backgrounds ----------
export const PAL = {
  coral: ['#E25A3C', '#D24B30'], teal: ['#2E7D86', '#276C74'], mustard: ['#E3A93A', '#D69A2C'], plum: ['#6B3B5E', '#5D3252'],
  navy: ['#2C3E5C', '#26354F'], green: ['#4E8A5A', '#457C50'], cream: ['#EAD9B5', '#E0CCA2'], night: ['#1D2433', '#192030'],
};
export function raysBG(ctx, lf, col = 'coral', cx = 960, cy = 540, spin = 0.003) {
  const [a, b] = PAL[col] || col;
  const R = cached('rays' + a, 2600, 2600, (c) => {
    c.fillStyle = a; c.fillRect(0, 0, 2600, 2600);
    for (let i = 0; i < 28; i += 2) { const a0 = (i / 28) * Math.PI * 2, a1 = ((i + 1) / 28) * Math.PI * 2; fill(c, [[1300, 1300], [1300 + Math.cos(a0) * 1900, 1300 + Math.sin(a0) * 1900], [1300 + Math.cos(a1) * 1900, 1300 + Math.sin(a1) * 1900]], b); }
    blotches(c, 0, 0, 2600, 2600, { count: 70, color: 'rgba(0,0,0,1)', alpha: 0.05, rmin: 100, rmax: 400, seed: a.length });
    const g = c.createRadialGradient(1300, 1300, 200, 1300, 1300, 1300); g.addColorStop(0, 'rgba(255,240,210,0.22)'); g.addColorStop(1, 'rgba(0,0,0,0.25)');
    c.fillStyle = g; c.fillRect(0, 0, 2600, 2600);
  });
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(G.f * spin); ctx.drawImage(R, -1300, -1300); ctx.restore();
}
export function paperBG(ctx, col = '#EAD9B5') {
  const P = cached('paper' + col, 2240, 1260, (c) => {
    c.fillStyle = col; c.fillRect(0, 0, 2240, 1260);
    blotches(c, 0, 0, 2240, 1260, { count: 90, color: 'rgba(120,80,40,1)', alpha: 0.06, rmin: 60, rmax: 300, seed: 5 });
    dryBrush(c, [[0, 0], [2240, 0], [2240, 1260], [0, 1260]], { color: '#6a4a2a', alpha: 0.05, angle: 0.2, len: 120, width: 3, density: 0.0015, seed: 9 });
    const g = c.createRadialGradient(1120, 630, 300, 1120, 630, 1300); g.addColorStop(0, 'rgba(255,250,235,0.25)'); g.addColorStop(1, 'rgba(60,30,10,0.35)'); c.fillStyle = g; c.fillRect(0, 0, 2240, 1260);
  });
  ctx.drawImage(P, -160, -90);
}
export function deskBG(ctx, col = '#7A4E2E') {
  const P = cached('desk' + col, 2240, 1260, (c) => {
    c.fillStyle = col; c.fillRect(0, 0, 2240, 1260);
    const r = rng(4);
    for (let y = 0; y < 1260; y += 210) { fill(c, [[0, y], [2240, y], [2240, y + 6], [0, y + 6]], 'rgba(30,15,5,0.55)'); for (let k = 0; k < 14; k++) { const yy = y + 20 + r() * 180; stroke(c, [[0, yy], [700, yy + (r() - 0.5) * 30], [1500, yy + (r() - 0.5) * 30], [2240, yy]], { w: 2 + r() * 3, color: 'rgba(40,20,8,0.25)', taper: [0.1, 0.1] }); } }
    blotches(c, 0, 0, 2240, 1260, { count: 60, color: 'rgba(255,200,140,1)', alpha: 0.06, rmin: 80, rmax: 300, seed: 3 });
    const g = c.createRadialGradient(1120, 600, 200, 1120, 630, 1350); g.addColorStop(0, 'rgba(255,210,150,0.18)'); g.addColorStop(1, 'rgba(10,5,0,0.6)'); c.fillStyle = g; c.fillRect(0, 0, 2240, 1260);
  });
  ctx.drawImage(P, -160, -90);
}

// ---------- grade ----------
export function finish(ctx, o = {}) {
  const w = G.DW, h = G.DH;
  ctx.save(); ctx.globalCompositeOperation = 'soft-light';
  ctx.fillStyle = linGrad(ctx, 0, 0, w, h, [[0, 'rgba(255,170,90,0.22)'], [1, 'rgba(20,90,110,0.28)']]); ctx.fillRect(0, 0, w, h); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = linGrad(ctx, 0, 0, 0, h, [[0, 'rgb(190,185,195)'], [0.22, 'rgb(255,255,255)'], [0.7, 'rgb(255,252,248)'], [1, 'rgb(150,140,140)']]); ctx.fillRect(0, 0, w, h); ctx.restore();
  vignette(ctx, w, h, o.vig ?? 0.5, o.vigCol || '10,6,4');
}

// ---------- captions ----------
// portrait: big wrapped captions (left-of-centre, above the Shorts UI zone); landscape: one centred line
export function captions(ctx, f, pos = 'bottom') { return PORTRAIT ? captionsPortrait(ctx, f, pos) : captionsLandscape(ctx, f, pos); }
function captionsPortrait(ctx, f, pos = 'bottom') {
  const cap = G.D.caps.find((c) => f >= c.show && f < c.hide); if (!cap) return;
  const size = 94, lh = 108, cx = 490, maxW = 850, by = pos === 'top' ? 330 : 1452;
  ctx.save(); screen(ctx);
  ctx.font = `${size}px Luckiest`; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const space = size * 0.4;
  const ws = cap.words.map((w) => ({ ...w, wd: ctx.measureText(w.text).width }));
  // greedy wrap into lines (all words laid out up-front so lines never reflow while words pop in)
  const lines = [[]]; let cur = 0;
  for (const w of ws) { const add = (lines[lines.length - 1].length ? space : 0) + w.wd; if (cur + add > maxW && lines[lines.length - 1].length) { lines.push([w]); cur = w.wd; } else { lines[lines.length - 1].push(w); cur += add; } }
  const enter = clamp((f - cap.show) / 3, 0, 1);
  lines.forEach((ln, li) => {
    const total = ln.reduce((a, w) => a + w.wd, 0) + space * (ln.length - 1);
    const sc0 = total > maxW ? maxW / total : 1;
    const y0 = by - (lines.length - 1 - li) * lh;
    ctx.save(); ctx.translate(cx, y0); ctx.scale(sc0, sc0);
    let x = -total / 2;
    for (const w of ln) {
      if (f < w.f0 - 1) { x += w.wd + space; continue; }
      const on = f <= Math.max(w.f1, w.f0 + 3);
      const pd = f - (w.f0 - 1); const sc = pd < 5 ? lerp(1.14, 1, ss(pd / 5)) : 1;
      ctx.save(); ctx.translate(x + w.wd / 2, -size * 0.35); ctx.scale(sc, sc); ctx.rotate(on ? -0.03 : 0); ctx.translate(-w.wd / 2, size * 0.35);
      ctx.globalAlpha = enter;
      ctx.fillStyle = 'rgba(20,12,8,0.55)'; ctx.fillText(w.text, 5, 7);
      ctx.lineWidth = size * 0.17; ctx.strokeStyle = '#2C2118'; ctx.strokeText(w.text, 0, 0);
      ctx.fillStyle = on ? '#FFC44A' : '#FFF3DC'; ctx.fillText(w.text, 0, 0);
      ctx.restore(); x += w.wd + space;
    }
    ctx.restore();
  });
  ctx.restore();
}
function captionsLandscape(ctx, f, pos = 'bottom') {
  const cap = G.D.caps.find((c) => f >= c.show && f < c.hide); if (!cap) return;
  const size = 70, cx = 960, by = pos === 'top' ? 140 : 1000;
  ctx.save(); screen(ctx);
  ctx.font = `${size}px Luckiest`; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const space = size * 0.55;
  const ws = cap.words.map((w) => ({ ...w, wd: ctx.measureText(w.text).width }));
  const total = ws.reduce((a, w) => a + w.wd, 0) + space * (ws.length - 1);
  const scale = total > 1700 ? 1700 / total : 1;
  ctx.translate(cx, by); ctx.scale(scale, scale);
  let x = -total / 2;
  const enter = clamp((f - cap.show) / 3, 0, 1);
  for (const w of ws) {
    if (f < w.f0 - 1) { x += w.wd + space; continue; }
    const cur = f <= Math.max(w.f1, w.f0 + 3);
    const pd = f - (w.f0 - 1); const sc = pd < 5 ? lerp(1.14, 1, ss(pd / 5)) : 1;
    ctx.save(); ctx.translate(x + w.wd / 2, -size * 0.35); ctx.scale(sc, sc); ctx.rotate(cur ? -0.03 : 0); ctx.translate(-w.wd / 2, size * 0.35);
    ctx.globalAlpha = enter;
    ctx.fillStyle = 'rgba(20,12,8,0.55)'; ctx.fillText(w.text, 5, 7);
    ctx.lineWidth = size * 0.17; ctx.strokeStyle = '#2C2118'; ctx.strokeText(w.text, 0, 0);
    ctx.fillStyle = cur ? '#FFC44A' : '#FFF3DC'; ctx.fillText(w.text, 0, 0);
    ctx.restore(); x += w.wd + space;
  }
  ctx.restore();
}
// chapter tag (top-left) for the first seconds of each scene
export function chapterTag(ctx, f, num, title) {
  const e = f; if (e > 100) return;
  const tIn = eout(e / 10), tOut = 1 - ss((e - 86) / 12);
  const x = lerp(-700, 60, tIn * tOut);
  ctx.save(); screen(ctx); ctx.translate(x, 50); ctx.scale(1.35, 1.35);
  ctx.font = '34px Luckiest'; const w1 = ctx.measureText(`PART ${num}`).width; ctx.font = '40px Patrick'; const w2 = ctx.measureText(title).width;
  const p = rrect(0, 0, w1 + w2 + 90, 64, 12);
  ctx.save(); ctx.filter = 'blur(5px)'; fill(ctx, p.map(([a, b]) => [a + 6, b + 8]), 'rgba(0,0,0,0.35)'); ctx.restore();
  shape(ctx, p, { base: '#FFF3DC', line: 5 });
  fill(ctx, rrect(0, 0, w1 + 40, 64, 12), '#E25A3C'); stroke(ctx, rrect(0, 0, w1 + 40, 64, 12), { w: 5, closed: true, raw: true });
  ctx.textBaseline = 'middle'; ctx.font = '34px Luckiest'; ctx.fillStyle = '#FFF3DC'; ctx.fillText(`PART ${num}`, 20, 36);
  ctx.font = '40px Patrick'; ctx.fillStyle = INK; ctx.fillText(title, w1 + 60, 35);
  ctx.restore();
}

// ---------- scene runner ----------
// shots: [{at, dur?, draw(ctx, t), cam?, trans?, capPos?}]
export function runScene(D, shots, meta) {
  shots.sort((a, b) => a.at - b.at);
  shots[0].at = 0;
  for (let i = 0; i < shots.length; i++) shots[i].end = i + 1 < shots.length ? shots[i + 1].at : D.N;
  return (f) => {
    G.f = f; G.D = D;
    const c = layer(G.OW, G.OH); const ctx = c.getContext('2d');
    let si = 0; for (let i = 0; i < shots.length; i++) if (f >= shots[i].at) si = i;
    const S = shots[si]; const lf = f - S.at;
    if (lf === 0 && si > 0) sfx(S.trans === 'whip' ? 'whoosh' : 'cut', S.trans === 'whip' ? -20 : -32, 'cut' + si);
    // cut pop: slight zoom settle at the start of each shot
    const zp = si > 0 && S.trans !== 'none' ? lerp(1.035, 1, eout(lf / 8)) : 1;
    let dx = 0;
    if (S.trans === 'whip' && lf < 6) dx = -(1 - eout(lf / 6)) * 300;
    G.base = [G.K * zp, 0, 0, G.K * zp, G.K * (G.DW / 2 * (1 - zp) + dx), G.K * G.DH / 2 * (1 - zp)];
    ctx.save(); screen(ctx);
    ctx.fillStyle = '#1a120c'; ctx.fillRect(-200, -200, G.DW + 400, G.DH + 400);
    const t = { lf, dur: S.end - S.at, f, D, cam: camAt(S.cam, lf) };
    camXform(ctx, t.cam, 1);
    S.draw(ctx, t);
    ctx.restore();
    G.base = [G.K, 0, 0, G.K, 0, 0];
    ctx.save(); screen(ctx); if (!S.noFinish) finish(ctx, S.grade || {}); ctx.restore();
    // whip smear
    if (S.trans === 'whip' && lf < 5) { const tmp = layer(G.OW, G.OH); tmp.getContext('2d').drawImage(c, 0, 0); const a = (1 - lf / 5) * 60 * G.K; for (let i = 1; i < 6; i++) { ctx.globalAlpha = 1 / (i + 1); ctx.drawImage(tmp, (i % 2 ? 1 : -1) * a * Math.ceil(i / 2) / 3, 0); } ctx.globalAlpha = 1; }
    grain(ctx, G.OW, G.OH, 0.11, 1, (f * 997) % 512, (f * 613) % 512);
    ctx.save(); screen(ctx); if (meta) chapterTag(ctx, f, meta.num, meta.title); ctx.restore();
    captions(ctx, f, S.capPos || 'bottom');
    // scene-boundary dip: fade from/to dark for 3 frames
    const edge = Math.min(f, D.N - 1 - f); if (edge < 3) { ctx.save(); ctx.fillStyle = `rgba(14,9,6,${(3 - edge) / 4})`; ctx.fillRect(0, 0, G.OW, G.OH); ctx.restore(); }
    return c;
  };
}
// draw a cached LW-wide layer with parallax p
export function par(ctx, t, cv, p, PADX = 160) { camXform(ctx, t.cam, p); ctx.drawImage(cv, -PADX, 0); }
// silhouette: render fn into a temp 1920 canvas and tint it
export function silhouette(ctx, fn, col = '#1a120c', amt = 1) {
  const tmp = layer(1920, 1080); const c = tmp.getContext('2d'); fn(c);
  c.globalCompositeOperation = 'source-atop'; c.globalAlpha = amt; c.fillStyle = col; c.fillRect(0, 0, 1920, 1080);
  ctx.drawImage(tmp, 0, 0);
}
export function spotlight(ctx, x, y, r, a = 0.75) {
  const g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 1.6); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(8,5,3,${a})`);
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(-400, -400, 2720, 1880); ctx.restore();
}
