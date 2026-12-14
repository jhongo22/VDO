# Retention Pacing & Loops in HyperFrames (9:16)

Guía práctica en **HyperFrames + GSAP + `MotionKit` + `FX`** para construir ganchos inmediatos, *pattern interrupts* irregulares y loops invisibles sin depender de React ni Remotion.

---

## 1. Gancho en Frame 0 (cero fade-up)

En `t = 0.0`, los elementos principales ya deben tener presencia visual inmediata (`opacity: 1`). El movimiento de los primeros `0.00 – 0.35 s` entra en pleno impulso para frenar el scroll:

```html
<script>
  const { curve } = MotionKit;
  const tl = gsap.timeline({ paused: true });
  const fxSvg = FX.ensureLayer('#root', 'fx-hook', 1080, 1920);

  // Frame 0: el héroe ya es visible al 85-108% y asienta con energía + líneas de velocidad
  tl.fromTo('#hook-title',
    { scale: 1.18, y: -18, opacity: 1 },
    { scale: 1.0, y: 0, duration: 0.28, ease: curve('kit.land') },
    0
  );
  FX.speedLines(tl, fxSvg, 0.0, { mode: 'radial', count: 16, opacity: 0.32, duration: 0.28 });
  FX.cameraPunch(tl, '#cam', 0.0, { scale: 1.06, returnScale: 1.0, intensity: 8, duration: 0.26 });
</script>
```

---

## 2. Interrupts desiguales sobre una timeline GSAP (`#cam`)

Nunca dejes que `#cam` se quede quieto más de `2–4 s`. Programa puntos de interrupción desfasados respecto al ritmo del habla o del beat:

```js
// Tiempos irregulares de pattern interrupt (segundos reales de la escena)
const interrupts = [
  { t: 1.35, scale: 1.10, intensity: 8 },
  { t: 3.40, scale: 1.00, intensity: 5 },  // pull-back al abrir nueva prueba
  { t: 5.90, scale: 1.14, intensity: 11 }, // punch-in en palabra clave
  { t: 8.65, scale: 1.03, intensity: 7 }
];

interrupts.forEach((step, idx) => {
  FX.cameraPunch(tl, '#cam', step.t, {
    scale: step.scale,
    returnScale: step.scale > 1.08 ? 1.06 : 1.0,
    intensity: step.intensity,
    duration: 0.30,
    seed: 10 + idx
  });
});
```

### Variedad real en cada interrupt (no solo zoom)
Alterna entre:
1. **Zoom-in + `FX.burst`** cuando aparece un dato o solución clave.
2. **Cambio de paleta/contraste local** (ej. resaltar tarjeta activa y atenuar resto a `opacity: 0.45`).
3. **Subrayado cinético (`FX.accentUnderline`)** sobre la palabra crítica mientras habla la voz.
4. **Prop que cruza la pantalla** o cámara que panea `350–600 px` hacia el siguiente módulo del sistema.

---

## 3. Loop perfecto (`frame 0 === frame N`)

Si diseñas un Short en loop continuo (`duration = 12.0s`):

```js
// Estado exacto de entrada (t = 0.0)
const BASE_CAM = { x: 0, y: 0, scale: 1, rotation: 0 };
tl.set('#cam', BASE_CAM, 0);

// ... desarrollo de la historia entre 0.2s y 11.4s ...

// Retorno acelerado en los últimos 0.45s hacia el mismo encuadre inicial
tl.to('#cam', {
  x: BASE_CAM.x,
  y: BASE_CAM.y,
  scale: BASE_CAM.scale,
  rotation: BASE_CAM.rotation,
  duration: 0.45,
  ease: MotionKit.curve('kit.whip')
}, 11.55);
```

Verifica el loop con:
```bash
npx hyperframes snapshot . --at 0,11.96 --output resultados/loop-check
```
Compara ambos PNGs: la silueta, color de fondo y posición del héroe deben coincidir limpiamente.

---

## 4. Guía de Safe Zones para `1080×1920`

```text
+------------------------------------------+  y = 0
|        RESERVADO PLATAFORMA (120px)      |
+------------------------------------------+  y = 120
|                                     | R  |
|   ZONA SEGURA UNIVERSAL             | E  |
|   900 x 1400 px                     | S  |
|   Titulares: y = 180..420           | E  |
|   Escena Héroe: y = 420..1180       | R  |
|   Subtítulos: y = 1220..1460        | V  |
|                                     | A  |
|                                     | D  |
+------------------------------------------+  y = 1600
|        UI INFERIOR / CAPTION / CTA       |
|               (320px)                    |
+------------------------------------------+  y = 1920
                                    x = 960
```
*(No dibujes guías visibles en el HTML final; HyperFrames Studio ya las muestra en la interfaz).*
