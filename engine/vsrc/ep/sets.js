// Sets (cached parallax layers) and hero machines for Episode 1.
import { INK, rng, lerp, clamp, stroke, shape, fill, ellipsePts, rrect, glow, linGrad, layer, smooth, path, blotches, dryBrush, hatch, catenary } from '../ink.js';
import { cached } from './core.js';
import { box, disc, dropShadow, gear, tube, rack, punchCard, relay, crt } from './props.js';
export const PAD = 160, LW = 1920 + PAD * 2;
const LT = [-0.6, -0.8];

// ---------------- skylines ----------------
const SKY = {
  london: { top: '#1B2438', bot: '#6A6A7A', fog: 'rgba(200,190,170,0.35)', moon: [1500, 200] },
  berlin: { top: '#141A28', bot: '#4A3A44', fog: 'rgba(120,90,80,0.25)', moon: null, search: true },
  bletchley: { top: '#0F1626', bot: '#2E3A52', fog: 'rgba(150,170,190,0.18)', moon: [1580, 170] },
  philly: { top: '#3A5A8A', bot: '#F0C890', fog: 'rgba(255,220,180,0.2)', moon: null, sun: [1450, 760] },
  manchester: { top: '#6A7A8E', bot: '#D8C8B0', fog: 'rgba(220,210,200,0.35)', moon: null },
  belllabs: { top: '#4A7AAA', bot: '#E8D8B8', fog: 'rgba(255,255,255,0.15)', moon: null },
};
function bldg(c, x, w, h, col, base = 1000, o = {}) {
  const pts = o.pts ? o.pts.map(([a, b]) => [x + a, base - b]) : [[x, base], [x, base - h], [x + w, base - h], [x + w, base]];
  fill(c, pts, col); stroke(c, pts, { w: 4, closed: true, raw: true, color: 'rgba(20,14,10,0.7)' });
  if (o.win) { const r = rng(x | 0); for (let yy = base - h + 30; yy < base - 30; yy += 46) for (let xx = x + 18; xx < x + w - 22; xx += 38) if (r() < o.win) { fill(c, rrect(xx, yy, 16, 24, 2), '#FFC870'); glow(c, xx + 8, yy + 12, 26, '#FFB050', 0.35); } }
}
export function skyline(kind) { return SKYL(kind); }
const SKYC = {};
function SKYL(kind) {
  if (SKYC[kind]) return SKYC[kind];
  const S = SKY[kind]; const mk = () => { const c = layer(LW, 1080); return [c, c.getContext('2d')]; };
  const [sky, a] = mk(); a.fillStyle = linGrad(a, 0, 0, 0, 1080, [[0, S.top], [1, S.bot]]); a.fillRect(0, 0, LW, 1080);
  const r = rng(kind.length);
  if (S.top < '#3') for (let i = 0; i < 140; i++) { a.globalAlpha = 0.3 + r() * 0.6; fill(a, ellipsePts(r() * LW, r() * 600, 1.5 + r() * 2, 1.5 + r() * 2, 6), '#FFF6D8'); }
  a.globalAlpha = 1;
  if (S.moon) { glow(a, S.moon[0], S.moon[1], 260, '#FFF0C0', 0.5); fill(a, ellipsePts(S.moon[0], S.moon[1], 70, 70, 40), '#FFF3D0'); fill(a, ellipsePts(S.moon[0] + 20, S.moon[1] - 12, 16, 14, 16), 'rgba(200,190,160,0.5)'); }
  if (S.sun) glow(a, S.sun[0], S.sun[1], 700, '#FFE0A0', 0.8);
  blotches(a, 0, 0, LW, 1080, { count: 40, color: 'rgba(255,255,255,1)', alpha: 0.05, rmin: 100, rmax: 400, seed: 3 });
  const [back, b] = mk(), [mid, m] = mk(), [front, fr] = mk();
  const far = 'rgba(40,40,60,0.8)', near = '#1E1A22';
  if (kind === 'london') {
    for (let x = 0; x < LW; x += 90 + r() * 60) bldg(b, x, 80 + r() * 60, 140 + r() * 120, '#3A3E50', 900);
    // St Paul's dome
    const dx = 1180; bldg(b, dx - 160, 320, 200, '#3E4256', 900); fill(b, smooth([[dx - 130, 700], [dx - 110, 600], [dx, 545], [dx + 110, 600], [dx + 130, 700]], false, 8).concat([[dx + 130, 700]]), '#444860'); bldg(b, dx - 20, 40, 60, '#444860', 560); fill(b, [[dx - 6, 500], [dx + 6, 500], [dx, 470]], '#444860');
    for (let x = -40; x < LW; x += 150 + r() * 80) { const w = 120 + r() * 80, h = 180 + r() * 140; bldg(m, x, w, h, '#2A2C38', 1000, { win: 0.35 }); for (let k = 0; k < 3; k++) bldg(m, x + 14 + k * 26, 16, 40, '#2A2C38', 1000 - h); }
    // gas lamp + cobbles
    fill(fr, [[0, 1000], [LW, 1000], [LW, 1080], [0, 1080]], '#2A2420');
    for (let i = 0; i < 80; i++) fill(fr, ellipsePts(r() * LW, 1010 + r() * 70, 30, 9, 10), 'rgba(80,70,60,0.5)');
    for (const lx of [380, 1720]) { stroke(fr, [[lx, 1000], [lx, 640]], { w: 16, color: '#1A1A1E' }); box(fr, lx - 36, 590, 72, 70, '#2A2A30', '#1A1A1E', { r: 6 }); glow(fr, lx, 625, 220, '#FFC060', 0.7); fill(fr, rrect(lx - 22, 600, 44, 48, 6), '#FFE6A0'); }
  } else if (kind === 'berlin') {
    for (let x = 0; x < LW; x += 100 + r() * 60) bldg(b, x, 90 + r() * 60, 120 + r() * 140, '#2E2A36', 920);
    // Brandenburg Gate
    const gx = 1100; bldg(m, gx - 300, 600, 60, '#2A2630', 760); for (let i = 0; i < 6; i++) bldg(m, gx - 290 + i * 112, 30, 220, '#2A2630', 1000); bldg(m, gx - 310, 620, 30, '#2A2630', 790); bldg(m, gx - 60, 120, 50, '#2A2630', 710);
    for (let x = -40; x < LW; x += 170 + r() * 60) { if (Math.abs(x - gx) < 380) continue; bldg(m, x, 140 + r() * 40, 200 + r() * 120, '#221E28', 1000, { win: 0.15 }); }
    fill(fr, [[0, 1000], [LW, 1000], [LW, 1080], [0, 1080]], '#1E1A1C');
  } else if (kind === 'bletchley') {
    for (let x = -50; x < LW; x += 120 + r() * 80) fill(b, ellipsePts(x, 880, 120 + r() * 60, 110 + r() * 60, 24), '#1A2430');
    // mansion
    const mx = 900; bldg(m, mx - 420, 840, 260, '#2A2A34', 1000, { win: 0.5 });
    for (const [gx, gw, gh] of [[-420, 200, 120], [-120, 240, 160], [220, 200, 110]]) fill(m, [[mx + gx, 740], [mx + gx + gw / 2, 740 - gh], [mx + gx + gw, 740]], '#2A2A34');
    bldg(m, mx + 300, 70, 110, '#2A2A34', 640);
    for (let x = 0; x < LW; x += 260) { bldg(fr, x + 60, 200, 90, '#3A3426', 1040, { win: 0.6 }); fill(fr, [[x + 50, 950], [x + 160, 910], [x + 270, 950]], '#2A261E'); }
    fill(fr, [[0, 1035], [LW, 1035], [LW, 1080], [0, 1080]], '#1A1E14');
  } else if (kind === 'philly') {
    for (let x = 0; x < LW; x += 110 + r() * 60) bldg(b, x, 100 + r() * 80, 160 + r() * 220, '#8A7A8A', 960);
    const ix = 1000; bldg(m, ix - 360, 720, 180, '#8A4A3A', 1000, { win: 0.0 }); for (let i = 0; i < 9; i++) fill(m, rrect(ix - 330 + i * 78, 860, 30, 60, 4), '#F2E8D0');
    bldg(m, ix - 70, 140, 160, '#8A4A3A', 820); bldg(m, ix - 50, 100, 90, '#E8E0D0', 660); fill(m, [[ix - 50, 570], [ix, 470], [ix + 50, 570]], '#E8E0D0'); stroke(m, [[ix, 470], [ix, 420]], { w: 6 });
    fill(m, ellipsePts(ix, 730, 26, 26, 20), '#F2E8D0'); stroke(m, ellipsePts(ix, 730, 26, 26, 20), { w: 4, closed: true, raw: true });
    fill(fr, [[0, 1000], [LW, 1000], [LW, 1080], [0, 1080]], '#5A4A3A');
    for (const tx of [200, 1900]) { stroke(fr, [[tx, 1000], [tx, 760]], { w: 22, color: '#3A2A1E' }); fill(fr, ellipsePts(tx, 700, 160, 130, 24, 0, 0.1, 3), '#3E5A2E'); }
  } else if (kind === 'manchester') {
    for (let x = 0; x < LW; x += 160 + r() * 80) { bldg(b, x, 140, 140 + r() * 80, '#8A5A4A', 950); if (r() < 0.6) bldg(b, x + 50, 30, 260 + r() * 120, '#7A4A3A', 950); }
    for (let x = -40; x < LW; x += 240 + r() * 60) { bldg(m, x, 220, 240 + r() * 80, '#9A4A32', 1000, { win: 0.5 }); }
    bldg(m, 1300, 46, 520, '#7A3A26', 1000);
    for (let i = 0; i < 6; i++) fill(m, ellipsePts(1330 + i * 50, 440 - i * 40, 40 + i * 12, 30 + i * 8, 20), `rgba(200,190,180,${0.5 - i * 0.07})`);
    fill(fr, [[0, 1000], [LW, 1000], [LW, 1080], [0, 1080]], '#4A3A32');
  } else {
    for (let x = 0; x < LW; x += 200) fill(b, ellipsePts(x, 900, 160, 120, 24), '#6A8A5A');
    bldg(m, 400, 1400, 300, '#C8B8A0', 1000, { win: 0.0 }); for (let i = 0; i < 18; i++) fill(m, rrect(440 + i * 76, 760, 40, 70, 3), '#5A7A9A');
    fill(fr, [[0, 1000], [LW, 1000], [LW, 1080], [0, 1080]], '#6A7A5A');
  }
  // fog bands
  for (const [c, y] of [[b, 880], [m, 980]]) { c.fillStyle = linGrad(c, 0, y - 160, 0, y + 60, [[0, 'rgba(0,0,0,0)'], [1, S.fog]]); c.fillRect(0, y - 160, LW, 220); }
  SKYC[kind] = { sky, back, mid, front, search: S.search };
  return SKYC[kind];
}

// ---------------- rooms ----------------
// o: {wall, wallShade, style:'stripes'|'brick'|'wood'|'plaster'|'tile', floor, window:'night'|'day'|'fog'|null, winX, lamp:'oil'|'bulb'|'candle'|'chandelier'|null, lampX, extraBack(ctx), extraFront(ctx)}
const ROOMC = {};
export function room(key, o) {
  if (ROOMC[key]) return ROOMC[key];
  const back = layer(LW, 1080), b = back.getContext('2d'); b.translate(PAD, 0);
  const front = layer(LW, 1080), f = front.getContext('2d'); f.translate(PAD, 0);
  const r = rng(key.length * 3);
  b.fillStyle = o.wall; b.fillRect(-PAD, 0, LW, 1080);
  if (o.style === 'stripes') for (let x = -PAD; x < 1920 + PAD; x += 70) fill(b, [[x, 0], [x + 30, 0], [x + 30, 760], [x, 760]], o.wallShade);
  if (o.style === 'brick') for (let y = 0; y < 780; y += 44) for (let x = -PAD - (y / 44 % 2) * 50; x < 1920 + PAD; x += 100) { fill(b, rrect(x + 3, y + 3, 94, 38, 4), r() < 0.5 ? o.wallShade : o.wall); }
  if (o.style === 'wood') for (let x = -PAD; x < 1920 + PAD; x += 120) { fill(b, [[x, 0], [x + 4, 0], [x + 4, 780], [x, 780]], 'rgba(30,15,5,0.4)'); }
  if (o.style === 'tile') { for (let y = 380; y < 780; y += 50) for (let x = -PAD; x < 1920 + PAD; x += 50) stroke(b, rrect(x, y, 50, 50, 2), { w: 2, closed: true, raw: true, color: 'rgba(60,70,70,0.35)' }); }
  blotches(b, -PAD, 0, LW, 780, { count: 60, color: 'rgba(0,0,0,1)', alpha: 0.06, rmin: 60, rmax: 260, seed: 4 });
  // wainscot / skirting
  if (o.wainscot) { box(b, -PAD - 10, 620, LW + 20, 160, o.wainscot, 'rgba(0,0,0,0.3)', { r: 2, line: 5 }); for (let x = -PAD + 40; x < 1920 + PAD; x += 220) stroke(b, rrect(x, 645, 180, 110, 6), { w: 3, closed: true, raw: true, color: 'rgba(20,10,5,0.5)' }); }
  // window
  if (o.window) {
    const wx = o.winX ?? 1400, wy = 140, ww = 340, wh = 420;
    box(b, wx - 20, wy - 20, ww + 40, wh + 40, '#5A3A26', '#3A2418', { r: 6 });
    const sky = o.window === 'night' ? ['#1B2438', '#3A4A6A'] : o.window === 'fog' ? ['#9AA0A8', '#C8C4BC'] : ['#8AC0E0', '#E0F0F0'];
    fill(b, rrect(wx, wy, ww, wh, 3), linGrad(b, 0, wy, 0, wy + wh, [[0, sky[0]], [1, sky[1]]]));
    if (o.window === 'night') { fill(b, ellipsePts(wx + ww * 0.7, wy + 90, 34, 34, 24), '#FFF3D0'); glow(b, wx + ww * 0.7, wy + 90, 120, '#FFF0C0', 0.4); }
    if (o.winView) { b.save(); path(b, rrect(wx, wy, ww, wh, 3)); b.clip(); o.winView(b, wx, wy, ww, wh); b.restore(); }
    stroke(b, [[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], { w: 12, color: '#5A3A26' }); stroke(b, [[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], { w: 12, color: '#5A3A26' });
    fill(b, [[wx + 20, wy + 20], [wx + 110, wy + 20], [wx + 20, wy + 160]], 'rgba(255,255,255,0.15)');
    if (o.curtain) for (const sd of [-1, 1]) shape(b, smooth([[wx + ww / 2 + sd * (ww / 2 + 30), wy - 40], [wx + ww / 2 + sd * (ww / 2 - 40), wy - 40], [wx + ww / 2 + sd * (ww / 2 - 10), wy + wh * 0.5], [wx + ww / 2 + sd * (ww / 2 - 50), wy + wh + 40], [wx + ww / 2 + sd * (ww / 2 + 40), wy + wh + 40]], true, 4), { base: o.curtain, shade: 'rgba(0,0,0,0.3)', shadeOff: [sd * 16, 0], line: 5 });
  }
  if (o.frames) for (const [fx, fy, fw, fh, col] of o.frames) { box(b, fx, fy, fw, fh, '#C9922A', '#8E6418', { r: 4 }); fill(b, rrect(fx + 14, fy + 14, fw - 28, fh - 28, 2), col || '#7A8A6A'); }
  if (o.shelf) { const [sx, sy, sw] = o.shelf; box(b, sx, sy, sw, 22, '#6A4A30', '#4A3220'); for (let x = sx + 10; x < sx + sw - 30;) { const w = 20 + r() * 22, h = 70 + r() * 50; box(b, x, sy - h, w, h, ['#7A2E2E', '#2E4A6A', '#4E6A3A', '#8A6A2E', '#5A3A5A'][Math.floor(r() * 5)], 'rgba(0,0,0,0.3)', { r: 3, line: 3 }); x += w + 4; } }
  // floor
  const fy = 780;
  b.fillStyle = linGrad(b, 0, fy, 0, 1080, [[0, o.floorFar || o.floor], [1, o.floor]]); b.fillRect(-PAD, fy, LW, 300);
  for (let i = -12; i <= 12; i++) stroke(b, [[960 + i * 120, fy], [960 + i * 260, 1080]], { w: 3, color: 'rgba(20,10,5,0.35)', taper: [0.05, 0.05] });
  for (const y of [830, 900, 990]) stroke(b, [[-PAD, y], [1920 + PAD, y]], { w: 2, color: 'rgba(20,10,5,0.25)', taper: [0.05, 0.05] });
  stroke(b, [[-PAD, fy], [1920 + PAD, fy]], { w: 8, color: 'rgba(20,10,5,0.6)' });
  o.extraBack && o.extraBack(b);
  // lights
  if (o.lamp === 'chandelier') { const lx = o.lampX ?? 960; stroke(b, [[lx, 0], [lx, 120]], { w: 6 }); for (let k = -3; k <= 3; k++) { const cx = lx + k * 50, cy = 150 - Math.abs(k) * 6; glow(b, cx, cy - 20, 90, '#FFC060', 0.6); fill(b, rrect(cx - 6, cy - 30, 12, 30, 3), '#FFF0D0'); } stroke(b, smooth([[lx - 160, 150], [lx, 190], [lx + 160, 150]], false, 6), { w: 10, color: '#C9922A' }); glow(b, lx, 160, 700, '#FFB050', 0.25); }
  if (o.lamp === 'bulb') for (const lx of (o.lampXs || [o.lampX ?? 960])) { stroke(b, [[lx, 0], [lx, 160]], { w: 5 }); shape(b, [[lx - 70, 200], [lx - 30, 150], [lx + 30, 150], [lx + 70, 200]], { base: '#3A4A3A', shade: '#223022', shadeOff: [0, -8], line: 5 }); fill(b, ellipsePts(lx, 205, 22, 16, 16), '#FFF0C0'); glow(b, lx, 220, 500, '#FFE0A0', 0.35); }
  if (o.lamp === 'oil' || o.lamp === 'candle') { const lx = o.lampX ?? 400, ly = o.lampY ?? 560; glow(b, lx, ly, 600, '#FFB050', 0.35); }
  o.extraFront && o.extraFront(f);
  ROOMC[key] = { back, front };
  return ROOMC[key];
}

// ---------------- hero machines ----------------
const BRASS = ['#D29A3A', '#8A5A1A'];
export function wheelColumn(ctx, x, y, n, rx, lf, seed = 1, spin = 0) {
  const ry = rx * 0.32, th = rx * 0.42, gap = th * 1.5;
  stroke(ctx, [[x, y - n * gap - 30], [x, y + 20]], { w: rx * 0.18, color: '#6A4A20' });
  const r = rng(seed);
  for (let i = n - 1; i >= 0; i--) {
    const cy = y - i * gap; const d = Math.floor(r() * 10 + (spin ? lf * spin * (1 + i * 0.3) : 0)) % 10;
    fill(ctx, [[x - rx, cy], [x - rx, cy + th], ...ellipsePts(x, cy + th, rx, ry, 30).filter(([px, py]) => py >= cy + th).sort((a, b) => b[0] - a[0]).reverse(), [x + rx, cy + th], [x + rx, cy]], BRASS[1]);
    shape(ctx, [[x - rx, cy], ...ellipsePts(x, cy + th, rx, ry, 30).filter(([px, py]) => py >= cy + th).sort((a, b) => a[0] - b[0]), [x + rx, cy]].map(([a, b2], k) => [a, b2]), { base: '#B07A28', shade: '#7A4C14', shadeOff: [rx * 0.2, 0], line: 3 });
    shape(ctx, ellipsePts(x, cy, rx, ry, 30), { base: BRASS[0], shade: BRASS[1], shadeOff: [-rx * 0.1, -ry * 0.2], line: 3 });
    ctx.font = `${th * 0.9}px Luckiest`; ctx.textAlign = 'center'; ctx.fillStyle = '#2A1A0A';
    for (const k of [-1, 0, 1]) { ctx.save(); ctx.translate(x + k * rx * 0.55, cy + th * 0.85); ctx.scale(1 - Math.abs(k) * 0.4, 1); ctx.fillText(String((d + k + 10) % 10), 0, 0); ctx.restore(); }
  }
}
export function diffEngine(ctx, x, y, s, lf, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const cols = o.cols || 3, frac = o.built ?? 1;
  box(ctx, -cols * 90 - 40, -40, cols * 180 + 80, 50, '#5A3A20', '#3A2410', { r: 6 });
  for (const sx of [-cols * 90 - 20, cols * 90 + 20]) box(ctx, sx - 14, -560, 28, 540, '#4A3018', '#2A1A08', { r: 6 });
  box(ctx, -cols * 90 - 40, -600, cols * 180 + 80, 46, '#5A3A20', '#3A2410', { r: 6 });
  for (let c = 0; c < cols; c++) wheelColumn(ctx, -cols * 90 + 90 + c * 180, -80, Math.max(1, Math.round(6 * frac)), 62, lf, c + 3, o.spin || 0);
  if (o.crank) { const a = lf * 0.15; stroke(ctx, [[cols * 90 + 40, -300], [cols * 90 + 40 + Math.cos(a) * 60, -300 + Math.sin(a) * 60]], { w: 14, color: '#6A4A20' }); disc(ctx, cols * 90 + 40 + Math.cos(a) * 60, -300 + Math.sin(a) * 60, 16, 16, '#3A2410', '#2A1A08', 3); }
  ctx.restore();
}
// blueprint sheet (cyanotype) with drawFn inside
export function blueprintSheet(ctx, x, y, w, h, rot, inner, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const p = rrect(-w / 2, -h / 2, w, h, 8); dropShadow(ctx, p, 16, 22, 16, 0.4);
  shape(ctx, p, { base: '#2A5A8A', shade: '#1E4470', shadeOff: [-14, -14], line: 6, dry: { color: '#fff', alpha: 0.05, angle: 0.3, len: 60, width: 3, density: 0.002, seed: 4 } });
  b2grid(ctx, w, h);
  ctx.strokeStyle = '#DDEEFF'; ctx.fillStyle = '#DDEEFF'; inner && inner(ctx);
  if (o.title) { ctx.font = '44px Patrick'; ctx.textAlign = 'right'; ctx.fillStyle = '#DDEEFF'; ctx.fillText(o.title, w / 2 - 30, h / 2 - 30); }
  ctx.restore();
}
function b2grid(ctx, w, h) { ctx.save(); ctx.strokeStyle = 'rgba(220,235,255,0.12)'; ctx.lineWidth = 1.5; for (let x = -w / 2; x < w / 2; x += 40) { ctx.beginPath(); ctx.moveTo(x, -h / 2); ctx.lineTo(x, h / 2); ctx.stroke(); } for (let y = -h / 2; y < h / 2; y += 40) { ctx.beginPath(); ctx.moveTo(-w / 2, y); ctx.lineTo(w / 2, y); ctx.stroke(); } ctx.restore(); }
export const bl = (ctx, pts, w = 4, closed = false) => stroke(ctx, pts, { w, color: '#DDEEFF', closed, raw: true, taper: closed ? [0, 0] : [0.05, 0.05] });
export function blueEngine(ctx, kind, lf, hi = null) {
  if (kind === 'diff') {
    bl(ctx, rrect(-300, -230, 600, 420, 6), 5, true);
    for (let c = 0; c < 4; c++) for (let i = 0; i < 6; i++) { bl(ctx, ellipsePts(-220 + c * 145, -170 + i * 62, 52, 16, 24), 3, true); }
    for (let c = 0; c < 4; c++) bl(ctx, [[-220 + c * 145, -200], [-220 + c * 145, 180]], 3);
    return;
  }
  // analytical engine plan: store (left columns) + mill (right ring) + card readers
  const sA = hi === 'store' ? 1 : 0, mA = hi === 'mill' ? 1 : 0;
  if (sA) glow(ctx, -260, 0, 300, '#FFE080', 0.35 + 0.1 * Math.sin(lf * 0.3));
  if (mA) glow(ctx, 300, 0, 260, '#FFE080', 0.35 + 0.1 * Math.sin(lf * 0.3));
  for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) bl(ctx, ellipsePts(-520 + i * 60, -110 + j * 220, 22, 8, 16), 3, true);
  bl(ctx, rrect(-560, -170, 560, 340, 8), 4, true);
  bl(ctx, [[-560, 0], [0, 0]], 6);
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; bl(ctx, ellipsePts(300 + Math.cos(a) * 140, Math.sin(a) * 140, 24, 24, 16), 3, true); }
  bl(ctx, ellipsePts(300, 0, 60, 60, 30), 4, true); bl(ctx, ellipsePts(300, 0, 190, 190, 60), 3, true);
  for (let k = 0; k < 3; k++) { ctx.save(); ctx.translate(500 + k * 0, 230 + k * 0); ctx.restore(); }
  for (let k = 0; k < 3; k++) bl(ctx, rrect(160 + k * 90, 230, 70, 40, 4), 3, true);
  ctx.font = '50px Luckiest'; ctx.textAlign = 'center'; ctx.fillStyle = '#DDEEFF'; ctx.fillText('STORE', -280, -200); ctx.fillText('MILL', 300, -210);
  ctx.font = '30px Patrick'; ctx.fillText('CARDS', 280, 310);
}
export function loom(ctx, x, y, s, lf, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const W = 700;
  // frame
  for (const sx of [-W / 2, W / 2 - 40]) box(ctx, sx, -820, 40, 820, '#7A5030', '#4A3018', { r: 4 });
  box(ctx, -W / 2 - 30, -860, W + 60, 50, '#7A5030', '#4A3018', { r: 6 });
  box(ctx, -W / 2 - 30, -320, W + 60, 34, '#7A5030', '#4A3018', { r: 6 });
  // jacquard head with card chain
  box(ctx, -180, -1080, 360, 220, '#6A4428', '#442A14', { r: 10 });
  const off = (lf * (o.cardSpeed ?? 2)) % 60;
  for (let k = -1; k < 12; k++) {
    const t = (k * 60 + off) / 660; const ang = lerp(-2.6, 0.5, t);
    const cx = 220 + Math.cos(ang) * 200, cy = -1000 + Math.sin(ang) * 260;
    punchCard(ctx, cx, cy, 150, ang + Math.PI / 2, null, { seed: k + 20 + Math.floor((lf * 2 + 600) / 60), cols: 10, rows: 3 });
  }
  // hooks / warp threads
  const pattern = o.pattern || 'stripes';
  for (let i = 0; i < 28; i++) { const tx = -W / 2 + 60 + i * ((W - 120) / 27); const up = ((i + Math.floor(lf / 8)) % 3 === 0); stroke(ctx, [[tx, -860], [tx, up ? -560 : -520], [tx, -320]], { w: 2.5, color: 'rgba(240,230,210,0.85)', raw: true }); }
  stroke(ctx, [[-W / 2 + 40, -540], [W / 2 - 40, -540]], { w: 10, color: '#C9922A' });
  // cloth roll with pattern
  const cl = rrect(-W / 2 + 40, -320, W - 80, 260, 6);
  ctx.save(); path(ctx, cl); ctx.clip(); ctx.fillStyle = '#E8D8B8'; ctx.fillRect(-W / 2, -320, W, 260);
  for (let i = 0; i < 18; i++) for (let j = 0; j < 7; j++) {
    const cx = -W / 2 + 60 + i * 34, cy = -300 + j * 36;
    let on = pattern === 'stripes' ? (i % 4 < 2) : pattern === 'flower' ? (Math.hypot(i - 9, (j - 3) * 1.3) < 3.4 && (i + j) % 2 === 0) || (Math.hypot(i - 9, (j - 3) * 1.3) > 5.5 && (i * j) % 3 === 0) : ((i + j) % 2 === 0);
    if (on) fill(ctx, rrect(cx, cy, 30, 32, 4), o.col || '#B83C24');
  }
  ctx.restore(); stroke(ctx, cl, { w: 5, closed: true, raw: true });
  box(ctx, -W / 2 - 20, -70, W + 40, 70, '#7A5030', '#4A3018', { r: 30 });
  ctx.restore();
}
export function z3(ctx, x, y, s, lf) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let k = 0; k < 3; k++) {
    const cx = -420 + k * 300; box(ctx, cx - 130, -720, 260, 720, '#6A6E74', '#46494E', { r: 8, dry: { color: '#000', alpha: 0.1, angle: 1.4, len: 60, width: 3, density: 0.002, seed: k } });
    for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) relay(ctx, cx - 70 + i * 70, -670 + j * 74, 0.75, ((Math.floor(lf / (2 + (i + j) % 4)) + i * 3 + j + k) % 3) === 0);
  }
  // control desk + film reader
  box(ctx, 480 - 200, -300, 300, 300, '#5A5E66', '#3A3E44', { r: 10 });
  box(ctx, 480 - 220, -340, 340, 60, '#4A4E56', '#2A2E36', { r: 8 });
  for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) disc(ctx, 290 + i * 40, -320 + j * 26, 10, 8, '#E8E0D0', '#B8AE9E', 2);
  for (let i = 0; i < 6; i++) { const on = (i + Math.floor(lf / 5)) % 4 === 0; disc(ctx, 300 + i * 40, -220, 12, 12, on ? '#FFE6A0' : '#5A4A3A', '#3A2A1A', 3); if (on) glow(ctx, 300 + i * 40, -220, 30, '#FFC860', 0.5); }
  ctx.restore();
}
export function colossus(ctx, x, y, s, lf, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let k = 0; k < 4; k++) rack(ctx, -540 + k * 300, 0, 300, 760, lf, 'tubes', { col: '#3A4048', shade: '#22262C', seed: k + 5 });
  // tape bedstead at the left front
  const off = lf * 10;
  box(ctx, -900, -460, 260, 460, '#4A4E56', '#2A2E36', { r: 8 });
  for (const wy of [-420, -120]) { disc(ctx, -770, wy, 80, 80, '#8A8E96', '#5A5E66', 5); disc(ctx, -770, wy, 20, 20, '#3A3E44', '#22252A', 4); }
  const tp = smooth([[-770, -500], [-680, -420], [-680, -120], [-770, -40], [-860, -120], [-860, -420]], true, 8);
  stroke(ctx, tp, { w: 22, color: '#F2E8D0', closed: true, raw: true });
  ctx.save(); ctx.setLineDash([3, 12]); ctx.lineDashOffset = -off; ctx.strokeStyle = '#2A1E16'; ctx.lineWidth = 6; ctx.beginPath(); path(ctx, tp); ctx.stroke(); ctx.restore();
  ctx.restore();
}
// ENIAC style panel with patch cables + switch rows
export function patchPanel(ctx, x, y, w, h, lf, o = {}) {
  ctx.save(); ctx.translate(x, y);
  box(ctx, -w / 2, -h / 2, w, h, '#2A3036', '#181C20', { r: 10, line: 6 });
  const cols = 14, rows = 8, jacks = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const jx = -w / 2 + 60 + i * ((w - 120) / (cols - 1)), jy = -h / 2 + 60 + j * ((h * 0.55) / (rows - 1)); jacks.push([jx, jy]); fill(ctx, ellipsePts(jx, jy, 9, 9, 12), '#0A0C0E'); stroke(ctx, ellipsePts(jx, jy, 13, 13, 14), { w: 3, closed: true, raw: true, color: '#8A9096' }); }
  // switches row (rotary knobs)
  for (let i = 0; i < 10; i++) { const kx = -w / 2 + 80 + i * ((w - 160) / 9), ky = h / 2 - 90; const a = ((i * 37 + Math.floor((lf + i * 5) / (o.switchRate || 20))) % 10) / 10 * Math.PI * 2; disc(ctx, kx, ky, 30, 30, '#E8E0D0', '#B8AE9E', 4); stroke(ctx, [[kx, ky], [kx + Math.cos(a) * 24, ky + Math.sin(a) * 24]], { w: 7 }); }
  const cablesN = o.cables ?? 6; const r = rng(o.seed || 2); const cols2 = ['#D23A26', '#2E5A9A', '#E8B830', '#3BA55C', '#F2E8D0', '#8A3A8A'];
  for (let k = 0; k < cablesN; k++) {
    const a = jacks[Math.floor(r() * jacks.length)], b = jacks[Math.floor(r() * jacks.length)];
    const grow = o.grow ? clamp((lf - k * (o.growStep || 10)) / 10, 0, 1) : 1; if (grow <= 0) continue;
    const pts = catenary(a[0], a[1], lerp(a[0], b[0], grow), lerp(a[1], b[1], grow) + (1 - grow) * 60, 120 + r() * 120);
    stroke(ctx, pts, { w: 12, color: INK, raw: true, taper: [0, 0] }); stroke(ctx, pts, { w: 7, color: cols2[k % 6], raw: true, taper: [0, 0] });
    for (const p of [pts[0], pts[pts.length - 1]]) disc(ctx, p[0], p[1], 12, 12, '#C8C0B0', '#8A8478', 3);
  }
  ctx.restore();
}
export function baby(ctx, x, y, s, lf) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let k = 0; k < 3; k++) { const cx = -320 + k * 320; box(ctx, cx - 140, -900, 280, 900, '#5A5048', '#3A3430', { r: 6 }); for (let j = 0; j < 10; j++) stroke(ctx, [[cx - 120, -860 + j * 84], [cx + 120, -860 + j * 84]], { w: 4, color: 'rgba(20,10,5,0.5)' }); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { tube(ctx, cx - 90 + i * 60, -760 + j * 170, 0.35, 0.5 + 0.5 * Math.sin(lf * 0.2 + i + j * 2 + k)); } }
  crt(ctx, 0, -470, 0.9, lf);
  ctx.restore();
}
