# SPEC · 2026-12-18-whatsapp-bot-natural

## Dirección Creativa y Mundo (`comic-halftone` -> Autonomek Jade)
- **Estructura:** `sketch` / `problem-solution` (`0–9.6s` dolor del dueño + Bot 1-2-3 -> `9.6–22.2s` giro 4 horas esperando precio -> `22.2–34.9s` solución Agente Natural + humano -> `34.9–40.878s` CTA `Comenta NATURAL`).
- **Arte y paleta:**
  - Escenas 1–2 (`retro-faded` / `comic-halftone`): papel periódico cálido `#F6EFE0` / `#E9DFC9`, tinta cómic `#1D252C` (nunca `#000000` puro), acero frío robot `#5B7C99`, coral alerta `#E76F51`, mostaza `#E9C46A`, WhatsApp oficial `#25D366`.
  - Escenas 3–4 (Autonomek Mineral Jade): `#050706`, `#0B100E`, `#121B17`, Mineral Sage `#A4CEBB`, Deep Forest Jade `#2C7052`, Vibrant Jade `#55D099`, manteniendo trazos gruesos de viñeta cómic e impresiones halftone para continuidad de lenguaje.
- **Tipografía (máx. 2 familias locales en `assets/fonts/`):**
  - Display / onomatopeyas / titulares: `'Inter Tight'` (`800` / `700`) y `'Inter'` (`500`–`700`).
  - Etiquetas / telemetría / botones de teclado: `'JetBrains Mono'` (`500`).
- **Elenco SVG (rigs articulados nuevos desde cero):**
  1. **Don Arturo** (dueño): cuerpo compacto cuadrado-redondeado, delantal crema/mostaza, gorra de visera corta, bigote expresivo y ojos con párpados independientes.
  2. **Bot 1-2-3** (villano mecánico): máquina expendedora metálica con antena rota, pantalla CRT azul hielo y botones gigantes `1`, `2`, `3` que escupen tickets inútiles.
  3. **Valeria** (clienta): chaqueta mostaza/terracota, coleta dinámica, sosteniendo móvil con nota de voz verde WhatsApp y mirando el reloj gigante de 4 horas.
  4. **Núcleo Natural Autonomek + Sofía** (asesora humana): avatar Keystone oficial con ondas sonoras que pasa físicamente un relevo luminoso a Sofía (auricular de atención humana).
- **Regla anti-PowerPoint / BANNED:**
  - PROHIBIDO: fondo negro o navy plano sin textura/trama halftone, 4 cajitas estáticas en grilla, cartas flotando con bounce en loop infinito, logos redibujados de WhatsApp o Autonomek (se usan `assets/logos/logo.svg` y `assets/marca/*.png`), `n8n` en textos/pantalla, mojibake UTF-8, subtítulos fuera de `bottom: 345px` / `900x1400`.
- **Plan de cortes (`60 fps`, `ledger.json`):**
  1. `s1→s2` en `t = 9.60s`: `cut-the-curve LEFT` (`axis: "x", dir: -1`, internal `#s1-world` & `#s2-world` motion).
  2. `s2→s3` en `t = 22.20s`: `cut-the-curve LEFT` (`axis: "x", dir: -1`, whip cromático hacia Mineral Jade).
  3. `s3→s4` en `t = 34.90s`: `inverse zoom-through` (`axis: "z", dir: -1`, empuje hacia atrás para aterrizar la tarjeta de audio real + botón `Comenta NATURAL`).
