# Art directions

An art direction is a whole way of drawing _and_ moving: line, fill, texture, palette, type and motion personality go together. The ids match `scripts/direction.py`. Within a style, the specific palette and shapes still come from the world of the video.

## Contents

1. [Rules for every style](#rules-for-every-style)
2. [Styles](#styles): bold-outline, flat-geometric, paper-cutout, chalkboard, notebook-doodle, rubber-hose, mid-century, isometric-diorama, neon-night, storybook-watercolor, pixel-art, clay-soft, shadow-puppet, comic-halftone, blueprint
3. [Palette moods](#palette-moods)
4. [Building a palette from the world](#building-a-palette-from-the-world)

## Rules for every style

- **Fonts.** These are bundled with HyperFrames and resolve by name: Inter, Montserrat, Outfit, Nunito, Oswald, League Gothic, Archivo Black, Space Mono, IBM Plex Mono, JetBrains Mono, EB Garamond, Playfair Display, Source Code Pro, Noto Sans JP, Roboto, Open Sans, Lato, Poppins. Any other family needs an `@font-face` pointing at a file in `assets/fonts/`. Use at most two families per video.
- **Textures are static and deterministic.** An SVG `feTurbulence` with a fixed `seed` gives the same grain every frame. Put a texture on one overlay layer or one `<filter>` shared by many shapes, not a separate heavy filter per element, because filters slow the render.
- **Hand-drawn life** (line boil, flicker, gate weave) comes from a seeded random of `Math.floor(t * 12)`, so it is the same every render (`svg-characters.md`).
- **Stop-motion or "on twos" stepping**: GSAP's `ease: "steps(n)"`, with `n` = tween duration × 12.
- **The ink color is never pure `#000`.** Take it from the darkest value of the palette, so outlines belong to the world.
- **The world is not a void.** Every scene has a ground, a horizon or a set, plus light. A dark empty background with small things floating in it is the most generic look there is.

## Styles

### bold-outline

- **Look:** thick ink outlines (6–10 px at 1080 wide), flat saturated fills, one cel-shadow shape per form, rounded friendly silhouettes.
- **Type:** Archivo Black or Nunito 900 for titles, Nunito for captions.
- **Motion:** playful springs. `back.out(1.6)` and `elastic.out(1, 0.5)` on characters and props, big anticipation and squash.
- **Avoid:** the same navy ink and candy palette every time. Derive both from the world.

### flat-geometric

- **Look:** no outlines. Characters and sets built from circles, rounded rectangles and triangles. Soft two-stop gradients for volume, long soft shadows.
- **Type:** Poppins, Outfit or Montserrat.
- **Motion:** smooth and premium. Springs with damping 0.7–0.85 (`back.out(1.1)`), shapes morphing into each other, clean match cuts.
- **Avoid:** floating UI cards. Keep it a world, not an infographic.

### paper-cutout

- **Look:** layered paper shapes with slightly irregular edges, a paper-fiber texture (`feTurbulence` baseFrequency ~0.8 + `feColorMatrix`), and a drop shadow under each layer (offset 4–8 px, blur 6) so layers read as physically stacked.
- **Type:** Archivo Black, or letters cut out as shapes.
- **Motion:** stop-motion. Every move `steps()`-ed at 12 fps, a tiny seeded jitter on held pieces, joints as visible paper fasteners.
- **Transitions:** paper-tear, a hand sliding a new layer in, a fold.

### chalkboard

- **Look:** slate ground (deep green-black or blue-black) with faint erased smudges. Chalk strokes in white and 2–3 pastels, with a rough edge (`feTurbulence` + `feDisplacementMap` scale ~3) and dusty texture.
- **Type:** titles drawn as strokes, or a chalk font via `@font-face`. Nunito for captions.
- **Motion:** everything is drawn on (`stroke-dashoffset` to 0, 0.3–0.8 s per shape), with chalk-tap SFX. Erasing is a transition.
- **Good for:** teaching, math and science, "the teacher's secret".

### notebook-doodle

- **Look:** lined paper with a red margin line, ballpoint-blue lines 3–4 px with boil at 12 fps, highlighter blocks (yellow, pink, green at `mix-blend-mode: multiply`), and doodles in the margins.
- **Type:** a handwriting font via `@font-face`, or Nunito.
- **Motion:** drawn on, with scribble fills, things torn off the page, and a pen tip that enters frame to draw.
- **Good for:** students, tips, life hacks, personal stories.

### rubber-hose

- **Look:** 1930s cartoon. Noodle limbs with no elbows, pie-cut or pill eyes, round bodies. Black ink on sepia or cream, or black-and-white plus one spot color. Film grain, vignette and a seeded gate weave (±1–2 px whole-frame jitter).
- **Type:** League Gothic or Oswald, in art-deco title cards.
- **Motion:** everything bounces in time. Characters, props and even buildings squash on a shared beat (pick the BPM of the music). Big takes, with eyes popping out.
- **Avoid:** imitating any specific studio's characters. Invent your own design.

### mid-century

- **Look:** 1950s modern illustration. Angular stylized characters with small or huge heads, a limited palette (for example mustard, teal, coral, cream, charcoal), color fills offset 4–8 px from the line work, dry-brush textures, starbursts and boomerang shapes.
- **Type:** Outfit or Poppins in uppercase with wide tracking, and Playfair Display italic for accents.
- **Motion:** limited animation. Hold a pose, snap to the next (0.1–0.15 s), hold again. The economy is the charm.

### isometric-diorama

- **Look:** a tiny world on a 30° isometric grid (a block, an island, a room cut open), small characters, soft ambient shadows and tidy tile edges.
- **Type:** Poppins or Outfit, labels on little signs inside the world.
- **Motion:** the camera glides across the diorama while the little scenes play out. Pieces pop up from below with a spring.
- **Good for:** systems, cities, processes, "a day in…".

### neon-night

- **Look:** a night world (street, rooftop, diner, arcade) with a near-black ground that still has a horizon and buildings. Neon-tube outlines in 2–3 hues with a glow (`feGaussianBlur` copy under the stroke), wet ground reflections (mirrored, blurred, 25% opacity) and seeded rain streaks.
- **Type:** League Gothic or Oswald; signs in a neon-script `@font-face` if you have one.
- **Motion:** smooth camera drifts, sign flicker on a seeded schedule, color floods as transitions.
- **Avoid:** glow on everything. Glow belongs to light sources only.

### storybook-watercolor

- **Look:** warm paper ground, soft washes with darker pooled edges (`feTurbulence` + `feDisplacementMap` on the shapes, stacked at low opacity with `multiply`), optional thin ink line, lots of air.
- **Type:** EB Garamond or Playfair Display. A drop cap on the title.
- **Motion:** gentle `sine.inOut` and `power2.inOut`, slow camera pans across a double-page spread, page-turn transitions.
- **Good for:** fables, bedtime stories, history, emotional pieces.

### pixel-art

- **Look:** a coarse grid (for example 1080/8 = 135 pixels wide) drawn with `<rect>`s and `shape-rendering="crispEdges"`, a limited 8–16 color palette and dithered shading.
- **Type:** Space Mono or JetBrains Mono, or a pixel font via `@font-face`.
- **Motion:** move in whole grid steps (`steps()` eases, positions in multiples of the pixel size), 2–4 frame sprite cycles, screen shake on hits, game UI for counters (lives, coins, XP).
- **Good for:** gaming, tech, retro nostalgia, "level up" stories.

### clay-soft

- **Look:** soft rounded volumes with radial gradients, one specular highlight per form, subtle fingerprint noise, soft contact shadows, pastel or candy colors.
- **Type:** Nunito 900 or Poppins, in chunky rounded titles.
- **Motion:** squishy. Heavy squash and stretch, wobbly settles (`elastic.out(1, 0.4)`), things plopping onto surfaces.

### shadow-puppet

- **Look:** black silhouettes with pinned joints against a glowing backdrop (sunset, lantern or paper-screen gradient), one accent color, and cut-out holes in silhouettes for detail.
- **Type:** EB Garamond or Playfair Display, or League Gothic for drama.
- **Motion:** the jointed, slightly stiff motion of rods. A seeded flicker of the light source. Scale changes as figures move nearer to the light.
- **Good for:** myths, legends, drama, "the true story of…".

### comic-halftone

- **Look:** a comic page with thick panel borders and gutters. Halftone dot fills (an SVG `<pattern>` of circles), speed lines, impact bursts, speech balloons and onomatopoeia ("¡ZAS!", "¡PUM!") as big outlined lettering.
- **Type:** Archivo Black or League Gothic with a thick stroke, and Nunito in the balloons.
- **Motion:** the camera hops panel to panel. Characters break out of panel borders on big moments. Freeze frames hit with a screen flash.

### blueprint

- **Look:** blueprint-blue paper with a fine grid, white 2–3 px line drawings, dimension arrows, callout circles and annotations, and exploded views.
- **Type:** IBM Plex Mono or Space Mono for labels, Oswald for titles.
- **Motion:** drawn on (`stroke-dashoffset`), parts sliding apart into exploded views and snapping back, the camera zooming into details.
- **Good for:** how-it-works, engineering, "the anatomy of…". Mixed with a soft cartoon character it becomes charming.

## Palette moods

Starting points, not fixed swatches. Shift the hues toward the world of the video.

| Mood             | Character                              | Example hex                                                         |
| ---------------- | -------------------------------------- | ------------------------------------------------------------------- |
| sunny-warm       | Warm daylight                          | `#FFE29A` `#FF9F43` `#E4572E` `#3FA7D6` ink `#3B2A20`               |
| dusk-cool        | Blue hour, one warm light              | `#2E3A87` `#8E7CC3` `#3BB3A8` `#FFB86B` ink `#141B3A`               |
| candy-pastel     | Soft with one pop                      | `#FFD6E0` `#C1E7E3` `#FFF1B5` `#B8B8F3` pop `#FF4F79` ink `#3A2E4F` |
| earthy-muted     | Calm and tactile                       | `#C9744A` `#7A8B5B` `#D9A441` `#EFE6D8` ink `#3D3128`               |
| duotone-pop      | Two strong colors plus ink             | `#FF5A36` `#1F6FEB` ground `#F6F1E7` ink `#1B1B1B`                  |
| jewel-tones      | Rich on deep grounds                   | `#0F6E5A` `#1C3F95` `#A4243B` `#D8A31A` ground `#14121F`            |
| mono-plus-accent | One hue in many values plus one accent | `#E8F1F2` `#A9C7CB` `#5E8C93` `#2C4A50` accent `#FF6B35`            |
| retro-faded      | Sun-faded print                        | `#E9C46A` `#E76F51` `#2A9D8F` `#F4E9D8` ink `#264653`               |
| night-vivid      | Near-black with saturated light        | ground `#0B0B1A` `#FF3EA5` `#3EF2FF` `#B6FF3B` `#FFD23F`            |

## Building a palette from the world

1. List the world's three signature materials or objects. For example, in a bakery at dawn: flour, crust and jam.
2. Take one color from each. Add a ground that sets the time of day, and an ink from the darkest shade of the ground or a material.
3. Ration an **accent** for the one thing that matters: the hero's signature item, the payoff and the key word.
4. Check that characters separate from the ground in _value_, not just hue. Squint at a snapshot, or view it in grayscale.
5. Check that text contrast is at least 4.5:1 against what's behind it. `npx hyperframes check` reports contrast failures with a suggested color.
6. Write the final hex values in `SPEC.md`, and don't reuse the previous video's ground or ink.
