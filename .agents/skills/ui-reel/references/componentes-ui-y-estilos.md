# Especificaciones de Componentes UI Reales (`/ui-reel`)

Estas reglas codifican los patrones validados para evitar interfaces genéricas o amateurs.

---

## 1. iPhone / Smartphone Realista (Proporción `9 : 19.5`)

- **Prohibido:** rectángulos anchos tipo tablet, bordes rojos/verdes gruesos alrededor del teléfono o pantallas completamente negras flotando sobre fondo negro.
- **Chasis realista:**
  - Relación vertical delgada (`9 : 19.5`, por ejemplo `430×932 px` escalado o centrado con `rotateX`/`rotateY` sutil).
  - Doble bisel: marco exterior metálico gris titanio/aluminio con reflejo sutil + bisel interior negro fino.
  - Botones físicos sobresaliendo en los bordes laterales (volumen a la izquierda, encendido a la derecha).
  - **Dynamic Island** centrada arriba + barra de estado real (hora/señal/Wi-Fi/batería) + barra horizontal blanca de *Home Indicator* abajo.
- **Pantalla de bloqueo luminosa:**
  - Fondo de pantalla con degradado moderno luminoso desenfocado (tonos azul/lavanda/jade suave) para que el dispositivo se separe nítidamente del fondo oscuro del video.
  - Reloj grande y limpio centrado arriba (`12:00 AM` o `07:30 AM`) y fecha en tipografía fina blanca.
- **Movimiento:** El teléfono nunca queda congelado 10 s; vibra físicamente (micro-rotación y sacudida corta) cuando entra cada notificación mientras `#cam` hace zoom-in progresivo para facilitar lectura móvil.

---

## 2. Notificaciones Auténticas de WhatsApp (Estilo iOS)

- **Prohibido:** cajas negras con borde rojo o etiquetas artificiales tipo `"PENDIENTE"` / `"SIN DATO"`.
- **Diseño obligatorio:**
  - Tarjeta blanca translúcida (`rgba(255, 255, 255, 0.92)` con sombra suave y `border-radius` generoso).
  - Icono oficial verde de WhatsApp a la izquierda.
  - Remitente en negrita oscura (`Cliente`, `Contador`, `Socio`, `Agente Autonomek`) + hora gris a la derecha (`ahora`).
  - Texto nítido en gris oscuro (`#1E293B`), máximo 2 líneas legibles.

---

## 3. Hoja de Cálculo Excel Fiel (Modo Claro Alto Contraste)

- **Prohibido:** cajas oscuras con 4 rectángulos rojos simulando un Excel.
- **Anatomía obligatoria:**
  - Barra superior verde clásica (`#217346`) con nombre de archivo (`Reporte_v7_FINAL_REAL.xlsx`) y pestañas (`Archivo`, `Inicio`, `Fórmulas`, `Datos`).
  - Barra de fórmulas real con icono `fx` mostrando una fórmula visible (`=SUMAR.SI(...)`).
  - Encabezados de columna (`A–E`) y fila (`1–12`) con cuadrícula gris fina (`#E2E8F0`) y celdas blancas con datos reales (fechas, clientes, montos).
  - Cursor real de mouse (flecha blanca con borde negro) haciendo clic y arrastrando hasta disparar errores `#¡REF!` y `#¡VALOR!` con triángulo de alerta en la esquina y ligero *screen shake*.
  - Perspectiva 3D sutil (`rotateX`/`rotateY`) + profundidad de campo en pestañas secundarias apiladas.

---

## 4. Interfaces SaaS, Flujos y Cierres

- **Tablero Kanban 3D:** Columnas (`Por procesar`, `En curso`, `Facturado`) con tarjetas de pedidos apilándose, cursor trabándose y alertas rojas en cascada (`RETRASO`, `REPETIDO`).
- **Modal de Facturación SaaS:** Botón `+ Agregar usuario` presionado por cursor (`5 → 15 → 25`) con total mensual girando estilo odómetro (`$2,000 / mes` → `$24,000 / año`).
- **Flujo de Automatización (cero `n8n`):** Nodos reales (`WhatsApp`, `Validación IA`, `Catálogo`, `Factura PDF`, `Calendario`) unidos por cables curvos SVG con **partículas de luz viajando** en tiempo real en cada rama.
- **Gráfica Analítica SaaS:** Curva verde esmeralda (`VENTAS` o `ORGÁNICO`) con área degradada y tooltip móvil vs. línea coral (`CARGA MANUAL` o `SOLO ADS`).
- **Cierre Autonomek:** Sobre fondo `03-mineral-jade` (o `#F8FAFC` si el video es `editorial-light-metaphor`), isotipo oficial Keystone `A`, CTA único claro y subtítulos en `y <= 1560`.
