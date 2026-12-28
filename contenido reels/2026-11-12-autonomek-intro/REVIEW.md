# REVIEW — Autonomek Intro Vertical 9:16 (Mineral Jade · Viegas + HyperFrames 60 fps)

## Mejoras aplicadas
- **Identidad oficial `branding/03-mineral-jade`:** migrado de la paleta antigua (Paleta 4 + `#4ade80`) a la paleta oficial Mineral Forest & Jade (`#050706`, `#0b100e`, `#121b17`, `#a4cebb`, `#2c7052`, `#55d099`), con el isotipo Keystone `A` en `#a4cebb` sólido sobre oscuro (sin partirlo en dos colores) y el lockup horizontal oficial en el cierre.
- **Gancho desde el fotograma 0 (`referencias/ganchos.md`):** eliminado el splash estático del logo al inicio; desde `t = 0 s` aparece el problema nocturno (`02:14 AM · SIN RESPUESTA`), el motor cerrado con mensajes sin atender y el dueño saturado, más el titular grande `Pierdes ventas mientras duermes` en `Bricolage` + jade `#55d099`.
- **Motor Viegas sobre HyperFrames 60 fps (`assets/motor/explica.js` + `materiales.js`):**
  - Todo anclado por palabras a la voz de **ElevenLabs (Liam · `eleven_multilingual_v2`)** en `assets/voz/timeline.js` (0 anclas perdidas ni ambiguas).
  - Escena SVG continua con cámara de muelle e inclinación 3D (`X.camara`), puertas metálicas en sección que se abren revelando el núcleo `A`, velocímetro animado `4,2 s → 0,6 s`, embudo de visitas a clientes, **lupa real (`X.lupa`)** ampliando `#1` en Google y ChatGPT, arco orbital Día/Noche en WhatsApp, nota de voz con 16 barras vivas, escáner láser óptico sobre el comprobante de pago, calendario con trazo animado, giro panorámico del ecosistema con `$0 POR USUARIO` y contador `+25 h ahorradas cada semana` (cifra verificada en `fuentes.md`), y cierre con bucle visual hacia el motor de apertura.
  - Subtítulos grandes palabra a palabra (`Figtree 700` + `Bricolage 700` en `#55d099`, `y = 1380`), barra de progreso superior, grano cinematográfico (`X.grano`) y bokeh jade en primer plano (`X.primerPlano`).
- **Audio masterizado a −14,0 LUFS (`mezcla.py`):** voz de ElevenLabs con EQ de sala (`natural`) + música con sidechain ducking (`assets/sfx_parts/music_raw.wav`) + 22 efectos SFX anclados a palabras en `estilo.json` → `assets/voz/mezcla.wav` (`54,1 s`, **−14,0 LUFS**, **−1,8 dBTP**).

## Verificación (HyperFrames)
- `npx hyperframes check --json`: `ok: true` (`0` errores en lint, runtime, layout, contraste `35/35`, craft y audio).
- Hojas de revisión inspeccionadas visualmente: `resultados/gancho/contact-sheet.jpg` y `resultados/hoja/contact-sheet-{1,2}.jpg`.
- Fuentes verificadas en `fuentes.md`.

## Entrega Final (MP4)
- **Ruta:** `resultados/video-final.mp4` (49,2 MB · 51.554.595 bytes)
- **Formato:** H.264 / AAC, contenedor MP4, 1080×1920 (9:16 vertical), 60 fps (3.245 fotogramas).
- **Duración:** 54,08 segundos.
- **Audio verificado con `npx hyperframes audio`:** −14,0 LUFS integrado, −1,7 dBTP de pico verdadero, 0 recortes (clipping).
