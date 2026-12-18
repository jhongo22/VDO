# STORYBOARD · #8 Qué debe seguir siendo humano (`editorial / swiss-motion`)

- **Paleta estricta (3 tintas):** papel marfil `#F2EFE9`, tinta negra `#111312` (+ gris `#D9D5CD` de retícula / barras secundarias), **único color señal:** Jade Editorial `#1F6E4C`.
- **Tipografía:** `Inter Tight` (titulares / numerales), `Inter` (lectura y subtítulos), `JetBrains Mono` (anotaciones técnicas mínimas).
- **Curvas (`STYLE.md`):** solo `cubic-bezier(0.7, 0, 0.2, 1)` (`MotionKit.bez(0.7, 0, 0.2, 1)`) para snaps de imprenta y `none` (`linear`) para cortes de guillotina, líneas y la excepción humana. Cero rebotes, cero sombras, cero gradientes.

| Escena | Rango (s) | Frames @60fps | Contenido visual | Transición |
|---|---|---|---|---|
| **S1 · `poster`** | `0.00 → 8.30` | `0 → 498` | Retícula 6 col., `01`, titular **`no todo se automatiza.`**, bloque jade `HUMANO` comprimido por 5 barras negras de semana (`4.11 s`), línea vertical divisoria `REGLA FIJA | CRITERIO HUMANO` (`6.93 s`). | `cut-the-curve LEFT` |
| **S2 · `rules`** | `8.30 → 24.20` | `498 → 1452` | `02 · regla fija`. 4 barras negras encajan al milímetro en cada palabra (`12.58`, `14.77`, `16.56`, `18.04 s`) y barren rápido con pulso de imprenta en `21.13 s`. | `cut-the-curve UP` |
| **S3 · `exception`** | `24.20 → 33.70` | `1452 → 2022` | `03 · criterio humano`. La excepción: 3 piezas **Jade `#1F6E4C`** se mueven `linear` **rompiendo la retícula** (`Acuerdo difícil`, `Cliente molesto`, `Dar excepción`), marcando `off-grid`, y se unifican en el bloque `HUMANO`. | `cut-the-curve LEFT` |
| **S4 · `knife`** | `33.70 → 47.60` | `2022 → 2856` | Cortes de guillotina (`knife cuts`) parten las 4 barras repetitivas negras (`34.17 s`), liberando toda la retícula para que el bloque jade se expanda (`re-flow`, `38.13 s`). Cierre sereno: **`¿qué tarea de tu semana ya deberías soltar?`** | Hold vivo suave |
