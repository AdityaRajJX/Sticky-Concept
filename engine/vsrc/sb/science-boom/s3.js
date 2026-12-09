// Science boom, scenes 09-15
import { C, K, SE, home, lab, hall, factory, farm, pop, sticky, skyBG, RS } from '../../u4/common.js';
import * as P from '../../ep/props.js';
import * as E from './props.js';
const { tag, stampT, bigX, check, raysBG, paperBG, deskBG, txt, sfx, arrow, bubble, lerp, clamp, ease, eout, stroke, fill, ellipsePts, rrect, shape, glow, smooth, INK, counter, dateCard } = C;
const L = (s0) => (f) => f - s0;
const SY = 930, SR = 135;
const rm = (ctx, t, R, p = 0.7) => { C.par(ctx, t, R.back, p); C.camXform(ctx, t.cam, 1); return R; };
const fr = (ctx, x, y, w, h, who, e, at, o = {}) => pop(ctx, x, y, e, at, () => E.framed(ctx, x, y, w, h, who, null, o), 1);
const nm = (ctx, s, x, y, e, at, o = {}) => tag(ctx, s, x, y, e, at, { size: 40, bg: '#FFF3DC', ...o });
const stk = (ctx, t, x, keys, R = SR, y = SY) => sticky(ctx, t, x, y, R, keys);
const cam0 = [[0, 960, 540, 1.0]];
const BODY = ['#4A5A68', '#8A4E3A', '#3E6A5E', '#6A4E7A', '#8A7A3A', '#3E5A8A'];
const person = (ctx, x, y, s, i, o = {}) => E.mini(ctx, x, y, s, { body: BODY[i % BODY.length], hair: i % 2 ? '#4A3426' : '#8A5A3A', ...o });
// ---------------- 09 mentor chains ----------------
export function b09(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const teach = c('teachers', -3), hof = c('Hofmann', -2), lie = c('Liebig', -3), ern = c('Ernest', -2), thom = c("Thomson's", -2), bar = c('Charles', -2), app = c('Edward', -2), all3 = c('All three', -2), him = c('himself', -3), son = c('son', -3), rut = c('Rutherford', -2), chad = c('Chadwick', -2), blk = c('Blackett', -2), cock = c('Cockcroft', -2), wal = c('Walton', -2), sod = c('Soddy', -2), boh = c('Bohr', -2), tal = c('Talent', -2), han = c('handed on', -3), relay = c('relay', -2);
  S.push({ at: 0, cam: [[0, 960, 540, 1.04], [hof, 960, 540, 1.0]], draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(0);
    stk(ctx, t, 230, [[0, 'point', 'grin', [1, -0.4]]], 125);
    tag(ctx, 'MY FAVOURITE REASON: TEACHERS', 1050, 120, e, 6, { size: 62, bg: '#FFC44A', rot: -0.03 });
    fr(ctx, 700, 500, 250, 320, 'liebig', e, lie, { bg: '#98A8A0' }); nm(ctx, 'LIEBIG', 700, 700, e, lie + 3, { size: 38 });
    fr(ctx, 1100, 500, 250, 320, 'hofmann', e, hof, { bg: '#A0B0B0' }); nm(ctx, 'HOFMANN', 1100, 700, e, hof + 3, { size: 38 });
    fr(ctx, 1500, 500, 250, 320, 'perkin', e, 4, { bg: '#A89CB8' }); nm(ctx, 'PERKIN', 1500, 700, e, 8, { size: 38 });
    arrow(ctx, [[830, 480], [970, 480]], e, hof + 4, { w: 14, color: '#C8402A', dur: 10 }); arrow(ctx, [[1230, 480], [1370, 480]], e, lie + 6, { w: 14, color: '#C8402A', dur: 10 });
  } });
  S.push({ at: ern, cam: cam0, draw(ctx, t) {
    const R = lab(); rm(ctx, t, R); const e = t.lf, l = L(ern);
    fr(ctx, 330, 440, 260, 330, 'thomson', e, 2, { bg: '#A0A8B0' }); nm(ctx, 'J. J. THOMSON', 330, 650, e, l(thom), { size: 36 }); tag(ctx, 'CAVENDISH LAB', 330, 215, e, l(thom), { size: 40, bg: '#E8D2A0', rot: -0.03 });
    const P3 = [['RUTHERFORD', 700, l(ern), 'rutherford'], ['BARKLA', 1040, l(bar), null], ['APPLETON', 1380, l(app), null]];
    P3.forEach(([nme, x, at, who], i) => { pop(ctx, x, 620, e, at, () => { if (who) E.framed(ctx, x, 480, 230, 290, who, null, { bg: '#A8A890' }); else { person(ctx, x, 640, 2.2, i, { skin: '#F2CFA8' }); } }); nm(ctx, nme, x, who ? 690 : 700, e, at + 3, { size: 36 }); });
    if (e >= l(all3)) { [700, 1040, 1380].forEach((x, i) => { const at = l(all3) + i * 5; if (e >= at) { E.medal(ctx, x + 70, 320, 40); } }); stampT(ctx, 'NOBEL PRIZES', 1060, 180, e, l(all3), { size: 78, rot: -0.03, back: '#FFF3DC' }); }
    if (e >= l(him)) { E.medal(ctx, 460, 320, 36); }
    if (e >= l(son)) { pop(ctx, 1700, 760, e, l(son), () => { person(ctx, 1700, 860, 1.6, 4); E.medal(ctx, 1755, 770, 28); }); tag(ctx, "THOMSON'S SON, G. P.", 1690, 640, e, l(son), { size: 36, bg: '#FFF3DC', rot: 0.03 }); }
  } });
  S.push({ at: rut, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(rut);
    fr(ctx, 960, 330, 290, 360, 'rutherford', e, 2, { bg: '#A8A890' }); nm(ctx, 'RUTHERFORD', 960, 560, e, 4, { size: 40 });
    const KIDS = [['CHADWICK', l(chad)], ['BLACKETT', l(blk)], ['COCKCROFT', l(cock)], ['WALTON', l(wal)], ['SODDY', l(sod)], ['BOHR', l(boh)]];
    KIDS.forEach(([n, at], i) => { const x = 330 + i * 250, y = 860; arrow(ctx, [[960, 580], [x, y - 230]], e, at, { w: 8, color: '#C8402A', dur: 8 }); pop(ctx, x, y, e, at + 3, () => person(ctx, x, y, 1.9, i)); nm(ctx, n, x, y + 30, e, at + 5, { size: 30 }); if (e >= at + 14) E.medal(ctx, x + 56, y - 150, 26); });
    tag(ctx, 'STEERED', 540, 330, e, l(chad), { size: 50, bg: '#B8E08A', rot: -0.04 }); tag(ctx, 'WORKED WITH', 1400, 330, e, l(sod), { size: 50, bg: '#B8E0F0', rot: 0.04 });
  } });
  S.push({ at: tal, cam: cam0, draw(ctx, t) {
    raysBG(ctx, t.lf, 'plum', 960, 500); const e = t.lf, l = L(tal);
    stk(ctx, t, 330, [[0, 'shrug', 'smug', [1, -0.2]], [l(han), 'hold', 'grin', [1, -0.4]]], 140);
    for (let i = 0; i < 6; i++) person(ctx, 640 + i * 190, 800 - (i % 2) * 20, 1.5, i);
    if (e >= l(han)) { const k = ((e - l(han)) * 0.03) % 1; const bx = lerp(640, 1700, k); stroke(ctx, [[bx - 40, 700], [bx + 40, 690]], { w: 12, color: '#F0C33A', raw: true }); arrow(ctx, [[660, 620], [1700, 620]], e, l(han), { w: 14, color: '#FFF3DC', dur: 18 }); }
    tag(ctx, 'TALENT GETS HANDED ON', 1180, 250, e, 8, { size: 70, bg: '#FFC44A', rot: -0.03 });
    if (e >= l(relay)) tag(ctx, 'THE RELAY RACE (EPISODE 1)', 1300, 420, e, l(relay), { size: 52, bg: '#FFF3DC', rot: 0.03 });
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 10 societies, journals ----------------
const MAP = [[300, 480], [520, 380], [900, 330], [1260, 380], [1560, 480], [1400, 700], [800, 760], [520, 700]];
function parchment(ctx) {
  paperBG(ctx, '#D8C096');
  ctx.save(); ctx.globalAlpha = 0.85; shape(ctx, smooth([[240, 600], [300, 400], [520, 300], [880, 260], [1200, 300], [1500, 360], [1640, 500], [1480, 700], [1160, 820], [800, 830], [480, 800], [300, 740]], true, 8), { base: '#C8AE7C', shade: 'rgba(100,70,30,0.3)', shadeOff: [-14, -10], line: 6 }); ctx.restore();
}
export function b10(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const ideas = c('Ideas', -2), y22 = c('1822', -3), oken = c('Oken', -2), diff = c('different city', -3), brit = c('British', -2), y31 = c('1831', -3), jour = c('Journals', -2), nat = c('Nature', -2), y69 = c('1869', -3), fif = c('fifteen', -3), meet = c('Meetings', -2), arg = c('argue', -2), pub = c('publish', -2), cred = c('credit', -3);
  S.push({ at: 0, cam: cam0, draw(ctx, t) {
    parchment(ctx); const e = t.lf, l = L(0);
    stk(ctx, t, 220, [[0, 'point', 'grin', [1, -0.4]]], 120);
    tag(ctx, 'IDEAS HAD TO TRAVEL', 1000, 110, e, 4, { size: 66, bg: '#FFC44A', rot: -0.03 });
    dateCard(ctx, 'LEIPZIG', '1822', 1450, 880, e, y22, { size: 120 });
    fr(ctx, 520, 560, 250, 310, 'oken', e, oken, { bg: '#A89C88' }); nm(ctx, 'LORENZ OKEN', 520, 750, e, oken + 3, { size: 34 });
    // city dots hopping
    const cities = [[900, 330, 'LEIPZIG'], [1260, 400, 'BERLIN'], [1540, 520, 'HAMBURG'], [1120, 640, 'MUNICH']];
    cities.forEach(([x, y, n], i) => { const at = l(diff) + i * 18; if (e < at) return; pop(ctx, x, y, e, at, () => { fill(ctx, ellipsePts(x, y, 20, 20, 14), '#C8402A'); stroke(ctx, ellipsePts(x, y, 20, 20, 14), { w: 5, closed: true, raw: true }); }); nm(ctx, n, x, y - 50, e, at + 2, { size: 28 }); if (i > 0) arrow(ctx, [[cities[i - 1][0], cities[i - 1][1]], [x, y]], e, at, { w: 7, color: '#6A4428', dur: 12 }); });
    if (e >= l(diff)) tag(ctx, 'A NEW CITY EVERY YEAR', 1230, 220, e, l(diff), { size: 46, bg: '#B8E0F0', rot: 0.02 });
  } });
  S.push({ at: brit, cam: cam0, draw(ctx, t) {
    parchment(ctx); const e = t.lf, l = L(brit);
    stk(ctx, t, 220, [[0, 'wow', 'grin', [1, -0.4]]], 120);
    fill(ctx, ellipsePts(560, 560, 24, 24, 14), '#C8402A'); nm(ctx, 'GERMANY · 1822', 560, 490, e, 2, { size: 34 });
    fill(ctx, ellipsePts(1340, 400, 24, 24, 14), '#3A8AC8'); dateCard(ctx, 'YORK', '1831', 1380, 760, e, l(y31), { size: 130 });
    arrow(ctx, [[600, 540], [900, 440], [1300, 400]], e, 6, { w: 14, color: '#C8402A', dur: 22 });
    stampT(ctx, 'COPIED!', 960, 250, e, 22, { size: 120, rot: -0.05, back: '#FFF3DC' });
    tag(ctx, 'BRITISH ASSOCIATION', 1340, 330, e, 10, { size: 38, bg: '#B8E0F0' });
  } });
  S.push({ at: jour, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(jour);
    stk(ctx, t, 220, [[0, 'point', 'grin', [1, -0.4]]], 120);
    if (e >= l(nat)) pop(ctx, 760, 480, e, l(nat), () => { ctx.save(); ctx.translate(760, 480); ctx.rotate(-0.04); K.box(ctx, -230, -300, 460, 600, '#F6EBD3', '#D9C59E', { r: 8 }); fill(ctx, rrect(-210, -280, 420, 110, 6), '#2E4A42'); txt(ctx, 'NATURE', 0, -190, { size: 96, font: 'Luckiest', fill: '#FFF8E8', line: null, shadow: false }); for (let i = 0; i < 8; i++) stroke(ctx, [[-190, -110 + i * 36], [190, -110 + i * 36]], { w: 5, color: 'rgba(40,30,20,0.4)', raw: true }); ctx.restore(); });
    if (e >= l(y69)) tag(ctx, '4 NOVEMBER 1869', 760, 830, e, l(y69), { size: 44, bg: '#FFC44A', rot: 0.02 });
    // doubling bars 1, 2, 4, 8
    if (e >= l(fif) - 10) { E.bars(ctx, 1150, 880, 640, 520, [0.125, 0.25, 0.5, 1], ['#E8C65A', '#E8A83A', '#E2783A', '#E25A3C'], e, l(fif) - 10); tag(ctx, 'JOURNALS DOUBLE ROUGHLY\nEVERY 15 YEARS', 1470, 330, e, l(fif), { size: 48, bg: '#FFF3DC', rot: 0.02, sub: "Price's estimate" }); ['×1', '×2', '×4', '×8'].forEach((s, i) => { if (e > l(fif) + i * 6 + 8) txt(ctx, s, 1150 + 40 * 0 + 80 + i * 160, 930, { size: 44, fill: '#2C2118', line: null, shadow: false }); }); }
  } });
  S.push({ at: meet, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(meet);
    stk(ctx, t, 220, [[0, 'point', 'grin', [1, -0.4]]], 120);
    tag(ctx, 'MEETINGS', 760, 160, e, 4, { size: 66, bg: '#B8E08A', rot: -0.03 }); tag(ctx, 'JOURNALS', 1500, 160, e, l(pub) - 6, { size: 66, bg: '#FFC44A', rot: 0.03 });
    person(ctx, 640, 760, 2.0, 0); person(ctx, 900, 760, 2.0, 1);
    if (e >= l(arg)) { bubble(ctx, 640, 480, 280, 150, e, l(arg), (cx) => txt(cx, 'NO!', 0, 25, { size: 76, fill: '#C8402A', line: null, shadow: false }), { tail: [0, 100] }); bubble(ctx, 900, 480, 280, 150, e, l(arg) + 8, (cx) => txt(cx, 'YES!', 0, 25, { size: 76, fill: '#2E7D86', line: null, shadow: false }), { tail: [0, 100] }); }
    tag(ctx, 'ARGUE IN PERSON', 770, 880, e, l(arg), { size: 48, bg: '#FFF3DC' });
    if (e >= l(pub)) { pop(ctx, 1500, 560, e, l(pub), () => { K.box(ctx, 1390, 420, 220, 280, '#F6EBD3', '#D9C59E', { r: 8 }); for (let i = 0; i < 6; i++) stroke(ctx, [[1410, 450 + i * 36], [1590, 450 + i * 36]], { w: 5, color: 'rgba(40,30,20,0.45)', raw: true }); }); tag(ctx, 'PUBLISH', 1500, 760, e, l(pub), { size: 48, bg: '#FFF3DC' }); }
    if (e >= l(cred)) { check(ctx, 1600, 440, 50, e, l(cred)); tag(ctx, '+ GET CREDIT', 1500, 860, e, l(cred), { size: 54, bg: '#FFC44A', rot: 0.03 }); }
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 11 trains, letters, print ----------------
export function b11(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const then = c('Then the post', -2), penny = c('penny', -3), trains = c('trains', -3), dar = c('Darwin', -2), fif = c('fifteen', -3), two = c('two thousand', -3), steam = c('Steam-powered', -2), cheap = c('cheaper paper', -3), read = c('read', -3), eng = c('In England', -2), men = c('two-thirds', -2), wom = c('half', -2), nine = c('nine in ten', -4), y91 = c('1891', -3), more = c('More readers', -2), stu = c('students', -2), sci = c('scientists', -3);
  S.push({ at: 0, cam: [[0, 960, 540, 1.04], [trains, 960, 540, 1.0]], draw(ctx, t) {
    skyBG(ctx, t, 'day', true, 0.7); const e = t.lf, l = L(0);
    stk(ctx, t, 230, [[0, 'point', 'grin', [1, -0.4]]], 120);
    stroke(ctx, [[0, 900], [1920, 900]], { w: 10, color: '#4A4E56', raw: true }); for (let i = 0; i < 30; i++) stroke(ctx, [[i * 70 - (e * 3) % 70, 896], [i * 70 - (e * 3) % 70 - 10, 930]], { w: 8, color: '#6A4428', raw: true });
    E.train(ctx, 1000 + Math.sin(e * 0.05) * 20, 880, 1.0, e);
    if (e >= penny) tag(ctx, 'PENNY POST', 700, 300, e, penny, { size: 70, bg: '#FFC44A', rot: -0.04 });
    if (e >= trains) tag(ctx, 'MAIL SORTED ON TRAINS', 1400, 300, e, trains, { size: 52, bg: '#B8E0F0', rot: 0.03 });
    for (let i = 0; i < 6; i++) { const k = ((e * 0.012 + i * 0.17) % 1); E.letter(ctx, lerp(500, 1700, k), 560 - Math.sin(k * Math.PI) * 160, 0.8, (k - 0.5) * 0.8); }
  } });
  S.push({ at: dar, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(dar);
    fr(ctx, 430, 440, 330, 410, 'darwin', e, 2, { bg: '#98A8A0' }); nm(ctx, 'CHARLES DARWIN', 430, 700, e, 5, { size: 42 });
    for (let i = 0; i < 14; i++) { const at = 6 + i * 2; if (e >= at) E.letter(ctx, 960 + (i % 7) * 120 + (i % 3) * 8, 260 + Math.floor(i / 7) * 130, 0.9, ((i * 37) % 11 - 5) * 0.03); }
    counter(ctx, 15000, 1250, 640, e, l(fif), 36, { size: 150, suffix: '+' }); tag(ctx, 'LETTERS', 1250, 720, e, l(fif) + 8, { size: 56, bg: '#FFC44A' });
    if (e >= l(two)) { counter(ctx, 2000, 1200, 800, e, l(two), 24, { size: 110, prefix: '~' }); tag(ctx, 'CORRESPONDENTS', 1620, 790, e, l(two) + 8, { size: 46, bg: '#B8E0F0', rot: 0.03 }); }
  } });
  S.push({ at: steam, cam: cam0, draw(ctx, t) {
    const R = factory(); rm(ctx, t, R); const e = t.lf, l = L(steam);
    stk(ctx, t, 220, [[0, 'point', 'grin', [1, -0.4]]], 120);
    E.press(ctx, 960, 880, 1.15, e);
    tag(ctx, 'STEAM PRESSES', 960, 160, e, 3, { size: 66, bg: '#FFC44A', rot: -0.03 });
    if (e >= l(cheap)) tag(ctx, 'CHEAPER PAPER', 1500, 300, e, l(cheap), { size: 54, bg: '#E8D2A0', rot: 0.04 });
    if (e >= l(read)) { stampT(ctx, 'CHEAP BOOKS + MAGAZINES', 1100, 380, e, l(read) - 20, { size: 62, rot: -0.03, back: '#FFF3DC' }); }
  } });
  S.push({ at: eng, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(eng);
    stk(ctx, t, 200, [[0, 'point', 'smug', [1, -0.4]], [l(y91), 'wow', 'grin', [1, -0.4]]], 115);
    tag(ctx, 'ENGLAND: COULD SIGN THEIR OWN NAME', 1100, 100, e, 3, { size: 52, bg: '#FFC44A', rot: -0.02 });
    // grouped bars: 1841 men .67 women .51, 1891 men .936 women .927
    const base = 800, H = 500;
    stroke(ctx, [[520, base], [1800, base]], { w: 6, raw: true }); stroke(ctx, [[520, base], [520, base - H - 20]], { w: 6, raw: true });
    const B = [[620, 0.67, '#3A8AC8', 'MEN', l(men)], [780, 0.51, '#E25A3C', 'WOMEN', l(wom)], [1180, 0.936, '#3A8AC8', 'MEN', l(y91)], [1340, 0.927, '#E25A3C', 'WOMEN', l(y91) + 4]];
    B.forEach(([x, v, col, lab, at]) => { const k = eout((e - at) / 16); if (k > 0) { const bh = H * v * k; ctx.save(); K.box(ctx, x, base - bh, 120, bh, col, 'rgba(0,0,0,0.25)', { r: 8 }); ctx.restore(); if (k > 0.95) txt(ctx, Math.round(v * 100) + '%', x + 60, base - bh - 18, { size: 52, fill: '#FFF3DC' }); } if (e >= at) txt(ctx, lab, x + 60, base + 46, { size: 34, fill: '#2C2118', line: null, shadow: false }); });
    tag(ctx, '1841', 760, 880, e, 4, { size: 54, bg: '#FFF3DC' }); tag(ctx, '1891', 1300, 880, e, l(y91) - 6, { size: 54, bg: '#FFC44A' });
    if (e >= l(nine)) stampT(ctx, '9 IN 10 OF BOTH', 1560, 360, e, l(nine), { size: 70, rot: 0.04, back: '#FFF3DC' });
  } });
  S.push({ at: more, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(more);
    stk(ctx, t, 260, [[0, 'wow', 'grin', [1, -0.4]]], 125);
    tag(ctx, 'MORE READERS', 780, 420, e, 3, { size: 70, bg: '#B8E0F0', rot: -0.03 }); arrow(ctx, [[1000, 440], [1160, 440]], e, 12, { w: 14, color: INK, dur: 8 });
    tag(ctx, 'MORE STUDENTS', 1380, 540, e, l(stu), { size: 70, bg: '#B8E08A', rot: 0.03 }); arrow(ctx, [[1380, 600], [1380, 700]], e, l(stu) + 10, { w: 14, color: INK, dur: 8 });
    tag(ctx, 'MORE SCIENTISTS', 1280, 800, e, l(sci), { size: 76, bg: '#FFC44A', rot: -0.02 });
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 12 low-hanging fruit ----------------
export function b12(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const anot = c('Another reason', -2), low = c('hung low', -3), huge = c('Huge fields', -2), nobody = c('Nobody', -2), elec = c('electricity', -3), elem = c('elements', -3), heat = c('heat', -3), first = c('A first', -2), names = c('names', -3), y1900 = c('1900', -3), kel = c('Lord Kelvin', -2), clouds = c('two clouds', -3), chas = c('Chasing', -2), rel = c('relativity', -3), qua = c('quantum', -3), sky = c('The sky', -2), storm = c('storm', -3);
  S.push({ at: 0, cam: [[0, 960, 540, 1.04], [low, 960, 540, 1.0]], draw(ctx, t) {
    skyBG(ctx, t, 'day', true, 0.7); const e = t.lf, l = L(0);
    stk(ctx, t, 330, [[0, 'point', 'grin', [1, -0.4]], [low - 0, 'hold', 'smug', [1, -0.5]]], 150);
    E.appleTree(ctx, 1250, 960, 1.0, e);
    const fruits = [[1100, 700, 'ELECTRICITY'], [1400, 720, 'HEAT'], [1240, 640, 'THE ELEMENTS']];
    fruits.forEach(([x, y, n], i) => pop(ctx, x, y, e, 4 + i * 4, () => E.apple(ctx, x, y, 34, ['#D8402A', '#F2B72E', '#4DAA6A'][i])));
    [[1080, 280], [1330, 240], [1500, 340], [1200, 380]].forEach(([x, y], i) => pop(ctx, x, y, e, 16 + i * 3, () => E.apple(ctx, x, y, 30, '#E8A8A0')));
    tag(ctx, 'LOW-HANGING FRUIT', 960, 110, e, 6, { size: 74, bg: '#FFC44A', rot: -0.03 });
  } });
  S.push({ at: huge, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(huge);
    stk(ctx, t, 250, [[0, 'shrug', 'worried', [1, -0.3]]], 130);
    tag(ctx, 'HUGE FIELDS: BRAND NEW', 1100, 120, e, 3, { size: 62, bg: '#FFC44A', rot: -0.03 });
    const items = [['ELECTRICITY', l(elec), 800], ['THE ELEMENTS', l(elem), 1180], ['WHAT IS HEAT?', l(heat), 1560]];
    items.forEach(([n, at, x], i) => { pop(ctx, x, 520, e, at, () => txt(ctx, '?', x, 640, { size: 260, fill: '#E25A3C', lw: 36, font: 'Luckiest' })); tag(ctx, n, x, 760, e, at + 2, { size: 52, bg: ['#B8E0F0', '#B8E08A', '#F09A7A'][i] }); });
  } });
  S.push({ at: first, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(first);
    stk(ctx, t, 240, [[0, 'point', 'grin', [1, -0.4]]], 125);
    pop(ctx, 1150, 520, e, 3, () => { ctx.save(); ctx.translate(1150, 520); ctx.rotate(-0.03); K.box(ctx, -420, -330, 840, 640, '#F6EBD3', '#D9C59E', { r: 12 }); txt(ctx, 'TEXTBOOK', 0, -230, { size: 80, fill: '#2C2118', line: null, shadow: false }); ctx.restore(); });
    [['VOLT', 'Volta', 880, 460], ['JOULE', 'Joule', 1350, 460], ['KELVIN', 'Kelvin', 880, 640], ['HERTZ', 'Hertz', 1350, 640]].forEach(([u, who, x, y], i) => { tag(ctx, u, x, y, e, l(names) - 24 + i * 8, { size: 64, bg: ['#FFC44A', '#B8E08A', '#B8E0F0', '#F09A7A'][i], rot: (i % 2 ? 1 : -1) * 0.03 }); });
    stampT(ctx, 'LAWS + UNITS NAMED AFTER PEOPLE', 1150, 840, e, l(names), { size: 50, rot: -0.02, back: '#FFF3DC' });
  } });
  S.push({ at: y1900, cam: cam0, draw(ctx, t) {
    skyBG(ctx, t, 'day', false); const e = t.lf, l = L(y1900);
    dateCard(ctx, '', '1900', 460, 230, e, 2, { size: 160 });
    fr(ctx, 460, 560, 290, 360, 'kelvin', e, l(kel), { bg: '#98A8B8' }); nm(ctx, 'LORD KELVIN', 460, 790, e, l(kel) + 3, { size: 40 });
    const cl = [[1150, 400, 1.0], [1560, 520, 0.8]];
    cl.forEach(([x, y, s], i) => { const at = l(clouds) + i * 6; pop(ctx, x, y, e, at, () => { for (const [dx, dy, r] of [[0, 0, 70], [-70, 20, 55], [70, 25, 58], [20, -40, 55]]) fill(ctx, ellipsePts(x + dx * s, y + dy * s, r * s, r * 0.8 * s, 20), '#A0A4AC'); stroke(ctx, ellipsePts(x, y, 130 * s, 70 * s, 30), { w: 0.1, color: 'rgba(0,0,0,0)', raw: true }); }); });
    tag(ctx, 'TWO CLOUDS OVER PHYSICS', 1350, 230, e, l(clouds), { size: 64, bg: '#FFC44A', rot: -0.03 });
  } });
  S.push({ at: chas, cam: cam0, draw(ctx, t) {
    const e = t.lf, l = L(chas); skyBG(ctx, t, 'night', false);
    stk(ctx, t, 260, [[0, 'wow', 'wow', [1, -0.4]], [l(sky), 'shrug', 'worried', [1, -0.3]]], 130);
    const dk = (x, y, s, a) => { for (const [dx, dy, r] of [[0, 0, 100], [-100, 30, 80], [100, 36, 84], [30, -60, 80], [-40, -40, 70]]) fill(ctx, ellipsePts(x + dx * s, y + dy * s, r * s, r * 0.8 * s, 20), `rgba(40,44,60,${a})`); };
    pop(ctx, 1000, 380, e, l(rel), () => dk(1000, 380, 1.4, 1)); pop(ctx, 1560, 450, e, l(qua), () => dk(1560, 450, 1.2, 1));
    tag(ctx, 'RELATIVITY', 1000, 390, e, l(rel), { size: 70, bg: '#B8E0F0', rot: -0.03 }); tag(ctx, 'QUANTUM', 1560, 460, e, l(qua), { size: 70, bg: '#F09A7A', rot: 0.03 });
    if (e >= l(storm)) { const k = e - l(storm); if (k < 6 || (k > 10 && k < 14)) { ctx.save(); C.screen(ctx); ctx.fillStyle = 'rgba(255,255,230,0.35)'; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); } stroke(ctx, [[1280, 540], [1230, 640], [1290, 650], [1220, 780]], { w: 16, color: '#FFE45A', raw: true }); stampT(ctx, 'A STORM', 1300, 880, e, l(storm), { size: 110, rot: -0.05, back: '#FFF3DC' }); }
    if (e >= l(sky) && e < l(storm)) tag(ctx, 'LOOKED TIDY…', 1280, 880, e, l(sky), { size: 66, bg: '#FFF3DC' });
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 13 the photo, and the bias ----------------
const ROWS = [[11, [5, 7, 8]], [9, [0, 2, 4, 5, 6, 7, 8]], [9, [0, 1, 2, 3, 4, 7, 8]]]; // [count, indices that won a Nobel]
function solvay(ctx, e, at, lightAt, dimAt, x0 = 960, y0 = 720) {
  let k = 0; ROWS.forEach(([n, noble], r) => { const sp = 120, w0 = x0 - (n - 1) * sp / 2; for (let i = 0; i < n; i++, k++) { const a = at + k; if (e < a) continue; const sc = Math.min(1, (e - a) / 5); const win = noble.includes(i); const lit = win && e >= lightAt + noble.indexOf(i) * 3; const dim = !win && e >= dimAt; ctx.save(); ctx.translate(w0 + i * sp, y0 + r * 130 - (2 - r) * 0); ctx.scale(sc, sc); ctx.globalAlpha = dim ? 0.35 : 1; E.mini(ctx, 0, 0, 1.0 + r * 0.12, { body: lit ? '#E8A83A' : '#6A5A4A', glow: lit, medal: lit, hair: i % 2 ? '#4A3426' : null }); ctx.restore(); } });
}
export function b13(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const photo = c('photo', -3), y27 = c('1927', -2), tw9 = c('twenty-nine', -3), sev = c('seventeen', -3), not28 = c('Not', -2), w28 = c('twenty-eight', -3), wild = c('wild', -3), ein = c('Einstein', -2), cur = c('Curie', -2), boh = c('Bohr', -2), pla = c('Planck', -2), sch = c('Schrödinger', -2), hei = c('Heisenberg', -2), mir = c('miracle', -3), sel = c('selection', -3), surv = c('survivors', -3), behind = c('Behind', -2), many = c('many capable', -2), and = c('And for much', -2), half = c('half', -3), pru = c('Prussian', -2), y08 = c('1908', -3);
  S.push({ at: 0, cam: [[0, 960, 540, 1.04], [y27, 960, 540, 1.0]], draw(ctx, t) {
    paperBG(ctx, '#D8C9A8'); const e = t.lf, l = L(0);
    stk(ctx, t, 220, [[0, 'point', 'grin', [1, -0.4]]], 120);
    tag(ctx, 'THE PHOTO', 1000, 110, e, 4, { size: 70, bg: '#FFC44A', rot: -0.03 });
    pop(ctx, 1050, 540, e, 6, () => { K.box(ctx, 380, 190, 1340, 700, '#EFE4CC', '#B8A878', { r: 16 }); K.box(ctx, 410, 220, 1280, 640, '#CDBE98', 'rgba(0,0,0,0.25)', { r: 8 }); });
    solvay(ctx, e, l(y27) - 4, 9999, 9999, 1050, 400); 
    dateCard(ctx, 'BRUSSELS', '1927', 1500, 950, e, l(y27), { size: 100 });
    if (e >= l(tw9)) tag(ctx, '29 PEOPLE', 560, 980 - 0, e, l(tw9), { size: 50, bg: '#B8E0F0', rot: -0.02 });
  } });
  S.push({ at: sev, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#D8C9A8'); const e = t.lf, l = L(sev);
    K.box(ctx, 380, 150, 1340, 700, '#EFE4CC', '#B8A878', { r: 16 }); K.box(ctx, 410, 180, 1280, 640, '#CDBE98', 'rgba(0,0,0,0.25)', { r: 8 });
    solvay(ctx, e - 0 + 100, 0, l(sev) + 100, 9999, 1050, 360);
    if (e < l(wild)) { counter(ctx, 17, 480, 110, e, 4, 22, { size: 110 }); tag(ctx, 'OF 29 WON A NOBEL PRIZE', 1020, 110, e, 14, { size: 54, bg: '#FFC44A', rot: 0.02 }); }
    if (e >= l(not28)) { tag(ctx, '"28 OF 29"', 1640, 110, e, l(not28), { size: 60, bg: '#F09A7A', rot: 0.04 }); bigX(ctx, 1640, 110, 110, e, l(w28)); }
    if (e >= l(wild)) stampT(ctx, 'STILL WILD', 400, 120, e, l(wild), { size: 70, rot: -0.07, back: '#FFF3DC' });
  } });
  S.push({ at: ein, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(ein);
    const F = [['einstein', 'EINSTEIN', l(ein)], ['curie', 'CURIE', l(cur)], ['boltzmann', 'BOHR', l(boh)], ['planck', 'PLANCK', l(pla)], ['schro', 'SCHRÖDINGER', l(sch)], ['heisenberg', 'HEISENBERG', l(hei)]];
    F.forEach(([who, n, at], i) => { const x = 330 + i * 255; fr(ctx, x, 520, 220, 280, who === 'boltzmann' ? 'bohr' : who, e, at, { bg: ['#A8A890', '#A0B0A8', '#B0A8A0', '#A0A8B8', '#A8B0A0', '#B8A8A0'][i] }); nm(ctx, n, x, 700, e, at + 3, { size: n.length > 8 ? 28 : 34 }); });
    stk(ctx, t, 260, [[0, 'wow', 'wow', [1, -0.4]]], 100, 1010);
    if (e >= l(mir)) stampT(ctx, 'LOOKS LIKE A MIRACLE', 960, 250, e, l(mir), { size: 90, rot: -0.03, back: '#FFF3DC' });
  } });
  S.push({ at: sel, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#D8C9A8'); const e = t.lf, l = L(sel);
    stk(ctx, t, 220, [[0, 'point', 'smug', [1, -0.4]], [l(behind), 'think', 'thinking', [0.6, -0.5]]], 120);
    tag(ctx, 'SELECTION EFFECT', 1100, 110, e, 4, { size: 70, bg: '#FFC44A', rot: -0.03 });
    // many faded people, a few lit (survivors)
    const r = C.rng(21); for (let i = 0; i < 60; i++) { const x = 560 + (i % 15) * 90 + (r() - 0.5) * 20, y = 520 + Math.floor(i / 15) * 100; if (e < 8 + i * 0.4) continue; const win = [7, 22, 39, 51].includes(i); ctx.save(); ctx.globalAlpha = win && e > l(surv) ? 1 : (e > l(behind) ? 0.35 : 0.9); E.mini(ctx, x, y, 0.9, { body: win && e > l(surv) ? '#E8A83A' : '#6A5A4A', glow: win && e > l(surv), medal: win && e > l(surv) }); ctx.restore(); }
    if (e >= l(surv)) tag(ctx, 'WE REMEMBER THE SURVIVORS', 1180, 380, e, l(surv), { size: 56, bg: '#FFF3DC', rot: 0.02 });
    if (e >= l(many)) tag(ctx, 'MANY CAPABLE PEOPLE WE NEVER LEARNED ABOUT', 1180, 900, e, l(many), { size: 40, bg: '#B8E0F0' });
  } });
  S.push({ at: and, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(and);
    stk(ctx, t, 230, [[0, 'shrug', 'worried', [1, -0.3]]], 125);
    pop(ctx, 1200, 560, e, 4, () => { ctx.save(); ctx.translate(1200, 560); K.box(ctx, -230, -300, 460, 600, '#7A5236', '#4E3322', { r: 16 }); K.box(ctx, -190, -260, 380, 520, '#8A6040', 'rgba(0,0,0,0.25)', { r: 10 }); K.disc(ctx, 140, 20, 18, 18, '#F0C33A', '#B8901A', 5); txt(ctx, 'UNIVERSITY', 0, -170, { size: 52, fill: '#FFF3DC', lw: 8 }); ctx.restore(); });
    tag(ctx, 'HALF THE TALENT POOL SHUT OUT', 1200, 190, e, l(half), { size: 54, bg: '#F09A7A', rot: -0.03 });
    if (e >= l(pru)) tag(ctx, 'PRUSSIA: REGULAR ENROLMENT FROM 1908', 1200, 900, e, l(pru), { size: 46, bg: '#FFC44A', rot: 0.02 });
    if (e >= l(y08)) { stampT(ctx, '1908', 1560, 420, e, l(y08), { size: 120, rot: 0.06, back: '#FFF3DC' }); }
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 14 are there fewer geniuses now? ----------------
export function b14(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const so = c('So,', -2), fewer = c('fewer', -3), almost = c('Almost certainly not', -2), far = c('far more', -3), what = c('What changed', -2), easy = c('easy', -3), used = c('used up', -3), well = c('A well-known', -2), rising = c('rising', -3), falling = c('falling', -3), keep = c('Keeping', -2), eighteen = c('eighteen', -3), early = c('early', -3), today = c("Today's", -2), teams = c('big teams', -3), spread = c('spread', -3);
  S.push({ at: 0, cam: [[0, 960, 540, 1.04], [almost, 960, 540, 1.0]], draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(0);
    stk(ctx, t, 260, [[0, 'think', 'thinking', [0.6, -0.6]], [almost, 'shrug', 'smug', [1, -0.2]], [far, 'point', 'grin', [1, -0.4]]], 140);
    pop(ctx, 800, 330, e, 4, () => txt(ctx, '?', 800, 440, { size: 300, fill: '#E25A3C', lw: 40, font: 'Luckiest' }));
    tag(ctx, 'FEWER GENIUSES NOW?', 1250, 130, e, 6, { size: 74, bg: '#FFC44A', rot: -0.02 });
    if (e >= almost) stampT(ctx, 'ALMOST CERTAINLY NOT', 1250, 330, e, almost, { size: 70, rot: -0.04, back: '#FFF3DC' });
    if (e >= far) { E.crowd(ctx, 920, 640, 12, 4, 80, 80, 0.7, 48, e, far); tag(ctx, 'FAR MORE RESEARCHERS', 1330, 900 - 40, e, far + 20, { size: 52, bg: '#B8E08A', rot: 0.02 }); }
  } });
  S.push({ at: what, cam: cam0, draw(ctx, t) {
    skyBG(ctx, t, 'day', true, 0.7); const e = t.lf, l = L(what);
    stk(ctx, t, 330, [[0, 'point', 'smug', [1, -0.4]], [l(used), 'shrug', 'smug', [1, -0.2]]], 150);
    E.appleTree(ctx, 1250, 960, 1.0, e);
    [[1130, 300], [1380, 260], [1490, 380], [1260, 400], [1180, 450]].forEach(([x, y], i) => E.apple(ctx, x, y, 30, '#E8A8A0'));
    [[1100, 700], [1400, 720], [1240, 640]].forEach(([x, y], i) => { if (e < l(used)) E.apple(ctx, x, y, 34, ['#D8402A', '#F2B72E', '#4DAA6A'][i]); else { const k = eout((e - l(used) - i * 3) / 10); if (k < 1) E.apple(ctx, x, y + k * 300, 34 * (1 - k), '#D8402A'); } });
    tag(ctx, 'THE EASY ONES GOT USED UP', 960, 130, e, l(easy), { size: 68, bg: '#FFC44A', rot: -0.03 });
  } });
  S.push({ at: well, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(well);
    stk(ctx, t, 220, [[0, 'point', 'grin', [1, -0.4]]], 120);
    tag(ctx, 'AN ECONOMICS STUDY', 1100, 110, e, 3, { size: 60, bg: '#B8E0F0', rot: -0.02 });
    const ox = 540, oy = 880; stroke(ctx, [[ox, oy], [1760, oy]], { w: 7, raw: true }); stroke(ctx, [[ox, oy], [ox, 230]], { w: 7, raw: true });
    const up = Array.from({ length: 30 }, (_, i) => [ox + 20 + i * 40, oy - 50 - Math.pow(i / 29, 1.6) * 460]); const dn = Array.from({ length: 30 }, (_, i) => [ox + 20 + i * 40, 330 + Math.pow(i / 29, 1.3) * 400]);
    const nU = Math.round(30 * eout((e - l(rising)) / 40)), nD = Math.round(30 * eout((e - l(falling)) / 40));
    if (e >= l(rising)) stroke(ctx, up.slice(0, Math.max(2, nU)), { w: 14, color: '#3A8AC8', raw: true }); if (e >= l(falling)) stroke(ctx, dn.slice(0, Math.max(2, nD)), { w: 14, color: '#E25A3C', raw: true });
    tag(ctx, 'EFFORT RISES', 1500, 330, e, l(rising), { size: 54, bg: '#B8E0F0', rot: 0.03 }); tag(ctx, 'IDEAS PER RESEARCHER FALL', 1450, 760 - 0, e, l(falling), { size: 50, bg: '#F09A7A', rot: -0.02 });
  } });
  S.push({ at: keep, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(keep);
    stk(ctx, t, 220, [[0, 'wow', 'wow', [1, -0.4]]], 120);
    P.chip(ctx, 720, 520, 1.2, e); tag(ctx, "MOORE'S LAW", 720, 760, e, 6, { size: 56, bg: '#FFC44A', rot: -0.03 });
    counter(ctx, 18, 1380, 560, e, l(eighteen), 18, { size: 250, suffix: '×+' }); tag(ctx, 'MORE RESEARCHERS', 1380, 700, e, l(eighteen) + 10, { size: 62, bg: '#B8E08A', rot: 0.02 });
    if (e >= l(early)) tag(ctx, 'THAN IN THE EARLY 1970s', 1380, 820, e, l(early), { size: 50, bg: '#FFF3DC', rot: -0.02 });
  } });
  S.push({ at: today, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(today);
    stk(ctx, t, 240, [[0, 'point', 'grin', [1, -0.4]]], 120);
    // paper with many author tags
    pop(ctx, 1200, 520, e, 4, () => { ctx.save(); ctx.translate(1200, 520); ctx.rotate(-0.02); K.box(ctx, -420, -300, 840, 560, '#F6EBD3', '#D9C59E', { r: 10 }); txt(ctx, 'BIG DISCOVERY', 0, -200, { size: 70, fill: '#2C2118', line: null, shadow: false }); for (let i = 0; i < 5; i++) stroke(ctx, [[-340, -140 + i * 34], [340, -140 + i * 34]], { w: 5, color: 'rgba(40,30,20,0.4)', raw: true }); ctx.restore(); });
    if (e >= l(teams)) for (let i = 0; i < 12; i++) { const a = l(teams) + i * 2; if (e >= a) tag(ctx, ['A. KIM', 'R. PATEL', 'L. CHEN', 'M. ROSSI', 'S. OKAFOR', 'J. SILVA', 'T. NOVAK', 'N. HAYES', 'Y. SATO', 'P. DIAZ', 'K. ALI', 'E. WOLF'][i], 810 + (i % 4) * 260, 560 + Math.floor(i / 4) * 80, e, a, { size: 30, bg: '#FFF3DC', rot: ((i * 7) % 5 - 2) * 0.02, snd: null }); }
    tag(ctx, 'BIG TEAMS', 1200, 150, e, l(teams), { size: 78, bg: '#FFC44A', rot: -0.03 });
    if (e >= l(spread)) stampT(ctx, 'CREDIT SPREAD ACROSS MANY NAMES', 1200, 880, e, l(spread), { size: 54, rot: -0.02, back: '#FFF3DC' });
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 15 outro ----------------
export function b15(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const right = c('right', -3), bunch = c('bunch', -3), but = c('But', -2), gene = c('genius gene', -3), sys = c('system', -3), uni = c('universities', -2), ind = c('industries', -2), labs = c('labs', -2), jour = c('journals', -2), fields = c('brand-new', -2), hind = c('hindsight', -2), build = c('Build that', -2), boom = c('boom', -3), fol = c('Follow', -3);
  S.push({ at: 0, cam: [[0, 960, 540, 1.04], [bunch, 960, 540, 1.0]], draw(ctx, t) {
    raysBG(ctx, t.lf, 'plum', 960, 500); const e = t.lf;
    stk(ctx, t, 300, [[0, 'point', 'smug', [1, -0.5]]], 150);
    tag(ctx, 'YOU WERE RIGHT, ROUGHLY', 1150, 170, e, right, { size: 70, bg: '#FFC44A', rot: -0.03 });
    // 1850-1930 timeline with names bunched
    stroke(ctx, [[700, 700], [1800, 700]], { w: 10, color: '#FFF3DC', raw: true });
    tag(ctx, '1850', 760, 770, e, 4, { size: 44, bg: '#FFF3DC' }); tag(ctx, '1930', 1740, 770, e, 4, { size: 44, bg: '#FFF3DC' });
    if (e >= bunch) ['darwin', 'maxwell', 'boltzmann', 'curie', 'planck', 'einstein', 'schro'].forEach((w, i) => { const at = bunch + i * 3; fr(ctx, 790 + i * 150, 500, 130, 170, w, e, at, { bg: '#98A8A0' }); });
  } });
  S.push({ at: but, cam: cam0, draw(ctx, t) {
    raysBG(ctx, t.lf, 'plum', 960, 500); const e = t.lf, l = L(but);
    stk(ctx, t, 300, [[0, 'shrug', 'smug', [1, -0.2]]], 150);
    tag(ctx, 'A GENIUS GENE', 1200, 420, e, l(gene) - 10, { size: 100, bg: '#F6EBD3', rot: -0.03 }); if (e >= l(gene)) bigX(ctx, 1200, 420, 300, e, l(gene));
    if (e >= l(sys) - 10) stampT(ctx, 'IT WAS A SYSTEM', 1250, 800, e, l(sys) - 10, { size: 110, rot: -0.04, back: '#FFF3DC' });
  } });
  S.push({ at: sys + 20, cam: cam0, draw(ctx, t) {
    raysBG(ctx, t.lf, 'plum', 960, 500); const e = t.lf, l = L(sys + 20);
    stk(ctx, t, 220, [[0, 'point', 'grin', [1, -0.4]]], 115);
    const items = [['UNIVERSITIES THAT REWARDED RESEARCH', uni], ['INDUSTRIES WITH EXPENSIVE PROBLEMS', ind], ['LABS + TEACHERS', labs], ['JOURNALS + TRAINS', jour], ['BRAND-NEW FIELDS', fields], ['HINDSIGHT PICKS THE WINNERS', hind]];
    items.forEach(([n, at], i) => { const x = 1200, y = 210 + i * 112; tag(ctx, n, x, y, e, l(at) + 0, { size: 46, bg: ['#FFC44A', '#B8E08A', '#B8E0F0', '#F09A7A', '#E8D2A0', '#FFF3DC'][i], rot: (i % 2 ? 1 : -1) * 0.02 }); check(ctx, 580, y + 8, 30, e, l(at) + 6); });
  } });
  S.push({ at: build, cam: cam0, draw(ctx, t) {
    raysBG(ctx, t.lf, 'plum', 960, 500); const e = t.lf, l = L(build);
    stk(ctx, t, 330, [[0, 'armsUp', 'proud', [1, -0.5]]], 150);
    stampT(ctx, 'BUILD THE SYSTEM, GET A BOOM', 1250, 360, e, 6, { size: 80, rot: -0.04, back: true });
  } });
  S.push({ at: fol, cam: cam0, draw(ctx, t) {
    raysBG(ctx, t.lf, 'coral', 960, 520); const e = t.lf;
    sticky(ctx, t, 460, 1010, 190, [[0, 'wave', 'grin', [0, -0.4]]]);
    tag(ctx, 'FOLLOW', 1250, 400, e, 3, { size: 130, bg: '#FFC44A', rot: -0.04 }); tag(ctx, 'STICKY CONCEPT', 1250, 600, e, 9, { size: 100, bg: '#FFF3DC', rot: 0.03 });
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
