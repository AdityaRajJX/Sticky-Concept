// Batch 3 story props (cloud / fridge / shadow). Additive; imports like sprops2.
import { stroke, shape, fill, ellipsePts, rrect, glow, smooth, lerp, clamp, rng, INK, txt } from '../ep/core.js';
import { box, disc } from '../ep/props.js';
import { face } from './sprops.js';
export { box, disc, face };
const LT = [-0.5, -0.8];
const sh = (ctx, pts, base, shade, line = 6, off = [-14, -12]) => shape(ctx, pts, { base, shade, shadeOff: off, line, lightFrom: LT });
const ln = (ctx, pts, w = 6, col = INK) => stroke(ctx, pts, { w, color: col, raw: true });
const shadow = (ctx, x, y, w, h = 16) => { ctx.save(); ctx.filter = 'blur(10px)'; fill(ctx, ellipsePts(x, y, w, h, 24), 'rgba(0,0,0,0.28)'); ctx.restore(); };
// ---------- CLOUD ----------
export function cloud(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const lf = o.lf || 0; const c = o.col || '#B8C4D8', c2 = o.col2 || '#8694B0';
  if (o.rain !== false) for (let i = 0; i < 9; i++) { const k = ((lf * 0.07 + i / 9) % 1); const rx = -150 + i * 38 + (i % 2) * 10, ry = 90 + k * 420; ln(ctx, [[rx, ry], [rx - 6, ry + 26]], 6, o.dark ? '#5A78B8' : '#6A9AE0'); }
  for (const [cx, cy, r] of [[-110, 20, 80], [-40, -40, 100], [60, -30, 95], [120, 25, 75], [0, 40, 90]]) sh(ctx, ellipsePts(cx, cy, r, r * 0.85, 40), c, c2, 7, [-18, -14]);
  fill(ctx, ellipsePts(0, 40, 170, 70, 40), c); face(ctx, 0, 20, 1.6, o.mood || 'calm', { mouth: o.mouth, shades: o.shades });
  if (o.tie) { sh(ctx, [[-16, 110], [16, 110], [24, 190], [0, 214], [-24, 190]], '#C8402A', '#8A2A1A', 5); }
  if (o.flash) { glow(ctx, 0, 0, 380, '#FFF6A0', 0.5); }
  ctx.restore();
}
export function umbrella(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s);
  ln(ctx, [[0, -40], [0, 190]], 10); ln(ctx, [[0, 190], [30, 220], [60, 200]], 10);
  sh(ctx, smooth([[-210, -30], [-140, -150], [0, -190], [140, -150], [210, -30], [140, -50], [70, -30], [0, -50], [-70, -30], [-140, -50]], true, 6), o.col || '#E2503C', '#A8301E', 7);
  ctx.restore();
}
export function bolt(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(ctx, 0, 100, 200, '#FFF6A0', 0.5); sh(ctx, [[-30, -40], [50, -40], [10, 60], [60, 60], [-50, 240], [-20, 90], [-70, 90]], '#FFE04A', '#D8A81A', 6); ctx.restore(); }
export function officeBG(ctx) {
  fill(ctx, [[-200, -200], [1280, -200], [1280, 2200], [-200, 2200]], '#D8DCE4');
  for (let i = 0; i < 3; i++) { box(ctx, 60 + i * 340, 200, 300, 520, '#BFE4F5', '#8AC0DC', { r: 8, line: 8 }); ln(ctx, [[210 + i * 340, 200], [210 + i * 340, 720]], 6); }
  fill(ctx, [[-200, 1300], [1280, 1300], [1280, 2200], [-200, 2200]], '#7A8A9A'); ln(ctx, [[-200, 1300], [1280, 1300]], 10);
}
export function odesk(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 0, 380); box(ctx, -340, -40, 680, 40, '#6A4A32', '#3E2A1A', { r: 8, line: 7 }); box(ctx, -320, 0, 40, 160, '#5A3E28', '#3E2A1A', { r: 4, line: 6 }); box(ctx, 280, 0, 40, 160, '#5A3E28', '#3E2A1A', { r: 4, line: 6 }); box(ctx, -120, -200, 240, 160, '#2C3E5C', '#141C2A', { r: 10, line: 7 }); fill(ctx, rrect(-100, -180, 200, 110, 6), '#7AB8E8'); ctx.restore(); }
export function plantSm(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); sh(ctx, [[-60, -100], [60, -100], [45, 0], [-45, 0]], '#C8643A', '#9A4420', 6); for (const a of [-0.7, 0, 0.7]) { ctx.save(); ctx.translate(0, -100); ctx.rotate(a); sh(ctx, ellipsePts(0, -60, 26, 64, 20), '#5CB85C', '#2E7A3A', 5); ctx.restore(); } ctx.restore(); }
export function puddle(ctx, x, y, w) { fill(ctx, ellipsePts(x, y, w, w * 0.16, 30), 'rgba(90,140,220,0.55)'); stroke(ctx, ellipsePts(x, y, w, w * 0.16, 30), { w: 4, closed: true, raw: true, color: 'rgba(60,100,180,0.7)' }); }
export function chair(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); box(ctx, -90, -320, 180, 200, '#2C3E5C', '#141C2A', { r: 18, line: 7 }); box(ctx, -110, -130, 220, 50, '#3A5078', '#141C2A', { r: 14, line: 7 }); ln(ctx, [[0, -80], [0, 0]], 12); ln(ctx, [[-80, 0], [80, 0]], 12); ctx.restore(); }
// ---------- FRIDGE ----------
export function fridgeIn(ctx, o = {}) {
  fill(ctx, [[-200, -200], [1280, -200], [1280, 2200], [-200, 2200]], o.dark ? '#B8C8D0' : '#E8F2F6');
  for (let i = 0; i < 4; i++) { const y = 380 + i * 330; box(ctx, -60, y, 1200, 28, '#C8D8E0', '#98A8B2', { r: 6, line: 6 }); }
  glow(ctx, 540, 150, 700, '#FFFFFF', 0.5);
}
export function milk(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.rot) ctx.rotate(o.rot); shadow(ctx, 0, 0, 120, 12);
  sh(ctx, [[-90, 0], [-90, -260], [-30, -330], [90, -260], [90, 0]], '#FFFFFF', '#C8D2DC', 7); sh(ctx, [[-90, -150], [90, -150], [90, -60], [-90, -60]], '#4A8AD8', '#2E62A8', 5);
  face(ctx, 0, -210, 1.1, o.mood || 'smug', { mouth: o.mouth, shades: o.shades }); if (o.phones) { ln(ctx, [[-100, -230], [-100, -300], [100, -300], [100, -230]], 8); disc(ctx, -100, -220, 26, 30, '#E2503C', '#A8301E', 5); disc(ctx, 100, -220, 26, 30, '#E2503C', '#A8301E', 5); }
  ctx.restore();
}
export function egg(ctx, x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.rot) ctx.rotate(o.rot); sh(ctx, ellipsePts(0, -80, 64, 84, 36), '#F8EEDA', '#D8C8A8', 6); face(ctx, 0, -86, 0.7, o.mood || 'grin', { mouth: o.mouth }); ctx.restore(); }
export function cheese(ctx, x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); sh(ctx, [[-110, 0], [110, 0], [110, -90], [-110, -140]], '#F2C02A', '#C8941A', 6); for (const [a, b, r] of [[-50, -50, 14], [30, -30, 18], [70, -70, 10]]) disc(ctx, a, b, r, r, '#D8A01A', '#B08010', 3); face(ctx, 0, -60, 0.8, o.mood || 'calm', { mouth: o.mouth }); ctx.restore(); }
export function disco(ctx, x, y, s = 1, lf = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ln(ctx, [[0, -300], [0, -80]], 6); sh(ctx, ellipsePts(0, 0, 80, 80, 30), '#D8E0EC', '#8A96B0', 6); for (let i = 0; i < 14; i++) { const a = i * 2.4 + lf * 0.04, r = 30 + (i % 3) * 18; fill(ctx, ellipsePts(Math.cos(a) * r, Math.sin(a) * r * 0.9, 9, 9, 8), i % 2 ? '#FFFFFF' : '#7AC8FF'); } for (let i = 0; i < 8; i++) { const a = i * 0.8 + lf * 0.06; ln(ctx, [[0, 0], [Math.cos(a) * 520, Math.sin(a) * 520 + 200]], 6, 'rgba(255,240,160,0.18)'); } ctx.restore(); }
export function bulb(ctx, x, y, s = 1, on = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (on) glow(ctx, 0, 0, 420, '#FFF6A0', 0.7); sh(ctx, ellipsePts(0, 0, 70, 80, 30), on ? '#FFF6B0' : '#C8C8C0', on ? '#F2D860' : '#9A9A90', 7); box(ctx, -34, 60, 68, 50, '#9AA4AC', '#6A747C', { r: 8, line: 6 }); ctx.restore(); }
export function fridgeDoor(ctx, k) { const w = 1100 * (1 - clamp(k, 0, 1) * 0.55); box(ctx, -20, 60, w, 1800, '#E8EEF2', '#B8C4CC', { r: 24, line: 10 }); box(ctx, w - 120, 600, 36, 360, '#9AA4AC', '#6A747C', { r: 14, line: 6 }); }
// ---------- SHADOW ----------
export function sunFace(ctx, x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(ctx, 0, 0, 520, '#FFE070', 0.6); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + (o.lf || 0) * 0.01; ln(ctx, [[Math.cos(a) * 150, Math.sin(a) * 150], [Math.cos(a) * 210, Math.sin(a) * 210]], 12, '#E8A81A'); } sh(ctx, ellipsePts(0, 0, 130, 130, 40), '#FFD84A', '#E8A81A', 8); face(ctx, 0, 0, 1.5, o.mood || 'cool', { mouth: o.mouth, shades: o.shades }); ctx.restore(); }
export function letter(ctx, x, y, s = 1, rot = 0, label = 'I QUIT') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); box(ctx, -170, -220, 340, 440, '#FFF8E8', '#E0D4B8', { r: 8, line: 7 }); txt(ctx, 'RESIGNATION', 0, -150, { size: 40, fill: INK, line: null, shadow: false }); for (let i = 0; i < 4; i++) ln(ctx, [[-120, -90 + i * 36], [120 - (i % 2) * 40, -90 + i * 36]], 5, 'rgba(40,40,60,0.6)'); txt(ctx, label, 0, 150, { size: 80, fill: '#C8402A', lw: 6 }); ctx.restore(); }
export function suitcase(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 0, 130, 12); ln(ctx, [[-40, -180], [-40, -230], [40, -230], [40, -180]], 9); box(ctx, -110, -180, 220, 180, '#8A5A32', '#5A3818', { r: 16, line: 7 }); box(ctx, -20, -110, 40, 30, '#E3C060', '#B89A30', { r: 6, line: 4 }); ctx.restore(); }
export function catShadow(ctx, x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale((o.flip ? -1 : 1) * s, s); const c = o.col || '#1A1A24'; fill(ctx, smooth([[-110, 0], [-120, -140], [-70, -230], [-80, -310], [-40, -250], [40, -250], [80, -310], [70, -230], [120, -140], [110, 0]], true, 8), c); fill(ctx, smooth([[100, -20], [220, -60], [250, -200], [215, -230], [200, -100], [110, -70]], true, 6), c); if (o.eyes !== false) for (const sd of [-1, 1]) fill(ctx, ellipsePts(sd * 36, -200, 14, 20, 12), '#FFE04A'); ctx.restore(); }
export function door(ctx, x, y, s = 1, open = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); box(ctx, -150, -480, 300, 480, '#2A2030', '#14101C', { r: 8, line: 9 }); box(ctx, -130 - open * 80, -460, 260 - open * 100, 450, '#7A4A2A', '#4E2E18', { r: 6, line: 7 }); disc(ctx, 80 - open * 80, -230, 14, 14, '#E3C060', '#B89A30', 3); ctx.restore(); }
export function lamp(ctx, x, y, s = 1, lf = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(ctx, 0, 40, 520, '#FFE8A0', 0.5); ln(ctx, [[0, 0], [0, 420]], 10); box(ctx, -60, 420, 120, 24, '#6A747C', '#4A525C', { r: 8, line: 6 }); sh(ctx, [[-90, 40], [90, 40], [50, -60], [-50, -60]], '#E2503C', '#A8301E', 7); ctx.restore(); }
