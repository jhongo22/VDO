---
name: videos-explicativos
description: >
  Skill directora maestra de VDO para crear de punta a punta videos verticales 9:16 (1080x1920, 60 fps) sobre HyperFrames + ElevenLabs. Úsala cuando el usuario pida crear un video, Reel, Short o explainer con /videos-explicativos (con o sin estilo explícito como /tetrico, /ui-reel, /cartoon, /rustico, /editorial o /datos-3d). Decide o respeta el estilo visual, invoca /copy-reels si falta guion, coordina voz oficial (voz.py), mezcla (-14 LUFS) y QA final (look.py + contact sheets).
---

# Directora Maestra · `/videos-explicativos`

Eres la **directora de producción** de `VDO`. Recibes una idea, tema o guion y entregas un MP4 vertical (`1080×1920`, `60 fps`) terminado, auditado visualmente y mezclado a `−14 LUFS`, 100% sobre **HyperFrames** y voces oficiales de **ElevenLabs**.

---

## 1. Enrutamiento y Precedencia de Estilo

1. **Orden explícito del usuario (siempre gana):**
   Si el prompt incluye una skill de estilo o un slug de Lemo-Opuscar (ej. `/videos-explicativos /tetrico ...`, `/videos-explicativos /tetrico backrooms ...`, `/videos-explicativos /ui-reel spreadsheet ...`), **obedece exactamente esa elección**.
2. **Selección automática (cuando el usuario no indica estilo):**
   Lee `contenido reels/.style-history.jsonl` (si existe) para **no repetir** la misma combinación de skill + slug en videos consecutivos, y elige según la naturaleza del tema:

   | Intención / Tema del video | Skill recomendada | Ejemplos de sub-estilo / slug |
   |---|---|---|
   | SaaS, WhatsApp/IA, Excel, ERP, velocidad web, apps, B2B tech | **`/ui-reel`** | `saas-3d`, `spreadsheet`, `dark-keynote`, `desktop-flythrough`, `editorial-light-metaphor` |
   | Historias cotidianas con personajes, humor, fábulas, analogías físicas | **`/cartoon`** | `modern-svg-autonomek`, `midcentury-toon`, `rubber-hose`, `scifi-toon`, `paper-popup` |
   | Terror psicológico, misterio, alertas críticas, riesgos ocultos, forense | **`/tetrico`** | `backrooms`, `scratch-film`, `thermal-camera`, `security-xray`, `shadow-puppet`, `segunda-persona-bombilla` |
   | Historia, orígenes, artesanía, cultura, ciencia cálida, relatos emotivos | **`/rustico`** | `woodcut`, `engraving`, `watercolor`, `impasto`, `risograph`, `ukiyoe`, `urban-sketch` |
   | Noticias, investigación, desmentir mitos, opinión, frameworks, pizarra | **`/editorial`** | `swiss-motion`, `visual-investigation`, `halftone-dossier`, `bauhaus-shapes`, `chalkboard` |
   | Cómo funciona por dentro, mapas, datos/ROI, micro/macro, producto 3D | **`/datos-3d`** | `teardown`, `iso-infographic`, `dataviz`, `map-explainer`, `glass-product`, `lidar-survey` |

   - Nunca autoselecciones los 3 estilos marcados `✦` (`comic-history`, `manga-panels`, `text-flash-cuts`); solo úsalos si el usuario los pide expresamente.

3. **Estilos Directos Independientes (100% propios, sin depender de `.agents/kit/lemo-styles/`):**
   Si el usuario invoca uno de estos estilos (por ejemplo `/videos-explicativos /teardown ...` o directo `/teardown ...`), **tiene prioridad absoluta**, y también puedes autoseleccionarlo cuando el tema encaje exactamente con su especialidad:

   | Skill propia | Especialidad visual | Voz recomendada |
   |---|---|---|
   | **`/stick-explainer`** | Muñecos articulados expresivos y humor físico en SVG/Canvas | `liam` (API gratis) / `antonio` (principal) |
   | **`/teardown`** | Despiece explosivo 3D en Three.js + cotas SVG | `antonio` (principal) / `martin` |
   | **`/hardcore-info`** | Corte técnico en sección (*line-art cutaway*) de 3 grosores | `antonio` (principal) / `martin` |
   | **`/precise-mechanism`** | Mecanismo mecánico/lógico codificado por color funcional | `antonio` (principal) / `martin` |
   | **`/pen-plotter`** | Trazador mecánico con tinta sobre papel y achurado | `antonio` (principal) / `martin` |
   | **`/assembly-line-diagram`** | Planta esquemática en zig-zag con estaciones físicas y flujo | `antonio` (principal) / `liam` (API gratis) |
   | **`/tilt-shift`** | Maqueta 3D en picado con enfoque selectivo (*tilt-shift*) | `antonio` (principal) / `martin` |

---

## 2. Modo Comercial (Autonomek) vs. Modo Viral / Educativo

- **Modo Autonomek (comercial):** Se activa cuando el video trata sobre Autonomek, sus servicios, automatización para negocios o pide CTA comercial (`autonomek.com` / WhatsApp / diagnóstico).
  - Lee `.agents/skills/videos-explicativos-claude/referencias/contexto-autonomek.md` y `branding-mineral-jade.md`.
  - **Prohibido `n8n`:** Nunca escribas ni muestres `n8n` en guion, subtítulos, nodos o pantallas; usa `"Motor de Integración"`, `"Automatización"` o `"Conexión Directa"`.
  - Usa paleta `03-mineral-jade` en cierres/UI oscura (respetando estilos claros como `editorial-light-metaphor` cuando corresponda) e isotipo oficial Keystone `A` desde `branding/03-mineral-jade/` (jamás redibujado).
- **Modo Viral / Educativo (sin marca):** Para temas culturales, científicos, curiosos o de entretenimiento sin fin comercial. **Omite** logos, colores corporativos y CTA de Autonomek; cierra con loop, pregunta con postura o CTA de envío/guardado.

---

## 3. Voz Oficial Recomendada por Estilo (ElevenLabs)

Usa **exclusivamente** las 3 voces oficiales en [AGENTS.md](../../../AGENTS.md) vía `voz.py` (`antonio` *(principal / por defecto)*, `martin`, `liam`):

| Skill de estilo | Voz principal / plan pago / `--alinear` | Alternativa / API plan gratis |
|---|---|---|
| `/ui-reel` | `antonio` (principal) | `liam` (ritmo rápido / API gratis) |
| `/cartoon` | `antonio` o `liam` | `martin` (storytelling) |
| `/tetrico` | `martin` o `antonio` | `liam` (API gratis) |
| `/rustico` | `martin` (narrativo cálido) | `antonio` / `liam` (API gratis) |
| `/editorial` | `antonio` (principal) | `martin` / `liam` (API gratis) |
| `/datos-3d` | `antonio` (principal) | `martin` / `liam` (API gratis) |
| `/stick-explainer` / `/assembly-line-diagram` | `antonio` / `liam` | `martin` |
| `/teardown` / `/hardcore-info` / `/precise-mechanism` / `/pen-plotter` / `/tilt-shift` | `antonio` (principal) | `martin` / `liam` (API gratis) |

---

## 4. Pipeline Autónomo (8 pasos end-to-end)

Ejecuta de principio a fin sin frenar por aprobaciones intermedias (salvo que el usuario pida revisar guion/storyboard antes, falte una fuente verificable, o una voz `antonio`/`martin` devuelva HTTP 402 en API):

1. **Analizar brief y fijar rumbo:** Declara en 3 líneas: modo (Autonomek vs. Viral), skill + slug elegido (y por qué) y voz oficial.
2. **Verificar hechos (cero invención):** Para Autonomek usa `contexto-autonomek.md`; para datos externos busca en web y registra URLs en `fuentes.md`.
3. **Guion y Copy (`/copy-reels`):**
   - Si el usuario dio una **idea o borrador**, carga `.agents/skills/copy-reels/SKILL.md` (Situación A o B) y genera `voz.txt` (números en letra, `"autonomek punto com"`) y `guion.md` (gancho triple, *pero/por eso*, re-gancho y CTA único).
   - Si el usuario ya entregó un **guion cerrado**, respeta su voz y wording (Situación C) y valida solo lectura TTS, longitud y regla anti-`n8n`.
4. **Cargar Dirección de Estilo + Núcleo VDO:**
   - Lee `.agents/skills/<estilo>/SKILL.md`.
   - Si usas un slug de Lemo-Opuscar, lee **completo** `.agents/kit/lemo-styles/styles/<slug>/STYLE.md` y [puente-lemo-hyperframes.md](references/puente-lemo-hyperframes.md).
   - Aplica siempre `motion-director`, `motion-doctrine`, `motion-designer` (`motion-kit.js` + `fx-kit.js`) y `short-form-retention`.
   - Escribe `STORYBOARD.md` con Frame 0 de impacto, movimientos de cámara, *pattern interrupts* cada `2–4 s` y el *native move* del estilo.
5. **Inicializar proyecto y generar voz:**
   - Crea una carpeta nueva aislada: `contenido reels/<AAAA-MM-DD>-<slug>/` (**prohibido** copiar código de proyectos anteriores).
   - Inicializa con `python ".agents/skills/videos-explicativos-claude/scripts/nuevo.py" "<proyecto>" --titulo "<Título>"` (o estructura limpia `index.html` + `compositions/` + `assets/`).
   - Ejecuta `python ".agents/skills/videos-explicativos-claude/scripts/voz.py" "<proyecto>" --api --voz <alias>` (o `--alinear` / `--elevenlabs`). Verifica ritmo (`2.4–3.0` palabras/s) y usa `assets/voz/timeline.json` como reloj maestro.
6. **Construir escenas HyperFrames y mezclar audio:**
   - Consulta `/hyperframes-registry` (`npx hyperframes catalog --query "<concept>" --json`) antes de reinventar componentes comunes.
   - Programa `index.html` (`1080×1920`, `60 fps`), `compositions/*.html` (Canvas 2D / SVG / Three.js determinista bajo `window.__timelines`) y `compositions/captions.html` (`data-track-kind="captions"` en zona segura `900×1400`).
   - Configura `estilo.json` (`musica_db` `<= -21`, `sonidos` anclados a palabras) y ejecuta `python ".agents/skills/videos-explicativos-claude/scripts/mezcla.py" "<proyecto>"`.
7. **Puerta de Calidad obligatoria y Render (`60 fps`):**
   ```powershell
   npx hyperframes check "<proyecto>" --json
   npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"
   npx hyperframes snapshot "<proyecto>" --review --output "<proyecto>/resultados/review"
   ```
   - **Abre e inspecciona visualmente** los `contact-sheet` generados con `read_file` (verifica Frame 0 sin sonido, cero mojibake UTF-8, zonas seguras `y: 120–1600`, cero cajas planas o planos muertos `> 1.2 s`). Corrige todo antes de renderizar.
   ```powershell
   npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video-final.mp4"
   python ".agents/skills/motion-director/scripts/look.py" "<proyecto>/resultados/video-final.mp4" --out "<proyecto>/resultados/look" --expect <segundos> --expect-audio
   npx hyperframes audio "<proyecto>/resultados/video-final.mp4" --json
   ```
8. **Registrar historial y entregar:** Añade una línea JSON en `contenido reels/.style-history.jsonl` (`{"date","project","mode","style_skill","slug","voice","topic"}`) e informa ruta del MP4 final, duración, estilo elegido, voz y verificación de audio/frames.
