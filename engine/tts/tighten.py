# Cap internal pauses (>MAXP s below -42 dBFS) to MAXP, trim lead/tail. vo/NN-x.wav -> vo/NN-x.t.wav (24 kHz mono)
import soundfile as sf, numpy as np, glob, sys, os
MAXP = float(sys.argv[1]) if len(sys.argv) > 1 else 0.36
tot0 = tot1 = 0
for p in sorted(glob.glob(os.environ['SD'] + '/vo/[0-9][0-9]-*[a-z].wav')):
    if p.endswith('.t.wav'): continue
    a, sr = sf.read(p); hop = int(sr * 0.01)
    e = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a), hop)]); quiet = 20 * np.log10(e + 1e-9) < -42
    keep = np.ones(len(e), bool); i = 0; mp = int(MAXP / 0.01)
    while i < len(e):
        if quiet[i]:
            j = i
            while j < len(e) and quiet[j]: j += 1
            lead, tail = i == 0, j == len(e)
            m = 4 if lead or tail else mp
            if j - i > m:
                cut0 = i + (0 if lead else (m // 2)); cut1 = j - (m if lead else (m - m // 2)) if not tail else j - 0
                if tail: cut0, cut1 = i + m, j
                keep[cut0:cut1] = False
            i = j
        else: i += 1
    mask = np.repeat(keep, hop)[:len(a)]; b = a[mask]
    # 5 ms fades at each splice to avoid clicks
    sf.write(p.replace('.wav', '.t.wav'), b, sr); tot0 += len(a) / sr; tot1 += len(b) / sr
    print(p.split('/')[-1], round(len(a) / sr, 1), '->', round(len(b) / sr, 1))
print('total', round(tot0, 1), '->', round(tot1, 1))
