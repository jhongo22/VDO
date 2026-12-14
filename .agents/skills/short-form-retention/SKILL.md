---
name: short-form-retention
description: 9:16 Reels, TikTok & YouTube Shorts retention pacing and word-timed karaoke captions built 100% for HyperFrames + GSAP. Covers thumb-stopping frame-0 hooks, uneven pattern interrupts every 2–4 seconds, seamless loop seams, 900x1400 universal mobile safe areas, and dedicated compositions/captions.html synced to Whisper/ElevenLabs word timestamps. Zero Remotion.
---

# Short-Form Retention & Word-Timed Captions (HyperFrames)

Diseña videos verticales `1080×1920` que sobreviven al primer swipe. Un Reel/Short no es una película horizontal achicada: es una máquina de retención donde el **frame 0** abre una brecha de curiosidad, cada **2–4 s** hay un *pattern interrupt* real, los subtítulos refuerzan sílaba a sílaba dentro de la zona segura y todo corre 100% determinista sobre **HyperFrames + GSAP**.

> **Primero consulta el catálogo oficial:** antes de programar subtítulos desde cero, busca en `/hyperframes-registry` componentes listos (`npx hyperframes catalog --query "caption" --json`, por ejemplo `caption-clip-wipe`, `caption-editorial-emphasis`) y adáptalos a tu paleta.

---

## 1. Arquitectura en HyperFrames (`1080×1920`)

- **Composición raíz (`index.html`):** `data-width="1080" data-height="1920" data-fps="30"` (o `60`).
- **Escenas visuales:** sub-composiciones en `compositions/*.html` dentro de hosts `data-track-kind="graphics"`.
- **Subtítulos dedicados:** una sola sub-composición `compositions/captions.html` montada con **`data-track-kind="captions"`** encima de las escenas (`z-index: 50`), sincronizada al audio maestro.
- **Contrato estricto:** cada escena y los subtítulos registran su timeline pausada en `window.__timelines["<id>"] = tl`. Cero `Date.now()`, cero `Math.random()` sin semilla, cero CSS `@keyframes` libres.

---

## 2. Reglas de Retención 9:16

### A. Gancho en el Frame 0 (0.0 – 1.2 s)
- El **85%** mira sin sonido al inicio y decide en `< 1.5 s`.
- **Frame 0 ya está compuesto y en acción:** nunca empieces desde pantalla negra, ni con un fade-in lento, ni con un logo genérico.
- El titular gancho (`<= 8` palabras, tamaño `>= 72 px`) y el sujeto visual más fuerte ya están visibles en `t = 0.0 s`, reforzados por un impulso inicial (`FX.cameraPunch` o `FX.speedLines`).

### B. Pattern Interrupts cada 2–4 segundos (con ritmo desigual)
Un ritmo de metrónomo aburre. Cambia la escala, el encuadre o el estado visual en intervalos **irregulares** (ej. `0s → 1.4s → 3.5s → 6.1s → 8.8s → 11.7s`):
- Punch-in / Punch-out de cámara (`FX.cameraPunch` o zoom sobre `#cam` de `1.0 → 1.14` en `0.22 s`).
- Cambio de composición o corte en movimiento (`motion-doctrine`: `cut-the-curve`, `zoom-through`).
- Transformación física de objeto (`FX.squashImpact`), aparición de dato con `FX.burst` + `FX.shockwave`, o flip de contraste / acento en una palabra clave.
- Acompaña los interrupts visuales con SFX limpios (`whoosh`, `pop`, `click`, `impact`) en `estilo.json` / `<audio>`.

### C. Áreas seguras universales (`1080×1920`)
Respeta los márgenes donde TikTok, Instagram Reels y YouTube Shorts dibujan avatares, descripción y botones:

| Zona | Píxeles en `1080×1920` | Qué evitar |
|---|---|---|
| **Caja segura universal** | Centro **`900×1400`** (`x: 90–990`, `y: 120–1600`) | Texto vital o caras fuera de aquí |
| **Superior** | Despejar primeros **`120 px`** (`y < 120`) | Barra de audio / búsqueda / cámara |
| **Inferior** | Despejar últimos **`320 px`** (`y > 1600`) | Usuario, descripción, CTA de la app |
| **Derecha** | Despejar últimos **`120 px`** (`x > 960`) | Botones Like / Comentar / Compartir |

### D. Loops invisibles (cuando el video busca re-watch)
Para piezas cortas (`8–20 s`) en loop:
- **Loop visual:** la pose, color y geometría del último `0.25 s` coinciden exactamente con el estado del `t = 0.0 s`.
- **Loop verbal:** la frase final conecta gramaticalmente con la primera palabra del video (*"...y por eso es que nunca— [corte a 0.0s] —debes copiar datos a mano"*).

---

## 3. Subtítulos Karaoke palabra por palabra (`compositions/captions.html`)

Ver guía completa en `references/word-timed-captions-hf.md`. Reglas innegociables:
1. **Tiempos reales de palabra (`startMs` / `endMs` o `timeline.json`):** jamás dividas una frase en intervalos iguales estimados; usa los timestamps reales de ElevenLabs / Whisper (`voz.py`).
2. **Páginas de 1 a 4 palabras máximo:** nunca bloques de texto de 3 líneas.
3. **Palabra activa iluminada + pop sutil:** cada palabra entra en su `start` (`scale: 0.78 → 1.0`, `kit.whip` o `back.out(1.5)`, `0.16 s`) y cambia al color de acento (ej. `#55d099` o `#FFE45E`) exactamente durante `[start, end]`.
4. **Legibilidad brutal en móvil:** Sans-Serif Bold/ExtraBold (`56–78 px`), trazo oscuro (`paint-order: stroke fill`, `6–10 px`) o pill de alto contraste (`>= 4.5:1`), ubicado entre **`y = 1220` y `y = 1480`** (siempre encima de los `320 px` inferiores y sin tapar la acción central).
5. **UTF-8 limpio:** verifica tildes, `¿`, `¡` y `ñ` en los snapshots reales; cero caracteres rotos.

---

## 4. Verificación obligatoria antes de renderizar

```bash
npx hyperframes check "<proyecto>" --json
npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"
npx hyperframes snapshot "<proyecto>" --review --output "<proyecto>/resultados/review"
```

Checklist al abrir las imágenes:
- [ ] En `t = 0.0 s` ya hay gancho visual + titular legible (cero negro, cero fade-in lento).
- [ ] Ningún subtítulo ni texto clave invade `y > 1600` o `x > 960`.
- [ ] La palabra activa iluminada en cada snapshot coincide con el audio de ese segundo.
- [ ] No hay tramos `> 1.2 s` sin cambio visual o movimiento de cámara.

Referencias prácticas:
- `references/retention-pacing-hf.md` — Scheduler GSAP de cortes desiguales, punch-ins, ganchos y loops en HyperFrames.
- `references/word-timed-captions-hf.md` — Código completo de `compositions/captions.html` con tokens palabra a palabra + exportación `.srt`/`.vtt`.
