---
name: ui-reel
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) de estilo UI, producto SaaS, software, Excel/ERP y automatizaciones sobre HyperFrames + ElevenLabs. Úsala con /ui-reel o vía /videos-explicativos /ui-reel. Incluye las especificaciones exactas de iPhone realista, notificaciones iOS, Excel fiel, Kanban 3D, flujos con partículas (sin n8n), variante clara editorial y 10 estilos técnicos de lemo-opuscar.
---

# Estilo `/ui-reel` · Interfaces, Producto SaaS y Procesos

Transforma problemas operativos, demos de producto, métricas y automatizaciones en **interfaces vivas con cámara espacial en 3D**, cero diapositivas planas y cero cajas oscuras muertas.

Lee siempre [references/componentes-ui-y-estilos.md](references/componentes-ui-y-estilos.md) antes de programar cualquier teléfono, hoja de cálculo, tablero o flujo.

---

## 1. Identidad y Qué NO Es

- **Sí es:** software auténtico en perspectiva 3D (`rotateX`/`rotateY`), cámaras que viajan sobre un lienzo espacial continuo (`#cam`), micro-interacciones físicas (clics, escritura letra a letra, partículas de flujo de datos) y evolución cromática intencional.
- **NO es:** rectángulos anchos oscuros que simulan celulares, cajas con borde rojo/verde tipo PowerPoint, grillas de 4 cajitas quietas, ni saltos aleatorios de fondo claro → oscuro → claro.
- **Prohibido `n8n` en Autonomek:** Nunca escribas `n8n` en nodos, subtítulos ni pantallas; usa `"Motor de Integración"`, `"Automatización"` o `"Conexión Directa"`.

---

## 2. Voz Oficial Recomendada (ElevenLabs)

- **Principal / plan pago / `--alinear`:** `antonio` (claridad B2B/SaaS y autoridad ejecutiva; [enlace](https://elevenlabs.io/voices/htFfPSZGJwjBv1CL0aMD)).
- **Alternativa / API gratis:** `liam` (ritmo ágil y social).

---

## 3. Catálogo de Sub-Estilos (`2` Nativos + `10` de Lemo-Opuscar)

| Preset / Slug | Esencia visual | Mejor uso |
|---|---|---|
| **`saas-3d`** *(nativo)* | iPhone 9:19.5 real, Excel claro, Kanban 3D, flujos oscuros `03-mineral-jade` | Reels comerciales Autonomek, WhatsApp IA, ERP a medida, web 0.6s |
| **`editorial-light-metaphor`** *(nativo)* | 100% modo claro `#F8FAFC` con cuadrícula `#E2E8F0` y objetos físicos sin celulares | Comparativas (Ads vs. Orgánico), ROI, piezas limpias de alto contraste |
| `spreadsheet` | Toda la película ocurre dentro de una hoja de cálculo viva con formato condicional | Anti-Excel, finanzas, analítica, presupuestos que forman un patrón |
| `dark-keynote` | Estética oscura minimalista de lanzamiento tecnológico (adaptable a `03-mineral-jade`) | Lanzamientos, presentaciones de producto, métricas clave |
| `desktop-flythrough` | Cámara viajando en 3D entre ventanas de apps y tarjetas de flujo | Workflows multi-herramienta, integraciones SaaS |
| `living-screencast` | Recorrido guiado de app con mascota/cursor expresivo que explica cada paso | Tutoriales de producto, onboarding, funciones nuevas |
| `hologram-hud` | Interfaz holográfica translúcida de precisión técnica | Demos futuristas, arquitectura de IA, specs |
| `assembly-line-diagram` | Diagrama técnico de línea de ensamblaje donde cada etapa procesa una pieza | Cómo funciona una automatización o pipeline paso a paso |
| `blueprint` | Plano técnico cian/azul con cotas dibujadas por trazo | Arquitectura de software, sistemas a medida, ingeniería |
| `briefing-board` | Tablero de ingeniería comparando opciones A vs. B con claridad militar | Comparativas técnicas, diagnósticos, decisiones |
| `instruction-manual` | Manual técnico ilustrado paso a paso con líneas limpias | Guías de configuración, procesos sin errores |
| `countdown` | Pantalla dividida con reloj/contador en vivo generando urgencia real | Lanzamientos, tiempo perdido vs. tiempo real, retos |

---

## 4. Reglas Visuales Específicas

1. **Paleta y evolución de color:**
   - En `saas-3d` para Autonomek: usa **entorno claro/estresante para el problema** (Excel real o bloqueo iOS) → transición `cinematic-zoom` → **entorno oscuro `03-mineral-jade`** (`#050706`, `#0b100e`, `#121b17`, `#55d099`, `#a4cebb`) hasta el cierre. Nunca regreses al beige/claro después de entrar al oscuro.
   - En `editorial-light-metaphor`: mantén **100% modo claro** de principio a fin (cero escenas negras).
2. **Hardware y UI reales:** Usa únicamente los blueprints de [componentes-ui-y-estilos.md](references/componentes-ui-y-estilos.md) (iPhone 9:19.5 con Dynamic Island + notificaciones iOS blancas `rgba(255,255,255,0.92)`, Excel con barra `#217346` y `fx`).
3. **Regla de vida visual (`<= 1.2 s`):** Cuando una tarjeta aterriza firme (`power4.out` / `expo.out`, sin rebote en textos o cifras), algo dentro o la cámara sigue vivo (cursor escribiendo, contador girando, partículas viajando).
4. **Foley UI:** Clics de teclado, notificación iOS limpia, estampado de error, pulso de datos, *whoosh* de `whip-pan` (`0.3 s`) y cierre firme con isotipo oficial Keystone `A` (`branding/03-mineral-jade/`, si es comercial).

---

## 5. Contrato de Ejecución (100% HyperFrames)

- Si usas un slug de Lemo-Opuscar, lee `.agents/kit/lemo-styles/styles/<slug>/STYLE.md` y aplica [puente-lemo-hyperframes.md](file:///d:/Jhongo/COSAS%20DE%20GCRISK/Proyectos/VDO/.agents/skills/videos-explicativos/references/puente-lemo-hyperframes.md).
- Consulta `/hyperframes-registry` (`npx hyperframes catalog --query "<ui/card/transition>" --json`) antes de programar componentes desde cero.
- Produce en `1080×1920`, `60 fps`, con `voz.py` (ElevenLabs) + `mezcla.py` (`−14 LUFS`, `musica_db <= -21`) + Gate completo (`check`, `snapshot` gancho/review inspeccionados, `render`, `look.py`, `audio`).
