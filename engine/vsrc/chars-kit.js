// Sticky Concept v4 characters (character-kit-v4 copy, extended): big expressive faces, ink line art, cel-shaded clothes.
// Additions over style-v4/src/chars.js: Lovelace, more expressions (laugh, angry, sad, thinking), lip-sync mouths,
// more poses (hips, armsUp, shrug, think, hold, run, hop), pose blending (pose2 + mix), lean, legs, noAcc, mouth override.
import { INK, lerp, stroke, shape, crescent, ellipsePts, roundedPoly, fill, path, glow, linGrad, rrect, dryBrush, hatch, smooth } from './ink.js';

export const SPECS = {
  sticky: {
    head: '#FFF8F0', headShade: '#EEDFC8',
    top: '#2B6B73', topShade: '#1B4A52', topHi: '#4A9199', accent: '#E25A3C', accentShade: '#B8432B',
    cap: '#E25A3C', capShade: '#C2462C', capFold: '#F4A88F', blush: '#F08A70',
  },
  babbage: {
    head: '#FFF8F0', headShade: '#EEDFC8',
    coat: '#33363F', coatShade: '#1E2026', coatHi: '#545866', gold: '#D4A13A', blush: '#E89478',
    hair: '#9A8F84', hairShade: '#6E655C', hat: '#1C1C1F', hatHi: '#4A4A52',
  },
  blank: {
    head: '#FFF8F0', headShade: '#EEDFC8',
    top: '#9AA6AB', topShade: '#75828A', topHi: '#B9C3C7', accent: '#D8CFBF', accentShade: '#B0A795',
    cap: '#E25A3C', capShade: '#C2462C', capFold: '#F4A88F', blush: '#F08A70',
  },
  lovelace: {
    head: '#FFF8F0', headShade: '#EEDFC8',
    dress: '#6B2D4A', dressShade: '#4A1D33', dressHi: '#8E4566', gold: '#C9922A', goldShade: '#8E6418', blush: '#EE8A78',
    hair: '#3A2620', hairShade: '#21140F', hairHi: '#6A4A3C', lace: '#F3EADB',
  },
};

// expression presets: brows [leftAngle, leftLift, rightAngle, rightLift], eyes scale, pupil, mouth
const EXPR = {
  calm: { brow: [0.05, 0, -0.05, 0], eye: 1, pupil: 1, mouth: 'smile' },
  smug: { brow: [0.12, -0.04, -0.28, 0.13], eye: 1, pupil: 1, lids: [0.38, 0.12], mouth: 'smirk' },
  grin: { brow: [-0.12, 0.08, 0.12, 0.08], eye: 1, pupil: 1, mouth: 'grin' },
  shock: { brow: [-0.28, 0.2, 0.28, 0.2], eye: 1.14, pupil: 0.48, mouth: 'O', sweat: 1 },
  wow: { brow: [-0.22, 0.15, 0.22, 0.15], eye: 1.1, pupil: 1.05, mouth: 'wow', sparkle: true },
  worried: { brow: [-0.38, 0.06, -0.38, 0.06], eye: 1.02, pupil: 0.8, mouth: 'frown' },
  proud: { brow: [0.0, 0.06, -0.2, 0.12], eye: 1, pupil: 1, lids: [0.28, 0.28], mouth: 'proud' },
  laugh: { brow: [-0.18, 0.12, 0.18, 0.12], eye: 1, pupil: 1, eyes: 'happy', mouth: 'laugh', blush: 1.5, laughLines: true },
  angry: { brow: [0.45, -0.03, 0.45, -0.03], eye: 0.95, pupil: 0.72, lids: [0.3, 0.3], lidSlant: -4.5, mouth: 'angry', vein: true },
  sad: { brow: [-0.45, 0.04, -0.45, 0.04], eye: 1, pupil: 0.95, lids: [0.2, 0.2], lidSlant: 4, mouth: 'sad', tear: true, blush: 0.6 },
  thinking: { brow: [0.22, -0.03, -0.3, 0.14], eye: 1, pupil: 0.9, mouth: 'hmm', lookDef: [0.65, -0.75], dots: true },
  shy: { brow: [-0.3, 0.05, -0.3, 0.05], eye: 1, pupil: 1, mouth: 'small', blush: 1.9, lookDef: [-0.6, 0.3] },
};
export const EXPRESSIONS = Object.keys(EXPR);
export const MOUTHS = ['closed', 'small', 'open', 'wide', 'O', 'smile'];
export const POSES = ['idle', 'point', 'hold', 'hips', 'armsUp', 'shrug', 'think', 'run', 'hop', 'phone', 'shock', 'wow'];
// Talk visemes used to be drawn at full size (open / wide / O), which flapped.
// 1 keeps that old opening. The default is about a third, so speech is a small
// mouth instead of a gape. Expression mouths (grin, laugh, shock, wow, ...)
// are not scaled. A shot can pass mouthScale on the actor to override this.
export const MOUTH_SCALE = 1 / 3;

export function drawCharacter(ctx, who, o) {
  const S = SPECS[who];
  const { x, y, R, expr = 'calm', pose = 'idle', blink = 0, light = [-0.6, -0.8], rim = null, shadow = { dx: 0.9, dy: 0.12, alpha: 0.45 }, scaleY = 1, sweat = null, sx = 1, lift = 0, sweatScale = 1, lean = 0, noAcc = false } = o;
  o.sweatScale = sweatScale; o._who = who;
  const E = { ...EXPR[expr] };
  const look = o.look || E.lookDef || [0, 0];
  if (sweat != null) E.sweat = sweat;
  if (o.mouth) E.mouth = o.mouth;
  // 1 = expression size. The talk path passes MOUTH_SCALE (or less) while speaking.
  E.mouthScale = o.mouthScale == null ? 1 : o.mouthScale;
  if (o.blush != null) E.blush = o.blush;
  const sh = [-light[0], -light[1]]; // shadow direction (away from light)
  ctx.save();
  ctx.translate(x, y);
  // cast shadow on the floor
  if (shadow) {
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    const lk = 1 / (1 + (o.lift || 0) / (R * 1.2));
    ctx.globalAlpha = lk;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 1.25 * lk);
    g.addColorStop(0, `rgba(25,15,10,${shadow.alpha})`); g.addColorStop(0.6, `rgba(25,15,10,${shadow.alpha * 0.6})`); g.addColorStop(1, 'rgba(25,15,10,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, R * 1.05 * lk, R * 0.2 * lk, 0, 0, 7); ctx.fill();
    // long soft shadow away from key light
    ctx.filter = `blur(${R * 0.08}px)`;
    ctx.globalAlpha = shadow.alpha * 0.35;
    ctx.fillStyle = 'rgb(25,15,10)';
    ctx.beginPath(); ctx.ellipse(R * shadow.dx * 0.9, -R * shadow.dy * 0.5, R * (0.8 + Math.abs(shadow.dx) * 0.9), R * 0.17, -shadow.dy * 0.3, 0, 7); ctx.fill();
    ctx.restore();
  }
  ctx.translate(0, -lift);
  if (lean) ctx.rotate(lean);
  ctx.scale(sx, scaleY);
  const lw = R * 0.075;
  // legs
  const hipY = -R * 1.02;
  const legs = [[-1, -0.24, -0.36], [1, 0.24, 0.36]];
  const legPose = o.legs || (pose === 'run' ? 'run' : pose === 'hop' ? 'hop' : 'stand');
  if (o.noLegs) { /* bust / logo: skip legs */ } else
  for (const [s, hx, fx] of legs) {
    // knee + foot in R units (y up is negative)
    let knee = [hx * 1.15 + s * 0.02, -0.5], foot = [fx, -0.07], toe = s, tilt = 0;
    if (legPose === 'run') {
      if (s < 0) { knee = [-0.5, -0.6]; foot = [-0.78, -0.3]; toe = 1; tilt = 0.5; }
      else { knee = [0.62, -0.66]; foot = [0.55, -0.07]; toe = 1; }
    } else if (legPose === 'hop') { knee = [s * 0.5, -0.72]; foot = [s * 0.3, -0.36]; tilt = s * 0.25; }
    stroke(ctx, [[hx * R, hipY], [knee[0] * R, knee[1] * R], [foot[0] * R, foot[1] * R]], { w: lw, taper: [0.05, 0.05], minW: 0.8, seed: 10 + s, jit: 0.1 });
    const sxc = foot[0] * R + toe * R * 0.08, syc = foot[1] * R + R * 0.03;
    const shoe = ellipsePts(sxc, syc, R * 0.17, R * 0.085, 32, tilt, 0.03, 4 + s);
    shape(ctx, shoe, { base: '#2A211C', shade: '#16110E', shadeOff: [-R * 0.02, -R * 0.04], line: R * 0.03, lightFrom: light });
    fill(ctx, ellipsePts(sxc - R * 0.05, syc - R * 0.045, R * 0.06, R * 0.02, 16, tilt), 'rgba(255,255,255,0.35)');
  }
  const kind = S.base || who;
  const body = kind === 'babbage' ? drawCoat : kind === 'lovelace' ? drawDress : drawTop;
  const L = body(ctx, S, R, light, rim, pose, 'back');
  drawArms(ctx, S, R, pose, L, light, o, 'back');
  body(ctx, S, R, light, rim, pose, 'front');
  drawArms(ctx, S, R, pose, L, light, o, 'front');
  // head
  const hc = [0, -R * 2.95];
  E.sweatScale = o.sweatScale;
  drawHead(ctx, S, who, R, hc, E, blink, look, light, rim, noAcc);
  if (!noAcc && who === 'sticky') drawCap(ctx, S, R, hc, light);
  if (!noAcc && who === 'babbage') drawTopHat(ctx, S, R, hc, light, rim);
  if (S.cap2) drawFlatCap(ctx, S, R, hc, light);
  drawArms(ctx, S, R, pose, L, light, o, 'top');
  ctx.restore();
}

export function torsoPts(R) {
  return roundedPoly([[-R * 0.7, -R * 2.3], [R * 0.7, -R * 2.3], [R * 0.86, -R * 0.98], [-R * 0.86, -R * 0.98]], [R * 0.34, R * 0.34, R * 0.2, R * 0.2], 8);
}

function drawTop(ctx, S, R, light, rim, pose, layer) {
  const L = { shoulderL: [-R * 0.66, -R * 2.05], shoulderR: [R * 0.66, -R * 2.05] };
  if (layer !== 'front') return L;
  const pts = torsoPts(R);
  shape(ctx, pts, {
    base: S.top, shade: S.topShade, shadeOff: [light[0] * R * 0.3, light[1] * R * 0.3],
    line: R * 0.07, lightFrom: light, seed: 21,
    dry: { color: '#0d2c31', alpha: 0.08, angle: 1.35, len: R * 0.5, width: R * 0.03, density: 0.0025, seed: 4 },
    soft: (c) => { c.fillStyle = linGrad(c, 0, -R * 2.3, 0, -R * 1.0, [[0, 'rgba(255,255,255,0.10)'], [1, 'rgba(0,20,25,0.25)']]); c.fillRect(-R * 2, -R * 3, R * 4, R * 3); },
  });
  // ribbed hem
  ctx.save(); path(ctx, pts); ctx.clip();
  fill(ctx, [[-R, -R * 1.18], [R, -R * 1.18], [R, -R * 0.9], [-R, -R * 0.9]], 'rgba(10,40,45,0.35)');
  ctx.strokeStyle = 'rgba(10,35,40,0.55)'; ctx.lineWidth = R * 0.018;
  for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(i * R * 0.1, -R * 1.15); ctx.lineTo(i * R * 0.1 + R * 0.01, -R * 1.0); ctx.stroke(); }
  stroke(ctx, [[-R * 0.9, -R * 1.18], [0, -R * 1.2], [R * 0.9, -R * 1.18]], { w: R * 0.025, color: '#123d43', taper: [0.1, 0.1] });
  // rim light on edge
  if (rim) crescent(ctx, pts, -rim.side[0] * R * 0.07, -rim.side[1] * R * 0.07, rim.color, rim.alpha);
  // fabric folds
  stroke(ctx, [[-R * 0.62, -R * 1.9], [-R * 0.45, -R * 1.65], [-R * 0.5, -R * 1.42]], { w: R * 0.025, color: '#143f45', alpha: 0.8 });
  stroke(ctx, [[R * 0.6, -R * 1.85], [R * 0.48, -R * 1.6]], { w: R * 0.022, color: '#143f45', alpha: 0.8 });
  ctx.restore();
  // pocket
  const pk = rrect(R * 0.12, -R * 1.78, R * 0.42, R * 0.38, R * 0.07);
  shape(ctx, pk, { base: S.accent, shade: S.accentShade, shadeOff: [-R * 0.05, -R * 0.06], line: R * 0.04, lightFrom: light, seed: 5 });
  ctx.save(); ctx.setLineDash([R * 0.04, R * 0.03]); ctx.strokeStyle = 'rgba(255,230,210,0.85)'; ctx.lineWidth = R * 0.014;
  ctx.beginPath(); ctx.moveTo(R * 0.17, -R * 1.7); ctx.lineTo(R * 0.49, -R * 1.7); ctx.stroke(); ctx.restore();
  // pocket shadow lip
  stroke(ctx, [[R * 0.13, -R * 1.66], [R * 0.53, -R * 1.66]], { w: R * 0.02, color: 'rgba(80,20,10,0.6)', taper: [0.1, 0.1] });
  return L;
}

function drawCoat(ctx, S, R, light, rim, pose, layer) {
  const L = { shoulderL: [-R * 0.66, -R * 2.05], shoulderR: [R * 0.66, -R * 2.05] };
  if (layer !== 'front') return L;
  const coat = roundedPoly([[-R * 0.68, -R * 2.32], [R * 0.68, -R * 2.32], [R * 0.86, -R * 1.2], [R * 1.0, -R * 0.55], [R * 0.2, -R * 0.62], [0, -R * 0.95], [-R * 0.2, -R * 0.62], [-R * 1.0, -R * 0.55], [-R * 0.86, -R * 1.2]], [R * 0.32, R * 0.32, R * 0.1, R * 0.08, R * 0.05, R * 0.05, R * 0.05, R * 0.08, R * 0.1], 6);
  shape(ctx, coat, {
    base: S.coat, shade: S.coatShade, shadeOff: [light[0] * R * 0.32, light[1] * R * 0.32],
    line: R * 0.07, lightFrom: light, seed: 33,
    dry: { color: '#000', alpha: 0.12, angle: 1.4, len: R * 0.6, width: R * 0.03, density: 0.002, seed: 8 },
    soft: (c) => { c.fillStyle = linGrad(c, 0, -R * 2.3, 0, -R * 0.6, [[0, 'rgba(255,255,255,0.08)'], [1, 'rgba(0,0,0,0.3)']]); c.fillRect(-R * 2, -R * 3, R * 4, R * 3); },
  });
  if (rim) crescent(ctx, coat, -rim.side[0] * R * 0.07, -rim.side[1] * R * 0.07, rim.color, rim.alpha);
  // shirt + cravat
  const shirt = [[-R * 0.26, -R * 2.3], [R * 0.26, -R * 2.3], [0, -R * 1.5]];
  shape(ctx, smooth(shirt, true, 4), { base: '#F3EADB', shade: '#D8CBB4', shadeOff: [-R * 0.05, -R * 0.03], line: R * 0.035, lightFrom: light });
  const bow = [[-R * 0.22, -R * 2.18], [0, -R * 2.08], [R * 0.22, -R * 2.18], [R * 0.2, -R * 1.98], [0, -R * 2.04], [-R * 0.2, -R * 1.98]];
  if (S.tie) shape(ctx, [[-R * 0.07, -R * 2.2], [R * 0.07, -R * 2.2], [R * 0.09, -R * 1.72], [0, -R * 1.6], [-R * 0.09, -R * 1.72]], { base: S.tie, shade: 'rgba(0,0,0,0.3)', shadeOff: [-R * 0.03, -R * 0.03], line: R * 0.03, lightFrom: light });
  else shape(ctx, bow, { base: '#E8DDCB', shade: '#C9B99F', shadeOff: [-R * 0.03, -R * 0.03], line: R * 0.03, lightFrom: light });
  // lapels
  for (const s of [-1, 1]) {
    const lap = [[s * R * 0.28, -R * 2.3], [s * R * 0.55, -R * 2.22], [s * R * 0.3, -R * 1.85], [s * R * 0.42, -R * 1.78], [s * R * 0.04, -R * 1.45]];
    shape(ctx, lap, { base: S.lapel || '#2A2D35', shade: S.lapelShade || '#17191E', shadeOff: [light[0] * R * 0.08, light[1] * R * 0.08], line: R * 0.035, lightFrom: light, seed: 40 + s });
  }
  // buttons
  for (let i = 0; i < 3; i++) {
    const bp = [R * 0.08, -R * 1.35 + i * R * 0.24];
    const b = ellipsePts(bp[0], bp[1], R * 0.06, R * 0.06, 20);
    shape(ctx, b, { base: S.gold, shade: '#8E6A22', shadeOff: [-R * 0.025, -R * 0.025], line: R * 0.022, lightFrom: light });
    fill(ctx, ellipsePts(bp[0] - R * 0.02, bp[1] - R * 0.02, R * 0.018, R * 0.018, 10), '#FFF2C6');
  }
  // coat seam
  stroke(ctx, [[0, -R * 1.45], [R * 0.02, -R * 1.0]], { w: R * 0.025, color: '#121318' });
  return L;
}

function drawDress(ctx, S, R, light, rim, pose, layer) {
  const L = { shoulderL: [-R * 0.64, -R * 2.05], shoulderR: [R * 0.64, -R * 2.05] };
  if (layer !== 'front') return L;
  const pts = roundedPoly([[-R * 0.62, -R * 2.32], [R * 0.62, -R * 2.32], [R * 0.6, -R * 1.62], [R * 1.1, -R * 0.5], [-R * 1.1, -R * 0.5], [-R * 0.6, -R * 1.62]], [R * 0.3, R * 0.3, R * 0.12, R * 0.14, R * 0.14, R * 0.12], 8);
  shape(ctx, pts, {
    base: S.dress, shade: S.dressShade, shadeOff: [light[0] * R * 0.3, light[1] * R * 0.3],
    line: R * 0.07, lightFrom: light, seed: 27,
    dry: { color: '#2a0a18', alpha: 0.1, angle: 1.45, len: R * 0.55, width: R * 0.03, density: 0.0025, seed: 6 },
    soft: (c) => { c.fillStyle = linGrad(c, 0, -R * 2.3, 0, -R * 0.5, [[0, 'rgba(255,255,255,0.10)'], [1, 'rgba(30,0,15,0.28)']]); c.fillRect(-R * 2, -R * 3, R * 4, R * 3); },
  });
  ctx.save(); path(ctx, pts); ctx.clip();
  // skirt pleats fanning from the waist
  for (const k of [-0.62, -0.25, 0.12, 0.5]) stroke(ctx, [[k * R * 0.55, -R * 1.5], [k * R * 1.05, -R * 0.95], [k * R * 1.4, -R * 0.55]], { w: R * 0.024, color: '#3A1428', alpha: 0.75, taper: [0.3, 0.1] });
  // hem trim
  fill(ctx, [[-R * 1.3, -R * 0.66], [R * 1.3, -R * 0.66], [R * 1.3, -R * 0.4], [-R * 1.3, -R * 0.4]], S.gold);
  fill(ctx, [[-R * 1.3, -R * 0.58], [R * 1.3, -R * 0.58], [R * 1.3, -R * 0.4], [-R * 1.3, -R * 0.4]], S.goldShade);
  // waist sash
  fill(ctx, [[-R, -R * 1.68], [R, -R * 1.68], [R, -R * 1.5], [-R, -R * 1.5]], S.gold);
  fill(ctx, [[-R, -R * 1.56], [R, -R * 1.56], [R, -R * 1.5], [-R, -R * 1.5]], S.goldShade);
  if (rim) crescent(ctx, pts, -rim.side[0] * R * 0.07, -rim.side[1] * R * 0.07, rim.color, rim.alpha);
  ctx.restore();
  stroke(ctx, [[-R * 0.62, -R * 1.68], [R * 0.62, -R * 1.68]], { w: R * 0.022, color: INK, alpha: 0.8, taper: [0.05, 0.05] });
  stroke(ctx, [[-R * 0.64, -R * 1.5], [R * 0.64, -R * 1.5]], { w: R * 0.022, color: INK, alpha: 0.8, taper: [0.05, 0.05] });
  stroke(ctx, [[-R * 1.06, -R * 0.66], [R * 1.06, -R * 0.66]], { w: R * 0.022, color: INK, alpha: 0.8, taper: [0.05, 0.05] });
  // sash bow + brooch
  for (const sgn of [-1, 1]) shape(ctx, [[R * 0.06 * sgn, -R * 1.6], [R * 0.24 * sgn, -R * 1.7], [R * 0.24 * sgn, -R * 1.47]], { base: S.gold, shade: S.goldShade, shadeOff: [-R * 0.03, -R * 0.03], line: R * 0.025, lightFrom: light });
  shape(ctx, ellipsePts(0, -R * 1.59, R * 0.065, R * 0.065, 16), { base: S.gold, shade: S.goldShade, shadeOff: [-R * 0.02, -R * 0.02], line: R * 0.025, lightFrom: light });
  shape(ctx, ellipsePts(0, -R * 1.84, R * 0.07, R * 0.085, 20), { base: '#E9E2F0', shade: '#A99BB8', shadeOff: [-R * 0.025, -R * 0.03], line: R * 0.025, lightFrom: light });
  return L;
}

function armPts(L, R, pose, side) {
  const s = side === 'L' ? -1 : 1;
  const sh = side === 'L' ? L.shoulderL : L.shoulderR;
  if (pose === 'phone' && side === 'R') return { pts: [sh, [R * 1.25, -R * 2.05], [R * 1.42, -R * 2.62]], hand: [R * 1.42, -R * 2.62], layer: 'front', prop: 'phone' };
  if (pose === 'phone' && side === 'L') return { pts: [sh, [-R * 0.98, -R * 1.62], [-R * 0.8, -R * 1.25]], hand: [-R * 0.8, -R * 1.25], layer: 'front' };
  if (pose === 'point' && side === 'R') return { pts: [sh, [R * 1.15, -R * 2.25], [R * 1.75, -R * 2.6]], hand: [R * 1.75, -R * 2.6], layer: 'front', point: true };
  if (pose === 'point' && side === 'L') return { pts: [sh, [-R * 0.95, -R * 1.78], [-R * 0.42, -R * 1.9]], hand: [-R * 0.42, -R * 1.9], layer: 'front' };
  if (pose === 'shock') return { pts: [sh, [s * R * 1.25, -R * 2.4], [s * R * 1.12, -R * 3.05]], hand: [s * R * 1.12, -R * 3.05], layer: 'front', open: true };
  if (pose === 'wow' && side === 'L') return { pts: [sh, [-R * 1.1, -R * 1.75], [-R * 1.38, -R * 2.2]], hand: [-R * 1.38, -R * 2.2], layer: 'front', open: true };
  if (pose === 'wow' && side === 'R') return { pts: [sh, [R * 1.1, -R * 1.75], [R * 1.38, -R * 2.2]], hand: [R * 1.38, -R * 2.2], layer: 'front', open: true };
  const A = (e, h, extra = {}) => ({ pts: [sh, [e[0] * R, e[1] * R], [h[0] * R, h[1] * R]], hand: [h[0] * R, h[1] * R], layer: 'front', ...extra });
  if (pose === 'hips') return A([s * 1.22, -1.66], [s * 0.84, -1.24]);
  if (pose === 'armsUp') return A([s * 1.08, -2.75], [s * 1.3, -3.62], { open: true });
  if (pose === 'shrug') return A([s * 1.08, -1.58], [s * 1.5, -1.92], { open: true });
  if (pose === 'think' && side === 'R') return A([1.02, -1.58], [0.2, -2.04], { layer: 'top', point: true, pointAng: -1.95 });
  if (pose === 'think' && side === 'L') return A([-0.98, -1.5], [0.22, -1.5]);
  if (pose === 'hold' && side === 'R') return A([1.22, -1.8], [1.3, -2.36], { prop: 'auto' });
  if (pose === 'type') return A([s * 0.95, -1.5], [s * 0.45, -1.62]);
  if (pose === 'wave' && side === 'R') return A([1.2, -2.5], [1.5, -3.25], { open: true });
  if (pose === 'run' && side === 'R') return A([1.02, -1.72], [1.02, -2.2]);
  if (pose === 'run' && side === 'L') return A([-1.02, -1.72], [-1.3, -1.36]);
  if (pose === 'hop') return A([s * 1.1, -2.32], [s * 1.38, -2.78], { open: true });
  return { pts: [sh, [s * R * 0.98, -R * 1.62], [s * R * 1.02, -R * 1.15]], hand: [s * R * 1.02, -R * 1.15], layer: 'front' };
}

function drawArms(ctx, S, R, pose, L, light, o, layer) {
  for (const side of ['L', 'R']) {
    let a = armPts(L, R, pose, side);
    if (o.pose2 && o.mix) {
      // pose blending: lerp elbow + hand between two key poses (mix > 1 overshoots)
      const b = armPts(L, R, o.pose2, side), t = o.mix;
      a = { ...(t > 0.5 ? b : a), pts: a.pts.map((p, i) => [lerp(p[0], b.pts[i][0], t), lerp(p[1], b.pts[i][1], t)]) };
      a.hand = a.pts[2];
    }
    if (layer === 'top' && a.prop && !o.noProp) { drawProp(ctx, S, o._who, R, a.hand, light, o.prop || a.prop); }
    if ((a.layer || 'front') !== layer) continue;
    stroke(ctx, a.pts, { w: R * 0.072, taper: [0.04, 0.04], minW: 0.85, seed: side === 'L' ? 31 : 37, jit: 0.1 });
    const [hx, hy] = a.hand;
    if (a.open) {
      // little splayed fingers
      for (let k = -1.5; k <= 1.5; k++) {
        const ang = Math.atan2(a.hand[1] - a.pts[1][1], a.hand[0] - a.pts[1][0]) + k * 0.42;
        const fx = hx + Math.cos(ang) * R * 0.13, fy = hy + Math.sin(ang) * R * 0.13;
        stroke(ctx, [[hx, hy], [fx, fy]], { w: R * 0.05, taper: [0.05, 0.05], minW: 0.9 });
        fill(ctx, ellipsePts(fx, fy, R * 0.032, R * 0.032, 10), INK);
      }
    }
    if (a.point) {
      const ang = a.pointAng != null ? a.pointAng : Math.atan2(a.hand[1] - a.pts[1][1], a.hand[0] - a.pts[1][0]);
      stroke(ctx, [[hx, hy], [hx + Math.cos(ang) * R * 0.22, hy + Math.sin(ang) * R * 0.22]], { w: R * 0.05, taper: [0.05, 0.4] });
    }
    fill(ctx, ellipsePts(hx, hy, R * 0.085, R * 0.085, 20), INK);
    fill(ctx, ellipsePts(hx - R * 0.025, hy - R * 0.03, R * 0.022, R * 0.018, 10), 'rgba(255,255,255,0.3)');
  }
}

// signature props, held in the right hand (drawn in the 'top' pass so they sit over the body)
export const PROPS = { sticky: 'phone', babbage: 'gear', lovelace: 'notes' };
function drawProp(ctx, S, who, R, hand, light, kind) {
  if (kind === 'auto') kind = PROPS[who] || 'phone';
  if (typeof kind === 'function') { kind(ctx, R, hand, light); return; }
  if (kind === 'phone') return drawPhone(ctx, R, hand, light);
  const [hx, hy] = hand;
  if (kind === 'gear') {
    const gx = hx + R * 0.05, gy = hy - R * 0.42, gr = R * 0.4;
    glow(ctx, gx, gy, R * 0.9, '#FFD27A', 0.25, 'lighter');
    const pts = gearPtsK(gx, gy, gr, 12, 0.2);
    shape(ctx, pts, { base: '#D29A3A', shade: '#8A5A1A', shadeOff: [light[0] * gr * 0.25, light[1] * gr * 0.25], line: R * 0.045, lightFrom: light, hl: '#FFE09A', hlOff: [-light[0] * gr * 0.08, -light[1] * gr * 0.08] });
    shape(ctx, ellipsePts(gx, gy, gr * 0.42, gr * 0.42, 24), { base: '#B07A28', shade: '#7A4C14', shadeOff: [gr * 0.06, gr * 0.06], line: R * 0.03, lightFrom: light });
    fill(ctx, ellipsePts(gx, gy, gr * 0.16, gr * 0.16, 16), INK);
    fill(ctx, ellipsePts(hx, hy, R * 0.09, R * 0.09, 20), INK);
    stroke(ctx, [[hx - R * 0.04, hy - R * 0.02], [hx - R * 0.12, hy - R * 0.16]], { w: R * 0.055, taper: [0.05, 0.4] });
    return;
  }
  if (kind === 'notes') {
    ctx.save(); ctx.translate(hx + R * 0.08, hy - R * 0.42); ctx.rotate(0.14);
    const w = R * 0.62, h = R * 0.8;
    ctx.save(); ctx.filter = `blur(${R * 0.03}px)`; fill(ctx, rrect(-w / 2 + R * 0.04, -h / 2 + R * 0.06, w, h, R * 0.04), 'rgba(40,20,10,0.3)'); ctx.restore();
    shape(ctx, rrect(-w / 2, -h / 2, w, h, R * 0.04), { base: '#F6EBD3', shade: '#D9C59E', shadeOff: [-R * 0.05, -R * 0.05], line: R * 0.04, lightFrom: light });
    ctx.fillStyle = '#5A3A26'; ctx.textAlign = 'center'; ctx.font = `${R * 0.15}px Patrick`; ctx.fillText('NOTE G', 0, -h / 2 + R * 0.2);
    for (let i = 0; i < 4; i++) stroke(ctx, [[-w * 0.36, -h / 2 + R * (0.3 + i * 0.1)], [w * (0.36 - (i % 2) * 0.12), -h / 2 + R * (0.3 + i * 0.1)]], { w: R * 0.014, color: 'rgba(90,58,38,0.7)', taper: [0.1, 0.1] });
    // tiny table/diagram
    ctx.strokeStyle = 'rgba(90,58,38,0.75)'; ctx.lineWidth = R * 0.012; ctx.strokeRect(-w * 0.36, h * 0.12, w * 0.72, h * 0.26);
    ctx.beginPath(); ctx.moveTo(-w * 0.1, h * 0.12); ctx.lineTo(-w * 0.1, h * 0.38); ctx.moveTo(w * 0.14, h * 0.12); ctx.lineTo(w * 0.14, h * 0.38); ctx.stroke();
    ctx.restore();
    fill(ctx, ellipsePts(hx, hy, R * 0.09, R * 0.09, 20), INK);
    stroke(ctx, [[hx - R * 0.04, hy - R * 0.02], [hx - R * 0.1, hy - R * 0.17]], { w: R * 0.055, taper: [0.05, 0.4] });
  }
}
function gearPtsK(cx, cy, r, teeth, depth) {
  const pts = []; const n = teeth * 4;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = (i % 4 === 0 || i % 4 === 1) ? r : r * (1 - depth);
    const aa = a + ((i % 4 === 1) ? -0.25 : (i % 4 === 2) ? 0.25 : 0) * (Math.PI * 2 / n);
    pts.push([cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr]);
  }
  return pts;
}

function drawPhone(ctx, R, hand, light) {
  const [hx, hy] = hand;
  const w = R * 0.5, h = R * 0.88;
  ctx.save(); ctx.translate(hx + R * 0.02, hy - R * 0.38); ctx.rotate(0.12);
  glow(ctx, 0, 0, R * 1.4, '#7FE3F0', 0.45, 'lighter');
  const body = rrect(-w / 2, -h / 2, w, h, R * 0.09);
  shape(ctx, body, { base: '#22252B', shade: '#121316', shadeOff: [-R * 0.03, -R * 0.03], line: R * 0.045, lightFrom: light });
  const scr = rrect(-w / 2 + R * 0.05, -h / 2 + R * 0.07, w - R * 0.1, h - R * 0.14, R * 0.05);
  fill(ctx, scr, linGrad(ctx, 0, -h / 2, 0, h / 2, [[0, '#9AF2F5'], [0.55, '#3FB8C9'], [1, '#2A6F9E']]));
  // app icons
  ctx.save(); path(ctx, scr); ctx.clip();
  const cols = ['#FFD166', '#E25A3C', '#FFFFFF', '#8BE38B', '#C38BF0', '#FFFFFF'];
  for (let i = 0; i < 9; i++) {
    const ix = -w / 2 + R * 0.1 + (i % 3) * R * 0.12, iy = -h / 2 + R * 0.25 + Math.floor(i / 3) * R * 0.14;
    fill(ctx, rrect(ix, iy, R * 0.08, R * 0.08, R * 0.02), cols[i % cols.length]);
  }
  fill(ctx, [[-w, -h], [w * 0.1, -h], [-w, h * 0.1]], 'rgba(255,255,255,0.18)');
  ctx.restore();
  ctx.restore();
  // thumb/hand over phone edge
  fill(ctx, ellipsePts(hx - R * 0.05, hy + R * 0.02, R * 0.09, R * 0.09, 20), INK);
  stroke(ctx, [[hx - R * 0.08, hy], [hx - R * 0.2, hy - R * 0.12]], { w: R * 0.055, taper: [0.05, 0.4] });
}

function drawHead(ctx, S, who, R, hc, E, blink, look, light, rim, noAcc) {
  const [cx, cy] = hc;
  const head = ellipsePts(cx, cy, R, R * 0.97, 96, 0, 0.012, who === 'sticky' ? 2 : 6);
  fill(ctx, head, S.head);
  // subtle flat shade + soft falloff (not a sphere)
  crescent(ctx, head, light[0] * R * 0.16, light[1] * R * 0.16, S.headShade, 1);
  if (rim) crescent(ctx, head, -rim.side[0] * R * 0.06, -rim.side[1] * R * 0.06, rim.color, rim.alpha * 0.9);
  // blush
  const bk = E.blush != null ? E.blush : 1;
  const ba = Math.round(Math.min(255, 170 * bk)).toString(16).padStart(2, '0');
  const bs = 1 + Math.max(0, bk - 1) * 0.25;
  ctx.save(); path(ctx, head); ctx.clip();
  for (const s of [-1, 1]) {
    const g = ctx.createRadialGradient(cx + s * R * 0.58, cy + R * 0.33, 0, cx + s * R * 0.58, cy + R * 0.33, R * 0.2 * bs);
    g.addColorStop(0, S.blush + ba); g.addColorStop(1, S.blush + '00');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx + s * R * 0.58, cy + R * 0.33, R * 0.22 * bs, R * 0.14 * bs, 0, 0, 7); ctx.fill();
    if (bk >= 1.4) for (let k = -1; k <= 1; k++) stroke(ctx, [[cx + s * R * 0.58 + k * R * 0.08 - R * 0.035, cy + R * 0.38], [cx + s * R * 0.58 + k * R * 0.08 + R * 0.035, cy + R * 0.27]], { w: R * 0.022, color: '#D8604A', taper: [0.3, 0.3] });
  }
  ctx.restore();
  // outline: thick brush, heavier on shadow side
  stroke(ctx, head, { w: R * 0.095, closed: true, raw: true, shadowDir: [-light[0], -light[1]], shadowGain: 0.8, seed: 17, jit: 0.22 });
  if (who === 'babbage' || S.sideburns) drawSideburns(ctx, S, R, hc, light);
  if ((S.base || who) === 'lovelace' && !noAcc && !S.bob) drawLoveHair(ctx, S, R, hc, light, rim);
  if (S.bob) drawBob(ctx, S, R, hc, light, rim);
  if (S.manHair) drawManHair(ctx, S, R, hc, light, rim);
  drawFace(ctx, S, R, hc, E, blink, look);
  if (S.mustache) drawMustache(ctx, S, R, hc);
  if (S.glasses) drawGlasses(ctx, R, hc);
}

// Lovelace marker: dark centre-parted hair with side ringlets and a gold flower
function drawLoveHair(ctx, S, R, hc, light, rim) {
  const [cx, cy] = hc;
  // ringlets behind/beside the ears
  for (const s of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      const rx = cx + s * R * (1.0 - k * 0.02), ry = cy + R * (0.12 + k * 0.22);
      const curl = ellipsePts(rx, ry, R * 0.14, R * 0.125, 28, s * 0.3, 0.02, 30 + k);
      shape(ctx, curl, { base: S.hair, shade: S.hairShade, shadeOff: [light[0] * R * 0.06, light[1] * R * 0.06], line: R * 0.035, lightFrom: light, seed: 33 + k });
      stroke(ctx, [[rx - s * R * 0.06, ry - R * 0.03], [rx, ry + R * 0.04], [rx + s * R * 0.05, ry - R * 0.02]], { w: R * 0.018, color: S.hairHi, alpha: 0.9 });
    }
  }
  const outer = [];
  for (let i = 0; i <= 40; i++) { const a = lerp(0.12, -Math.PI - 0.12, i / 40); const b = 1.05 + 0.012 * Math.sin(i * 1.7); outer.push([cx + Math.cos(a) * R * b, cy + Math.sin(a) * R * b]); }
  const inner = [[-0.97, 0.1], [-0.86, -0.28], [-0.58, -0.6], [-0.2, -0.73], [-0.03, -0.7], [0, -0.62], [0.03, -0.7], [0.2, -0.73], [0.58, -0.6], [0.86, -0.28], [0.97, 0.1]].map(([x, y]) => [cx + x * R, cy + y * R]);
  const hair = [...outer, ...smooth(inner, false, 4)];
  shape(ctx, hair, { base: S.hair, shade: S.hairShade, shadeOff: [light[0] * R * 0.14, light[1] * R * 0.14], line: R * 0.06, lightFrom: light, seed: 44,
    hl: S.hairHi, hlOff: [-light[0] * R * 0.05, -light[1] * R * 0.05] });
  if (rim) crescent(ctx, hair, -rim.side[0] * R * 0.05, -rim.side[1] * R * 0.05, rim.color, rim.alpha * 0.6);
  // strands from the parting
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
    stroke(ctx, [[cx + s * R * 0.04, cy - R * (0.9 - k * 0.02)], [cx + s * R * (0.35 + k * 0.12), cy - R * (0.86 - k * 0.1)], [cx + s * R * (0.7 + k * 0.08), cy - R * (0.5 - k * 0.16)]], { w: R * 0.02, color: S.hairShade, alpha: 0.9, taper: [0.3, 0.3] });
  }
  stroke(ctx, [[cx, cy - R * 1.02], [cx, cy - R * 0.66]], { w: R * 0.025, color: S.hairShade, taper: [0.2, 0.2] });
  // gold flower
  const fx = cx + R * 0.66, fy = cy - R * 0.8;
  for (let k = 0; k < 5; k++) {
    const a = k / 5 * Math.PI * 2 - 0.3;
    shape(ctx, ellipsePts(fx + Math.cos(a) * R * 0.09, fy + Math.sin(a) * R * 0.09, R * 0.075, R * 0.06, 16, a), { base: S.gold, shade: S.goldShade, shadeOff: [-R * 0.02, -R * 0.02], line: R * 0.022, lightFrom: light });
  }
  shape(ctx, ellipsePts(fx, fy, R * 0.05, R * 0.05, 14), { base: '#FFF2C6', line: R * 0.02, lightFrom: light });
}

function drawSideburns(ctx, S, R, hc, light) {
  const [cx, cy] = hc;
  for (const s of [-1, 1]) {
    const outer = [], inner = [];
    const a0 = -0.55, a1 = 1.05;
    for (let i = 0; i <= 14; i++) {
      const t = i / 14, a = lerp(a0, a1, t);
      const bump = 1.04 + 0.035 * Math.sin(i * 2.1);
      outer.push([cx + s * Math.cos(a) * R * bump, cy + Math.sin(a) * R * bump]);
    }
    for (let i = 14; i >= 0; i--) {
      const t = i / 14, a = lerp(a0, a1, t);
      const depth = 0.17 + 0.14 * Math.sin(t * Math.PI) + 0.08 * t;
      inner.push([cx + s * Math.cos(a) * R * (1 - depth), cy + Math.sin(a) * R * (1 - depth)]);
    }
    const sm = smooth([...outer, ...inner], true, 3);
    shape(ctx, sm, { base: S.hair, shade: S.hairShade, shadeOff: [light[0] * R * 0.06, light[1] * R * 0.06], line: R * 0.04, lightFrom: light, seed: 50 + s });
    for (let k = 0; k < 7; k++) {
      const a = lerp(a0 + 0.1, a1 - 0.15, k / 6);
      stroke(ctx, [[cx + s * Math.cos(a) * R * 0.97, cy + Math.sin(a) * R * 0.97], [cx + s * Math.cos(a + 0.06) * R * 0.86, cy + Math.sin(a + 0.06) * R * 0.86]], { w: R * 0.018, color: S.hairShade });
    }
  }
}

function eyeShapePts(ex, ey, rx, ry) { return ellipsePts(ex, ey, rx, ry, 48, 0, 0.015, Math.round(ex)); }

function drawFace(ctx, S, R, hc, E, blink, look) {
  const [cx, cy0] = hc;
  const cy = cy0 + R * 0.05;
  const fx = look[0] * R * 0.08, fy = look[1] * R * 0.05;
  const eyeY = cy - R * 0.06 + fy;
  const ers = E.eye;
  // eyes
  for (const s of [-1, 1]) {
    const ex = cx + s * R * 0.36 + fx;
    const rx = R * 0.21 * ers, ry = R * 0.27 * ers;
    if (E.eyes === 'happy') {
      stroke(ctx, [[ex - rx * 0.95, eyeY + ry * 0.28], [ex - rx * 0.45, eyeY - ry * 0.32], [ex + rx * 0.45, eyeY - ry * 0.32], [ex + rx * 0.95, eyeY + ry * 0.28]], { w: R * 0.075, taper: [0.25, 0.25], seed: 80 + s });
      continue;
    }
    if (blink >= 0.85) {
      stroke(ctx, [[ex - rx * 0.95, eyeY + ry * 0.05], [ex, eyeY + ry * 0.32], [ex + rx * 0.95, eyeY + ry * 0.05]], { w: R * 0.06, taper: [0.25, 0.25] });
      continue;
    }
    const eyeRy = ry * (1 - blink * 0.85);
    const eye = eyeShapePts(ex, eyeY + (ry - eyeRy) * 0.5, rx, eyeRy);
    fill(ctx, eye, '#FFFFFF');
    crescent(ctx, eye, 0, R * 0.05, 'rgba(120,110,140,0.22)');
    ctx.save(); path(ctx, eye); ctx.clip();
    const pr = R * 0.135 * E.pupil;
    const px = ex + look[0] * rx * 0.42 + s * -R * 0.012, py = eyeY + look[1] * ry * 0.35 + R * 0.02;
    fill(ctx, ellipsePts(px, py, pr, pr * 1.08, 32), '#1E1612');
    if (E.pupil > 0.8) fill(ctx, ellipsePts(px, py, pr * 0.62, pr * 0.66, 24), '#3A2A22');
    fill(ctx, ellipsePts(px - pr * 0.38, py - pr * 0.42, pr * 0.34, pr * 0.34, 16), '#FFFFFF');
    fill(ctx, ellipsePts(px + pr * 0.38, py + pr * 0.4, pr * 0.14, pr * 0.14, 10), '#FFFFFF');
    if (E.sparkle) fill(ctx, ellipsePts(px + pr * 0.2, py - pr * 0.5, pr * 0.12, pr * 0.12, 10), '#FFFFFF');
    // lids (smug/proud)
    if (E.lids) {
      const lid = E.lids[s < 0 ? 0 : 1];
      if (lid > 0) {
        const ly = eyeY - ry + ry * 2 * lid;
        const sl = s * ry * 0.06 * (E.lidSlant != null ? E.lidSlant : 1);
        fill(ctx, [[ex - rx * 1.3, eyeY - ry * 1.5], [ex + rx * 1.3, eyeY - ry * 1.5], [ex + rx * 1.3, ly + sl * 1.3], [ex - rx * 1.3, ly - sl * 1.3]], S.head);
      }
    }
    ctx.restore();
    stroke(ctx, eye, { w: R * 0.045, closed: true, raw: true, shadowDir: [0, 1], shadowGain: -0.6, seed: 70 + s });
    if (E.lids) {
      const lid = E.lids[s < 0 ? 0 : 1];
      if (lid > 0) { const ly = eyeY - ry + ry * 2 * lid; const sl = s * ry * 0.06 * (E.lidSlant != null ? E.lidSlant : 1); const bow = E.lidSlant != null ? 0.04 : 0.12; stroke(ctx, [[ex - rx * 1.05, ly - sl + ry * bow], [ex, ly], [ex + rx * 1.05, ly + sl + ry * bow]], { w: R * 0.07, taper: [0.15, 0.15] }); }
    } else {
      // upper lash line, heavier
      stroke(ctx, [[ex - rx * 0.92, eyeY - ry * 0.35], [ex - rx * 0.3, eyeY - ry * 0.95], [ex + rx * 0.5, eyeY - ry * 0.88], [ex + rx * 0.95, eyeY - ry * 0.3]], { w: R * 0.06, taper: [0.3, 0.3], seed: 80 + s });
    }
  }
  // brows
  const [la, ll, ra, rl] = E.brow;
  for (const [s, ang, lift] of [[-1, la, ll], [1, ra, rl]]) {
    const bx = cx + s * R * 0.37 + fx, by = eyeY - R * 0.27 * ers - R * 0.16 - lift * R;
    const half = R * 0.2;
    const dy = Math.tan(ang) * half;
    stroke(ctx, [[bx - half, by + dy * -s * -1], [bx, by - R * 0.04], [bx + half, by - dy * -s * -1]].map(([x, y], i) => [x, i === 1 ? y : y]), { w: R * 0.09, taper: [0.35, 0.5], minW: 0.25, seed: 90 + s });
  }
  // nose
  stroke(ctx, [[cx + R * 0.02 + fx, cy + R * 0.14], [cx + R * 0.08 + fx, cy + R * 0.21], [cx + R * 0.02 + fx, cy + R * 0.25]], { w: R * 0.035, taper: [0.3, 0.3] });
  drawMouth(ctx, S, R, cx + fx * 0.7, cy + R * 0.45 + fy * 0.5, E.mouth, E.mouthScale == null ? 1 : E.mouthScale);
  if (E.sweat && E.sweatScale > 0.01) drawSweat(ctx, R * E.sweatScale, cx + R * 0.88, cy - R * 0.5 + R * 0.06 * (E.sweatScale - 1), E.sweat);
  if (E.tear) {
    const tx = cx - R * 0.5 + fx, ty = eyeY + R * 0.3;
    stroke(ctx, [[tx + R * 0.06, ty - R * 0.08], [tx + R * 0.02, ty + R * 0.05], [tx, ty + R * 0.2]], { w: R * 0.05, color: 'rgba(120,190,220,0.8)', taper: [0.2, 0.2] });
    drawSweat(ctx, R * 0.5, tx - R * 0.01, ty + R * 0.3, 1);
  }
  if (E.vein) {
    const vx = cx + R * 0.58, vy = cy - R * 0.62;
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + Math.PI / 4;
      const c1 = [vx + Math.cos(a) * R * 0.05, vy + Math.sin(a) * R * 0.05], c2 = [vx + Math.cos(a) * R * 0.17, vy + Math.sin(a) * R * 0.17];
      const n = [Math.cos(a + Math.PI / 2) * R * 0.05, Math.sin(a + Math.PI / 2) * R * 0.05];
      stroke(ctx, [[c1[0] + n[0], c1[1] + n[1]], [c2[0], c2[1]], [c1[0] - n[0], c1[1] - n[1]]], { w: R * 0.045, color: '#D2402A', taper: [0.2, 0.2] });
    }
  }
  if (E.dots) {
    for (let k = 0; k < 3; k++) {
      const d = ellipsePts(cx + R * (0.95 + k * 0.2), cy - R * (0.95 + k * 0.22), R * (0.045 + k * 0.025), R * (0.045 + k * 0.025), 16);
      shape(ctx, d, { base: '#FFFFFF', line: R * 0.025, lightFrom: [-0.6, -0.8] });
    }
  }
  if (E.laughLines) {
    for (const s of [-1, 1]) for (const [a, l] of [[-0.35, 0.22], [0.05, 0.18]]) {
      const r0 = R * 1.12, aa = (s < 0 ? Math.PI - a : a);
      stroke(ctx, [[cx + Math.cos(aa) * r0, cy + Math.sin(aa) * r0], [cx + Math.cos(aa) * (r0 + R * l), cy + Math.sin(aa) * (r0 + R * l)]], { w: R * 0.045, taper: [0.1, 0.6] });
    }
  }
}

function mouthFill(ctx, R, pts, tongueY) {
  fill(ctx, pts, '#4A1C16');
  ctx.save(); path(ctx, pts); ctx.clip();
  fill(ctx, ellipsePts(pts[0][0] * 0.0 + (pts.reduce((a, p) => a + p[0], 0) / pts.length), tongueY, R * 0.2, R * 0.12, 24), '#E8745E');
  ctx.restore();
}

// Shrink a filled mouth toward its centre. Y takes the full scale (the jaw);
// X stays a bit wider so a small opening does not collapse to a dot.
function scaleOpening(pts, mx, my, scale) {
  if (scale === 1) return pts;
  const wx = 0.82 + 0.18 * scale;
  return pts.map(([x, y]) => [mx + (x - mx) * wx, my + (y - my) * scale]);
}

function drawMouth(ctx, S, R, mx, my, kind, scale = 1) {
  if (kind === 'closed') { stroke(ctx, [[mx - R * 0.17, my + R * 0.04], [mx, my + R * 0.06], [mx + R * 0.17, my + R * 0.04]], { w: R * 0.05, taper: [0.25, 0.25] }); return; }
  if (kind === 'hmm') { stroke(ctx, [[mx - R * 0.06, my + R * 0.08], [mx + R * 0.1, my + R * 0.06], [mx + R * 0.22, my + R * 0.0]], { w: R * 0.05, taper: [0.25, 0.3] }); return; }
  if (kind === 'sad') { stroke(ctx, [[mx - R * 0.2, my + R * 0.15], [mx - R * 0.08, my + R * 0.04], [mx + R * 0.08, my + R * 0.04], [mx + R * 0.2, my + R * 0.15]], { w: R * 0.055, taper: [0.25, 0.25] }); return; }
  if (kind === 'angry') {
    const pts = smooth([[mx - R * 0.26, my + R * 0.12], [mx, my + R * 0.02], [mx + R * 0.26, my + R * 0.12], [mx + R * 0.2, my + R * 0.25], [mx, my + R * 0.21], [mx - R * 0.2, my + R * 0.25]], true, 8);
    fill(ctx, pts, '#FFFFFF');
    ctx.save(); path(ctx, pts); ctx.clip();
    stroke(ctx, [[mx - R * 0.3, my + R * 0.15], [mx, my + R * 0.11], [mx + R * 0.3, my + R * 0.15]], { w: R * 0.025 });
    for (const k of [-0.13, 0, 0.13]) stroke(ctx, [[mx + k * R, my], [mx + k * R, my + R * 0.3]], { w: R * 0.02, color: 'rgba(44,33,24,0.7)' });
    ctx.restore();
    stroke(ctx, pts, { w: R * 0.05, closed: true, raw: true, shadowDir: [0, 1], shadowGain: 0.8 });
    return;
  }
  if (kind === 'smile') { stroke(ctx, [[mx - R * 0.2, my - R * 0.02], [mx, my + R * 0.08], [mx + R * 0.2, my - R * 0.02]], { w: R * 0.05 }); return; }
  if (kind === 'frown') {
    stroke(ctx, [[mx - R * 0.2, my + R * 0.1], [mx - R * 0.07, my + R * 0.02], [mx + R * 0.06, my + R * 0.05], [mx + R * 0.2, my + R * 0.11]], { w: R * 0.05, taper: [0.25, 0.25] });
    return;
  }
  if (kind === 'smirk') {
    stroke(ctx, [[mx - R * 0.22, my + R * 0.04], [mx, my + R * 0.06], [mx + R * 0.18, my - R * 0.02], [mx + R * 0.27, my - R * 0.1]], { w: R * 0.055, taper: [0.2, 0.3] });
    stroke(ctx, [[mx + R * 0.24, my - R * 0.15], [mx + R * 0.3, my - R * 0.06]], { w: R * 0.03 });
    return;
  }
  if (kind === 'proud') {
    stroke(ctx, [[mx - R * 0.26, my - R * 0.05], [mx, my + R * 0.1], [mx + R * 0.26, my - R * 0.05]], { w: R * 0.06 });
    return;
  }
  let pts;
  if (kind === 'grin') pts = smooth([[mx - R * 0.33, my - R * 0.06], [mx, my - R * 0.01], [mx + R * 0.33, my - R * 0.06], [mx + R * 0.2, my + R * 0.24], [mx, my + R * 0.3], [mx - R * 0.2, my + R * 0.24]], true, 8);
  if (kind === 'O') pts = ellipsePts(mx, my + R * 0.12, R * 0.13, R * 0.19, 40, 0, 0.04, 3);
  if (kind === 'laugh') pts = smooth([[mx - R * 0.32, my - R * 0.05], [mx, my - R * 0.01], [mx + R * 0.32, my - R * 0.05], [mx + R * 0.22, my + R * 0.3], [mx, my + R * 0.38], [mx - R * 0.22, my + R * 0.3]], true, 8);
  if (kind === 'small') pts = ellipsePts(mx, my + R * 0.06, R * 0.09, R * 0.06, 28, 0, 0.03, 5);
  if (kind === 'open') pts = smooth([[mx - R * 0.17, my], [mx, my - R * 0.02], [mx + R * 0.17, my], [mx + R * 0.11, my + R * 0.18], [mx, my + R * 0.22], [mx - R * 0.11, my + R * 0.18]], true, 8);
  if (kind === 'wide') pts = smooth([[mx - R * 0.3, my - R * 0.03], [mx, my + R * 0.01], [mx + R * 0.3, my - R * 0.03], [mx + R * 0.2, my + R * 0.16], [mx, my + R * 0.2], [mx - R * 0.2, my + R * 0.16]], true, 8);
  if (kind === 'wow') pts = smooth([[mx - R * 0.22, my], [mx, my - R * 0.03], [mx + R * 0.22, my], [mx + R * 0.14, my + R * 0.28], [mx, my + R * 0.33], [mx - R * 0.14, my + R * 0.28]], true, 8);
  pts = scaleOpening(pts, mx, my, scale);
  const maxY = Math.max(...pts.map((p) => p[1]));
  mouthFill(ctx, R, pts, maxY - R * 0.02);
  if (kind === 'wide') { ctx.save(); path(ctx, pts); ctx.clip(); fill(ctx, [[mx - R, my - R * 0.2], [mx + R, my - R * 0.2], [mx + R, my + R * 0.05], [mx - R, my + R * 0.05]], '#FFFFFF'); ctx.restore(); }
  if (kind === 'grin') { ctx.save(); path(ctx, pts); ctx.clip(); fill(ctx, [[mx - R, my - R * 0.2], [mx + R, my - R * 0.2], [mx + R, my + R * 0.06], [mx - R, my + R * 0.06]], '#FFFFFF'); ctx.restore(); }
  stroke(ctx, pts, { w: R * 0.05, closed: true, raw: true, shadowDir: [0, 1], shadowGain: 0.8 });
}

function drawSweat(ctx, R, x, y, n) {
  const drop = (dx, dy, s) => {
    const pts = smooth([[dx, dy - R * 0.2 * s], [dx + R * 0.1 * s, dy], [dx + R * 0.08 * s, dy + R * 0.1 * s], [dx, dy + R * 0.14 * s], [dx - R * 0.08 * s, dy + R * 0.1 * s], [dx - R * 0.1 * s, dy]], true, 8);
    shape(ctx, pts, { base: '#8FD0E6', shade: '#4E9DBA', shadeOff: [-R * 0.03 * s, -R * 0.04 * s], line: R * 0.03 * s, lightFrom: [-0.6, -0.8] });
    fill(ctx, ellipsePts(dx - R * 0.03 * s, dy - R * 0.01 * s, R * 0.025 * s, R * 0.045 * s, 12, -0.4), '#FFFFFF');
  };
  drop(x, y, 1.2);
  if (n > 1) drop(x + R * 0.18, y + R * 0.2, 0.7);
}

function drawCap(ctx, S, R, hc, light) {
  const [cx, cy] = hc;
  const ang = 0.24, side = R * 0.86;
  const ox = cx + R * 0.36, oy = cy - R * 1.1;
  const rot = (x, y) => [ox + x * Math.cos(ang) - y * Math.sin(ang), oy + x * Math.sin(ang) + y * Math.cos(ang)];
  const fold = side * 0.3;
  const sq = [rot(-side / 2 + fold, -side / 2), rot(side / 2, -side / 2), rot(side / 2, side / 2), rot(-side / 2, side / 2), rot(-side / 2, -side / 2 + fold)];
  // shadow cast on head
  ctx.save(); path(ctx, ellipsePts(cx, cy, R, R * 0.97, 64)); ctx.clip(); ctx.filter = `blur(${R * 0.04}px)`;
  fill(ctx, sq.map(([x, y]) => [x + R * 0.04, y + R * 0.1]), 'rgba(150,110,80,0.35)'); ctx.restore();
  shape(ctx, sq, {
    base: S.cap, shade: S.capShade, shadeOff: [-R * 0.12, -R * 0.12], line: R * 0.075, lightFrom: light, seed: 61,
    soft: (c) => { c.fillStyle = linGrad(c, 0, oy - side / 2, 0, oy + side / 2, [[0, 'rgba(255,220,200,0.25)'], [1, 'rgba(120,20,0,0.2)']]); c.fillRect(ox - side, oy - side, side * 2, side * 2); },
    dry: { color: '#ffffff', alpha: 0.06, angle: ang, len: R * 0.4, width: R * 0.02, density: 0.003, seed: 9 },
  });
  // folded dog-ear
  const f = [rot(-side / 2 + fold, -side / 2), rot(-side / 2 + fold * 0.82, -side / 2 + fold * 0.82), rot(-side / 2, -side / 2 + fold)];
  shape(ctx, f, { base: S.capFold, shade: '#E07F64', shadeOff: [R * 0.03, R * 0.03], line: R * 0.045, lightFrom: light });
  // glue strip hint
  stroke(ctx, [rot(-side * 0.3, side * 0.36), rot(side * 0.4, side * 0.36)], { w: R * 0.02, color: 'rgba(120,30,10,0.35)' });
}

function drawTopHat(ctx, S, R, hc, light, rim) {
  const [cx, cy] = hc;
  ctx.save(); ctx.translate(cx + R * 0.05, cy - R * 0.78); ctx.rotate(-0.06);
  const brim = smooth([[-R * 0.95, R * 0.02], [-R * 0.6, -R * 0.12], [R * 0.6, -R * 0.12], [R * 0.95, R * 0.02], [R * 0.6, R * 0.14], [-R * 0.6, R * 0.14]], true, 8);
  const crown = roundedPoly([[-R * 0.62, -R * 1.3], [R * 0.62, -R * 1.3], [R * 0.55, 0], [-R * 0.55, 0]], R * 0.06);
  shape(ctx, crown, { base: S.hat, shade: '#0A0A0C', shadeOff: [light[0] * R * 0.25, 0], line: R * 0.07, lightFrom: light, hl: S.hatHi, hlOff: [R * 0.06, 0],
    soft: (c) => { c.fillStyle = linGrad(c, -R * 0.6, 0, R * 0.6, 0, [[0, 'rgba(255,255,255,0)'], [0.3, 'rgba(255,255,255,0.12)'], [0.42, 'rgba(255,255,255,0)']]); c.fillRect(-R, -R * 1.4, R * 2, R * 1.5); } });
  const band = [[-R * 0.565, -R * 0.32], [R * 0.565, -R * 0.32], [R * 0.553, -R * 0.12], [-R * 0.553, -R * 0.12]];
  shape(ctx, band, { base: S.gold, shade: '#8E6A22', shadeOff: [light[0] * R * 0.15, 0], line: R * 0.03, lightFrom: light });
  shape(ctx, brim, { base: '#232327', shade: '#0A0A0C', shadeOff: [0, -R * 0.06], line: R * 0.065, lightFrom: light });
  ctx.restore();
}

// construction helper for the template sheet: draws only the face of `who` with expression `expr`
export function faceOnly(ctx, who, R, hc, expr = 'calm', o = {}) {
  const E = { ...EXPR[expr], sweatScale: 1 };
  if (o.mouth) E.mouth = o.mouth;
  drawFace(ctx, SPECS[who], R, hc, E, o.blink || 0, o.look || E.lookDef || [0, 0]);
}

// --- extra hair / accessories for the supporting cast (Episode 1) ---
function drawManHair(ctx, S, R, hc, light, rim) {
  const [cx, cy] = hc; const st = S.manHair;
  if (st === 'bald') {
    for (const sx of [-1, 1]) {
      const p = [];
      for (let i = 0; i <= 12; i++) { const a = lerp(-0.35, 0.55, i / 12); p.push([cx + sx * Math.cos(a) * R * 1.03, cy + Math.sin(a) * R * 1.03]); }
      for (let i = 12; i >= 0; i--) { const a = lerp(-0.35, 0.55, i / 12); p.push([cx + sx * Math.cos(a) * R * 0.86, cy + Math.sin(a) * R * 0.86]); }
      shape(ctx, p, { base: S.hair, shade: S.hairShade, shadeOff: [light[0] * R * 0.04, light[1] * R * 0.04], line: R * 0.035, lightFrom: light });
    }
    return;
  }
  const outer = [];
  for (let i = 0; i <= 40; i++) { const a = lerp(0.25, -Math.PI - 0.25, i / 40); const b = 1.06 + 0.02 * Math.sin(i * 1.3); outer.push([cx + Math.cos(a) * R * b, cy + Math.sin(a) * R * b * (st === 'wavy' ? 1.04 : 1)]); }
  const inner = st === 'slick'
    ? [[-0.98, 0.22], [-0.9, -0.3], [-0.6, -0.62], [-0.2, -0.74], [0.25, -0.74], [0.62, -0.6], [0.9, -0.3], [0.98, 0.22]]
    : [[-0.98, 0.22], [-0.92, -0.25], [-0.72, -0.52], [-0.42, -0.6], [-0.3, -0.72], [0.1, -0.6], [0.55, -0.55], [0.88, -0.3], [0.98, 0.22]];
  const hair = [...outer, ...smooth(inner.map(([x, y]) => [cx + x * R, cy + y * R]), false, 4)];
  shape(ctx, hair, { base: S.hair, shade: S.hairShade, shadeOff: [light[0] * R * 0.12, light[1] * R * 0.12], line: R * 0.055, lightFrom: light, seed: 61, hl: S.hairHi || null, hlOff: [-light[0] * R * 0.05, -light[1] * R * 0.05] });
  if (rim) crescent(ctx, hair, -rim.side[0] * R * 0.05, -rim.side[1] * R * 0.05, rim.color, rim.alpha * 0.6);
  for (let k = 0; k < 4; k++) stroke(ctx, [[cx - R * (0.35 - k * 0.05), cy - R * (0.95 - k * 0.02)], [cx + R * (0.2 + k * 0.15), cy - R * (0.92 - k * 0.08)], [cx + R * (0.7 + k * 0.06), cy - R * (0.55 - k * 0.12)]], { w: R * 0.02, color: S.hairShade, alpha: 0.85, taper: [0.3, 0.3] });
}
function drawBob(ctx, S, R, hc, light, rim) {
  const [cx, cy] = hc;
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
    const rx = cx + s * R * (0.98 - k * 0.07), ry = cy + R * (0.05 + k * 0.17);
    shape(ctx, ellipsePts(rx, ry, R * 0.17, R * 0.15, 24, 0, 0.03, 70 + k), { base: S.hair, shade: S.hairShade, shadeOff: [light[0] * R * 0.05, light[1] * R * 0.05], line: R * 0.035, lightFrom: light });
  }
  const outer = [];
  for (let i = 0; i <= 40; i++) { const a = lerp(0.15, -Math.PI - 0.15, i / 40); const b = 1.08 + 0.025 * Math.sin(i * 2.2); outer.push([cx + Math.cos(a) * R * b, cy + Math.sin(a) * R * b]); }
  const inner = [[-0.98, 0.05], [-0.8, -0.38], [-0.45, -0.62], [-0.05, -0.55], [0.15, -0.7], [0.55, -0.62], [0.85, -0.35], [0.98, 0.05]].map(([x, y]) => [cx + x * R, cy + y * R]);
  const hair = [...outer, ...smooth(inner, false, 4)];
  shape(ctx, hair, { base: S.hair, shade: S.hairShade, shadeOff: [light[0] * R * 0.13, light[1] * R * 0.13], line: R * 0.055, lightFrom: light, seed: 66, hl: S.hairHi || null, hlOff: [-light[0] * R * 0.05, -light[1] * R * 0.05] });
  if (rim) crescent(ctx, hair, -rim.side[0] * R * 0.05, -rim.side[1] * R * 0.05, rim.color, rim.alpha * 0.6);
  for (let k = 0; k < 3; k++) stroke(ctx, [[cx - R * 0.1, cy - R * (0.92 - k * 0.04)], [cx - R * (0.45 + k * 0.1), cy - R * (0.8 - k * 0.12)], [cx - R * (0.8 + k * 0.04), cy - R * (0.4 - k * 0.15)]], { w: R * 0.02, color: S.hairShade, alpha: 0.85, taper: [0.3, 0.3] });
  if (S.clip) shape(ctx, rrect(cx + R * 0.45, cy - R * 0.78, R * 0.22, R * 0.08, R * 0.03), { base: S.clip, line: R * 0.02, lightFrom: light });
}
function drawMustache(ctx, S, R, hc) {
  const [cx, cy] = hc; const y = cy + R * 0.42;
  for (const s of [-1, 1]) shape(ctx, smooth([[cx, y - R * 0.03], [cx + s * R * 0.18, y - R * 0.06], [cx + s * R * 0.3, y + R * 0.02], [cx + s * R * 0.12, y + R * 0.04]], true, 4), { base: S.hair, line: R * 0.02 });
}
function drawGlasses(ctx, R, hc) {
  const [cx, cy0] = hc; const cy = cy0 + R * 0.02;
  ctx.save(); ctx.strokeStyle = '#2C2118'; ctx.lineWidth = R * 0.035;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + s * R * 0.36, cy, R * 0.27, R * 0.25, 0, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(200,230,240,0.12)'; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(cx - R * 0.09, cy - R * 0.03); ctx.quadraticCurveTo(cx, cy - R * 0.1, cx + R * 0.09, cy - R * 0.03); ctx.stroke();
  ctx.restore();
}
function drawFlatCap(ctx, S, R, hc, light) {
  const [cx, cy] = hc;
  const p = smooth([[cx - R * 1.02, cy - R * 0.45], [cx - R * 0.8, cy - R * 0.95], [cx, cy - R * 1.12], [cx + R * 0.8, cy - R * 0.95], [cx + R * 1.3, cy - R * 0.55], [cx + R * 0.9, cy - R * 0.42]], true, 4);
  shape(ctx, p, { base: S.cap2, shade: 'rgba(0,0,0,0.3)', shadeOff: [light[0] * R * 0.1, light[1] * R * 0.1], line: R * 0.05, lightFrom: light });
}
