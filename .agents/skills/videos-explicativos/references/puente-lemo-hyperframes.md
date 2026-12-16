# Puente Lemo-Opuscar → HyperFrames (`1080×1920`, `60 fps`)

Esta guía traduce cualquier estilo de la biblioteca local `.agents/kit/lemo-styles/styles/<slug>/STYLE.md` al motor oficial de `VDO` (**HyperFrames + GSAP + ElevenLabs**).

> **Regla absoluta:** La biblioteca `.agents/kit/lemo-styles/` se usa **solo como dirección de arte y técnicas de dibujo/shader** (`STYLE.md` + `style.json` limpios). El motor original de Lemo (Playwright `window.F(t)`, Kokoro/`edge-tts`, 16:9 a 24 fps) fue descartado y **no se ejecuta nunca** en `VDO`.
>
> **Nota:** `.agents/kit/lemo-styles/` está excluida en `.gitignore` por licencia `CC BY-NC 4.0`; si no existe localmente en esta máquina, ejecuta antes `powershell -ExecutionPolicy Bypass -File ".agents/skills/videos-explicativos/scripts/sync-lemo-styles.ps1"`.

---

## 1. Qué TOMAR vs. qué IGNORAR de `STYLE.md`

| Qué TOMAR (`STYLE.md`) | Qué IGNORAR (motor Lemo) |
|---|---|
| `§1 Essence, and what it is not` (identidad visual estricta) | `window.F(t)`, `window.READY`, `window.EV`, `window.TEXTS` |
| `§2 Materials & rendering` (algoritmos Canvas 2D, SVG, Three.js, shaders, texturas) | `core/render/video.mjs`, `still.mjs`, `events.mjs`, `mux.sh`, `build.sh` |
| `§3 Colour logic` (jerarquía cromática y paletas exactas) | `setup.sh deps`, `/core/lib.js`, `/@film/`, `Kokoro`, `edge-tts` |
| `§4 Type & subtitles` (**estética visual** de subtítulos/etiquetas dentro del mundo) | Subtítulos bilingües chino + inglés (`CN/EN`), `srt.py` |
| `§5 Motion quality` (ej. personajes en *twos* a 12/24 fps con cámara fluida) | Formato 16:9 (`1920×1080`) y exportación a `24 fps` |
| `§6 Camera grammar`, `§7 Sound palette` (foley), `§8 Native moves` | Nombres de scripts o rutas `films/<name>/` de Lemo |

---

## 2. Recomposición Vertical `9:16` (`1080×1920`, `60 fps`)

- **Cero letterboxing negro:** Nunca encojas una composición 16:9 dejando barras negras arriba y abajo. Rediseña el encuadre verticalmente para `1080×1920`.
- **Caja segura universal (`900×1400`):** Todo texto clave, rótulo, diagrama principal y subtítulo vive dentro de `x: 90–990`, `y: 120–1600`:
  - Despeja los **120 px superiores** (`y < 120`).
  - Despeja los **120 px derechos** (`x > 960`).
  - Despeja los **320 px inferiores** (`y > 1600`).
- **Estilos originalmente `4:3` (ej. `backrooms`, `silent-film`, `newsreel`):** Encuadra en vertical tipo *camcorder* / visor de mano o llena el lienzo completo manteniendo coherencia atmosférica (marco de visor, papel, grano o cinta) y el sujeto héroe centrado dentro de `y: 120–1600`.

---

## 3. Contrato Determinista en HyperFrames (`window.__timelines`)

Todo render en HyperFrames (`index.html` + `compositions/*.html`) debe responder de forma determinista al *seek* de GSAP (`60 fps`):

```js
const state = { t: 0 };
const tl = gsap.timeline({ paused: true });
tl.to(state, {
  t: DURATION,
  duration: DURATION,
  ease: 'none',
  onUpdate: () => renderSceneAt(state.t)
}, 0);
window.__timelines = window.__timelines || {};
window.__timelines['escena'] = tl;
```

### Invariantes técnicos obligatorios
1. **PRNG determinista:** Usa `FX.rand(seed)` o una función `mulberry32(seed)` pura para partículas, lluvia, grano o ruido. **Prohibido** `Math.random()` en tiempo de render.
2. **Cero relojes vivos:** Prohibido `Date.now()`, `performance.now()`, `requestAnimationFrame` libre o CSS `@keyframes` sueltos.
3. **Animación en *twos* con cámara suave:** Si el `STYLE.md` pide 12/24 fps en trazos o personajes (`woodcut`, `rubber-hose`, `pixel-rpg`), cuantiza solo el reloj del dibujo (`const stepT = Math.floor(t * 12) / 12`), manteniendo la cámara (`#cam`, `scale`, `x`, `y`) y la luz suaves a **60 fps**.
4. **Continuidad y anti-flash blanco (`motion-doctrine`):** Protege `#root` contra parpadeos blancos entre escenas (`opacity`/`background` explícito en frame 0 y fin) y alterna tracks o empalma velocidades (`cut-the-curve`).
5. **Rendimiento a 60 fps:** En efectos pesados (grano fílmico, shaders WebGL, ruido de papel), pre-hornea patrones deterministas en un `<canvas>` offscreen una sola vez al inicializar o usa grano ligero en postproceso para que cada fotograma renderice rápido.

---

## 4. Activos Locales Offline (cero red durante el render)

Copia o referencia únicamente archivos locales dentro de `assets/` del proyecto:
- **GSAP:** `.agents/kit/vendor/gsap.min.js`
- **MotionKit & FX:** `.agents/skills/motion-designer/motion-kit.js` y `fx-kit.js`
- **Three.js (estilos 3D):** `.agents/kit/node_modules/three/`
- **Fuentes `.woff2`:** `.agents/kit/fonts/` o `.agents/skills/videos-explicativos-claude/motor/fuentes/`
- **Identidad Autonomek (solo videos comerciales):** `branding/03-mineral-jade/` (isotipo Keystone `A` oficial; nunca redibujar a mano)

---

## 5. Subtítulos y Audio (`voz.py` + `mezcla.py`)

- **Idioma único:** Subtítulos y textos en pantalla en el idioma del guion (español por defecto), nunca bilingüe CN/EN.
- **Sincronía exacta:** Lee `assets/voz/timeline.json` generado por `voz.py` (ElevenLabs) y renderiza en `compositions/captions.html` (`data-track-kind="captions"`) o integrados en el mundo dentro de `y <= 1600`.
- **Estética fiel al `STYLE.md`:** Adapta el contenedor del subtítulo al lenguaje del estilo (ej. nota amarilla de comentario de celda en `spreadsheet`, caja negra monoespaciada CEA-608 en `backrooms`, tarjeta limpia en `ui-reel`, rótulo de papel en `rustico`).
- **Foley y música a `−14 LUFS`:** Usa `musica/catalogo.json` + `musica/sfx/` a través de `mezcla.py` (`musica_db <= -21` con *voiceover carve*). Si un `STYLE.md` pide un foley muy específico que no está en `musica/sfx/` (ej. zumbido fluorescente, proyector de 16 mm, tecla de máquina de escribir), puedes sintetizar `.wav` deterministas en Python (`wave`/`numpy`/`scipy`) dentro de `assets/sfx/` y referenciarlos en `estilo.json`.

---

## 6. Consultar el `demo/` de Lemo en GitHub bajo demanda (solo técnica)

Únicamente **después** de haber escrito `STORYBOARD.md` (para no copiar la historia ni los planos del demo), si necesitas estudiar cómo un estilo implementa un shader WebGL o trazo Canvas 2D, consulta la carpeta pública del demo directamente en GitHub:

```text
https://github.com/lemomo-ai/lemo-opuscar/tree/main/styles/<slug>/demo
```

- Úsala solo en lectura para estudiar la técnica de dibujo/shader.
- **Prohibido** copiar historia, duración, guion, música o ejecutar `build.sh` / `setup.sh deps`.

---

## 7. Estilos con generación de imagen (`✦`) y actualización

- **Estilos `✦` (`comic-history`, `manga-panels`, `text-flash-cuts`):** Requieren imágenes ilustradas externas. **Nunca** los selecciones automáticamente ni intentes sustituir personajes ilustrados complejos por formas primitivas. Úsalos solo si el usuario los pide explícitamente (apoyándote en `image-generator` o imágenes aportadas por el usuario).
- **Actualizar el catálogo de estilos:** Cuando salgan nuevos estilos en `lemomo-ai/lemo-opuscar`, sincroniza únicamente los `STYLE.md` y `style.json` limpios ejecutando:

```powershell
powershell -ExecutionPolicy Bypass -File ".agents/skills/videos-explicativos/scripts/sync-lemo-styles.ps1"
```
