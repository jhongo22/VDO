---
name: editorial
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) de estilo editorial, periodístico, pizarra, tipografía cinética, investigación visual o diseño gráfico clásico (Vox, Dan Koe, Swiss Motion, Bauhaus, Art Deco, Chalkboard, Whiteboard) sobre HyperFrames + ElevenLabs. Úsala con /editorial o vía /videos-explicativos /editorial. Cubre 22 estilos de lemo-opuscar y recetas editoriales nativas.
---

# Estilo `/editorial` · Periodismo Visual, Pizarra y Tipografía Cinética

Explica ideas complejas, noticias, opiniones contrarian y frameworks con **jerarquía tipográfica implacable, retículas limpias, papel o pizarra auténticos y recortes documentales**, sin caer en presentaciones corporativas aburridas.

---

## 1. Identidad y Qué NO Es

- **Sí es:** diseño gráfico con intención (estilo *Vox*, *Swiss International*, *Dan Koe* en trazo fino, *Visual Investigation* o pizarra dibujada en tiempo real), titulares que pesan como arquitectura y pruebas documentales reales en pantalla.
- **NO es:** listas numeradas en cajitas redondeadas que solo cambian de opacidad, ni infografías sin movimiento donde el espectador espera 3 segundos leyendo un párrafo largo.

---

## 2. Voz Oficial Recomendada (ElevenLabs)

- **Principal / plan pago / `--alinear`:** `antonio` (autoridad editorial/B2B clara; [enlace](https://elevenlabs.io/voices/htFfPSZGJwjBv1CL0aMD)).
- **Alternativa / API gratis:** `martin` (Martín Álvarez, storytelling; [enlace](https://elevenlabs.io/voices/Wl3O9lmFSMgGFTTwuS6f)) o `liam` (ritmo rápido de redes / API gratis).

---

## 3. Catálogo de Sub-Estilos (`22` de Lemo-Opuscar + Recetas `visual-styles-hyperframes`)

| Slug | Esencia visual | Mejor uso |
|---|---|---|
| `swiss-motion` | Retícula suiza estricta, tipografía grotesca enorme y acento rojo/negro/blanco | Identidad de marca, manifiestos, educación de diseño |
| `bauhaus-shapes` | Geometría primaria (círculo, triángulo, cuadrado) explicando mecanismos | Finanzas, economía, principios de negocio |
| `art-deco` | Geometría dorada simétrica sobre negro/marfil de lujo | Invitaciones, eventos, marcas premium, cierres elegantes |
| `spy-titles` | Créditos de cine años 60 (Saul Bass): recortes audaces y suspenso gráfico | Openers, trailers de producto, lanzamientos con carácter |
| `pop-art` | Cómic pop vibrante con puntos Ben-Day y contrastes atrevidos | Explicadores cotidianos, productos de consumo |
| `pictogram-motion` | Lenguaje de pictogramas universales (señalética) animados en secuencia | Servicios públicos, procesos claros sin texto largo |
| `flat-space-explainer` | Zoom continuo de escala macro → micro sobre plano limpio | Ciencia, comparativas de tamaño, escalas de negocio |
| `silhouette-rhythm` | Siluetas limpias moviéndose al ritmo exacto de la música y voz | Deportes, equipos, openers enérgicos |
| `visual-investigation` | Reconstrucción documental tipo mesa forense (fotos, líneas de tiempo, mapas, lupa) | Fact-checks, reconstrucción de fallos o casos reales |
| `halftone-dossier` | Dossier impreso con trama de semitonos, sellos y humor editorial | Shorts ágiles, datos curiosos, análisis mordaces |
| `archive-lighttable` | Mesa de luz con diapositivas, negativos y documentos reales bajo lupa | Historia de marca, archivos, evolución en el tiempo |
| `caption-news` | Noticiero vertical moderno centrado en titular + cita resaltada + dato | Actualidad, resúmenes de informes, análisis rápidos |
| `news-package` | Paquete gráfico de TV con cintillos inferiores reales y gráficos al vuelo | Boletines, resúmenes de mercado, tendencias |
| `city-symphony` | Montaje rítmico urbano con tipografía integrada al entorno | Crónicas de ciudad, cultura, openers con pulso |
| `kino-montage` | Montaje constructivista diagonal, alto contraste e impulso colectivo | Hitos industriales, manifiestos, historia de equipos |
| `telestrator` | Pizarra táctica de comentarista dibujando flechas y jugadas en vivo | Análisis paso a paso de una estrategia o error |
| `chalkboard` | Tiza blanca/pastel trazada en tiempo real sobre pizarra verde/negra real | Origen de palabras, desmentir mitos, clases cortas |
| `whiteboard` | Rotulador sobre pizarra blanca limpia dibujando esquemas a mano | Cursos, explicadores claros, modelos mentales |
| `sketchnote` | Notas visuales en libreta con iconos rápidos, flechas y subrayado | Resúmenes de libros, ponencias, ideas clave |
| `marker-paper` | Plumón grueso sobre papel bond con trazos rápidos y cálculo en vivo | Problemas resueltos, comparativas matemáticas rápidas |
| `ipad-sketch` | Boceto digital tipo trazo Apple Pencil con capas y resaltador suave | Explicadores modernos de estilo de vida, procesos simples |
| `one-line` | Un único trazo continuo que se transforma de un objeto al siguiente sin levantarse | Historias de vida, marca, transiciones poéticas (Dan Koe vibe) |

*(Combina libremente con las recetas `vox-explainer.md` y `minimalist-line-and-data.md` de `.agents/skills/visual-styles-hyperframes/references/`.)*

---

## 4. Reglas Visuales Específicas

1. **Veracidad obligatoria en investigación/noticias:** Cada año, porcentaje o cita en `visual-investigation`, `caption-news`, `news-package` o `archive-lighttable` debe estar respaldado en `fuentes.md`. Si recreas un hecho real, marca `"Recreación"` cuando aplique.
2. **Tipografía como protagonista:** Máximo `1` titular o `1` idea por pantalla. Juega con escala extrema (`140 px` vs. `28 px`), subrayados tipo marcador (`stroke-dashoffset`) y cortes sobre movimiento (`motion-doctrine`).
3. **Subtítulos:** Integrados a la retícula del estilo (cintillo limpio en `caption-news`, barra tiza en `chalkboard`, negro sobre marfil en `swiss-motion`), dentro de `y: 120–1600`.

---

## 5. Contrato de Ejecución (100% HyperFrames)

- Lee **completo** `.agents/kit/lemo-styles/styles/<slug>/STYLE.md` y aplica [puente-lemo-hyperframes.md](file:///d:/Jhongo/COSAS%20DE%20GCRISK/Proyectos/VDO/.agents/skills/videos-explicativos/references/puente-lemo-hyperframes.md).
- Entrega en `1080×1920`, `60 fps`, con `voz.py` (ElevenLabs), `mezcla.py` (`−14 LUFS`, `musica_db <= -21`) y QA gate completo (`check`, `snapshot` gancho/review inspeccionados, `render`, `look.py`, `audio`).
