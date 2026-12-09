# Builds ep/data/sNN.js per scene: frame count, word timings (script spelling), caption chunks, Sticky mouth track.
import json, re, difflib, subprocess, numpy as np, math, sys, os
FPS = 24; LEAD = int(os.environ.get('LEAD', '2')); TAIL = int(os.environ.get('TAIL', '3'))
SD = os.environ['SD']; SLUG = os.environ['SLUG']; VO = f'{SD}/vo'; DATA = os.environ['DATA']; os.makedirs(DATA, exist_ok=True)
scenes = json.load(open(f'{VO}/scenes.json'))
def ntoks(t):
    t = t.lower().replace('-', ' ').replace('’', "'")
    return [x for x in re.sub(r"[^a-z0-9' ]", ' ', t).replace("'", '').split() if x]
out_index = []
for s in scenes:
    sid = s['id']

    base = f"{VO}/{sid}-{s['name']}"
    W = json.load(open(base + '-words.json'))
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', base + '.t.wav', '-ac', '1', '-ar', '24000', '-f', 'f32le', '-'], capture_output=True).stdout
    au = np.frombuffer(raw, np.float32); dur = len(au) / 24000
    N = LEAD + math.ceil(dur * FPS) + TAIL
    # display tokens
    disp = [d for d in s['text'].split() if ntoks(d)]
    ref, rmap = [], []
    for i, d in enumerate(disp):
        for t in ntoks(d): ref.append(t); rmap.append(i)
    hyp, ht = [], []
    for w in W:
        ts = ntoks(w['w']) or ['_']
        for k, t in enumerate(ts):
            a = w['s'] + (w['e'] - w['s']) * k / len(ts); b = w['s'] + (w['e'] - w['s']) * (k + 1) / len(ts)
            hyp.append(t); ht.append((a, b))
    rt = [None] * len(ref)
    sm = difflib.SequenceMatcher(None, ref, hyp, autojunk=False)
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == 'equal':
            for k in range(i2 - i1): rt[i1 + k] = ht[j1 + k]
        elif op == 'replace':
            a, b = ht[j1][0], ht[j2 - 1][1]
            for k in range(i2 - i1): rt[i1 + k] = (a + (b - a) * k / (i2 - i1), a + (b - a) * (k + 1) / (i2 - i1))
    # fill deletes by interpolation
    for i in range(len(rt)):
        if rt[i] is None:
            p = next((rt[j][1] for j in range(i - 1, -1, -1) if rt[j]), 0)
            n = next((rt[j][0] for j in range(i + 1, len(rt)) if rt[j]), p + 0.3)
            rt[i] = (p, max(p + 0.05, n))
    words = []
    for i, d in enumerate(disp):
        ts = [rt[k] for k in range(len(ref)) if rmap[k] == i]
        words.append({'t': d, 'f0': LEAD + round(min(a for a, b in ts) * FPS), 'f1': LEAD + round(max(b for a, b in ts) * FPS)})
    # caption chunks
    caps, cur = [], []
    def flush():
        global cur
        if cur: caps.append(cur)
        cur = []
    for i, w in enumerate(words):
        txt = w['t'].upper().replace('…', '...').replace('—', '')
        if cur and (len(cur) >= 4 or sum(len(x['text']) + 1 for x in cur) + len(txt) > 24): caps.append(cur); cur = []
        cur.append({'text': txt, 'f0': w['f0'], 'f1': w['f1'], 'i': i})
        if re.search(r"[.,?!:;…]$", w['t']): caps.append(cur); cur = []
    if cur: caps.append(cur)
    C = []
    for k, c in enumerate(caps):
        show = c[0]['f0'] - 2
        nxt = caps[k + 1][0]['f0'] - 2 if k + 1 < len(caps) else N
        hide = min(nxt, c[-1]['f1'] + 14)
        C.append({'show': show, 'hide': hide, 'words': c})
    # mouth track. closed / small / open only. 'wide' and 'O' gaped, and a null
    # between words left the expression mouth open. The renderer eases this and
    # draws it at MOUTH_SCALE (engine/vsrc/chars-kit.js).
    hop = 1000
    rms = np.array([np.sqrt(np.mean(au[i * hop:(i + 1) * hop] ** 2)) if i * hop < len(au) else 0 for i in range(N)])
    peak = np.percentile(rms[rms > 0], 95)
    fr = []
    for f in range(N):
        fi = f - LEAD; e = rms[fi] / peak if 0 <= fi < N else 0
        w = next((x for x in words if x['f0'] <= f <= x['f1']), None)
        if w is None or e < 0.18:
            m = 'closed'
        else:
            letters = re.sub('[^a-z]', '', w['t'].lower()) or 'a'
            p = (f - w['f0']) / max(1, w['f1'] - w['f0'] + 1)
            ch = letters[min(len(letters) - 1, int(p * len(letters)))]
            if ch in 'mbp': m = 'closed'
            elif e < 0.45: m = 'small'
            else: m = 'open'
        fr.append(m)
    def runs(a):
        o = []
        for x in a:
            if o and o[-1][0] == x: o[-1][1] += 1
            else: o.append([x, 1])
        return o
    r = runs(fr)
    # Hold a shape for at least 4 frames. Shorter runs fold into a neighbour.
    i = 0
    while i < len(r):
        m, n = r[i]
        if n < 4 and len(r) > 1:
            if i > 0:
                r[i - 1][1] += n
            else:
                r[1][1] += n
            del r[i]
            continue
        i += 1
    fr = [m for m, n in r for _ in range(n)]
    js = f"export const D = {json.dumps({'id': sid, 'N': N, 'LEAD': LEAD, 'dur': dur, 'words': words, 'caps': C, 'mouth': fr}, separators=(',', ':'))};\n"
    open(f'{DATA}/s{sid}.js', 'w').write(js)
    out_index.append((sid, N, round(dur, 2), len(C)))
print(out_index, sum(x[1] for x in out_index) / 24)
