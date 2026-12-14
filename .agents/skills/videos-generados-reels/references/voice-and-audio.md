# Voice, music and sound effects

## Contents

1. [script.json](#scriptjson)
2. [Writing for the ear](#writing-for-the-ear)
3. [Casting the voice](#casting-the-voice)
4. [Timing: the voice is the clock](#timing-the-voice-is-the-clock)
5. [Fallbacks when edge-tts can't run](#fallbacks-when-edge-tts-cant-run)
6. [Music](#music)
7. [Sound effects](#sound-effects)
8. [Levels and the final check](#levels-and-the-final-check)

## script.json

```json
{
  "voice": "es-CO-SalomeNeural",
  "rate": "+4%",
  "pitch": "+0Hz",
  "start": 0.2,
  "gap": 0.18,
  "end_hold": 2.0,
  "caption_words": 3,
  "lines": [
    {
      "id": "l01",
      "beat": "hook",
      "text": "Esta tostada lleva tres horas esperando a alguien."
    },
    {
      "id": "l02",
      "beat": "hook",
      "text": "¿Y tú?",
      "voice": "es-CO-GonzaloNeural",
      "rate": "+12%"
    },
    {
      "id": "l03",
      "beat": "diagnosis",
      "text": "El problema empezó a las seis de la mañana.",
      "pause_after": 0.5
    },
    {
      "id": "l04",
      "beat": "payoff",
      "audio": "takes/l04.wav",
      "words": "takes/l04.transcript.json"
    }
  ]
}
```

- `id` becomes the file name `assets/voice/<id>.wav`, so use letters, digits, `-` and `_` only.
- `beat` is a free label that ties a line to its beat in `SPEC.md`.
- `voice`, `rate` and `pitch` can be set per line, which is how dialogue works.
- `pause_after` adds a deliberate pause after a line, on top of `gap`. Fill that pause with action.
- `gap_before` overrides the gap for one line. `at` pins a line to an absolute time.
- `audio` uses a recording or a file made by another TTS instead of `text`. `words` is a list or a transcript file; without it, word times are estimated from the text.
- Run it again after editing a line. Unchanged lines are reused from a cache, so only the changed ones are synthesized again.

## Writing for the ear

- **Short sentences.** 6–14 words, one idea each. A long sentence becomes two lines.
- **Spoken language,** in the audience's own register and words: "plata", "lana" or "pasta" depending on the country, "ustedes" in Latin America.
- **Numbers the way they're said.** Write "tres de cada diez" rather than "30%" when that's how a person would say it. Check that the TTS says brand names, acronyms and English words correctly. If not, spell them phonetically in `text` and keep the real spelling for the on-screen copy.
- **Punctuation drives the delivery.** Commas give short pauses, "…" gives a hesitation, "¿?" and "¡!" change the intonation. Use exclamations sparingly, or everything shouts.
- **The screen doesn't repeat the sentence.** The voice says "nadie quería lavar los platos"; the screen shows a tower of plates wobbling, plus at most one word.

## Casting the voice

Choose by audience region, then by character, then by energy. Check the current names with `edge-tts --list-voices | grep '^es-'`, because the list changes.

| Region                              | Voices (female / male)                                            |
| ----------------------------------- | ----------------------------------------------------------------- |
| Colombia                            | `es-CO-SalomeNeural` / `es-CO-GonzaloNeural`                      |
| Mexico                              | `es-MX-DaliaNeural` / `es-MX-JorgeNeural`                         |
| US Spanish (neutral Latin American) | `es-US-PalomaNeural` / `es-US-AlonsoNeural`                       |
| Argentina                           | `es-AR-ElenaNeural` / `es-AR-TomasNeural`                         |
| Chile                               | `es-CL-CatalinaNeural` / `es-CL-LorenzoNeural`                    |
| Peru                                | `es-PE-CamilaNeural` / `es-PE-AlexNeural`                         |
| Venezuela                           | `es-VE-PaolaNeural` / `es-VE-SebastianNeural`                     |
| Spain                               | `es-ES-ElviraNeural`, `es-ES-XimenaNeural` / `es-ES-AlvaroNeural` |

For other languages, use the same pattern with their locale.

edge-tts doesn't accept custom SSML styles, so energy comes from the writing plus `rate` and `pitch`. Stay within ±20 Hz of pitch; beyond that the voice sounds synthetic.

| Narrator energy    | rate               | pitch              | Notes                                                                                                 |
| ------------------ | ------------------ | ------------------ | ----------------------------------------------------------------------------------------------------- |
| `warm-storyteller` | −6% to +0%         | −2 Hz              | Longer `pause_after` at turns                                                                         |
| `deadpan`          | +0%                | −4 Hz              | Flat punctuation (periods, no "!")                                                                    |
| `hype`             | +12% to +18%       | +2 Hz              | Short lines, more "¡!"                                                                                |
| `whisper-secret`   | −8%                | −6 Hz              | Write it conspiratorially ("no se lo digas a nadie…"); in the mix, a slight high-pass and less reverb |
| `documentary`      | −8%                | −6 Hz              | A serious male or female voice against silly visuals                                                  |
| `curious-kid`      | +6%                | +10 to +15 Hz      | Questions; a lighter voice                                                                            |
| `first-person`     | Fits the character | Fits the character | The character's own voice. A small object can be +12 Hz and fast; a mountain −15 Hz and slow          |
| `duet`             | Contrast the two   | Contrast the two   | Opposite genders or regions, or very different energies                                               |

Don't default to the same voice every time. The history records it; rotate when nothing ties the video to a voice.

## Timing: the voice is the clock

For Autonomek / Spanish projects, generate voice and exact word timestamps via `../videos-explicativos-claude/scripts/voz.py` (`assets/voz/timeline.json` + `assets/voz/timeline.js`) and master audio at `-14 LUFS` with `../videos-explicativos-claude/scripts/mezcla.py`. Keep `assets/voz/` or `assets/voice/` synchronized to the real audio duration:

How to use `voice_timing.json`:

- **Scenes.** A scene's host `data-start` is about 0.1–0.2 s before the `speech_start` of its first line. Its `data-duration` runs to just after the beat's last line, plus any reaction hold. The next scene starts in the middle of the outgoing move.
- **Anchor words.** Each key visual lands on its word's `start`: the price on "nueve", the crash on "cayó". Inside a scene, local time = absolute time − the host's `data-start`.
- **Lip-sync.** Pass the words of each character's lines to the rig's `talk()` (`svg-characters.md`).
- **Root length.** The root `data-duration` = `suggested_duration` (last speech + `end_hold`), adjusted for the end card.
- **Dead air.** Any stretch longer than ~0.5 s with no voice needs an action and usually a sound effect. A held reaction is a beat; an empty frame is not.

`voice_clips.html` has the `<audio>` clips ready to paste into the root, plus a music bed example already carrying the ducking automation.

## Fallbacks when edge-tts can't run

edge-tts needs internet access to Microsoft's speech service. When the script reports it can't reach it, in order:

1. **HyperFrames' own voices,** through the official `media-use` skill (follow its sign-in rules). HeyGen voices include word timestamps. Locally, `npx hyperframes tts "<line>" --voice ef_dora -o takes/l01.wav` uses Kokoro, whose Spanish voices are fewer and flatter: say so in the delivery note.
2. **A recording by the person.** Put the files in `takes/` and reference them with `"audio"`.
3. **Word timings for any of these:** `npx hyperframes transcribe takes/l01.wav --model small --language es --json`, then point the line's `words` at the transcript. Never use the default `small.en` model for Spanish: it translates the speech into English.

Then use `/media-use` or `voz.py --alinear` so trimming, scheduling, captions and ducking stay aligned. If no voice is possible at all, tell the person and offer a version carried by captions, music and sound effects.

## Music

Sources, in order:

1. The person's own track.
2. `npx hyperframes media-use resolve --type bgm --intent "<feel, tempo>" --project .` (the HeyGen catalog when signed in, local generation otherwise; see the `media-use` skill).
3. The shared library in `../videos-explicativos-claude/musica/` (`catalogo.json`, `sfx/catalogo.json`, mixed via `mezcla.py`).
4. None: deliver without music and say in one line how to add some.

Never write music in code (oscillators, Web Audio synths). It sounds cheap, and nobody can hear whether it's good before the person does.

- **Search by feel and tempo, not by topic.** "Playful pizzicato, light percussion, 100 bpm, builds at the end" works; "music about pizza" doesn't. Match the art direction: rubber-hose wants hot jazz or ragtime, pixel wants chiptune, storybook wants celesta and strings, neon wants synthwave.
- **Start at a strong bar,** not the track's quiet intro. End on a bar line with a 0.8–1.5 s fade under the end card.
- **Let the music act.** Drop it out for the "record scratch" moment, hold it back until the payoff, or change it when the world changes. `npx hyperframes beats <file>` gives the beat grid for landing the payoff and the end card on strong beats.

## Sound effects

Few and exact: each one has a visible cause. Cartoon vocabulary, as concrete search names (Openverse and most libraries are searched in English):

| Action                  | Search names                                                 |
| ----------------------- | ------------------------------------------------------------ |
| Jump, bounce            | `cartoon boing`, `spring boing`                              |
| Fast exit               | `cartoon zip`, `whoosh short`, `slide whistle up`            |
| Fall                    | `slide whistle down`, `falling whistle`                      |
| Hit, bump               | `cartoon bonk`, `wood knock`, `impact bass`                  |
| Pop-in, appear          | `pop`, `cork pop`, `bubble pop`                              |
| Running feet            | `cartoon running feet`, `scramble footsteps`                 |
| Squeeze, small creature | `squeak toy`, `rubber squeak`                                |
| Realization, idea       | `ding`, `glass ping`                                         |
| Joke landing            | `rimshot`, `kazoo`, `sad trombone`                           |
| Freeze, myth break      | `record scratch`, `tape stop`                                |
| Paper and drawing       | `paper rip`, `pencil scribble`, `chalk tap`, `marker squeak` |
| Crowd reaction          | `crowd gasp`, `crowd laugh small`, `kids cheer`              |

- **Where to get them:** `npx hyperframes media-use resolve --type sfx --intent "<name>"`. It tries the HeyGen catalog when signed in, then Openverse (CC0 and CC BY only), then a bundled library (whoosh, pop, click, chime, riser, impact-bass, glitch, sparkle, typing…).
- **Credit** every CC BY sound in `assets/sfx/CREDITS.md` and in the delivery note.
- **Placement.** The sound's peak lands one frame after its picture. `npx hyperframes audio <file> --json` reports where a file peaks.
- **Variety.** Rotate 2–3 takes of a repeated sound. The same whoosh on every cut is the most common tell. Keep all effects on one lane, and add a second lane only where two overlap.
- **Frame 0** gets an opening sound cue (an impact, a pop, a gasp, a record scratch), so the hook works with sound on too.

## Levels and the final check

| Track     | Level                                                                                                                                                                                  |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Voice     | `data-volume="1"`; true peak at −1 dBTP or lower                                                                                                                                       |
| Music bed | `data-volume` ≈ 0.4 on its own. The ducking lane from `voice_timing.py` dips it to 0.35 of that under speech (≈ 0.14, about −17 dB), and it rises between lines and after the last one |
| SFX       | 0.3–0.5. Hits sit 3–6 dB over the bed and never over the voice                                                                                                                         |
| Mix       | About −16 to −14 LUFS for social. `npx hyperframes normalize-audio` matches the levels                                                                                                 |

A `volume` automation lane multiplies `data-volume`, so set the level in one place and the shape in the other. Don't also tween volume with GSAP. Music that has most of its energy under 150 Hz disappears on phone speakers, so prefer beds with a clear mid-range.

After rendering, run `npx hyperframes audio renders/<slug>.mp4 --json`. Confirm sound is present, the hits land where the picture hits, and the loudness is in range. In the delivery note, say that the audio was measured, not heard.
