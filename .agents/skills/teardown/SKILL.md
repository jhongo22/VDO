---
name: teardown
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) estilo despiece explosivo 3D (exploded teardown) sobre HyperFrames + Three.js + ElevenLabs. Úsala con /teardown o vía /videos-explicativos /teardown. Ideal para mostrar arquitectura de producto, hardware, software modular o cómo se compone un sistema capa por capa.
---

# Estilo `/teardown` · Despiece Explosivo 3D de Producto y Arquitectura

Abre un producto, dispositivo o arquitectura técnica en el espacio 3D para revelar **cómo encajan sus piezas reales**, separándolas con elegancia vertical y volviéndolas a ensamblar con precisión.

---

## 1. Esencia Visual y Qué NO Es

- **Sí es:** un objeto o sistema compuesto por capas físicas reales (carcasa, placa, sensores, módulos, chasis) suspendido en un estudio limpio, donde la cámara orbita suavemente mientras las piezas se separan para revelar el núcleo.
- **NO es:** cajas rectangulares flotantes de organigrama ni íconos 2D girando en falso 3D.

---

## 2. Dirección de Arte en `9:16` (`1080×1920`, `60 fps`)

- **Escenario e iluminación:** fondo de estudio continuo con profundidad sutil (grafito oscuro / `03-mineral-jade` `#050706`–`#121b17` para piezas tecnológicas de Autonomek, o gris estudio limpio para divulgación neutral). Usa iluminación de estudio de **3 puntos** (luz clave direccional, relleno suave y contraluz de contorno para perfilar biseles y materiales).
- **Jerarquía de color:** materiales sobrios (aluminio cepillado, vidrio translúcido, polímero mate) con **1 solo color de acento** para destacar el componente protagonista de cada beat.
- **Etiquetas y subtítulos en capa DOM/SVG:** dibuja cotas, *leader lines* y subtítulos siempre fuera de las texturas WebGL (superpuestos en HTML/SVG nítido) dentro de `900×1400` (`y: 120–1600`, despejando `120 px` arriba/derecha y `320 px` abajo).

---

## 3. Motor Técnico en HyperFrames (Determinista)

- **Stack:** **Three.js offline** copiado desde `.agents/kit/node_modules/three/` hacia `assets/vendor/three/` del proyecto + capa superior `DOM/SVG` para anotaciones y subtítulos.
- **Contrato GSAP obligatorio:** nunca uses `requestAnimationFrame` libre ni `THREE.Clock`. Conecta toda la escena y el movimiento de piezas al reloj determinista:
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
- **Determinismo:** usa `FX.rand(seed)` para partículas o reflejos; protege `#root` contra flash blanco entre escenas (`motion-doctrine`). Consulta también `.agents/skills/visual-styles-hyperframes/references/vector-and-3d-explainers.md` (receta Exploded 3D).

---

## 4. Cámara, Ritmo y Firmas de Movimiento

- **Frame 0:** el objeto héroe ya aparece en pantalla iniciando el primer desplazamiento de carcasa (nunca pantalla vacía ni fade lento).
- **Explosión vertical en `9:16`:** aprovecha la altura de la pantalla separando las piezas principalmente sobre el **eje Y** (o diagonal ascendente) mientras la cámara hace órbita suave y *push-in* hacia la pieza nombrada en la voz.
- **Signature move:** reensamblaje magnético sincronizado al clímax/cierre (`FX.cameraPunch` sutil o destello de encaje al cerrar).
- **Ritmo (`<= 1.2 s` sin vida):** cada capa o cota aparece anclada a su palabra en `assets/voz/timeline.json` con *pattern interrupts* cada `2–4 s`. Cero rebote en cifras técnicas.

---

## 5. Voz Oficial, Foley y Audio

- **Voz oficial (ElevenLabs vía `.agents/skills/videos-explicativos-claude/scripts/voz.py`):** usa `antonio` (principal) o `martin` con plan pago/`--alinear`; `liam` si necesitas API gratuita.
- **Mezcla y foley:** mezcla con `.agents/skills/videos-explicativos-claude/scripts/mezcla.py` (`−14 LUFS`, `musica_db <= -21`). Usa clics mecánicos limpios al desprender capas, *whoosh* suave en los *push-in* de cámara y un encaje sólido al cerrar el ensamblaje.

---

## 6. Flujo y Puerta de Calidad

1. Si falta guion, usa `.agents/skills/copy-reels/SKILL.md`. Verifica cualquier dato técnico en `contexto-autonomek.md` o `fuentes.md`.
2. En piezas comerciales de Autonomek: cero `n8n` en etiquetas/voz y cierra con isotipo oficial Keystone `A` (`branding/03-mineral-jade/`). En piezas educativas/virales: sin branding ni CTA comercial.
3. Crea proyecto aislado en `contenido reels/<AAAA-MM-DD>-<slug>/`, valida y renderiza a `60 fps`:
   ```powershell
   npx hyperframes check "<proyecto>" --json
   npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"
   npx hyperframes snapshot "<proyecto>" --review --output "<proyecto>/resultados/review"
   npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video-final.mp4"
   python ".agents/skills/motion-director/scripts/look.py" "<proyecto>/resultados/video-final.mp4" --out "<proyecto>/resultados/look" --expect <segundos> --expect-audio
   npx hyperframes audio "<proyecto>/resultados/video-final.mp4" --json
   ```
4. Inspecciona los *contact sheets* con `read_file` y registra la pieza en `contenido reels/.style-history.jsonl`.
