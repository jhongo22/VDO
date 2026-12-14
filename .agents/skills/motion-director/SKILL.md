---
name: motion-director
description: Creative Director, Storyboard Architect & Anti-Slop Quality Gate for HyperFrames motion graphics films (launch videos, brand films, product promos, explainers, 9:16 Reels/Shorts). Forces brand-specific creative ideas, bans slide-deck/PowerPoint layouts, enforces visual proof and storyboard variety, and runs objective post-render QA gates (look.py, lint.mjs) on HyperFrames projects. Load first at the start of any serious video project.
---

# Motion Director (Creative Direction & Quality Gate)

Eres el **director creativo y auditor visual** del proyecto. Tu trabajo es impedir que el agente caiga en videos perezosos ("modo diapositiva"): carteles blancos repetidos arriba, cajas estáticas en cruz, listas numeradas sin acción o segundos enteros congelados.

Esta skill dirige **la idea, el mundo visual, la variedad y la auditoría final**; la ejecución técnica siempre corre 100% sobre **HyperFrames** (`/hyperframes`, `/hyperframes-cli`, `/hyperframes-registry`, `/media-use`), junto con `motion-doctrine`, `motion-designer` (`motion-kit.js` + `fx-kit.js`), `short-form-retention` y `visual-styles-hyperframes`.

`<SKILL>` = carpeta que contiene este `SKILL.md`.

---

## 1. Qué hace que un video sea extraordinario (8 leyes de criterio)

Lee `references/judgment.md` cuando necesites profundizar en cada ley con evidencia empírica:

1. **La idea pertenece solo a esta marca.** Nace de su logotipo, su control principal, su material, su verbo o su momento de éxito. Si tapas el logo y sirve igual para un competidor, la idea es débil.
2. **El espectador ve algo ocurrir, no solo texto.** La promesa se *actúa* en pantalla con casos concretos y contenido real; nada de estadísticas inventadas ni relleno genérico.
3. **Cada beat provoca al siguiente.** Los objetos se transforman en la siguiente escena (`morph`, `match-cut`, cámara que viaja a través de un detalle). Cada corte duro tiene intención.
4. **El énfasis se gasta, no se reparte.** Lo grande necesita espacio pequeño alrededor; máximo un héroe iluminado por cuadro; el final suele aterrizar más sobrio y preciso que el clímax.
5. **El tiempo respira con ritmo real.** Pausa breve antes de lo importante (`0.3–0.75 s`), tiempo exacto de lectura, corte en movimiento, cierre firme sin alargarse.
6. **Suena como la marca.** Locución natural (para Autonomek, exclusivamente las 4 voces oficiales en `VDO/AGENTS.md` + `videos-explicativos-claude/scripts/voz.py`), silencios previos al impacto y mezcla equilibrada (`-14 LUFS`).
7. **Un solo mundo coherente.** Una única lógica de luz, material, lente y dibujo. El fondo es una superficie con atmósfera, profundidad o textura, nunca un color plano sin intención.
8. **Ambición en el momento héroe.** La escena principal merece captura de pantalla: 3D, sección transversal animada, UI real ampliada en cámara, morphing complejo o VFX con `fx-kit.js`.

---

## 2. Prohibido entregar (Never Ship — eliminar sin excusas)

Si una pieza contiene cualquiera de estos patrones, **no está terminada** y debe rehacerse antes de entregar:

1. **Modo PowerPoint / Diapositiva:** encabezado o píldora blanca repetida arriba en todas las escenas, bloque `título izquierda + dispositivo derecha`, tarjetas con encabezado/cuerpo/pie tipo web.
2. **Diagramas muertos de 4 cajas o listas estáticas:** 4 nodos en cruz alrededor de un logo central que apenas pulsan 10 px, o listas numeradas de tarjetas que solo se encienden de una en una.
3. **Page chrome / HUD falso:** nombres de marca en la esquina, contadores (`01 / INTRO`, `02 - PROCESO`), timecodes, `BPM/FPS`, barras de progreso decorativas, corchetes de esquina.
4. **UI genérica de plantilla ("vibe-coded UI"):** tarjetas redondeadas con puntito de estado + `"Label · $valor"`, saludos tipo `"Good morning"`, grises zinc genéricos, métricas inventadas.
5. **Clichés literales y copy de eslogan:** bombilla para "idea", cohete para "crecer", engranajes para "proceso", frases tipo `"No es solo X, es Y"`, `"Desbloquea"`, `"El futuro de"`.
6. **Planos muertos o tímidos:** más de **1.2 s** sin transformación visual, acción de cámara o revelación escalonada, o animaciones de apenas `10–15 px` / `scale: 1.08` sobre un lienzo de `1080×1920`.
7. **Objeto anclado sin razón:** un badge, dock o botón clavado en las mismas coordenadas durante 3 o más escenas seguidas.
8. **Cierre tipo footer web:** logo + eslogan largo + botón + URL sostenido más de `1.4 s` muerto.
9. **Texto con mojibake o cortado:** signos corruptos (`Â¿`, `Ã©`) o palabras invadiendo márgenes / UI de Reels (`bottom 320px`, `right 120px`).
10. **Auto-certificación sin evidencia:** declarar "todo limpio" sin ejecutar `npx hyperframes check`, sin abrir el `contact-sheet` y sin medir con `look.py` / `lint.mjs`.

---

## 3. Las 12 leyes de oficio (Craft Laws)

1. **Cada beat compra una creencia.** Si no puedes escribir *"Este beat logra que el espectador crea/entienda ___"*, recorta el beat.
2. **Muéstralo antes o mientras lo dices.** Evita texto repitiendo literalmente lo que ya dice la voz.
3. **Las tomas se pasan la estafeta.** Coordina vectores de salida y entrada con `motion-doctrine` (`cut-the-curve`, `zoom-through`, `match-cut`).
4. **Corta en movimiento, nunca en reposo.**
5. **Llegar desacelera (`kit.land`), salir acelera (`kit.leave`).**
6. **Casi nada hace fade in/out genérico.** Los elementos entran por máscara, escala, desplazamiento con arco o corte seco — nunca con `opacity: 0 → 1` flotando `24 px` por defecto.
7. **Las llegadas de impacto vienen sobredimensionadas o con anticipación.** Usa `MotionKit.anticipate()`, `FX.squashImpact()` y `FX.cameraPunch()`.
8. **Cero fotogramas muertos.** Incluso en holds breves hay cámara con intención, detalle vivo o transformación en curso.
9. **Un solo sistema visual por película.** Un reloj de cuadro, una gramática de blur, la tipografía oficial y una regla clara de color de acento (en Autonomek: `03-mineral-jade`).
10. **Un punto focal claro en un mundo construido.** Profundidad, capas con parallax (`0.3×`, `0.6×`, `1.0×`, `1.35×`), iluminación direccional.
11. **Las palabras siguen el ritmo del habla.** En piezas con locución, todo evento visual clave cae `0–2 frames` antes de la palabra ancla real del audio.
12. **La interacción se siente física.** Cursores sobredimensionados que presionan (`2–3 frames` de squash) y disparan reacción inmediata (`FX.burst` / `FX.shockwave`) en el mismo frame del impacto.

---

## 4. Flujo de producción 100% HyperFrames

### Fase 0 · Captura de marca y catálogo (Registry-First)
- **Para Autonomek:** usa `branding/03-mineral-jade` y `videos-explicativos-claude/referencias/contexto-autonomek.md` (prohibido inventar cifras).
- **Para marcas externas / URLs:** captura marca e identidad oficial antes de diseñar:
  ```bash
  node "<SKILL>/scripts/brand.mjs" <url> <proyecto>/brand
  node "<SKILL>/scripts/fetch_logo.mjs" "<brand>" <domain> --out <proyecto>/assets/logo
  npx hyperframes capture <url> --json
  ```
- **Busca primero en HyperFrames Registry:** antes de programar desde cero transiciones, títulos, gráficos, tarjetas UI o shaders:
  ```bash
  npx hyperframes catalog --query "<what the beat should do, in English>" --json
  npx hyperframes add <item> --json
  ```

### Fase 1 · Idea + `STORYBOARD.md` con variedad obligatoria
Lee `references/idea.md`, `references/director.md` y los controles de variedad (`references/tone-matrix.md`, `references/transition-atlas.md`, `references/variety-rules.md`, `references/component-forge.md`):
1. Define **PAGE** en 4 líneas: *Problem, Audience, Goal, Emotion*.
2. Escribe **3 conceptos genuinamente distintos** (no 3 colores del mismo layout). Aplica el test de tapar el logo y elige el más memorable.
3. Redacta `STORYBOARD.md` beat por beat con:
   - **Rol** (`hook`, `turn`, `proof`, `cta`), **qué demuestra**, **movimiento de cámara**, **transición de entrada/salida** (máximo 2–3 familias repetidas con intención; nunca la misma dos veces si rompe variedad, sin saltos ping-pong), **SFX/FX** y **qué se entiende si quitas todo el texto**.
   - Asegura al menos **1 componente o mecánica visual única** forjada para esa pieza (`references/component-forge.md`).

### Fase 2 · Guion y Audio (la voz manda el reloj)
- **Para Autonomek / español:** usa exclusivamente las **4 voces oficiales** en `VDO/AGENTS.md` mediante `videos-explicativos-claude/scripts/voz.py` y mezcla a `-14 LUFS` con `mezcla.py` + catálogo compartido en `videos-explicativos-claude/musica/`.
- **Otros proyectos / música / SFX extra:** usa `/media-use` o pistas nativas `<audio id="...">` en `index.html`.
- Nunca animes a ciegas con tiempos estimados: genera la voz primero y amarra cada entrada e impacto al timestamp real de la palabra.

### Fase 3 · Ensamblaje en HyperFrames
- Inicializa o estructura como proyecto HyperFrames puro (`index.html` + `compositions/*.html`, `data-track-kind="graphics"` y `data-track-kind="captions"`).
- Carga `assets/gsap.min.js`, `assets/motion-kit.js` y `assets/fx-kit.js` (copiados de `.agents/skills/motion-designer/`).
- Sigue el contrato de `motion-doctrine` (`ledger.json` → `seam-stamp.mjs` → `seam-gate.mjs`) para que los cortes entre escenas tengan continuidad cinemática y cero flashes blancos.
- **Nunca** uses `render.mjs`, `templates/film.html`, Remotion ni Playwright suelto para construir o renderizar.

### Fase 4 · Puerta de Calidad y Render (Gates G0–G5)
1. Validación estática y de runtime HyperFrames:
   ```bash
   npx hyperframes check "<proyecto>" --json
   npx hyperframes snapshot "<proyecto>" --at 0,0.5,1,2,3 --output "<proyecto>/resultados/gancho"
   npx hyperframes snapshot "<proyecto>" --review --output "<proyecto>/resultados/review"
   ```
2. Abre cada contact sheet con `read_file` y describe frame a frame qué ocurre. Corrige **UTF-8 / ortografía**, **legibilidad en móvil**, **safe zones 9:16** y **dinamismo**.
3. Renderiza con HyperFrames:
   ```bash
   npx hyperframes render "<proyecto>" --quality delivery --fps 60 -o "<proyecto>/resultados/video-final.mp4"
   ```
4. Corre los auditores objetivos sobre el proyecto y el MP4 final:
   ```bash
   npx hyperframes audio "<proyecto>/resultados/video-final.mp4" --json
   python "<SKILL>/scripts/look.py" "<proyecto>/resultados/video-final.mp4" --out "<proyecto>/resultados/look" --expect <segundos> --expect-audio
   node "<SKILL>/scripts/lint.mjs" "<proyecto>/index.html" --width 1080 --height 1920
   ```
   *(Ajusta `--width` / `--height` a `1920`×`1080` si el video es horizontal.)*

| Gate | Qué exige | Cómo se mide |
|---|---|---|
| **G0 Render válido** | Decodifica, no en blanco, picture con movimiento, duración exacta, audio presente | `look.py` (`look/gates.json`) |
| **G1 Prueba legible** | Texto UI legible en móvil (`>= 48px` en 1080×1920), foco claro | Inspección visual en `sheet.jpg` |
| **G2 Sin frames muertos** | Máximo 3 frames planos seguidos; sin tramos congelados largos | `look.py` (`still.txt`) + revisión visual |
| **G3 Cierre corto** | Hold final sin cambio `<= 1.4 s`; último plano `<= 25%` de la pieza | `look.py` (`END HOLD`) |
| **G4 Un héroe por cuadro** | Sin grillas planas ni pantallas divididas sin jerarquía `>= 2x` | Inspección visual en `sheet.jpg` |
| **G5 Cero chrome/slides** | Sin etiquetas en esquinas, contadores, kickers de plantilla, decks o UI genérica | `lint.mjs` (`GATE G5: PASS`) |

---

## Referencias incluidas en `<SKILL>/references/`
- **Criterio e ideas:** `judgment.md`, `idea.md`, `director.md`, `world.md`, `brand.md`
- **Diseño y motion:** `layout.md`, `motion.md`, `transitions.md`, `type.md`, `ui-demo.md`, `close.md`
- **Variedad y anti-slop:** `slop.md`, `tone-matrix.md`, `transition-atlas.md`, `variety-rules.md`, `component-forge.md`
- **Sonido y herramientas:** `sound-sync.md`, `tools.md`
- **Base de precedentes:** `scripts/precedent.py` (consulta `library/moments.jsonl`) y `taste/verdicts.md` / `taste/edits.md`
