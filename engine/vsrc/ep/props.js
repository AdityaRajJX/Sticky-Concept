// Illustrated props for Episode 1 (ink + cel-paint, drawn in code). Each draws around (x, y) at scale s.
import { INK, rng, lerp, clamp, stroke, shape, fill, ellipsePts, rrect, glow, linGrad, layer, smooth, path, blotches, dryBrush, hatch, crescent } from '../ink.js';
import { gear } from '../workshop.js';
export { gear };
const LT = [-0.6, -0.8];
export const box = (ctx, x, y, w, h, base, shade, o = {}) => shape(ctx, rrect(x, y, w, h, o.r ?? Math.min(w, h) * 0.06), { base, shade, shadeOff: o.off || [-Math.min(w, h) * 0.06, -Math.min(w, h) * 0.06], line: o.line ?? 5, lightFrom: LT, dry: o.dry, hl: o.hl, hlOff: o.hlOff, noLine: o.noLine });
export const disc = (ctx, x, y, rx, ry, base, shade, line = 4) => shape(ctx, ellipsePts(x, y, rx, ry, 40), { base, shade, shadeOff: [-rx * 0.15, -ry * 0.15], line, lightFrom: LT });
export function dropShadow(ctx, pts, dx = 12, dy = 16, blur = 10, a = 0.35) { ctx.save(); ctx.filter = `blur(${blur}px)`; fill(ctx, pts.map(([x, y]) => [x + dx, y + dy]), `rgba(20,10,5,${a})`); ctx.restore(); }

// ---------- paper things ----------
export function page(ctx, x, y, w, h, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const p = rrect(-w / 2, -h / 2, w, h, 6); dropShadow(ctx, p, 10, 14, 10, 0.3);
  shape(ctx, p, { base: o.col || '#F6EBD3', shade: '#D9C59E', shadeOff: [-10, -10], line: 4, lightFrom: LT, dry: { color: '#8a6a40', alpha: 0.08, angle: 0.3, len: 40, width: 2, density: 0.004, seed: 3 } });
  if (o.lines !== false) { const r = rng(o.seed || 3); for (let i = 0; i < (o.n || 8); i++) { const yy = -h / 2 + h * 0.14 + i * h * 0.1; if (yy > h / 2 - 20) break; stroke(ctx, [[-w * 0.38, yy], [w * (0.2 + r() * 0.18), yy]], { w: 3, color: 'rgba(90,58,38,0.55)', taper: [0.1, 0.1] }); } }
  o.inner && o.inner(ctx, w, h);
  ctx.restore();
}
// open book of number tables; marks: count of red mistakes shown
export function tableBook(ctx, x, y, s, marks = 0, flip = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const W = 520, H = 360;
  const cover = rrect(-W - 20, -H / 2 - 20, W * 2 + 40, H + 40, 14); dropShadow(ctx, cover, 16, 22, 14, 0.4);
  shape(ctx, cover, { base: '#5A2A22', shade: '#3A1A14', shadeOff: [-10, -10], line: 6 });
  for (const sd of [-1, 1]) {
    const pg = [[0, -H / 2], [sd * W, -H / 2 + 8], [sd * W, H / 2 - 4], [0, H / 2]];
    shape(ctx, pg, { base: '#F4E8CC', shade: '#DCC9A2', shadeOff: [sd * 16, 0], line: 4, dry: { color: '#8a6a40', alpha: 0.07, angle: 0.2, len: 40, width: 2, density: 0.004, seed: 5 + sd } });
  }
  stroke(ctx, [[0, -H / 2], [0, H / 2]], { w: 5 });
  ctx.font = '26px Patrick'; ctx.fillStyle = 'rgba(60,40,28,0.9)'; ctx.textAlign = 'center';
  const r = rng(11 + Math.floor(flip)); const pos = [];
  for (const sd of [-1, 1]) for (let row = 0; row < 9; row++) for (let col = 0; col < 3; col++) {
    const tx = sd * (W * 0.2 + col * W * 0.28) + (sd < 0 ? -W * 0.06 : W * 0.02), ty = -H / 2 + 50 + row * 34;
    const v = (Math.floor(r() * 90000) + 10000).toString();
    ctx.fillText(sd < 0 ? v : v.slice(0, 4) + '.' + v[4], tx, ty); pos.push([tx, ty - 8]);
  }
  ctx.fillStyle = 'rgba(60,40,28,0.9)'; ctx.font = '30px Luckiest'; ctx.fillText('TABLE  XLII', -W / 2, -H / 2 + 22);
  const mk = rng(5);
  for (let i = 0; i < marks; i++) { const p = pos[Math.floor(mk() * pos.length)]; const rr = ellipsePts(p[0], p[1], 52, 20, 30, (mk() - 0.5) * 0.3, 0.06, i); stroke(ctx, rr, { w: 4, color: '#D23A26', closed: true, raw: true }); }
  if (flip > 0 && flip < 1) { // a page flipping over
    const a = flip * Math.PI; const px = Math.cos(a) * W;
    const pg = [[0, -H / 2], [px, -H / 2 + 8 - Math.sin(a) * 30], [px, H / 2 - 4 + Math.sin(a) * 10], [0, H / 2]];
    shape(ctx, pg, { base: '#FAF0DA', shade: '#DCC9A2', shadeOff: [Math.sign(px) * 10, 0], line: 4 });
    for (let i = 0; i < 8; i++) { const yy = -H / 2 + 50 + i * 34; stroke(ctx, [[px * 0.15, yy], [px * 0.85, yy + Math.sin(a) * 6]], { w: 3, color: 'rgba(60,40,28,0.45)', taper: [0.1, 0.1] }); }
  }
  ctx.restore();
}
export function punchCard(ctx, x, y, w, rot = 0, holes = null, o = {}) {
  const h = w * 0.42; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const p = roundedCard(w, h); dropShadow(ctx, p, 8, 10, 8, 0.3);
  shape(ctx, p, { base: o.col || '#E9D7A8', shade: '#C9B07A', shadeOff: [-w * 0.02, -w * 0.03], line: Math.max(2, w * 0.012), lightFrom: LT });
  const r = rng(o.seed || 7); const cols = o.cols || 14, rows = o.rows || 5;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const on = holes ? holes(i, j) : r() < 0.4;
    const hx = -w / 2 + w * 0.08 + i * (w * 0.84 / (cols - 1)), hy = -h / 2 + h * 0.18 + j * (h * 0.64 / (rows - 1));
    if (on) fill(ctx, ellipsePts(hx, hy, w * 0.018, w * 0.026, 12), '#2A1E16'); else fill(ctx, ellipsePts(hx, hy, w * 0.006, w * 0.006, 8), 'rgba(90,60,30,0.35)');
  }
  ctx.restore();
}
function roundedCard(w, h) { return [[-w / 2 + w * 0.06, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2 + w * 0.06]]; }
export function calendar(ctx, x, y, s, top, big, rot = 0, flip = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const p = rrect(-170, -200, 340, 400, 18); dropShadow(ctx, p, 14, 18, 12, 0.35);
  shape(ctx, p, { base: '#FFF6E6', shade: '#E2D2B6', shadeOff: [-12, -12], line: 6 });
  fill(ctx, rrect(-170, -200, 340, 100, 18).slice(0, 999), '#D24B30');
  shape(ctx, [[-170, -120], [170, -120], [170, -100], [-170, -100]], { base: '#B83C24', noLine: true });
  stroke(ctx, rrect(-170, -200, 340, 400, 18), { w: 6, closed: true, raw: true });
  for (const sx of [-90, 90]) { fill(ctx, ellipsePts(sx, -205, 14, 14, 16), '#3A3A3E'); stroke(ctx, [[sx, -225], [sx, -185]], { w: 10, color: '#8A8A90' }); }
  ctx.textAlign = 'center'; ctx.font = '54px Luckiest'; ctx.fillStyle = '#FFF3DC'; ctx.fillText(top, 0, -130);
  ctx.font = `${big.length > 4 ? 120 : 150}px Luckiest`; ctx.fillStyle = INK; ctx.fillText(big, 0, 90);
  if (flip > 0) { const k = 1 - flip; ctx.save(); ctx.translate(0, -100); ctx.scale(1, -k * 0 + (1 - 2 * flip)); shape(ctx, rrect(-168, 0, 336, 296, 14), { base: '#F2E6D0', shade: '#D8C6A6', shadeOff: [0, -20], line: 5 }); ctx.restore(); }
  ctx.restore();
}
export function clock(ctx, x, y, r, t, o = {}) {
  ctx.save(); ctx.translate(x, y);
  dropShadow(ctx, ellipsePts(0, 0, r, r, 40), 10, 14, 10, 0.35);
  shape(ctx, ellipsePts(0, 0, r, r, 60), { base: o.col || '#D9A441', shade: '#9A6E20', shadeOff: [-r * 0.08, -r * 0.08], line: r * 0.05 });
  shape(ctx, ellipsePts(0, 0, r * 0.84, r * 0.84, 60), { base: '#FFF6E6', shade: '#E4D4B8', shadeOff: [r * 0.06, r * 0.06], line: r * 0.03 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; stroke(ctx, [[Math.cos(a) * r * 0.66, Math.sin(a) * r * 0.66], [Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.76]], { w: r * 0.04 }); }
  const ah = t * 0.083 * Math.PI * 2 - Math.PI / 2, am = t * Math.PI * 2 - Math.PI / 2;
  stroke(ctx, [[0, 0], [Math.cos(ah) * r * 0.42, Math.sin(ah) * r * 0.42]], { w: r * 0.07, taper: [0.05, 0.4] });
  stroke(ctx, [[0, 0], [Math.cos(am) * r * 0.64, Math.sin(am) * r * 0.64]], { w: r * 0.045, taper: [0.05, 0.4], color: '#B83C24' });
  fill(ctx, ellipsePts(0, 0, r * 0.06, r * 0.06, 12), INK);
  ctx.restore();
}
export function moneyBag(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const b = smooth([[-80, 90], [-110, 20], [-70, -50], [-30, -80], [30, -80], [70, -50], [110, 20], [80, 90]], true, 6);
  dropShadow(ctx, b, 10, 14, 10, 0.35);
  shape(ctx, b, { base: '#C9A46A', shade: '#8E6C3A', shadeOff: [-20, -16], line: 6, dry: { color: '#5a3a1a', alpha: 0.15, angle: 1.2, len: 30, width: 2, density: 0.01, seed: 2 } });
  shape(ctx, smooth([[-40, -78], [-60, -120], [0, -100], [60, -120], [40, -78]], true, 4), { base: '#C9A46A', shade: '#8E6C3A', shadeOff: [-8, -8], line: 5 });
  stroke(ctx, [[-36, -80], [36, -80]], { w: 8, color: '#6A4A2A' });
  ctx.font = '110px Luckiest'; ctx.textAlign = 'center'; ctx.fillStyle = '#6A4A2A'; ctx.fillText('£', 0, 52);
  ctx.restore();
}
export function newspaper(ctx, x, y, s, rot, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const W = 760, H = 940; const p = rrect(-W / 2, -H / 2, W, H, 6); dropShadow(ctx, p, 16, 22, 14, 0.4);
  shape(ctx, p, { base: '#EFE6D2', shade: '#CFC2A6', shadeOff: [-14, -14], line: 6, dry: { color: '#6a5a40', alpha: 0.08, angle: 0.2, len: 50, width: 2, density: 0.004, seed: 8 } });
  ctx.textAlign = 'center'; ctx.fillStyle = INK; ctx.font = '64px Luckiest'; ctx.fillText(o.mast || 'THE DAILY NEWS', 0, -H / 2 + 90);
  stroke(ctx, [[-W * 0.44, -H / 2 + 112], [W * 0.44, -H / 2 + 112]], { w: 5 }); stroke(ctx, [[-W * 0.44, -H / 2 + 124], [W * 0.44, -H / 2 + 124]], { w: 2 });
  ctx.font = '50px Luckiest'; (o.head || ['ELECTRONIC', '"BRAIN" UNVEILED']).forEach((l, i) => ctx.fillText(l, 0, -H / 2 + 196 + i * 56));
  const ph = rrect(-W * 0.42, -H / 2 + 280, W * 0.84, 360, 4); shape(ctx, ph, { base: '#BDB4A2', shade: '#9C927E', shadeOff: [-10, -10], line: 4 });
  ctx.save(); path(ctx, ph); ctx.clip(); o.photo && o.photo(ctx, 0, -H / 2 + 460); ctx.restore();
  stroke(ctx, ph, { w: 4, closed: true, raw: true });
  const r = rng(4); for (let c = 0; c < 3; c++) for (let i = 0; i < 6; i++) stroke(ctx, [[-W * 0.42 + c * W * 0.29, H / 2 - 260 + i * 34], [-W * 0.42 + c * W * 0.29 + W * (0.2 + r() * 0.05), H / 2 - 260 + i * 34]], { w: 4, color: 'rgba(40,30,20,0.55)', taper: [0.05, 0.05] });
  ctx.restore();
}
// quote card (handwritten)
export function quoteCard(ctx, x, y, lines, lf, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || -0.02);
  const W = o.w || 1300, H = o.h || 360; const p = rrect(-W / 2, -H / 2, W, H, 10); dropShadow(ctx, p, 16, 22, 16, 0.4);
  shape(ctx, p, { base: '#F6EBD3', shade: '#DCC8A0', shadeOff: [-14, -14], line: 6, dry: { color: '#8a6a40', alpha: 0.08, angle: 0.3, len: 50, width: 2, density: 0.003, seed: 9 } });
  ctx.font = `${o.size || 64}px Patrick`; ctx.fillStyle = '#3A2418'; ctx.textAlign = 'center';
  const total = lines.join(' ').length; const shown = Math.floor(clamp(lf / (o.typeDur || 40), 0, 1) * total);
  let used = 0;
  lines.forEach((l, i) => { const k = clamp(shown - used, 0, l.length); ctx.fillText(l.slice(0, k), 0, -H / 2 + (o.size || 64) * 1.25 * (i + 1) + 10); used += l.length + 1; });
  if (o.sign) { ctx.font = '40px Patrick'; ctx.fillStyle = '#7A4A36'; ctx.textAlign = 'right'; ctx.fillText(o.sign, W / 2 - 40, H / 2 - 30); }
  ctx.restore();
}
// ---------- tech ----------
export function tube(ctx, x, y, s, on = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (on > 0) glow(ctx, 0, -40, 160, o.hot ? '#FF6A30' : '#FFA040', 0.7 * on);
  const g = smooth([[-38, 60], [-42, -40], [-30, -110], [0, -130], [30, -110], [42, -40], [38, 60]], false, 6);
  shape(ctx, [...g], { base: 'rgba(210,235,240,0.55)', shade: 'rgba(120,160,170,0.4)', shadeOff: [-10, -6], line: 5 });
  if (on > 0) { glow(ctx, 0, -30, 50, '#FFE6B0', on); }
  stroke(ctx, [[-14, 40], [-14, -60], [14, -60], [14, 40]], { w: 5, color: '#6A5A4A' });
  fill(ctx, ellipsePts(0, -60, 18, 10, 16), on > 0 ? '#FFD08A' : '#8A7A6A');
  box(ctx, -46, 50, 92, 46, '#2A2A2E', '#141416', { r: 8, line: 5 });
  for (const px of [-26, -9, 9, 26]) stroke(ctx, [[px, 96], [px, 124]], { w: 5, color: '#B0A898' });
  stroke(ctx, [[-28, -100], [-30, 20]], { w: 6, color: 'rgba(255,255,255,0.6)', taper: [0.3, 0.3] });
  ctx.restore();
}
export function relay(ctx, x, y, s, closed) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  box(ctx, -40, -10, 80, 60, '#3A3E44', '#22252A', { r: 6, line: 4 });
  shape(ctx, ellipsePts(-12, 0, 16, 28, 20), { base: '#B0582E', shade: '#7A3A1E', shadeOff: [-4, -4], line: 3 });
  for (let k = -3; k <= 3; k++) stroke(ctx, [[-28, k * 6], [4, k * 6]], { w: 2, color: 'rgba(60,20,10,0.6)' });
  const a = closed ? 0.0 : -0.35;
  ctx.save(); ctx.translate(14, -26); ctx.rotate(a); stroke(ctx, [[0, 0], [30, 0]], { w: 6, color: '#C8C0B0' }); fill(ctx, ellipsePts(30, 0, 5, 5, 10), '#E8B830'); ctx.restore();
  fill(ctx, ellipsePts(44, -26 + (closed ? 0 : 0), 5, 5, 10), '#E8B830');
  if (closed) glow(ctx, 44, -26, 18, '#FFE6A0', 0.6);
  ctx.restore();
}
export function phone(ctx, x, y, s, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const b = rrect(-110, -220, 220, 440, 36); dropShadow(ctx, b, 14, 20, 14, 0.4);
  shape(ctx, b, { base: '#22252B', shade: '#121418', shadeOff: [-8, -8], line: 7 });
  const sc = rrect(-96, -200, 192, 400, 26);
  fill(ctx, sc, linGrad(ctx, 0, -200, 0, 200, [[0, '#9AF2F5'], [1, '#2A6F9E']]));
  ctx.save(); path(ctx, sc); ctx.clip();
  if (o.screen) o.screen(ctx); else { const cols = ['#FFC44A', '#E25A3C', '#4E8A5A', '#FFF3DC', '#6B3B5E', '#2E7D86']; for (let i = 0; i < 12; i++) { const ix = -66 + (i % 3) * 66, iy = -150 + Math.floor(i / 3) * 80; shape(ctx, rrect(ix - 24, iy - 24, 48, 48, 12), { base: cols[i % 6], line: 3 }); } }
  fill(ctx, [[-96, -200], [10, -200], [-96, 60]], 'rgba(255,255,255,0.14)');
  ctx.restore();
  fill(ctx, rrect(-30, -212, 60, 10, 5), '#0A0B0D');
  ctx.restore();
}
export function chip(ctx, x, y, s, lf = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = -5; i <= 5; i++) for (const sd of [-1, 1]) { stroke(ctx, [[i * 26, sd * 150], [i * 26, sd * 190]], { w: 9, color: '#C8C0B0' }); stroke(ctx, [[sd * 150, i * 26], [sd * 190, i * 26]], { w: 9, color: '#C8C0B0' }); }
  const b = rrect(-160, -160, 320, 320, 20); dropShadow(ctx, b, 14, 20, 14, 0.45);
  shape(ctx, b, { base: '#2A2D33', shade: '#16181C', shadeOff: [-14, -14], line: 7 });
  const d = rrect(-110, -110, 220, 220, 8); fill(ctx, d, linGrad(ctx, -110, -110, 110, 110, [[0, '#6A7FA0'], [0.5, '#B8C6D8'], [1, '#4A5A78']]));
  ctx.save(); path(ctx, d); ctx.clip();
  const n = o.grid || 16; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const on = ((i * 7 + j * 13 + Math.floor(lf / 3)) % 11) < 3; fill(ctx, rrect(-108 + i * (216 / n), -108 + j * (216 / n), 216 / n - 2, 216 / n - 2, 1), on ? 'rgba(255,230,150,0.75)' : 'rgba(30,40,60,0.35)'); }
  ctx.restore(); stroke(ctx, d, { w: 4, closed: true, raw: true });
  ctx.restore();
}
export function transistor(ctx, x, y, s, lf = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // germanium block on a base, plastic wedge with two gold foil contacts (point-contact transistor)
  box(ctx, -200, 120, 400, 60, '#6A5A4A', '#4A3E32', { r: 8 });
  box(ctx, -110, 40, 220, 90, '#7C8A96', '#566370', { r: 6, dry: { color: '#000', alpha: 0.1, angle: 0.3, len: 20, width: 2, density: 0.01, seed: 2 } });
  const wedge = [[-70, -260], [70, -260], [12, 34], [-12, 34]];
  shape(ctx, wedge, { base: 'rgba(200,225,235,0.75)', shade: 'rgba(120,150,170,0.5)', shadeOff: [-10, 0], line: 5 });
  for (const sd of [-1, 1]) { shape(ctx, [[sd * 8, 36], [sd * 30, -250], [sd * 52, -250], [sd * 14, 36]], { base: '#E8B830', shade: '#A8801A', shadeOff: [sd * 4, 0], line: 3 }); }
  fill(ctx, ellipsePts(0, 38, 10, 6, 10), '#FFE6A0'); glow(ctx, 0, 38, 40 + 10 * Math.sin(lf * 0.3), '#FFE6A0', 0.6);
  // spring + wires
  stroke(ctx, [[0, -260], [0, -330]], { w: 8, color: '#8A8A90' });
  for (const [sx, col] of [[-180, '#D23A26'], [180, '#2E5A9A'], [0, '#3A3A3E']]) stroke(ctx, [[sx * 0.4, sx === 0 ? 170 : -200], [sx, sx === 0 ? 260 : -260], [sx * 1.4, sx === 0 ? 300 : -200]], { w: 9, color: col });
  ctx.restore();
}
export function crt(ctx, x, y, s, lf, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const b = rrect(-150, -130, 300, 260, 30); shape(ctx, b, { base: '#3A3E44', shade: '#22252A', shadeOff: [-12, -12], line: 6 });
  const sc = ellipsePts(0, 0, 118, 100, 48); fill(ctx, sc, '#0E2A1E');
  ctx.save(); path(ctx, sc); ctx.clip();
  const rows = 8, cols = 16;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const on = o.bits ? o.bits(i, j, lf) : (((i * 5 + j * 11 + Math.floor(lf / 2)) * 2654435761) >>> 0) % 7 < 3;
    const px = -96 + i * 12.8, py = -60 + j * 17;
    fill(ctx, ellipsePts(px, py, on ? 4 : 2, on ? 3.2 : 1.6, 8), on ? '#8CFFB0' : 'rgba(100,200,140,0.3)');
  }
  glow(ctx, 0, 0, 120, '#3AFF8A', 0.18);
  ctx.restore();
  stroke(ctx, sc, { w: 6, closed: true, raw: true });
  fill(ctx, [[-110, -80], [-40, -95], [-100, -20]], 'rgba(255,255,255,0.12)');
  ctx.restore();
}
// rack cabinet with blinking lights/tubes; kind: 'tubes' | 'relays' | 'lights'
export function rack(ctx, x, y, w, h, lf, kind = 'tubes', o = {}) {
  ctx.save(); ctx.translate(x, y);
  box(ctx, -w / 2, -h, w, h, o.col || '#2E3A44', o.shade || '#1A232A', { r: 10, line: 6, dry: { color: '#000', alpha: 0.12, angle: 1.4, len: 60, width: 3, density: 0.002, seed: 5 } });
  const r = rng(o.seed || 3); const cols = Math.max(2, Math.floor(w / 46)), rows = Math.max(2, Math.floor(h / 60));
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const cx = -w / 2 + w * 0.12 + i * (w * 0.76 / (cols - 1)), cy = -h + h * 0.1 + j * (h * 0.8 / (rows - 1));
    if (kind === 'tubes') { const fl = 0.55 + 0.45 * Math.sin(lf * (0.2 + r() * 0.3) + r() * 6); glow(ctx, cx, cy, 30, '#FFA040', 0.5 * fl); fill(ctx, rrect(cx - 8, cy - 14, 16, 26, 8), `rgba(255,${190 + 40 * fl},120,0.95)`); stroke(ctx, rrect(cx - 8, cy - 14, 16, 26, 8), { w: 3, closed: true, raw: true }); }
    else if (kind === 'relays') { const on = (Math.floor(lf / (3 + Math.floor(r() * 5))) + i + j) % 3 === 0; fill(ctx, rrect(cx - 12, cy - 10, 24, 20, 4), '#B0582E'); stroke(ctx, rrect(cx - 12, cy - 10, 24, 20, 4), { w: 3, closed: true, raw: true }); stroke(ctx, [[cx + 12, cy - 8], [cx + 24, cy - (on ? 8 : 16)]], { w: 3, color: '#D8D0C0' }); }
    else { const on = (((i * 7 + j * 3 + Math.floor(lf / 4)) * 2654435761) >>> 0) % 5 < 2; fill(ctx, ellipsePts(cx, cy, 7, 7, 10), on ? '#FFE6A0' : '#5A4A3A'); if (on) glow(ctx, cx, cy, 20, '#FFC860', 0.5); }
  }
  ctx.restore();
}
// paper tape loop (Colossus "bedstead")
export function bedstead(ctx, x, y, s, lf) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  box(ctx, -300, -40, 600, 300, '#3A3E44', '#22252A', { r: 10, line: 6 });
  for (const wx of [-220, 220]) { disc(ctx, wx, -120, 90, 90, '#8A8E96', '#5A5E66', 5); disc(ctx, wx, -120, 22, 22, '#3A3E44', '#22252A', 4); }
  const tp = [[-220, -210], [220, -210], [310, -120], [220, -30], [-220, -30], [-310, -120]];
  stroke(ctx, smooth(tp, true, 8), { w: 26, color: '#F2E8D0', closed: true, raw: true });
  ctx.save(); ctx.setLineDash([3, 14]); ctx.lineDashOffset = -lf * 9; ctx.strokeStyle = '#2A1E16'; ctx.lineWidth = 6; ctx.beginPath(); path(ctx, smooth(tp, true, 8)); ctx.stroke(); ctx.restore();
  for (let k = 0; k < 4; k++) stroke(ctx, [[-260 + k * 30 + ((lf * 14) % 30), -30], [-300 + k * 30 + ((lf * 14) % 30), -30]], { w: 3, color: 'rgba(255,255,255,0.6)' });
  box(ctx, -60, 10, 120, 80, '#5A5E66', '#3A3E44', { r: 8 }); glow(ctx, 0, 50, 60, '#FFE6A0', 0.4 + 0.2 * Math.sin(lf * 0.5));
  ctx.restore();
}
// a stack of N cabinets in one line, as a machine silhouette (for size comparisons)
export function enigma(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  box(ctx, -200, -60, 400, 200, '#6A4A30', '#4A3220', { r: 10 });
  box(ctx, -180, -150, 360, 100, '#2E2E30', '#1A1A1C', { r: 8 });
  for (let i = 0; i < 3; i++) disc(ctx, -60 + i * 60, -150, 24, 14, '#B8B0A0', '#7A7466', 3);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9 - r; i++) disc(ctx, -160 + i * 40 + r * 20, -20 + r * 40, 14, 14, '#F2E8D6', '#C8BCA6', 3);
  ctx.restore();
}
export function teleprinter(ctx, x, y, s, lf) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  box(ctx, -220, -100, 440, 200, '#4E5A4E', '#323C32', { r: 18 });
  box(ctx, -180, 20, 360, 60, '#2A2A2E', '#141416', { r: 8 });
  for (let i = 0; i < 10; i++) disc(ctx, -160 + i * 36, 50, 12, 10, '#E8E0D0', '#B8AE9E', 2);
  const tl = 260 + (lf * 6) % 60; stroke(ctx, [[0, -100], [10, -100 - tl * 0.5], [-40, -100 - tl]], { w: 30, color: '#F2E8D0' });
  ctx.restore();
}
export function flash(ctx, x, y, lf, at) { const e = lf - at; if (e < 0 || e > 6) return; glow(ctx, x, y, 500 * (1 - e / 7), '#FFFFFF', 0.9 * (1 - e / 7)); }
export function bulbCam(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  box(ctx, -70, -50, 140, 100, '#2A2A2E', '#141416', { r: 10 });
  disc(ctx, 0, 0, 34, 34, '#5A6A7A', '#3A4A5A', 4); disc(ctx, 0, 0, 16, 16, '#1A2A3A', '#0A1A2A', 3);
  stroke(ctx, [[60, -40], [100, -120]], { w: 8, color: '#8A8A90' });
  shape(ctx, ellipsePts(110, -150, 50, 50, 30), { base: '#D8D0C0', shade: '#A8A090', shadeOff: [-8, -8], line: 4 });
  ctx.restore();
}
export function icon(ctx, kind, x, y, s, lf = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (kind === 'note') { stroke(ctx, [[30, -80], [30, 40]], { w: 12 }); stroke(ctx, [[30, -80], [80, -60], [80, -30]], { w: 12 }); shape(ctx, ellipsePts(10, 45, 32, 24, 24, -0.4), { base: INK, line: 2 }); }
  else if (kind === 'letter') { ctx.font = '200px Luckiest'; ctx.textAlign = 'center'; ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.strokeText('A', 0, 70); ctx.fillStyle = '#FFF3DC'; ctx.fillText('A', 0, 70); }
  else if (kind === 'picture') { box(ctx, -100, -80, 200, 160, '#C9922A', '#8E6418', { r: 8 }); fill(ctx, rrect(-80, -60, 160, 120, 4), '#9AD0E0'); fill(ctx, [[-80, 60], [-20, -10], [20, 30], [50, 0], [80, 60]], '#4E8A5A'); fill(ctx, ellipsePts(45, -30, 16, 16, 16), '#FFD24A'); stroke(ctx, rrect(-80, -60, 160, 120, 4), { w: 5, closed: true, raw: true }); }
  else if (kind === 'cannon') { box(ctx, -100, 10, 160, 50, '#5A4A3A', '#3A2E24'); ctx.save(); ctx.rotate(-0.5); box(ctx, -40, -40, 190, 50, '#3A3E44', '#22252A', { r: 20 }); ctx.restore(); disc(ctx, -50, 60, 40, 40, '#6A5A4A', '#4A3E32', 5); }
  else if (kind === 'plane') { shape(ctx, smooth([[-130, 0], [-90, -18], [110, -14], [140, 0], [110, 14], [-90, 18]], true, 4), { base: '#9AA6AB', shade: '#6E7A80', shadeOff: [0, -6], line: 5 }); shape(ctx, [[-10, -10], [40, -110], [70, -110], [40, -10]], { base: '#B9C3C7', shade: '#8A949A', shadeOff: [-4, -4], line: 5 }); shape(ctx, [[-10, 10], [40, 110], [70, 110], [40, 10]], { base: '#8A949A', line: 5 }); shape(ctx, [[-120, -6], [-140, -60], [-110, -60], [-95, -10]], { base: '#B9C3C7', line: 4 }); }
  else if (kind === 'cipher') { box(ctx, -110, -80, 220, 160, '#F6EBD3', '#D9C59E'); ctx.font = '44px Patrick'; ctx.fillStyle = '#3A2418'; ctx.textAlign = 'center'; ['XQJ KZV', 'WPL ORB', 'TTU NEM'].forEach((l, i) => ctx.fillText(l, 0, -30 + i * 44)); }
  else if (kind === 'calc') { box(ctx, -80, -110, 160, 220, '#3A3E44', '#22252A', { r: 14 }); fill(ctx, rrect(-60, -90, 120, 50, 6), '#B8D8A0'); for (let i = 0; i < 9; i++) disc(ctx, -40 + (i % 3) * 40, -10 + Math.floor(i / 3) * 40, 14, 12, '#E8E0D0', '#B8AE9E', 3); }
  else if (kind === 'key') { stroke(ctx, [[-60, 0], [80, 0]], { w: 22, color: '#E8B830' }); disc(ctx, -80, 0, 44, 44, '#E8B830', '#A8801A', 5); disc(ctx, -80, 0, 16, 16, '#2a1a0a', '#2a1a0a', 3); stroke(ctx, [[50, 0], [50, 30]], { w: 16, color: '#E8B830' }); stroke(ctx, [[75, 0], [75, 24]], { w: 16, color: '#E8B830' }); }
  else if (kind === 'bolt') { shape(ctx, [[20, -120], [-60, 10], [0, 10], [-30, 120], [70, -20], [10, -20], [40, -120]], { base: '#FFD24A', shade: '#D8A020', shadeOff: [-8, -8], line: 6 }); }
  else if (kind === 'brain') { shape(ctx, smooth([[-100, 20], [-90, -50], [-40, -90], [30, -90], [90, -50], [100, 20], [60, 70], [-60, 70]], true, 6), { base: '#F4A8B0', shade: '#D07880', shadeOff: [-12, -12], line: 6 }); for (const p of [[[-60, -40], [-20, -20], [-40, 20]], [[10, -70], [20, -20], [60, -10]], [[-20, 40], [20, 20], [60, 40]]]) stroke(ctx, p, { w: 5 }); }
  else if (kind === 'snail') { disc(ctx, 0, -30, 70, 70, '#C9922A', '#8E6418', 5); stroke(ctx, smooth([[0, -30], [30, -40], [20, -70], [-20, -60], [-40, -20]], false, 6), { w: 6 }); shape(ctx, smooth([[-110, 40], [100, 40], [130, 0], [110, 50], [-110, 60]], true, 4), { base: '#B8C890', line: 5 }); }
  else if (kind === 'ship') { shape(ctx, [[-140, 0], [140, 0], [100, 60], [-100, 60]], { base: '#6A4A30', shade: '#4A3220', shadeOff: [-6, -6], line: 5 }); stroke(ctx, [[0, 0], [0, -170]], { w: 10 }); shape(ctx, [[8, -160], [100, -30], [8, -30]], { base: '#F6EBD3', shade: '#D9C59E', shadeOff: [-6, -6], line: 5 }); shape(ctx, [[-8, -140], [-90, -30], [-8, -30]], { base: '#F6EBD3', line: 5 }); }
  else if (kind === 'bridge') { stroke(ctx, smooth([[-160, 40], [-80, -50], [0, -70], [80, -50], [160, 40]], false, 8), { w: 14, color: '#6A5A4A' }); stroke(ctx, [[-170, 40], [170, 40]], { w: 14, color: '#6A5A4A' }); for (let i = -3; i <= 3; i++) stroke(ctx, [[i * 40, 40], [i * 40, -60 + Math.abs(i) * 14]], { w: 6, color: '#6A5A4A' }); }
  else if (kind === 'trophy') { shape(ctx, smooth([[-90, -120], [90, -120], [70, -20], [20, 20], [-20, 20], [-70, -20]], true, 6), { base: '#E8B830', shade: '#A8801A', shadeOff: [-14, -10], line: 6, hl: '#FFF0A8', hlOff: [6, 6] }); box(ctx, -20, 20, 40, 60, '#E8B830', '#A8801A'); box(ctx, -80, 80, 160, 50, '#5A3A26', '#3A2418'); for (const sd of [-1, 1]) stroke(ctx, smooth([[sd * 88, -100], [sd * 140, -90], [sd * 120, -30], [sd * 70, -20]], false, 6), { w: 12, color: '#C9922A' }); }
  else if (kind === 'medal') { stroke(ctx, [[-40, -160], [0, -40]], { w: 30, color: '#2E5A9A' }); stroke(ctx, [[40, -160], [0, -40]], { w: 30, color: '#D23A26' }); disc(ctx, 0, 30, 90, 90, '#E8B830', '#A8801A', 6); disc(ctx, 0, 30, 60, 60, '#F0C850', '#C8981A', 3); }
  else if (kind === 'keyboard') { box(ctx, -150, -50, 300, 100, '#D8D0C0', '#A8A090', { r: 10 }); for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) fill(ctx, rrect(-134 + i * 30 + r * 8, -36 + r * 28, 24, 22, 4), '#F6F0E4'); }
  else if (kind === 'screen') { box(ctx, -140, -100, 280, 180, '#2A2D33', '#16181C', { r: 12 }); fill(ctx, rrect(-120, -80, 240, 140, 6), '#5AB0D0'); box(ctx, -30, 80, 60, 40, '#2A2D33', '#16181C'); box(ctx, -80, 115, 160, 20, '#2A2D33', '#16181C'); }
  else if (kind === 'globe') { disc(ctx, 0, 0, 150, 150, '#5AA0C8', '#3A7AA0', 6); fill(ctx, smooth([[-80, -80], [-20, -110], [20, -60], [-10, -10], [-70, -20]], true, 4), '#6AAA5A'); fill(ctx, smooth([[30, 0], [100, -30], [120, 40], [60, 90], [20, 50]], true, 4), '#6AAA5A'); }
  else if (kind === 'bomb') { disc(ctx, 0, 20, 90, 90, '#2A2A2E', '#141416', 6); stroke(ctx, [[50, -50], [90, -100], [120, -90]], { w: 10, color: '#8A7A6A' }); glow(ctx, 125, -95, 50, '#FFB040', 0.9); }
  ctx.restore();
}
