# Sticky Concept: generation guide

Everything needed to make a Sticky Concept video from nothing: what the channel is, the exact stack, the formats, the voice, the look, the animation rules, the script formulas, QA and delivery. Read this with `README.md` (commands and `project.env`) and `docs/STYLE-BIBLE.md` (drawing recipe). A short, prompt-ready version for AI assistants is `docs/CHATBOT_HANDOFF.md`.

No video files live in this repo. Rendered MP4s are produced locally and shared by file host (Gofile) only.

## 1. What Sticky Concept is

A faceless explainer and Shorts channel hosted by **Sticky**, a stickman with a coral sticky-note cap. Everything is drawn in code (HTML Canvas 2D in headless Chrome). There are no image models, no 3D, no stock footage, no video assets.

Three content lanes share one engine:

| Lane | Format | Voice | Example in repo |
|---|---|---|---|
| A. Goofy / brainrot story Shorts (fiction) | vertical 9:16, ~50 s | Kokoro `am_adam`, 1.15x | `examples/moon-sick-day`, `examples/cloud-employee` |
| B. Science / curiosity (Shorts and long) | Shorts vertical ~50 s; long 16:9 ~7 min | `am_adam` 1.15x (Shorts), `am_michael` (long) | `examples/science-boom`, `docs/script-library/science-shorts/` |
| C. University course explainers | long 16:9, ~7-8 min per unit | `am_michael` | `docs/script-library/course-ai-automation/` |

## 2. Production stack (all free, all local)

| Stage | Tool |
|---|---|
| Script | plain `script.src.py` (Python literals) -> `vo/scenes.json` |
| Voiceover | Kokoro-82M via `kokoro-onnx` (CPU, Apache-2.0). Models: `scripts/download_models.sh` (~340 MB) |
| Word timing | `faster-whisper` `small.en` (downloads on first use) |
| Drawing | Canvas 2D in headless Chrome/Chromium through `puppeteer-core` (`engine/vsrc/render.mjs`) |
| Video encode | `ffmpeg` (x264, yuv420p, CRF 16 for scene renders) |
| SFX and music | numpy-synthesised (no samples). `engine/audio/mix.py`, `assemble.py` |
| Loudness | `engine/audio/limit.py`: -14 LUFS integrated, true peak at most -1 dBTP |
| Thumbnails | `engine/thumb2.py` (Pillow, Luckiest Guy font) |

Install:

```bash
# Node 18+, Python 3.10+, ffmpeg + ffprobe, Chrome or Chromium on PATH (or CHROME_PATH=...)
npm install
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt     # kokoro-onnx, faster-whisper, soundfile, numpy, scipy, pillow
scripts/download_models.sh          # kokoro-v1.0.onnx + voices-v1.0.bin -> models/
```

Voice history: the first plan used ElevenLabs (voice "George", a British storyteller). On 3 Dec 2026 the owner asked for a free voice instead, so everything moved to local Kokoro. Do not reintroduce a paid TTS. Kokoro voices tried: `am_adam`, `am_michael` (the two in use), `am_onyx`, `am_fenrir`, `bm_george`, `bm_fable`.

## 3. Format specs

| | YouTube Short | Long explainer / episode |
|---|---|---|
| Aspect | **vertical 9:16, 1080x1920** | **16:9, 1920x1080** |
| `project.env` | `KIND=sh ASPECT=portrait` | `KIND=sb ASPECT=landscape` |
| Voice | `am_adam`, `TTS_SPEED=1.0`, then `POST_SPEED=1.15` on the master | `am_michael`, `TTS_SPEED=1.05`, `POST_SPEED=1.0` |
| Pause cap `TIGHTEN` | 0.2 s | 0.36 s |
| `LEAD` / `TAIL` frames | 2 / 3 | 4 / 6 |
| Frame rate | 24 fps; `SMOOTH=1` gives 48 fps (needs POST_SPEED != 1) | 24 fps |
| Length | ~45-55 s (~160-200 words) | ~6-8 min (~1100-1260 words) |
| Scenes | 5-7 | 12-15 |

**A Short must be vertical.** A 16:9 tickle Short was rejected on 3 Dec 2026 and re-made vertical. Long videos must not be vertical. Shorts were first spec'd at 1.1x and changed to **1.15x** on 4 Dec 2026.

Scene code is written for one design space: Shorts use 1080x1920 coordinates, long videos 1920x1080. `ASPECT` picks the canvas; it does not re-compose a scene.

## 4. Step by step

```bash
mkdir examples/<slug>                              # slug = folder name = scene-code folder name
# write examples/<slug>/script.src.py and project.env (copy an example)
mkdir engine/vsrc/sh/<slug>                        # Short; use engine/vsrc/sb/<slug> for long
# write p.js (Short) or scenes.js (long) exporting b01..bNN, one per scene
python3 scripts/make_scenes.py examples/<slug>     # script -> vo/scenes.json
scripts/sticky.sh sheet examples/<slug>            # stills only, no audio: check composition fast
scripts/sticky.sh vo    examples/<slug>            # Kokoro -> tighten -> whisper -> data/sNN.js
PAR=3 scripts/sticky.sh build examples/<slug>      # render -> mix -> assemble -> speed pass -> preview -> QA
scripts/sticky.sh thumb examples/<slug> 3.5 "LINE ONE|LINE TWO" "#B8E08A"   # vertical thumbnail
```

`build` is resumable (a scene with `scenes/sNN.events.json` is skipped). Rerun after fixing a scene by deleting that scene's `events.json`.

Always run `sheet` before `vo`/`build`: it catches layout mistakes for free.

## 5. Voice and pacing rules

- Shorts: Kokoro `am_adam`, speak at 1.0, **speed the final master 1.15x** (video `setpts`, audio `atempo`). Fast, punchy, no dead air: pauses capped at 0.2 s.
- Long videos and course explainers: Kokoro `am_michael`, speed 1.05, no post speed-up, pauses capped at 0.36 s. Calm, clear, "storytelling" read.
- Captions show `text`; Kokoro says `tts`. Fix mispronunciations with `SUB = [("Schrödinger", "Shroedinger"), ("1859", "eighteen fifty-nine")]` instead of changing the caption.
- Write for the ear: short sentences, one idea per sentence, contractions, numbers written so they read well (`SUB` for years and big numbers), no parentheses, no unpronounceable symbols.
- VO is cached per scene by hash of text + voice + speed. Changing the text of one scene re-synthesises only that scene.

## 6. Captions and lip-sync

- **Word-by-word captions**: `faster-whisper` timestamps each word; `make_data.py` groups them into short caption chunks and writes them into `data/sNN.js`.
- Captions sit in a fixed band (portrait: about y 1270-1470, centred); keep key art out of it.
- **Portrait safe areas**: avoid top ~10% (y < 192), bottom ~20% (y > 1536) and right ~15% (x > 918), where the Shorts UI covers the frame.
- **Lip-sync**: Sticky's mouth follows the generated mouth track (`closed`, `small`, `open`, `wide`, `O`) automatically when drawn with `sticky()` / `actor()` with `talk: true`. Mouth size is scaled by `MOUTH_SCALE` (1/3) in `engine/vsrc/chars-kit.js`.
- Tie shots to narration with cues: `c('phrase')` returns the frame the phrase starts. It throws `cue not found` if the words are not in that scene, which is a useful check.

## 7. Visual style (v4, locked 1 Dec 2026)

Rich illustrated 2D, in the spirit of Kurzgesagt, Oversimplified or TED-Ed, drawn in code. The channel went through four looks, and the owner rejected three:

| Version | Verdict |
|---|---|
| v1 flat graph-paper | rejected: "looks like PPT" |
| v2 AI-generated 3D | rejected: "too 3D and AI generated, not a stickman" |
| v3 flat cards in Blender low-poly sets | rejected 1 Dec 2026: fine if 2D, but "good drawings, not PPT" |
| **v4 illustrated 2D, code-drawn** | **approved and locked** ("Yep exactly like this!") |

Never use Blender, 3D renders, AI image models, flat slide-like cards or graph paper. Lettering inside the scene is drawn in code, never painted by a model.

Core look (details in `docs/STYLE-BIBLE.md`, reference stills in `docs/assets/style-frames/`):

- Confident ink lines (`#2C2118`, never pure black) that vary in weight and get heavier on the shadow side.
- Layered paint: cel-shadow crescents, soft gradients, dry-brush texture, hatching, film grain, atmospheric haze for depth, rim light and light shafts.
- Parallax layers (back, mid, character, blurred foreground) so the camera can drift.
- Characters: big cream round head `#FFF8F0` with a thick brush outline, thin stick limbs, small round hands, chunky clothes, one signature prop, big expressive faces (outlined eyes with highlights, thick brows, tongue and teeth, blush, sweat drops), and a floor shadow so they sit in the scene.
- **Sticky**: coral sticky-note cap `#E25A3C` (fold `#F4A88F`), teal top `#2B6B73` with a coral pocket. Expressions: calm, smug, grin, shock, wow, worried, proud, laugh, angry, sad, thinking, shy. Poses: idle, phone, point, shock, wow and more. See `docs/assets/character/`.
- Supporting cast: Babbage (top hat, charcoal frock coat, gold buttons, mutton chops), Lovelace.
- Fonts: Luckiest Guy (tickets, plates, titles), Permanent Marker, Patrick Hand SC (small labels).
- Pose changes snap with a squash-and-stretch hop; breathing is +/-1.5% Y-scale about the feet; blinks last 5 frames.

## 8. Animation and smoothness rules

1. **Never hard-cut when a move will do.** Use eased motion (`eio`, `slide`), slow camera drift (`drift(i, z0, z1, d)`, alternate direction every shot), eased punch-ins (`punch2`) and whip transitions (`trans: 'whip'`) instead of pure cuts.
2. **Everything idles.** Characters and props get `bob()` / `breathe()` secondary motion so no frame is ever static.
3. Shots in Shorts average ~1.4-1.7 s. Change something visually every 1-2 seconds (new shot, camera move, prop, expression).
4. Camera keys are `[[frame, cx, cy, zoom], ...]` in design-space pixels.
5. `SMOOTH=1` renders the half-frame midpoints and writes a 48 fps stream. This is the "batch 3" smooth style used from Short 07 onward.
6. Use seeded randomness (`rng(seed)`) so lines do not boil from frame to frame.
7. Add SFX with `C.sfx('pop', -22, 'key')`; the renderer also logs whoosh and cut sounds on transitions.

### Critical rule: talking-prop mouths (the 48 fps fix, 9 Dec 2026)

In the first 48 fps Shorts (07-09) the owner said the mouth action was "too much". Older 24 fps videos were fine. Cause: talking props (cloud, fridge, shadow...) snapped fully open and shut every 4 frames, like `mouth: (e % 8) < 4 ? 0.5 : 0`, which at 48 fps flaps far too fast and too wide.

**Rule:** never toggle a prop mouth with a frame modulo. Use the eased helper:

```js
import { talkMouth } from '../smooth.js';      // also re-exported by sh/lib.js
// e = shot frame (t.lf)
cl(ctx, e, x, y, s, { mouth: talkMouth(e) });   // 0..0.25, ~3 cycles/s, slight wobble
// options: talkMouth(e, { max: 0.25, fps: 24 })
```

`mouth: 0` stays closed. Keep the maximum around 0.25. Sticky's own mouth uses the mouth track and `MOUTH_SCALE` (1/3), not this helper.

## 9. Audio and QA

- Per scene: VO placed `LEAD` frames in, room tone, SFX from `events.json`. Assembled with a soft synthesised music bed. Mastered to **-14 LUFS, true peak <= -1 dBTP**.
- `scripts/sticky.sh qa` checks: no black frames, no frozen frames, loudness, ffprobe info, a 24-frame contact sheet and A/V sync (caption word times vs whisper; healthy median is within about +/-15 ms, all 9 Shorts so far landed at +2 to +12 ms).
- Pass bar for delivery: no black/freeze, -14 LUFS (+/-0.2), TP <= -1.0, A/V sync median under ~15 ms, every word captioned.
- Always look at 3-5 stills from the contact sheet. Do not skip this.

## 10. Content formulas

### A. Goofy / brainrot story Short (fiction)

Total ~180-200 words, 7 scenes, ~50 s at 1.15x. See `docs/script-library/story-shorts/`.

1. **Hook (10-15 words):** the absurd premise stated flat. "Gary the toaster has one dream. And it is not toast."
2. **Setup (1-2 scenes):** the routine, with concrete silly images.
3. **Escalation (2-3 scenes):** it gets worse or more committed. Rule of three. A deadpan line from the absurd character.
4. **Turn / payoff (1-2 scenes):** the premise pays off in a way that is bigger and weirder than expected.
5. **Final line + CTA (last scene):** a button joke, then "Follow Sticky Concept for more weird stories."

Style: deadpan narrator, Sticky as the straight man reacting (shock, worried, smug), everyday objects or concepts as characters (toaster, pigeon, sock, moon, elevator, plant, cloud, fridge, shadow), no meanness, no brand names, family friendly. One new visual gag per scene.

Built so far: toaster-pilot, pigeon-mortgage, sock-returns, moon-sick-day, elevator-do-not, plant-lawsuit, cloud-employee (first 48 fps), fridge-party, shadow-quits.

### B. Science / curiosity (Shorts and long)

- Short (5 scenes, ~160-220 words): question hook that the viewer has felt ("Why can't you tickle yourself?") -> the name or trick -> the real evidence (named study, year, number) -> the "why does it matter" -> a one-line punchline or fix + "Follow Sticky Concept for more."
- **Fact-check everything with a web search and name the source in the script header** (study, authors, year, journal). Never invent numbers. Say "one idea is..." for open science.
- Long (12-15 scenes, `science-boom`): open with a quick quiz or contradiction, include an explicit **fact-check scene**, make every scene **self-contained** (own hook and payoff, no "as we said earlier") so scenes can be cut as clips, end with a recap. Topic examples built: first computers (Episode 1), why you cannot tickle yourself, entropy and why time only moves forward, why so many famous scientists appeared 1859-1926.
- Library: `docs/script-library/science-shorts/` and `long-explainers/`.

### C. University course explainer series

Narrated by Sticky, `am_michael`, 16:9, built from the course notes or booklet the owner supplies.

- **Foundation of AI and Automation, Units 1-4** (built): Unit 1 Introduction to AI, Unit 2 Intelligent Agents and Problem Solving, Unit 3 Introduction to Robotics and Automation, Unit 4 Applications of Robotics and Future Trends. Scripts in `docs/script-library/course-ai-automation/`.
- **Computational Design Thinking, Units 1+** (commissioned 5 Dec 2026, same style and voice, starting with Unit 1): source is the course materials and booklet; the question bank in the materials shows what the exam asks. Follow the same structure as the AI units.
- Structure: hook question -> definition scenes ("write this one down") -> named lists numbered out loud ("Six techniques. One, ...") -> comparison scenes -> **"Unit N in One Minute" recap as the final scene**. About 14-15 scenes, 1100-1300 words, 7-8 min. Call out the definitions an exam asks for. Include chapters in the description (`0:00 Title`, one line per scene).

## 11. Deliverables checklist (every video)

1. **Master video** (1080x1920 or 1920x1080), QA passed. Uploaded to **Gofile** (never committed to git); share the link.
2. **Thumbnail**: Shorts 1080x1920 JPG via `thumb2.py`; long videos 1280x720 PNG/JPG, with a short hook line and a strong Sticky expression (see `docs/assets/thumbnails/` and `docs/metadata-samples/ep01-titles-v2.md`).
3. **Title**: under ~60 characters for long videos, curiosity-led and honest; Shorts end with `#Shorts`.
4. **Description**: 2-4 sentence hook, "Hosted by Sticky, from Sticky Concept.", chapters (long videos), hashtags. See `docs/metadata-samples/`.
5. A 720p low-bitrate preview (under ~25 MB) for quick review.

Gofile upload (no account needed for a guest upload):

```bash
curl -sS -X POST "https://upload.gofile.io/uploadfile" -F "file=@final.mp4;type=video/mp4" -o gofile.json
# the response JSON has data.downloadPage; retry up to 3 times on failure
```

Do not publish to YouTube for the owner unless asked; never create anything under his YouTube account without an explicit instruction.

## 12. Lessons learned

- Vertical for Shorts, always. 16:9 for long. Do not mix.
- Pick style once and keep it: the owner approved v4 and wants consistency over experimentation.
- Preview stills (`sticky.sh sheet`) before burning render time. Use `PAR` to render scenes in parallel.
- The 48 fps path renders extra half-frame samples (more render time); use it for Shorts only.
- Hard mouth toggles look wrong at high frame rates (see section 8).
- Pauses inflate runtime; cap them (`TIGHTEN`) rather than speeding everything up.
- Check the `cue not found` errors early; they mean the script text and the scene code drifted apart.
- Keep `.gitignore` strict: no `*.mp4`, `*.mov`, `*.wav`, `*.mp3`, no model files, no `scenes/` renders.
- Known gaps: thumbnails are Shorts-layout only in `thumb2.py`; long-video thumbnails were composed separately. The full voice stage and `build` were validated on the original working tree; if a clean clone misbehaves, run `scripts/sticky.sh sheet` first, then `vo`, and read the first error.
