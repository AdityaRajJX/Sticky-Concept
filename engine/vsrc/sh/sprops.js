// Story props (goofy/weird batch). All drawn in code, v4 ink + cel look.
export { box, disc };
import { stroke, shape, fill, ellipsePts, rrect, glow, smooth, lerp, clamp, rng, INK, txt, linGrad } from '../ep/core.js';
import { box, disc } from '../ep/props.js';
const LT = [-0.5, -0.8];
const sh = (ctx, pts, base, shade, line = 6, off = [-14, -12]) => shape(ctx, pts, { base, shade, shadeOff: off, line, lightFrom: LT });
const shadow = (ctx, x, y, w, h = 18) => { ctx.save(); ctx.filter = 'blur(10px)'; fill(ctx, ellipsePts(x, y, w, h, 24), 'rgba(0,0,0,0.3)'); ctx.restore(); };
// generic cartoon face. mood: calm|happy|smug|angry|shock|sad|determined|cool ; look [-1..1, -1..1]
export function face(ctx, x, y, s = 1, mood = 'calm', o = {}) {
  const lk = o.look || [0, 0], blink = o.blink || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const ex = 34, ey = -6;
  for (const sd of [-1, 1]) {
    if (mood === 'cool' || o.shades) continue;
    const h = mood === 'shock' ? 24 : 19; const hh = h * (1 - blink);
    fill(ctx, ellipsePts(sd * ex, ey, 17, Math.max(2, hh), 18), '#FFFFFF'); stroke(ctx, ellipsePts(sd * ex, ey, 17, Math.max(2, hh), 18), { w: 4, closed: true, raw: true });
    if (blink < 0.6) fill(ctx, ellipsePts(sd * ex + lk[0] * 6, ey + lk[1] * 6, 8, 9 * (1 - blink), 12), INK);
    const bw = { angry: [sd * 0.5, 0], determined: [sd * 0.35, 0], sad: [-sd * 0.4, 0], shock: [0, -14], smug: [sd * 0.15, sd > 0 ? -8 : 0] }[mood] || [0, 0];
    ctx.save(); ctx.translate(sd * ex, ey - 32 + bw[1]); ctx.rotate(bw[0]); stroke(ctx, [[-16, 0], [16, 0]], { w: 6, color: INK, taper: [0.2, 0.2] }); ctx.restore();
  }
  if (mood === 'cool' || o.shades) { box(ctx, -66, -26, 56, 34, '#1E1E24', '#0E0E12', { r: 10, line: 4 }); box(ctx, 10, -26, 56, 34, '#1E1E24', '#0E0E12', { r: 10, line: 4 }); stroke(ctx, [[-10, -14], [10, -14]], { w: 5, color: INK, raw: true }); fill(ctx, [[-56, -20], [-40, -20], [-52, -4]], 'rgba(255,255,255,0.5)'); }
  const my = 34, m = o.mouth != null ? o.mouth : 0;
  if (m > 0.1 || mood === 'shock') { const oh = mood === 'shock' ? 18 : 8 + m * 14; sh(ctx, ellipsePts(0, my, 13 + m * 4, oh, 18), '#6A2226', '#4A1216', 4); }
  else if (mood === 'happy' || mood === 'cool') stroke(ctx, smooth([[-22, my - 4], [0, my + 10], [22, my - 4]], false, 6), { w: 6, color: INK, raw: true });
  else if (mood === 'smug') stroke(ctx, smooth([[-18, my + 4], [6, my + 6], [24, my - 6]], false, 6), { w: 6, color: INK, raw: true });
  else if (mood === 'sad') stroke(ctx, smooth([[-20, my + 8], [0, my - 2], [20, my + 8]], false, 6), { w: 6, color: INK, raw: true });
  else if (mood === 'angry' || mood === 'determined') stroke(ctx, [[-20, my + 2], [20, my + 2]], { w: 7, color: INK, raw: true });
  else stroke(ctx, smooth([[-14, my], [0, my + 4], [14, my]], false, 6), { w: 6, color: INK, raw: true });
  ctx.restore();
}
// ---------------- toaster story ----------------
export function toaster(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s); shadow(ctx, 0, 150, 170);
  if (o.wings) { const f = Math.sin((o.lf || 0) * (o.flap ? 0.8 : 0.1)) * 0.25; for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 150, -10); ctx.rotate(sd * (-0.25 + f)); sh(ctx, [[0, -20], [sd * 260, -90], [sd * 300, -40], [sd * 240, 30], [0, 40]], '#E8B860', '#B88A3A', 6); txt(ctx, 'FLAKES', sd * 150, -12, { size: 30, fill: '#C8402A', line: null, shadow: false, rot: sd * 0.15 }); ctx.restore(); } }
  box(ctx, -170, -120, 340, 260, '#C8D0D8', '#8A949E', { r: 60, line: 8 });
  fill(ctx, rrect(-140, -100, 60, 200, 30), 'rgba(255,255,255,0.35)');
  for (const sx of [-70, 30]) box(ctx, sx, -134, 40, 24, '#2A2E34', '#16181C', { r: 10, line: 5 });
  box(ctx, 170, -20, 34, 70, '#3A3E44', '#22262A', { r: 10, line: 5 });
  if (o.goggles) { box(ctx, -110, -60, 220, 80, '#7A4A2A', '#5A3418', { r: 30, line: 6 }); disc(ctx, -50, -20, 34, 34, '#9AD8F0', '#5AA8D0', 5); disc(ctx, 50, -20, 34, 34, '#9AD8F0', '#5AA8D0', 5); }
  if (o.hat) { box(ctx, -120, -200, 240, 70, '#26354F', '#141C2A', { r: 18, line: 6 }); box(ctx, -150, -140, 300, 24, '#141C2A', '#0A0E16', { r: 10, line: 5 }); disc(ctx, 0, -168, 22, 22, '#E3A93A', '#B07A1A', 4); }
  face(ctx, 0, 10, 1.5, o.mood || 'calm', { look: o.look, mouth: o.mouth, blink: o.blink, shades: o.shades });
  ctx.restore();
}
export function toast(ctx, x, y, s = 1, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  sh(ctx, smooth([[-60, -80], [-30, -100], [30, -100], [60, -80], [64, -40], [56, 90], [-56, 90], [-64, -40]], true, 6), '#B8742E', '#8A4E1A', 6);
  sh(ctx, smooth([[-46, -66], [-22, -82], [22, -82], [46, -66], [48, -34], [42, 76], [-42, 76], [-48, -34]], true, 6), o.burnt ? '#5A3418' : '#E8C078', o.burnt ? '#3A2010' : '#D0A050', 0);
  if (o.face) face(ctx, 0, 0, 0.7, o.face);
  ctx.restore();
}
export function lamp(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); stroke(ctx, [[0, -400], [0, -80]], { w: 6, color: INK, raw: true }); sh(ctx, [[-110, 40], [-60, -80], [60, -80], [110, 40]], '#E3A93A', '#B07A1A', 6); glow(ctx, 0, 80, 140, '#FFE07A', 0.35); ctx.restore(); }
export function cat(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 100, 120);
  sh(ctx, smooth([[-110, 100], [-120, 0], [-60, -40], [60, -40], [120, 0], [110, 100]], true, 6), '#F0A050', '#C87830', 7);
  stroke(ctx, smooth([[110, 70], [190, 40], [200, -40], [170, -60]], false, 6), { w: 22, color: '#F0A050' });
  sh(ctx, ellipsePts(0, -80, 90, 80, 30), '#F0A050', '#C87830', 7); for (const sd of [-1, 1]) sh(ctx, [[sd * 30, -140], [sd * 80, -190], [sd * 85, -110]], '#F0A050', '#C87830', 6);
  face(ctx, 0, -84, 0.9, o.mood || 'angry'); ctx.restore();
}
export function fridge(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 10, 200); box(ctx, -170, -820, 340, 820, '#EEF2F4', '#C0C8CE', { r: 30, line: 8 }); stroke(ctx, [[-170, -540], [170, -540]], { w: 7, color: INK, raw: true }); box(ctx, 120, -760, 20, 160, '#9AA4AC', '#6A747C', { r: 8, line: 4 }); box(ctx, 120, -480, 20, 200, '#9AA4AC', '#6A747C', { r: 8, line: 4 }); ctx.restore(); }
export function bookStack(ctx, x, y, s = 1, n = 5) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const cols = ['#C8402A', '#2E7D86', '#E3A93A', '#6B3B5E', '#4E8A5A', '#2C3E5C']; for (let i = 0; i < n; i++) { const w = 220 - (i % 3) * 20; box(ctx, -w / 2 + (i % 2) * 14, -60 - i * 60, w, 56, cols[i % 6], 'rgba(0,0,0,0.25)', { r: 8, line: 5 }); } txt(ctx, 'HOW TO FLY', 10, -60 * n + 20, { size: 30, fill: '#FFF3DC', shadow: false }); ctx.restore(); }
export function spatula(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); box(ctx, -12, 0, 24, 220, '#2A2E34', '#16181C', { r: 10, line: 5 }); box(ctx, -60, -130, 120, 140, '#9AA4AC', '#6A747C', { r: 16, line: 6 }); face(ctx, 0, -60, 0.6, 'shock'); ctx.restore(); }
export function cloud(ctx, x, y, s = 1, col = '#FFFFFF') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); sh(ctx, smooth([[-160, 40], [-150, -20], [-90, -60], [-20, -90], [60, -70], [120, -40], [170, 10], [150, 50]], true, 8), col, 'rgba(160,180,210,0.6)', 6, [10, 14]); ctx.restore(); }
export function plane(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s);
  sh(ctx, [[-60, 0], [-200, 150], [-140, 160], [40, 20]], '#C8D0D8', '#8A949E', 6);
  sh(ctx, smooth([[-380, -20], [-300, -60], [300, -60], [400, -10], [300, 40], [-300, 40]], true, 6), '#F4F6F8', '#C0C8CE', 7);
  sh(ctx, [[-380, -20], [-420, -150], [-340, -150], [-290, -50]], '#E25A3C', '#B8432B', 6);
  for (let i = 0; i < 8; i++) disc(ctx, -240 + i * 60, -20, 14, 14, '#9AD8F0', '#5AA8D0', 3);
  box(ctx, 300, -50, 70, 34, '#9AD8F0', '#5AA8D0', { r: 12, line: 4 });
  txt(ctx, 'GARY AIR', -40, 20, { size: 36, fill: '#2C3E5C', line: null, shadow: false });
  ctx.restore();
}
export function city(ctx, y0, col = '#5A6A88', seed = 3) { const r = rng(seed); let x = -60; while (x < 1140) { const w = 80 + r() * 120, h = 160 + r() * 360; box(ctx, x, y0 - h, w, h + 400, col, 'rgba(0,0,0,0.25)', { r: 6, line: 5 }); for (let j = 0; j < h / 60 - 1; j++) for (let i = 0; i < w / 50 - 1; i++) if (r() > 0.4) fill(ctx, rrect(x + 16 + i * 46, y0 - h + 24 + j * 60, 22, 28, 4), 'rgba(255,230,150,0.6)'); x += w + 10; } }
export function cord(ctx, pts, col = '#2A2E34') { stroke(ctx, smooth(pts, false, 10), { w: 10, color: col, raw: true }); }
// ---------------- pigeon story ----------------
export function pigeon(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale((o.flip ? -1 : 1) * s, s); if (o.rot) ctx.rotate(o.rot); shadow(ctx, 0, 140, 110, 16);
  const bob = Math.sin((o.lf || 0) * 0.35) * (o.bob ?? 6);
  for (const sd of [-1, 1]) stroke(ctx, [[sd * 24, 90], [sd * 30, 138], [sd * 44, 140]], { w: 9, color: '#E8806A' });
  sh(ctx, smooth([[-130, 40], [-90, -30], [0, -50], [90, -20], [110, 50], [60, 110], [-60, 110], [-150, 70], [-200, 60]], true, 6), '#8A94A8', '#5E6880', 7);
  const flap = o.flap ? Math.sin((o.lf || 0) * 1.2) * 0.9 : 0;
  ctx.save(); ctx.translate(-10, 20); ctx.rotate(-0.2 - flap); sh(ctx, smooth([[0, 0], [-60, -30], [-150, -10], [-170, 40], [-60, 50]], true, 6), '#6E7890', '#4A546A', 6); ctx.restore();
  ctx.save(); ctx.translate(0, bob);
  sh(ctx, smooth([[40, -40], [60, -110], [110, -150], [160, -120], [150, -50], [110, 0], [60, 10]], true, 6), '#7A8498', '#4E586E', 7);
  fill(ctx, smooth([[50, -40], [90, -10], [130, -30], [110, 10], [60, 20]], true, 6), '#6AA88A');
  sh(ctx, [[160, -110], [210, -96], [160, -86]], '#E8B060', '#B8802A', 4);
  if (o.tie) { sh(ctx, [[100, 0], [120, 0], [126, 70], [110, 90], [94, 70]], '#C8402A', '#8A2A1A', 4); }
  if (o.glasses) { stroke(ctx, ellipsePts(126, -112, 20, 18, 16), { w: 5, closed: true, raw: true }); }
  if (o.mood === 'shock') { fill(ctx, ellipsePts(126, -112, 16, 18, 14), '#FFFFFF'); stroke(ctx, ellipsePts(126, -112, 16, 18, 14), { w: 4, closed: true, raw: true }); fill(ctx, ellipsePts(128, -110, 5, 6, 10), INK); }
  else { fill(ctx, ellipsePts(126, -112, 12, 12, 14), '#F2B060'); fill(ctx, ellipsePts(128, -112, 6, 7, 10), INK); if (o.mood === 'smug' || o.mood === 'sad') stroke(ctx, [[110, -122 + (o.mood === 'sad' ? -4 : 4)], [142, -126]], { w: 6, color: '#4E586E' }); }
  if (o.mood === 'angry' || o.mood === 'determined') stroke(ctx, [[106, -136], [146, -122]], { w: 7, color: INK });
  ctx.restore(); ctx.restore();
}
export function squirrel(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale((o.flip ? -1 : 1) * s, s); shadow(ctx, 0, 150, 100, 16);
  sh(ctx, smooth([[-60, 140], [-140, 60], [-170, -80], [-120, -200], [-40, -220], [-60, -120], [-30, 0], [-20, 120]], true, 6), '#B8642E', '#8A4418', 7);
  sh(ctx, smooth([[-50, 140], [-60, 40], [0, -30], [60, 40], [50, 140]], true, 6), '#C8743A', '#9A5420', 7);
  sh(ctx, ellipsePts(0, -80, 70, 64, 30), '#C8743A', '#9A5420', 7); for (const sd of [-1, 1]) sh(ctx, [[sd * 26, -130], [sd * 50, -184], [sd * 64, -120]], '#C8743A', '#9A5420', 5);
  fill(ctx, ellipsePts(0, -54, 36, 26, 20), '#F2D8B0');
  face(ctx, 0, -86, 0.8, o.mood || 'angry', { blink: o.blink });
  if (o.tie) sh(ctx, [[-10, -20], [10, -20], [16, 50], [0, 66], [-16, 50]], '#2C3E5C', '#141C2A', 4);
  if (o.clip) { ctx.save(); ctx.translate(60, 40); ctx.rotate(0.15); box(ctx, -50, -70, 100, 140, '#C8A060', '#9A7A3A', { r: 8, line: 5 }); box(ctx, -40, -56, 80, 116, '#FFF8E8', '#E8DCC8', { r: 4, line: 3 }); for (let i = 0; i < 5; i++) stroke(ctx, [[-30, -36 + i * 20], [30, -36 + i * 20]], { w: 3, color: 'rgba(60,40,30,0.5)', raw: true }); ctx.restore(); }
  ctx.restore();
}
export function flowerpot(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 6, 160);
  sh(ctx, [[-150, -200], [150, -200], [110, 0], [-110, 0]], '#C8643A', '#9A4420', 7); box(ctx, -170, -240, 340, 50, '#D8744A', '#A85430', { r: 10, line: 6 });
  if (o.door) { box(ctx, -40, -150, 80, 140, '#7A4A2A', '#5A3418', { r: 30, line: 5 }); disc(ctx, 22, -80, 7, 7, '#E3A93A', '#B07A1A', 3); }
  if (o.sign) { stroke(ctx, [[110, -240], [110, -380]], { w: 8, color: '#7A4A2A', raw: true }); box(ctx, 30, -440, 220, 80, '#FFF3DC', '#E0CCA8', { r: 8, line: 5 }); txt(ctx, o.sign, 140, -398, { size: 34, fill: o.signCol || INK, line: null, shadow: false }); }
  ctx.restore();
}
export function crumb(ctx, x, y, r = 10, i = 0) { fill(ctx, ellipsePts(x, y, r, r * 0.8, 8, i), '#E8B860'); stroke(ctx, ellipsePts(x, y, r, r * 0.8, 8, i), { w: 3, closed: true, raw: true }); }
export function sack(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); sh(ctx, smooth([[-120, 0], [-150, -120], [-80, -230], [-30, -260], [30, -260], [80, -230], [150, -120], [120, 0]], true, 6), '#C8A068', '#9A7A3A', 8); stroke(ctx, [[-40, -250], [40, -250]], { w: 10, color: '#7A4A2A' }); txt(ctx, 'CRUMBS', 0, -110, { size: 48, fill: '#7A4A2A', line: null, shadow: false }); ctx.restore(); }
export function balcony(ctx, y0 = 1180) { // screen-space-ish: railing + door
  box(ctx, -60, y0, 1200, 600, '#B8A898', '#8A7A6A', { r: 0, line: 6 });
  box(ctx, -40, y0 - 260, 1160, 30, '#5A6068', '#3A4048', { r: 10, line: 6 });
  for (let i = 0; i < 16; i++) box(ctx, -20 + i * 76, y0 - 240, 16, 240, '#5A6068', '#3A4048', { r: 6, line: 4 });
}
export function photo(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); box(ctx, -110, -130, 220, 260, '#FFFFFF', '#E0E0E0', { r: 6, line: 6 }); fill(ctx, rrect(-90, -110, 180, 180, 4), '#8AA870'); sh(ctx, ellipsePts(0, -20, 60, 60, 30), '#4A3426', '#2E2018', 5); txt(ctx, 'HEAD #47', 0, 96, { size: 30, fill: INK, line: null, shadow: false, font: 'Patrick' }); ctx.restore(); }
export function camera(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); box(ctx, -60, -40, 120, 80, '#2A2E34', '#16181C', { r: 14, line: 5 }); disc(ctx, 0, 0, 30, 30, '#5A8AB0', '#3A6A90', 5); ctx.restore(); }
// ---------------- sock story ----------------
export function sock(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s); if (!o.noShadow) shadow(ctx, 30, 200, 120, 16);
  const col = o.col || '#F2EEE4', sc = o.shade || '#C8C0B0';
  const P = smooth([[-70, -220], [70, -220], [70, 60], [150, 110], [170, 170], [120, 200], [-10, 190], [-70, 120]], true, 6);
  if (o.tan) sh(ctx, P, '#E8A870', '#B87840', 7); else sh(ctx, P, col, sc, 7);
  box(ctx, -80, -240, 160, 60, o.cuff || '#C8402A', 'rgba(0,0,0,0.25)', { r: 12, line: 6 });
  if (o.stripes) for (let i = 0; i < 3; i++) fill(ctx, rrect(-70, -150 + i * 60, 140, 22, 4), o.stripes);
  face(ctx, 0, -60, 0.85, o.mood || 'calm', { shades: o.shades, mouth: o.mouth, look: o.look });
  if (o.suitcase) { box(ctx, 120, 20, 120, 90, '#7A4A2A', '#5A3418', { r: 12, line: 5 }); stroke(ctx, [[150, 20], [150, 0], [210, 0], [210, 20]], { w: 6, color: INK, raw: true }); }
  if (o.lemonade) { box(ctx, -150, -30, 50, 80, 'rgba(255,240,150,0.9)', 'rgba(200,180,80,0.6)', { r: 8, line: 4 }); stroke(ctx, [[-120, -30], [-100, -80]], { w: 5, color: '#E25A3C', raw: true }); }
  ctx.restore();
}
export function washer(ctx, x, y, s = 1, o = {}) {
  const lf = o.lf || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 300, 260);
  box(ctx, -250, -300, 500, 600, '#F2F4F6', '#C0C8CE', { r: 30, line: 8 }); box(ctx, -250, -300, 500, 110, '#E0E4E8', '#B0B8BE', { r: 30, line: 6 });
  disc(ctx, 140, -245, 26, 26, '#C0C8CE', '#8A949E', 4); for (let i = 0; i < 3; i++) disc(ctx, -180 + i * 50, -245, 12, 12, i ? '#7AF07A' : '#E25A3C', 'rgba(0,0,0,0.3)', 3);
  disc(ctx, 0, 50, 190, 190, '#C0C8CE', '#8A949E', 8);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 50, 150, 0, Math.PI * 2); ctx.clip();
  if (o.portal) { for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(0, 50); ctx.rotate(lf * 0.15 + i); fill(ctx, ellipsePts(0, 0, 150 - i * 22, 150 - i * 22, 40), ['#7A4AC8', '#9A6AE8', '#5AB8E0', '#9AE8F0', '#FFE07A', '#FFFFFF'][i]); ctx.restore(); } }
  else { fill(ctx, ellipsePts(0, 50, 150, 150, 40), '#5A7A9A'); fill(ctx, ellipsePts(0, 110, 150, 70, 30), '#8AB8D8'); }
  ctx.restore(); stroke(ctx, ellipsePts(0, 50, 150, 150, 40), { w: 8, closed: true, raw: true }); fill(ctx, ellipsePts(-60, -10, 40, 22, 16, -0.6), 'rgba(255,255,255,0.4)');
  ctx.restore();
}
export function beach(ctx, t) {
  const g = ctx.createLinearGradient(0, -200, 0, 900); g.addColorStop(0, '#5AB8E8'); g.addColorStop(1, '#BEE6F8'); ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, 1100);
  glow(ctx, 820, 260, 260, '#FFF0A0', 0.6); disc(ctx, 820, 260, 90, 90, '#FFE07A', '#F2B830', 6);
  fill(ctx, [[-200, 820], [1280, 790], [1280, 980], [-200, 1000]], '#2E8AB8'); for (let i = 0; i < 8; i++) stroke(ctx, [[i * 160 - 80 + ((t || 0) % 40), 880 + (i % 2) * 30], [i * 160 + ((t || 0) % 40), 880 + (i % 2) * 30]], { w: 6, color: 'rgba(255,255,255,0.7)', raw: true });
  fill(ctx, [[-200, 960], [1280, 930], [1280, 2200], [-200, 2200]], '#F2D8A0');
  for (let i = 0; i < 40; i++) fill(ctx, ellipsePts((i * 173) % 1080, 1000 + (i * 97) % 800, 4, 3, 6), 'rgba(160,120,60,0.4)');
}
export function palm(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); stroke(ctx, smooth([[0, 0], [20, -200], [-10, -420]], false, 8), { w: 34, color: '#9A6A3A' }); for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.55; sh(ctx, smooth([[-10, -420], [-10 + Math.cos(a) * 120, -420 + Math.sin(a) * 120 - 30], [-10 + Math.cos(a) * 240, -420 + Math.sin(a) * 240 + 30]], false, 6).concat([[-10 + Math.cos(a) * 120, -400 + Math.sin(a) * 120]]), '#4E8A5A', '#2E6A3A', 5); } ctx.restore(); }
export function deckchair(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 20, 180); stroke(ctx, [[-150, 0], [100, -240]], { w: 12, color: '#7A4A2A', raw: true }); stroke(ctx, [[150, 0], [-60, -150]], { w: 12, color: '#7A4A2A', raw: true }); sh(ctx, [[-130, -40], [80, -250], [140, -210], [-60, -10]], '#E25A3C', '#B8432B', 5); for (let i = 0; i < 3; i++) stroke(ctx, [[-110 + i * 70, -60 - i * 70], [-50 + i * 70, -30 - i * 70]], { w: 10, color: '#FFF3DC', raw: true }); ctx.restore(); }
export function remote(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s);
  box(ctx, -70, -230, 140, 460, '#2A2E34', '#16181C', { r: 50, line: 7 }); disc(ctx, 0, -180, 22, 22, '#E25A3C', '#A83A22', 4);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) disc(ctx, -40 + i * 40, 60 + j * 40, 13, 13, '#5A6068', '#3A4048', 3);
  face(ctx, 0, -70, 0.85, o.mood || 'smug', { shades: o.shades, mouth: o.mouth });
  ctx.restore();
}
export function shoe(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 40, 160); sh(ctx, smooth([[-150, 30], [-150, -60], [-60, -80], [40, -40], [150, -10], [170, 30]], true, 6), '#C8402A', '#8A2A1A', 7); fill(ctx, rrect(-160, 20, 340, 24, 10), '#FFF3DC'); ctx.restore(); }
export function note(ctx, x, y, s = 1, lines = [], rot = -0.05) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); box(ctx, -250, -130, 500, 260, '#FFF6C8', '#E8D898', { r: 6, line: 6 }); lines.forEach((l, i) => txt(ctx, l, 0, -40 + i * 70, { size: 44, fill: '#2C3E5C', line: null, shadow: false, font: 'Patrick' })); ctx.restore(); }
export function lint(ctx, x, y, r, lf) { for (let i = 0; i < 40; i++) { const a = i * 0.5 + lf * 0.2, rr = r * (1 - i / 44); fill(ctx, ellipsePts(x + Math.cos(a) * rr, y + Math.sin(a) * rr, 14, 10, 8, i), i % 2 ? '#B8B0C8' : '#D8D0E0'); } }
