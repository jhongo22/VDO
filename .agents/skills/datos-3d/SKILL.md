---
name: datos-3d
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) de estilo 3D, ingeniería, despiece técnico (cutaway/teardown), mapas, ciencia micro/macro y visualización de datos sobre HyperFrames + Three.js + ElevenLabs. Úsala con /datos-3d o vía /videos-explicativos /datos-3d. Cubre los 22 estilos 3D, mapas, mecanismos y dataviz de lemo-opuscar.
---

# Estilo `/datos-3d` · Ingeniería 3D, Mapas, Mecanismos y Datos

Convierte conceptos técnicos, geografías, arquitecturas y cifras complejas en **maquetas 3D navegables, cortes en sección, despieces mecánicos y visualización de datos física** dentro de HyperFrames + Three.js.

---

## 1. Identidad y Qué NO Es

- **Sí es:** objetos que se desmontan pieza por pieza (`teardown`), mapas con rutas 3D y relieve real, datos representados por volumen o partículas (`data-physical`), microscopios, satélites, escáneres LiDAR o cristal iluminado (`glass-product`).
- **NO es:** gráficos circulares estáticos de PowerPoint, mapas genéricos sin cámara ni relieve, ni escenas Three.js usando `requestAnimationFrame` libre que se desincronizan al renderizar.

---

## 2. Voz Oficial Recomendada (ElevenLabs)

- **Principal / plan pago / `--alinear`:** `antonio` (precisión técnica y explicativo B2B claro; [enlace](https://elevenlabs.io/voices/htFfPSZGJwjBv1CL0aMD)).
- **Alternativa / API gratis:** `martin` (Martín Álvarez; [enlace](https://elevenlabs.io/voices/Wl3O9lmFSMgGFTTwuS6f)) o `liam` (API gratis).

---

## 3. Catálogo de Sub-Estilos (`22` de Lemo-Opuscar + Recetas `visual-styles-hyperframes`)

| Slug | Esencia visual | Mejor uso |
|---|---|---|
| `teardown` | Despiece explosivo 3D de un producto/sistema con líneas de cota | Hardware, arquitectura técnica, cómo se compone algo |
| `hardcore-info` | Corte en sección transversal (line-art cutaway) mostrando el interior vivo | Motores, tuberías, procesos físicos internos |
| `precise-mechanism` | Mecanismo técnico codificado por color donde cada pieza tiene función clara | Cómo opera una máquina, sistema o protocolo por dentro |
| `iso-infographic` | Infografía isométrica 3D limpia conectando flujos y etapas | Cadenas de suministro, arquitecturas de negocio, reportes |
| `glass-product` | Render 3D en vidrio/acrílico translúcido con luces barridas y cáusticas | Lanzamientos tech, piezas clave de producto, cierres premium |
| `dataviz` | Periodismo de datos con curvas animadas, comparativas y anotaciones finas | Estadísticas verificadas, crecimiento, comparativas reales |
| `data-physical` | Datos convertidos en bloques, columnas o fichas físicas con peso en 3D | Reportes financieros, escalas enormes, ROI tangible |
| `map-explainer` | Mapa 3D con relieve, fronteras, ríos o rutas comerciales animadas | Geopolítica, expansión de mercado, logística |
| `transit-map` | Diagrama estilo mapa de metro con líneas de colores y estaciones secuenciales | Redes, rutas de cliente, evolución en el tiempo |
| `satellite-briefing` | Vista orbital satelital con capas de telemetría y marcadores geográficos | Clima, ubicaciones, cobertura regional/global |
| `lidar-survey` | Nube de puntos láser 3D escaneando un espacio o edificio | Arquitectura, patrimonio, auditorías técnicas |
| `microscope` | Vista óptica microscópica con profundidad de campo y partículas vivas | Ciencia, biología, materiales, detalle invisible |
| `oscilloscope-math` | Señales, ondas y curvas paramétricas luminosas en pantalla de osciloscopio | Física, matemáticas, señales de audio/datos |
| `circuit-board` | Placa electrónica con trazos iluminados y pulsos viajando por pistas | Energía, hardware, integraciones de red |
| `flow-field` | Líneas de viento/corriente fluidas midiendo dirección y umbrales | Tráfico, flujos de demanda, clima, dinámica de sistemas |
| `firefly-pointillism` | Enjambre de puntos luminosos nocturnos que convergen en una forma | Muchos elementos formando uno, poesía científica |
| `neon-tubes` | Tubos de neón reales en 3D con reflejo nocturno sobre pared/cristal | Rótulos nocturnos, identidad vibrante, ciudad |
| `lowpoly-island` | Isla/escenario 3D low-poly isométrico limpio y calmado | Mundos conceptuales, juegos, explicadores amables |
| `tilt-shift` | Maqueta en miniatura con desenfoque óptico arriba y abajo | Ciudades, logística, bienes raíces, tráfico |
| `memphis-diorama` | Diorama 3D geométrico colorido estilo Memphis en movimiento | Escenarios lúdicos, ambient loops, promos creativas |
| `brick-toy` | Construcción por bloques tipo juguete encajando pieza a pieza | Explicar módulos armables, software por bloques |
| `white-model` | Maqueta arquitectónica blanca con proyección mapeada de datos y luz | Urbanismo, exposiciones, visión estratégica |

*(Apóyate también en `vector-and-3d-explainers.md` y `title-sequence-3d.md` de `.agents/skills/visual-styles-hyperframes/references/`.)*

---

## 4. Reglas Visuales y Técnicas Específicas

1. **Three.js determinista (contrato estricto):**
   - Importa Three.js local desde `.agents/kit/node_modules/three/` (copiado a `assets/vendor/three/`).
   - **Prohibido** `requestAnimationFrame` o `THREE.Clock`. Conecta el render a `state.t` dentro de la timeline GSAP (`onUpdate: () => renderSceneAt(state.t)`) y usa `FX.rand(seed)` para partículas o nubes de puntos.
2. **Textos y Callouts en DOM/SVG (nunca dentro de texturas WebGL):** Dibuja todas las etiquetas, números, líneas guía (*leader lines*) y subtítulos en una capa DOM/SVG superpuesta con nitidez total, respetando `900×1400`.
3. **Veracidad de cifras:** Todo número en `dataviz`, `data-physical` o `map-explainer` sale de `contexto-autonomek.md` (si es comercial) o de `fuentes.md` (si es dato externo). Nunca inventes porcentajes ni coordenadas ficticias presentadas como reales.

---

## 5. Contrato de Ejecución (100% HyperFrames)

- Lee **completo** `.agents/kit/lemo-styles/styles/<slug>/STYLE.md` y aplica [puente-lemo-hyperframes.md](file:///d:/Jhongo/COSAS%20DE%20GCRISK/Proyectos/VDO/.agents/skills/videos-explicativos/references/puente-lemo-hyperframes.md).
- Entrega en `1080×1920`, `60 fps`, con `voz.py` (ElevenLabs), `mezcla.py` (`−14 LUFS`, `musica_db <= -21`) y QA gate completo (`check`, `snapshot` gancho/review inspeccionados, `render`, `look.py`, `audio`).
