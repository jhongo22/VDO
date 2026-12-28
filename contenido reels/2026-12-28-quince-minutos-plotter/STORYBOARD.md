# STORYBOARD · 15 minutos al día (`/pen-plotter`)

## PAGE
- **Problem:** En operaciones diarias, las micro-fricciones de 4–6 minutos son invisibles porque nunca entran en ninguna reunión ni reporte.
- **Audience:** Dueños de empresa, gerentes de operaciones y líderes de equipos pequeños (5+ personas).
- **Goal:** Hacer tangible el costo anual acumulado usando aritmética honesta e indisputable, sin vender ni presionar.
- **Emotion:** Claridad serena, rigor de ingeniería, pequeño vértigo al ver las 5 láminas juntas.

## 3 Conceptos Considerados
1. *Reloj digital acelerando* — genérico, look SaaS oscuro; descartado.
2. *Lista de tareas tipo app que se van acumulando* — cae en modo UI/PowerPoint; descartado.
3. **Lámina técnica de 365 casillas dibujada en vivo por un estilógrafo mecánico (`20×19`, 260 hábiles + 105 libres) → pull-out a 5 láminas en escritorio oscuro.** *Elegido:* encarna literalmente la tesis ("cada quince minutos tachan un cuadrito que nadie nota") con cero humo.

## Dirección de Arte y Paleta (4 Plumillas Reales)
- **Escritorio de arquitectura:** `#1E1D1A` (madera/tapete mate oscuro, visible solo en el pull-out final).
- **Papel algodón técnico:** `#F2ECE0` con grano determinista pre-horneado en `<canvas>` (`mulberry32`), borde sutil y marcas de registro en esquinas.
- **Plumilla 1 — Gris técnico (`#6B675E`, 0.25 mm):** cuadrícula `20×19`, ejes `05/10/15/20`, 105 casillas de fines de semana/festivos.
- **Plumilla 2 — Carbón (`#1C1D21`, 0.35 / 0.7 mm retrazado):** marco exterior, cabecera técnica, rótulos `5m`, `6m`, `4m`, cierres.
- **Plumilla 3 — Azul técnico (`#1C5D85`, 0.4 mm):** primeros cuadritos sueltos, suma `= 15 min/día`, círculo final de revisión.
- **Plumilla 4 — Rojo bermellón (`#C53528`, 0.5 / 0.8 mm retrazado):** reservada para el hallazgo (`65 h/año`, `8 JORNADAS`, `× 5 = 325 h/año`, `2 MESES LABORALES`).

## Ritmo y Pattern Interrupts (no metronómicos)
- `0.0 s`: Macro `scale 2.15` — pluma carbón ya en contacto trazando casilla #1 (`ARCHIVO`).
- `1.8 s`: Leve sacudida mecánica al clavar punto final de `15 MIN / DÍA`.
- `3.6 s`: Desplazamiento lateral hacia banda de 3 micro-tareas (`5m`, `6m`, `4m`).
- `9.2 s`: Pull-back vertical suave revelando la lámina entera (`365` casillas exactas).
- `13.4 s`: Gris técnico separa visualmente `260` hábiles (filas 1–13) vs `105` libres (filas 14–19).
- `17.5 s`: Zoom táctico (`scale 1.24`) siguiendo la plumilla azul achurando cuadritos sueltos despacio.
- `21.8 s`: **Cambio de plumilla a bermellón** (pausa mecánica breve + clic) → aceleración exponencial *time-lapse* llenando las `260` casillas.
- `25.8 s`: Stamp `65 h / año` retrazado doble + llave `8 JORNADAS`.
- `29.8 s`: **Signature Pull-Out** al escritorio `#1E1D1A` (`scale 0.46`) mientras 4 copias físicas se despliegan en abanico arquitectónico (`3 + 2`).
- `34.2 s`: Corchete bermellón une las 5 hojas + sello monumental `325 h / año` (`> 2 MESES LABORALES`).
- `39.8 s`: Micro-acercamiento a casilla limpia con círculo azul de reflexión y línea de cierre.

## Verificación de Reglas
- **Sin sonido (Frame 0):** se entiende al instante (`15 MIN / DÍA` + plumilla trazando la casilla 1 de una cuadrícula).
- **Zona segura 9:16:** contenido crítico entre `y: 135–1250`, subtítulos en `y: 1330–1490` (`x: 90–960`).
- **Cero slides / cero fades:** todo aparece por trazo (`stroke-dashoffset` / canvas incremental), recorte limpio o movimiento real de cámara `#cam`.
- **Mecanismo único forjado:** cabezal mecánico con riel/puente aluminio que rastrea `(penX, penY)` en vivo y cambia el color del barril según el estilógrafo activo.
