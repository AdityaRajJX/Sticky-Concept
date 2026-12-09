// Props for shorts-stories (v4 ink + cel look). All drawn in code.
import { stroke, shape, fill, ellipsePts, rrect, glow, smooth, lerp, clamp, rng, INK, txt, linGrad } from '../ep/core.js';
import { box, disc } from '../ep/props.js';
const LT = [-0.5, -0.8];
const sh = (ctx, pts, base, shade, line = 6, off = [-14, -12]) => shape(ctx, pts, { base, shade, shadeOff: off, line, lightFrom: LT });
export { box, disc };
// ---------------- kitchen ----------------
export function board(ctx, x, y, w = 640, h = 70) {
  ctx.save(); ctx.filter = 'blur(12px)'; fill(ctx, rrect(x - w / 2 + 16, y + 20, w, h, 20), 'rgba(0,0,0,0.35)'); ctx.restore();
  box(ctx, x - w / 2, y - h / 2, w, h, '#D8A868', '#A87A44', { r: 18, line: 6 });
  for (let i = 0; i < 5; i++) stroke(ctx, [[x - w / 2 + 40, y - 20 + i * 10], [x + w / 2 - 60, y - 18 + i * 10]], { w: 2, color: 'rgba(120,70,30,0.35)', taper: [0.1, 0.1] });
  disc(ctx, x + w / 2 - 34, y, 12, 12, '#7A4E2E', '#5A3418', 3);
}
function onionBody(s) { return smooth([[0, -150 * s], [40 * s, -90 * s], [130 * s, -40 * s], [150 * s, 50 * s], [100 * s, 130 * s], [0, 150 * s], [-100 * s, 130 * s], [-150 * s, 50 * s], [-130 * s, -40 * s], [-40 * s, -90 * s]], true, 6); }
export function onion(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  ctx.save(); ctx.filter = 'blur(10px)'; fill(ctx, ellipsePts(10, 150 * s, 140 * s, 22 * s, 24), 'rgba(0,0,0,0.3)'); ctx.restore();
  if (o.cut) {
    // half onion, flat face toward viewer: concentric rings
    sh(ctx, ellipsePts(0, 0, 150 * s, 140 * s, 48), '#F4E6F0', '#D8B8D0', 7);
    for (let i = 1; i <= 6; i++) stroke(ctx, ellipsePts(0, 8 * s * i * 0.4, (150 - i * 22) * s, (140 - i * 20) * s, 40), { w: 4, color: i % 2 ? '#B88AB0' : '#C9A0C0', closed: true, raw: true });
    stroke(ctx, ellipsePts(0, 0, 150 * s, 140 * s, 48), { w: 14 * s, color: '#8A3A6A', closed: true, raw: true, alpha: 0.9 });
    if (o.wet) for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.3; fill(ctx, ellipsePts(Math.cos(a) * 80 * s, Math.sin(a) * 70 * s, 8 * s, 10 * s, 12), 'rgba(255,255,255,0.75)'); }
  } else {
    sh(ctx, onionBody(s), o.col || '#A8507A', o.shade || '#6E2E50', 7, [-22 * s, -16 * s]);
    for (const k of [-0.55, -0.2, 0.2, 0.55]) stroke(ctx, smooth([[0, -140 * s], [k * 150 * s, -20 * s], [k * 130 * s, 90 * s], [0, 148 * s]], false, 8), { w: 3, color: 'rgba(60,15,40,0.35)', raw: true });
    fill(ctx, ellipsePts(-60 * s, -30 * s, 24 * s, 50 * s, 20, 0.5), 'rgba(255,255,255,0.28)');
    stroke(ctx, [[0, -148 * s], [-6 * s, -200 * s], [10 * s, -235 * s]], { w: 10 * s, color: '#C8A060', taper: [0.3, 0.8] });
    for (let i = -2; i <= 2; i++) stroke(ctx, [[i * 14 * s, 148 * s], [i * 22 * s, 172 * s]], { w: 3, color: '#D8C090', raw: true });
  }
  if (o.face) {
    const ang = o.face === 'angry';
    for (const sd of [-1, 1]) { fill(ctx, ellipsePts(sd * 50 * s, 10 * s, 20 * s, 24 * s, 20), '#FFFFFF'); stroke(ctx, ellipsePts(sd * 50 * s, 10 * s, 20 * s, 24 * s, 20), { w: 4, closed: true, raw: true }); fill(ctx, ellipsePts(sd * 46 * s, 16 * s, 9 * s, 11 * s, 14), INK);
      if (ang) stroke(ctx, [[sd * 82 * s, -30 * s], [sd * 22 * s, -8 * s]], { w: 9 * s, color: INK }); }
    stroke(ctx, ang ? [[-34 * s, 72 * s], [0, 58 * s], [34 * s, 72 * s]] : [[-30 * s, 62 * s], [0, 76 * s], [30 * s, 62 * s]], { w: 7 * s, color: INK });
  }
  ctx.restore();
}
export function knife(ctx, x, y, s = 1, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  sh(ctx, smooth([[-10, -30], [330, -24], [380, 10], [330, 26], [-10, 30]], true, 3), o.blunt ? '#A8A8A0' : '#DDE4EA', o.blunt ? '#787870' : '#A8B4BE', 6, [0, -10]);
  if (!o.blunt) stroke(ctx, [[0, 24], [340, 20]], { w: 4, color: 'rgba(255,255,255,0.9)', raw: true });
  else for (let i = 0; i < 6; i++) stroke(ctx, [[40 + i * 50, 28], [52 + i * 50, 20]], { w: 4, color: '#5A5A52', raw: true });
  box(ctx, -190, -30, 180, 60, '#3A2A22', '#22160F', { r: 22, line: 6 });
  for (const rx of [-150, -90, -40]) disc(ctx, rx, 0, 8, 8, '#C8C0B0', '#8A8070', 3);
  ctx.restore();
}
// big cartoon eye (front view)
export function eye(ctx, x, y, s = 1, o = {}) {
  const lf = o.lf || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  sh(ctx, ellipsePts(0, 0, 230, 150, 60), '#FFF6EC', '#E8D2C0', 9);
  if (o.red) { for (let i = 0; i < 10; i++) { const a = i * 0.63; stroke(ctx, smooth([[Math.cos(a) * 220, Math.sin(a) * 140], [Math.cos(a + 0.1) * 170, Math.sin(a + 0.15) * 110], [Math.cos(a) * 130, Math.sin(a) * 90]], false, 6), { w: 4, color: `rgba(210,60,50,${0.5 * o.red})`, raw: true }); } }
  disc(ctx, 0, 0, 95, 95, '#5A8AB0', '#3A6A90', 7); fill(ctx, ellipsePts(0, 0, 46, 46, 30), INK); fill(ctx, ellipsePts(-26, -28, 20, 16, 20), 'rgba(255,255,255,0.9)');
  if (o.lid) { const ly = lerp(-160, 60, o.lid); ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 232, 152, 0, 0, Math.PI * 2); ctx.clip(); fill(ctx, [[-260, -200], [260, -200], [260, ly], [-260, ly]], '#F0C8A4'); stroke(ctx, [[-240, ly], [240, ly]], { w: 8, color: INK }); ctx.restore(); }
  stroke(ctx, ellipsePts(0, 0, 230, 150, 60), { w: 9, closed: true, raw: true });
  for (let i = 0; i < 7; i++) { const a = Math.PI * (1.12 + i * 0.13); stroke(ctx, [[Math.cos(a) * 230, Math.sin(a) * 150], [Math.cos(a) * 280, Math.sin(a) * 200 - 6]], { w: 8, color: INK, taper: [0.1, 0.6] }); }
  if (o.tears) { const n = Math.floor(o.tears * 6); for (let i = 0; i < n; i++) { const k = ((lf * 0.06 + i * 0.37) % 1); const tx = (i % 2 ? 1 : -1) * (150 + (i % 3) * 30), ty = 120 + k * 380; drop(ctx, tx, ty, 26 + (i % 3) * 6, '#7AC8F0', 1 - k * 0.6); }
    ctx.save(); ctx.globalAlpha = 0.55 * o.tears; fill(ctx, smooth([[-220, 40], [0, 150], [220, 40], [200, 120], [0, 180], [-200, 120]], true, 6), '#9AD8F8'); ctx.restore(); }
  ctx.restore();
}
export function drop(ctx, x, y, r, col = '#7AC8F0', a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  sh(ctx, smooth([[0, -r * 1.8], [r * 0.7, -r * 0.4], [r, r * 0.3], [0, r], [-r, r * 0.3], [-r * 0.7, -r * 0.4]], true, 6), col, 'rgba(30,80,140,0.35)', 4, [-r * 0.2, -r * 0.2]);
  fill(ctx, ellipsePts(-r * 0.3, -r * 0.1, r * 0.22, r * 0.32, 12), 'rgba(255,255,255,0.8)'); ctx.restore();
}
// onion cells: grid of cells, each with a purple "S" sack and a yellow enzyme sack
export function cells(ctx, x, y, w, h, o = {}) {
  const { cut = -1, mix = 0, lf = 0 } = o; const cw = w / 3, chh = h / 3; const r = rng(7);
  ctx.save(); ctx.translate(x, y);
  box(ctx, -12, -12, w + 24, h + 24, '#E8DCC8', '#C8B898', { r: 24, line: 7 });
  for (let i = 0; i < 9; i++) { const cx = (i % 3) * cw, cy = Math.floor(i / 3) * chh; const broken = cut >= 0 && Math.abs((cy + chh / 2) - cut) < chh * 0.9;
    fill(ctx, rrect(cx + 8, cy + 8, cw - 16, chh - 16, 22), '#F4F0D8');
    const wall = rrect(cx + 8, cy + 8, cw - 16, chh - 16, 22);
    if (!broken) stroke(ctx, wall, { w: 7, color: '#6A8A4A', closed: true, raw: true });
    else { ctx.save(); ctx.setLineDash([26, 20]); stroke(ctx, wall, { w: 7, color: '#6A8A4A', closed: true, raw: true }); ctx.restore(); }
    const m = broken ? mix : 0;
    const px = cx + cw * lerp(0.32, 0.5, m), py = cy + chh * 0.5, qx = cx + cw * lerp(0.7, 0.52, m);
    for (let k = 0; k < 7; k++) { const a = k * 0.9 + i + lf * 0.05 * m; fill(ctx, ellipsePts(px + Math.cos(a) * 24 * (1 + m), py + Math.sin(a) * 22 * (1 + m), 9, 9, 10), '#9A4AA0'); }
    for (let k = 0; k < 5; k++) { const a = k * 1.3 + i - lf * 0.05 * m; fill(ctx, ellipsePts(qx + Math.cos(a) * 20 * (1 + m), py + 6 + Math.sin(a) * 20 * (1 + m), 9, 9, 10), '#E8B020'); }
    if (!broken) { stroke(ctx, ellipsePts(cx + cw * 0.32, py, 46, 44, 24), { w: 4, color: 'rgba(120,60,120,0.7)', closed: true, raw: true }); stroke(ctx, ellipsePts(cx + cw * 0.7, py + 6, 40, 40, 24), { w: 4, color: 'rgba(160,120,20,0.7)', closed: true, raw: true }); }
    if (broken && m > 0.5) for (let k = 0; k < 4; k++) { const a = r() * 6.28; glow(ctx, cx + cw / 2 + Math.cos(a) * 20, py + Math.sin(a) * 20, 40, '#FFE07A', 0.25 * m); }
  }
  ctx.restore();
}
// generic ball-and-stick molecule blob
export function molecule(ctx, x, y, s = 1, atoms = [[0, 0, 34, '#E8B020']], bonds = [], o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.rot) ctx.rotate(o.rot);
  for (const [a, b] of bonds) stroke(ctx, [[atoms[a][0], atoms[a][1]], [atoms[b][0], atoms[b][1]]], { w: 12, color: INK, raw: true });
  for (const [ax, ay, r, col, lab] of atoms) { disc(ctx, ax, ay, r, r, col, 'rgba(0,0,0,0.25)', 5); fill(ctx, ellipsePts(ax - r * 0.35, ay - r * 0.35, r * 0.25, r * 0.2, 12), 'rgba(255,255,255,0.55)'); if (lab) txt(ctx, lab, ax, ay + r * 0.38, { size: r * 1.05, fill: '#FFF8E8', lw: r * 0.14 }); }
  ctx.restore();
}
export function wisp(ctx, x, y, s, lf, col = 'rgba(200,230,170,0.55)', seed = 0) {
  for (let i = 0; i < 6; i++) { const k = ((lf * 0.012 + i / 6 + seed * 0.13) % 1); const px = x + Math.sin(k * 7 + i + seed) * 50 * s, py = y - k * 520 * s;
    ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI) * 0.9; fill(ctx, ellipsePts(px, py, (30 + k * 60) * s, (24 + k * 44) * s, 18), col); ctx.restore(); }
}
export function bug(ctx, x, y, s = 1, lf = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) stroke(ctx, [[sd * 30, -10 + i * 22], [sd * 70, -20 + i * 30 + Math.sin(lf * 0.5 + i) * 6]], { w: 6, color: INK });
  sh(ctx, ellipsePts(0, 10, 46, 56, 30), '#4A7A3A', '#2E5A22', 6); stroke(ctx, [[0, -40], [0, 64]], { w: 4, color: INK, raw: true });
  disc(ctx, 0, -52, 28, 24, '#2E3A2A', '#1A221A', 5); for (const sd of [-1, 1]) { fill(ctx, ellipsePts(sd * 11, -56, 7, 8, 10), '#FFFFFF'); stroke(ctx, [[sd * 10, -72], [sd * 26, -100]], { w: 4, color: INK }); }
  ctx.restore();
}
export function snowflake(ctx, x, y, r, col = '#7AC8F0') { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; stroke(ctx, [[x, y], [x + Math.cos(a) * r, y + Math.sin(a) * r]], { w: r * 0.14, color: col }); for (const sd of [-1, 1]) stroke(ctx, [[x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6], [x + Math.cos(a) * r * 0.6 + Math.cos(a + sd * 0.8) * r * 0.3, y + Math.sin(a) * r * 0.6 + Math.sin(a + sd * 0.8) * r * 0.3]], { w: r * 0.1, color: col }); } }
export function hsCam(ctx, x, y, s = 1, lf = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  box(ctx, -150, -90, 260, 180, '#3A4048', '#22272D', { r: 20, line: 7 }); disc(ctx, 150, 0, 70, 70, '#2A2E34', '#16181C', 7); disc(ctx, 150, 0, 42, 42, '#4A7AA8', '#2A4A70', 5); fill(ctx, ellipsePts(136, -14, 12, 9, 10), 'rgba(255,255,255,0.7)');
  disc(ctx, -110, -60, 12, 12, (lf % 24) < 12 ? '#E25A3C' : '#7A2A1C', '#5A1A10', 3); txt(ctx, 'REC', -60, -48, { size: 30, fill: '#FFF3DC', lw: 4 });
  ctx.restore();
}
// ---------------- heads (side view, facing right) ----------------
export function headSide(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const skin = o.skin || '#F2D2B0';
  const head = smooth([[-170, -40], [-150, -190], [-40, -260], [100, -230], [180, -140], [200, -40], [230, 20], [205, 50], [215, 90], [190, 120], [175, 175], [120, 210], [40, 215], [-10, 300], [-120, 300], [-120, 200], [-175, 100]], true, 6);
  sh(ctx, head, skin, '#D8AC88', 8, [-20, -14]);
  if (o.hair !== false) sh(ctx, smooth([[-175, -20], [-160, -200], [-40, -275], [110, -240], [170, -160], [60, -190], [-40, -150], [-110, -60]], true, 6), o.hair || '#4A3426', '#2E2018', 7);
  if (o.skull) { ctx.save(); ctx.globalAlpha = o.skull; sh(ctx, smooth([[-140, -40], [-120, -180], [-30, -230], [90, -200], [160, -120], [170, -20], [150, 60], [60, 90], [-60, 80], [-130, 40]], true, 6), '#FFF4DE', '#E2D0B0', 6); ctx.restore(); }
  // ear
  sh(ctx, ellipsePts(-60, -10, 40, 58, 24), skin, '#C89A78', 6); stroke(ctx, smooth([[-60, -40], [-40, -20], [-55, 10], [-70, 20]], false, 6), { w: 4, color: 'rgba(90,50,30,0.6)', raw: true });
  // eye + brow
  fill(ctx, ellipsePts(135, -70, 24, 28, 18), '#FFFFFF'); stroke(ctx, ellipsePts(135, -70, 24, 28, 18), { w: 5, closed: true, raw: true }); fill(ctx, ellipsePts(144, -66, 11, 13, 12), INK);
  if (o.squint) stroke(ctx, [[112, -86], [150, -78]], { w: 6, color: INK });
  stroke(ctx, [[105, -116], [168, -112]], { w: 8, color: INK, taper: [0.2, 0.2] });
  // mouth
  if (o.mouthOpen) { const m = o.mouthOpen; sh(ctx, smooth([[150, 140], [200, 130 - 10 * m], [205, 150 + 30 * m], [160, 160 + 20 * m]], true, 6), '#7A2A2A', '#5A1A1A', 5); }
  else stroke(ctx, [[160, 150], [200, 148]], { w: 6, color: INK });
  ctx.restore();
}
export function cochlea(ctx, x, y, r, col = '#E8A0B0') { const pts = []; for (let i = 0; i < 60; i++) { const a = i * 0.28, rr = r * (1 - i / 70); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } stroke(ctx, pts, { w: r * 0.28, color: col, raw: true }); stroke(ctx, pts, { w: 4, color: INK, raw: true, alpha: 0.6 }); }
export function mic(ctx, x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  box(ctx, -26, 40, 52, 220, '#3A3E44', '#22262A', { r: 20, line: 6 });
  sh(ctx, ellipsePts(0, -20, 80, 90, 40), '#A8B0B8', '#6A727A', 7);
  for (let i = -3; i <= 3; i++) stroke(ctx, [[i * 20, -100], [i * 20, 60]], { w: 3, color: 'rgba(40,40,40,0.4)', raw: true });
  for (let j = -3; j <= 2; j++) stroke(ctx, [[-78, j * 24 - 10], [78, j * 24 - 10]], { w: 3, color: 'rgba(40,40,40,0.4)', raw: true });
  box(ctx, -60, 50, 120, 30, '#5A6068', '#3A4048', { r: 10, line: 5 });
  ctx.restore();
}
export function soundWaves(ctx, x, y, dir, n, lf, col = '#2E7D86', r0 = 40, gap = 40) {
  for (let i = 0; i < n; i++) { const k = ((lf * 0.04 + i / n) % 1); const r = r0 + k * gap * n; ctx.save(); ctx.globalAlpha = 1 - k; const a0 = dir - 0.6, a1 = dir + 0.6; const pts = []; for (let j = 0; j <= 16; j++) { const a = lerp(a0, a1, j / 16); pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } stroke(ctx, pts, { w: 10, color: col, raw: true }); ctx.restore(); }
}
export function waveLine(ctx, x0, x1, y, amp, freq, lf, col = '#2E7D86', w = 8) { const pts = []; for (let i = 0; i <= 80; i++) { const u = i / 80; pts.push([lerp(x0, x1, u), y + Math.sin(u * freq * Math.PI * 2 - lf * 0.3) * amp]); } stroke(ctx, pts, { w, color: col, raw: true }); }
export function earplug(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); sh(ctx, smooth([[-30, -40], [30, -40], [40, 30], [0, 50], [-40, 30]], true, 6), '#F09A3A', '#C8701A', 5); ctx.restore(); }
// ---------------- cold stuff ----------------
export function iceCream(ctx, x, y, s = 1, bite = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  sh(ctx, [[-90, 0], [90, 0], [0, 260]], '#D8A050', '#A8702A', 7, [0, -10]);
  for (let i = -3; i <= 3; i++) { stroke(ctx, [[i * 26 - 40, 0], [i * 26 + 40, 120]], { w: 3, color: 'rgba(90,50,10,0.5)', raw: true }); }
  for (const [cx, cy, r, c1, c2] of [[0, -130, 90, '#F0A0B8', '#C87090'], [-50, -40, 80, '#FFF3DC', '#E0CCA8'], [55, -40, 80, '#8A5A3A', '#5E3A22']]) sh(ctx, ellipsePts(cx, cy, r, r * 0.9, 30), c1, c2, 7);
  if (bite) fill(ctx, ellipsePts(60, -170, 60 * bite, 50 * bite, 24), 'rgba(0,0,0,0)');
  if (bite) { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.restore(); }
  fill(ctx, ellipsePts(-28, -170, 22, 14, 14, -0.5), 'rgba(255,255,255,0.6)');
  ctx.restore();
}
export function brain(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  sh(ctx, smooth([[-170, 40], [-180, -60], [-110, -150], [0, -175], [120, -150], [185, -60], [175, 50], [100, 110], [-80, 110]], true, 6), o.col || '#F2A8B8', '#D07890', 8);
  for (const p of [[[-120, -80], [-60, -110], [-20, -60], [-70, -20]], [[20, -130], [60, -90], [110, -110], [140, -40]], [[-130, 30], [-60, 10], [0, 60]], [[20, 20], [80, -10], [140, 30]]]) stroke(ctx, smooth(p, false, 6), { w: 6, color: 'rgba(140,50,80,0.7)', raw: true });
  ctx.restore();
}
// ---------------- sky ----------------
export function sun(ctx, x, y, r, col = '#FFE07A', lf = 0) {
  glow(ctx, x, y, r * 3.2, col, 0.5); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + lf * 0.01; stroke(ctx, [[x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 1.2], [x + Math.cos(a) * r * 1.55, y + Math.sin(a) * r * 1.55]], { w: r * 0.12, color: col, taper: [0.2, 0.2] }); }
  sh(ctx, ellipsePts(x, y, r, r, 40), col, 'rgba(200,120,20,0.4)', 7, [-r * 0.15, -r * 0.15]);
}
export function ray(ctx, pts, col, w = 14, a = 1) { ctx.save(); ctx.globalAlpha *= a; stroke(ctx, pts, { w, color: col, raw: true, taper: [0.05, 0.05] }); ctx.restore(); }
export function wavyRay(ctx, x0, y0, x1, y1, amp, n, col, w = 10, phase = 0, upto = 1) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; const pts = [];
  for (let i = 0; i <= 120 * upto; i++) { const u = i / 120; const o = Math.sin(u * n * Math.PI * 2 - phase) * amp; pts.push([x0 + dx * u + nx * o, y0 + dy * u + ny * o]); }
  if (pts.length > 1) stroke(ctx, pts, { w, color: col, raw: true });
}
export function airMol(ctx, x, y, r, col = '#7A8AA8') { disc(ctx, x - r * 0.5, y, r, r, col, 'rgba(0,0,0,0.25)', 3); disc(ctx, x + r * 0.5, y, r, r, col, 'rgba(0,0,0,0.25)', 3); }
export function earthArc(ctx, cx, cy, R, atm = 120, night = 0) {
  ctx.save(); ctx.globalAlpha = 0.6; sh(ctx, ellipsePts(cx, cy, R + atm, R + atm, 120), '#9AD0F0', '#70A8D0', 0); ctx.restore();
  sh(ctx, ellipsePts(cx, cy, R, R, 120), '#5AA86A', '#3A7A4A', 8); fill(ctx, ellipsePts(cx - R * 0.3, cy - R * 0.2, R * 0.4, R * 0.25, 30, 0.4), '#3A7AB8');
  if (night) { ctx.save(); ctx.globalAlpha = night; ctx.beginPath(); ctx.arc(cx, cy, R + 2, -Math.PI / 2, Math.PI / 2); ctx.fillStyle = 'rgba(10,15,40,0.55)'; ctx.fill(); ctx.restore(); }
}
export function prism(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = 0.9; sh(ctx, [[0, -110], [100, 70], [-100, 70]], 'rgba(220,240,255,0.85)', 'rgba(140,180,210,0.6)', 6); ctx.restore(); }
export const SPEC = ['#E8403A', '#F08A2A', '#F2C832', '#5AB85A', '#3A8AE0', '#6A4AC8'];
export function planet(ctx, x, y, r, c1, c2, o = {}) { sh(ctx, ellipsePts(x, y, r, r, 60), c1, c2, 7, [-r * 0.25, -r * 0.2]); if (o.spots) for (let i = 0; i < 6; i++) fill(ctx, ellipsePts(x + Math.cos(i * 2.1) * r * 0.5, y + Math.sin(i * 1.7) * r * 0.45, r * 0.18, r * 0.1, 16, i), o.spots); }
// ---------------- yawns ----------------
export function yawnFace(ctx, x, y, r, col, k = 1, o = {}) {
  ctx.save(); ctx.translate(x, y);
  if (o.ears === 'dog') for (const sd of [-1, 1]) sh(ctx, smooth([[sd * r * 0.6, -r * 0.7], [sd * r * 1.15, -r * 0.3], [sd * r * 1.05, r * 0.5], [sd * r * 0.75, r * 0.2]], true, 6), o.ear || '#7A4E2E', '#5A3418', 6);
  if (o.ears === 'chimp') for (const sd of [-1, 1]) sh(ctx, ellipsePts(sd * r * 0.98, -r * 0.05, r * 0.28, r * 0.34, 20), '#D8A878', '#A87848', 6);
  sh(ctx, ellipsePts(0, 0, r, r * 0.95, 40), col, 'rgba(0,0,0,0.18)', 7, [-r * 0.15, -r * 0.12]);
  if (o.ears === 'chimp') sh(ctx, ellipsePts(0, r * 0.18, r * 0.72, r * 0.62, 30), '#E8C098', '#C89868', 5);
  if (o.ears === 'dog') sh(ctx, ellipsePts(0, r * 0.3, r * 0.5, r * 0.4, 30), '#F2E2C8', '#D8C0A0', 5);
  for (const sd of [-1, 1]) { const ex = sd * r * 0.36, ey = -r * 0.22; if (k > 0.5) stroke(ctx, [[ex - r * 0.16, ey], [ex, ey + r * 0.07], [ex + r * 0.16, ey]], { w: r * 0.07, color: INK }); else { fill(ctx, ellipsePts(ex, ey, r * 0.12, r * 0.14, 16), '#FFFFFF'); stroke(ctx, ellipsePts(ex, ey, r * 0.12, r * 0.14, 16), { w: 4, closed: true, raw: true }); fill(ctx, ellipsePts(ex, ey + 3, r * 0.06, r * 0.07, 12), INK); } }
  if (o.ears === 'dog') disc(ctx, 0, r * 0.12, r * 0.14, r * 0.1, '#2A1E18', '#120C08', 4);
  const mh = lerp(r * 0.06, r * 0.5, k), mw = lerp(r * 0.25, r * 0.36, k), my = r * 0.42;
  sh(ctx, ellipsePts(0, my, mw, mh, 30), '#6A2226', '#4A1216', 6); if (k > 0.4) fill(ctx, ellipsePts(0, my + mh * 0.5, mw * 0.6, mh * 0.35, 20), '#E87A80');
  ctx.restore();
}
// ---------------- microwave ----------------
export function microwave(ctx, x, y, s = 1, o = {}) {
  const lf = o.lf || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.filter = 'blur(14px)'; fill(ctx, rrect(-370, 210, 760, 40, 20), 'rgba(0,0,0,0.35)'); ctx.restore();
  box(ctx, -380, -230, 760, 460, '#E8E4DC', '#B8B2A6', { r: 30, line: 8 });
  box(ctx, -350, -200, 520, 400, '#2A2E34', '#16181C', { r: 18, line: 6 });
  if (o.on) { ctx.save(); ctx.globalAlpha = 0.6 + 0.1 * Math.sin(lf * 0.4); fill(ctx, rrect(-340, -190, 500, 380, 14), '#E8C060'); ctx.restore(); glow(ctx, -90, 0, 260, '#FFD27A', 0.35); }
  else { for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) fill(ctx, ellipsePts(-320 + i * 40, -170 + j * 46, 5, 5, 8), 'rgba(255,255,255,0.08)'); }
  ctx.save(); ctx.beginPath(); ctx.rect(-345, -195, 510, 390); ctx.clip(); o.inner && o.inner(ctx); ctx.restore();
  fill(ctx, [[-330, -190], [-260, -190], [-330, -100]], 'rgba(255,255,255,0.18)');
  box(ctx, 200, -200, 150, 400, '#D0CAC0', '#A8A296', { r: 14, line: 5 });
  box(ctx, 220, -180, 110, 60, '#1E2A20', '#101810', { r: 8, line: 4 }); txt(ctx, o.time || '1:30', 275, -134, { size: 40, font: 'Luckiest', fill: '#7AF07A', line: null, shadow: false });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) disc(ctx, 235 + i * 40, -60 + j * 44, 14, 14, '#F2EEE4', '#C8C0B0', 3);
  disc(ctx, 275, 130, 30, 30, '#C8402A', '#8A2A1A', 5);
  ctx.restore();
}
export function burrito(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.rot) ctx.rotate(o.rot);
  sh(ctx, smooth([[-230, -70], [200, -90], [250, -20], [230, 70], [-200, 90], [-250, 20]], true, 6), '#E8C890', '#C8A060', 8);
  for (let i = 0; i < 4; i++) stroke(ctx, [[-150 + i * 100, -80], [-130 + i * 100, 80]], { w: 4, color: 'rgba(140,100,40,0.45)', raw: true });
  for (let i = 0; i < 6; i++) fill(ctx, ellipsePts(-160 + i * 60, -30 + (i % 2) * 40, 12, 8, 10, i), 'rgba(160,90,30,0.4)');
  if (o.heat) { glow(ctx, 0, 0, 300, '#FF7A3A', 0.35 * o.heat); }
  ctx.restore();
}
// cross-section of a thick food item: hot rim -> cold core, rim thickness grows with depth
export function crossSec(ctx, x, y, r, k, o = {}) {
  const lf = o.lf || 0;
  sh(ctx, ellipsePts(x, y, r, r * 0.82, 60), '#E86A3A', '#B8442A', 8);
  const hotEdge = r * lerp(0.82, 0.18, k);
  ctx.save(); ctx.fillStyle = (() => { const g = ctx.createRadialGradient(x, y, hotEdge * 0.4, x, y, Math.max(hotEdge, 1) * 1.15); g.addColorStop(0, '#7AC8F0'); g.addColorStop(0.75, '#BEE6F8'); g.addColorStop(1, 'rgba(232,106,58,0)'); return g; })();
  ctx.beginPath(); ctx.ellipse(x, y, r * 0.96, r * 0.79, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  if (k < 0.85) { for (let i = 0; i < 5; i++) { const a = i * 1.3 + 0.4; const rr = hotEdge * 0.45; ctx.save(); ctx.translate(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.8); ctx.globalAlpha = 0.85; for (let j = 0; j < 6; j++) { const b = j * Math.PI / 3; stroke(ctx, [[0, 0], [Math.cos(b) * 16, Math.sin(b) * 16]], { w: 4, color: '#FFFFFF' }); } ctx.restore(); } }
  stroke(ctx, ellipsePts(x, y, r, r * 0.82, 60), { w: 8, closed: true, raw: true });
  for (let i = 0; i < 3; i++) { const k2 = ((lf * 0.02 + i / 3) % 1); ctx.save(); ctx.globalAlpha = (1 - k2) * 0.8; stroke(ctx, [[x - 60 + i * 60, y - r * 0.82 - 20 - k2 * 120], [x - 50 + i * 60 + Math.sin(k2 * 9) * 12, y - r * 0.82 - 60 - k2 * 120]], { w: 8, color: '#FFF3DC', taper: [0.3, 0.3] }); ctx.restore(); }
}
export function waterMol(ctx, x, y, s = 1, ang = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  for (const sd of [-1, 1]) stroke(ctx, [[0, 0], [sd * 70, 60]], { w: 16, color: INK, raw: true });
  for (const sd of [-1, 1]) { disc(ctx, sd * 70, 60, 34, 34, '#F2EEE4', '#C8C0B0', 5); }
  disc(ctx, 0, 0, 60, 60, '#E25A3C', '#A83A22', 6); fill(ctx, ellipsePts(-18, -22, 16, 11, 12, -0.4), 'rgba(255,255,255,0.5)');
  if (o.signs) { txt(ctx, '−', 0, -70, { size: 70, fill: '#3A8AE0', lw: 8 }); txt(ctx, '+', 0, 150, { size: 70, fill: '#E25A3C', lw: 8 }); }
  ctx.restore();
}
export function wifi(ctx, x, y, s = 1, col = '#2E7D86') { for (let i = 0; i < 3; i++) { const r = (40 + i * 40) * s; const pts = []; for (let j = 0; j <= 16; j++) { const a = lerp(-Math.PI * 0.78, -Math.PI * 0.22, j / 16); pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } stroke(ctx, pts, { w: 16 * s, color: col, raw: true }); } disc(ctx, x, y - 4 * s, 14 * s, 14 * s, col, col, 3); }
export function magnetron(ctx, x, y, s = 1, lf = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  box(ctx, -130, -110, 260, 220, '#8A9098', '#5A6068', { r: 18, line: 7 });
  for (let i = 0; i < 6; i++) box(ctx, -150, -100 + i * 36, 300, 16, '#B8BEC6', '#8A9098', { r: 6, line: 4 });
  disc(ctx, 0, 0, 60, 60, '#D88A3A', '#A8602A', 6); disc(ctx, 0, 0, 26, 26, '#3A3E44', '#22262A', 4);
  box(ctx, -22, -180, 44, 80, '#C8CED6', '#9AA0A8', { r: 8, line: 5 });
  glow(ctx, 0, -190, 90, '#FFE07A', 0.4 + 0.2 * Math.sin(lf * 0.6));
  ctx.restore();
}
