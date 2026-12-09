// Sticky Concept v4: hand-drawn ink + paint toolkit for HTML canvas.
export const INK = '#2C2118';

export function rng(seed = 1) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// Catmull-Rom smoothing
export function smooth(pts, closed = false, seg = 8) {
  const out = [];
  const n = pts.length;
  const get = (i) => closed ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)];
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let j = 0; j < seg; j++) {
      const t = j / seg, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}

export function ellipsePts(cx, cy, rx, ry, n = 64, rot = 0, wob = 0, seed = 1) {
  const r = rng(seed); const ph = [r() * 6.28, r() * 6.28, r() * 6.28];
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + wob * (Math.sin(a * 2 + ph[0]) * 0.5 + Math.sin(a * 3 + ph[1]) * 0.3 + Math.sin(a * 5 + ph[2]) * 0.2);
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return pts;
}

// polygon with rounded corners (r can be number or array)
export function roundedPoly(pts, r, steps = 6) {
  const out = []; const n = pts.length;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    const rr = Array.isArray(r) ? r[i] : r;
    const d1 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), d2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const k1 = Math.min(rr, d1 / 2) / d1, k2 = Math.min(rr, d2 / 2) / d2;
    const a = [p1[0] + (p0[0] - p1[0]) * k1, p1[1] + (p0[1] - p1[1]) * k1];
    const b = [p1[0] + (p2[0] - p1[0]) * k2, p1[1] + (p2[1] - p1[1]) * k2];
    for (let j = 0; j <= steps; j++) {
      const t = j / steps, u = 1 - t;
      out.push([u * u * a[0] + 2 * u * t * p1[0] + t * t * b[0], u * u * a[1] + 2 * u * t * p1[1] + t * t * b[1]]);
    }
  }
  return out;
}
export const rrect = (x, y, w, h, r) => roundedPoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], r);

export function jitter(pts, amt, seed = 1) {
  const r = rng(seed);
  return pts.map(([x, y], i) => [x + Math.sin(i * 0.7 + seed) * amt + (r() - 0.5) * amt * 0.3, y + Math.cos(i * 0.9 + seed * 1.3) * amt + (r() - 0.5) * amt * 0.3]);
}

export function path(ctx, pts, closed = true) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  if (closed) ctx.closePath();
}
export function fill(ctx, pts, style) { path(ctx, pts); ctx.fillStyle = style; ctx.fill(); }

function centroid(pts) { let x = 0, y = 0; for (const p of pts) { x += p[0]; y += p[1]; } return [x / pts.length, y / pts.length]; }

// Variable-width brush stroke. pts are raw control points (smoothed here unless opts.raw).
export function stroke(ctx, pts0, o = {}) {
  const { w = 6, color = INK, taper = [0.22, 0.22], minW = 0.18, seed = 3, jit = 0.18, closed = false,
    shadowDir = null, shadowGain = 0.7, raw = false, alpha = 1, seg = 8 } = o;
  const pts = raw ? pts0 : smooth(pts0, closed, seg);
  const n = pts.length; if (n < 2) return;
  const len = [0];
  for (let i = 1; i < n; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = len[n - 1] || 1;
  const c = closed ? centroid(pts) : null;
  const left = [], right = [], widths = [];
  for (let i = 0; i < n; i++) {
    const a = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
    const nx = -ty, ny = tx;
    const t = len[i] / L;
    let prof = 1;
    if (!closed) {
      const e1 = clamp(t / taper[0], 0, 1), e2 = clamp((1 - t) / taper[1], 0, 1);
      prof = Math.min(Math.sin(e1 * Math.PI / 2), Math.sin(e2 * Math.PI / 2));
      prof = minW + (1 - minW) * prof;
    }
    const s = len[i];
    let noise = 1 + jit * (Math.sin(s * 0.045 + seed) * 0.55 + Math.sin(s * 0.11 + seed * 2.3) * 0.3 + Math.sin(s * 0.27 + seed * 0.7) * 0.15);
    let wk = 1;
    if (shadowDir) {
      let dx, dy;
      if (c) { dx = pts[i][0] - c[0]; dy = pts[i][1] - c[1]; const dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl; }
      else { dx = nx; dy = ny; }
      wk = (1 - shadowGain * 0.5) + shadowGain * Math.max(0, dx * shadowDir[0] + dy * shadowDir[1]);
    }
    const wi = w * prof * noise * wk;
    widths.push(wi);
    left.push([pts[i][0] + nx * wi / 2, pts[i][1] + ny * wi / 2]);
    right.push([pts[i][0] - nx * wi / 2, pts[i][1] - ny * wi / 2]);
  }
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  if (closed) {
    ctx.moveTo(left[0][0], left[0][1]); for (const p of left) ctx.lineTo(p[0], p[1]); ctx.closePath();
    ctx.moveTo(right[n - 1][0], right[n - 1][1]); for (let i = n - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]); ctx.closePath();
    ctx.fill('nonzero');
  } else {
    ctx.moveTo(left[0][0], left[0][1]);
    for (const p of left) ctx.lineTo(p[0], p[1]);
    for (let i = n - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(pts[0][0], pts[0][1], widths[0] / 2, 0, 7); ctx.arc(pts[n - 1][0], pts[n - 1][1], widths[n - 1] / 2, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// Band inside shape on the side opposite to (dx,dy): crescent shadow / rim light.
export function crescent(ctx, pts, dx, dy, style, alpha = 1, blur = 0) {
  ctx.save();
  path(ctx, pts); ctx.clip();
  ctx.globalAlpha *= alpha;
  if (blur) ctx.filter = `blur(${blur}px)`;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts) ctx.lineTo(p[0], p[1]); ctx.closePath();
  ctx.moveTo(pts[0][0] + dx, pts[0][1] + dy); for (const p of pts) ctx.lineTo(p[0] + dx, p[1] + dy); ctx.closePath();
  ctx.fillStyle = style; ctx.fill('evenodd');
  ctx.restore();
}

// fill with cel shadow + optional soft gradient + highlight, then ink outline
export function shape(ctx, pts, o) {
  const { base, shade, shadeOff = [0, 0], soft = null, hl = null, hlOff = [0, 0], line = 6, lightFrom = [-0.6, -0.8], ink = INK, noLine = false, seed = 1, dry = null, lineAlpha = 1 } = o;
  fill(ctx, pts, base);
  if (dry) dryBrush(ctx, pts, dry);
  if (soft) { ctx.save(); path(ctx, pts); ctx.clip(); soft(ctx); ctx.restore(); }
  if (shade) crescent(ctx, pts, shadeOff[0], shadeOff[1], shade);
  if (hl) crescent(ctx, pts, hlOff[0], hlOff[1], hl, 0.9);
  if (!noLine) stroke(ctx, pts, { w: line, closed: true, raw: true, color: ink, shadowDir: [-lightFrom[0], -lightFrom[1]], shadowGain: 0.9, seed, alpha: lineAlpha });
}

// dry-brush texture strokes clipped to a shape
export function dryBrush(ctx, pts, { color = '#000', alpha = 0.06, angle = 0.3, len = 60, width = 3, density = 0.0012, seed = 7 }) {
  const r = rng(seed);
  let minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
  for (const [x, y] of pts) { minx = Math.min(minx, x); miny = Math.min(miny, y); maxx = Math.max(maxx, x); maxy = Math.max(maxy, y); }
  const area = (maxx - minx) * (maxy - miny);
  const count = Math.min(4000, Math.floor(area * density));
  ctx.save(); path(ctx, pts); ctx.clip();
  ctx.strokeStyle = color; ctx.lineCap = 'round';
  const ca = Math.cos(angle), sa = Math.sin(angle);
  for (let i = 0; i < count; i++) {
    const x = lerp(minx, maxx, r()), y = lerp(miny, maxy, r()), l = len * (0.4 + r() * 0.8);
    ctx.globalAlpha = alpha * (0.4 + r() * 0.8);
    ctx.lineWidth = width * (0.5 + r());
    ctx.beginPath(); ctx.moveTo(x - ca * l / 2, y - sa * l / 2);
    ctx.quadraticCurveTo(x + (r() - 0.5) * 6, y + (r() - 0.5) * 6, x + ca * l / 2, y + sa * l / 2); ctx.stroke();
  }
  ctx.restore();
}

// hatch lines clipped to a shape
export function hatch(ctx, pts, { color = INK, alpha = 0.25, angle = -0.9, gap = 9, width = 1.6, seed = 5 }) {
  let minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
  for (const [x, y] of pts) { minx = Math.min(minx, x); miny = Math.min(miny, y); maxx = Math.max(maxx, x); maxy = Math.max(maxy, y); }
  const r = rng(seed);
  ctx.save(); path(ctx, pts); ctx.clip();
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.globalAlpha *= alpha;
  const cx = (minx + maxx) / 2, cy = (miny + maxy) / 2, R = Math.hypot(maxx - minx, maxy - miny) / 2 + 10;
  const ca = Math.cos(angle), sa = Math.sin(angle);
  for (let d = -R; d < R; d += gap) {
    ctx.lineWidth = width * (0.6 + r() * 0.8);
    const ox = cx - sa * d, oy = cy + ca * d;
    ctx.beginPath(); ctx.moveTo(ox - ca * R, oy - sa * R); ctx.lineTo(ox + ca * R, oy + sa * R); ctx.stroke();
  }
  ctx.restore();
}

export function glow(ctx, x, y, r, color, alpha = 1, op = 'lighter') {
  ctx.save(); ctx.globalCompositeOperation = op; ctx.globalAlpha *= alpha;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(0.35, color + '88'); g.addColorStop(1, color + '00');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
}

export function linGrad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [t, c] of stops) g.addColorStop(t, c);
  return g;
}

let _noise = null;
export function grain(ctx, w, h, amount = 0.09, scale = 1, ox = 0, oy = 0) {
  if (!_noise) {
    _noise = document.createElement('canvas'); _noise.width = 512; _noise.height = 512;
    const nc = _noise.getContext('2d'); const id = nc.createImageData(512, 512); const r = rng(99);
    for (let i = 0; i < id.data.length; i += 4) { const v = 128 + (r() - 0.5) * 255 * 0.9; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
    nc.putImageData(id, 0, 0);
  }
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = amount;
  const pat = ctx.createPattern(_noise, 'repeat'); ctx.fillStyle = pat;
  ctx.setTransform(scale, 0, 0, scale, -ox, -oy); ctx.fillRect(ox, oy, w / scale, h / scale); ctx.restore();
}

// painterly blotches (watercolour-like value variation)
export function blotches(ctx, x, y, w, h, { count = 60, color = '#000', alpha = 0.05, rmin = 40, rmax = 200, seed = 11, op = 'source-over' } = {}) {
  const r = rng(seed);
  ctx.save(); ctx.globalCompositeOperation = op;
  for (let i = 0; i < count; i++) {
    const cx = x + r() * w, cy = y + r() * h, rr = lerp(rmin, rmax, r());
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = alpha * (0.4 + r() * 0.8); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// projective map from unit square to quad [p(0,0), p(1,0), p(1,1), p(0,1)]
export function quadMap(q) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  let a, b, c, d, e, f, g, h;
  if (Math.abs(dx3) < 1e-9 && Math.abs(dy3) < 1e-9) { a = x1 - x0; b = x3 - x0; c = x0; d = y1 - y0; e = y3 - y0; f = y0; g = 0; h = 0; }
  else {
    const den = dx1 * dy2 - dx2 * dy1;
    g = (dx3 * dy2 - dx2 * dy3) / den; h = (dx1 * dy3 - dx3 * dy1) / den;
    a = x1 - x0 + g * x1; b = x3 - x0 + h * x3; c = x0; d = y1 - y0 + g * y1; e = y3 - y0 + h * y3; f = y0;
  }
  const m = (u, v) => { const w = g * u + h * v + 1; return [(a * u + b * v + c) / w, (d * u + e * v + f) / w]; };
  m.rect = (u0, v0, u1, v1) => [m(u0, v0), m(u1, v0), m(u1, v1), m(u0, v1)];
  return m;
}

export function catenary(x1, y1, x2, y2, sag, n = 24) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push([lerp(x1, x2, t), lerp(y1, y2, t) + sag * 4 * t * (1 - t)]); }
  return pts;
}

export function layer(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

export function vignette(ctx, w, h, strength = 0.55, color = '0,0,0') {
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.62);
  g.addColorStop(0, `rgba(${color},0)`); g.addColorStop(1, `rgba(${color},${strength})`);
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.restore();
}
