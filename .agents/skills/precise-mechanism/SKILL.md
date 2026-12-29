---
name: precise-mechanism
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) estilo mecanismo codificado por color (color-coded mechanism) sobre HyperFrames + ElevenLabs. Úsala con /precise-mechanism o vía /videos-explicativos /precise-mechanism. Ideal para explicar sistemas donde cada subsistema tiene un rol lógico distinto, relaciones causa-efecto y qué pasa cuando falla una pieza.
---

# Estilo `/precise-mechanism` · Mecanismos Codificados por Color

Convierte sistemas complejos (mecánicos, biológicos, financieros o flujos operativos) en **diagramas vivos donde el color explica la función**, aislando cada subsistema uno por uno hasta mostrar el conjunto operando en sincronía.

---

## 1. Esencia Visual y Qué NO Es

- **Sí es:** un sistema descompuesto en **3 a 4 subsistemas funcionales**, donde el chasis o estructura de soporte permanece en gris neutro y cada subsistema se ilumina con **un color lógico único** en el instante en que actúa.
- **NO es:** un arcoíris decorativo sin significado ni una lista de tarjetas que solo cambian de borde al iluminarse.

---

## 2. Dirección de Arte en `9:16` (`1080×1920`, `60 fps`)

- **Lógica de color funcional:** asigna máximo **3 o 4 colores activos** más neutro base (gris técnico y tinta oscura o fondo `03-mineral-jade` en comercial Autonomek). Cada tono significa algo fijo durante todo el video: ej. entrada/energía, transmisión/proceso, regulación/control, y fallo/fricción cuando se rompe el equilibrio.
- **Claridad geométrica:** formas limpias (engranajes, válvulas, levas, tuberías, nodos acoplados) sin brillos excesivos que tapen las uniones mecánicas.
- **Leyenda y subtítulos:** coloca una micro-leyenda discreta o etiquetas acopladas cerca de cada subsistema y mantén los subtítulos dentro de la caja segura `900×1400` (`y: 120–1600`, despejando `120 px` arriba/derecha y `320 px` abajo).

---

## 3. Motor Técnico en HyperFrames (Determinista)

- **Stack:** `SVG` geométrico de precisión (o `Canvas 2D` / `Three.js`) controlado por una única función del tiempo dentro de GSAP `window.__timelines["escena"] = tl`.
- **Cinemática acoplada matemáticamente:** si la pieza A gira `θ` y engrana con B de radio distinto, calcula siempre la relación exacta (`-θ * (rA / rB)`), evitando giros arbitrarios que patinan visualmente.
- **Determinismo:** `FX.rand(seed)` para vibraciones o chispas; prohibido `Math.random()`, `Date.now()`, `requestAnimationFrame` libre o `@keyframes` CSS. Protege `#root` contra parpadeos blancos entre escenas (`motion-doctrine`).

---

## 4. Cámara, Ritmo y Firmas de Movimiento

- **Frame 0:** el mecanismo completo ya está en pantalla y en movimiento inicial, con una pieza clave resaltada por color.
- **Coreografía en 3 actos (`2–4 s` por cambio):**
  1. **Aislamiento por color:** empieza casi monocromo y tiñe un subsistema a la vez al nombrarlo en la voz.
  2. **Prueba de fallo (*signature move*):** retira o bloquea una pieza (en *slow-motion* dramático o disparo rápido con `FX.cameraPunch`) para demostrar visualmente por qué colapsa el resto.
  3. **Equilibrio restaurado:** reconecta el regulador y abre plano general en sincronía total.
- **Cero rebote en números/etiquetas:** las cifras y porcentajes entran firmes (`power4.out` / `expo.out`).

---

## 5. Voz Oficial, Foley y Audio

- **Voz oficial (ElevenLabs vía `.agents/skills/videos-explicativos-claude/scripts/voz.py`):** usa `antonio` (principal) o `martin` con plan pago/`--alinear`; `liam` si necesitas API gratuita.
- **Mezcla y foley:** procesa con `.agents/skills/videos-explicativos-claude/scripts/mezcla.py` (`−14 LUFS`, `musica_db <= -21`). Usa clics rítmicos de relojería/engranajes, un corte breve de música antes de mostrar el fallo y un encaje limpio al recuperar el ritmo.

---

## 6. Flujo y Puerta de Calidad

1. Si falta guion, redacta con `.agents/skills/copy-reels/SKILL.md` usando enlaces causales *pero / por eso*.
2. Respeta reglas de Autonomek si es comercial (cero `n8n` en pantalla o guion, isotipo Keystone `A` desde `branding/03-mineral-jade/`) vs. modo viral/educativo (sin logo ni CTA comercial).
3. Trabaja en `contenido reels/<AAAA-MM-DD>-<slug>/` y ejecuta el gate obligatorio:
   ```powershell
   npx hyperframes check "<proyecto>" --json
   npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"
   npx hyperframes snapshot "<proyecto>" --review --output "<proyecto>/resultados/review"
   npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video-final.mp4"
   python ".agents/skills/motion-director/scripts/look.py" "<proyecto>/resultados/video-final.mp4" --out "<proyecto>/resultados/look" --expect <segundos> --expect-audio
   npx hyperframes audio "<proyecto>/resultados/video-final.mp4" --json
   ```
4. Inspecciona los *contact sheets* con `read_file` y registra en `contenido reels/.style-history.jsonl`.
