---
name: tilt-shift
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) estilo maqueta en miniatura con enfoque selectivo (tilt-shift) sobre HyperFrames + Three.js + ElevenLabs. Úsala con /tilt-shift o vía /videos-explicativos /tilt-shift. Ideal para contar historias de ciudad, tráfico, logística, expansión de negocios, bienes raíces o rutinas colectivas vistas como diorama vivo.
---

# Estilo `/tilt-shift` · Maqueta en Miniatura y Enfoque Selectivo

Convierte ciudades, rutas logísticas, barrios comerciales o procesos masivos en **dioramas físicos en miniatura** vistos desde lo alto, con una franja nítida que guía la mirada y bordes desenfocados con naturalidad.

---

## 1. Esencia Visual y Qué NO Es

- **Sí es:** vistas elevadas en ángulo picado (`45–60°`) o cenital con lente teleobjetivo moderado, geometría estilizada tipo maqueta (edificios, vehículos, calles, árboles, figuras pequeñas), sombras solares marcadas y desenfoque óptico selectivo arriba y abajo.
- **NO es:** tomas a ras de suelo sin profundidad ni gráficos 2D planos disfrazados de mapa.

---

## 2. Dirección de Arte en `9:16` (`1080×1920`, `60 fps`)

- **Ventaja natural en `9:16`:** la franja de **enfoque nítido** vive exactamente en la banda media (`y: 450–1250`), mientras las zonas superior e inferior quedan suavemente desenfocadas; eso encaja de forma orgánica con la zona segura universal `900×1400` (`y: 120–1600`).
- **Luz y color:** iluminación solar direccional con sombras proyectadas nítidas y contraste vivo de maqueta artesanal (o variante nocturna con focos cálidos y acento jade `#55d099` cuando sea un relato comercial de Autonomek sobre negocios locales/logística).
- **Subtítulos y etiquetas nítidos:** renderiza siempre los subtítulos, pines y cifras en una capa **DOM/SVG por encima del desenfoque** para que jamás pierdan nitidez.

---

## 3. Motor Técnico en HyperFrames (Determinista)

- **Stack:** **Three.js offline** (`.agents/kit/node_modules/three/` copiado a `assets/vendor/three/`) con shader/postproceso de banda de enfoque o capas deterministas + capa DOM/SVG superior.
- **Contrato GSAP obligatorio:** conecta toda la animación (tráfico, desplazamiento de cámara, rotación de sol o foco) a `state.t` dentro de GSAP:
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
- **Determinismo:** usa `FX.rand(seed)` para distribuir vehículos, árboles o luces; cero `Math.random()`, `Date.now()`, `requestAnimationFrame` libre o `@keyframes` CSS. Protege `#root` contra flash blanco entre cortes (`motion-doctrine`).

---

## 4. Cámara, Ritmo y Firmas de Movimiento

- **Frame 0:** plano picado ya vivo con mini-vehículos o peatones moviéndose en tiempo real desde `t = 0.0 s`.
- **Ritmo *time-lapse* estilizado:** mantiene un flujo constante de actividad en miniatura mientras la cámara realiza desplazamientos suaves (*pan*, *push-in* diagonal) siguiendo a un vehículo o tienda protagonista.
- **Signature move:** transición de lente desde una vista panorámica de toda la ciudad/barrio hasta un acercamiento íntimo sobre un solo punto clave (`zoom-in` manteniendo nítido el sujeto), o contraste rápido día/noche mostrando qué negocios siguen atendiendo mientras la ciudad duerme.

---

## 5. Voz Oficial, Foley y Audio

- **Voz oficial (ElevenLabs vía `.agents/skills/videos-explicativos-claude/scripts/voz.py`):** usa `antonio` (principal) o `martin` con plan pago/`--alinear`; `liam` si necesitas API gratuita.
- **Mezcla y foley:** procesa con `.agents/skills/videos-explicativos-claude/scripts/mezcla.py` (`−14 LUFS`, `musica_db <= -21`). Acompaña con ambiente sutil de ciudad distante o tráfico rítmico, un suave cambio de tono al hacer *zoom-in* y pops limpios al aparecer marcadores sobre los edificios.

---

## 6. Flujo y Puerta de Calidad

1. Si falta guion, usa `.agents/skills/copy-reels/SKILL.md`.
2. Respeta modo **Autonomek** (cero `n8n` en textos/marcadores y cierre limpio con isotipo Keystone `A` desde `branding/03-mineral-jade/`) vs. **viral/educativo** (sin branding ni CTA comercial).
3. Trabaja en `contenido reels/<AAAA-MM-DD>-<slug>/` y ejecuta la puerta de calidad obligatoria:
   ```powershell
   npx hyperframes check "<proyecto>" --json
   npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"
   npx hyperframes snapshot "<proyecto>" --review --output "<proyecto>/resultados/review"
   npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video-final.mp4"
   python ".agents/skills/motion-director/scripts/look.py" "<proyecto>/resultados/video-final.mp4" --out "<proyecto>/resultados/look" --expect <segundos> --expect-audio
   npx hyperframes audio "<proyecto>/resultados/video-final.mp4" --json
   ```
4. Revisa visualmente los *contact sheets* con `read_file` y registra la pieza en `contenido reels/.style-history.jsonl`.
