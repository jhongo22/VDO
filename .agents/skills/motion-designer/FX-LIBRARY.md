# FX Library (`fx-kit.js`) — Motor Procedural Seek-Safe estilo `mo.js`

`fx-kit.js` aporta la energía cinética que suele faltar en videos hechos por código: explosiones geométricas radiales, ondas expansivas, líneas de velocidad, golpes de cámara con micro-shake, aterrizajes elásticos (*squash & stretch*), estelas de chispas, subrayados energéticos y contadores deterministas.

A diferencia de `mo.js` (que usa `requestAnimationFrame` propio y falla al exportar cuadro a cuadro en HyperFrames), **todas las primitivas de `FX` construyen tweens puros sobre una timeline GSAP pausada** y usan un PRNG determinista (`FX.rand(seed)`). Si avanzas, retrocedes o saltas a cualquier segundo, cada fotograma es 100% reproducible.

Todas las capas SVG creadas con `FX.ensureLayer()` llevan `data-layout-ignore="true"` para que `npx hyperframes check` nunca reporte falsos positivos de oclusión de texto.

---

## Instalación en cualquier composición HyperFrames

Copia `gsap.min.js`, `motion-kit.js` y `fx-kit.js` en `assets/` del proyecto de video y cárgalos en orden dentro del `<template>`:

```html
<script src="assets/gsap.min.js"></script>
<script src="assets/motion-kit.js"></script>
<script src="assets/fx-kit.js"></script>
```

Inicializa la capa overlay una sola vez por escena:

```js
const fxSvg = FX.ensureLayer('#root', 'fx-layer', 1080, 1920);
```

---

## Referencia rápida de primitivas

### 1. `FX.burst(tl, svg, x, y, at, opts)`
Explosión geométrica radial inspirada en `mojs.Burst`. Ideal para clicks, apariciones de logos, pagos completados, cambios de estado y acentos en palabras clave.
- `opts`:
  - `count` (`10`): número de partículas radiales
  - `radius` (`120`): radio final de expansión en px del `viewBox`
  - `innerRadius` (`20`): radio inicial de salida
  - `shape` (`'mixed'`): `'mixed' | 'line' | 'circle' | 'cross' | 'triangle'`
  - `color` (`'#55d099'`) o `colors` (`['#55d099', '#a4cebb', '#ffffff']`)
  - `strokeWidth` (`4`), `size` (`14`), `duration` (`0.45`), `spin` (`0` grados), `seed` (`1`)

### 2. `FX.shockwave(tl, svg, x, y, at, opts)`
Anillos concéntricos expansivos que afinan el trazo al crecer. Úsalo junto a `FX.burst` o `FX.cameraPunch`.
- `opts`: `rings` (`2`), `fromR` (`12`), `toR` (`180`), `color` (`'#55d099'`), `strokeWidth` (`6`), `duration` (`0.5`), `stagger` (`0.07`), `dashArray` (`''`).

### 3. `FX.speedLines(tl, svg, at, opts)`
Líneas de velocidad para vender energía en cortes whip, ganchos iniciales o entradas a alta velocidad.
- `opts`: `mode` (`'radial' | 'horizontal' | 'vertical'`), `dir` (`-1` o `1`), `count` (`18`), `color` (`'#ffffff'`), `opacity` (`0.35`), `duration` (`0.32`), `width` (`1080`), `height` (`1920`), `cx`, `cy`, `seed` (`7`).

### 4. `FX.cameraPunch(tl, camEl, at, opts)`
Golpe de cámara (*punch-in*) con micro-shake determinista que decae a cero. Aplica siempre sobre `#cam` o `#mundo`, **nunca sobre subtítulos fijos**.
- `opts`: `scale` (`1.08`), `returnScale` (`1.0`), `intensity` (`10`), `shakes` (`4`), `duration` (`0.34`), `seed` (`3`).

### 5. `FX.squashImpact(tl, el, at, opts)`
Aterrizaje físico con compresión horizontal y rebote vertical (*squash & stretch*) para personajes, tarjetas físicas, botones e íconos con masa.
- `opts`: `scaleX` (`1.22`), `scaleY` (`0.78`), `dropY` (`-40`), `duration` (`0.36`), `transformOrigin` (`'50% 100%'`).

### 6. `FX.sparkTrail(tl, svg, points, at, opts)`
Estela de partículas determinista a lo largo de una ruta `[{x, y}, ...]` (ideal detrás de un cursor, paquete de datos, cohete o línea trazada).
- `opts`: `count` (`16`), `color` (`'#55d099'`), `size` (`8`), `spread` (`36`), `duration` (`0.55`), `seed` (`11`).

### 7. `FX.accentUnderline(tl, svg, x1, y1, x2, y2, at, opts)`
Subrayado o trazo energético con curva ligera que se dibuja en tiempo real.
- `opts`: `color` (`'#55d099'`), `strokeWidth` (`8`), `curve` (`12`), `duration` (`0.32`).

### 8. `FX.counterRoll(tl, el, fromVal, toVal, at, opts)`
Contador numérico 100% seek-safe para KPIs, horas ahorradas o conversiones.
- `opts`: `prefix` (`''`), `suffix` (`''`), `decimals` (`0`), `duration` (`0.7`), `ease` (`'power3.out'`), `formatter` (función opcional `(val) => string`).

---

## 4 Recetas combinadas (Impact Recipes)

### Receta A · Clic de cursor + Explosión UI
```js
const tClick = 2.40;
FX.squashImpact(tl, '#cta-btn', tClick - 0.04, { dropY: 0, scaleX: 1.08, scaleY: 0.9, duration: 0.24 });
FX.burst(tl, fxSvg, 540, 960, tClick, { count: 12, radius: 150, colors: ['#55d099', '#a4cebb', '#ffffff'] });
FX.shockwave(tl, fxSvg, 540, 960, tClick, { rings: 2, toR: 210, color: '#55d099' });
FX.cameraPunch(tl, '#cam', tClick, { scale: 1.05, intensity: 6, duration: 0.28 });
```

### Receta B · Whip-Cut de alta energía (Pattern Interrupt en 9:16)
```js
FX.speedLines(tl, fxSvg, 0.0, { mode: 'horizontal', dir: -1, count: 22, opacity: 0.4, duration: 0.28 });
FX.cameraPunch(tl, '#cam', 0.0, { scale: 1.1, returnScale: 1.0, intensity: 12, duration: 0.30 });
```

### Receta C · Aterrizaje de dato héroe (`+60%` / `25h`)
```js
FX.counterRoll(tl, '#kpi-num', 0, 60, 1.10, { prefix: '+', suffix: '%', duration: 0.65 });
FX.accentUnderline(tl, fxSvg, 340, 860, 740, 860, 1.55, { color: '#55d099', strokeWidth: 10, curve: 14 });
FX.burst(tl, fxSvg, 745, 850, 1.75, { count: 8, radius: 95, shape: 'cross', color: '#55d099' });
```

### Receta D · Viaje de datos / Conexión entre sistemas
```js
const route = [{ x: 220, y: 600 }, { x: 540, y: 820 }, { x: 860, y: 640 }];
FX.sparkTrail(tl, fxSvg, route, 3.20, { count: 20, color: '#55d099', spread: 28, duration: 0.55 });
FX.shockwave(tl, fxSvg, 860, 640, 3.68, { rings: 1, toR: 130, color: '#a4cebb' });
```
