# Generate each scene's VO once with Kokoro (cached: skips scenes whose wav exists and whose text hash matches)
import json, sys, hashlib, os, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
def env_speed():
    # project.env and scripts/sticky.sh set TTS_SPEED. SPEED is the older name.
    for key in ('TTS_SPEED', 'SPEED'):
        raw = os.environ.get(key)
        if raw is not None and str(raw).strip() != '':
            return float(raw)
    return 1.0
VOICE = os.environ.get('VOICE', 'am_adam'); SPEED = env_speed(); LANG = 'en-us' if VOICE[0] == 'a' else 'en-gb'
SD = os.environ['SD']; VO = f'{SD}/vo'
# Kokoro model files: set KOKORO_DIR, default <repo>/models (see scripts/download_models.sh)
HERE = os.path.dirname(os.path.abspath(__file__))
KM = os.environ.get('KOKORO_DIR') or os.path.join(HERE, '..', '..', 'models')
k = Kokoro(os.path.join(KM, 'kokoro-v1.0.onnx'), os.path.join(KM, 'voices-v1.0.bin'))
only = sys.argv[1:]
for s in json.load(open(f'{VO}/scenes.json')):
    if only and s['id'] not in only: continue
    base = f"{VO}/{s['id']}-{s['name']}"; h = hashlib.md5((VOICE + str(SPEED) + s['tts']).encode()).hexdigest()
    if os.path.exists(base + '.wav') and os.path.exists(base + '.hash') and open(base + '.hash').read() == h: continue
    a, sr = k.create(s['tts'], voice=VOICE, speed=SPEED, lang=LANG)
    sf.write(base + '.wav', a, sr); open(base + '.hash', 'w').write(h); print(s['id'], round(len(a) / sr, 1), flush=True)
