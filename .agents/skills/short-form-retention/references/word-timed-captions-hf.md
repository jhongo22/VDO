# Word-Timed Captions in HyperFrames (`compositions/captions.html`)

Implementación nativa en **HyperFrames + GSAP** para subtítulos karaoke sincronizados palabra por palabra (`timeline.json` generado por `voz.py` o `voice_timing.json`), listos para montarse en `index.html` dentro de `data-track-kind="captions"`.

---

## 1. Formato normalizado de tokens

Acepta `assets/voz/timeline.json` (generado por `videos-explicativos-claude/scripts/voz.py`, donde cada palabra tiene `{ palabra, inicio, fin }` o `{ text, start, end }`) o un array de tokens `{ text, startMs, endMs }`:

```js
function normalizeTokens(raw) {
  const arr = Array.isArray(raw) ? raw : (raw.palabras || raw.words || []);
  return arr.map((w) => ({
    text: w.palabra ?? w.text ?? w.word ?? '',
    start: w.inicio !== undefined ? Number(w.inicio) : (w.start !== undefined ? Number(w.start) : Number(w.startMs) / 1000),
    end: w.fin !== undefined ? Number(w.fin) : (w.end !== undefined ? Number(w.end) : Number(w.endMs) / 1000)
  })).filter((w) => w.text.trim().length > 0);
}
```

---

## 2. Agrupación en páginas cortas (1 a 4 palabras)

Nunca amontones frases de 8–10 palabras. Corta una página nueva cuando:
- Ya tiene `maxWords` (`3` por defecto, máximo `4`), **o**
- Hay un silencio entre palabras `> 0.35 s`, **o**
- La palabra anterior cierra frase (`.`, `?`, `!`).

```js
function groupPages(tokens, maxWords = 3, maxGapSec = 0.35) {
  const pages = [];
  let cur = [];
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    const prev = cur[cur.length - 1];
    const gap = prev ? tok.start - prev.end : 0;
    const endsSentence = prev && /[.?!…]$/.test(prev.text);
    if (cur.length >= maxWords || (cur.length > 0 && (gap > maxGapSec || endsSentence))) {
      pages.push(cur);
      cur = [];
    }
    cur.push(tok);
  }
  if (cur.length) pages.push(cur);
  return pages;
}
```

---

## 3. Plantilla completa de `compositions/captions.html`

> **Nota HyperFrames:** cuando generes los spans desde script o desde datos precompilados, mantén todos los tweens dentro de `window.__timelines["captions"] = tl`, con `tl` pausada y sin usar `requestAnimationFrame` ni CSS `@keyframes`.

```html
<template>
  <style>
    #root {
      position: relative;
      width: 100%;
      height: 100%;
      background: transparent;
      pointer-events: none;
    }
    .cap-stage {
      position: absolute;
      left: 90px;
      right: 130px; /* despeja action rail derecha */
      top: 1230px;  /* zona segura 9:16 por encima de los 320px inferiores */
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
    }
    .cap-page {
      position: absolute;
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 14px 18px;
      opacity: 0;
    }
    .cap-word {
      display: inline-block;
      font-family: 'Inter Tight', 'Inter', sans-serif;
      font-weight: 800;
      font-size: 62px;
      line-height: 1.08;
      letter-spacing: -0.02em;
      color: #F4F7F5;
      -webkit-text-stroke: 10px #050706;
      paint-order: stroke fill;
      filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.75));
      transform-origin: 50% 65%;
    }
  </style>

  <div id="root">
    <div id="cap-stage" class="cap-stage"></div>
  </div>

  <script src="assets/gsap.min.js"></script>
  <script src="assets/voz/timeline.js"></script>
  <script>
    (function () {
      const stage = document.getElementById('cap-stage');
      const tl = gsap.timeline({ paused: true });

      const raw = window.TIMELINE_VOZ || window.__CAPTIONS_DATA__ || [];
      const tokens = (Array.isArray(raw) ? raw : (raw.palabras || raw.words || [])).map((w) => ({
        text: w.palabra ?? w.text ?? '',
        start: Number(w.inicio ?? w.start ?? (w.startMs || 0) / 1000),
        end: Number(w.fin ?? w.end ?? (w.endMs || 0) / 1000)
      })).filter((w) => w.text.trim());

      const pages = [];
      let cur = [];
      tokens.forEach((tok) => {
        const prev = cur[cur.length - 1];
        const gap = prev ? tok.start - prev.end : 0;
        if (cur.length >= 3 || (cur.length > 0 && (gap > 0.35 || /[.?!…]$/.test(prev.text)))) {
          pages.push(cur);
          cur = [];
        }
        cur.push(tok);
      });
      if (cur.length) pages.push(cur);

      const ACCENT = '#55D099';
      const BASE = '#F4F7F5';

      pages.forEach((page, pIdx) => {
        const pageStart = Math.max(0, page[0].start - 0.04);
        const nextPage = pages[pIdx + 1];
        const pageEnd = nextPage ? Math.min(nextPage[0].start - 0.03, page[page.length - 1].end + 0.35) : page[page.length - 1].end + 0.45;

        const pageEl = document.createElement('div');
        pageEl.className = 'cap-page';
        stage.appendChild(pageEl);

        if (pageStart > 0) tl.set(pageEl, { opacity: 0 }, 0);
        tl.set(pageEl, { opacity: 1 }, pageStart);
        tl.set(pageEl, { opacity: 0 }, Math.max(pageStart + 0.08, pageEnd));

        page.forEach((w) => {
          const span = document.createElement('span');
          span.className = 'cap-word';
          span.textContent = w.text;
          pageEl.appendChild(span);

          const wDur = Math.max(0.10, w.end - w.start);
          // Pop de entrada + highlight exactamente en la sílaba hablada
          tl.fromTo(
            span,
            { scale: 0.72, y: 12, opacity: 0, color: BASE },
            { scale: 1.06, y: 0, opacity: 1, color: ACCENT, duration: 0.12, ease: 'back.out(1.7)' },
            w.start
          );
          tl.to(
            span,
            { scale: 1.0, color: BASE, duration: 0.14, ease: 'power2.out' },
            w.start + wDur
          );
        });
      });

      window.__timelines = window.__timelines || {};
      window.__timelines['captions'] = tl;
    })();
  </script>
</template>
```

---

## 4. Montaje en `index.html` + Subtítulo accesible `.srt`

En `index.html`, monta la capa de subtítulos en un track propio encima de los gráficos:

```html
<div class="clip"
     data-composition-src="compositions/captions.html"
     data-composition-id="captions"
     data-track-kind="captions"
     data-start="0"
     data-duration="38.500"
     style="z-index: 50;"></div>
```

Opcionalmente exporta un archivo `.srt` paralelo desde los mismos tokens para SEO/YouTube Shorts cerrados (`1 -> 00:00:00,420 --> 00:00:01,180`).
