# Storyboard & Dirección Creativa · Cotizador Mayorista

- **Proyecto:** `2026-12-16-cotizador-mayorista`
- **Modo:** Autonomek Comercial (`branding/03-mineral-jade` en el sistema héroe y tarjeta final)
- **Estilo:** `/ui-reel` · **`desktop-flythrough`** (Three.js + texturas Canvas 2D a 3× sobre tapete punteado soleado en `1080×1920`, `60 fps`)
- **Voz:** `liam` (ElevenLabs API · ritmo ágil y directo B2B)

## PAGE
- **Problem:** En ventas al por mayor, armar una cotización formal toma hasta 24 horas entre listas de precios, revisión de bodega y armado manual del PDF, enfriando al cliente.
- **Audience:** Dueños de distribuidoras, importadoras, fabricantes y equipos comerciales B2B.
- **Goal:** Mostrar de forma tangible cómo un catálogo y cotizador interactivo convierte 24 horas de fricción en 1 clic, generando comentarios con la palabra `COTIZADOR`.
- **Emotion:** Estrés operativo reconocible → claridad competitiva → satisfacción táctil de velocidad en 1 clic.

## Reglas de Cámara y Variedad (Anti-PowerPoint)
1. **Un solo plano-secuencia en mundo físico 3D (`desktop-flythrough`):** Sin cajas planas, sin encabezados repetidos arriba, sin barras HUD ni corchetes falsos.
2. **Suelo luminoso coherente (`§3`):** Tapete de papel mate gris-frío suave (`#e6eaee`) con retícula de puntos (`#c8d0d8`) sobre escritorio de roble claro cálido iluminado por sol rasante desde atrás-izquierda (`20°`), dejando sombras largas azuladas.
3. **Acento de marca:** En el bloque de problema: rojo coral `#d94848` para errores/retrasos y ámbar `#e8890c` para urgencia; en el sistema Autonomek y la ruta de cierre: **Mineral Jade (`#2c7052` / `#55d099` / `#121b17` / `#050706`)** con el isotipo Keystone `A` en `#a4cebb`.
4. **Zonas seguras 9:16:** Todo sujeto y rótulo clave dentro de `x: 90–990`, `y: 120–1600`. Offset vertical de cámara para mantener la acción en la mitad superior-central (`y ≈ 450–1180`) y dejar `y: 1230–1480` limpio para los subtítulos karaoke (`compositions/captions.html`).
5. **Movimiento continuo (`<= 1.2 s` sin vida):** Cámara en órbita/deriva sutil constante cuando reposa, *whips* con peralte (*banking*) entre paradas, personajes voxel que parpadean, rebotan al ritmo y saltan en arcos con *squash & stretch*.

## Desglose por Paradas (Amarrado a `assets/voz/timeline.json`)

1. **Parada 1 · El Pedido Mayorista (`0.0 s` → palabra `horas`)**
   - **Rol:** `hook`
   - **Tarjeta 1 (`WhatsApp B2B`):** Chasis blanco impreso sobre el tapete: `"COTIZAR · 500 UDS"` + burbuja entrante de comprador + respuesta `"Ya te la envío"`.
   - **Personajes y Props:** Voxel comprador naranja-ámbar (`Sticker pop` ya erguido en `t = 0.0 s` para gancho inmediato!) + cartel vertical plegado (*tent card*) con reloj digital `00:00H → 24:00H`.
   - **Cámara:** Macro rasante (`el ~ 28°`) con deriva lenta en `t = 0.0 s`, luego *whip* veloz hacia la derecha al entrar `"pero"`.

2. **Parada 2 · El Trío del Caos (`entre` → `veinticuatro horas`)**
   - **Rol:** `turn / friction`
   - **Tarjetas 2A/2B/2C:** Tres tarjetas solapadas y ligeramente desalineadas: `PRECIOS_V7.XLSX` (celdas con `#¡REF!`), `INVENTARIO BODEGA` (alerta roja) y `PLANTILLA.PDF` (descuadrada).
   - **Acción:** El ayudante voxel salta en arco de tarjeta en tarjeta con *squash & stretch*; caen 3 bloques de papel atascado (*Slam* + *impact ring* rojo); el reloj del *tent card* salta a `24H` y una placa gris-fría cae sobre el sobre del cliente.

3. **Parada 3 · La Carrera por el Cierre (`sabes` → `caliente`)**
   - **Rol:** `contrast / proof`
   - **Tarjeta 3 (`Pista Comparativa`):** Dos carriles trazados sobre el escritorio hacia la tarjeta `CLIENTE MAYORISTA`:
     - Carril superior (lento, gris): sobre `"MÁS BARATO"` avanza trabándose y choca con sello `TARDE`.
     - Carril inferior (veloz, jade `#2c7052`): sobre `"COTIZACIÓN CLARA"` viaja con estela de cubos luminosos y llega mientras el indicador del cliente pulsa cálido (`CALIENTE`).
   - **Cámara:** Sube a vista picada de lectura (`el ~ 58°`) y luego hace *whip* decisivo hacia el núcleo central del escritorio.

4. **Parada 4 · Catálogo & Cotizador Autonomek (`Autonomek` → `mismo día`)**
   - **Rol:** `hero mechanism & payoff`
   - **Tarjeta 4 (Héroe Mineral Jade):** Tarjeta gruesa de diseño premium oscuro `#0b100e` / `#121b17` con borde `#55d099` e isotipo Keystone `A` (`#a4cebb`) impreso nítido. Muestra en pantalla:
     - Escala interactiva: `100 uds` / **`500 uds [ACTIVO]`** / `1000 uds`
     - Stock sincronizado en vivo: **`EN STOCK · 2,400 UDS`** (`#55d099`)
     - Botón elevado en 3D: **`GENERAR PDF · 1 CLIC`**
   - **Acción física (*Native moves: Slam + UI rises + Data run*):**
     - El ayudante voxel jade salta y **aplasta (`Slam`)** el botón `GENERAR PDF`.
     - Onda expansiva (`Impact ring` `#55d099`) recorre el papel.
     - Un **documento PDF formal 3D** con código `#COT-842` se extruye desde la tarjeta (`UI rises`).
     - Ráfaga de cubos jade (`Data run`) corre por la ruta hacia la tarjeta del cliente, que enciende un sello verde brillante **`CERRADA · MISMO DÍA`**.

5. **Parada 5 · Curtain Call & Cierre (`Comenta` → `fin`)**
   - **Rol:** `cta`
   - **Cámara:** *Pull-back* amplio sobre todo el escritorio mostrando las 4 estaciones y la ruta jade continua ocupando >70% del ancho útil.
   - **Acción:** *Curtain call*: todos los personajes voxel rebotan en ola de izquierda a derecha; una **tarjeta física de cierre Autonomek** (textura con logo oficial `branding/03-mineral-jade/horizontal-oscuro.png` + píldora brillante `#55d099` **`COMENTA: COTIZADOR`**) cae con *slam* suave en la mitad superior del escritorio (`y` centrado arriba de los subtítulos, hold final `<= 1.2 s` con respiración sutil de cubos jade).

## Plan de Audio (`estilo.json` + `mezcla.py`)
- **Música:** `ambient-2` o `lofi-1` (`musica_db: -22`, *voiceover carve* automático a `-14 LUFS`).
- **SFX anclados a palabras:**
  - `t = 0.0`: `notificacion` (llega pedido mayorista)
  - `precios`: `teclado` (caos buscando en Excel)
  - `veinticuatro`: `feedback` (alerta de 24h)
  - `cierra`: `whoosh` (subida de cámara a la carrera)
  - `primero`: `swoosh` (sobre rápido ganando)
  - `Autonomek`: `whoosh` (whip hacia tarjeta Mineral Jade)
  - `clic`: `click` + `pop` (slam en botón `1 CLIC` + extracción del PDF)
  - `día`: `dinero` (cierre de venta en el mismo día)
  - `COTIZADOR`: `pop` (caída de tarjeta de cierre)
