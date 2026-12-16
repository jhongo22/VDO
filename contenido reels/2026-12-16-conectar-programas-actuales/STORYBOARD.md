# STORYBOARD · Conectar lo que ya usas (`saas-3d`)

## PAGE
- **Problem:** Dueños de negocio creen que automatizar significa botar WhatsApp, Excel, Siigo, Alegra y Google Calendar para empezar desde cero.
- **Audience:** Dueños y gerentes de pymes/B2B en LatAm que ya operan con estas herramientas.
- **Goal:** Demostrar que Autonomek conecta lo que ya usan para que los datos viajen solos y generar comentarios con `CONECTAR`.
- **Emotion:** Alivio inmediato y claridad técnica (del caos desconectado al flujo jade limpio).

## Dirección Visual y Reglas
- **Estilo:** `/ui-reel` preset `saas-3d` (claro estresante `#F1F5F9`/`#F8FAFC` en escenas 1–3 → transición `zoom-through` → oscuro `03-mineral-jade` `#050706` en escenas 4–5).
- **Corriente dominante (`motion-doctrine`):** `LEFT` (`cut-the-curve`, `axis: "x", dir: -1`) entre escenas 1→2 y 2→3; `zoom-through` (`axis: "z", dir: +1`) al entrar al núcleo Autonomek (3→4); `inverse zoom-through` (`axis: "z", dir: -1`) para el aterrizaje imponente del cierre (4→5).
- **Zonas seguras 9:16:** Todo contenido clave dentro de `x: 90–990`, `y: 120–1600`. Subtítulos karaoke en `y: 1240–1460`.
- **Componente único forjado:** Puente de Conexión Autonomek (`Keystone A` recibiendo señales de WhatsApp/Pago y distribuyendo partículas deterministas simultáneas hacia Calendar, Excel, Siigo y Alegra).

## Escenas (`compositions/*.html`)

1. **`escena-1-hook.html` (`hook`)**
   - *Frame 0:* Titular `NO BOTES TUS PROGRAMAS` (`78px`, negro/slate sobre `#F1F5F9` con rejilla sutil) + tarjetas 3D de Excel, WhatsApp y Siigo inclinadas hacia una papelera roja.
   - *Movimiento:* `FX.cameraPunch` en `t=0.05s`, la papelera intenta succionar las tarjetas pero un pulso `#55d099` las frena en seco (`FX.squashImpact` + `FX.shockwave`).
   - *Sin texto se entiende:* Tus apps casi van a la basura, pero se salvan.

2. **`escena-2-problema.html` (`turn`)**
   - *Acción:* Interfaz "Sistema Nuevo 3000" abrumadora con 12 pestañas, modal `"MIGRAR TODO DESDE CERO"` y barra de progreso atascada en `12%`.
   - *Movimiento:* Cursor gigante viaja, hace clic (`2 frames` squash) → dispara cascada de advertencias y ligero shake (`FX.cameraPunch`). Cámara hace paneo lateral continuo.
   - *Sin texto se entiende:* Cambiar a un sistema desconocido desde cero es un dolor de cabeza.

3. **`escena-3-herramientas.html` (`turn` / `proof`)**
   - *Acción:* Escaparate espacial 3D en `#cam`: iPhone 9:19.5 realista con notificación iOS blanca de WhatsApp + tarjeta Google Calendar + hoja Excel fiel (`#217346`, `fx`) + módulos Siigo, Alegra y Pasarela de pagos.
   - *Movimiento:* `#cam` recorre los módulos al ritmo de la voz; aparecen líneas punteadas rojas con cortes/chispas entre ellas mientras un cursor intenta copiar/pegar sin éxito (`NO SE HABLAN`).
   - *Sin texto se entiende:* Tienes buenas herramientas, pero los cables entre ellas están rotos.

4. **`escena-4-mecanismo.html` (`proof` · Héroe)**
   - *Acción:* `zoom-through` al mundo oscuro `03-mineral-jade` (`#050706` + halo `#2c7052`). Isotipo Keystone `A` (`#a4cebb`) al centro.
   - *Movimiento:* Cables curvos SVG `#55d099` conectan entrada (`WhatsApp / Pago`) → `A` → salidas (`Calendar`, `Excel`, `Siigo / Alegra`). Un evento entrante dispara `FX.burst`, partículas luminosas viajan por las 3 ramas y actualizan los 3 destinos en vivo (`Cita agendada`, `Fila agregada`, `Factura #1042`).
   - *Sin texto se entiende:* El núcleo Autonomek conecta tus apps y el dato fluye solo de una a otra.

5. **`escena-5-cierre.html` (`cta`)**
   - *Acción:* Tarjeta `03-mineral-jade` (`#121b17`, borde `--borde-marca`) con `horizontal-oscuro.png`, píldora `#55d099` **`COMENTA "CONECTAR"`**, subtexto `Revisamos tus procesos gratis · autonomek.com`.
   - *Movimiento:* Aterrizaje `inverse zoom-through`, cursor presiona `CONECTAR` en el timestamp exacto de la palabra (`FX.burst` + `FX.shockwave`), hold final limpio `<= 1.4 s` con brillo sutil en el borde.
