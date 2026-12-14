# SPEC — Piloto a Ciegas · Autonomek (Cartoon 2D de Aviación)

```text
GOAL:    Un gerente de empresa siente al instante el caos de manejar su negocio "a ciegas" y ve el alivio concreto de recibir su reporte diario automático a las 07:00 AM en WhatsApp con Autonomek, llevándolo a entrar en autonomek.com.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16 vertical), 30 fps
TIME:    45.5 s x 30 fps = 1365 frames (sincronizado 1:1 a las 4 locuciones reales de ElevenLabs Adam multilingual-v2)

LOOK:
  Medium:      Ilustración vectorial 2D estilo caricatura de aviación (cartoon cel-shaded con contornos gruesos)
  Linework:    stroke #0F172A, grosor 4 px (3.5-5 px en planos detalle), stroke-linecap round, stroke-linejoin round
  Palette S1-2 (Tormenta):
               cielo tormenta #334155 -> #1E293B, nubes oscuras #475569 / #64748B,
               rayos alerta #FACC15, luz/alarma crítica #EF4444, cabina acero oscuro #1E293B / #334155
  Palette S3-4 (Cielo despejado):
               cielo celeste radiante #38BDF8 -> #7DD3FC, sol cálido #FDE047, nubes blancas #F8FAFC con sombra #CBD5E1,
               verde radar/WhatsApp #10B981 / #22C55E, acento marca Autonomek #4FD1C5, tinta texto #0F172A y #F8FAFC
  Typography:  Archivo Black (900) para carteles/burbujas/CTA (42–64 px, tracking -0.02em);
               Nunito (800/700) para etiquetas de instrumentos y mensajes WhatsApp (32–42 px, siempre >= 28 px)
  Safe zones:  Todo texto y sujeto clave dentro de Y = 168 px a 1330 px (zona segura Reels/Shorts/TikTok);
               debajo de 1330 px solo estructura inferior de cabina, nubes o decoración; nada bajo el carril derecho (X > 940 px en zona baja).

OBJECTS (100% SVG vectorial desde cero, sin tarjetas planas de dashboard):
  1. Avioneta caricaturesca (interior cabina con parabrisas curvo panorámico, marco remachado, techo con luz baliza roja,
     y plano exterior en S4 con hélice giratoria, alas con remaches, cola y cabina transparente)
  2. Roberto (El Gerente Piloto): mandíbula expresiva, chaqueta de aviador marrón cuero (#92400E) con cuello borrego crema (#FEF3C7),
     gorra de piloto azul marino con insignia dorada, manos enguantadas agarrando el timón en Y.
     - En S1: venda negra gruesa atada sobre los ojos con lazo colgante a la derecha, boca tensa/gritando, gotas de sudor.
     - En S3-S4: la venda es retirada por un brazo mecánico Autonomek (con emblema Λ_) y reemplazada por gafas de aviador con brillo celeste; sonrisa confiada, taza de café humeante en S4.
  3. El Copiloto Estresado: camisa blanca arrugada, corbata roja torcida ondeando, ojos muy abiertos con ojeras,
     haciendo malabares con 3 calculadoras grises echando espirales de humo + recibos y hojas de papel volando por la cabina;
     en S4 sonríe y lanza las calculadoras con pequeños paracaídas blancos por la ventanilla.
  4. Panel de Control de la Avioneta:
     - S1: tablero con luz baliza roja parpadeante y placa física atornillada "MODO: ADIVINANDO SIN DATOS".
     - S2: 3 relojes analógicos metálicos con cristal roto/grietas, agujas girando locas sin control y etiquetas remachadas:
       "VENTAS: ???", "CARTERA POR COBRAR: ???", "GASTOS: ???"; tuercas y resortes saltando al golpear la turbulencia;
       fuera del parabrisas, una nube tormentosa roja con forma de signo de pesos "$" gigante rozando el ala.
     - S3: el tablero se limpia y aloja en el centro un teléfono WhatsApp con pantalla de radar verde rotatorio,
       cabecera "07:00 AM · REPORTE DIARIO AUTOMÁTICO" y 3 mensajes claros (sin rebote en números/texto):
       (1) "Ventas de ayer: +$4,850 USD ✓"
       (2) "Cartera cobrada hoy: 94% ✓"
       (3) "Mejor asesor del día: Laura M. ★"
     - S4: palanca física verde brillante "CONTROL TOTAL" que Roberto empuja hacia adelante, más cartel de cierre con logo real AUTONOMEK_ y botón WhatsApp "Toma el control hoy en / autonomek.com".

MOTION:
  Física física/personajes: back.out(1.7) y elastic.out(1, 0.5) SOLO en objetos físicos, personajes, burbujas, mano robótica, gafas, calculadoras y palanca.
  Textos clave y números:   power3.out / expo.out limpio (0.22–0.32 s), NUNCA rebote, quietos tras aterrizar.
  Parallax de nubes:        3 capas: lejanas lentas (0.3x), medias (1.0x), nube cercana rápida cruzando frente a la cabina (2.8x).
  Turbulencia:              oscilación determinista (sin/cos de t, nunca Math.random() sin semilla) + sacudida en truenos y bajón de ala.
  Transiciones causales:    S1->S2 whip-pan rápido (0.30 s con motion blur horizontal);
                            S2->S3 zoom cinemático rompiendo nubes grises hacia cielo azul (0.40 s);
                            S3->S4 apertura de cielo despejado hacia plano exterior+cabina (0.35 s).

SHOTS (sincronizados al audio real voice-s1..s4):
  S1 [0.00s - 13.00s | f0-f390]:   Frame 0 inmediato sin fade-in: cabina sacudiéndose en tormenta, Roberto vendado agarrando el timón, placa parpadeante "MODO: ADIVINANDO SIN DATOS", copiloto malabareando calculadoras con humo.
     - 3.8s ("pilotear un avión con los ojos vendados"): relámpago amarillo #FACC15 + trueno + sacudida fuerte.
     - 6.9s ("Preguntas cuánto vendieron ayer"): burbuja cómic Roberto "¿CUÁNTO VENDIMOS AYER?!" (back.out(1.7)) + pop.
     - 9.4s ("y te responden que el reporte estará listo el viernes"): burbuja copiloto "¡TE LO TENGO EN 3 DÍAS!" + pop.
     - 12.7s-13.0s: whip-pan horizontal hacia la derecha hacia el tablero roto.
  S2 [13.00s - 22.60s | f390-f678]: Whip-pan entra al primer plano del tablero analógico roto con 3 relojes locos + parabrisas mostrando el ala y nube roja "$".
     - 13.0s: whoosh entrada + agujas temblando.
     - 17.5s ("qué vendedor cerró más"): reloj VENTAS: ??? gira loco + spring-boing.
     - 19.4s ("quién te debe plata"): reloj CARTERA POR COBRAR: ??? chispea y gira.
     - 20.5s ("ni por dónde se está fugando el dinero"): nube "$" roja gigante casi choca el ala, bajón brusco del avión, saltan tuercas sueltas + bocina de alerta.
     - 22.2s-22.6s: cinematic-zoom hacia el parabrisas rompiendo las nubes grises.
  S3 [22.60s - 35.20s | f678-f1056]: Avioneta sale de golpe a cielo celeste brillante #38BDF8.
     - 22.6s: whoosh brillante rompiendo nubes + cielo se ilumina de gris a celeste.
     - 23.1s ("Con Autonomek"): brazo robótico con emblema Λ_ quita la venda a Roberto y coloca gafas de aviador brillantes (elastic.out).
     - 24.5s-26.7s ("tus ventas, tu facturación y tu equipo"): 3 nodos de radar verde se conectan en el tablero.
     - 27.8s ("cada mañana a las siete en punto..."): sube en el centro del tablero el teléfono WhatsApp con reloj "07:00 AM · REPORTE DIARIO AUTOMÁTICO" + radar verde girando + notificación WhatsApp.
     - 29.8s, 31.1s, 32.4s: aterrizan limpias (sin rebote) las 3 líneas de datos + 3 chimes ascendentes.
  S4 [35.20s - 45.50s | f1056-f1365]: Plano estable exterior+interior de la avioneta volando feliz entre nubes blancas y cielo celeste.
     - 35.8s: Roberto empuja palanca verde "CONTROL TOTAL" (clic mecánico), se recuesta con café humeante; copiloto lanza calculadoras con paracaídas por la ventana.
     - 37.8s ("Entra a autonomek punto com"): cartel superior con logo real AUTONOMEK_ y botón vibrante WhatsApp "Toma el control hoy en / autonomek.com" + pop SFX.
     - 44.3s-45.5s: cierre musical limpio y hold del CTA final.

AUDIO:
  Voz:  4 pistas voice-s1..s4.mp3 (ElevenLabs Adam, eleven_multilingual_v2), normalizadas a -16 LUFS.
  BGM:  Cama musical aventurera moderna en loop, bajo -18 dB (~0.11–0.14) con ducking/carve bajo la voz y subida limpia en el cierre.
  SFX:  Turbulencia/motor, alarma cabina, trueno, pops de burbujas, whoosh whip-pan, resorte relojes, bocina alerta, whoosh brillante nubes, notificación WhatsApp, 3 chimes ascendentes, clic palanca, viento suave cielo despejado, pop botón CTA.

BANNED:
  - Cero dashboards planos ni cards genéricas con fondos oscuros vacíos.
  - Cero oficinas, camas, mostradores o bodegas.
  - Cero código/SVG reciclado de proyectos previos.
  - Cero rebote en números o texto clave.
  - Cero texto por debajo de 28 px o fuera del rango vertical 168–1330 px.
  - Cero fade-in desde negro en el frame 0.

QA:
  - Frame 0.0s: cabina tormentosa, Roberto vendado y placa roja inmediatamente visibles.
  - Frame 7.5s y 10.2s: burbujas legibles sin solaparse ni tapar caras.
  - Frame 17.8s y 21.0s: 3 relojes legibles y nube "$" roja rozando el ala.
  - Frame 24.5s y 33.0s: cielo azul, gafas en Roberto, teléfono WhatsApp con las 3 métricas sin recorte.
  - Frame 38.5s y 44.0s: avioneta feliz con paracaídas de calculadoras, palanca CONTROL TOTAL, logo AUTONOMEK_ y CTA legible a 360 px.
```
