# SPEC · Viernes 8 p. m. en restaurante (Pedidos + Pagos IA)

- **GOAL:** Reel Cartoon 2D estilo `comic-halftone` que arranca con el resultado (cocina tomando pedidos viernes 8 p.m. sin tocar celulares), rebobina al caos de audios largos y comprobantes falsos, y muestra cómo un Agente IA multimodal de Autonomek transcribe notas de voz, arma comandas y valida pagos al instante.
- **OUTPUT:** HyperFrames 0.10.20 · `1080x1920` (9:16 vertical), `30 fps`, `41.966s` (`1259` frames) · `renders/cartoon-restaurante-viernes-ia.mp4`.
- **AUDIO:**
  - Voz: ElevenLabs **Liam** (`TX3LPaxmHKxFdv7VOQHJ`, `eleven_multilingual_v2`, speed `1.07`) en `assets/audio/vo-1.mp3`..`vo-5.mp3` (`data-volume="1.15"`, `data-audio-group="voiceover"`).
  - BGM: `assets/bgm/bgm-cartoon-dynamic.mp3` (`data-volume="0.46"`, `data-audio-group="music"`, `data-fx-carve='{"enabled":true,"sources":["voiceover"],"strength":0.75}'`, `loop`).
  - SFX: `assets/sfx/*.mp3` sincronizados a cada viñeta, notificación, sello y comanda (`data-volume="0.42"`–`"0.58"`, `data-audio-group="sfx"`).
- **LOOK (`comic-halftone`):**
  - Fondo cómic índigo nocturno `#1B1931`, borde viñetas/tinta `#14121D` (`7–9px` trazos firmes, nunca `#000000`).
  - Papel crema cálido dentro de paneles `#FEF3C7` y `#FFFBEB`.
  - Acentos: Mostaza Chisporroteo `#F59E0B`, Coral Ketchup `#EF4444`, Menta IA `#10B981`, Cian Escáner `#06B6D4`.
  - Trama halftone SVG `<pattern>` compartida (puntos sutiles en sombras y fondos de viñeta), líneas de velocidad radiales y onomatopeyas con doble contorno (`¡LISTO!`, `¡BLABLA!`, `¡FALSO!`, `¡REAL!`).
  - Tipografía: `Bricolage` (700) para titulares/onomatopeyas (`80–145px`), `Figtree` (700) para subtítulos (`50px`) y rótulos (`>= 48px`), `Mono` para tickets de comanda.
  - **BANNED:** estilo `rubber-hose` (usado en Video 1), blanco clínico, robot ayudante genérico, tarjetas flotantes SaaS, emojis, `repeat: -1`, `Math.random()`, `Date.now()`.
- **SAFE ZONES (1080x1920):** Todo texto legible y titular dentro de `x: 120..888`, `y: 288..1248`. Subtítulos karaoke en `top: 1120px; left: 120px; width: 840px; height: 125px;`.

## Exact Timeline Schedule (`assets/audio/schedule.json`)
- `total_duration`: `41.966`
1. `scene1-resultado`: `data-start="0.0"`, `data-duration="8.142"` (`vo-1`: `0.08` -> `7.882`, dur `7.802`)
2. `scene2-caos`: `data-start="7.792"`, `data-duration="8.637"` (`vo-2`: `8.042` -> `16.169`, dur `8.127`)
3. `scene3-agente`: `data-start="16.079"`, `data-duration="10.123"` (`vo-3`: `16.329` -> `25.942`, dur `9.613`)
4. `scene4-calma`: `data-start="25.852"`, `data-duration="7.987"` (`vo-4`: `26.102` -> `33.579`, dur `7.477`)
5. `scene5-cta`: `data-start="33.489"`, `data-duration="8.477"` (`vo-5`: `33.739` -> `40.566`, dur `6.827`)

## Cast & Scene-by-Scene Shots

### 1. `scene1-resultado` (0.000 – 8.142s)
- **Frame 0 (Hook 2C + Thumbnail):** Gran viñeta splash vertical: plancha humeante en primer plano, *Chef Mateo* tranquilo con su gorro plisado volteando hamburguesa, impresora térmica de barra escupiendo comanda verde `#41` (`¡LISTO!`), y a la derecha el celular intacto debajo de una campana de cristal (`0 TOQUES`).
- **Titular (0.0s – 2.2s, `y: 290..460`):** `PEDIDOS SIN` `<em>CELULAR</em>` (en menta `#10B981` + badge pequeño `VIERNES 8 PM`).
- **Movimiento:**
  - `0.00s`: Zoom rápido (`scale 1.0 -> 1.12`, `0.55s`) + `impact-frame0.mp3`.
  - `0.38s`: La comanda `#41` salta de la impresora con onomatopeya `¡CLINC!` (`pop-1.mp3` + `chime.mp3`).
  - `1.65s`: La campana de cristal brilla sobre el celular mientras el reloj de pared marca `8:00 PM` y Chef Mateo guiña tranquilo (`sparkle.mp3`).

### 2. `scene2-caos` (7.792 – 16.429s, local `0..8.637s`)
- **Escenario:** Página de 3 viñetas cómic inclinadas sobre fondo coral/índigo con líneas de choque (`ANTES` en cinta roja arriba).
- **Acción sincronizada a `vo-2`:**
  - `0.25s`: Viñeta 1 entra por la izquierda (`whip-pan`): Chef Mateo estresado con el teléfono apretado entre hombro y oreja mientras una hamburguesa saca humo negro (`phone-vibrate.mp3` + `notif-3.mp3`).
  - `2.40s`: Viñeta 2 explota en el centro: celular vomitando una **serpentina gigante de nota de voz `03:14`** con ondas amarillas (`¡BLABLA!`, `pop-2.mp3`).
  - `5.10s`: Viñeta 3 abajo: **El Comprobante Impostor** (papel de transferencia con bigote rizado y gafas oscuras) intenta colarse con una sonrisa pícara entre otros recibos (`error-stamp.mp3`).

### 3. `scene3-agente` (16.079 – 26.202s, local `0..10.123s`)
- **Escenario:** Estación cómic del Agente IA Multimodal en dos tiempos sin cortes muertos:
- **Acción sincronizada a `vo-3`:**
  - `0.30s`: La serpentina amarilla de audio `03:14` entra por un embudo escáner cian/menta (`suction-zip.mp3`) y en 1 segundo expulsa una comanda nítida `#42 · 2 DOBLES` (`snap-badge.mp3` + `typing-soft.mp3`).
  - `4.80s`: **Lupa Cómic Escáner:** una lupa gigante barre dos comprobantes: primero al Impostor con bigote → estampa roja gigante `¡FALSO!` que lo rebota fuera de la viñeta (`error.mp3` + `stamp.mp3`); luego un recibo legítimo → sello menta `✓ REAL` (`chime-success.mp3`).

### 4. `scene4-calma` (25.852 – 33.839s, local `0..7.987s`)
- **Escenario:** Splash panel luminoso en cocina ordenada: riel metálico superior con comandas limpias (`#41`, `#42`, `#43`, `#44`) deslizándose ordenadas mientras el reloj marca `8:30 PM`.
- **Acción sincronizada a `vo-4`:**
  - `0.40s`: Sale la comanda verde `#43` directa al riel (`pop-1.mp3` + `chime.mp3`).
  - `3.60s`: El impostor intenta asomarse de nuevo por el borde y una barrera/sello menta lo frena en seco (`stamp.mp3` + `boing.mp3`). Chef Mateo sonríe y levanta la espátula victorioso (`sparkle.mp3`).

### 5. `scene5-cta` (33.489 – 41.966s, local `0..8.477s`)
- **Escenario:** Cierre índigo `#1B1931` con halo halftone menta/mostaza y marco de cómic limpio.
- **Elementos:**
  - Logo oficial Autonomek: `<img src="assets/brand/lockup-horizontal-white.svg" alt="Autonomek" />` centrado (`y ~ 260`).
  - Titular (`Bricolage`, `64px`): `Tu cocina cocina.` `<span style="color:#10B981">Tu IA vende.</span>` (`y ~ 580`).
  - Subtítulo (`Figtree`, `48px`): `Audios · Pagos · Pedidos 24/7` (`y ~ 760`).
  - Botón cómic menta `#10B981` con sombra dura `#14121D` (`Automatiza tu negocio`, `48px`, `y ~ 940`) + puntero haciendo clic en `t = 5.0s` (`cta-click.mp3` + `sparkle.mp3`).

### 6. `captions` (0.000 – 41.966s)
- Subtítulos karaoke palabra por palabra generados exactamente desde `assets/audio/vo_timings.json`, en grupos de 3 palabras (`Figtree 700`, `50px`, pill `#14121D` con borde `#F59E0B`, palabra activa en `#10B981`), en `top: 1120px; left: 120px; width: 840px; height: 125px;`.
