# STORYBOARD · Tu empresa sin depender de tu celular (`precise-mechanism`)

## PAGE
- **Problem:** El dueño cree tener una empresa, pero es el cuello de botella manual (cotización, descuento, reporte dependen de su celular/WhatsApp personal).
- **Audience:** Dueños de pymes y gerentes operativos en Latinoamérica/España.
- **Goal:** Hacerlos sentir el costo físico del cuello de botella y llevarlos a comentar `LIBERTAD` para el diagnóstico gratuito de Autonomek.
- **Emotion:** Tensión mecánica / choque de realidad → alivio y precisión serena.

## 3 conceptos considerados (test de tapar el logo)
1. **UI / Chat saturado:** Descartado (prohibido explícitamente por el usuario: sin skill de UI).
2. **Personaje 2D o maqueta en miniatura:** Descartado (prohibido explícitamente: sin cartoon ni tilt-shift).
3. **Mecanismo codificado por color (`/precise-mechanism`) [ELEGIDO]:** Un tren de engranajes de relojería de precisión con acople matemático exacto (`-θ · zA/zB`) donde un solo pasador (`VISTO BUENO / TÚ`) traba toda la máquina al apagar la palanca de energía (`CELULAR OFF`). El núcleo Keystone `A` de Autonomek entra como regulador de escape autónomo para que los 3 subsistemas corran sincronizados incluso con el interruptor en `OFF`.

## Paleta funcional (un color = un rol en todo el video)
- **Chasis / Neutro:** Obsidiana `#050706`, acero `#121b17`, grafito técnico `#2c3732`, trazo marfil `#f2f6f4`
- **Cotización (Entrada / señal):** Azul técnico `#58b8ff`
- **Descuento (Reglas / umbral):** Ámbar cálido `#f5b971`
- **Reporte / Autonomía (Control / flujo Autonomek):** Jade vibrante `#55d099` / Sage `#a4cebb`
- **Fallo / Bloqueo manual:** Carmesí `#ff6b6b`

## Beats (anclados a `assets/voz/timeline.json`, 41.80 s voz / 42.60 s total, 60 fps)
| Escena | Tiempo (s) | Rol | Acción mecánica (entendible sin texto) | Cámara y transición | FX / SFX |
|---|---|---|---|---|---|
| **S1 · `hook`** | `0.000 → 11.400` | Hook | Frame 0: tren de 3 engranajes ya girando + palanca `CELULAR` encendida + titular `¿TU EMPRESA VIVE SIN TI?`. `0.64 s` ("apagas"): la palanca cae a `OFF`. `2.05 s` ("tres días"): rodillo mecánico gira `01 → 02 → 03`. `8.01 s` ("todo se frena"): un pasador rojo cae y clava los dientes; chispas y onda de bloqueo. | Frame 0 con `FX.cameraPunch` + ligera deriva viva. Salida: `cut-the-curve LEFT` | `toggle`, `click-mecanico`, `tick-1`, `error-zumbido`, `FX.burst`, `FX.shockwave` |
| **S2 · `bottleneck`** | `11.400 → 23.900` | Tensión / Proof | Chasis casi monocromo; se tiñe cada subsistema al nombrarlo: `14.01 s` Cotización (azul), `15.43 s` Descuento (ámbar), `16.81 s` Reporte (sage). Todos cargan torque sobre un único eje central `TÚ` (`18.42 s`), vibración y dial de tensión en rojo (`21.58 s`). `20.42 s`: tachado diagonal sobre `EMPRESA`. | Entrada `cut-the-curve LEFT`. Acercamiento gradual al eje central sobrecargado. Salida: `zoom-through (Z +1)` | `click-mecanico` ×3, `error-1`, `whoosh-grave`, `FX.sparkTrail`, `FX.cameraPunch` |
| **S3 · `regulator`** | `23.900 → 36.300` | Solución / Hero | `24.43 s` ("Autonomek"): cae el núcleo Keystone `A` oficial (`#a4cebb`/`#55d099`) y expulsa el pasador rojo. `26.20 s`: anillo de plataforma se cierra. `27.20 s`: ductos codificados con partículas en órbita. `30.64 s`: 3 trinquetes de regla encajan y todo gira en relación matemática perfecta. `32.91 s` / `34.57 s`: brazos `MEMORIA` y `WHATSAPP` se desacoplan en gris mientras la máquina mantiene RPM constantes. | Entrada `zoom-through (Z +1)`. Micro-zoom al encajar cada trinquete. Salida: `inverse zoom-through (Z -1)` | `whoosh-corto-1`, `correcto-1`, `check-suave`, `click-suave` ×2, `FX.squashImpact`, `FX.burst`, `FX.sparkTrail` |
| **S4 · `cta`** | `36.300 → 42.600` | CTA | Plano abierto: toda la máquina sigue girando fluida con la palanca `CELULAR` en `OFF`. Arriba entra lockup oficial `horizontal-oscuro.png`. `37.04 s` ("LIBERTAD"): sello héroe `LIBERTAD` en jade `#55d099` con subrayado energético. `37.87 s`: subtítulo claro `Diagnóstico gratis · qué procesos soltar primero`. `40.60 s`: último pestillo se suelta con micro-onda de cierre. | Entrada `inverse zoom-through (Z -1)`. Respiración suave continua en engranajes hasta `42.600 s`. | `whoosh-medio-1`, `ding-1`, `correcto-2`, `FX.accentUnderline`, `FX.burst` |
