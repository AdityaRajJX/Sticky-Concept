# faster-whisper word timings for each tightened VO take -> vo/NN-x-words.json ; prints a text diff vs the spoken script
import json, subprocess, numpy as np, difflib, re, os
from faster_whisper import WhisperModel
VO = os.environ['SD'] + '/vo'
def load16(p): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
m = WhisperModel('small.en', device='cpu', compute_type='float32', cpu_threads=8)
nt = lambda t: re.sub(r"[^a-z0-9 ]", ' ', t.lower().replace('-', ' ')).split()
for s in json.load(open(f'{VO}/scenes.json')):
    base = f"{VO}/{s['id']}-{s['name']}"
    segs, _ = m.transcribe(load16(base + '.t.wav'), word_timestamps=True, language='en', beam_size=5)
    W = [{'w': w.word.strip(), 's': round(w.start, 3), 'e': round(w.end, 3)} for sg in segs for w in sg.words]
    json.dump(W, open(base + '-words.json', 'w'))
    a, b = nt(s['tts']), nt(' '.join(w['w'] for w in W))
    diffs = [(' '.join(a[i1:i2]), ' '.join(b[j1:j2])) for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes() if op != 'equal']
    print(s['id'], len(W), 'diffs:', diffs, flush=True)
