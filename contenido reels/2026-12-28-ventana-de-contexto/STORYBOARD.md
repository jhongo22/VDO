# STORYBOARD · Ventana de Contexto (`pen-plotter` · 1080×1920 · 60 fps)

## PAGE
- **Problem:** Negocios y creadores creen que pegar instrucciones largas al inicio de un chat hace que la IA recuerde sus reglas para siempre; al mensaje 50, el agente alucina o rompe precios/límites.
- **Audience:** Dueños de negocio, operadores y equipos técnicos/no técnicos en LatAm usando IA o queriendo crear agentes reales.
- **Goal:** Explicar en ~43 s qué es la ventana de contexto de forma inolvidable y posicionar sutilmente el criterio de ingeniería de Autonomek (memoria externa / base real).
- **Emotion:** Curiosidad inmediata → "ajá, ahora todo tiene sentido" → respeto técnico.

## 3 conceptos considerados (ganador: C1)
- **C1 (GANADOR · `/pen-plotter`):** Cinta mecánica continua dibujada por un trazador real sobre papel algodón técnico; marco móvil azul (`VENTANA`), achurado gris diagonal `45°` que entierra lo que queda atrás, y pull-out final donde una plumilla jade traza un riel paralelo de memoria externa que re-inyecta solo las reglas clave. *(Elegido porque nació exactamente para la física del trazado lineal y el usuario lo pidió explícitamente.)*
- **C2 (Descartado):** Pila vertical de tarjetas en dark mode deslizándose por un buzón (genérico, parece UI de slides).
- **C3 (Descartado):** Muñeco cargando cajas en una banda transportadora (repite `/stick-explainer` reciente).

## Sistema visual único (Pluma sobre papel algodón)
- **Lienzo:** `#F3EEE4` papel algodón técnico pre-horneado en `<canvas>` offscreen con PRNG semilla (`mulberry32`), fibras finas y viñeta óptica sutil en bordes.
- **4 estilógrafos reales (código de tinta estricto):**
  1. **Tinta Negra Técnica `#161A1E`** — bloques, tipografía de ingeniería, cotas, eje de la cinta.
  2. **Azul Plotter `#1D5EA8`** — marco móvil de la **Ventana de Contexto**, mira de precisión, indicador de bloque activo.
  3. **Grafito Gris `#8B949B`** — **achurado diagonal `45°`** (y cruzado en reglas enterradas) que cubre los bloques fuera de la ventana.
  4. **Jade Mineral `#2C7052` (acento vivo `#3DA678`)** — **Riel de Memoria Externa** / Base Real y sello oficial Autonomek (`isotipo-claro.png`).
  5. **Bermellón de Alerta `#C43E2E`** *(solo fallo)* — marca de error en `M50` cuando se viola una regla olvidada.
- **Tipografía:** `Inter Tight` (700/800) para rótulos principales + `JetBrains Mono` (500) para coordenadas, números de bloque (`R01`, `M01`–`M50`) y cotas de ingeniería. (Cero fuentes de sistema.)
- **Zonas seguras 9:16:** Todo texto y foco clave dentro de `x: 90–960`, `y: 130–1590`. Subtítulos karaoke en `y: 1320–1490`.

## Mecánica protagonista única (Component Forge)
**Cabezal de Plotter Doble + Cinta Infinita con Achurado Reactivo:**
Una sola gran lámina SVG/HTML de coordenadas (`#paper-world`) donde una cámara real (`#cam`) realiza **macro tracking** sobre una cinta continua de `54` bloques (`R01`, `R02`, `R03`, `M01`..`M50`, `RESP`). Un **brazo/plumilla física articulada** sigue en tiempo real los trazos activos (`getPointAtLength()` / interpolación seek-safe) y el **marco móvil azul** con rieles graduados y tornillos de calibración se desliza matemáticamente sobre la cinta. Detrás de su borde izquierdo, una máscara de achurado gris `45°` se revela de forma exacta (`clipPath` / líneas trazadas) — lo que está a la izquierda del marco azul **literalmente queda rayado y apagado**. En el clímax, la cámara hace un **pull-out panorámico** para revelar un **carril inferior paralelo** trazado por la plumilla jade (`BASE REAL` → `RIEL DE INYECCIÓN`), que levanta las reglas clave en bypass ortogonal hasta el bloque activo.

## Arquitectura de escenas y continuidad (`motion-doctrine`)
- **Un solo lienzo continuo en `compositions/escena.html` con cámara cinemática (`#cam`)** + sub-composición `compositions/captions.html` (`data-track-kind="captions"`).
  - Por qué una sola lámina continua y no 6 clips separados: la esencia física de un pen-plotter es que **toda la cinta vive en el mismo pliego de papel** y el marco azul se desplaza realmente de izquierda a derecha mientras la cámara sigue a la plumilla y luego se aleja para revelar el plano completo. Así no hay saltos artificiales ni flashes blancos, y `#root` lleva fondo opaco `#F3EEE4`.
- **Cadencia de pattern interrupts irregulares (`2–4 s`):** cada cambio de cámara (`punch-in`, `whip-pan` lateral, cambio de plumilla con micro-impacto `FX.cameraPunch`, `pull-out` exponencial) coincide `0–2 frames` antes de la palabra ancla real en `timeline.json`.

## Puerta de seguridad técnica
- Cero `Math.random()`, `Date.now()`, `requestAnimationFrame`, CSS `@keyframes` libres.
- Cero `opacity: 0 → 1` flotando 24 px; todo entra por `stroke-dashoffset`, `clip-path`, movimiento de cámara, máscara o corte seco (`MotionKit`).
- Cero chrome falso / HUD decorativo / contadores `01/INTRO`. Solo cotas reales que pertenecen al dibujo del plotter (`R01..M50`, `LÍMITE: VENTANA`).
