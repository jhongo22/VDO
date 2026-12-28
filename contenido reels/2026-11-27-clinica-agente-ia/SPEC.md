GOAL:    Rediseño Cartoon 2D expresivo y sin silencios muertos para mostrar cómo CliniBot (Agente IA) elimina la saturación de mensajes en una clínica y lleva al clic en "Solicita una demo".
OUTPUT:  HyperFrames, 1080 x 1920 (9:16 vertical), 30 fps, MP4 ("clinica-agente-ia-cartoon.mp4", 33.31s / 1000 frames).
AUDIO:   Locución en español generada con ElevenLabs voz "Liam" (`TX3LPaxmHKxFdv7VOQHJ`, modelo `eleven_multilingual_v2`, speed 1.07), cama musical dinámica (`assets/bgm/bgm-cartoon-dynamic.mp3`) con loop y voiceover carve bajo -18 dB, más SFX sincronizados al milisegundo.
LOOK:    Cartoon 2D Clínico vibrante (`stroke: #0F172A`, 4px, cel-shading y sombras sólidas), paleta `#F8FAFC`, `#E0F2FE`, `#10B981`, `#06B6D4`, `#0F172A`, `#FF6B6B` y `#FACC15`. Cero tarjetas planas estáticas sobre fondo vacío.
OBJECTS: 1. Dra. Elena (Recepcionista): bata blanca y scrub turquesa, diadema, gotas de sudor y sobrecarga en Escena 1; relajada sonriendo con su taza de café humeante en Escena 4.
         2. CliniBot (Agente IA 24/7): robot turquesa/menta con visor expresivo, antena luminosa y brazos articulados.
         3. Escenario clínico ilustrado en SVG: mostrador, puerta con cruz médica, póster, reloj giratorio, monitor humeante, teléfono vibrando, burbujas físicas con cola, calendario con espiral y check animado, ventanal Día → Noche (`02:14 AM · 24/7`), logo oficial Autonomek.
MOTION:  Física `back.out(1.7)` y `elastic.out(1, 0.45)` en personajes, burbujas, reloj y check; `power4.out` firme sin rebote en dígitos y titulares. Transiciones continuas `cinematic-zoom` y `whip-pan` (0.30s–0.35s) encadenadas sin pausas muertas.
SHOTS:   - Escena 1 (`scene1-caos`, 0.000–7.464s): Recepción caótica desde el frame 0, contador `12 -> 248 sin leer`, reloj `"Espera: 4+ horas"`, avalancha de burbujas WA/IG/Web.
         - Escena 2 (`scene2-activacion`, 7.114–13.398s): `cinematic-zoom` + onda turquesa, CliniBot barre burbujas rojas y ordena los 3 canales.
         - Escena 3 (`scene3-accion`, 13.048–21.851s): Tres momentos continuos: chat `"3 seg respuesta"`, calendario con check dibujado `"✓ Cita confirmada"`, y 3 mini chats paralelos con transición Día → Noche (`02:14 AM · 24/7`).
         - Escena 4 (`scene4-resultados`, 21.501–27.808s): Indicadores `0 mensajes sin responder`, `< 5 seg.`, `+3x más citas confirmadas` junto a Dra. Elena con su café y CliniBot.
         - Escena 5 (`scene5-cta`, 27.458–33.310s): Cierre `#0F172A`, lockup Autonomek, `"Automatiza tu clínica hoy."` y botón turquesa `"Solicita una demo"` con clic animado.
