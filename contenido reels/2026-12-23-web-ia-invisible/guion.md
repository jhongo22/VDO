# Guion · Tu web hecha con IA es invisible

- **Modo:** Comercial Autonomek (`branding/03-mineral-jade`, isotipo oficial `horizontal-oscuro.png` + `isotipo-oscuro.png`, cero `n8n`).
- **Estilo:** `/ui-reel` · Preset `saas-3d` (claro/genérico "web hecha con IA" → zoom/flip 3D al código vacío → transición `zoom-through` al mundo oscuro `03-mineral-jade` de ingeniería real).
- **Voz oficial:** `liam` (ElevenLabs `TX3LPaxmHKxFdv7VOQHJ`, `eleven_multilingual_v2`, ritmo dinámico UI/social).
- **Fuente de verdad:** `contexto-autonomek.md` (carga web Next.js verificada: `0,6 s`, `Schema.org` JSON-LD, `llms.txt`, SEO técnico y GEO).
- **Regla anti-invencción:** Se conserva el texto del usuario ("la mitad se sale antes de verla" como afirmación coloquial del borrador); en la pantalla de demostración los pesos de archivo (`8.4 MB PNG` vs `92 KB WebP`) se presentan como ejemplo ilustrativo de compresión de banner hero, sin inventar estadísticas de mercado.

## Ganchos (Ganador + 2 alternativos de respaldo)

- **Ganador (Situación B fiel al usuario):**
  - *Visual (Frame 0):* Browser 3D de una web generada con IA (`mi-web-ia.site`) súper brillante y genérica, ya visible en `t = 0.0 s`, con sello rojo diagonal `INVISIBLE` golpeando y 3 lectores (`Cliente`, `Google`, `ChatGPT`) rebotando con `?`.
  - *Texto en pantalla:* `Bonita… pero invisible`
  - *Voz:* "Tu página web hecha con inteligencia artificial quedó muy bonita… pero hoy es invisible."
- **Alternativo 1 (Dolor / Pérdida):** *"Tu web de cinco minutos te está escondiendo de Google y ChatGPT."*
- **Alternativo 2 (Auditoría directa):** *"Tres cosas básicas que una IA olvida cuando te arma tu página web."*

## Nivel de lectura y motor causal

- **Lectura:** Simple y directa (oraciones cortas, ejemplos concretos visibles).
- **Conector causal:** *bonita → pero invisible → por eso nadie la entiende → primero (copy vacío) → segundo (peso sin WebP, por eso se salen) → tercero (código vacío, por eso no la recomiendan) → entonces ingeniería en Autonomek*.
- **Cero AI tells:** sin `"En el mundo actual"`, sin `"¿El resultado?..."`, sin `n8n`.

## Tabla por beats

| Beat | Tiempo est. | Palabra ancla | Voz en off | Texto en pantalla (3–7 pal.) | Acción visual (`saas-3d`) |
|---|---|---|---|---|---|
| 1 · Hook | 0.0–5.0 s | `bonita`, `invisible` | Tu página web hecha con inteligencia artificial quedó muy bonita… pero hoy es invisible. | `Bonita… pero invisible` | Frame 0 activo: ventana de navegador 3D con la "web hecha con IA" (gradiente morado-azul genérico, `"Impulsamos tu futuro sinérgico"`), sello `INVISIBLE` cae con `FX.squashImpact` + `cameraPunch`. |
| 2 · 3 lectores | 5.0–9.0 s | `cliente`, `Google`, `ChatGPT` | No la entiende tu cliente. No la entiende Google. Y mucho menos ChatGPT. | `0 lectores reales` | 3 tarjetas/píldoras (`Cliente`, `Google`, `ChatGPT`) escanean la web con haz sutil y devuelven `¿?` en escalonado desigual (`MotionKit.react`). |
| 3 · Puente | 9.0–12.5 s | `básico`, `cinco minutos` | Mira lo básico que le falta a una web generada en cinco minutos. | `Web en 5 minutos:` | Badge `Generada en 5:00` + zoom espacial al interior del navegador para auditar 3 capas. |
| 4 · Falla 1 (Copy) | 12.5–19.0 s | `vacías`, `vendes`, `ciudad` | Primero: entra alguien y lee frases vacías, sin saber qué vendes, quién eres ni en qué ciudad estás. | `01 · Frases vacías` | La lupa/cursor resalta el hero `"Transformamos el mañana"`, lo tacha y despliega 3 chips rojos vacíos: `¿Qué vendes?`, `¿Quién eres?`, `¿Ciudad?`. |
| 5 · Falla 2 (WebP / Celular) | 19.0–27.0 s | `WebP`, `celular`, `mitad` | Segundo: las imágenes van sin comprimir, en vez de formato WebP. Por eso en celular tarda tanto que la mitad se sale antes de verla. | `02 · Imagen pesada` | Entra **iPhone realista `9:19.5`** en perspectiva 3D con barra de carga trabada (`banner.png · 8.4 MB`, skeleton gris), reloj subiendo (`0.0 → 4.6 s`), comparación al vuelo con pill `WebP`, y salida rápida del visitante (`← Atrás` / usuarios saliendo). |
| 6 · Falla 3 (Schema / SEO / GEO) | 27.0–35.0 s | `estructurados`, `metadatos`, `recomienden` | Tercero: no tiene datos estructurados, ni metadatos, ni una estructura limpia para que Google y ChatGPT lean tus servicios y te recomienden. | `03 · Código vacío` | **Signature Move:** la web bonita hace flip/giro 3D (`rotateY`) revelando el reverso del código crudo vacío: `<head> (vacío)`, `JSON-LD: falta`, `Metadatos: —`, `llms.txt: 404`. Escáneres de Google y ChatGPT marcan `No indexable`. |
| 7 · Giro (`zoom-through`) | 35.0–39.0 s | `diseño`, `ingeniería` | Una web bonita es solo un diseño. Una web que vende tiene ingeniería detrás. | `Diseño ≠ Ingeniería` | **Transición de mundo (`claro → oscuro 03-mineral-jade`):** la cámara atraviesa en Z (`zoom-through`, `scale ↑`) el visor de código hacia el fondo `#050706` con halo `#2c7052`, donde el sitio se reconstruye con arquitectura limpia. |
| 8 · Solución Autonomek | 39.0–46.0 s | `cero coma seis`, `clientes`, `buscadores` | En Autonomek construimos sitios que cargan en cero coma seis segundos y hablan el idioma exacto de tus clientes y de los buscadores. | `0,6 s · Ingeniería real` | Tarjeta de ingeniería `03-mineral-jade`: contador `4.6 s → 0.6 s`, `WebP` + `Schema.org JSON-LD` + `llms.txt` disparando partículas `#55d099` hacia `Cliente ✓`, `Google ✓` y `ChatGPT ✓`. Cierre limpio con `horizontal-oscuro.png` + `autonomek.com`. |
