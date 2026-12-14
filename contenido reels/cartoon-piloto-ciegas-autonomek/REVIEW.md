# REVIEW — Piloto a Ciegas · Autonomek (Cartoon 2D de Aviación)

## Decisiones creativas
- **Aislamiento total y escenario nuevo**: 100 % SVG vectorial caricaturesco de aviación dibujado desde cero en el aire (cabina tormentosa -> tablero analógico roto -> cielo despejado con brazo robótico `Λ_` y WhatsApp -> plano exterior/interior de avioneta con paracaídas de calculadoras). Cero reutilización de carpetas previas y cero dashboards planos.
- **Voz real sincronizada**: Locución generada con ElevenLabs **Adam** (`pNInz6obpgDQGcFmaJgB`, modelo `eleven_multilingual_v2`, normalizada a −16 LUFS) con marcas de tiempo palabra a palabra. La duración final de **45.5 s** (1365 frames a 30 fps) se ajustó a la duración real de las 4 frases habladas para evitar cortes o prisas artificiales.
- **Física con intención**: Rebote (`back.out(1.7)` y `elastic.out(1, 0.5)`) aplicado exclusivamente a personajes, burbujas, brazo mecánico, gafas de aviador, resortes/tuercas y palanca; todos los números, etiquetas de relojes, líneas de WhatsApp y CTA aterrizan limpios (`power3.out`) y permanecen inmóviles mientras se leen.
- **Marca real**: Se integraron el logotipo oficial `AUTONOMEK_` (`public/logo.png`) y el isotipo `Λ_` (`public/logo_pestaña.png`) en la mano robótica, la cola de la avioneta y la tarjeta superior de cierre.

## Qué se midió vs. qué se inspeccionó visualmente
- **Medido automáticamente (`npx hyperframes check --json`)**:
  - `lint`: 0 errores.
  - `runtime`: 0 errores.
  - `layout`: 0 errores (cero solapamientos de texto ni texto bajo el piso de 28 px).
  - `contrast`: 10/10 aprobados (botón CTA ajustado a `#047857` para contraste WCAG AA+ > 5:1).
  - `craft`: 364/364 muestras aprobadas (cero `dead_stretch`, cero `first_frame_empty`).
  - `audio`: 0 errores; niveles medidos con `ffprobe` / `npx hyperframes audio` en el MP4 final. **Nota**: el audio fue medido instrumentalmente (niveles, picos, duración, presencia de pista), no escuchado por oído humano.
- **Inspeccionado visualmente (`snapshot --review` + 2 rondas de hojas de contacto)**:
  - **Ronda 1 → fixes aplicados**:
    1. `t=0–10.2s · S1`: Se elevó el timón (`#s1-yoke`) sobre la placa roja y se reubicaron las burbujas para liberar la gorra de Roberto.
    2. `t=13.0s, 22.6s, 35.2s · Seams`: Se eliminaron los fotogramas vacíos en los 3 cortes (whip-pan acotado a `±340 px`, zoom S3 desde `1.28 → 1.0`, entrada opaca en S4).
    3. `t=18–20.6s · S2`: Se centraron los 3 relojes analógicos, se subió la alerta superior para destapar por completo la nube roja `$` y se separó `CARTERA POR COBRAR: ???` del bisel.
    4. `t=28.5–33.5s · S3`: Se centró el teléfono de WhatsApp y se adelantaron las 3 líneas de métricas para evitar pantallas vacías.
    5. `t=39–45.25s · S4`: Se recortó el margen del logo real `AUTONOMEK_` con `mix-blend-mode: screen`, se centró el bloque de cierre y se movió el sol a la derecha para no chocar con la cabecera.

## Advertencias mantenidas a propósito
- `composition_file_too_large` en los archivos de escena (324–537 líneas): esperado al alojar ilustraciones SVG vectoriales caricaturescas detalladas en un solo archivo editable por escena.
- `rotation_pivot_drift` en elementos con órbita/malabares (`#s1-calc-1..3`, `#s1-paper-1..2`, `#s1-copiloto-tie`): son objetos que giran alrededor de un punto externo (corbata colgada del cuello y calculadoras volando en parábola), no rotación sobre su centro.

## Toma más débil y posible mejora futura
- En S4 (`35.2–45.5s`), el plano exterior de la avioneta es encantador y limpio, aunque con más tiempo se podría añadir un segundo plano breve de acercamiento a la mano de Roberto sosteniendo el café junto a la palanca verde antes de abrir al plano general del CTA.
