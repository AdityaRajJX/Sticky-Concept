// Episode entry points for render.mjs. Scene id prefix picks the project module:
//   "sh-<slug>-NN" -> ../sh/<slug>/p.js         b<NN>(D)   (vertical story Shorts)
//   "sb-<slug>-NN" -> ../sb/<slug>/scenes.js    b<NN>(D)   (16:9 long-form explainers)
import { setRes, EV } from './core.js';
import './cast.js';
let cur = null, curId = null;
export async function epSetup(id, w = 1080) {
  setRes(w);
  const m = /^(sh|sb)-(.+)-(\d\d)$/.exec(id);
  if (!m) throw new Error(`bad scene id "${id}" (expected sh-<slug>-NN or sb-<slug>-NN)`);
  const [, kind, slug, nn] = m;
  const file = kind === 'sh' ? 'p.js' : 'scenes.js';
  const { D } = await import(`../${kind}/${slug}/data/s${nn}.js`);
  const U = await import(`../${kind}/${slug}/${file}`);
  if (typeof U['b' + nn] !== 'function') throw new Error(`no export b${nn} in ${kind}/${slug}/${file}`);
  cur = U['b' + nn](D); curId = id; return cur.N;
}
export function epFrame(f) { try { return cur.frame(f).toDataURL('image/png'); } catch (e) { console.log('ERR@' + f + ' ' + e.stack.split('\n').slice(0, 4).join(' | ')); throw e; } }
export function epEvents() { return JSON.stringify(EV); }
export async function epStill(id, w, f) { if (curId !== id) await epSetup(id, w); return epFrame(f); }
