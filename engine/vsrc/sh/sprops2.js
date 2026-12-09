// Batch 2 story props (moon / elevator / plant). Drawn in code, v4 ink + cel look. Additive: does not modify sprops.js
import { stroke, shape, fill, ellipsePts, rrect, glow, smooth, lerp, clamp, rng, INK, txt, linGrad } from '../ep/core.js';
import { box, disc } from '../ep/props.js';
import { face } from './sprops.js';
export { box, disc, face };
const LT = [-0.5, -0.8];
const sh = (ctx, pts, base, shade, line = 6, off = [-14, -12]) => shape(ctx, pts, { base, shade, shadeOff: off, line, lightFrom: LT });
const shadow = (ctx, x, y, w, h = 18) => { ctx.save(); ctx.filter = 'blur(10px)'; fill(ctx, ellipsePts(x, y, w, h, 24), 'rgba(0,0,0,0.3)'); ctx.restore(); };
const ln = (ctx, pts, w = 6, col = INK) => stroke(ctx, pts, { w, color: col, raw: true });
// ======================= MOON STORY =======================
export function stars(ctx, lf = 0, seed = 3, y1 = 1300) { const r = rng(seed); for (let i = 0; i < 70; i++) { const x = r() * 1180 - 50, y = r() * y1 - 100, s = 3 + r() * 6, tw = 0.6 + 0.4 * Math.sin(lf * 0.2 + i); ctx.save(); ctx.globalAlpha = tw; fill(ctx, ellipsePts(x, y, s, s, 8), i % 5 ? '#FFF6D0' : '#BFE4FF'); ctx.restore(); } }
export function moon(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.rot) ctx.rotate(o.rot);
  glow(ctx, 0, 0, 380, '#FFF6C8', 0.35 * (o.glow ?? 1));
  sh(ctx, ellipsePts(0, 0, 200, 200, 60), o.col || '#F6EBC0', '#D8C890', 8, [-30, -24]);
  for (const [cx, cy, r] of [[-100, -90, 34], [95, -110, 24], [120, 70, 40], [-70, 110, 28], [-130, 20, 20]]) { disc(ctx, cx, cy, r, r * 0.8, '#E2D4A0', '#C8B880', 4); }
  if (o.sick) { ctx.save(); ctx.globalAlpha = 0.28; fill(ctx, ellipsePts(0, 0, 196, 196, 60), '#7ACB7A'); ctx.restore(); }
  face(ctx, 0, -10, 2.0, o.mood || 'calm', { mouth: o.mouth, look: o.look, shades: o.shades, blink: o.blink });
  if (o.sick) { disc(ctx, 6, 58, 24, 20, '#E25A3C', '#A83A22', 5); box(ctx, 20, 70, 150, 16, '#EEF2F4', '#C0C8CE', { r: 8, line: 4 }); disc(ctx, 178, 78, 18, 18, '#E25A3C', '#A83A22', 4); for (let i = 0; i < 3; i++) fill(ctx, ellipsePts(-160 + i * 6, -60 + i * 50 + (o.lf || 0) % 20, 10, 14, 10), '#7AC8F0'); }
  if (o.scarf) { sh(ctx, [[-150, 150], [150, 150], [160, 200], [-160, 200]], '#C8402A', '#8A2A1A', 6); }
  ctx.restore();
}
export function phone(ctx, x, y, s = 1, o = {}) {
  const lf = o.lf || 0; ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s); shadow(ctx, 0, 380, 160);
  box(ctx, -190, -360, 380, 720, '#2A2E34', '#16181C', { r: 50, line: 8 }); box(ctx, -165, -320, 330, 640, '#EAF4FF', '#B8D0E8', { r: 30, line: 4 });
  txt(ctx, 'VOICEMAIL', 0, -250, { size: 46, fill: '#2C3E5C', line: null, shadow: false });
  disc(ctx, 0, -130, 70, 70, '#F6EBC0', '#D8C890', 5); face(ctx, 0, -134, 0.7, o.mood || 'sad', { mouth: o.mouth });
  txt(ctx, 'THE MOON', 0, -30, { size: 40, fill: '#2C3E5C', line: null, shadow: false });
  for (let i = 0; i < 18; i++) { const h = 20 + 70 * Math.abs(Math.sin(lf * 0.4 + i * 0.9)) * (o.play === false ? 0.15 : 1); fill(ctx, rrect(-130 + i * 15, 80 - h / 2, 9, h, 4), '#2E7D86'); }
  disc(ctx, 0, 230, 40, 40, '#3AA85A', '#24783C', 5); ctx.restore();
}
export function wolf(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale((o.flip ? -1 : 1) * s, s); shadow(ctx, 0, 6, 120, 14);
  const c1 = '#8A94A4', c2 = '#5E6880';
  ln(ctx, smooth([[-80, -60], [-150, -50], [-190, -120], [-170, -170]], false, 6), 26, c1); stroke(ctx, smooth([[-80, -60], [-150, -50], [-190, -120], [-170, -170]], false, 6), { w: 8, color: INK, raw: true, taper: [0, 0] }) || 0;
  sh(ctx, smooth([[-100, 0], [-120, -110], [-50, -200], [40, -190], [80, 0]], true, 6), c1, c2, 7);
  fill(ctx, smooth([[-10, 0], [-20, -110], [40, -150], [60, 0]], true, 6), '#C8D0DC');
  ctx.save(); ctx.translate(30, -200); ctx.rotate(o.howl ? -0.85 : -0.1);
  sh(ctx, smooth([[-50, 20], [-60, -40], [0, -80], [60, -50], [50, 20]], true, 6), c1, c2, 7);
  for (const sd of [-1, 1]) sh(ctx, [[sd * 20 - 6, -70], [sd * 46, -125], [sd * 56, -60]], c1, c2, 5);
  sh(ctx, smooth([[40, -40], [120, -30], [120, -2], [40, 10]], true, 4), '#A8B2C0', c2, 6); fill(ctx, ellipsePts(120, -28, 11, 9, 10), INK);
  if (o.howl) { fill(ctx, [[60, -6], [118, 6], [90, 30]], '#6A2226'); } else ln(ctx, [[60, -2], [112, -4]], 5);
  fill(ctx, ellipsePts(14, -40, 11, 11, 12), '#FFF'); fill(ctx, ellipsePts(16, -40, 5, 6, 10), INK); if (o.mood === 'shock') ln(ctx, [[-4, -58], [28, -62]], 5);
  ctx.restore(); ctx.restore();
}
export function werewolf(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 0, 170, 18);
  const c1 = '#7A5A3A', c2 = '#4E3820';
  for (const sd of [-1, 1]) { sh(ctx, [[sd * 30, -200], [sd * 80, -200], [sd * 90, -6], [sd * 20, -6]], c1, c2, 6); sh(ctx, smooth([[sd * 80, 6], [sd * 150, 6], [sd * 150, -20], [sd * 90, -30]], true, 4), c2, '#2E2010', 5); }
  const body = []; for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; const r = 1 + (i % 2) * 0.1; body.push([Math.cos(a) * 130 * r, -330 + Math.sin(a) * 150 * r]); }
  sh(ctx, body, c1, c2, 7);
  sh(ctx, [[-70, -440], [70, -440], [90, -330], [-90, -330]], '#C8402A', '#8A2A1A', 5); // torn shirt
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 120, -400); ctx.rotate(sd * (o.arms ?? 0.9)); sh(ctx, smooth([[0, 0], [sd * 80, 80], [sd * 110, 170]], false, 6).concat([[sd * 70, 180], [sd * 40, 90], [0, 30]]), c1, c2, 6); for (let k = 0; k < 3; k++) ln(ctx, [[sd * (84 + k * 14), 176], [sd * (96 + k * 14), 214]], 7, '#F2EEE4'); ctx.restore(); }
  ctx.save(); ctx.translate(0, -520); ctx.rotate(o.tilt || 0);
  sh(ctx, ellipsePts(0, 0, 95, 90, 30), c1, c2, 7); for (const sd of [-1, 1]) sh(ctx, [[sd * 40, -70], [sd * 80, -150], [sd * 100, -50]], c1, c2, 6);
  sh(ctx, smooth([[-40, 6], [0, -10], [80, 8], [70, 60], [-40, 60]], true, 4), '#9A7A52', c2, 6); fill(ctx, ellipsePts(70, 14, 16, 12, 10), INK);
  for (const sd of [-1, 1]) { fill(ctx, ellipsePts(sd * 38 - 6, -22, 17, 15, 14), '#FFFFFF'); stroke(ctx, ellipsePts(sd * 38 - 6, -22, 17, 15, 14), { w: 4, closed: true, raw: true }); fill(ctx, ellipsePts(sd * 38 - 2, -20, 6, 7, 10), INK); }
  ln(ctx, [[-60, -48], [-18, -40]], 7); ln(ctx, [[20, -40], [60, -50]], 7);
  if (o.bored) ln(ctx, [[-30, 44], [50, 44]], 6); else { fill(ctx, [[-30, 38], [50, 38], [10, 70]], '#6A2226'); for (const fx of [-18, 28]) fill(ctx, [[fx, 38], [fx + 8, 38], [fx + 4, 54]], '#FFF'); }
  ctx.restore(); ctx.restore();
}
export function astronaut(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const lf = o.lf || 0;
  box(ctx, -80, -260, 160, 190, '#F2F4F6', '#C0C8CE', { r: 36, line: 7 }); box(ctx, -40, -230, 80, 60, '#4A5A7A', '#2C3A52', { r: 10, line: 4 }); disc(ctx, -18, -200, 8, 8, '#E25A3C', 'rgba(0,0,0,0.3)', 3); disc(ctx, 14, -200, 8, 8, '#7AF07A', 'rgba(0,0,0,0.3)', 3);
  for (const sd of [-1, 1]) box(ctx, sd * 36 - 24, -76, 48, 110, '#F2F4F6', '#C0C8CE', { r: 18, line: 6 });
  ctx.save(); ctx.translate(-80, -230); ctx.rotate(0.6); box(ctx, -80, -20, 90, 40, '#F2F4F6', '#C0C8CE', { r: 18, line: 6 }); ctx.restore();
  ctx.save(); ctx.translate(80, -230); ctx.rotate(-1.5 + Math.sin(lf * 0.4) * 0.35); box(ctx, -10, -20, 100, 40, '#F2F4F6', '#C0C8CE', { r: 18, line: 6 }); ctx.restore();
  disc(ctx, 0, -330, 80, 76, '#F2F4F6', '#C0C8CE', 7); disc(ctx, 6, -330, 56, 50, '#2C3A52', '#16202E', 5); fill(ctx, ellipsePts(-12, -344, 16, 10, 10, -0.5), 'rgba(255,255,255,0.5)');
  ctx.restore();
}
export function plateMoon(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s);
  box(ctx, -12, 120, 24, 700, '#9A6A3A', '#6A4420', { r: 10, line: 6 }); // broom handle
  box(ctx, -60, 800, 120, 60, '#E3C060', '#B89A30', { r: 12, line: 5 });
  box(ctx, -40, 70, 80, 110, '#3A3E44', '#22262A', { r: 14, line: 6 }); // flashlight
  fill(ctx, [[-90, -10], [90, -10], [160, -240], [-160, -240]].map(([a, b]) => [a, b]), 'rgba(255,240,170,0.0)');
  glow(ctx, 0, -60, 330, '#FFF6C8', 0.55 * (o.glow ?? 1));
  disc(ctx, 0, -60, 180, 180, '#FFFFFF', '#D8DEE8', 8); disc(ctx, 0, -60, 140, 140, '#F2F6FA', '#D0D8E4', 5);
  ln(ctx, ellipsePts(0, -60, 168, 168, 50).concat([ellipsePts(0, -60, 168, 168, 50)[0]]), 7, '#4A78C8');
  fill(ctx, smooth([[40, -90], [100, -60], [90, 10], [20, 0], [10, -50]], true, 6), '#C8402A');
  for (let i = 0; i < 5; i++) ln(ctx, smooth([[30 + i * 10, -80 + i * 14], [70, -40 + i * 6], [100 - i * 6, -20 + i * 14]], false, 6), 6, '#F2C860');
  ctx.restore();
}
export function banana(ctx, x, y, s = 1, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); if (o.glow) glow(ctx, 0, 0, 240, '#FFF6C8', o.glow);
  sh(ctx, smooth([[-170, 20], [-120, 100], [0, 130], [130, 80], [190, -40], [160, -70], [100, 10], [0, 50], [-120, -10]], true, 8), '#F6D43A', '#C8A41A', 8);
  fill(ctx, rrect(-185, 0, 30, 30, 8), '#6A4A20'); fill(ctx, rrect(170, -72, 30, 30, 8), '#6A4A20');
  face(ctx, 6, 56, 0.9, o.mood || 'shock', { mouth: o.mouth });
  ctx.restore();
}
export function roof(ctx, y0 = 1180) {
  fill(ctx, [[-200, y0], [1280, y0 - 40], [1280, 2200], [-200, 2200]], '#6A4A4A');
  for (let r = 0; r < 9; r++) for (let c = -1; c < 11; c++) { const xx = c * 120 + (r % 2 ? 60 : 0), yy = y0 + r * 70 - 20; stroke(ctx, smooth([[xx, yy], [xx + 60, yy + 40], [xx + 120, yy]], false, 6), { w: 4, color: 'rgba(30,15,15,0.55)', raw: true }); }
  stroke(ctx, [[-200, y0], [1280, y0 - 40]], { w: 10, color: INK, raw: true });
  box(ctx, 780, y0 - 300, 140, 280, '#A8553A', '#7A3A22', { r: 6, line: 6 }); box(ctx, 760, y0 - 330, 180, 40, '#8A4430', '#5A2A18', { r: 6, line: 6 });
}
export function sea(ctx, y0, lf = 0, k = 0) { const g = linGrad(ctx, 0, y0, 0, y0 + 600, [[0, '#2E5A9A'], [1, '#16284A']]); ctx.fillStyle = g; ctx.fillRect(-200, y0 + k, 1480, 1200); for (let i = 0; i < 9; i++) ln(ctx, smooth([[-100 + i * 150 + (lf * 2) % 150, y0 + 40 + k + (i % 3) * 36], [-60 + i * 150 + (lf * 2) % 150, y0 + 20 + k + (i % 3) * 36], [-20 + i * 150 + (lf * 2) % 150, y0 + 40 + k + (i % 3) * 36]], false, 6), 6, 'rgba(200,225,255,0.5)'); }
export function house(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 0, 280, 16);
  box(ctx, -200, -240, 400, 240, '#C8A878', '#8A6A44', { r: 8, line: 7 }); sh(ctx, [[-240, -230], [0, -400], [240, -230]], '#8A4A3A', '#5A2A1C', 7);
  box(ctx, -40, -150, 80, 150, '#6A4428', '#40281A', { r: 8, line: 5 }); box(ctx, 90, -190, 80, 80, '#FFE9A0', '#C8B060', { r: 6, line: 5 }); box(ctx, -170, -190, 80, 80, '#FFE9A0', '#C8B060', { r: 6, line: 5 }); ctx.restore();
}
export function moonPhase(ctx, x, y, s, ph, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (ph === 'half') { ctx.save(); ctx.beginPath(); ctx.rect(0, -400, 400, 800); ctx.clip(); ctx.translate(0, 0); ctx.scale(1 / s, 1 / s); plateMoon(ctx, 0, 60, 1.0, { glow: o.glow ?? 1 }); ctx.restore(); }
  else plateMoon(ctx, 0, 60, 1.0, { glow: o.glow ?? 1 });
  ctx.restore();
}
// ======================= ELEVATOR STORY =======================
export function elevWall(ctx) {
  fill(ctx, [[-200, -200], [1280, -200], [1280, 2200], [-200, 2200]], '#C8A868');
  for (let i = 0; i < 4; i++) { box(ctx, -60 + i * 300, 160, 260, 1180, '#D8BA7C', '#A88A48', { r: 14, line: 6 }); }
  fill(ctx, [[-200, 1340], [1280, 1340], [1280, 2200], [-200, 2200]], '#5A4A38'); ln(ctx, [[-200, 1340], [1280, 1340]], 10);
  for (let i = 0; i < 8; i++) fill(ctx, ellipsePts(i * 180 + 60, 1500 + (i % 3) * 120, 80, 12, 14), 'rgba(255,255,255,0.08)');
  ln(ctx, [[-200, 980], [1280, 980]], 16, '#8A6A30'); ln(ctx, [[-200, 970], [1280, 970]], 6, '#E8D08A');
}
// button panel (close-up). o.press = index lit, o.label = text of last button
export function panel(ctx, x, y, s = 1, o = {}) {
  const lf = o.lf || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 560, 240);
  box(ctx, -200, -560, 400, 1120, '#B8BEC6', '#7A828C', { r: 34, line: 9 }); box(ctx, -150, -500, 300, 120, '#1A1A22', '#0A0A10', { r: 14, line: 5 });
  txt(ctx, o.floor || '3', 0, -410, { size: 90, fill: '#FF5A3A', line: null, shadow: false });
  const names = ['5', '4', '3', '2', '1']; names.forEach((n, i) => { const cy = -300 + i * 120; disc(ctx, 0, cy, 44, 44, o.press === i ? '#FFE07A' : '#E8ECF0', '#9AA2AC', 6); if (o.press === i) glow(ctx, 0, cy, 90, '#FFE07A', 0.6); txt(ctx, n, 0, cy + 16, { size: 48, fill: INK, line: null, shadow: false }); });
  const pr = o.press === 5; const lab = o.label || 'DO NOT'; const pulse = 0.5 + 0.5 * Math.sin(lf * 0.4);
  glow(ctx, 0, 380, 190 + (pr ? 60 : 0), '#FF4A3A', pr ? 0.8 : 0.3 + 0.2 * pulse);
  box(ctx, -130, 330, 260, 100, pr ? '#FFB0A0' : '#E83A2A', '#A01E14', { r: 22, line: 7 }); txt(ctx, lab, 0, 398, { size: lab.length > 4 ? 56 : 80, fill: '#FFF3DC', lw: 8, shadow: false });
  ctx.restore();
}
export function chicken(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale((o.flip ? -1 : 1) * s, s); const lf = o.lf || 0;
  sh(ctx, smooth([[-170, 0], [-190, -200], [-120, -400], [0, -440], [120, -400], [190, -200], [170, 0]], true, 8), '#FFFFFF', '#D8DEE8', 8);
  sh(ctx, smooth([[-60, -430], [-120, -520], [-60, -600], [0, -540], [60, -610], [120, -520], [60, -430]], true, 6), '#FFFFFF', '#D8DEE8', 7); // head
  for (let i = 0; i < 3; i++) sh(ctx, ellipsePts(-40 + i * 40, -620 - (i === 1 ? 24 : 0), 26, 36, 14), '#E83A2A', '#A01E14', 5);
  sh(ctx, [[-20, -530], [60, -510], [-20, -480]], '#F2B030', '#C88A10', 5); sh(ctx, smooth([[10, -480], [50, -440], [20, -400]], true, 5), '#E83A2A', '#A01E14', 4);
  for (const sd of [-1, 1]) { fill(ctx, ellipsePts(sd * 50 - 20, -548, 18, 20, 14), '#FFF'); stroke(ctx, ellipsePts(sd * 50 - 20, -548, 18, 20, 14), { w: 4, closed: true, raw: true }); fill(ctx, ellipsePts(sd * 50 - 14, -546, 7, 8, 10), INK); }
  ln(ctx, [[-90, -590], [-30, -566]], 9); ln(ctx, [[20, -566], [80, -590]], 9);
  if (o.suit !== false) { sh(ctx, [[-170, -350], [-50, -420], [0, -300], [50, -420], [170, -350], [190, 0], [-190, 0]], '#2C3E5C', '#141C2A', 7); sh(ctx, [[-14, -400], [14, -400], [22, -250], [0, -220], [-22, -250]], '#C8402A', '#8A2A1A', 4); sh(ctx, [[-50, -420], [0, -300], [-30, -330]], '#FFF', '#D8DEE8', 4); sh(ctx, [[50, -420], [0, -300], [30, -330]], '#FFF', '#D8DEE8', 4); }
  if (o.mouth) { ctx.save(); ctx.translate(20, -500 + Math.sin(lf * 0.8) * 4); sh(ctx, [[-20, 0], [60, 20], [-20, 36]], '#F2B030', '#C88A10', 5); ctx.restore(); }
  ctx.restore();
}
export function desk(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 0, 420, 20);
  box(ctx, -400, -50, 800, 50, '#5A3A22', '#3A2312', { r: 8, line: 7 }); box(ctx, -380, -360, 760, 320, '#7A4A2A', '#4E2E18', { r: 14, line: 8 });
  for (let i = 0; i < 3; i++) { box(ctx, -330 + i * 230, -330, 200, 120, '#8A5A36', '#5A3A22', { r: 8, line: 5 }); disc(ctx, -230 + i * 230, -270, 12, 12, '#E3C060', '#B89A30', 3); }
  box(ctx, -150, -420, 300, 70, '#E3C060', '#B89A30', { r: 8, line: 6 }); txt(ctx, o.sign || 'MANAGEMENT', 0, -368, { size: 42, fill: INK, line: null, shadow: false });
  ctx.restore();
}
export function bellhat(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); shadow(ctx, 0, 44, 90, 10); sh(ctx, [[-90, 30], [-70, -50], [70, -50], [90, 30]], '#C8402A', '#8A2A1A', 7); ln(ctx, [[-84, 0], [84, 0]], 8, '#E3C060'); disc(ctx, 0, -56, 14, 14, '#E3C060', '#B89A30', 4); ctx.restore(); }
export function cereal(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 40, 120, 10); sh(ctx, smooth([[-110, -20], [110, -20], [80, 50], [-80, 50]], true, 6), '#FFF3DC', '#D8C8A8', 6); fill(ctx, ellipsePts(0, -20, 108, 26, 24), '#F2F6FA'); for (let i = 0; i < 12; i++) disc(ctx, -80 + (i * 37) % 160, -24 + (i * 13) % 14, 12, 8, '#E8B050', '#B8802A', 3); box(ctx, 40, -90, 14, 80, '#C0C8CE', '#8A949E', { r: 6, line: 4 }); ctx.restore(); }
export function floorCard(ctx, x, y, w, h, label, col = '#FFF3DC') { box(ctx, x - w / 2, y - h / 2, w, h, col, 'rgba(120,80,40,0.25)', { r: 20, line: 8 }); txt(ctx, label, x, y + h * 0.18, { size: h * 0.46, fill: INK, line: null, shadow: false }); }
export function soup(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 90, 200, 14); sh(ctx, smooth([[-200, -20], [200, -20], [150, 90], [-150, 90]], true, 6), '#EAEFF3', '#B8C2CC', 7); fill(ctx, ellipsePts(0, -20, 198, 40, 30), '#E8A030'); for (let i = 0; i < 5; i++) disc(ctx, -120 + i * 60, -22 + (i % 2) * 8, 16, 10, '#F6D070', '#C89A30', 3); ctx.restore(); }
// ======================= PLANT STORY =======================
export function brenda(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const lf = o.lf || 0; shadow(ctx, 0, 4, 190, 14);
  const lean = Math.sin(lf * 0.12) * 0.04; ctx.save(); ctx.translate(0, -220); ctx.rotate(lean);
  const L = [[-30, -120, -150, -330], [30, -130, 150, -340], [0, -150, 10, -430], [-20, -80, -240, -150], [20, -80, 250, -160]];
  L.forEach(([a, b, cx, cy], i) => { stroke(ctx, smooth([[0, 0], [a, b], [cx, cy]], false, 6), { w: 14, color: '#3E8A3E', raw: true }); sh(ctx, ellipsePts(cx, cy, i === 2 ? 40 : 70, i === 2 ? 120 : 34, 20, i === 2 ? 0 : (cx > 0 ? -0.5 : 0.5)), '#5CB85C', '#2E7A3A', 6); });
  if (o.sharp !== false) { stroke(ctx, [[0, -60], [-10, -260], [-14, -520]], { w: 14, color: '#2E7A3A', raw: true }); sh(ctx, [[-44, -480], [-14, -640], [18, -480]], '#7AD87A', '#2E7A3A', 6); }
  ctx.restore();
  sh(ctx, [[-150, -230], [150, -230], [110, 0], [-110, 0]], '#C8643A', '#9A4420', 8); box(ctx, -170, -270, 340, 56, '#D8744A', '#A85430', { r: 12, line: 7 });
  face(ctx, 0, -120, 1.2, o.mood || 'angry', { mouth: o.mouth, look: o.look, shades: o.shades, blink: o.blink });
  if (o.coffee) { for (let i = 0; i < 3; i++) fill(ctx, ellipsePts(-90 + i * 90, -26, 36, 14, 14), '#5A3418'); }
  if (o.case !== false) { ctx.save(); ctx.translate(180, -80); ctx.rotate(-0.1); stroke(ctx, [[-30, -40], [-30, -70], [30, -70], [30, -40]], { w: 8, color: INK, raw: true }); box(ctx, -80, -50, 160, 110, '#6A4428', '#40281A', { r: 14, line: 6 }); box(ctx, -10, -10, 20, 24, '#E3C060', '#B89A30', { r: 4, line: 3 }); ctx.restore(); }
  ctx.restore();
}
export function dennis(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 4, 120, 12);
  sh(ctx, [[-90, -190], [90, -190], [70, 0], [-70, 0]], '#C8643A', '#9A4420', 7);
  const arm = (sd) => { sh(ctx, smooth([[sd * 70, -150], [sd * 150, -150], [sd * 160, -280], [sd * 120, -290], [sd * 112, -190], [sd * 70, -190]], true, 6), '#5CB85C', '#2E7A3A', 7); };
  sh(ctx, smooth([[-80, -190], [-90, -420], [-50, -520], [50, -520], [90, -420], [80, -190]], true, 8), '#5CB85C', '#2E7A3A', 8); arm(-1); arm(1);
  for (let i = 0; i < 18; i++) { const sx = -60 + (i % 6) * 24, sy = -240 - Math.floor(i / 6) * 90 - (i % 2) * 18; ln(ctx, [[sx, sy], [sx + (sx > 0 ? 12 : -12), sy - 14]], 4, '#E8F2D0'); }
  face(ctx, 0, -380, 1.05, o.mood || 'angry', { mouth: o.mouth, shades: false, blink: o.blink });
  stroke(ctx, ellipsePts(-34, -386, 24, 22, 16), { w: 4, closed: true, raw: true }); stroke(ctx, ellipsePts(34, -386, 24, 22, 16), { w: 4, closed: true, raw: true }); ln(ctx, [[-10, -386], [10, -386]], 4);
  sh(ctx, [[-14, -300], [14, -300], [22, -220], [0, -196], [-22, -220]], '#C8402A', '#8A2A1A', 4);
  ctx.restore();
}
export function duck(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale((o.flip ? -1 : 1) * s, s); shadow(ctx, 0, 6, 200, 14);
  sh(ctx, smooth([[-170, 0], [-190, -110], [-120, -200], [20, -190], [140, -120], [170, -40], [120, 0]], true, 8), '#FFD83A', '#D8A81A', 8);
  sh(ctx, smooth([[-190, -110], [-240, -150], [-220, -90]], true, 6), '#FFD83A', '#D8A81A', 6);
  ctx.save(); ctx.translate(70, -240); sh(ctx, ellipsePts(0, 0, 100, 94, 40), '#FFD83A', '#D8A81A', 8);
  sh(ctx, smooth([[60, 0], [180, -10], [186, 30], [60, 44]], true, 6), '#F28A30', '#C06010', 6); ln(ctx, [[62, 22], [176, 14]], 4);
  for (const ex of [10]) { fill(ctx, ellipsePts(ex, -30, 16, 18, 14), '#FFF'); stroke(ctx, ellipsePts(ex, -30, 16, 18, 14), { w: 4, closed: true, raw: true }); fill(ctx, ellipsePts(ex + 5, -28, 7, 8, 10), INK); }
  ln(ctx, [[-14, -62], [34, -52]], 8); if (o.mouth) fill(ctx, ellipsePts(110, 22, 40, 14, 12), '#6A2226');
  // wig
  const wig = '#F2EEE4'; for (let i = 0; i < 5; i++) sh(ctx, ellipsePts(-76 + i * 44, -88 - Math.sin(i * 1.3) * 10, 36, 34, 14), wig, '#C8C0B0', 5);
  for (let i = 0; i < 3; i++) sh(ctx, ellipsePts(-96, -50 + i * 40, 30, 22, 12), wig, '#C8C0B0', 5);
  ctx.restore();
  if (o.gavel !== false) { ctx.save(); ctx.translate(150, -60); ctx.rotate(o.gavelRot ?? -0.5); box(ctx, -8, -10, 16, 130, '#7A4A2A', '#5A3418', { r: 6, line: 5 }); box(ctx, -50, -50, 100, 50, '#8A5A36', '#5A3A22', { r: 10, line: 6 }); ctx.restore(); }
  ctx.restore();
}
export function bench(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 0, 440, 18); box(ctx, -420, -300, 840, 300, '#7A4A2A', '#4E2E18', { r: 14, line: 8 }); box(ctx, -450, -330, 900, 50, '#9A6A3A', '#6A4420', { r: 10, line: 7 }); for (let i = 0; i < 4; i++) box(ctx, -380 + i * 200, -250, 160, 200, '#8A5A36', '#5A3A22', { r: 8, line: 5 }); box(ctx, -130, -420, 260, 80, '#E3C060', '#B89A30', { r: 10, line: 6 }); txt(ctx, 'JUDGE', 0, -360, { size: 46, fill: INK, line: null, shadow: false }); ctx.restore(); }
export function calendar(ctx, x, y, s = 1, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); box(ctx, -230, -260, 460, 520, '#FFF8E8', '#E0D4B8', { r: 12, line: 8 }); box(ctx, -230, -260, 460, 90, '#C8402A', '#8A2A1A', { r: 12, line: 7 }); txt(ctx, o.title || 'THIS YEAR', 0, -190, { size: 50, fill: '#FFF3DC', line: null, shadow: false });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const cx = -175 + c * 70, cy = -100 + r * 80; stroke(ctx, rrect(cx - 28, cy - 28, 56, 56, 6), { w: 3, color: 'rgba(60,40,30,0.5)', closed: true, raw: true }); if (o.drops && (r * 6 + c) < o.drops) { fill(ctx, ellipsePts(cx, cy + 4, 10, 14, 10), '#7AC8F0'); } }
  ctx.restore();
}
export function mug(ctx, x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 0, 6, 100, 10); box(ctx, -70, -130, 140, 130, '#EAEFF3', '#B8C2CC', { r: 20, line: 7 }); stroke(ctx, smooth([[70, -100], [120, -90], [120, -40], [70, -30]], false, 6), { w: 12, color: INK, raw: true }); fill(ctx, rrect(-60, -120, 120, 26, 12), '#5A3418'); if (o.steam) for (let i = 0; i < 3; i++) { const k = ((o.lf || 0) * 0.03 + i / 3) % 1; ln(ctx, smooth([[-30 + i * 30, -140 - k * 80], [-20 + i * 30, -170 - k * 80], [-30 + i * 30, -200 - k * 80]], false, 6), 6, 'rgba(255,255,255,0.7)'); } ctx.restore(); }
export function wcan(ctx, x, y, s = 1, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  stroke(ctx, smooth([[-110, -150], [-40, -230], [60, -150]], false, 8), { w: 14, color: INK, raw: true });
  sh(ctx, smooth([[-110, -150], [100, -150], [110, 0], [-120, 0]], true, 8), '#4E8A5A', '#2E6A3A', 8);
  sh(ctx, [[90, -80], [250, -200], [270, -180], [100, -20]], '#4E8A5A', '#2E6A3A', 7); sh(ctx, [[250, -214], [290, -194], [270, -170], [240, -190]], '#4E8A5A', '#2E6A3A', 6);
  if (o.pour) { const lf = o.lf || 0; for (let i = 0; i < 9; i++) { const k = ((lf * 0.12 + i / 9) % 1); fill(ctx, ellipsePts(285 + k * 60, -190 + k * k * 650, 11, 16, 10), '#5A3418'); } }
  ctx.restore();
}
export function potFront(ctx, x, y, s = 1, label = 'NEEDS WATER') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); sh(ctx, [[-170, -260], [170, -260], [130, 0], [-130, 0]], '#C8643A', '#9A4420', 8); box(ctx, -190, -300, 380, 60, '#D8744A', '#A85430', { r: 12, line: 7 });
  ctx.save(); ctx.translate(0, -120); ctx.rotate(0.03); box(ctx, -130, -60, 260, 110, '#FFF6C8', '#E8D898', { r: 6, line: 5 }); txt(ctx, label, 0, 0, { size: 44, fill: '#2C3E5C', line: null, shadow: false }); ctx.restore(); ctx.restore();
}
export function window_(ctx, x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.sun) glow(ctx, 0, 0, 420, '#FFF0A0', 0.6); box(ctx, -200, -260, 400, 520, '#BFE4F5', '#8AC0DC', { r: 14, line: 10 }); ln(ctx, [[0, -260], [0, 260]], 10); ln(ctx, [[-200, 0], [200, 0]], 10); if (o.sun) { disc(ctx, 90, -150, 50, 50, '#FFE07A', '#F2B830', 5); } ctx.restore(); }
export function table(ctx, y0 = 1180) { fill(ctx, [[-200, y0], [1280, y0], [1280, 2200], [-200, 2200]], '#B07A48'); ln(ctx, [[-200, y0], [1280, y0]], 10); for (let i = 0; i < 6; i++) ln(ctx, [[-200, y0 + 80 + i * 120], [1280, y0 + 80 + i * 120]], 4, 'rgba(60,30,10,0.35)'); }
