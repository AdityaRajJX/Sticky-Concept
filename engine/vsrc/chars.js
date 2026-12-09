// Sticky Concept v4 characters: big expressive faces, ink line art, cel-shaded clothes.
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
};

export function drawCharacter(ctx, who, o) {
  const S = SPECS[who];
  const { x, y, R, expr = 'calm', pose = 'idle', blink = 0, look = [0, 0], light = [-0.6, -0.8], rim = null, shadow = { dx: 0.9, dy: 0.12, alpha: 0.45 }, scaleY = 1, sweat = null, sx = 1, lift = 0, sweatScale = 1 } = o;
  o.sweatScale = sweatScale;
  const E = { ...EXPR[expr] };
  if (sweat != null) E.sweat = sweat;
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
  ctx.scale(sx, scaleY);
  const lw = R * 0.075;
  // legs
  const hipY = -R * 1.02;
  const legs = [[-1, -0.24, -0.36], [1, 0.24, 0.36]];
  for (const [s, hx, fx] of legs) {
    stroke(ctx, [[hx * R, hipY], [hx * R * 1.15 + s * R * 0.02, -R * 0.5], [fx * R, -R * 0.07]], { w: lw, taper: [0.05, 0.05], minW: 0.8, seed: 10 + s, jit: 0.1 });
    const shoe = ellipsePts(fx * R + s * R * 0.08, -R * 0.04, R * 0.17, R * 0.085, 32, 0, 0.03, 4 + s);
    shape(ctx, shoe, { base: '#2A211C', shade: '#16110E', shadeOff: [-R * 0.02, -R * 0.04], line: R * 0.03, lightFrom: light });
    fill(ctx, ellipsePts(fx * R + s * R * 0.05 - R * 0.05, -R * 0.085, R * 0.06, R * 0.02, 16), 'rgba(255,255,255,0.35)');
  }
  const body = who === 'babbage' ? drawCoat : drawTop;
  const L = body(ctx, S, R, light, rim, pose, 'back');
  drawArms(ctx, S, R, pose, L, light, o, 'back');
  body(ctx, S, R, light, rim, pose, 'front');
  drawArms(ctx, S, R, pose, L, light, o, 'front');
  // head
  const hc = [0, -R * 2.95];
  E.sweatScale = o.sweatScale;
  drawHead(ctx, S, who, R, hc, E, blink, look, light, rim);
  if (who === 'sticky') drawCap(ctx, S, R, hc, light);
  if (who === 'babbage') drawTopHat(ctx, S, R, hc, light, rim);
  drawArms(ctx, S, R, pose, L, light, o, 'top');
  ctx.restore();
}

function torsoPts(R) {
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
  shape(ctx, bow, { base: '#E8DDCB', shade: '#C9B99F', shadeOff: [-R * 0.03, -R * 0.03], line: R * 0.03, lightFrom: light });
  // lapels
  for (const s of [-1, 1]) {
    const lap = [[s * R * 0.28, -R * 2.3], [s * R * 0.55, -R * 2.22], [s * R * 0.3, -R * 1.85], [s * R * 0.42, -R * 1.78], [s * R * 0.04, -R * 1.45]];
    shape(ctx, lap, { base: '#2A2D35', shade: '#17191E', shadeOff: [light[0] * R * 0.08, light[1] * R * 0.08], line: R * 0.035, lightFrom: light, seed: 40 + s });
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

function armPts(L, R, pose, side) {
  const s = side === 'L' ? -1 : 1;
  const sh = side === 'L' ? L.shoulderL : L.shoulderR;
  if (pose === 'phone' && side === 'R') return { pts: [sh, [R * 1.25, -R * 2.05], [R * 1.42, -R * 2.62]], hand: [R * 1.42, -R * 2.62], layer: 'front' };
  if (pose === 'phone' && side === 'L') return { pts: [sh, [-R * 0.98, -R * 1.62], [-R * 0.8, -R * 1.25]], hand: [-R * 0.8, -R * 1.25], layer: 'front' };
  if (pose === 'point' && side === 'R') return { pts: [sh, [R * 1.15, -R * 2.25], [R * 1.75, -R * 2.6]], hand: [R * 1.75, -R * 2.6], layer: 'front', point: true };
  if (pose === 'point' && side === 'L') return { pts: [sh, [-R * 0.95, -R * 1.78], [-R * 0.42, -R * 1.9]], hand: [-R * 0.42, -R * 1.9], layer: 'front' };
  if (pose === 'shock') return { pts: [sh, [s * R * 1.25, -R * 2.4], [s * R * 1.12, -R * 3.05]], hand: [s * R * 1.12, -R * 3.05], layer: 'front', open: true };
  if (pose === 'wow' && side === 'L') return { pts: [sh, [-R * 1.1, -R * 1.75], [-R * 1.38, -R * 2.2]], hand: [-R * 1.38, -R * 2.2], layer: 'front', open: true };
  if (pose === 'wow' && side === 'R') return { pts: [sh, [R * 1.1, -R * 1.75], [R * 1.38, -R * 2.2]], hand: [R * 1.38, -R * 2.2], layer: 'front', open: true };
  return { pts: [sh, [s * R * 0.98, -R * 1.62], [s * R * 1.02, -R * 1.15]], hand: [s * R * 1.02, -R * 1.15], layer: 'front' };
}

function drawArms(ctx, S, R, pose, L, light, o, layer) {
  for (const side of ['L', 'R']) {
    const a = armPts(L, R, pose, side);
    if (layer === 'top' && pose === 'phone' && side === 'R') { drawPhone(ctx, R, a.hand, light); continue; }
    if (layer !== 'front') continue;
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
      const ang = Math.atan2(a.hand[1] - a.pts[1][1], a.hand[0] - a.pts[1][0]);
      stroke(ctx, [[hx, hy], [hx + Math.cos(ang) * R * 0.22, hy + Math.sin(ang) * R * 0.22]], { w: R * 0.05, taper: [0.05, 0.4] });
    }
    fill(ctx, ellipsePts(hx, hy, R * 0.085, R * 0.085, 20), INK);
    fill(ctx, ellipsePts(hx - R * 0.025, hy - R * 0.03, R * 0.022, R * 0.018, 10), 'rgba(255,255,255,0.3)');
  }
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

function drawHead(ctx, S, who, R, hc, E, blink, look, light, rim) {
  const [cx, cy] = hc;
  const head = ellipsePts(cx, cy, R, R * 0.97, 96, 0, 0.012, who === 'sticky' ? 2 : 6);
  fill(ctx, head, S.head);
  // subtle flat shade + soft falloff (not a sphere)
  crescent(ctx, head, light[0] * R * 0.16, light[1] * R * 0.16, S.headShade, 1);
  if (rim) crescent(ctx, head, -rim.side[0] * R * 0.06, -rim.side[1] * R * 0.06, rim.color, rim.alpha * 0.9);
  // blush
  for (const s of [-1, 1]) {
    const g = ctx.createRadialGradient(cx + s * R * 0.58, cy + R * 0.33, 0, cx + s * R * 0.58, cy + R * 0.33, R * 0.2);
    g.addColorStop(0, S.blush + 'AA'); g.addColorStop(1, S.blush + '00');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx + s * R * 0.58, cy + R * 0.33, R * 0.22, R * 0.14, 0, 0, 7); ctx.fill();
  }
  // outline: thick brush, heavier on shadow side
  stroke(ctx, head, { w: R * 0.095, closed: true, raw: true, shadowDir: [-light[0], -light[1]], shadowGain: 0.8, seed: 17, jit: 0.22 });
  if (who === 'babbage') drawSideburns(ctx, S, R, hc, light);
  drawFace(ctx, S, R, hc, E, blink, look);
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
        fill(ctx, [[ex - rx * 1.3, eyeY - ry * 1.5], [ex + rx * 1.3, eyeY - ry * 1.5], [ex + rx * 1.3, ly + s * ry * 0.06], [ex - rx * 1.3, ly - s * ry * 0.06]], S.head);
      }
    }
    ctx.restore();
    stroke(ctx, eye, { w: R * 0.045, closed: true, raw: true, shadowDir: [0, 1], shadowGain: -0.6, seed: 70 + s });
    if (E.lids) {
      const lid = E.lids[s < 0 ? 0 : 1];
      if (lid > 0) { const ly = eyeY - ry + ry * 2 * lid; stroke(ctx, [[ex - rx * 1.05, ly - s * ry * 0.06 + ry * 0.12], [ex, ly], [ex + rx * 1.05, ly + s * ry * 0.06 + ry * 0.12]], { w: R * 0.07, taper: [0.15, 0.15] }); }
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
  drawMouth(ctx, S, R, cx + fx * 0.7, cy + R * 0.45 + fy * 0.5, E.mouth);
  if (E.sweat && E.sweatScale > 0.01) drawSweat(ctx, R * E.sweatScale, cx + R * 0.88, cy - R * 0.5 + R * 0.06 * (E.sweatScale - 1), E.sweat);
}

function mouthFill(ctx, R, pts, tongueY) {
  fill(ctx, pts, '#4A1C16');
  ctx.save(); path(ctx, pts); ctx.clip();
  fill(ctx, ellipsePts(pts[0][0] * 0.0 + (pts.reduce((a, p) => a + p[0], 0) / pts.length), tongueY, R * 0.2, R * 0.12, 24), '#E8745E');
  ctx.restore();
}

function drawMouth(ctx, S, R, mx, my, kind) {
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
  if (kind === 'wow') pts = smooth([[mx - R * 0.22, my], [mx, my - R * 0.03], [mx + R * 0.22, my], [mx + R * 0.14, my + R * 0.28], [mx, my + R * 0.33], [mx - R * 0.14, my + R * 0.28]], true, 8);
  mouthFill(ctx, R, pts, my + R * (kind === 'O' ? 0.3 : 0.3));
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
