# Loudness master: gain + 4x-oversampled look-ahead true-peak limiter, iterated to hit -14 LUFS integrated / <= -1 dBTP.
# (ffmpeg loudnorm fell back to dynamic mode on this mix and landed at -15 LUFS, hence this.)
import numpy as np, subprocess, wave, re, sys
from scipy.signal import resample_poly
from scipy.ndimage import minimum_filter1d, uniform_filter1d
SR = 48000
def lufs(p):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = r[r.rindex('Summary'):]
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1))
def render(x, gdb, ceil_db, out):
    y = x * 10 ** (gdb / 20); ceil = 10 ** (ceil_db / 20)
    tp = np.abs(resample_poly(y, 4, 1)).reshape(-1, 4).max(1)[:len(y)]
    la = int(0.003 * SR); need = np.minimum(1, ceil / np.maximum(tp, 1e-9))
    g = minimum_filter1d(need, 2 * la + 1); g = minimum_filter1d(g, int(0.05 * SR)); g = uniform_filter1d(g, 2 * la + 1)
    g = np.minimum(g, minimum_filter1d(need, 2 * la + 1)); z = np.clip(y * g, -1, 1)
    s = np.repeat((z * 32767).astype(np.int16)[:, None], 2, 1)
    w = wave.open(out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(s.tobytes()); w.close()
    return float(20 * np.log10(g.min())), float(100 * np.mean(g < 0.999))
def master(src, out, target=-14.0, ceil_db=-1.3):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', src, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).astype(np.float64)
    I0, _ = lufs(src); g = target - 3.01 - I0   # mono -> dual-mono stereo adds ~3 dB
    for it in range(3):
        gr, pct = render(x, g, ceil_db, out); I, P = lufs(out)
        print(f'iter {it}: gain {g:+.2f} dB -> {I} LUFS, TP {P} dBFS, max GR {gr:.1f} dB on {pct:.1f}% of samples', flush=True)
        if abs(I - target) <= 0.15: break
        g += target - I
    return dict(I=I, TP=P, gain=g, maxGR=gr, pct=pct)
if __name__ == '__main__': print(master(sys.argv[1], sys.argv[2]))
