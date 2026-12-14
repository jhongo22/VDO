# SPEC — Cartoon 2D Showroom: "Bot Pinocho" vs Agente IA de Autonomek

## Format & Delivery
- Canvas: `1080×1920` (vertical 9:16), `30 fps`, `35.6s` (`1068` frames)
- Output: `videos/cartoon-bot-pinocho-autonomek.mp4`
- Voiceover: ElevenLabs **Liam** (`TX3LPaxmHKxFdv7VOQHJ`, `eleven_multilingual_v2`, Spanish, `speed: 1.14–1.15`)
- Captions: Word-by-word synced karaoke captions (`compositions/captions.html`, `y: 1495..1615px`)

## Visual System (100% Original Showroom 2D Cartoon)
- **Setting**: Vibrant luxury display showroom — pearl-lilac walls (`#F5F3FF` → `#EDE9FE`), ceiling spotlight rail casting warm golden cones (`#FEF08A`), glossy perspective tiled showroom floor with specular highlights, red velvet VIP ropes (`#DC2626`) on brass stanchions (`#F59E0B`), illuminated center display podium, giant hanging showroom price tags.
- **Outline Style**: Crisp 2D cartoon SVG ink strokes (`#0F172A`, `stroke-width: 4`, round joins/caps).
- **Color Roles & Contrast**:
  - Showroom pearl/lilac ground: `#F5F3FF` / `#EDE9FE`
  - Warm spotlight glow: `#FEF08A`
  - Alert / fake offer red: `#EF4444` (dark `#B91C1C` fill behind `#FFFFFF` text, contrast > 6.4:1)
  - Electric purple showroom accent: `#7C3AED` (`#5B21B6` behind `#FFFFFF` text)
  - Autonomek blue: `#2563EB` (`#1D4ED8` behind `#FFFFFF` text)
  - Verified emerald: `#10B981` (`#047857` behind `#FFFFFF` text, contrast > 5.4:1)
  - Cartoon ink / dark slate: `#0F172A`
- **Typography**: Bundled `Fredoka` / `Space Grotesk` / `Inter` (`Plus Jakarta Sans` fallback sans-serif) — bold chunky display for cartoon signs/banners, tabular crisp sans for prices & metrics.
- **Banned Defaults**: No flat dashboard cards, no dark-office/bedroom/warehouse/cockpit imagery, no bounce/elastic easing on numbers or prices, no fade-in from black on Frame 0, no blank frames on scene cuts.

## Motion Grammar
- Characters & physical props (Bot Pinocho's wooden nose, hanging tags, product boxes, dice, 8-ball, padlock, Mateo's gestures): `back.out(1.7)` and `elastic.out(1, 0.5)`.
- Numbers, prices, verified WhatsApp metrics (`$2,000 USD`, `12 unidades`, `0% PRECIOS INVENTADOS`): firm `power3.out` slide/fade with zero overshoot bounce.
- Safe margins: all key text/badges inside `x: 90..990px`, top headers `y: 135..295px`, main stage `y: 310..1420px`, karaoke captions `y: 1495..1615px`.

## Shot List (Synced to Real Liam VO Durations)
1. **Scene 1 — `scene-1-pinocho` (`0.0s–9.0s`, VO `0.10s–8.74s`)**
   - Frame `0.0s`: Immediate showroom shock reveal (no fade-in). Flagship product box on podium with giant hanging tag `PRECIO REAL: $2,000 USD`. Rusty tin Bot Pinocho holds red sign `¡LLÉVATELO POR $50 Y ENVÍO GRATIS!` with long wooden nose pointing toward thrilled customer. Mateo behind podium clutching head with spiral eyes & ear steam. Top hanging banner: `¡BOT FUERA DE CONTROL! VENDIÓ $2,000 EN $50`.
   - `0.12s` & `1.35s`: Nose stretches right on "¿Tu bot vendió algo de $2,000..." and a crisp red slash crosses `$2,000 USD`.
   - `2.55s–2.70s`: Nose stretches twice as long on "...en cincuenta?!" while `-$1,950 PERDIDOS` shock badge pops with `back.out(1.7)`.
   - `3.85s–5.80s`: Thrilled customer grabs the `$2,000` product box and bolts off-screen right (`cartoon-run.mp3`).
   - `7.45s–8.74s`: Open-loop curiosity badge `MIRA POR QUÉ PASA` pops over the empty podium syncing with "Mira por qué pasa." -> whip-pan cut (`8.75s–9.0s`).
2. **Scene 2 — `scene-2-bots-baratos` (`9.0s–17.6s`, VO `9.20s–17.33s`)**
   - `9.0s–9.35s`: Bounded whip-pan entry (`x: 320 -> 0`, `whoosh.mp3`) into close-up of Bot Pinocho's hinged tin skull flipped open.
   - `9.6s–13.0s`: Tumbling red casino die + wobbling Magic 8-Ball inside his head (`dice-casino.mp3`) spitting red comic bubbles (`pop.mp3`): `¿Stock? ¡Sí, tengo un millón!` and `Descuento del 90% hoy`.
   - `13.5s–17.2s`: Mateo pops up waving his `TARIFAS REALES` folder furiously with comic shout bubble: `¡PERO SI ESO NI EXISTE EN MI CATÁLOGO!`.
   - `17.3s–17.6s`: Dynamic punch-in handoff (`scale: 1.14`).
3. **Scene 3 — `scene-3-solucion-autonomek` (`17.6s–27.8s`, VO `17.80s–27.55s`)**
   - `17.6s–19.5s`: Cinematic zoom settle (`scale: 1.22 -> 1.0`). Mechanical broom sweeps Bot Pinocho off right; polished blue/green **Agente IA de Autonomek** lands on podium (`impact-bass-1.mp3`) and plugs a glowing green cable into the armored **Bóveda de Catálogo Oficial** (`LISTA DE PRECIOS OFICIAL 2026`, `click.mp3`).
   - `20.4s`: Customer asks in bubble: `¿Cuánto vale y tienen disponibilidad?`.
   - `22.5s–23.8s`: Agente IA shoots emerald laser scan beam to vault (`ping.mp3`), extracting `Tarifas_2026.pdf` (`sparkle.mp3`).
   - `24.2s–27.5s`: Crisp verified WhatsApp response lands without number bounce: `Precio oficial: $2,000 USD ✓`, `Stock real: 12 unidades ✓`, pill `0% PRECIOS INVENTADOS`.
4. **Scene 4 — `scene-4-control-total` (`27.8s–35.6s`, VO `28.00s–34.92s`)**
   - `27.8s–28.3s`: Bright showroom hero reveal (`scale: 1.14 -> 1.0`).
   - `28.4s`: Chunky emerald padlock slams shut on the Official Catalog Vault (`vault-lock.mp3`, `back.out`) with badge `0% PRECIOS INVENTADOS`.
   - `29.0s–31.2s`: Confident Mateo gives big thumbs-up next to Autonomek IA Agent while happy customer holds box & verified receipt `+$2,000 USD ✓` (`sparkle.mp3`).
   - `31.4s–35.6s`: Clean dark Autonomek CTA banner lands at `y: 1125..1420px` with authentic `AUTONOMEK_` logo (`autonomek-logo.png`, `mix-blend-mode: screen`) and vibrant high-contrast button `Blinda tu WhatsApp · autonomek.com` (`pop.mp3`, closing `chime.mp3`).
