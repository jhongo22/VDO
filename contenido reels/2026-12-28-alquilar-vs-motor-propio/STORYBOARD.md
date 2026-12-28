# STORYBOARD · Alquilar licencias vs. motor propio (`/precise-mechanism`)

## PAGE
- **Problem:** Empresas con 20–25+ empleados siguen pagando licencias SaaS que escalan cada vez que contratan, sin ver el momento exacto en que alquilar supera a construir un sistema propio.
- **Audience:** Dueños de empresa, gerentes de operaciones y directores de tecnología en LatAm/ES.
- **Goal:** Hacer tangible —con física mecánica y números simples— por qué el costo por asiento se dispara y en qué ventana (MES 10–14) se cruza con un sistema propio.
- **Emotion:** Claridad reveladora → tensión creciente → encaje limpio y satisfacción lógica.

## 3 conceptos evaluados (y ganador)
1. *Hoja de cálculo comparativa* (descartado: modo diapositiva, se ve aburrido y genérico).
2. *Carrera de dos autos* (descartado: metáfora trillada, no comunica acumulación de peso ni cero costo marginal).
3. **Ganador · Cronógrafo financiero de doble balanza + gráfica mecánica acoplada:** dos trenes de engranajes involuta acoplados en paralelo alimentan una balanza real (izquierda Coral `SaaS`, derecha Mineral Jade `Motor propio`) conectada por bielas a una gráfica XY mecánica que barre `MES 1 → MES 14`. Al quitar el logo, sigue siendo inconfundiblemente un experimento de relojería financiera.

## Lógica estricta de color (sin arcoíris)
- **Fondo y chasis neutro:** Obsidiana `#050706` / superficie `#0b100e` / paneles `#121b17` / chasis acero neutro `#252e2a`, `#3f4b46`, `#73807a`, tinta `#eef3f0`.
- **Coral `#ff6b6b`:** Exclusivo de renta SaaS creciente por asiento (`+$60/mes`).
- **Mineral Jade `#55d099`:** Exclusivo de plataforma propia (`CÓDIGO + BD`, `+$0 por usuario nuevo`).
- **Ámbar `#f5b041`:** Exclusivo del cronómetro `MES 1 → 14` y la zona de cruce (`MES 10–14`).
- **Mineral Sage `#a4cebb`:** Exclusivo del isotipo oficial Keystone `A` en el cierre sobrio.

## Arquitectura de precisión (Componente forjado)
- **Doble tren involuta acoplado matemáticamente:** módulo `m = 4.2`, `z1 = 24 (r = 50.4)`, `z2 = 16 (r = 33.6)`, `z3 = 20 (r = 42.0)`. Centro exacto `d12 = 84.0 px`, `d23 = 75.6 px`. Relaciones de giro exactas (`-1.5×`, `+1.2×`).
- **Balanza física real:** brazo central pivoteado con indicador ámbar y 2 platos colgados por bielas siempre verticales (los platos se contra-rotan `-angle` para mantenerse siempre nivelados!).
- **Compuerta de desvío `+$0` (Motor propio):** las 5 nuevas fichas de usuario entran por un ducto jade al estante `EQUIPO` sin caer sobre el plato de costo — demostración física instantánea de costo marginal cero.
- **Gráfica XY mecánica inferior:** sincronizada por la misma variable maestra `month ∈ [1, 14]`, dibujando la curva coral ascendente y la meseta jade horizontal hasta el cruce en la franja ámbar `MES 10–14`.

## Dirección de cámara y continuidad (`motion-doctrine`)
- Mundo continuo único de plano-secuencia vertical sobre `#cam` (`1080×1920`, `60 fps`), con transiciones guiadas por cámara real + un corte sobrio de cierre (`#escena-cierre` vía `Cut-the-Curve` en profundidad `Z` con `inverse zoom-through` y fondo `#root` opaco `#050706`).
- **Frame 0 (`t = 0.0 s`):** cero negro, cero fade-in. Ambas máquinas visibles y girando en `MES 1`, titular `Alquilar vs. ser dueño` arriba (safe zone `y = 148`), fichas coral cayendo sobre el plato izquierdo (`20 × $60 = $1.200/MES`).
- **Pattern interrupts irregulares:**
  - `0.0 s`: gancho en acción + `FX.cameraPunch` ligero
  - `~3.8 s`: zoom-in hacia el tren Coral y ficha maestra `$60/mes`
  - `~7.6 s`: ráfaga de 20 fichas + hundimiento físico del brazo izquierdo
  - `~11.8 s`: golpe `+5 USUARIOS` (`$1.500/MES`) con `FX.squashImpact`
  - `~16.0 s`: paneo rápido hacia el lado derecho + baño de color Mineral Jade (`CÓDIGO + BD`)
  - `~20.2 s`: compuerta `+$0` desviando 5 fichas sin mover el plato jade
  - `~24.5 s`: pull-out hacia la gráfica mecánica + aceleración `MES 1 → 14` (clics acelerando + breve silencio)
  - `~29.0 s`: **SIGNATURE MOVE** — impacto exacto del cruce en franja ámbar `MES 10–14` (`FX.cameraPunch` + `FX.burst` + `FX.shockwave` + encaje limpio)
  - `~33.5 s`: pull-out de equilibrio total + cierre sobrio Autonomek (Keystone `A` oficial + CTA guardado)
- **Zonas seguras 9:16:** toda información vital dentro de `x: 90–960`, `y: 120–1590`. Subtítulos karaoke (`compositions/captions.html`) en `y = 1360–1520` con pill de alto contraste.
