# usage: thumb2.py t_sec "LINE1|LINE2" accent [shift_px] [gradient_start_y] [gradient_slope]  -> <project>/<slug>-thumbnail.jpg (1080x1920, vertical Shorts)
import sys, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter
# env: SD = project dir, SLUG, TAG (set by scripts/sticky.sh thumb)
import os
SD = os.environ['SD']; S = os.environ['SLUG']; t, title, acc = sys.argv[1], sys.argv[2].split('|'), sys.argv[3]
V = f"{SD}/{S}-{os.environ.get('TAG', 'vertical')}-full.mp4"; tmp = f'/tmp/{S}-thumbbase.png'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', t, '-i', V, '-frames:v', '1', tmp], check=True)
SH = int(sys.argv[4]) if len(sys.argv) > 4 else 0
im = Image.open(tmp).convert('RGB').resize((1080, 1920))
if SH:
    im2 = Image.new('RGB', (1080, 1920)); im2.paste(im.crop((0, SH, 1080, 1920)), (0, 0)); im2.paste(im.crop((0, 1920 - SH, 1080, 1920)), (0, 1920 - SH)); im = im2
# hide burned-in caption band: blur + darken gradient panel from y=1130 down
ov = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
G0 = int(sys.argv[5]) if len(sys.argv) > 5 else 1020 - SH; SL = float(sys.argv[6]) if len(sys.argv) > 6 else 2.0
for y in range(G0, 1920):
    a = min(255, int((y - G0) * SL)); d.line([(0, y), (1080, y)], fill=(12, 14, 30, a))
im = Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB')
f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'vsrc', 'fonts', 'LuckiestGuy-Regular.ttf')
d = ImageDraw.Draw(im)
def fit(txt, maxw, start):
    s = start
    while ImageFont.truetype(f, s).getlength(txt) > maxw and s > 40: s -= 4
    return ImageFont.truetype(f, s)
y = 1250
for i, line in enumerate(title):
    fo = fit(line, 960, 190 if i == 0 else 170); w = fo.getlength(line)
    col = acc if i == 0 else '#FFF3DC'
    d.text(((1080 - w) / 2, y), line, font=fo, fill=col, stroke_width=14, stroke_fill='#14182C'); y += fo.size + 20
bf = ImageFont.truetype(f, 64); b = 'STICKY CONCEPT'; bw = bf.getlength(b)
d.rounded_rectangle([(1080 - bw) / 2 - 36, 1760, (1080 + bw) / 2 + 36, 1860], 28, fill='#FFC44A', outline='#14182C', width=8)
d.text(((1080 - bw) / 2, 1772), b, font=bf, fill='#14182C')
out = f'{SD}/{S}-thumbnail.jpg'; im.save(out, quality=93); print(out, im.size)
