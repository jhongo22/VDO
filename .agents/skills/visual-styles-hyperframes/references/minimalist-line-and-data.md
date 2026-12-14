# Minimalist Line & Hero Data Styles (HyperFrames)

Tres lenguajes minimalistas de altísimo contraste ideales para ganchos de 3–10 s, transiciones narrativas o prueba numérica dentro de un Reel/Explainer:

---

## 1. Dan Koe Hairline Philosophy (`dan-koe`)
- **Estética:** Fondo negro puro (`#050706`) o blanco puro (`#F8F9FA`). Trazos ultrafinos (`1.5–2.5 px`) en blanco o negro con puntos sólidos en las puntas.
- **Coreografía:** Un único punto central o nodo semilla pulsa con intención y ramifica un árbol o red mediante `stroke-dashoffset` escalonado en cascada exponencial (ramas madres más gruesas y rápidas, bifurcaciones sucesivas más finas). Cuando las puntas finales alcanzan el objetivo, se encienden con un destello sutil (`FX.burst` mínimo de puntos o cambio de color a acento).
- **Texto:** Máximo 1–2 frases breves (`<= 30 caracteres` por línea), entrando limpias por máscara (`MotionKit.revealLines`) en la zona clara sin competir con el trazo.

---

## 2. Hero Data Line-Graph (`graph`)
- **Estética:** Gráfica de línea protagonista que ocupa el centro real de la escena (sin ejes diminutos ilegibles). Trazo grueso (`6–10 px`) con gradiente de relleno sutil debajo de la curva y cuadrícula tenue (`opacity: 0.08`).
- **Coreografía en HyperFrames:**
  - La curva se dibuja de izquierda a derecha sincronizada a la voz mediante `stroke-dashoffset` + un punto líder brillante que sigue la coordenada `(x(p), y(p))` sobre el SVG path (`path.getPointAtLength(p * totalLen)`).
  - La cámara hace paneo/zoom suave siguiendo la subida de la curva (`#cam` escala de `1.0 → 1.15` al llegar al pico).
  - En el hito de inflexión: dispara `FX.shockwave` + `FX.burst` en la coordenada exacta del pico y lanza `FX.counterRoll` con la cifra real (`+60%`, `+25h/sem`, `0.6s`).
- **Regla anti-error:** Un solo hito principal por gráfica. Todos los números visibles deben ser legibles en móvil (`>= 52 px` en `1080×1920`).

---

## 3. Minimalistic Rising Steps (`minimalistic-graphics`)
- **Estética:** Peldaños, barras o hitos secuenciales trazados en líneas limpias de alto contraste + una esfera guía blanca o acento (`#55d099`) que representa el progreso o al usuario.
- **Coreografía en HyperFrames:**
  - Los escalones emergen escalonados desde abajo (`MotionKit.react(i)`).
  - La esfera salta de escalón en escalón usando **`MotionKit.arc(tl, '#dot', pA, pB, t)`** (parábola real en `x` e `y`), comprimida al aterrizar con **`FX.squashImpact`** y dejando micro-chispas (`FX.sparkTrail`) al subir al nivel final.
  - Último escalón = titular de cierre en peso bold + punto acento iluminado.
