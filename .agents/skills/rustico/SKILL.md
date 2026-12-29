---
name: rustico
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) de estética rústica, artesanal, histórica o pictórica (xilografía, grabado antiguo, acuarela, óleo, tinta china, ukiyo-e, risografía, papel recortado, vitral) sobre HyperFrames + ElevenLabs. Úsala con /rustico o vía /videos-explicativos /rustico. Cubre los 19 estilos artesanales y pictóricos de lemo-opuscar.
---

# Estilo `/rustico` · Artesanal, Pictórico, Grabado e Histórico

Da textura física real a historias con alma: **papel, fibra, tinta, madera tallada, pincelada gruesa, grabado en cobre y collage de archivo**, adaptados a lectura vertical `1080×1920` a `60 fps`.

---

## 1. Identidad y Qué NO Es

- **Sí es:** superficies orgánicas visibles (papel de algodón, pergamino, fibra de lino, grano de piedra litográfica), paletas limitadas por tintas reales y trazos hechos a mano por código (Canvas 2D / SVG).
- **NO es:** gradientes digitales plásticos, tarjetas de vidrio glassmorphism con bordes neón verde encima de una acuarela, ni animaciones elásticas de UI corporativa.

---

## 2. Voz Oficial Recomendada (ElevenLabs)

- **Principal / plan pago / `--alinear`:** `martin` (Martín Álvarez, cálido y narrativo; [enlace](https://elevenlabs.io/voices/Wl3O9lmFSMgGFTTwuS6f)) o `antonio` (amable y conversacional; [enlace](https://elevenlabs.io/voices/htFfPSZGJwjBv1CL0aMD)).
- **Alternativa / API gratis:** `liam` (si requieres generación directa en plan gratuito).

---

## 3. Catálogo de Sub-Estilos (`19` de Lemo-Opuscar)

| Slug | Esencia visual | Mejor uso |
|---|---|---|
| `woodcut` | Xilografía tallada en madera, blanco/negro o 2 tintas con gubia marcada | Fábulas, leyendas, marcas artesanales, advertencias atemporales |
| `engraving` | Grabado fino en plancha de cobre con achurado cruzado clásico | Historia, museos, ciencia clásica, origen de inventos |
| `printed-long-take` | Scratchboard en plano secuencia continuo tallado sobre negro | Viajes, naturaleza nocturna, relatos inmersivos |
| `vintage-collage` | Collage animado de grabados antiguos recortados en papel envejecido | Historia de un objeto o idea, ensayos culturales |
| `watercolor` | Pinceladas de acuarela translúcida sangrando sobre papel rugoso | Naturaleza, café/campo, documentales cálidos, ciencia humana |
| `impasto` | Óleo impasto (pincelada espesa con volumen y luz direccional) | Emoción pura, música, marca personal artística |
| `ink-wash` | Tinta china diluida sobre papel de arroz con espacios negativos | Poesía, filosofía, marcas culturales, calma con peso |
| `ukiyoe` | Estampa japonesa tradicional con contorno de pincel y tintas planas | Viajes, cultura, relatos con composición escénica |
| `risograph` | Impresión risográfica con sobreimpresión de 2–3 tintas y registro imperfecto | Marcas independientes, fanzines, estilo moderno con alma |
| `silkscreen-poster` | Serigrafía de cartel de viaje con bloques planos de color vibrante | Destinos, eventos, historias optimistas de marca |
| `crayon-book` | Libro ilustrado con textura de crayón cálido de cera | Cuentos, aprendizajes simples, historias entrañables |
| `colored-pencil` | Ilustración científica a lápiz de color con corte anatómico/técnico | Naturaleza, procesos ocultos explicados con belleza |
| `urban-sketch` | Cuaderno de viaje con pluma estilográfica y aguada de acuarela rápida | Arquitectura, ciudades, negocios locales, estilo de vida |
| `pen-plotter` | Dibujo mecánico con plumilla sobre papel por coordenadas puras | Mapas, trazos de datos físicos, arte generativo con rigor |
| `papercut-red` | Papel rojo recortado en capas con sombras reales de relieve | Tradición, festividades, historias de origen |
| `paper-lantern` | Caja de luz en papel calado retroiluminada con siluetas en profundidad | Recuerdos, viajes nocturnos, despedidas o aniversarios |
| `stained-glass` | Vitral emplomado con luz solar atravesando cristales de colores | Mitos, épica, herencia, relatos solemnes |
| `gilded-illumination` | Manuscrito iluminado con pan de oro brillante sobre pergamino | Fábulas clásicas, orígenes de marca, piezas festivas |
| `newsreel` | Noticiero antiguo años 20 con grano, parpadeo de lámpara y tipografía clásica | Historia real, aniversarios, evolución de un sector |

---

## 4. Reglas Visuales Específicas

1. **Textura pre-horneada determinista:** Genera la textura de papel/grano una sola vez al iniciar en un canvas auxiliar usando `FX.rand(seed)` o `mulberry32`, para mantener texturas ricas sin hundir el tiempo de render a `60 fps`.
2. **Animación en *twos* (12/24 fps) + cámara suave (60 fps):** Cuantiza sutilmente el *jitter* de los trazos dibujados a mano (`Math.floor(t * 12) / 12`) para dar vida orgánica, pero mueve `#cam` suave cada frame.
3. **Subtítulos integrados al papel:** Nunca pegues un rectángulo negro genérico de TikTok encima de un grabado o acuarela. Usa rótulos tipo etiqueta de museo, pie de imprenta o tipografía serif/caligráfica legible dentro de `y: 120–1600`.
4. **Foley artesanal:** Trazos de pluma/carbón, roce de papel, página doblándose, viento natural o proyector antiguo (si falta alguno en `musica/sfx/`, genéralo determinista en `assets/sfx/` para `mezcla.py`).

---

## 5. Contrato de Ejecución (100% HyperFrames)

- Lee **completo** `.agents/kit/lemo-styles/styles/<slug>/STYLE.md` y sigue [puente-lemo-hyperframes.md](file:///d:/Jhongo/COSAS%20DE%20GCRISK/Proyectos/VDO/.agents/skills/videos-explicativos/references/puente-lemo-hyperframes.md).
- Recomposición vertical nativa `1080×1920`, `60 fps`, con `voz.py` (ElevenLabs), `mezcla.py` (`−14 LUFS`, `musica_db <= -21`) y QA gate completo (`check`, `snapshot` gancho/review inspeccionados, `render`, `look.py`, `audio`).
