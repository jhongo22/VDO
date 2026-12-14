# SPEC · Deja de usar formularios largos y esconder tu WhatsApp

- **GOAL:** Reel Cartoon 2D estilo `rubber-hose` (1930s expresivo) que demuestra cómo los formularios de 12 campos y el WhatsApp escondido ahuyentan compradores listos para pagar, y cómo Autonomek construye webs rápidas con WhatsApp visible + agente IA que cierra conversaciones en segundos.
- **OUTPUT:** HyperFrames 0.10.20 · `1080x1920` (9:16 vertical), `30 fps`, `42.523s` (`1276` frames) · `renders/cartoon-formularios-whatsapp.mp4`.
- **AUDIO:**
  - Voz: ElevenLabs **Liam** (`TX3LPaxmHKxFdv7VOQHJ`, `eleven_multilingual_v2`, speed `1.07`) en `assets/audio/vo-1.mp3`..`vo-5.mp3` (`data-volume="1.15"`, `data-audio-group="voiceover"`).
  - BGM: `assets/bgm/bgm-cartoon-3.mp3` (`data-volume="0.45"`, `data-audio-group="music"`, `data-fx-carve='{"enabled":true,"sources":["voiceover"],"strength":0.75}'`, `loop`).
  - SFX: `assets/sfx/*.mp3` sincronizados a cada impacto, boing, timbre, caja registradora y transición (`data-volume="0.42"`–`"0.58"`, `data-audio-group="sfx"`).
- **LOOK (`rubber-hose`):**
  - Fondo crema cálido `#FBF5E6`, pergamino secundario `#F2E6CC`, sombra madera `#E6D5B8`.
  - Tinta carbón `#1F1A17` (NUNCA `#000000`), trazos gruesos `6–8px` con `stroke-linecap="round"` y `stroke-linejoin="round"`.
  - Acentos: Verde WhatsApp `#16A34A` (brillo `#22C55E`), Rojo Alerta `#DC2626`, Dorado Billete/Moneda `#D97706`, Azul Acero Jaula `#475569`.
  - Tipografía: `Bricolage` (700) para titulares/números (`80–145px`), `Figtree` (700) para subtítulos (`50px`) y rótulos (`>= 48px` para textos legibles), `Mono` (`jetbrainsmono-700.woff`) para badges cortos.
  - Textura sutil: 1 filtro `<filter>` compartido de grano vintage suave + viñeta sutil de esquina.
  - **BANNED:** fondo azul oscuro SaaS, tarjetas flotantes, oficina genérica con laptop, robot ayudante genérico, emojis, `repeat: -1`, `Math.random()`, `Date.now()`.
- **SAFE ZONES (1080x1920):** Todo texto legible y titular dentro de `x: 120..888`, `y: 288..1248`. Subtítulos karaoke en banda `y: 1120..1240` (bottom ~`680px`..`740px`? No: en 1920px de alto, `y = 1120..1240` equivale a `bottom: 680px`..`800px` o `top: 1120px` — usar `top: 1120px; height: 120px;` para quedar exactamente dentro de `288–1248`).

## Exact Timeline Schedule (`assets/audio/schedule.json`)
- `total_duration`: `42.523`
1. `scene1-gancho`: `data-start="0.0"`, `data-duration="7.91"` (`vo-1`: `0.08` -> `7.65`, dur `7.57`)
2. `scene2-fuga`: `data-start="7.56"`, `data-duration="10.123"` (`vo-2`: `7.81` -> `17.423`, dur `9.613`)
3. `scene3-jaula`: `data-start="17.333"`, `data-duration="8.405"` (`vo-3`: `17.583` -> `25.478`, dur `7.895`)
4. `scene4-solucion`: `data-start="25.388"`, `data-duration="9.705"` (`vo-4`: `25.638` -> `34.833`, dur `9.195`)
5. `scene5-cta`: `data-start="34.743"`, `data-duration="7.78"` (`vo-5`: `34.993` -> `41.123`, dur `6.13`)

## Cast & Scene-by-Scene Shots

### 1. `scene1-gancho` (0.000 – 7.910s)
- **Frame 0 (Hook + Thumbnail):** Tienda de mostrador de madera (3+ elementos: mostrador vintage, estante con letrero `VENTAS`, jaula de hierro al fondo con *Wasa* sacudiendo los barrotes). En primer plano, *Don Luis* (bombín inclinado, ojos pie-cut asustados, brazos de fideo sosteniendo un abanico de billetes) está aplastado por el gigantesco *Pergamino Monstruo* con 12 líneas de formulario cayéndole encima.
- **Titular (0.0s – 2.2s, `y: 290..460`, `x: 120..888`):** `12 CAMPOS PARA` `<em>PERDERTE</em>` (en rojo `#DC2626` con borde tinta `#1F1A17`).
- **Movimiento y cambios:**
  - `0.00s`: Zoom de cámara suave (`scale 1.0 -> 1.12` en `0.6s`, `power2.out`) + *impact-frame0.mp3*.
  - `0.35s`: Un billete verde se escapa volando de la mano de Don Luis y el pergamino pega un rebote aplastante (`boing.mp3`).
  - `1.60s`: El pergamino desenrolla su cola mostrando `12 CAMPOS` en sello rojo (`stamp.mp3`) y Don Luis parpadea/suda mientras Wasa sacude la jaula.
  - `7.35s`: El pergamino barre lateralmente hacia afuera en *whip-pan* para abrir `scene2-fuga`.

### 2. `scene2-fuga` (7.560 – 17.683s, local `0..10.123s`)
- **Escenario:** El mismo mostrador ampliado hacia la ventana derecha que da a la calle y al local de enfrente (competencia con toldo verde luminoso).
- **Acción sincronizada a `vo-2`:**
  - `0.25s`: Caen 3 bloques/sellos de campos absurdos sobre el pergamino: `NOMBRE COMPLETO`, `CORREO`, `CAPTCHA: SEMÁFOROS` (`pop-1.mp3`, `pop-2.mp3`, `error-stamp.mp3`).
  - `2.80s`: Zoom hacia un rincón oscuro debajo del mostrador donde aparece un micro-cartel `WhatsApp` escondido detrás de telarañas (`whoosh-short.mp3`).
  - `5.10s`: Un reloj de arena marca `10 SEG` (`tick-digital.mp3`), Don Luis tira el lápiz al suelo con cara furiosa, da media vuelta con piernas de molino `rubber-hose` (`suction-zip.mp3`) y cruza la calle hacia la tienda de enfrente donde toca un timbre verde brillante y sale feliz con una bolsa (`chime.mp3` + `cash-register.mp3`).

### 3. `scene3-jaula` (17.333 – 25.738s, local `0..8.405s`)
- **Escenario:** Cámara baja al rincón frío/gris del sótano donde está encerrado *Wasa* (personaje botón WhatsApp verde vibrante enjaulado con cadenas y candado dorado gigante `CONTACTO OCULTO`).
- **Acción sincronizada a `vo-3`:**
  - `0.30s`: Encuesta gigante tachada con X roja (`ENCUESTAS ✗`) es rechazada por una mano gigante (`error.mp3`).
  - `3.20s`: Un dedo enorme toca el botón de rescate; el candado tiembla, se agrieta y estalla (`stamp.mp3` + `boing.mp3`).
  - `5.20s`: **Signature transition (`color-flood`):** una ola circular verde esmeralda + crema cálida explota desde Wasa liberado (`chime-success.mp3` + `sparkle.mp3`) y transforma el rincón oscuro en luz limpia para `scene4-solucion`.

### 4. `scene4-solucion` (25.388 – 35.093s, local `0..9.705s`)
- **Escenario:** Gran teléfono ilustrado estilo cartoon vintage sobre mostrador limpio (sin muros de formulario), con insignia `WEB RÁPIDA` y botón prominente `WHATSAPP DIRECTO` con Wasa sonriendo arriba.
- **Acción sincronizada a `vo-4`:**
  - `0.40s`: Wasa salta sobre el botón visible (`pop-1.mp3`), la barra de carga vuela al 100% (`snap-badge.mp3`).
  - `3.40s`: Don Luis aparece sonriente y toca el botón con un solo dedo (`click.mp3`). Al instante salen 2 burbujas de chat rápidas (`"¡Hola! Precio?"` → `"¡Claro! Aquí tienes 👇"` con badge `3 SEG`).
  - `6.30s`: Una caja registradora vintage al lado suena `¡CA-CHING!` (`cash-register.mp3`) mientras 3 monedas/billetes saltan adentro con arco elástico (`boing.mp3`).

### 5. `scene5-cta` (34.743 – 42.523s, local `0..7.780s`)
- **Escenario:** Fondo carbón cálido `#1F1A17` con marco crema `#FBF5E6` estilo cartel retro y puntos sutiles.
- **Elementos:**
  - Logo oficial Autonomek: `<img src="assets/brand/lockup-horizontal-white.svg" alt="Autonomek" />` centrado arriba (`y ~ 260`).
  - Titular (`Bricolage`, `64px`): `Deja de esconder` `<span style="color:#22C55E">tus ventas.</span>` (`y ~ 580`).
  - Subtítulo (`Figtree`, `32px`? -> NO: mínimo `48px` para textos legibles -> usar `48px` corto: `Webs + WhatsApp IA · autonomek.com` en `y ~ 760`).
  - Botón táctil verde `#16A34A` con borde `#FBF5E6` (`Hablemos por WhatsApp`, `48px`, `y ~ 940`) + puntero cartoon que hace clic en `t = 4.6s` (`cta-click.mp3` + `sparkle.mp3`).
- **Cierre:** Mantiene estado final limpio hasta `7.78s` (`end_hold 1.4s`).

### 6. `captions` (0.000 – 42.523s)
- Subtítulos karaoke palabra por palabra generados exactamente desde `assets/audio/vo_timings.json`, en grupos de 3 palabras (`Figtree 700`, `50px`, pill `#1F1A17` con borde `#D97706`, palabra activa en `#22C55E` o `#FACC15`), posicionados en `top: 1120px` (dentro de la zona segura `288–1248`, `x: 120..888`).
