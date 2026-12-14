# HyperFrames essentials (fallback)

Condensed from the HyperFrames 0.10 documentation (December 2026). **If the official `hyperframes` skill is available, follow it instead.** It tracks the current version, and this file doesn't. For current details on any topic: `npx hyperframes docs <topic>` (for example `compositions`, `data-attributes`, `troubleshooting`).

## How it works

HyperFrames renders HTML to video by seeking a paused GSAP timeline frame by frame in headless Chrome and encoding with FFmpeg. Nothing plays in real time, so every visible thing must be a pure function of timeline time. It needs Node.js 22.19+, FFmpeg and Chrome. `npx hyperframes doctor --json` checks all three, and `npx hyperframes browser ensure` installs Chrome.

## The contract

1. Every timed element has `class="clip"`, an `id`, `data-start` and `data-duration` (seconds). It shows over `[start, start + duration)`, so land end states just before the end.
2. The root's `data-duration` is the video's length. Anything past it is cut, and an early end holds the last frame.
3. Each composition builds one paused timeline and registers it after all its tweens: `window.__timelines["<data-composition-id>"] = tl`. Never call `tl.play()`, and never `add()` a scene's timeline to the root's.
4. No `Date.now()`, no `requestAnimationFrame`, no unseeded `Math.random()`, no timers, no network fetches during render, no `repeat: -1`. Infinite loops become finite repeats computed from the shot length.
5. Never tween `display`, `visibility` or `autoAlpha` on a `.clip`. Animate a child.
6. No CSS `transform` on an element GSAP transforms. Set start states inside `fromTo` or `tl.set`. Animate transforms (x, y, scale, rotation), not `left`, `top`, `width` or `height`.
7. Inside a scene, use `fromTo` rather than `from`. The host re-seeks the scene each time it shows, and `from` drifts on seek-back.
8. Never `play()`, `pause()` or seek media from script. Every `<audio>` has an `id`, `class="clip"` and `data-start`. No `crossorigin` on media.
9. Asset paths are `assets/...`, with no leading `/`, in sub-compositions too.
10. A scene file wraps its styles, markup and scripts in `<template>` and styles its root as `#root`. Its host in `index.html`, its root and its timeline key share one composition id.
11. Fonts: only the bundled families resolve by name (`art-directions.md`). Anything else needs `@font-face` to a file in `assets/fonts/`.
12. Paint order is CSS `z-index`. `data-track-index` is only the editor lane. Scenes share a lane, overlays the next one, music its own, voice its own, SFX one lane.

## Vertical project skeleton

```
my-video/
├── index.html
├── compositions/
│   ├── hook.html
│   └── payoff.html
└── assets/ voice/ bgm/ sfx/ fonts/
```

`index.html`:

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <style>
      body {
        margin: 0;
      }
      #root {
        position: relative;
        width: 1080px;
        height: 1920px;
        overflow: hidden;
        background: #f3e6cc;
      }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="34.5"
      data-width="1080"
      data-height="1920"
    >
      <!-- scenes, back to back on one lane; each starts mid-move of the previous -->
      <div
        id="hook"
        data-composition-id="hook"
        data-composition-src="compositions/hook.html"
        data-start="0"
        data-duration="8.4"
        data-track-index="1"
        data-track-kind="graphics"
        data-width="1080"
        data-height="1920"
      ></div>
      <div
        id="payoff"
        data-composition-id="payoff"
        data-composition-src="compositions/payoff.html"
        data-start="8.4"
        data-duration="26.1"
        data-track-index="1"
        data-track-kind="graphics"
        data-width="1080"
        data-height="1920"
      ></div>

      <!-- paste voice_clips.html here (voice lane + music bed with ducking) -->
      <audio
        id="sfx-open"
        class="clip"
        src="assets/sfx/pop.mp3"
        data-start="0.03"
        data-duration="0.6"
        data-track-index="12"
        data-volume="0.45"
      ></audio>
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
```

`compositions/hook.html`:

```html
<template>
  <style>
    #root {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
    #root svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    #hook-title {
      position: absolute;
      left: 120px;
      right: 192px;
      top: 330px;
      margin: 0;
      font:
        900 120px/1.05 "Nunito",
        sans-serif;
      color: #3b2a20;
      text-align: center;
    }
  </style>
  <div
    id="root"
    data-composition-id="hook"
    data-width="1080"
    data-height="1920"
  >
    <svg viewBox="0 0 1080 1920">… camera group, layers, characters …</svg>
    <h1 id="hook-title">¿Otra vez tú?</h1>
  </div>
  <script>
    (() => {
      const root = document.querySelector('[data-composition-id="hook"]');
      const q = (s) => root.querySelector(s);
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(
        q("#hook-title"),
        { opacity: 0, filter: "blur(8px)" },
        { opacity: 1, filter: "blur(0px)", duration: 0.18, ease: "power4.out" },
        0.4,
      );
      // … rig, camera and props (svg-characters.md, motion-and-camera.md)
      window.__timelines["hook"] = tl;
    })();
  </script>
</template>
```

Scene timing is local: a scene's clock starts at 0 at its host's `data-start`. A shorter scene timeline holds its last frame until the slot ends.

## The loop

```bash
npx hyperframes lint                       # while writing, and after structural changes
npx hyperframes check --json               # the gate: lint + runtime + layout + contrast; fix every error
npx hyperframes snapshot --at 0,2.5,6,9.8  # PNGs under .hyperframes/artifacts/snapshots/ — open and look
npx hyperframes render --quality draft -o renders/draft.mp4      # while iterating
npx hyperframes render --quality delivery -o renders/<slug>.mp4  # the final
ffprobe -v error -show_entries format=duration:stream=width,height -of json renders/<slug>.mp4
npx hyperframes audio renders/<slug>.mp4 --json                  # sound present, hits, loudness
```

`npx hyperframes preview` opens the live editor if the person wants to tweak it themselves.

## Lint errors you'll meet first

| Rule                                  | Fix                                                                                                 |
| ------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `gsap_css_transform_conflict`         | Remove the CSS transform; set the start state in `fromTo`                                           |
| `gsap_animates_clip_element`          | Animate a child of the `.clip`, or only its opacity                                                 |
| `media_missing_id`                    | Give every `<audio>` an `id`                                                                        |
| `clip_ends_past_root_duration`        | Raise the root's `data-duration`                                                                    |
| `subcomposition_root_styled_by_class` | Style a scene's root as `#root`                                                                     |
| `missing_data_no_timeline`            | A composition with no timeline needs `data-no-timeline`                                             |
| `sweep_static`                        | 3 s+ with nothing changing: something must act                                                      |
| `template_literal_selector`           | Build selectors with plain strings (`"#" + id`), never `` `#${id}` ``: the bundler can't parse them |

## Vertical safe zone

On 1080×1920, words and key action stay between 288 and 1248 px from the top and 120 and 888 px across (narrower below 840 px, where the action rail widens). Outside that band put only texture and decoration. `npx hyperframes check` warns `outside_safe_zone`.
