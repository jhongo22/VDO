# STORYBOARD · Ads vs. Orgánico (Autonomek · Modo Claro Editorial)

## PAGE
- **Problem:** Muchas empresas dependen únicamente de pauta paga; al pausar presupuesto los clientes desaparecen y la competencia encarece cada clic.
- **Audience:** Dueños de negocio, clínicas y empresas B2B que ya invierten en anuncios y buscan construir un canal propio rentable.
- **Goal:** Contrastar el modelo de alquiler de atención (Ads) frente a la construcción de un activo propio (Web rápida 0.6 s + SEO/GEO en Google y ChatGPT) y generar comentarios `"ORGÁNICO"`.
- **Emotion:** Alerta clara al inicio → comprensión física instantánea → convicción editorial y alivio estratégico.

## Reglas visuales del proyecto
- 100 % modo claro editorial (`#F8FAFC` + cuadrícula `#E2E8F0` / `#CBD5E1`, tinta `#0F172A`, cobalto `#2563EB`, esmeralda `#10B981`, coral `#EF4444`, ámbar `#F59E0B`).
- Cero dispositivos móviles, cero pantallas de chat, cero menciones de la palabra prohibida.
- Máximo `1.2 s` sin vida visual; cortes en movimiento sobre grilla de `30 fps`.

## Escenas

1. **Escena 1 (`s1-maquina-ads.html`) — Hook 1: La Máquina de Monedas (Ads)**
   - **Rol:** `hook` + `turn`
   - **Qué demuestra:** En Frame `0.0 s` aparece una máquina mecánica física 3D etiquetada `"ANUNCIOS (ADS)"` con ranura superior y tubo inferior. Entran billetes verdes en arco y salen fichas `+1 Cliente`. Al apagar la campaña, cae una compuerta metálica roja con peso y un candado sólido se cierra (`PAUSAS LOS ADS = 0 CLIENTES`).
   - **Cámara y FX:** `FX.cameraPunch` al impacto del candado, `MotionKit.arc`, `FX.squashImpact`, `FX.burst`, `FX.shockwave`.
   - **Salida:** `whip-pan LEFT` hacia Escena 2.
   - **Sin texto:** Se entiende inmediatamente que sin dinero cayendo la salida se bloquea a cero.

2. **Escena 2 (`s2-costo-creciente.html`) — Hook 2: Costo creciente y Competencia**
   - **Rol:** `turn`
   - **Qué demuestra:** Apertura cinética `"¿Y SABES QUÉ ES PEOR QUE ESO?"` que da paso al acercamiento de la ranura ensanchándose, un medidor analógico físico de `"COSTO POR CLIC ↑"` pasando a rojo (`1.0x → 3.4x`), fajos de billetes más grandes y 3 bloques pesados `"COMPETENCIA"` empujando desde ambos lados para producir apenas una ficha de cliente.
   - **Cámara y FX:** `FX.cameraPunch`, `FX.accentUnderline`, `FX.counterRoll`, `MotionKit.curve('kit.heavy')`.
   - **Salida:** `whip-pan LEFT` hacia Escena 3.
   - **Sin texto:** Se ve que se necesita mucho más dinero y espacio apretado por la competencia para sacar el mismo resultado.

3. **Escena 3 (`s3-iman-organico.html`) — El Imán Orgánico (Google + ChatGPT)**
   - **Rol:** `proof`
   - **Qué demuestra:** Un interruptor físico arriba marca `"ADS: APAGADOS"` en rojo mientras en el centro brilla un imán de herradura gigante físico en cobalto y esmeralda sobre pedestal (`"TU WEB ORGÁNICA"` + `"⚡ 0.6s"`). Sus ondas magnéticas atraen fichas de clientes junto a insignias elevadas `#1 en Google` y `Recomendado por ChatGPT`.
   - **Cámara y FX:** Viaje suave de cámara (`scale: 0.95 → 1.05`), ondas magnéticas deterministas, trayectorias curvas de fichas, `FX.shockwave` y `FX.burst`.
   - **Salida:** `cinematic-zoom PUSH` hacia Escena 4.
   - **Sin texto:** Aunque el interruptor está en OFF, el imán sigue atrayendo clientes de forma continua.

4. **Escena 4 (`s4-efecto-compuesto.html`) — El Efecto Compuesto (Gráfica Editorial Clara)**
   - **Rol:** `proof`
   - **Qué demuestra:** Tarjeta blanca editorial elevada (`rotateX(8deg) → 0deg`) comparando dos curvas reales: la línea coral `"Solo Ads"` sube en picos y se desploma a cero al pausar presupuesto; la curva esmeralda `"Web Rápida 0.6s + Orgánico"` crece de forma compuesta y recibe el sello `"ACTIVO 100% TUYO"`.
   - **Cámara y FX:** Trazo SVG sincronizado, `FX.cameraPunch` al desplome a cero, `FX.squashImpact` + `FX.burst` al caer el sello.
   - **Salida:** `cinematic-zoom PUSH` hacia Escena 5.
   - **Sin texto:** Se distingue de inmediato una sierra volátil que cae a cero frente a un crecimiento compuesto sostenido.

5. **Escena 5 (`s5-cta-organico.html`) — Hook 3: CTA en Modo Claro (`ORGÁNICO`)**
   - **Rol:** `cta`
   - **Qué demuestra:** Cierre luminoso en `#F8FAFC` con logo oficial Autonomek versión clara (`horizontal-claro.png`), barra editorial blanca de comentario donde un cursor escribe en vivo `"ORGÁNICO"` y presiona enviar, y botón verde esmeralda vibrante `"COMENTA 'ORGÁNICO' → DIAGNÓSTICO GRATIS"`.
   - **Cámara y FX:** `MotionKit.typeOn`, `FX.squashImpact`, `FX.burst`, `FX.shockwave`, pulso sutil continuo determinista sobre el CTA.
