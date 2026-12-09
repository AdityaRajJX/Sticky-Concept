#!/bin/bash
# usage: qa_tech.sh   (env SD = project dir, SLUG, TAG = vertical|horizontal; set by scripts/sticky.sh qa)
# -> $SD/qa/tech.log + $SD/qa/fr/sheet-*.jpg (24 frames)
V=$SD/$SLUG-${TAG:-vertical}-full.mp4; Q=$SD/qa; mkdir -p $Q/fr
SW=270; SH=480; [ "${TAG:-vertical}" = horizontal ] && { SW=480; SH=270; }
{ echo -n "black: "; ffmpeg -hide_banner -i $V -vf blackdetect=d=0.2:pix_th=0.05 -an -f null - 2>&1 | grep -o "black_start[^ ]*" | tr '\n' ' '; echo
echo -n "freeze: "; ffmpeg -hide_banner -i $V -vf freezedetect=n=-60dB:d=1.5 -an -f null - 2>&1 | grep -o "freeze_start[^ ]*" | tr '\n' ' '; echo
ffmpeg -hide_banner -i $V -af ebur128=peak=true -vn -f null - 2>&1 | grep -A8 "Summary" | grep -E "I:|LRA:|Peak:" | tr -s ' ' | tr '\n' ' '; echo
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate -show_entries format=duration,size -of default=nw=1 $V; } > $Q/tech.log 2>&1
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V); rm -f $Q/fr/f*.jpg
for i in $(seq 1 24); do t=$(python3 -c "print(round($dur*($i-0.5)/24,2))"); ffmpeg -y -loglevel error -ss $t -i $V -frames:v 1 -vf scale=$SW:$SH $Q/fr/f$(printf %02d $i).jpg; done
python3 - <<PY
from PIL import Image
import glob
fs=sorted(glob.glob('$Q/fr/f*.jpg')); ims=[Image.open(f) for f in fs]; w,h=ims[0].size
for k in range(2):
  sh=Image.new('RGB',(6*(w+4),2*(h+4)),'white')
  for i,im in enumerate(ims[k*12:(k+1)*12]): sh.paste(im,((i%6)*(w+4),(i//6)*(h+4)))
  sh.save('$Q/fr/sheet-%02d.jpg'%(k+1),quality=85)
PY
cat $Q/tech.log
