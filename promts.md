/hyperframes Crea un video animado introductorio inmersivo en formato vertical 9:16 (1080x1920) de aproximadamente 32 segundos presentando a "Autonomek" y renderízalo al finalizar en un archivo MP4 llamado "autonomek-intro-vertical.mp4" listo para reproducir.

MOVIMIENTO DE CÁMARA INMERSIVO (MUY IMPORTANTE):

- Construye la composición como un "lienzo espacial continuo" (virtual camera rig con GSAP) donde la cámara se mueve en profundidad (scale/zoom) y hace paneos suaves (x/y) entre tarjetas y módulos sin cortes bruscos en negro.
- Usa movimientos dinámicos de acercamiento (zoom-in) para entrar dentro de las pantallas y detalles de cada servicio, y movimientos de alejamiento (zoom-out) para revelar el ecosistema completo conectado y dar sensación de amplitud e inmersión.
- Aplica curvas de aceleración suaves (power2.inOut / expo.inOut) y un ligero efecto parallax entre el fondo de cuadrícula y las tarjetas flotantes en primer plano.

AUDIO Y NARRADOR (MICROSOFT TTS):

- Genera primero la narración en español utilizando el motor TTS de Microsoft (vía edge-tts) con la voz exacta "es-ES-AlvaroNeural" (Álvaro, Español de España), ritmo natural (+0%) y tono cercano, seguro y profesional.
- Mide la duración exacta de cada frase generada y sincroniza los movimientos de cámara y animaciones de HyperFrames con el audio, integrando la pista sonora en el render final.

IDENTIDAD VISUAL Y LENGUAJE:

- Conserva la estética de Autonomek: diseño limpio de ingeniería de software moderna, tarjetas tipo UI con bordes sutiles, indicadores en vivo, insignias de verificación y alto contraste adaptado a pantalla vertical móvil.
- Lenguaje 100% claro y cotidiano: prohibido usar jerga técnica compleja (evita "SEO", "ERP", "APIs", "CRM" o "LCP"). Explica cada servicio como un beneficio directo y fácil de entender.

GUION POR ESCENAS, CÁMARA Y LOCUCIÓN DE ÁLVARO:

- ESCENA 1: QUIÉNES SOMOS [00:00 - 00:06]
  - Cámara: Inicia en un plano muy cercano al emblema de Autonomek y se aleja suavemente (zoom-out) revelando el titular vertical: "Tecnología que atrae clientes y ordena tu negocio" junto a badges flotantes ("Sin complicaciones" y "100% tuyo").
  - Voz (Álvaro): "En Autonomek creamos tecnología práctica para que tu negocio venda más y trabaje con menos esfuerzo, sin complicarte con términos técnicos."

- ESCENA 2: SERVICIO 1 - PÁGINAS WEB QUE VENDEN [00:06 - 00:12]
  - Cámara: Paneo lateral con acercamiento profundo (zoom-in) hacia la tarjeta de una página web que carga al instante marcando "0.6s", y luego un pequeño retroceso que muestra la tarjeta de búsqueda en puesto #1 en Google y ChatGPT.
  - Voz (Álvaro): "Diseñamos páginas web ultrarrápidas hechas para convertir visitas en clientes y lograr que te encuentren primero en Google y en ChatGPT."

- ESCENA 3: SERVICIO 2 - ASISTENTES EN WHATSAPP 24/7 [00:12 - 00:19]
  - Cámara: La cámara viaja hacia abajo y hace zoom-in dentro de la pantalla de un teléfono con WhatsApp respondiendo en "1 segundo". Se acercan los detalles de una nota de voz, un pago aprobado con check verde y una cita agendada sola.
  - Voz (Álvaro): "Creamos asistentes virtuales para tu WhatsApp que atienden día y noche, responden audios, revisan pagos y agendan citas automáticamente."

- ESCENA 4: SERVICIO 3 Y 4 - SISTEMAS A MEDIDA Y AUTOMATIZACIÓN [00:19 - 00:26]
  - Cámara: Gran alejamiento progresivo (zoom-out panorámico) que muestra cómo la web, WhatsApp, las cotizaciones y el calendario están conectados por líneas de luz que fluyen solas, mientras sube un indicador de "-85% trabajo manual".
  - Voz (Álvaro): "Desarrollamos sistemas a la medida de tu equipo, sin pagos mensuales por usuario, y conectamos tus herramientas para eliminar el trabajo repetitivo."

- ESCENA 5: CIERRE Y LLAMADO A LA ACCIÓN [00:26 - 00:32]
  - Cámara: Alejamiento final elegante que reúne todos los módulos alrededor del logo central de Autonomek con tarjetas de confianza ("Propiedad total", "Listo en semanas") y un botón vibrante de WhatsApp: "Escríbenos en
    autonomek.com".

- Voz (Álvaro): "Tu negocio funcionando en piloto automático y bajo tu control. Visita autonomek punto com y conversemos hoy mismo."

ENTREGABLE FINAL:

1. Genera el archivo de audio con "es-ES-AlvaroNeural" para obtener los tiempos exactos de cada escena.
2. Programa el rig de cámara virtual en GSAP (scale, x, y y parallax) en formato vertical 1080x1920 asegurando márgenes seguros para móvil (sin que textos queden tapados arriba o abajo).
3. Verifica visualmente fotogramas clave durante los zooms y paneos para confirmar nitidez y buena lectura.
4. Renderiza y entrega el archivo final con audio integrado en "
   autonomek-intro-vertical.mp4"., , con este promt hice un video espectacular, ahora quiero emepezar a subir videos generados con IA hyperframes sobre cosas asi pero que tengan un gancho psicologico, el primera frame es el que decide si el espectador se queda o se va , entonces en ese orden de ideas dame un buen promt siguiendo los ejemplos de la web de hyperframes para crear una historia sobre como a alguien le hcieron una web pero pasaron meses y no llegaban clientes por que no estaba otpmizada para chatgpt y no aparecia en google, creo que eso seria algo interesante

<!----------------------------------------------------------------------------------------------------->

/hyperframes Crea un video animado de ~32 segundos en formato vertical 9:16 (1080x1920 a 30fps) contando la historia de una web invisible y cómo Autonomek la transforma, y renderízalo al finalizar en un archivo MP4 llamado "autonomek-web-invisible.mp4" listo para reproducir.

REGLAS DE MOVIMIENTO E INMERSIÓN (HYPERFRAMES + GSAP):

- Construye la composición como un "lienzo espacial continuo" (virtual camera rig en GSAP) donde la cámara viaja entre tarjetas (x, y, scale) porque están en un mismo espacio físico.
- Regla "Move only what is live": cuando un título o tarjeta aterrice, debe quedarse completamente quieto (sin flotación ni "breathing" artificial). Solo se mueve lo que está cambiando en vivo: contadores, barras de carga, cursores de escritura y el viaje de la cámara.
- Regla "No bounce on text or UI": usa desaceleraciones limpias y decisivas (`power4.out` para impactos rápidos en el gancho, `power2.inOut` y `expo.out` para viajes de cámara). Nunca uses rebote (overshoot) en textos ni números.
- Adapta bloques del catálogo como punto de partida técnico: `lt-dark-card` para las tarjetas de interfaz, `mk-progress-stat` para las métricas de velocidad, `whip-pan` (0.3s) para giros laterales rápidos y `cinematic-zoom` (0.4s) para entrar al cierre.
- Sin archivos de imagen externos; construye toda la interfaz en HTML/CSS puro de alto contraste con la estética oscura de ingeniería de Autonomek.

AUDIO Y NARRADOR (MICROSOFT TTS):

- Genera primero la narración en español utilizando el motor TTS de Microsoft (vía edge-tts) con la voz exacta "es-ES-AlvaroNeural" (Álvaro, Español de España), ritmo natural (+0%) y tono empático al inicio que pasa a seguro y directo.
- Mide la duración exacta de cada frase generada y ajusta la duración de cada Beat al audio real antes de animar, integrando la pista sonora en el render final.

BEATS, ELEMENTOS Y LOCUCIÓN DE ÁLVARO:

- BEAT 1: EL GANCHO PSICOLÓGICO — EL DOLOR EN EL FRAME 0 [00:00 - 00:06]
  - Frame 0.0s (Sin fade-in, visible desde el fotograma 1 para frenar el scroll): En el centro superior, una tarjeta estilo recibo (`lt-dark-card`) con borde rojo sutil que muestra el texto exacto: "FACTURA SITIO WEB / PAGADO: $1,500 USD" y un sello lateral que dice "HACE 6 MESES". Justo debajo, un contador gigante en rojo brillante clavado en "0 CLIENTES NUEVOS".
  - Movimiento interno: El recibo y el título están quietos; en el segundo 0.5s, un gráfico de línea plana roja avanza en vivo marcando "0 visitas hoy" mientras un reloj digital acelera de "Mes 1" a "Mes 6". A los 3.5s, la cámara hace un acercamiento dramático (`expo.out`) hacia el número "0".
  - Texto de apoyo en pantalla: "Bonita por fuera. / Invisible por dentro."
  - Voz (Álvaro): "Pagaste por una página web hace meses. Te dijeron que quedó preciosa... pero hoy sigues con cero clientes nuevos."

- BEAT 2: EL DIAGNÓSTICO — INVISIBLE EN CHATGPT Y GOOGLE [00:06 - 00:14]
  - Transición: La cámara viaja con un paneo rápido (`whip-pan` de 0.3s) hacia la derecha en el lienzo espacial hacia dos pantallas divididas verticalmente.
  - Parte superior (ChatGPT): Una ventana oscura de chat de IA donde se escribe en vivo letra por letra: "Recomiéndame la mejor empresa para mi negocio". A los 8.5s aparece la respuesta de la IA recomendando a "Competidor A" y "Competidor B", mientras sobre el nombre de tu empresa estampa una insignia roja: "Tu web: No recomendada por IA".
  - Parte inferior (Google + Velocidad): La cámara baja suavemente (pan Y) hacia una tarjeta de búsqueda de Google donde un indicador baja hasta "Página 4 de Google (Nadie llega aquí)", acompañado de un círculo de carga congelado que marca "4.8s Carga Lenta / -53% abandonan".
  - Voz (Álvaro): "Cuando alguien pregunta en ChatGPT quién es el mejor de tu sector, recomienda a tu competencia. Y en Google ni apareces, porque tu web tarda tanto en abrir que la mitad se va antes de verla."

- BEAT 3: EL GIRO — LA SOLUCIÓN DE AUTONOMEK [00:14 - 00:25]
  - Transición: La cámara atraviesa el círculo de carga lento haciendo un zoom profundo (`cinematic-zoom` de 0.4s) que limpia la pantalla hacia un entorno de alto contraste verde esmeralda y azul oscuro con el sello "INGENIERÍA AUTONOMEK".
  - Movimiento y UI en vivo: Aterriza una tarjeta de auditoría (`mk-progress-stat`) y se queda fija. Dentro de ella, el velocímetro sube en vivo hasta "99/100" y el cronómetro se detiene en seco en "0.6s Carga Instantánea".
  - A los 18.0s, la cámara se desplaza ligeramente hacia abajo revelando dos tarjetas conectadas por líneas de luz activas:
    1. Tarjeta "Puesto #1 en Google" con badge verde verificado.
    2. Tarjeta "Citado primero por ChatGPT" con un flujo directo hacia un botón de WhatsApp que empieza a sumar notificaciones en vivo: "+1 Cliente cotizando", "+2 Clientes", "+3 Clientes".
  - Voz (Álvaro): "Una web no es un folleto de adorno; es un sistema para atraer ventas. En Autonomek reconstruimos tu web para que abra en menos de un segundo, lidere en Google y sea la primera que ChatGPT recomienda."

- BEAT 4: CIERRE Y LLAMADO A LA ACCIÓN [00:25 - 00:32]
  - Cámara: Alejamiento panorámico suave (`power2.inOut`) que deja ver la transformación completa: la web rápida de "0.6s" conectada al WhatsApp recibiendo clientes, coronada por el logo central de Autonomek.
  - Elementos en pantalla: Aterrizan dos insignias limpias a los lados ("Auditoría Gratis" y "Código 100% Tuyo") y en la parte inferior central (respetando márgenes seguros móviles) un botón vibrante de WhatsApp con el texto exacto: "Audita tu web gratis en / autonomek.com".
  - Voz (Álvaro): "Deja de tener una página invisible. Entra a autonomek punto com, envíanos tu enlace por WhatsApp y auditamos tu web hoy mismo sin costo."

ENTREGABLE FINAL:

1. Genera el audio con "es-ES-AlvaroNeural" y extrae los tiempos exactos de cada escena para que ninguna frase quede cortada.
2. Verifica que el Frame 0 (0.0s) muestre inmediatamente la factura y el "0 CLIENTES NUEVOS" con nitidez total para que funcione como miniatura y gancho en Reels/TikTok.
3. Revisa que todos los textos estén dentro de las zonas seguras de pantalla vertical (1080x1920) sin solapamientos.
4. Renderiza y entrega el archivo final con audio integrado en "autonomek-web-invisible.mp4".

<!----------------------------------------------------------------------------------------------------->

/hyperframes Crea un video animado de ~32 segundos en formato vertical 9:16 (1080x1920 a 30fps) contando la historia de una web invisible y cómo Autonomek la transforma, y renderízalo al finalizar en un archivo MP4 llamado "autonomek-web-invisible.mp4" listo para reproducir.

REGLAS DE MOVIMIENTO E INMERSIÓN (HYPERFRAMES + GSAP):

- Construye la composición como un "lienzo espacial continuo" (virtual camera rig en GSAP) donde la cámara viaja entre tarjetas (x, y, scale) porque están en un mismo espacio físico.
- Regla "Move only what is live": cuando un título o tarjeta aterrice, debe quedarse completamente quieto (sin flotación ni "breathing" artificial). Solo se mueve lo que está cambiando en vivo: contadores, barras de carga, cursores de escritura y el viaje de la cámara.
- Regla "No bounce on text or UI": usa desaceleraciones limpias y decisivas (`power4.out` para impactos rápidos en el gancho, `power2.inOut` y `expo.out` para viajes de cámara). Nunca uses rebote (overshoot) en textos ni números.
- Adapta bloques del catálogo como punto de partida técnico: `lt-dark-card` para las tarjetas de interfaz, `mk-progress-stat` para las métricas de velocidad, `whip-pan` (0.3s) para giros laterales rápidos y `cinematic-zoom` (0.4s) para entrar al cierre.
- Sin archivos de imagen externos; construye toda la interfaz en HTML/CSS puro de alto contraste con la estética oscura de ingeniería de Autonomek.

AUDIO, NARRADOR, MÚSICA Y EFECTOS DE SONIDO (SFX):

- Narración (Microsoft TTS): Genera primero la locución en español con `edge-tts` usando la voz exacta "es-ES-AlvaroNeural" (Álvaro, Español de España), ritmo natural (+0%) y tono empático al inicio que pasa a seguro y directo. Mide la duración exacta de cada frase y ajusta cada Beat al audio real antes de animar.
- Música de fondo (BGM) y Mezcla: Coloca una cama musical electrónica minimalista y sutil (subtle electronic BGM under -18dB) con atributo `loop` para cubrir todo el slot. Aplica "voiceover carve" (ducking automático) para que la música se atenúe debajo de la voz de Álvaro y se mantenga 100% clara, cerrando con un corte intencional al final del video.
- Efectos de sonido (SFX): Usa el set integrado de efectos de HyperFrames (y Openverse si es necesario) para que cada sonido aterrice exactamente en el milisegundo de la acción visual a la que pertenece ("each effect lands with the thing it belongs to").

BEATS, ELEMENTOS, SONIDOS Y LOCUCIÓN DE ÁLVARO:

- BEAT 1: EL GANCHO PSICOLÓGICO — EL DOLOR EN EL FRAME 0 [00:00 - 00:06]
  - Frame 0.0s (Sin fade-in, visible desde el fotograma 1 para frenar el scroll): En el centro superior, una tarjeta estilo recibo (`lt-dark-card`) con borde rojo sutil que muestra el texto exacto: "FACTURA SITIO WEB / PAGADO: $1,500 USD" y un sello lateral que dice "HACE 6 MESES". Justo debajo, un contador gigante en rojo brillante clavado en "0 CLIENTES NUEVOS".
  - Movimiento interno: El recibo y el título están quietos; en el segundo 0.5s, un gráfico de línea plana roja avanza en vivo marcando "0 visitas hoy" mientras un reloj digital acelera de "Mes 1" a "Mes 6". A los 3.5s, la cámara hace un acercamiento dramático (`expo.out`) hacia el número "0".
  - Texto de apoyo en pantalla: "Bonita por fuera. / Invisible por dentro."
  - SFX (Sonidos en vivo):
    - 0.0s: Impacto grave y seco (low thud / stamp hit) en el frame inicial para capturar la atención de inmediato.
    - 0.5s - 2.5s: Ticks digitales rápidos mientras los meses avanzan de "Mes 1" a "Mes 6" y un pitido tenue de línea plana en "0 visitas hoy".
    - 3.5s: Sub-bass tenso y profundo acompañado de un whoosh corto al hacer el zoom dramático hacia el "0".
  - Voz (Álvaro): "Pagaste por una página web hace meses. Te dijeron que quedó preciosa... pero hoy sigues con cero clientes nuevos."

- BEAT 2: EL DIAGNÓSTICO — INVISIBLE EN CHATGPT Y GOOGLE [00:06 - 00:14]
  - Transición: La cámara viaja con un paneo rápido (`whip-pan` de 0.3s) hacia la derecha en el lienzo espacial hacia dos pantallas divididas verticalmente.
  - Parte superior (ChatGPT): Una ventana oscura de chat de IA donde se escribe en vivo letra por letra: "Recomiéndame la mejor empresa para mi negocio". A los 8.5s aparece la respuesta de la IA recomendando a "Competidor A" y "Competidor B", mientras sobre el nombre de tu empresa estampa una insignia roja: "Tu web: No recomendada por IA".
  - Parte inferior (Google + Velocidad): La cámara baja suavemente (pan Y) hacia una tarjeta de búsqueda de Google donde un indicador baja hasta "Página 4 de Google (Nadie llega aquí)", acompañado de un círculo de carga congelado que marca "4.8s Carga Lenta / -53% abandonan".
  - SFX (Sonidos en vivo):
    - 06.0s: Soft whoosh sincronizado exactamente con el giro lateral `whip-pan`.
    - 06.4s - 08.0s: Clics suaves y rápidos de teclado mecánico mientras se escribe la consulta en el chat de IA.
    - 08.5s: Sonido seco de alerta/error de interfaz (UI error tone) cuando se estampa "Tu web: No recomendada por IA".
    - 10.5s: Deslizamiento suave (slide down SFX) al bajar la cámara hacia Google, seguido de un tono descendente de desaceleración (power-down) al congelarse el círculo en "4.8s Carga Lenta".
  - Voz (Álvaro): "Cuando alguien pregunta en ChatGPT quién es el mejor de tu sector, recomienda a tu competencia. Y en Google ni apareces, porque tu web tarda tanto en abrir que la mitad se va antes de verla."

- BEAT 3: EL GIRO — LA SOLUCIÓN DE AUTONOMEK [00:14 - 00:25]
  - Transición: La cámara atraviesa el círculo de carga lento haciendo un zoom profundo (`cinematic-zoom` de 0.4s) que limpia la pantalla hacia un entorno de alto contraste verde esmeralda y azul oscuro con el sello "INGENIERÍA AUTONOMEK".
  - Movimiento y UI en vivo: Aterriza una tarjeta de auditoría (`mk-progress-stat`) y se queda fija. Dentro de ella, el velocímetro sube en vivo hasta "99/100" y el cronómetro se detiene en seco en "0.6s Carga Instantánea".
  - A los 18.0s, la cámara se desplaza ligeramente hacia abajo revelando dos tarjetas conectadas por líneas de luz activas:
    1. Tarjeta "Puesto #1 en Google" con badge verde verificado.
    2. Tarjeta "Citado primero por ChatGPT" con un flujo directo hacia un botón de WhatsApp que empieza a sumar notificaciones en vivo: "+1 Cliente cotizando", "+2 Clientes", "+3 Clientes".
  - SFX (Sonidos en vivo):
    - 14.0s: Whoosh cinemático ascendente y brillante en la transición `cinematic-zoom` (la cama musical sube ligeramente su energía aquí).
    - 15.0s - 16.5s: Zumbido digital ascendente (rising digital gauge) mientras el velocímetro sube a "99/100", rematado con un chime cristalino de éxito al clavarse en "0.6s".
    - 18.5s: Destello eléctrico suave (data pulse) cuando las líneas de luz conectan las tarjetas de Google y ChatGPT.
    - 20.5s - 23.5s: Tres pops/notificaciones limpias y positivas en cascada sincronizadas exactamente con "+1 Cliente cotizando", "+2 Clientes" y "+3 Clientes".
  - Voz (Álvaro): "Una web no es un folleto de adorno; es un sistema para atraer ventas. En Autonomek reconstruimos tu web para que abra en menos de un segundo, lidere en Google y sea la primera que ChatGPT recomienda."

- BEAT 4: CIERRE Y LLAMADO A LA ACCIÓN [00:25 - 00:32]
  - Cámara: Alejamiento panorámico suave (`power2.inOut`) que deja ver la transformación completa: la web rápida de "0.6s" conectada al WhatsApp recibiendo clientes, coronada por el logo central de Autonomek.
  - Elementos en pantalla: Aterrizan dos insignias limpias a los lados ("Auditoría Gratis" y "Código 100% Tuyo") y en la parte inferior central (respetando márgenes seguros móviles) un botón vibrante de WhatsApp con el texto exacto: "Audita tu web gratis en / autonomek.com".
  - SFX (Sonidos en vivo):
    - 25.0s: Whoosh panorámico amplio y elegante al abrir el plano general.
    - 26.5s: Dos pops sutiles de interfaz (UI snaps) cuando aterrizan las insignias "Auditoría Gratis" y "Código 100% Tuyo".
    - 28.5s: Sonido de confirmación/clic sobre el botón de WhatsApp y acorde final limpio de la música que termina a propósito junto con el último fotograma.
  - Voz (Álvaro): "Deja de tener una página invisible. Entra a autonomek punto com, envíanos tu enlace por WhatsApp y auditamos tu web hoy mismo sin costo."

ENTREGABLE FINAL Y VERIFICACIÓN DE MEZCLA (CHECK THE MIX):

1. Genera el audio con "es-ES-AlvaroNeural" y extrae los tiempos exactos de cada escena para que ninguna frase ni respiración quede cortada en los cambios de escena.
2. Verifica la mezcla de audio ("check the mix"): confirma que la voz de Álvaro se escuche nítida por encima de la música (-18dB con voiceover carve), que cada SFX aterrice en el cuadro exacto de su elemento visual y que la música cierre a propósito al final del video.
3. Verifica que el Frame 0 (0.0s) muestre inmediatamente la factura y el "0 CLIENTES NUEVOS" con su golpe de sonido inicial.
4. Renderiza y entrega el archivo final con toda la mezcla de audio integrada en "autonomek-web-invisible.mp4".

<!----------------------------------------------------------------------------------------------------->

/hyperframes Crea un video animado estilo caricatura 2D (cartoon) en formato vertical 9:16 (1080x1920 a 30fps) de ~30 segundos contando la historia de un dueño de negocio con una web "invisible" y cómo el robot de Autonomek la transforma en un imán de clientes. Al finalizar, renderízalo en un archivo MP4 llamado "2026-11-13-web-autonomek.mp4" listo para reproducir.

⚠️ REGLA CRÍTICA DE AISLAMIENTO (PROHIBIDO REVISAR CARPETAS ANTERIORES):

- PROHIBIDO leer, listar, inspeccionar o tomar como referencia las carpetas `2026-11-12-autonomek-intro` ni `video-autonomek-web-invisible` ni ningún proyecto anterior del workspace.
- Crea este video en una carpeta nueva e independiente desde cero.
- PROHIBIDO hacer un video de "cards planas de dashboard" sobre fondo oscuro vacío. Todo el video debe ser una escena ilustrada viva tipo Cartoon 2D con personajes vectoriales SVG completos, expresiones faciales, objetos con peso físico y efectos tipo cómic.

ESTILO VISUAL Y TÉCNICO (CARTOON 2D EXPRESIVO):

- Ilustración vectorial SVG detallada con contornos oscuros definidos (`stroke: #1E293B`, grosor 4px) y paleta vibrante de alto contraste: fondo crema cálido `#FFF8F0`, azul eléctrico `#2563EB`, verde esmeralda `#10B981`, rojo coral `#FF6B6B` y amarillo `#FACC15`.
- Usa animaciones GSAP expresivas con peso físico (`back.out(1.7)` y `elastic.out(1, 0.5)`) para la entrada de personajes, gestos de manos, ojos que parpadean, objetos que caen y burbujas de cómic, manteniendo los números y textos clave legibles sin rebote en los dígitos.
- Incluye movimientos dinámicos de cámara (zoom hacia la pantalla de la laptop, paneos rápidos con líneas de velocidad estilo anime y regreso al plano general) más partículas, telarañas, humo y destellos.

PERSONAJES Y ESCENARIO (DIBUJADOS EN SVG CON PARTES ANIMABLES):

1. "Carlos" (El Dueño de Negocio): Personaje caricaturezco con camisa arremangada, ojeras de frustración al inicio (que luego cambian a una gran sonrisa), sentado en su mostrador/escritorio frente a una laptop y un teléfono móvil.
2. "Mek" (El Agente Robot de Autonomek): Un pequeño robot flotante geométrico y carismático en colores azul eléctrico y verde esmeralda, con visor digital donde sus ojos cambian de forma (rayos, estrellas, check verde) y brazos magnéticos.

AUDIO, NARRADOR, MÚSICA Y EFECTOS DE SONIDO (SFX):

- Narración (Microsoft TTS): Genera primero la locución en español con `edge-tts` usando la voz exacta "es-ES-AlvaroNeural" (Álvaro, Español de España), ritmo natural (+0%) y tono narrativo expresivo. Mide la duración exacta de cada frase y sincroniza toda la animación de los personajes a la voz.
- Música de fondo (BGM): Cama musical animada y moderna (under -18dB con loop y voiceover carve para atenuarse bajo la voz de Álvaro).
- Efectos de sonido (SFX): Usa el set integrado de efectos de HyperFrames y Openverse para que cada acción física (golpe del recibo, grillo/viento, teclado anime, explosión mágica y caja registradora/notificaciones) tenga su sonido exacto.

GUION Y TIMELINE POR ESCENAS (~30 SEGUNDOS):

- ESCENA 1: EL GANCHO — LA WEB CON TELARAÑAS [00:00 - 00:07]
  - Frame 0.0s (Impacto visual inmediato sin fade-in): Plano medio de Carlos en su escritorio con cara de pánico/frustración sosteniendo una factura gigante de papel que dice: "FACTURA WEB: $1,500 USD". Su laptop abierta en el escritorio está cubierta de telarañas SVG reales con una pequeña araña balanceándose de un hilo y un letrero arriba que marca: "6 MESES DESPUÉS: 0 CLIENTES".
  - Acción animada: Una planta rodadora del desierto (tumbleweed) cruza rebotando por delante del mostrador mientras el teléfono de Carlos tiembla con polvo. Aparece una burbuja de diálogo tipo cómic sobre Carlos (`back.out`): "¡Pagué un dineral por mi web y no entra ni mi mamá!"
  - SFX: Golpe cómico de tambor/papel en 0.0s, viento de desierto/grillos a los 1.5s y pop de burbuja de cómic a los 3.0s.
  - Voz (Álvaro): "Carlos pagó una fortuna por su página web hace meses. Le dijeron que quedó preciosa... pero hoy tiene más telarañas que clientes."

- ESCENA 2: EL PROBLEMA — INVISIBLE EN CHATGPT Y GOOGLE [00:07 - 00:15]
  - Cámara y Acción: Zoom dinámico hacia la pantalla de la laptop de Carlos. Dentro de la pantalla se ve a dos muñequitos clientes preguntándole a un robot de ChatGPT y a una lupa gigante de Google: "¿A quién le compro?".
  - El robot de ChatGPT y la lupa de Google apuntan con flechas luminosas hacia una tienda vecina llena de gente ("Tu Competencia"), mientras la tienda de Carlos está hundida en el fondo bajo un yunque pesado que dice: "Carga Lenta: 4.8s / Invisible en IA". Carlos se agarra la cabeza con líneas de choque tipo cómic alrededor.
  - SFX: Whoosh de cámara a los 7.0s, sonido metálico pesado de yunque al caer a los 10.0s y timbre de error cómico a los 12.0s.
  - Voz (Álvaro): "Cuando alguien busca en Google o pregunta en ChatGPT a quién comprarle, recomiendan a su competencia. Su web es tan lenta que nadie la encuentra."

- ESCENA 3: EL RESCATE — ENTRA MEK DE AUTONOMEK [00:15 - 00:23]
  - Cámara y Acción: La pantalla brilla con un destello azul eléctrico y "Mek" (el robot de Autonomek) sale volando con una voltereta energética (`elastic.out`), rompiendo las telarañas de un rayo láser limpio.
  - Con líneas de acción estilo anime a toda velocidad, Mek ensambla bloques brillantes como piezas de Lego sobre la laptop de Carlos: un cohete verde que marca "Carga en 0.6s", una corona dorada de "#1 en Google" y un megáfono brillante de "Recomendado por ChatGPT". El velocímetro salta de rojo a verde brillante ("99/100").
  - Burbuja de diálogo de Mek con ojos de estrella: "¡Activando Ingeniería Autonomek!"
  - SFX: Destello energético y giro de robot a los 15.0s, clics veloces de piezas de Lego encajando a los 17.5s y sonido de turbina/cohete subiendo a los 20.0s.
  - Voz (Álvaro): "Hasta que llegó Autonomek. Reconstruimos su web desde cero para que abra en medio segundo y sea la primera que Google y ChatGPT recomiendan."

- ESCENA 4: EL RESULTADO Y LLAMADO A LA ACCIÓN [00:23 - 00:30]
  - Cámara y Acción: Regreso al plano general del escritorio. El teléfono de Carlos empieza a saltar de alegría sobre la mesa lanzando burbujas verdes de WhatsApp que flotan hacia arriba ("+1 Nuevo Cliente", "+1 Cita Agendada", "+1 Venta Cerrada") junto con confeti digital.
  - Carlos, ahora relajado y sonriente con una taza de café caliente, choca los cinco con el robot Mek mientras le caen unas gafas de sol sobre los ojos.
  - En la parte inferior y superior (respetando márgenes seguros verticales), aterriza un cartel limpio estilo cartoon con el logo de Autonomek y un botón vibrante de WhatsApp: "Audita tu web gratis en / autonomek.com".
  - SFX: Cascada de pops alegres de WhatsApp y caja registradora sutil a los 23.5s, choque de manos a los 26.0s y acorde triunfal de cierre al final.
  - Voz (Álvaro): "Ahora su WhatsApp no para de recibir clientes listos para comprar. Entra a autonomek punto com y pide hoy la auditoría gratis de tu web."

ENTREGABLE FINAL:

1. Confirma antes de escribir código que NO estás leyendo ni copiando nada de `2026-11-12-autonomek-intro` ni de `video-autonomek-web-invisible`.
2. Genera toda la composición en HTML/CSS/SVG/GSAP en 1080x1920 asegurando que Carlos, el robot Mek, el escritorio, las telarañas y los efectos cómic estén dibujados en SVG rico y ocupen bien el formato vertical sin espacios muertos.
3. Verifica visualmente los fotogramas clave (especialmente el Frame 0.0s con Carlos, la factura y las telarañas) y revisa la mezcla de audio (voz de Álvaro clara + música + SFX sincronizados).
4. Renderiza y entrega el archivo final en "2026-11-13-web-autonomek.mp4".

<!----------------------------------------------------------------------------------------------------->

/hyperframes Crea un video animado estilo caricatura 2D (cartoon) en formato vertical 9:16 (1080x1920 a 30fps) de ~30 segundos contando la historia de cómo un negocio pierde clientes de noche por no contestar WhatsApp y cómo el Agente de IA 24/7 de Autonomek cierra ventas en 1 segundo mientras la dueña duerme. Al finalizar, renderízalo en un archivo MP4 llamado "2026-11-13-whatsapp-24-7.mp4" listo para reproducir.

⚠️ REGLA CRÍTICA DE AISLAMIENTO Y ESCENARIO ÚNICO:

- PROHIBIDO leer, listar, inspeccionar o reutilizar código/SVG de `2026-11-12-autonomek-intro`, `video-autonomek-web-invisible`, `2026-11-13-web-autonomek` o cualquier carpeta previa del workspace.
- PROHIBIDO repetir el escenario de oficina con escritorio o el fondo crema del video anterior. Este video ocurre DE NOCHE (ambiente nocturno vibrante estilo cartoon) en un dormitorio acogedor + mostrador de recepción con ventana hacia el cielo estrellado.
- PROHIBIDO usar "cards planas de dashboard". Todo debe ser ilustración vectorial SVG 2D rica en personajes, objetos físicos animados, expresiones y efectos tipo cómic.

ESTILO VISUAL Y TÉCNICO (CARTOON 2D NOCTURNO VIBRANTE):

- Ilustración vectorial SVG limpia con contornos definidos (`stroke: #0F172A`, grosor 4px) y paleta contrastante: fondo azul medianoche estrellado `#1E1B4B` con paredes lavanda suave `#EEF2FF`, verde WhatsApp vibrante `#22C55E`, amarillo luna `#FACC15`, coral alerta `#FF6B6B` y cian eléctrico `#06B6D4`.
- Animaciones GSAP con peso físico (`back.out(1.7)` y `elastic.out(1, 0.5)`) para personajes, billetes con alas, teléfono saltando y sellos, manteniendo los números y textos clave firmes y legibles sin rebote en los dígitos.

PERSONAJES Y OBJETOS (DIBUJADOS DESDE CERO EN SVG):

1. "Sofía" (La Dueña del Negocio): Personaje femenino caricaturezco con pijama y antifaz de dormir en la frente, roncando con letras "Zzz" flotantes en su cama al inicio, y despertando feliz con el desayuno al final.
2. "Celular Gigante en la Mesa de Noche": Un smartphone ilustrado en 3/4 sobre una mesita con lámpara y reloj despertador digital rojo que marca "11:45 PM".
3. "Neo" (El Agente IA Recepcionista de Autonomek): Un robot cartoon carismático con auriculares de headset con micrófono, visor digital expresivo y cuatro brazos mecánicos veloces que escuchan audios, sellan pagos y agendan citas al mismo tiempo.

AUDIO, NARRADOR, MÚSICA Y EFECTOS DE SONIDO (SFX):

- Narración (Microsoft TTS): Genera primero la locución en español con `edge-tts` usando la voz exacta "es-ES-AlvaroNeural" (Álvaro, Español de España), ritmo natural (+0%) y tono envolvente y dinámico. Mide la duración exacta de cada frase y sincroniza la animación al audio real.
- Música de fondo (BGM): Cama musical animada con ritmo moderno (under -18dB con loop y voiceover carve para atenuarse bajo la voz de Álvaro).
- Efectos de sonido (SFX): Usa el paquete integrado de HyperFrames y Openverse sincronizados al milisegundo con cada objeto físico en pantalla ("each effect lands with the thing it belongs to").

GUION Y TIMELINE POR ESCENAS (~30 SEGUNDOS):

- ESCENA 1: EL GANCHO EN EL FRAME 0 — VENTAS VOLANDO A MEDIANOCHE [00:00 - 00:07]
  - Frame 0.0s (Impacto visual inmediato desde el fotograma 1): Habitación nocturna con gran ventana donde se ve la luna llena y un reloj digital gigante marcando en rojo: "11:45 PM · 14 CHATS SIN RESPONDER". Sofía duerme profundamente en su cama con letras "Zzz" saliendo, mientras en primer plano su celular sobre la mesa de noche vibra violentamente en rojo con humo y notificaciones acumuladas ("¿Precio?", "¿Tienen cupo?", "Envié audio 0:45").
  - Acción animada: De la pantalla del celular salen disparados 3 billetes verdes de dólar con alitas blancas de dibujo animado que se escapan volando por la ventana abierta hacia un letrero luminoso en la calle que dice "TU COMPETENCIA (ABIERTO)". Un contador arriba resta en vivo: "-$800 USD PERDIDOS HOY".
  - SFX: Alarma suave/vibración intensa de celular en 0.0s, sonido cómico de aleteo cuando los billetes se escapan por la ventana a los 2.5s y suspiro/ronquido suave.
  - Voz (Álvaro): "Son las once de la noche y Sofía está durmiendo. Pero su WhatsApp sigue sonando y cada cliente que nadie atiende... se va directo a comprarle a su competencia."

- ESCENA 2: EL CAOS DE LA MAÑANA — AUDIOS LARGOS Y CLIENTES ENOJADOS [00:07 - 00:14]
  - Cámara y Acción: Por la ventana el sol sube de golpe con un giro rápido (`whip-pan` vertical) cambiando la luz a "08:30 AM". Sofía se despierta con el pelo alborotado, toma el celular gigante y de la pantalla le salta en la cara una serpiente infinita de notas de voz de WhatsApp ("Audio 1:20", "Audio 2:10") y burbujas rojas de clientes furiosos: "¡Como no me respondiste, ya compré en otro lado!".
  - Aparece una burbuja de cómic sobre Sofía agarrándose la cabeza: "¡No puedo vivir pegada al celular día y noche!"
  - SFX: Canto de gallo/transición rápida a los 7.0s, resorte elástico (`boing`) cuando saltan las notas de voz a los 9.0s y timbre de error a los 11.5s.
  - Voz (Álvaro): "Cuando por fin responde por la mañana, ya es tarde. Tiene veinte audios acumulados y los clientes ya pagaron en otro lugar porque el primero que responde es el que vende."

- ESCENA 3: ENTRA NEO — EL AGENTE IA 24/7 EN 1 SEGUNDO [00:14 - 00:23]
  - Cámara y Acción: Vuelve a caer la noche estrellada, pero esta vez aterriza en la mesa de noche "Neo" (el robot de Autonomek con auriculares de recepcionista) dentro de una cápsula brillante verde y azul con un letrero: "AGENTE IA ACTIVO 24/7 · RESPUESTA EN 1.1s".
  - Zoom dinámico hacia una estación de control tipo cómic donde Neo hace 3 acciones físicas ultrarrápidas en secuencia con sus brazos mecánicos:
    1. Con una oreja parabólica gigante absorbe una nota de voz ("Audio 0:30") y la convierte al instante en texto claro.
    2. Con una lupa láser verde escanea la foto de un comprobante de transferencia bancaria y le estampa un sello físico gigante: "¡PAGO VALIDADO ✓!".
    3. Con su tercer brazo clava una ficha dorada en un calendario giratorio: "CITA AGENDADA: JUEVES 9:30 AM".
  - SFX: Aterrizaje energético futurista a los 14.0s, succión rápida del audio a los 16.5s, estampado pesado de sello de goma con chime de éxito a los 19.0s y clic de calendario a los 21.0s.
  - Voz (Álvaro): "Por eso conectó un Agente de IA de Autonomek en su WhatsApp. Ahora responde en un segundo a cualquier hora: escucha notas de voz, revisa comprobantes de pago y agenda citas en el calendario totalmente solo."

- ESCENA 4: DESPERTAR CON VENTAS Y LLAMADO A LA ACCIÓN [00:23 - 00:30]
  - Cámara y Acción: Amanece con rayos de sol cálidos. Sofía se estira feliz en la cama tomando jugo de naranja mientras el robot Neo le entrega una bandeja plateada con un reporte brillante que dice: "MIENTRAS DORMÍAS: / +12 CITAS AGENDADAS / +$1,450 USD EN VENTAS".
  - En la parte superior e inferior (respetando zonas seguras verticales), aterriza un banner cartoon limpio con el logo de Autonomek y un botón grande y pulsante de WhatsApp: "Pide el demo en tu WhatsApp / autonomek.com".
  - SFX: Sonido de caja registradora alegre ("cha-ching!") a los 24.0s, pops de confirmación a los 26.0s y cierre musical triunfal en el último fotograma.
  - Voz (Álvaro): "Hoy Sofía descansa tranquila y despierta con la agenda llena. Entra a autonomek punto com y prueba hoy mismo un agente de inteligencia artificial en tu WhatsApp."

ENTREGABLE FINAL:

1. Confirma antes de empezar que NO estás inspeccionando ni copiando archivos de `2026-11-12-autonomek-intro`, `video-autonomek-web-invisible` ni `2026-11-13-web-autonomek`.
2. Genera toda la composición en HTML/CSS/SVG/GSAP en 1080x1920 asegurando que la habitación nocturna, la ventana con la luna, los billetes con alas, Sofía y el robot Neo con auriculares estén dibujados en SVG expresivo.
3. Verifica el Frame 0.0s (Sofía durmiendo + reloj 11:45 PM + billetes escapando por la ventana + celular vibrando) para asegurar un gancho visual inmediato.
4. Revisa la mezcla de audio (voz de Álvaro clara + música con voiceover carve + SFX sincronizados) y renderiza el archivo final en "2026-11-13-whatsapp-24-7.mp4".

<!----------------------------------------------------------------------------------------------------->

/hyperframes Crea un video animado estilo caricatura 2D (cartoon) en formato vertical 9:16 (1080x1920 a 30fps) de ~30 segundos contando la historia de una empresa atrapada entre el caos de mil hojas de Excel rotas y el cobro eterno de licencias por usuario, y cómo Autonomek lo reemplaza por una máquina automatizada propia. Al finalizar, renderízalo en un archivo MP4 llamado "2026-11-13-adios-excel-autonomek.mp4" listo para reproducir.

⚠️ REGLA CRÍTICA DE AISLAMIENTO Y ESCENARIO NUEVO:

- PROHIBIDO leer, listar, inspeccionar o reutilizar código/SVG de `2026-11-12-autonomek-intro`, `video-autonomek-web-invisible`, `2026-11-13-web-autonomek`, `2026-11-13-whatsapp-24-7` o cualquier carpeta previa del workspace.
- PROHIBIDO usar escenarios de escritorios de oficina tradicionales, camas o tiendas nocturnas. Este video ocurre en una PLANTA DE OPERACIONES / BODEGA INDUSTRIAL CARTOON con cintas transportadoras, cajas, tuberías y grúas.
- PROHIBIDO hacer un video de "cards planas de dashboard". Todo debe ser ilustración vectorial SVG 2D con personajes, máquinas físicas, engranajes girando, vapor y física animada.

ESTILO VISUAL Y TÉCNICO (CARTOON 2D INDUSTRIAL / FÁBRICA ANIMADA):

- Ilustración vectorial SVG con contornos gruesos definidos (`stroke: #18181B`, grosor 4px) y paleta industrial vibrante: fondo gris cálido concreto `#F4F4F5` con vigas amarillo precaución `#FACC15`, verde hoja de cálculo `#16A34A`, rojo alarma `#EF4444`, naranja mecánico `#F97316` y azul titanio `#2563EB`.
- Animaciones GSAP con rebote físico (`back.out(1.7)` y `elastic.out(1, 0.5)`) para tentáculos de papel, cajas en la cinta transportadora, martillos y engranajes, manteniendo los textos y cifras sin rebote para lectura perfecta.

PERSONAJES Y MÁQUINAS (DIBUJADOS DESDE CERO EN SVG):

1. "Don Martín" (El Jefe de Operaciones): Personaje caricaturezco con casco amarillo de ingeniero, bigote expresivo y tabla sujetapapeles, intentando apagar incendios operativos.
2. "El Monstruo de las Hojas de Cálculo": Una criatura cómica formada por cintas verdes de celdas de Excel enredadas que escupe carteles de error `#¡REF!` y `#¡VALOR!`.
3. "El Peaje de Licencias": Un parquímetro/tragamonedas con ojos maliciosos que cobra `"$50 USD / MES POR CADA EMPLEADO"`.
4. "La Máquina Central Autonomek": Un motor limpio azul y esmeralda con bandas transportadoras automáticas, brazos robóticos que estampan facturas DIAN y un letrero dorado: `"100% TUYO · $0 EN LICENCIAS"`.

AUDIO, NARRADOR, MÚSICA Y EFECTOS DE SONIDO (SFX):

- Narración (Microsoft TTS): Genera primero la locución en español con `edge-tts` usando la voz exacta "es-ES-AlvaroNeural" (Álvaro, Español de España), ritmo natural (+0%) y tono enérgico. Mide la duración de cada frase y sincroniza la animación al audio real.
- Música de fondo (BGM): Cama musical rítmica estilo fábrica/ingeniería moderna (under -18dB con loop y voiceover carve para bajar bajo la voz de Álvaro).
- Efectos de sonido (SFX): Usa el paquete integrado de HyperFrames y Openverse sincronizados con cada choque, alarma, tragamonedas, aspiradora y banda transportadora.

GUION Y TIMELINE POR ESCENAS (~30 SEGUNDOS):

- ESCENA 1: EL GANCHO EN EL FRAME 0 — EL MONSTRUO DEL EXCEL ROTO [00:00 - 00:07]
  - Frame 0.0s (Impacto visual inmediato desde el fotograma 1): En medio de una bodega con cintas transportadoras detenidas, Don Martín (con casco amarillo y gotas de sudor) está atrapado por los tentáculos verdes de papel de un "Monstruo de Excel Gigante" que lanza chispas y carteles rojos: `"ERROR #¡REF! · ARCHIVO_FINAL_V19.XLSX"`. Arriba cuelga una sirena industrial roja encendida: `"18 HORAS PERDIDAS COPIANDO Y PEGANDO"`.
  - Acción animada: Cajas de pedidos chocan entre sí en la banda transportadora rota mientras vuelan hojas sueltas y aparece una burbuja de cómic sobre Don Martín: `"¡Alguien borró una fórmula y se dañó toda la facturación!"`
  - SFX: Sirena corta de fábrica + choque cómico de cajas en 0.0s, chisporroteo eléctrico a los 2.5s y pop de burbuja de diálogo a los 4.0s.
  - Voz (Álvaro): "En la empresa de Martín todo se maneja en veinte hojas de Excel pegadas con babas. Basta con que alguien borre una celda para que colapse la bodega y la facturación."

- ESCENA 2: EL SEGUNDO DOLOR — EL PEAJE DE LAS LICENCIAS POR USUARIO [00:07 - 00:14]
  - Cámara y Acción: Paneo lateral rápido (`whip-pan`) hacia una puerta de metal donde 5 empleados con casco hacen fila para trabajar, pero un "Parquímetro Tragamonedas Gigante" les bloquea el paso con una barrera y les aspira billetes del bolsillo mostrando en su pantalla: `"SOFTWARE ALQUILADO: COBRO POR CADA USUARIO / -$13,500 USD AL AÑO"`.
  - Don Martín se lleva las manos al casco viendo su billetera vacía con una polilla saliendo.
  - SFX: Giro rápido a los 7.0s, sonido de tragamonedas tragando monedas a los 9.0s y timbre de bloqueo a los 11.5s.
  - Voz (Álvaro): "Y cuando intentó comprar un programa comercial, le querían cobrar una mensualidad eterna en dólares por cada empleado nuevo que contratara."

- ESCENA 3: LA TRANSFORMACIÓN — LA MÁQUINA PROPIA DE AUTONOMEK [00:14 - 00:23]
  - Cámara y Acción: Desde el techo de la planta baja una grúa magnética gigante de Autonomek que aplasta y recicla al monstruo de Excel y al parquímetro cobrador, instalando de golpe (`elastic.out`) el **"Motor Central Autonomek"** conectado por tuberías luminosas.
  - La banda transportadora arranca a toda velocidad (`0.3s Sync`):
    1. Entra una caja por el tubo de `"WhatsApp"`,
    2. Un brazo mecánico le estampa en automático `"Factura Emitida + PDF en 0.3s"`,
    3. Otro brazo actualiza el contador de `"Inventario Bodega: Exacto"` sin que ningún humano toque un teclado.
  - En el centro del motor brilla una placa metálica atornillada: `"100% PROPIEDAD TUYA · USUARIOS ILIMITADOS $0"`.
  - SFX: Golpe hidráulico pesado y arranque de turbina limpia a los 14.0s, estampado neumático veloz (`pff-tock!`) a los 17.5s y chime de sincronización a los 20.5s.
  - Voz (Álvaro): "Con Autonomek reemplazó el caos por su propia plataforma a la medida. Ahora cuando entra una venta, la factura, el contrato y el inventario de bodega se actualizan solos en medio segundo, sin pagar ni un peso en licencias por usuario."

- ESCENA 4: CIERRE Y LLAMADO A LA ACCIÓN [00:23 - 00:30]
  - Cámara y Acción: Plano general de la planta funcionando como un reloj suizo. Don Martín está recostado feliz tomando café junto a una pantalla verde que marca: `"-85% TRABAJO MANUAL · 0 ERRORES HUMANOS"`.
  - En la parte inferior y superior (respetando márgenes seguros verticales), aterriza un cartel industrial limpio con el logo de Autonomek y un botón vibrante de WhatsApp: `"Automatiza tu operación en / autonomek.com"`.
  - SFX: Zumbido armónico de fábrica perfecta a los 23.5s, pops de interfaz a los 25.5s y acorde final contundente al terminar.
  - Voz (Álvaro): "Deja de sufrir con hojas de Excel rotas y softwares alquilados. Entra a autonomek punto com y diseñemos el sistema propio de tu empresa."

ENTREGABLE FINAL:

1. Confirma antes de empezar que NO estás leyendo ni copiando código de ninguna carpeta anterior del workspace.
2. Genera toda la composición en HTML/CSS/SVG/GSAP en 1080x1920 dibujando en SVG rico a Don Martín con su casco, el monstruo de celdas de Excel, el tragamonedas de licencias y la banda transportadora con brazos robóticos.
3. Verifica que el Frame 0.0s muestre inmediatamente a Don Martín atrapado en las cintas de Excel con el cartel `"ERROR #¡REF!"` para enganchar desde el primer segundo.
4. Revisa la mezcla de audio (voz de Álvaro clara + música con voiceover carve + SFX industriales sincronizados) y renderiza en "2026-11-13-adios-excel-autonomek.mp4".

<!----------------------------------------------------------------------------------------------------->

/hyperframes Crea un video animado estilo caricatura 2D (cartoon) en formato vertical 9:16 (1080x1920 a 30fps) de ~30 segundos contando la historia de un gerente que "pilotea su empresa a ciegas" entre tormentas porque no tiene sus números al día, y cómo Autonomek le instala un radar automático que le envía el reporte completo a su WhatsApp cada mañana. Al finalizar, renderízalo en un archivo MP4 llamado "2026-11-29-piloto-ciegas-autonomek.mp4" listo para reproducir.

⚠️ REGLA CRÍTICA DE AISLAMIENTO Y ESCENARIO COMPLETAMENTE NUEVO:

- PROHIBIDO leer, listar, inspeccionar o reutilizar código/SVG de `2026-11-12-autonomek-intro`, `video-autonomek-web-invisible`, `2026-11-13-web-autonomek`, `2026-11-13-whatsapp-24-7`, `2026-11-13-adios-excel-autonomek` ni ninguna carpeta previa del workspace.
- PROHIBIDO repetir oficinas, camas, mostradores o bodegas. Este video ocurre EN EL AIRE, dentro y fuera de la cabina de una avioneta caricaturesca volando entre nubes tormentosas que luego se despejan a un cielo azul soleado.
- PROHIBIDO hacer "cards planas de dashboard". Todo debe ser ilustración vectorial SVG 2D con personajes expresivos, cabina de avión, palancas, nubes en movimiento parallax, rayos y física animada.

ESTILO VISUAL Y TÉCNICO (CARTOON 2D DE AVIACIÓN):

- Ilustración vectorial SVG limpia con contornos gruesos definidos (`stroke: #0F172A`, grosor 4px) y transición de paleta: inicia en gris tormenta `#334155` con rayos amarillo alerta `#FACC15` y rojo alarma `#EF4444`, y se transforma en cielo celeste brillante `#38BDF8`, nubes blancas `#F8FAFC` y verde radar `#10B981`.
- Física y profundidad HyperFrames: aplica peso y rebote (`back.out(1.7)` y `elastic.out(1, 0.5)`) solo a objetos físicos y personajes (turbulencia de la avioneta, manos, calculadoras, gafas de aviador); nunca apliques rebote a números ni textos clave. Usa efecto de profundidad (parallax) donde las nubes lejanas pasan lento y una nube cercana cruza rápido frente a la cabina.

PERSONAJES Y OBJETOS (DIBUJADOS DESDE CERO EN SVG):

1. "Roberto" (El Gerente Piloto): Personaje caricaturezco con chaqueta de aviador y gorra de piloto, llevando al inicio una venda negra atada sobre los ojos mientras agarra el timón temblando, y al final usando gafas de sol de aviador súper tranquilo.
2. "El Copiloto Estresado": Personaje con corbata torcida haciendo malabares con 3 calculadoras echando humo y papeles sueltos volando por la cabina.
3. "El Panel de Control de la Avioneta": Lleno de relojes rotos con signos de interrogación (`?`) y luces rojas parpadeando al inicio, que luego se convierte en una pantalla limpia con radar verde y un teléfono de WhatsApp brillante.

AUDIO, NARRADOR, MÚSICA Y EFECTOS DE SONIDO (SFX):

- Narración (Microsoft TTS): Genera primero la locución en español con `edge-tts` usando la voz exacta "es-ES-AlvaroNeural" (Álvaro, Español de España), ritmo natural (+0%) y tono dinámico. Mide la duración exacta de cada frase y sincroniza cada escena al audio real.
- Música de fondo (BGM): Cama musical aventurera y moderna (under -18dB con atributo `loop` y voiceover carve para atenuarse bajo la voz de Álvaro).
- Efectos de sonido (SFX): Usa el set integrado de HyperFrames y Openverse para que cada efecto aterrice exactamente con su acción visual (motor de avioneta/turbulencia, alarma de cabina, trueno, tintineo de WhatsApp y viento suave despejado).

GUION Y TIMELINE POR ESCENAS (~30 SEGUNDOS):

- ESCENA 1: EL GANCHO EN EL FRAME 0 — PILOTEANDO A CIEGAS [00:00 - 00:07]
  - Frame 0.0s (Impacto visual inmediato sin fade-in): Interior de la cabina de una avioneta agitándose por turbulencia entre nubes grises y rayos. Roberto está piloteando literalmente con una venda negra tapándole los ojos, agarrando el timón con fuerza mientras la luz roja del tablero parpadea con el texto: `"MODO: ADIVINANDO SIN DATOS"`.
  - Acción animada: El copiloto al lado hace malabares con calculadoras echando humo y recibos volando. Sobre Roberto salta una burbuja de cómic (`back.out`): `"¿CUÁNTO VENDIMOS AYER?!"` y el copiloto responde gritando: `"¡TE LO TENGO EN 3 DÍAS!"`.
  - SFX: Alarma corta de cabina + sonido de turbulencia y viento en 0.0s, trueno cómico a los 2.5s y pop de burbujas a los 3.5s.
  - Voz (Álvaro): "Dirigir tu empresa sin ver los números al día es como pilotear un avión con los ojos vendados. Preguntas cuánto vendieron ayer... y te responden que el reporte estará listo el viernes."

- ESCENA 2: LA TORMENTA — DECISIONES TARDE Y FUGAS DE DINERO [00:07 - 00:14]
  - Cámara y Acción: Transición rápida (`whip-pan` de 0.3s) hacia el tablero roto de la avioneta. Tres indicadores redondos analógicos tienen las agujas girando locas sin control con etiquetas: `"VENTAS: ???"`, `"CARTERA POR COBRAR: ???"` y `"GASTOS: ???"`.
  - Por la ventanilla se ve una nube gigante en forma de signo de pesos rojo que casi golpea el ala mientras el avión da un bajón brusco y saltan tuercas sueltas.
  - SFX: Whoosh rápido a los 7.0s, sonido de resortes/agujas girando sin control a los 8.5s y bocina de alerta a los 11.5s.
  - Voz (Álvaro): "Cuando por fin te pasan un archivo armado a mano, ya pasaron días. No sabes qué vendedor cerró más, quién te debe plata ni por dónde se está fugando el dinero."

- ESCENA 3: EL RADAR AUTOMÁTICO DE AUTONOMEK EN WHATSAPP [00:14 - 00:23]
  - Cámara y Acción: Zoom dinámico (`cinematic-zoom` de 0.4s) hacia el cielo: la avioneta atraviesa las nubes grises y sale de golpe a un cielo azul radiante y soleado. Una mano mecánica con el logo de Autonomek le quita la venda de los ojos a Roberto y le coloca unas gafas de aviador brillantes.
  - A las 16.5s aparece en el centro del tablero un teléfono de WhatsApp con un reloj que marca `"07:00 AM · REPORTE DIARIO AUTOMÁTICO"` y un radar verde escaneando limpio. Aterrizan tres líneas claras en el mensaje (sin rebote en los números):
    1. `"Ventas de ayer: +$4,850 USD ✓"`
    2. `"Cartera cobrada hoy: 94% ✓"`
    3. `"Mejor asesor del día: Laura M. ★"`
  - SFX: Whoosh brillante rompiendo las nubes a los 14.0s, notificación limpia de WhatsApp a los 16.5s y tres chimes suaves ascendentes sincronizados con cada dato a los 18.0s, 19.5s y 21.0s.
  - Voz (Álvaro): "Con Autonomek conectamos tus ventas, tu facturación y tu equipo para que cada mañana a las siete en punto te llegue un resumen exacto directo a tu WhatsApp, sin pedirle nada a nadie."

- ESCENA 4: VUELO EN PILOTO AUTOMÁTICO Y LLAMADO A LA ACCIÓN [00:23 - 00:30]
  - Cámara y Acción: Plano exterior e interior relajado de la avioneta volando suave y estable entre nubes blancas con cielo celeste. Roberto activa una palanca verde brillante que dice `"CONTROL TOTAL"`, se recuesta sonriente con su café y el copiloto celebra tirando las viejas calculadoras con paracaídas por la ventana.
  - En la parte superior e inferior (respetando márgenes seguros verticales), aterriza el cartel limpio con el logo de Autonomek y un botón vibrante de WhatsApp: `"Toma el control hoy en / autonomek.com"`.
  - SFX: Clic mecánico satisfactorio de palanca a los 23.5s, pop del botón de WhatsApp a los 26.5s y acorde musical limpio que cierra a propósito con el último fotograma.
  - Voz (Álvaro): "Deja de tomar decisiones a ciegas. Entra a autonomek punto com y ten el control total de tu negocio en la palma de tu mano."

ENTREGABLE FINAL Y VERIFICACIÓN:

1. Confirma antes de empezar que NO estás leyendo ni copiando código de ninguna carpeta anterior del workspace.
2. Genera toda la composición en HTML/CSS/SVG/GSAP en 1080x1920 dibujando en SVG rico la cabina, Roberto con su venda/gafas de aviador, el copiloto con las calculadoras humeantes, las nubes en parallax y el tablero de control.
3. Verifica visualmente el Frame 0.0s (Roberto vendado al timón + `"¿CUÁNTO VENDIMOS AYER?!"` + cabina en turbulencia) para asegurar retención instantánea.
4. Revisa la mezcla de audio ("check the mix": voz de Álvaro nítida sobre la música con voiceover carve, cada SFX aterrizando en su acción exacta y cierre musical limpio) y renderiza en "2026-11-29-piloto-ciegas-autonomek.mp4".

```[cite: 3, 8, 10]

¿Quieres que hagamos también el de alguna de las otras ideas (como la finca con las dos familias peleándose en la piscina o la clínica en llamas), o pruebas primero cómo queda esta avioneta?

<!----------------------------------------------------------------------------------------------------->

/hyperframes Crea un video animado estilo caricatura 2D (cartoon) en formato vertical 9:16 (1080x1920 a 30fps) de ~30 segundos contando la historia de un dueño de negocio aterrorizado porque un chatbot genérico le inventa precios y regala descuentos a los clientes, y cómo Autonomek instala un Agente IA conectado a su catálogo oficial (0% precios inventados). Al finalizar, renderízalo en un archivo MP4 llamado "2026-11-30-bot-pinocho-autonomek.mp4" listo para reproducir.

⚠️ REGLA CRÍTICA DE AISLAMIENTO Y ESCENARIO TOTALMENTE NUEVO:
- PROHIBIDO leer, listar, inspeccionar o reutilizar código/SVG de `2026-11-12-autonomek-intro`, `video-autonomek-web-invisible`, `2026-11-13-web-autonomek`, `2026-11-13-whatsapp-24-7`, `2026-11-13-adios-excel-autonomek`, `2026-11-29-piloto-ciegas-autonomek` ni ninguna carpeta previa del workspace.
- PROHIBIDO repetir oficinas, dormitorios, bodegas o cabinas de avión. Este video ocurre en un SHOWROOM / TIENDA DE EXHIBICIÓN VIBRANTE con piso brillante en perspectiva, reflectores de techo, cordones de terciopelo rojo, podios de productos y etiquetas gigantes de precios.
- PROHIBIDO hacer "cards planas de dashboard". Todo debe ser ilustración vectorial SVG 2D rica en personajes, física animada, expresiones exageradas y efectos tipo cómic.

ESTILO VISUAL Y TÉCNICO (CARTOON 2D SHOWROOM):
- Ilustración vectorial SVG limpia con contornos oscuros definidos (`stroke: #0F172A`, grosor 4px) y paleta brillante estilo tienda moderna: fondo blanco perlado y lila claro `#F5F3FF` con haces de luz cálida `#FEF08A`, rojo oferta/alerta `#EF4444`, morado eléctrico `#7C3AED`, azul Autonomek `#2563EB` y verde verificación `#10B981`.
- Física HyperFrames: aplica rebote expresivo (`back.out(1.7)` y `elastic.out(1, 0.5)`) únicamente a personajes y objetos físicos (la nariz larga del robot, las etiquetas colgantes, las cajas de productos y el candado de la bóveda); mantén los números y precios firmes sin rebote para lectura instantánea.

PERSONAJES Y OBJETOS (DIBUJADOS DESDE CERO EN SVG):
1. "Bot Pinocho" (El Chatbot Genérico): Un robot barato de hojalata color gris oxidado con antenas torcidas, ojos bizcos y una nariz de madera caricaturesca que crece cada vez que inventa un precio.
2. "Mateo" (El Dueño del Showroom): Personaje caricaturezco con chaleco elegante y corbatín, que pasa de desmayarse del susto al inicio a celebrar confiado al final.
3. "La Bóveda de Catálogo Oficial": Una caja fuerte brillante con documentos de `"LISTA DE PRECIOS OFICIAL 2026"` que se conecta directamente al nuevo Agente IA de Autonomek (robot pulido azul y verde con visor de escáner).

AUDIO, NARRADOR (ELEVENLABS - LIAM), MÚSICA Y EFECTOS DE SONIDO (SFX):
- Narración (ElevenLabs TTS): Genera primero la locución en español utilizando **ElevenLabs** con la voz exacta **"Liam"** (usando el modelo multilingüe `eleven_multilingual_v2` para pronunciación natural y fluida en español, ritmo dinámico y tono cercano y persuasivo). Mide la duración exacta de cada frase y sincroniza todas las escenas al audio real antes de renderizar.
- Música de fondo (BGM): Cama musical alegre, pícara al inicio y tecnológica-triunfal en la segunda mitad (under -18dB con `loop` y `voiceover carve` para que baje automáticamente bajo la voz de Liam).
- Efectos de sonido (SFX): Usa el set integrado de HyperFrames y Openverse para sincronizar cada acción física (sonido cómico de madera estirándose cuando crece la nariz, caja registradora rota, sirena corta, candado metálico cerrando y pops limpios de confirmación).

GUION Y TIMELINE POR ESCENAS (~30 SEGUNDOS):

- ESCENA 1: EL GANCHO EN EL FRAME 0 — EL BOT QUE REGALA TU NEGOCIO [00:00 - 00:07]
  - Frame 0.0s (Impacto visual inmediato desde el fotograma 1): En medio del showroom iluminado hay un producto estrella en un podio con etiqueta gigante que dice: `"PRECIO REAL: $2,000 USD"`. Justo al lado, el "Bot Pinocho" de hojalata tiene una nariz gigante de madera creciendo hacia el cliente mientras sostiene un cartel rojo que dice: `"¡LLÉVATELO POR $50 Y ENVÍO GRATIS!"`. Detrás, Mateo se agarra la cabeza con ojos en espiral y humo saliendo de las orejas.
  - Acción animada: La nariz del Bot Pinocho se estira dos veces más con un efecto elástico mientras le salen chispas de la cabeza y el cliente feliz sale corriendo con el producto bajo el brazo. Arriba cuelga una etiqueta gigante: `"EL MIEDO #1 CON LA IA: QUE INVENTE PRECIOS"`.
  - SFX: Sonido cómico de resorte/madera estirándose en 0.0s, alarma corta de error a los 2.5s y pasos veloces de caricatura escapando a los 4.5s.
  - Voz (ElevenLabs - Liam): "El mayor miedo de poner inteligencia artificial en tu WhatsApp es que el bot se vuelva loco, invente precios y termine regalando tus productos."

- ESCENA 2: POR QUÉ FALLAN LOS BOTS BARATOS [00:07 - 00:14]
  - Cámara y Acción: Zoom rápido (`whip-pan`) hacia la cabeza abierta del Bot Pinocho: adentro solo hay un dado rodando al azar y una bola mágica de la suerte que escupe respuestas locas en burbujas rojas (`"¿Stock? ¡Sí, tengo un millón!"`, `"Descuento del 90% hoy"`).
  - Mateo agita una carpeta de `"TARIFAS REALES"` gritando en una burbuja de cómic: `"¡PERO SI ESO NI EXISTE EN MI CATÁLOGO!"`.
  - SFX: Whoosh rápido a los 7.0s, sonido de dados rodando y timbre de casino roto a los 9.0s, y pop de burbuja a los 11.5s.
  - Voz (ElevenLabs - Liam): "Eso pasa con los bots baratos que responden adivinando. No conocen tu inventario, no leen tus tarifas reales y te meten en problemas con tus clientes."

- ESCENA 3: LA SOLUCIÓN AUTONOMEK — CONECTADO A TU CATÁLOGO REAL [00:14 - 00:23]
  - Cámara y Acción: Transición limpia (`cinematic-zoom` de 0.4s): una escoba mecánica barre al Bot Pinocho fuera del escenario y aterriza en el podio el **Agente IA de Autonomek**, conectado por un cable luminoso verde directo a la **"Bóveda de Catálogo Oficial"**.
  - Un cliente pregunta en una burbuja: `"¿Cuánto vale y tienen disponibilidad?"`. El Agente IA lanza un haz de escáner láser hacia la bóveda, saca exactamente la ficha oficial (`Tarifas_2026.pdf`) y responde en `"1.1s"` con un sello verde brillante: `"PRECIO EXACTO: $2,000 USD · 0% PRECIOS INVENTADOS ✓"`.
  - Si el cliente pregunta algo fuera del catálogo, el robot levanta un escudo limpio: `"Te paso con un asesor humano ✓"`.
  - SFX: Barrido cómico y aterrizaje futurista a los 14.0s, clic de conexión de bóveda a los 16.5s, escaneo láser suave a los 18.5s y chime cristalino de confirmación a los 20.5s.
  - Voz (ElevenLabs - Liam): "En Autonomek conectamos tu agente directamente a tus documentos, precios e inventario oficial. Responde en un segundo con cifras exactas, nunca inventa nada y si algo se sale de guion, te pasa el cliente al instante."

- ESCENA 4: SHOWROOM VENDIENDO Y LLAMADO A LA ACCIÓN [00:23 - 00:30]
  - Cámara y Acción: Regreso al plano general del showroom reluciente. Mateo sonríe relajado junto al podio mientras el Agente IA atiende a tres clientes felices a la vez con checks verdes de `"VENTA EXACTA ✓"` y billetes cayendo ordenadamente en la caja registradora.
  - En las zonas seguras superior e inferior aterriza el cartel limpio con el logo de Autonomek y un botón vibrante de WhatsApp: `"Prueba tu Agente IA exacto en / autonomek.com"`.
  - SFX: Caja registradora satisfactoria ("cha-ching!") a los 23.5s, pops suaves de confirmación a los 26.0s y acorde musical limpio que cierra a propósito en el último fotograma.
  - Voz (ElevenLabs - Liam): "Vende las veinticuatro horas con total tranquilidad y cero errores. Entra a autonomek punto com y prueba cómo respondería tu propio agente."

ENTREGABLE FINAL Y VERIFICACIÓN:
1. Confirma antes de empezar que NO estás leyendo ni copiando archivos de ninguna carpeta previa del workspace.
2. Genera el audio con **ElevenLabs** usando la voz **"Liam"** en español (`eleven_multilingual_v2`) y ajusta los tiempos de cada escena a la duración real de la locución.
3. Verifica visualmente el Frame 0.0s (Bot Pinocho con nariz larga + cartel `"$50 Y ENVÍO GRATIS"` vs `"PRECIO REAL: $2,000 USD"` + Mateo en pánico) para asegurar impacto instantáneo.
4. Revisa la mezcla de audio ("check the mix": voz de Liam clara sobre la música con voiceover carve y cada SFX en su cuadro exacto) y renderiza el archivo final en "2026-11-30-bot-pinocho-autonomek.mp4".

<!----------------------------------------------------------------------------------------------------->

/hyperframes Crea un video animado estilo caricatura 2D (cartoon) en formato vertical 9:16 (1080x1920 a 30fps) de ~30 segundos contando la historia científica y curiosa de "La Miel Eterna" (por qué la miel encontrada en tumbas egipcias de hace 3,000 años sigue siendo comestible). Al finalizar, renderízalo en un archivo MP4 llamado "cartoon-miel-eterna.mp4" listo para reproducir.

⚠️ REGLA CRÍTICA DE AISLAMIENTO Y TEMA INDEPENDIENTE:
- PROHIBIDO leer, listar, inspeccionar o reutilizar código/SVG de cualquier carpeta previa del workspace. Crea este proyecto desde cero.
- PROHIBIDO usar "cards planas de dashboard" o fondos vacíos. Todo el video debe ser una historia ilustrada viva tipo Cartoon 2D con personajes vectoriales SVG completos, expresiones exageradas, objetos físicos animados y efectos tipo cómic.

RITMO SIN SILENCIOS Y AUDIO (ELEVENLABS - LIAM):
- Narración: Genera primero la locución en español usando **ElevenLabs** con la voz exacta **"Liam"** (modelo `eleven_multilingual_v2`), tono intrigante, ágil y divertido.
- Cero vacíos de silencio: Mide la duración exacta de cada frase generada y encadena las transiciones (`whip-pan` y `cinematic-zoom` de 0.3s) justo al terminar cada oración para que el ritmo sea continuo y retenga al espectador.
- Música de fondo (BGM): Cama musical aventurera/misteriosa al inicio que pasa a alegre y científica en la mitad (under -18dB con `loop` y `voiceover carve` para atenuarse bajo la voz de Liam).
- Efectos de sonido (SFX): Sincronizados al milisegundo con cada acción física (piedra deslizándose, sonido mágico de brillo, bacterias encogiéndose, aleteo turbo de abeja y tintineo final).

ESTILO VISUAL Y TÉCNICO (CARTOON 2D AVENTURA + CIENCIA):
- Ilustración vectorial SVG rica con contornos oscuros definidos (`stroke: #1C1917`, grosor 4px) y paleta cálida y vibrante: arena egipcia `#FEF3C7`, dorado miel brillante `#F59E0B`, ámbar profundo `#B45309`, piedra antigua `#44403C`, verde bacteria `#84CC16` y azul agua/ciencia `#0EA5E9`.
- Física HyperFrames: Aplica rebote físico (`back.out(1.7)` y `elastic.out(1, 0.5)`) solo a personajes y objetos físicos (cuchara, bacterias, abejas, frasco); mantén los textos y números clave firmes sin rebote para lectura instantánea. Respeta las zonas seguras verticales de Reels/TikTok.

PERSONAJES Y ESCENARIOS (DIBUJADOS DESDE CERO EN SVG):
1. "El Arqueólogo": Personaje caricaturezco con sombrero de explorador, linterna en la frente y ojos enormes de asombro.
2. "Las Bacterias Villanas": Pequeños monstruos verdes microscópicos con tenedores y cuchillos intentando comerse la miel.
3. "La Abeja Química": Una abeja cartoon con gafas de laboratorio y alas que giran como hélices de ventilador.

GUION Y TIMELINE POR ESCENAS (~30 SEGUNDOS):

- ESCENA 1: EL GANCHO EN EL FRAME 0 — MIEL DE 3,000 AÑOS [00:00 - 00:07]
  - Frame 0.0s (Impacto visual inmediato sin fade-in): Interior de una tumba egipcia con jeroglíficos en las paredes. El arqueólogo acaba de destapar una vasija antigua que irradia luz dorada. Sostiene una cuchara llena de miel brillante frente a su boca mientras arriba brilla un sello gigante: `"3,000 AÑOS DE ANTIGÜEDAD · ¡TODAVÍA COMESTIBLE!"`.
  - Acción animada: Al lado de la vasija, una manzana y un pan antiguos se deshacen en polvo con calaveras cómicas, pero la miel sigue intacta y reluciente. El arqueólogo la prueba y sus ojos se convierten en estrellas doradas.
  - SFX: Golpe seco misterioso y brillo mágico en 0.0s, sonido de polvo desmoronándose a los 2.5s y "mmm!" / chime feliz a los 4.5s.
  - Voz (Liam): "En tumbas egipcias de hace tres mil años encontraron vasijas de miel... y lo más loco es que hoy todavía te la puedes comer."

- ESCENA 2: EL MUNDO MICROSCÓPICO — LA TRAMPA MORTAL PARA BACTERIAS [00:07 - 00:15]
  - Cámara y Acción: Zoom profundo (`cinematic-zoom` de 0.35s) entrando directo dentro de una gota gigante de miel dorada.
  - Tres bacterias verdes furiosas con cuchillo y tenedor se lanzan a nadar para pudrirla, pero al tocar la miel ocurren dos efectos físicos rápidos:
    1. La miel les absorbe toda el agua (se encogen como pasas secas con un cartel: `"CASI 0% AGUA"`).
    2. Burbujas brillantes de ácido las electrocutan cómicamente sacándolas volando (`"PH ÁCIDO + PERÓXIDO NATURAL"`).
  - SFX: Whoosh líquido al entrar a la gota a los 7.0s, sonido cómico de succión/encogimiento a los 9.5s y zap eléctrico caricaturesco a los 12.5s.
  - Voz (Liam): "La miel es prácticamente inmortal porque casi no tiene agua, es muy ácida y contiene antisépticos naturales. Cualquier bacteria que intenta vivir ahí... muere al instante."

- ESCENA 3: EL SECRETO DE LAS ABEJAS [00:15 - 00:23]
  - Cámara y Acción: Paneo rápido (`whip-pan` de 0.3s) hacia un panal hexagonal luminoso. La "Abeja Química" con gafas de laboratorio aletea a velocidad turbo (con líneas de acción estilo anime) evaporando gotitas de agua que salen volando del néctar, mientras un medidor baja hasta `"<18% HUMEDAD ✓"`.
  - Luego, la abeja sella la celda hexagonal con una tapa de cera dorada estampando un candado brillante: `"SELLADO AL VACÍO NATURAL"`.
  - SFX: Giro rápido a los 15.0s, zumbido turbo de ventilador/aleteo a los 16.5s y clic hermético de sello a los 20.5s.
  - Voz (Liam): "El secreto son las abejas: baten sus alas como ventiladores para quitarle la humedad al néctar, le añaden enzimas mágicas y lo sellan con cera hermética."

- ESCENA 4: EL MITO DE LA CRISTALIZACIÓN Y CIERRE [00:23 - 00:30]
  - Cámara y Acción: Transición ágil a una cocina moderna soleada. Un frasco de miel pura está sobre el mesón con un reloj de arena girando rápido (`"1000 a.C. -> 2026"`).
  - La miel se cristaliza un segundo con cara de susto, pero un chorro de agua tibia la derrite de vuelta a oro líquido reluciente con el letrero: `"SI SE CRISTALIZA, NO ESTÁ DAÑADA · ¡ES PURA!"`.
  - En la parte superior e inferior (respetando zonas seguras verticales), aterriza la pregunta final para comentarios: `"¿Te atreverías a probar miel de 3,000 años? / Comenta 👇"`.
  - SFX: Whoosh limpio a los 23.0s, sonido brillante de cristales derritiéndose a los 25.5s y acorde musical limpio cerrando exactamente con el último fotograma.
  - Voz (Liam): "Así que si tu miel se cristaliza, no la botes: solo ponla en agua tibia. Dime en los comentarios, ¿te atreverías a probar miel de hace tres mil años?"

ENTREGABLE FINAL Y VERIFICACIÓN:
1. Confirma antes de empezar que NO estás leyendo ni copiando código de ninguna carpeta anterior del workspace.
2. Genera el audio con **ElevenLabs** usando la voz **"Liam"** (`eleven_multilingual_v2`) y ajusta las duraciones exactas de cada escena a la voz para eliminar cualquier silencio muerto.
3. Verifica visualmente el Frame 0.0s (tumba egipcia + arqueólogo probando miel brillante + sello `"3,000 AÑOS · ¡TODAVÍA COMESTIBLE!"`) y la mezcla final de audio (voz clara + música con voiceover carve + SFX exactos).
4. Renderiza y entrega el archivo final en "cartoon-miel-eterna.mp4".

<!----------------------------------------------------------------------------------------------------->

/.agents\skills\motion-designer /.agents\skills\videos-explicativos-claude

Quiero rehacer y mejorar radicalmente el apartado visual del video en `reels\2026-12-11-v2-informes-manuales`. El concepto, el guion y el audio están bien, pero el resultado visual actual es inaceptable: es la misma caja oscura estática durante casi todo el video, no parece un Excel real y el diagrama final se ve amateur.

DIAGNÓSTICO DE LO QUE DEBES ELIMINAR:
- PROHIBIDO dejar el mismo elemento congelado en el centro durante 20 segundos. Cada frase del guion debe tener acción visual real, cambios de plano o movimiento de cámara.
- PROHIBIDO dibujar "cajas oscuras con 4 rectángulos rojos" para simular un Excel.
- PROHIBIDO dejar la mitad inferior de la pantalla en negro vacío. Aprovecha todo el formato vertical 9:16 (1080x1920) respetando las zonas seguras de Reels/TikTok.

REQUISITOS VISUALES Y DE MOTION DESIGN (OBLIGATORIOS):

1. UN EXCEL QUE LITERALMENTE SE VEA COMO EXCEL:
- Construye una réplica fiel y nítida de una hoja de cálculo real en modo claro (alto contraste):
  * Barra superior verde clásica de Excel (`#217346`) con el nombre del archivo: `Reporte_v7_FINAL_REAL.xlsx` y pestañas (`Archivo`, `Inicio`, `Fórmulas`, `Datos`).
  * Barra de fórmulas real con el icono `fx` mostrando una fórmula rota (`=SUMAR.SI(Ventas_Marzo!B2:B99; ...)`).
  * Encabezados de columnas (`A`, `B`, `C`, `D`, `E`) y números de fila (`1` a `12`) con cuadrícula fina gris (`#E2E8F0`) y celdas blancas llenas de datos financieros reales (Fechas, Clientes, Montos).
  * Un cursor real de mouse (flecha blanca con borde negro) haciendo clic en celdas, arrastrando fórmulas y provocando que varias celdas se rompan en cascada mostrando `#¡REF!` y `#¡VALOR!` con el triángulo de alerta en la esquina de la celda.

2. COREOGRAFÍA DE CÁMARA Y EFECTOS VISUALES (VFX):
- Usa perspectiva 3D sutil (`rotateX` / `rotateY`), profundidad de campo (ligero blur en capas traseras) y movimientos de cámara fluidos (curvas `expo.out` y `power3.inOut`) en vez de elementos planos pegados al centro.
- **Escena 1 ("Decides con datos viejos"):** Inicia con un primer plano dinámico en perspectiva 3D sobre la hoja de Excel real; la cámara hace zoom-in directo a una celda que parpadea en rojo mientras salta una etiqueta flotante `HACE 4 DÍAS`.
- **Escena 2 ("Descargas archivos / Rezas para que no se rompa"):** Efecto de múltiples ventanas/pestañas de Excel apilándose en cascada con paralaje (`Ventas_Export.csv`, `CRM_Abril.xlsx`, `Contable_v3.xlsx`), una barra de progreso trabada y el cursor intentando copiar y pegar mientras las celdas fallan en cadena con un ligero *screen shake* (temblor de cámara).
- **Escena 3 ("20 h / semana... ya es tarde"):** Un reloj/contador de alto impacto sube aceleradamente de `2 h` a `20 h / SEMANA` mientras un sello rojo translúcido con textura (`DESACTUALIZADO`) cae con peso físico y golpe de cámara sobre la hoja de cálculo.
- **Escena 4 (Transición a "Sistema Automático en Vivo"):** Transición limpia con barrido luminoso (`cinematic-zoom` / morph) que rompe y disuelve el Excel antiguo para revelar un **Dashboard SaaS moderno de Autonomek** en modo oscuro elegante (glassmorphism, bordes finos luminosos, sombras suaves).
  * Nodos limpios con iconos reales (`Ventas`, `CRM`, `Contable`) conectados por **líneas de luz animadas con partículas de flujo de datos** que convergen en el logo central de Autonomek.
  * Abajo, un tablero en vivo con gráficos de barras creciendo suavemente, KPIs actualizándose en tiempo real y un botón brillante de `Exportar PDF (1 clic)` que se presiona solo y muestra un check verde limpio.

3. SUBTÍTULOS Y RITMO:
- Mantén los subtítulos dinámicos palabra por palabra bien ubicados en la zona inferior segura, con tipografía bold nítida y resaltado en verde Autonomek, sin que choquen ni queden perdidos en un vacío negro.
- Sincroniza cada micro-interacción (clic del mouse, error `#¡REF!`, sello `DESACTUALIZADO`, flujo de datos) con la voz en off y efectos de sonido (SFX) precisos.

ENTREGABLE:
Actualiza el proyecto en `reels\2026-12-11-v2-informes-manuales`, verifica los fotogramas clave para confirmar que el Excel luce 100% auténtico y que cada escena tiene dinamismo visual, y renderiza la nueva versión final.
```

<!----------------------------------------------------------------------------------------------------->

/.agents\skills\motion-designer /.agents\skills\videos-explicativos-claude

Quiero rehacer y mejorar radicalmente el apartado visual del video en `[RUTA_DEL_VIDEO]` ("Contratar más no arregla un proceso roto"). El guion, la estructura y el audio funcionan bien, pero el resultado visual actual es demasiado plano: parecen diapositivas de PowerPoint con tarjetas de papel flotando en un fondo beige vacío, y los saltos de beige a negro y de vuelta a beige rompen la continuidad.

DIAGNÓSTICO DE LO QUE DEBES ELIMINAR:

- PROHIBIDO usar tarjetas planas de papel con borde negro sobre fondo beige vacío.
- PROHIBIDO representar "2x Ventas = 2x Nómina", los pedidos o la licencia de $80 con rectángulos estáticos simples.
- PROHIBIDO saltar de fondo claro a oscuro y volver a claro sin sentido. Usa una evolución visual intencional: **entorno claro/estresante para el problema** → **transición cinemática al entorno oscuro elegante (glassmorphism Autonomek) para la solución**, y mantente ahí hasta el cierre.
- Aprovecha todo el formato vertical 9:16 (1080x1920) respetando las zonas seguras de Reels/TikTok.

REQUISITOS VISUALES Y DE MOTION DESIGN (OBLIGATORIOS):

1. ESCENA 1 ("Contratar más no arregla un proceso roto"):

- En lugar de 3 tiras inclinadas sobre beige, abre con un titular cinético de alto impacto sobre un fondo con cuadrícula técnica sutil y profundidad: `"CONTRATAR MÁS"` / `"NO ARREGLA UN"` / `"PROCESO ROTO"`, donde la palabra `"ROTO"` entra con un ligero _screen shake_ y una fractura visual sutil que da paso inmediato a la siguiente escena.

2. ESCENA 2 ("2x Ventas = 2x Nómina / deben duplicar"):

- Reemplaza los dos cuadros planos por una **interfaz real de Panel Financiero / Nómina** en perspectiva 3D sutil (`rotateX` / `rotateY`).
- Muestra una barra de `VENTAS` subiendo a `2x`, y cómo automáticamente arrastra y dispara un contador rojo pesado de `COSTO DE NÓMINA 2x` mientras se multiplican iconos de nuevos puestos/escritorios (`+3`, `+6`, `+10 empleados`) con peso físico.

3. ESCENA 3 ("Más tareas repetidas" — Pedidos con retraso y repetidos):

- Reemplaza la cuadrícula plana de 9 cajitas por un **Tablero Real de Operaciones / Kanban** (columnas `Por procesar`, `En curso`, `Facturado`) con diseño UI auténtico en perspectiva 3D.
- Las tarjetas de pedidos (`Pedido #101`, `#102`, `#103`, `#104`...) caen y se apilan rápido en la primera columna; un cursor real de mouse intenta arrastrarlas manualmente, pero se traban y empiezan a saltar alertas rojas en cascada (`RETRASO`, `REPETIDO`, `CUELGUE`) con micro-vibración de cámara.

4. ESCENA 4 ("$80 USD / usuario / mes" — Licencias SaaS):

- Reemplaza la tarjeta roja plana por un **Modal Real de Facturación SaaS ("Plan Empresarial — Cobro por Asiento")**.
- Un cursor hace clic repetidamente en el botón `+ Agregar usuario` (`5` → `15` → `25 usuarios`) y el total mensual gira tipo odómetro subiendo agresivamente (`$80 / usuario` → `$2,000 / mes` → `$24,000 / año`) con etiquetas rojas de cobro recurrente acumulándose.

5. ESCENA 5 ("La salida real: Mejores procesos / Inteligencia Artificial"):

- Transición potente con barrido luminoso (`cinematic-zoom` / morph) que disuelve el caos claro y entra al **entorno oscuro moderno de ingeniería Autonomek** (fondo oscuro profundo, brillos verdes sutiles, bordes finos luminosos). A partir de aquí NO vuelvas al fondo beige.
- El titular `"MEJORES PROCESOS"` aterriza con precisión quirúrgica y un trazo luminoso verde limpio rodea `"PROCESOS"` mientras un pulso de IA activa la siguiente escena.

6. ESCENA 6 ("Flujos n8n + Plataforma propia $0/usuario"):

- Reemplaza las dos tarjetas planas por dos vistas UI reales conectadas con movimiento de cámara suave:
  - **Vista 1 (Flujo automatizado real tipo n8n):** Nodos reales con iconos (`Venta` → `Validación IA` → `Factura PDF` → `CRM`) conectados por cables curvos con **partículas de luz viajando en tiempo real** y un badge vivo: `+25 h / sem ahorradas`.
  - **Vista 2 (Panel Propio Autonomek):** Paneo lateral hacia una ventana real de plataforma propia (`app.tuempresa.com`) destacando `Usuarios: Ilimitados` y un contador que cae a `$0 / USUARIO · 100% TUYA`.

7. ESCENA 7 ("Escala sin carga manual"):

- Reemplaza la gráfica escolar plana por un **Gráfico Analítico SaaS en Vivo** en modo oscuro con resplandor y área degradada:
  - La curva verde brillante (`VENTAS 2x`) se dibuja hacia arriba con un tooltip dinámico siguiéndola en tiempo real.
  - La línea roja (`CARGA MANUAL`) se detiene y se aplana en verde (`MISMO EQUIPO ✓`) demostrando la brecha de eficiencia.

8. ESCENA 8 (Cierre Autonomek):

- Manteniendo la misma atmósfera oscura elegante, cierra con el logo de **AUTONOMEK**, el mensaje `"Escala tu operación sin inflar tu nómina"`, botón brillante `"DIAGNÓSTICO GRATIS"` con efecto de pulso limpio y los datos de contacto (`autonomek.com` y WhatsApp) perfectamente centrados en zona segura.

RITMO, SUBTÍTULOS Y AUDIO:

- Conserva los subtítulos dinámicos palabra por palabra en la zona inferior segura, pero intégralos con contraste limpio y sin que queden flotando en espacios muertos.
- Sincroniza cada micro-interacción (clics de `+ Agregar usuario`, alertas de `RETRASO`, pulso de nodos n8n y curva subiendo) con efectos de sonido (SFX) precisos y sin silencios muertos entre escenas.

ENTREGABLE:
Actualiza el proyecto en `[RUTA_DEL_VIDEO]`, verifica visualmente los fotogramas clave para confirmar que ya no hay tarjetas planas ni fondo beige vacío, y renderiza la nueva versión final.

<!----------------------------------------------------------------------------------------------------->

/.agents\skills\motion-designer /.agents\skills\videos-explicativos-claude

Quiero mejorar visualmente y pulir el audio del video en `contenido reels\2026-12-11-v1-copiando-datos` ("Humanos haciendo de cables"). El concepto y la idea son muy buenos, pero debemos elevarlo de un "muñeco de palitos sobre fondo beige" a una pieza de motion design profesional, con mejor ilustración, transiciones fluidas y una mezcla de audio impecable.

⚠️ REGLAS ESTRICTAS (OBLIGATORIAS):

1. PROHIBIDO USAR LA PALABRA "n8n": Elimina por completo el texto `n8n` o `n8n + APIs` de cualquier gráfico, nodo, subtítulo o pantalla (especialmente debajo del logo de Autonomek). Usa términos claros como `"Motor de Integración"`, `"Automatización"` o `"Conexión Directa"`.
2. MEZCLA DE AUDIO Y RITMO SIN PUNTOS MUERTOS:
   - La voz en off debe ser SIEMPRE la protagonista absoluta (100% clara y al frente).
   - Música de fondo (BGM) muy sutil y controlada (por debajo de `-22dB` con _voiceover carve_ / ducking agresivo): NUNCA puede sonar más fuerte que la voz ni competir con ella.
   - Efectos de sonido (SFX) limpios, cortos y a volumen moderado (nunca estridentes ni invasivos).
   - CERO puntos muertos ni vacíos de silencio: ajusta los cortes y transiciones (`whip-pan` / `cinematic-zoom` de 0.3s) exactamente al ritmo de la locución para que el video fluya sin pausas vacías.

MEJORAS VISUALES Y DE MOTION DESIGN:

1. ESCENA 1 ("Humanos haciendo de cables"):

- Reemplaza el muñeco de palitos simple por un **personaje 2D ilustrado expresivo** (con camiseta, expresiones faciales de agotamiento, gotas de sudor y movimiento fluido de brazos).
- En lugar de 4 cajitas planas, dibuja 4 monitores con profundidad y **mini-interfaces reconocibles**: WhatsApp (burbujas verdes), Excel (cuadrícula verde con celdas), CRM (tarjetas de clientes) y Facturación (documento PDF), enredados por cables rojos tensos y chispas.
- Titular superior limpio y con fuerza: `"HUMANOS HACIENDO DE CABLES"`.

2. ESCENA 2 Y 3 ("Copiar y pegar... WhatsApp a facturación / Error"):

- Haz un paneo de cámara dinámico (`whip-pan` suave siguiendo al personaje) mientras corre de un monitor a otro cargando paquetes de datos.
- Agrega teclas físicas 3D animadas (`CTRL + C` y `CTRL + V`) presionándose con peso real y una alerta roja nítida de `"ERROR DE DIGITACIÓN!"` con un ligero _screen shake_ cuando un dato se copia mal en Facturación.

3. ESCENA 4 ("+25 h perdidas por semana"):

- Acercamiento dinámico a un reloj analógico estilizado cuyas manecillas giran a toda velocidad mientras una pila de carpetas y facturas crece detrás del personaje agotado.
- Contador claro y legible sin rebote en los dígitos: `"+25 h / SEMANA PERDIDAS"`.

4. ESCENA 5 Y 6 ("Sistemas conectados · 0 errores" — SIN CAJA NEGRA FLOTANDO EN BEIGE):

- Elimina esa caja oscura pegada sobre el fondo beige. Haz una **transición cinemática completa (`cinematic-zoom`)** que transforme TODO el lienzo al **entorno oscuro moderno de ingeniería Autonomek** (glassmorphism, fondo oscuro profundo con brillos verdes sutiles) y mantén esta estética hasta el final del video.
- En el centro brilla el logo de **AUTONOMEK** (SIN la palabra `n8n` debajo; coloca `"CONEXIÓN EN VIVO"` o déjalo limpio).
- Conecta los 4 módulos (`WhatsApp`, `CRM`, `Excel / Base de Datos`, `Facturación`) con líneas luminosas fluidas y **partículas de luz viajando en tiempo real** mientras aparece un sello limpio: `"0 ERRORES · FACTURA EN SEGUNDOS ✓"`.

5. ESCENA 7 ("1-3 semanas en vivo / para vender"):

- Manteniéndote en el entorno oscuro elegante (sin regresar al fondo beige), muestra al personaje ahora relajado y sonriente junto a un **gráfico analítico moderno en vivo** donde suben las barras luminosas de `"VENTAS + TIEMPO LIBRE"` y un badge elegante: `"1–3 SEMANAS · EN VIVO"`.

6. ESCENA 8 (Cierre Autonomek):

- Cierre fluido y coherente sobre el mismo fondo oscuro con el logo de **AUTONOMEK**, `"Conecta tus sistemas y libera a tu equipo"`, botón vibrante `"DIAGNÓSTICO GRATIS"` y los datos de contacto (`autonomek.com` y WhatsApp) en zona segura.

ENTREGABLE:
Actualiza el proyecto en `contenido reels\2026-12-11-v1-copiando-datos`, verifica visualmente que no aparezca `n8n` en ningún frame ni haya cortes bruscos de color, comprueba la mezcla de audio (voz dominante, música/SFX suaves, cero silencios muertos) y renderiza la versión final.

<!----------------------------------------------------------------------------------------------------->

/.agents\skills\motion-designer /.agents\skills\videos-explicativos-claude

Crea un video vertical 9:16 (1080x1920 a 30fps) de ~35 segundos para Autonomek sobre cómo dejar de responder preguntas clave del negocio desde un Excel o un cuaderno, pasando a un ERP a la medida conectado con Agente de IA.

⚠️ REGLAS ESTRICTAS DE AUDIO, RITMO Y VISUALES:

1. PROHIBIDO USAR LA PALABRA "n8n" en cualquier texto, nodo, subtítulo o pantalla.
2. MEZCLA DE AUDIO Y CERO PUNTOS MUERTOS:
   - La voz en off es siempre la protagonista absoluta (100% clara y al frente).
   - Música de fondo (BGM) muy sutil (por debajo de `-22dB` con _voiceover carve_ / ducking agresivo): NUNCA puede sonar más fuerte que la voz.
   - Efectos de sonido (SFX) limpios y a volumen moderado (notificaciones, clic, whoosh suave), nunca estridentes.
   - CERO vacíos de silencio: encadena las transiciones (`whip-pan` / `cinematic-zoom` de 0.3s) exactamente al terminar cada frase para mantener ritmo continuo.
3. PROHIBIDO usar "cards planas vacías". Construye interfaces realistas en perspectiva 3D sutil (`rotateX`/`rotateY`), un celular real con notificaciones auténticas, un Excel/cuaderno reconocibles y una App ERP moderna de Autonomek.

ESTRUCTURA DE 3 GANCHOS, ESCENAS Y GUION:

- ESCENA 1 — GANCHO 1: LLUVIA DE MENSAJES EN EL CELULAR [00:00 - 00:07]
  - Visual: Primer plano en perspectiva 3D de un smartphone realista vibrando sobre la pantalla. Caen en cascada 3 notificaciones reales estilo WhatsApp con etiquetas de rol bien claras:
    1. **Cliente:** `"¿Tienes stock de la referencia 402?"`
    2. **Contador:** `"¿Me pasas la factura de ayer?"`
    3. **Socio / Jefe:** `"¿Cuántas personas compraron ayer?"`
  - Movimiento: Ligero _screen shake_ con cada notificación y un contador rojo arriba: `"3 PREGUNTAS · 0 RESPUESTAS AL INSTANTE"`.
  - Voz en off: "Te escribe un cliente: ¿hay stock? Te escribe el contador: ¿me pasas la factura? Y al segundo te preguntan: ¿cuántas personas compraron ayer?"

- ESCENA 2 — EL DOLOR: EXCEL Y CUADERNO [00:07 - 00:13]
  - Visual: Paneo rápido (`whip-pan`) hacia una pantalla dividida dinámica: arriba una hoja de **Excel real** (barra verde `#217346`, filas, columnas, celdas desordenadas) y abajo un **cuaderno físico ilustrado** con tachones y notas a lapicero. Un reloj acelera perdiendo minutos mientras un cursor busca desesperado.
  - Voz en off: "Si para responder eso tienes que abrir un Excel o buscar en un cuaderno... estás perdiendo tiempo y dinero todos los días."

- ESCENA 3 — GANCHO 2 (RE-ENGANCHE): "¿Y SABES QUÉ ES PEOR?" [00:13 - 00:18]
  - Visual: Corte rápido de alto impacto con zoom-in limpio y tipografía cinética grande: `"¿Y SABES QUÉ ES"` / `"PEOR QUE ESO?"`. Debajo aparecen dos alertas rojas rápidas: el chat del cliente marcando `"Visto · Ya compré en otro lado"` y un billete escapando.
  - Voz en off: "¿Y sabes qué es peor que eso? Que mientras tú buscas el dato, el cliente ya le compró a tu competencia y tus cuentas siguen sin cuadrar."

- ESCENA 4 — LA SOLUCIÓN: ERP A LA MEDIDA DE AUTONOMEK [00:18 - 00:24]
  - Visual: Transición cinemática (`cinematic-zoom`) hacia el **entorno oscuro moderno de Autonomek** (glassmorphism, brillos verde esmeralda y azul eléctrico).
  - En el centro brilla el logo de **AUTONOMEK** (`"TU ERP A LA MEDIDA"`) conectando con líneas de luz y partículas en movimiento 4 módulos reales con iconos limpios: **Ventas**, **Inventario**, **Facturación** y **Contabilidad**.
  - Voz en off: "En Autonomek te construimos tu propio ERP a la medida, conectando ventas, inventario, facturación y contabilidad en un solo lugar."

- ESCENA 5 — DEMO EN VIVO: AGENTE IA + APP DE VENTAS [00:24 - 00:31]
  - Visual: Dos vistas de interfaz reales en movimiento fluido (sin cajas planas):
    1. **Chat con Agente IA:** Entra `"¿Hay stock?"` -> Escaneo verde al módulo de Inventario -> Respuesta automática con badge brillante: `"Sí, tenemos 14 unidades disponibles ✓ · 20 seg"`.
    2. **App ERP Móvil:** Paneo suave hacia la pantalla de la App mostrando en tiempo real `"VENTAS DE HOY: $4,280 USD · 32 clientes"` con una gráfica verde subiendo limpia y factura generada en 1 clic.
  - Voz en off: "Así, si alguien pregunta si hay stock, un agente de IA conectado a tu inventario le responde en veinte segundos. Y si quieres saber cuánto vendiste, solo abres la app y ves las ventas de hoy."

- ESCENA 6 — GANCHO 3 (CTA DE INTERACCIÓN): COMENTA "SISTEMA" [00:31 - 00:35]
  - Visual: Cierre limpio sobre el mismo fondo oscuro elegante con el logo de **AUTONOMEK**, una caja de comentarios animada donde se escribe en vivo la palabra `"SISTEMA"` y un badge pulsante verde: `"COMENTA 'SISTEMA' -> DIAGNÓSTICO GRATIS"`.
  - Voz en off: "Comenta la palabra SISTEMA y te hacemos un diagnóstico gratis para conectar tu empresa."

SUBTÍTULOS Y ENTREGABLE:

- Incluye subtítulos dinámicos palabra por palabra en la zona inferior segura, bien legibles y sincronizados sin tapar el celular ni los módulos.
- Verifica visualmente los fotogramas clave (Frame 0 con las 3 notificaciones, Excel/cuaderno reales, ERP conectado y CTA final) y comprueba la mezcla de audio antes de renderizar el MP4 final.

<!----------------------------------------------------------------------------------------------------->

/.agents\skills\motion-designer /.agents\skills\videos-explicativos-claude

Necesito que corrijas visualmente el celular de la Escena 1 (y cualquier otra escena donde salga el teléfono) en este proyecto. Actualmente pusiste un rectángulo ancho y oscuro que parece una tablet rara flotando en negro, y las notificaciones parecen tarjetas de error en vez de mensajes reales.

CORRECCIÓN OBLIGATORIA — UN TELÉFONO QUE SE VEA COMO UN TELÉFONO DE VERDAD:

1. HARDWARE REALISTA DE SMARTPHONE (PROPORCIÓN REAL 9:19.5):

- PROHIBIDO usar un rectángulo ancho tipo tablet o una caja oscura con borde rojo/verde.
- Construye un **iPhone / Smartphone moderno realista** con proporción delgada y alargada vertical:
  - Marco metálico gris titanio o aluminio con doble borde sutil (bisel exterior metálico + bisel interior negro fino) y reflejo de luz en el contorno.
  - Botones físicos reales sobresaliendo en los bordes laterales (volumen a la izquierda, botón de encendido a la derecha).
  - **Dynamic Island** (isla dinámica / cámara frontal) en la parte superior central.
  - Barra de estado real arriba: señal, Wi-Fi, batería y abajo la barra blanca horizontal del _Home Indicator_.

2. PANTALLA DE BLOQUEO REAL Y LUMINOSA (NO NEGRA):

- Ponle un **fondo de pantalla real de celular** (degradado moderno luminoso en tonos azul suave / lavanda / gris claro con desenfoque elegante, tipo iOS), para que el teléfono se separe claramente del fondo del video y se vea 100% real.
- Reloj grande y limpio de pantalla de bloqueo centrado arriba (`09:42` y fecha debajo en tipografía fina blanca), igual a un iPhone real.

3. NOTIFICACIONES AUTÉNTICAS DE WHATSAPP (ESTILO iOS REAL):

- PROHIBIDO usar cajas negras con bordes rojos o etiquetas de `"ESPERANDO..." / "PENDIENTE" / "SIN DATO"`.
- Diseña **banners reales de notificación de pantalla de bloqueo**: tarjetas blancas translúcidas (`rgba(255, 255, 255, 0.92)` con sombra suave y bordes muy redondeados), con:
  - Icono oficial verde de WhatsApp a la izquierda.
  - Nombre en negrita oscura (`Cliente`, `Contador`, `Socio`) y hora gris a la derecha (`ahora`).
  - Texto del mensaje nítido en gris oscuro (`"¿Tienes stock de la referencia 402?"`, `"¿Me pasas la factura de ayer?"`, `"¿Cuántas personas compraron ayer?"`).

4. MOVIMIENTO DE CÁMARA (CERO TELÉFONO CONGELADO):

- No dejes el teléfono quieto en el mismo plano durante 10 segundos.
- Haz que el celular **vibre físicamente** (micro-rotación y movimiento rápido) cada vez que cae una nueva notificación con efecto elástico suave, mientras la cámara hace un **zoom-in progresivo** acercándose a la pantalla para que los mensajes se lean grandes y claros en móvil.

MANTENER REGLAS DE AUDIO Y CALIDAD:

- Conserva intacto el resto del guion, el cierre (`AUTONOMEK` + `COMENTA "SISTEMA"`), la prohibición de la palabra `n8n`, la voz al frente, la música muy suave (`under -22dB` con _voiceover carve_) y cero silencios muertos entre escenas.

ENTREGABLE:
Actualiza el diseño del smartphone y sus notificaciones en el proyecto, genera de nuevo el contact sheet para confirmar que ya se ve como un iPhone real con notificaciones blancas auténticas, y renderiza el MP4 final.

<!----------------------------------------------------------------------------------------------------->

/.agents\skills\motion-designer /.agents\skills\videos-explicativos-claude

Crea un video vertical 9:16 (1080x1920 a 30fps) de ~38 segundos para Autonomek explicando, en forma de flujo visual dinámico, cómo un Agente de IA atiende un mensaje a las 12:00 de la noche, clasifica si es audio, imagen o texto, consulta catálogo o agenda citas solo, y te entrega el resumen a las 7:30 AM en tu WhatsApp.

⚠️ REGLAS ESTRICTAS (OBLIGATORIAS):

1. PROHIBIDO USAR LA PALABRA "n8n" en cualquier nodo, texto, subtítulo o pantalla.
2. HARDWARE REALISTA (CERO TABLETS OSCURAS RARAS):
   - Cada vez que aparezca un celular, usa un **iPhone moderno realista** (proporción vertical delgada 9:19.5, marco metálico titanio, botones laterales físicos, Dynamic Island, fondo de pantalla luminoso con desenfoque tipo iOS y reloj limpio de pantalla de bloqueo).
   - Las notificaciones deben ser **banners blancos translúcidos auténticos de iOS** con el icono oficial verde de WhatsApp, nombre en negrita oscura y texto legible.
3. MEZCLA DE AUDIO Y CERO PUNTOS MUERTOS:
   - La voz en off es siempre la protagonista absoluta (100% clara y al frente).
   - Música de fondo (BGM) muy sutil (`under -22dB` con _voiceover carve_ / ducking agresivo): NUNCA puede sonar más fuerte que la voz.
   - Efectos de sonido (SFX) limpios y a volumen moderado (vibración, notificación, pulso de datos, clic de calendario).
   - CERO silencios muertos: encadena las transiciones (`whip-pan` / `cinematic-zoom` de 0.3s) justo al terminar cada frase.
4. PROHIBIDO usar "cards planas estáticas". Usa perspectiva 3D sutil (`rotateX`/`rotateY`), cámara en movimiento constante y flujos conectados por líneas luminosas con partículas viajando en tiempo real.

ESTRUCTURA DE 3 GANCHOS, FLUJO VISUAL Y GUION:

- ESCENA 1 — GANCHO 1: 12:00 AM · EL CLIENTE QUE SE PIERDE [00:00 - 00:07]
  - Visual: Primer plano en perspectiva 3D de un iPhone realista vibrando sobre un fondo nocturno elegante. El reloj de la pantalla de bloqueo marca `"12:00 AM"`.
  - Cae una notificación blanca real de WhatsApp: **Cliente Nuevo** — `"Hola, ¿tienen precio y cita para mañana?"`.
  - La cámara hace zoom-in mientras aparece un letrero rojo limpio `"NEGOCIO CERRADO"` y el mensaje se atenúa marcando `"Sin respuesta · Cliente perdido"`.
  - Voz en off: "Entra un mensaje a las doce de la noche. Tu negocio ya está cerrado... y normalmente, ese cliente se pierde para siempre."

- ESCENA 2 — GANCHO 2 (RE-ENGANCHE) Y DETECCIÓN MULTIMODAL [00:07 - 00:14]
  - Visual: Transición cinemática (`cinematic-zoom`) hacia el **entorno oscuro moderno de Autonomek** (glassmorphism, brillos verde esmeralda y azul eléctrico).
  - Titular rápido de impacto: `"PERO CON UN AGENTE DE IA..."` que se transforma en el **Nodo Central de Entrada** recibiendo el mensaje y escaneándolo en vivo con 3 etiquetas luminosas que se encienden al paso de una partícula de luz:
    - Icono onda sonora: `"Audio"`
    - Icono foto: `"Imagen"`
    - Icono chat: `"Texto"`
  - Voz en off: "Pero mira lo que pasa cuando tienes un Agente de IA. En segundos, el sistema revisa si el cliente envió un audio, una imagen o un texto y entiende exactamente qué necesita."

- ESCENA 3 — EL FLUJO DE DECISIÓN EN VIVO (PRECIOS vs. CITAS) [00:14 - 00:25]
  - Visual: La cámara sigue las partículas de luz viajando por un **flujo de bifurcación animado** en dos ramas claras (la cámara hace paneo suave hacia cada rama mientras ocurre la voz):
    - **Rama 1 (Intención: Precios):** La luz entra a un mini-visor real de `"Catálogo Oficial"` -> extrae el precio exacto -> sale respuesta verde: `"Precio enviado al instante ✓"`.
    - **Rama 2 (Intención: Cita):** La luz entra a un **Calendario UI real** donde se escanean bloques ocupados y se iluminan dos espacios libres en verde. Aparece una burbuja real de WhatsApp respondiendo: `"¡Claro! Tengo dos espacios para mañana: 10:00 AM y 3:00 PM"` -> el cliente elige -> el bloque se marca en verde: `"Cita agendada ✓"`.
  - Voz en off: "Si pregunta por precios, consulta tu catálogo oficial y le responde al instante. Si necesita una cita, revisa tu calendario en vivo, le dice: 'tengo dos espacios para mañana' y la deja agendada sola."

- ESCENA 4 — 7:30 AM · TU RESUMEN LISTO EN WHATSAPP [00:25 - 00:32]
  - Visual: Transición luminosa (`whip-pan` hacia tono amanecer limpio) de vuelta al **mismo iPhone realista** en la mano/mesa. El reloj de la pantalla de bloqueo marca `"07:30 AM"`.
  - Cae una notificación blanca de WhatsApp del **Agente Autonomek** que se expande mostrando el resumen real del día:
    - `"Buenos días ☀️ Tu agenda de hoy:"`
    - `"• 3 citas nuevas agendadas anoche ✓"`
    - `"• 5 cotizaciones respondidas ✓"`
    - `"• 0 clientes perdidos"`
  - Voz en off: "Cuando te despiertas a las siete y media de la mañana, ya tienes el resumen completo de tu agenda directo en tu WhatsApp. Todo en automático, sin perder una sola venta."

- ESCENA 5 — GANCHO 3 (CTA DE INTERACCIÓN): COMENTA "AGENTE" [00:32 - 00:38]
  - Visual: Cierre elegante sobre fondo oscuro Autonomek con el logo de **AUTONOMEK**, una barra de comentarios animada donde se escribe en vivo `"AGENTE"` y un botón verde brillante con pulso suave: `"COMENTA 'AGENTE' -> DIAGNÓSTICO GRATIS"`.
  - Voz en off: "Comenta la palabra AGENTE y te mostramos cómo funcionaría este flujo en tu negocio con un diagnóstico gratis."

SUBTÍTULOS Y ENTREGABLE:

- Incluye subtítulos dinámicos palabra por palabra en la zona inferior segura, nítidos y sin tapar el iPhone ni los nodos del flujo.
- Verifica visualmente el contact sheet para confirmar que el iPhone se ve realista, el flujo se entiende de un vistazo y no aparece la palabra `n8n`.
- Comprueba la mezcla de audio (voz al frente, música/SFX suaves, cero silencios muertos) y renderiza el MP4 final.

<!----------------------------------------------------------------------------------------------------->

/.agents\skills\motion-designer /.agents\skills\videos-explicativos-claude

Crea un video vertical 9:16 (1080x1920 a 30fps) de ~36 segundos para Autonomek sobre "Ads vs. Orgánico" (por qué depender solo de anuncios es alquilar atención, y cómo el posicionamiento en Google y ChatGPT construye un activo propio).

⚠️ REGLAS ESTRICTAS (OBLIGATORIAS):

1. 100% PALETA CLARA Y LUMINOSA (PROHIBIDO MODO OSCURO):
   - PROHIBIDO usar fondos negros, azul marino oscuro ni estética "dark mode" en NINGUNA escena (incluyendo el cierre final de Autonomek).
   - Usa una paleta editorial brillante y limpia: fondo blanco estudio / marfil `#F8FAFC` con cuadrícula arquitectónica muy sutil `#E2E8F0`, tipografía principal en pizarra oscuro `#0F172A`, azul cobalto `#2563EB`, verde esmeralda `#10B981`, coral alerta `#EF4444` y ámbar `#F59E0B`. Sombras suaves y realistas para dar profundidad.
2. CERO CELULARES Y CERO PANTALLAS DE CHAT:
   - PROHIBIDO dibujar smartphones, iPhones ni burbujas de WhatsApp. Todo se explica mediante **objetos físicos ilustrados con volumen, peso y física animada** (máquina dispensadora de monedas, candado, imán gigante y gráfica editorial luminosa).
3. PROHIBIDO USAR LA PALABRA "n8n" en cualquier texto, gráfico o subtítulo.
4. AUDIO (ELEVENLABS - LIAM) Y CERO PUNTOS MUERTOS:
   - Narración en español con **ElevenLabs** voz **"Liam"** (`eleven_multilingual_v2`), tono claro, seguro y conversacional.
   - La voz en off es SIEMPRE la protagonista absoluta.
   - Música de fondo (BGM) muy sutil y fresca (`under -22dB` con _voiceover carve_ / ducking agresivo): NUNCA puede sonar más fuerte que la voz.
   - Efectos de sonido (SFX) limpios y a volumen moderado (monedas cayendo, candado cerrando, pulso magnético, clic suave).
   - CERO silencios muertos: encadena cada transición (`whip-pan` / `cinematic-zoom` de 0.3s) exactamente al terminar cada frase.

ESTRUCTURA DE 3 GANCHOS, METÁFORAS FÍSICAS Y GUION:

- ESCENA 1 — GANCHO 1: LA MÁQUINA DE MONEDAS (ADS) [00:00 - 00:08]
  - Visual (Frame 0.0s inmediato en fondo claro): En el centro de un estudio luminoso hay una **máquina mecánica física ilustrada con profundidad 3D sutil** etiquetada `"ANUNCIOS (ADS)"` con una ranura de billetes arriba y un tubo de salida abajo.
  - Acción: Mientras caen billetes verdes en la ranura, salen fichas de clientes (`+1 Cliente`) por el tubo. De repente dejan de caer billetes -> una compuerta metálica roja cae de golpe con peso físico y un candado se cierra con ligero _screen shake_: `"PAUSAS LOS ADS = 0 CLIENTES"`.
  - Voz (Liam): "Pagar anuncios funciona... mientras sigas metiendo dinero todos los días. En el segundo en que apagas la campaña, los clientes desaparecen."

- ESCENA 2 — GANCHO 2 (RE-ENGANCHE): "¿Y SABES QUÉ ES PEOR?" [00:08 - 00:15]
  - Visual: Paneo rápido (`whip-pan`) hacia un primer plano limpio con tipografía cinética en pizarra oscuro y acento coral sobre fondo blanco: `"¿Y SABES QUÉ ES"` / `"PEOR QUE ESO?"`.
  - Acción: La ranura de la máquina se hace más ancha y aparece un medidor físico de presión subiendo a rojo (`"COSTO POR CLIC ↑"`) mientras 3 bloques de `"COMPETENCIA"` empujan por el mismo espacio, obligando a meter fajos de billetes cada vez más grandes para sacar apenas una ficha de cliente.
  - Voz (Liam): "¿Y sabes qué es peor que eso? Que cada mes tienes que meter billetes más grandes para conseguir los mismos clientes, porque tu competencia también está pagando."

- ESCENA 3 — EL CONTRASTE: EL IMÁN ORGÁNICO (GOOGLE + CHATGPT) [00:15 - 00:24]
  - Visual: La cámara hace un viaje lateral fluido hacia un espacio luminoso y abierto donde brilla un **Imán Gigante físico en azul cobalto y verde esmeralda** montado sobre un pedestal sólido: `"TU WEB ORGÁNICA"`.
  - Acción: Al lado hay un interruptor físico claramente en posición `"ADS: APAGADOS"`. Aun así, ondas magnéticas limpias se expanden atrayendo un flujo constante de clientes con etiquetas flotantes nítidas: `"#1 en Google"` y `"Recomendado por ChatGPT"`.
  - Voz (Liam): "El tráfico orgánico es lo opuesto: es construir un imán propio. Cuando tu web carga en medio segundo y está optimizada para Google y ChatGPT, los clientes te encuentran solos todos los días."

- ESCENA 4 — EL EFECTO COMPUESTO (GRÁFICA EDITORIAL CLARA) [00:24 - 00:30]
  - Visual: Zoom suave hacia una **gráfica editorial limpia sobre tarjeta blanca elevada con sombra suave** (estilo reporte moderno en modo claro).
  - Acción: Se dibujan dos líneas en vivo:
    - Línea coral (`Solo Ads`): sube en picos y cae a cero en seco al pausar el presupuesto.
    - Curva verde esmeralda (`Web Rápida 0.6s + Orgánico`): sube constante con efecto compuesto y un sello limpio arriba: `"ACTIVO 100% TUYO"`.
  - Voz (Liam): "Los anuncios sirven para acelerar hoy, pero el orgánico es el activo que protege tus ventas mes tras mes sin pagar peaje por cada clic."

- ESCENA 5 — GANCHO 3 (CTA EN MODO CLARO): COMENTA "ORGÁNICO" [00:30 - 00:36]
  - Visual (MANTENER FONDO CLARO `#F8FAFC`): Cierre luminoso y limpio con el logo de **AUTONOMEK** en pizarra oscuro `#0F172A`, una caja de comentarios estilizada blanca con sombra suave donde se escribe en vivo `"ORGÁNICO"` y un botón verde esmeralda vibrante con pulso limpio: `"COMENTA 'ORGÁNICO' → DIAGNÓSTICO GRATIS"`.
  - Voz (Liam): "Comenta la palabra ORGÁNICO y revisamos gratis cómo posicionar tu negocio en Google y ChatGPT."

SUBTÍTULOS Y ENTREGABLE:

- Subtítulos dinámicos palabra por palabra en la zona inferior segura, en tipografía bold pizarra oscuro (`#0F172A`) con resaltado en azul o esmeralda para máximo contraste sobre fondo claro.
- Verifica el contact sheet para confirmar que TODO el video es luminoso (cero escenas oscuras), no hay celulares ni `n8n`, y la mezcla de audio cumple los niveles antes de renderizar el MP4 final.

<!----------------------------------------------------------------------------------------------------->
