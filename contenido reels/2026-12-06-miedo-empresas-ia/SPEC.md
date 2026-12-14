# SPEC — El Monstruo de la Sombra (¿Por qué las empresas temen implementar IA?)

```text
GOAL:    Explicar por qué las empresas no le tienen fe o temen implementar IA en su operación y procesos:
         no es miedo a la tecnología, sino (1) un bot genérico previo que rompió la confianza,
         (2) procesos sueltos que la máquina solo acelera y (3) temor a entregar el timón a una caja negra sin reglas claras.
OUTPUT:  HyperFrames, 1080 × 1920 (9:16 vertical), 30 fps, 48.27 s (1448 frames)
         Archivo local: renders/cartoon-miedo-ia-empresas.mp4
         Archivo final colección: ../../videos/cartoon-miedo-ia-empresas.mp4
```

## 1. Dirección creativa y ajuste por tema
- **Estructura (`structure`):** `myth-vs-fact` (Mito gigante en el telón → rasgado físico del telón → 3 frenos reales → verdad/moraleja).
- **Estilo (`art`):** `shadow-puppet` (Teatro de sombras de papel artesanal con marionetas articuladas por pasadores de latón, ojos recortados luminosos y pantalla translúcida retroiluminada).
- **Cámara (`camera`):** `side-scroll` (capas de paralaje `far 0.3x`, `mid 0.6x`, `world 1.0x`, `fg 1.35x`).
- **Transición firma (`transition`):** `paper-tear` (usada en el gran quiebre Escena 1 → 2 y en la entrada Escena 3 → 4), combinada con `side-scroll` (2 → 3) y `color-flood` (4 → 5).
- **Paleta (`palette`):** `dusk-cool` evolucionando a amanecer cálido ámbar en la moraleja.
  - Marco nocturno / fondo teatral: `#141B3A`
  - Papel retroiluminado (gradiente): `#2E3A87` → `#4B4E9E`
  - Luz cálida de farol / acento clave: `#FFB86B` y núcleo `#FFE4B5`
  - Tinta de silueta terciopelo (nunca `#000000`): `#0D1228`
  - Pasadores / varillas de latón: `#E8A44C`
  - Reglas claras / flujo ordenado (teal): `#3BB3A8`
  - Alerta / chispa / grieta de confianza: `#E85D5A`
  - Tipografía crema cálida (contraste > 10:1 sobre `#141B3A`/`#0D1228`): `#FFF6E8`
- **Tipografía (fuentes integradas de HyperFrames):**
  - Titulares y carteles teatrales: `League Gothic` (76–144 px, mayúsculas, tracking `-0.01em`, aterrizaje firme `expo.out` sin rebote).
  - Subtítulos y etiquetas legibles: `Nunito` (800/700, ≥ 48 px, máximo 5–6 palabras por línea).
- **Textura:** Filtro SVG estático y determinista (`feTurbulence` `seed="7"` + `feColorMatrix`) aplicado solo sobre una capa sutil de grano de papel en la pantalla de sombras, sin filtros pesados por elemento.
- **Swap justificado por tema:** `narrator` rodó `curious-kid`, pero se cambió a `warm-storyteller` con la voz real **Liam** de ElevenLabs (`TX3LPaxmHKxFdv7VOQHJ`, modelo `eleven_multilingual_v2`, `speed: 1.06`) para hablarle con calidez, claridad y credibilidad a dueños de empresa y gerentes de operaciones.
- **Zonas seguras 9:16:** Todo texto legible dentro de `x: 100..880 px` y `y: 280..1248 px`. Los subtítulos karaoke van fijos en `y: 1125..1240 px`, libres del carril derecho y barra inferior de Reels/Shorts/TikTok.

## 2. Hoja de elenco (SVG Rigs articulados)
1. **Don Álvaro (`<scene>-alvaro`):** Silueta en `#0D1228` con sombrero fedora inclinado, hombros cuadrados, llavero de latón `#E8A44C` en el cinturón, articulaciones de brazo/cabeza con remaches de latón visibles, varillas de títere descendiendo al borde inferior, ojos recortados luminosos (`#FFE4B5` / `#FFB86B`) con párpados `.lid` independientes y parpadeo determinista (`mulberry32`).
   - En S1: abrazado a su caja fuerte con candado pesado.
   - En S2: reacciona con susto cuando el títere `"BOT"` rompe el sello `CONFIANZA`.
   - En S3: atrapado entre hilos de marioneta enredados que unen dos cabezas silueteadas.
   - En S4: abre las compuertas de latón de la caja negra y toma el timón dorado.
   - En S5: de pie firme sobre la cresta iluminada por el amanecer ámbar.
2. **La Sombra / Linterna-Brújula (`<scene>-sombra` / `<scene>-linterna`):**
   - En S1 (el mito): monstruo gigante de 8 brazos proyectado en el telón con ojos rojos `#E85D5A` y engranajes rotos flotando.
   - En S2–S5 (la verdad detrás del telón): pequeña linterna-brújula de latón sobre ruedas con haz de luz cónico `#FFB86B` que en S2-S3 desordena cuando no tiene guía y en S4-S5 ilumina un carril recto y claro.

## 3. Lista de planos (sincronizada a `voice_timing.json`)
- **`s1-mito` (`0.000s` → `8.740s`, dur `8.74s`):**
  - `0.000s` (Frame 0 gancho inmediato, sin fade desde negro): Monstruo de sombra de 8 brazos cerniéndose sobre Don Álvaro abrazado a la caja fuerte con candado pesado; titular grande `NO ES MIEDO A LA` *`IA`* (`y: 295..475px`, `IA` en `#FFB86B`). SFX `impact-bass.mp3` en `0.02s`.
  - `< 0.50s`: Tentáculos se expanden, farol oscila y la caja fuerte vibra (`l01`: *"No le temen a la inteligencia artificial."* `0.200s–2.223s`).
  - `< 2.00s`: Golpe seco del candado y destello del farol (`1.35s`).
  - `3.520s` (palabra `"monstruo"`): El monstruo alarga sus garras superiores sobre la pantalla.
  - `5.863s` (palabra `"frena"`): Cae un perno de freno de latón sobre la palanca (`click.mp3` en `5.89s`).
- **`s2-rasgado` (`8.540s` → `18.420s`, dur `9.88s`, local `0..9.88s`):**
  - `8.540s` (`local 0.00s`): Se proyecta el telón congelado de la escena anterior con una grieta luminosa ámbar por el centro.
  - `9.060s` (`local 0.52s`, palabra `"rasgas"`): **Transición firma `paper-tear`** (`paper-rip.mp3` en `9.08s`) — las dos mitades rasgadas del telón rotan y caen por gravedad (`power2.in`) revelando la pequeña **Linterna-Brújula** tras el escenario.
  - `11.973s` (`local 3.43s`, `"Primero:"`): Entra cartel `1 · UN MAL INTENTO` (`expo.out`, quieto). Aparece el títere de cartón torpe `"BOT"` con letrero `MAGIA`.
  - `15.472s` (`local 6.93s`, `"falló"`): El títere `"BOT"` chisporrotea y falla (`glitch.mp3` en `15.50s`).
  - `16.979s` (`local 8.44s`, `"rompió"`): El sello de lacre brillante `CONFIANZA` se parte en dos (`E85D5A`).
- **`s3-caos` (`18.220s` → `26.640s`, dur `8.42s`, local `0..8.42s`):**
  - `18.220s` (`local 0.00s`): Entrada por **`side-scroll`** de 4 capas de paralaje (`far 0.3x`, `mid 0.6x`, `world 1.0x`, `fg 1.35x` vigas oscuras de madera cruzando el lente; `whoosh.mp3` en `18.24s`).
  - `18.397s` (`local 0.18s`, `"Segundo:"`): Cartel `2 · PROCESOS SUELTOS`.
  - `21.381s` (`local 3.16s`, `"cabeza"`): Dos grandes cabezas silueteadas enfrentadas con notas sueltas volando entre hilos enredados que rodean a Don Álvaro.
  - `25.741s` (`local 7.52s`, `"acelera."`): La Linterna-Brújula cruza rápido (`glitch.mp3` en `25.76s`) y el enredo de hilos y cajas chuecas gira más veloz.
- **`s4-control` (`26.440s` → `34.260s`, dur `7.82s`, local `0..7.82s`):**
  - `26.440s` (`local 0.00s`): Segunda **`paper-tear`** (`paper-rip.mp3` en `26.46s`) despega la escena anterior revelando un cubo oscuro vibrante.
  - `26.620s` (`local 0.18s`, `"Tercero:"`): Cartel `3 · SIN CONTROL`.
  - `29.523s` (`local 3.08s`, `"caja"`): Sello `CAJA NEGRA` sobre el cubo cerrado.
  - `30.548s` (`local 4.11s`, `"reglas"` / `"claras"`): Compuertas de latón se abren (`click.mp3` en `30.58s`) mostrando rieles ordenados en teal `#3BB3A8` y bloques etiquetados `REGLAS CLARAS`.
  - `33.521s` (`local 7.08s`, `"timón."`): Don Álvaro toma con firmeza el timón de latón dorado mientras la Linterna-Brújula se acopla iluminando el camino recto.
- **`s5-moral` (`34.060s` → `48.270s`, dur `14.21s`, local `0..14.21s`):**
  - `34.060s` (`local 0.00s`): **`color-flood`** expansión radial ámbar cálido desde el farol (`chime.mp3` en `34.10s`).
  - `34.237s` (`local 0.18s`): Don Álvaro firme sobre la cresta del teatro proyectando una sombra ordenada junto a la Linterna-Brújula sobre un sendero teal recto.
  - `37.675s` (`local 3.62s`, `"multiplica"`): Titular inmóvil `MULTIPLICA TU ORDEN` (`expo.out`).
  - `39.804s` (`local 5.74s`, `"Eso no pasa con los agentes de Autonomek."`): Titular `CON LOS AGENTES DE AUTONOMEK · CONECTADOS Y PARAMETRIZADOS` con línea luminosa teal conectando 3 nodos ordenados (`click.mp3` en `39.92s`).
  - `42.469s` (`local 8.41s`, `"conectados"`): Cápsula `PARA TU NEGOCIO REAL`.
  - `46.240s` (`local 12.18s`, tras cerrar subtítulo `c51` en `46.165s`): Entra el lockup oficial `assets/brand/lockup-horizontal-white.svg` + `autonomek.com` bajo la línea de piso (`y: 1155px`, `chime.mp3` en `46.27s`), quieto hasta `48.270s`.

## 4. Audio y mezcla
- **Voz:** 14 archivos WAV 48 kHz normalizados a `-16 LUFS` (`data-volume="1"`).
- **BGM:** `assets/bgm/bgm-theater.mp3` (`data-volume="0.34"`, `data-fade-out="1.2"`, automatización ducking a `0.35` bajo voz y `1.0` en pausas/cierre).
- **SFX:** `data-volume="0.34..0.44"`, pico ubicado ~1 frame (`0.02–0.03s`) después de cada impacto visual.

## 5. BANNED (Prohibido por defecto)
- Estilo `bold-outline` usado en los 4 videos anteriores.
- Tinta `#000000` pura, tarjetas flotantes sobre vacío oscuro, oficinas con escritorios/laptops, robots amigables cliché.
- Easing `elastic`/`back` o rebotes en textos, títulos o números.
- Fade desde negro en el fotograma 0 o fotogramas vacíos entre escenas.
- `Math.random()` sin semilla, `repeat: -1`, `Date.now()`, `tl.from()` dentro de sub-composiciones, CSS `transform` sobre elementos animados con GSAP.
