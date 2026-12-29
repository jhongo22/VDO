---
name: stick-explainer
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) estilo muñecos articulados expresivos (stick-figure explainer) sobre HyperFrames + ElevenLabs. Úsala con /stick-explainer o vía /videos-explicativos /stick-explainer. Totalmente autónoma para explicar ideas, redes, comparativas e historias cotidianas con humor físico y ritmo alto.
---

# Estilo `/stick-explainer` · Muñecos Articulados y Humor Físico

Explica ideas complejas, redes de contactos, hábitos o dolores de negocio con **personajes de trazo limpio, poses expresivas y utilería concreta**, manteniendo un ritmo vertiginoso en formato vertical `1080×1920` a `60 fps`.

---

## 1. Esencia Visual y Qué NO Es

- **Sí es:** figuras articuladas de silueta minimalista con cabeza expresiva, extremidades articuladas por grupos `<g>`, poses claras en cada frase y objetos reales acompañando la acción (teléfonos, escritorios, cajas, redes de nodos, relojes).
- **NO es:** un muñeco rígido flotando en medio de un fondo blanco vacío, ni una presentación con texto centrado y un ícono estático al lado.

---

## 2. Dirección de Arte en `9:16` (`1080×1920`, `60 fps`)

- **Superficie:** fondo con atmósfera sutil —papel claro texturizado o pizarra oscura nocturna (`#0b100e` si es modo oscuro Autonomek `03-mineral-jade`)— nunca un lienzo plano sin grano ni profundidad.
- **Tinta y acento:** trazo uniforme con puntas redondeadas (`stroke-linecap="round"`, `stroke-linejoin="round"`). Usa un color neutro de tinta para el elenco general y **1 solo color de acento vibrante** para el protagonista o el elemento clave de la historia (en comercial Autonomek, jade `#55d099` para solución y coral `#ff6b6b` solo para fricción).
- **Tipografía y subtítulos:** titulares cortos (`3–6` palabras) y subtítulos dentro de la caja segura universal `900×1400` (`x: 90–990`, `y: 120–1600`), despejando `120 px` arriba, `120 px` a la derecha y `320 px` abajo.

---

## 3. Motor Técnico en HyperFrames (Determinista)

- **Stack:** `SVG` articulado (o `Canvas 2D`) con `<g>` anidados y `transform-origin` exacto en cuello, hombros, codos, caderas y rodillas, controlado por una timeline GSAP pausada: `window.__timelines["escena"] = tl`.
- **Guías complementarias locales:** consulta `.agents/skills/visual-styles-hyperframes/references/vector-and-3d-explainers.md` (receta stick-figure) y `.agents/skills/videos-generados-reels/scripts/direction.py` si necesitas variar escenarios.
- **Determinismo estricto:** usa `FX.rand(seed)` para partículas o texturas; **prohibido** `Math.random()`, `Date.now()`, `requestAnimationFrame` libre o CSS `@keyframes` sueltos. Protege `#root` contra parpadeos blancos entre escenas (`motion-doctrine`).

---

## 4. Cámara, Ritmo y Firmas de Movimiento

- **Frame 0:** el personaje ya está en medio de la acción o conflicto (nunca fade-in desde negro).
- **Vida visual (`<= 1.2 s`):** cambia de pose, cámara (`#cam`), utilería o *pattern interrupt* cada `2–4 s`.
- **Física con contraste:** aplica anticipación, *squash & stretch* (`FX.squashImpact`), líneas de velocidad (`FX.speedLines`) y estallidos (`FX.burst`) a personajes y objetos físicos mediante `MotionKit`; **nunca apliques rebote a números, precios ni titulares clave**.

---

## 5. Voz Oficial, Foley y Audio

- **Voz oficial (ElevenLabs vía `.agents/skills/videos-explicativos-claude/scripts/voz.py`):** usa `liam` (ágil / API gratis) o `antonio` (principal, plan pago/`--alinear`); alternativa `martin`.
- **Mezcla y foley:** configura `estilo.json` y mezcla con `.agents/skills/videos-explicativos-claude/scripts/mezcla.py` (`−14 LUFS`, `musica_db <= -21`). Acompaña cada gesto físico (paso, golpe, pop de idea, *whoosh* de cambio de pose) con un SFX corto sincronizado a la palabra ancla en `assets/voz/timeline.json`.

---

## 6. Flujo y Puerta de Calidad

1. Si falta guion, redacta `voz.txt` y `guion.md` siguiendo `.agents/skills/copy-reels/SKILL.md` (gancho triple, *pero/por eso*, cero *AI tells*).
2. Respeta modo **comercial Autonomek** (cero `n8n` en guion o pantalla, isotipo oficial Keystone `A` desde `branding/03-mineral-jade/`) vs. **viral/educativo** (sin logo ni CTA comercial).
3. Trabaja en una carpeta nueva aislada `contenido reels/<AAAA-MM-DD>-<slug>/` y ejecuta la puerta de calidad completa:
   ```powershell
   npx hyperframes check "<proyecto>" --json
   npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"
   npx hyperframes snapshot "<proyecto>" --review --output "<proyecto>/resultados/review"
   npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video-final.mp4"
   python ".agents/skills/motion-director/scripts/look.py" "<proyecto>/resultados/video-final.mp4" --out "<proyecto>/resultados/look" --expect <segundos> --expect-audio
   npx hyperframes audio "<proyecto>/resultados/video-final.mp4" --json
   ```
4. Inspecciona visualmente ambos *contact sheets* con `read_file` antes de entregar y registra el proyecto en `contenido reels/.style-history.jsonl`.
