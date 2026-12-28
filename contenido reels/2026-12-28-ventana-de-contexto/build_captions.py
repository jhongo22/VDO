import json, pathlib, html

ROOT = pathlib.Path(__file__).resolve().parent
tl = json.loads((ROOT / 'assets' / 'voz' / 'timeline.json').read_text(encoding='utf-8'))
dur = round(float(tl['dur']) + 0.8, 3)

# Group words into crisp 2-4 word pages respecting punctuation & natural pauses
words = tl['palabras']
pages = []
buf = []
for i, w in enumerate(words):
    buf.append(w)
    txt = w['w']
    nxt = words[i + 1] if i + 1 < len(words) else None
    gap = (nxt['s'] - w['e']) if nxt else 9.0
    char_len = sum(len(x['w']) for x in buf) + max(0, len(buf) - 1)
    end_punct = txt.endswith(('.', '?', '!', ':', ','))
    if (
        len(buf) >= 4
        or (end_punct and len(buf) >= 2)
        or (txt.endswith(('.', '?', '!')) and len(buf) >= 1)
        or (char_len >= 22 and len(buf) >= 2)
        or gap >= 0.34
        or nxt is None
    ):
        pages.append(buf)
        buf = []

# Assign active ink color matching the pen-plotter phase at each page start
def ink_color(t):
    if t < 5.35:
        return '#C43E2E'  # bermellón hook
    if t < 15.05:
        return '#1D5EA8'  # azul ventana
    if t < 24.0:
        return '#566066'  # grafito achurado
    if t < 34.05:
        return '#C43E2E'  # bermellón reglas enterradas
    if t < 37.65:
        return '#161A1E'  # negro prompt largo
    return '#1F6A4A'      # jade memoria externa + Autonomek

page_data = []
for idx, pg in enumerate(pages):
    start = round(pg[0]['s'], 3)
    end_raw = pg[-1]['e']
    nxt_start = pages[idx + 1][0]['s'] if idx + 1 < len(pages) else dur
    end = round(min(nxt_start - 0.02, end_raw + 0.24), 3)
    if end <= start:
        end = round(end_raw + 0.05, 3)
    page_data.append({
        'id': f'cap-p-{idx}',
        'start': start,
        'end': end,
        'color': ink_color(start),
        'words': [{'w': w['w'], 's': w['s'], 'e': w['e']} for w in pg],
    })

json_blob = json.dumps(page_data, ensure_ascii=False)

out = f"""<template>
  <style>
    @font-face {{
      font-family: "Inter Tight";
      src: url("assets/fonts/inter-tight-latin-800-normal.woff2") format("woff2");
      font-weight: 800;
      font-style: normal;
      font-display: block;
    }}
    #cap-root {{
      position: relative;
      width: 1080px;
      height: 1920px;
      overflow: hidden;
      pointer-events: none;
    }}
    .cap-stage {{
      position: absolute;
      left: 90px;
      width: 870px;
      top: 1340px;
      height: 190px;
      display: flex;
      align-items: center;
      justify-content: center;
    }}
    .cap-page {{
      position: absolute;
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px 16px;
      padding: 16px 30px;
      background: rgba(246, 242, 234, 0.94);
      border: 2px solid rgba(22, 26, 30, 0.22);
      border-radius: 10px;
      box-shadow: 0 8px 24px rgba(22, 26, 30, 0.09);
      opacity: 0;
      visibility: hidden;
    }}
    .cap-word {{
      display: inline-block;
      font-family: "Inter Tight", sans-serif;
      font-weight: 800;
      font-size: 60px;
      line-height: 1.08;
      letter-spacing: -0.02em;
      color: #20252B;
      opacity: 0.68;
      transform-origin: 50% 65%;
    }}
  </style>

  <div id="cap-root" data-composition-id="captions" data-start="0" data-duration="{dur}" data-width="1080" data-height="1920">
    <div class="cap-stage" id="cap-stage"></div>
  </div>

  <script src="assets/gsap.min.js"></script>
  <script>
    (function () {{
      const PAGES = {json_blob};
      const stage = document.getElementById("cap-stage");
      const tl = gsap.timeline({{ paused: true }});

      PAGES.forEach((pg, pi) => {{
        const pageEl = document.createElement("div");
        pageEl.className = "cap-page";
        pageEl.id = pg.id;
        const wordEls = pg.words.map((wd, wi) => {{
          const span = document.createElement("span");
          span.className = "cap-word";
          span.textContent = wd.w;
          pageEl.appendChild(span);
          return span;
        }});
        stage.appendChild(pageEl);

        // Hard crisp ink-stamp entrance for the page
        tl.set(pageEl, {{ autoAlpha: 1 }}, pg.start);
        tl.fromTo(
          pageEl,
          {{ y: 14, scale: 0.97 }},
          {{ y: 0, scale: 1, duration: 0.14, ease: "power3.out" }},
          pg.start
        );

        // Per-word highlight timed exactly to ElevenLabs word timestamps
        pg.words.forEach((wd, wi) => {{
          const el = wordEls[wi];
          tl.set(el, {{ color: pg.color, opacity: 1 }}, wd.s);
          tl.fromTo(
            el,
            {{ scale: 0.90 }},
            {{ scale: 1.06, duration: 0.08, ease: "power2.out" }},
            wd.s
          );
          tl.to(el, {{ scale: 1.0, duration: 0.11, ease: "power2.out" }}, wd.s + 0.08);
          // After word ends, keep it crisp dark ink so the sentence remains readable
          if (wi < pg.words.length - 1) {{
            tl.set(el, {{ color: "#161A1E", opacity: 0.92 }}, wd.e + 0.02);
          }}
        }});

        tl.set(pageEl, {{ autoAlpha: 0 }}, pg.end);
      }});

      tl.to({{}}, {{ duration: {dur} }}, 0);
      window.__timelines = window.__timelines || {{}};
      window.__timelines["captions"] = tl;
    }})();
  </script>
</template>
"""

(ROOT / 'compositions' / 'captions.html').write_text(out, encoding='utf-8')
print(f'✓ compositions/captions.html · {len(page_data)} páginas · {len(words)} palabras · {dur} s')
