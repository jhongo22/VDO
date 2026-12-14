---
name: visual-styles-hyperframes
description: Master Style Arsenal of 11 iconic motion-graphics visual worlds engineered natively as HyperFrames HTML/GSAP/Three.js compositions (Apple Keynote Launch, Vox Documentary Explainer, 3D Cinematic Title Sequence, Kurzgesagt Flat-Vector Space, 3D Exploded-View Breakdown, 3D Isometric Map Route, Dan Koe Hairline Philosophy, Hero Data Line-Graph, Minimalist Line Steps, Dynamic Stick-Figure Explainer, and 3D Slow-Mo Force Impact). Use when picking a distinctive non-PowerPoint visual look built 100% inside HyperFrames.
---

# Visual Styles Arsenal (100% HyperFrames)

Catálogo unificado de **11 estilos visuales de alto impacto** listos para construir como composiciones nativas de **HyperFrames** (`index.html` + `compositions/*.html`). Ninguno usa ya scripts rígidos de 4 segundos ni motores externos: todos obedecen a una timeline GSAP pausada (`window.__timelines["<id>"] = tl`) y se combinan con `MotionKit` y `FX`.

`<KIT>` = `c:\Users\Usuario\Desktop\Proyectos\AUTONOMEK\VDO\.agents\kit`

---

## Selector rápido de estilo

| Estilo | Cuándo usarlo | Motor en HyperFrames | Archivo de receta |
|---|---|---|---|
| **Apple Launch Film** | Keynotes SaaS, producto UI, notch que crece en widgets | DOM/SVG + GSAP + `MotionKit` | `references/apple-launch-film.md` |
| **Vox Documentary Explainer** | Explicativos periodísticos, historia/negocio con datos reales | Papel rasgado SVG + Halftone + GSAP | `references/vox-explainer.md` |
| **3D Title Sequence** | Openers de impacto en los primeros 3 s (calle/escenario 3D + neón) | Three.js WebGL + GSAP `onUpdate` | `references/title-sequence-3d.md` |
| **Dan Koe Hairline** | Hooks filosóficos/estratégicos minimalistas B/N | SVG + `stroke-dashoffset` + GSAP | `references/minimalist-line-and-data.md` |
| **Hero Data Line-Graph** | Métricas de crecimiento, hitos, comparativas numéricas claras | SVG path + contador + `FX.burst` | `references/minimalist-line-and-data.md` |
| **Minimalistic Steps** | Secuencias 1→2→3 de progreso y salto con punto guía | SVG + `MotionKit.arc` + `FX.squashImpact` | `references/minimalist-line-and-data.md` |
| **Kurzgesagt Space/Flat** | Explicadores ricos en capas de color, profundidad y estrellas | SVG multicapa + parallax + GSAP | `references/vector-and-3d-explainers.md` |
| **3D Exploded Breakdown** | Despiece de producto/arquitectura por capas con callouts | Three.js + SVG leader lines | `references/vector-and-3d-explainers.md` |
| **3D Isometric Map Route** | Cobertura local, logística, expansión geográfica o rutas | Three.js ciudad + curva animada | `references/vector-and-3d-explainers.md` |
| **3D Slow-Mo Impact** | "Qué pasaría si…", física dramática, ondas de choque rojas | Three.js + slow-mo + `FX.shockwave` | `references/vector-and-3d-explainers.md` |
| **Stick-Figure Explainer** | Historias rápidas de dolor/solución con humor físico | SVG rig articulado + `FX` + voz oficial | `references/vector-and-3d-explainers.md` |

---

## Contrato técnico común en HyperFrames

1. **Dependencias 100% offline/locales:**
   - GSAP, `motion-kit.js` y `fx-kit.js`: copiar desde `.agents/skills/motion-designer/` o `.agents/kit/vendor/gsap.min.js` a `assets/` del proyecto.
   - Three.js (para estilos 3D): copiar `three.module.js` y `addons/` desde `.agents/kit/node_modules/three/` a `assets/vendor/three/`.
   - Fuentes locales: `.agents/kit/fonts/*.woff2` o `videos-explicativos-claude/motor/fuentes/`. Nunca Google Fonts por red durante el render.
2. **Three.js / Canvas determinista dentro de HyperFrames:**
   Nunca uses `requestAnimationFrame` libre ni `clock.getDelta()`. Conecta el render de Three.js a un objeto `state` animado por la timeline GSAP:
   ```js
   const state = { t: 0 };
   const tl = gsap.timeline({ paused: true });
   tl.to(state, {
     t: DURATION,
     duration: DURATION,
     ease: 'none',
     onUpdate: () => renderSceneAt(state.t)
   }, 0);
   window.__timelines = window.__timelines || {};
   window.__timelines['escena-3d'] = tl;
   ```
3. **Semillas deterministas para partículas/lluvia/estrellas:** usa `FX.rand(seed)`, jamás `Math.random()` en tiempo de render.
4. **Regla de capas:** mantén textos y subtítulos en DOM/SVG limpio **fuera del canvas 3D o encima con `data-layout-ignore` en overlays VFX**, respetando el cuadro seguro `900×1400` en `1080×1920`.
5. **Escala libre + duración libre:** adapta cualquier estilo de esta biblioteca a la duración real de tu locución (de 5 s a 90 s) y combínalo con `motion-doctrine` para los cortes entre escenas.
