# Sticky Concept: visual style sheet (v4), LOCKED

**Status: LOCKED as the channel style** on 1 Dec 2026 (IST). The user approved the v4 style frames ("Yep exactly like this!"). **v4 replaces v3.** Do not build new shots with the Blender low-poly sets.

History: v1 flat graph-paper frames were rejected as looking "like PPT". v2 AI-generated 3D was rejected as "too 3D and AI generated, not a stickman". v3 (flat cards in Blender low-poly sets) was rejected on 1 Dec 2026: "No I don't want this type of 3d, it's alright if it's 2d but with good drawings not ppt". The full v3 sheet is kept below as a record. There is no separate `style-sheet-v3-archive.md` in this repo.

## The look (v4): illustrated 2D

A rich hand-drawn 2D explainer look, in the spirit of Kurzgesagt or Oversimplified / TED-Ed, with richer detail. Everything is drawn in code on an HTML canvas (`engine/vsrc/`). No Blender, no 3D renders, and no image models.

- **Backgrounds:** detailed drawn scenes.
  - **Linework:** confident ink lines that vary in weight and get heavier on the shadow side.
  - **Shading:** layered paint, with cel-shadow crescents, soft gradients, dry-brush texture, hatching and film grain.
  - **Depth:** atmospheric perspective (haze and cooler, lighter values toward the back), glows, rim light, and light shafts.
- **Depth for motion:** each scene is split into parallax layers (back, mid, character, blurred foreground). The camera moves by sliding and scaling the layers. There is no 3D render, so a shot renders in about 0.2 s per frame.
- **Characters** (`engine/vsrc/chars-kit.js`; the earlier Sticky and Babbage cast is still in `engine/vsrc/chars.js`) follow caesar's stickman rules: a big cream round head (`#FFF8F0`) with a thick brush outline (`#2C2118`), thin stick legs and arms with small round hands, chunky clothes and one signature prop.
  - **v4 faces are BIG and expressive:** large outlined eyes with highlights, thick brush brows, a small nose, an open mouth with tongue and teeth, blush, and sweat drops.
  - **Shading on characters:** the head gets one subtle cel crescent plus a scene rim light and is never shaded like a sphere. Clothes get cel shading, folds and a ribbed hem. Every character casts a floor shadow so it sits in the scene.
  - **Expressions:** calm, smug, grin, shock, wow, worried, proud.
  - **Poses:** idle, phone, point, shock (hands on head), wow (arms out).
  - **Motion:** pose changes are snappy, stickman-style, with a squash-and-stretch hop. Breathing is a ±1.5% Y-scale about the feet. Blinks run 5 frames.
- **Sticky:** a coral sticky-note cap (`#E25A3C`, fold `#F4A88F`), a teal top (`#2B6B73`) with a coral pocket, and a phone prop.
- **Babbage:** a top hat with a gold band, a charcoal frock coat with gold buttons, a cravat, and grey mutton-chop sideburns.
- **Lettering in the world:** drawn in code (Luckiest Guy for tickets and plates, Patrick Hand for small labels). It is never painted by an image model.

## Reference frames (v4)

The old stills and clips (`style-v4/01-eniac-room.png`, `style-v4/02-babbage-workshop.png`, `style-v4/03-which-was-first.png`, `style-v4/parallax-test.mp4`, `ep01-first-computers/hook-v4.mp4`) are not in this tree. The drawing code they came from is here:

| Code | What it is |
| --- | --- |
| `engine/vsrc/workshop.js` | Babbage's workshop frame (`frame2`) |
| `engine/vsrc/ep/sets.js` | rooms and the ENIAC-style panel |
| `engine/vsrc/chars-kit.js` | the cast the videos draw |
| `engine/vsrc/ink.js` | brush toolkit |
| `engine/vsrc/sh/<slug>/` | vertical Short scenes (`p.js`). The slug matches `examples/<slug>` |
| `engine/vsrc/sb/<slug>/` | 16:9 long-video scenes (`scenes.js`) |

## Pipeline (v4)

1. Write `examples/<slug>/script.src.py` and run `python3 scripts/make_scenes.py examples/<slug>`.
2. Draw the scenes in `engine/vsrc/sh/<slug>/p.js` (Shorts) or `engine/vsrc/sb/<slug>/scenes.js` (16:9). The brush toolkit is `engine/vsrc/ink.js`. The cast is `engine/vsrc/chars-kit.js`.
3. Animate in JS: camera keys, pose and expression switches, blinks, breathing. Character lip-sync still comes from the mouth track in `actor()`. Talking props use `talkMouth` from `engine/vsrc/sh/smooth.js` (a small eased opening, about 3 cycles a second). Do not snap a prop mouth open and shut with `(e % 8) < 4`.
4. Render with `scripts/sticky.sh build examples/<slug>`. That runs `engine/vsrc/render.mjs` in headless Chrome and pipes frames to ffmpeg (H.264, yuv420p).
5. Voice is Kokoro (`scripts/sticky.sh vo`). Word timings are faster-whisper. Captions are drawn by the renderer. A human reviews every cut.

## What not to do (v4)

- No Blender sets, no 3D renders, no image-model art for characters or scenes.
- Don't shade heads like spheres, and don't make the cast look like clay or vinyl 3D.
- No flat, empty "slide" backgrounds. Every scene needs drawn detail, depth layers and lighting.
- Don't copy another channel's mascot or caesar's kit drawings.

---

# Archive: v3 (superseded by v4)

The folders named below (`style-v3/`, `style-v2/`, `style-frames/`, `ep01-first-computers/`) are the old layout. They are not in this repo. The v4 code that replaced them is under `engine/vsrc/`.

**Status: LOCKED as the channel style** on 30 Nov 2026 (IST), after the v3 workshop stills and the 6-second camera push-in were approved.

**v2 was rejected** (30 Nov 2026). The user called it “too 3D and AI generated and definitely not like a stickman.” The brief is to *add depth to the 2D*, not to make the characters 3D.

v1 (flat graph-paper frames in `style-frames/`) is retired. v2 stills in `style-v2/` are kept only as a rejected record. **v3 is the look.** All current art lives in `style-v3/`. Do not go back to v1 or v2, and do not use an image model for characters or scenes.

No character or scene in this version was made with `GenerateImage`. Characters are drawn in Python as flat vectors (SVG + transparent PNG). Sets are modelled and rendered in Blender (4.5 LTS).

### The idea

The picture is **2.5D**: fully flat 2D character *cards* (billboards / image planes) standing inside a simple stylized low-poly 3D set, casting soft shadows, with a fairly wide-angle camera that can move through the room.

- **Characters** are stickmen with costume shapes. A big round head, a thick dark outline, a flat cream fill, at most one subtle flat shadow shape on the head. Faces are dots, brow strokes, and small mouth lines. Bodies are small flat-coloured costume shapes. Arms and legs are thin dark stick lines with tiny round feet. There is **no 3D shading on the characters**, they are never rendered as 3D, and they have no hands — or only tiny nubs.
- **Sets** are clean, stylized, low-poly 3D: flat or lightly textured materials (wood grain, brick), soft simple lighting, gentle shadows. Not photoreal, not “AI glossy.” Close-up 3D props can carry **real modelled 3D text** (engraved or raised), never AI-generated lettering.

This is an original Sticky Concept cast. Do not copy other explainer channels’ mascots (no red baseball cap, no yellow overalls).

### The host: Sticky

Sticky is the only recurring mascot. Keep the coral sticky-note cap and the teal top, drawn as a flat stickman.

- **Head:** a perfectly round flat disc, about half the total body height. Fill `#FFF8F0`. One small, flat, pale shadow patch on the lower-right rim — a shape, not a gradient or a sphere shade.
- **Outline:** thick dark chocolate-brown (`#2C2118`) around the head, cap, and costume. Thinner on stick limbs.
- **Face:** black dot eyes, short brow strokes, a simple mouth line. No cheeks, no nose, no 3D highlight.
- **Signature hat:** a folded coral-terracotta sticky note (`#E25A3C`) worn as a paper cap, slightly cocked to the right, with a lighter flat fold triangle (`#F0A08A`). This is the brand mark.
- **Body:** a small rounded rectangle in a deep teal top (`#2B6B73`) with one coral square patch pocket.
- **Limbs:** thin dark stick lines that come out of the *sides* of the torso, never drawn across the chest. No hands, or only a tiny nub. Tiny round feet.
- **In the 3D set:** Sticky is a transparent-background PNG on an unlit image plane (emission + alpha). The card stays flat. The plane casts a soft shadow on the floor.

Files: `style-v3/characters/sticky-{calm,grin,shock,thinking,worried,proud}.{svg,png}` and the sheet `style-v3/characters/sticky-expression-sheet.jpg`.

#### Expressions

| Name | Face and pose |
| --- | --- |
| Calm | small closed smile, arms hanging at the sides |
| Grin | wide closed smile, same rest pose |
| Shock | round O mouth, raised brows, one flat blue sweat drop |
| Thinking | one brow down, flat mouth, right stick raised beside the head |
| Worried | downward frown, slightly angled brows, rest pose |
| Proud | wider smile, one stick arm out presenting |

Swap only the face and the limb pose. Never change the cap, top, pocket, or head size mid-episode.

### Episode 1 supporting cast

Roles come from hats and costumes, not from realistic portraits. Do not try to make anyone look like the historical person. Draw them the same way as Sticky: flat cutouts, stick limbs, costume as flat colour shapes.

| Character | Costume cue | File |
| --- | --- | --- |
| Charles Babbage | tall black top hat with a thin gold band, charcoal frock coat, three gold buttons, flat dark sideburns | `style-v3/characters/babbage.{svg,png}` |
| Ada Lovelace | deep plum dress, gold sash, a small plum bonnet with a gold rosette, a flat paper pamphlet | `style-v3/characters/lovelace.{svg,png}` |

Later episodes can add a Bletchley codebreaker, a transistor-era engineer, and the ENIAC Six in the same flat cutout language (costume only, no portraits). See the lineup `style-v3/characters/cast-lineup.jpg`.

### Palette

| Name | Hex | Use |
| --- | --- | --- |
| Paper cream | `#F6F0E4` | Studio sheets, tickets |
| Head cream | `#FFF8F0` | Character heads (flat) |
| Head shadow | `#F0E6D4` | One flat rim patch on the head, optional |
| Ink brown | `#2C2118` | Outlines and stick limbs |
| Coral | `#E25A3C` | Sticky’s cap and pocket, hooks, CTA underlines |
| Cap fold | `#F0A08A` | Flat lighter triangle on the sticky-note cap |
| Teal | `#2B6B73` | Sticky’s top |
| Brass gold | `#C9922A` | Gears, nameplates, warm metal props |
| Plum | `#6B2D4A` | Lovelace’s dress and bonnet |
| Coat | `#2A2C33` | Babbage’s frock coat |
| Wood | `#8B5A2B` | Workshop floors and benches |

Keep heads cream in every scene. The 3D set can be warmed by the lighting; the character *card* itself is unlit, so the drawing never turns orange or blue.

### Shapes, outline, and shading

- **Heads:** flat circles. Always the same radius. At most one subtle flat shadow shape. Never a sphere, never a gradient, never a specular highlight.
- **Bodies:** small flat costume shapes with a thick outline. No fabric shading.
- **Limbs:** thin dark sticks. Tiny round feet. No hands, or a tiny nub only.
- **Outlines:** even, dark brown, thicker on heads than on costume, thinner on sticks.
- **3D sets:** no character-style outline on walls, machines, or furniture. Soft area / sun lighting, gentle shadows, flat or lightly textured materials (stylized wood grain, running-bond brick). Brass is metallic but *rough* (not chrome, not AI-glossy).
- **Colour management:** render with the **Standard** view transform, not AgX or Filmic, so the picture stays graphic.
- **Camera:** fairly wide (around 28–35 mm on a 36 mm sensor) for room shots; tighter (50–55 mm) for an engraved prop. A slow push or pan rather than a hard cut where the depth should be felt. No cinematic shallow depth of field on the characters.

### How a shot is built

1. Draw the character in code (`style-v3/characters/draw_characters.py`) as SVG and a transparent PNG.
2. Model the set in Blender (`style-v3/blender/build_workshop.py`). The Episode 1 set is a Victorian workshop: wooden floor, brick dado, plaster walls, a window onto a pale blue sky with simple flat clouds, a workbench, and a stylized low-poly brass Difference Engine (cylinders of stacked gears in an iron frame).
3. Stand the character PNGs in the set as image-plane billboards, facing the camera, unlit, alpha-clipped, **casting soft shadows**.
4. Engrave or raise close-up lettering as real 3D text (Playfair Display SC on the Difference Engine nameplate). Never paint words into an AI still.
5. Render in Blender. On this box, EEVEE Next cannot cast shadows (no GPU / DRI), so stills and the camera move are rendered in **Cycles CPU** with denoising, which keeps the same simple materials and gives the cards a real floor shadow.

### Sample scenes — Episode 1 workshop

All three stills are 16:9, 1920×1080, plus JPEG previews of the same frames.

| Shot | File | What it shows |
| --- | --- | --- |
| Wide | `style-v3/renders/01-wide-workshop.png` | The whole workshop. Lovelace, Babbage, and Sticky as flat cards around the Difference Engine. Soft shadows on the floor. Window, bench, brick dado. |
| Medium | `style-v3/renders/02-medium-babbage-sticky.png` | Babbage and Sticky by the engine. The nameplate is already legible. |
| Close-up | `style-v3/renders/03-closeup-plate.png` | The brass plate with modelled 3D type: **DIFFERENCE ENGINE No.1**. |
| Push-in | `style-v3/renders/pushin.mp4` | A 6-second, 24 fps, 1280×720 camera push from the wide angle toward the engine, to prove the 2.5D depth. |
| Episode 1 hook | `ep01-first-computers/hook-v3.mp4` | 18.00 s, 24 fps, 1280×720, H.264 yuv420p, silent. Sticky holds a phone; the camera pulls back to a glowing ENIAC-style tube wall marked 30 TONS and unfinished brass gears; a ticket pops up: WHICH WAS FIRST? |

The Blender file is `style-v3/blender/ep01-workshop.blend`. Stylized textures (wood, brick, plaster, sky) sit in `style-v3/blender/textures/`.

### Type and captions

- **In the world:** only modelled 3D text, on props that would really be lettered (a nameplate, a machine, a carved inscription).
- **On screen, in the edit:** Inter or a clean grotesque for titles and lower-thirds, added in the editor, never baked into a rendered still as a fake poster.
- **Do not** generate captions, titles, or source tickets with an image model.

### Pipeline (v3)

1. Script and storyboard as usual (`ep01-first-computers/script.md`).
2. Draw or reuse flat character cards in `draw_characters.py`. New expressions are new faces on the same rig, exported as transparent PNG.
3. Build or reuse a low-poly set in Blender. Place the cards. Animate the *camera* (and later, simple card swaps or a light limb pose change) — do not rig a 3D character mesh.
4. Render stills or a camera move from Blender (Cycles CPU is the reliable path on a machine without a GPU; EEVEE Next is fine for look-dev if shadows work on the artist’s machine).
5. Edit in DaVinci Resolve or ffmpeg. Voice from a recorded take or ElevenLabs (optional). Bed from the YouTube Audio Library.
6. Captions and source tickets are added in the edit.
7. Human review of every script and every cut before upload.

Free stack: Blender, Python/Pillow, ffmpeg or DaVinci, Whisper, YouTube Audio Library. Optional ElevenLabs.

### What not to do

- Do not shade Sticky’s head like a sphere, or render the cast as clay, vinyl, or 3D puppets. That was v2, and it was rejected.
- Do not use `GenerateImage` (or any image model) for characters or scenes.
- Do not copy another channel’s mascot.
- Do not make the set photoreal, glossy, or heavily depth-of-field “cinematic.”
- Do not put 3D shading, rim lights, or fabric wrinkles on the character cards.
- Do not invent historically loaded likenesses; costume and props do the work.
