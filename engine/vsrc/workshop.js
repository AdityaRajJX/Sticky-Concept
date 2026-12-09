// Frame 2: Babbage's workshop, London 1830s, with the Difference Engine.
import { INK, rng, lerp, stroke, shape, crescent, ellipsePts, fill, path, glow, linGrad, rrect, dryBrush, hatch, catenary, blotches, layer, smooth, roundedPoly, vignette, grain } from './ink.js';
import { drawCharacter } from './chars.js';

const W = 1920, H = 1080;
const VP = [980, 470];
const LIGHT = [-0.85, -0.5];
const BRASS = { base: '#D29A3A', shade: '#8A5A1A', hi: '#FFE09A' };

export function gearPts(cx, cy, r, teeth, sy = 1, rot = 0, depth = 0.16) {
  const pts = []; const n = teeth * 4;
  for (let i = 0; i < n; i++) {
    const a = rot + (i / n) * Math.PI * 2;
    const rr = (i % 4 === 0 || i % 4 === 1) ? r : r * (1 - depth);
    const aa = a + ((i % 4 === 1) ? -0.25 : (i % 4 === 2) ? 0.25 : 0) * (Math.PI * 2 / n);
    pts.push([cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr * sy]);
  }
  return pts;
}

export function gear(ctx, cx, cy, r, teeth, o = {}) {
  const { sy = 1, rot = 0, thick = 0, col = BRASS, spokes = 5, line = Math.max(2, r * 0.06) } = o;
  // thickness (side) for gears seen at an angle
  if (thick) {
    const side = gearPts(cx, cy + thick, r, teeth, sy, rot);
    fill(ctx, side, col.shade);
    stroke(ctx, side, { w: line, closed: true, raw: true });
  }
  const pts = gearPts(cx, cy, r, teeth, sy, rot);
  ctx.save();
  // body with spoke holes (evenodd)
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts) ctx.lineTo(p[0], p[1]); ctx.closePath();
  const holes = [];
  for (let k = 0; k < spokes; k++) {
    const a0 = rot + (k / spokes) * Math.PI * 2 + 0.18, a1 = rot + ((k + 1) / spokes) * Math.PI * 2 - 0.18;
    const h = [];
    for (let j = 0; j <= 8; j++) { const a = lerp(a0, a1, j / 8); h.push([cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66 * sy]); }
    for (let j = 8; j >= 0; j--) { const a = lerp(a0 + 0.12, a1 - 0.12, j / 8); h.push([cx + Math.cos(a) * r * 0.3, cy + Math.sin(a) * r * 0.3 * sy]); }
    holes.push(h);
    ctx.moveTo(h[0][0], h[0][1]); for (const p of h) ctx.lineTo(p[0], p[1]); ctx.closePath();
  }
  ctx.fillStyle = col.base; ctx.fill('evenodd');
  ctx.clip('evenodd');
  const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  g.addColorStop(0, 'rgba(255,240,190,0.55)'); g.addColorStop(0.45, 'rgba(255,240,190,0)'); g.addColorStop(1, 'rgba(70,35,5,0.55)');
  ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.restore();
  crescent(ctx, pts, LIGHT[0] * r * 0.08, LIGHT[1] * r * 0.08, col.shade, 0.8);
  stroke(ctx, pts, { w: line, closed: true, raw: true, shadowDir: [-LIGHT[0], -LIGHT[1]], shadowGain: 0.9 });
  for (const h of holes) stroke(ctx, h, { w: line * 0.7, closed: true, raw: true });
  // hub
  shape(ctx, ellipsePts(cx, cy, r * 0.17, r * 0.17 * sy, 24), { base: col.base, shade: col.shade, shadeOff: [LIGHT[0] * r * 0.05, LIGHT[1] * r * 0.05], line: line * 0.8, lightFrom: LIGHT });
  fill(ctx, ellipsePts(cx, cy, r * 0.06, r * 0.06 * sy, 12), INK);
  // specular glint
  stroke(ctx, [[cx - r * 0.75, cy - r * 0.45 * sy], [cx - r * 0.55, cy - r * 0.72 * sy]], { w: line * 0.8, color: 'rgba(255,248,220,0.9)', taper: [0.4, 0.4] });
}

// a stacked figure wheel: cylinder seen slightly from above
function figureWheel(ctx, cx, cy, rx, ry, th, digit, seed) {
  const body = [[cx - rx, cy], ...ellipsePts(cx, cy + th, rx, ry, 40).filter(([x, y]) => y >= cy + th - 0.01).sort((a, b) => a[0] - b[0]), [cx + rx, cy]];
  // side band
  const side = [];
  for (let i = 0; i <= 30; i++) { const a = Math.PI - (i / 30) * Math.PI; side.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * -ry * -1]); }
  const band = [];
  for (let i = 0; i <= 30; i++) { const a = Math.PI * (i / 30); band.push([cx - Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
  for (let i = 30; i >= 0; i--) { const a = Math.PI * (i / 30); band.push([cx - Math.cos(a) * rx, cy + th + Math.sin(a) * ry]); }
  fill(ctx, band, BRASS.base);
  ctx.save(); path(ctx, band); ctx.clip();
  ctx.fillStyle = linGrad(ctx, cx - rx, 0, cx + rx, 0, [[0, '#FFE6A8'], [0.25, '#E8B456'], [0.6, '#B07A28'], [1, '#5E3A10']]);
  ctx.fillRect(cx - rx, cy - ry, rx * 2, th + ry * 3);
  // engraved digits around the band
  ctx.font = `${th * 0.82}px Patrick`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let k = -2; k <= 2; k++) {
    const a = k * 0.62;
    const x = cx + Math.sin(a) * rx * 0.92;
    ctx.save(); ctx.translate(x, cy + th * 0.52 + Math.cos(a) * ry * 0.9); ctx.scale(Math.cos(a), 1);
    ctx.fillStyle = 'rgba(50,25,5,0.85)'; ctx.fillText(String((digit + k + 10) % 10), 0, 0); ctx.restore();
  }
  // cylinder top/bottom darkening
  ctx.fillStyle = linGrad(ctx, 0, cy, 0, cy + th + ry, [[0, 'rgba(60,30,0,0.35)'], [0.25, 'rgba(60,30,0,0)'], [0.8, 'rgba(60,30,0,0)'], [1, 'rgba(60,30,0,0.45)']]);
  ctx.fillRect(cx - rx, cy - ry, rx * 2, th + ry * 3);
  // knurl ticks
  ctx.strokeStyle = 'rgba(60,30,5,0.35)'; ctx.lineWidth = 1.2;
  for (let k = 0; k < 40; k++) { const a = (k / 40) * Math.PI; const x = cx - Math.cos(a) * rx; ctx.beginPath(); ctx.moveTo(x, cy + Math.sin(a) * ry + 1); ctx.lineTo(x, cy + Math.sin(a) * ry + th * 0.12); ctx.stroke(); }
  ctx.restore();
  stroke(ctx, band, { w: 4, closed: true, raw: true, shadowDir: [1, 0.3], shadowGain: 0.8, seed });
  // top face
  const top = ellipsePts(cx, cy, rx, ry, 48);
  shape(ctx, top, { base: '#E9B85A', shade: '#C08A30', shadeOff: [-rx * 0.15, 0], line: 3.5, lightFrom: LIGHT, seed: seed + 1 });
  fill(ctx, ellipsePts(cx, cy, rx * 0.2, ry * 0.2, 16), '#5A3A12');
}

function column(ctx, cx, top, bottom, n, rx, seed) {
  const r = rng(seed);
  const step = (bottom - top) / n;
  // axle
  stroke(ctx, [[cx, top - 30], [cx, bottom + 10]], { w: 14, color: '#6B6F78', taper: [0.01, 0.01], minW: 1 });
  for (let i = 0; i < n; i++) figureWheel(ctx, cx, top + i * step, rx, rx * 0.2, step * 0.62, Math.floor(r() * 10), seed * 10 + i);
}

function pillar(ctx, x, y0, y1, w) {
  const p = rrect(x - w / 2, y0, w, y1 - y0, w * 0.2);
  shape(ctx, p, { base: '#B98A3E', shade: '#6E4A18', shadeOff: [LIGHT[0] * w * 0.45, 0], line: 5, lightFrom: LIGHT,
    soft: (c) => { c.fillStyle = linGrad(c, x - w / 2, 0, x + w / 2, 0, [[0, 'rgba(255,240,200,0.0)'], [0.25, 'rgba(255,240,200,0.55)'], [0.4, 'rgba(255,240,200,0)']]); c.fillRect(x - w, y0, w * 2, y1 - y0); } });
  // fluting
  for (const k of [-0.2, 0.05, 0.3]) stroke(ctx, [[x + k * w, y0 + 30], [x + k * w, y1 - 30]], { w: 2, color: 'rgba(70,40,10,0.5)', raw: true, taper: [0.05, 0.05] });
  // capitals
  for (const yy of [y0, y1 - 22]) shape(ctx, rrect(x - w * 0.8, yy, w * 1.6, 22, 6), { base: '#C9963E', shade: '#7A5218', shadeOff: [0, -6], line: 4, lightFrom: LIGHT });
}

function plate(ctx, x0, x1, y, depth, th) {
  const top = [[x0 + depth, y - depth * 0.35], [x1 + depth * 0.2, y - depth * 0.35], [x1, y], [x0, y]];
  shape(ctx, top, { base: '#D8A64C', shade: '#A87628', shadeOff: [0, 6], line: 4, lightFrom: LIGHT });
  const front = [[x0, y], [x1, y], [x1, y + th], [x0, y + th]];
  shape(ctx, front, { base: '#B4813A', shade: '#6C4515', shadeOff: [LIGHT[0] * 30, 0], line: 5, lightFrom: LIGHT,
    soft: (c) => { c.fillStyle = linGrad(c, 0, y, 0, y + th, [[0, 'rgba(255,230,170,0.35)'], [1, 'rgba(60,30,0,0.3)']]); c.fillRect(x0, y, x1 - x0, th); } });
  for (let x = x0 + 30; x < x1 - 10; x += 60) fill(ctx, ellipsePts(x, y + th / 2, 5, 5, 10), '#5A3A12');
}

function engine(ctx) {
  const x0 = 1090, x1 = 1680;
  // soft contact shadow on floor
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.filter = 'blur(22px)';
  fill(ctx, [[x0 - 40, 900], [x1 + 160, 880], [x1 + 260, 960], [x0, 975]], 'rgba(60,30,10,0.6)'); ctx.restore();
  // wooden base table
  const tbl = [[x0 - 30, 790], [x1 + 30, 790], [x1 + 30, 840], [x0 - 30, 840]];
  for (const lx of [x0 - 5, x1 + 5]) shape(ctx, rrect(lx - 22, 830, 44, 120, 6), { base: '#5C3A22', shade: '#341F11', shadeOff: [-14, 0], line: 6, lightFrom: LIGHT });
  shape(ctx, tbl, { base: '#6E4528', shade: '#3E2414', shadeOff: [0, -14], line: 6, lightFrom: LIGHT, dry: { color: '#2a1408', alpha: 0.3, angle: 0, len: 90, width: 2, density: 0.02, seed: 4 } });
  // back pillars (dimmer)
  ctx.save(); ctx.globalAlpha = 1;
  pillar(ctx, x0 + 70, 230, 760, 30); pillar(ctx, x1 + 30, 230, 760, 30);
  ctx.restore();
  fill(ctx, [[x0 + 60, 270], [x1 + 80, 270], [x1 + 80, 760], [x0 + 60, 760]], 'rgba(60,35,20,0.25)');
  plate(ctx, x0, x1, 760, 70, 30);
  // three columns of figure wheels
  column(ctx, 1225, 330, 740, 6, 66, 3);
  column(ctx, 1385, 330, 740, 6, 66, 5);
  column(ctx, 1545, 330, 740, 6, 66, 9);
  // sector gears between columns
  for (const [gx, gy] of [[1305, 420], [1465, 520], [1305, 620], [1465, 700]]) gear(ctx, gx, gy, 30, 12, { sy: 0.35, rot: gx * 0.01 });
  // front pillars
  pillar(ctx, x0 + 15, 250, 765, 38); pillar(ctx, x1 - 15, 250, 765, 38);
  plate(ctx, x0 - 20, x1 + 20, 250, 70, 34);
  // crank on top
  stroke(ctx, [[1600, 215], [1600, 150], [1700, 120]], { w: 14, color: '#6B6F78', taper: [0.01, 0.01], minW: 1 });
  stroke(ctx, [[1600, 215], [1600, 150], [1700, 120]], { w: 20, color: INK, taper: [0.01, 0.01], minW: 1, alpha: 0.0 });
  shape(ctx, rrect(1690, 70, 28, 64, 12), { base: '#4A2E1C', shade: '#2A180C', shadeOff: [-8, 0], line: 5, lightFrom: LIGHT });
  gear(ctx, 1600, 215, 58, 16, { sy: 0.3, thick: 10, rot: 0.2 });
  // brass glints in the window light
  for (const [gx, gy] of [[1135, 320], [1135, 560], [1665, 400]]) glow(ctx, gx, gy, 40, '#FFF2C0', 0.5);
}

function windowAndLight(ctx) {
  // arched window in left wall
  const wx = 110, wy = 90, ww = 330, wh = 600;
  const frame = [...roundedPoly([[wx, wy + ww / 2], [wx, wy + wh], [wx + ww, wy + wh], [wx + ww, wy + ww / 2]], 4).slice(0, 0)];
  const arch = [];
  for (let i = 0; i <= 24; i++) { const a = Math.PI + (i / 24) * Math.PI; arch.push([wx + ww / 2 + Math.cos(a) * ww / 2, wy + ww / 2 + Math.sin(a) * ww / 2]); }
  const win = [...arch, [wx + ww, wy + wh], [wx, wy + wh]];
  // deep frame
  shape(ctx, win.map(([x, y]) => [x + (x - (wx + ww / 2)) * 0.12, y + (y < wy + wh ? -18 : 18)]), { base: '#6D4A2E', shade: '#3B2516', shadeOff: [20, 0], line: 7, lightFrom: LIGHT });
  // sky + london roofs
  ctx.save(); path(ctx, win); ctx.clip();
  ctx.fillStyle = linGrad(ctx, 0, wy, 0, wy + wh, [[0, '#FFF6DC'], [0.6, '#F7DDA6'], [1, '#E9C07A']]); ctx.fillRect(wx, wy, ww, wh);
  const roofs = [[wx, wy + 470], [wx + 40, wy + 430], [wx + 60, wy + 430], [wx + 60, wy + 380], [wx + 80, wy + 380], [wx + 80, wy + 440], [wx + 140, wy + 400], [wx + 200, wy + 450], [wx + 220, wy + 360], [wx + 236, wy + 360], [wx + 236, wy + 430], [wx + 300, wy + 410], [wx + ww, wy + 440], [wx + ww, wy + wh], [wx, wy + wh]];
  fill(ctx, roofs, 'rgba(190,140,100,0.55)');
  fill(ctx, roofs.map(([x, y]) => [x * 0.98 + 8, y + 50]), 'rgba(160,110,80,0.6)');
  glow(ctx, wx + 230, wy + 200, 220, '#FFFFFF', 0.7);
  ctx.restore();
  // mullions
  stroke(ctx, [[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], { w: 12, color: '#4A2E1C', raw: true, taper: [0.01, 0.01], minW: 1 });
  for (let k = 1; k < 4; k++) stroke(ctx, [[wx, wy + ww / 2 + k * 100], [wx + ww, wy + ww / 2 + k * 100]], { w: 10, color: '#4A2E1C', raw: true, taper: [0.01, 0.01], minW: 1 });
  stroke(ctx, [[wx, wy + ww / 2], [wx + ww, wy + ww / 2]], { w: 10, color: '#4A2E1C', raw: true, taper: [0.01, 0.01], minW: 1 });
  stroke(ctx, win, { w: 9, closed: true, raw: true });
  // sill
  shape(ctx, rrect(wx - 40, wy + wh + 10, ww + 80, 26, 6), { base: '#8A6040', shade: '#4E3420', shadeOff: [0, -8], line: 6, lightFrom: LIGHT });
  // a potted plant + inkwell on the sill
  shape(ctx, [[wx + 20, wy + wh - 50], [wx + 80, wy + wh - 50], [wx + 70, wy + wh + 10], [wx + 30, wy + wh + 10]], { base: '#B5603A', shade: '#7A3A20', shadeOff: [12, 0], line: 5, lightFrom: LIGHT });
  for (const [lx, ly, a] of [[-30, -70, -0.6], [10, -90, 0.1], [40, -65, 0.7], [-10, -60, -0.2]]) {
    const leaf = ellipsePts(wx + 50 + lx, wy + wh - 50 + ly, 16, 42, 24, a);
    shape(ctx, leaf, { base: '#5E8A4A', shade: '#36552A', shadeOff: [6, 0], line: 4, lightFrom: LIGHT });
  }
}

function lightShafts(ctx) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.filter = 'blur(18px)';
  const shafts = [[[160, 150], [440, 150], [1500, 1080], [700, 1080]], [[200, 420], [430, 420], [1100, 1080], [620, 1080]]];
  shafts.forEach((s, i) => {
    path(ctx, s); ctx.fillStyle = linGrad(ctx, 300, 150, 1100, 1080, [[0, `rgba(255,230,170,${i ? 0.18 : 0.22})`], [1, 'rgba(255,230,170,0)']]); ctx.fill();
  });
  ctx.restore();
  // sun patch on floor (window shape projected)
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.filter = 'blur(6px)';
  const patch = [[620, 860], [980, 860], [1320, 1040], [760, 1040]];
  path(ctx, patch); ctx.fillStyle = 'rgba(255,210,140,0.32)'; ctx.fill();
  ctx.strokeStyle = 'rgba(90,50,20,0.3)'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(800, 860); ctx.lineTo(1040, 1040); ctx.moveTo(660, 920); ctx.lineTo(1080, 920); ctx.moveTo(720, 980); ctx.lineTo(1200, 980);
  ctx.globalCompositeOperation = 'multiply'; ctx.stroke();
  ctx.restore();
}

function shelves(ctx) {
  const r = rng(21);
  for (const [sx, sy, sw] of [[560, 250, 330], [560, 420, 330]]) {
    // items
    let x = sx + 10;
    while (x < sx + sw - 40) {
      const kind = r();
      if (kind < 0.45) { // books
        const bw = 18 + r() * 14, bh = 70 + r() * 40; const cols = ['#7A2E22', '#2F4A5E', '#5E6B34', '#8A5A2A', '#4A2E4E'];
        shape(ctx, rrect(x, sy - bh, bw, bh, 3), { base: cols[Math.floor(r() * cols.length)], shade: 'rgba(0,0,0,0.35)', shadeOff: [-bw * 0.35, 0], line: 3.5, lightFrom: LIGHT });
        stroke(ctx, [[x + 3, sy - bh + 12], [x + bw - 3, sy - bh + 12]], { w: 2, color: '#D9B36A', raw: true, taper: [0.1, 0.1] });
        x += bw + 2;
      } else if (kind < 0.75) { // jar
        const jw = 40 + r() * 20, jh = 50 + r() * 30;
        const jar = rrect(x, sy - jh, jw, jh, 10);
        shape(ctx, jar, { base: 'rgba(170,200,190,0.55)', shade: 'rgba(60,90,80,0.4)', shadeOff: [-jw * 0.3, 0], line: 3.5, lightFrom: LIGHT });
        for (let k = 0; k < 4; k++) fill(ctx, ellipsePts(x + 10 + r() * (jw - 20), sy - 10 - r() * (jh - 25), 5, 5, 8), '#B98A3E');
        fill(ctx, rrect(x - 3, sy - jh - 10, jw + 6, 12, 3), '#5A3A22');
        stroke(ctx, [[x + 6, sy - jh + 8], [x + 6, sy - 10]], { w: 3, color: 'rgba(255,255,255,0.6)', taper: [0.3, 0.3] });
        x += jw + 10;
      } else { // small gear propped
        gear(ctx, x + 30, sy - 32, 30, 10, { rot: r() * 3 }); x += 70;
      }
    }
    shape(ctx, rrect(sx - 10, sy, sw + 20, 18, 3), { base: '#7A5034', shade: '#4E3020', shadeOff: [0, -6], line: 5, lightFrom: LIGHT });
    for (const bx of [sx + 20, sx + sw - 30]) stroke(ctx, [[bx, sy + 18], [bx + 12, sy + 45], [bx + 28, sy + 18]], { w: 5, raw: true, taper: [0.1, 0.1] });
  }
}

function blueprint(ctx, x, y, w, h, a, seed) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  const p = rrect(-w / 2, -h / 2, w, h, 4);
  ctx.save(); ctx.filter = 'blur(6px)'; fill(ctx, p.map(([px, py]) => [px + 8, py + 10]), 'rgba(40,20,10,0.35)'); ctx.restore();
  shape(ctx, p, { base: '#EAD9B5', shade: '#CBB48A', shadeOff: [-12, -12], line: 4, lightFrom: LIGHT, dry: { color: '#8a6a40', alpha: 0.12, angle: 0.4, len: 40, width: 2, density: 0.01, seed } });
  ctx.strokeStyle = 'rgba(90,60,40,0.75)'; ctx.lineWidth = 2;
  const r = rng(seed);
  for (let k = 0; k < 3; k++) { const cx = -w / 2 + 40 + r() * (w - 80), cy = -h / 2 + 40 + r() * (h - 80), rr = 15 + r() * 30; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, rr * 0.4, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx - rr * 1.3, cy); ctx.lineTo(cx + rr * 1.3, cy); ctx.moveTo(cx, cy - rr * 1.3); ctx.lineTo(cx, cy + rr * 1.3); ctx.stroke(); }
  ctx.font = '18px Patrick'; ctx.fillStyle = 'rgba(90,60,40,0.8)'; ctx.fillText('ENGINE  No. 1', -w / 2 + 14, h / 2 - 14);
  fill(ctx, ellipsePts(0, -h / 2 + 10, 6, 6, 10), '#8A2A1A');
  ctx.restore();
}

export function frame2(target, opts = {}) {
  const c = target || layer(W, H); const ctx = c.getContext('2d');
  // wall
  ctx.fillStyle = linGrad(ctx, 0, 0, W, 0, [[0, '#E3C08A'], [0.5, '#C99D63'], [1, '#8E6640']]); ctx.fillRect(0, 0, W, H);
  dryBrush(ctx, [[0, 0], [W, 0], [W, 720], [0, 720]], { color: '#7A5230', alpha: 0.08, angle: 1.3, len: 140, width: 8, density: 0.0015, seed: 3 });
  blotches(ctx, 0, 0, W, 720, { count: 70, color: '#6A4426', alpha: 0.08, rmin: 60, rmax: 260, seed: 8 });
  // ceiling beam
  shape(ctx, [[-20, -20], [W + 20, -20], [W + 20, 60], [-20, 40]], { base: '#5A3A22', shade: '#3A2414', shadeOff: [0, -14], line: 7, lightFrom: LIGHT });
  // wainscot
  const wain = [[-20, 560], [W + 20, 560], [W + 20, 722], [-20, 722]];
  shape(ctx, wain, { base: '#6E4528', shade: '#4A2C18', shadeOff: [0, 0], line: 6, lightFrom: LIGHT, dry: { color: '#2a1408', alpha: 0.25, angle: 1.57, len: 80, width: 3, density: 0.004, seed: 6 } });
  for (let x = 40; x < W; x += 200) shape(ctx, rrect(x, 590, 160, 105, 6), { base: '#76492A', shade: '#4A2C18', shadeOff: [-10, -8], line: 4, lightFrom: LIGHT });
  shape(ctx, [[-20, 548], [W + 20, 548], [W + 20, 568], [-20, 568]], { base: '#8A5A36', shade: '#5A3A22', shadeOff: [0, -6], line: 5, lightFrom: LIGHT });
  // floor boards in perspective
  const floor = [[-20, 720], [W + 20, 720], [W + 20, H + 20], [-20, H + 20]];
  fill(ctx, floor, linGrad(ctx, 0, 720, 0, H, [[0, '#8A5E3A'], [1, '#5C3A22']]));
  ctx.save(); path(ctx, floor); ctx.clip();
  for (let k = -30; k <= 30; k++) {
    const xb = VP[0] + k * 90;
    const a = [VP[0] + (xb - VP[0]) * ((720 - VP[1]) / (H + 400 - VP[1])), 720];
    stroke(ctx, [a, [xb, H + 400]], { w: 3, color: 'rgba(50,28,14,0.55)', raw: true, taper: [0.01, 0.01], minW: 1 });
  }
  dryBrush(ctx, floor, { color: '#3a200e', alpha: 0.15, angle: 0, len: 120, width: 3, density: 0.003, seed: 12 });
  ctx.restore();
  stroke(ctx, [[-20, 722], [W + 20, 722]], { w: 7, raw: true, taper: [0.01, 0.01], minW: 1 });
  windowAndLight(ctx);
  shelves(ctx);
  blueprint(ctx, 1030, 200, 200, 150, -0.05, 4);
  blueprint(ctx, 1790, 260, 170, 210, 0.06, 7);
  // workbench on the left behind sticky
  const bench = [[480, 760], [940, 760], [940, 790], [480, 790]];
  for (const lx of [500, 915]) shape(ctx, rrect(lx - 14, 780, 28, 150, 4), { base: '#5C3A22', shade: '#341F11', shadeOff: [-8, 0], line: 5, lightFrom: LIGHT });
  shape(ctx, [[470, 735], [950, 735], [960, 765], [460, 765]], { base: '#8A5A36', shade: '#5A3A22', shadeOff: [0, -10], line: 6, lightFrom: LIGHT });
  // haze: atmospheric perspective on the back wall
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,220,170,0.10)'; ctx.fillRect(0, 0, W, 760); ctx.restore();
  lightShafts(ctx);
  engine(ctx);
  // dust in light
  const r = rng(77);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 110; i++) { const t = r(); const x = lerp(250, 1200, t) + (r() - 0.5) * 300, y = lerp(200, 1000, t) + (r() - 0.5) * 200, s = 1 + r() * 3.5; ctx.globalAlpha = 0.3 + r() * 0.6; ctx.fillStyle = '#FFF4D8'; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); }
  ctx.restore();
  // Babbage (midground) pointing at the engine
  if (!opts.noBab) drawCharacter(ctx, 'babbage', { x: 945, y: 935, R: 108, expr: opts.babExpr || 'proud', pose: opts.babPose || 'point', blink: opts.babBlink || 0, look: opts.babLook || [0.6, -0.2], light: LIGHT, rim: { color: '#FFF0C8', side: [-1, -0.3], alpha: 0.85 }, shadow: { dx: 1.1, dy: 0.05, alpha: 0.45 } });
  // gears on the floor (unfinished parts)
  gear(ctx, 1280, 1010, 70, 18, { sy: 0.32, thick: 14, rot: 0.4 });
  gear(ctx, 1420, 1045, 44, 12, { sy: 0.32, thick: 10, rot: 0.9 });
  // Sticky in the foreground, amazed
  if (!opts.noSticky) drawCharacter(ctx, 'sticky', { x: 470, y: 1050, R: 150, expr: 'wow', pose: 'wow', look: [1, -0.4], light: LIGHT, rim: { color: '#FFF3D0', side: [-1, -0.2], alpha: 0.9 }, shadow: { dx: 1.2, dy: 0.05, alpha: 0.5 } });
  // foreground: blurred bench corner with gear, bottom right
  const fg = layer(W, H); const f = fg.getContext('2d');
  shape(f, [[1640, 1000], [W + 40, 940], [W + 40, H + 40], [1600, H + 40]], { base: '#3A2414', line: 8 });
  gear(f, 1790, 990, 90, 20, { sy: 0.35, thick: 18, rot: 0.2 });
  ctx.save(); ctx.filter = 'blur(8px)'; ctx.drawImage(fg, 0, 0); ctx.restore();
  // light falloff: deepen the right side and the corners
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = linGrad(ctx, 0, 0, W, 0, [[0, 'rgba(255,255,255,1)'], [0.55, 'rgba(235,220,210,1)'], [1, 'rgba(150,115,110,1)']]); ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = linGrad(ctx, 0, 0, 0, H, [[0, 'rgba(190,160,150,1)'], [0.3, 'rgba(255,255,255,1)'], [0.85, 'rgba(255,255,255,1)'], [1, 'rgba(170,140,130,1)']]); ctx.fillRect(0, 0, W, H);
  ctx.restore();
  // grade
  ctx.save(); ctx.globalCompositeOperation = 'soft-light';
  ctx.fillStyle = linGrad(ctx, 0, 0, W, H, [[0, 'rgba(255,220,160,0.4)'], [1, 'rgba(60,40,90,0.35)']]); ctx.fillRect(0, 0, W, H); ctx.restore();
  vignette(ctx, W, H, 0.5, '40,20,10');
  if (!opts.noGrain) grain(ctx, W, H, 0.12);
  return c;
}
