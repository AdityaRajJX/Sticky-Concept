#!/bin/bash
# Sticky Concept pipeline: script -> Kokoro VO -> faster-whisper word timings -> scene data -> render -> mix -> assemble -> speed pass -> preview -> QA
#
# usage: scripts/sticky.sh <command> <project-dir> [args]
#   vo        Kokoro TTS per scene, tighten pauses, whisper word timings, write engine/vsrc/<kind>/<slug>/data/sNN.js
#   sheet     still contact sheets straight from the scene code (no VO needed): <project>/qa/stills/
#   render    render every scene whose sNN.events.json is missing (resumable), PAR scenes in parallel (default 2)
#   build     render + mix + assemble + speed pass + preview + QA (resumable)
#   qa        technical QA (black/freeze/loudness/probe, 24-frame sheet) + A/V sync check -> <project>/qa/
#   thumb     vertical thumbnail: thumb <project> <t_sec> "LINE1|LINE2" <accent-hex>
#   all       vo + build
#
# Project dir layout:  <project>/project.env   <project>/vo/scenes.json   (outputs are written into <project>/)
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd)
ENGINE=$ROOT/engine
CMD=${1:-help}; PROJ=${2:-}
usage() { sed -n '2,15p' "$0"; exit 1; }
[ "$CMD" = help ] || [ -n "$PROJ" ] || usage
PROJ=$(cd "$PROJ" && pwd)

# defaults (vertical story Shorts); project.env overrides
KIND=sh; ASPECT=portrait; VOICE=am_adam; TTS_SPEED=1.0; POST_SPEED=1.15; SMOOTH=1
TIGHTEN=0.2; LEAD=2; TAIL=3; WIDTH=""; PAR=${PAR:-2}; PREVIEW_KBPS=2400
[ -f "$PROJ/project.env" ] && . "$PROJ/project.env"
SLUG=$(basename "$PROJ")
if [ "$ASPECT" = landscape ]; then TAG=horizontal; WIDTH=${WIDTH:-1920}; else TAG=vertical; WIDTH=${WIDTH:-1080}; fi
export SD=$PROJ SLUG KIND ASPECT VOICE TTS_SPEED POST_SPEED LEAD TAIL TAG
export SC=scenes DATA=$ENGINE/vsrc/$KIND/$SLUG/data
OUT=$PROJ/$SC
IDS() { python3 -c "import json;print(' '.join(s['id'] for s in json.load(open('$PROJ/vo/scenes.json'))))"; }

vo() {
  mkdir -p "$PROJ/vo" "$DATA"
  python3 $ENGINE/tts/gen_vo.py
  python3 $ENGINE/tts/tighten.py "$TIGHTEN"
  python3 $ENGINE/tts/words.py
  python3 $ENGINE/tts/make_data.py
  echo "[$SLUG] VO_DONE"
}

render() {
  mkdir -p "$OUT"
  local todo="" s
  for s in $(IDS); do [ -f "$OUT/s$s.events.json" ] || todo="$todo $s"; done
  echo "[$SLUG] render todo:$todo"
  [ -z "${todo// /}" ] && return 0
  local hi=0; [ "$SMOOTH" = 1 ] && hi=1
  cd "$ENGINE/vsrc"
  printf "%s\n" $todo | xargs -r -P "$PAR" -I{} sh -c "rm -f '$OUT'/s{}.mp4; ASPECT=$ASPECT HI=$hi node render.mjs ep '$OUT/s{}.mp4' '[\"$KIND-$SLUG-{}\",$WIDTH]' > '$OUT/s{}.log' 2>&1 || echo 'RENDER_FAIL {}'; echo done {}"
  cd - >/dev/null
  for s in $(IDS); do [ -f "$OUT/s$s.events.json" ] || { echo "MISSING scene $s (see $OUT/s$s.log)"; exit 1; }; done
}

assemble() {
  local M=$PROJ/$SLUG-$TAG-1x.mp4
  if [ ! -f "$M" ]; then
    cd "$ENGINE/audio"
    for s in $(IDS); do python3 mix.py scene $s; done
    python3 assemble.py --music
    cd - >/dev/null
  fi
  echo "[$SLUG] 1x ASSEMBLED"
  local F=$PROJ/$SLUG-$TAG-full.mp4
  if [ ! -f "$F" ]; then
    if [ "$POST_SPEED" = 1 ] || [ "$POST_SPEED" = 1.0 ]; then
      cp "$M" "$F"
    else
      local T=$OUT/speed; mkdir -p "$T"
      ffmpeg -y -loglevel error -i "$M" -vn -af atempo=$POST_SPEED -ar 48000 -ac 1 "$T/a.wav"
      python3 -c "import sys; sys.path.insert(0,'$ENGINE/audio'); import limit as LM; print(LM.master('$T/a.wav','$T/a-master.wav'))"
      local src=$M fps=24
      if [ "$SMOOTH" = 1 ]; then
        for s in $(IDS); do echo "file '$OUT/s$s.hi.mp4'"; done > "$T/hi-list.txt"
        ffmpeg -y -loglevel error -f concat -safe 0 -i "$T/hi-list.txt" -c copy "$T/hi-1x.mp4"; src=$T/hi-1x.mp4
      fi
      [ "$SMOOTH" = 1 ] && fps=48
      ffmpeg -y -loglevel error -i "$src" -i "$T/a-master.wav" -map 0:v -map 1:a -vf "setpts=PTS/$POST_SPEED,fps=$fps" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -r $fps -c:a aac -b:a 192k -shortest -movflags +faststart "$F.tmp.mp4"
      mv "$F.tmp.mp4" "$F"
    fi
  fi
  echo "[$SLUG] FULL DONE: $F"
  [ -f "$PROJ/$SLUG-$TAG-preview.mp4" ] || $ENGINE/make_preview.sh "$F" "$PROJ/$SLUG-$TAG-preview.mp4" "$PREVIEW_KBPS" "$TAG" || true
}

qa() {
  mkdir -p "$PROJ/qa"
  $ENGINE/qa_tech.sh > /dev/null 2>&1 || true
  python3 $ENGINE/qa_story.py > "$PROJ/qa/qa_story.log" 2>&1 || echo "qa_story failed (see $PROJ/qa/qa_story.log)"
  cat "$PROJ/qa/tech.log" 2>/dev/null || true
}

case "$CMD" in
  vo) vo ;;
  sheet) export ASPECT; $ENGINE/sheet.sh ;;
  render) render ;;
  build) render; assemble; qa ;;
  qa) qa ;;
  thumb) shift 2; python3 $ENGINE/thumb2.py "$@" ;;
  all) vo; render; assemble; qa ;;
  *) usage ;;
esac
