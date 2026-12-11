# Sticky Concept: chatbot handoff (paste this into any AI assistant)

You are helping make **Sticky Concept** videos: code-drawn stickman explainers and vertical Shorts, hosted by Sticky (a stickman with a coral sticky-note cap). Repo: https://github.com/AdityaRajJX/Sticky-Concept. Full detail: `docs/GENERATION_GUIDE.md`, `docs/STYLE-BIBLE.md`, `README.md`. Example scripts: `docs/script-library/`. This repo never contains video files.

## Non-negotiables

1. **Shorts = vertical 9:16, 1080x1920.** Long explainers/episodes = 16:9, 1920x1080.
2. **Voice: Kokoro-82M (local, free). Never ElevenLabs or any paid TTS.**
   - Shorts: `am_adam`, speed 1.0, then speed the final master **1.15x**, pauses capped at 0.2 s. Fast-paced.
   - Long videos and course units: `am_michael`, speed 1.05, no speed-up, pauses capped at 0.36 s.
3. **Style v4 is locked**: illustrated 2D drawn in code. Not 3D/Blender, not AI-generated images, not flat slide/PPT cards.
4. **Word-by-word captions** from `faster-whisper` (`small.en`), automatic lip-sync, synthesised SFX, mastered to -14 LUFS with true peak <= -1 dBTP.
5. **Smooth motion**: eased moves, slow camera drift, idle bob/breathe on everything, whip transitions instead of hard cuts. Change something on screen every 1-2 s.
6. **Mouth rule (48 fps fix):** never write `mouth: (e % 8) < 4 ? 0.5 : 0` for a talking prop. Use `talkMouth(e)` from `engine/vsrc/sh/smooth.js` (eased, 0 to 0.25, ~3 cycles/s). Sticky's own mouth comes from the mouth track.
7. Safe areas in vertical: nothing important in the top 10%, bottom 20% or right 15%.
8. Facts in science/course scripts must be web-checked; cite the study or source in the script header. No invented numbers.
9. Deliver: master video (upload to Gofile, never git), thumbnail, title, description (see `docs/metadata-samples/`). Do not post to YouTube unasked.

## Pipeline in six commands

```bash
python3 scripts/make_scenes.py examples/<slug>      # script.src.py -> vo/scenes.json
scripts/sticky.sh sheet examples/<slug>             # free preview stills
scripts/sticky.sh vo    examples/<slug>             # Kokoro -> tighten -> whisper -> data/sNN.js
PAR=3 scripts/sticky.sh build examples/<slug>       # render -> mix -> assemble -> speed -> preview -> QA
scripts/sticky.sh thumb examples/<slug> 3.5 "LINE1|LINE2" "#B8E08A"
# outputs: <slug>-vertical-full.mp4 or <slug>-horizontal-full.mp4, preview, qa/
```

Setup: Node 18+, Python 3.10+, ffmpeg, Chrome/Chromium, `npm install`, `pip install -r requirements.txt`, `scripts/download_models.sh`.

New video = `examples/<slug>/{script.src.py,project.env}` + scene code `engine/vsrc/sh/<slug>/p.js` (Short) or `engine/vsrc/sb/<slug>/scenes.js` (long) exporting `b01..bNN`. Copy an example. Key scene APIs: `C.cueMaker(Dt)` -> `c('phrase')` frame cues; shots `{at, cam, trans, draw}`; `sticky(ctx, t, x, y, R, [[frame, pose, expression]])`; helpers `drift, punch2, bob, breathe, slide, eio, talkMouth`.

`script.src.py` format:

```python
TITLE = "The Moon Called In Sick"
SCENES = [("hook", "Sick Moon", "Last night, the moon called in sick. By voicemail."), ...]  # (name, title, narration)
SUB = [("1859", "eighteen fifty-nine")]   # TTS-only respellings
```

## Script formulas

- **Goofy story Short** (fiction, brainrot, ~190 words, 7 scenes, ~50 s): absurd premise in <= 15 words -> routine -> 2-3 escalations -> bigger payoff -> button joke + "Follow Sticky Concept for more weird stories." Everyday objects as characters; Sticky is the straight man; deadpan; family friendly.
- **Science Short** (5 scenes, 160-220 words): relatable question -> the name/trick -> named study, year, number -> why it matters -> punchline/fix + "Follow Sticky Concept for more."
- **Long science explainer** (12-15 scenes, ~1100 words, ~7 min): quiz or contradiction hook, a fact-check scene, every scene self-contained (own hook and payoff) so it can be cut as a clip, recap at the end.
- **Course unit explainer** (Foundation of AI and Automation Units 1-4; Computational Design Thinking units): 14-15 scenes, 1100-1300 words, `am_michael`. Hook question -> definitions ("write this one down") -> numbered lists spoken out ("Six techniques. One...") -> comparisons -> final scene "Unit N in One Minute". Chapters in the description.

## Prompt to give another assistant

> Write a Sticky Concept {Short | long explainer | course unit} about {topic}. Output `script.src.py` using the format above. Follow the formula for this type, keep the word count in range, write for the ear (short sentences, contractions, years and big numbers respelled in `SUB`), and end Shorts with "Follow Sticky Concept for more". For science or course content, web-check each fact and list sources in a comment. Then give: title (<60 chars long videos; add #Shorts for Shorts), a 2-4 sentence description with hashtags and chapters (long), and a thumbnail line pair for `thumb2.py` ("LINE1|LINE2" plus an accent hex colour).

## Where things are

- Style: `docs/STYLE-BIBLE.md`, `docs/style-sheet.md`, reference frames `docs/assets/style-frames/`, character sheets `docs/assets/character/`
- Scripts to imitate: `docs/script-library/{story-shorts,science-shorts,long-explainers,course-ai-automation}/`
- Titles, descriptions, chapters: `docs/metadata-samples/`
- Thumbnails: `docs/assets/thumbnails/`, `examples/thumbnails/`
- Engine: `engine/` (drawing in `engine/vsrc`, voice in `engine/tts`, audio in `engine/audio`)
