# Episode mixer: self-synthesised SFX + room tone + VO per scene, then a soft music bed for the whole episode.
# usage: python3 mix.py scene NN   |  python3 mix.py music total_seconds chapter_starts_json
import numpy as np, subprocess, wave, json, sys, glob, os
SR = 48000; FPS = 24; HERE = os.path.dirname(os.path.abspath(__file__)); EPD = os.environ['SD']; SLUG = os.environ['SLUG']; SC = os.environ.get('SC', 'scenes')
rng = np.random.default_rng(11); db = lambda d: 10 ** (d / 20)
def save(name, x):
    x = np.clip(x, -1, 1); w = wave.open(name, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()
def load(p):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)
def lp(x, k):  # crude moving-average lowpass
    return np.convolve(x, np.ones(k) / k, 'same')
def T(d): return np.arange(int(d * SR)) / SR
def norm(x): return x / (np.abs(x).max() + 1e-9)
def sweep(d, f0, f1):
    n = int(d * SR); x = rng.standard_normal(n); out = np.zeros(n); W = 2048; H = 512; win = np.hanning(W); fr = np.fft.rfftfreq(W, 1 / SR)
    for i in range(0, n - W, H):
        fc = f0 * (f1 / f0) ** (i / n); X = np.fft.rfft(x[i:i + W] * win)
        out[i:i + W] += np.fft.irfft(X * np.exp(-0.5 * (np.log(fr + 1) - np.log(fc)) ** 2 * 4)) * win
    return norm(out)
def lib():
    L = {}
    t = T(0.55); L['whoosh'] = sweep(0.55, 250, 3200) * np.sin(np.pi * t / 0.55) ** 2
    t = T(0.3); L['cut'] = sweep(0.3, 2500, 600) * np.sin(np.pi * t / 0.3) ** 2 * 0.7
    t = T(0.12); fr = 900 * np.exp(-t * 18) + 220; p = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 35); p[:60] += rng.standard_normal(60) * 0.4 * np.linspace(1, 0, 60); L['pop'] = norm(p)
    t = T(0.06); L['tick'] = np.sin(2 * np.pi * 1400 * t) * np.exp(-t * 90)
    t = T(0.05); L['click'] = norm(np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 160) + rng.standard_normal(len(t)) * np.exp(-t * 300) * 0.5)
    t = T(0.35); L['thud'] = norm(np.sin(2 * np.pi * (55 + 60 * np.exp(-t * 30)) * t) * np.exp(-t * 14) + lp(rng.standard_normal(len(t)), 40) * np.exp(-t * 40) * 2)
    t = T(0.3); L['stamp'] = norm(L['thud'][:len(t)] * 0.8 + rng.standard_normal(len(t)) * np.exp(-t * 60) * 0.5)
    t = T(1.2); L['ding'] = norm(sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in [(1318, 1, 3.5), (2637, 0.35, 6), (3951, 0.15, 9), (1975, 0.2, 5)]) * (1 - np.exp(-t * 400)))
    t = T(0.25); L['scratch'] = norm(sweep(0.25, 1800, 900) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 22 * t))) * np.exp(-t * 4))
    t = T(0.4); L['page'] = norm(sweep(0.4, 1200, 5000) * np.sin(np.pi * t / 0.4) * (0.6 + 0.4 * rng.random(len(t))))
    t = T(0.3); L['paper'] = norm(sweep(0.3, 3000, 1500) * np.sin(np.pi * t / 0.3) ** 1.5)
    t = T(1.6); b = lp(rng.standard_normal(len(t)), 90) * np.exp(-t * 3) * 3 + np.sin(2 * np.pi * (40 + 40 * np.exp(-t * 8)) * t) * np.exp(-t * 2.5); L['boom'] = norm(b)
    t = T(1.4); L['hum'] = norm((np.sin(2 * np.pi * 60 * t) + 0.5 * np.sin(2 * np.pi * 120 * t) + 0.2 * np.sin(2 * np.pi * 180 * t)) * np.minimum(1, t / 0.25) * np.minimum(1, (1.4 - t) / 0.6))
    t = T(0.6); L['clunk'] = norm(sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in [(320, 0.6, 9), (787, 0.35, 12), (1290, 0.2, 16)]) + 0.8 * np.sin(2 * np.pi * 70 * t) * np.exp(-t * 22))
    t = T(0.5); L['flash'] = norm(np.sin(2 * np.pi * (3000 + 2000 * t) * t) * np.exp(-t * 20) * 0.4 + sweep(0.5, 6000, 2000) * np.exp(-t * 7))
    t = T(0.8); L['creak'] = norm(np.sign(np.sin(2 * np.pi * np.cumsum(90 + 30 * np.sin(2 * np.pi * 2 * t)) / SR)) * lp(rng.random(len(t)), 30) * np.sin(np.pi * t / 0.8))
    L['clank'] = L['clunk']
    for k in L: L[k] = lp(L[k], 2) * 0.9
    return L
BASE = {'tick': -30, 'pop': -22, 'whoosh': -21, 'cut': -26, 'stamp': -18, 'thud': -18, 'ding': -24, 'scratch': -26, 'page': -24, 'paper': -26, 'click': -26, 'boom': -18, 'hum': -28, 'clunk': -20, 'flash': -22, 'creak': -26, 'clank': -20}
ROOM = {'03': 'room', '04': 'room', '05': 'room', '06': 'hum', '07': 'hum', '08': 'hum', '09': 'hum', '10': 'hum', '11': 'room', '12': 'room', '02': 'room'}
def scene(sid):
    import re
    js = open(f"{os.environ['DATA']}/s{sid}.js").read(); D = json.loads(js[js.index('{'):js.rindex('}') + 1])
    n = int(D['N'] / FPS * SR); mix = np.zeros(n); L = lib()
    ev = json.load(open(f'{EPD}/{SC}/s{sid}.events.json'))
    last = {}
    for e in ev:
        ty = e['type']
        if ty not in L: print('unknown sfx', ty); continue
        if e['f'] - last.get(ty, -99) < 3: continue  # no machine-gun repeats
        last[ty] = e['f']; x = L[ty]; g = BASE[ty] + (e.get('gain') or 0) * 0 + (0 if not e.get('gain') else 0)
        g = BASE[ty] if not e.get('gain') else max(BASE[ty] - 6, min(BASE[ty] + 6, e['gain']))
        at = e['f'] / FPS - (0.25 if ty == 'whoosh' else 0)
        i = max(0, int(at * SR)); j = min(n, i + len(x)); mix[i:j] += x[:j - i] * db(g)
    t = np.arange(n) / SR
    brown = np.cumsum(rng.standard_normal(n)); brown -= lp(brown, 4800); brown = norm(brown)
    if ROOM.get(sid, 'room') == 'hum':
        bed = norm(0.4 * np.sin(2 * np.pi * 60 * t) + 0.2 * np.sin(2 * np.pi * 120 * t) + 0.6 * brown) * db(-40)
    else:
        bed = norm(lp(rng.standard_normal(n), 64)) * db(-44)
    fade = np.minimum(1, np.minimum(t / 0.3, (n / SR - t) / 0.3)); mix += bed * fade
    vo = load(glob.glob(f'{EPD}/vo/{sid}-*.t.wav')[0]); vo = vo / np.sqrt(np.mean(vo[np.abs(vo) > 0.02] ** 2)) * db(-16)
    i = int(D['LEAD'] / FPS * SR); j = min(n, i + len(vo)); mix[i:j] += vo[:j - i]
    mix *= db(-8); out = f'{EPD}/{SC}/s{sid}-mix.wav'; save(out, mix); print(sid, 'mix', n / SR, 'peak', round(20 * np.log10(np.abs(mix).max()), 1))
def music(total, starts):
    # soft warm bed: slow pad chords + plucked arpeggio (Karplus-Strong), ~92 bpm, -30 dB under VO
    n = int(total * SR); out = np.zeros(n); bpm = 92; beat = 60 / bpm
    prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    def pluck(f, d):
        N = int(SR / f); buf = rng.uniform(-1, 1, N); L = int(d * SR); y = np.zeros(L)
        for k in range(L):
            y[k] = buf[k % N]; buf[k % N] = 0.5 * (buf[k % N] + buf[(k + 1) % N]) * 0.996
        return y * np.exp(-np.arange(L) / SR * 2.2)
    cache = {}
    bar = 4 * beat; nb = int(total / bar) + 1
    for b in range(nb):
        ch = prog[b % 4]; t0 = b * bar; i0 = int(t0 * SR)
        if i0 >= n: break
        L = int(bar * 1.3 * SR); tt = np.arange(L) / SR
        pad = sum(np.sin(2 * np.pi * hz(m) * tt) + 0.3 * np.sin(2 * np.pi * hz(m) * 2.003 * tt) for m in ch) / 3
        env = np.minimum(1, tt / 0.8) * np.minimum(1, np.maximum(0, (bar * 1.3 - tt) / 0.9)); pad *= env * 0.35
        bass = np.sin(2 * np.pi * hz(ch[0] - 12) * tt) * np.exp(-tt * 1.2) * 0.5
        seg = pad + bass; j = min(n, i0 + L); out[i0:j] += seg[:j - i0]
        pat = [0, 1, 2, 1, 0, 2, 1, 2]
        for s, idx in enumerate(pat):
            m = ch[idx] + 12; key = m
            if key not in cache: cache[key] = pluck(hz(m), 1.2)
            x = cache[key]; i = int((t0 + s * beat / 2) * SR)
            if i >= n: continue
            j = min(n, i + len(x)); out[i:j] += x[:j - i] * 0.22
    out = lp(out, 3); out = norm(out)
    t = np.arange(n) / SR; g = np.full(n, db(-40))
    for s in starts:  # gentle swell into each chapter cut (VO pauses there)
        g += db(-32) * np.exp(-0.5 * ((t - s + 0.2) / 0.5) ** 2)
    g *= np.minimum(1, np.minimum(t / 2.0, (total - t) / 3.0))
    save(f'{EPD}/{SC}/music.wav', out * g); print('music', total)
if __name__ == '__main__':
    if sys.argv[1] == 'scene': scene(sys.argv[2])
    else: music(float(sys.argv[2]), json.loads(sys.argv[3]))
