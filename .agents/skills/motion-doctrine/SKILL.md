---
name: motion-doctrine
description: "GATEWAY — load FIRST before composing any multi-scene HyperFrames animation or video. Unifies seam continuity (Vector Law, Z scale-sign rule, Seam Gate verification), the complete Cut-the-Curve velocity-matched transition catalog (zoom-through, inverse zoom-through, cut-the-curve, waterfall cut, rack-focus, waterfall entry, nudge curve), and Seam-Craft render prerequisites (#root white-flash guard, track ping-pong). Prevents slide-deck cuts and dead holds."
---

# Motion Doctrine (Gateway de Continuidad y Transiciones)

Léela antes de animar múltiples escenas en HyperFrames. Decide **cómo viaja el ojo entre escenas** y **cómo mantiene vida la escena sin caer en rebotes de relleno**. El error que esta doctrina elimina: escenas aisladas donde la energía muere en cada corte, flashes blancos entre transiciones o diapositivas estáticas entre entrada y salida.

`<SKILL_DIR>` = carpeta que contiene este `SKILL.md`.

## Mapa de rutas (todo integrado, cero referencias muertas)

| Decisión | Dónde se implementa |
|---|---|
| Catálogo técnico de los 5 seams + Waterfall Entry + Nudge Curve | `references/cut-the-curve.md` |
| Código GSAP listo para composiciones y master timeline | `references/gsap-implementation.md` |
| Prerrequisitos de render en `index.html` (anti-flash blanco, ping-pong de tracks) | `references/seam-craft.md` |
| Esquema de `ledger.json` + estampado y verificación automática | `references/seam-gate.md` (`scripts/seam-stamp.mjs` + `scripts/seam-gate.mjs`) |
| Curvas artesanales, física, `MotionKit` y VFX procedural (`FX`) | Skill **`motion-designer`** (`motion-kit.js` + `fx-kit.js`) |
| Ritmo 9:16, hooks frame 0, pattern interrupts y subtítulos | Skill **`short-form-retention`** |
| Dirección creativa, anti-PowerPoint y Gates G0–G5 (`look.py`, `lint.mjs`) | Skill **`motion-director`** |

**Orden de trabajo recomendado en piezas multi-escena:**
`ledger.json` → estampar seams en `index.html` (`scripts/seam-stamp.mjs`) → elegir ruta de movimiento sostenido por escena → construir composiciones con `MotionKit` + `FX` → verificar (`scripts/seam-gate.mjs` + `npx hyperframes check --json`).

---

## Parte 1 · Ley de Vectores y Seams (The Seam Law)

> **Cómo sale la Escena A determina cómo entra la Escena B:** mismo eje, misma dirección, velocidad empatada, corte en pleno movimiento en ambos lados.

1. **Eje:** `x` sigue en `x`, `y` sigue en `y`, `Z` sigue en `Z`. Nunca cambies de eje en un mismo corte.
2. **Dirección (incluyendo el signo en Z):** nunca hagas efecto espejo. En profundidad `Z`, dirección = **signo de `d(scale)/dt`**:
   - Crecer (`1 → 1.2` y entrar `0.75 → 1`) = empuje hacia adelante (**Zoom-Through**).
   - Encoger (`1 → 0.8` y entrar `1.25 → 1`) = retroceso (**Inverse Zoom-Through**, ideal para llegadas grandes o clímax).
   - **Prohibido:** salir encogiendo y responder con una escena que crece desde pequeño (`0 → 1`) — el ojo siente un rebote erróneo.
3. **Velocidad empatada:** velocidad inicial de entrada ≈ velocidad final de salida usando curvas espejo (por ejemplo, salida `power4.in` / `kit.leave` + entrada `power4.out` / `kit.land` con distancia parcial `~12%` del lienzo ≈ `230 px` en `1920` o `130–180 px` en `1080`). Ver parámetros exactos en `references/cut-the-curve.md`.
4. **Fase:** el corte ocurre **en movimiento** en ambos lados. Frenar a cero antes de cortar o arrancar desde reposo absoluto después del corte mata el ritmo.

### La Corriente (The Current)
Cada película elige **una dirección dominante** (por defecto: **IZQUIERDA**). Todas las transiciones ordinarias viajan en esa corriente. Otros vectores se reservan para significados concretos:

| Vector | Significado narrativo |
|---|---|
| Corriente dominante (`LEFT`) | "Siguiente paso" — avance continuo natural |
| Hacia arriba (`UP`) | Elevación, revelación superior o salto de nivel |
| `Z` adelante (zoom-through) | Profundizar dentro del mismo mecanismo o idea |
| `Z` atrás (inverse zoom) | Llegada imponente de algo más grande que el plano previo |
| Causa física (clic, golpe, impacto) | Única licencia válida para cambiar de dirección en seco |

Nunca encadenes cortes en direcciones opuestas sin una fuerza física que lo provoque (`click → squash → explosión → rebote` con `FX`).

### El Ledger y el Seam Gate (verificación numérica)
Documenta cada corte en `ledger.json` en la raíz del proyecto (esquema en `references/seam-gate.md`) y ejecuta:

```bash
node "<SKILL_DIR>/scripts/seam-stamp.mjs" --ledger ledger.json --write index.html
node "<SKILL_DIR>/scripts/seam-gate.mjs" verify --ledger ledger.json --project .
```

Reglas críticas para que el Seam Gate y HyperFrames rendericen sin fallos:
1. **`#root` opaco en `index.html`:** define siempre `#root { background: var(--canvas-deep, var(--canvas, #050706)); }` (`references/seam-craft.md`). Si `#root` es transparente, el instante donde la suma de opacidades de dos escenas es `< 1` provocará un **flash blanco**.
2. **Clip-gating:** si un `.clip` tiene `data-start` antes de su tween de entrada, aparecerá un frame fantasma en reposo. Fija `data-start` exactamente en el segundo del corte y estado inicial oculto (`autoAlpha: 0` en un contenedor interno, nunca directamente sobre `.clip`).
3. **Ping-pong de tracks:** nunca pongas dos clips solapados en el mismo `data-track-index`; alterna `0` y `1` (`seam-stamp.mjs` lo hace automáticamente).
4. **Si re-sincronizas el audio:** cualquier cambio en el último/primer segundo de una escena reabre la auditoría de ese corte; vuelve a correr `seam-gate.mjs`.

---

## Parte 2 · Escenas que actúan (sin relleno ni diapositivas)

### Prohibido el "wobble" de relleno (pero sí las pausas vivas con propósito)
Loops perezosos de flotación (`sine` arriba y abajo en tarjetas o textos) o tarjetas que solo "respiran" gritan *"el video está haciendo tiempo"*.
Entre entrada y salida, **cada tramo de escena debe pertenecer a una de estas 5 rutas activas**:

| Ruta activa | Qué ocurre en pantalla |
|---|---|
| **Revelación escalonada (`Staged reveals`)** | Retén elementos y entrégalos exactos en cada palabra clave; la pantalla sigue ganando información. |
| **Cámara con intención (`Camera with intent`)** | Recorrido real de paneo + escala (`#cam` o capas con parallax): plano abierto → viaje → zoom al detalle. |
| **UI o sistema vivo (`Sequenced UI life`)** | La interfaz o diagrama trabaja de verdad: datos fluyen, nodos conectan, contadores (`FX.counterRoll`) suben, estados cambian. |
| **Secuencia física (`Animated sequences`)** | Objetos actúan un beat: algo cae con `FX.squashImpact`, una pieza encaja, un cable se traza, un papel se rasga. |
| **Acción guiada por cursor (`Cursor-led`)** | Un cursor sobredimensionado viaja a un control, presiona (`squash 2–3 frames`) y en el mismo frame dispara reacción (`FX.burst` + `FX.shockwave`). |

### Armonización de curvas con `motion-designer`
- **En el master timeline (`index.html`) para seams automáticos:** `seam-stamp.mjs` usa pares `power3.in` / `power4.in` / `power4.out` / `expo.out` calibrados para empatar velocidad promedio en los frames del corte.
- **Dentro de cada escena (`compositions/*.html`):** reemplaza los hábitos planos (`gsap.defaults({ ease: "power3.out" })`) por las curvas de **`motion-designer`** (`MotionKit.curve('kit.land')`, `kit.heavy`, `kit.whip`, `kit.reveal`, `kit.leave` o `MotionKit.bez(...)`), duraciones calculadas por distancia y peso (`MotionKit.dur`), y desfases orgánicos (`MotionKit.react`).
- **Silencio dramático antes del clímax:** reserva `0.3–0.75 s` de respiro dirigido justo antes de un resultado mayor; dispara los efectos de impacto (`FX`) **en el frame exacto de la causa**, nunca "un poquito después".

### Vocabulario de transiciones y reglas de ritmo
- Usa **2 a 3 tipos de transición** por película y repítelos con coherencia (la transición base es **Cut the Curve** en la corriente del film; morphs y match-cuts hechos a mano no cuentan en contra del presupuesto).
- Entradas individuales `<= 800 ms`; acumulaciones largas se construyen con cascadas rápidas (`Waterfall Entry`, ver `references/cut-the-curve.md` §6), no con un tween lento.
- Evita `bounce.out` y `elastic.out` sobre **texto o UI** (para peso físico en objetos/personajes usa `MotionKit.spring` o `FX.squashImpact`).
- Nunca uses crossfades puros entre escenas — un crossfade no tiene portador (*carrier*) ni dirección.

---

## Anti-patrones rápidos

| No hagas esto | Haz esto en su lugar |
|---|---|
| Animar cada escena aislada sin plan de cortes | Escribe `ledger.json` y corre `seam-stamp.mjs` / `seam-gate.mjs` |
| Crossfade genérico entre escenas | `Cut the Curve` en la dirección de la corriente (o `match-cut` con objeto portador) |
| Dejar que todo se frene antes de cortar | Corta a máxima velocidad y entra a >=50% del recorrido |
| Salir encogiendo y entrar creciendo (`0 → 1`) | Respeta el signo `d(scale)/dt` en ambos lados |
| Tarjetas y textos flotando en loop para llenar tiempo | Asigna una de las 5 rutas activas (cámara, reveals, secuencia física, UI viva, cursor) |
| `#root` sin fondo detrás de un corte | Pinta `#root` opaco con el canvas del proyecto |
