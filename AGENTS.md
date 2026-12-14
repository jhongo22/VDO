# Sistema Operativo de Video · Autonomek (`VDO`)

Este repositorio produce videos, Reels y animaciones Motion Graphics **exclusivamente sobre HyperFrames**. Todo proyecto nuevo o edición debe seguir estas reglas técnicas, creativas y de marca.

---

## 1. Stack Técnico Obligatorio (100% HyperFrames)

- **Motor único de video y render:** HyperFrames global (`/hyperframes`, `/hyperframes-cli`).
  - Todo proyecto se compone de `index.html` + sub-composiciones `compositions/*.html` con timelines GSAP pausadas (`window.__timelines["<id>"] = tl`).
  - **Prohibido:** Remotion (`@remotion` / `useCurrentFrame`), renderers artesanales en Playwright, `window.seek()` fuera de HyperFrames, `Date.now()`, `Math.random()` sin semilla, `requestAnimationFrame` o CSS `@keyframes` sueltos.
- **Regla Registry-First (`/hyperframes-registry`):**
  Antes de programar desde cero una transición, título cinético, subtítulo, gráfico o fondo shader/3D, busca en el catálogo oficial (~450 bloques y componentes listos):
  ```bash
  npx hyperframes catalog --query "<what the beat should do, in English>" --json
  npx hyperframes add <name> --json
  ```
- **Media generada o stock (`/media-use`):** para música externa, SFX puntuales o avatares/footage cuando aplique.
- **Activos offline compartidos en `.agents/kit/`:** `vendor/gsap.min.js`, `node_modules/three/` y `fonts/*.woff2`, además de `.agents/skills/motion-designer/motion-kit.js` y `fx-kit.js`.

---

## 2. El Equipo de 8 Skills Especializadas (`.agents/skills/`)

| # | Skill | Rol en el equipo | Cuándo cargarla |
|---|---|---|---|
| 1 | **`motion-director`** | Dirección creativa, concepto único, `STORYBOARD.md`, reglas anti-PowerPoint y Gates G0–G5 (`look.py`, `lint.mjs`) | **Siempre** al iniciar un video nuevo o rescatar uno aburrido |
| 2 | **`motion-doctrine`** | Continuidad de cámara entre escenas (`Vector Law`), catálogo `cut-the-curve`, `seam-stamp.mjs` / `seam-gate.mjs` y guard anti-flash blanco | **Siempre** en videos multi-escena con transiciones |
| 3 | **`motion-designer`** | Curvas artesanales (`motion-kit.js`) y motor procedural VFX estilo `mo.js` (`fx-kit.js`: `burst`, `shockwave`, `speedLines`, `cameraPunch`, `squashImpact`) | **Siempre** antes de escribir cualquier tween o animación |
| 4 | **`short-form-retention`** | Ritmo 9:16, gancho en frame 0, *pattern interrupts* cada `2–4 s`, loops, zonas seguras `900×1400` y `compositions/captions.html` karaoke | **Siempre** en Reels, TikTok y YouTube Shorts (`1080×1920`) |
| 5 | **`motion-effects`** | 20 recetas de transformación real (UI morphs, chart morph, glass focus, liquid glass, portal dive, cursor magnético, aurora) | Cuando una escena necesite una transformación o efecto héroe |
| 6 | **`visual-styles-hyperframes`** | 11 estilos visuales completos adaptados a HyperFrames (Apple Launch, Vox, 3D Title Sequence, Kurzgesagt, Exploded 3D, Map Route, Dan Koe, Graph, Stick-Figure, Slow-Mo 3D) | Cuando definas el look y mundo visual de la pieza |
| 7 | **`videos-explicativos-claude`** | Explicativos técnicos Autonomek, contexto de negocio oficial, branding `03-mineral-jade`, **`voz.py`**, **`mezcla.py` (`-14 LUFS`)** y biblioteca SFX/música en `musica/` | En explicativos SVG y **siempre** que uses locución oficial ElevenLabs o SFX locales |
| 8 | **`videos-generados-reels`** | Dirección de historias y personajes 2D cartoon SVG (`direction.py`, rigs expresivos), conectada a `fx-kit.js` y `voz.py` | En Reels narrativos con personajes o fábulas animadas |

### Rutas rápidas recomendadas
- **Reel explicativo / técnico Autonomek:** `motion-director` + `short-form-retention` + `videos-explicativos-claude` + `motion-doctrine` + `motion-designer`
- **Reel cartoon 2D con personajes:** `motion-director` + `short-form-retention` + `videos-generados-reels` + `motion-doctrine` + `motion-designer`
- **Launch film / SaaS / Promo / Editorial / 3D:** `motion-director` + `visual-styles-hyperframes` + `motion-effects` + `motion-doctrine` + `motion-designer` (+ `short-form-retention` si es 9:16)

---

## 3. Leyes Duras Anti-Aburrido y Anti-PowerPoint (Innegociables)

1. **Prohibido el modo diapositiva:** nunca repitas un cartel blanco fijo arriba en todas las escenas, ni grillas de 4 cajitas estáticas alrededor de un nodo, ni listas numeradas de tarjetas que solo se iluminan de una en una.
2. **Frame 0 es el gancho:** nunca empieces en negro ni con fade-in lento. En `t = 0.0 s` el héroe visual y el gancho ya están en pantalla con movimiento activo.
3. **Máximo `1.2 s` sin vida visual:** nunca dejes planos congelados esperando a la voz. Usa las 5 rutas de `motion-doctrine` (revelación escalonada, cámara en viaje, UI/sistema trabajando, secuencia física o cursor con causa) y *pattern interrupts* irregulares cada `2–4 s` en 9:16.
4. **Movimiento con peso e impacto real:** prohibidos micro-rebotes tímidos de `10–15 px` como única animación. Usa desplazamientos decididos de cámara (`#cam`), `MotionKit` (`arc`, `anticipate`, `drag`, `spring`) y `fx-kit.js` (`FX.burst`, `FX.shockwave`, `FX.squashImpact`, `FX.cameraPunch`, `FX.speedLines`) sincronizados exactamente al frame de la causa o palabra ancla.
5. **UTF-8 limpio y safe zones 9:16:** verifica visualmente que tildes, `¿`, `¡` y `ñ` rendericen perfectos (cero `Â¿` / `Ã©`), y que ningún texto clave o subtítulo invada el borde superior (`120 px`), derecho (`120 px`) o inferior (`320 px`).
6. **Puerta de Calidad obligatoria antes de entregar cualquier video:**
   ```bash
   npx hyperframes check "<proyecto>" --json
   npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"
   npx hyperframes snapshot "<proyecto>" --review --output "<proyecto>/resultados/review"
   npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video-final.mp4"
   python ".agents/skills/motion-director/scripts/look.py" "<proyecto>/resultados/video-final.mp4" --out "<proyecto>/resultados/look" --expect <segundos> --expect-audio
   npx hyperframes audio "<proyecto>/resultados/video-final.mp4" --json
   ```

---

## 4. Voces oficiales para videos y Reels (ElevenLabs)

Todo video, Reel, explainer o animación con locución de **Autonomek** en este repositorio **DEBE** usar exclusivamente una de estas **4 voces oficiales** (fuente única en `.agents/skills/videos-explicativos-claude/referencias/voces-autonomek.json`):

| Alias | Nombre completo | Voice ID | Estilo / uso recomendado | API Plan Gratis |
|---|---|---|---|---|
| `fernando` | **Fernando Martínez** | `dlGxemPxFMTY7iXagmOj` | Rápido, persuasivo, ritmo ágil para Reels, Vox y storytelling LatAm | No (`HTTP 402`), gratis en `elevenlabs.io` + `--alinear` |
| `antonio` | **Antonio** | `htFfPSZGJwjBv1CL0aMD` | Seguro, amable, claro y conversacional LatAm para explicativos B2B | No (`HTTP 402`), gratis en `elevenlabs.io` + `--alinear` |
| `liam` | **Liam** | `TX3LPaxmHKxFdv7VOQHJ` | Joven, enérgico, estilo social media / stick-figure (`eleven_multilingual_v2`) | Sí (`--voz liam`) |
| `adam` | **Adam** *(por defecto API)* | `pNInz6obpgDQGcFmaJgB` | Firme, directo, autoridad ejecutiva y documental (`eleven_multilingual_v2`) | Sí (`--voz adam`) |

### Reglas operativas de voz e identidad
1. **Con cuenta ElevenLabs de pago (Starter o superior):** cualquiera de los 4 alias (`--voz fernando`, `--voz antonio`, `--voz liam`, `--voz adam`) funciona directo vía `voz.py --api`.
2. **Con cuenta ElevenLabs gratuita:** usa `--voz liam` o `--voz adam` cuando necesites generación automática por API; si el video requiere `fernando` o `antonio`, genera el `.mp3` desde `elevenlabs.io` web y sincronízalo con `voz.py <proyecto> --alinear <archivo.mp3>`.
3. **Prohibido en entregas finales:** nunca usar `Eric`, ni voces fuera de estas 4 (salvo indicación explícita del usuario), ni voz del sistema Windows (`--prueba`).
4. **Consultar listado oficial desde CLI:**
   `python ".agents/skills/videos-explicativos-claude/scripts/voz.py" --listar-voces`
5. **Identidad de marca por defecto para Autonomek:** `branding/03-mineral-jade` (`#050706`, `#0b100e`, `#121b17`, `#a4cebb`, `#2c7052`, `#55d099`) e isotipo Keystone `A` desde archivo oficial (nunca redibujado a mano).
