# Vox Documentary Explainer (Editorial & Paper Collage)

Estilo documental editorial (`30–60 s`) ideal para explicar **por qué ocurre un fenómeno**, historia de negocios o análisis con cifras verificadas. Se siente como mesa de investigación viva: papel texturizado, recortes con borde rasgado, puntos halftone, fotos/capturas reales y cámara que viaja de dato en dato.

## Paleta y atmósfera
- **Paleta clásica documental:** Papel crema `#FBF7EE`, Cartón `#F1E6D0`, Tinta navy `#14213D`, Rojo editorial `#B8312A`, Acento amarillo `#F2C230` *(o adapta al dark editorial de marca manteniendo contraste de papel/tarjeta)*.
- **Texturas deterministas (sin network):**
  - Puntos halftone en SVG `<pattern>` o fondo radial repetido.
  - Borde de papel rasgado generado con `<clipPath>` / `<path>` poligonal determinista (`FX.rand(seed)`).
  - Grano cinematográfico suave y viñeta sutil mediante SVG `<filter>` (`feTurbulence` estático con `seed`) o `npx hyperframes media-treatment` sobre footage real.
  - **Fringing cromático sutil solo en los bordes extremos** del cuadro, nunca sobre texto pequeño.

## Reglas de dirección y retención
- **Gancho con pregunta grande en los primeros 3 s:** abre con la pregunta clave en tipografía condensada bold + primer recorte visual llamativo; entrega la primera sorpresa antes de `t = 5 s`.
- **Tarjetas e imágenes reales, jamás líneas solas:** un gráfico o tarjeta vacía se siente estático. Cada plano mueve capas a distinta profundidad (papel base a `0.5×`, recortes a `1.0×`, marcador amarillo subrayando a `1.1×`).
- **Logos a sangre dentro de su tarjeta:** un logo minúsculo flotando en un recuadro enorme luce roto; llénalo con margen equilibrado o úsalo como sello oficial (`fetch_logo.mjs`).
- **Retículas simétricas y datos con fuente:** nunca muestres un número o cita sin fuente real verificada (`fuentes.md`).
- **Subrayado resaltador (`Highlighter`) y sello de pluma:** usa `FX.accentUnderline` en `#F2C230` (modo `multiply` o detrás del texto) en el instante exacto en que el narrador enfatiza el dato.
- **Voz:** narrativa clara y autoritativa (`antonio` o `martin` en Autonomek), con música sutil debajo (`-21 dB`) para que la voz domine siempre.
