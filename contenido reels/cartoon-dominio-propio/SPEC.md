# SPEC — Dominio Propio vs Gmail (v3 · Vox Documentary Editorial Collage)

## 1. Concepto y Dirección Visual
Pieza documental vertical (`1080×1920`, `30 fps`, `49.953 s`) en estilo **Vox Documentary Editorial Collage** (`vox-explainer`), completamente diferenciada de las piezas SaaS oscuras de la serie (`cartoon-bot-vs-agente-ia`).

- **Paleta editorial estricta**:
  - Crema Papel Base: `#F1E6D0`
  - Papel Archivo: `#FBF7EE`
  - Tinta Navy Editorial: `#14213D`
  - Rojo Bermellón Editorial: `#B8312A`
  - Amarillo Resaltador Vox: `#F2C230`
  - Cartón Corrugado Kraft (Escena 1): `#C8A27A` / `#5E3E22`
- **Materialidad táctica (100% CSS/SVG local, cero CDN)**:
  - Tramas *halftone* en márgenes y esquinas, papel pautado y grilla editorial, bordes rasgados con `clip-path`, cinta adhesiva translúcida, círculos/subrayados/flechas dibujadas a mano en SVG (`stroke-dashoffset`), sellos de goma y sombras duras desplazadas (`10px 12px 0`).
- **Tipografía local (`assets/fonts/`)**:
  - `VoxCondensed` (`bahnschrift.ttf`, variación `wght 700, wdth 75`, mayúsculas) para titulares y subtítulos.
  - `EB Garamond` (`EBGaramond-400.woff2`, `EBGaramond-700.woff2`) para citas editoriales y notas al pie.
  - `JetBrains Mono` (`jetbrainsmono-700.woff`) para URLs, correos, códigos de expediente y sellos.
- **Movimiento ("Motion on Twos")**:
  - Curvas escalonadas (`steps(2)`, `steps(3)`, `steps(4)`, `steps(6)`) para caídas de tarjetas, barridos de resaltador, trazos de marcador y transiciones entre escenas (`ledger.json`).

## 2. Arquitectura de Escenas (`Track 0`) y Safe Area
Contenido principal centrado dentro de la zona segura `y = 210..1490`; subtítulos en `bottom: 220px` (`y ≈ 1560..1700`).

1. **`scene1-tarjeta` (`0.000..8.900s`)** — *Expediente 01: Primera Impresión*:
   - Beat 1: Recorte rasgado `"TU CORREO DE GMAIL TE ESTÁ QUITANDO CONTRATOS"` con resaltador amarillo y boleta de propuesta `$18,500 USD` (`ventas.empresa99@gmail.com`) con círculo rojo y sello `RECHAZADO`.
   - Beat 2: Dossier ejecutivo navy `#14213D` (`TU MEJOR TRAJE. TU MEJOR OFERTA.`).
   - Beat 3: Recorte de cartón corrugado kraft (`empresa99@gmail.com` · `“Llámame :)”` · `CERO RESPUESTA`) cayendo sobre el dossier inferior.
   - Transición `seam-1-2` (`8.900s`): barrido escalonado `-X` (`steps(4)`).
2. **`scene2-desconfianza` (`8.900..19.800s`)** — *Prueba 02: Lo que ve el cliente*:
   - Tablero punteado con franja lateral navy/halftone: Evidencia A (`tumarca.wordpress.com` · `SUBDOMINIO GRATUITO`), Evidencia B (`ventas123@gmail.com` · `$12,400 USD` · `CORREO GENÉRICO`), medidor en bloques bajando a `CRÍTICA · 15%` y tira roja `¿ESTA EMPRESA ES REAL? · DUDA ANTES INCLUSO DE LEER TU PRECIO`.
   - Transición `seam-2-3` (`19.800s`): punch-in escalonado `+Z` (`steps(4)`).
3. **`scene3-autoridad` (`19.800..29.200s`)** — *El Cambio: Identidad Propia*:
   - Lámina contraste Navy `#14213D`: tarjetas papel crema con sombra amarilla (`https://tumarca.com` + `hola@tumarca.com`), contador amarillo `0.0s -> 2.0s` (`CAMBIAN LA CONVERSACIÓN`) y 3 fichas numeradas (`01 RESPALDO`, `02 ORDEN`, `03 EMPRESA QUE VA EN SERIO`).
   - Transición `seam-3-4` (`29.200s`): arrastre escalonado `-Y` (`steps(4)`).
4. **`scene4-confianza` (`29.200..38.800s`)** — *3 Ventajas Reales*:
   - Papel grilla `#FBF7EE`: diagrama de ruta `hola@tumarca.com` esquivando `SPAM` hacia `BANDEJA ✓`, comparativa `tumarca.wordpress.com` tachado vs `tumarca.com`, y hoja `COTIZACIÓN #2026-084` (`CADA ENVÍO CONSTRUYE TU MARCA · 100% TUYA ✓`).
   - Transición `seam-4-5` (`38.800s`): barrido escalonado `-X` (`steps(4)`).
5. **`scene5-cta` (`38.800..49.953s`)** — *Conclusión y Cierre Autonomek*:
   - Beat 1: Póster `"NO PIERDAS CLIENTES SERIOS"` + recorte kraft tachado `"empresa99@gmail.com · DETALLE BARATO"`.
   - Beat 2: Banda navy con logo oficial `assets/brand/lockup-horizontal-white.svg`, 3 fichas de servicio (`DOMINIO PROPIO`, `SITIO WEB`, `CORREOS CORP.`), cinta amarilla `ESCRÍBENOS HOY` y tarjeta de contacto `#p5-contact-card` (`autonomek.com`, `+57 301 014 7443`).

## 3. Entregable
- `resultados/v3/cartoon-dominio-propio-v3.mp4` (`1080×1920`, `30 fps`, ~`49.97 s`, audio H.264/AAC).
- Versiones anteriores (`v1`, `v2`) conservadas intactas en `resultados/v1/` y `resultados/v2/`.
