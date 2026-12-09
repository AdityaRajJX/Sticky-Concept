// Science-boom props: caricature busts, frames, chalkboard, steam engine, labs, mini crowd, etc. (v4 ink + cel style, all code-drawn)
import { INK, rng, lerp, clamp, stroke, shape, fill, ellipsePts, rrect, glow, linGrad, smooth, path } from '../../ink.js';
import { dropShadow } from '../../ep/props.js';
import * as K from '../../u4/kit.js';
const LT = [-0.6, -0.8];
const sh = (ctx, pts, base, shade, line = 5, off = [-8, -8]) => shape(ctx, pts, { base, shade, shadeOff: off, line, lightFrom: LT });
export const eo = (t) => { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); };
// ---------- caricature bust. (x,y) = chin centre, s = scale (s=1 -> head ~250 px wide) ----------
export const FOLK = {
  darwin: { skin: '#F0CBA4', hair: '#B9B4AA', hs: 'bald', beard: 'full', brow: 1.9, coat: '#2E2E34', tie: '#F4EEE0' },
  maxwell: { skin: '#F0CBA4', hair: '#4A3426', hs: 'long', beard: 'full', coat: '#4A3A5A', tie: '#F4EEE0' },
  boltzmann: { skin: '#F2CFA8', hair: '#4A3426', hs: 'curly', beard: 'full', glasses: true, coat: '#3A3F55', tie: '#F4EEE0' },
  curie: { skin: '#F4D3B0', hair: '#B08A5E', hs: 'bun', coat: '#262630', tie: null },
  planck: { skin: '#F0CBA4', hair: '#C9C3B8', hs: 'bald', beard: null, brow: 1.4, coat: '#33404E', tie: '#F4EEE0', stache: false },
  einstein: { skin: '#F2CFA8', hair: '#D8D4CC', hs: 'wild', beard: 'stache', coat: '#6A5A48', tie: null },
  schro: { skin: '#F2CFA8', hair: '#5A4636', hs: 'side', beard: null, glasses: true, coat: '#4A5560', tie: '#8A3A2A' },
  whewell: { skin: '#F2CFA8', hair: '#6A5546', hs: 'side', beard: null, brow: 1.2, coat: '#2E2E34', tie: '#F4EEE0' },
  coleridge: { skin: '#F0CBA4', hair: '#CFCBC4', hs: 'long', beard: null, coat: '#5A4636', tie: '#F4EEE0' },
  liebig: { skin: '#F0CBA4', hair: '#8A8A8A', hs: 'curly', beard: 'mutton', coat: '#3E3A32', tie: '#F4EEE0' },
  perkin: { skin: '#F4D3B0', hair: '#4A3426', hs: 'side', beard: null, coat: '#5A3A6A', tie: '#F4EEE0' },
  hofmann: { skin: '#F0CBA4', hair: '#B0A8A0', hs: 'curly', beard: 'mutton', coat: '#3A4A4A', tie: '#F4EEE0' },
  thomson: { skin: '#F0CBA4', hair: '#8A8680', hs: 'side', beard: 'stache', glasses: true, coat: '#3A3F46', tie: '#F4EEE0' },
  rutherford: { skin: '#F2CFA8', hair: '#8A7A66', hs: 'bald', beard: 'stache', brow: 1.3, coat: '#4A4F3E', tie: '#7A2E2E' },
  bohr: { skin: '#F2CFA8', hair: '#6A5A4A', hs: 'side', beard: null, brow: 1.6, coat: '#3A4A5A', tie: '#F4EEE0' },
  heisenberg: { skin: '#F4D3B0', hair: '#B09060', hs: 'side', beard: null, coat: '#505A66', tie: '#F4EEE0' },
  humboldt: { skin: '#F0CBA4', hair: '#8A8680', hs: 'side', beard: null, brow: 1.2, coat: '#3A3050', tie: '#F4EEE0' },
  oken: { skin: '#F0CBA4', hair: '#8A8680', hs: 'long', beard: null, coat: '#5A3E3A', tie: '#F4EEE0' },
  carnot: { skin: '#F4D3B0', hair: '#3A2A20', hs: 'side', beard: null, coat: '#2E3A5A', tie: '#F4EEE0' },
  haber: { skin: '#F2CFA8', hair: '#3A2E26', hs: 'bald', beard: 'stache', glasses: true, coat: '#3E4046', tie: '#8A3A2A' },
  bosch: { skin: '#F2CFA8', hair: '#6A5A4A', hs: 'side', beard: 'stache', coat: '#4A4A50', tie: '#F4EEE0' },
  siemens: { skin: '#F0CBA4', hair: '#B0A8A0', hs: 'bald', beard: 'full', coat: '#2E3A3A', tie: '#F4EEE0' },
  helmholtz: { skin: '#F0CBA4', hair: '#8A8680', hs: 'bald', beard: null, brow: 1.5, coat: '#3A2E3E', tie: '#F4EEE0' },
  kelvin: { skin: '#F0CBA4', hair: '#E4E0D8', hs: 'bald', beard: 'full', coat: '#2E3E4E', tie: '#F4EEE0' },
  solvay: { skin: '#F2CFA8', hair: '#CFCBC4', hs: 'bald', beard: 'full', coat: '#3E3A44', tie: '#F4EEE0' },
};
export function bust(ctx, x, y, s, o) {
  if (typeof o === 'string') o = FOLK[o];
  const skin = [o.skin, '#D9A878'], hair = [o.hair, 'rgba(0,0,0,0.35)'];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // shoulders + coat
  sh(ctx, smooth([[-210, 230], [-190, 95], [-110, 62], [110, 62], [190, 95], [210, 230]], true, 8), o.coat, 'rgba(0,0,0,0.3)', 7, [-18, -14]);
  if (o.tie !== null) { shape(ctx, [[-52, 62], [0, 150], [52, 62]], { base: '#F4EEE0', line: 5 }); if (o.tie !== '#F4EEE0') shape(ctx, [[-14, 80], [14, 80], [20, 190], [0, 205], [-20, 190]], { base: o.tie, line: 4 }); }
  // hair behind
  if (o.hs === 'wild') { for (let i = 0; i < 11; i++) { const a = -Math.PI * (0.05 + 0.9 * i / 10); const r = 150 + (i % 3) * 22; shape(ctx, [[Math.cos(a) * 80, -90 + Math.sin(a) * 80], [Math.cos(a - 0.14) * r * 1.05, -90 + Math.sin(a - 0.14) * r * 1.0], [Math.cos(a + 0.14) * r * 1.0, -90 + Math.sin(a + 0.14) * r * 1.0]], { base: hair[0], line: 5 }); } }
  if (o.hs === 'long') shape(ctx, smooth([[-130, -150], [-160, -40], [-140, 70], [-90, 40], [-100, -90]], true, 8), { base: hair[0], shade: hair[1], shadeOff: [-8, -8], line: 6 });
  if (o.hs === 'long') shape(ctx, smooth([[130, -150], [160, -40], [140, 70], [90, 40], [100, -90]], true, 8), { base: hair[0], shade: hair[1], shadeOff: [-8, -8], line: 6 });
  if (o.hs === 'bun') shape(ctx, ellipsePts(0, -208, 56, 50, 24), { base: hair[0], shade: hair[1], shadeOff: [-8, -8], line: 6 });
  // face
  shape(ctx, ellipsePts(0, -60, 112, 128, 40), { base: skin[0], shade: skin[1], shadeOff: [-16, -12], hl: 'rgba(255,255,255,0.25)', hlOff: [10, 10], line: 7, lightFrom: LT });
  // hair front
  if (o.hs === 'curly') shape(ctx, smooth([[-114, -86], [-122, -150], [-70, -196], [0, -206], [70, -196], [122, -150], [114, -86], [70, -140], [0, -150], [-70, -140]], true, 8), { base: hair[0], shade: hair[1], shadeOff: [-10, -10], line: 6 });
  if (o.hs === 'side') shape(ctx, smooth([[-112, -92], [-116, -156], [-40, -198], [60, -192], [116, -140], [112, -92], [60, -150], [-20, -140], [-70, -120]], true, 8), { base: hair[0], shade: hair[1], shadeOff: [-10, -10], line: 6 });
  if (o.hs === 'long') shape(ctx, smooth([[-112, -92], [-118, -160], [-30, -204], [60, -196], [118, -150], [112, -92], [70, -146], [0, -156], [-70, -140]], true, 8), { base: hair[0], shade: hair[1], shadeOff: [-10, -10], line: 6 });
  if (o.hs === 'bun') shape(ctx, smooth([[-114, -86], [-120, -160], [-50, -196], [50, -196], [120, -160], [114, -86], [70, -150], [0, -160], [-70, -150]], true, 8), { base: hair[0], shade: hair[1], shadeOff: [-10, -10], line: 6 });
  if (o.hs === 'wild') shape(ctx, smooth([[-110, -96], [-120, -170], [-40, -206], [50, -204], [118, -168], [110, -96], [60, -150], [0, -140], [-60, -150]], true, 8), { base: hair[0], shade: hair[1], shadeOff: [-10, -10], line: 6 });
  if (o.hs === 'bald') { for (const sd of [-1, 1]) shape(ctx, smooth([[sd * 112, -90], [sd * 126, -50], [sd * 108, -20], [sd * 96, -70]], true, 6), { base: hair[0], line: 5 }); }
  // beard
  if (o.beard === 'full') shape(ctx, smooth([[-120, -80], [-132, 20], [-92, 112], [0, 154], [92, 112], [132, 20], [120, -80], [70, -22], [0, 0], [-70, -22]], true, 8), { base: hair[0], shade: hair[1], shadeOff: [-14, -14], line: 7 });
  if (o.beard === 'mutton') for (const sd of [-1, 1]) shape(ctx, smooth([[sd * 108, -96], [sd * 130, -10], [sd * 96, 30], [sd * 84, -60]], true, 6), { base: hair[0], shade: hair[1], line: 6 });
  if (o.beard === 'full' || o.beard === 'stache') shape(ctx, smooth([[-80, -22], [-30, -42], [0, -26], [30, -42], [80, -22], [40, 4], [0, -8], [-40, 4]], true, 6), { base: hair[0], shade: hair[1], shadeOff: [-6, -8], line: 5 });
  // eyes, brows, nose, mouth
  for (const sd of [-1, 1]) {
    const ex = sd * 44, ey = -88;
    if (o.glasses) { fill(ctx, ellipsePts(ex, ey, 31, 27, 24), 'rgba(255,255,255,0.45)'); stroke(ctx, ellipsePts(ex, ey, 31, 27, 24), { w: 5, closed: true, raw: true }); }
    fill(ctx, ellipsePts(ex, ey, 17, 20, 18), '#FFFFFF'); stroke(ctx, ellipsePts(ex, ey, 17, 20, 18), { w: 4, closed: true, raw: true }); fill(ctx, ellipsePts(ex + 2, ey + 2, 8, 9, 14), INK);
    stroke(ctx, [[ex - 28, ey - 36 - (o.brow || 1) * 3], [ex, ey - 44 - (o.brow || 1) * 4], [ex + 28, ey - 34]], { w: 5 * (o.brow || 1), raw: true, taper: [0.2, 0.2] });
  }
  if (o.glasses) stroke(ctx, [[-14, -90], [14, -90]], { w: 4, raw: true });
  stroke(ctx, [[0, -76], [-10, -40], [8, -32]], { w: 5, raw: true });
  if (o.beard !== 'full') stroke(ctx, [[-30, -6], [0, 6], [30, -6]], { w: 5, raw: true, taper: [0.3, 0.3] });
  ctx.restore();
}
// framed portrait with nameplate. (x,y) = frame centre.
export function framed(ctx, x, y, w, h, who, name, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  const p = rrect(-w / 2, -h / 2, w, h, 12); dropShadow(ctx, p, 12, 18, 12, 0.35);
  shape(ctx, p, { base: o.frame || '#C9A04A', shade: '#8A6A24', shadeOff: [-10, -10], line: 7 });
  const iw = w - 36, ih = h - 36; shape(ctx, rrect(-iw / 2, -ih / 2, iw, ih, 6), { base: o.bg || '#8FA8A0', line: 4 });
  ctx.save(); path(ctx, rrect(-iw / 2, -ih / 2, iw, ih, 6)); ctx.clip();
  const g = ctx.createRadialGradient(0, -ih * 0.1, 10, 0, 0, ih * 0.7); g.addColorStop(0, 'rgba(255,255,255,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0.25)'); ctx.fillStyle = g; ctx.fillRect(-iw / 2, -ih / 2, iw, ih);
  bust(ctx, 0, ih * 0.08, iw / 520, who);
  ctx.restore();
  ctx.restore();
}
// ---------- chalkboard ----------
export function chalkboard(ctx, x, y, w, h, o = {}) {
  ctx.save(); ctx.translate(x, y);
  const p = rrect(-w / 2, -h / 2, w, h, 10); dropShadow(ctx, p, 14, 18, 12, 0.35);
  shape(ctx, p, { base: '#8A5A36', shade: '#5E3C22', shadeOff: [-8, -8], line: 7 });
  const iw = w - 44, ih = h - 44; shape(ctx, rrect(-iw / 2, -ih / 2, iw, ih, 6), { base: o.col || '#2E4A42', shade: 'rgba(0,0,0,0.25)', shadeOff: [-14, -14], line: 5 });
  // chalk dust
  const r = rng(3); for (let i = 0; i < 40; i++) fill(ctx, ellipsePts((r() - 0.5) * iw, (r() - 0.5) * ih, 40 + r() * 80, 20 + r() * 50, 12), 'rgba(255,255,255,0.025)');
  fill(ctx, rrect(-w * 0.2, h / 2 - 6, w * 0.4, 14, 4), '#6A4528');
  ctx.restore();
}
// ---------- steam engine (side view, animated wheel + piston + smoke) ----------
export function steamEngine(ctx, x, y, s, lf, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.filter = 'blur(14px)'; fill(ctx, ellipsePts(0, 8, 330, 24, 24), 'rgba(0,0,0,0.3)'); ctx.restore();
  // boiler
  sh(ctx, rrect(-300, -220, 420, 210, 105), '#7A8794', '#4E5964', 7);
  for (const bx of [-220, -100, 20]) stroke(ctx, [[bx, -214], [bx, -16]], { w: 6, color: '#4E5964', raw: true });
  // chimney
  sh(ctx, [[-250, -218], [-190, -218], [-200, -420], [-240, -420]], '#B04A36', '#7A2E20', 7); fill(ctx, rrect(-252, -440, 64, 30, 6), '#2E2A28');
  // cylinder + piston
  sh(ctx, rrect(130, -150, 150, 70, 12), '#5E6A76', '#3A444E', 6);
  const ph = Math.sin(lf * 0.2) * 42; stroke(ctx, [[280, -115], [330 + ph, -115]], { w: 18, color: '#C0C8D0', raw: true });
  // flywheel
  const wx = 330, wy = -60, r = 150; sh(ctx, ellipsePts(wx, wy, r, r, 48), '#3A4048', '#22272D', 8);
  fill(ctx, ellipsePts(wx, wy, r - 22, r - 22, 48), '#8A5A36'); stroke(ctx, ellipsePts(wx, wy, r - 22, r - 22, 48), { w: 5, closed: true, raw: true });
  for (let i = 0; i < 6; i++) { const a = lf * 0.2 + i * Math.PI / 3; stroke(ctx, [[wx, wy], [wx + Math.cos(a) * (r - 24), wy + Math.sin(a) * (r - 24)]], { w: 14, color: '#C0C8D0', raw: true }); }
  K.disc(ctx, wx, wy, 22, 22, '#C0C8D0', '#8A939C', 5);
  // fire box
  sh(ctx, rrect(-300, -10, 190, 80, 8), '#4A4E52', '#2E3236', 6); glow(ctx, -205, 40, 110, '#FF9A3A', 0.6 + 0.2 * Math.sin(lf * 0.6)); fill(ctx, ellipsePts(-205, 42, 40, 28, 16), '#FFC24A');
  // smoke
  for (let i = 0; i < 7; i++) { const k = ((lf * 2 + i * 34) % 238) / 238; fill(ctx, ellipsePts(-220 + k * 120 + Math.sin(k * 9 + i) * 16, -450 - k * 260, 30 + k * 60, 24 + k * 44, 16), `rgba(235,235,235,${0.75 * (1 - k)})`); }
  ctx.restore();
}
// ---------- flask / beaker ----------
export function flask(ctx, x, y, s, col = '#B070D0', lvl = 0.55, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const body = [[-26, -140], [26, -140], [26, -80], [92, 0], [92, 30], [60, 50], [-60, 50], [-92, 30], [-92, 0], [-26, -80]];
  fill(ctx, body, 'rgba(235,245,250,0.55)');
  ctx.save(); path(ctx, body); ctx.clip(); const ly = 50 - 140 * lvl; fill(ctx, [[-120, ly], [120, ly], [120, 60], [-120, 60]], col); fill(ctx, ellipsePts(0, ly, 90, 8, 16), 'rgba(255,255,255,0.35)'); ctx.restore();
  stroke(ctx, body, { w: 7, closed: true, raw: true }); stroke(ctx, [[-34, -146], [34, -146]], { w: 9, raw: true });
  if (o.bubbles) for (let i = 0; i < 4; i++) { const k = ((o.bubbles * 0.05 + i * 0.27) % 1); fill(ctx, ellipsePts(-30 + i * 22, 40 - k * 110, 8, 8, 10), 'rgba(255,255,255,0.7)'); }
  ctx.restore();
}
// ---------- gaslamp + electric lamp posts ----------
export function lamp(ctx, x, y, s, kind, lf) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  sh(ctx, rrect(-14, -300, 28, 300, 6), '#3A3F46', '#22262B', 6); fill(ctx, rrect(-30, -12, 60, 20, 6), '#2A2D33');
  if (kind === 'gas') { glow(ctx, 0, -340, 190 + 14 * Math.sin(lf * 0.4), '#FFB45A', 0.7); sh(ctx, [[-34, -300], [34, -300], [24, -380], [-24, -380]], '#C9A04A', '#8A6A24', 6); fill(ctx, [[-22, -306], [22, -306], [16, -372], [-16, -372]], '#FFC66A'); }
  else { glow(ctx, 0, -340, 260, '#EAF4FF', 0.85); fill(ctx, ellipsePts(0, -340, 36, 42, 24), '#FFFFFF'); stroke(ctx, ellipsePts(0, -340, 36, 42, 24), { w: 6, closed: true, raw: true }); stroke(ctx, [[-10, -340], [0, -325], [10, -340]], { w: 3, color: '#FFB030', raw: true }); }
  ctx.restore();
}
// ---------- small stick person for crowds ----------
export function mini(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.glow) glow(ctx, 0, -70, 90, '#FFD86A', 0.9);
  const body = o.body || '#4A5A68';
  stroke(ctx, [[-14, 0], [-10, -30]], { w: 7, raw: true }); stroke(ctx, [[14, 0], [10, -30]], { w: 7, raw: true });
  sh(ctx, rrect(-24, -80, 48, 56, 14), body, 'rgba(0,0,0,0.3)', 5);
  shape(ctx, ellipsePts(0, -108, 26, 28, 20), { base: o.skin || '#F6E7CC', line: 5 });
  if (o.hair) shape(ctx, [[-26, -112], [-20, -134], [0, -140], [20, -134], [26, -112], [10, -124], [-10, -124]], { base: o.hair, line: 4 });
  if (o.medal) fill(ctx, ellipsePts(0, -52, 9, 9, 12), '#F0C33A');
  ctx.restore();
}
// ---------- apple tree ----------
export function appleTree(ctx, x, y, s, lf, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  sh(ctx, smooth([[-46, 0], [-30, -260], [-70, -420], [-20, -440], [20, -440], [70, -420], [30, -260], [46, 0]], true, 8), '#6A4428', '#3E2814', 7);
  for (const [dx, dy, r] of [[0, -560, 230], [-190, -450, 170], [200, -460, 180], [-90, -690, 150], [110, -680, 160]]) shape(ctx, ellipsePts(dx, dy, r, r * 0.86, 36, 0, 0.05), { base: '#5AA05A', shade: '#3A7A42', shadeOff: [-24, -18], line: 7, lightFrom: LT });
  ctx.restore();
}
export function apple(ctx, x, y, r, col = '#D8402E') { K.disc(ctx, x, y, r, r * 0.95, col, 'rgba(0,0,0,0.3)', 5); stroke(ctx, [[x, y - r * 0.9], [x + r * 0.2, y - r * 1.3]], { w: 5, color: '#5A3A1E', raw: true }); fill(ctx, [[x + r * 0.2, y - r * 1.2], [x + r * 0.8, y - r * 1.4], [x + r * 0.5, y - r * 0.95]], '#4A9A4A'); }
// ---------- golden nobel-style medal ----------
export function medal(ctx, x, y, r) { ctx.save(); glow(ctx, x, y, r * 2.2, '#FFD86A', 0.5); K.disc(ctx, x, y, r, r, '#F0C33A', '#B8901A', 5); K.disc(ctx, x, y, r * 0.62, r * 0.62, '#F8DE78', '#D8AC2A', 3); ctx.restore(); }
// ---------- envelope / letter ----------
export function letter(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  sh(ctx, rrect(-60, -40, 120, 80, 6), '#F6EBD3', '#D9C59E', 5); stroke(ctx, [[-58, -36], [0, 6], [58, -36]], { w: 4, raw: true }); fill(ctx, ellipsePts(34, 22, 12, 12, 10), '#C8402A');
  ctx.restore();
}
// ---------- train (side view) ----------
export function train(ctx, x, y, s, lf, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  sh(ctx, rrect(-60, -150, 250, 150, 14), '#2E3A44', '#1A2228', 7); sh(ctx, rrect(130, -240, 70, 100, 8), '#2E3A44', '#1A2228', 6);
  sh(ctx, rrect(-70, -170, 100, 30, 6), '#B04A36', '#7A2E20', 5);
  stroke(ctx, [[-20, -230], [-10, -170]], { w: 22, color: '#2A2D33', raw: true });
  for (let i = 0; i < 5; i++) { const k = ((lf * 2 + i * 38) % 190) / 190; fill(ctx, ellipsePts(-20 - k * 90, -250 - k * 130, 22 + k * 40, 18 + k * 30, 14), `rgba(240,240,240,${0.8 * (1 - k)})`); }
  for (const wx of [-10, 70, 150]) { K.disc(ctx, wx, 8, 34, 34, '#4A4E56', '#22262B', 6); stroke(ctx, [[wx, 8], [wx + Math.cos(lf * 0.3) * 24, 8 + Math.sin(lf * 0.3) * 24]], { w: 5, color: '#C0C8D0', raw: true }); }
  // mail carriage
  sh(ctx, rrect(220, -120, 230, 110, 10), '#C8402A', '#8E2A1A', 7); fill(ctx, rrect(250, -100, 60, 50, 4), '#EAD9B5'); fill(ctx, rrect(330, -100, 60, 50, 4), '#EAD9B5');
  for (const wx of [260, 400]) { K.disc(ctx, wx, 8, 30, 30, '#4A4E56', '#22262B', 6); }
  ctx.restore();
}
// ---------- steam printing press ----------
export function press(ctx, x, y, s, lf) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.filter = 'blur(12px)'; fill(ctx, ellipsePts(0, 6, 260, 20, 20), 'rgba(0,0,0,0.3)'); ctx.restore();
  sh(ctx, rrect(-240, -240, 480, 240, 14), '#5A6672', '#38424C', 8);
  K.disc(ctx, -100, -150, 76, 76, '#8A939C', '#5A646E', 7); K.disc(ctx, 100, -150, 76, 76, '#8A939C', '#5A646E', 7);
  for (const cx of [-100, 100]) for (let i = 0; i < 6; i++) { const a = lf * 0.2 * (cx < 0 ? 1 : -1) + i * Math.PI / 3; stroke(ctx, [[cx, -150], [cx + Math.cos(a) * 60, -150 + Math.sin(a) * 60]], { w: 5, color: '#C0C8D0', raw: true }); }
  // paper sheet streaming out
  const off = (lf * 6) % 140; for (let i = 0; i < 4; i++) { const px = 250 + i * 140 - off; if (px > 250 && px < 700) { sh(ctx, rrect(px, -90, 110, 80, 4), '#F6EBD3', '#D9C59E', 4); for (let k = 0; k < 4; k++) stroke(ctx, [[px + 12, -74 + k * 16], [px + 98, -74 + k * 16]], { w: 3, color: 'rgba(40,30,20,0.55)', raw: true }); } }
  stroke(ctx, [[-240, -240], [-240, -330], [240, -330], [240, -240]], { w: 10, raw: true }); fill(ctx, rrect(-60, -300, 120, 50, 8), '#C8402A');
  ctx.restore();
}
// ---------- bar chart (two bar groups) ----------
export function bars(ctx, x, y, w, h, vals, cols, lf, at, o = {}) {
  ctx.save(); ctx.translate(x, y);
  stroke(ctx, [[0, 0], [w, 0]], { w: 6, raw: true }); stroke(ctx, [[0, 0], [0, -h]], { w: 6, raw: true });
  const bw = w / (vals.length * 2); vals.forEach((v, i) => { const t = eo((lf - at - i * 6) / 14); const bh = h * 0.92 * v * t; if (bh > 1) sh(ctx, rrect(bw * (i * 2 + 0.6), -bh, bw * 1.3, bh, 6), cols[i], 'rgba(0,0,0,0.25)', 5); });
  ctx.restore();
}
// ---------- building facades ----------
export function hallFacade(ctx, x, y, s, o = {}) { // columned university hall
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  sh(ctx, rrect(-420, -330, 840, 330, 6), o.wall || '#D9C9A8', 'rgba(60,40,20,0.25)', 8);
  sh(ctx, [[-460, -330], [0, -470], [460, -330]], o.roof || '#8A5A3A', 'rgba(0,0,0,0.3)', 8);
  fill(ctx, ellipsePts(0, -380, 44, 44, 20), '#F6EBD3'); stroke(ctx, ellipsePts(0, -380, 44, 44, 20), { w: 5, closed: true, raw: true });
  for (let i = 0; i < 6; i++) { const cx = -330 + i * 132; sh(ctx, rrect(cx - 26, -320, 52, 320, 6), '#EFE4CC', 'rgba(0,0,0,0.2)', 6); }
  sh(ctx, rrect(-60, -200, 120, 200, 40), '#5A3A26', 'rgba(0,0,0,0.3)', 6);
  for (let i = 0; i < 5; i++) fill(ctx, rrect(-420 + i * 4, 0 - i * 0, 840 - i * 8, 0, 0), 'rgba(0,0,0,0)');
  ctx.restore();
}
export function brickLab(ctx, x, y, s) { // Cavendish-like brick facade
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  sh(ctx, rrect(-380, -330, 760, 330, 6), '#B0674A', 'rgba(60,20,10,0.3)', 8);
  for (let r = 0; r < 12; r++) stroke(ctx, [[-378, -320 + r * 26], [378, -320 + r * 26]], { w: 2, color: 'rgba(60,20,10,0.35)', raw: true });
  sh(ctx, [[-410, -330], [0, -420], [410, -330]], '#4A4E5A', 'rgba(0,0,0,0.3)', 8);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const wx = -320 + i * 150, wy = -280 + j * 130; fill(ctx, rrect(wx, wy, 70, 100, 6), '#F2D98A'); stroke(ctx, rrect(wx, wy, 70, 100, 6), { w: 5, closed: true, raw: true }); stroke(ctx, [[wx + 35, wy], [wx + 35, wy + 100]], { w: 3, raw: true }); stroke(ctx, [[wx, wy + 50], [wx + 70, wy + 50]], { w: 3, raw: true }); }
  sh(ctx, rrect(-34, -100, 68, 100, 30), '#5A3A26', 'rgba(0,0,0,0.3)', 6);
  ctx.restore();
}
// ---------- magnifier ----------
export function magnifier(ctx, x, y, r, rot = 0.6) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  stroke(ctx, [[0, r], [0, r * 2.1]], { w: r * 0.22, color: '#6A4428', raw: true });
  fill(ctx, ellipsePts(0, 0, r, r, 40), 'rgba(210,235,245,0.4)'); stroke(ctx, ellipsePts(0, 0, r, r, 40), { w: r * 0.1, color: '#8A6A24', closed: true, raw: true });
  stroke(ctx, [[-r * 0.5, -r * 0.4], [-r * 0.2, -r * 0.65]], { w: r * 0.07, color: 'rgba(255,255,255,0.8)', raw: true });
  ctx.restore();
}
// ---------- crowd of tiny researchers ----------
export function crowd(ctx, x0, y0, cols, rows, dx, dy, s, n, lf = 0, at = 0) {
  const r = rng(11); const cs = ['#4A5A68', '#8A4E3A', '#3E6A5E', '#6A4E7A', '#8A7A3A', '#3E5A8A'];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const k = j * cols + i; if (k >= n) return; const e = lf - at - k * 0.5; if (e < 0) continue;
    const sc = Math.min(1, e / 6); ctx.save(); ctx.translate(x0 + i * dx + (r() - 0.5) * 12, y0 + j * dy); ctx.scale(sc, sc); mini(ctx, 0, 0, s, { body: cs[Math.floor(r() * cs.length)], hair: r() > 0.5 ? '#4A3426' : null }); ctx.restore();
  }
}
