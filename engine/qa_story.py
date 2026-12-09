# Story QA: ffprobe, 5 frame PNGs + contact sheet, caption check frames, A/V sync via whisper on the final mix.
# usage: python3 qa_story.py NN-slug [speed]
import json, subprocess, sys, os, re, glob, difflib, numpy as np
from PIL import Image
# env: SD = project dir, SLUG, DATA = scene data dir, TAG = vertical|horizontal (set by scripts/sticky.sh)
SD = os.environ['SD']; SLUG = os.environ['SLUG']; SP = float(sys.argv[1]) if len(sys.argv) > 1 else float(os.environ.get('POST_SPEED', '1.0'))
V = f"{SD}/{SLUG}-{os.environ.get('TAG', 'vertical')}-full.mp4"; Q = f'{SD}/qa'; os.makedirs(f'{Q}/frames5', exist_ok=True)
rep = {}
pr = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', V], capture_output=True, text=True).stdout)
vs = [s for s in pr['streams'] if s['codec_type'] == 'video'][0]; as_ = [s for s in pr['streams'] if s['codec_type'] == 'audio'][0]
rep['probe'] = {'w': vs['width'], 'h': vs['height'], 'fps': vs['r_frame_rate'], 'vcodec': vs['codec_name'], 'acodec': as_['codec_name'], 'v_start': float(vs.get('start_time', 0)), 'a_start': float(as_.get('start_time', 0)),
                'v_dur': float(vs['duration']), 'a_dur': float(as_['duration']), 'dur': float(pr['format']['duration']), 'size': int(pr['format']['size'])}
dur = rep['probe']['dur']
pts = [0.06, 0.28, 0.5, 0.72, 0.94]; ims = []
for i, k in enumerate(pts):
    p = f'{Q}/frames5/{SLUG}-frame{i + 1}-{k * dur:05.1f}s.png'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{k * dur:.2f}', '-i', V, '-frames:v', '1', p]); ims.append(Image.open(p).convert('RGB'))
w, h = 360, 640; sh = Image.new('RGB', (5 * w + 6 * 8, h + 16), 'white')
for i, im in enumerate(ims): sh.paste(im.resize((w, h)), (8 + i * (w + 8), 8))
sh.save(f'{SD}/{SLUG}-contact-sheet.jpg', quality=88)
# A/V sync: expected caption word times (data frames / 24 / speed) vs whisper on the final audio
data = sorted(glob.glob(os.environ['DATA'] + '/s*.js')); exp = []; off = 0
nt = lambda t: re.sub(r"[^a-z0-9]", '', t.lower())
for f in data:
    js = open(f).read(); d = json.loads(js[js.index('{'):js.rindex('}') + 1])
    for wd in d['words']: exp.append((nt(wd['t']), (off + wd['f0']) / 24 / SP))
    off += d['N']
from faster_whisper import WhisperModel
a = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', V, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
m = WhisperModel('small.en', device='cpu', compute_type='float32', cpu_threads=8)
segs, _ = m.transcribe(a, word_timestamps=True, language='en', beam_size=5)
got = [(nt(w.word), w.start) for s in segs for w in s.words]
sm = difflib.SequenceMatcher(None, [x[0] for x in exp], [x[0] for x in got], autojunk=False); dd = []
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op == 'equal': dd += [got[j1 + k][1] - exp[i1 + k][1] for k in range(i2 - i1)]
dd = np.array(dd); rep['sync'] = {'matched_words': int(len(dd)), 'total_words': len(exp), 'median_offset_ms': round(float(np.median(dd)) * 1000), 'p90_abs_ms': round(float(np.percentile(np.abs(dd - np.median(dd)), 90)) * 1000), 'max_abs_ms': round(float(np.max(np.abs(dd))) * 1000)}
json.dump(rep, open(f'{Q}/qa_story.json', 'w'), indent=1); print(json.dumps(rep))
