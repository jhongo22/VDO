# SPEC — 2026-12-18-visible-o-invisible-ia (Cartoon 2D)

## 1. Dirección de Arte & Paleta (`mid-century` + `sunny-warm` → Autonomek Jade)
- **Ink (trazo):** `#231914` (carbón expreso cálido, NUNCA `#000000`), grosor `4–6 px`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- **Fondos diurnos cálidos (Escenas 1–2):**
  - Cielo crema / papel cálido: `#FFF7E6` → `#FFEBC7`
  - Terracota / ladrillo escaparate: `#E4572E`
  - Mostaza / abrigo cliente: `#F4B942`
  - Azul cielo / acento buscador: `#3B82C4`
  - Verde apagado / negocio atascado: `#7B8C82`
- **Transición Jade Autonomek (Escenas 3–4):**
  - Día limpio menta claro: `#F3FAF6` → `#E4F4EC`
  - Deep Forest Jade: `#2C7052`
  - Vibrant Jade (acento héroe, #1, CTA): `#55D099`
  - Mineral Sage: `#A4CEBB`
- **Tipografías locales (`assets/fonts/`):**
  - Títulos / burbujas cómic: `'Inter Tight', sans-serif` (`800` / `700`)
  - Subtítulos y etiquetas UI: `'Inter', sans-serif` (`700` / `600`)
  - Métricas / velocidad (`0.5 s`, `#1`): `'JetBrains Mono', monospace` (`500`)
- **BANNED (prohibido en este proyecto):**
  - Fondo oscuro navy vacío con tarjetas flotando
  - Oficina genérica con persona frente a laptop
  - Bombillas, cohetes genéricos o engranajes decorativos sin función
  - Emojis como personajes, `n8n` en textos/pantallas, rebote en números/titulares
  - Reutilizar SVG o código de cualquier otra carpeta en `contenido reels/`

## 2. Elenco Rigged SVG (`rig()`)
1. **`lucas` (El Comprador):** abrigo mostaza `#F4B942`, gorra retro azul `#3B82C4`, ojos grandes con `.lid` y `.pupil`, brazos articulados, boca lip-sync.
2. **`oracle` (Inspector Buscador IA):** robot estilizado blanco/menta con antena radar, lupa articulada y escudos oficiales de Google (`assets/logos/google/logo.svg`) y ChatGPT (`assets/logos/chatgpt/logo-site.svg`).
3. **`mateo` (Tu Negocio / Dueño):** silueta robusta con delantal jade apagado → jade brillante `#2C7052`, gafas redondas, expresiones `happy`, `worried`, `shocked`, `smug`.
4. **`rival` (Competencia):** silueta estilizada coral `#E4572E` esperando en alfombra roja.

## 3. Mapa de Escenas y Tiempos (`timeline.json` dur = 42.864s · total = 43.66s @ 60 fps)
| Escena | Tiempo Maestro | Transición de Salida | Hitos de Voz Anclados |
|---|---|---|---|
| `s1-calle-busqueda` | `0.00s – 11.30s` | `cut-the-curve LEFT` (`11.30s`) | `0.0s` Frame-0 Lucas + 5 páginas; `1.79s` Google; `3.20s` 5 páginas abanico; `5.29s` Hoy → wipe a ChatGPT (`6.73s`); `7.99s–10.90s` megáfono + pregunta |
| `s2-bandeja-competencia` | `11.30s – 25.70s` | `zoom-through Z +1` (`25.70s`) | `11.60s` Mateo con "Reportes OK"; `15.26s` telarañas web `8.4s`; `17.75s` IA no entiende (`???`); `21.25s` Salto en arco; `23.19s–25.38s` Cliente en Bandeja de Plata → Competencia |
| `s3-autonomek-primero` | `25.70s – 35.60s` | `cut-the-curve UP` (`35.60s`) | `26.08s` Autonomek Jade sweep; `28.47s–29.90s` velocímetro `0.5s`; `32.37s` Google + `33.31s` ChatGPT señalan OK; `34.35s–35.30s` Podio `#1` |
| `s4-cta-ia` | `35.60s – 43.66s` | Fin (`1.0s` hold final) | `35.99s` Comentario `"IA"` + lockup oficial `horizontal-claro.png`; `38.06s` sello `"GRATIS"`; `39.89s–41.33s` Lupa `VISIBLE vs INVISIBLE`; `41.91s–43.66s` cierre con CTA firme |

## 4. Audio & Subtítulos
- **Voz:** ElevenLabs oficial `Liam` (`TX3LPaxmHKxFdv7VOQHJ`) — `42.864s`, `110` palabras (`2.57 palabras/s`).
- **Música:** `upbeat-1` o `pop-2` / `marimba-2` (energía alegre/negocio Cartoon, ducking automático a `-24 dB`). Let's check `upbeat` / `corporate` / `marimba` — `marimba-2` o `pop-1` o `upbeat-1` fits cartoon super nicely! Let's check in `catalogo.json` or use `upbeat-1` / `corporate-2`.
- **Subtítulos (`compositions/captions.html`):** Píldora oscura `#050706` 90%, borde jade `#55D099`, `bottom: 345px`, `Inter` / `Inter Tight` 54px, acento palabra activa `#A4CEBB` / palabra clave `#55D099`.
