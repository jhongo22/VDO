---
name: hardcore-info
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) estilo ilustración técnica de corte en sección (line-art cutaway) sobre HyperFrames + ElevenLabs. Úsala con /hardcore-info o vía /videos-explicativos /hardcore-info. Ideal para explicar cómo funciona algo por dentro (motores, tuberías, antenas, hardware, sistemas) con rigor de lámina de ingeniería.
---

# Estilo `/hardcore-info` · Corte Técnico en Sección (*Line-Art Cutaway*)

Muestra el interior real de un objeto, máquina o infraestructura mediante **planos de corte limpios, jerarquía estricta de grosores de línea y achurado técnico**, como una enciclopedia de ingeniería viva.

---

## 1. Esencia Visual y Qué NO Es

- **Sí es:** dibujos ortográficos o isométricos de alta precisión donde una carcasa se secciona para revelar conductos, cámaras, cables o componentes reales etiquetados con cotas limpias.
- **NO es:** gráficos de burbujas flotantes, dibujos infantiles sin escala ni tarjetas oscuras de SaaS con texto pegado encima.

---

## 2. Dirección de Arte en `9:16` (`1080×1920`, `60 fps`)

- **Lámina técnica y contraste:** fondo de papel técnico marfil/gris suave (con textura ligera determinista) y tinta oscura de alto contraste, o variante nocturna de plano técnico sobre `03-mineral-jade` cuando sea comercial Autonomek.
- **Jerarquía estricta de 3 grosores de trazo:**
  1. **Contorno exterior dominante** (ej. `3–4 px`) que separa la silueta del fondo.
  2. **Línea de corte / plano seccionado** (`2–2.5 px`) con achurado diagonal limpio en el espesor del corte.
  3. **Detalle interior y guías** (`0.8–1.2 px`) en grafito más suave para no saturar la lectura.
- **Un único color de acento:** reserva un solo tono vivo para señalar el fluido, señal eléctrica o zona fallida que explica el problema.
- **Subtítulos y cotas:** dentro de la zona segura `900×1400` (`y: 120–1600`, despejando `120 px` arriba/derecha y `320 px` abajo), con tipografía técnica nítida y líneas guía ortogonales (nunca textos amontonados).

---

## 3. Motor Técnico en HyperFrames (Determinista)

- **Stack:** **SVG técnico de precisión** (usando `<clipPath>`, `<mask>`, `stroke-dashoffset` y patrones `<pattern>` de achurado) o **Three.js con pase de aristas / contorno** conectado a `state.t` dentro de GSAP `window.__timelines["escena"]`.
- **Invariantes técnicos:** cero `Math.random()`, cero `Date.now()`, cero `requestAnimationFrame` libre ni `@keyframes` CSS; usa `FX.rand(seed)` y protege `#root` contra parpadeos blancos entre escenas (`motion-doctrine`).

---

## 4. Cámara, Ritmo y Firmas de Movimiento

- **Frame 0:** el objeto entero ya aparece encuadrado en vertical con la línea de corte empezando a abrirse (cero fade desde negro).
- **Signature move:** plano de corte deslizante que secciona en vivo la cubierta exterior, seguido de un *zoom-in* macro (`MotionKit` / `#cam`) al mecanismo interno justo en la palabra clave del guion.
- **Vida continua (`<= 1.2 s`):** flujos internos (partículas deterministas de agua, calor, corriente o datos) recorriendo el corte mientras entran las cotas sin rebote en números ni textos.

---

## 5. Voz Oficial, Foley y Audio

- **Voz oficial (ElevenLabs vía `.agents/skills/videos-explicativos-claude/scripts/voz.py`):** usa `antonio` (principal) o `martin` con plan pago/`--alinear`; `liam` si necesitas API gratuita.
- **Mezcla y foley:** procesa con `.agents/skills/videos-explicativos-claude/scripts/mezcla.py` (`−14 LUFS`, `musica_db <= -21`). Usa sonidos secos y precisos: corte limpio al abrir la sección, clics técnicos en cada cota y zumbido o pulso suave en el flujo interior.

---

## 6. Flujo y Puerta de Calidad

1. Si falta guion, redacta con `.agents/skills/copy-reels/SKILL.md`. Verifica cualquier dato técnico en `fuentes.md` o `contexto-autonomek.md` (cero invención de especificaciones).
2. En piezas comerciales de Autonomek: cero `n8n` en pantalla o voz y cierra con isotipo Keystone `A` (`branding/03-mineral-jade/`). En piezas educativas/virales: omite marca y CTA comercial.
3. Crea proyecto nuevo en `contenido reels/<AAAA-MM-DD>-<slug>/` y pasa la puerta de calidad obligatoria:
   ```powershell
   npx hyperframes check "<proyecto>" --json
   npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"
   npx hyperframes snapshot "<proyecto>" --review --output "<proyecto>/resultados/review"
   npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video-final.mp4"
   python ".agents/skills/motion-director/scripts/look.py" "<proyecto>/resultados/video-final.mp4" --out "<proyecto>/resultados/look" --expect <segundos> --expect-audio
   npx hyperframes audio "<proyecto>/resultados/video-final.mp4" --json
   ```
4. Revisa visualmente ambos *contact sheets* con `read_file` y registra el resultado en `contenido reels/.style-history.jsonl`.
