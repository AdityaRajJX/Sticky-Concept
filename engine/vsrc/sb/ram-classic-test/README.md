# RAM tripoly: classic-style test

A 424-frame (17.67-second) landscape excerpt styled after the `science-boom`
episode. It uses that episode’s parchment, chalkboard, spoken-cue reveals, and
stock character art. The scene opts into its pre-smoothing mouth track at
24 fps without changing the default lip-sync for any other episode.

`data/s04.js` contains the excerpt’s original narration word times, captions,
and legacy mouth shapes. It is a text-only render fixture. Narration audio
and rendered video masters are not checked in.

From the repo root, with the renderer dependencies installed and
`CHROME_PATH` pointing to Chromium or Chrome:

```sh
mkdir -p /tmp/ram-classic-stills
(
  cd engine/vsrc
  ASPECT=landscape node render.mjs epStills /tmp/ram-classic-stills \
    '["sb-ram-classic-test-04",960,[54,183,255,340,407]]'
  ASPECT=landscape node render.mjs ep /tmp/ram-classic-picture.mp4 \
    '["sb-ram-classic-test-04",1920]'
)
```

The picture-only render includes the captions. The narration follows the
long-form Kokoro settings (`am_michael`, 1.05×). Market-share figures are
[Q3 2026 global DRAM revenue estimates from TrendForce](https://www.trendforce.com/presscenter/news/20261201-13333.html).
