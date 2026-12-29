# STORYBOARD · Contratos legales en 12 segundos

## PAGE (Motion Director)
- **Problem:** Equipos B2B editan contratos viejos en Word copiando y pegando datos a mano, perdiendo horas y arriesgándose a enviar el nombre del cliente anterior.
- **Audience:** Dueños de empresa, directores comerciales, legales y operaciones en LatAm/España.
- **Goal:** Demostrar visualmente que una línea automatizada de contratos elimina el error humano y despacha en 12 segundos, llevando a pedir diagnóstico en `autonomek.com`.
- **Emotion:** Tensión inmediata por el error vergonzoso (`CARLOS RUIZ` dentro del contrato de `ANA MORALES`) → alivio mecánico y precisión industrial al ver las 5 estaciones operar sin manos humanas.

## 3 Conceptos Considerados (Test de tapar el logo)
1. **Concepto A (Elegido) · La Planta de Ensamblaje Legal en S-Curve:** Dos mundos en contraste físico. Empieza en una banda manual atascada bajo luz de alerta donde un documento `CONTRATO_v7_FINAL.docx` lleva tachado el nombre del cliente anterior (`Carlos Ruiz` → `Ana Morales`). Una compuerta neumática barre el atasco y revela la planta vertical Mineral Jade de 5 estaciones reales donde la orden `#408` viaja en rieles por: (1) Cierre Aprobado → (2) Inyector de Plantilla Limpia → (3) Acoplador de Políticas/Anexos → (4) Bifurcador Correo + WhatsApp → (5) Escáner de Auditoría en Hoja de Control, culminando en un pull-out panorámico con el cronómetro en `12.0 s` y cierre oficial Keystone `A`.
2. **Concepto B (Descartado):** Pantalla dividida Word vs. Dashboard. Se descarta por parecer comparativa plana tipo diapositiva.
3. **Concepto C (Descartado):** Lista vertical de pasos con checks. Se descarta por violar la ley anti-PowerPoint.

## Componente Forjado Único (Component Forge)
- **Unidad Protagonista Mutante (`Orden #408 · Ana Morales`):** Una tarjeta-documento física de ingeniería que entra como ficha de cierre cruda en Estación 1, adquiere campos inyectados con láser en Estación 2, recibe dos pestañas físicas de anexos acopladas con remache jade en Estación 3, se bifurca en dos paquetes luminosos sincronizados (`Correo` + `WhatsApp ✓✓`) en Estación 4 y dispara un rayo de escáner hacia una fila viva de tabla de auditoría en Estación 5.

## Arquitectura de Escenas & Continuidad (`motion-doctrine` · Corriente: `DOWN` / `S-CURVE` + `Z`)
- **Canvas:** `1080×1920`, `60 fps`, `#root` opaco `#050706` (guard anti-flash blanco).
- **Safe Zone 9:16:** Acción y textos vitales dentro de `x: 90–960`, `y: 120–1600`; subtítulos karaoke dedicados en `compositions/captions.html` (`y: 1360–1500`).
- **Paleta:** Fase atasco manual (`#140b0b` / `#261313` + `#ff6b6b` + papel hueso `#f3efe6`) → Fase planta automatizada `03-mineral-jade` (`#050706`, `#0b100e`, `#121b17`, `#55d099`, `#a4cebb`, `#ffffff`).
- **Reglas Impeccable:** Cero kickers/eyebrows, cero números decorativos de sección innecesarios, cero bordes unilaterales de tarjeta, cero gradientes en texto, cero emojis como iconos (iconografía SVG limpia de trazo consistente), contraste >= 4.5:1.

### Beats y Transiciones (Seam Law)
1. **Escena 1 · El Atasco Manual (`0.0 s` – palabra `Pero`):**
   - *Frame 0:* Ya en acción sin negro. Banda mecánica gris oscuro trabada, 3 copias `CONTRATO_v7_FINAL.docx` apiladas temblando con luz ámbar/roja; el contrato frontal tiene resaltado en rojo el error `"CLIENTE: CARLOS RUIZ"` mientras la cabecera dice `"PARA: ANA MORALES"`. Titular en pantalla (`76px`, Bricolage 700): `¿EL NOMBRE DEL CLIENTE ANTERIOR?`
   - *Pattern interrupt (`~2.2 s`):* `FX.cameraPunch` + zoom hacia el error rojo + sello mecánico `ERROR DE DATOS` cae con `FX.squashImpact` + `FX.burst` rojo.
   - *Acción sostenida:* Cursor manual salta copiando/pegando fecha y monto entre celdas mientras el atasco crece (`<= 1.2 s` sin cambio).
   - *Salida:* Barrido neumático vertical (`UP/DOWN` en movimiento) hacia Escena 2.
2. **Escena 2 · Planta Automatizada · Estaciones 1 a 5 (Plano secuencia en cámara viajera `#cam` sobre planta alta de `1080×4400`):**
   - *Entrada en movimiento:* La compuerta jade se abre (`FX.speedLines` + `FX.cameraPunch`), revelando la serpentina iluminada en `#55d099` y el cronómetro de planta corriendo de `00.0 s` a `12.0 s`.
   - *Estación 1 · Cierre Aprobado:* Cursor físico presiona botón `APROBAR CIERRE` (`FX.squashImpact` + `FX.burst` + `FX.shockwave`). Sale la unidad `#408` por el riel jade.
   - *Estación 2 · Inyección Limpia:* `#cam` desciende siguiendo `#408`. Tres boquillas neumáticas bajan e inyectan `Ana Morales`, `NIT 901.482`, `USD 4,200` dentro de la plantilla legal limpia (cero campos residuales).
   - *Estación 3 · Acoplador de Políticas:* `#cam` sigue la curva en S hacia la derecha/abajo. Brazo articulado sujeta `Política de Datos` y `Anexo SLA` y los remacha al documento con destello jade (`FX.burst`).
   - *Estación 4 · Bifurcador Correo + WhatsApp:* `#cam` desciende al divisor en Y. El contrato se duplica y viaja por dos ductos paralelos con `FX.sparkTrail` hacia los receptores `CORREO` (sobre sellado) y `WHATSAPP` (doble check `✓✓`) exactamente en la palabra `"correo"` y `"WhatsApp"`.
   - *Estación 5 · Escáner de Auditoría:* `#cam` baja al módulo final. Haz láser horizontal barre el documento y escribe la fila en vivo en la hoja de control (`#408 | Ana Morales | 12.0 s | AUDITADO`).
   - *Payoff Pull-out (`Doce segundos reales...`):* `#cam` realiza un pull-out panorámico (`scale: 1.0 → 0.56` encuadrando la serpentina completa centrada en `900×1300`) mostrando 3 contratos consecutivos fluyendo limpios a la vez mientras el cronómetro sella en `12.0 s · 0 ERRORES` con `FX.shockwave`.
   - *Salida:* `Inverse Zoom-Through` limpio hacia Escena 3 (cierre).
3. **Escena 3 · Cierre Autonomek (`Si todavía editas...` – fin):**
   - Superficie Mineral Forest (`#050706` + halo `#2c7052`), lockup oficial `assets/marca/horizontal-oscuro.png` entrando por máscara (`MotionKit.curve('kit.land')`), titular breve `Automatiza tus contratos` y cápsula CTA `autonomek.com` (`#55d099` con tinta `#050706`) con golpe de confirmación y hold final vivo `<= 1.2 s`.
