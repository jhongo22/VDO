# STORYBOARD · Tu web hecha con IA es invisible (`ui-reel / saas-3d`)

## PAGE
- **Problem:** Negocios que generan su sitio web con IA en 5 minutos quedan con una portada visualmente atractiva pero vacía en mensaje, lenta en móvil e ilegible para Google y ChatGPT.
- **Audience:** Dueños de negocio, fundadores B2B y gerentes comerciales que ya probaron generadores IA o plantillas rápidas y no entienden por qué no llegan clientes.
- **Goal:** Demostrar visualmente la brecha entre diseño superficial e ingeniería web real, posicionando a Autonomek (`0,6 s`, SEO + GEO + estructura limpia).
- **Emotion:** Reconocimiento inmediato ("esa es mi web") → tensión creciente al ver los 3 fallos reales → claridad y alivio al ver la ingeniería `03-mineral-jade`.

## 3 Conceptos evaluados (ganador seleccionado)
1. *(Descartado)* **Diagrama plano de 3 tarjetas con checklist rojo/verde:** se siente PowerPoint y no aprovecha la estética de "emular una web hecha con IA".
2. *(Descartado)* **Solo pantalla de terminal/código:** demasiado técnico, pierde el choque visual de ver lo "bonita" que se ve la web por fuera.
3. **(SELECCIONADO) · La Vitrina de Papel vs. Rayos X de Ingeniería (`saas-3d`):** Emulamos una auténtica web generada por IA en un navegador claro 3D + un iPhone realista `9:19.5`, la auditamos con cursor/escáneres en vivo, la **giramos en 3D** para mostrar su reverso `<head>` vacío, y hacemos **`zoom-through` en Z** hacia el entorno oscuro **`03-mineral-jade`** donde la ingeniería real cobra vida con partículas conectando `Cliente`, `Google` y `ChatGPT`.

## Sistema Visual & Evolución de Color (Regla `saas-3d`)
- **Acto 1 (Claro / Engañosamente brillante — El problema):** `#EEF2F7` con cuadrícula de estudio sutil `#DCE4EE`, navegador blanco con barra de tráfico, estética cliché "AI slop" (degradado violeta-cian `#7C5CFF → #38BDF8`, pill `"AI Powered"`, botón `"Comenzar ahora"`).
- **Transición única de mundo (Beat 7):** `zoom-through` en Z (ambos lados crecen en escala `d(scale)/dt > 0`) desde el hueco de código hacia `#050706` con halo `#2c7052` (nunca vuelve al claro después).
- **Acto 2 (Oscuro `03-mineral-jade` — La ingeniería Autonomek):** `#050706`, `#0b100e`, `#121b17`, `#a4cebb`, `#2c7052`, `#55d099` + lockup oficial `assets/marca/horizontal-oscuro.png`.
- **Safe Zones 9:16:** Caja segura `x: 90–960`, `y: 120–1600`. Subtítulos karaoke en `y: 1280–1490` (`captions.html`), nunca debajo de `1600`.

## Mecánica Héroe Única (`component-forge`)
- **Card-Flip 3D de la Web IA (`#ai-stage-flip`):** La misma ventana de navegador que se ve "hermosa" por delante gira `180°` en `rotateY` con `backface-visibility: hidden` para revelar su **reverso técnico vacío** (DOM desnudo sin `<meta>`, sin `JSON-LD`, sin `llms.txt`).
- **iPhone realista `9:19.5` con Network Inspector real:** Doble bisel titanio, botones laterales, Dynamic Island, pantalla de bloqueo/navegador móvil mostrando un banner hero sin comprimir (`8.4 MB PNG`) que atasca la barra de carga mientras los visitantes abandonan.

## Seams y Transiciones (`motion-doctrine`)
- **Misma familia en todo el film:** `Cut-the-Curve` (corriente dominante `LEFT` + `zoom-through` en el cambio de mundo).
- **Cero dead holds:** cada escena mantiene una de las 5 rutas activas (cámara espacial viajando, cursor haciendo clic, barra de carga avanzando, flipper 3D, partículas SVG hacia `Cliente / Google / ChatGPT`).
- **Timing maestro:** Todo se anclará a los timestamps exactos de `assets/voz/timeline.json` generado por `voz.py --api --voz liam`.
