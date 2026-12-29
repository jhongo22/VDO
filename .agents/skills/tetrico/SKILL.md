---
name: tetrico
description: >
  Produce Reels verticales 9:16 (1080x1920, 60 fps) de suspenso, terror psicológico, misterio, anomalías, found-footage, rayos X, térmico o advertencias críticas sobre HyperFrames + ElevenLabs. Úsala con /tetrico o vía /videos-explicativos /tetrico. Cubre el estilo nativo de bombilla en segunda persona y 11 estilos oscuros/forenses de lemo-opuscar.
---

# Estilo `/tetrico` · Suspenso, Oscuridad, Anomalías y Forense

Crea tensión real mediante **atmósfera, iluminación motivada, vacío espacial, maquinaria de cámara fallando y silencios quirúrgicos** — nunca mediante gore barato ni sustos ruidosos vacíos.

---

## 1. Identidad y Qué NO Es

- **Sí es:** pasillos vacíos bajo luz fluorescente parpadeante, una sola bombilla colgante con sombras largas, cintas VHS/CRT deterioradas, imágenes térmicas o de rayos X revelando lo oculto, cine mudo inquietante o siluetas en teatro de sombras.
- **NO es:** sangre, violencia explícita, retratos de víctimas reales, ni tarjetas SaaS oscuras con bordes neón verde de plantilla.
- **Temas sensibles:** Si tratas un suceso real con riesgo o peligro, cumple estrictamente las reglas de `videos-explicativos-claude/referencias/requisitos.md` (figuras genéricas sin rasgos, cero morbo, rótulo `"Recreación"` si aplica).

---

## 2. Voz Oficial Recomendada (ElevenLabs)

- **Principal / plan pago / `--alinear`:** `martin` (Martín Álvarez, narrativo tenso; [enlace](https://elevenlabs.io/voices/Wl3O9lmFSMgGFTTwuS6f)) o `antonio` (directo y firme; [enlace](https://elevenlabs.io/voices/htFfPSZGJwjBv1CL0aMD)).
- **Alternativa / API gratis:** `liam` (si requieres generación directa en plan gratuito).

---

## 3. Catálogo de Sub-Estilos (`1` Nativo + `11` de Lemo-Opuscar)

| Preset / Slug | Esencia visual | Mejor uso |
|---|---|---|
| **`segunda-persona-bombilla`** *(nativo)* | Una sola bombilla colgando sobre ladrillo oscuro, avatar cálido vs. silueta negra, luz emocional por fases | Historias *"Si te pasa X..."*, alertas de seguridad/estafas, supervivencia |
| `backrooms` | Cámara en mano VHS años 90 en interiores vacíos e infinitos con reglas burocráticas inquietantes | Misterio, riesgos ocultos en sistemas, "qué pasa si ignoras X" |
| `scratch-film` | Película oscura rayada a mano donde la luz y la sombra emergen desde el negro | Todo lo que ocurre a oscuras, terror abstracto, fallos invisibles |
| `silent-film` | Cine mudo años 20 con intertítulos dramáticos, viñeta, iris y grano de celuloide | Sátira oscura, advertencias clásicas, historias mudas con peso |
| `shadow-puppet` | Teatro de sombras chinescas/siluetas recortadas frente a pantalla iluminada | Mitos oscuros, fábulas inquietantes, amenazas detrás de la cortina |
| `thermal-camera` | Visión térmica infrarroja (negro/azul frío vs. naranja/blanco de calor vivo) | Detectar fugas ocultas (dinero, energía, fallos nocturnos), vigilancia |
| `security-xray` | Escáner de rayos X azul/cian revelando la estructura interna oculta | Qué hay realmente dentro de una caja/contrato/sistema sospechoso |
| `dark-documentary` | Barrido de radar sobre fondo abisal, reconstrucción arqueológica o espacial | Datos perdidos, amenazas lentas, análisis forense oscuro |
| `one-bit-dither` | Tramado binario puro (1-bit blanco/negro estilo Mac antiguo o impresora térmica) | Historias nocturnas, señales corruptas, archivos filtrados |
| `ascii-crt` | Terminal de fósforo verde/ámbar con curvatura CRT, scanlines y texto ASCII | Hackeos, errores de IA alucinada, sistemas colapsados de madrugada |
| `double-exposure` | Silueta oscura rellena de una segunda escena fantasmal en movimiento | Psicología, dilemas internos, memoria, identidades divididas |
| `text-flash-cuts` `✦` | Cortes rápidos tipográficos + imágenes dramáticas *(requiere generador de imágenes)* | Solo si el usuario lo pide explícitamente |

*(Nota: si buscas un grabado nocturno tipo pesadilla clásica, puedes combinar también con `printed-long-take` o `woodcut` de `/rustico`.)*

---

## 4. Reglas Visuales y Sonoras Específicas

1. **Un solo foco de luz y un solo acento:** No ilumines toda la escena por igual. Usa un único color saturado de peligro/señal (lámpara roja, fósforo verde, calor blanco-naranja) sobre una atmósfera desaturada.
2. **Movimiento de cámara coherente con el medio:**
   - En `backrooms`: respiración sutil (`~0.27 Hz`), temblor controlado por curva de tensión, *congelar todo* en el instante de silencio/alerta.
   - En `scratch-film` / `silent-film`: trazo vivo a 12/24 fps dentro de un contenedor estable a 60 fps.
3. **El silencio es tu arma principal:** Corta la música (`musica` o `ducking`) justo `0.4–0.8 s` antes del giro o revelación; deja solo un zumbido eléctrico tenue, respiración o tic de reloj antes del impacto.
4. **Subtítulos diegéticos:** Estilo CEA-608 (monoespaciado blanco sobre caja negra sólida en `backrooms`/`ascii-crt`), intertítulos limpios en `silent-film`, o tipografía blanca de alto contraste con palabra clave en rojo/ámbar en `segunda-persona-bombilla`, siempre dentro de `y: 120–1600`.
5. **En piezas comerciales Autonomek:** Usa lo tétrico solo para el **problema/dolor** (ej. `"12:00 AM · tus sistemas a oscuras"`, `"el bot que alucina precios"`) y haz una transición limpia de luz/enfoque hacia el sistema resuelto (`03-mineral-jade`), manteniendo cero `n8n`.

---

## 5. Contrato de Ejecución (100% HyperFrames)

- Para slugs de Lemo-Opuscar, lee `.agents/kit/lemo-styles/styles/<slug>/STYLE.md` y aplica [puente-lemo-hyperframes.md](file:///d:/Jhongo/COSAS%20DE%20GCRISK/Proyectos/VDO/.agents/skills/videos-explicativos/references/puente-lemo-hyperframes.md).
- Nunca copies ni corras el renderer Playwright ni `Kokoro` de Lemo. Todo corre en HyperFrames `1080×1920`, `60 fps`, con `voz.py` (`martin` o `antonio`), `mezcla.py` (`−14 LUFS`, foley en `assets/sfx/` si hace falta zumbido/VHS/radar) y el QA gate obligatorio (`check`, `snapshot` gancho/review inspeccionados, `render`, `look.py`, `audio`).
