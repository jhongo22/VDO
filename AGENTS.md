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
- **Activos offline compartidos en `.agents/kit/`:** `vendor/gsap.min.js`, `node_modules/three/`, `fonts/*.woff2` (y `.agents/kit/lemo-styles/` opcional en local e ignorada en `.gitignore`, restaurable con `.agents/skills/videos-explicativos/scripts/sync-lemo-styles.ps1`), además de `.agents/skills/motion-designer/motion-kit.js` y `fx-kit.js`.

---

## 2. Arquitectura de Skills en 3 Capas (`.agents/skills/`)

### Capa 1 · Directora Maestra
- **`videos-explicativos` (`/videos-explicativos`):** puerta de entrada principal. Acepta `/videos-explicativos <idea>` (elige el estilo automáticamente según tema y emoción sin repetir el último) o con estilo forzado (`/videos-explicativos /tetrico <idea>`). Orquesta guion, estilo, voz, mezcla y QA sobre HyperFrames.

### Capa 2A · Copy y Retención
- **`copy-reels` (`/copy-reels`):** redacta y audita guiones en español (`30–50 s`) con gancho triple (visual + texto + voz), motor causal *pero/por eso*, nivel de lectura `<= 5.º` grado, re-ganchos, CTAs efectivos y cero *AI tells*.

### Capa 2B · 6 Macro-Skills de Estilo (99 estilos Lemo-Opuscar adaptados a HyperFrames)
Todos corren **100% sobre HyperFrames (`1080×1920`, `60 fps`) + ElevenLabs**. La biblioteca local `.agents/kit/lemo-styles/` (excluida en `.gitignore` y sincronizable en local con `sync-lemo-styles.ps1`) se consulta solo en modo lectura por sus `STYLE.md` de dirección de arte (sin renderer Playwright ni TTS Kokoro/edge-tts).

| Skill | Foco visual | Cobertura |
|---|---|---|
| **`ui-reel`** (`/ui-reel`) | Interfaces reales 3D (`saas-3d`, iPhone 9:19.5, Excel, Kanban, `editorial-light-metaphor`) | 2 nativos + 10 slugs |
| **`cartoon`** (`/cartoon`) | Caricatura 2D SVG (`modern-svg-autonomek` + `direction.py`), anime, pixel/retro | 1 nativo + 15 slugs |
| **`tetrico`** (`/tetrico`) | Suspenso, terror psicológico, found-footage, térmico, rayos X, sombras | 1 nativo + 11 slugs |
| **`rustico`** (`/rustico`) | Xilografía, grabado, acuarela, óleo, tinta china, risografía, vitral | 19 slugs |
| **`editorial`** (`/editorial`) | Periodismo visual, investigación, pizarra, tipografía suiza, Bauhaus, Art Deco | 22 slugs |
| **`datos-3d`** (`/datos-3d`) | Despiece 3D, cortes en sección, mapas, dataviz, cristal, LiDAR, microscopio | 22 slugs |

### Capa 2C · Estilos Directos Independientes (7 skills propias, listas para repo público)
Escritas 100% desde cero para HyperFrames (`1080×1920`, `60 fps`) + ElevenLabs, sin depender de `.agents/kit/lemo-styles/`:
- `/stick-explainer` (muñecos articulados SVG/Canvas) · `/teardown` (despiece explosivo 3D) · `/hardcore-info` (corte técnico en sección) · `/precise-mechanism` (mecanismo codificado por color) · `/pen-plotter` (trazado mecánico sobre papel) · `/assembly-line-diagram` (línea de ensamblaje esquemática) · `/tilt-shift` (maqueta 3D en enfoque selectivo).

### Capa 3 · Núcleo Técnico Base (8 Skills de Infraestructura)

| # | Skill | Rol en el equipo | Cuándo cargarla |
|---|---|---|---|
| 1 | **`motion-director`** | Dirección creativa, concepto único, `STORYBOARD.md`, reglas anti-PowerPoint y Gates G0–G5 (`look.py`, `lint.mjs`) | **Siempre** al iniciar un video nuevo o rescatar uno aburrido |
| 2 | **`motion-doctrine`** | Continuidad de cámara entre escenas (`Vector Law`), catálogo `cut-the-curve`, `seam-stamp.mjs` / `seam-gate.mjs` y guard anti-flash blanco | **Siempre** en videos multi-escena con transiciones |
| 3 | **`motion-designer`** | Curvas artesanales (`motion-kit.js`) y motor procedural VFX estilo `mo.js` (`fx-kit.js`: `burst`, `shockwave`, `speedLines`, `cameraPunch`, `squashImpact`) | **Siempre** antes de escribir cualquier tween o animación |
| 4 | **`short-form-retention`** | Ritmo 9:16, gancho en frame 0, *pattern interrupts* cada `2–4 s`, loops, zonas seguras `900×1400` y `compositions/captions.html` karaoke | **Siempre** en Reels, TikTok y YouTube Shorts (`1080×1920`) |
| 5 | **`motion-effects`** | 20 recetas de transformación real (UI morphs, chart morph, glass focus, liquid glass, portal dive, cursor magnético, aurora) | Cuando una escena necesite una transformación o efecto héroe |
| 6 | **`visual-styles-hyperframes`** | 11 estilos visuales completos adaptados a HyperFrames (Apple Launch, Vox, 3D Title Sequence, Kurzgesagt, Exploded 3D, Map Route, Dan Koe, Graph, Stick-Figure, Slow-Mo 3D) | Cuando definas el look y mundo visual de la pieza |
| 7 | **`videos-explicativos-claude`** | Motor interno compartido: contexto oficial Autonomek, branding `03-mineral-jade`, **`voz.py`**, **`mezcla.py` (`-14 LUFS`)** y biblioteca SFX/música en `musica/` | Como infraestructura compartida de voz/mezcla/SVG detrás de `/videos-explicativos` |
| 8 | **`videos-generados-reels`** | Motor interno de personajes 2D cartoon SVG (`direction.py`, rigs expresivos), conectado a `fx-kit.js` y `voz.py` | Como motor de rigs detrás de `/cartoon` |

### Rutas rápidas recomendadas
- **Cualquier Reel o video nuevo (flujo principal):** `/videos-explicativos <idea>` (o `/videos-explicativos /<estilo> <idea>`)
- **Solo redactar o mejorar guiones y ganchos:** `/copy-reels <idea o borrador>`
- **Ir directo a un estilo con guion listo:** `/ui-reel`, `/cartoon`, `/tetrico`, `/rustico`, `/editorial` o `/datos-3d` (siempre acompañados de `motion-director` + `motion-doctrine` + `motion-designer` + `short-form-retention`)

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

Todo video, Reel, explainer o animación con locución de **Autonomek** en este repositorio **DEBE** usar exclusivamente una de estas **3 voces oficiales** (fuente única en `.agents/skills/videos-explicativos-claude/referencias/voces-autonomek.json`):

| Alias | Nombre completo | Voice ID | Enlace ElevenLabs | Estilo / uso recomendado | API Plan Gratis |
|---|---|---|---|---|---|
| `antonio` | **Antonio** *(principal / por defecto)* | `htFfPSZGJwjBv1CL0aMD` | https://elevenlabs.io/voices/htFfPSZGJwjBv1CL0aMD | Seguro, amable, claro y conversacional LatAm; voz principal para explicativos B2B, UI/SaaS, datos 3D, ingeniería y editorial | No (`HTTP 402`), gratis en `elevenlabs.io` + `--alinear` |
| `martin` | **Martín Álvarez** | `Wl3O9lmFSMgGFTTwuS6f` | https://elevenlabs.io/voices/Wl3O9lmFSMgGFTTwuS6f | Cercano, narrativo, cálido y conversacional LatAm para storytelling, rústico, editorial, tétrico y documentales | No (`HTTP 402`), gratis en `elevenlabs.io` + `--alinear` |
| `liam` | **Liam** | `TX3LPaxmHKxFdv7VOQHJ` | — | Joven, enérgico, estilo social media / cartoon / stick-figure (`eleven_multilingual_v2`) | Sí (`--voz liam`) |

### Reglas operativas de voz e identidad
1. **Voz principal y cuenta ElevenLabs de pago (Starter o superior):** la voz principal por defecto es **`antonio`** (`htFfPSZGJwjBv1CL0aMD`). Cualquiera de los 3 alias (`--voz antonio`, `--voz martin`, `--voz liam`) funciona directo vía `voz.py --api`.
2. **Con cuenta ElevenLabs gratuita:** si `antonio` o `martin` devuelven `HTTP 402` en la API, genera el `.mp3` desde su enlace en `elevenlabs.io` web ([Antonio](https://elevenlabs.io/voices/htFfPSZGJwjBv1CL0aMD) / [Martín Álvarez](https://elevenlabs.io/voices/Wl3O9lmFSMgGFTTwuS6f)) y sincronízalo con `voz.py <proyecto> --alinear <archivo.mp3>`; para generación automática directa por API gratis usa `--voz liam`.
3. **Prohibido en entregas finales:** nunca usar `adam`, `Eric`, ni voces fuera de estas 3 (salvo indicación explícita del usuario), ni voz del sistema Windows (`--prueba`).
4. **Consultar listado oficial desde CLI:**
   `python ".agents/skills/videos-explicativos-claude/scripts/voz.py" --listar-voces`
5. **Identidad de marca por defecto para Autonomek:** `branding/03-mineral-jade` (`#050706`, `#0b100e`, `#121b17`, `#a4cebb`, `#2c7052`, `#55d099`) e isotipo Keystone `A` desde archivo oficial (nunca redibujado a mano).
6. **Modo comercial vs. viral/educativo y regla anti-`n8n`:** En piezas comerciales de Autonomek está **prohibido** mostrar o nombrar `n8n` en guion, subtítulos, nodos o pantallas (usa `"Motor de Integración"`, `"Automatización"` o `"Conexión Directa"`). En piezas puramente virales o educativas sin fin comercial, omite el branding, logo y CTA de Autonomek.
