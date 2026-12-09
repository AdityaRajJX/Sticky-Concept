#!/bin/bash
# usage: sheet2.sh   (env SD, SLUG, KIND = sh|sb, DATA, ASPECT; set by scripts/sticky.sh sheet)
# -> $SD/qa/stills/sheet-NN.jpg  (6 stills per scene, rendered straight from the scene code, no VO needed)
FR=${FR:-0.05,0.22,0.4,0.58,0.76,0.94}
OUT=$SD/qa/stills; mkdir -p $OUT; rm -f $OUT/*
cd "$(dirname "$0")/vsrc"
for f in $DATA/s*.js; do nn=$(basename $f .js); nn=${nn#s}
  n=$(python3 -c "import re;print(re.search(r'\"N\":(\d+)',open('$f').read()).group(1))")
  frs=$(python3 -c "print(','.join(str(int($n*k)) for k in [$FR]))")
  node render.mjs epStills $OUT "[\"$KIND-$SLUG-$nn\",300,[$frs]]" 2>&1 | grep -i "ERR@\|Error\|cue not" | head -3
done
python3 - <<PY
import glob, os
from PIL import Image
fs=sorted(glob.glob('$OUT/*.png')); ims=[Image.open(f).convert('RGB') for f in fs]
w,h=ims[0].size; per=12
for k in range(0,len(ims),per):
  grp=ims[k:k+per]; sh=Image.new('RGB',(6*(w+4),2*(h+4)),'white')
  for i,im in enumerate(grp): sh.paste(im,((i%6)*(w+4),(i//6)*(h+4)))
  sh.save('$OUT/sheet-%02d.jpg'%(k//per+1),quality=82)
for f in fs: os.remove(f)   # keep only the sheets
print(len(ims))
PY
