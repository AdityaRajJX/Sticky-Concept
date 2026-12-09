// Shared Unit 4 helpers: sets, labels, exam-tip / recap cards, pop-in wrapper.
import * as C from '../ep/core.js';
import * as SE from '../ep/sets.js';
import * as K from './kit.js';
const { stroke, fill, shape, rrect, ellipsePts, glow, lerp, clamp, ease, eout, rng, smooth, linGrad, INK, layer, cached, blotches } = C;
export { C, K, SE };
export const LW = SE.LW, PAD = SE.PAD;
// ---------- sets ----------
const peg = (b) => { // pegboard + hanging tools behind the bench
  K.box(b, 180, 180, 760, 380, '#B8875A', '#8E6440', { r: 8 });
  for (let y = 205; y < 545; y += 34) for (let x = 205; x < 920; x += 34) fill(b, ellipsePts(x, y, 4, 4, 6), 'rgba(40,20,8,0.55)');
  K.gear(b, 300, 300, 60, 10, { rot: 0.2 }); K.gear(b, 380, 250, 34, 8, { rot: 0.5 });
  stroke(b, [[520, 230], [520, 420]], { w: 16, color: '#8A939C' }); fill(b, rrect(500, 400, 40, 70, 8), '#C8402A');
  stroke(b, [[620, 230], [600, 400]], { w: 12, color: '#8A939C' }); shape(b, [[580, 390], [630, 390], [640, 470], [570, 470]], { base: '#E3A93A', line: 4 });
  for (let i = 0; i < 3; i++) stroke(b, ellipsePts(780 + i * 40, 330 + i * 30, 40 - i * 8, 40 - i * 8, 20), { w: 9, color: ['#D2803A', '#2E7D86', '#E25A3C'][i], closed: true, raw: true });
  // blueprint pinned
  K.box(b, 1000, 220, 260, 200, '#3A6A9A', '#2A5078', { r: 4 }); for (let i = 0; i < 5; i++) stroke(b, [[1020, 250 + i * 34], [1230, 250 + i * 34]], { w: 2, color: 'rgba(220,238,255,0.5)', raw: true }); stroke(b, ellipsePts(1130, 320, 50, 50, 20), { w: 4, color: '#DDEEFF', closed: true, raw: true });
};
const bench = (f) => { K.box(f, -PAD - 20, 840, 1920 + PAD * 2 + 40, 60, '#8A5A36', '#5E3C22', { r: 6 }); };
export const lab = () => SE.room('u4lab', { wall: '#3E6A6E', wallShade: '#365E62', style: 'stripes', wainscot: '#5A3A26', floor: '#5A4030', floorFar: '#7A5A3E', window: 'day', winX: 1450, lamp: 'bulb', lampXs: [700, 1250], extraBack: peg });
export const factory = () => SE.room('u4fac', { wall: '#5E6A74', wallShade: '#525D66', style: 'brick', floor: '#4A4E52', floorFar: '#6A6E72', lamp: 'bulb', lampXs: [420, 960, 1500], extraBack: (b) => {
  for (const wx of [140, 700, 1260]) { K.box(b, wx, 90, 420, 260, '#3A3F47', '#22262B', { r: 4 }); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) fill(b, rrect(wx + 16 + i * 132, 106 + j * 120, 120, 108, 2), linGrad(b, 0, 106, 0, 330, [[0, '#B8D8E8'], [1, '#E8F0E8']])); }
  for (let x = -PAD; x < 1920 + PAD; x += 80) fill(b, [[x, 740], [x + 40, 740], [x + 10, 780], [x - 30, 780]], '#E8B830'); fill(b, rrect(-PAD, 730, LW, 10, 0), '#2A2D33');
} });
export const home = () => SE.room('u4home', { wall: '#E2C49A', wallShade: '#D8B88C', style: 'stripes', wainscot: '#8A5A3A', floor: '#7A5236', floorFar: '#9A6A44', window: 'day', winX: 1480, curtain: '#C8573A', lamp: 'bulb', lampX: 800, frames: [[260, 170, 200, 160, '#7AA0B8'], [520, 210, 140, 120, '#C8985A']] });
export const hall = () => SE.room('u4hall', { wall: '#5A4A6A', wallShade: '#4E405E', style: 'tile', floor: '#3A3048', floorFar: '#5A4A6A', lamp: 'bulb', lampXs: [600, 1320], window: 'night', winX: 160 });
export function farm(lf) {
  return cached('u4farm', LW, 1080, (b) => {
    b.fillStyle = linGrad(b, 0, 0, 0, 700, [[0, '#7AB8E0'], [1, '#F0E6C8']]); b.fillRect(0, 0, LW, 1080);
    glow(b, 1700, 200, 260, '#FFF0B0', 0.8); fill(b, ellipsePts(1700, 200, 80, 80, 30), '#FFE890');
    const r = rng(9); for (let i = 0; i < 5; i++) { const cx = r() * LW, cy = 100 + r() * 180; for (let k = 0; k < 4; k++) fill(b, ellipsePts(cx + k * 50, cy + Math.sin(k) * 12, 60, 34, 20), 'rgba(255,255,255,0.85)'); }
    shape(b, smooth([[0, 560], [500, 470], [1000, 540], [1500, 460], [LW, 520], [LW, 1080], [0, 1080]], true, 8), { base: '#8AB86A', shade: '#6A9A4E', shadeOff: [0, -20], line: 5 });
    shape(b, smooth([[0, 640], [700, 600], [1400, 650], [LW, 610], [LW, 1080], [0, 1080]], true, 8), { base: '#B8A05A', shade: '#9A8444', shadeOff: [0, -14], line: 5 });
    for (let i = 0; i < 16; i++) stroke(b, [[LW / 2 + (i - 8) * 30, 650], [LW / 2 + (i - 8) * 260, 1080]], { w: 6, color: 'rgba(90,60,20,0.5)', taper: [0.1, 0.1] });
    blotches(b, 0, 0, LW, 1080, { count: 40, color: 'rgba(60,40,0,1)', alpha: 0.05, rmin: 80, rmax: 300, seed: 7 });
  });
}
export function bg(ctx, t, R, p = 0.75) { C.par(ctx, t, R.back, p); C.camXform(ctx, t.cam, 1); }
export function fg(ctx, t, R, p = 1.2) { C.par(ctx, t, R.front, p); C.camXform(ctx, t.cam, 1); }
export function wideBG(ctx, t, col) { ctx.save(); C.screen(ctx); C.paperBG(ctx, col); ctx.restore(); C.camXform(ctx, t.cam, 1); }
// ---------- pop-in wrapper: draws fn() scaled around (x,y) from local frame `at` ----------
export function pop(ctx, x, y, lf, at, fn, s = 1, snd = 'pop') {
  const e = lf - at; if (e < 0) return false; if (e === 0 && snd) C.sfx(snd, -22, 'p' + x + '_' + y);
  const sc = C.popScale(e, 9) * s; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.translate(-x, -y); fn(); ctx.restore(); return true;
}
// icon + label pinned under it
export function item(ctx, x, y, lf, at, label, fn, o = {}) {
  if (!pop(ctx, x, y, lf, at, fn, o.s || 1)) return;
  if (label) C.tag(ctx, label, x + (o.dx || 0), y + (o.ly ?? 120), lf, at + 3, { size: o.size || 38, rot: o.rot ?? ((Math.round(x) % 3) - 1) * 0.03, bg: o.bg, sub: o.sub, snd: null });
}
// numbered badge (for "one, two, three...")
export function badge(ctx, n, x, y, lf, at, col = '#E25A3C') {
  const e = lf - at; if (e < 0) return; const sc = C.popScale(e, 8);
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); K.disc(ctx, 0, 0, 46, 46, col, 'rgba(0,0,0,0.25)', 6); K.txtS(ctx, String(n), 0, 18, 52); ctx.restore();
}
// note card with a coloured header band: EXAM TIP / QUICK RECAP / KEY TERM
export function noteCard(ctx, head, lines, x, y, lf, at, o = {}) {
  const e = lf - at; if (e < 0) return; if (e === 0) C.sfx('paper', -20, head + x);
  const w = o.w || 1100, lh = o.lh || 62, h = 110 + lines.length * lh; const sc = C.popScale(e, 10);
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.015); ctx.scale(sc, sc);
  ctx.save(); ctx.filter = 'blur(10px)'; fill(ctx, rrect(-w / 2 + 14, 18, w, h, 18), 'rgba(20,10,5,0.4)'); ctx.restore();
  shape(ctx, rrect(-w / 2, 0, w, h, 18), { base: '#FFF6E2', shade: 'rgba(150,110,70,0.2)', shadeOff: [-14, -14], line: 6 });
  fill(ctx, rrect(-w / 2, 0, w, 84, 18), o.col || '#E25A3C'); fill(ctx, rrect(-w / 2, 50, w, 34, 0), o.col || '#E25A3C'); stroke(ctx, rrect(-w / 2, 0, w, h, 18), { w: 6, closed: true, raw: true });
  stroke(ctx, [[-w / 2, 84], [w / 2, 84]], { w: 5, raw: true });
  K.txtS(ctx, head, 0, 62, 54);
  ctx.font = `${o.fs || 50}px Patrick`; ctx.textAlign = 'center'; ctx.fillStyle = INK;
  lines.forEach((l, i) => { const li = lf - at - 6 - i * (o.stagger ?? 6); if (li < 0) return; ctx.globalAlpha = clamp(li / 4, 0, 1); ctx.fillText(l, 0, 84 + 58 + i * lh); });
  ctx.restore();
}
// box node for block diagrams
export function node(ctx, s, x, y, w, h, lf, at, o = {}) {
  const e = lf - at; if (e < 0) return; if (e === 0 && o.snd !== null) C.sfx('pop', -24, 'n' + s + x);
  const sc = C.popScale(e, 8); ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  if (o.glow) glow(ctx, 0, 0, w * 0.8, o.glowCol || '#FFE07A', o.glow);
  ctx.save(); ctx.filter = 'blur(6px)'; fill(ctx, rrect(-w / 2 + 8, -h / 2 + 12, w, h, 16), 'rgba(20,10,5,0.35)'); ctx.restore();
  shape(ctx, rrect(-w / 2, -h / 2, w, h, 16), { base: o.bg || '#FFF3DC', shade: 'rgba(120,80,40,0.25)', shadeOff: [-10, -10], line: 6 });
  ctx.font = `${o.size || 40}px Luckiest`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = o.color || INK;
  String(s).split('\n').forEach((l, i, a) => ctx.fillText(l, 0, (i - (a.length - 1) / 2) * (o.size || 40) * 1.1 + 4));
  ctx.restore();
}
// straight hand-drawn arrow with an optional moving "packet" dot
export function flow(ctx, pts, lf, at, o = {}) {
  C.arrow(ctx, pts, lf, at, { w: o.w || 10, color: o.color || INK, dur: o.dur || 8 });
  if (o.dot && lf - at > 8) { const sp = smooth(pts, false, 10); const u = ((lf - at) * (o.speed || 0.02)) % 1; const p = sp[Math.floor(u * (sp.length - 1))]; glow(ctx, p[0], p[1], 40, o.dotCol || '#FFE07A', 0.9); fill(ctx, ellipsePts(p[0], p[1], 12, 12, 12), o.dotCol || '#FFE07A'); }
}
// Sticky as narrator (talks on the VO mouth track)
export function sticky(ctx, t, x, y, R, keys, o = {}) { C.actor(ctx, { who: 'sticky', x, y, R, talk: true, keys, ...o }, t); }
// local-frame converter for cues
export const L = (s0) => (f) => f - s0;
// ---------- Unit 4 additions ----------
import * as D4m from './kit4.js';
export const D4 = D4m;
// sky + hills in screen space, then restore the camera transform for foreground
export function skyBG(ctx, t, kind = 'day', ground = true, hillY = 0.66) {
  ctx.save(); C.screen(ctx); D4m.sky(ctx, 1920, 1080, kind, t.lf);
  if (ground) D4m.hills(ctx, 1920, 1080, kind === 'night' ? '#2E4A3A' : '#8AB86A', kind === 'night' ? '#1E3A2A' : '#6A9A4E', hillY);
  ctx.restore(); C.camXform(ctx, t.cam, 1);
}
// a dashed link line between two points with a travelling dot
export function link(ctx, a, b, lf, col = '#2E7D86', w = 6) {
  ctx.save(); ctx.setLineDash([16, 14]); ctx.lineDashOffset = -lf * 1.5; stroke(ctx, [a, b], { w, color: col, raw: true, taper: [0, 0] }); ctx.restore();
  const u = (lf * 0.03) % 1; const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u); glow(ctx, x, y, 30, '#FFE07A', 0.8); fill(ctx, ellipsePts(x, y, 9, 9, 10), '#FFE07A');
}
export function RS(Dt, S, meta) { console.log('SHOTS', Dt.id, S.map((s) => s.at).join(',')); return C.runScene(Dt, S, meta); }
