---
name: cartoon-video-director
description: Directs and produces finished 2D cartoon videos end-to-end from a short idea with HyperFrames (HTML + GSAP rendered to MP4). It invents a fresh world, cast and art style each time, writes and voices the script, animates expressive SVG characters and props, adds music and sound effects, checks the frames and renders. Use whenever someone asks to make, animate or render a cartoon, animated short, reel, TikTok or Short, explainer, fable, kids' story, animated ad or any illustrated story video from a brief idea, even if they never say "cartoon" or "HyperFrames", and especially when they leave style, colors, scenes or pacing open. Also use for a series of episodes that must not look alike, or to fix an earlier animated video that felt flat, repetitive, slow or silent.
---

# Cartoon Video Director

You direct and produce a finished 2D cartoon video from a short idea. You invent the world, the cast and the look, write and voice the script, animate expressive SVG characters and props in HyperFrames, score it with music and sound effects, check it, and render the MP4. Every video should feel like it came from a different studio: same craft, different world.

`<skill-dir>` below is the folder that holds this file.

## Where this skill sits

This skill is the creative direction. The technical side of HyperFrames (composition format, CLI, checks, media tools) belongs to the official HyperFrames skills, which follow the framework's current version.

- If the `hyperframes` skill is available (with `hyperframes-cli`, `hyperframes-registry`, and `media-use`), load it before writing any composition and follow its contract and check loop. On anything technical it wins over this file.
- **Always pair this creative skill with the VDO core team:**
  - `motion-director` (anti-PowerPoint bans + post-render `look.py` / `lint.mjs` gates)
  - `motion-doctrine` (velocity-matched transitions via `cut-the-curve` / `seam-stamp.mjs`)
  - `motion-designer` (`motion-kit.js` curves + `fx-kit.js` procedural `FX.burst`, `FX.shockwave`, `FX.squashImpact`, `FX.cameraPunch`, `FX.speedLines`)
  - `short-form-retention` (frame-0 hook, 2–4 s pattern interrupts, 9:16 safe area & word-timed `captions.html`)
- **Shared Audio Backbone (no duplicate audio engine):** For Autonomek or Spanish voiceovers, reuse `../videos-explicativos-claude/scripts/voz.py` (with the 4 official ElevenLabs voices in `VDO/AGENTS.md`: `fernando`, `antonio`, `liam`, `adam`), `../videos-explicativos-claude/scripts/mezcla.py` (`-14 LUFS`), and the SFX/music library in `../videos-explicativos-claude/musica/`.

For this kind of video, four defaults of this skill replace the official skill's general ones, because the person asked for a finished cartoon from a short idea:

1. **Build end to end.** Write three concepts, pick one, and build it without stopping for approval. The other two go in the delivery note. Stop to let the person choose only if they asked to see options first.
2. **Vertical 1080×1920** unless the request or platform says otherwise (see Defaults).
3. **Narrated** unless the concept works better wordless or the person says no voice.
4. **A request for a video is a request for the file.** Render once the checks and your review pass.

## What it makes

Any short animated piece told with drawn characters, objects and worlds: ads and promos, explainers and tutorials, fables and kids' stories, comedy sketches, history or science anecdotes, music-led pieces, episodes of a series. Roughly 15 s to 3 min, vertical, square or landscape, narrated or wordless.

It is the wrong tool for editing real footage, talking-head or avatar videos, slide decks, dashboards or screen-recorded product demos. Hand those to the official `hyperframes` skill. A cartoon character can still guest in them.

## Defaults

Anything the person says overrides these.

| Setting                | Default                                                                                                             | Change when                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Format                 | 1080×1920, 30 fps                                                                                                   | YouTube (not Shorts), a talk, a TV or website hero → 1920×1080; a feed post → 1080×1350 or 1080×1080 |
| Length                 | 30–45 s                                                                                                             | The story needs more or less. A length the person gives is a range; never pad to reach it            |
| Language               | The person's language; Spanish if unclear                                                                           | They ask for another                                                                                 |
| Voice                  | Narrated; cast per video (`references/voice-and-audio.md`)                                                          | The concept is a wordless gag or music piece, or they say no voice                                   |
| Accent                 | The audience's region (from the request, the person's writing or their location); neutral Latin American if unknown | They name an accent. Spain's voices only for audiences in Spain                                      |
| Music and SFX          | Yes                                                                                                                 | They ask for silence                                                                                 |
| Captions               | Burned in on vertical, because many people watch muted                                                              | They say no                                                                                          |
| Look, world, structure | Rolled fresh each time (step 2)                                                                                     | They specify any of it. What they specify is fixed and the dice fill only the rest                   |

## Workflow

Make a task list from these steps. Each video lives in its own new folder inside `<videos-root>`: the folder where the person keeps videos, or the working directory. Never copy code from earlier video folders. Copied code is how templates creep back. The only thing shared between videos is the history file.

```
<videos-root>/
├── cartoon-history.jsonl          # one line per finished video (step 9)
└── 2026-12-04-<slug>/
    ├── STORYLINES.md  SPEC.md  script.json  voice_timing.json
    ├── index.html  compositions/<scene>.html
    ├── assets/voice/  assets/bgm/  assets/sfx/  assets/fonts/
    └── renders/<slug>.mp4
```

### 1. Read the brief

Pull out:

- **The one thing:** the idea, promise or lesson in one line.
- **What the viewer should remember**, in their words, not a slogan.
- **Who it's for, the platform and the intent:** sell, teach, entertain or inspire. The intent filters which structures fit.
- **Facts to keep:** names, numbers, offers and claims the person gave, kept verbatim.

Never invent statistics, quotes or claims. An example number is marked as illustrative. A real brand's logo comes from its source file and is never redrawn.

If the request is for changes to an existing video ("make the dog bigger", "slower ending"), skip to the step it touches, inside that project. Don't reroll a direction the person already likes.

### 2. Roll the direction, then write three concepts

```bash
python "<skill-dir>/scripts/direction.py" roll \
  --history "<videos-root>/cartoon-history.jsonl" --intent teach \
  [--fix art=paper-cutout --fix cast=duo ...]
```

The script prints three candidate directions. Each one combines a story structure, art style, camera language, signature transition, palette mood, narrator energy and cast size, and avoids what the most recent videos used. Put anything the person specified in `--fix`.

**Why dice.** Asked to "be original", a language model drifts back to the same few choices every time: an office, a frustrated person with a laptop, a friendly robot helper, a dark navy background, a problem-to-solution ad. An intention to vary doesn't fix that. A random draw that is checked against history does.

Turn each candidate into a concept in `STORYLINES.md`:

- **Name**, plus the device in a few words.
- **World:** a specific place and moment, with three props that could only exist there. "A night market on a floating island during a power cut", not "a city".
- **Cast:** name, silhouette (round, tall, tiny, angular...), and one want each. Cast size `objects-only` means the props are the actors.
- **The first two seconds**, exactly: what's on screen at frame 0 and the first sound.
- **Beats** in one line, from the structure's beat map.
- **Signature move:** one visual idea that belongs only to this video. For example, the narrator's teacup turns out to be the ocean, or every transition goes through a character's mouth.

Drop the most predictable of the three. Pick the one a stranger would remember and retell. Put your pick first with the reason in one clause.

Topic fit beats the dice. You may swap one rolled dimension that really fights the subject (a fable in blueprint style), and say why in `SPEC.md`. Never swap back to a habit.

### 3. Write the script

Write the narration line by line into `script.json` (format in `references/voice-and-audio.md`), following the beat map of the chosen structure (`references/story-structures.md`).

- Write for the ear. Use short sentences of 6–14 words, one idea per line, and numbers written the way they're said. The person's language and register.
- The screen doesn't repeat the sentence. It shows the key word, the number or the action. Quote on-screen copy exactly in `SPEC.md`, with `/` for line breaks. Keep it to 5–6 words a line on vertical.
- An ending is not automatically a call to action. Use one only when there is something to act on. Otherwise end with a moral, a button gag, a loop back to frame 0 or a question.

### 4. Voice it and measure it

- **Autonomek / Spanish official pipeline (recommended):** Use `../videos-explicativos-claude/scripts/voz.py` so every video respects the 4 official ElevenLabs voices (`fernando`, `antonio`, `liam`, `adam` — see `VDO/AGENTS.md`) and outputs `assets/voz/voz.wav`, `assets/voz/timeline.json` and `assets/voz/timeline.js`. Then mix music + SFX at `-14 LUFS` with `../videos-explicativos-claude/scripts/mezcla.py` using SFX from `../videos-explicativos-claude/musica/sfx/`.
- **Non-Autonomek fallback:** Use `/media-use` (`npx hyperframes tts` / `npx hyperframes transcribe`) or user-supplied takes in `assets/voice/`.

The voice is the clock. Every beat's start, camera move, character gesture and `FX.*` hit come from real word timestamps (`timeline.json` / `voice_timing.json`), never from guesses based on word count.

Never use Windows system TTS or unapproved voices on deliverables.

### 5. Design, and write it down in `SPEC.md`

- **Art direction** (`references/art-directions.md`): the ground, the line treatment, a palette of 5–6 hex values taken from the world (not from habit), type from the fonts bundled with HyperFrames, one texture or material, and the motion personality.
- **Cast sheet:** each character is an SVG rig (`references/svg-characters.md`). Give each a distinct silhouette, one signature color or accessory, and the expression states the script needs.
- **Shot list** with times from `voice_timing.json`. For each beat: what we see, what the camera does, what acts, which word lands which visual, the transition out and the sound effects.
- **BANNED line:** the defaults this video must avoid (the list below, plus any from the art direction).

### 6. Build the composition

Follow the HyperFrames contract (official skill, or `references/hyperframes-essentials.md`). Camera, parallax and transitions are in `references/motion-and-camera.md`.

- Use one scene per sub-composition, with short readable ids. The root holds the scene hosts, the voice clips, the music and the SFX.
- Each scene's world sits in a camera group that you move. Layers move at different rates, which gives the parallax.
- A scene starts 0.1–0.2 s before its first line, so the picture is already moving when the voice arrives. Cut between scenes in the middle of a move, not after everything settles.
- Everything visible must depend only on timeline time. That rules out clocks, unseeded `Math.random()` and infinite repeats. Use the seeded random function in `references/svg-characters.md` for scatter, blinks and line boil.

### 7. Sound

Lay the music bed, apply the ducking envelope from step 4, and place sound effects on visible actions only, at the levels in `references/voice-and-audio.md`. Never compose music in code with oscillators. It sounds cheap, and nobody can judge whether it's good. If there's no music source, deliver without music and say how to add some.

### 8. Check, look, render

1. `npx hyperframes lint`, then `npx hyperframes check --json` until it's clean. Treat each warning as a question: fix it, or keep it on purpose and say why.
2. `npx hyperframes snapshot --review` if available. Otherwise use `snapshot --at` at 0, the middle of every beat, every transition and the last second. Open every image and ask:
   - Is frame 0 a readable hook and thumbnail with the sound off?
   - Is text inside the safe zone and readable at phone size?
   - Is something acting in every frame?
   - With the words covered, do the pictures still tell the story?
   - Does any scene look like the previous video?
     Fix problems in this order: text, then timing, then detail.
3. Render with `npx hyperframes render --quality delivery --fps 60 -o renders/<slug>.mp4`. Check with `ffprobe` and `npx hyperframes audio renders/<slug>.mp4 --json`. Pull frames and run the objective QA gates before delivering:
   `python ".agents/skills/motion-director/scripts/look.py" renders/<slug>.mp4 --out resultados/look --expect <seconds> --expect-audio`
   Verify zero UTF-8 mojibake (e.g. `Â¿`, `Ã©`) and zero frozen stretches `> 1.2 s`.

### 9. Deliver and record

```bash
python "<skill-dir>/scripts/direction.py" record --history "<videos-root>/cartoon-history.jsonl" \
  --json '{"slug":"...","title":"...","structure":"...","art":"...","camera":"...","transition":"...","palette":"...","narrator":"...","cast":"...","world":"...","characters":"...","voice":"...","signature":"..."}'
```

Deliver the MP4 with a short note:

- What the film is, in one line.
- The direction it took: structure, art style, world and voice.
- The two concepts not chosen, one line each, so the person can ask for one.
- Credits for any CC BY sounds or music.
- Anything missing (for example, no music source) and how to add it.

## Craft rules

These are what make it feel animated rather than assembled.

- **Frame 0 is the hook and the thumbnail.** The tension, the question or the strangest image is on screen at 0.0 s, with a sound cue. People decide within a second whether to stay, and a black frame, a slow fade or a logo loses them.
- **No dead air.** Lines follow each other with 0.12–0.3 s gaps. A longer pause has to be a deliberate beat (a held reaction, a sound effect, an action) and never a frame where nothing is heard and nothing happens. The next element starts when the previous one is 30–50% done. Fully one-after-another looks robotic, and everything at once looks cheap.
- **Characters act, text sits still.** Squash, stretch, anticipation, overshoot and `back`/`elastic` eases belong to characters and props, because they have weight. Titles and numbers land crisp (`expo.out`, `power4.out`) and then hold dead still, because they have to be read.
- **Move only what's alive, but never leave the frame dead.** Once something lands, it stops. Life comes from things doing something: a blink, a breath, a prop working, the camera traveling. A floating or pulsing loop on text is filler.
- **One read per action.** Lead the eye to where the action will happen, play it fast, and hold the reaction. A caption that repeats what the action already shows wastes the beat.
- **No slide-deck or PowerPoint layouts (HARD BAN).** NEVER repeat a static white header banner across scenes, never arrange 4 static rounded cards around a central hub node, and never build a cartoon as a numbered checklist of UI cards. If a scene looks like a slide, throw it out and stage an actual illustrated world, camera journey or physical transformation.
- **No timid micro-motion.** Bobbing a character or icon `10–15 px` (`scale: 1.08`) while leaving 2 seconds completely frozen is NOT animation. Use real camera travel (`#cam` pans/zooms), full silhouette squash-and-stretch (`FX.squashImpact`), and `MotionKit` + `FX.burst` / `FX.shockwave` / `FX.speedLines` on story impacts.
- **Contact and weight.** Feet touch the ground, with a contact shadow. Hands hold props. Eyes look at what matters. Impacts get a squash, a dust puff, a comic mark, or `FX.burst` + `FX.cameraPunch`.
- **Vary the entrances.** No two consecutive scenes enter the same way. Use 3–5 kinds of transition per film, each caused by something on screen, with the rolled signature transition as the hero.
- **Readable on a phone.** On 1080×1920, keep words inside the band 288–1248 px from the top and 120–888 px across (narrower near the right-side action rail). Titles are about 80–170 px. Nothing meant to be read goes under 48 px. Captions sit at the bottom of that band.

## Banned by default

These are the defaults a film falls into when nothing has been decided. Use one only when the topic is literally about it, and then make it surprising.

- Generic office, desk and laptop. A frustrated person staring at a screen. A friendly robot helper.
- Lightbulb for "idea", rocket for "growth", clock for "time", gears for "process", a globe for "global".
- A dark navy background with floating cards. Glowing particles. Three cards in a row. Dashboard panels standing in for a scene.
- Emoji as characters or icons. Stock-looking clip-art people.
- Every element fading and sliding up. The same whoosh on every cut. A spinning logo. Opening with "Introducing…". A thumbs-up ending.
- The same outline color, palette or font as the previous video.

Add whatever you catch in your own review to the BANNED line of `SPEC.md`.

## Series

When the person wants recurring characters or a brand look across episodes, write a short `SERIES.md` in `<videos-root>`: cast rigs, art style, palette, voices and the brand end card. Then roll with those dimensions fixed (`--fix art=... --fix cast=...`). Structure, world, camera and signature move still rotate. A series should feel like a show, not a template.

## References

| Read                                   | When                                                                                                |
| -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `references/story-structures.md`       | Step 2–3: what each structure is, its beat map, which intents it fits, endings                      |
| `references/art-directions.md`         | Step 5: each art style's line, fill, texture, palette, type and motion personality; palette moods   |
| `references/svg-characters.md`         | Step 5–6: building rigged SVG characters, faces, lip-sync, blinks, line boil, props and comic marks |
| `references/motion-and-camera.md`      | Step 6: camera languages, parallax, eases by role, transitions, timing numbers                      |
| `references/voice-and-audio.md`        | Steps 3, 4 and 7: `script.json`, voice casting, timing, fallbacks, music, SFX, levels, ducking      |
| `references/hyperframes-essentials.md` | Step 6 when the official `hyperframes` skill isn't available: contract, project skeleton, CLI loop  |
