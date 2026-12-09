// Unit 3 (Robotics) props, drawn in the v4 ink + cel style. Each draws around (x, y) at scale s.
import { INK, rng, lerp, clamp, stroke, shape, fill, ellipsePts, rrect, glow, linGrad, smooth, path, hatch } from '../ink.js';
import { box, disc, dropShadow, gear } from '../ep/props.js';
export { box, disc, gear };
const LT = [-0.6, -0.8];
const ORG = ['#E3A93A', '#B07A1E'], TEAL = ['#2E7D86', '#1D565D'], CRM = ['#EFE6D2', '#C9BC9E'], STEEL = ['#9AA4AE', '#68727C'], DARK = ['#3A3F47', '#22262B'], RED = ['#E25A3C', '#A83A22'];
export const COL = { ORG, TEAL, CRM, STEEL, DARK, RED };
const T = (ctx, x, y, s, rot = 0) => { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(s, s); };
const sh = (ctx, pts, c, line = 5, o = {}) => shape(ctx, pts, { base: c[0], shade: c[1], shadeOff: o.off || [-10, -10], line, lightFrom: LT, hl: o.hl, hlOff: o.hlOff });
// thick rounded link between two points (cel shaded)
export function link(ctx, a, b, w, c = ORG, line = 5) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(ang);
  sh(ctx, rrect(-w / 2, -w / 2, L + w, w, w / 2), c, line, { off: [0, -w * 0.22] });
  fill(ctx, rrect(w * 0.1, -w * 0.36, L * 0.85, w * 0.14, w * 0.07), 'rgba(255,255,255,0.22)');
  ctx.restore();
}
export function joint(ctx, x, y, r, c = DARK, lit = 0) {
  if (lit) glow(ctx, x, y, r * 3.2, '#FFE07A', 0.6 * lit);
  disc(ctx, x, y, r, r, c[0], c[1], 5); disc(ctx, x, y, r * 0.45, r * 0.45, lit ? '#FFE07A' : '#C8C0B0', '#8A8478', 3);
}
// ---------- the robot buddy "Rivet" (feet at y) ----------
export function rivet(ctx, x, y, s, lf = 0, o = {}) {
  T(ctx, x, y, s);
  const bob = Math.sin(lf * 0.12) * 6 * (o.still ? 0 : 1); const hi = o.hi || {};
  ctx.save(); ctx.filter = 'blur(10px)'; fill(ctx, ellipsePts(0, 4, 170, 26, 30), 'rgba(20,10,5,0.35)'); ctx.restore();
  // treads
  sh(ctx, rrect(-150, -86, 300, 86, 43), DARK, 6);
  for (let i = 0; i < 4; i++) { const wx = -105 + i * 70; disc(ctx, wx, -43, 28, 28, STEEL[0], STEEL[1], 4); stroke(ctx, [[wx + Math.cos(lf * 0.2 + i) * 20, -43 + Math.sin(lf * 0.2 + i) * 20], [wx - Math.cos(lf * 0.2 + i) * 20, -43 - Math.sin(lf * 0.2 + i) * 20]], { w: 4, raw: true }); }
  if (hi.act) { glow(ctx, 0, -43, 200, '#FF9A5A', 0.55 * hi.act); }
  ctx.translate(0, bob);
  // arms (behind body for the far one)
  const aL = o.armL ?? 0.35, aR = o.armR ?? -0.35, grip = o.grip ?? 0.5;
  const arm = (sd, a) => { const s0 = [sd * 128, -300]; const e0 = [s0[0] + sd * Math.cos(a) * 95, s0[1] + Math.sin(a) * 95 + 70]; const h0 = [e0[0] + sd * 40, e0[1] + 70];
    link(ctx, s0, e0, 34, TEAL); link(ctx, e0, h0, 30, TEAL); joint(ctx, e0[0], e0[1], 20, DARK, hi.act || 0);
    for (const f of [-1, 1]) stroke(ctx, [h0, [h0[0] + f * 22 * (0.6 + grip), h0[1] + 30], [h0[0] + f * 10, h0[1] + 52]], { w: 11, color: STEEL[1] }); };
  arm(-1, aL); arm(1, aR);
  // body
  dropShadow(ctx, rrect(-130, -330, 260, 250, 40), 10, 14, 12, 0.3);
  sh(ctx, rrect(-130, -330, 260, 250, 40), TEAL, 7, { off: [-18, -14] });
  joint(ctx, -128, -300, 22, DARK, hi.act || 0); joint(ctx, 128, -300, 22, DARK, hi.act || 0);
  // chest panel = controller
  const cg = hi.ctrl || 0; if (cg) glow(ctx, 0, -210, 170, '#7AF0FF', 0.7 * cg);
  sh(ctx, rrect(-82, -280, 164, 120, 16), CRM, 5);
  for (let i = 0; i < 3; i++) { const on = ((Math.floor(lf / 6) + i) % 3) === 0 || cg > 0.5; fill(ctx, ellipsePts(-46 + i * 46, -250, 13, 13, 16), on ? ['#E25A3C', '#FFC44A', '#4E8A5A'][i] : '#8A8070'); stroke(ctx, ellipsePts(-46 + i * 46, -250, 13, 13, 16), { w: 3, closed: true, raw: true }); }
  stroke(ctx, smooth([[-60, -200], [-30, -215], [0, -190], [30, -205], [60, -195]], false, 6), { w: 5, color: cg ? '#2E7D86' : '#6A6050', raw: true });
  // battery hatch
  fill(ctx, rrect(-50, -150, 100, 44, 8), hi.power ? '#9AF07A' : '#1D565D'); stroke(ctx, rrect(-50, -150, 100, 44, 8), { w: 4, closed: true, raw: true }); fill(ctx, rrect(-36, -140, 60 * (o.charge ?? 0.8), 24, 4), '#B8F08A');
  if (hi.power) glow(ctx, 0, -128, 120, '#B8F08A', 0.6 * hi.power);
  // neck + head
  sh(ctx, rrect(-30, -365, 60, 44, 8), STEEL, 5);
  const hy = -540; const tilt = o.tilt || 0; ctx.save(); ctx.translate(0, -360); ctx.rotate(tilt); ctx.translate(0, 360);
  // antenna = comms
  stroke(ctx, [[60, hy + 10], [80, hy - 60]], { w: 7 }); const ap = 0.6 + 0.4 * Math.sin(lf * 0.25);
  glow(ctx, 80, hy - 66, 50 + (hi.comms || 0) * 60, '#FF7A5A', 0.5 * ap + (hi.comms || 0) * 0.4); disc(ctx, 80, hy - 66, 16, 16, RED[0], RED[1], 4);
  if (hi.comms) for (let k = 1; k <= 3; k++) { const rr = 30 + ((lf * 3 + k * 25) % 75); stroke(ctx, smooth([[80 + rr * 0.7, hy - 66 - rr * 0.7], [80 + rr, hy - 66], [80 + rr * 0.7, hy - 66 + rr * 0.7]], false, 6), { w: 5, color: `rgba(255,122,90,${1 - rr / 105})`, raw: true }); }
  dropShadow(ctx, rrect(-125, hy, 250, 180, 56), 8, 12, 10, 0.3);
  sh(ctx, rrect(-125, hy, 250, 180, 56), CRM, 7, { off: [-16, -12] });
  // ear sensors
  for (const sd of [-1, 1]) { sh(ctx, rrect(sd > 0 ? 118 : -146, hy + 55, 28, 70, 12), ORG, 5); if (hi.sense) glow(ctx, sd * 140, hy + 90, 70, '#FFE07A', 0.6 * hi.sense); }
  // face screen
  const scr = rrect(-95, hy + 28, 190, 124, 40); fill(ctx, scr, '#1E2A30'); stroke(ctx, scr, { w: 5, closed: true, raw: true });
  if (hi.sense) glow(ctx, 0, hy + 90, 150, '#7AF0FF', 0.55 * hi.sense);
  const per = 90, d = (lf + 17) % per, bl = o.blink ?? (d < 4 ? [0.5, 1, 1, 0.5][d] : 0);
  const eyes = o.eyes || 'happy', lk = o.look || [0, 0];
  for (const sd of [-1, 1]) { const ex = sd * 42 + lk[0] * 14, ey = hy + 82 + lk[1] * 10;
    if (eyes === 'happy') stroke(ctx, smooth([[ex - 20, ey + 6], [ex, ey - 14 * (1 - bl)], [ex + 20, ey + 6]], false, 6), { w: 9, color: '#7AF0FF', raw: true });
    else { const ry = (eyes === 'wide' ? 26 : 19) * (1 - bl) + 2; fill(ctx, ellipsePts(ex, ey, eyes === 'wide' ? 20 : 15, ry, 20), '#7AF0FF'); glow(ctx, ex, ey, 40, '#7AF0FF', 0.4); } }
  const mo = o.mouth || 'smile';
  if (mo === 'smile') stroke(ctx, smooth([[-26, hy + 118], [0, hy + 130], [26, hy + 118]], false, 6), { w: 6, color: '#7AF0FF', raw: true });
  else if (mo === 'o') stroke(ctx, ellipsePts(0, hy + 124, 12, 10, 16), { w: 6, color: '#7AF0FF', closed: true, raw: true });
  else stroke(ctx, [[-22, hy + 124], [22, hy + 124]], { w: 6, color: '#7AF0FF', raw: true });
  fill(ctx, [[-95, hy + 40], [-20, hy + 30], [-95, hy + 100]], 'rgba(255,255,255,0.08)');
  ctx.restore();
  ctx.restore();
}
// ---------- articulated arm: base at (x,y); returns end point ----------
export function arm(ctx, x, y, s, ang, o = {}) {
  const L = o.L || [230, 200, 90]; const lit = o.lit || [];
  T(ctx, x, y, s);
  ctx.save(); ctx.filter = 'blur(8px)'; fill(ctx, ellipsePts(0, 6, 150, 22, 24), 'rgba(20,10,5,0.35)'); ctx.restore();
  sh(ctx, rrect(-120, -40, 240, 50, 14), DARK, 6); sh(ctx, rrect(-70, -110, 140, 80, 20), o.col || ORG, 6);
  let p = [0, -120], a = -Math.PI / 2; const pts = [p];
  ang.forEach((da, i) => { a += da; const q = [p[0] + Math.cos(a) * L[i], p[1] + Math.sin(a) * L[i]]; link(ctx, p, q, i === 2 ? 34 : 46, o.col || ORG); joint(ctx, p[0], p[1], i === 0 ? 34 : 28, DARK, lit[i] || 0); p = q; pts.push(q); });
  joint(ctx, p[0], p[1], 22, DARK, lit[3] || 0);
  // end effector
  const ee = o.ee || 'gripper', g = o.grip ?? 0.5; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a);
  if (o.eeGlow) glow(ctx, 30, 0, 110, '#FFE07A', 0.7 * o.eeGlow);
  if (ee === 'gripper') { sh(ctx, rrect(10, -26, 34, 52, 8), STEEL, 4); for (const f of [-1, 1]) sh(ctx, [[40, f * (8 + 22 * g)], [92, f * (6 + 18 * g)], [92, f * (20 + 18 * g)], [40, f * (26 + 22 * g)]], STEEL, 4); }
  else if (ee === 'welder') { sh(ctx, rrect(10, -20, 60, 40, 10), STEEL, 4); sh(ctx, [[66, -10], [120, -4], [120, 4], [66, 10]], DARK, 4); if (o.spark) { const r = rng(Math.floor(o.spark)); glow(ctx, 126, 0, 70, '#FFF0A0', 0.9); for (let i = 0; i < 9; i++) { const aa = r() * 6.28, ll = 20 + r() * 50; stroke(ctx, [[126, 0], [126 + Math.cos(aa) * ll, Math.sin(aa) * ll]], { w: 4, color: '#FFD24A', raw: true }); } } }
  else if (ee === 'suction') { sh(ctx, rrect(10, -16, 50, 32, 8), STEEL, 4); sh(ctx, [[56, -8], [100, -34], [100, 34], [56, 8]], DARK, 4); }
  else if (ee === 'spray') { sh(ctx, rrect(10, -20, 56, 40, 10), RED, 4); if (o.spark) for (let i = 0; i < 18; i++) { const r = rng(i * 7 + Math.floor(o.spark)); fill(ctx, ellipsePts(80 + r() * 90, (r() - 0.5) * (20 + r() * 90), 5, 5, 8), o.paint || 'rgba(46,125,134,0.7)'); } }
  ctx.restore();
  ctx.restore();
  return pts.map(([a2, b2]) => [x + a2 * s, y + b2 * s]);
}
// ---------- industrial configurations ----------
export function gantry(ctx, x, y, s, lf) {
  T(ctx, x, y, s);
  const px = Math.sin(lf * 0.05) * 140, py = Math.cos(lf * 0.037) * 40, pz = 60 + Math.sin(lf * 0.09) * 50;
  for (const sd of [-1, 1]) sh(ctx, rrect(sd * 220 - 16, -360, 32, 360, 6), STEEL, 5);
  sh(ctx, rrect(-250, -390, 500, 40, 8), DARK, 5);
  sh(ctx, rrect(-60 + px, -400, 120, 60, 10), ORG, 5);
  sh(ctx, rrect(-14 + px, -340, 28, 140 + pz, 6), STEEL, 4); sh(ctx, [[-24 + px, -200 + pz], [24 + px, -200 + pz], [6 + px, -170 + pz], [-6 + px, -170 + pz]], DARK, 4);
  sh(ctx, rrect(-200, -60, 400, 60, 6), CRM, 5); fill(ctx, ellipsePts(px, -60, 60, 10, 20), 'rgba(46,125,134,0.4)');
  for (const [lbl, xx, yy] of [['X', 270, -370], ['Y', -330, -160], ['Z', 40 + px, -260]]) { ctx.font = '44px Luckiest'; ctx.fillStyle = '#FFF3DC'; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.strokeText(lbl, xx, yy); ctx.fillText(lbl, xx, yy); }
  ctx.restore();
}
export function scara(ctx, x, y, s, lf) {
  T(ctx, x, y, s);
  sh(ctx, rrect(-90, -40, 180, 40, 10), DARK, 5); sh(ctx, rrect(-50, -330, 100, 300, 16), ORG, 6);
  const a1 = Math.sin(lf * 0.08) * 0.9, a2 = Math.sin(lf * 0.08 + 1.2) * 1.2;
  const j1 = [Math.cos(a1) * 200, -320], j2 = [j1[0] + Math.cos(a1 + a2) * 170, -300];
  link(ctx, [0, -330], j1, 52, ORG); joint(ctx, 0, -330, 30); link(ctx, j1, j2, 44, ORG); joint(ctx, j1[0], j1[1], 26);
  sh(ctx, rrect(j2[0] - 12, -300, 24, 150 + Math.max(0, Math.sin(lf * 0.16)) * 40, 6), STEEL, 4); joint(ctx, j2[0], j2[1], 20);
  // horizontal motion hint
  stroke(ctx, smooth([[-200, -420], [0, -450], [200, -420]], false, 8), { w: 6, color: 'rgba(255,243,220,0.8)', raw: true });
  ctx.restore();
}
export function delta(ctx, x, y, s, lf) {
  T(ctx, x, y, s);
  sh(ctx, [[-170, -420], [170, -420], [120, -370], [-120, -370]], DARK, 6);
  const px = Math.sin(lf * 0.22) * 90, py = -150 + Math.abs(Math.sin(lf * 0.22)) * -60;
  for (const k of [-1, 0, 1]) { const top = [k * 120, -380], el = [k * 190 + px * 0.3, -280 + (k === 0 ? 30 : 0)]; link(ctx, top, el, 26, ORG); stroke(ctx, [el, [px + k * 40, py]], { w: 9, color: STEEL[1] }); stroke(ctx, [[el[0] + 14, el[1]], [px + k * 40 + 14, py]], { w: 9, color: STEEL[1] }); joint(ctx, top[0], top[1], 16); }
  sh(ctx, rrect(px - 60, py - 10, 120, 28, 8), STEEL, 4);
  // light items on a belt
  sh(ctx, rrect(-260, -40, 520, 40, 20), DARK, 5);
  for (let i = 0; i < 6; i++) { const bx = ((i * 100 + lf * 6) % 560) - 280; box(ctx, bx - 16, -76, 32, 32, '#E8C890', '#B8985A', { r: 4, line: 3 }); }
  ctx.restore();
}
// ---------- mobile robots ----------
export function wheeled(ctx, x, y, s, lf, o = {}) {
  T(ctx, x, y, s);
  sh(ctx, rrect(-130, -150, 260, 100, 20), o.col || ORG, 6);
  for (const wx of [-85, 85]) { disc(ctx, wx, -40, 42, 42, DARK[0], DARK[1], 5); stroke(ctx, [[wx, -40], [wx + Math.cos(lf * 0.3) * 30, -40 + Math.sin(lf * 0.3) * 30]], { w: 5, color: '#C8C0B0', raw: true }); }
  sh(ctx, rrect(-40, -200, 80, 50, 10), STEEL, 4); fill(ctx, ellipsePts(20, -176, 12, 12, 12), '#7AF0FF');
  if (o.box) box(ctx, -80, -230, 120, 80, '#C8985A', '#8E6A3A', { r: 4 });
  ctx.restore();
}
export function tracked(ctx, x, y, s, lf) {
  T(ctx, x, y, s);
  sh(ctx, rrect(-150, -80, 300, 80, 40), DARK, 6);
  for (let i = 0; i < 4; i++) disc(ctx, -105 + i * 70, -40, 24, 24, STEEL[0], STEEL[1], 3);
  for (let i = 0; i < 14; i++) { const u = ((i / 14) + lf * 0.01) % 1; const xx = -150 + u * 300; stroke(ctx, [[xx, -84], [xx, -74]], { w: 5, raw: true }); }
  sh(ctx, rrect(-110, -170, 220, 90, 16), ['#6B8A4E', '#4A6234'], 6); sh(ctx, rrect(-20, -230, 40, 60, 8), STEEL, 4); disc(ctx, 0, -240, 30, 30, DARK[0], DARK[1], 4); fill(ctx, ellipsePts(10, -240, 12, 12, 12), '#7AF0FF');
  ctx.restore();
}
export function legged(ctx, x, y, s, lf) {
  T(ctx, x, y, s);
  const ph = lf * 0.25;
  const legs = [[-110, 0], [-70, Math.PI], [80, Math.PI], [120, 0]];
  legs.forEach(([hx, p], i) => { const sw = Math.sin(ph + p) * 0.35; const knee = [hx + Math.sin(sw) * 50 + 20, -140]; const foot = [hx + Math.sin(sw) * 70, -8 - Math.max(0, Math.cos(ph + p)) * 20]; link(ctx, [hx, -230], knee, 26, i % 2 ? STEEL : DARK); link(ctx, knee, foot, 22, i % 2 ? STEEL : DARK); joint(ctx, knee[0], knee[1], 14); });
  sh(ctx, rrect(-160, -290, 320, 90, 30), ORG, 6); sh(ctx, rrect(150, -300, 80, 60, 16), DARK, 5); fill(ctx, ellipsePts(205, -272, 12, 12, 12), '#7AF0FF');
  ctx.restore();
}
export function drone(ctx, x, y, s, lf, o = {}) {
  T(ctx, x, y + Math.sin(lf * 0.1) * 10, s);
  for (const sd of [-1, 1]) { stroke(ctx, [[0, 0], [sd * 150, -30]], { w: 16, color: DARK[0] }); const px = sd * 150; sh(ctx, rrect(px - 14, -56, 28, 30, 6), DARK, 4);
    const w = Math.abs(Math.cos(lf * 1.7 + sd)) * 90 + 10; fill(ctx, ellipsePts(px, -60, w, 9, 20), 'rgba(220,230,240,0.75)'); stroke(ctx, ellipsePts(px, -60, w, 9, 20), { w: 3, closed: true, raw: true }); }
  sh(ctx, rrect(-80, -30, 160, 60, 24), o.col || RED, 6); disc(ctx, 0, 40, 26, 22, DARK[0], DARK[1], 4); fill(ctx, ellipsePts(6, 40, 9, 9, 10), '#7AF0FF');
  if (o.spray) for (let i = 0; i < 26; i++) { const r = rng(i * 13 + (lf % 7)); fill(ctx, ellipsePts((r() - 0.5) * 220 * (r() * 1.5), 80 + r() * 220, 4, 6, 6), 'rgba(140,210,255,0.65)'); }
  ctx.restore();
}
export function vacuum(ctx, x, y, s, lf) {
  T(ctx, x, y, s);
  ctx.save(); ctx.filter = 'blur(6px)'; fill(ctx, ellipsePts(0, 4, 140, 20, 20), 'rgba(20,10,5,0.35)'); ctx.restore();
  shape(ctx, ellipsePts(0, -30, 140, 40, 40), { base: '#3A3F47', shade: '#22262B', shadeOff: [0, -10], line: 6 });
  shape(ctx, ellipsePts(0, -48, 120, 30, 40), { base: '#C9CFD6', shade: '#8A939C', shadeOff: [-10, -6], line: 5 });
  fill(ctx, ellipsePts(0, -52, 26, 10, 16), lf % 24 < 12 ? '#4E8A5A' : '#9AF07A');
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 110, -10); ctx.rotate(lf * 0.4 * sd); for (let k = 0; k < 3; k++) { ctx.rotate(2.09); stroke(ctx, [[0, 0], [34, 0]], { w: 4, color: '#8A7A6A', raw: true }); } ctx.restore(); }
  ctx.restore();
}
export function humanoid(ctx, x, y, s, lf, o = {}) {
  T(ctx, x, y, s);
  const sw = Math.sin(lf * 0.15) * (o.walk ? 0.3 : 0.05);
  ctx.save(); ctx.filter = 'blur(8px)'; fill(ctx, ellipsePts(0, 4, 110, 18, 20), 'rgba(20,10,5,0.35)'); ctx.restore();
  for (const [sd, a] of [[-1, sw], [1, -sw]]) { const hip = [sd * 40, -300], knee = [sd * 44 + Math.sin(a) * 70, -160], ft = [sd * 44 + Math.sin(a) * 110, -20]; link(ctx, hip, knee, 40, STEEL); link(ctx, knee, ft, 36, STEEL); joint(ctx, knee[0], knee[1], 18); sh(ctx, rrect(ft[0] - 36, -30, 72, 30, 10), DARK, 5); }
  for (const [sd, a] of [[-1, -sw], [1, sw]]) { const shd = [sd * 92, -470], el = [sd * 110 + Math.sin(a) * 50, -360], hd = [sd * 116 + Math.sin(a) * 80, -270]; link(ctx, shd, el, 32, STEEL); link(ctx, el, hd, 28, STEEL); joint(ctx, el[0], el[1], 15); disc(ctx, hd[0], hd[1], 20, 20, DARK[0], DARK[1], 4); }
  sh(ctx, rrect(-90, -500, 180, 220, 50), CRM, 6); sh(ctx, rrect(-55, -440, 110, 70, 14), STEEL, 4); fill(ctx, ellipsePts(0, -405, 16, 16, 16), '#7AF0FF'); glow(ctx, 0, -405, 40, '#7AF0FF', 0.4);
  sh(ctx, rrect(-18, -530, 36, 34, 6), STEEL, 4);
  sh(ctx, rrect(-70, -660, 140, 130, 50), CRM, 6); fill(ctx, rrect(-54, -630, 108, 50, 22), '#1E2A30'); for (const sd of [-1, 1]) fill(ctx, ellipsePts(sd * 24, -605, 11, 11, 12), '#7AF0FF');
  ctx.restore();
}
// ---------- home + smart appliances ----------
export function fridge(ctx, x, y, s) { T(ctx, x, y, s); sh(ctx, rrect(-110, -460, 220, 460, 20), CRM, 6); stroke(ctx, [[-110, -300], [110, -300]], { w: 5, raw: true }); for (const yy of [-380, -220]) sh(ctx, rrect(70, yy, 16, 70, 6), STEEL, 3); fill(ctx, rrect(-70, -440, 90, 54, 8), '#1E2A30'); txtS(ctx, '4°', -25, -400, 30, '#7AF0FF'); ctx.restore(); }
export function thermostat(ctx, x, y, s, temp = '21°', o = {}) { T(ctx, x, y, s); disc(ctx, 0, 0, 110, 110, STEEL[0], STEEL[1], 6); disc(ctx, 0, 0, 86, 86, '#1E2A30', '#141C20', 4); if (o.ring != null) { ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = '#FFA040'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 72, Math.PI * 0.75, Math.PI * (0.75 + 1.5 * o.ring)); ctx.stroke(); ctx.restore(); } txtS(ctx, temp, 0, 18, 56, '#FFC44A'); ctx.restore(); }
export function washer(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-130, -280, 260, 280, 18), CRM, 6); fill(ctx, rrect(-110, -265, 220, 40, 6), '#D8CCB0'); fill(ctx, ellipsePts(70, -245, 10, 10, 10), '#4E8A5A'); disc(ctx, 0, -110, 82, 82, STEEL[0], STEEL[1], 6); fill(ctx, ellipsePts(0, -110, 62, 62, 30), '#5AA0C8'); ctx.save(); ctx.translate(0, -110); ctx.rotate(lf * 0.2); for (let k = 0; k < 3; k++) { ctx.rotate(2.09); fill(ctx, ellipsePts(30, 0, 16, 10, 12), ['#E25A3C', '#FFC44A', '#FFF3DC'][k]); } ctx.restore(); ctx.restore(); }
export function speaker(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-60, -170, 120, 170, 46), DARK, 6); for (let i = 0; i < 5; i++) stroke(ctx, [[-36, -130 + i * 22], [36, -130 + i * 22]], { w: 3, color: '#55606A', raw: true }); fill(ctx, ellipsePts(0, -160, 40, 8, 16), lf % 30 < 15 ? '#7AF0FF' : '#3AB0D0'); for (let k = 1; k <= 2; k++) stroke(ctx, smooth([[80 + k * 22, -120 - k * 20], [96 + k * 28, -90], [80 + k * 22, -60 + k * 20]], false, 6), { w: 5, color: '#FFF3DC', raw: true }); ctx.restore(); }
export function bulb(ctx, x, y, s, on = 1) { T(ctx, x, y, s); if (on) glow(ctx, 0, -20, 160, '#FFE07A', 0.7 * on); shape(ctx, smooth([[-50, -40], [-60, -100], [-30, -150], [30, -150], [60, -100], [50, -40]], true, 5), { base: on ? '#FFE890' : '#E8E2D0', shade: on ? '#E8B830' : '#B8B0A0', shadeOff: [-10, -8], line: 5 }); sh(ctx, rrect(-30, -40, 60, 40, 6), STEEL, 4); ctx.restore(); }
export function lock(ctx, x, y, s, locked = 1) { T(ctx, x, y, s); stroke(ctx, smooth([[-40, -60], [-40, -120 - (locked ? 0 : 30)], [0, -150 - (locked ? 0 : 30)], [40, -120 - (locked ? 0 : 30)], [40, -60 - (locked ? 0 : 30)]], false, 8), { w: 18, color: STEEL[1] }); sh(ctx, rrect(-70, -80, 140, 100, 16), ORG, 6); fill(ctx, ellipsePts(0, -40, 12, 12, 12), INK); fill(ctx, rrect(-5, -40, 10, 30, 3), INK); ctx.restore(); }
export function camera(ctx, x, y, s, lf = 0, o = {}) { T(ctx, x, y, s, o.rot || 0); sh(ctx, rrect(-70, -40, 140, 80, 16), o.col || CRM, 5); disc(ctx, 50, 0, 36, 36, DARK[0], DARK[1], 5); fill(ctx, ellipsePts(54, -4, 16, 16, 16), '#5AB0D0'); fill(ctx, ellipsePts(60, -10, 6, 6, 8), '#FFFFFF'); fill(ctx, ellipsePts(-46, -22, 7, 7, 8), lf % 24 < 12 ? '#E25A3C' : '#7A2E22'); ctx.restore(); }
export function house(ctx, x, y, s) { T(ctx, x, y, s); sh(ctx, [[-260, -300], [0, -500], [260, -300]], RED, 7, { off: [0, -14] }); sh(ctx, rrect(-220, -310, 440, 310, 6), CRM, 7); sh(ctx, rrect(-40, -160, 80, 160, 6), ['#7A4E2E', '#4A2E1A'], 5); for (const wx of [-150, 150]) { fill(ctx, rrect(wx - 50, -240, 100, 90, 6), '#FFE6A0'); stroke(ctx, rrect(wx - 50, -240, 100, 90, 6), { w: 5, closed: true, raw: true }); stroke(ctx, [[wx, -240], [wx, -150]], { w: 4, raw: true }); } ctx.restore(); }
// ---------- sensors ----------
export function ultrasonic(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-90, -40, 180, 80, 10), TEAL, 5); for (const sd of [-1, 1]) { disc(ctx, sd * 45, 0, 32, 32, STEEL[0], STEEL[1], 4); fill(ctx, ellipsePts(sd * 45, 0, 18, 18, 14), '#3A3F47'); } for (let k = 0; k < 3; k++) { const r = 50 + ((lf * 4 + k * 40) % 120); stroke(ctx, smooth([[r * 0.5 + 60, -r * 0.6], [r + 60, 0], [r * 0.5 + 60, r * 0.6]], false, 6), { w: 6, color: `rgba(255,243,220,${1 - (r - 50) / 120})`, raw: true }); } ctx.restore(); }
export function irSensor(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-70, -36, 100, 72, 10), DARK, 5); fill(ctx, ellipsePts(20, 0, 16, 16, 14), '#E25A3C'); glow(ctx, 20, 0, 40, '#FF4A2A', 0.6); const L = 160 + Math.sin(lf * 0.2) * 20; ctx.save(); ctx.globalAlpha = 0.6; fill(ctx, [[30, -8], [30 + L, -30], [30 + L, 30], [30, 8]], 'rgba(255,80,60,0.45)'); ctx.restore(); ctx.restore(); }
export function lidar(ctx, x, y, s, lf) { T(ctx, x, y, s); for (let k = 0; k < 14; k++) { const a = lf * 0.12 + k * 0.45; const L = 180 + (k % 3) * 40; stroke(ctx, [[0, -40], [Math.cos(a) * L, -40 + Math.sin(a) * L * 0.4]], { w: 3, color: 'rgba(120,255,140,0.7)', raw: true }); fill(ctx, ellipsePts(Math.cos(a) * L, -40 + Math.sin(a) * L * 0.4, 6, 6, 8), '#9AFF8A'); } sh(ctx, rrect(-60, -30, 120, 30, 8), DARK, 5); shape(ctx, ellipsePts(0, -40, 50, 22, 24), { base: '#3A3F47', shade: '#22262B', shadeOff: [0, -6], line: 5 }); fill(ctx, rrect(-30, -50, 60, 14, 6), '#9AFF8A'); ctx.restore(); }
export function gps(ctx, x, y, s) { T(ctx, x, y, s); shape(ctx, smooth([[0, 0], [-60, -90], [-60, -140], [0, -180], [60, -140], [60, -90]], true, 6), { base: RED[0], shade: RED[1], shadeOff: [-10, -10], line: 6 }); fill(ctx, ellipsePts(0, -125, 26, 26, 16), '#FFF3DC'); stroke(ctx, ellipsePts(0, -125, 26, 26, 16), { w: 4, closed: true, raw: true }); ctx.restore(); }
export function thermometer(ctx, x, y, s, lvl = 0.6) { T(ctx, x, y, s); sh(ctx, rrect(-24, -200, 48, 180, 24), CRM, 5); disc(ctx, 0, -10, 40, 40, RED[0], RED[1], 5); fill(ctx, rrect(-10, -30 - 150 * lvl, 20, 150 * lvl + 20, 8), RED[0]); for (let i = 0; i < 5; i++) stroke(ctx, [[24, -60 - i * 28], [40, -60 - i * 28]], { w: 4, raw: true }); ctx.restore(); }
export function touchPad(ctx, x, y, s, lf) { T(ctx, x, y, s); const pr = Math.max(0, Math.sin(lf * 0.15)); sh(ctx, rrect(-90, -30, 180, 30, 8), DARK, 5); sh(ctx, rrect(-60, -50 + pr * 10, 120, 24, 8), ORG, 4); sh(ctx, rrect(-24, -190 + pr * 20, 48, 140, 24), ['#F2D2B0', '#C9A07A'], 5); if (pr > 0.7) for (const sd of [-1, 1]) stroke(ctx, [[sd * 80, -70], [sd * 120, -100]], { w: 6, raw: true }); ctx.restore(); }
export function encoder(ctx, x, y, s, lf) { T(ctx, x, y, s); ctx.save(); ctx.rotate(lf * 0.08); disc(ctx, 0, 0, 90, 90, STEEL[0], STEEL[1], 5); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; ctx.save(); ctx.rotate(a); fill(ctx, rrect(56, -6, 26, 12, 3), '#2A2D33'); ctx.restore(); } disc(ctx, 0, 0, 22, 22, DARK[0], DARK[1], 4); ctx.restore(); sh(ctx, rrect(70, -20, 50, 40, 6), TEAL, 4); glow(ctx, 75, 0, 30, '#FF4A2A', 0.6); ctx.restore(); }
export function gyro(ctx, x, y, s, lf) { T(ctx, x, y, s); for (let k = 0; k < 3; k++) { const a = lf * (0.05 + k * 0.03) + k; stroke(ctx, ellipsePts(0, 0, 90, Math.abs(Math.cos(a)) * 90 + 6, 40, k * 1.05), { w: 9, color: ['#E3A93A', '#2E7D86', '#E25A3C'][k], closed: true, raw: true }); } disc(ctx, 0, 0, 22, 22, DARK[0], DARK[1], 4); ctx.restore(); }
export function accel(ctx, x, y, s, lf) { T(ctx, x + Math.sin(lf * 0.4) * 6, y, s); sh(ctx, rrect(-60, -60, 120, 120, 14), DARK, 5); fill(ctx, rrect(-36, -36, 72, 72, 6), '#5A6470'); for (const [dx, dy] of [[1, 0], [0, -1], [-1, 0], [0, 1]]) { const a = [dx * 72, dy * 72], m = [dx * 100, dy * 100], e = [dx * 128, dy * 128]; stroke(ctx, [a, m, e], { w: 12, color: '#E3A93A', taper: [0.05, 0.05] }); fill(ctx, [[e[0] + dx * 18, e[1] + dy * 18], [e[0] - dy * 16, e[1] + dx * 16], [e[0] + dy * 16, e[1] - dx * 16]], '#E3A93A'); } ctx.restore(); }
export function currentSensor(ctx, x, y, s, lf) { T(ctx, x, y, s); stroke(ctx, smooth([[-160, 40], [-60, 40], [0, 0], [60, 40], [160, 40]], false, 6), { w: 12, color: '#D2803A' }); disc(ctx, 0, 0, 70, 70, CRM[0], CRM[1], 5); ctx.save(); ctx.translate(0, 10); ctx.rotate(-0.9 + Math.sin(lf * 0.1) * 0.5 + 0.9); stroke(ctx, [[0, 0], [0, -50]], { w: 6, color: RED[0], raw: true }); ctx.restore(); txtS(ctx, 'A', 0, 52, 30, INK, false); ctx.restore(); }
// ---------- actuators ----------
export function dcMotor(ctx, x, y, s, lf, o = {}) { T(ctx, x, y, s); sh(ctx, rrect(-110, -60, 180, 120, 30), o.col || STEEL, 6); for (let i = 0; i < 4; i++) stroke(ctx, [[-80 + i * 34, -60], [-80 + i * 34, 60]], { w: 3, color: 'rgba(20,14,10,0.4)', raw: true }); sh(ctx, rrect(70, -12, 60, 24, 6), DARK, 4); ctx.save(); ctx.translate(140, 0); ctx.rotate(lf * 0.4); sh(ctx, rrect(-6, -40, 12, 80, 4), ORG, 3); ctx.restore(); for (const sd of [-1, 1]) stroke(ctx, [[-110, sd * 20], [-150, sd * 30]], { w: 6, color: sd < 0 ? RED[0] : INK, raw: true }); ctx.restore(); }
export function servo(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-90, -60, 180, 120, 12), ['#3A6AAA', '#24487A'], 6); sh(ctx, rrect(-120, -20, 240, 20, 6), ['#3A6AAA', '#24487A'], 4); const a = Math.round(Math.sin(lf * 0.07) * 2) * 0.5; ctx.save(); ctx.translate(40, -60); ctx.rotate(a); sh(ctx, [[-14, 0], [-8, -110], [8, -110], [14, 0]], CRM, 4); ctx.restore(); disc(ctx, 40, -60, 18, 18, CRM[0], CRM[1], 4); ctx.save(); ctx.setLineDash([6, 8]); ctx.strokeStyle = 'rgba(255,243,220,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(40, -60, 130, -Math.PI / 2 - 1.1, -Math.PI / 2 + 1.1); ctx.stroke(); ctx.restore(); ctx.restore(); }
export function stepper(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-80, -80, 160, 160, 14), DARK, 6); for (const [cx, cy] of [[-56, -56], [56, -56], [-56, 56], [56, 56]]) fill(ctx, ellipsePts(cx, cy, 8, 8, 8), '#8A939C'); disc(ctx, 0, 0, 44, 44, STEEL[0], STEEL[1], 4); const a = Math.floor(lf / 8) * (Math.PI / 6); for (let i = 0; i < 12; i++) { const aa = i * Math.PI / 6; stroke(ctx, [[Math.cos(aa) * 54, Math.sin(aa) * 54], [Math.cos(aa) * 66, Math.sin(aa) * 66]], { w: 4, color: '#FFC44A', raw: true }); } stroke(ctx, [[0, 0], [Math.cos(a) * 40, Math.sin(a) * 40]], { w: 8, color: RED[0], raw: true }); ctx.restore(); }
export function hydraulic(ctx, x, y, s, lf) { T(ctx, x, y, s); const ext = 60 + Math.sin(lf * 0.06) * 50; sh(ctx, rrect(-160, -45, 200, 90, 16), ['#C8402A', '#8A2A1A'], 6); sh(ctx, rrect(40, -16, ext + 40, 32, 8), STEEL, 4); sh(ctx, rrect(70 + ext, -50, 30, 100, 8), DARK, 5); for (let i = 0; i < 2; i++) shape(ctx, smooth([[-90 + i * 70, 50], [-100 + i * 70, 76], [-90 + i * 70, 90], [-80 + i * 70, 76]], true, 4), { base: '#4A3A20', line: 3 }); ctx.restore(); }
export function pneumatic(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-200, -70, 110, 140, 50), ['#5AA0C8', '#3A7AA0'], 6); stroke(ctx, smooth([[-90, 0], [-50, -30], [-20, 0]], false, 6), { w: 10, color: DARK[0] }); const ext = (lf % 20) < 10 ? 90 : 20; sh(ctx, rrect(-20, -34, 160, 68, 12), CRM, 5); sh(ctx, rrect(140, -12, ext, 24, 6), STEEL, 4); if ((lf % 20) < 4) for (let i = 0; i < 4; i++) fill(ctx, ellipsePts(150 + i * 18, -50 - i * 10, 10 + i * 3, 8 + i * 2, 12), 'rgba(255,255,255,0.7)'); ctx.restore(); }
export function muscle(ctx, x, y, s, lf) { T(ctx, x, y, s); const k = 0.8 + Math.sin(lf * 0.1) * 0.2; for (let i = 0; i < 5; i++) stroke(ctx, smooth([[-150 * k, (i - 2) * 6], [0, (i - 2) * 22 / k], [150 * k, (i - 2) * 6]], false, 8), { w: 10, color: i % 2 ? '#E87A6A' : '#C8503A' }); for (const sd of [-1, 1]) disc(ctx, sd * 160 * k, 0, 20, 20, STEEL[0], STEEL[1], 4); ctx.restore(); }
export function sma(ctx, x, y, s, lf) { T(ctx, x, y, s); const k = 0.75 + Math.sin(lf * 0.1) * 0.25; const pts = []; for (let i = 0; i <= 80; i++) { const u = i / 80; pts.push([(u - 0.5) * 300 * k, Math.sin(u * 6.283 * 7) * 30]); } stroke(ctx, pts, { w: 9, color: '#C8C0B0' }); if (k < 0.7) glow(ctx, 0, 0, 120, '#FF8A3A', 0.4); ctx.restore(); }
// ---------- controllers + power ----------
function pcb(ctx, w, h, col) { sh(ctx, rrect(-w / 2, -h / 2, w, h, 14), col, 6); for (const [cx, cy] of [[-w / 2 + 18, -h / 2 + 18], [w / 2 - 18, -h / 2 + 18], [-w / 2 + 18, h / 2 - 18], [w / 2 - 18, h / 2 - 18]]) fill(ctx, ellipsePts(cx, cy, 8, 8, 10), '#E8E0C8'); const r = rng(w + h); for (let i = 0; i < 6; i++) { const y0 = -h / 2 + 30 + r() * (h - 60); stroke(ctx, [[-w / 2 + 30, y0], [-w / 2 + 60 + r() * 60, y0], [-w / 2 + 90 + r() * 60, y0 + (r() - 0.5) * 40]], { w: 3, color: 'rgba(255,230,150,0.45)', raw: true }); } }
export function microBoard(ctx, x, y, s, lf) { T(ctx, x, y, s); pcb(ctx, 300, 200, ['#2E7D86', '#1D565D']); for (let i = 0; i < 14; i++) fill(ctx, rrect(-130 + i * 19, -96, 12, 16, 2), '#2A2D33'); sh(ctx, rrect(-40, -40, 110, 80, 6), DARK, 4); sh(ctx, rrect(-160, 20, 60, 50, 6), STEEL, 4); fill(ctx, ellipsePts(110, 60, 8, 8, 8), lf % 24 < 12 ? '#9AF07A' : '#3A6A3A'); ctx.restore(); }
export function espBoard(ctx, x, y, s, lf) { T(ctx, x, y, s); pcb(ctx, 200, 280, ['#2A2D33', '#16181C']); sh(ctx, rrect(-70, -120, 140, 120, 8), STEEL, 4); stroke(ctx, [[-50, -100], [50, -100], [50, -80], [-30, -80], [-30, -60], [50, -60]], { w: 5, color: '#E8B830', raw: true }); for (let i = 0; i < 12; i++) for (const sd of [-1, 1]) fill(ctx, ellipsePts(sd * 86, -100 + i * 18, 5, 5, 8), '#E8B830'); fill(ctx, ellipsePts(0, 90, 7, 7, 8), lf % 18 < 9 ? '#5AB0FF' : '#24487A'); ctx.restore(); }
export function sbcBoard(ctx, x, y, s, lf) { T(ctx, x, y, s); pcb(ctx, 340, 220, ['#4E8A5A', '#2F5E3A']); sh(ctx, rrect(-60, -50, 100, 100, 6), DARK, 4); for (let i = 0; i < 2; i++) for (let j = 0; j < 20; j++) fill(ctx, rrect(-150 + j * 14, -100 + i * 14, 8, 8, 1), '#E8B830'); for (let k = 0; k < 2; k++) sh(ctx, rrect(110, -40 + k * 70, 70, 56, 4), STEEL, 4); sh(ctx, rrect(-170, 30, 40, 60, 4), STEEL, 3); ctx.restore(); }
export function plc(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-170, -150, 340, 300, 10), ['#B8BEC4', '#80888F'], 6); for (let r = 0; r < 2; r++) for (let i = 0; i < 10; i++) { fill(ctx, rrect(-150 + i * 30, r ? 110 : -134, 22, 22, 3), '#3A3F47'); fill(ctx, ellipsePts(-139 + i * 30, r ? 121 : -123, 5, 5, 6), '#C8C0B0'); } fill(ctx, rrect(-130, -80, 140, 80, 6), '#1E2A30'); for (let i = 0; i < 8; i++) fill(ctx, ellipsePts(50 + (i % 4) * 28, -60 + Math.floor(i / 4) * 30, 9, 9, 10), ((Math.floor(lf / 5) + i) % 3) ? '#4E8A5A' : '#9AF07A'); sh(ctx, rrect(-150, 20, 300, 60, 6), ['#4A5058', '#2E3238'], 4); ctx.restore(); }
export function battery(ctx, x, y, s, lvl = 0.8) { T(ctx, x, y, s); sh(ctx, rrect(-60, -180, 120, 180, 16), DARK, 6); sh(ctx, rrect(-24, -200, 48, 24, 6), STEEL, 4); for (let i = 0; i < 4; i++) fill(ctx, rrect(-42, -36 - i * 36, 84, 28, 6), i < lvl * 4 ? '#9AF07A' : '#3A4A3A'); ctx.restore(); }
export function antenna(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-50, -40, 100, 40, 8), DARK, 5); stroke(ctx, [[0, -40], [0, -170]], { w: 8 }); disc(ctx, 0, -176, 14, 14, RED[0], RED[1], 4); for (let k = 0; k < 3; k++) { const r = 30 + ((lf * 3 + k * 30) % 90); for (const sd of [-1, 1]) stroke(ctx, smooth([[sd * r * 0.6, -176 - r * 0.7], [sd * r, -176], [sd * r * 0.6, -176 + r * 0.7]], false, 6), { w: 5, color: `rgba(255,243,220,${1 - r / 120})`, raw: true }); } ctx.restore(); }
// ---------- control-system props ----------
export function toaster(ctx, x, y, s, lf, o = {}) { T(ctx, x, y, s); const up = o.up || 0; for (const sx of [-50, 40]) { shape(ctx, rrect(sx - 36, -230 - up * 90, 76, 120, 24), { base: o.burnt ? '#3A2A1A' : '#D8A060', shade: o.burnt ? '#1A120A' : '#A8703A', shadeOff: [-8, -8], line: 5 }); } sh(ctx, rrect(-150, -200, 300, 200, 50), STEEL, 7, { hl: '#E8EEF4', hlOff: [10, 10] }); fill(ctx, rrect(-110, -190, 80, 12, 4), '#2A2D33'); fill(ctx, rrect(10, -190, 80, 12, 4), '#2A2D33'); sh(ctx, rrect(150, -140, 30, 20, 6), DARK, 4); disc(ctx, -80, -80, 30, 30, DARK[0], DARK[1], 4); stroke(ctx, [[-80, -80], [-80 + Math.cos(o.dial ?? -1) * 22, -80 + Math.sin(o.dial ?? -1) * 22]], { w: 5, color: '#FFC44A', raw: true }); if (o.burnt) for (let i = 0; i < 4; i++) { const yy = -260 - ((lf * 3 + i * 40) % 160); shape(ctx, ellipsePts(-30 + Math.sin(yy * 0.05 + i) * 30, yy, 30 + i * 6, 22, 16), { base: 'rgba(80,80,80,0.6)', line: 0 }); } ctx.restore(); }
export function car(ctx, x, y, s, lf, o = {}) { T(ctx, x, y, s); sh(ctx, smooth([[-220, -40], [-210, -110], [-100, -120], [-40, -190], [100, -190], [160, -120], [230, -100], [230, -40]], true, 4), o.col || RED, 7); fill(ctx, [[-20, -175], [90, -175], [140, -122], [-80, -122]], '#9ADAF0'); stroke(ctx, [[-20, -175], [90, -175], [140, -122], [-80, -122]], { w: 5, closed: true, raw: true }); for (const wx of [-130, 140]) { disc(ctx, wx, -36, 46, 46, DARK[0], DARK[1], 6); disc(ctx, wx, -36, 20, 20, STEEL[0], STEEL[1], 4); stroke(ctx, [[wx, -36], [wx + Math.cos(lf * 0.5) * 18, -36 + Math.sin(lf * 0.5) * 18]], { w: 4, raw: true }); } ctx.restore(); }
export function gauge(ctx, x, y, s, v, label = '') { T(ctx, x, y, s); disc(ctx, 0, 0, 110, 110, CRM[0], CRM[1], 6); for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.8 + 1.4 * i / 10); stroke(ctx, [[Math.cos(a) * 80, Math.sin(a) * 80], [Math.cos(a) * 96, Math.sin(a) * 96]], { w: 4, raw: true }); } const a = Math.PI * (0.8 + 1.4 * clamp(v, 0, 1)); stroke(ctx, [[0, 0], [Math.cos(a) * 78, Math.sin(a) * 78]], { w: 8, color: RED[0], raw: true }); disc(ctx, 0, 0, 14, 14, DARK[0], DARK[1], 4); if (label) txtS(ctx, label, 0, 60, 30, INK, false); ctx.restore(); }
// ---------- farm + factory ----------
export function tractor(ctx, x, y, s, lf) { T(ctx, x, y, s); disc(ctx, -110, -110, 110, 110, DARK[0], DARK[1], 7); disc(ctx, -110, -110, 50, 50, ORG[0], ORG[1], 5); disc(ctx, 150, -60, 60, 60, DARK[0], DARK[1], 6); disc(ctx, 150, -60, 26, 26, ORG[0], ORG[1], 4); for (const [wx, wy, r] of [[-110, -110, 90], [150, -60, 48]]) for (let k = 0; k < 8; k++) { const a = k * 0.785 + lf * 0.1; stroke(ctx, [[wx + Math.cos(a) * r, wy + Math.sin(a) * r], [wx + Math.cos(a) * (r + 14), wy + Math.sin(a) * (r + 14)]], { w: 8, raw: true }); } sh(ctx, rrect(-60, -220, 260, 110, 16), ['#4E8A5A', '#2F5E3A'], 6); sh(ctx, rrect(-90, -360, 150, 160, 14), ['#4E8A5A', '#2F5E3A'], 6); fill(ctx, rrect(-70, -340, 110, 90, 8), '#9ADAF0'); stroke(ctx, rrect(-70, -340, 110, 90, 8), { w: 5, closed: true, raw: true }); lidar(ctx, -15, -360, 0.4, lf); stroke(ctx, [[140, -220], [140, -300]], { w: 14, color: DARK[0] }); ctx.restore(); }
export function plant(ctx, x, y, s, g = 1, fruit = 0) { T(ctx, x, y, s); stroke(ctx, smooth([[0, 0], [6, -60 * g], [-4, -120 * g]], false, 6), { w: 10, color: '#3A6A2E' }); for (const [lx, ly, a] of [[0, -50, -0.6], [0, -80, 0.7], [0, -110, -0.4]]) { ctx.save(); ctx.translate(lx, ly * g); ctx.rotate(a); shape(ctx, smooth([[0, 0], [40 * g, -20 * g], [80 * g, 0], [40 * g, 18 * g]], true, 4), { base: '#6AAA5A', shade: '#3F7A34', shadeOff: [0, -6], line: 4 }); ctx.restore(); } if (fruit) for (const [fx, fy] of [[-30, -90], [36, -70]]) disc(ctx, fx, fy * g, 18, 18, RED[0], RED[1], 4); ctx.restore(); }
export function soilSensor(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-40, -160, 80, 90, 12), TEAL, 5); fill(ctx, rrect(-26, -146, 52, 30, 4), '#1E2A30'); txtS(ctx, '32%', 0, -124, 22, '#9AF07A', false); for (const sd of [-1, 1]) stroke(ctx, [[sd * 18, -70], [sd * 18, 40]], { w: 10, color: STEEL[1] }); for (let i = 0; i < 4; i++) { const yy = -20 + ((lf * 2 + i * 30) % 80); fill(ctx, ellipsePts(90 + i * 24, yy, 7, 10, 10), 'rgba(90,170,230,0.85)'); } stroke(ctx, [[60, -40], [200, -40]], { w: 10, color: '#2A2D33' }); ctx.restore(); }
export function cow(ctx, x, y, s) { T(ctx, x, y, s); for (const lx of [-90, -50, 60, 100]) sh(ctx, rrect(lx - 14, -120, 28, 120, 10), CRM, 4); sh(ctx, rrect(-150, -260, 300, 160, 70), CRM, 6); for (const [bx, by, r] of [[-60, -200, 40], [40, -170, 30], [90, -230, 26]]) fill(ctx, ellipsePts(bx, by, r, r * 0.8, 16, 0.3, 4), '#2A2420'); sh(ctx, rrect(130, -300, 110, 100, 40), CRM, 6); fill(ctx, rrect(190, -250, 56, 46, 20), '#E8A8A0'); fill(ctx, ellipsePts(170, -270, 8, 8, 10), INK); for (const sd of [-1, 1]) stroke(ctx, [[160 + sd * 30, -300], [150 + sd * 50, -330]], { w: 10, color: '#C8B890' }); ctx.restore(); }
export function conveyor(ctx, x, y, w, lf, items = 'box') { ctx.save(); sh(ctx, rrect(x, y - 50, w, 50, 25), DARK, 6); for (let i = 0; i < w / 60; i++) disc(ctx, x + 30 + i * 60, y - 25, 16, 16, STEEL[0], STEEL[1], 3); for (let i = 0; i < w / 220; i++) { const bx = x + ((i * 220 + lf * 5) % w); if (items === 'box') box(ctx, bx, y - 140, 100, 90, '#C8985A', '#8E6A3A', { r: 6 }); else sh(ctx, rrect(bx, y - 110, 140, 60, 16), RED, 5); } ctx.restore(); }
export function shelf(ctx, x, y, s) { T(ctx, x, y, s); for (const sd of [-1, 1]) sh(ctx, rrect(sd * 160 - 10, -400, 20, 400, 4), STEEL, 4); for (let r = 0; r < 4; r++) { sh(ctx, rrect(-170, -100 * r - 14, 340, 14, 3), ORG, 3); for (let i = 0; i < 3; i++) box(ctx, -150 + i * 100, -100 * r - 84, 86, 70, '#C8985A', '#8E6A3A', { r: 4, line: 3 }); } ctx.restore(); }
export function cloudNet(ctx, x, y, s, lf) { T(ctx, x, y, s); shape(ctx, smooth([[-150, 40], [-170, -20], [-100, -70], [-40, -110], [40, -100], [90, -60], [160, -50], [170, 20], [120, 50]], true, 6), { base: '#F6F0E4', shade: '#C9C0B0', shadeOff: [-12, -10], line: 6 }); for (const [a, b] of [[-90, -10], [0, -40], [90, -10], [0, 20]]) disc(ctx, a, b, 16, 16, TEAL[0], TEAL[1], 3); for (const [p, q] of [[[-90, -10], [0, -40]], [[0, -40], [90, -10]], [[-90, -10], [0, 20]], [[0, 20], [90, -10]], [[0, -40], [0, 20]]]) stroke(ctx, [p, q], { w: 4, color: TEAL[1], raw: true }); ctx.restore(); }
// ---------- misc ----------
export function txtS(ctx, s, x, y, size, col = '#FFF3DC', outline = true) { ctx.save(); ctx.font = `${size}px Luckiest`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; if (outline) { ctx.lineWidth = size * 0.16; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); } ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }
export function scroll(ctx, x, y, w, h, rot, inner) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); dropShadow(ctx, rrect(-w / 2, -h / 2, w, h, 10), 12, 16, 12, 0.4); shape(ctx, rrect(-w / 2, -h / 2, w, h, 10), { base: '#F4E8CF', shade: '#D8C49E', shadeOff: [-14, -14], line: 6 }); for (const sd of [-1, 1]) sh(ctx, rrect(-w / 2 - 14, sd * h / 2 - 18, w + 28, 36, 18), ['#C9922A', '#8E6418'], 5); inner && inner(ctx); ctx.restore(); }
export function playScript(ctx, x, y, s) { T(ctx, x, y, s, -0.08); dropShadow(ctx, rrect(-120, -160, 240, 320, 8)); sh(ctx, rrect(-120, -160, 240, 320, 8), ['#F4E8CF', '#D8C49E'], 5); for (let i = 0; i < 8; i++) stroke(ctx, [[-90, -80 + i * 28], [lerp(40, 90, (i * 37 % 10) / 10), -80 + i * 28]], { w: 4, color: 'rgba(60,40,30,0.5)', raw: true }); txtS(ctx, 'THE PLAY', 0, -110, 40, '#C8402A', false); ctx.restore(); }
export function book(ctx, x, y, s) { T(ctx, x, y, s, 0.06); dropShadow(ctx, rrect(-110, -150, 220, 300, 10)); sh(ctx, rrect(-110, -150, 220, 300, 10), ['#2E4A6A', '#1E3248'], 6); fill(ctx, rrect(-110, -150, 30, 300, 6), '#1E3248'); disc(ctx, 20, -30, 50, 50, CRM[0], CRM[1], 4); for (const sd of [-1, 1]) fill(ctx, ellipsePts(20 + sd * 18, -34, 8, 10, 10), '#2E4A6A'); txtS(ctx, 'SCI-FI', 20, 100, 40, '#FFC44A', false); ctx.restore(); }
export function shakey(ctx, x, y, s, lf) { T(ctx, x, y, s); sh(ctx, rrect(-110, -170, 220, 130, 10), STEEL, 6); for (const wx of [-70, 70]) disc(ctx, wx, -30, 32, 32, DARK[0], DARK[1], 5); sh(ctx, rrect(-80, -320, 160, 150, 10), DARK, 6); stroke(ctx, [[0, -320], [0, -430]], { w: 14 }); sh(ctx, rrect(-60, -500, 120, 80, 10), STEEL, 5); disc(ctx, 30, -460, 22, 22, DARK[0], DARK[1], 4); fill(ctx, ellipsePts(34, -462, 9, 9, 10), '#7AF0FF'); stroke(ctx, [[-50, -430], [-120, -520]], { w: 6 }); ctx.restore(); }
export function rover(ctx, x, y, s, lf) { T(ctx, x, y, s); for (const wx of [-150, 0, 150]) { stroke(ctx, [[wx, -60], [wx * 0.6, -130]], { w: 12, color: STEEL[1] }); disc(ctx, wx, -50, 46, 46, DARK[0], DARK[1], 6); disc(ctx, wx, -50, 18, 18, STEEL[0], STEEL[1], 4); } sh(ctx, rrect(-170, -190, 340, 70, 10), ['#E8D8B0', '#B8A880'], 6); stroke(ctx, [[110, -190], [110, -320]], { w: 12, color: STEEL[1] }); sh(ctx, rrect(70, -370, 90, 56, 10), CRM, 5); fill(ctx, ellipsePts(130, -342, 12, 12, 12), '#2A2D33'); sh(ctx, [[-160, -200], [-40, -200], [-60, -260], [-150, -250]], ['#3A5A8A', '#24487A'], 4); ctx.restore(); }
export function target(ctx, x, y, r, hits, lf, at) { ctx.save(); ctx.translate(x, y); for (let i = 4; i >= 0; i--) disc(ctx, 0, 0, r * (i + 1) / 5, r * (i + 1) / 5, i % 2 ? '#FFF3DC' : '#E25A3C', i % 2 ? '#D8CCB0' : '#A83A22', 4); hits.forEach(([hx, hy], i) => { const e = lf - at - i * 5; if (e < 0) return; const sc = Math.min(1, e / 3); disc(ctx, hx * r, hy * r, 14 * sc, 14 * sc, '#2E7D86', '#1D565D', 3); }); ctx.restore(); }
export function weight(ctx, x, y, s, label) { T(ctx, x, y, s); sh(ctx, [[-90, 0], [-60, -130], [60, -130], [90, 0]], DARK, 6); stroke(ctx, smooth([[-30, -130], [-30, -170], [30, -170], [30, -130]], false, 6), { w: 14, color: DARK[1] }); txtS(ctx, label, 0, -40, 48, '#FFF3DC'); ctx.restore(); }
