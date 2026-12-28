# Guion · Alquilar licencias vs. motor propio (experimento mes 1 → mes 14)

- **Tipo / Venta:** Educativo + mención sutil (Autonomek al cierre, cero venta agresiva, cero `n8n`)
- **Estilo:** `/precise-mechanism` (mecanismo codificado por color: doble tren de engranajes + doble balanza + gráfica mecánica acoplada)
- **Voz:** `adam` (`voz.py --api --voz adam`, ElevenLabs `eleven_multilingual_v2`)
- **Nivel de lectura:** 4.º–5.º grado (frases cortas, sustantivos concretos, conectores causales *Pero / Y si / Ahora / Así que / Desde ahí*)
- **Arquetipo de gancho:** Contrarian + Experimentador

## Lote de ganchos (ganador + 2 alternativos)
- **Ganador (Contrarian):**
  - *Visual:* Doble balanza activa en MES 1; 20 fichas cayendo sobre el plato Coral (`20 USUARIOS × $60 = $1.200/MES`).
  - *Texto en pantalla:* `Alquilar vs. ser dueño`
  - *Voz:* "¿Cada empleado nuevo te sube la factura del software?"
- **Alt A (Investigador):** "Con veinte personas pagas mil doscientos dólares al mes. Mira en qué mes cambia."
- **Alt B (Visual primero):** "Puse dos máquinas a correr catorce meses. Una nunca deja de cobrar."

## Mapa de beats

| Beat | Tiempo est. | Palabra ancla | Voz en off | Texto en pantalla (3–7 pal.) | Acción visual |
|---|---|---|---|---|---|
| Hook | 0–4 s | `factura` | ¿Cada empleado nuevo te sube la factura del software? | `Alquilar vs. ser dueño` | Doble máquina ya en marcha en MES 1; 20 fichas caen en ráfaga sobre plato coral |
| Base SaaS | 4–9 s | `Sesenta` | Alquilar suena barato al inicio. Sesenta dólares al mes por persona. | `$45–$80 / USUARIO (EJ. $60)` | Zoom al lado izquierdo; ficha maestra `$60/mes` cae con sello coral |
| Escala 20 | 9–14 s | `mil doscientos` | Pero con veinte personas ya son mil doscientos dólares cada mes. | `20 USUARIOS = $1.200/MES` | Se apilan 20 fichas; el brazo coral se hunde con peso real y gira el tren izquierdo |
| Escala 25 | 14–19 s | `mil quinientos` | Y si contratas cinco más, esa cuenta salta a mil quinientos. | `25 USUARIOS = $1.500/MES` | Caen 5 fichas más con `FX.squashImpact`; la aguja ámbar acelera |
| Máquina 2 | 19–24 s | `sistema propio` | Ahora mira la segunda máquina: un sistema propio. | `MOTOR PROPIO` | El chasis derecho se tiñe de Mineral Jade (`#55d099`) revelando bloque `CÓDIGO + BD` |
| Costo 0 | 24–29 s | `cero dólares` | Aquí pagas por construirlo una vez. Pero cada usuario nuevo cuesta cero dólares. | `+$0 POR USUARIO NUEVO` | Entran 5 fichas de usuario al carril de desvío `+$0`; el peso derecho no sube |
| Cruce | 29–34 s | `se cruzan` | Así que entre el mes diez y el catorce, ambas líneas se cruzan. | `CRUCE: MES 10–14` | Aceleración MES 1 → 14; breve silencio de música; `FX.cameraPunch` + `burst` ámbar al cruce |
| Payoff + CTA | 34–38 s | `Autonomek` | Desde ahí, dejas de pagar renta y el código es tuyo. Guárdalo antes de renovar licencias anuales. Así trabajamos los sistemas propios en Autonomek. | `100 % TUYO · AUTONOMEK` | Pull-out completo en sincronía + cierre sobrio con isotipo oficial Keystone `A` |

## Checklist `/copy-reels`
- [x] Test en silencio: en `t = 0.0 s` se ven ambas máquinas, contador `20 × $60 = $1.200/MES` y titular `Alquilar vs. ser dueño`.
- [x] Motor causal *pero / así que / desde ahí*.
- [x] Cero *AI tells* (`No es X, es Y`, triples negativos, `¿El resultado?...`).
- [x] Cero `n8n`.
- [x] Cero precio cerrado inventado de desarrollo (solo rango real `$45–$80`, ejemplo `$60`, cruce `MES 10–14`).
- [x] Un único CTA (`Guárdalo antes de renovar licencias anuales`) + mención sutil a Autonomek.
