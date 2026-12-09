# QA: frames every 6 s -> contact sheets; black/freeze detection; loudness; whisper transcript vs script
import subprocess, json, os, sys, re, glob, numpy as np, difflib
EPD = os.environ['SD']; SLUG = os.environ['SLUG']; Q = f'{EPD}/qa'; os.makedirs(f'{Q}/fr', exist_ok=True)
V = os.environ.get('V') or f"{EPD}/{SLUG}-{os.environ.get('TAG', 'vertical')}-full.mp4"
def run(c): return subprocess.run(c, capture_output=True, text=True)
step = sys.argv[1] if len(sys.argv) > 1 else 'all'
dur = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', V]).stdout)
if step in ('all', 'frames'):
    for f in glob.glob(f'{Q}/fr/*.jpg'): os.remove(f)
    run(['ffmpeg', '-loglevel', 'error', '-i', V, '-vf', 'fps=1/3.75,scale=360:-1', f'{Q}/fr/f%03d.jpg'])
    n = len(glob.glob(f'{Q}/fr/*.jpg')); per = 10
    for k in range(0, n, per):
        run(['ffmpeg', '-loglevel', 'error', '-y', '-start_number', str(k + 1), '-i', f'{Q}/fr/f%03d.jpg', '-frames:v', '1', '-vf', 'tile=5x2', f'{Q}/sheet{k // per + 1:02d}.jpg'])
    print('sheets', len(glob.glob(f'{Q}/sheet*.jpg')))
if step in ('all', 'tech'):
    r = run(['ffmpeg', '-i', V, '-vf', 'blackdetect=d=0.5:pix_th=0.06,freezedetect=n=0.002:d=4', '-an', '-f', 'null', '-']).stderr
    print('black:', re.findall(r'black_start:\S+ black_end:\S+', r)); print('freeze:', re.findall(r'freeze_start: \S+|freeze_duration: \S+', r))
    r = run(['ffmpeg', '-hide_banner', '-nostats', '-i', V, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr; s = r[r.rindex('Summary'):]
    print('loudness', re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1), 'LRA', re.search(r'LRA:\s+(-?[\d.]+)', s).group(1), 'TP', re.search(r'Peak:\s+(-?[\d.]+)', s).group(1))
    print(run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_name,width,height,r_frame_rate,bit_rate:format=duration,size', '-of', 'compact', V]).stdout)
if step in ('all', 'whisper'):
    from faster_whisper import WhisperModel
    au = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', V, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    m = WhisperModel('small.en', device='cpu', compute_type='float32', cpu_threads=8)
    segs, _ = m.transcribe(au, language='en', beam_size=5)
    hyp = ' '.join(s.text for s in segs); open(f'{Q}/transcript.txt', 'w').write(hyp)
    nt = lambda t: re.sub(r"[^a-z0-9 ]", ' ', t.lower().replace('-', ' ')).split()
    ref = ' '.join(s['text'] for s in json.load(open(f'{EPD}/vo/scenes.json')))
    a, b = nt(ref), nt(hyp); sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    print('word match ratio', round(sm.ratio(), 3)); print([(' '.join(a[i1:i2]), ' '.join(b[j1:j2])) for op, i1, i2, j1, j2 in sm.get_opcodes() if op != 'equal'])
