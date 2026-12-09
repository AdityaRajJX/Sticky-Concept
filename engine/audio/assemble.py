# Join scenes 01-15 into the Unit 4 master with one audio master at -14 LUFS, and write chapters.txt
import subprocess, json, os, numpy as np, sys
EPD = os.environ['SD']; SLUG = os.environ['SLUG']; SC = f"{EPD}/{os.environ.get('SC', 'scenes')}"; SR = 48000;
TAG = os.environ.get('TAG', 'vertical')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import mix as MX
S = json.load(open(f'{EPD}/vo/scenes.json')); ids = [s['id'] for s in S]; TITLES = {s['id']: s['title'] for s in S}
vids = [f'{SC}/s{i}.mp4' for i in ids]; auds = [f'{SC}/s{i}-mix.wav' for i in ids]
def nframes(p): return int(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.strip())
fr = [nframes(v) for v in vids]; starts = np.cumsum([0] + fr[:-1]) / 24; total = sum(fr) / 24
parts = []
for a, n in zip(auds, fr):
    x = MX.load(a); L = int(n / 24 * SR); x = np.pad(x, (0, max(0, L - len(x))))[:L]; parts.append(x)
voice = np.concatenate(parts)
if not os.path.exists(f'{SC}/music.wav') or '--music' in sys.argv: MX.music(total, list(starts[1:]))
mus = MX.load(f'{SC}/music.wav'); mus = np.pad(mus, (0, max(0, len(voice) - len(mus))))[:len(voice)]
m = voice + mus; MX.save(f'{SC}/master-pre.wav', m / max(1, np.abs(m).max()) * 0.9)
import limit as LM
J = LM.master(f'{SC}/master-pre.wav', f'{SC}/master.wav')
with open(f'{SC}/vlist.txt', 'w') as f: f.write(''.join(f"file '{v}'\n" for v in vids))
out = f'{EPD}/{SLUG}-{TAG}-1x.tmp.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{SC}/vlist.txt', '-i', f'{SC}/master.wav', '-map', '0:v', '-map', '1:a',
                '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '24', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], check=True)
os.replace(out, f'{EPD}/{SLUG}-{TAG}-1x.mp4')
def ts(s): s = int(round(s)); return f'{s // 60}:{s % 60:02d}'
with open(f'{EPD}/chapters-1x.txt', 'w') as f:
    for k, s in zip(ids, starts): f.write(f'{ts(s)} {TITLES[k]}\n')
json.dump({'starts': list(map(float, starts)), 'frames': fr, 'total': total, 'loudness': J}, open(f'{SC}/assemble.json', 'w'), indent=1)
print('total', total, 'starts', [round(s, 2) for s in starts])
