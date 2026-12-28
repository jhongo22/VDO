# Guion · Qué es la ventana de contexto (`/pen-plotter`)

- **Modo:** Educativo + mención sutil de Autonomek (sin `n8n`, sin pitch agresivo)
- **Estilo:** `/pen-plotter` (papel algodón técnico claro `#F4EFE6`, tinta negra `#161A1E`, marco azul `#1D5EA8`, achurado gris `#8F979D`, riel jade `#2C7052` / `#55D099`, alerta bermellón `#C84332`)
- **Voz oficial:** `adam` (`pNInz6obpgDQGcFmaJgB`, ElevenLabs API `eleven_multilingual_v2`)
- **Nivel de lectura estimado:** 4.º–5.º grado (oraciones cortas, sustantivos concretos, cero jerga innecesaria)
- **Arquetipo de gancho ganador:** Investigador + Mago visual (Frame 0 en acción)
- **Regla anti-AI-tells:** Sin "No es X, es Y", sin listas triples negativas, sin "¿El resultado?", sin guiones largos.

## 3 ganchos generados (ganador + 2 alternativos)

1. **GANADOR (Investigador / Visual primero):**
   - *Visual Frame 0:* El marco azul del trazador rodea los bloques `M48–M50`; `M50` estampa una alerta bermellón `!`, mientras `R1 PRECIO` a la izquierda ya aparece tachado en gris.
   - *Texto en pantalla:* `POR QUÉ LA IA "OLVIDA"` (4 palabras)
   - *Verbal:* *"Al mensaje cincuenta, la IA rompe tu primera regla. Mira por qué."*
2. **Alternativo A (Contrarian):**
   - *"Un prompt más largo no arregla a tu IA. Solo la empuja fuera del marco."*
3. **Alternativo B (Segunda persona / Experimentador):**
   - *"Si llevas cincuenta mensajes en un chat, la IA ya borró tus reglas iniciales."*

## Mapa de beats (estimación previa a `voz.py` — el reloj real será `assets/voz/timeline.json`)

| Beat | Tiempo est. | Palabra ancla | Voz en off | Texto en pantalla (3–6 pal.) | Acción visual (`pen-plotter`) |
|---|---|---|---|---|---|
| B1 · Hook | 0.0–4.2 s | `cincuenta` / `rompe` | Al mensaje cincuenta, la IA rompe tu primera regla. Mira por qué. | `POR QUÉ LA IA "OLVIDA"` | Frame 0 activo: plumilla azul en esquina del marco, bloques `M47–M50` dibujados, `M50` marca `!` bermellón y tachado rápido sobre `R1` a la izquierda. |
| B2 · Cinta y ventana | 4.2–12.0 s | `cinta` / `marco azul` / `ventana` | La IA lee tu chat como una cinta de bloques. Pero solo ve lo que cabe dentro de este marco azul. Esa es su ventana de contexto. | `VENTANA DE CONTEXTO` | Macro tracking: plumilla negra traza cinta continua de bloques en fila (`R1`, `R2`, `M01`...); cambio de plumilla a estilógrafo azul que rodea 5 bloques con cotas de ancho exacto. |
| B3 · Deslizamiento y achurado | 12.0–19.8 s | `derecha` / `tacha` / `gris` | Cada mensaje nuevo empuja el marco a la derecha. Por eso, todo lo que queda atrás se tacha en gris. Ya no lo ve. | `LO VIEJO SE TACHA` | La cinta avanza/marco azul se desliza a la derecha con clics mecánicos. Cada bloque que sale por el borde izquierdo dispara un achurado diagonal gris `45°` trazado por plumilla secundaria. |
| B4 · Trampa de negocio | 19.8–28.0 s | `trampa` / `precios` / `enterrados` | Y aquí cae la trampa. Al inicio pusiste precios, horarios y límites. Cincuenta mensajes después, quedaron enterrados fuera del marco. | `REGLAS ENTERRADAS` | Re-gancho: la cámara hace un whip-pan a la izquierda para mostrar `R1 PRECIOS`, `R2 HORARIO`, `R3 LÍMITES` cubiertos por doble achurado cruzado gris, y regresa a `M50` rompiendo una cotización en bermellón. |
| B5 · Tesis | 28.0–31.0 s | `prompt largo` | Por eso un prompt largo nunca basta. | `PROMPT LARGO ≠ MEMORIA` | Un bloque gigante `PROMPT` intenta estirarse y rebasa los bordes azules del marco; queda tachado en gris fuera de cota. |
| B6 · Pull-out + riel jade | 31.0–40.0 s | `riel` / `base real` / `reinyecta` | La salida es un riel de memoria externa. Busca solo las reglas clave en una base real y las reinyecta en la ventana justo al responder. | `MEMORIA EXTERNA` | **Signature Move:** Pull-out panorámico revela toda la lámina completa: arriba la cinta eterna tachada; abajo aparece una plumilla **verde jade** (`#2C7052`) que traza la **BASE REAL** y un riel jade con flechas ortogonales que inyectan únicamente `R1`, `R2`, `R3` dentro del marco azul activo en `M50`. |
| B7 · Autonomek sutil | 40.0–43.5 s | `Autonomek` | Así construimos agentes serios en Autonomek. | `AUTONOMEK` | Sello técnico discreto en la esquina del plano: isotipo oficial Keystone `A` (`isotipo-claro.png`) + rótulo impreso `autonomek.com`, conectado con una fina línea de cota al riel jade. |
| B8 · CTA único | 43.5–47.0 s | `Guárdalo` | Guárdalo antes de crear tu próximo agente. | `GUÁRDALO` | La plumilla traza el rectángulo limpio del marcador `GUARDAR` en jade; retención sobria (`<= 1.2 s` tras última palabra) con deriva sutil de cámara sobre el plano completo. |
