// Shared portrait helpers for shorts-stories (design space 1080x1920).
// Safe areas: top ~10% (y<192), bottom ~20% (y>1536), right ~15% (x>918). Captions sit at y~1270-1470, centred x=490.
import * as C from '../ep/core.js';
import * as K from '../sk/kit.js';
export { C, K };
export { talkMouth } from './smooth.js';
export const { tag, stampT, bigX, check, raysBG, txt, sfx, arrow, bubble, lerp, clamp, ease, eout, stroke, fill, ellipsePts, rrect, shape, glow, smooth, rng, INK, cached, blotches, linGrad, counter } = C;
export const W = 1080, H = 1920, PX = 120, PY = 200;
export const L = (s0) => (f) => f - s0;
export const sticky = (ctx, t, x, y, R, keys, o = {}) => C.actor(ctx, { who: 'sticky', x, y, R, talk: true, keys, ...o }, t);
export const RS = (Dt, S) => C.runScene(Dt, S, null);
export const cam0 = [[0, 540, 960, 1.0]];
export function pop(ctx, x, y, lf, at, fn, s = 1, snd = 'pop') { const e = lf - at; if (e < 0) return false; if (e === 0 && snd) C.sfx(snd, -22, 'p' + x + '_' + y); const sc = C.popScale(e, 9) * s; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.translate(-x, -y); fn(); ctx.restore(); return true; }
export const big = (ctx, s, x, y, size, o = {}) => txt(ctx, s, x, y, { size, font: 'Luckiest', ...o });
// ---------- backgrounds (drawn in screen space, then camera applied) ----------
function bgCanvas(key, draw) { return cached(key, W + PX * 2, H + PY * 2, draw); }
export function paperP(ctx, t, col = '#EAD9B5') {
  const cv = bgCanvas('shPaper' + col, (c) => {
    const w = W + PX * 2, h = H + PY * 2; c.fillStyle = col; c.fillRect(0, 0, w, h);
    blotches(c, 0, 0, w, h, { count: 110, color: 'rgba(120,80,40,1)', alpha: 0.06, rmin: 60, rmax: 300, seed: 5 });
    C.dryBrush(c, [[0, 0], [w, 0], [w, h], [0, h]], { color: '#6a4a2a', alpha: 0.05, angle: 0.2, len: 120, width: 3, density: 0.0015, seed: 9 });
    const g = c.createRadialGradient(w / 2, h / 2, 300, w / 2, h / 2, 1500); g.addColorStop(0, 'rgba(255,250,235,0.25)'); g.addColorStop(1, 'rgba(60,30,10,0.35)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  });
  C.screen(ctx); ctx.drawImage(cv, -PX, -PY); C.camXform(ctx, t.cam, 1);
}
export function gradP(ctx, t, key, stops, glowAt = null) {
  const cv = bgCanvas('shGrad' + key, (c) => {
    const w = W + PX * 2, h = H + PY * 2; c.fillStyle = linGrad(c, 0, 0, 0, h, stops); c.fillRect(0, 0, w, h);
    if (glowAt) glow(c, glowAt[0] + PX, glowAt[1] + PY, glowAt[2], glowAt[3], glowAt[4]);
    blotches(c, 0, 0, w, h, { count: 70, color: 'rgba(0,0,0,1)', alpha: 0.05, rmin: 80, rmax: 320, seed: key.length });
    const g = c.createRadialGradient(w / 2, h / 2, 400, w / 2, h / 2, 1500); g.addColorStop(0, 'rgba(255,250,235,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0.35)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  });
  C.screen(ctx); ctx.drawImage(cv, -PX, -PY); C.camXform(ctx, t.cam, 1);
}
export function rays(ctx, t, col = 'coral') { C.screen(ctx); raysBG(ctx, t.lf, col, 540, 900); C.camXform(ctx, t.cam, 1); }
// kitchen counter: warm wall + wooden counter top at y0
export function kitchenP(ctx, t, y0 = 1180) {
  const cv = bgCanvas('shKitchen' + y0, (b) => {
    const w = W + PX * 2, h = H + PY * 2; b.fillStyle = '#E8D2A8'; b.fillRect(0, 0, w, h);
    for (let y = 0; y < y0 + PY; y += 120) for (let x = (y / 120) % 2 ? 60 : 0; x < w; x += 120) { stroke(b, rrect(x + 4, y + 4, 112, 112, 6), { w: 2, color: 'rgba(120,90,50,0.35)', closed: true, raw: true }); }
    blotches(b, 0, 0, w, y0 + PY, { count: 60, color: 'rgba(0,0,0,1)', alpha: 0.05, rmin: 60, rmax: 260, seed: 4 });
    b.fillStyle = linGrad(b, 0, y0 + PY, 0, h, [[0, '#B07A48'], [0.06, '#8A5A36'], [1, '#5E3A22']]); b.fillRect(0, y0 + PY, w, h - y0 - PY);
    stroke(b, [[0, y0 + PY], [w, y0 + PY]], { w: 8, color: 'rgba(20,10,5,0.6)' });
    const g = b.createRadialGradient(w / 2, h * 0.4, 300, w / 2, h / 2, 1500); g.addColorStop(0, 'rgba(255,230,180,0.2)'); g.addColorStop(1, 'rgba(30,15,5,0.45)'); b.fillStyle = g; b.fillRect(0, 0, w, h);
  });
  C.screen(ctx); ctx.drawImage(cv, -PX, -PY); C.camXform(ctx, t.cam, 1);
}
// standard Sticky spot (bottom-left, feet above captions band edge)
export const SX = 170, SY = 1330, SR = 150;
