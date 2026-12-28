# STORYBOARD v2 · CRM vs. ERP vs. Facturación (`/precise-mechanism`)

## PAGE
- **Problema:** los dueños de negocio confunden CRM, ERP y Facturación y compran la herramienta equivocada.
- **Mensaje único:** cada sistema cubre un momento distinto de la MISMA venta: conseguir (CRM) → entregar (ERP) → cobrar (Facturación). Ninguno reemplaza al otro.
- **Hilo conductor:** un pedido real, *Ana · 50 camisetas*, recorre la máquina completa.
- **Duración:** 53.0 s · voz `adam` (tensada x1.2, silencios ≤ 0.29 s).

## Máquina (Component Forge) — lámina técnica `#F3F0EA`
Eje motor vertical a la izquierda (motor → piñón S1 → cadena A → S2 → cadena B → S3) que acopla 3 zonas apiladas:

| Zona | Color | Piezas |
|---|---|---|
| 01 · CRM (y 320–650) | `#3B7CA5` | Tolva con fichas de clientes, válvula rotativa de estrella, rampa, tambor de memoria con estrías, cinta impresa y **Ficha del cliente** (Contacto · Pedido · Llamar) |
| 02 · ERP (y 668–1018) | `#E6A93B` | **Tren planetario real** (sol z12, 3 satélites z9, corona interna z30 + dentado externo z34) que engrana un piñón z10 → banda transportadora; **bodega** con 10 cajas (50 u.), escáner, contador de stock y dial de costo |
| 03 · Facturación (y 1036–1376) | `#2E9B70` | Par de engranajes z18/z12, compresor, **prensa neumática** que sella 3 veces, factura legal (venta + impuestos + total), contador de impuestos y bandeja de monedas |

Acento único de fallo: `#E8472A`.

## Beats (anclados a timeline.json)
| t | Voz | Visual | Cámara |
|---|---|---|---|
| 0.0 | Compraste un CRM… | Máquina entera en marcha, zona CRM azul, cable azul intenta llegar a la bodega | zoom-out 1.10→1.0 |
| 3.45 | Mala noticia | Cable se rompe en rojo ✕ + cameraPunch, HUD "No lo hará." | punch |
| 5.3 / 7.0 | Pedido real · Ana | Ficha "ANA · 50 camisetas" vuela en arco y cae en la tolva | push a CRM |
| 9.47 | El CRM la atrapa | Zona 1 se tiñe azul, estrella acelera, ficha imprime Contacto / Pedido / Llamar (campana) | Z1 ×1.22 |
| 17.1 | Vender ≠ entregar | Cápsula baja por el tubo neumático a la bodega | paneo ↓ |
| 20.2 | Entra el ERP | Planetario se tiñe ámbar; escáner revisa 50; 10 cajas caen a la banda (50→0); dial de costo $400 | Z2 ×1.15 |
| 26.9 | Entregar ≠ cobrar | Cápsula baja a facturación | paneo ↓ |
| 28.4 | Facturación | Zona 3 verde; prensa sella 3 veces: factura legal / + impuestos $143 / PAGADO + monedas | Z3 ×1.15 |
| 33.6 | Saca el ERP | Anticipación + planetario sale disparado, cadenas flojas en rojo, zona 3 se detiene, hueco punteado | plano general + punch |
| 35.0 | CRM vende 50… | CRM gira en vacío, nuevo ticket llega a bodega en 0, cae al vacío: "NO EXISTEN" | — |
| 39.5 | Ana espera, no vuelve | Ficha en rojo con reloj → sello "CLIENTE PERDIDO" | push Z1/Z2 |
| 41.5 | Ninguno reemplaza… | Planetario vuelve con squash + shockwave; banners: Consigue clientes / Mueve el negocio / Trae el dinero | plano general |
| 47.7 | ¿En qué parte se me rompe? | Las 3 zonas destellan en rojo en secuencia con "?" | pull-back 0.93 |

## Seguridad 9:16
- HUD (titular) en y 120–300 sobre banda opaca; subtítulos en y 1410–1580; máquina en y 320–1376.
- Todo el movimiento sale de un único `render(t)` determinista (reloj integrado), sin `Math.random`.
