# SVG characters, props and comic marks

Characters are why a cartoon feels alive. Build each one as a small rig: nested SVG groups that each own one kind of motion, plus helper functions that act on the timeline. Everything is a function of timeline time, so every render is identical.

## Contents

1. [Designing the cast](#designing-the-cast)
2. [Rig structure](#rig-structure)
3. [The rig script](#the-rig-script): seeded random, faces, blinks, lip-sync, idle, walk, jump
4. [Line boil](#line-boil)
5. [Acting rules](#acting-rules)
6. [Props and comic marks](#props-and-comic-marks)

## Designing the cast

- **Silhouette first.** Fill each character solid black. You should still be able to tell who it is. Contrast the shapes: round versus tall, tiny versus huge.
- **Shape language.** Circles read as friendly or soft, squares as steady or stubborn, triangles as sharp, energetic or dangerous. Build the personality into the shape.
- **One signature.** Give each character one color or accessory that is theirs alone: a scarf, a single antenna, a cracked lid, a sticker.
- **Readable faces.** The head is about ⅓ of the height for cute or kids' styles, less for realistic ones. Eyes need room to move (about ¼ of the head width each). Brows sit separate from the eyes so they can act.
- **Draw, don't stamp.** Write the paths for this cast in this art style. No emoji, no stock clip-art people, and no recycled character from an earlier video unless it's a series.
- **Not a person-at-a-laptop by reflex.** If the topic is human, find the specific human: a night-shift baker, a goalkeeper, a grandmother on her first video call. If it isn't, consider making the actor an object, animal or organ.

## Rig structure

Give each kind of motion its own group, so tweens never fight over the same property:

```html
<!-- prefix every id with the scene id so ids stay unique across the assembled page -->
<g transform="translate(540 1500)">
  <!-- static placement: never animated -->
  <g id="kit-hero">
    <!-- x: walks, slides -->
    <ellipse
      id="kit-hero-shadow"
      cx="0"
      cy="0"
      rx="120"
      ry="18"
      fill="#3B2A20"
      opacity=".25"
    />
    <g id="kit-hero-lift">
      <!-- y: jumps, falls -->
      <g id="kit-hero-squash">
        <!-- squash and stretch, takes (origin: feet) -->
        <g id="kit-hero-breath">
          <!-- idle breathing -->
          <g id="kit-hero-leg-l">…</g> <g id="kit-hero-leg-r">…</g>
          <path id="kit-hero-torso" d="…" />
          <g id="kit-hero-arm-l">…</g> <g id="kit-hero-arm-r">…</g>
          <g id="kit-hero-head">
            <g class="eye"
              ><circle … /><circle class="pupil" … /><path class="lid" …
            /></g>
            <g class="eye"
              ><circle … /><circle class="pupil" … /><path class="lid" …
            /></g>
            <path class="brow brow-l" … /> <path class="brow brow-r" … />
            <g class="mouths">
              <path data-mouth="closed" … />
              <path data-mouth="small" opacity="0" … />
              <path data-mouth="wide" opacity="0" … />
              <path data-mouth="o" opacity="0" … />
              <path data-mouth="smile" opacity="0" … />
              <path data-mouth="frown" opacity="0" … />
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>
</g>
```

- Draw parts at their final place in path coordinates. Put placement on an outer, never-animated group's `transform` attribute. HyperFrames forbids CSS transforms on elements GSAP animates, and a hand-written `transform` would be overwritten.
- Eyelids (`.lid`) are skin-colored shapes over each eye, scaled from 0 (open) to 1 (closed) from their top edge. Blinks then never fight the eye scaling of an expression.
- One path per mouth shape, switched by opacity. It's simpler and more robust than morphing.
- Draw the rest pose neutral (level brows, relaxed mouth). Expressions are offsets from it.

## The rig script

A scene file's script, inside its `<template>`. Adapt the parts and numbers to the character; the structure is what matters.

```js
(() => {
  const SCENE = "kit"; // this scene's data-composition-id
  // Plain strings in selectors: the HyperFrames bundler rejects template literals there.
  const root = document.querySelector('[data-composition-id="kit"]');
  const q = (s) => root.querySelector(s);
  const qa = (s) => [...root.querySelectorAll(s)];
  const tl = gsap.timeline({ paused: true });

  // Seeded random: the same numbers every render. Never Math.random().
  function mulberry32(a) {
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rand = mulberry32(42);

  // Expressions: brow tilt (+ = inner ends up: worried/sad; - = angry), brow lift, eye size, gaze, mouth.
  const FACES = {
    neutral: { tilt: 0, lift: 0, eye: 1, look: [0, 0], mouth: "closed" },
    happy: { tilt: 4, lift: -8, eye: 1, look: [0, 0], mouth: "smile" },
    shocked: { tilt: 6, lift: -22, eye: 1.2, look: [0, 0], mouth: "o" },
    worried: { tilt: 14, lift: -6, eye: 0.95, look: [0, 6], mouth: "frown" },
    angry: { tilt: -16, lift: 4, eye: 0.9, look: [0, 0], mouth: "frown" },
    smug: { tilt: -6, lift: -4, eye: 0.8, look: [10, 0], mouth: "smile" },
    thinking: { tilt: 8, lift: -10, eye: 1, look: [12, -10], mouth: "small" },
  };

  function rig(id) {
    const el = (part) => q("#" + id + "-" + part);
    const all = (sel) => qa("#" + id + " " + sel);
    const r = {
      mouth(t, shape) {
        all("[data-mouth]").forEach((m) =>
          tl.set(m, { opacity: m.dataset.mouth === shape ? 1 : 0 }, t),
        );
      },
      // how: "take" (anticipation squash, new face, settle: the default for a mood change),
      //      "ease" (face only, no squash), "set" (instant: use it for the face at frame 0).
      face(t, name, how = "take") {
        const f = FACES[name],
          k = how === "set" ? 0 : 1,
          at = t + (how === "take" ? 0.08 : 0);
        if (how === "take") {
          tl.to(
            el("squash"),
            {
              scaleY: 0.94,
              scaleX: 1.05,
              duration: 0.08,
              ease: "power2.in",
              transformOrigin: "50% 100%",
            },
            t,
          ).to(
            el("squash"),
            {
              scaleY: 1,
              scaleX: 1,
              duration: 0.4,
              ease: "elastic.out(1, 0.5)",
            },
            at,
          );
        }
        tl.to(
          all(".brow-l"),
          {
            rotation: -f.tilt,
            y: f.lift,
            duration: 0.18 * k,
            ease: "back.out(2)",
            transformOrigin: "50% 50%",
          },
          at,
        )
          .to(
            all(".brow-r"),
            {
              rotation: f.tilt,
              y: f.lift,
              duration: 0.18 * k,
              ease: "back.out(2)",
              transformOrigin: "50% 50%",
            },
            at + 0.03 * k,
          )
          .to(
            all(".eye"),
            {
              scale: f.eye,
              duration: 0.16 * k,
              ease: "back.out(2)",
              transformOrigin: "50% 50%",
            },
            at,
          )
          .to(
            all(".pupil"),
            {
              x: f.look[0],
              y: f.look[1],
              duration: 0.12 * k,
              ease: "power2.out",
            },
            at,
          );
        r.mouth(at, f.mouth);
      },
      blink(t) {
        tl.to(
          all(".lid"),
          {
            scaleY: 1,
            duration: 0.05,
            ease: "power2.in",
            transformOrigin: "50% 0%",
          },
          t,
        ).to(
          all(".lid"),
          { scaleY: 0, duration: 0.08, ease: "power2.out" },
          t + 0.07,
        );
      },
      blinks(t0, t1) {
        // natural, irregular, and identical every render
        for (
          let t = t0 + 0.4 + rand() * 1.2;
          t < t1 - 0.2;
          t += 2.2 + rand() * 2.6
        )
          r.blink(t);
      },
      idle(t0, t1, period = 1.6) {
        // breathing: finite repeats, never repeat: -1
        const n = Math.max(1, Math.floor((t1 - t0) / period));
        tl.to(
          el("breath"),
          {
            scaleY: 1.025,
            duration: period / 2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: n * 2 - 1,
            transformOrigin: "50% 100%",
          },
          t0,
        );
      },
      // Spanish-friendly lip-sync from word timings (scene-local seconds): one shape per vowel group.
      talk(words, rest = "closed") {
        words.forEach((w, i) => {
          const vowels = w.text.toLowerCase().match(/[aeiouáéíóúü]+/g) || ["a"];
          const step = (w.end - w.start) / vowels.length;
          vowels.forEach((v, k) => {
            r.mouth(
              w.start + k * step,
              /[aá]/.test(v) ? "wide" : /[oóuúü]/.test(v) ? "o" : "small",
            );
            if (step > 0.16) r.mouth(w.start + k * step + step * 0.65, "small");
          });
          const next = words[i + 1];
          if (!next || next.start - w.end > 0.08) r.mouth(w.end, rest);
        });
      },
      walk(t0, t1, x0, x1, stride = 0.32) {
        tl.fromTo(
          q("#" + id),
          { x: x0 },
          { x: x1, duration: t1 - t0, ease: "none" },
          t0,
        );
        for (let k = 0, t = t0; t + stride <= t1; k++, t += stride) {
          const s = k % 2 ? 1 : -1;
          tl.to(
            el("lift"),
            { y: -14, duration: stride / 2, ease: "sine.out" },
            t,
          )
            .to(
              el("lift"),
              { y: 0, duration: stride / 2, ease: "sine.in" },
              t + stride / 2,
            )
            .to(
              el("leg-l"),
              {
                rotation: 22 * s,
                duration: stride,
                ease: "sine.inOut",
                transformOrigin: "50% 0%",
              },
              t,
            )
            .to(
              el("leg-r"),
              {
                rotation: -22 * s,
                duration: stride,
                ease: "sine.inOut",
                transformOrigin: "50% 0%",
              },
              t,
            )
            .to(
              el("arm-l"),
              {
                rotation: -18 * s,
                duration: stride,
                ease: "sine.inOut",
                transformOrigin: "50% 8%",
              },
              t + 0.04,
            )
            .to(
              el("arm-r"),
              {
                rotation: 18 * s,
                duration: stride,
                ease: "sine.inOut",
                transformOrigin: "50% 8%",
              },
              t + 0.06,
            );
        }
      },
      jump(t, h = 220) {
        // anticipation, stretch, hang, land squash, settle
        tl.to(
          el("squash"),
          {
            scaleY: 0.82,
            scaleX: 1.15,
            duration: 0.12,
            ease: "power2.in",
            transformOrigin: "50% 100%",
          },
          t,
        )
          .to(
            el("squash"),
            { scaleY: 1.12, scaleX: 0.9, duration: 0.1, ease: "power2.out" },
            t + 0.12,
          )
          .to(
            el("lift"),
            { y: -h, duration: 0.32, ease: "power2.out" },
            t + 0.12,
          )
          .to(
            el("squash"),
            { scaleY: 1, scaleX: 1, duration: 0.2, ease: "sine.out" },
            t + 0.22,
          )
          .to(el("lift"), { y: 0, duration: 0.28, ease: "power2.in" }, t + 0.44)
          .to(
            el("squash"),
            { scaleY: 0.8, scaleX: 1.2, duration: 0.06, ease: "power2.out" },
            t + 0.72,
          )
          .to(
            el("squash"),
            {
              scaleY: 1,
              scaleX: 1,
              duration: 0.45,
              ease: "elastic.out(1, 0.45)",
            },
            t + 0.78,
          )
          .to(
            el("shadow"),
            {
              scale: 0.6,
              opacity: 0.12,
              duration: 0.32,
              ease: "power2.out",
              transformOrigin: "50% 50%",
            },
            t + 0.12,
          )
          .to(
            el("shadow"),
            { scale: 1, opacity: 0.25, duration: 0.28, ease: "power2.in" },
            t + 0.44,
          );
      },
    };
    tl.set(all(".lid"), { scaleY: 0, transformOrigin: "50% 0%" }, 0); // eyes open at t = 0
    return r;
  }

  const hero = rig("kit-hero");
  // Word timings for this scene: voice_timing.json words minus this scene host's data-start.
  const L03 = [
    /* { text: "¿Otra", start: 0.21, end: 0.52 }, … */
  ];

  hero.face(0, "worried", "set"); // frame 0 is the thumbnail: the face is already on
  hero.idle(0, 6);
  hero.blinks(0, 6);
  hero.talk(L03, "frown");
  hero.face(3.1, "shocked"); // lands on the anchor word
  hero.jump(3.3);

  window.__timelines[SCENE] = tl;
})();
```

The ids follow the pattern `<scene>-<character>-<part>`, with the bare `<scene>-<character>` on the x group. Rename freely; what matters is one group per kind of motion.

## Line boil

Hand-drawn styles (doodle, chalk, rubber-hose, paper) feel alive when the outlines shimmer even while the character holds still. Run the ink layer through a displacement filter and change its seed 12 times a second, from the timeline:

```html
<filter id="kit-boil"
  ><feTurbulence
    id="kit-boil-noise"
    type="fractalNoise"
    baseFrequency="0.025"
    numOctaves="2"
    seed="1" />
  <feDisplacementMap in="SourceGraphic" scale="3"
/></filter>
<g filter="url(#kit-boil)">…ink lines…</g>
```

```js
for (let k = 0; k < SCENE_DURATION * 12; k++)
  tl.set(q("#kit-boil-noise"), { attr: { seed: 1 + (k % 3) } }, k / 12);
```

Apply it to line layers only, not big filled areas. It's a heavy filter.

## Acting rules

- **A mood change is a take.** Anticipation, a squash, the new face, a settle. A face never snaps from one state to another without one.
- **Don't stack moves on the same group.** A take and a jump both drive `-squash`. Leave about 0.5 s after a take before the next squash move, or use `face(t, name, "ease")`. `npx hyperframes check` reports `gsap_tween_tail` when two tweens fight.
- **Offset the parts.** The head leads and the arms follow 2–4 frames later. Never move both arms, both brows or a whole crowd in unison on one curve.
- **Contact sells weight.** Feet on the ground with a shadow that shrinks as they rise. Hands hold props, and the prop moves _with_ the hand. Pupils point at what matters.
- **Lead, act, hold.** Look toward where the action will happen, play the action fast (0.2–0.4 s), then hold the reaction (0.4–0.8 s) so it lands.
- **Squash and stretch numbers:** anticipation scaleY ~0.82–0.9, stretch ~1.1–1.15, landing ~0.8, then an elastic settle. Keep the volume roughly constant: when Y shrinks, X grows.
- **Secondary motion.** Tails, ears, antennas, scarves and hair follow the main move 2–4 frames late, with a rotation overshoot and a settle.
- **Idle life is acting.** Breathing, blinking and small weight shifts belong to characters. Titles and numbers never get these.
- **Talking.** Mouths open on vowels and close at pauses. Use the words from `voice_timing.json`. Gesture on stressed words: a hand lift or a lean on the anchor word, not on every word.

## Props and comic marks

Props are actors too.

- **Give props weight.** Anticipation before a throw, overshoot on arrival, a squash on impact, a wobble that dies out (`elastic.out`).
- **Make props specific to the world:** a cracked teapot, a ferry ticket, a lucky sock. A generic icon is a missed joke.
- **Comic marks** are short-lived shapes that sell an action. Each lives 0.2–0.6 s and is placed with seeded randomness.

| Mark                        | Use                    | Build                                                                                          |
| --------------------------- | ---------------------- | ---------------------------------------------------------------------------------------------- |
| Impact star                 | A hit, a landing       | A spiky polygon that scales 0 → 1.2 → 0 in 0.25 s with a slight rotation                       |
| Dust puff                   | Landing, a fast start  | 4–6 circles from the contact point, scale up, drift out, fade (seeded sizes and angles)        |
| Speed lines                 | Fast moves             | 3–5 strokes trailing the mover, drawn on and off with `stroke-dashoffset`                      |
| Sweat drops                 | Panic, effort          | A teardrop arcing off the head with gravity (`power2.in` on y)                                 |
| Shock lines                 | Surprise take          | Short radiating strokes that pop out of the head and retract                                   |
| Question / exclamation mark | Confusion, realization | Pops above the head with `back.out(2)`, holds, pops off                                        |
| Steam puffs                 | Anger, heat            | Circles rising and fading from the ears or a cup                                               |
| Dizzy swirl                 | Knocked out            | Stars or a spiral orbiting the head (rotation, finite repeats)                                 |
| Sparkle                     | Cleanliness, magic     | Four-point stars twinkling (scale) on a seeded schedule. Use rarely; it turns into a tell fast |

Every mark has a cause on screen, and usually a sound effect one frame after it appears.
