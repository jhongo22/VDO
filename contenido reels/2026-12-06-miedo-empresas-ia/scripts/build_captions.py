import json
import pathlib

proj = pathlib.Path(__file__).resolve().parent.parent
groups = json.loads((proj / "captions.json").read_text(encoding="utf-8"))
timing = json.loads((proj / "voice_timing.json").read_text(encoding="utf-8"))
total_dur = float(timing["suggested_duration"])
end_tick = round(total_dur - 0.01, 2)

divs = []
for g in groups:
    spans = " ".join(
        f'<span id="{g["id"]}-w-{i}" class="cw">{w["text"]}</span>'
        for i, w in enumerate(g["words"])
    )
    divs.append(f'    <div id="{g["id"]}" class="cap-group"><div class="cap-pill">{spans}</div></div>')

groups_json = json.dumps(groups, ensure_ascii=False)

html = f"""<template>
  <style>
    #root {{
      position: relative;
      width: 1080px;
      height: 1920px;
      overflow: hidden;
      pointer-events: none;
      font-family: "Nunito", sans-serif;
    }}
    .cap-group {{
      position: absolute;
      left: 72px;
      top: 1128px;
      width: 716px;
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
      overflow: visible;
      opacity: 0;
      visibility: hidden;
    }}
    .cap-pill {{
      display: inline-flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px 16px;
      background: rgba(13, 18, 40, 0.90);
      border: 3px solid rgba(232, 164, 76, 0.78);
      border-radius: 20px;
      padding: 14px 26px;
      box-shadow: 0 10px 24px rgba(13, 18, 40, 0.45);
      max-width: 710px;
      overflow: visible;
    }}
    .cw {{
      display: inline-block;
      font-family: "Nunito", sans-serif;
      font-size: 52px;
      font-weight: 800;
      line-height: 1.14;
      color: #FFF6E8;
      letter-spacing: 0.1px;
    }}
  </style>

  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920" data-duration="{total_dur}">
{chr(10).join(divs)}
  </div>

  <script>
    (() => {{
      window.__timelines = window.__timelines || {{}};
      const root = document.querySelector('[data-composition-id="captions"]');
      const tl = gsap.timeline({{ paused: true }});
      const GROUPS = {groups_json};

      GROUPS.forEach((g) => {{
        const el = root.querySelector('#' + g.id);
        const wordsEl = el.querySelectorAll('.cw');
        if (window.__hyperframes && typeof window.__hyperframes.fitTextFontSize === 'function') {{
          const fit = window.__hyperframes.fitTextFontSize(g.text, {{
            fontFamily: 'Nunito',
            fontWeight: 800,
            maxWidth: 700,
            baseFontSize: 54,
            minFontSize: 44,
          }});
          if (fit && fit.fontSize) {{
            wordsEl.forEach((w) => {{ w.style.fontSize = fit.fontSize + 'px'; }});
          }}
        }}
        gsap.set(el, {{ opacity: 0, visibility: 'hidden', y: 10 }});
        tl.set(el, {{ visibility: 'visible' }}, g.start);
        tl.fromTo(el, {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' }}, g.start);
        const fadeOutAt = Math.max(g.start + 0.08, g.end - 0.08);
        tl.to(el, {{ opacity: 0, y: -4, duration: 0.08, ease: 'power2.in' }}, fadeOutAt);
        tl.set(el, {{ opacity: 0, visibility: 'hidden' }}, g.end);

        g.words.forEach((w, wi) => {{
          const wel = root.querySelector('#' + g.id + '-w-' + wi);
          tl.set(wel, {{ color: '#FFF6E8', scale: 1 }}, g.start);
          tl.to(wel, {{ color: '#FFB86B', scale: 1.04, duration: 0.05, ease: 'power2.out', immediateRender: false }}, w.start);
          tl.to(wel, {{ color: '#FFF6E8', scale: 1.0, duration: 0.06, ease: 'power2.out', immediateRender: false }}, Math.max(w.start + 0.05, w.end));
        }});
      }});

      tl.to({{}}, {{ duration: 0.01 }}, {end_tick});
      window.__timelines['captions'] = tl;
    }})();
  </script>
</template>
"""

(proj / "compositions" / "captions.html").write_text(html, encoding="utf-8")
print("Wrote captions.html with", len(groups), "groups")
