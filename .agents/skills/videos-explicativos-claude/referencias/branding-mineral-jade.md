# Branding oficial · Autonomek (`branding/03-mineral-jade`)

Identidad visual por defecto para todos los vídeos explicativos y Reels de **Autonomek** creados con esta skill.
Fuente de verdad en el repositorio: carpeta `branding/03-mineral-jade/` y `src/app/globals.css` (`data-palette="p3"` · *Mineral Forest & Jade*).

## 1 · Paleta oficial (`03-mineral-jade`)

| Token (`explica.css`) | Token web (`globals.css`) | Hex / RGBA | Uso en vídeo |
|---|---|---|---|
| `--fondo` | `--bg` | `#050706` | Fondo base obsidiana mineral (máximo contraste en móvil) |
| `--fondo2` | `--surface` | `#0b100e` | Superficies elevadas, contenedores y tarjetas base |
| `--tarjeta` | `--card` | `#121b17` | Tarjetas de UI, módulos del sistema, paneles en primer plano |
| `--linea` | `--fg` | `#ffffff` | Titulares, subtítulos principales, trazos de alto contraste y wordmark `UTONOMEK` |
| `--tenue` | `--muted` | `#b8c2bd` | Textos secundarios, descripciones breves, subetiquetas |
| `--sutil` | `--subtle` | `#7d8a84` | Etiquetas mono de soporte, marcas de tiempo, rejilla sutil |
| `--primario` | `--primary` | `#a4cebb` | **Mineral Sage** · isotipo Keystone `A` sobre oscuro, brillos suaves, resaltes de marca |
| `--secundario` | `--secondary` | `#2c7052` | **Deep Forest Jade** · halos atmosféricos profundos, degradados de fondo, isotipo sobre claro |
| `--acento` | `--accent` | `#55d099` | **Vibrant Jade** · palabras clave en subtítulos (`Bricolage`), barra de progreso, telemetría activa, CTA y partículas de flujo |
| `--tenue2` | `--rule` | `rgba(255, 255, 255, 0.12)` | Divisores, bordes discretos, cuadrícula arquitectónica |
| `--borde-marca` | `--rule-strong` | `rgba(164, 206, 187, 0.35)` | Bordes destacados de módulos, tarjetas activas y cápsulas |

### Colores semánticos (para diagramas explicativos)
- **Automatizado / correcto / flujo activo:** `#55d099` (`--acento` / `--ok`) y `#a4cebb` (`--primario`)
- **Caos manual / fricción / pérdida (solo contraste problema → solución):** `#ff6b6b` (`--peligro`) y `#f5b971` (ámbar alerta)
- **Flujo de datos / señal secundaria:** `#58b8ff` (`--agua`) cuando hace falta distinguir un segundo canal físico

## 2 · Recursos gráficos (`branding/03-mineral-jade/`)

`scripts/nuevo.py` copia esta carpeta en `assets/marca/` dentro de cada proyecto HyperFrames:

| Archivo | Tamaño | Uso recomendado |
|---|---|---|
| `isotipo-oscuro.png` | 1024×1024 | Isotipo `A` (`#a4cebb`) sobre fondo transparente para fondos oscuros |
| `isotipo-tile.png` | 1024×1024 | Icono de app / avatar en tarjeta redondeada `#050706` con `A` `#a4cebb` |
| `horizontal-oscuro.png` | 1600×257 | Lockup `AUTONOMEK` horizontal (transparente) para cierre y cabeceras oscuras |
| `apilado-oscuro.png` | 1000×593 | Lockup apilado `AUTO / NOMEK` (transparente) sobre fondos oscuros |
| `horizontal-tarjeta.png` | 1600×327 | Lockup horizontal en tarjeta `#050706` |
| `apilado-tarjeta.png` | 1000×631 | Lockup apilado en tarjeta `#050706` |
| `avatar-circular.png` | 1024×1024 | Avatar circular para chats de WhatsApp o perfiles |
| `isotipo-claro.png` | 1024×1024 | Isotipo `A` (`#2c7052`) para superficies claras |
| `horizontal-claro.png` | 1600×257 | Lockup horizontal para fondos claros |
| `apilado-claro.png` | 1000×593 | Lockup apilado para fondos claros |

### Regla estricta del isotipo Keystone `A` en SVG
Cuando se dibuje el isotipo en SVG inline (para trazarlo con `X.traza` o animarlo dentro de `#mundo-svg`):
- **Sobre oscuro (`#050706` / `#0b100e` / `#121b17`):** las **dos piezas** del Keystone `A` van en `#a4cebb` sólido (nunca mitad `#a4cebb` y mitad blanco). Las letras `UTONOMEK` van en `#ffffff`.
- **Sobre claro:** las dos piezas del Keystone `A` van en `#2c7052`.

Geometría vectorial exacta (`viewBox="0 0 256 256"`):
```xml
<g id="isotipo-autonomek" fill="#a4cebb">
  <path d="M 18 221 L 18 190 L 108 34.12 L 148 34.12 L 198.74 122 L 154.86 122 L 128 75.47 L 61.88 190 L 61.88 221 Z"/>
  <path d="M 113.84 144 L 211.44 144 L 238 190 L 238 221 L 194.12 221 L 194.12 190 L 187.77 179 L 93.63 179 Z"/>
</g>
```

## 3 · Tipografías y jerarquía en Reels
- **Titulares y palabras clave (`em`, `.clave`):** `Bricolage` 700 (local en `assets/motor/fuentes/bricolage-700.ttf`), color `#ffffff` con palabra clave en `#55d099`.
- **Subtítulos y lectura principal:** `Figtree` 700 / 500 (local en `assets/motor/fuentes/figtree-*.woff2`), blanco puro `#ffffff` con sombra suave para lectura instantánea en móvil.
- **Telemetría, métricas, URLs y etiquetas técnicas:** `Mono` (`JetBrains Mono` 700, local en `assets/motor/fuentes/jetbrainsmono-700.woff`), en `#a4cebb` o `#b8c2bd`.

## 4 · Reglas de uso en vídeo (retención + marca)
1. **Fotograma 0 = gancho visual, nunca splash estático de logo:** el primer fotograma muestra el problema o el mecanismo vivo en paleta Mineral Jade junto al titular grande (`ganchos.md`). El isotipo `A` puede vivir como núcleo mecánico del sistema, no como una pantalla quieta de bienvenida.
2. **Atmósfera Mineral Forest:** fondo `#050706` con halo radial sutil en `#2c7052` (opacidad 22–28 %), rejilla arquitectónica fina, grano cinematográfico (`X.grano`) y bokeh jade suave en primer plano (`X.primerPlano` con `#a4cebb` / `#55d099`).
3. **Cierre con lockup oficial:** el último plano incorpora `horizontal-oscuro.png` (o el SVG oficial `03-mineral-jade`) sobre `#0b100e` / `#121b17` con borde `--borde-marca` y CTA en `#55d099` con tinta `#050706`.
