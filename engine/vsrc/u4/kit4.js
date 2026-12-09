// Unit 4 (Drones + future trends) props, drawn in the same v4 ink + cel style. Each draws around (x, y) at scale s.
import { INK, rng, lerp, clamp, stroke, shape, fill, ellipsePts, rrect, glow, linGrad, smooth } from '../ink.js';
import { box, disc } from '../ep/props.js';
import { COL } from './kit.js';
const { ORG, TEAL, CRM, STEEL, DARK, RED } = COL;
const GRN = ['#4E8A5A', '#2E5E3A'], BLU = ['#4A7AB0', '#2E527E'], YEL = ['#F2C84A', '#C49A22'], WHT = ['#F4F0E6', '#C8C2B2'];
const T = (ctx, x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(s, s); };
const sh = (ctx, pts, c, line = 5, o = {}) => shape(ctx, pts, { base: c[0], shade: c[1], shadeOff: o.off || [-10, -10], line, lightFrom: [-0.6, -0.8] });
export const CWC = '#E3883A', CCWC = '#2E8D96';
// curved spin arrow around (0,0) radius r; dir +1 = clockwise on screen
export function spinArrow(ctx, r, dir, col, w = 9, lf = 0) {
  const a0 = -2.4 + lf * 0.0, a1 = a0 + 4.3; const pts = []; for (let i = 0; i <= 24; i++) { const a = dir > 0 ? lerp(a0, a1, i / 24) : lerp(a1, a0, i / 24); pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
  stroke(ctx, pts, { w, color: col, raw: true, taper: [0.1, 0.1] });
  const b = pts[pts.length - 1], p = pts[pts.length - 3], ang = Math.atan2(b[1] - p[1], b[0] - p[0]);
  for (const sd of [-1, 1]) stroke(ctx, [b, [b[0] - Math.cos(ang + sd * 0.55) * w * 2.6, b[1] - Math.sin(ang + sd * 0.55) * w * 2.6]], { w, color: col, raw: true, taper: [0.1, 0.3] });
}
// propeller seen from above (blur disc + two blades). dir = +1 CW, -1 CCW
export function propeller(ctx, x, y, s, lf, o = {}) {
  T(ctx, x, y, s); const dir = o.dir || 1, sp = o.spin ?? 1, L = o.len || 120;
  if (sp > 0.05) { fill(ctx, ellipsePts(0, 0, L, L, 40), `rgba(210,225,240,${0.18 + 0.16 * Math.min(1, sp)})`); }
  ctx.save(); ctx.rotate(lf * 0.9 * sp * dir + (o.rot || 0));
  for (const sd of [-1, 1]) { ctx.save(); ctx.rotate(sd > 0 ? 0 : Math.PI); sh(ctx, smooth([[0, 0], [L * 0.35, -L * 0.2], [L, -L * 0.12], [L * 1.02, L * 0.06], [L * 0.4, L * 0.16]], true, 6), o.col || DARK, 5); ctx.restore(); }
  ctx.restore(); disc(ctx, 0, 0, 20, 20, STEEL[0], STEEL[1], 4);
  if (o.arrow) { spinArrow(ctx, L * 1.2, dir, dir > 0 ? CWC : CCWC, 16); }
  ctx.restore();
}
// frame shapes seen from above: type 'X' | 'H' | '+'
export function frameTop(ctx, x, y, s, type = 'X', o = {}) {
  T(ctx, x, y, s); const c = o.col || DARK; const A = 210;
  const arms = type === '+' ? [[0, -A], [A, 0], [0, A], [-A, 0]] : type === 'H' ? [[-A, -A * 0.8], [A, -A * 0.8], [A, A * 0.8], [-A, A * 0.8]] : [[-A * 0.8, -A * 0.8], [A * 0.8, -A * 0.8], [A * 0.8, A * 0.8], [-A * 0.8, A * 0.8]];
  if (type === 'H') { stroke(ctx, [[-A, -A * 0.8], [-A, A * 0.8]], { w: 30, color: c[0] }); stroke(ctx, [[A, -A * 0.8], [A, A * 0.8]], { w: 30, color: c[0] }); stroke(ctx, [[-A, 0], [A, 0]], { w: 40, color: c[0] }); }
  else for (const [ax, ay] of arms) stroke(ctx, [[0, 0], [ax, ay]], { w: 34, color: c[0] });
  for (const [ax, ay] of arms) { disc(ctx, ax, ay, 34, 34, STEEL[0], STEEL[1], 5); }
  sh(ctx, rrect(-70, -70, 140, 140, 28), o.body || CRM, 6);
  ctx.restore();
}
// full multirotor from above: n = 4 or 6; rotors alternate CW/CCW. sp = spin speed (or array), arrows = show spin directions
export function multiTop(ctx, x, y, s, lf, o = {}) {
  const n = o.n || 4; T(ctx, x, y, s, o.rot || 0); const A = 230; const pos = [];
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / n; pos.push([Math.cos(a) * A, Math.sin(a) * A]); }
  for (const [px, py] of pos) stroke(ctx, [[0, 0], [px, py]], { w: 30, color: DARK[0] });
  sh(ctx, rrect(-72, -72, 144, 144, 30), o.body || ORG, 6); fill(ctx, rrect(-40, -62, 80, 26, 10), 'rgba(255,255,255,0.3)');
  if (o.front) { shape(ctx, [[-26, -96], [26, -96], [0, -130]], { base: '#E25A3C', line: 4 }); }
  pos.forEach(([px, py], i) => { const dir = (i % 2 === 0) ? 1 : -1; const sp = Array.isArray(o.sp) ? o.sp[i] : (o.sp ?? 1);
    disc(ctx, px, py, 28, 28, STEEL[0], STEEL[1], 5);
    propeller(ctx, px, py, 0.62 + (o.big || 0) * 0, lf, { dir, spin: sp, arrow: o.arrows, rot: i });
    if (o.nums) { const t = o.nums[i]; ctx.font = '40px Luckiest'; ctx.textAlign = 'center'; ctx.fillStyle = '#FFF3DC'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.strokeText(t, px, py + 15); ctx.fillText(t, px, py + 15); } });
  ctx.restore(); return pos.map(([px, py]) => [x + px * s, y + py * s]);
}
// brushless "outrunner" motor
export function bldc(ctx, x, y, s, lf, o = {}) {
  T(ctx, x, y, s);
  sh(ctx, rrect(-90, 30, 180, 36, 8), DARK, 5); // mount
  sh(ctx, rrect(-80, -90, 160, 130, 26), o.col || ['#B8C0C8', '#7E8890'], 6);
  for (let i = 0; i < 6; i++) stroke(ctx, [[-60 + i * 24, -82], [-60 + i * 24, 34]], { w: 3, color: 'rgba(30,40,50,0.35)', raw: true });
  fill(ctx, rrect(-62, -76, 124, 16, 8), 'rgba(255,255,255,0.35)');
  disc(ctx, 0, -92, 30, 14, STEEL[0], STEEL[1], 4); stroke(ctx, [[0, -100], [0, -150]], { w: 18, color: STEEL[1] });
  for (const [c, dx] of [['#E25A3C', -30], ['#E8B830', 0], ['#2E7D86', 30]]) stroke(ctx, [[dx, 66], [dx * 1.4, 120], [dx * 2, 150]], { w: 8, color: c });
  ctx.restore();
}
export function esc(ctx, x, y, s, lf) {
  T(ctx, x, y, s); sh(ctx, rrect(-90, -50, 180, 100, 10), GRN, 6);
  for (let i = 0; i < 3; i++) { sh(ctx, rrect(-70 + i * 54, -34, 40, 34, 4), DARK, 3); }
  for (let i = 0; i < 6; i++) stroke(ctx, [[-70 + i * 28, 14], [-70 + i * 28, 36]], { w: 4, color: '#C8B060', raw: true });
  fill(ctx, ellipsePts(66, -34, 7, 7, 10), lf % 30 < 15 ? '#FF6A4A' : '#8A2A1A');
  for (const [c, dx] of [['#E25A3C', -40], ['#E8B830', 0], ['#2E7D86', 40]]) stroke(ctx, [[dx, 50], [dx * 1.2, 80], [dx * 1.6, 100]], { w: 8, color: c });
  ctx.restore();
}
export function flightCtl(ctx, x, y, s, lf) {
  T(ctx, x, y, s); sh(ctx, rrect(-100, -100, 200, 200, 14), ['#3A5A9A', '#243A6A'], 6);
  for (const [dx, dy] of [[-76, -76], [76, -76], [-76, 76], [76, 76]]) disc(ctx, dx, dy, 9, 9, '#C8C0B0', '#8A8478', 3);
  sh(ctx, rrect(-48, -48, 96, 96, 8), DARK, 5); ctx.font = '34px Luckiest'; ctx.textAlign = 'center'; ctx.fillStyle = '#9AD0E0'; ctx.fillText('FC', 0, 12);
  for (let i = 0; i < 5; i++) { stroke(ctx, [[-70 + i * 35, -100], [-70 + i * 35, -118]], { w: 6, color: '#C8B060', raw: true }); stroke(ctx, [[-70 + i * 35, 100], [-70 + i * 35, 118]], { w: 6, color: '#C8B060', raw: true }); }
  fill(ctx, ellipsePts(78, 0, 8, 8, 10), lf % 24 < 12 ? '#7AF07A' : '#2E6E3A'); fill(ctx, ellipsePts(-78, 0, 8, 8, 10), lf % 36 < 18 ? '#FF6A4A' : '#8A2A1A');
  ctx.restore();
}
export function baro(ctx, x, y, s, lf) {
  T(ctx, x, y, s); sh(ctx, rrect(-80, -80, 160, 160, 18), CRM, 6); disc(ctx, 0, 0, 56, 56, '#FFFFFF', '#D8D8D8', 5);
  for (let i = 0; i < 9; i++) { const a = Math.PI * (0.8 + i * 0.05 * 5.5 / 1.1 * 0.2); }
  for (let i = 0; i <= 8; i++) { const a = -Math.PI * 1.15 + i * Math.PI * 1.3 / 8; stroke(ctx, [[Math.cos(a) * 42, Math.sin(a) * 42], [Math.cos(a) * 52, Math.sin(a) * 52]], { w: 4, raw: true }); }
  const na = -Math.PI * 0.5 + Math.sin(lf * 0.08) * 0.7; stroke(ctx, [[0, 0], [Math.cos(na) * 40, Math.sin(na) * 40]], { w: 7, color: '#C8402A', raw: true }); disc(ctx, 0, 0, 7, 7, INK, INK, 2);
  ctx.restore();
}
export function radioTx(ctx, x, y, s, lf) {
  T(ctx, x, y, s); stroke(ctx, [[-90, -70], [-110, -170]], { w: 9, color: DARK[0] });
  sh(ctx, smooth([[-170, -60], [-100, -90], [100, -90], [170, -60], [190, 40], [120, 90], [40, 70], [-40, 70], [-120, 90], [-190, 40]], true, 8), DARK, 7);
  for (const dx of [-70, 70]) { disc(ctx, dx, -10, 34, 34, '#1A1D22', '#0E1013', 4); stroke(ctx, [[dx, -10], [dx + Math.sin(lf * 0.1 + dx) * 12, -50]], { w: 12, color: '#E25A3C' }); disc(ctx, dx + Math.sin(lf * 0.1 + dx) * 12, -52, 14, 14, '#E25A3C', '#A83A22', 3); }
  fill(ctx, rrect(-34, -50, 68, 40, 6), '#9AD0A0'); stroke(ctx, rrect(-34, -50, 68, 40, 6), { w: 4, closed: true, raw: true });
  fill(ctx, ellipsePts(-20, 30, 9, 9, 10), '#E8B830'); fill(ctx, ellipsePts(20, 30, 9, 9, 10), '#7AD8E0');
  ctx.restore();
}
export function receiver(ctx, x, y, s, lf) {
  T(ctx, x, y, s); stroke(ctx, [[-30, -30], [-60, -120]], { w: 7, color: DARK[0] }); stroke(ctx, [[30, -30], [60, -120]], { w: 7, color: DARK[0] });
  sh(ctx, rrect(-70, -36, 140, 80, 10), ['#5A6A7A', '#3A4654'], 6); for (let i = 0; i < 4; i++) stroke(ctx, [[-45 + i * 30, 20], [-45 + i * 30, 40]], { w: 6, color: '#C8B060', raw: true });
  fill(ctx, ellipsePts(-40, -14, 7, 7, 10), lf % 20 < 10 ? '#7AF07A' : '#2E6E3A'); ctx.restore();
}
export function gimbalCam(ctx, x, y, s, lf) {
  T(ctx, x, y, s); const w = Math.sin(lf * 0.08) * 0.12;
  stroke(ctx, ellipsePts(0, 0, 96, 96, 40), { w: 14, color: STEEL[0], closed: true }); stroke(ctx, [[0, -96], [0, -130]], { w: 16, color: DARK[0] });
  ctx.save(); ctx.rotate(w); sh(ctx, rrect(-62, -40, 124, 80, 14), CRM, 5); disc(ctx, 24, 0, 30, 30, DARK[0], DARK[1], 5); fill(ctx, ellipsePts(30, -6, 9, 9, 10), '#7AF0FF'); ctx.restore();
  disc(ctx, -96, 0, 12, 12, '#E25A3C', '#A83A22', 3); disc(ctx, 96, 0, 12, 12, '#E25A3C', '#A83A22', 3); ctx.restore();
}
export function parcel(ctx, x, y, s) {
  T(ctx, x, y, s); sh(ctx, rrect(-90, -150, 180, 150, 8), ['#C99A5E', '#9A7040'], 6); fill(ctx, rrect(-20, -150, 40, 150, 0), 'rgba(240,225,170,0.85)'); stroke(ctx, rrect(-90, -150, 180, 150, 8), { w: 6, closed: true, raw: true });
  ctx.font = '34px Patrick'; ctx.textAlign = 'center'; ctx.fillStyle = INK; fill(ctx, rrect(30, -110, 50, 36, 3), '#FFF'); ctx.restore();
}
export function medBox(ctx, x, y, s) {
  T(ctx, x, y, s); sh(ctx, rrect(-90, -130, 180, 130, 14), WHT, 6); fill(ctx, rrect(-12, -108, 24, 86, 3), '#D23A26'); fill(ctx, rrect(-43, -77, 86, 24, 3), '#D23A26'); stroke(ctx, rrect(-90, -130, 180, 130, 14), { w: 6, closed: true, raw: true }); stroke(ctx, [[-30, -130], [-30, -160], [30, -160], [30, -130]], { w: 8, raw: true }); ctx.restore();
}
export function foodBag(ctx, x, y, s) {
  T(ctx, x, y, s); sh(ctx, [[-80, 0], [-92, -130], [92, -130], [80, 0]], ['#E8C890', '#C0A068'], 6); sh(ctx, rrect(-80, -170, 160, 46, 8), ['#E25A3C', '#A83A22'], 6);
  ctx.font = '46px Luckiest'; ctx.textAlign = 'center'; ctx.fillStyle = '#FFF3DC'; ctx.fillText('FOOD', 0, -66); ctx.restore();
}
// fixed-wing plane (3/4 side), moving props
export function plane(ctx, x, y, s, lf, o = {}) {
  T(ctx, x, y + Math.sin(lf * 0.07) * 6, s, o.rot || 0);
  sh(ctx, [[-30, -6], [100, -150], [160, -150], [90, -6]], ['#D8DEE4', '#A8B0B8'], 5); // far wing
  sh(ctx, smooth([[-230, 0], [-190, -30], [120, -34], [220, -4], [150, 26], [-190, 30]], true, 6), o.col || ['#F4F0E6', '#C8C2B2'], 6);
  sh(ctx, [[-210, -10], [-250, -100], [-190, -100], [-140, -24]], o.col2 || RED, 5); sh(ctx, [[-215, 6], [-260, 40], [-200, 40], [-150, 10]], ['#D8DEE4', '#A8B0B8'], 4);
  fill(ctx, smooth([[60, -30], [130, -28], [175, -8], [70, -4]], true, 4), '#9AD0E0');
  sh(ctx, [[-30, 10], [90, 150], [160, 150], [80, 10]], ['#E4E8EC', '#B0B8C0'], 5);
  disc(ctx, 226, -2, 12, 24, DARK[0], DARK[1], 4); const bl = Math.abs(Math.cos(lf * 1.3)) * 90 + 6; fill(ctx, ellipsePts(232, -2, 8, bl, 14), 'rgba(210,225,240,0.7)');
  ctx.restore();
}
// single-rotor helicopter
export function heli(ctx, x, y, s, lf, o = {}) {
  T(ctx, x, y + Math.sin(lf * 0.1) * 8, s);
  stroke(ctx, [[-60, -10], [-250, -30]], { w: 26, color: o.col?.[0] || RED[0] }); sh(ctx, [[-250, -30], [-290, -100], [-262, -104], [-226, -34]], RED, 5);
  stroke(ctx, [[-60, 70], [60, 70]], { w: 10, color: DARK[0] }); stroke(ctx, [[-30, 40], [-30, 70]], { w: 8, color: DARK[0] }); stroke(ctx, [[30, 40], [30, 70]], { w: 8, color: DARK[0] });
  sh(ctx, ellipsePts(0, 0, 100, 62, 36), o.col || RED, 6); fill(ctx, ellipsePts(46, -8, 44, 32, 20), '#9AD0E0'); stroke(ctx, ellipsePts(46, -8, 44, 32, 20), { w: 4, closed: true, raw: true });
  stroke(ctx, [[0, -60], [0, -84]], { w: 12, color: DARK[0] }); const bl = Math.abs(Math.cos(lf * 1.4)) * 250 + 40; fill(ctx, ellipsePts(0, -90, bl, 9, 24), 'rgba(210,225,240,0.6)'); stroke(ctx, [[-bl, -90], [bl, -90]], { w: 8, color: DARK[0], raw: true, taper: [0.2, 0.2] });
  fill(ctx, ellipsePts(-278, -62, 6, 40 * Math.abs(Math.cos(lf * 1.9)) + 6, 12), 'rgba(210,225,240,0.7)');
  ctx.restore();
}
// hybrid VTOL: wing + 4 lift rotors. mode 0 = hover (rotors spin), 1 = forward (pusher prop spins)
export function vtol(ctx, x, y, s, lf, o = {}) {
  const m = o.mode ?? 0; T(ctx, x, y + Math.sin(lf * 0.08) * 6, s, o.rot || 0);
  for (const dx of [-90, 90]) { stroke(ctx, [[dx, -2], [dx, -70]], { w: 10, color: DARK[0] }); }
  sh(ctx, smooth([[-230, 0], [-190, -30], [120, -34], [220, -4], [150, 26], [-190, 30]], true, 6), ['#F4F0E6', '#C8C2B2'], 6);
  sh(ctx, [[-210, -10], [-250, -90], [-190, -90], [-140, -24]], TEAL, 5);
  sh(ctx, [[-100, 8], [-50, 8], [-26, 130], [-190, 130]], ['#E4E8EC', '#B0B8C0'], 5, { off: [0, 0] });
  sh(ctx, [[40, 8], [150, 8], [210, 130], [60, 130]], ['#E4E8EC', '#B0B8C0'], 5, { off: [0, 0] });
  for (const dx of [-110, 110]) for (const dy of [-70, 70]) { /* lift rotors on booms */ }
  for (const [px, py] of [[-100, -74], [100, -74], [-90, 126], [130, 126]]) { stroke(ctx, [[px, py], [px, py + 6]], { w: 8, color: DARK[0] }); const w = Math.abs(Math.cos(lf * 1.7 + px)) * 80 + 20; if (m === 0) { fill(ctx, ellipsePts(px, py - 6, w, 10, 20), 'rgba(210,225,240,0.75)'); stroke(ctx, [[px - w, py - 6], [px + w, py - 6]], { w: 7, color: DARK[0], raw: true, taper: [0.2, 0.2] }); } else { stroke(ctx, [[px - 80, py - 6], [px + 80, py - 6]], { w: 7, color: DARK[0], raw: true, taper: [0.2, 0.2] }); } }
  disc(ctx, 226, -2, 12, 24, DARK[0], DARK[1], 4); if (m === 1) { const bl = Math.abs(Math.cos(lf * 1.3)) * 90 + 6; fill(ctx, ellipsePts(232, -2, 8, bl, 14), 'rgba(210,225,240,0.7)'); }
  ctx.restore();
}
export function gcs(ctx, x, y, s, lf) { // ground controller: laptop + radio
  T(ctx, x, y, s); sh(ctx, [[-130, 0], [130, 0], [160, 30], [-160, 30]], STEEL, 5); sh(ctx, rrect(-120, -170, 240, 170, 10), DARK, 6); fill(ctx, rrect(-104, -154, 208, 138, 4), '#2E5E8A');
  fill(ctx, [[-104, -16], [-30, -80], [20, -40], [60, -90], [104, -30], [104, -16]], '#4E8A5A'); const a = lf * 0.05; fill(ctx, ellipsePts(Math.cos(a) * 60, -80 + Math.sin(a * 1.3) * 20, 9, 9, 10), '#FFE07A'); stroke(ctx, [[0, -165], [0, -190]], { w: 5, raw: true });
  ctx.restore();
}
export function thermalPanel(ctx, x, y, w, h, lf) {
  ctx.save(); ctx.translate(x, y); ctx.save(); ctx.filter = 'blur(8px)'; fill(ctx, rrect(-w / 2 + 10, -h / 2 + 14, w, h, 14), 'rgba(20,10,5,0.4)'); ctx.restore();
  ctx.save(); const p = rrect(-w / 2, -h / 2, w, h, 14); ctx.beginPath(); p.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.clip();
  fill(ctx, rrect(-w / 2, -h / 2, w, h, 0), linGrad(ctx, 0, -h / 2, 0, h / 2, [[0, '#2A1A5A'], [1, '#4A2A7A']]));
  const px = Math.sin(lf * 0.04) * w * 0.12; const g = ctx.createRadialGradient(px, h * 0.05, 4, px, h * 0.05, h * 0.42); g.addColorStop(0, '#FFF6A0'); g.addColorStop(0.35, '#FF9A2A'); g.addColorStop(0.7, '#C8302A'); g.addColorStop(1, 'rgba(42,26,90,0)'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  fill(ctx, ellipsePts(px, -h * 0.22, h * 0.09, h * 0.09, 16), '#FFE070'); fill(ctx, rrect(px - h * 0.09, -h * 0.12, h * 0.18, h * 0.38, h * 0.08), '#FFB030');
  ctx.restore(); stroke(ctx, rrect(-w / 2, -h / 2, w, h, 14), { w: 7, closed: true, raw: true });
  ctx.font = '30px Luckiest'; ctx.fillStyle = '#FFF3DC'; ctx.textAlign = 'left'; ctx.fillText('THERMAL', -w / 2 + 18, -h / 2 + 38); fill(ctx, ellipsePts(w / 2 - 28, -h / 2 + 28, 8, 8, 10), lf % 24 < 12 ? '#FF4A3A' : '#7A1A12'); ctx.restore();
}
export function bridge(ctx, x, y, s) {
  T(ctx, x, y, s); sh(ctx, rrect(-300, -40, 600, 30, 4), ['#9AA4AE', '#68727C'], 5); for (const dx of [-190, 190]) { sh(ctx, rrect(dx - 18, -240, 36, 230, 4), ['#B8C0C8', '#7E8890'], 5); stroke(ctx, [[dx, -236], [dx > 0 ? 300 : -300, -40]], { w: 5, raw: true, color: '#6A727A' }); stroke(ctx, [[dx, -236], [dx > 0 ? -20 : 20, -40]], { w: 5, raw: true, color: '#6A727A' }); }
  for (let i = -5; i <= 5; i++) stroke(ctx, [[i * 50, -10], [i * 50, 40]], { w: 3, raw: true, color: '#6A727A' }); ctx.restore();
}
export function pylon(ctx, x, y, s) {
  T(ctx, x, y, s); stroke(ctx, [[-60, 0], [-12, -260]], { w: 10, color: '#7E8890' }); stroke(ctx, [[60, 0], [12, -260]], { w: 10, color: '#7E8890' });
  for (let i = 0; i < 5; i++) { const yy = -i * 52; stroke(ctx, [[-60 + i * 9.6, yy], [60 - i * 9.6, yy - 52]], { w: 5, color: '#9AA4AE', raw: true }); stroke(ctx, [[60 - i * 9.6, yy], [-60 + i * 9.6, yy - 52]], { w: 5, color: '#9AA4AE', raw: true }); }
  for (const dy of [-250, -190]) stroke(ctx, [[-110, dy], [110, dy]], { w: 12, color: '#7E8890' }); ctx.restore();
}
export function flame(ctx, x, y, s, lf) {
  T(ctx, x, y, s); const k = 1 + Math.sin(lf * 0.4) * 0.07; ctx.scale(k, 1 / k * 1.03);
  shape(ctx, smooth([[0, 0], [-60, -30], [-70, -90], [-30, -140], [-24, -200], [10, -150], [30, -230], [70, -130], [66, -60], [40, -10]], true, 8), { base: '#F0702A', shade: '#C84A18', shadeOff: [-8, -6], line: 5 });
  shape(ctx, smooth([[0, 0], [-30, -20], [-30, -70], [0, -100], [30, -60], [28, -20]], true, 8), { base: '#FFD24A', shade: '#E8A820', line: 4 }); ctx.restore();
}
export function clapper(ctx, x, y, s) {
  T(ctx, x, y, s); sh(ctx, rrect(-110, -90, 220, 140, 8), DARK, 6); ctx.save(); ctx.translate(-110, -90); ctx.rotate(-0.22); sh(ctx, rrect(0, -40, 220, 40, 6), ['#F4F0E6', '#C8C2B2'], 5);
  for (let i = 0; i < 5; i++) shape(ctx, [[i * 44 + 6, 0], [i * 44 + 30, 0], [i * 44 + 44, -40], [i * 44 + 20, -40]], { base: '#1E2126', line: 2 }); ctx.restore();
  ctx.font = '34px Luckiest'; ctx.fillStyle = '#FFF3DC'; ctx.textAlign = 'center'; ctx.fillText('ACTION', 0, 6); ctx.restore();
}
export function deer(ctx, x, y, s) {
  T(ctx, x, y, s); sh(ctx, ellipsePts(0, -90, 80, 44, 24), ['#B8844A', '#8A5E30'], 6);
  for (const dx of [-54, -24, 30, 58]) stroke(ctx, [[dx, -60], [dx + 4, -2]], { w: 14, color: '#8A5E30' });
  stroke(ctx, [[60, -110], [100, -170]], { w: 26, color: '#B8844A' }); sh(ctx, ellipsePts(106, -178, 30, 22, 20, -0.3), ['#B8844A', '#8A5E30'], 5);
  stroke(ctx, [[106, -196], [96, -240], [80, -250]], { w: 6, color: '#6A4A2A', raw: true }); stroke(ctx, [[112, -196], [122, -240], [138, -250]], { w: 6, color: '#6A4A2A', raw: true }); fill(ctx, ellipsePts(114, -182, 4, 4, 8), INK);
  for (const [dx, dy] of [[-20, -100], [10, -80], [-40, -80]]) fill(ctx, ellipsePts(dx, dy, 6, 6, 8), 'rgba(255,240,210,0.8)'); ctx.restore();
}
export function ant(ctx, x, y, s, lf, o = {}) {
  T(ctx, x, y, s, o.rot || 0); const w = Math.sin(lf * 0.5) * 8;
  for (const k of [-1, 0, 1]) for (const sd of [-1, 1]) stroke(ctx, [[k * 26, 0], [k * 26 + sd * 28, 24 + w * sd * (k + 2) * 0.1], [k * 26 + sd * 50, 44]], { w: 5, color: '#2A1A12', raw: true });
  for (const [dx, r] of [[-62, 24], [0, 18], [54, 22]]) shape(ctx, ellipsePts(dx, 0, r * 1.2, r, 18), { base: o.col || '#3A2418', shade: '#1E120A', shadeOff: [-4, -4], line: 4 });
  shape(ctx, ellipsePts(90, -4, 18, 16, 14), { base: o.col || '#3A2418', line: 4 }); stroke(ctx, [[96, -16], [118, -40]], { w: 4, raw: true }); stroke(ctx, [[88, -16], [100, -44]], { w: 4, raw: true }); ctx.restore();
}
export function bee(ctx, x, y, s, lf) {
  T(ctx, x, y + Math.sin(lf * 0.3) * 4, s); const w = Math.abs(Math.cos(lf * 2)) * 30 + 8;
  fill(ctx, ellipsePts(-8, -34, 26, w, 14), 'rgba(210,235,250,0.8)'); fill(ctx, ellipsePts(24, -34, 22, w * 0.9, 14), 'rgba(210,235,250,0.8)');
  shape(ctx, ellipsePts(0, 0, 46, 30, 20), { base: '#F2C84A', shade: '#C49A22', shadeOff: [-4, -4], line: 4 }); for (const dx of [-14, 8]) stroke(ctx, [[dx, -26], [dx, 26]], { w: 9, color: '#2A1E10', raw: true });
  fill(ctx, ellipsePts(36, -6, 5, 5, 8), INK); stroke(ctx, [[-46, 0], [-60, 6]], { w: 5, raw: true }); ctx.restore();
}
// soft gripper holding an egg: fingers curl by k (0 open, 1 closed)
export function softGrip(ctx, x, y, s, lf, k = 0.7, o = {}) {
  T(ctx, x, y, s); sh(ctx, rrect(-110, -250, 220, 70, 14), DARK, 6);
  if (o.egg !== false) { sh(ctx, ellipsePts(0, 20 - (o.lift || 0), 54, 70, 28), ['#FFF3DC', '#E8D8B8'], 5); }
  for (const sd of [-1, 1]) { const seg = []; let px = sd * (130 - 20 * k), py = -176, a = Math.PI / 2;
    for (let i = 0; i <= 10; i++) { seg.push([px, py]); a += sd * (0.005 + 0.06 * k) * (2 * i / 10); px += Math.cos(a) * 24; py += Math.sin(a) * 24; }
    stroke(ctx, seg, { w: 40, color: '#E86A8A', raw: true, taper: [0, 0.45] }); stroke(ctx, seg.map(([a2, b2]) => [a2 - 7 * sd, b2 - 3]), { w: 8, color: 'rgba(255,255,255,0.35)', raw: true, taper: [0.1, 0.5] }); }
  ctx.restore();
}
export function octopus(ctx, x, y, s, lf) {
  T(ctx, x, y, s); for (let i = 0; i < 6; i++) { const a0 = Math.PI * (0.18 + i * 0.13); const seg = []; let px = Math.cos(a0) * 50 * (i < 3 ? -1 : -1) , py = 30; px = -110 + i * 44; for (let j = 0; j <= 12; j++) { seg.push([px, py]); const ph = Math.sin(lf * 0.12 + i + j * 0.5) * 14; px += (i - 2.5) * 6 + ph * 0.5; py += 22; } stroke(ctx, seg, { w: 30, color: '#B8567A', raw: true, taper: [0, 0.8] }); }
  shape(ctx, smooth([[-100, 40], [-110, -40], [-60, -110], [0, -130], [60, -110], [110, -40], [100, 40]], true, 8), { base: '#C8668A', shade: '#9A3E60', shadeOff: [-10, -8], line: 6 });
  for (const dx of [-36, 36]) { fill(ctx, ellipsePts(dx, -30, 18, 22, 14), '#FFF'); fill(ctx, ellipsePts(dx + 3, -28, 8, 10, 10), INK); } ctx.restore();
}
export function tabletUI(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-120, -90, 240, 180, 14), DARK, 6); fill(ctx, rrect(-104, -74, 208, 148, 4), '#DFF0F4'); for (let i = 0; i < 3; i++) fill(ctx, rrect(-86 + i * 62, -52, 50, 36, 6), ['#E25A3C', '#E8B830', '#2E7D86'][i]); stroke(ctx, [[-86, 20], [86, 20]], { w: 6, raw: true, color: '#9AA8B0' }); stroke(ctx, [[-86, 46], [30, 46]], { w: 6, raw: true, color: '#9AA8B0' }); ctx.restore(); }
// sky + ground backdrop for outdoor drone scenes. kind: 'day' | 'night' | 'dusk'
export function sky(ctx, w, h, kind = 'day', lf = 0) {
  const g = kind === 'night' ? [[0, '#0E1230'], [1, '#2A2A5A']] : kind === 'dusk' ? [[0, '#5A4A8A'], [1, '#F0B070']] : [[0, '#7AB8E0'], [1, '#EAF2E4']];
  ctx.fillStyle = linGrad(ctx, 0, 0, 0, h, g); ctx.fillRect(-300, -200, w + 600, h + 400);
  if (kind === 'night') { const r = rng(5); for (let i = 0; i < 70; i++) { const tw = 0.5 + 0.5 * Math.sin(lf * 0.1 + i); fill(ctx, ellipsePts(r() * w, r() * h * 0.8, 2.5, 2.5, 6), `rgba(255,250,220,${0.4 + 0.5 * tw})`); } }
  else { const r = rng(3); for (let i = 0; i < 5; i++) { const cx = (r() * (w + 300) + lf * (0.4 + i * 0.1)) % (w + 300) - 150, cy = 90 + r() * 260; for (let k = 0; k < 4; k++) fill(ctx, ellipsePts(cx + k * 50, cy + Math.sin(k) * 12, 60, 34, 20), 'rgba(255,255,255,0.85)'); } }
}
export function hills(ctx, w, h, col1 = '#8AB86A', col2 = '#6A9A4E', y0 = 0.62) {
  shape(ctx, smooth([[-300, h * y0], [w * 0.25, h * (y0 - 0.08)], [w * 0.55, h * (y0 - 0.01)], [w * 0.85, h * (y0 - 0.09)], [w + 300, h * y0], [w + 300, h + 300], [-300, h + 300]], true, 8), { base: col1, shade: col2, shadeOff: [0, -16], line: 5 });
}
// small city: boxes with windows
export function city(ctx, x, y, s, night = false) {
  T(ctx, x, y, s); const cols = [['#B8A890', '#8A7C66'], ['#9AA4B0', '#6E7884'], ['#C8A07A', '#9A7852'], ['#A8B8A0', '#7A8A72']]; const r = rng(11);
  for (let i = 0; i < 7; i++) { const w = 100 + r() * 50, h = 140 + r() * 220, bx = -360 + i * 120; sh(ctx, rrect(bx, -h, w, h, 4), cols[i % 4], 5);
    for (let a = 0; a < 3; a++) for (let b = 0; b < Math.floor(h / 60); b++) fill(ctx, rrect(bx + 14 + a * 30, -h + 16 + b * 50, 18, 28, 2), night && r() > 0.4 ? '#FFE890' : '#B8D8E8'); }
  ctx.restore();
}
export function person(ctx, x, y, s, col = '#E25A3C', arms = 0) {
  T(ctx, x, y, s); stroke(ctx, [[-14, -60], [-18, 0]], { w: 14, color: '#3A3E46' }); stroke(ctx, [[14, -60], [18, 0]], { w: 14, color: '#3A3E46' }); sh(ctx, rrect(-26, -140, 52, 86, 14), [col, '#A83A22'], 5);
  stroke(ctx, [[-26, -126], [-40, -80 - arms * 60]], { w: 12, color: col }); stroke(ctx, [[26, -126], [40, -80 - arms * 60]], { w: 12, color: col }); disc(ctx, 0, -168, 24, 24, '#E8B890', '#C09068', 4); ctx.restore();
}
