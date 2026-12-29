---
name: pen-plotter
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) estilo dibujo mecánico con trazador de plumilla (pen-plotter) sobre HyperFrames + ElevenLabs. Úsala con /pen-plotter o vía /videos-explicativos /pen-plotter. Ideal para mapas topográficos, gráficas elegantes, geometría generativa y trazos lineales sobre papel real.
---

# Estilo `/pen-plotter` · Trazador Mecánico y Tinta sobre Papel

Construye cada escena como si un **brazo mecánico con estilógrafos reales** estuviera dibujando el relato línea a línea sobre papel técnico, usando únicamente trazos puros y achurados.

---

## 1. Esencia Visual y Qué NO Es

- **Sí es:** trazado progresivo por pasadas de tinta (contornos, curvas de nivel, cuadrículas de coordenadas y sombreado por achurado paralelo o cruzado), opcionalmente con una plumilla o cabezal moviéndose exactamente sobre la punta activa del trazo.
- **NO es:** degradados digitales suaves, rellenos plásticos con *drop shadow*, tarjetas glassmorphism ni iconos prediseñados que aparecen con *fade-in*.

---

## 2. Dirección de Arte en `9:16` (`1080×1920`, `60 fps`)

- **Papel y luz:** hoja clara de papel algodón o dibujo técnico iluminada suavemente (textura de fibra pre-horneada de forma determinista una sola vez), o lámina oscura nocturna (`03-mineral-jade`) con tinta metálica clara y jade si la pieza es comercial de Autonomek.
- **Paleta de `2 a 4` bolígrafos reales:** define colores concretos de tinta (ej. tinta negra base, azul técnico, rojo bermellón para anomalías/alertas o verde esmeralda para métricas clave). Cada cambio de color se siente como un cambio real de plumilla.
- **Tipografía y subtítulos:** rótulos técnicos estilo coordenada/anotación al margen y subtítulos limpios integrados a la estética impresa dentro de la caja segura `900×1400` (`y: 120–1600`, despejando `120 px` arriba/derecha y `320 px` abajo).

---

## 3. Motor Técnico en HyperFrames (Determinista)

- **Stack:** `SVG` vectorizado con animación por `stroke-dashoffset` y `getPointAtLength()` (para acoplar el cabezal/plumilla al extremo vivo del trazo) o `Canvas 2D` incremental controlado por GSAP `window.__timelines["escena"] = tl`.
- **Rendimiento y determinismo:** pre-genera el grano del papel en un `<canvas>` offscreen usando `FX.rand(seed)` o `mulberry32(seed)`; nunca uses `Math.random()`, `Date.now()`, `requestAnimationFrame` libre ni `@keyframes` CSS. Protege `#root` contra parpadeos blancos entre cortes (`motion-doctrine`).

---

## 4. Cámara, Ritmo y Firmas de Movimiento

- **Frame 0:** la primera pasada de tinta ya está trazando el gancho visual sobre el papel en primer plano (nunca una hoja vacía esperando a la voz).
- **Signature move:** seguimiento cercano (*macro tracking*) siguiendo la punta del estilógrafo mientras dibuja el detalle, seguido de un *pull-out* panorámico al final que revela toda la lámina o mapa completo con su cifra protagonista escrita al cierre.
- **Ritmo (`<= 1.2 s` sin vida):** alterna pasadas de tinta por capas y saltos secos de plumilla cada `2–4 s`. Cero rebote en números y coordenadas.

---

## 5. Voz Oficial, Foley y Audio

- **Voz oficial (ElevenLabs vía `.agents/skills/videos-explicativos-claude/scripts/voz.py`):** usa `antonio` (principal) o `martin` con plan pago/`--alinear`; `liam` si necesitas API gratuita.
- **Mezcla y foley:** usa `.agents/skills/videos-explicativos-claude/scripts/mezcla.py` (`−14 LUFS`, `musica_db <= -21`). El foley ideal incluye roce fino de plumilla sobre papel, clics mecánicos cortos al cambiar de tinta y un *whoosh* sutil en el alejamiento final (si hace falta foley específico, sintetízalo determinista en `assets/sfx/`).

---

## 6. Flujo y Puerta de Calidad

1. Si falta guion, redacta con `.agents/skills/copy-reels/SKILL.md`. Si dibujas mapas, elevaciones o estadísticas reales, documenta cada fuente en `fuentes.md`.
2. En piezas comerciales de Autonomek: cero `n8n` en textos o diagramas y cierre con isotipo Keystone `A` (`branding/03-mineral-jade/`). En piezas educativas/virales: sin marca ni CTA comercial.
3. Trabaja en `contenido reels/<AAAA-MM-DD>-<slug>/` y ejecuta la puerta de calidad obligatoria:
   ```powershell
   npx hyperframes check "<proyecto>" --json
   npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"
   npx hyperframes snapshot "<proyecto>" --review --output "<proyecto>/resultados/review"
   npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video-final.mp4"
   python ".agents/skills/motion-director/scripts/look.py" "<proyecto>/resultados/video-final.mp4" --out "<proyecto>/resultados/look" --expect <segundos> --expect-audio
   npx hyperframes audio "<proyecto>/resultados/video-final.mp4" --json
   ```
4. Revisa visualmente ambos *contact sheets* con `read_file` y registra en `contenido reels/.style-history.jsonl`.
