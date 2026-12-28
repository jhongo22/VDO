# STORYBOARD · Autopsia Técnica en 1,1 Segundos (`/hardcore-info`)

## PAGE
- **Problem:** La gente cree que un agente que responde rápido está adivinando o usando respuestas enlatadas.
- **Audience:** Dueños de negocio, equipos operativos y curiosos de IA que todavía validan audios y comprobantes de pago manualmente.
- **Goal:** Mostrar de forma concreta y visual las 3 verificaciones internas (transcripción, catálogo real y OCR de comprobante) en un corte técnico limpio.
- **Emotion:** Asombro lúcido e ingeniería tangible (*"ah, ahora veo cómo funciona por dentro"*).

## 3 conceptos considerados (elegimos el #1)
1. **Lámina anatómica en sección (ELEGIDO):** Un dispositivo vertical de ingeniería (carcasa tipo transductor/teléfono industrial) seccionado en vivo revelando 3 cámaras apiladas conectadas por ductos ortogonales, con plano de corte achurado y un único acento azul cobalto viajando por la tubería de señal. *Test de tapar el logo:* no tiene logo y es inconfundiblemente una lámina de enciclopedia técnica viva.
2. **Despiece 3D explosivo (`/teardown`):** Separar capas flotando en Three.js. Descartado porque el brief propone `/hardcore-info` (line-art cutaway).
3. **Diagrama de flujo SaaS oscuro:** Tarjetas redondeadas con líneas punteadas. Prohibido por estilo y regla anti-slop.

## Sistema visual (`0 %` venta · sin marca Autonomek)
- **Superficie:** Lámina de papel técnico marfil/gris suave `#F2EFE9` con retícula ortogonal sutil (`rgba(23,27,32,0.055)` cada `60 px`, eje principal cada `300 px`), grano monocromo determinista (SVG `feTurbulence` sutil estático) y marco técnico fino con marcas de registro limpias (cero HUD falso, cero contadores de diapositiva `01/07`).
- **Tinta principal:** Carbón grafito `#161B22`, grafito secundario `#4B5563`, línea guía `#6B7280`.
- **3 grosores estrictos de trazo:**
  1. **Contorno exterior dominante:** `3.5 px` (`#161B22`)
  2. **Plano de corte / sección:** `2.2 px` (`#161B22`) con achurado diagonal `<pattern id="hatch">` a `45°` en el espesor de la pared seccionada
  3. **Detalle interior, guías y cotas:** `1.0 px` (`#525D6B`)
- **Color de acento dominante:** Azul cobalto técnico `#1D4ED8` (pulso luminoso `#2563EB`, baño suave `#DBEAFE` para la señal, ductos activos, onda de audio y haz OCR).
- **Acentos funcionales exclusivos en la compuerta Payoff:** Verde técnico `#15803D` (carril `OK: CONFIRMA`) y Ámbar técnico `#B45309` (carril `DUDA: ESCALA`), respetando exactamente el brief de beats.
- **Tipografía offline:** `Inter Tight` 700/800 (titulares y sellos), `Inter` 500/600/700 (etiquetas legibles), `JetBrains Mono` 500 (cotas, cronómetro `0,00 s → 1,10 s` y valores del recibo).
- **Zonas seguras 9:16 (`1080×1920`):** Caja segura `x: 90–960`, `y: 120–1600` (despeja `120 px` arriba/derecha y `320 px` abajo). Subtítulos karaoke en `y = 1350–1520` sin tapar el corte técnico.

## Movimiento, cámara y componente forjado
- **Registro (`motion-designer`):** `technical` con un momento `expressive` en el impacto de bifurcación. Curvas `kit.land`, `kit.heavy`, `kit.whip`, `kit.reveal`, `kit.leave`; cero fades planos genéricos y cero wobbles de relleno.
- **Componente forjado único:** **Chasis seccionable en SVG con plano de corte deslizante (`<clipPath>` + pared achurada `#hatch` móvil)** que revela 3 cámaras reales apiladas y un cronómetro de precisió sincronizado al reloj maestro `timeline.json`.
- **Vida continua (`<= 1.2 s`):** En cada plano hay pulsos cobalto recorriendo ductos, onda acústica modulada deterministamente, hoja de catálogo deslizándose con cursor de lectura, haz OCR barriendo el recibo y compuerta articulada que gira mecánicamente.
- **Pattern interrupts (irregulares, cada 2–4 s):**
  1. `t = 0.0 s`: Frame 0 ya abierto al 35% con placa de cubierta deslizándose y onda + recibo entrando.
  2. `t = 2.0 s`: Golpe micro-cámara (`FX.cameraPunch`) + sellado del titular de corte.
  3. `t = ~4.8 s`: Split comparativo `HUMANO` vs `AGENTE 1,1 s` con aceleración de barra humana y cronómetro lento.
  4. `t = ~9.2 s`: Zoom-in macro (`#cam`) a **Cámara 1 (Transcripción)**.
  5. `t = ~14.2 s`: Descenso vertical guiado por el pulso cobalto a **Cámara 2 (Catálogo real)**.
  6. `t = ~19.5 s`: Zoom macro y barrido láser OCR en **Cámara 3 (Lectura visual)**.
  7. `t = ~25.5 s`: Bifurcación física en la compuerta (`OK` verde / `DUDA` ámbar) + `FX.shockwave`.
  8. `t = ~29.5 s`: Pull-out majestuoso al corte completo con cronómetro clavado en `1,10 s`.

## Arquitectura de composiciones HyperFrames
Se usa una **única sub-composición continua `compositions/escena.html`** (`data-track-kind="graphics"`) para que el plano de corte, los ductos y la cámara `#cam` viajen físicamente de una cámara interna a la otra **sin cortes falsos ni saltos de lámina** (un solo dispositivo físico real explorado en macro), más **`compositions/captions.html`** (`data-track-kind="captions"`) con subtítulos karaoke palabra por palabra en zona segura `y: 1380–1530`.
- Nota: `compositions/escena.html` es un plano secuencia técnico de corte y zoom macro sobre el mismo dibujo ortográfico SVG. Al no haber saltos abruptos entre escenas sino un único mundo físico continuo con viajes de cámara (`#cam`), el movimiento mantiene continuidad vectorial absoluta en todo el metraje.
