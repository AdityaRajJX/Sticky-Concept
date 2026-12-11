# Sticky Concept

Code-drawn stickman explainer and Shorts videos, from script to final MP4: Kokoro voiceover, word-by-word captions and ffmpeg, all free and open source.

A project folder holds a script. The pipeline turns it into one finished MP4:

1. `script.src.py` becomes `vo/scenes.json` (one entry per scene: caption text and spoken text).
2. Kokoro-82M (`kokoro-onnx`, local) speaks each scene.
3. faster-whisper (`small.en`) times the words. The engine writes per-scene data with frame counts, caption chunks, and Sticky's lip-sync mouth track.
4. Every frame is drawn in code (Canvas 2D in headless Chrome via `puppeteer-core`). There are no image or video assets.
5. ffmpeg joins the scenes. numpy synthesises the sound effects and a soft music bed. `engine/audio/limit.py` masters to -14 LUFS integrated, with the limiter ceiling at -1.3 dBTP.

Two formats share one engine:

| | Vertical Short (9:16) | Long explainer (16:9) |
|---|---|---|
| `project.env` | `KIND=sh`, `ASPECT=portrait` | `KIND=sb`, `ASPECT=landscape` |
| Output size | 1080x1920 | 1920x1080 |
| Design space | 1080x1920 | 1920x1080 |
| Scene code | `engine/vsrc/sh/<slug>/p.js` | `engine/vsrc/sb/<slug>/scenes.js` |
| Voice | Kokoro `am_adam`, then a 1.15x speed-up of the final master | Kokoro `am_michael`, no speed-up (`POST_SPEED=1.0`) |
| Final file | `<slug>-vertical-full.mp4` | `<slug>-horizontal-full.mp4` |

The project folder name is the slug. It has to match the scene-code folder: `examples/moon-sick-day` goes with `engine/vsrc/sh/moon-sick-day`.

## Guides

- [`docs/GENERATION_GUIDE.md`](docs/GENERATION_GUIDE.md): the full recipe: stack, formats, voice, style, animation rules (including the talking-prop mouth rule), script formulas, QA and delivery checklist.
- [`docs/CHATBOT_HANDOFF.md`](docs/CHATBOT_HANDOFF.md): a short, paste-ready brief for AI assistants.
- [`docs/script-library/`](docs/script-library/): the scripts of every video made so far (story Shorts, science Shorts, long explainers, course units).
- [`docs/metadata-samples/`](docs/metadata-samples/): example titles, descriptions and chapters. [`docs/assets/`](docs/assets/): small thumbnails, character sheets and style frames.

## Repository layout

```
engine/
  vsrc/            drawing code, served to headless Chrome by render.mjs
    render.mjs     puppeteer-core + ffmpeg (ASPECT=portrait|landscape, HI=1 = 48 fps stream)
    index.html     fonts, modules, and ?aspect=
    ink.js         brush toolkit
    chars-kit.js   Sticky, Babbage, Lovelace, expressions, poses, lip-sync mouths
    chars.js       earlier cast (Sticky and Babbage), used by workshop.js
    ep/            scene runner: shots, camera, actors, captions, SFX (core.js, props.js, sets.js)
    sh/lib.js      portrait helpers, safe areas, Sticky placement
    sh/props.js    shared Short props
    sh/sprops.js, sh/sprops2.js, sh/sprops3.js   story props (toaster, sock, moon, elevator, cloud, ...)
    sh/smooth.js   drift camera, bob, breathe, eased slides
    sh/<slug>/     one folder per story Short: p.js plus data/sNN.js
    sb/<slug>/     one folder per long video: scenes.js plus data/sNN.js
    fonts/         Luckiest Guy, Permanent Marker, Patrick Hand SC
  tts/             gen_vo.py, tighten.py, words.py, make_data.py
  audio/           mix.py, assemble.py, limit.py, qa.py
  sheet.sh, qa_tech.sh, qa_story.py, thumb2.py, make_preview.sh
scripts/
  sticky.sh            vo | sheet | render | build | qa | thumb | all
  make_scenes.py       script.src.py -> vo/scenes.json
  download_models.sh   Kokoro model files -> models/
examples/
  moon-sick-day/       story Short (7 scenes, 184 words, 24 fps)
  cloud-employee/      story Short in the smooth style (SMOOTH=1, 48 fps)
  science-boom/        long 16:9 explainer (15 scenes, 1145 words, 24 fps)
  thumbnails/          example thumbnails
docs/STYLE-BIBLE.md    visual style rules
docs/style-sheet.md    shorter style log
```

## Install

You need Node 18 or newer (this pipeline was run on Node 24), Python 3.10 or newer (run on 3.13), ffmpeg and ffprobe, and Google Chrome or Chromium.

```bash
git clone <repo-url> sticky-concept && cd sticky-concept
npm install                      # puppeteer-core
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt  # kokoro-onnx, soundfile, numpy, scipy, faster-whisper, pillow
scripts/download_models.sh       # kokoro-v1.0.onnx + voices-v1.0.bin (~340 MB) -> models/
```

`requirements.txt` is the Python list. `npm install` is the Node list (`puppeteer-core` only; Chrome is not downloaded by npm).

- Chrome is found automatically: `CHROME_PATH` if set, otherwise `google-chrome`, `google-chrome-stable`, `chromium`, or `chromium-browser` on `PATH`, otherwise `/usr/bin/google-chrome`, `/usr/bin/chromium`, or the macOS Chrome app path. If none of those exist, set `CHROME_PATH=/path/to/chrome`.
- `scripts/download_models.sh` pulls the Kokoro files from the kokoro-onnx GitHub release `model-files-v1.1` into `models/` (or `$KOKORO_DIR`). `models/` is gitignored. The weights are Apache-2.0 (Kokoro-82M).
- faster-whisper downloads `small.en` from Hugging Face the first time `engine/tts/words.py` or `engine/qa_story.py` runs, and caches it after that.

## Render a vertical Short

`examples/moon-sick-day` is the 9:16 Short (`SMOOTH=0`, so 24 fps). From the repo root:

```bash
python3 scripts/make_scenes.py examples/moon-sick-day
scripts/sticky.sh vo examples/moon-sick-day
scripts/sticky.sh build examples/moon-sick-day
```

`vo` needs the Kokoro models and writes word timings. `build` renders every scene, mixes, assembles, applies the 1.15x pass, writes a preview, and runs QA. `PAR` is how many scenes render at once (default 2):

```bash
PAR=3 scripts/sticky.sh build examples/moon-sick-day
```

One shot that does voiceover and the full build:

```bash
scripts/sticky.sh all examples/moon-sick-day
```

Optional, and it does not need audio: `scripts/sticky.sh sheet examples/moon-sick-day` renders six stills per scene from the scene code and tiles them into `examples/moon-sick-day/qa/stills/sheet-01.jpg` (twelve stills per sheet, so this Short fills more than one). It only needs each `data/sNN.js` for the frame count. Those files are already in the example projects. A new project does not have them until `vo` writes them.

Outputs in `examples/moon-sick-day/`:

- `moon-sick-day-vertical-full.mp4` — final 1080x1920 video (1.15x, -14 LUFS)
- `moon-sick-day-vertical-preview.mp4` — 720x1280 preview (`PREVIEW_KBPS` defaults to 2400)
- `moon-sick-day-vertical-1x.mp4` — the 1.0x master before the speed-up
- `chapters-1x.txt`
- `scenes/` — per-scene mp4, mix wav, and `sNN.events.json`
- `qa/` — tech log, frame sheets, A/V sync report

`examples/cloud-employee` is the same Short flow with `SMOOTH=1` (48 fps). Use that project when you want the smooth path.

## Render a long 16:9 video

`examples/science-boom` is the landscape explainer (15 scenes, `POST_SPEED=1.0`, 24 fps):

```bash
python3 scripts/make_scenes.py examples/science-boom
scripts/sticky.sh vo examples/science-boom
scripts/sticky.sh build examples/science-boom
```

Or `scripts/sticky.sh all examples/science-boom`.

Output: `examples/science-boom/science-boom-horizontal-full.mp4` (1920x1080, 24 fps) and `science-boom-horizontal-preview.mp4` (1280x720). With `POST_SPEED=1.0` the full file is a copy of the 1x master, so there is no separate speed-up pass.

`build` and `render` are resumable. A scene whose `scenes/sNN.events.json` already exists is skipped. `PAR` defaults to 2.

## Commands

`scripts/sticky.sh <command> <project-dir> [args]`

| Command | What it does |
|---|---|
| `vo <project>` | `gen_vo.py` (Kokoro) → `tighten.py <TIGHTEN>` (caps pauses longer than `TIGHTEN` seconds) → `words.py` (faster-whisper) → `make_data.py` (writes `engine/vsrc/<kind>/<slug>/data/sNN.js`) |
| `sheet <project>` | six stills per scene from the scene code, tiled into `<project>/qa/stills/sheet-NN.jpg` |
| `render <project>` | renders each scene that has no `scenes/sNN.events.json`, `PAR` at a time (default 2), via `node render.mjs ep` |
| `build <project>` | render + per-scene mix + assemble (1x master) + speed pass + preview + QA |
| `qa <project>` | black/freeze detection, loudness, ffprobe, a 24-frame sheet, and an A/V-sync check (caption word times vs whisper on the final file) |
| `thumb <project> <t_sec> "LINE1\|LINE2" <#accent>` | vertical 1080x1920 thumbnail from a frame of `<slug>-<tag>-full.mp4` |
| `all <project>` | `vo`, then `build` |

## project.env

Each project has a `project.env` of plain `KEY=value` lines. `scripts/sticky.sh` sources it and uses these keys. If the file is missing, the shell defaults are a portrait Short: `KIND=sh`, `ASPECT=portrait`, `VOICE=am_adam`, `TTS_SPEED=1.0`, `POST_SPEED=1.15`, `SMOOTH=1`, `TIGHTEN=0.2`, `LEAD=2`, `TAIL=3`. The table below is what the three example files actually set. `examples/moon-sick-day` and `examples/science-boom` turn `SMOOTH` off.

| Key | `examples/moon-sick-day` | `examples/science-boom` | `examples/cloud-employee` | Meaning |
|---|---|---|---|---|
| `KIND` | `sh` | `sb` | `sh` | scene-code folder: `engine/vsrc/sh/<slug>` or `engine/vsrc/sb/<slug>` |
| `ASPECT` | `portrait` | `landscape` | `portrait` | 9:16 or 16:9. Sets the output tag to `vertical` or `horizontal` |
| `VOICE` | `am_adam` | `am_michael` | `am_adam` | Kokoro voice id, passed through to `gen_vo.py` |
| `TTS_SPEED` | `1.0` | `1.05` | `1.0` | Kokoro speaking rate. `gen_vo.py` reads `TTS_SPEED`, then `SPEED`, then `1.0` |
| `POST_SPEED` | `1.15` | `1.0` | `1.15` | speed-up of the final master (`setpts` on video, `atempo` on audio). `1` or `1.0` copies the 1x master |
| `SMOOTH` | `0` | `0` | `1` | `1` renders half-frame samples and, when `POST_SPEED` is not 1.0, writes a 48 fps final file |
| `TIGHTEN` | `0.2` | `0.36` | `0.2` | max internal pause kept, in seconds |
| `LEAD` | `2` | `4` | `2` | silent frames before the voiceover in each scene |
| `TAIL` | `3` | `6` | `3` | silent frames after the voiceover |
| `WIDTH` | unset (1080) | unset (1920) | unset (1080) | render width in pixels. Height follows the aspect. Portrait fallback is 1080, landscape fallback is 1920 |

`SMOOTH=1` is the 48 fps mode. `render.mjs` is started with `HI=1`, writes `scenes/sNN.hi.mp4` at 48 fps (a sample on each whole frame and on each half frame), and the speed pass concatenates those streams. `examples/cloud-employee` is the project that sets it. `SMOOTH=0` (the moon Short and the long video) stays at 24 fps. Sound-effect events are still logged on whole frames.

Other environment variables, not stored in `project.env`:

- `PAR` — parallel scene renders (default 2)
- `PREVIEW_KBPS` — preview video bitrate (default 2400)
- `CHROME_PATH` — Chrome or Chromium binary
- `KOKORO_DIR` — directory of `kokoro-v1.0.onnx` and `voices-v1.0.bin` (default `models/`)
- `SPEED` — older name for the Kokoro speaking rate. Used only when `TTS_SPEED` is unset
- `VOICE` — overrides the voice for one run, for example `VOICE=am_michael scripts/sticky.sh vo examples/moon-sick-day`

## Script format

`script.src.py` is Python literals only. `scripts/make_scenes.py` reads it with `ast.literal_eval`. Nothing in the file is executed.

```python
TITLE = "The Moon Called In Sick"
SCENES = [
    ("hook", "Sick Moon", "Last night, the moon called in sick. By voicemail. And he sounded awful."),
    ("voicemail", "The Voicemail", "Sticky plays it back. ..."),
    # (name, scene title, narration) — one tuple per scene, in order
]
# optional: TTS-only respellings (captions keep the original spelling), applied in order
SUB = [("Schrödinger", "Shroedinger"), ("1859", "eighteen fifty-nine")]
```

```bash
python3 scripts/make_scenes.py examples/moon-sick-day
```

That writes `<project>/vo/scenes.json`:

```json
[
  {
    "id": "01",
    "name": "hook",
    "title": "Sick Moon",
    "text": "Last night, the moon called in sick. ...",
    "tts": "Last night, the moon called in sick. ..."
  }
]
```

- `text` is what the captions show. `tts` is what Kokoro says. They match unless `SUB` changed a spelling.
- Scene ids are two digits (`01`, `02`, ...). Each scene becomes `data/sNN.js` and a `bNN()` function.
- If `script.md` is missing, the script also writes one. An existing `script.md` is left alone (`examples/science-boom/script.md` is a sourced draft, not the generated outline).
- The shipped scripts: `examples/moon-sick-day` is 7 scenes and 184 words, `examples/cloud-employee` is 7 scenes and 183 words, `examples/science-boom` is 15 scenes and 1145 words.

## Scenes and props

Story Shorts: `engine/vsrc/sh/<slug>/p.js` exports `b01(Dt)`, `b02(Dt)`, ... one per scene. `Dt` is the generated data (`N` frames, `words`, `caps`, `mouth`).

Long videos: `engine/vsrc/sb/<slug>/scenes.js` exports the same `bNN(D)`. The science-boom file re-exports `b01`..`b15` from `s1.js`, `s2.js`, and `s3.js` in that folder.

The slug in the folder name has to match the project folder name. `engine/vsrc/ep/main.js` loads `sh-<slug>-NN` from `sh/<slug>/p.js` and `sb-<slug>-NN` from `sb/<slug>/scenes.js`, plus `data/sNN.js`.

```js
import { C, tag, txt, sticky, RS, gradP } from '../lib.js';
import * as Q from '../sprops2.js';

export function b01(Dt) {
  const c = C.cueMaker(Dt);                 // c('phrase') = frame where that phrase starts
  const S = [];
  const vm = c('By voicemail.', -2);        // -2 frames is the default offset
  S.push({ at: 0, cam: [[0, 540, 800, 1.0], [40, 540, 780, 1.1]],
           draw: (ctx, t) => { /* t.lf = frames since this shot started, t.cam */ } });
  S.push({ at: vm, trans: 'whip', cam: [[0, 540, 960, 1.18], [18, 540, 960, 1.0]],
           draw: (ctx, t) => { sticky(ctx, t, 170, 1330, 150, [[0, 'shock', 'worried']]); } });
  return { N: Dt.N, frame: RS(Dt, S) };     // RS = runScene: cuts, camera, grade, grain, captions
}
```

A working version of this pattern is `engine/vsrc/sh/moon-sick-day/p.js`.

- **Cues.** `c('some words')` ties a shot to the narration. It throws `cue not found` if those words are not in the scene.
- **Shots.** `{at, draw(ctx, t), cam, trans, capPos}`. `cam` keys are `[[frame, cx, cy, zoom], ...]` in design-space pixels. `trans: 'whip'` adds a whoosh and smear. The default cut adds a small zoom settle.
- **Sticky.** `sticky(ctx, t, x, y, R, keys)` with keys `[[frame, pose, expression, look?], ...]`. Expressions include calm, smug, grin, shock, wow, worried, proud, laugh, angry, sad, thinking, shy. `sticky()` sets `talk: true`, so the mouth follows the generated mouth track (`closed`, `small`, `open`, `wide`, `O`). A key that sets its own `mouth` overrides the track.
- **Talking props.** Use `talkMouth(e)` from `engine/vsrc/sh/smooth.js` (re-exported by `sh/lib.js`). `e` is the shot frame (`t.lf`), counted in 24 fps steps, including the half-frames of `SMOOTH=1`. The helper returns an eased value from 0 to `max` (default `0.25`), about 3 open-close cycles a second, with a little wobble so it is not a metronome. Pass `{ max, fps }` to change either. Do not snap a prop with `(e % 8) < 4 ? 0.5 : 0`. `mouth: 0` stays closed.
- **Portrait safe areas** (from `engine/vsrc/sh/lib.js`): keep key content out of the top ~10% (`y < 192`), the bottom ~20% (`y > 1536`), and the right ~15% (`x > 918`). Captions are centred at `x = 490`, with the bottom line's baseline at `y = 1452`. The standard Sticky spot is `SX = 170`, `SY = 1330`, `SR = 150`.

### Add a video

1. `mkdir examples/<slug>` and write `script.src.py` and `project.env` (copy an example).
2. Create the scene-code folder with the same slug: `engine/vsrc/sh/<slug>/p.js` for a Short, or `engine/vsrc/sb/<slug>/scenes.js` for a long video. Export `b01`..`bNN`, one per scene, in the same order as `scenes.json`. Copy an example's scene file as a starting point.
3. `python3 scripts/make_scenes.py examples/<slug>`, then `scripts/sticky.sh all examples/<slug>`.

### Add a prop

Props are functions that draw on a 2D canvas. Shorts already include `toaster` and `sock` in `engine/vsrc/sh/sprops.js`, `moon` and `elevWall` in `sh/sprops2.js`, and `cloud` in `sh/sprops3.js`. Long-video props for science-boom live in `engine/vsrc/sb/science-boom/props.js`.

1. Add `export function myProp(ctx, x, y, s = 1, o = {}) { ... }` to a props file (`sh/sprops3.js` for a Short, or a `props.js` next to that project's scenes). Use the brush helpers from `engine/vsrc/ink.js` and `engine/vsrc/ep/core.js` (`stroke`, `fill`, `shape`, `ellipsePts`, `rrect`, `glow`).
2. Import it in the scene file (`import * as R from '../sprops3.js'`) and call `R.myProp(...)` inside a shot's `draw`. If the prop talks, pass `mouth: talkMouth(e)` rather than a frame-modulo toggle.
3. Check it with `scripts/sticky.sh sheet <project>` (stills only).

Line weights, palette, shading, and composition are in `docs/STYLE-BIBLE.md`.

### Smooth style

`engine/vsrc/sh/smooth.js` is what `examples/cloud-employee` uses:

- `drift(i, z0, z1, d)` — slow eased camera drift that does not settle (direction alternates with shot index `i`)
- `punch2(z)` — eased punch-in that keeps drifting
- `bob(ctx, e, fn, amp, rate)` / `breathe(ctx, e, x, y, fn)` — idle motion on props and characters
- `slide(e, at, d, a, b)` — eased move from `a` to `b`
- `talkMouth(e, { max, fps })` — small eased prop mouth, about 3 cycles a second, max 0.25 unless you pass another `max`

Turn on `SMOOTH=1` in that project's `project.env` so the render writes the 48 fps stream described above.

## Voice

| | Voice | Final speed pass | Pause cap (`TIGHTEN`) |
|---|---|---|---|
| Story Shorts (`moon-sick-day`, `cloud-employee`) | `am_adam` | 1.15x (`POST_SPEED=1.15`) | 0.2 s |
| Long explainer (`science-boom`) | `am_michael` | none (`POST_SPEED=1.0`) | 0.36 s |

`am_adam` at 1.15x is the Shorts setting: Kokoro speaks at `TTS_SPEED` 1.0, then the assembled master is sped up 1.15x. `am_michael` is the long-video voice, with `TTS_SPEED` 1.05 and `POST_SPEED=1.0`.

`engine/tts/gen_vo.py` reads `VOICE` (default `am_adam`) and the speaking rate from `TTS_SPEED`, then `SPEED`, then `1.0`. `scripts/sticky.sh` exports `TTS_SPEED` from `project.env`, so science-boom speaks at 1.05 without an extra variable. A voice id that does not start with `a` is sent as `en-gb`; the `am_*` voices are `en-us`. `POST_SPEED` is separate: the shell reads it from `project.env` and the speed pass uses it.

Generated takes are cached. A scene is synthesised again only when its `tts` text, `VOICE`, or speaking rate changes (the hash file is `vo/NN-name.hash`).

Numbers and unusual names go in `SUB` so Kokoro pronounces them while captions keep the spelling. See `examples/science-boom/script.src.py`.

## Audio

`engine/audio/mix.py` places the tightened voiceover `LEAD` frames into each scene, adds room tone, and adds the SFX the renderer logged in `scenes/sNN.events.json` (whoosh, cut, pop, tick, stamp, thud, ding, boom, and the others in that file). Call `C.sfx('pop', -22, 'key')` from scene code to log one.

`engine/audio/assemble.py` joins the scenes in `vo/scenes.json` order, adds a synthesised music bed, and masters with `limit.py`. Chapter times land in `<project>/chapters-1x.txt`.

## Thumbnails

Example stills in `examples/thumbnails/`. `plant-lawsuit` has a thumbnail only; there is no `examples/plant-lawsuit` project in this tree.

![The Moon Called in Sick](examples/thumbnails/moon-sick-day-thumbnail.jpg)

![Why there were so many scientists](examples/thumbnails/science-boom-thumbnail.jpg)

![Plant lawsuit](examples/thumbnails/plant-lawsuit-thumbnail.jpg)

Build one from a finished vertical video:

```bash
scripts/sticky.sh thumb examples/moon-sick-day 3.5 "SICK MOON|CALLED IN" "#B8E08A"
```

`engine/thumb2.py` grabs the frame at `t_sec` from `<slug>-<tag>-full.mp4`, scales it to 1080x1920, and writes `<project>/<slug>-thumbnail.jpg`. The layout (caption band, two title lines, the STICKY CONCEPT badge) is the vertical Shorts layout.

## Known limits

- The voice stage (`scripts/sticky.sh vo`) and the full build (`build` / `all`) are untested in this layout. `python3 scripts/make_scenes.py` only rewrites `vo/scenes.json` from the script file.
- The thumbnail maker (`engine/thumb2.py`) only does the vertical 1080x1920 layout.
- Scene code is written for one design space. Shorts use 1080x1920 coordinates. Long videos use 1920x1080. `ASPECT` selects the canvas, not a second composition.
- `SMOOTH=1` only produces a 48 fps final file when `POST_SPEED` is not `1` or `1.0`. The 1x master from `assemble.py` is always 24 fps.
- Not in the repo: the Kokoro model files (~340 MB, `scripts/download_models.sh`) and the faster-whisper `small.en` model (downloaded on first use).

## Fonts and licences

`engine/vsrc/fonts/`: Luckiest Guy and Permanent Marker (Apache License 2.0), Patrick Hand SC (SIL Open Font License 1.1). Kokoro-82M weights are Apache-2.0. This repository is MIT; see `LICENSE`.
