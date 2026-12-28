# STORYBOARD · La curva del «me lo pienso» (`/pen-plotter`)

## Dirección Creativa (`PAGE`)
- **Problem:** Negocios que pagan pauta en redes pierden la mayoría de sus prospectos por tardar más de 10 minutos en responder el primer mensaje.
- **Audience:** Dueños de negocio, directores comerciales y encargados de pauta/marketing en LatAm.
- **Goal:** Visualizar de golpe la pérdida invisible en pauta usando una lámina mecánica de plotter y posicionar la respuesta en ~1,1 s de Autonomek.
- **Emotion:** Urgencia fría y claridad matemática ("acabo de ver dónde se me iba el dinero").

## Concepto Único (Test de tapar el logo)
Un **trazador mecánico plano real (flatbed pen-plotter)** visto desde cámara cenital con macro dinámico sobre papel de algodón técnico (`#f4efe4`). Toda la tesis nace de una única **lámina matemática física** dibujada por tres estilógrafos intercambiables:
1. **Grafito técnico (`#191d1a`):** ejes, cuadrícula, cotas, llaves y rótulos de estudio.
2. **Rojo bermellón (`#c93326`):** decaimiento exponencial brutal (`5 → 10 → 30 min`) + **achurado paralelo 45°** entre ambas curvas ("costo invisible").
3. **Verde jade mineral (`#1a754e` / `#2c7052`):** línea plana en el tope (`0–1 min`) + sello `AUTONOMEK · 1,1 s`.

## Reglas Técnicas Anti-PowerPoint
- **Superficie viva única:** el papel (`#f4efe4`) con textura de fibra pre-horneada determinista (`mulberry32`), líneas de cuadrícula milimetrada muy finas, marcas de registro de imprenta en las 4 esquinas y un único lienzo de gráfica que evoluciona continuamente — **cero cambio de diapositivas, cero cajas web, cero glassmorphism**.
- **Mecánica física héroe (Component Forge):**
  - **Riel horizontal metálico + cabezal de plotter articulado** (`#plotter-rail` + `#plotter-head`) que sigue `getPointAtLength()` de cada trazo SVG activo en cada frame, con sombra arrojada real, indicador de tinta del estilógrafo activo y micro-vibración de trazado determinista.
  - **Intercambio visible de plumilla** (`#pen-rack` en el margen superior) cuando cambia de grafito → rojo → verde → rojo.
- **Transiciones continuas (Motion Doctrine):** plano secuencia con cámara virtual `#cam` (sin cortes a negro, sin crossfades, sin flashes blancos). Cada beat se provoca desde el trazo anterior:
  - `LEFT` / `DOWN-RIGHT` siguiendo la punta del lápiz (corriente dominante).
  - `SNAP` en `t = 42 H` (pattern interrupt hacia el margen derecho).
  - `INVERSE ZOOM` (*pull-out*) panorámico revelando el área achurada completa y el cajetín.
- **Safe zones 9:16 (`1080×1920`):** todo texto clave, etiquetas y cajetín dentro de `x: 90–940`, `y: 135–1560`. Subtítulos integrados estilo imprenta en `y: 1380–1520`.
- **Ritmo (`<= 1.2 s` sin vida):** el cabezal del plotter nunca se detiene más de `0.6 s`; entre trazos, la cámara ejecuta paneo/macro tracking hacia el siguiente vértice o el estilógrafo realiza la bajada de plumilla y achurado rápido.
- **Frame 0:** en `t = 0.0 s`, el titular impreso *"LA CURVA DEL «ME LO PIENSO»"* y el macro sobre la plumilla roja ya trazando el desplome inicial están 100 % visibles y activos.
- **Hold final:** `<= 1.2 s` limpio tras el sello `autonomek.com`.

## Registro de Movimiento (`motion-designer`)
- **Registro:** `technical` + 1 momento `expressive` en el achurado y *pull-out* final.
- **Curvas:** `kit.heavy` para movimientos de cámara (`#cam`), `kit.whip` para cambios de plumilla, `kit.land` para aterrizaje de cotas/números (cero rebote en números!).
- **VFX (`fx-kit.js`):** sutiles *ink-dot* micro-bursts en rojo/verde al clavar hitos críticos (`5 MIN`, `10 MIN`, `−21×`, `42 H`, `1,1 s`) + micro `cameraPunch` seco (sin exageración digital) al estampar `21× MENOS` y el sello de pauta perdida.
