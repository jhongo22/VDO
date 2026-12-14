# Motion, camera and transitions

## Contents

1. [The camera rig and parallax](#the-camera-rig-and-parallax)
2. [Camera languages](#camera-languages) (the ids from `direction.py`)
3. [Eases by role](#eases-by-role)
4. [Timing numbers](#timing-numbers)
5. [Entrances](#entrances)
6. [Signature transitions](#signature-transitions)
7. [Text and captions](#text-and-captions)

## The camera rig and parallax

Build each scene's world as layers inside one camera group, and move the layers, not the characters, to fake a camera:

```html
<svg viewBox="0 0 1080 1920">
  <g id="kit-cam">
    <!-- zoom and rotation for the whole shot -->
    <g id="kit-far">…sky…</g>
    <!-- moves at 0.2–0.4 × the camera -->
    <g id="kit-mid">…hills…</g>
    <!-- 0.6 × -->
    <g id="kit-world">…set, characters…</g>
    <!-- 1 × -->
    <g id="kit-fg">…foreground leaves…</g>
    <!-- 1.2–1.5 ×, often blurred -->
  </g>
</svg>
```

```js
const LAYERS = [
  ["#kit-far", 0.3],
  ["#kit-mid", 0.6],
  ["#kit-world", 1],
  ["#kit-fg", 1.35],
];
function camTo(t, x, y, dur, ease = "power2.inOut") {
  // x, y: where the camera looks, in world px
  LAYERS.forEach(([sel, k]) =>
    tl.to(q(sel), { x: -x * k, y: -y * k, duration: dur, ease }, t),
  );
}
function zoomTo(t, scale, cx, cy, dur, ease = "power2.inOut") {
  // cx, cy: point to zoom toward, in SVG units
  tl.to(
    q("#kit-cam"),
    { scale, svgOrigin: cx + " " + cy, duration: dur, ease },
    t,
  );
}
```

- Draw the layers wider (or taller) than the frame by however far the camera travels.
- A foreground element crossing close to the lens (a branch, a cup, a lamp post) sells depth more than anything else.
- **Shake on impacts:** 6–14 px, decaying over 0.2–0.3 s, with offsets from the seeded random. Shake the camera group, never the text.

## Camera languages

| id                | How to build it                                                                                                                                                                      | Watch out for                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `stage`           | Locked framing per scene, like a theater. Characters enter, exit and act. Scenes change by cuts or the signature transition                                                          | Stillness: something must act every second                                |
| `one-take`        | One long world (a street, a body, a machine) and a camera that never cuts. `camTo` and `zoomTo` from stop to stop, with the next stop already visible at the edge                    | The world must be designed as a continuous map before animating           |
| `endless-zoom`    | Each scene hides the next inside a detail (a window, a pupil, a pore, a pixel). Zoom in ~6–10× on that detail while the next scene fades in inside it, then swap the scale back to 1 | Make the detail visible early so the dive feels earned                    |
| `side-scroll`     | A horizontal world with 3–4 parallax layers. The camera tracks the hero and stops at each beat                                                                                       | On vertical, use it for traveling moments, not every scene                |
| `vertical-travel` | A tall world (a building, the sea, the sky, a body from head to toe). The camera falls or climbs one floor per beat. Native to 9:16                                                  | Vary the speed: fall fast, land, hold                                     |
| `comic-panels`    | A page of panels. The camera frames one panel at a time, then whips to the next. Big moments break the panel border                                                                  | Gutters and borders sit in the art direction's ink                        |
| `doc-handheld`    | A seeded slow drift (1–3 px per second) and gentle push-ins, as if filmed by a nature crew. Pairs with `documentary` narration                                                       | Keep the drift tiny. Text sits outside the camera group so it stays still |
| `top-down`        | A bird's-eye view of a table, map, board game or floor. Objects slide in from the edges, hands enter frame                                                                           | Draw shadows from one light direction                                     |

## Eases by role

| Role                                     | Ease                                             | Why                                          |
| ---------------------------------------- | ------------------------------------------------ | -------------------------------------------- |
| Character or prop arriving with weight   | `back.out(1.4–2)`, `elastic.out(1, 0.4–0.6)`     | Overshoot and settle read as mass            |
| Character anticipation, wind-up          | `power2.in` 0.08–0.15 s                          | Gathers energy before the action             |
| Falling, throwing, dropping              | `power2.in` on the fall, then a squash           | Gravity accelerates                          |
| Title, number, label landing             | `expo.out`, `power4.out` 0.15–0.35 s, then still | Crisp and readable; no bounce on text        |
| Camera move, color flood                 | `power2.inOut`, `sine.inOut`                     | A camera eases both ways                     |
| Zoom through, exit                       | `power3.in`                                      | Accelerating out of frame                    |
| Constant motion (wheels, conveyor, rain) | `none`                                           | Linear only when constant speed is the point |
| Stop-motion styles                       | `steps(n)` with n = duration × 12                | The charm of animating on twos               |

Using `power2.out` at 0.5 s on everything is the flat default that makes a film look generated. Mix the curves by role.

## Timing numbers

- **Overlap.** The next element starts when the previous one is 30–50% done. Exits are 40–50% shorter than their entrance.
- **Stagger.** Letters a frame apart, words 60–120 ms, items in a group 40–80 ms. Characters' parts 2–4 frames apart.
- **Holds.** A line the viewer must read holds about 0.5 s plus 0.3 s per word. A reaction holds 0.4–0.8 s. The final image holds at least 1.5–2 s, or 2–3 s with a CTA.
- **Vertical pacing.** Shots of 1.5–3 s with motion inside them, and a new beat every 2–4 s. Hold 0.3–0.7 s before the payoff, then play the payoff at normal speed.
- **Fast moves.** 0.2–0.5 s, with motion blur if the HyperFrames version supports `data-motion-blur="on"` on the root (check the official skill).
- **Cut in motion.** Cut at the fastest frame of a move, with matching direction on both sides. Waiting for everything to settle before cutting is the main cause of dead air.

## Entrances

No two consecutive scenes, and no two hero objects in a row, enter the same way. Pick from:

- Drop in from above with a landing squash and a dust puff.
- Pop up from the ground or from behind an object (`back.out`).
- Slide in with a skid and speed lines, stopping with a lean-back overshoot.
- Draw on (`stroke-dashoffset`), then fill.
- Unfold or unroll, like paper or a map.
- Peek: an edge, then eyes, then the whole thing.
- Roll or tumble in, ending upright.
- Grow out of an object already on screen.
- Iris open on the subject.
- Thrown in by a character's hand.

## Signature transitions

The rolled transition is the film's hero transition: use it 2–3 times at the biggest seams. Use 3–5 kinds of transition in all, each caused by something on screen. No more than a third of the seams are plain hard cuts, and worlds never crossfade into each other.

| id                     | Build                                                                                                                                                                                                      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `object-becomes-world` | Track to a prop (0.4–0.6 s). It scales from ~10% to ~250% of the frame in 0.35–0.65 s (`power3.in`). Its fill color becomes the next scene's ground, and the new scene fades in while the prop still grows |
| `match-cut`            | One shape holds in the same place and size while everything around it cuts. A moon becomes a cookie, then a clock face. Line the shapes up exactly at the cut frame                                        |
| `whip-pan`             | The camera group smears horizontally 0.13–0.3 s with a 12–20 px horizontal blur at peak. The arriving scene lands blurred and sharpens in ~0.13 s. A whoosh one frame after the move starts                |
| `iris`                 | `clip-path: circle()` (or an SVG mask) closes on the point of action, holds 2–4 frames on black or the accent color, then opens on the next scene. Rubber-hose and comic styles love it                    |
| `color-flood`          | The hero stays. A circle of the new ground color expands from behind them across the frame (~0.4 s, `power2.inOut`) and the new world builds around them                                                   |
| `paper-tear`           | A jagged-edge mask splits the frame: the old scene tears away (two halves rotate and fall with gravity) and reveals the next one underneath. Needs a paper-rip SFX                                         |
| `dive-through`         | Zoom into a mouth, eye, keyhole, door or screen until its dark interior fills the frame, then come out of the opening in the next scene. Two zooms (in with `power3.in`, out with `power3.out`)            |
| `prop-wipe`            | A character, a bus, a wave or a flock crosses the frame close to the lens and the new scene is revealed behind it. The mask edge follows the crossing object                                               |

## Text and captions

- **Titles and numbers land, then hold dead still.** Vary the entrance within a film:
  - Per-word blur-in (6 px → 0, opacity 0 → 1 in 0.13 s, 0.07 s apart).
  - Stamp: scale 1.25 → 1 in 0.12 s with a 2-frame camera shake and an impact sound.
  - Written on, for chalk or doodle styles.
  - A word rolling like a slot machine (≈0.1 s per roll).
  - Letters popping in one by one for a name.
- **Counters** (prices, minutes, percentages) are alive while they change: tween a number from the timeline, round it each frame, and stop on the final value with a small landing.
- **Size on 1080×1920.** Titles 80–170 px, labels at least 48 px, at most 5–6 words a line, inside the 120–888 px × 288–1248 px band.
- **Captions** (vertical default):
  - Groups of 2–4 words from `captions.json`. One group at a time, with the current word in the accent color.
  - Bottom edge no lower than y = 1248.
  - Style matches the art direction: a chalk caption on chalkboard, a balloon on comic.
  - Each group fades out and is then hard-hidden with `tl.set(group, { opacity: 0, visibility: "hidden" }, end)`, so no stale group stays on screen.
  - If the official skill is available, its captions reference and caption-style catalog take over the details.
