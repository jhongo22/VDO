# 3D Title Sequence (Cinematic Opener in HyperFrames + Three.js)

Secuencia de apertura cinematográfica (`6–15 s`) diseñada para detener el scroll en los primeros 3 segundos: una cámara 3D avanza con peso real por un entorno iluminado (calle húmeda de noche con neones, pasillo de servidores, escritorio a las 5 a.m. o escenario oscuro) y remata en el titular/pregunta principal.

## Ingredientes Three.js (100% deterministas en HyperFrames)
- **Geometría estilizada + reflejos reales:** edificios/bloques o racks de servidores en low-poly limpio, suelo oscuro húmedo con `MeshStandardMaterial` (`roughness: 0.18, metalness: 0.65`) y niebla exponencial (`FogExp2`).
- **Carteles con logos/pantallas reales:** carga el PNG/SVG oficial sobre un `<canvas>` 2D para generar `THREE.CanvasTexture`, colócalo en planos emisivos (`emissiveMap`) y aplica bloom sutil (`UnrealBloomPass` sin quemar blancos).
- **Lluvia o polvo atmosférico determinista:** calcula la posición de `N` gotas o motas de luz en función directa del parámetro `t` (`y = ((y0 - speed * t) % span + span) % span`) usando `FX.rand(seed)` en la inicialización — **cero incrementos acumulados frame a frame**.
- **Movimiento de cámara:** un único *dolly* suave hacia adelante y ligeramente ascendente (sin giros locos ni temblor exagerado) dirigido por `state.t` dentro de la timeline GSAP.

## Tipografía y composición de cierre
- En el último tercio, la pregunta o título cae en condensada bold dentro de la zona segura (`x: 100..900`, tercio inferior en `9:16` sin pisar `y > 1580`), en blanco `#F4F7F5` con las **palabras clave en el color acento de marca** (`#55d099`).
- Mantén el suelo debajo del texto suficientemente oscuro para que los reflejos 3D nunca ensucien la lectura en móvil.
- **Importante por WebGL:** cuando uses Three.js en HyperFrames, valida primero con `npx hyperframes snapshot --at 0,2.5,5,7` antes de lanzar el render completo.
