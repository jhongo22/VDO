---
name: assembly-line-diagram
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) estilo diagrama de línea de ensamblaje o fábrica esquemática en movimiento sobre HyperFrames + ElevenLabs. Úsala con /assembly-line-diagram o vía /videos-explicativos /assembly-line-diagram. Ideal para explicar flujos de trabajo, cadenas operativas, cuellos de botella, procesos de negocio y biología/logística paso a paso.
---

# Estilo `/assembly-line-diagram` · Línea de Ensamblaje y Flujos Operativos

Explica procesos paso a paso convirtiéndolos en una **planta esquemática en movimiento**: una unidad concreta entra por un extremo, atraviesa estaciones físicas conectadas y sale transformada al final.

---

## 1. Esencia Visual y Qué NO Es

- **Sí es:** un circuito continuo con **3 a 5 estaciones físicas claras** (recepción, clasificación, validación, transformación, despacho) unidas por bandas transportadoras, ductos o rieles donde viajan piezas concretas.
- **NO es:** cuatro cajitas estáticas unidas por flechas muertas que solo cambian de opacidad cuando habla el narrador.
- **Regla anti-`n8n` en Autonomek:** en piezas comerciales de Autonomek está **prohibido** etiquetar estaciones o subtítulos con `n8n`; usa nombres claros como `"Motor de Integración"`, `"Automatización"` o `"Conexión Directa"`.

---

## 2. Dirección de Arte en `9:16` (`1080×1920`, `60 fps`)

- **Composición vertical en zig-zag (`S-curve`):** en lugar de comprimir una línea horizontal diminuta, diseña el recorrido en vertical o serpentina descendente/ascendente ocupando el lienzo `1080×1920` con holgura.
- **Paleta clara u oscura coherente:**
  - *Comercial Autonomek:* entorno claro o industrial estresante para el cuello de botella manual → transición limpia hacia planta automatizada en `03-mineral-jade` (`#050706`, `#121b17`, `#55d099`, `#a4cebb`), usando `#ff6b6b` solo para atascos o errores.
  - *Educativo / Viral:* paleta esquemática de alto contraste (ej. fondo técnico claro con tintas funcionales por estación).
- **Etiquetas y subtítulos:** rótulos breves (`1–3` palabras) junto a cada estación y subtítulos dentro de `900×1400` (`y: 120–1600`, despejando `120 px` arriba/derecha y `320 px` abajo).

---

## 3. Motor Técnico en HyperFrames (Determinista)

- **Stack:** `SVG` modular o `Canvas 2D` sobre un lienzo espacial continuo (`#cam`) animado con GSAP `window.__timelines["escena"] = tl` y apoyado en `MotionKit` + `fx-kit.js`.
- **Unidades y partículas:** usa `FX.rand(seed)` para flujos, chispas de error o vapor; **prohibido** `Math.random()`, `Date.now()`, `requestAnimationFrame` libre o CSS `@keyframes` sueltos. Protege `#root` contra parpadeos blancos (`motion-doctrine`).

---

## 4. Cámara, Ritmo y Firmas de Movimiento

- **Frame 0:** la banda o ducto ya está operando en el conflicto inicial (ej. cajas/pedidos atascados en la estación manual) — cero pantallas en negro.
- **Cámara viajera (*tracking shot*):** `#cam` acompaña a una **unidad protagonista** (un pedido, un mensaje de WhatsApp, un comprobante o una materia prima) estación por estación mientras se transforma.
- **Signature move:** contraste directo entre **cuello de botella** (acumulación, temblor, luz roja) y **flujo continuo sincronizado**, cerrando con un *pull-out* panorámico que revela toda la línea trabajando a la vez sin intervención manual.
- **Ritmo (`<= 1.2 s` sin vida):** cada estación ejecuta una acción física clara en la palabra ancla correspondiente (`assets/voz/timeline.json`).

---

## 5. Voz Oficial, Foley y Audio

- **Voz oficial (ElevenLabs vía `.agents/skills/videos-explicativos-claude/scripts/voz.py`):** usa `antonio` (principal, plan pago/`--alinear`) o `liam` (dinámico / API gratis); alternativa `martin`.
- **Mezcla y foley:** procesa con `.agents/skills/videos-explicativos-claude/scripts/mezcla.py` (`−14 LUFS`, `musica_db <= -21`). Sincroniza sellos neumáticos, zumbido suave de banda, clics de clasificación y alertas de atasco exactamente con el cuadro de impacto.

---

## 6. Flujo y Puerta de Calidad

1. Si falta guion, usa `.agents/skills/copy-reels/SKILL.md`.
2. Si es comercial Autonomek: usa datos verificados de `contexto-autonomek.md`, cero `n8n` y cierra con isotipo oficial Keystone `A` (`branding/03-mineral-jade/`). Si es viral/educativo: omite marca y CTA comercial.
3. Crea proyecto aislado en `contenido reels/<AAAA-MM-DD>-<slug>/` y corre el gate completo:
   ```powershell
   npx hyperframes check "<proyecto>" --json
   npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"
   npx hyperframes snapshot "<proyecto>" --review --output "<proyecto>/resultados/review"
   npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video-final.mp4"
   python ".agents/skills/motion-director/scripts/look.py" "<proyecto>/resultados/video-final.mp4" --out "<proyecto>/resultados/look" --expect <segundos> --expect-audio
   npx hyperframes audio "<proyecto>/resultados/video-final.mp4" --json
   ```
4. Inspecciona visualmente ambos *contact sheets* con `read_file` y registra en `contenido reels/.style-history.jsonl`.
