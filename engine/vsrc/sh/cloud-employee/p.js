// Story 07: A tiny cloud followed Sticky to work (smooth style: drift cams, bob/breathe, eased slides)
import { C, tag, stampT, txt, arrow, lerp, clamp, eout, stroke, fill, ellipsePts, rrect, glow, INK, L, sticky, RS, pop, gradP, rays } from '../lib.js';
import * as P from '../sprops.js';
import * as Q from '../sprops2.js';
import * as R from '../sprops3.js';
import { drift, punch2, bob, breathe, slide, eio, talkMouth } from '../smooth.js';
let N_ = 0; const shot = (S, at, draw, o = {}) => S.push({ at, cam: o.cam || drift(N_++), trans: o.trans === undefined ? 'whip' : o.trans, draw });
const box = (ctx, x, y, w, h, a, b, l = 6, r = 24) => P.box(ctx, x, y, w, h, a, b, { r, line: l });
const home = (ctx, t, k = 'hm') => gradP(ctx, t, k, [[0, '#C8D0E0'], [0.62, '#A8B4CC'], [0.621, '#8A6A4A'], [1, '#5E4630']], [540, 600, 700, '#FFF3DC', 0.25]);
const office = (ctx, t, k = 'of') => { gradP(ctx, t, k, [[0, '#D8DCE4'], [1, '#8A98A8']]); };
const sad = (ctx, x, y, s, e) => breathe(ctx, e, x, y, () => {}, 0);
// cloud with default bob
const cl = (ctx, e, x, y, s, o = {}) => bob(ctx, e, () => R.cloud(ctx, x, y, s, { lf: e, ...o }), 10, 0.11, x * 0.01);
export function b01(Dt) {
  const c = C.cueMaker(Dt); const S = []; N_ = 0;
  const rain = c('only rains on him.', -2);
  shot(S, 0, (ctx, t) => { home(ctx, t); const e = t.lf; const k = eio(e / 20);
    sticky(ctx, t, slide(e, 0, 20, 160, 380), 1330, 180, [[0, 'run', 'worried', [1, -0.2]], [20, 'idle', 'worried', [0, -0.6]]]);
    cl(ctx, e, slide(e, 0, 22, 120, 380), 420, 0.9, { mood: 'smug', mouth: 0 });
    tag(ctx, 'FOLLOWED HIM HOME', 540, 230, e, 4, { size: 70, bg: '#FFF3DC', rot: -0.03 });
  });
  shot(S, rain, (ctx, t) => { home(ctx, t, 'hm2'); const e = t.lf;
    R.puddle(ctx, 540, 1340, 240); cl(ctx, e, 540, 380, 1.2, { mood: 'smug', dark: true }); sticky(ctx, t, 540, 1330, 180, [[0, 'shock', 'worried', [0, -0.9]]]);
    stampT(ctx, 'ONLY ON HIM', 540, 1120, e, 3, { size: 120, rot: -0.05, back: true, color: '#2E6A9A' });
  }, { cam: punch2() });
  return { N: Dt.N, frame: RS(Dt, S) };
}
export function b02(Dt) {
  const c = C.cueMaker(Dt); const S = []; N_ = 0;
  const mv = c('The cloud moves in.', -2), bl = c('steals the blanket,', -2), cou = c('sleeps on the couch,', -2), sho = c('rains in the shower,', -2), umb = c('Sticky tries an umbrella.', -2), und = c('rains from underneath.', -2);
  shot(S, 0, (ctx, t) => { home(ctx, t, 'hm3'); const e = t.lf;
    R.door(ctx, 760, 1330, 1.3, eio(e / 12)); bob(ctx, e, () => R.suitcase(ctx, slide(e, 4, 24, 800, 360), 1330, 1.1), 3, 0.2);
    cl(ctx, e, slide(e, 6, 26, 780, 460), 820, 0.8, { mood: 'cool', shades: true }); tag(ctx, 'MOVES IN', 540, 240, e, 3, { size: 110, bg: '#FFC44A', rot: -0.04 });
  });
  shot(S, bl, (ctx, t) => { home(ctx, t, 'hm4'); const e = t.lf; const l = L(bl);
    box(ctx, 120, 1000, 840, 300, '#6A8AB8', '#3E5C8A', 8, 40); box(ctx, 200, 1040, 360, 200, '#C8402A', '#8A2A1A', 7, 30);
    cl(ctx, e, 560, 620, 1.1, { mood: 'smug', rain: e >= l(cou) }); tag(ctx, 'STEALS THE BLANKET', 540, 250, e, 3, { size: 66, bg: '#F09A7A', rot: 0.03 });
    if (e >= l(cou)) tag(ctx, 'COUCH: HIS NOW', 540, 380, e, l(cou), { size: 60, bg: '#FFF3DC', rot: -0.04 });
  });
  shot(S, sho, (ctx, t) => { gradP(ctx, t, 'hm5', [[0, '#A8D8E0'], [1, '#78A8B8']]); const e = t.lf;
    stroke(ctx, [[540, 220], [540, 360]], { w: 14, color: INK, raw: true }); box(ctx, 440, 340, 200, 60, '#C0C6CE', '#8A929C', 7, 20);
    cl(ctx, e, 540, 760, 1.2, { mood: 'cool', shades: true, dark: true }); tag(ctx, 'JUST TO BE DRAMATIC', 540, 1000, e, 5, { size: 60, bg: '#FFF3DC', rot: -0.03 });
  });
  shot(S, umb, (ctx, t) => { home(ctx, t, 'hm6'); const e = t.lf; const l = L(umb);
    sticky(ctx, t, 400, 1330, 190, [[0, 'hold', 'proud', [0, -0.3]]]); bob(ctx, e, () => R.umbrella(ctx, 400, 560, 1.15), 4, 0.1);
    cl(ctx, e, 400 + 0, 1180, 0.0, {});
    if (e >= l(und)) { cl(ctx, e, 540, 1190, 0.7, { mood: 'smug', rain: false }); for (let i = 0; i < 6; i++) { const k = ((e * 0.06 + i / 6) % 1); stroke(ctx, [[420 + i * 24, 1100 - k * 380], [424 + i * 24, 1076 - k * 380]], { w: 6, color: '#6A9AE0', raw: true }); } tag(ctx, 'FROM UNDERNEATH', 540, 250, e, l(und), { size: 76, bg: '#BFE4FF', rot: 0.04 }); }
    else tag(ctx, 'UMBRELLA', 540, 250, e, 3, { size: 90, bg: '#FFF3DC', rot: -0.04 });
  });
  return { N: Dt.N, frame: RS(Dt, S) };
}
export function b03(Dt) {
  const c = C.cueMaker(Dt); const S = []; N_ = 0;
  const jb = c('job interview.', -2), tg = c('tags along.', -2), wk = c('any weaknesses?', -2), th = c('thunders.', -2), fl = c('lights flicker.', -2), hr = c("you're both hired.", -2);
  shot(S, 0, (ctx, t) => { office(ctx, t, 'of1'); const e = t.lf; const l = L(0);
    R.odesk(ctx, 540, 1250, 1.1); sticky(ctx, t, 240, 1330, 175, [[0, 'idle', 'worried', [1, -0.2]]]); sticky(ctx, t, 850, 1230, 170, [[0, 'hips', 'smug', [-1, -0.2]]]);
    tag(ctx, 'JOB INTERVIEW', 540, 250, e, 3, { size: 90, bg: '#FFC44A', rot: -0.04 }); tag(ctx, 'MANAGER', 850, 760, e, 8, { size: 44, bg: '#FFF3DC', rot: 0.04 });
    if (e >= tg) cl(ctx, e, slide(e, tg, 20, 140, 240), 780, 0.7, { mood: 'smug' });
  });
  shot(S, tg, (ctx, t) => { office(ctx, t, 'of2'); const e = t.lf; const l = L(tg);
    sticky(ctx, t, 400, 1330, 190, [[0, 'shock', 'shock', [1, -0.8]]]); cl(ctx, e, 440, 640, 1.0, { mood: 'cool', shades: true }); tag(ctx, 'THE CLOUD TAGS ALONG', 540, 250, e, 3, { size: 60, bg: '#FFF3DC', rot: -0.03 });
  });
  shot(S, wk, (ctx, t) => { office(ctx, t, 'of3'); const e = t.lf; const l = L(wk);
    sticky(ctx, t, 540, 1330, 220, [[0, 'point', 'smug', [0, -0.4]]]); tag(ctx, 'ANY WEAKNESSES?', 540, 300, e, 3, { size: 100, bg: '#FFF3DC', rot: -0.04 });
    if (e >= l(th)) { ctx.save(); ctx.globalAlpha = 0.6 + 0.4 * Math.sin(e * 3); R.bolt(ctx, 840, 520, 1.2); ctx.restore(); cl(ctx, e, 840, 360, 0.6, { mood: 'angry', flash: true }); txt(ctx, 'KRAKOOM', 540, 520, { size: 130, fill: '#FFE04A', lw: 20 }); }
  });
  shot(S, fl, (ctx, t) => { office(ctx, t, 'of4'); const e = t.lf; const l = L(fl);
    sticky(ctx, t, 330, 1330, 190, [[0, 'wow', 'wow', [1, -0.3]]]); cl(ctx, e, 760, 760, 0.9, { mood: 'cool', shades: true });
    if (e >= l(hr)) stampT(ctx, 'YOU ARE\nBOTH HIRED', 540, 330, e, l(hr), { size: 100, rot: -0.05, back: true, color: '#3AA85A' });
    if (e < l(hr) && ((e >> 2) & 1)) { ctx.save(); C.screen(ctx); ctx.fillStyle = 'rgba(10,10,30,0.55)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); }
  });
  return { N: Dt.N, frame: RS(Dt, S) };
}
export function b04(Dt) {
  const c = C.cueMaker(Dt); const S = []; N_ = 0;
  const ac = c('accounting.', -2), pl = c('waters the plant,', -2), co = c('cools the coffee,', -2), dl = c('every deadline,', -2), pr = c('print anything.', -2), pc = c('three hundred percent.', -2);
  shot(S, 0, (ctx, t) => { office(ctx, t, 'of5'); const e = t.lf;
    R.odesk(ctx, 540, 1250, 1.1); sticky(ctx, t, 330, 1330, 170, [[0, 'type', 'thinking', [1, -0.2]]]); cl(ctx, e, 780, 760, 0.7, { mood: 'calm', rain: false });
    tag(ctx, 'ACCOUNTING', 540, 250, e, 3, { size: 110, bg: '#B8D8F8', rot: -0.04 });
  });
  shot(S, pl, (ctx, t) => { office(ctx, t, 'of6'); const e = t.lf; const l = L(pl);
    breathe(ctx, e, 540, 1320, () => R.plantSm(ctx, 540, 1320, 2.2), 0.02); cl(ctx, e, 540, 560, 0.9, { mood: 'grin' });
    tag(ctx, 'WATERS THE PLANT', 540, 250, e, 3, { size: 70, bg: '#B8E08A', rot: -0.03 });
    if (e >= l(co)) { Q.mug(ctx, 800, 1300, 1.3, { steam: false, lf: e }); for (let i = 0; i < 3; i++) box(ctx, 770 + i * 20, 1150 - i * 8, 40, 40, '#BFE4FF', '#8AC0DC', 4, 6); tag(ctx, 'ICED COFFEE', 800, 1000, e, l(co), { size: 50, bg: '#BFE4FF', rot: 0.05 }); }
  });
  shot(S, dl, (ctx, t) => { office(ctx, t, 'of7'); const e = t.lf; const l = L(dl);
    Q.calendar(ctx, 300, 760, 1.2, -0.05, { title: 'DEADLINE', drops: 0 }); cl(ctx, e, 330, 380, 0.8, { mood: 'smug', dark: true });
    box(ctx, 600, 1000, 380, 260, '#C0C6CE', '#8A929C', 8, 24); for (let i = 0; i < 5; i++) box(ctx, 650 + (i % 2) * 20, 880 - i * 30 + Math.sin(e * 0.4 + i) * 6, 280, 30, '#FFFFFF', '#C8C8C0', 4, 4);
    if (e >= l(pr)) stampT(ctx, 'PAPER\nJAM', 700, 640, e, l(pr), { size: 90, rot: 0.06, back: true, color: '#C8402A' });
  });
  shot(S, pc, (ctx, t) => { office(ctx, t, 'of8'); const e = t.lf;
    const k = eio(e / 30); box(ctx, 160, 480, 760, 620, '#FFF8E8', '#E0D4B8', 8, 16); stroke(ctx, [[220, 1000], [420, 880], [560, 920], [860, 560]].map(([x, y]) => [x, lerp(1040, y, k)]), { w: 18, color: '#3AA85A', raw: true });
    stampT(ctx, '+300%', 540, 320, e, 4, { size: 170, rot: -0.05, back: true, color: '#3AA85A' }); sticky(ctx, t, 540, 1330, 150, [[0, 'armsUp', 'laugh', [0, -0.4], { hop: 20 }]]);
  });
  return { N: Dt.N, frame: RS(Dt, S) };
}
export function b05(Dt) {
  const c = C.cueMaker(Dt); const S = []; N_ = 0;
  const pm = c('gets promoted.', -2), sv = c('Senior vice cloud.', -2), co = c('Corner office,', -2), tt = c('tiny tie.', -2), as = c('assistant.', -2), um = c('hold the umbrella.', -2), fo = c('Forever.', -2);
  shot(S, 0, (ctx, t) => { rays(ctx, t, 'mustard'); const e = t.lf; const l = L(0);
    cl(ctx, e, 540, 760, 1.4, { mood: 'proud', rain: false }); stampT(ctx, 'PROMOTED', 540, 300, e, pm, { size: 130, rot: -0.05, back: true, color: '#3AA85A' });
    if (e >= sv) tag(ctx, 'SENIOR VICE CLOUD', 540, 1120, e, sv, { size: 70, bg: '#FFF3DC', rot: 0.03 });
  });
  shot(S, co, (ctx, t) => { office(ctx, t, 'of9'); const e = t.lf; const l = L(co);
    for (let i = 0; i < 2; i++) box(ctx, 80 + i * 520, 240, 440, 640, '#BFE4F5', '#8AC0DC', 9, 10); R.odesk(ctx, 540, 1300, 1.2); R.chair(ctx, 540, 1450, 1.4);
    cl(ctx, e, 540, 760, 1.0, { mood: 'cool', shades: true, tie: e >= l(tt), rain: false }); tag(ctx, 'CORNER OFFICE', 540, 250, e, 3, { size: 80, bg: '#FFC44A', rot: -0.04 }); if (e >= l(tt)) tag(ctx, 'TINY TIE', 800, 1000, e, l(tt), { size: 56, bg: '#F09A7A', rot: 0.05 });
  });
  shot(S, as, (ctx, t) => { office(ctx, t, 'of10'); const e = t.lf; const l = L(as);
    sticky(ctx, t, 330, 1330, 190, [[0, 'hold', 'sad', [1, -0.2]]]); bob(ctx, e, () => R.umbrella(ctx, 330, 600, 1.1), 3, 0.08); cl(ctx, e, 560, 800, 0.9, { mood: 'smug', rain: false, tie: true });
    tag(ctx, 'ASSISTANT', 540, 250, e, 3, { size: 100, bg: '#FFF3DC', rot: -0.04 }); if (e >= l(um)) tag(ctx, 'JOB: HOLD THE UMBRELLA', 540, 400, e, l(um), { size: 56, bg: '#B8D8F8', rot: 0.03 });
    if (e >= l(fo)) stampT(ctx, 'FOREVER', 540, 560, e, l(fo), { size: 120, rot: -0.06, back: true, color: '#C8402A' });
  });
  return { N: Dt.N, frame: RS(Dt, S) };
}
export function b06(Dt) {
  const c = C.cueMaker(Dt); const S = []; N_ = 0;
  const sn = c('sneezes.', -2), li = c('Lightning.', -2), pw = c('loses power.', -2), lk = c('looks at Sticky.', -2), sh = c('shrugs.', -2), fi = c('gets fired.', -2);
  shot(S, 0, (ctx, t) => { office(ctx, t, 'of11'); const e = t.lf; const l = L(0);
    const k = e >= sn - 4 ? 1 : 0; cl(ctx, e, 540, 760, 1.2 + (k ? 0.25 : 0), { mood: k ? 'shock' : 'calm', mouth: k ? talkMouth(e) : 0, rain: !k }); txt(ctx, e >= sn ? 'ACHOO!' : '', 540, 360, { size: 160, fill: '#FFE07A', lw: 22 });
    tag(ctx, 'ONE DAY...', 540, 230, e, 3, { size: 70, bg: '#FFF3DC', rot: -0.03 });
  });
  shot(S, li, (ctx, t) => { gradP(ctx, t, 'of12', [[0, '#2A2A48'], [1, '#14142A']]); const e = t.lf; const l = L(li);
    ctx.save(); ctx.globalAlpha = (e % 6 < 3) ? 1 : 0.4; R.bolt(ctx, 540, 380, 2.2); ctx.restore(); cl(ctx, e, 540, 520, 1.0, { mood: 'shock', flash: true, dark: true });
    if (e >= l(pw)) stampT(ctx, 'POWER OUT', 540, 1000, e, l(pw), { size: 120, rot: -0.05, back: true, color: '#FFE04A' }); else txt(ctx, 'LIGHTNING', 540, 1000, { size: 120, fill: '#FFE04A', lw: 20 });
  });
  shot(S, lk, (ctx, t) => { office(ctx, t, 'of13'); const e = t.lf; const l = L(lk);
    ctx.save(); C.screen(ctx); ctx.fillStyle = 'rgba(10,10,30,0.4)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
    sticky(ctx, t, 330, 1330, 190, [[0, 'shock', 'shock', [1, -0.6], { look: [1, -0.5] }]]); cl(ctx, e, 760, 760, 0.9, { mood: e >= l(sh) ? 'smug' : 'shock', rain: false });
    for (const [x, y] of [[560, 420], [880, 380]]) pop(ctx, x, y, e, 6, () => txt(ctx, '?', x, y, { size: 150, fill: '#FFF3DC', lw: 16 }));
    if (e >= l(sh)) tag(ctx, '*SHRUG*', 760, 1100, e, l(sh), { size: 80, bg: '#FFF3DC', rot: -0.03 });
  });
  shot(S, fi, (ctx, t) => { rays(ctx, t, 'coral'); const e = t.lf;
    sticky(ctx, t, 540, 1330, 200, [[0, 'shrug', 'sad', [0, -0.3]]]); box(ctx, 340, 760, 400, 280, '#C8A468', '#8A6A30', 8, 16); txt(ctx, 'BOX', 540, 920, { size: 90, fill: INK, line: null, shadow: false });
    stampT(ctx, 'FIRED', 540, 330, e, 3, { size: 180, rot: -0.06, back: true, color: '#C8402A' });
  });
  return { N: Dt.N, frame: RS(Dt, S) };
}
export function b07(Dt) {
  const c = C.cueMaker(Dt); const S = []; N_ = 0;
  const qt = c('quits in protest.', -2), wo = c('walk out together.', -2), su = c("it's sunny.", -2), sm = c('Sticky smiles.', -2), sc = c('smaller cloud appears', -2), fo = c('Follow Sticky Concept', -2);
  shot(S, 0, (ctx, t) => { office(ctx, t, 'of14'); const e = t.lf; const l = L(0);
    cl(ctx, e, 540, 700, 1.2, { mood: 'angry', rain: false }); stampT(ctx, 'I QUIT', 540, 330, e, qt - 10, { size: 150, rot: -0.05, back: true, color: '#C8402A' }); tag(ctx, 'IN PROTEST', 540, 1100, e, qt, { size: 70, bg: '#FFF3DC', rot: 0.03 });
  });
  shot(S, wo, (ctx, t) => { gradP(ctx, t, 'of15', [[0, '#7AB8E8'], [0.62, '#CFE8F8'], [0.621, '#8AA878'], [1, '#5E7A4E']], [820, 280, 380, '#FFF6C8', 0.5]); const e = t.lf; const l = L(wo);
    const x = slide(e, 0, 70, 160, 640); sticky(ctx, t, x, 1330, 180, [[0, 'run', 'grin', [1, -0.2]]]); cl(ctx, e, x + 200, 800, 0.8, { mood: 'cool', shades: true, rain: e < l(su) });
    if (e >= l(su)) { R.sunFace(ctx, 860, 400, 0.8, { lf: e }); stampT(ctx, 'SUNNY!', 540, 260, e, l(su), { size: 130, rot: -0.05, back: true, color: '#E8A81A' }); }
  });
  shot(S, sm, (ctx, t) => { gradP(ctx, t, 'of16', [[0, '#7AB8E8'], [0.62, '#CFE8F8'], [0.621, '#8AA878'], [1, '#5E7A4E']], [820, 280, 380, '#FFF6C8', 0.5]); const e = t.lf; const l = L(sm);
    sticky(ctx, t, 330, 1330, 200, [[0, 'wave', 'grin', [0.6, -0.4]]]); cl(ctx, e, 760, 860, 1.0, { mood: 'cool', shades: true, rain: false });
    if (e >= l(sc)) { pop(ctx, 780, 480, e, l(sc), () => R.cloud(ctx, 780, 480, 0.4, { lf: e, mood: 'smug', dark: true })); tag(ctx, 'UH OH', 540, 240, e, l(sc), { size: 100, bg: '#F09A7A', rot: -0.04 }); }
  });
  shot(S, fo, (ctx, t) => { rays(ctx, t, 'coral'); const e = t.lf;
    sticky(ctx, t, 330, 1330, 190, [[0, 'wave', 'grin', [0.6, -0.4]]]); cl(ctx, e, 800, 900, 0.7, { mood: 'cool', shades: true, rain: false });
    tag(ctx, 'FOLLOW', 540, 360, e, 3, { size: 120, bg: '#FFC44A', rot: -0.04 }); tag(ctx, 'STICKY CONCEPT', 540, 520, e, 8, { size: 88, bg: '#FFF3DC', rot: 0.03 });
  });
  return { N: Dt.N, frame: RS(Dt, S) };
}
