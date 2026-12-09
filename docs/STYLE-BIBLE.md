# Sticky Concept: Style Bible (v4, illustrated 2D)

This is the complete recipe for the approved Sticky Concept look. You can hand it to any new AI model or developer and they should be able to reproduce the exact style and pipeline. Every number below comes from the working code in `engine/vsrc/` (brush, cast, workshop, and the episode runner in `engine/vsrc/ep/`) and `engine/vsrc/chars-kit.js` (the character kit). The code always wins over this document, so read the source when in doubt.

**One-line summary:** a rich hand-drawn 2D explainer look. Stick characters with big round cream heads and huge expressive faces stand in detailed, painterly, lit backgrounds. The backgrounds are split into parallax layers so the camera can glide. Everything is drawn procedurally in JavaScript on an HTML `<canvas>`, rendered frame by frame in headless Chrome, and encoded with ffmpeg. There are no 3D renders and no AI-generated images.

---

## 0. Hard rules (do / don't)

| Do | Don't |
| --- | --- |
| Draw everything in code (canvas 2D paths, gradients, compositing) | Use Blender, three.js, any 3D render, or an image-generation model for characters or scenes (v2 was rejected as "too 3D and AI generated") |
| Add depth with layered 2D: parallax, haze, glows, rim light, cast shadows, foreground blur | Make the characters 3D, shade heads like spheres, or give them a clay or vinyl look |
| Fill every scene with drawn detail: props, texture, lighting, dust | Use flat, empty "PowerPoint" backgrounds (v1 was rejected as "like PPT") |
| Use variable-width ink outlines that get heavier on the shadow side | Use uniform 1px vector strokes or no outline at all |
| Keep faces BIG, readable and funny | Use tiny dot eyes or neutral faces in key moments |
| Snap from pose to pose with holds, hops and squash | Use slow, floaty tweens for acting |
| Use one signature marker and one prop per character | Copy another channel's mascot, caesar's kit drawings, or real logos |

History: v1 flat graph-paper frames were rejected. v2 AI 3D was rejected. v3 (flat cards in Blender low-poly sets) was rejected with the note "it's alright if it's 2d but with good drawings not ppt". **v4, this style, was approved** with "Yep exactly like this!"

---

## 1. Rendering stack and exact commands

- **Runtime:** Node 18 or newer plus `puppeteer-core`. Run `npm install` at the repo root. `engine/vsrc/render.mjs` resolves the package from the root `node_modules`.
- **Browser:** `engine/vsrc/render.mjs` launches Chrome as `headless: 'new'` with `--no-sandbox --disable-gpu`. It uses `CHROME_PATH` if set, otherwise `google-chrome`, `google-chrome-stable`, `chromium`, or `chromium-browser` on `PATH`, otherwise `/usr/bin/google-chrome`, `/usr/bin/chromium`, or the macOS Chrome app path. No GPU is required.
- **Page:** `engine/vsrc/index.html` loads three fonts with `@font-face`, imports `main.js` as an ES module, exposes it as `window.M`, waits for `document.fonts.load(...)`, and then sets `window.ready = true`. `?aspect=landscape` selects the 16:9 design space. The default is portrait 9:16. `main.js` re-exports the episode entry points in `engine/vsrc/ep/main.js`.
- **Server:** `engine/vsrc/render.mjs` starts a tiny `http` server on `127.0.0.1:<random port>` that serves `engine/vsrc/` with no cache. It opens the page, waits for `window.ready`, and calls `page.evaluate(() => window.M[fn](...args))`. Every drawing function returns `canvas.toDataURL('image/png')`. Node decodes the base64 and writes the PNG or pipes it to ffmpeg.
- **Video:** `node render.mjs ep <out.mp4> '["sh-<slug>-NN",width]'` calls `epSetup`, which returns the frame count N, then `epFrame(i)` for i = 0..N-1 and pipes each PNG into ffmpeg. `HI=1` also writes `<out>.hi.mp4` at 48 fps with a half-frame sample between frames. `node render.mjs epStills <outDir> '["sh-<slug>-NN",width,[frames]]'` writes still PNGs.

```
ffmpeg -y -loglevel error -f image2pipe -framerate 24 -i - -c:v libx264 -pix_fmt yuv420p -crf 16 -preset medium -movflags +faststart out.mp4
```

- **Delivery format:** the scene renderer writes 24 fps. Portrait (`ASPECT=portrait`, `KIND=sh`) draws in a 1080x1920 design space and scales to the requested width (default 1080, so 1080x1920). Landscape (`ASPECT=landscape`, `KIND=sb`) draws in a 1920x1080 design space (default width 1920). `engine/vsrc/ep/core.js` keeps the scale factor `K = width / designWidth`. Voice, music, and SFX are mixed later by `engine/audio/`. The usual entry point is `scripts/sticky.sh`, not `render.mjs` by hand.

Commands (from the repo root, after `npm install`; scene data must already exist under `engine/vsrc/sh/<slug>/data/`):

```bash
cd engine/vsrc
ASPECT=portrait node render.mjs ep ../../examples/moon-sick-day/scenes/s01.mp4 '["sh-moon-sick-day-01",1080]'
node render.mjs epStills /tmp/stills '["sh-moon-sick-day-01",360,[0,40,80]]'

# whole Short, back at the repo root
python3 scripts/make_scenes.py examples/moon-sick-day
scripts/sticky.sh build examples/moon-sick-day
```

The old `style-v4` commands (`frame1`, `frame2`, `frame3`, `clip`, `hook`) and the old `character-kit-v4` commands (`build.sh`, `sheet`, `cutouts`) are not entry points in this tree. `engine/vsrc/workshop.js` still exports `frame2` for the Babbage workshop, and the page only exposes `epSetup`, `epFrame`, `epEvents`, and `epStill`.

---

## 2. The brush toolkit (`engine/vsrc/ink.js`)

Every scene and character is built from these primitives. Reproduce them exactly, because they are what make the look.

- `INK = '#2C2118'` is a warm near-black. Never use pure #000 for lines.
- `rng(seed)` is a seeded xorshift random generator, so every frame is deterministic. The same seed always gives the same wobble, which means no line boil between frames.
- `smooth(pts, closed, seg=8)` turns control points into a smooth curve with Catmull-Rom.
- `ellipsePts(cx, cy, rx, ry, n, rot, wob, seed)` makes an ellipse polygon with low-frequency wobble (sin of 2a, 3a and 5a, phase-randomised). Heads use `wob = 0.012`, so they look hand-drawn but not lumpy.
- `roundedPoly(pts, r)` and `rrect(x, y, w, h, r)` build polygons with quadratic-rounded corners. All clothes and panels are made this way.
- **`stroke(ctx, pts, {w, taper, minW, jit, shadowDir, shadowGain, closed, raw})`** is the variable-width brush. Lines are filled polygons, not `ctx.stroke()`.
  - **Taper:** sine ease at both ends (default `taper [0.22, 0.22]` of the length, `minW 0.18`), with round caps.
  - **Jitter:** width changes along the length as `1 + jit*(0.55 sin(s*0.045+seed) + 0.3 sin(s*0.11+…) + 0.15 sin(s*0.27+…))`, with `jit 0.18` by default. This gives the hand-inked pressure feel.
  - **Shadow-side weighting:** with `shadowDir` set, the width is multiplied by `(1 - g/2) + g*max(0, n·shadowDir)`. Here n is the outward normal (from the centroid for closed shapes) and g is `shadowGain`. This makes **outlines thicker on the side away from the light** and thin on the lit side. It is the single most important "illustrated" cue.
- **`crescent(ctx, pts, dx, dy, style, alpha, blur)`** clips to the shape, then fills (shape XOR shape shifted by (dx, dy)) with even-odd. If the offset points toward the light, the band is left on the far side, which makes a **cel shadow**. Offset away from the rim light, it makes a **rim highlight**.
- **`shape(ctx, pts, {base, shade, shadeOff, soft, hl, hlOff, line, lightFrom, dry})`** draws in this order:
  1. flat fill
  2. optional dry-brush texture
  3. optional soft gradient (clipped)
  4. cel crescent
  5. highlight crescent
  6. brush outline with `shadowDir = -lightFrom` and `shadowGain 0.9`

  Almost every object goes through `shape()`.
- `dryBrush(ctx, pts, {color, alpha≈0.06–0.3, angle, len, width, density})` draws many short, faint, curved strokes clipped to the shape. This gives paint and wood grain on fabric, walls and floors.
- `hatch(ctx, pts, {angle, gap, width, alpha})` draws parallel ink hatching clipped to a shape.
- `glow(ctx, x, y, r, color, alpha, op='lighter')` draws an additive radial glow (stops: color, color+'88' at 0.35, color+'00').
- `blotches(...)` adds watercolour-like value variation: many big soft radial dabs at alpha about 0.05–0.12.
- `grain(ctx, w, h, amount, scale, ox, oy)` builds a 512² seeded noise tile and applies it with `overlay` at alpha `amount` (0.12 on frames, 0.06 on sheets). The offset changes per video frame (`(f*997)%512, (f*613)%512`) so the grain moves like film.
- `vignette(ctx, w, h, strength, 'r,g,b')` is a radial gradient from 0.35·min(w,h) to 0.62·diagonal, with tinted corners (warm brown, never grey).
- `quadMap(quad)` is a projective map from the unit square to any quad. It draws perspective walls and panels in 2D (ENIAC racks, floor tiles) **without any 3D engine**.
- `catenary(x1, y1, x2, y2, sag)` makes drooping cables. `layer(w, h)` makes an offscreen canvas.

---

## 3. Character construction (`engine/vsrc/chars-kit.js`)

`drawCharacter(ctx, who, o)` draws a character with its **feet at (o.x, o.y)**, scaled by **R = head radius in px**. Everything below is a multiple of R, and y is negative going up. The episode runner imports this file. `engine/vsrc/chars.js` is the earlier cast (Sticky and Babbage only) and is what `engine/vsrc/workshop.js` imports. A drawn character-template sheet is not in this tree.

### Proportions
- **Head:** ellipse 1.0R x 0.97R, centre at y = −2.95R, so the crown is at −3.92R and the chin at −1.98R. **The head is 2R of the 3.92R total height (51%)**, which is chibi-like.
- **Torso (Sticky and the template):** rounded quad from y −2.3R (half-width 0.7R) to y −0.98R (half-width 0.86R), corner radii 0.34R at the top and 0.2R at the bottom. The top of the torso is hidden behind the head, so there is no neck.
- **Coat (Babbage):** a 9-point frock-coat silhouette from −2.32R down to tails at −0.55R (±1.0R).
- **Dress (Lovelace):** bodice ±0.62R to the waist at −1.62R, then a flared skirt to the hem at −0.5R (±1.1R), with a gold sash at −1.68 to −1.5R and a gold hem band at −0.66 to −0.4R.
- **Shoulders:** (±0.66R, −2.05R). **Hips:** (±0.24R, −1.02R).
- **Legs:** 3-point strokes, hip → knee (±0.29R, −0.5R) → foot (±0.36R, −0.07R), width **0.075R**, `taper [0.05, 0.05]`, `minW 0.8`, `jit 0.1`.
- **Shoes:** ellipses 0.17R x 0.085R (#2A211C, shade #16110E, line 0.03R), offset 0.08R toward the toe, with a small white specular dot.
- **Arms:** 3-point strokes shoulder → elbow → hand, width **0.072R**. Hands are ink **fist dots of radius 0.085R** with a tiny highlight. "Open" hands add 4 splayed finger strokes (0.13R long, 0.05R wide, 0.42 rad apart) with ball tips. "Point" adds one 0.22R finger.
- **Idle arm:** elbow (±0.98R, −1.62R), hand (±1.02R, −1.15R).

### Face (all relative to the head centre)
- **Eyes:** white ellipses **rx 0.21R, ry 0.27R** (× `eye` scale per expression) at **x ±0.36R, y −0.01R**. Under each eye is a soft lilac inner shadow crescent `rgba(120,110,140,0.22)`.
  - Eye outline 0.045R. The upper lash line is a heavier 0.06R tapered arc over the top 60% of the eye.
- **Pupils:** radius **0.135R** × `pupil` (0.48 for shock, 0.72 for angry, 1.05 for wow), #1E1612. A lighter iris (#3A2A22, 62%) shows when `pupil > 0.8`. Two white catch-lights sit at (−0.38, −0.42)·pr (size 0.34pr) and (+0.38, +0.4)·pr (size 0.14pr). "Sparkle" adds a third.
  - Pupils move with `look [x, y]`: up to 0.42·rx horizontally and 0.35·ry vertically. The whole face also shifts by look·(0.08R, 0.05R).
- **Brows:** tapered strokes **0.4R long and 0.09R thick** (`taper [0.35, 0.5]`), centred 0.37R out and 0.16R above the eye top. Each expression sets `[angleL, liftL, angleR, liftR]`. A positive angle drops the inner end (angry) and a negative angle raises it (worried).
- **Lids:** smug, proud, angry and sad cover part of the eye with head colour plus a 0.07R lid line. `lidSlant` tilts it: −4.5 is an angry V and +4 is a sad droop.
- **Nose:** a small 3-point hook from (+0.02R, +0.19R) to (+0.08R, +0.26R) to (+0.02R, +0.30R), width 0.035R.
- **Mouth:** centre at y **+0.50R**, outline 0.05R. Open mouths are filled #4A1C16 with a tongue ellipse #E8745E, and grin, wide and angry mouths get a white teeth band.
- **Blush:** radial ellipses 0.22R x 0.14R at (±0.58R, +0.33R), colour+'AA'. `blush > 1` scales them up. At 1.4 or more, 3 diagonal "embarrassed" ticks are added (#D8604A).
- **Head shading:** flat fill (#FFF8F0), then **one** cel crescent (#EEDFC8, offset 0.16R toward the light), an optional rim crescent (0.06R), and then the **0.095R brush outline** with `shadowGain 0.8` and `jit 0.22`. Never a sphere gradient.
- **Extras:**
  - Sweat drops are blue (#8FD0E6 / #4E9DBA) with a white glint, up to 2, at the top right of the head.
  - Tears use the same drop under the left eye plus a streak.
  - The anger vein is a red (#D2402A) four-arc mark at (+0.58R, −0.62R).
  - Thought dots are 3 growing white circles to the upper right.
  - Laugh lines are 2 short tapered ticks on each side of the head.

### Expressions (`EXPR` in `engine/vsrc/chars-kit.js`)

`calm, smug, grin, laugh, shock, worried, wow, angry, sad, thinking, proud, shy`

| expr | brows | eyes | mouth | extras |
| --- | --- | --- | --- | --- |
| calm | almost flat | 1.0 | smile (arc) | |
| smug | one up, one down | lids 0.38 / 0.12 | smirk + dimple | |
| grin | raised | 1.0 | grin (open, teeth band) | |
| laugh | raised | happy ∩ arcs | laugh (big D, tongue) | blush 1.5, laugh lines |
| shock | high | 1.14, pupil 0.48 | O | sweat |
| worried | inner ends up | pupil 0.8 | frown | |
| wow | high | 1.1, pupil 1.05 | wow (open) | sparkle |
| angry | inner ends down (0.45) | lids 0.3, slant −4.5, pupil 0.72 | gritted teeth | vein |
| sad | inner ends up (−0.45) | lids 0.2, slant +4 | sad arc | tear, blush 0.6 |
| thinking | one cocked | looks up-right | hmm (side line) | thought dots, hand on chin |
| proud | level | lids 0.28 | proud arc | |
| shy | inner ends up | looks down-left | small | blush 1.9 |

**Lip-sync mouths** (`o.mouth` override): `closed` (M B P), `small` (E I S), `open` (A), `wide` (big or laughing vowels), `O` (O U W), `smile` (rest or end of a line).

### Poses (`armPts` in `engine/vsrc/chars-kit.js`)

`idle, point, hold, hips, armsUp, shrug, think, run, hop, phone, shock, wow`. Key points are in R units (x, y):

- **point:** right elbow (1.15, −2.25), right hand (1.75, −2.6) with finger. Left hand rests at the chest (−0.42, −1.9).
- **hold:** right elbow (1.22, −1.8), right hand (1.3, −2.36), with the character's prop drawn on top. **phone** is Sticky's version: hand (1.42, −2.62) holding a glowing phone.
- **hips:** elbows (±1.22, −1.66), hands (±0.84, −1.24).
- **armsUp:** elbows (±1.08, −2.75), open hands (±1.3, −3.62).
- **shrug:** elbows (±1.08, −1.58), open hands (±1.5, −1.92).
- **think:** right hand on the chin (0.2, −2.04), drawn over the head with a finger up. The left arm crosses the belly.
- **run:** arms pumping, legs split (back foot (−0.78, −0.3), front knee (0.62, −0.66)), plus `lean 0.1` and speed lines.
- **hop:** knees tucked (±0.5, −0.72), feet (±0.3, −0.36), arms up and open.
- **shock:** hands on the cheeks (±1.12, −3.05), open.
- **wow:** arms out and open (±1.38, −2.2).

Other `drawCharacter` options:

| Option | Effect |
| --- | --- |
| `x, y, R` | feet position and head radius |
| `expr, pose` | expression and pose names |
| `pose2, mix` | blends arm key points between poses; `mix > 1` overshoots |
| `blink` (0..1) | eyelid closure |
| `look [x, y]` | gaze direction |
| `light [x, y]` | key light direction, default [−0.6, −0.8] (top-left) |
| `rim {color, side, alpha}` | rim light |
| `shadow {dx, dy, alpha}` or `null` | cast shadow |
| `scaleY`, `sx` | squash and stretch about the feet |
| `lift` | hop height |
| `lean` | rotation about the feet |
| `sweat`, `sweatScale` | sweat drops |
| `mouth`, `blush` | overrides |
| `noAcc`, `noProp` | hide the marker or prop |
| `legs` | `'stand'`, `'run'` or `'hop'` |

Draw order: cast shadow → legs and shoes → body (back) → arms (back) → body (front) → arms (front) → head and face → accessory (cap or hat) → 'top' arms and props.

### The cast

| Character | Marker | Clothes | Prop | Key hexes |
| --- | --- | --- | --- | --- |
| **Sticky** (host) | Coral sticky-note cap, tilted 0.24 rad, with a folded dog-ear corner and a soft shadow on the head | Teal top, ribbed hem, coral pocket with dashed stitching, fabric folds | Glowing phone (#7FE3F0 glow, app grid) | top #2B6B73 / #1B4A52 / #4A9199, accent #E25A3C / #B8432B, cap #E25A3C, fold #F4A88F, blush #F08A70 |
| **Charles Babbage** | Tall top hat with a gold band, grey mutton-chop sideburns | Charcoal frock coat, lapels, cravat, 3 gold buttons | Brass gear | coat #33363F / #1E2026 / #545866, gold #D4A13A, hair #9A8F84 / #6E655C, hat #1C1C1F, blush #E89478 |
| **Ada Lovelace** | Dark centre-parted hair with 3 ringlets per side and a gold flower | Plum dress, gold sash and bow, gold hem band, lilac brooch, skirt pleats | "NOTE G" pages | dress #6B2D4A / #4A1D33, gold #C9922A / #8E6418, hair #3A2620 / #21140F / #6A4A3C, blush #EE8A78 |

To add a new character, add an entry to `SPECS`, write a body function (follow `drawTop`, `drawCoat` or `drawDress`) and a marker function that runs after the head, and add one prop to `PROPS` / `drawProp`. Keep the head, face, limbs and line weights identical, so only the clothes, marker and prop change.

---

## 4. Palette (hex)

- **Line and skin:** ink #2C2118, head #FFF8F0, head shade #EEDFC8, pupil #1E1612, iris #3A2A22, mouth #4A1C16, tongue #E8745E, shoes #2A211C, sweat and tears #8FD0E6 / #4E9DBA, anger #D2402A.
- **Brand:** Sticky teal #2B6B73 (also the ticket colour), coral red #E25A3C (also the burst background), burst stripe #D24B30, gold or brass #D4A13A / #D29A3A / #FFE09A.
- **ENIAC room (cool room, warm light):**
  - Wall gradient: #0B1418 → #1B3340 → #170F0B. Back wall #203A46, panels #1E2329, dials #E9E2D3.
  - Tube glow #FFB24A / #FFD27A / #FFF1C8. Neon indicators #FF8A3D.
  - Lamp shade #2F5A4C. Window light #9FC6D6 → #5D8FA6. Floor #3A2D26 → #1E1612.
- **Babbage workshop (sunlit):**
  - Wall #E3C08A → #C99D63 → #8E6640. Wainscot #6E4528. Floor #8A5E3A → #5C3A22.
  - Sky #FFF6DC → #E9C07A. Plant #5E8A4A.
- **Rim lights:** warm #FFB860 / #FFC27A / #FFE0B0 / #FFF0C8.
- **Sheet paper:** #E9DFCC, cards #F6EFE2.

---

## 5. Line weights (multiples of R for characters)

- Head outline 0.095R
- Brows 0.09R (tapered)
- Legs 0.075R, arms 0.072R
- Clothes outline 0.07R
- Hat crown 0.07R, cap 0.075R
- Lid line 0.07R, lash line 0.06R
- Mouth 0.05R, eye outline 0.045R
- Pockets and small parts 0.03–0.045R
- Nose 0.035R
- Folds and seams 0.02–0.025R

In scenes, panel outlines use `max(1.6, panelWidth*0.026)` and get thinner with distance. Far objects get thinner lines and are hazed, and near objects get thicker lines. All outlines use `stroke()` with shadow-side weighting (`shadowGain 0.8–0.9`).

---

## 6. Shading approach

1. **Cel shadows:** every shape gets one hard-edged darker band on the side away from the key light (`crescent`, offset ≈ 0.25–0.32R toward the light for clothes and 0.16R for the head). Shade colours are hand-picked darker, cooler versions of the base, never black at reduced alpha. For example, teal #2B6B73 has the shade #1B4A52.
2. **Soft form:** a vertical `linGrad` inside clothes (top +10% white, bottom −25% dark) adds gentle volume without making the shape a sphere.
3. **Highlights:** a light crescent on the lit edge for hard materials (top hat #4A4A52, brass #FFE09A, lamp shade #5E8E78), plus small white specular dots on shoes, buttons and fists.
4. **Rim light:** a 0.06–0.07R crescent on the side facing the scene's back light, in a warm colour at alpha 0.6–0.9. This separates the character from dark backgrounds, as in the ENIAC frame.
5. **Cast shadows:** a `multiply` radial ellipse under the feet (1.05R x 0.2R, `rgba(25,15,10,α≈0.45–0.55)`), plus a long blurred shadow (`blur(0.08R)`, alpha × 0.35) thrown away from the key light (`shadow.dx` is set per scene). The shadow shrinks as `1/(1 + lift/1.2R)` during hops. Big props get blurred contact shadows (`blur 10–22px`, multiply).
6. **Texture:** dry-brush streaks on fabric (alpha 0.08–0.12) and wood (0.15–0.3), watercolour blotches on walls and floors, hatching where useful, and **film grain over everything** (overlay 0.12, animated).
7. **Grade:** see `EN.finish()` and the end of `WS.frame2()`.
   - Soft-light diagonal gradient: warm top-left `rgba(255,170,90,0.25)` to cool bottom-right `rgba(20,90,110,0.35)`.
   - Multiply vertical falloff: darker ceiling and floor.
   - `overlay rgba(40,20,10,0.25)`.
   - Warm-brown vignette (0.45–0.6).

---

## 7. How backgrounds are built

- **Design space:** 1920x1080. Each parallax layer is drawn **once** onto an offscreen canvas that is `PAD = 140px` wider on each side (2200 wide), so the camera can slide without showing edges.
- **Perspective without 3D:** pick a vanishing point (ENIAC VP [1180, 505], workshop VP [980, 470]).
  - Floors are tiles projected with `proj(X, z) = [VPx + f*X/z, VPy + hf/z]`.
  - Walls of equipment are `panelWall(ctx, quad, n)`, which subdivides a perspective quad with `quadMap` into n panels. Each panel has trim, a dial grid, neon dots, a glowing tube cavity, a plugboard, catenary patch cables and a kick plate.
  - Floor boards are lines radiating from the VP.
- **Layer recipe (ENIAC):**
  - `layerBack`: room gradient, ceiling beams to the VP, back wall, windows with blinds and a cool glow, the ENIAC sign (Luckiest Guy), far panels **hazed** with `#2E4C5A` at 0.32, an engineer silhouette with rim light, and a warm screen haze.
  - `layerMid`: checker floor in perspective with blotches, left and right panel walls with fog toward the back, additive lamp light pools, blurred tube reflections on the floor, snaking floor cables (shadow + ink + colour + highlight passes), a punch-card cart, hanging lamps with additive light cones, overhead cables, a warm radial haze and dust motes.
  - `layerChar(blink, breath)`: the character only, redrawn each frame.
  - `layerFront`: near rack and coiled cables drawn sharp, then the whole layer is drawn through **`filter: blur(9px)`** to fake depth of field, plus large soft dust.
- **Atmospheric perspective:** far planes are lighter, cooler and lower contrast (a haze fill or `screen` gradient). Near planes are darker, warmer and higher contrast, with thicker lines.
- **Lighting and glow:**
  - One clear key light per scene (`LIGHT = [-0.85, -0.5]` for the workshop window, `[-0.45, -0.9]` for ENIAC lamps).
  - Additive (`'lighter'`) glows for tubes, lamps, screens and brass glints.
  - Blurred additive light shafts for sunbeams (`blur 18px`) and a projected window patch on the floor.
  - Dust specks in the beams.
- **Close-ups and graphic beats** (there is no separate `closeup.js` in this tree; the rules below are the approved look):
  - A radial burst: 28 alternating wedges of #E25A3C / #D24B30, a centre bloom, halftone dots that grow toward the edges, and edge speed lines.
  - Floating "suspects" behind (mini ENIAC, gears, phone, question marks) drawn through `blur(3px)`.
  - A huge character (R = 360) with impact marks.

---

## 8. Parallax and camera system

- **Layer factors:** back **0.35**, mid **0.6**, character **1.0**, front **1.5**. Simple pan: `drawImage(layer, -PAD - cam*factor, 0)`.
- **Full camera** (`camXform` in `engine/vsrc/ep/core.js`): a camera `{cx, cy, z}` in design space.
  - Each layer with factor p gets scale `sL = 1 + (z-1)*p` around the screen centre, translated by `(cam - centre)*p`.
  - `ctx.setTransform(K,0,0,K, shake...)` → `translate(960,540)` → `scale(sL)` → `translate(-lcx,-lcy)`.
  - Zooming makes near layers grow faster than far ones, which produces convincing 2.5D depth with no 3D.
- **Camera keys:** `[frame, cx, cy, zoom]`, interpolated with **easeInOutCubic** (`t<.5 ? 4t³ : 1-(-2t+2)³/2`). The parallax test uses smoothstep. Example (hook ENIAC shot): start 630, 640 at z 1.75 → 960, 540 at z 1.0 → push to z 1.22.
- **Transitions:** a whip pan builds the frame offscreen and draws it 8 times with alternating offsets and falling alpha (motion smear, 6 frames out, 6 frames in). Hits add a decaying screen shake (`amp 16 → 0` over 10 frames, sin/cos).
- **Living layers:** tube flicker (4 additive glow groups per layer, each with its own sine-plus-random-dip alpha), drifting dust in 3 depth bands, and swaying hanging signs.

---

## 9. Animation system (24 fps)

All animation is plain functions of the frame number `f`. Each frame is redrawn from scratch, with no state and no tween library.

- **Easing:** `ss(t) = t²(3-2t)` (smoothstep) for settles, `ease(t)` easeInOutCubic for camera moves, and `pow` curves for drops (`-480*(1-d/10)²`). Damped springs for overshoot use `A*sin(k*d)*exp(-c*d)`.
- **Blinks:** `blinkAt(f, f0)` returns lid values `[0.55, 1, 1, 0.6, 0.2]` for frames f0..f0+4 (fast close, 2 frames shut, slower open). A value of 0.85 or more draws a closed arc. Blink every 2–4 s at irregular times, and never in sync between characters.
- **Breathing:** `scaleY *= 1 + 0.015*sin(2π f/72)` (a 3 s loop) with the pivot at the feet. Close-ups use 0.012 over 60 frames.
- **Pose snaps:** acting is pose-to-pose. Hold a pose for 8–24+ frames and change the expression on the same frame as the pose. Two ways to snap:
  1. **Hard swap on a hop** (used in the hook). At frame f0 the pose and expression switch, and `hop(f, f0, H)` plays.
  2. **2-frame snap** (kit). Frame 1 uses `pose2` with `mix 0.55`, frame 2 uses `mix 1.15` (overshoot), and then the new pose is held.

  Never use slow, floaty tweens on limbs.
- **Hop (`hop` in `engine/vsrc/ep/core.js`):** 20 frames in total.
  - 3 frames anticipation squash to `sx 1.07, sy 0.91`.
  - 8 frames airborne: `lift = H*sin(π t)` with H = 40–50 px at R = 146. The figure starts stretched (`0.95/1.08`) and relaxes to 1/1.
  - 4 frames landing squash `1.09/0.9 → 1.02/0.98`.
  - 5 frames smoothstep settle to 1/1.
  - Keep `sx*sy ≈ 1`. Legs tuck (`legs:'hop'`) in the air when the character is big on screen.
- **Pops and graphics:** tickets and text scale from 0.1 to 1.12 with easeInOutCubic over 12 frames, then smoothstep back to 1.0 over 10 frames, with a slight rotation settle and a tiny idle wobble (`1 + 0.008 sin(0.15 f)`). Sweat drops grow from 0.2 to 1.25 to 1.0. A shock pop squashes Sticky from 1.12/0.9 to 0.94/1.07 to 1.
- **Lip-sync:** take Whisper word timestamps, map each word or syllable to one of the 6 mouths (`closed/small/open/wide/O/smile`), hold each for at least 2 frames, and return to `closed` or `smile` in pauses.
- **Talking props:** use `talkMouth(e)` from `engine/vsrc/sh/smooth.js` (also re-exported by `engine/vsrc/sh/lib.js`). It is a small eased opening, 0 to 0.25 by default, about 3 cycles a second, on both 24 fps and the 48 fps smooth path. Do not hard-toggle a mouth with `(e % 8) < 4 ? 0.5 : 0` or leave a talking mouth stuck above 0.25. `mouth: 0` is a closed mouth and stays closed.
- **Keying expressions and poses in code:** use a per-character state function over frame ranges, as in this `stickyState(f)` pattern. Scenes now pass pose keys into `actor()` from `engine/vsrc/sh/<slug>/p.js` (Shorts) or `engine/vsrc/sb/<slug>/scenes.js` (long videos). There is no `hook.js` in this tree:

```js
function stickyState(f) {
  let pose = 'idle', expr = 'calm', look = [0.2, 0.1];
  if (f >= 6)   { pose = 'phone'; expr = f < 30 ? 'grin' : 'smug'; }
  if (f >= 74)  { pose = 'point'; expr = 'grin'; look = [1, -0.6]; }
  if (f >= 200) { pose = 'idle';  expr = 'calm'; }
  if (f >= 252) { pose = 'idle';  expr = 'worried'; }
  const h = hop(f, 74, 50);                                    // hop on the snap
  const blink = Math.max(blinkAt(f, 48), blinkAt(f, 138));
  const breath = 1 + 0.015 * Math.sin((f / 72) * Math.PI * 2);
  return { pose, expr, look, blink, lift: h.lift, sx: h.sx, scaleY: h.sy * breath };
}
drawCharacter(ctx, 'sticky', { ...EN.STICKY, ...stickyState(f), light, rim, shadow });
```

- **Timing guide:** on average a new picture or beat every 2 s or so. Holds should be long enough to read the face (at least 12 frames). Comedy reactions should be fast (2–4 frames to hit the key pose).

---

## 10. Composition, text and graphics

- **Character scale:** R ≈ 108–150 in wide shots (1920x1080), feet at y ≈ 935–1050, and R = 360 for close-ups. The host sits on a third, and the main subject (machine, guest) takes the other side.
- **Depth staging:** always include at least one blurred foreground element, a mid-ground character with a cast shadow, and a hazed background.
- **Eyelines and pointing** lead to the subject. `look` points pupils at the thing being discussed.
- **Fonts** (in `engine/vsrc/fonts/`):
  - **Luckiest Guy:** titles, tickets, signs and plates.
  - **Patrick Hand SC:** small labels, dial numbers and blueprints.
  - **Permanent Marker:** loaded but unused so far, reserved for hand notes.
- **Ticket graphic** (`CU.ticket`): a 760x520 notched ticket in Sticky teal with a 14px ink outline, cel shade, dry-brush texture, a blurred drop shadow `rgba(60,10,5,0.55)` and a dashed perforation line.
  - Lettering is Luckiest Guy: a dark offset shadow (#0F2E33, +8/+12), then an ink stroke at `0.13 × size` with round joins, then a vertical gradient fill (#FFF8E8 → #F6E2C0, with the key word → #FFC46A).
  - Rotated about −0.07 rad.
- **Plates and signs:** enamel plates (yellow #E8B830, dark inset, rivets, hanging chains) and wooden signs. All text is drawn in code, never painted.
- **Captions:** 1–2 words, Luckiest Guy with an ink stroke, timed from Whisper (added in the edit).

---

## 11. Prompt template for a new model

Paste this, then attach `STYLE-BIBLE.md`, `character-template.png`, one character sheet and the three style frames:

```
You are the animator for the YouTube channel "Sticky Concept", a stickman tech-history explainer.
Reproduce the approved v4 style EXACTLY, as specified in STYLE-BIBLE.md (attached), using only code:
- Draw everything with JavaScript on an HTML <canvas> (2D context). Render frames with puppeteer-core +
  headless Chrome (/usr/bin/google-chrome, --no-sandbox --disable-gpu) and pipe PNGs into
  ffmpeg -f image2pipe -framerate 24 -i - -c:v libx264 -pix_fmt yuv420p -crf 17 -preset slow -movflags +faststart.
- NO 3D (no Blender/three.js), NO AI-generated images, NO flat "PowerPoint" backgrounds.
- Reuse engine/vsrc/ink.js (variable-width brush strokes thicker on the shadow side, cel crescents, dry-brush, glow,
  grain, quadMap perspective) and engine/vsrc/chars-kit.js (drawCharacter with R = head radius; head 2R of 3.92R height;
  eyes 0.42R x 0.54R at +-0.36R; outline 0.095R; limbs 0.072-0.075R; fist dots 0.085R).
- Characters: big cream head #FFF8F0, warm ink #2C2118, big expressive faces (calm, smug, grin, laugh, shock,
  worried, wow, angry, sad, thinking), one marker + one prop each, cel-shaded clothes, rim light, cast shadow.
- Backgrounds: detailed, lit, painterly 2D in parallax layers (back 0.35, mid 0.6, character 1.0, front 1.5 with
  blur 9px), atmospheric haze toward the back, additive glows, warm/cool soft-light grade, vignette, film grain 0.12.
- Animation at 24 fps: pose-to-pose holds + hard snaps on a 20-frame hop with squash/stretch, 5-frame blinks
  [.55,1,1,.6,.2] every 2-4 s, breathing scaleY 1 +- 1.5% over 3 s, camera keys eased with easeInOutCubic.
- Scene to make: <DESCRIBE SHOT: setting + era, characters, expressions/poses per beat with frame numbers,
  camera moves, on-screen text, duration>.
First show me one 1920x1080 still for approval, then render the clip. Check every frame you send.
```

---

## 12. File map

```
docs/STYLE-BIBLE.md                  this document
docs/style-sheet.md                  channel style log (v4 locked, history of v1-v3)
engine/vsrc/
  ink.js                             brush toolkit
  chars.js                           earlier cast (Sticky, Babbage); imported by workshop.js
  chars-kit.js                       cast used by scenes: Lovelace, extra expressions and poses,
                                     lip-sync mouths, pose2+mix, lean, props
  workshop.js                        Babbage workshop frame (frame2)
  render.mjs index.html main.js fonts/
  ep/core.js                         camera (camAt, camXform), hop, actors, captions, SFX
  ep/sets.js                         rooms and machines, including the ENIAC-style panel
  ep/props.js ep/cast.js ep/main.js
  sh/<slug>/p.js                     vertical Short scenes (slug = examples/<slug> folder name)
  sb/<slug>/scenes.js                16:9 long-video scenes
```

Where the old folders went:

| Old path | This tree |
|---|---|
| `style-v4/src/ink.js`, `chars.js`, `workshop.js`, `render.mjs`, `index.html`, `fonts/` | `engine/vsrc/` |
| `style-v4/src/eniac.js`, `closeup.js`, `hook.js` | not separate files. Camera, hop, and actor snaps are `engine/vsrc/ep/core.js`. Machine sets are `engine/vsrc/ep/sets.js`. |
| `character-kit-v4/src/chars.js` | `engine/vsrc/chars-kit.js` |
| `character-kit-v4/STYLE-BIBLE.md` | `docs/STYLE-BIBLE.md` |
| `style-sheet.md` | `docs/style-sheet.md` |
| `sticky-concept/character-kit/node_modules` | repo-root `node_modules` after `npm install` |
| `style-v4/*.png`, `ep01-first-computers/`, `character-kit-v4/sheets/`, `character-kit-v4/cutouts/` | not in this tree |

For blinks, look direction, lean, and hop, call `drawCharacter` from `engine/vsrc/chars-kit.js` (the episode runner does this through `actor()` in `engine/vsrc/ep/core.js`). Cutout PNGs and `manifest.json` are not shipped here.
