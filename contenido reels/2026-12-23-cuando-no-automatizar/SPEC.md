# SPEC · Cuándo NO deberías automatizar todavía (`2026-12-23-cuando-no-automatizar`)

## Identidad visual
- **Mundo:** Taller nocturno de automatización años 30 («Tolva Turbo»). Suelo de placas remachadas, vigas de hierro, foco de tungsteno cálido desde arriba, grano sutil de película y borde de proyector vintage.
- **Estilo:** `rubber-hose` (tinta gruesa `#1A1512`, formas redondas, brazos/piernas fideo, guantes blancos de 3 rayas, ojos *pie-cut*, bigote rizado, bombín).
- **Paleta (`night-vivid` + Autonomek Mineral Jade):**
  - Canvas profundo: `#0D100F`
  - Escenario / pared taller: `#161B19`
  - Crema papel / guantes / facturas: `#F3E7CE`
  - Rojo bermellón (error/caos): `#F2543D`
  - Ámbar tungsteno (alerta/calor): `#F4B83A`
  - Jade Autonomek (orden/proceso): `#55D099` / `#2C7052` / `#A4CEBB`
  - Tinta contorno (nunca `#000`): `#1A1512`
- **Tipografía (offline `assets/fonts/`):**
  - Display / Sellos / Subtítulos: `'Inter Tight'` (700/800)
  - Etiquetas físicas dentro de facturas/hojas: `'JetBrains Mono'` (500)
- **Movimiento (`motion-designer`):** registro `playful` / `expressive` — `MotionKit.spring({ response: 0.34, damping: 0.62 })`, `kit.land`, `kit.heavy`, `kit.whip`, `kit.leave`, `FX.burst`, `FX.shockwave`, `FX.speedLines`, `FX.cameraPunch`, `FX.squashImpact`, `FX.accentUnderline`.

## Elenco (Don Turbo · `solo` + props vivos)
- **Don Turbo:** capataz redondo con bombín ladeado, bigote rizado, ojos pie-cut con párpados (parpadeo seeded), tirantes oscuros, camisa crema, corbatín jade/mostaza, brazos y piernas fideo, guantes blancos, zapatos bulbosos.
- **Lip-sync:** sincronizado a las vocales de `assets/voz/timeline.js` en las escenas donde Don Turbo habla/reacciona.
- **Horizonte del piso:** `y = 1210` (acción y personaje entre `y = 430` y `y = 1220`; titulares entre `y = 185` y `y = 400`; subtítulos karaoke en `y = 1280–1450`, respetando zona segura `x: 90–960, y: 120–1600`).

## Escenas y tiempos reales (60 fps exacto, voz `adam` 44.631 s → total `45.600 s`)
| Escena | Inicio | Fin | Dur | Ancla | Cámara / Acción |
|---|---|---|---|---|---|
| `s1-hook` | `0.000` | `9.200` | `9.200` | `automatizar` `3.158`, `frena` `6.868` | Frame 0 activo: Don Turbo suspendido frenando la palanca roja que vibra (`FX.cameraPunch` + `FX.speedLines`), luego salta y levanta 3 dedos enguantados |
| `s2-sello` | `9.200` | `13.650` | `4.450` | `Uno` `9.406`, `descuento` `12.770` | `dive-through` desde `s1`: sello gigante cae sobre facturas marcando `-15%`, `-45%`, `¿GRATIS?` con impacto squash y `FX.burst` rojo |
| `s3-registro` | `13.650` | `18.050` | `4.400` | `Dos` `13.843`, `distinta` `17.326` | `cut-the-curve` LEFT: banda transportadora donde 3 fichas chuecas (`JUAN`, `sin correo`, `???`) chocan y atascan la entrada de la tolva |
| `s4-excepcion` | `18.050` | `22.450` | `4.400` | `Tres` `18.212`, `excepción` `20.208` | `cut-the-curve` LEFT: escotilla de la caldera se infla y escupe notas adhesivas amarillas/rojas en erupción |
| `s5-palanca` | `22.450` | `27.850` | `5.400` | `palanca` `24.046`, `errores` `26.083` | `cut-the-curve` LEFT: Don Turbo jala la palanca roja → la Tolva Turbo dispara caos y humo rojo a toda velocidad (`FX.shockwave` + `FX.speedLines`) |
| `s6-orden` | `27.850` | `38.250` | `10.400` | `proceso` `28.877`, `reglas` `31.790`, `sistema` `36.168` | `dive-through` por portal jade: Don Turbo fija 1 hoja de proceso jade, marca 3 reglas con checks y jala la palanca jade → cajas limpias y alineadas fluyen en paz |
| `s7-cierre` | `38.250` | `45.600` | `7.350` | `ordenar` `38.962`, `Autonomek` `43.518` | `cut-the-curve` LEFT: cierre sobrio sobre Mineral Jade `#050706`, isotipo/logo oficial `horizontal-oscuro.png`, Don Turbo se quita el bombín saludando |

## BANNED (Prohibido en este video)
- Cartel blanco fijo arriba o grillas de 4 cajitas estáticas.
- Contadores tipo HUD de diapositiva (`01 / INTRO`, `02 / PROCESO`).
- `n8n` en cualquier parte.
- Pure `#000000` como contorno de dibujo.
- Fade-in lento o pantalla negra en `t = 0.0 s`.
- Flotación decorativa sin causa en textos o tarjetas.
- `Math.random()` sin semilla, `requestAnimationFrame`, `Date.now()` o `@keyframes`.
- Emojis como personajes o iconos.
- Repetir la paleta/mundo de `mid-century` o `comic-halftone`.
