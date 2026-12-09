// Story 04: The moon called in sick (fast cuts, deadpan night-shift)
import { C, tag, stampT, bigX, check, txt, sfx, arrow, lerp, clamp, ease, eout, stroke, fill, ellipsePts, rrect, glow, INK, L, sticky, RS, pop, paperP, gradP, rays, SX, SY, SR } from '../lib.js';
import * as P from '../sprops.js';
import * as Q from '../sprops2.js';
const push = (x = 540, y = 960, z = 1.07, d = 70) => [[0, x, y, 1.0], [d, x, y - 20, z]];
const punch = [[0, 540, 960, 1.18], [18, 540, 960, 1.0]];
const shot = (S, at, draw, o = {}) => S.push({ at, cam: o.cam || push(), trans: o.trans, draw });
const night = (ctx, t, k = 'mN') => { gradP(ctx, t, k, [[0, '#0C1030'], [0.7, '#24366A'], [1, '#3A4A7A']]); Q.stars(ctx, t.lf, 3); };
const sunset = (ctx, t, k = 'mS') => { gradP(ctx, t, k, [[0, '#3A2A6A'], [0.45, '#C8504A'], [0.7, '#F2A050'], [1, '#6A3A3A']], [540, 1000, 600, '#FFD080', 0.5]); };
const dayBG = (ctx, t, k = 'mD') => gradP(ctx, t, k, [[0, '#7AB8E8'], [1, '#D8EEF8']], [820, 280, 380, '#FFF6C8', 0.35]);
const room = (ctx, t, k = 'mR') => gradP(ctx, t, k, [[0, '#2A3458'], [0.62, '#1E2644'], [0.621, '#4A3A30'], [1, '#2A201A']], [540, 500, 500, '#7A8AC8', 0.2]);
const box = (ctx, x, y, w, h, a, b, l = 6, r = 24) => P.box(ctx, x, y, w, h, a, b, { r, line: l });
// 01 hook
export function b01(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const vm = c('By voicemail.', -2), aw = c('sounded awful.', -2);
  shot(S, 0, (ctx, t) => { night(ctx, t, 'm1'); const e = t.lf;
    Q.moon(ctx, 540, 760, 1.35, { mood: 'sad', sick: true, lf: e, scarf: true });
    tag(ctx, 'SICK DAY', 540, 280, e, 3, { size: 110, bg: '#B8E08A', rot: -0.04 });
  }, { cam: [[0, 540, 800, 1.0], [40, 540, 780, 1.1]] });
  shot(S, vm, (ctx, t) => { night(ctx, t, 'm1'); const e = t.lf;
    Q.phone(ctx, 540, 820, 1.35, { lf: e, mood: 'sad', mouth: (e % 8) < 4 ? 0.5 : 0 });
    stampT(ctx, 'VOICEMAIL', 540, 270, e, 3, { size: 110, rot: -0.05, back: true, color: '#2E6A9A' });
  }, { trans: 'whip', cam: punch });
  shot(S, aw, (ctx, t) => { night(ctx, t, 'm1'); const e = t.lf;
    Q.moon(ctx, 540, 800, 1.5, { mood: 'sad', sick: true, lf: e, mouth: (e % 6) < 3 ? 0.7 : 0.2, rot: Math.sin(e * 0.5) * 0.04 });
    txt(ctx, 'AAH-CHOO', 540, 330, { size: 100, fill: '#B8E08A', lw: 16, rot: 0 });
  }, { trans: 'whip', cam: punch });
  return { N: Dt.N, frame: RS(Dt, S) };
}
// 02 the voicemail
export function b02(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const hey = c("Hey, it's the moon.", -2), cold = c('a cold,', -2), crat = c('a crater,', -2), zero = c('zero energy.', -2), some = c('Somebody else', -2), oof = c('out of office', -2), thu = c('Thursday.', -2);
  shot(S, 0, (ctx, t) => { room(ctx, t, 'm2'); const e = t.lf;
    sticky(ctx, t, 400, 1330, 210, [[0, 'phone', 'thinking', [1, -0.3]]]);
    box(ctx, 650, 360, 280, 480, '#16204A', '#0A1030', 8, 12); Q.moon(ctx, 790, 600, 0.38, { mood: 'sad', sick: true, lf: e }); glow(ctx, 790, 600, 200, '#7A8AC8', 0.3);
    tag(ctx, 'PLAYING BACK...', 540, 260, e, 3, { size: 66, bg: '#FFF3DC', rot: -0.03 });
  }, { cam: punch });
  shot(S, hey, (ctx, t) => { night(ctx, t, 'm2b'); const e = t.lf;
    Q.phone(ctx, 540, 860, 1.4, { lf: e, mood: 'sad', mouth: (e % 8) < 4 ? 0.5 : 0 });
    tag(ctx, "HEY, IT'S THE MOON", 540, 250, e, 3, { size: 64, bg: '#FFF3DC', rot: 0.03 });
  }, { trans: 'whip' });
  shot(S, cold, (ctx, t) => { night(ctx, t, 'm2c'); const e = t.lf; const l = L(cold);
    Q.moon(ctx, 540, 650, 0.95, { mood: 'sad', sick: true, lf: e });
    tag(ctx, 'A COLD', 300, 1000, e, 2, { size: 76, bg: '#B8E08A', rot: -0.06 });
    if (e >= l(crat)) tag(ctx, 'A CRATER', 790, 1060, e, l(crat), { size: 76, bg: '#F6EBC0', rot: 0.05 });
    if (e >= l(zero)) tag(ctx, 'ZERO ENERGY', 540, 1160, e, l(zero), { size: 86, bg: '#F09A7A', rot: -0.03 });
  }, { cam: [[0, 540, 900, 1.0], [60, 540, 880, 1.06]] });
  shot(S, some, (ctx, t) => { room(ctx, t, 'm2'); const e = t.lf;
    sticky(ctx, t, 540, 1330, 190, [[0, 'shock', 'shock', [0, -0.4]]]); tag(ctx, 'SOMEBODY ELSE?!', 540, 320, e, 3, { size: 92, bg: '#F09A7A', rot: -0.04 });
  }, { trans: 'whip', cam: punch });
  shot(S, oof, (ctx, t) => { night(ctx, t, 'm2d'); const e = t.lf; const l = L(oof);
    Q.calendar(ctx, 540, 800, 1.5, -0.04, { title: 'THURSDAY', drops: 0 }); stampT(ctx, 'OUT OF\nOFFICE', 540, 400, e, 3, { size: 110, rot: -0.06, back: true });
    if (e >= l(thu)) { stroke(ctx, ellipsePts(740, 690, 70, 56, 20), { w: 12, color: '#C8402A', closed: true, raw: true }); }
  }, { trans: 'whip', cam: punch });
  return { N: Dt.N, frame: RS(Dt, S) };
}
// 03 no moon
export function b03(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const sun = c('Sunset.', -2), noth = c('Nothing rises.', -2), wolves = c('Wolves stare', -2), tide = c('The tide', -2), forg = c('forgets', -2), wer = c('A werewolf', -2), full = c('fully transformed,', -2), nada = c('absolutely nothing', -2);
  shot(S, 0, (ctx, t) => { sunset(ctx, t, 'm3'); const e = t.lf; const l = L(0);
    fill(ctx, [[-200, 1200], [1280, 1200], [1280, 2200], [-200, 2200]], '#2A1E2E'); stroke(ctx, [[-200, 1200], [1280, 1200]], { w: 8, color: INK, raw: true });
    P.disc(ctx, 540, 1180, 130, 130, '#FFD060', '#F29A30', 7);
    tag(ctx, 'SUNSET', 540, 330, e, 3, { size: 110, bg: '#FFC44A', rot: -0.04 });
    if (e >= noth) tag(ctx, 'NOTHING RISES', 540, 560, e, noth, { size: 84, bg: '#F8C8D8', rot: 0.04 });
  }, { cam: [[0, 540, 960, 1.0], [80, 540, 940, 1.1]] });
  shot(S, wolves, (ctx, t) => { night(ctx, t, 'm3b'); const e = t.lf;
    fill(ctx, [[-200, 1150], [1280, 1150], [1280, 2200], [-200, 2200]], '#1A2A2A'); stroke(ctx, [[-200, 1150], [1280, 1150]], { w: 8, color: INK, raw: true });
    for (const [x, y, s, f] of [[240, 1160, 0.9, false], [540, 1180, 1.1, true], [840, 1160, 0.9, true]]) Q.wolf(ctx, x, y, s * 1.5, { flip: f, mood: 'shock' });
    for (let i = 0; i < 3; i++) pop(ctx, 240 + i * 300, 560 + (i % 2) * 90, e, 6 + i * 4, () => txt(ctx, '?', 240 + i * 300, 560 + (i % 2) * 90, { size: 170, fill: '#FFF3DC', lw: 18 }));
    tag(ctx, 'WOLVES: CONFUSED', 540, 300, e, 3, { size: 70, bg: '#FFF3DC', rot: -0.03 });
  }, { trans: 'whip' });
  shot(S, tide, (ctx, t) => { night(ctx, t, 'm3c'); const e = t.lf; const l = L(tide);
    const k = Math.sin(e * 0.25) * 60; Q.sea(ctx, 900, e, k); const dir = Math.sin(e * 0.25) > 0 ? 1 : -1;
    arrow(ctx, [[300, 700], [780, 700]], e, 3, { w: 16, color: '#BFE4FF' }); arrow(ctx, [[780, 780], [300, 780]], e, 10, { w: 16, color: '#BFE4FF' });
    tag(ctx, 'WHICH WAY?!', 540, 420, e, 3, { size: 100, bg: '#BFE4FF', rot: -0.04 });
  }, { trans: 'whip' });
  shot(S, wer, (ctx, t) => { night(ctx, t, 'm3d'); const e = t.lf; const l = L(wer);
    fill(ctx, [[-200, 1240], [1280, 1240], [1280, 2200], [-200, 2200]], '#3A3A44'); fill(ctx, [[300, 1240], [780, 1240], [1000, 1600], [80, 1600]], '#5A5A66');
    Q.house(ctx, 200, 1230, 0.9); Q.werewolf(ctx, 640, 1300, 0.95, { bored: e >= l(nada) - 20, arms: e >= l(nada) ? 0.35 : 0.9, tilt: Math.sin(e * 0.1) * 0.05 });
    tag(ctx, 'DRIVEWAY', 540, 200, e, 3, { size: 70, bg: '#FFF3DC', rot: -0.03 });
    if (e >= l(full)) tag(ctx, 'FULLY TRANSFORMED', 540, 310, e, l(full), { size: 56, bg: '#F09A7A', rot: 0.04 });
    if (e >= l(nada)) stampT(ctx, 'NOTHING\nTO DO', 540, 520, e, l(nada), { size: 100, rot: -0.06, back: true });
  }, { trans: 'whip', cam: [[0, 540, 1000, 1.0], [90, 560, 960, 1.08]] });
  return { N: Dt.N, frame: RS(Dt, S) };
}
// 04 the cover
export function b04(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const up = c('So Sticky steps up.', -2), plate = c('a dinner plate', -2), flash = c('a flashlight,', -2), broom = c('to a broom,', -2), roof = c('onto the roof.', -2), one = c('One round,', -2), grease = c('slightly greasy', -2);
  shot(S, 0, (ctx, t) => { room(ctx, t, 'm4'); const e = t.lf;
    sticky(ctx, t, 540, 1330, 195, [[0, 'hips', 'smug', [1, -0.2]]]); tag(ctx, 'I GOT THIS', 540, 330, e, up, { size: 100, bg: '#FFC44A', rot: -0.04 });
  }, { cam: punch });
  shot(S, plate, (ctx, t) => { gradP(ctx, t, 'm4b', [[0, '#C8B898'], [1, '#8A7658']]); const e = t.lf; const l = L(plate);
    Q.plateMoon(ctx, 540, 640, 1.0, { glow: e >= l(broom) ? 1 : 0, rot: 0 });
    tag(ctx, 'DINNER PLATE', 300, 300, e, 3, { size: 60, bg: '#FFF3DC', rot: -0.05 });
    if (e >= l(flash)) tag(ctx, 'FLASHLIGHT', 790, 450, e, l(flash), { size: 56, bg: '#FFE07A', rot: 0.05 });
    if (e >= l(broom)) tag(ctx, 'BROOM', 800, 1000, e, l(broom), { size: 70, bg: '#E3C060', rot: -0.04 });
    if (e >= l(flash)) for (let i = 0; i < 2; i++) { const yy = 540 + i * 270; fill(ctx, rrect(500, yy, 80, 34, 4).map(([a, b]) => [a, b]), 'rgba(240,225,170,0.8)'); }
  }, { trans: 'whip', cam: [[0, 540, 900, 1.0], [80, 540, 840, 1.1]] });
  shot(S, roof, (ctx, t) => { night(ctx, t, 'm4c'); const e = t.lf; const l = L(roof);
    Q.roof(ctx, 1180);
    const k = clamp(e / 24, 0, 1); sticky(ctx, t, lerp(120, 380, eout(k)), 1180 + (1 - k) * 120, 210, [[0, 'run', 'grin', [1, -0.3]], [24, 'point', 'smug', [1, -0.5]]]);
    Q.plateMoon(ctx, 620, 560, 0.5, { glow: 0.6, rot: 0.08 });
  }, { trans: 'whip' });
  shot(S, one, (ctx, t) => { night(ctx, t, 'm4d'); const e = t.lf; const l = L(one);
    Q.plateMoon(ctx, 540, 740, 1.15, { glow: 1 }); if (e >= l(grease)) { stampT(ctx, 'SLIGHTLY\nGREASY', 540, 330, e, l(grease), { size: 110, rot: -0.05, back: true, color: '#C8702A' }); for (let i = 0; i < 4; i++) { const k = ((e * 0.04 + i / 4) % 1); stroke(ctx, smoothWave(300 + i * 130, 1000, k), { w: 8, color: 'rgba(255,230,120,0.7)', raw: true }); } }
    else tag(ctx, 'ONE ROUND, GLOWING MOON', 540, 330, e, 2, { size: 56, bg: '#FFF3DC', rot: 0.03 });
  }, { trans: 'whip', cam: [[0, 540, 960, 1.2], [30, 540, 960, 1.0]] });
  return { N: Dt.N, frame: RS(Dt, S) };
}
function smoothWave(x, y, k) { return [[x, y - k * 160], [x + 14, y - k * 160 - 30], [x - 8, y - k * 160 - 60]]; }
// 05 moon shift
export function b05(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const works = c('it works!', -2), howl = c('The wolves howl.', -2), tide = c('The tide rolls in.', -2), astro = c('An astronaut waves.', -2), phases = c('even does the phases.', -2), fullm = c('Full moon.', -2), half = c('Half moon.', -2), ban = c('one very confused banana.', -2);
  shot(S, 0, (ctx, t) => { night(ctx, t, 'm5'); const e = t.lf;
    Q.roof(ctx, 1260); Q.plateMoon(ctx, 540, 640, 1.0, { glow: 1 }); sticky(ctx, t, 220, 1250, 190, [[0, 'armsUp', 'laugh', [1, -0.4], { hop: 30 }]]);
    stampT(ctx, 'IT WORKS!', 540, 300, e, works, { size: 120, rot: -0.05, back: true, color: '#3AA85A' });
  }, { cam: punch });
  shot(S, howl, (ctx, t) => { night(ctx, t, 'm5'); const e = t.lf;
    Q.plateMoon(ctx, 540, 560, 0.9, { glow: 1 }); fill(ctx, [[-200, 1150], [1280, 1150], [1280, 2200], [-200, 2200]], '#1A2A2A');
    for (const [x, y, s, f] of [[240, 1160, 0.95, false], [540, 1190, 1.1, true], [840, 1160, 0.95, true]]) Q.wolf(ctx, x, y, s * 1.5, { flip: f, howl: true });
    txt(ctx, 'AWOOOO', 540, 330, { size: 120, fill: '#BFE4FF', lw: 18 });
  }, { trans: 'whip' });
  shot(S, tide, (ctx, t) => { night(ctx, t, 'm5b'); const e = t.lf;
    Q.plateMoon(ctx, 540, 520, 0.8, { glow: 1 }); const k = -clamp(e / 40, 0, 1) * 120; Q.sea(ctx, 1000, e, k);
    arrow(ctx, [[260, 900], [820, 900]], e, 4, { w: 16, color: '#BFE4FF' }); tag(ctx, 'TIDE: CORRECT', 540, 300, e, 3, { size: 90, bg: '#B8E08A', rot: -0.04 });
  }, { trans: 'whip' });
  shot(S, astro, (ctx, t) => { night(ctx, t, 'm5c'); const e = t.lf;
    Q.plateMoon(ctx, 760, 480, 0.6, { glow: 1 }); Q.astronaut(ctx, 360, 1000 + Math.sin(e * 0.1) * 20, 1.5, { lf: e });
    tag(ctx, 'HI, STICKY!', 380, 330, e, 6, { size: 80, bg: '#FFF3DC', rot: -0.04 });
  }, { trans: 'whip' });
  shot(S, phases, (ctx, t) => { night(ctx, t, 'm5d'); const e = t.lf; const l = L(phases);
    if (e < l(half)) { Q.plateMoon(ctx, 540, 700, 1.3, { glow: 1 }); if (e >= l(fullm)) stampT(ctx, 'FULL MOON', 540, 280, e, l(fullm), { size: 110, rot: -0.05, back: true }); else tag(ctx, 'THE PHASES', 540, 280, e, 2, { size: 100, bg: '#FFC44A', rot: -0.04 }); }
    else { Q.moonPhase(ctx, 380, 700, 1.3, 'half', { glow: 1 }); stampT(ctx, 'HALF MOON', 540, 280, e, l(half), { size: 110, rot: 0.05, back: true, color: '#2E6A9A' }); }
  }, { trans: 'whip', cam: punch });
  shot(S, ban, (ctx, t) => { night(ctx, t, 'm5e'); const e = t.lf;
    Q.banana(ctx, 540, 760, 2.0, -0.2 + Math.sin(e * 0.2) * 0.08, { glow: 0.8, mood: 'shock', mouth: 0.6 });
    stampT(ctx, 'BANANA\nPHASE', 540, 320, e, 4, { size: 110, rot: -0.05, back: true, color: '#C8A41A' });
  }, { trans: 'whip', cam: punch });
  return { N: Dt.N, frame: RS(Dt, S) };
}
// 06 he's back
export function b06(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const thu = c('Thursday morning,', -2), real = c('the real moon', -2), plate = c('looks at the plate.', -2), banana = c('at the banana.', -2), whisper = c('he whispers:', -2), best = c('best glow', -2), quit = c('I quit.', -2);
  shot(S, 0, (ctx, t) => { dayBG(ctx, t, 'm6'); const e = t.lf; const l = L(0);
    tag(ctx, 'THURSDAY MORNING', 540, 280, e, 2, { size: 80, bg: '#FFF3DC', rot: -0.03 });
    if (e >= real) { const k = eout(clamp((e - real) / 16, 0, 1)); Q.moon(ctx, lerp(1200, 540, k), 820, 1.0, { mood: 'calm', glow: 0.4 }); }
  }, { cam: [[0, 540, 960, 1.0], [60, 540, 940, 1.08]] });
  shot(S, plate, (ctx, t) => { night(ctx, t, 'm6b'); const e = t.lf; const l = L(plate);
    Q.moon(ctx, 330, 780, 0.9, { mood: 'calm', look: [1, 0.2] }); Q.plateMoon(ctx, 760, 600, 0.75, { glow: 0.8 });
    if (e >= l(banana)) { Q.banana(ctx, 760, 1100, 1.0, -0.2, { glow: 0.5 }); Q.moon(ctx, 330, 780, 0.9, { mood: 'shock', look: [1, 0.8] }); }
    tag(ctx, 'THE PLATE...', 540, 300, e, 3, { size: 80, bg: '#FFF3DC', rot: -0.03 }); if (e >= l(banana)) tag(ctx, '...THE BANANA', 540, 420, e, l(banana), { size: 70, bg: '#F6D43A', rot: 0.04 });
  }, { trans: 'whip' });
  shot(S, whisper, (ctx, t) => { night(ctx, t, 'm6c'); const e = t.lf; const l = L(whisper);
    Q.moon(ctx, 540, 820, 1.3, { mood: 'calm', mouth: (e % 8) < 4 ? 0.3 : 0.1, glow: 1.2 });
    if (e >= l(best)) tag(ctx, 'BEST GLOW\nI HAVE EVER SEEN', 540, 300, e, l(best), { size: 80, bg: '#FFE07A', rot: -0.04 });
  }, { trans: 'whip', cam: [[0, 540, 900, 1.15], [70, 540, 880, 1.0]] });
  shot(S, quit, (ctx, t) => { rays(ctx, t, 'coral'); const e = t.lf;
    Q.moon(ctx, 540, 820, 1.2, { mood: 'cool', shades: true, glow: 0.6 }); stampT(ctx, 'I QUIT', 540, 330, e, 3, { size: 150, rot: -0.06, back: true });
  }, { trans: 'whip', cam: punch });
  return { N: Dt.N, frame: RS(Dt, S) };
}
// 07 greasy moon
export function b07(Dt) {
  const c = C.cueMaker(Dt); const S = [];
  const now = c('So Sticky is the moon now.', -2), perm = c('Permanently.', -2), ton = c('Tonight,', -2), grease = c('a little greasy,', -2), spag = c('spaghetti,', -2), him = c("that's him.", -2), fol = c('Follow Sticky Concept', -2);
  shot(S, 0, (ctx, t) => { night(ctx, t, 'm7'); const e = t.lf; const l = L(0);
    Q.roof(ctx, 1260); Q.plateMoon(ctx, 540, 660, 1.0, { glow: 1 }); sticky(ctx, t, 220, 1250, 190, [[0, 'point', 'proud', [0.5, -0.8]]]);
    tag(ctx, 'NEW JOB: THE MOON', 540, 280, e, 6, { size: 74, bg: '#FFC44A', rot: -0.03 });
    if (e >= perm) stampT(ctx, 'PERMANENTLY', 540, 440, e, perm, { size: 100, rot: 0.05, back: true, color: '#2E6A9A' });
  }, { cam: punch });
  shot(S, ton, (ctx, t) => { night(ctx, t, 'm7b'); const e = t.lf; const l = L(ton);
    fill(ctx, [[-200, 1250], [1280, 1250], [1280, 2200], [-200, 2200]], '#1A2A2A'); Q.house(ctx, 760, 1260, 0.8);
    Q.plateMoon(ctx, 540, 620, 0.85, { glow: 1 });
    if (e >= l(grease)) tag(ctx, 'A LITTLE GREASY', 540, 280, e, l(grease), { size: 84, bg: '#F2C860', rot: -0.04 });
    if (e >= l(spag)) { for (let i = 0; i < 4; i++) { const k = ((e * 0.03 + i / 4) % 1); stroke(ctx, [[400 + i * 90, 880 - k * 120], [415 + i * 90, 840 - k * 120], [395 + i * 90, 800 - k * 120]], { w: 8, color: 'rgba(255,235,150,0.8)', raw: true }); } tag(ctx, 'SPAGHETTI?', 540, 1000, e, l(spag), { size: 90, bg: '#F09A7A', rot: 0.05 }); }
    if (e >= l(him)) { arrow(ctx, [[760, 1100], [640, 800]], e, l(him), { w: 14, color: '#FFF3DC' }); }
  }, { trans: 'whip' });
  shot(S, fol, (ctx, t) => { rays(ctx, t, 'coral'); const e = t.lf;
    sticky(ctx, t, 330, 1330, 190, [[0, 'wave', 'grin', [0.6, -0.4]]]); Q.plateMoon(ctx, 800, 900, 0.5, { glow: 0.6, rot: 0.1 });
    tag(ctx, 'FOLLOW', 540, 360, e, 3, { size: 120, bg: '#FFC44A', rot: -0.04 }); tag(ctx, 'STICKY CONCEPT', 540, 520, e, 8, { size: 88, bg: '#FFF3DC', rot: 0.03 });
  });
  return { N: Dt.N, frame: RS(Dt, S) };
}
