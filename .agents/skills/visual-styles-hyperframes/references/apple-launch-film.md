# Apple Launch Film (Mac / Product Keynote Style)

Estética limpia de keynote tecnológica: cada píxel de la interfaz se dibuja en HTML/SVG dentro de HyperFrames (`compositions/*.html`) sin grabaciones borrosas. El notch negro superior o un elemento núcleo se expande y muta en widgets de producto mientras cambia el wallpaper de color de marca.

## Ingredientes visuales
- **Apertura icónica:** barra superior fina + notch expandido con palabra escrita a mano (estilo *hello* trazada vía `stroke-dashoffset`), seguida de contracción rápida hacia arriba.
- **Un beat = un widget + una línea corta:** 5 a 8 escenas de `2.0–3.0 s` cada una; máximo una idea por escena con las últimas 1–2 palabras teñidas en un tono más claro o en el acento de marca (`#55d099` para Autonomek).
- **Fondos ricos con gradiente sutil controlado:** un gradiente profundo distinto por capítulo, nunca texto gris genérico ni tarjetas flotando sin propósito.
- **Tipografía:** `Inter Tight` / `Inter` Semibold/Bold con tracking cerrado (`-0.025em`) y revelación por máscara o tracking (`MotionKit.trackIn` / `revealLines`).

## Reglas de animación en HyperFrames
- Todo morfismo del notch o contenedor maestro usa `MotionKit.curve('kit.whip')` o `MotionKit.spring({ response: 0.34, damping: 0.85 })` (damping alto, sin rebote infantil).
- Usa **portadores compartidos** entre escenas (`motion-doctrine`): el contorno del widget anterior se estira o contrae exactamente hacia el marco del siguiente beat.
- Remata los clics del producto con un ligero squash (`2 frames`) + `FX.shockwave` muy sutil (`opacity` baja, radio contenido) + SFX limpio de clic mecánico.
- **Prohibido:** meter listas de 5 viñetas, datos inventados o repetir la misma barra estática en toda la pantalla.
