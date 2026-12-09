// Science boom, scenes 01-08 (16:9, 1920x1080 design space). Same engine as the Unit 3/4 episodes.
import { C, K, SE, home, lab, hall, factory, farm, pop, sticky, skyBG, RS, bg, fg } from '../../u4/common.js';
import * as P from '../../ep/props.js';
import * as E from './props.js';
const { tag, stampT, bigX, check, raysBG, paperBG, deskBG, txt, sfx, arrow, bubble, lerp, clamp, ease, eout, stroke, fill, ellipsePts, rrect, shape, glow, smooth, INK, counter, dateCard } = C;
const L = (s0) => (f) => f - s0;
const SY = 930, SR = 135;           // Sticky feet y and size (keeps legs above the caption line at y~1000)
const chalk = (ctx, s, x, y, size, o = {}) => txt(ctx, s, x, y, { size, font: 'Marker', fill: '#FFF8E8', line: null, shadow: false, ...o });
const rm = (ctx, t, R, p = 0.7) => { C.par(ctx, t, R.back, p); C.camXform(ctx, t.cam, 1); return R; };
const fr = (ctx, x, y, w, h, who, e, at, o = {}) => pop(ctx, x, y, e, at, () => E.framed(ctx, x, y, w, h, who, null, o), 1);
const nm = (ctx, s, x, y, e, at, o = {}) => tag(ctx, s, x, y, e, at, { size: 40, bg: '#FFF3DC', ...o });
const stk = (ctx, t, x, keys, R = SR, y = SY) => sticky(ctx, t, x, y, R, keys);
const cam0 = [[0, 960, 540, 1.0]];
// ---------------- 01 hook ----------------
export function b01(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const dar = c('Darwin', -2), max = c('Maxwell', -2), bol = c('Boltzmann', -2), cur = c('Curie', -2), pla = c('Planck', -2), ein = c('Einstein', -2), sch = c('Schrödinger', -2);
  const y59 = c('1859', -3), y26 = c('1926', -2), sev = c('seventy', -2), sowhat = c('So what', -2), water = c('water', -2), orr = c('Or are', -2), fact = c('fact-check', -4);
  const FR = [['darwin', 'DARWIN', '1859', dar], ['maxwell', 'MAXWELL', '1865', max], ['boltzmann', 'BOLTZMANN', '1870s', bol], ['curie', 'CURIE', '1898', cur], ['planck', 'PLANCK', '1900', pla], ['einstein', 'EINSTEIN', '1905', ein], ['schro', 'SCHRÖDINGER', '1926', sch]];
  S.push({ at: 0, cam: [[0, 960, 540, 1.05], [dar, 960, 540, 1.0]], draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf;
    stk(ctx, t, 230, [[0, 'point', 'grin', [1, -0.5]], [sowhat - 0, 'think', 'thinking', [0.4, -0.6]]]);
    tag(ctx, 'QUICK QUIZ', 960, 110, e, 6, { size: 70, bg: '#FFC44A', rot: -0.03 });
    E.chalkboard(ctx, 1130, 470, 1380, 640);
    chalk(ctx, 'WHEN DID THEY DO IT?', 1130, 210, 52);
    const xs = (i) => 620 + i * 190;
    // timeline strip
    stroke(ctx, [[480, 680], [1780, 680]], { w: 7, color: '#FFF8E8', raw: true });
    FR.forEach(([who, name, yr, at], i) => {
      fr(ctx, xs(i), 400, 176, 224, who, e, at, { bg: ['#8FA8A0', '#A89CB8', '#B8A08A', '#9CB8A8', '#A8B0C8', '#B8A8A0', '#A0B8B8'][i] });
      if (e >= at + 4) { const e2 = e - at - 4; chalk(ctx, name, xs(i), 548, name.length > 8 ? 25 : 30, { alpha: 1 }); chalk(ctx, yr, xs(i), 660, 38, { fill: '#FFD27A' }); }
    });
    if (e >= y26) { const tt = eout((e - y26) / 18); stroke(ctx, [[xs(0), 760], [lerp(xs(0), xs(6), tt), 760]], { w: 12, color: '#FFD27A', raw: true, taper: [0.05, 0.05] }); stroke(ctx, [[xs(0), 740], [xs(0), 780]], { w: 10, color: '#FFD27A', raw: true }); if (tt > 0.95) stroke(ctx, [[xs(6), 740], [xs(6), 780]], { w: 10, color: '#FFD27A', raw: true }); }
    if (e >= sev) stampT(ctx, '67 YEARS', 1150, 860, e, sev, { size: 100, rot: -0.05, back: '#FFF3DC' });
  } });
  S.push({ at: sowhat, cam: [[0, 960, 540, 1.0]], draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(sowhat);
    stk(ctx, t, 520, [[0, 'shrug', 'worried', [0.5, -0.4]], [water - sowhat, 'hold', 'thinking', [0.8, -0.3]], [orr - sowhat, 'think', 'smug', [0.6, -0.5]]], 150);
    pop(ctx, 1150, 330, e, 4, () => txt(ctx, '?', 1150, 440, { size: 330, fill: '#E25A3C', lw: 44, font: 'Luckiest' }));
    pop(ctx, 1500, 400, e, 12, () => txt(ctx, '?', 1500, 470, { size: 200, fill: '#E25A3C', lw: 28, font: 'Luckiest' }));
    if (e >= water - sowhat) { bubble(ctx, 1380, 640, 440, 280, e, water - sowhat, (cx) => { cx.save(); E.flask(cx, 0, 70, 0.9, '#7AC8E8', 0.6, { bubbles: e }); cx.restore(); }, { tail: [-220, 120] }); tag(ctx, 'SOMETHING IN THE WATER?', 1380, 420, e, water - sowhat, { size: 46, bg: '#B8E0F0' }); }
    if (e >= orr - sowhat) { stampT(ctx, 'OR… WRONG STORY?', 1250, 880, e, orr - sowhat, { size: 66, rot: -0.04, back: true }); }
  } });
  S.push({ at: fact, cam: [[0, 960, 540, 1.0], [40, 960, 540, 1.04]], draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf;
    stk(ctx, t, 330, [[0, 'wow', 'grin', [1, -0.4]]], 150);
    E.magnifier(ctx, 1150, 420, 190, 0.7);
    tag(ctx, "LET'S FACT-CHECK IT", 1100, 780, e, 6, { size: 82, bg: '#FFC44A', rot: -0.03 });
    stampT(ctx, '1859 → 1926', 1130, 400, e, 12, { size: 90, rot: -0.04, back: '#FFF3DC' });
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 02 fact-check ----------------
function scale(ctx, x, y, s, tilt, lf, lefts, rights) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.box(ctx, -150, -20, 300, 30, '#8A5A36', '#5E3C22', { r: 8 }); K.box(ctx, -18, -380, 36, 370, '#B08A4E', '#7A5E2A', { r: 8 });
  const a = tilt; const bx = 330;
  ctx.save(); ctx.translate(0, -380); ctx.rotate(a); K.box(ctx, -bx, -12, bx * 2, 24, '#C9A04A', '#8A6A24', { r: 10 });
  for (const sd of [-1, 1]) {
    const px = sd * bx, py = 0; ctx.save(); ctx.translate(px, py); ctx.rotate(-a);
    stroke(ctx, [[-130, 0], [0, 190]], { w: 5, raw: true }); stroke(ctx, [[130, 0], [0, 190]], { w: 5, raw: true });
    K.box(ctx, -160, 190, 320, 24, '#C9A04A', '#8A6A24', { r: 12 });
    (sd < 0 ? lefts : rights)(ctx); ctx.restore();
  }
  ctx.restore(); K.disc(ctx, 0, -380, 24, 24, '#F0C33A', '#B8901A', 5);
  ctx.restore();
}
export function b02(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const first = c('First', -2), more = c('more scientists', -3), no = c('No', -3), unesco = c('UNESCO', -3), mil = c('million', -4), but = c('But the thing', -3), real = c('real', -3), between = c('Between', -2), burst = c('burst', -3), sowhy = c('So why', -2), ten = c('ten', -3), stack = c('stack', -3);
  S.push({ at: 0, cam: [[0, 960, 540, 1.04], [more, 960, 540, 1.0]], draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf;
    stk(ctx, t, 260, [[0, 'point', 'grin', [1, -0.5]], [no, 'shrug', 'smug', [1, -0.2]]]);
    tag(ctx, 'FACT-CHECK', 960, 110, e, 3, { size: 66, bg: '#FFC44A', rot: -0.03 });
    const tilt = e < no ? 0 : lerp(0, 0.17, eout((e - no) / 16));
    scale(ctx, 1150, 900, 1.3, tilt + Math.sin(e * 0.2) * 0.01 * (e < no ? 1 : 0), e,
      (cx) => { for (let i = 0; i < 5; i++) E.mini(cx, -100 + i * 48, 190, 0.7, { body: '#4A5A68', hair: '#4A3426' }); },
      (cx) => { for (let i = 0; i < 14; i++) E.mini(cx, -118 + (i % 7) * 40, 190 - Math.floor(i / 7) * 56, 0.62, { body: ['#8A4E3A', '#3E6A5E', '#6A4E7A'][i % 3], hair: i % 2 ? '#4A3426' : null }); });
    tag(ctx, '1800s', 740, 330, e, 4, { size: 54, bg: '#FFF3DC' }); tag(ctx, 'TODAY', 1560, 330, e, 4, { size: 54, bg: '#B8E08A' });
    if (e >= no) stampT(ctx, 'NO. FAR FEWER.', 1000, 190, e, no, { size: 80, rot: -0.05, back: '#FFF3DC' });
    if (e >= unesco) tag(ctx, '8.9 MILLION\nFULL-TIME RESEARCHERS (2018)', 1500, 560, e, unesco, { size: 56, bg: '#B8E0F0', rot: 0.03, sub: 'UNESCO Science Report 2021' });
  } });
  S.push({ at: but, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(but);
    stk(ctx, t, 260, [[0, 'point', 'grin', [1, -0.4]], [l(burst), 'wow', 'wow', [1, -0.4]]]);
    // crowd with a few spotlit
    E.crowd(ctx, 600, 560, 16, 4, 76, 92, 0.9, 64, e, 2);
    const lit = [5, 9, 18, 21, 28, 40, 47]; ctx.save(); lit.forEach((k, i) => { if (e < l(between) + i * 3) return; const cx = 600 + (k % 16) * 76, cy = 560 + Math.floor(k / 16) * 92; glow(ctx, cx, cy - 70, 90, '#FFD86A', 0.85); E.mini(ctx, cx, cy, 0.9, { glow: true, body: '#E8A83A', hair: '#4A3426', medal: false }); }); ctx.restore();
    if (e >= real) stampT(ctx, 'YOU WERE RIGHT… ISH', 1200, 220, e, real, { size: 82, rot: -0.04, back: '#FFF3DC' });
    if (e >= between) tag(ctx, 'ROUGHLY 1850–1930', 1260, 400, e, between, { size: 66, bg: '#FFC44A' });
    if (e >= burst) tag(ctx, 'ONE BURST OF FOUNDATIONS', 1250, 500, e, burst, { size: 50, bg: '#B8E08A', rot: 0.02 });
  } });
  S.push({ at: sowhy, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(sowhy);
    stk(ctx, t, 270, [[0, 'think', 'thinking', [0.6, -0.7]], [l(ten), 'point', 'grin', [1, -0.4]]]);
    pop(ctx, 780, 330, e, 3, () => txt(ctx, '?', 780, 440, { size: 300, fill: '#E25A3C', lw: 40, font: 'Luckiest' }));
    // ten stacking blocks
    const cols = ['#E25A3C', '#F2B72E', '#3A8AC8', '#4DAA6A', '#A86CC8', '#E8844A', '#2E7D86', '#C8402A', '#6AA84A', '#D8A53A'];
    for (let i = 0; i < 10; i++) { const at = l(ten) + i * 3; if (e < at) continue; const row = Math.floor(i / 4), col = i % 4; const w = 230, h = 70; const bx = 1100 + (col - 1.5) * (w + 10) + (row % 2) * 60 - 30, by = 820 - row * (h + 8) - 0; const dy = (1 - eout((e - at) / 8)) * -260; ctx.save(); ctx.translate(bx, by + dy); K.box(ctx, -w / 2, -h, w, h, cols[i], 'rgba(0,0,0,0.25)', { r: 8 }); K.txtS(ctx, String(i + 1), 0, -h * 0.25, 46); ctx.restore(); }
    if (e >= l(ten)) tag(ctx, 'ABOUT TEN REASONS', 1100, 260, e, l(ten), { size: 76, bg: '#FFC44A', rot: -0.03 });
    if (e >= l(stack)) stampT(ctx, 'THEY STACK', 1550, 520, e, l(stack), { size: 76, rot: 0.06, back: '#FFF3DC' });
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 03 a new word ----------------
export function b03(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const word = c('word', -2), june = c('June', -3), poet = c('poet', -3), stop = c('stop', -2), nat = c('natural', -2), man = c('A man named', -2), whew = c('William', -2), ana = c('analogy', -2), scn = c('scientist', -3), room_ = c('The room', -2), cent = c('almost a century', -2), but = c('But people', -2), fos = c('fossils', -2), bat = c('batteries', -2), job = c('job', -3);
  S.push({ at: 0, cam: [[0, 960, 540, 1.05], [june, 960, 540, 1.0]], draw(ctx, t) {
    const R = hall(); rm(ctx, t, R); const e = t.lf;
    stk(ctx, t, 260, [[0, 'point', 'grin', [1, -0.5]]]);
    if (e >= word - 0) tag(ctx, 'A WORD', 1100, 200, e, 4, { size: 100, bg: '#FFC44A', rot: -0.03 });
    dateCard(ctx, 'CAMBRIDGE', '1833', 1250, 560, e, june, { size: 190 });
  } });
  S.push({ at: poet, cam: cam0, draw(ctx, t) {
    const R = hall(); rm(ctx, t, R); const e = t.lf, l = L(poet);
    fr(ctx, 520, 470, 330, 410, 'coleridge', e, 2, { bg: '#A8A0B8' }); nm(ctx, 'COLERIDGE, POET', 520, 720, e, 6, { size: 42 });
    // speech bubble
    if (e >= l(stop)) { bubble(ctx, 1180, 330, 760, 330, e, l(stop), (cx) => { txtc(cx, 'STOP CALLING', 0, -10, 66); }, { tail: [-330, 150] }); }
    if (e >= l(nat)) { tag(ctx, '"NATURAL PHILOSOPHERS"', 1230, 410, e, l(nat), { size: 62, bg: '#FFC44A', rot: -0.02 }); bigX(ctx, 1230, 410, 120, e, l(nat) + 12); }
    // crowd of gasping members
    for (let i = 0; i < 7; i++) E.mini(ctx, 900 + i * 140, 930 - (i % 2) * 30, 1.5, { body: ['#4A5A68', '#8A4E3A', '#3E6A5E'][i % 3], hair: i % 2 ? '#4A3426' : null });
    function txtc(cx, s, x, y, size) { txt(cx, s, x, y, { size, fill: '#2C2118', line: null, shadow: false }); }
  } });
  S.push({ at: man, cam: cam0, draw(ctx, t) {
    const R = hall(); rm(ctx, t, R); const e = t.lf, l = L(man);
    fr(ctx, 520, 470, 330, 410, 'whewell', e, 2, { bg: '#98B0A8' }); nm(ctx, 'WILLIAM WHEWELL', 520, 720, e, l(whew), { size: 42 });
    if (e >= l(ana)) { tag(ctx, 'ARTIST', 1000, 330, e, l(ana), { size: 80, bg: '#FFF3DC', rot: -0.03 }); arrow(ctx, [[1190, 335], [1400, 335]], e, l(ana) + 8, { w: 14, color: INK, dur: 10 }); }
    if (e >= l(scn)) { tag(ctx, 'SCIENTIST', 1590, 340, e, l(scn), { size: 100, bg: '#FFC44A', rot: 0.03 }); stroke(ctx, [[1380, 410], [1800, 410]], { w: 8, color: '#E25A3C', raw: true }); }
    tag(ctx, 'BRITISH ASSOCIATION · 1833', 1280, 700, e, 8, { size: 40, bg: '#B8E0F0', rot: 0.015 });
  } });
  S.push({ at: room_, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(room_);
    stk(ctx, t, 270, [[0, 'shrug', 'smug', [1, -0.2]], [l(cent), 'point', 'grin', [1, -0.4]]]);
    for (let i = 0; i < 6; i++) { E.mini(ctx, 760 + i * 120, 640, 1.6, { body: ['#4A5A68', '#8A4E3A', '#3E6A5E'][i % 3], hair: i % 2 ? '#4A3426' : null }); if (e > 6 + i * 2) pop(ctx, 760 + i * 120, 440, e, 6 + i * 2, () => txt(ctx, '…', 760 + i * 120, 470, { size: 80, fill: '#2C2118', lw: 0, line: null, shadow: false, font: 'Luckiest' })); }
    stampT(ctx, 'NOT THRILLED', 1040, 300, e, 4, { size: 100, rot: -0.04, back: '#FFF3DC' });
    if (e >= l(cent)) { tag(ctx, '1833', 900, 780, e, l(cent), { size: 80, bg: '#FFF3DC' }); arrow(ctx, [[1030, 790], [1390, 790]], e, l(cent) + 6, { w: 16, color: '#C8402A', dur: 16 }); tag(ctx, 'STANDARD IN THE 1920s–30s', 1580, 780, e, l(cent) + 16, { size: 44, bg: '#FFC44A', rot: 0.02 }); }
  } });
  S.push({ at: but, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(but);
    stk(ctx, t, 270, [[0, 'point', 'grin', [1, -0.4]]]);
    if (e >= l(fos)) pop(ctx, 800, 560, e, l(fos), () => { ctx.save(); ctx.translate(800, 560); for (let i = 0; i < 5; i++) { const r = 20 + i * 24; stroke(ctx, ellipsePts(0, 0, r, r, 30, 0, 0.3 * i), { w: 8, color: '#6A4A28', closed: true, raw: true }); } stroke(ctx, [[-10, -120], [100, -60], [110, 60], [0, 130]], { w: 10, color: '#6A4A28', raw: true }); ctx.restore(); });
    if (e >= l(fos)) tag(ctx, 'FOSSILS', 800, 780, e, l(fos) + 3, { size: 56, bg: '#E8D2A0' });
    if (e >= l(bat)) pop(ctx, 1250, 560, e, l(bat), () => { K.box(ctx, 1150, 460, 200, 230, '#3A8AC8', '#1E5A8A', { r: 14 }); K.box(ctx, 1190, 420, 50, 44, '#C0C8D0', '#8A939C', { r: 4 }); K.box(ctx, 1270, 420, 50, 44, '#C0C8D0', '#8A939C', { r: 4 }); stroke(ctx, [[1215, 420], [1215, 340], [1330, 300]], { w: 8, color: '#C8402A', raw: true }); stroke(ctx, [[1295, 420], [1295, 330], [1400, 300]], { w: 8, color: '#2E7D86', raw: true }); glow(ctx, 1365, 300, 80, '#FFE07A', 0.7); });
    if (e >= l(bat)) tag(ctx, 'BATTERIES', 1250, 780, e, l(bat) + 3, { size: 56, bg: '#B8E0F0' });
    if (e >= l(job)) stampT(ctx, 'A NEW JOB', 1560, 450, e, l(job), { size: 96, rot: -0.06, back: '#FFF3DC' });
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
