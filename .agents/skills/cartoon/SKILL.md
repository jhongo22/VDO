---
name: cartoon
description: >
  Produce Reels animados estilo Cartoon 2D SVG y animación de personajes en formato 9:16 (1080x1920, 60 fps) sobre HyperFrames + ElevenLabs. Úsala con /cartoon o vía /videos-explicativos /cartoon. Incluye el motor expresivo SVG con direction.py + historial anti-repetición y 15 estilos animados de lemo-opuscar (midcentury, rubber-hose, scifi-toon, cel-anime, pixel-rpg, etc.).
---

# Estilo `/cartoon` · Caricatura 2D, Personajes y Animación Expresiva

Cuenta historias memorables mediante **escenarios ilustrados vivos, personajes con silueta y expresión, objetos con peso físico y humor visual**. Prohibido convertir un cartoon en tarjetas planas de dashboard sobre fondo oscuro.

---

## 1. Identidad, Aislamiento y Qué NO Es

- **Sí es:** mundos físicos ilustrados (una bodega industrial, una cabina de avioneta en tormenta, un dormitorio nocturno, un showroom, una tumba egipcia), personajes vectoriales SVG/Canvas articulados con expresiones cambiantes y física cómic (`FX.squashImpact`, `FX.burst`, `FX.speedLines`, `MotionKit.arc`).
- **NO es:** "cards planas de dashboard", muñecos de palitos perezosos sin escenario (salvo el estilo `stick-explainer` ejecutado con alto nivel de detalle), ni reutilizar personajes/escenarios de videos anteriores.
- **Regla de aislamiento total:** Nunca leas, copies ni reutilices código SVG o personajes de carpetas de videos previas (`contenido reels/<otro>`). Cada video nace con mundo propio desde cero.

---

## 2. Voz Oficial Recomendada (ElevenLabs)

- **Principal / API gratis:** `antonio` (narración clara y amable; [enlace](https://elevenlabs.io/voices/htFfPSZGJwjBv1CL0aMD)) o `liam` (energía ágil, expresiva y disponible en API gratis).
- **Alternativa / `--alinear`:** `martin` (Martín Álvarez, storytelling cálido; [enlace](https://elevenlabs.io/voices/Wl3O9lmFSMgGFTTwuS6f)).

---

## 3. Catálogo de Sub-Estilos (`1` Nativo + `15` de Lemo-Opuscar)

| Preset / Slug | Esencia visual | Mejor uso |
|---|---|---|
| **`modern-svg-autonomek`** *(nativo)* | SVG limpio con trazo oscuro `3–4 px`, paleta vibrante y mundo único por video | Historias B2B con personajes (bodega, showroom, nocturno, aviación) |
| `midcentury-toon` | Caricatura plana estilo años 50 (UPA/geométrica), elegante y expresiva | Guías de uso, analogías de producto, storytelling cálido |
| `rubber-hose` | Animación clásica años 30 en tinta, brazos elásticos y ritmo musical | Hooks retro de altísima retención, anuncios con humor físico |
| `scifi-toon` | Sitcom animada de ciencia ficción (colores saturados, robots, paneles) | Agentes de IA, robots ayudantes, automatización con comedia |
| `cel-anime-80s` | Cel shading ochentero, líneas de velocidad, destellos y dramatismo | Momentos épicos, transformaciones, gaming/tech |
| `paper-popup` | Libro desplegable en papel 3D donde las escenas se abren y doblan | Cuentos, viajes, lanzamientos narrativos |
| `isometric-picture-book` | Escena isométrica ilustrada con muñequitos en filas o sistemas | Colas de clientes, procesos cotidianos, comparativas |
| `crayon-world` | Mundo 3D texturizado como crayón vivo sobre papel | Historias emotivas, tributos, fábulas |
| `stick-explainer` | Muñeco articulado de alto detalle con iluminación motivada y utilería real | Ciencia rápida, redes, ideas complejas en segundos |
| `pip-simulation` | Multitud de bolitas/agentes animados simulando sistemas en vivo | Mercados, colas, evolución, virus, tráfico de clientes |
| `pixel-rpg` | Videojuego RPG 16-bit con diálogos, sprites y barras de vida | Retos, comparativas de nivel, nostalgia tech |
| `hd-2d` | Pixel art con profundidad 3D, luces volumétricas y cámara cinematográfica | Fantasía, historias épicas o lanzamientos con look indie |
| `microgame` | Minijuegos frenéticos de 3 segundos estilo WarioWare | Onboarding, ganchos ultrarrápidos, retención extrema |
| `game-show` | Concurso rítmico televisivo con marcadores, chicharras y rondas | Resúmenes, mitos vs. verdad, cronologías |
| `comic-history` `✦` | Viñetas de cómic histórico *(requiere generador de imágenes externo)* | Solo si el usuario lo pide explícitamente |
| `manga-panels` `✦` | Viñetas de manga B/N dinámicas *(requiere generador de imágenes externo)* | Solo si el usuario lo pide explícitamente |

---

## 4. Reglas Visuales Específicas

1. **Evita repetir mundo (`direction.py`):** Para `modern-svg-autonomek`, ejecuta antes del storyboard:
   ```powershell
   python ".agents/skills/videos-generados-reels/scripts/direction.py" roll --history "contenido reels/cartoon-history.jsonl" --intent sell
   ```
   (o `--intent teach` en virales). Fija con `--fix` lo que el usuario ya especificó y registra el video al finalizar.
2. **Física con contraste (regla de oro):** Aplica `back.out(1.7)` / `elastic.out` y `FX.squashImpact` a **personajes y objetos físicos** (billetes con alas, sellos, yunques, robots). **Nunca apliques rebote a números, precios ni titulares clave**; los datos entran firmes para lectura instantánea.
3. **Frame 0 = el conflicto dibujado:** En `t = 0.0 s`, el personaje está ya en pleno problema (ej. atrapado en cintas de Excel, durmiendo mientras vuelan billetes, bot con nariz creciendo), con burbuja cómic o letrero legible dentro de `900×1400`.
4. **Cero `n8n` en comerciales:** En historias de Autonomek, los robots/máquinas representan `"Agente IA"`, `"Catálogo Oficial"` o `"Automatización"`, nunca `n8n`.

---

## 5. Contrato de Ejecución (100% HyperFrames)

- Para `modern-svg-autonomek`, apóyate en las reglas de [videos-generados-reels/SKILL.md](file:///d:/Jhongo/COSAS%20DE%20GCRISK/Proyectos/VDO/.agents/skills/videos-generados-reels/SKILL.md) (rig por grupos `<g>`, articulación, parpadeo, props).
- Para cualquier slug de Lemo-Opuscar, lee `.agents/kit/lemo-styles/styles/<slug>/STYLE.md` y sigue [puente-lemo-hyperframes.md](file:///d:/Jhongo/COSAS%20DE%20GCRISK/Proyectos/VDO/.agents/skills/videos-explicativos/references/puente-lemo-hyperframes.md) (animando personajes en *twos* si el estilo lo pide, pero cámara fluida a `60 fps`).
- Entrega final: `1080×1920`, `60 fps`, `voz.py` (ElevenLabs) + `mezcla.py` (`−14 LUFS`, `musica_db <= -21`, foley sincronizado al cuadro exacto) + QA gate completo (`check`, `snapshot` gancho/review, `render`, `look.py`, `audio`).
