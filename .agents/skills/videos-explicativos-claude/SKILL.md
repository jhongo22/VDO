---
name: videos-explicativos-claude
description: "Hace vídeos explicativos verticales 100 % animados en código sobre HyperFrames (Reels, TikTok, Shorts): un tema concreto explicado de forma muy visual (cómo funciona algo por dentro, por qué pasa algo, cómo ocurrió un suceso), con dibujos que se trazan, cortes en sección, cámara que hace zoom al detalle, partículas (agua, gas, calor), voz en off de ElevenLabs (por conector MCP, API o la voz que tengas) y subtítulos palabra a palabra sincronizados con la voz. Investiga con fuentes, escribe el guion (35–50 s), genera la voz con sus tiempos, anima cada idea en la palabra exacta dentro de una composición HyperFrames, mezcla música y efectos a −14 LUFS y entrega el MP4 1080×1920 a 60 fps. Úsala cuando pidan «un vídeo explicativo», «explícame en vídeo cómo funciona X», «un vídeo animado tipo el del tren / el del sifón», «faceless explainer», «vídeo con voz de ElevenLabs y animaciones», aunque no nombren la skill. Kit de Viegas Estudio adaptado a HyperFrames."
---

# videos-explicativos-claude · vídeos explicativos animados con HyperFrames

Cada vídeo es un **proyecto HyperFrames** (`1080×1920`, `60 fps`) con `index.html` (composición raíz + audio) y
`compositions/escena.html` (un mundo dibujado en SVG controlado por `assets/motor/explica.js` mediante
`window.__timelines["escena"]` y `hf-seek`). **HyperFrames CLI** (`npx hyperframes`, skills `/hyperframes` y
`/hyperframes-cli`) se encarga de comprobar, sacar hojas de revisión, abrir la vista previa interactiva (Studio) y
renderizar el MP4 final — sin Playwright ni servidores artesanales. **Todo va anclado a las palabras de la voz**
(`X.en('sifón')`), nunca a segundos fijos: si cambias la voz, animaciones y efectos se vuelven a sincronizar solos.

`<skill>` = la carpeta de este SKILL.md. En Windows usa `python` (no `python3`). Habla claro y sin jerga: quien te lo pide puede no saber programar. Antes de cada paso, di en una frase qué vas a hacer.

> **Sinergia obligatoria con el Equipo de 8 Skills (Adiós modo diapositiva):**
> - **Dirección y puerta anti-slop (`motion-director`):** prohibido repetir un cartel blanco arriba en todas las escenas, prohibidas grillas estáticas de 4 cajitas o listas planas, y prohibido dejar `> 1.2 s` sin cambio visual o cámara viva. Audita cada MP4 final con `motion-director/scripts/look.py`.
> - **Continuidad y curvas (`motion-doctrine` + `motion-designer`):** combina `explica.js` o composiciones GSAP con `MotionKit` y **`fx-kit.js`** (`FX.burst`, `FX.shockwave`, `FX.cameraPunch`, `FX.speedLines`, `FX.squashImpact`) en palabras clave e impactos.
> - **Retención 9:16 (`short-form-retention`):** gancho visual en Frame 0 (cero fade desde negro), *pattern interrupts* irregulares cada `2–4 s` y subtítulos dentro de la zona segura (`900×1400`, nunca debajo de `y = 1600`).
> - **Bloques listos (`/hyperframes-registry`):** consulta `npx hyperframes catalog --query "<concept>" --json` antes de construir gráficos, transiciones o tarjetas desde cero.
> - **Infraestructura compartida de audio en VDO:** `scripts/voz.py`, `referencias/voces-autonomek.json`, `scripts/mezcla.py` (`-14 LUFS`) y `musica/` son la fuente oficial compartida para todo el repositorio `VDO`.

Lee una vez `referencias/requisitos.md` (lo que hace que estos vídeos funcionen, con la investigación en
`referencias/investigacion.md`), **`referencias/contexto-autonomek.md`** (todo sobre **Autonomek**: quiénes somos, los
4 pilares que ofrecemos —Agentes IA en WhatsApp 24/7, Webs Next.js + SEO/GEO, Automatización con n8n/APIs/ERP y
Software a Medida—, métricas verificadas, 15 casos en producción, metodología, garantías y CTA),
**`referencias/branding-mineral-jade.md`** (identidad oficial de Autonomek desde `branding/03-mineral-jade`: paleta
Mineral Forest & Jade, logos y reglas del isotipo Keystone `A`) y mira los ejemplos en `ejemplos/malos-olores-lavabo/`
y `ejemplos/aceite-ardiendo/` (guion, dibujo SVG y nivel de detalle).

## Contexto rápido de Autonomek (detalle completo en `referencias/contexto-autonomek.md`)
- **Qué hacemos:** ingeniería B2B de software, agentes de IA, automatización operativa y webs de alto rendimiento desde
  Medellín para Colombia, México, España, EE. UU. y mercados globales (ES/EN). Trato directo con ingenieros, sin
  plantillas lentas ni rentas mensuales por usuario.
- **Los 4 pilares que ofrecemos:**
  1. **Agentes de IA en WhatsApp 24/7** (`< 1,2 s` respuesta, RAG sin inventar precios, audios, OCR de comprobantes,
     agendamiento real y escalado a humano vía Chatwoot; hasta `+60 %` conversión lead→cita).
  2. **Sitios Web Next.js de Alto Rendimiento + SEO/GEO** (`0,6 s` carga, `98/100` SEO, `Schema.org` + `llms.txt` para
     posicionar en Google, ChatGPT y Perplexity, embudo directo a WhatsApp).
  3. **Automatización de Procesos e Integraciones** (n8n, webhooks, APIs, CRM, Google Workspace, Alegra, Siigo, DIAN/SAT;
     ahorro promedio de `+25 h/semana` sin copiar y pegar).
  4. **Software y Plataformas a Medida** (CRMs, portales, inventarios, reservas y reportes PDF en 1 clic; **100 % código
     y datos propiedad del cliente**, `$0` licencias por usuario).
- **Garantías y contacto:** diagnóstico inicial gratis, precio y alcance cerrado, entregas en 1–4 semanas, 30 días de
  garantía SLA, NDA y cero entrenamiento de IA pública con datos del cliente. Canales: `autonomek.com`,
  `autonomek.com/start`, WhatsApp `+57 301 014 7443`, `@autonomek`, `contacto@autonomek.com`.

## 0 · Comprobar el equipo (la primera vez)
1. `python <skill>/scripts/preparar.py` revisa Node.js 22+, ffmpeg/ffprobe, Chrome y Python (`numpy`/`scipy` para la
   biblioteca propia de música, Whisper opcional).
2. `npx hyperframes doctor --json` comprueba que HyperFrames CLI y su navegador están listos (si falta Chrome:
   `npx hyperframes browser ensure`).
Si falta algo, **explica qué es y pide permiso** antes de instalar (`--instalar`). Los proyectos van en
`Documentos/Videos explicativos/<AAAA-MM-DD · tema>/` (o la carpeta que pida la persona).

## 1 · Entrevista corta (un mensaje, máx. 4 preguntas, con tu recomendación)
1. **Tema** y el «por qué» que quieres que se entienda (si es sobre Autonomek, encuadra el pilar/caso real desde
   `referencias/contexto-autonomek.md`). Si es un suceso real externo, ¿qué fuente oficial hay?
2. **Voz:** ElevenLabs por **conector MCP** (recomendado) · API de ElevenLabs con tu clave · tu propia voz grabada ·
   voz de prueba del sistema (solo para montar). ¿Qué voz? (en español de España o latino).
3. **Estilo:** identidad oficial **Autonomek · `branding/03-mineral-jade`** (`#050706`, `#0b100e`, `#121b17`,
   `#a4cebb`, `#2c7052`, `#55d099`, ya aplicada por defecto en `assets/motor/explica.css` y documentada en
   `referencias/branding-mineral-jade.md`), o una paleta alternativa si el vídeo es para otro cliente.
4. **Cierre:** sin CTA (lo que mejor retiene) · CTA oficial Autonomek (`autonomek.com` / WhatsApp `+57 301 014 7443`) ·
   «Sígueme para más» · «Comenta PALABRA».

## 2 · Investigar (sin datos inventados)
Busca en la web y apunta en `fuentes.md` **una URL por cada dato** (cifra, nombre, causa). Lo que no tenga fuente no sale.
Para vídeos de **Autonomek**, toma las cifras, capacidades y casos exclusivamente de `referencias/contexto-autonomek.md`
(y `public/llms-full.txt` / `https://autonomek.com`) y regístralos en `fuentes.md`.
Sucesos con víctimas: lee la sección «Temas sensibles» de `referencias/requisitos.md` (rótulo «recreación», hipótesis
como hipótesis, sin culpables, sin morbo y sin retratos de personas reales: solo figuras genéricas).

## 3 · Guion (parada: espera el OK)
Escribe `voz.txt` (exactamente lo que se dice) con la estructura de `referencias/requisitos.md`:
gancho en la primera frase (el misterio o el resultado) → contexto → el mecanismo en 2–4 pasos → el giro → la solución
o el cierre que vuelve al principio. **90–120 palabras (35–50 s)**, frases cortas, números en letra para que la voz los
lea naturales. Lee antes `referencias/ganchos.md` y **propón 3 ganchos** (fórmulas distintas, máx. 8 palabras) para que elija.
Enséñalo junto al **plan de planos**: una línea por idea con la palabra ancla y lo que se ve
(«sifón → se dibuja la U y se rellena de agua»). **Un cambio visual cada 2–4 s.** Espera el OK.

## 4 · Crear el proyecto HyperFrames y generar la voz
1. **Inicializar el proyecto:**
   `python <skill>/scripts/nuevo.py "<proyecto>" --titulo "Título del vídeo"`
   Crea el proyecto HyperFrames en vertical (`1080×1920`), copia `motor/` dentro de `assets/motor/` (fuentes, CSS, JS y
   materiales locales) y deja listas `index.html`, `compositions/escena.html` y `estilo.json`.
2. **Generar la voz con tiempos palabra a palabra:**
   Antes, revisa `voz.txt` «para el oído» (sección Voz de `referencias/requisitos.md`). Genera el texto entero de una vez
   y, si puedes, 2–3 tomas.
   - **Higgsfield (conector):** `generate_audio` con `model: text2speech_v2`, `variant: elevenlabs`, y su voz clonada
     (`list_voices` → `voice_type: element`) o una preset. Cuesta ≈ 3 créditos por vídeo: dilo antes de generar. Descarga
     el MP3 y usa `--alinear assets/voz/tomas/<toma>.mp3` (no trae tiempos).
   - **Conector MCP de ElevenLabs:** usa su herramienta de texto a voz con tiempos (with-timestamps / alignment) con el
     texto de `voz.txt`, modelo `eleven_multilingual_v2` (o `eleven_v3`/`v4` si devuelve alignment), estabilidad 0,45,
     parecido 0,8, estilo 0,25. Guarda la respuesta (audio en base64 + alignment) en `assets/voz/eleven.json` y ejecuta
     `python <skill>/scripts/voz.py "<proyecto>" --elevenlabs assets/voz/eleven.json`.
     Si la herramienta solo devuelve audio (sin tiempos): guárdalo y usa `--alinear assets/voz/voz.mp3` (Whisper).
   - **API:** `python <skill>/scripts/voz.py "<proyecto>" --api --voz adam` (clave en `ELEVENLABS_API_KEY`, en el `.env` de la raíz de `VDO` —ignorado en `.gitignore`—; nunca la imprimas ni la subas al repositorio). **Política Autonomek (`VDO/AGENTS.md`):** usa exclusivamente las 4 voces oficiales (`fernando`, `antonio`, `liam`, `adam` — por defecto API: `adam`, `pNInz6obpgDQGcFmaJgB`). Prohibido usar `Eric` o voces ajenas en entregas de Autonomek.
   - **Su propia voz:** `--alinear <audio>`. **Prueba:** `--prueba --permitir-prueba` (voz del sistema + Whisper; solo
     para ensayar el ritmo, NUNCA en un vídeo que se publica: para publicar, siempre ElevenLabs).
   Salen `assets/voz/voz.wav`, `assets/voz/timeline.json` y `assets/voz/timeline.js`, y **el script actualiza
   automáticamente `data-duration` en `index.html`** (`dur + 0,8 s`) y muestra el ritmo (ideal 2,4–3,0 palabras/s).
**Parada: que escuche la voz** antes de animar.

## 5 · La escena (`compositions/escena.html`) y el sonido (`estilo.json`)
Lee entero `referencias/calidad-visual.md` (el nivel de dibujo, los recursos llamativos y las reglas de retención).
Edita `compositions/escena.html` (envuelto en `<template>`, con `#root` y `window.__timelines["escena"] = X.listo(() => { ... }, { id: 'escena' })`).
Dibuja el tema en el SVG del mundo (`#cam` → `#contenido`), con materiales (`assets/motor/materiales.js`:
`X.materiales(svg)` y `filter="url(#m-metal)"`…), lupa, ondas, flechas, contadores y destellos. Reglas:
- **Dibuja el objeto real**, no iconos genéricos: el sifón con su U y su agua, el carril, el motor por dentro. Si hace falta,
  busca un esquema técnico real y cópialo en limpio. Sección transversal + zoom al detalle es lo que más explica.
- **Movimiento natural y estética:** lee «Movimiento natural» y «Estética» en `referencias/requisitos.md` y mira
  `ejemplos/malos-olores-lavabo/escena.html` y `ejemplos/aceite-ardiendo/escena.html`. Usa `X.defs(svg)`,
  `X.materiales(svg)`, `X.grano($('lienzo'))`, `X.humo`, `X.ola`, `X.profundidad` y curvas `natural`, `blando`, `firme`.
- **Cámara siempre viva** (`X.camara`, con inercia, pulso de mano, giro `r` e inclinación 3D `rx`/`ry`): plano general →
  zoom al detalle de cada paso → vuelve a abrir en el giro.
- **Profundidad:** fondo que se desenfoca con el zoom (`X.desenfoqueFondo`) y primer plano desenfocado (`X.primerPlano`).
- **Cada idea entra en su palabra:** `X.en('palabra')` / `X.fin('frase')`, con `X.debe()` para las obligatorias. Si falta
  un ancla, `npx hyperframes check` fallará en `runtime` avisando exactamente cuál falta.
- **Entradas, flujos y etiquetas:** `X.anima` (curva con frenada suave y desenfoque), `X.traza`, `X.particulas`, etiquetas
  cortas (1–3 palabras). **Identidad `branding/03-mineral-jade`** (`referencias/branding-mineral-jade.md`): fondo
  `#050706`, tarjetas `#0b100e`/`#121b17`, isotipo Keystone `A` en `#a4cebb` sólido, acento jade `#55d099` y colores
  con significado (`#ff6b6b` solo para fricción/caos manual, `#58b8ff` para canales secundarios).
  `nuevo.py` copia automáticamente `branding/03-mineral-jade/` en `assets/marca/`.
- **Primer fotograma** = la imagen más fuerte + titular grande + movimiento desde 0 s (`referencias/ganchos.md`).
- **Detalle:** al menos 3 elementos por plano (qué, dónde, quién) y un dibujo para cada cosa importante del guion; figuras
  humanas genéricas permitidas (sin cara ni parecido con nadie real).
- **Subtítulos:** `X.subtitulos($('subs'), { max: 3, y: 1380, claves: [...] })` (palabra a palabra, clave en acento, fuera
  de la interfaz de Reels/TikTok/Shorts).
- **Contrato HyperFrames:** sin `setTimeout`, `requestAnimationFrame`, `Date.now()`, `Math.random()` sin semilla ni
  peticiones de red; todas las rutas locales bajo `assets/...` (sin `/` inicial); mantén `data-layout-allow-overflow` en
  `#mundo-svg` y `data-layout-ignore` en `.fondo-lienzo`, `.rejilla` y `#barra`. Si quieres combinar componentes listos
  de HyperFrames (transiciones, tarjetas, mapas, 3D), consulta `/hyperframes-registry`.
- **Sonido y mezcla a −14 LUFS:**
  - **Camino recomendado (biblioteca propia + máster −14 LUFS):** escribe en `estilo.json` la música (`"musica": "ambient-2" | "lofi-1" | "cinematic-2" | "sin" | "ruta.mp3"`, catálogo en `musica/catalogo.json`) y los efectos anclados a palabras:
    ```json
    {
      "musica": "ambient-2",
      "musica_db": -21,
      "sfx_db": -9,
      "voz_fx": "natural",
      "sonidos": [
        { "t": 0, "tipo": "whoosh", "ganancia": 0.6 },
        { "en": "sifón", "offset": -0.05, "tipo": "pop", "ganancia": 0.5 }
      ]
    }
    ```
    Tipos de efecto disponibles en `musica/sfx/`: `whoosh`, `pop`, `click`, `swoosh`, `notificacion`, `teclado`, `dinero`,
    `feedback`. Luego ejecuta `python <skill>/scripts/mezcla.py "<proyecto>"`: genera `assets/voz/mezcla.wav` (voz con
    EQ de sala + música con bajada automática por sidechain + efectos, normalizado en dos pasadas a −14 LUFS / −1,5 dBTP)
    y actualiza automáticamente `<audio id="audio-principal">` en `index.html`.
  - **Camino multipista nativo en HyperFrames:** si prefieres editar cada pista por separado en HyperFrames Studio o usar
    `/media-use`, coloca elementos `<audio id="..." class="clip" src="assets/..." data-start="...">` en `index.html` con
    `data-volume`, `data-automation` y `data-fx-chain`.

## 6 · Revisar con HyperFrames antes de renderizar
1. `npx hyperframes lint "<proyecto>" --json` → retroalimentación estática rápida mientras editas.
2. `npx hyperframes check "<proyecto>" --json` → puerta obligatoria: valida lint, **0 anclas perdidas y 0 errores JS**
   (`runtime`), layout, contraste WCAG, craft y audio. Corrige cualquier error antes de seguir.
3. **Revisar el gancho** (0 · 0,5 · 1 · 2 · 3 s):
   `npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"`
   → abre `resultados/gancho/contact-sheet.jpg` y pasa la lista de `referencias/ganchos.md`.
4. **Revisar la hoja completa** (18 fotogramas):
   `npx hyperframes snapshot "<proyecto>" --frames 18 --output "<proyecto>/resultados/hoja"`
   → abre `resultados/hoja/contact-sheet.jpg` (comprueba que en cada instante se ve lo que la voz dice, nada tapado por
   los subtítulos y todo legible en un móvil). Para revisar a tamaño móvil (360 px) también sirve
   `npx hyperframes snapshot "<proyecto>" --review`.
5. **Vista previa y auditoría final:**
   - Corre `npx hyperframes preview "<proyecto>" --background` si el usuario quiere editar en HyperFrames Studio, o renderiza directo si pidió el MP4.
   - Antes de dar por terminada una entrega, abre `resultados/hoja/contact-sheet.jpg` (verifica cero mojibake UTF-8 y cero zonas muertas) y corre el auditor objetivo:
     `python ".agents/skills/motion-director/scripts/look.py" "<proyecto>/resultados/video-final.mp4" --out "<proyecto>/resultados/look" --expect-audio`

## 7 · Render y entrega (HyperFrames)
Renderiza cuando la persona apruebe la vista previa (o si pidió directamente el MP4 sin paradas):
- **Previa rápida (30 fps):**
  `npx hyperframes render "<proyecto>" --quality draft --fps 30 -o "<proyecto>/resultados/video-previa.mp4"`
- **Entrega final (1080×1920 a 60 fps):**
  `npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video-final.mp4"`
  (Añade `--gpu` si hay codificador NVENC/VideoToolbox/VAAPI; con plan de pago de HyperFrames también puedes usar
  `npx hyperframes cloud render`).
- **Verificación del MP4:** comprueba que el archivo no está vacío, que `ffprobe` coincide con `data-duration` y ejecuta
  `npx hyperframes audio "<proyecto>/resultados/video-final.mp4" --json` para confirmar presencia y sonoridad del audio.
- **Entrega:** `resultados/video-final.mp4`, `voz.txt`, `fuentes.md` y una leyenda corta (gancho + 2 frases + fuentes si
  es un suceso real).

## Errores que ya nos hemos encontrado (y su solución)
| Síntoma | Causa | Solución |
|---|---|---|
| Whisper se cae con `metadata_errors` / error de PyAV al leer el audio | PyAV (de faster-whisper) no lee bien algunos MP3 con metadatos | Convierte antes a WAV: `ffmpeg -i voz.mp3 -ar 16000 -ac 1 voz.wav` y alinea el WAV (`voz.py` ya lo convierte con ffmpeg). |
| `faster-whisper` falla con `cublas64_12.dll` / cuBLAS no encontrado | Falta la librería CUDA que pide faster-whisper en la GPU | Usa **openai-whisper** (`pip install openai-whisper`), que usa la GPU por torch; `voz.py` lo prueba primero. Si no, faster-whisper en CPU (`int8`). |
| Subtítulos con palabras mal escritas («su maleca de facción») | Whisper oye mal | `voz.py --alinear` coloca las palabras **del guion** (`voz.txt`) sobre los tiempos de Whisper. El texto manda siempre el guion. |
| `npx hyperframes check` falla en `runtime` con «No encuentro «X» en la voz» o `mezcla.py` sale con código 3 | La palabra ancla no está tal cual en `voz.txt` | Usa una palabra que esté escrita igual (con sus tildes) o una frase más corta. 0 anclas perdidas antes de renderizar. |
| HyperFrames no encuentra Chrome o falla al abrir el navegador | Falta navegador gestionado | Ejecuta `npx hyperframes browser ensure` y verifica con `npx hyperframes doctor --json`. |
| `missing_timeline_registry` o fotogramas estáticos en HyperFrames | Falta registrar `window.__timelines` o el id no coincide | Asegúrate de que `index.html` tiene `window.__timelines["main"] = X.timelineVacia(...)` y `compositions/escena.html` tiene `window.__timelines["escena"] = X.listo(..., { id: 'escena' })`. |
| `text_occluded` en `hyperframes check` sobre capas decorativas | Un overlay sin `data-layout-ignore` tapa el texto para el auditor | Añade `data-layout-ignore` (y `data-layout-allow-occlusion` si cubre el lienzo) en fondos, viñetas, destellos o filtros decorativos. |
| El vídeo se corta antes de acabar la voz o queda congelado al final | `data-duration` en `index.html` no coincide con la voz | Vuelve a ejecutar `voz.py` o `mezcla.py`: ambos sincronizan automáticamente `data-duration` en `#root`, `#escena` y `#audio-principal`. |
| Volumen distinto en cada vídeo (−17, −12 LUFS…) | Un `loudnorm` de una pasada se confunde con los golpes de los efectos | `mezcla.py` mide con `ebur128` y corrige en bucle con limitador ×4 hasta **−14 ±0,1 LUFS**, pico ≤ −1,5 dBTP. |
| La voz suena a robot | Velocidad > 1,1, frases largas o texto corto (< 250 caracteres) | Velocidad 1,0–1,05, frases de 6–12 palabras, genera el guion entero de una vez y saca 2–3 tomas. |
| Usar la voz del sistema (Windows/Mac) para publicar | Sale robótica y mata la retención | **Prohibido para entregas.** Solo para ensayar el ritmo (`--prueba --permitir-prueba`). Para publicar: ElevenLabs. |
| El modelo `eleven_v4` no devuelve tiempos (alignment) | Depende del endpoint / conector | Guarda el MP3 y usa `voz.py --alinear assets/voz/voz.mp3` (Whisper) — mismo resultado. |
| Fotograma en blanco o fuente rara | Falta `assets/motor/fuentes/` o se cambió la ruta | Crea el proyecto con `scripts/nuevo.py` para copiar `motor/` en `assets/motor/`; usa siempre rutas relativas `assets/...`. |
| Te quedas sin créditos a mitad | Muchas tomas | Aprueba el guion **antes** de generar la voz. Un vídeo ≈ 600–700 caracteres = 600–700 créditos por toma. |

## Seguridad de la clave
Nunca imprimas ni subas a git tu clave de ElevenLabs. Va en `ELEVENLABS_API_KEY` (entorno), en el `.env` de la raíz
del proyecto (verificando que `.env` está en `.gitignore`) o en `~/.viegas/elevenlabs.env`. Nunca la muestres en pantalla.
