---
name: motion-effects
description: Build 20 high-craft interactive & visual motion effects from scratch in your own brand as HyperFrames compositions (interface morphs, data transforms, kinetic type, 3D/glass/portal VFX). Includes Liquid Glass Reveal, Portal Dive, Magnetic Cursor Pull, and Deterministic Liquid Aurora alongside the 16 core product/data/type morphs. Use when a scene needs a signature hero transformation or UI morph instead of a static slide.
---

# Motion Effects (20 Recetas de Transformación en HyperFrames)

Veinte efectos concretos para convertir afirmaciones aburridas en **un objeto transformándose en otro**: un botón que se convierte en reproductor, barras que mutan en línea, una tarjeta que se abre en workspace o un cristal líquido que refracta un dato clave.

> **Registry-First:** antes de construir un efecto desde cero, busca si ya existe en `/hyperframes-registry` (`npx hyperframes catalog --query "<effect in English>" --json`). Si ya existe un bloque cercano, instálalo con `npx hyperframes add <name> --json` y adáptalo con tus colores y `MotionKit` + `FX`.

---

## Paso 1 · Elige el efecto según lo que quieres demostrar

| # | Efecto | Úsalo cuando quieras… |
|---|---|---|
| 01 | **Button → player** | convertir un CTA en una demo o reproductor vivo |
| 02 | **Search → results** | mostrar respuestas instantáneas al escribir una consulta |
| 03 | **Card → workspace** | expandir una tarjeta pequeña hasta revelar toda la plataforma |
| 04 | **Tabs → panels** | comparar planes, flujos o canales con transición fluida |
| 05 | **Chart morph** | transformar barras en tendencia o comparar antes vs. después |
| 06 | **Dashboard zoom** | sacar un KPI crítico en primer plano desde un tablero denso |
| 07 | **Spring stack** | barajar 3 casos, testimonios u ofertas con peso físico |
| 08 | **Magnetic dock** | mostrar herramientas conectadas o integraciones que reaccionan |
| 09 | **Masked type** | revelar un titular con corte limpio por línea desde su base |
| 10 | **Elastic type** | abrir un evento o gancho con letra viva con peso controlado |
| 11 | **Text → layout** | convertir un titular en una composición editorial completa |
| 12 | **Image reveal** | descubrir una foto/captura real mediante máscara direccional |
| 13 | **Perspective shift** | explicar capas o arquitectura en profundidad 3D CSS/SVG |
| 14 | **Glass focus** | enfocar la única línea de un reporte que importa mientras lo demás se desenfoca |
| 15 | **Flowing paths** | mostrar datos o eventos viajando de una fuente a múltiples sistemas |
| 16 | **Particle logo** | cerrar una pieza formando el isotipo desde partículas deterministas |
| 17 | **Liquid glass reveal** | revelar tarjetas/KPIs en vidrio esmerilado con barrido especular |
| 18 | **Portal / mask dive** | zambullirse geométricamente desde una escena hacia la siguiente |
| 19 | **Magnetic cursor pull** | guiar el ojo con un cursor que atrae botones y dispara `FX.burst` al hacer clic |
| 20 | **Liquid aurora backdrop** | crear un fondo orgánico en movimiento 100% determinista sin CSS libre |

---

## Paso 2 · Lee la receta exacta y aplica identidad de marca

Abre `references/effects.md` y lee en detalle los estados inicial/final, tiempos y el detalle premium del efecto elegido.
- **Si es para Autonomek:** aplica la paleta `branding/03-mineral-jade` (`#050706` fondo, `#0b100e`/`#121b17` superficies, `#f1f6f3` texto, `#a4cebb` secundario, `#55d099` acento jade) y el isotipo Keystone `A` oficial (nunca redibujado).
- **Si es para otra marca:** toma hex, tipografía y logo oficial desde `motion-director/scripts/brand.mjs` / `fetch_logo.mjs`.
- **Nunca uses texto lorem ni datos inventados sin etiqueta visible.**

---

## Paso 3 · Constrúyelo como composición HyperFrames

Construye siempre dentro de `compositions/<efecto>.html` (o en la escena correspondiente de un proyecto HyperFrames), siguiendo `/hyperframes`, `motion-designer` y `motion-doctrine`:

1. **Un solo reloj GSAP pausado (`window.__timelines["<id>"] = tl`):** todo movimiento se calcula desde la timeline pausada. Prohibido `window.seek()`, `setTimeout`, CSS `@keyframes` sueltos o `Math.random()` sin semilla.
2. **Usa `MotionKit` y `FX`:** reemplaza `power2.out` plano por `MotionKit.curve(...)`, `MotionKit.arc(...)`, y remata los clics o transformaciones clave con `FX.burst`, `FX.shockwave` y `FX.cameraPunch`.
3. **Modo Loop (8 s) vs. Modo Hold (Reels/Voz):**
   - *Loop (para GIF o showcase sin voz):* entra `0.0–1.8 s`, respira con detalle vivo `1.8–6.4 s`, regresa exacto al estado inicial entre `6.4–8.0 s`.
   - *Hold bajo voz (para Reels/Exainers):* ejecuta el morph héroe en `1.1–1.6 s` exactos sobre la palabra clave, mantén micro-vida útil (progreso, pulso de flujo, deriva sutil de cámara) y pasa a la siguiente escena en movimiento.
4. **Rutas locales relativas:** fuentes locales en `assets/fonts/` (`@font-face`) y medios en `assets/...` (sin barra inicial `/`).
5. **Escala al lienzo real:** en `1080×1920`, haz que el objeto llene el ancho útil (`900 px` dentro de zona segura), nunca una cajita flotando perdida en un vacío gigante.

---

## Paso 4 · Verificación y Render

```bash
npx hyperframes check "<proyecto>" --json
npx hyperframes snapshot "<proyecto>" --at 0,0.8,1.6,3.2,5.5 --output "<proyecto>/resultados/fx-check"
npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video.mp4"
```

Revisa los snapshots antes de darlo por bueno:
- Los frames `0`, `0.8` y `1.6` deben mostrar progresión clara (si dos son iguales, falta ritmo).
- Ningún texto desbordado ni cortado en bordes.
- El frame del clímax por sí solo debe explicar el punto del efecto.
