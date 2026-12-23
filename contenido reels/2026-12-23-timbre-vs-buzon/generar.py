"""Escribe index.html y compositions/. Ejecutar desde la carpeta del proyecto: python generar.py"""
import base64, pathlib, json
DUR = 58.2
ACTS = [('calle', 0, 5.6), ('oficina', 5.6, 16.45), ('ventanilla', 16.45, 24.27), ('trampa', 24.27, 35.34), ('timbre', 35.34, 42.92), ('cascada', 42.92, 50.58), ('cierre', 50.58, DUR)]
FONT = "@font-face { font-family: 'Lilita'; src: url('assets/fonts/lilita-one-latin-400-normal.woff2') format('woff2'); font-weight: 400; font-display: block; }"
pathlib.Path('assets/logo.js').write_text('window.BETO_LOGO = "data:image/png;base64,' + base64.b64encode(pathlib.Path('assets/marca/isotipo-oscuro.png').read_bytes()).decode() + '";', encoding='utf-8')
for n, a, b in ACTS:
    pathlib.Path(f'compositions/{n}.html').write_text(f'''<template>
  <style>
    {FONT}
    #{n}-root {{ position: relative; width: 100%; height: 100%; overflow: hidden; background: #1B2430; font-family: 'Lilita', sans-serif; }}
    #{n}-c {{ position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }}
  </style>
  <div id="{n}-root" data-composition-id="{n}" data-width="1080" data-height="1920">
    <canvas id="{n}-c" width="1080" height="1920"></canvas>
  </div>
  <script src="assets/gsap.min.js"></script>
  <script src="assets/logo.js"></script>
  <script src="assets/beto.js"></script>
  <script src="assets/planos.js"></script>
  <script>window.BETO_MOUNT('{n}', {a}, {b});</script>
</template>
''', encoding='utf-8')
pathlib.Path('compositions/captions.html').write_text('''<template>
  <style>
    @font-face { font-family: 'Nunito'; src: url('assets/fonts/nunito-latin-900-normal.woff2') format('woff2'); font-weight: 900; font-display: block; }
    #captions-root { position: relative; width: 100%; height: 100%; background: transparent; pointer-events: none; }
    #captions-stage { position: absolute; left: 90px; top: 1395px; width: 870px; height: 150px; }
    #captions-stage .cp { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: 0; }
    #captions-stage .pill { display: flex; gap: 17px; padding: 14px 38px 18px; background: #1B2430; border-radius: 999px; white-space: nowrap; font: 900 64px/1.15 'Nunito', sans-serif; color: #FFF6E4; }
    #captions-stage .pill span { display: block; }
  </style>
  <div id="captions-root" data-composition-id="captions" data-width="1080" data-height="1920"><div id="captions-stage"></div></div>
  <script src="assets/gsap.min.js"></script>
  <script src="assets/voz/timeline.js"></script>
  <script>
    (function () {
      const stage = document.getElementById('captions-stage'), tl = gsap.timeline({ paused: true }), pages = [];
      // cada frase se reparte en páginas parejas de hasta 23 letras: sin palabras huérfanas
      const size = (ws) => ws.reduce((n, w) => n + w.w.length + 1, -1);
      const split = (ws) => { if (size(ws) <= 23) return [ws]; let best = null; for (let i = 1; i < ws.length; i++) { const r = split(ws.slice(i)), a = ws.slice(0, i); if (size(a) > 23) break; const all = [a, ...r], m = Math.max(...all.map(size)), c = all.length * 1000 + m; if (!best || c < best.c) best = { c, all }; } return best.all; };
      let cur = [];
      window.TIMELINE.palabras.forEach((w) => { cur.push(w); if (/[.?!:,]$/.test(w.w)) { pages.push(...split(cur)); cur = []; } });
      if (cur.length) pages.push(...split(cur));
      pages.forEach((pg, i) => {
        const a = Math.max(0, pg[0].s - 0.05), next = pages[i + 1], b = next ? Math.max(a + 0.1, Math.min(next[0].s - 0.05, pg[pg.length - 1].e + 0.45)) : DUR;
        const el = document.createElement('div'), pill = document.createElement('div'); el.className = 'cp'; pill.className = 'pill'; el.appendChild(pill); stage.appendChild(el);
        tl.set(el, { opacity: 1 }, a); if (next) tl.set(el, { opacity: 0 }, b);
        tl.fromTo(pill, { scale: 0.84, rotation: i % 2 ? 1.6 : -1.6 }, { scale: 1, rotation: 0, duration: 0.18, ease: 'back.out(2.2)' }, a);
        pg.forEach((w) => { const s = document.createElement('span'); s.textContent = w.w.replace(/[.,:]$/, ''); pill.appendChild(s); tl.set(s, { color: '#FFC555' }, w.s); tl.set(s, { color: '#FFF6E4' }, w.e + 0.02); });
      });
      window.__timelines = window.__timelines || {}; window.__timelines['captions'] = tl;
    })();
  </script>
</template>
'''.replace('DUR', str(DUR)), encoding='utf-8')
host = lambda i, s, d, kind, tr, z: f'      <div id="el-{i}" class="clip" data-composition-id="{i}" data-composition-src="compositions/{i}.html" data-track-kind="{kind}" data-track-index="{tr}" data-start="{s}" data-duration="{round(d, 3)}" data-width="1080" data-height="1920" style="z-index:{z}"></div>\n'
pathlib.Path('index.html').write_text(f'''<!doctype html>
<html lang="es" data-resolution="portrait">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=1080, height=1920" />
  <title>El timbre y el buzón: qué es una API y un webhook</title>
  <script src="assets/gsap.min.js"></script>
  <style>
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    html, body {{ width: 1080px; height: 1920px; overflow: hidden; background: #1B2430; }}
    #root {{ position: relative; width: 100%; height: 100%; overflow: hidden; background: #1B2430; }}
    .clip {{ position: absolute; inset: 0; }}
  </style>
</head>
<body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="1080" data-height="1920" data-fps="60">
''' + ''.join(host(n, a, b - a, 'graphics', 0, 10) for n, a, b in ACTS) + f'''      <img id="el-papel" class="clip" src="assets/papel.jpg" alt="" data-track-kind="graphics" data-track-index="1" data-start="0" data-duration="{DUR}" data-layout-ignore="true" style="z-index:30;width:100%;height:100%;mix-blend-mode:multiply;pointer-events:none" />
''' + host('captions', 0, DUR, 'captions', 2, 50) + f'''      <audio id="audio-principal" src="assets/voz/mezcla.wav" data-start="0" data-duration="{DUR}" data-volume="1" data-track-index="3"></audio>
    </div>
  <script>
    (function () {{ const tl = gsap.timeline({{ paused: true }}); tl.to({{}}, {{ duration: {DUR} }}, 0); window.__timelines = window.__timelines || {{}}; window.__timelines['main'] = tl; }})();
  </script>
</body>
</html>
''', encoding='utf-8')
