// Batch 3 smoothness helpers (additive). Eased drift camera, bob/breathe wrappers, fixed-direction slides.
import { lerp, clamp } from '../ep/core.js';
export const eio = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
// slow constant drift: 4 keys across a long duration so the camera never settles (dir alternates per shot)
export const drift = (i = 0, z0 = 1.0, z1 = 1.1, d = 360) => { const s = i % 2 ? -1 : 1, x = 540 + s * 26, y = 960; return [[0, 540 - s * 26, y + 10, z0], [d * 0.5, 540, y - 6, lerp(z0, z1, 0.55)], [d, x, y - 24, z1]]; };
export const punch2 = (z = 1.16) => [[0, 540, 960, z], [20, 540, 956, 1.03], [360, 540, 930, 1.12]];
// secondary motion wrappers
export function bob(ctx, e, fn, amp = 8, rate = 0.1, ph = 0, rot = 0.012) { ctx.save(); ctx.translate(0, Math.sin(e * rate + ph) * amp); ctx.rotate(Math.sin(e * rate * 0.7 + ph) * rot); fn(); ctx.restore(); }
export function breathe(ctx, e, x, y, fn, amp = 0.018, rate = 0.12, ph = 0) { const k = Math.sin(e * rate + ph); ctx.save(); ctx.translate(x, y); ctx.scale(1 - k * amp * 0.5, 1 + k * amp); ctx.translate(-x, -y); fn(); ctx.restore(); }
// eased slide: returns value from a to b over [at, at+d] with in-out ease
export const slide = (e, at, d, a, b) => lerp(a, b, eio((e - at) / d));
