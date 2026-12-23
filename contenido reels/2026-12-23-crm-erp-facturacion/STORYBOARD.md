# STORYBOARD · CRM vs. ERP vs. Facturación (`/precise-mechanism`)

## PAGE
- **Problem:** Dueños de negocio confunden CRM, ERP y sistema de facturación y terminan pagando herramientas equivocadas o duplicadas.
- **Audience:** Dueños de pymes y gerentes operativos no técnicos (móvil `9:16`).
- **Goal:** En ~38 s dejar claro el rol secuencial de cada pieza (*antes / durante / después*) y qué se rompe si falta una.
- **Emotion:** Claridad mecánica inmediata ("ah, por fin entendí cómo encajan").

## Sistema visual único (Lámina Anatómica Mecánica)
- **Fondo plano (opaco white-flash guard):** `#F3F0EA` con cuadrícula milimétrica sutil `#E7E1D6` y marco de lámina técnica.
- **Neutro mecánico (chasis / puentes / engranajes sin activar):** `#DDD8CF` (sombra `#C6C0B5`, contorno `#9E978B`).
- **Tinta tipográfica y líneas guía:** `#25282D` (`Inter` / `Inter Tight` + `JetBrains Mono` en caps).
- **3 colores lógicos (roles fijos):**
  - `CRM (Antes · Demanda)`: `#3B7CA5` (sombra `#2D6080`, borde `#1E3F54`)
  - `ERP (Durante · Operación)`: `#E6A93B` (sombra `#C28C2B`, borde `#7A5518`)
  - `Facturación (Después · Cobro)`: `#2E9B70` (sombra `#217453`, borde `#154A35`)
- **1 acento único (fallo / alerta):** `#E8472A` (bermellón).

## Mecánica forjada para esta pieza (Component Forge)
- **Tren de 3 engranajes involuta reales** generados por código determinista en SVG con `m = 13`, dientes `z1=14`, `z2=20`, `z3=16`, distancia exacta `d12 = 221`, `d23 = 234`, fase de engrane matemáticamente verificada.
- **Reloj maestro de velocidad (`masterClock`):** integral numérica de `ω(t)` (normal → pulso de énfasis → paro/desacoplo → slip caótico independiente → re-acople sincronizado exacto) para que ningún diente jamás "patine" mientras está engranado.
- **Dye Front radial:** cada engranaje se tiñe mediante un `<clipPath>` circular creciente desde su eje/punto de contacto cuando la voz lo nombra.

## Reglas de seguridad 9:16
- Todo texto clave y etiquetas dentro de `x: 70..960`, `y: 120..1580`.
- Subtítulos karaoke (`compositions/captions.html`) fijados en `y: 1235..1470` (lejos de los 320 px inferiores y sin tapar el engranaje 3 ni el bloque de título).
- Cero `ui-reel`, cero logo Autonomek (pieza 100 % educativa), cero mojibake UTF-8.
