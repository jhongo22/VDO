# STORYBOARD · Conectar lo que ya usas (`tilt-shift` v2)

## PAGE
- **Problem:** Dueños de negocio creen que automatizar significa demoler sus herramientas actuales (WhatsApp, Calendar, Excel, Siigo, Alegra, pasarela) y construir un sistema complejo desde cero.
- **Audience:** Dueños y gerentes de pymes/B2B en LatAm.
- **Goal:** Mostrar con una maqueta urbana **Tilt-Shift 3D** que todas sus apps son edificios vivos que solo necesitan carreteras conectadas en lugar de demolición — generando comentarios con **`CONECTAR`**.
- **Emotion:** Asombro táctil de maqueta viva + claridad inmediata de flujo conectado (día solar vibrante -> noche Autonomek `03-mineral-jade`).

## Dirección Visual y Reglas (`/tilt-shift` + `motion-designer` + `motion-doctrine`)
- **Motor:** Three.js (`three.global.js` determinista) con lente teleobjetivo (`28°` FOV), ángulo picado `45–55°`, RenderTarget -> Shader GLSL con banda de enfoque selectivo (`y: 450–1250`), sombras solares nítidas (`2048px`) y escalonado *time-lapse* en vehículos vs. cámara suave a `60 fps`.
- **Capa DOM/SVG nítida sobre el desenfoque:** Pines sobre edificios, tarjetas KPI, FX procedurales (`FX.burst`, `FX.shockwave`, `FX.sparkTrail`, `FX.squashImpact`, `FX.cameraPunch`), curvas `MotionKit`, y subtítulos karaoke estilo píldora (`cartoon-bot-vs-agente-ia`).
- **Corriente dominante:** `cut-the-curve LEFT` (1→2 y 2→3), `zoom-through` (3→4 al caer la noche jade Autonomek), `inverse zoom-through` (4→5).

## Escenas (`compositions/*.html`)
1. **`escena-1-hook.html` (`0.0 -> 4.8s`):** Maqueta soleada del distrito de herramientas (`Excel`, `WhatsApp`, `Siigo/Calendar`) con mini-autos en `×24 TIME-LAPSE`. Una grúa roja de demolición se acerca a derrumbarlos hasta que en `"programas"` (`0.88s`) desciende la barrera luminosa jade (`FX.squashImpact` + `FX.shockwave` + `FX.cameraPunch`), detiene la demolición y activa `100% EN VIVO`.
2. **`escena-2-problema.html` (`4.8 -> 11.7s`):** Paneo hacia una obra gris gigantesca (`SISTEMA_COMPLICADO_ERP`) con tráfico atascado en rojo y excavación `"DESDE CERO"`. En `"creen que deben"` (`3.04s`) un cursor aterriza en la plaza y traba la grúa en `19% · ERROR` (`ERR_MIGRACION_904` + `FX.burst` + alertas escalonadas).
3. **`escena-3-herramientas.html` (`11.7 -> 26.7s`):** Regreso al distrito soleado (`NO CAMBIES NADA`). La banda nítida de enfoque se desliza edificio por edificio sincronizada a la voz (`WhatsApp@5.1s`, `Calendar@6.1s`, `Excel@7.3s`, `Siigo@8.2s`, `Alegra@9.1s`, `Pagos@10.3s`). Luego (`12.2s`) la cámara sube y revela calles cortadas con barreras rojas (`NINGUNA SE HABLA` + `FX.squashImpact`).
4. **`escena-4-mecanismo.html` (`26.7 -> 39.9s`):** `zoom-through` hacia la **noche arquitectónica `03-mineral-jade`** con el monolito central **Autonomek `Keystone A`** iluminado en `#55d099`. Al decir `"conectamos"`, se encienden puentes de fibra jade; cuando llega un pago/mensaje (`6.9s`/`7.6s`), flotas de paquetes luminosos (`×1 REAL TIME` / estelas de luz) cruzan la maqueta por el núcleo `A` y actualizan `Calendar`, `Excel` y `Siigo/Alegra` al instante, eliminando `COPIAR / PEGAR`.
5. **`escena-5-cierre.html` (`39.9 -> 46.75s`):** `inverse zoom-through` elevándose sobre el distrito nocturno jade vivo mientras en la banda central nítida aterriza la tarjeta `03-mineral-jade` con `horizontal-oscuro.png`, clic con `FX.squashImpact` + `FX.shockwave` en **`COMENTA "CONECTAR"`** (`1.56s`), checklist animado (`2.7s–4.6s`), `autonomek.com` (`typeOn`) y pulso final antes de `1.0s` de cierre limpio.
