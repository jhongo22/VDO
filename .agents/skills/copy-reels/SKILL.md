---
name: copy-reels
description: >
  Redacta y audita guiones, ganchos y copys de alta retención en español para Reels, TikTok y Shorts (30–50 s) sobre HyperFrames + ElevenLabs. Basada en frameworks reales de retención (Kallaway Triple Hook, Jenny Hoyos "But/Therefore" y lectura <=5.º grado, Hormozi, MrBeast, vyralcontent/content-skills y coreyhaines31/marketingskills). Úsala con /copy-reels para generar o mejorar guiones, lotes de ganchos y CTAs, o como paso previo automático dentro de /videos-explicativos.
---

# Copy & Retención para Reels (`/copy-reels`)

Redacta guiones hablados que detienen el scroll en los primeros `1.5–3 s`, mantienen tensión causal hasta el final y suenan naturales en **ElevenLabs**. No promete viralidad mágica: aplica patrones documentados que maximizan las probabilidades de retención, envíos y guardados.

Antes de redactar guiones complejos, consulta:
- [references/fuentes-y-frameworks.md](references/fuentes-y-frameworks.md) (fuentes reales y benchmarks).
- [references/banco-ganchos-y-estructuras.md](references/banco-ganchos-y-estructuras.md) (arquetipos, estructuras, lista negra de *AI tells*, reglas TTS).
- Referencias locales de `VDO`: [ganchos.md](file:///d:/Jhongo/COSAS%20DE%20GCRISK/Proyectos/VDO/.agents/skills/videos-explicativos-claude/referencias/ganchos.md), [referencia-viral-segunda-persona.md](file:///d:/Jhongo/COSAS%20DE%20GCRISK/Proyectos/VDO/.agents/skills/videos-explicativos-claude/referencias/referencia-viral-segunda-persona.md) y [contexto-autonomek.md](file:///d:/Jhongo/COSAS%20DE%20GCRISK/Proyectos/VDO/.agents/skills/videos-explicativos-claude/referencias/contexto-autonomek.md).

---

## 1. Modos de Operación

1. **Modo Standalone (`/copy-reels <idea>`):** Entrega un **lote de 6–9 ganchos** en ≥3 arquetipos distintos (con capa visual + texto + verbal), **2 estructuras de guion** o el guion ganador completo (`voz.txt` + `guion.md`) y **variantes de CTA**.
2. **Modo Producción (llamado desde `/videos-explicativos`):** Selecciona el gancho y la estructura más fuertes para el estilo elegido, genera `voz.txt` + `guion.md` dentro del proyecto y deja 2–3 ganchos alternativos anotados como respaldo.
3. **Modo Crítica (`/copy-reels revisa este guion...`):** Diagnostica exactamente en qué segundo cae la atención según los **3 modos de fallo**, nombra el anti-patrón y reescribe el tramo débil sin perder la voz original.

---

## 2. Los 10 Principios Operativos (Síntesis Verificada)

1. **Diagnostica el input antes de tocar una coma** (`coreyhaines31`):
   - *Situación A (idea suelta / cliché):* construye el argumento desde hechos reales; nunca inventes cifras (`[NEED: dato]`).
   - *Situación B (borrador con voz propia):* conserva el vocabulario y ángulo del autor; limpia rodeos, *AI tells* y entierra menos el gancho.
   - *Situación C (guion cerrado o edición puntual):* respeta el texto tal cual; solo ajusta pronunciación TTS (`voz.txt`) y valida regla anti-`n8n`.
2. **Descompón y bloquea por piezas:** No escribas el guion de corrido en un solo paso. Redacta lote de ganchos → elige el mejor → arma la espina dorsal → bloquea re-gancho medio → bloquea cierre/CTA → lee en voz alta para TTS.
3. **Gancho Triple + Alineación Total (Kallaway):** En `t = 0.0–3.0 s`, **Visual** (qué se ve en Frame 0) + **Texto en pantalla** (`3–7` palabras) + **Verbal** (`<= 12` palabras, sin saludo) deben apuntar a la **misma premisa** y pasar el **Test en Silencio** (¿se entiende si está en mute?).
4. **Motor causal *"Pero / Por eso"* (Jenny Hoyos):** Conecta cada beat con *"pero"*, *"por eso"* o *"así que"*, jamás con *"y luego"* o *"además"*. Si dos frases se unen con *"y luego"*, una sobra.
5. **Nivel de lectura simple (`<= 5.º` grado):** Oraciones cortas (`<= 15` palabras), sustantivos concretos que el ojo pueda imaginar, cero jerga corporativa vacía. Ritmo objetivo: `~75–100` palabras para `30–38 s` y `~95–125` para `38–48 s` (`2.4–2.9` palabras/s en ElevenLabs).
6. **Puerta de las 3 Preguntas (`coreyhaines31`):** Toda línea clave debe responder: (1) *¿El espectador puede imaginar una imagen concreta?* (2) *¿Puede probarse verdadera o falsa?* (3) *¿La podría copiar idéntica un competidor?* (si sí, reescribe con prueba o hecho específico).
7. **Contrato Promesa ↔ Pago (MrBeast):** Jamás hagas *bait-and-switch*. Lo que promete Frame 0 y la primera frase debe entregarse de forma visible y satisfactoria en el video.
8. **Narrativa Dual (`vyralcontent`):** La voz no describe literalmente lo que ya dice un texto en pantalla; la voz cuenta la causa/historia mientras la pantalla muestra prueba física, UI viva o consecuencia paralela.
9. **Cero *AI Tells*:** Prohibido `"No es X, es Y"`, listas triples negativas (`"Sin X, sin Y, sin Z"`), preguntas etiqueta auto-respondidas (`"¿El resultado?..."`), aperturas tipo `"En el mundo actual..."` y guiones largos (`—`) en textos cortos.
10. **Honestidad de métricas y reglas Autonomek:** Optimizar patrones sube la probabilidad de retención; nunca prometas viralidad garantizada. En piezas de **Autonomek**, prohíbe `n8n` en voz/texto y usa cifras solo de `contexto-autonomek.md`.

---

## 3. Diagnóstico Rápido (3 Modos de Fallo en Retención)

| Modo de fallo | Síntoma | Corrección inmediata |
|---|---|---|
| **1. Gancho débil** (*se va en 0:01*) | Saludo, logo inicial, contexto lento o tease vago (*"no vas a creer..."*). | Abre directo en la consecuencia, el número impar, la contradicción o el Frame 0 en acción (*Context Lean → Scroll Stop → Contrarian Snapback*). |
| **2. Sin escalada** (*se desangra a los 8–15 s*) | Lista plana sin tensión creciente ni *open loops*. | Inserta un **re-gancho medio** (*"¿Y sabes qué es peor?"* / *"Aquí está la trampa"*) y une beats con *pero / por eso*. |
| **3. Pago enterrado** (*abandona antes del final*) | Demasiada preparación antes de mostrar la solución o mecanismo. | Adelanta un destello del resultado y comprime la explicación a 2–3 pasos visuales claros. |

---

## 4. Formato de Salida para Producción (`voz.txt` + `guion.md`)

1. **`voz.txt` (listo para `voz.py`):**
   - Solo texto hablado, sin encabezados, sin emojis, sin corchetes ni timestamps.
   - Números y decimales en letras (`cero coma seis segundos`, `veinticinco horas`, `mil quinientos dólares`).
   - URLs habladas: `autonomek punto com`.
   - Pausas limpias usando puntos y punto y aparte (evita frases eternas separadas solo por comas).
2. **`guion.md` (mapa de storyboard para el agente visual):**
   - Incluye: **3 ganchos generados (ganador + 2 alternativos)**, arquetipo usado, **nivel de lectura estimado** y tabla por beats:
     `Beat | Tiempo est. | Palabra ancla | Voz en off | Texto en pantalla (3–7 pal.) | Acción visual`

---

## 5. Checklist Pre-Entrega

- [ ] ¿El Frame 0 + texto en pantalla se entiende **sin sonido**?
- [ ] ¿Todos los beats avanzan por *"pero / por eso"* y no por acumulación plana?
- [ ] ¿Cero *AI tells* (`No es X, es Y`, listas triples negativas, `¿El resultado?...`)?
- [ ] ¿Todas las brechas abiertas (*open loops*) se cierran antes del fin?
- [ ] ¿Hay **un único CTA** coherente (DM específico, guardar, loop, comentario con postura o CTA Autonomek)?
- [ ] ¿Cero `n8n` y cifras reales verificadas si es Autonomek?
