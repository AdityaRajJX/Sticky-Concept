// Science boom, scenes 04-08
import { C, K, SE, home, lab, hall, factory, farm, pop, sticky, skyBG, RS } from '../../u4/common.js';
import * as P from '../../ep/props.js';
import * as E from './props.js';
const { tag, stampT, bigX, check, raysBG, paperBG, deskBG, txt, sfx, arrow, bubble, lerp, clamp, ease, eout, stroke, fill, ellipsePts, rrect, shape, glow, smooth, INK, counter, dateCard } = C;
const L = (s0) => (f) => f - s0;
const SY = 930, SR = 135;
const BODY = ['#4A5A68', '#8A4E3A', '#3E6A5E', '#6A4E7A', '#8A7A3A', '#3E5A8A'];
const person = (ctx, x, y, s, i, o = {}) => E.mini(ctx, x, y, s, { body: BODY[i % BODY.length], hair: i % 2 ? '#4A3426' : '#8A5A3A', ...o });
const rm = (ctx, t, R, p = 0.7) => { C.par(ctx, t, R.back, p); C.camXform(ctx, t.cam, 1); return R; };
const fr = (ctx, x, y, w, h, who, e, at, o = {}) => pop(ctx, x, y, e, at, () => E.framed(ctx, x, y, w, h, who, null, o), 1);
const nm = (ctx, s, x, y, e, at, o = {}) => tag(ctx, s, x, y, e, at, { size: 40, bg: '#FFF3DC', ...o });
const stk = (ctx, t, x, keys, R = SR, y = SY) => sticky(ctx, t, x, y, R, keys);
const cam0 = [[0, 960, 540, 1.0]];
const dark = (ctx, a) => { ctx.save(); C.screen(ctx); ctx.fillStyle = `rgba(10,8,20,${a})`; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); };
// ---------------- 04 research university ----------------
export function b04(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const job = c('That job', -2), prus = c('In Prussia', -2), hum = c('Humboldt', -2), prof = c("professors", -2), res = c('research', -2), stud = c('students', -2), sem = c('seminars', -2), germ = c('In German lands', -2), doc = c('doctorate', -3), early = c('started early', -4), just = c('Justus', -2), gie = c('Giessen', -2), barr = c('barracks', -3), real = c('real experiments', -2), other = c('Other countries', -2);
  S.push({ at: 0, cam: [[0, 960, 540, 1.05], [prus, 960, 540, 1.0]], draw(ctx, t) {
    paperBG(ctx, '#D8C9A8'); const e = t.lf, l = L(0);
    stk(ctx, t, 250, [[0, 'point', 'grin', [1, -0.4]]]);
    tag(ctx, 'THE JOB NEEDED A HOME', 1200, 130, e, 4, { size: 66, bg: '#FFC44A', rot: -0.03 });
    pop(ctx, 1250, 640, e, l(prus), () => E.hallFacade(ctx, 1250, 800, 0.85)); 
    tag(ctx, 'UNIVERSITY OF BERLIN', 1250, 880, e, l(prus) + 4, { size: 44, bg: '#FFF3DC' });
  } });
  S.push({ at: hum, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(hum);
    fr(ctx, 420, 430, 310, 390, 'humboldt', e, 2, { bg: '#A0A8B8' }); nm(ctx, 'WILHELM VON HUMBOLDT', 420, 680, e, 5, { size: 36 });
    if (e >= l(prof)) { tag(ctx, 'TEACH', 960, 260, e, l(prof), { size: 80, bg: '#B8E08A', rot: -0.04 }); }
    if (e >= l(res)) { tag(ctx, 'AND DO RESEARCH', 1380, 360, e, l(res), { size: 80, bg: '#FFC44A', rot: 0.03 }); stampT(ctx, 'NEW IDEA', 1550, 150, e, l(res) + 4, { size: 60, rot: 0.06, back: true }); }
    if (e >= l(stud)) { for (let i = 0; i < 4; i++) E.mini(ctx, 900 + i * 120, 880 - (i % 2) * 30, 1.2, { body: ['#4A5A68', '#8A4E3A', '#3E6A5E', '#6A4E7A'][i], hair: i % 2 ? '#4A3426' : null }); pop(ctx, 1500, 800, e, l(sem), () => { K.box(ctx, 1400, 700, 200, 140, '#C9A04A', '#8A6A24', { r: 8 }); K.box(ctx, 1420, 720, 160, 100, '#2E4A42', 'rgba(0,0,0,0.3)', { r: 4 }); }); tag(ctx, 'SEMINARS + LABS', 1560, 890, e, l(sem), { size: 50, bg: '#B8E0F0' }); }
  } });
  S.push({ at: germ, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(germ);
    stk(ctx, t, 270, [[0, 'point', 'grin', [1, -0.4]]]);
    tag(ctx, 'SCHOOL', 760, 450, e, 4, { size: 70, bg: '#FFF3DC', rot: -0.03 });
    arrow(ctx, [[930, 460], [1180, 460]], e, 10, { w: 16, color: INK, dur: 12 });
    pop(ctx, 1380, 440, e, l(doc), () => { ctx.save(); ctx.translate(1380, 440); ctx.rotate(-0.05); K.box(ctx, -180, -110, 360, 220, '#F6EBD3', '#D9C59E', { r: 12 }); stroke(ctx, [[-130, -40], [130, -40]], { w: 5, raw: true }); stroke(ctx, [[-110, 10], [110, 10]], { w: 5, raw: true }); fill(ctx, ellipsePts(120, 70, 36, 36, 20), '#C8402A'); txt(ctx, 'PhD', 0, -60, { size: 70, fill: '#2C2118', line: null, shadow: false }); ctx.restore(); });
    if (e >= l(doc)) tag(ctx, 'DOCTORATE = FIRST DEGREE', 1300, 700, e, l(doc) + 4, { size: 56, bg: '#FFC44A', rot: 0.02 });
    if (e >= l(early)) stampT(ctx, 'TRAINING STARTS EARLY', 1150, 230, e, l(early), { size: 70, rot: -0.04, back: true });
  } });
  S.push({ at: just, cam: [[0, 1100, 560, 1.0]], draw(ctx, t) {
    const R = lab(); rm(ctx, t, R); const e = t.lf, l = L(just);
    fr(ctx, 360, 410, 300, 380, 'liebig', e, 2, { bg: '#98A8A0' }); nm(ctx, 'JUSTUS VON LIEBIG', 360, 650, e, 5, { size: 36 });
    if (e >= l(gie)) dateCard(ctx, 'GIESSEN', '1826', 1450, 250, e, l(gie), { size: 150 });
    // bench with flasks and students
    K.box(ctx, 650, 790, 1200, 40, '#8A5A36', '#5E3C22', { r: 6 });
    [['#B070D0', 740], ['#4DAA6A', 880], ['#E25A3C', 1020], ['#F2B72E', 1160], ['#3A8AC8', 1300], ['#B070D0', 1440]].forEach(([col, x], i) => { if (e > 10 + i * 3) E.flask(ctx, x, 790, 0.62, col, 0.5, { bubbles: e * (i % 2 ? 1 : 0.6) }); });
    if (e >= l(barr)) tag(ctx, 'OLD ARMY BARRACKS', 1400, 420, e, l(barr), { size: 54, bg: '#E8D2A0', rot: -0.02 });
    if (e >= l(real)) { for (let i = 0; i < 5; i++) E.mini(ctx, 760 + i * 190, 905, 1.1, { body: '#F2EEE4', hair: i % 2 ? '#4A3426' : '#8A5A3A' }); stampT(ctx, 'ALL DAY, REAL EXPERIMENTS', 1200, 620, e, l(real), { size: 60, rot: -0.03, back: '#FFF3DC' }); }
  } });
  S.push({ at: other, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf;
    stk(ctx, t, 260, [[0, 'wow', 'grin', [1, -0.4]]]);
    pop(ctx, 960, 560, e, 2, () => E.hallFacade(ctx, 960, 700, 0.5)); tag(ctx, 'GERMANY', 960, 760, e, 4, { size: 44, bg: '#FFC44A' });
    [[1480, 360], [1480, 740], [640, 300]].forEach(([x, y], i) => { arrow(ctx, [[960, 560], [x, y]], e, 8 + i * 6, { w: 14, color: '#C8402A', dur: 10 }); pop(ctx, x, y, e, 14 + i * 6, () => E.hallFacade(ctx, x, y + 90, 0.32)); });
    stampT(ctx, 'COPIED THE RECIPE', 1200, 120, e, 22, { size: 70, rot: -0.03, back: '#FFF3DC' });
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 05 steam ----------------
export function b05(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const now = c('Now add', -2), every = c('everywhere', -3), nobody = c('nobody', -2), y24 = c('1824', -3), carn = c('Carnot', -3), asked = c('asked', -2), ans = c('His answer', -2), hot = c('hot', -2), cold = c('cold', -2), that = c('That question', -2), thermo = c('thermodynamics', -3), bolt = c('Boltzmann', -3), ent = c('entropy', -3), eng = c('Engineers', -2), phys = c('Physicists', -2);
  S.push({ at: 0, cam: [[0, 960, 540, 1.04], [every, 960, 540, 1.0]], draw(ctx, t) {
    const R = factory(); rm(ctx, t, R); const e = t.lf, l = L(0);
    stk(ctx, t, 250, [[0, 'point', 'grin', [1, -0.4]], [nobody, 'shrug', 'worried', [1, -0.3]]]);
    tag(ctx, 'MONEY + PROBLEMS', 1000, 120, e, 4, { size: 66, bg: '#FFC44A', rot: -0.03 });
    E.steamEngine(ctx, 1170, 880, 1.08, e);
    if (e >= every) tag(ctx, 'EVERYWHERE', 1650, 330, e, every, { size: 62, bg: '#B8E08A', rot: 0.04 });
    if (e >= nobody) { pop(ctx, 640, 260, e, nobody, () => txt(ctx, '?', 640, 340, { size: 240, fill: '#E25A3C', lw: 34, font: 'Luckiest' })); tag(ctx, 'NOBODY QUITE UNDERSTOOD', 760, 450, e, nobody + 4, { size: 44, bg: '#FFF3DC', rot: -0.03 }); }
  } });
  S.push({ at: y24, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(y24);
    dateCard(ctx, 'FRANCE', '1824', 1400, 260, e, 2, { size: 210 });
    fr(ctx, 480, 450, 330, 410, 'carnot', e, 4, { bg: '#A0B0C0' }); nm(ctx, 'SADI CARNOT', 480, 700, e, l(carn), { size: 44 });
    if (e >= l(asked)) { bubble(ctx, 1260, 700, 760, 300, e, l(asked), (cx) => { txt(cx, 'HOW MUCH WORK', 0, -20, { size: 62, fill: '#2C2118', line: null, shadow: false }); txt(cx, 'CAN HEAT GIVE?', 0, 60, { size: 62, fill: '#2C2118', line: null, shadow: false }); }, { tail: [-330, 140] }); }
  } });
  S.push({ at: ans, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(ans);
    stk(ctx, t, 250, [[0, 'point', 'smug', [1, -0.4]]]);
    // hot / cold boxes with heat flowing
    pop(ctx, 800, 400, e, l(hot), () => { K.box(ctx, 650, 300, 300, 200, '#E25A3C', '#A83A22', { r: 16 }); glow(ctx, 800, 400, 200, '#FF8A4A', 0.5); });
    tag(ctx, 'HOT SIDE', 800, 260, e, l(hot) + 2, { size: 54, bg: '#F09A7A' });
    pop(ctx, 1500, 400, e, l(cold), () => { K.box(ctx, 1350, 300, 300, 200, '#3A8AC8', '#1E5A8A', { r: 16 }); });
    tag(ctx, 'COLD SIDE', 1500, 260, e, l(cold) + 2, { size: 54, bg: '#B8E0F0' });
    arrow(ctx, [[980, 400], [1320, 400]], e, l(hot) + 4, { w: 22, color: '#C8402A', dur: 14 });
    for (let i = 0; i < 4; i++) { const k = ((e * 0.04 + i * 0.25) % 1); if (e > l(hot) + 8) fill(ctx, ellipsePts(lerp(990, 1310, k), 400 + Math.sin(k * 9) * 14, 12, 12, 10), '#FFC24A'); }
    stampT(ctx, 'ONLY THE TWO TEMPERATURES MATTER', 1100, 640, e, l(cold) + 12, { size: 56, rot: -0.02, back: '#FFF3DC' });
  } });
  S.push({ at: that, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(that);
    stk(ctx, t, 220, [[0, 'wow', 'grin', [1, -0.3]]], 120);
    tag(ctx, 'THERMODYNAMICS', 760, 520, e, l(thermo), { size: 66, bg: '#FFC44A', rot: -0.03 });
    arrow(ctx, [[760, 600], [920, 700]], e, l(thermo) + 8, { w: 14, color: INK, dur: 10 });
    fr(ctx, 1050, 780, 210, 260, 'boltzmann', e, l(bolt), { bg: '#B8A08A' }); nm(ctx, 'BOLTZMANN', 1050, 950 - 0, e, l(bolt) + 3, { size: 34 });
    arrow(ctx, [[1190, 760], [1380, 640]], e, l(ent) - 12, { w: 14, color: INK, dur: 10 });
    tag(ctx, 'ENTROPY', 1560, 560, e, l(ent), { size: 76, bg: '#B8E08A', rot: 0.04 });
    tag(ctx, '( COUNTING ATOMS )', 1050, 620, e, l(bolt) + 4, { size: 36, bg: '#FFF3DC' });
    P.clock; 
  } });
  S.push({ at: eng, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(eng);
    stk(ctx, t, 240, [[0, 'point', 'smug', [1, -0.4]], [l(phys), 'wow', 'grin', [1, -0.4]]], 120);
    E.steamEngine(ctx, 760, 760, 0.62, e);
    tag(ctx, 'ENGINEERS: A PROBLEM', 780, 220, e, 3, { size: 58, bg: '#F09A7A', rot: -0.03 });
    if (e >= l(phys)) { pop(ctx, 1500, 560, e, l(phys), () => { K.box(ctx, 1330, 440, 340, 220, '#2E4A42', 'rgba(0,0,0,0.3)', { r: 10 }); txt(ctx, 'dS ≥ 0', 1500, 580, { size: 90, font: 'Marker', fill: '#FFF8E8', line: null, shadow: false }); }); tag(ctx, 'PHYSICISTS: A WHOLE FIELD', 1480, 300, e, l(phys), { size: 58, bg: '#B8E08A', rot: 0.03 }); }
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 06 chemistry ----------------
export function b06(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const chem = c('Chemistry', -2), y56 = c('1856', -3), eight = c('eighteen-year-old', -2), quin = c('quinine', -3), tar = c('coal tar', -3), purple = c('purple', -3), mauve = c('Mauve', -2), open = c('He opened', -2), next = c('next year', -3), germ = c('Germany then', -2), basf = c('BASF', -2), hired = c('hired', -2), ff = c('Fast forward', -2), y09 = c('1909', -3), haber = c('Fritz', -2), amm = c('ammonia', -3), bosch = c('Carl', -2), fact = c('A factory', -2), fert = c('Fertiliser', -2), waste = c('Waste', -2), soil = c('soil', -3), paid = c('paid', -2);
  S.push({ at: 0, cam: [[0, 960, 540, 1.04], [y56, 960, 540, 1.0]], draw(ctx, t) {
    const R = lab(); rm(ctx, t, R); const e = t.lf, l = L(0);
    stk(ctx, t, 240, [[0, 'point', 'grin', [1, -0.4]]]);
    tag(ctx, 'CHEMISTRY GOT RICHER', 900, 120, e, 4, { size: 66, bg: '#FFC44A', rot: -0.03 });
    dateCard(ctx, 'LONDON', '1856', 1450, 330, e, y56, { size: 180 });
    fr(ctx, 780, 500, 260, 330, 'perkin', e, eight, { bg: '#A89CB8' }); nm(ctx, 'WILLIAM PERKIN, AGE 18', 780, 700, e, eight + 3, { size: 34 });
    if (e >= quin) { K.box(ctx, 1200, 760, 560, 36, '#8A5A36', '#5E3C22', { r: 6 }); E.flask(ctx, 1350, 760, 0.7, '#2A2A2E', 0.6, { bubbles: e }); tag(ctx, 'GOAL: QUININE', 1330, 560, e, quin, { size: 46, bg: '#B8E0F0' }); }
    if (e >= tar) tag(ctx, 'FROM COAL TAR', 1600, 650, e, tar, { size: 46, bg: '#D8D0C0', rot: 0.03 });
  } });
  S.push({ at: purple, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(purple);
    // purple stain spreading on cloth
    ctx.save(); ctx.translate(960, 520); K.box(ctx, -420, -260, 840, 520, '#F6EBD3', '#D9C59E', { r: 18 }); const r = 40 + eout(e / 20) * 330; ctx.save(); ctx.beginPath(); ctx.rect(-410, -250, 820, 500); ctx.clip(); fill(ctx, ellipsePts(0, 0, r, r * 0.8, 40, 0, 0.1), '#8E4FB0'); fill(ctx, ellipsePts(-20, -10, r * 0.7, r * 0.55, 40), '#A468C8'); ctx.restore(); ctx.restore();
    stk(ctx, t, 260, [[0, 'wow', 'wow', [1, -0.3]]]);
    if (e >= l(mauve)) stampT(ctx, 'MAUVE!', 1380, 250, e, l(mauve), { size: 150, rot: -0.07, color: '#6A2E8A', back: '#FFF3DC' });
    if (e >= l(open)) tag(ctx, 'FACTORY OPENED 1857', 1400, 840, e, l(open), { size: 56, bg: '#FFC44A', rot: 0.03 });
  } });
  S.push({ at: germ, cam: cam0, draw(ctx, t) {
    const R = factory(); rm(ctx, t, R); const e = t.lf, l = L(germ);
    stk(ctx, t, 240, [[0, 'point', 'grin', [1, -0.4]]]);
    pop(ctx, 1000, 330, e, 3, () => { K.box(ctx, 720, 240, 560, 140, '#2E3A44', '#1A2228', { r: 12 }); txt(ctx, 'BASF · 1865', 1000, 340, { size: 90, font: 'Luckiest', fill: '#FFC44A', lw: 12 }); });
    if (e >= l(hired)) { for (let i = 0; i < 5; i++) E.mini(ctx, 700 + i * 200, 900 - (i % 2) * 25, 1.2, { body: '#F2EEE4', hair: i % 2 ? '#4A3426' : '#8A5A3A' }); tag(ctx, 'HIRED CHEMISTS TO INVENT', 1250, 600, e, l(hired), { size: 60, bg: '#B8E08A', rot: -0.02 }); }
    stampT(ctx, 'A RESEARCH INDUSTRY', 1500, 150, e, 18, { size: 56, rot: 0.04, back: true });
  } });
  S.push({ at: ff, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(ff);
    dateCard(ctx, 'FRITZ HABER', '1909', 1450, 230, e, l(y09), { size: 170 });
    fr(ctx, 440, 430, 270, 340, 'haber', e, l(haber), { bg: '#A8B0A0' });
    fr(ctx, 760, 430, 270, 340, 'bosch', e, l(bosch), { bg: '#B0A898' }); nm(ctx, 'HABER', 440, 640, e, l(haber) + 3, { size: 36 }); nm(ctx, 'BOSCH', 760, 640, e, l(bosch) + 3, { size: 36 });
    if (e >= l(amm)) { tag(ctx, 'N₂ + H₂', 1190, 520, e, l(amm), { size: 70, bg: '#B8E0F0' }); arrow(ctx, [[1370, 520], [1520, 520]], e, l(amm) + 6, { w: 16, color: INK, dur: 10 }); tag(ctx, 'NH₃', 1660, 520, e, l(amm) + 12, { size: 80, bg: '#B8E08A' }); }
    if (e >= l(fact)) { pop(ctx, 1450, 790, e, l(fact), () => { K.box(ctx, 1280, 700, 340, 130, '#5E6A74', '#38424C', { r: 8 }); fill(ctx, rrect(1320, 640, 40, 70, 6), '#B04A36'); fill(ctx, rrect(1400, 620, 40, 90, 6), '#B04A36'); }); tag(ctx, 'RUNNING BY 1913', 1450, 880, e, l(fact), { size: 46, bg: '#FFC44A' }); }
  } });
  S.push({ at: fert, cam: cam0, draw(ctx, t) {
    const R = farm(); C.camXform(ctx, t.cam, 1); ctx.save(); C.screen(ctx); ctx.drawImage(R, 0, 0, 1920, 1080); ctx.restore(); C.camXform(ctx, t.cam, 1);
    const e = t.lf, l = L(fert);
    stk(ctx, t, 300, [[0, 'wow', 'grin', [1, -0.5]]]);
    // sack of fertiliser from air
    for (let i = 0; i < 5; i++) { const k = ((e * 0.03 + i * 0.2) % 1); fill(ctx, ellipsePts(1100 + i * 80, 200 + k * 360, 20, 20, 10), `rgba(255,255,255,${0.7 * (1 - k)})`); }
    pop(ctx, 1380, 640, e, 8, () => { ctx.save(); ctx.translate(1380, 640); K.box(ctx, -110, -150, 220, 280, '#E8D2A0', '#B8985A', { r: 22 }); txt(ctx, 'N', 0, 30, { size: 140, fill: '#2E7D86', lw: 18 }); ctx.restore(); });
    tag(ctx, 'FERTILISER FROM AIR', 1300, 250, e, 4, { size: 74, bg: '#FFC44A', rot: -0.03 });
  } });
  S.push({ at: waste, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(waste);
    stk(ctx, t, 220, [[0, 'point', 'smug', [1, -0.4]]], 120);
    pop(ctx, 640, 600, e, 3, () => { K.box(ctx, 540, 450, 200, 270, '#3A3F46', '#1A1D22', { r: 14 }); stroke(ctx, [[540, 520], [740, 520]], { w: 6, raw: true }); stroke(ctx, [[540, 640], [740, 640]], { w: 6, raw: true }); });
    tag(ctx, 'WASTE COAL TAR', 640, 400, e, 3, { size: 50, bg: '#D8D0C0' });
    if (e >= l(soil)) { pop(ctx, 1000, 640, e, l(soil), () => { fill(ctx, [[820, 700], [1180, 700], [1140, 620], [860, 620]], '#8A5A36'); for (let i = 0; i < 5; i++) stroke(ctx, [[880 + i * 60, 620], [880 + i * 60, 560]], { w: 5, color: '#6A8A3A', raw: true }); }); tag(ctx, 'HUNGRY SOIL', 1000, 500, e, l(soil), { size: 50, bg: '#B8E08A' }); }
    if (e >= l(paid)) { for (let i = 0; i < 4; i++) E.medal(ctx, 1450 + (i % 2) * 90, 520 + Math.floor(i / 2) * 90, 28); tag(ctx, '$$$ → CHEMISTS', 1500, 400, e, l(paid), { size: 66, bg: '#FFC44A', rot: 0.03 }); for (let i = 0; i < 4; i++) E.mini(ctx, 1380 + i * 110, 880, 1.2, { body: '#F2EEE4', hair: i % 2 ? '#4A3426' : '#8A5A3A' }); }
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 07 the lightbulb behind quantum theory ----------------
export function b07(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const even = c('Even quantum', -2), y87 = c('1887', -3), sie = c('Werner', -2), hel = c('Hermann', -2), part = c('Part of its job', -2), gas = c('gas lamps', -3), elec = c('electric lamps', -3), fair = c('fairly', -3), meant = c('That meant', -2), glowing = c('glowing hot', -3), oct = c('In October', -2), fail = c('failing', -3), planck = c('Max Planck', -2), fit = c('fit', -3), same = c('same day', -3), just = c('To justify', -2), packets = c('packets', -3), quanta = c('Quanta', -2), later = c('later called', -2), desp = c('desperation', -3);
  const bulb = (ctx, x, y, s, on = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(ctx, 0, -20, 260, '#FFF0B0', 0.8 * on); fill(ctx, ellipsePts(0, -30, 90, 100, 30), 'rgba(255,248,214,0.95)'); stroke(ctx, ellipsePts(0, -30, 90, 100, 30), { w: 8, closed: true, raw: true }); K.box(ctx, -40, 60, 80, 70, '#8A939C', '#5A646E', { r: 8 }); stroke(ctx, [[-30, -20], [-12, -60], [0, -20], [12, -60], [30, -20]], { w: 6, color: '#FFB030', raw: true }); ctx.restore(); };
  S.push({ at: 0, cam: [[0, 960, 540, 1.04], [y87, 960, 540, 1.0]], draw(ctx, t) {
    paperBG(ctx, '#2E3446'); dark(ctx, 0.0); const e = t.lf, l = L(0);
    stk(ctx, t, 260, [[0, 'point', 'grin', [1, -0.5]]], 135);
    bulb(ctx, 1250, 520, 2.3, 0.8 + 0.2 * Math.sin(e * 0.3));
    tag(ctx, 'QUANTUM THEORY HAS A LIGHTBULB IN ITS PAST', 1100, 130, e, 4, { size: 54, bg: '#FFC44A', rot: -0.02 });
  } });
  S.push({ at: y87, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(y87);
    dateCard(ctx, 'GERMANY', '1887', 1450, 230, e, 3, { size: 170 });
    pop(ctx, 960, 620, e, 6, () => E.hallFacade(ctx, 960, 800, 0.62, { wall: '#C9B890', roof: '#5A6672' }));
    tag(ctx, 'STATE PHYSICS + TECHNOLOGY LAB', 960, 880, e, 8, { size: 44, bg: '#FFF3DC' });
    fr(ctx, 360, 470, 250, 320, 'siemens', e, l(sie), { bg: '#A0A8A0' }); nm(ctx, 'WERNER VON SIEMENS', 360, 660, e, l(sie) + 3, { size: 28 }); tag(ctx, 'INDUSTRIALIST', 360, 290, e, l(sie) + 4, { size: 36, bg: '#E8D2A0', rot: -0.03 });
    fr(ctx, 1560, 700, 250, 320, 'helmholtz', e, l(hel), { bg: '#A8A0B0' }); nm(ctx, 'HERMANN VON HELMHOLTZ', 1560, 890, e, l(hel) + 3, { size: 26 }); tag(ctx, 'SCIENTIST', 1560, 520, e, l(hel) + 4, { size: 36, bg: '#B8E0F0', rot: 0.03 });
  } });
  S.push({ at: part, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#2E3446'); const e = t.lf, l = L(part);
    stk(ctx, t, 960, [[0, 'hold', 'thinking', [0, -0.3]]], 120);
    E.lamp(ctx, 430, 900, 1.3, 'gas', e); E.lamp(ctx, 1480, 900, 1.3, 'elec', e);
    tag(ctx, 'GAS', 430, 200, e, l(gas), { size: 70, bg: '#FFC66A', rot: -0.04 }); tag(ctx, 'ELECTRIC', 1480, 200, e, l(elec), { size: 70, bg: '#EAF4FF', rot: 0.04 });
    tag(ctx, 'MEASURE THE LIGHT', 960, 120, e, 4, { size: 60, bg: '#FFC44A' });
    if (e >= l(fair)) stampT(ctx, 'COMPARED FAIRLY', 960, 460, e, l(fair), { size: 70, rot: -0.03, back: '#FFF3DC' });
  } });
  S.push({ at: meant, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#2A2230'); const e = t.lf, l = L(meant);
    stk(ctx, t, 230, [[0, 'point', 'wow', [1, -0.4]]], 120);
    // glowing hot cavity (a box with a tiny hole)
    glow(ctx, 1150, 560, 380, '#FF8A3A', 0.55 + 0.1 * Math.sin(e * 0.4)); K.box(ctx, 960, 400, 380, 320, '#E2602A', '#8A2E10', { r: 24 }); fill(ctx, ellipsePts(1150, 560, 26, 26, 16), '#FFF2B0'); stroke(ctx, ellipsePts(1150, 560, 26, 26, 16), { w: 6, closed: true, raw: true });
    for (let i = 0; i < 6; i++) stroke(ctx, [[1150 + 26, 560], [1500 + i * 40, 520 + i * 18]], { w: 4, color: `rgba(255,${200 - i * 20},120,0.55)`, raw: true });
    tag(ctx, 'GLOWING HOT OBJECTS', 1150, 250, e, l(glowing), { size: 64, bg: '#FFC44A', rot: -0.03 });
    tag(ctx, 'MEASURED VERY CAREFULLY', 1250, 850, e, l(glowing) + 8, { size: 52, bg: '#B8E0F0', rot: 0.02 });
  } });
  S.push({ at: oct, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(oct);
    const ox = 700, oy = 800; E.chalkboard(ctx, 1100, 450, 900, 640); stroke(ctx, [[760, 700], [1480, 700]], { w: 5, color: '#FFF8E8', raw: true }); stroke(ctx, [[760, 700], [760, 240]], { w: 5, color: '#FFF8E8', raw: true });
    const meas = Array.from({ length: 12 }, (_, i) => [780 + i * 62, 690 - 340 * Math.sin(Math.min(1, (i + 0.5) / 12) * 2.6) * Math.exp(-i * 0.08) - 60]);
    meas.forEach(([x, y], i) => { if (e > 4 + i) fill(ctx, ellipsePts(x, y, 11, 11, 10), '#FFD27A'); });
    const wien = meas.map(([x, y], i) => [x, y - (i > 6 ? -(i - 6) * 20 : 0) + (i > 6 ? 0 : 0)]);
    if (e >= 24) stroke(ctx, meas.map(([x, y], i) => [x, y + Math.max(0, i - 5) * -14 - 10]), { w: 8, color: '#F09A7A', raw: true });
    if (e >= l(fail)) { tag(ctx, "OLD FORMULA: FAILS", 1250, 280, e, l(fail), { size: 44, bg: '#F09A7A', rot: -0.03 }); bigX(ctx, 1400, 440, 70, e, l(fail) + 6); }
    if (e >= l(planck)) { fr(ctx, 330, 440, 260, 330, 'planck', e, l(planck), { bg: '#A0A8B8' }); nm(ctx, 'MAX PLANCK', 330, 650, e, l(planck) + 3, { size: 38 }); }
    if (e >= l(fit)) { stroke(ctx, meas.map(([x, y]) => [x, y + 0]), { w: 9, color: '#9CE8A8', raw: true }); tag(ctx, 'NEW FORMULA: FITS', 1250, 580 - 0, e, l(fit), { size: 44, bg: '#B8E08A', rot: 0.03 }); }
    if (e >= l(same)) stampT(ctx, 'SAME DAY', 330, 820, e, l(same), { size: 74, rot: -0.06, back: '#FFF3DC' });
  } });
  S.push({ at: just, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(just);
    stk(ctx, t, 240, [[0, 'point', 'grin', [1, -0.4]], [l(desp), 'shock', 'worried', [1, -0.3]]], 125);
    // energy ribbon chopped into packets
    const nP = 8; for (let i = 0; i < nP; i++) { const at = l(packets) - 16 + i * 3; const g = e >= at ? 18 : 0; ctx.save(); ctx.translate(560 + i * (110 + g) , 540); K.box(ctx, 0, -50, 100, 100, ['#F2B72E', '#E25A3C'][i % 2], 'rgba(0,0,0,0.25)', { r: 10 }); ctx.restore(); }
    tag(ctx, 'ENERGY IN LITTLE PACKETS', 1100, 200, e, 4, { size: 66, bg: '#FFC44A', rot: -0.03 });
    if (e >= l(quanta)) stampT(ctx, 'QUANTA!', 1100, 800, e, l(quanta), { size: 150, rot: -0.05, back: '#FFF3DC' });
    if (e >= l(desp)) tag(ctx, '"AN ACT OF DESPERATION"', 1300, 340, e, l(later), { size: 54, bg: '#F6EBD3', rot: 0.03, sub: '— Planck, later' });
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
// ---------------- 08 labs, money, rich patrons ----------------
export function b08(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const then = c('Then came', -2), cav = c('Cavendish', -2), y74 = c('1874', -3), paid = c('paid for', -2), duke = c('Duke', -2), jam = c('James', -2), first = c('first professor', -3), lab_ = c("A lab isn't", -2), app = c('apparatus', -3), stu = c('students', -3), arg = c('arguments', -3), rich = c('Rich industrialists', -2), sol = c('Ernest', -2), soda = c('soda', -3), cond = c('first Solvay', -3), y11 = c('1911', -3);
  S.push({ at: 0, cam: [[0, 960, 540, 1.04], [cav, 960, 540, 1.0]], draw(ctx, t) {
    skyBG(ctx, t, 'day', true, 0.72); const e = t.lf, l = L(0);
    stk(ctx, t, 230, [[0, 'point', 'grin', [1, -0.4]]], 125);
    pop(ctx, 1200, 700, e, 4, () => E.brickLab(ctx, 1200, 900, 1.05));
    tag(ctx, 'CAVENDISH LABORATORY', 1200, 150, e, cav, { size: 66, bg: '#FFC44A', rot: -0.03 }); dateCard(ctx, 'CAMBRIDGE', '1874', 1560, 330, e, y74, { size: 110 });
  } });
  S.push({ at: paid, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(paid);
    person(ctx, 500, 760, 2.3, 4, { body: '#6A3A5A' }); nm(ctx, 'DUKE OF DEVONSHIRE', 500, 800, e, l(duke), { size: 30 }); pop(ctx, 790, 620, e, 6, () => { K.box(ctx, 730, 560, 120, 110, '#C9A04A', '#8A6A24', { r: 20 }); txt(ctx, '$', 790, 640, { size: 80, fill: '#FFF3DC', lw: 10 }); });
    tag(ctx, 'PAID FOR IT', 640, 330, e, 3, { size: 66, bg: '#B8E08A', rot: -0.03 });
    fr(ctx, 1300, 460, 300, 380, 'maxwell', e, l(jam), { bg: '#A8A0B8' }); nm(ctx, 'JAMES CLERK MAXWELL', 1300, 710, e, l(jam) + 3, { size: 34 }); if (e >= l(first)) stampT(ctx, 'FIRST PROFESSOR', 1300, 260, e, l(first), { size: 74, rot: -0.04, back: '#FFF3DC' });
  } });
  S.push({ at: lab_, cam: cam0, draw(ctx, t) {
    const R = lab(); rm(ctx, t, R); const e = t.lf, l = L(lab_);
    stk(ctx, t, 250, [[0, 'point', 'smug', [1, -0.4]]], 135);
    K.box(ctx, 600, 810, 1240, 40, '#8A5A36', '#5E3C22', { r: 6 });
    E.flask(ctx, 760, 810, 0.8, '#B070D0', 0.5, { bubbles: e }); E.flask(ctx, 900, 810, 0.7, '#4DAA6A', 0.5, { bubbles: e * 0.7 });
    if (e >= l(app)) tag(ctx, 'APPARATUS', 830, 540, e, l(app), { size: 66, bg: '#B8E0F0', rot: -0.03 });
    if (e >= l(stu)) { for (let i = 0; i < 3; i++) person(ctx, 1160 + i * 140, 905, 1.2, i, { body: '#F2EEE4' }); tag(ctx, 'STUDENTS', 1300, 640, e, l(stu), { size: 66, bg: '#B8E08A', rot: 0.03 }); }
    if (e >= l(arg)) { bubble(ctx, 1560, 460, 260, 140, e, l(arg), (cx) => txt(cx, '!?', 0, 25, { size: 80, fill: '#C8402A', line: null, shadow: false }), { tail: [-80, 90] }); tag(ctx, 'ARGUMENTS', 1560, 300, e, l(arg), { size: 62, bg: '#F09A7A', rot: -0.03 }); }
    tag(ctx, 'ALL IN ONE PLACE', 960, 140, e, l(app) + 6, { size: 60, bg: '#FFC44A', rot: 0.02 });
  } });
  S.push({ at: rich, cam: cam0, draw(ctx, t) {
    paperBG(ctx, '#EAD9B5'); const e = t.lf, l = L(rich);
    tag(ctx, 'RICH INDUSTRIALISTS JOINED IN', 1100, 140, e, 3, { size: 62, bg: '#FFC44A', rot: -0.02 });
    fr(ctx, 380, 450, 290, 360, 'solvay', e, l(sol), { bg: '#B0A8A8' }); nm(ctx, 'ERNEST SOLVAY', 380, 690, e, l(sol) + 3, { size: 38 });
    if (e >= l(soda)) { pop(ctx, 860, 640, e, l(soda), () => { for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(780 + i * 70, 700 - i * 8); K.box(ctx, -50, -120, 100, 140, '#F2EEE4', '#C8C0B0', { r: 14 }); txt(ctx, 'SODA', 0, -30, { size: 28, fill: '#2C2118', line: null, shadow: false }); ctx.restore(); } }); tag(ctx, 'CHEAPER SODA ASH', 880, 440, e, l(soda), { size: 52, bg: '#FFC44A', rot: -0.03 }); }
    if (e >= l(cond)) { pop(ctx, 1450, 600, e, l(cond), () => { ctx.save(); ctx.translate(1450, 650); K.box(ctx, -300, -30, 600, 40, '#8A5A36', '#5E3C22', { r: 8 }); for (let i = 0; i < 5; i++) person(ctx, -240 + i * 120, -30, 1.1, i); ctx.restore(); }); tag(ctx, 'FIRST SOLVAY CONFERENCE', 1450, 380, e, l(cond), { size: 54, bg: '#B8E0F0', rot: 0.02 }); }
    if (e >= l(y11)) stampT(ctx, 'BRUSSELS 1911', 1450, 880, e, l(y11), { size: 80, rot: -0.04, back: '#FFF3DC' });
  } });
  return { N: Dt.N, frame: RS(Dt, S, null) };
}
