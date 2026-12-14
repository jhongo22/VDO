---
name: motion-designer
description: Author motion like a senior motion designer instead of flat AI presets. Read before animating anything in HyperFrames (GSAP timelines, CSS, Three.js). Replaces generic defaults (power3.out, fade up 24px, 0.4–0.6s, even staggers, static holds) with hand-shaped bezier curves, weight-based timing, arcs, anticipation, uneven lead/reaction offsets, plus motion-kit.js and fx-kit.js (seek-safe mo.js-inspired procedural bursts, shockwaves, speed lines, squash & stretch, camera punches, and counters).
---

# Motion Designer (Curvas, Coreografía y Motor VFX)

Los videos hechos por agentes suelen verse planos porque caen siempre en el mismo hábito: todo sube `24 px` con `opacity: 0 → 1` usando `power3.out` durante `0.5 s` en escalonados idénticos, y luego **nada vuelve a moverse**.

Esta skill reemplaza esos hábitos dentro de las escenas de **HyperFrames** combinando dos librerías 100% deterministas (*seek-safe*, sin `requestAnimationFrame` ni `Math.random()`):
1. **`motion-kit.js`** (`LIBRARY.md`) — Curvas hechas a mano (influencia After Effects 70–90%), tiempos por distancia y peso, arcos, anticipación, arrastre y tratamientos tipográficos.
2. **`fx-kit.js`** (`FX-LIBRARY.md`) — Primitivas procedurales estilo `mo.js` integradas directamente a tu timeline GSAP (`FX.burst`, `FX.shockwave`, `FX.speedLines`, `FX.cameraPunch`, `FX.squashImpact`, `FX.sparkTrail`, `FX.accentUnderline`, `FX.counterRoll`).

> **Coordinación con `motion-doctrine`:** dentro de cada escena mandan las curvas de `motion-kit.js` sobre los presets planos `power1–4`, mientras el master timeline (`index.html`) usa `seam-stamp.mjs` para empatar velocidades entre cortes. Y los tramos sostenidos (*holds*) **nunca se mantienen vivos con flotación o `wiggle` decorativo sobre tarjetas o textos**, sino mediante acción real: deriva sutil de cámara con intención, micro-reacciones UI, contadores, partículas de causa o actuación de personaje.

---

## Flujo de trabajo en cada composición

1. **Lee los catálogos antes de codificar:** `LIBRARY.md` (registros y curvas) y `FX-LIBRARY.md` (primitivas de impacto).
2. **Elige un registro por pieza** (`technical`, `editorial`, `premium`, `expressive`, `playful`, `calm`). Mezclar un momento expresivo dentro de una pieza técnica funciona; usar todo a la vez convierte el video en demo sin jerarquía.
3. **Decide qué ES cada movimiento antes de elegir su easing:** ¿este titular entra por máscara (`revealLines`), ajusta tracking (`trackIn`), se teclea (`typeOn`) o aterriza con golpe de cámara (`cameraPunch`)? El texto de apoyo casi siempre entra en corte limpio (`cut`).
4. **Copia `gsap.min.js`, `motion-kit.js` y `fx-kit.js` a `assets/` del proyecto** y cárgalos en ese orden dentro del `<template>` de la composición.
5. **Verifica frame a frame con `npx hyperframes snapshot`** y `npx hyperframes check --json`.

---

## Reglas de oro de movimiento

- **Cero presets por defecto:** evita `power1–4` genéricos como piloto automático dentro de escenas. Usa `MotionKit.curve('kit.land')`, `'kit.heavy'`, `'kit.whip'`, `'kit.leave'`, curvas Material 3 / Carbon o `MotionKit.bez(x1, y1, x2, y2)`.
- **Curvas distintas por eje (`arc`):** si algo se lanza o salta, `x` e `y` viajan con curvas distintas para describir un arco real.
- **Duración por distancia y masa:** usa `MotionKit.dur(px, weight)` (`0.7` ligero, `1.0` normal, `1.35` pesado), nunca `0.5 s` por costumbre.
- **Salidas más rápidas que entradas (~0.65×):** aceleran al irse (`kit.leave`, `exitTo`) en vez de frenar en pantalla.
- **Líder y reacciones desfasadas:** usa `MotionKit.react(i)` (`0, 4, 9, 15, 22, 30 frames`), nunca un `stagger: 0.08` uniforme.
- **Causa y efecto con VFX en el mismo frame:** cuando un cursor presiona, un dato aterriza o un objeto impacta, dispara `FX.burst` + `FX.shockwave` + `FX.cameraPunch` exactamente en ese instante `t`.
- **Prohibido el "look IA barato":** nada de blur-in en todos los textos, orbes brillantes flotando sin causa o gradientes en texto. El desenfoque pertenece al movimiento rápido (`data-motion-blur="on"`), no a aparecer en pantalla.

---

## Ejemplo real en una composición HyperFrames (`compositions/hero.html`)

```html
<template>
  <style>
    #root { position: relative; width: 100%; height: 100%; background: #050706; overflow: hidden; }
    #cam { position: relative; width: 100%; height: 100%; }
    #kpi { font: 800 148px/1 'Inter', sans-serif; color: #f1f6f3; }
    #sub { font: 500 42px/1.2 'Inter', sans-serif; color: #a4cebb; }
  </style>

  <div id="root">
    <div id="cam">
      <div id="kpi">0%</div>
      <div id="sub">Menos tareas manuales</div>
    </div>
  </div>

  <script src="assets/gsap.min.js"></script>
  <script src="assets/motion-kit.js"></script>
  <script src="assets/fx-kit.js"></script>
  <script>
    (function () {
      const { curve, dur, arc, cut, trackIn } = MotionKit;
      const tl = gsap.timeline({ paused: true });
      const fxSvg = FX.ensureLayer('#root', 'fx-hero', 1080, 1920);

      // 1. Entrada física con arco + aterrizaje con peso
      arc(tl, '#kpi', { x: -240, y: 90 }, { x: 0, y: 0 }, 0.0);
      trackIn(tl, '#sub', 0.18, { from: '0.24em', ease: curve('kit.reveal') });

      // 2. Contador determinista + impacto VFX al rematar el número
      FX.counterRoll(tl, '#kpi', 0, 60, 0.25, { prefix: '+', suffix: '%', duration: 0.65 });
      FX.cameraPunch(tl, '#cam', 0.90, { scale: 1.07, returnScale: 1.0, intensity: 10, duration: 0.32 });
      FX.burst(tl, fxSvg, 540, 880, 0.90, { count: 12, radius: 165, colors: ['#55d099', '#a4cebb', '#ffffff'] });
      FX.shockwave(tl, fxSvg, 540, 880, 0.90, { rings: 2, toR: 220, color: '#55d099' });
      FX.accentUnderline(tl, fxSvg, 330, 1020, 750, 1020, 0.92, { color: '#55d099', strokeWidth: 9 });

      window.__timelines = window.__timelines || {};
      window.__timelines['hero'] = tl;
    })();
  </script>
</template>
```
