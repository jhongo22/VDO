# Vector, 3D Exploded, Map, Physics & Stick-Figure Explainers (HyperFrames)

Cinco estilos narrativos y técnicos adaptados 100% como composiciones **HyperFrames** (GSAP + SVG / Three.js determinista), listos para combinar con las 3 voces oficiales de Autonomek (`voz.py`).

---

## 1. Kurzgesagt Flat-Vector Layered World (`kurzgesagt`)
- **Look:** Vectores planos sin borde negro, gradientes suaves internos por objeto, paletas ricas (índigo espacial `#11132E` + cian/magenta/naranja vibrante, o adaptado a `03-mineral-jade` para tech B2B), nubes/planetas redondeados y estrellas que titilan por fase senoidal de `t` (sin `Math.random()`).
- **Movimiento:** Capas en parallax real (`0.3×`, `0.6×`, `1.0×`, `1.35×`), órbitas suaves determinadas por ángulo `theta = omega * t`, y zooms continuos hacia el interior de átomos, planetas o servidores.

## 2. 3D Exploded-View Breakdown (`breakdown`)
- **Look:** Un dispositivo (teléfono, servidor, tarjeta electrónica o arquitectura de capas SaaS) flota sobre fondo estudio oscuro con iluminación de borde (*rim light*). Sus 5–6 capas internas se separan verticalmente (`y` escalonado con `MotionKit.curve('kit.heavy')`) mientras el modelo rota lentamente `15°–35°`.
- **Callouts SVG:** Sobre el canvas WebGL (`Three.js` conducido por `tl` `onUpdate`), monta una capa SVG (`data-layout-ignore="true"`) cuyas líneas guías (*leader lines*) se dibujan con `stroke-dashoffset` hacia etiquetas mono limpias (`01 CAPTACIÓN · WHATSAPP`, `02 MEMORIA · RAG`, `03 ERP · SYNC`).
- **Clave móvil:** Máximo 5–6 capas claras; texto `>= 38 px` y contraste alto.

## 3. 3D Isometric Map Route (`map-route`)
- **Look:** Ciudad o mapa isométrico limpio en Three.js (bloques estilizados, parques/ríos o nodos empresariales) con una ruta luminosa acento que se traza de punto A a punto B mediante `TubeGeometry` o línea gruesa segmentada según el progreso `p` de la timeline.
- **Cámara:** La cámara sigue ligeramente adelantada a la punta de la ruta, hace un ligero tilt al girar una esquina y aterriza en el pin destino con `FX.shockwave` + etiqueta de ubicación.

## 4. 3D Slow-Mo Force Impact (`zach-d-films`)
- **Narrativa:** Formato `"¿Qué pasaría si…?"` o `"Por qué X rompe tu Y"`: abre en acción rápida (`t = 0.0`), congela o entra en **cámara lenta dramática (`timeScale` visual animado en la función `renderAt(t)`)** justo en el impacto, muestra el efecto interno con ondas rojas de fuerza + chispas deterministas, y remata con corte whip hacia la solución.
- **En HyperFrames:** Construye la escena Three.js dentro de `compositions/impacto-3d.html` y superpone en SVG `FX.shockwave` rojo (`#FF4D5A`) + `FX.sparkTrail` + `FX.cameraPunch` exactamente en el segundo del choque.

## 5. Stick-Figure Expressive Explainer (`stick-figure`)
- **Look:** Mundo brillante o contraste fuerte (sin cajas aburridas tipo PowerPoint), escenario dibujado por capas y un personaje stickman con articulaciones reales (`head`, `torso`, `armL`, `armR`, `legL`, `legR`, expresiones faciales intercambiables `stress / shock / happy` y sombra de contacto en el suelo).
- **Actuación física (sin flotar como robot):**
  - Toda caída o salto usa **`FX.squashImpact`** + nube de polvo SVG o `FX.speedLines`.
  - Los golpes e ideas disparan **`FX.burst`** junto a la cabeza o el objeto afectado.
  - Caminata determinista basada en tiempo de timeline (`stride = Math.sin(t * freq)` solo mientras se desplaza entre `tA` y `tB`, **pies plantados cuando habla quieto**).
  - **Voz en Autonomek:** usa `videos-explicativos-claude/scripts/voz.py` con `--voz antonio`, `--voz liam` o `--voz martin`, jamás voces externas fuera de política ni motores fuera de HyperFrames.
