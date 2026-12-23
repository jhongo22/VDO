import sys
HEAD='''<template>
  <style>
    @font-face { font-family: 'AlfaSlab'; src: url('assets/fonts/alfa-slab-one-latin-400-normal.woff2') format('woff2'); font-weight: 400; font-display: block; }
    @font-face { font-family: 'PlexMono'; src: url('assets/fonts/ibm-plex-mono-latin-700-normal.woff2') format('woff2'); font-weight: 700; font-display: block; }
    @font-face { font-family: 'InterTight'; src: url('assets/fonts/inter-tight-latin-800-normal.woff2') format('woff2'); font-weight: 800; font-display: block; }
    #NAME-root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #F0E3C6; }
    #NAME-bg, #NAME-stage { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
    #NAME-stage .dz-shot { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; overflow: hidden; }
    #NAME-stage svg { display: block; overflow: visible; }
  </style>
  <div id="NAME-root" data-composition-id="NAME" data-width="1080" data-height="1920">
    <canvas id="NAME-bg" width="1080" height="1920"></canvas>
    <div id="NAME-stage"></div>
  </div>
  <script src="assets/gsap.min.js"></script>
  <script src="assets/motion-kit.js"></script>
  <script src="assets/fx-kit.js"></script>
  <script src="assets/dossier.js"></script>
  <script>
    (function () {
      const { C, S, slab, mono, sans, at, shop, bot, hand, lens, stamp, fridge, rays, act, F } = DZ;
BODY
      K.done();
    })();
  </script>
</template>
'''
A={}
A['act1']=r'''
      const lineup = (p, head1, head2) => {
        let l = ''; for (let i = 0; i < 9; i++) l += `<path d="M-200 ${1300 - i * 96} H1280" stroke="${C.ink}" stroke-width="${i % 2 ? 3 : 7}" opacity="${i % 2 ? .35 : .6}"/>`;
        return l + `<rect x="-300" y="1300" width="1700" height="900" fill="${C.ink}"/>`
          
          + at(p + 'tallw', 318, 1300, shop(p + 'tall', 400, 600, C.blue, 'TU NEGOCIO', { fs: 52 }), { filter: 'boil' })
          + at(p + 'smallw', 790, 1300, shop(p + 'small', 290, 400, C.green, 'EL VECINO', { fs: 44, n: 5 }), { filter: 'boil' });
      };
      const K = act('act1', 0, Object.assign([
        { id: 'a1', at: 0, bg: { base: C.paper, dots: [{ col: C.sky, f: F.halo(320, 900, 380, .9, 20), angle: .5 }, { col: C.red, f: F.edge(.7), angle: .2, op: .55 }] },
          svg: lineup('a1', '¿Por qué la IA', 'recomienda al otro?')
            + at('a1t20', 318, 1235, `<rect x="-150" y="-62" width="300" height="104" rx="14" fill="${C.yellow}" ${S}/><text y="18" font-family="AlfaSlab" font-size="54" text-anchor="middle" fill="${C.ink}">20 AÑOS</text>`)
            + at('a1t3', 790, 850, `<rect x="-130" y="-62" width="260" height="104" rx="14" fill="${C.yellow}" ${S}/><text y="18" font-family="AlfaSlab" font-size="54" text-anchor="middle" fill="${C.ink}">3 AÑOS</text>`)
            + at('a1handw', 790, 840, hand('a1hand')) + stamp('a1st', 745, 1245, 520, ['RECOMENDADO'], { fs: 56, r: -7 })
            + `<rect x="90" y="140" width="860" height="262" fill="${C.white}" ${S}/>` + slab(520, 254, 98, '¿Por qué la IA', { id: 'a1h1' }) + slab(520, 356, 72, 'recomienda al otro?', { id: 'a1h2' }) },
        { id: 'a3', at: 6.38, bg: { base: C.yellow, dots: [{ col: C.red, f: F.edge(1.1), angle: .3 }] },
          svg: at('a3rays', 540, 800, rays(0, 0, 14, 1500, C.white, .75)) + `<rect x="-100" y="1290" width="1300" height="800" fill="${C.ink}"/>`
            + at('a3shopw', 540, 1300, shop('a3shop', 540, 800, C.blue, 'TU NEGOCIO', { fs: 72 }), { filter: 'boil' })
            + at('a3dip', 240, 330, `<rect x="-140" y="-105" width="280" height="210" fill="${C.white}" ${S}/><text y="-32" font-family="InterTight" font-weight="800" font-size="40" text-anchor="middle" fill="${C.ink}">DESDE</text><text y="48" font-family="AlfaSlab" font-size="84" text-anchor="middle" fill="${C.red}">2006</text>`, { r: -10 })
            + at('a3cup', 830, 300, `<path d="M-80 -90 H80 V-20 Q80 60 0 66 Q-80 60 -80 -20 Z" fill="${C.green}" ${S}/><path d="M-80 -66 h-46 q-6 74 58 82 M80 -66 h46 q6 74 -58 82 M0 66 v50" fill="none" ${S}/><rect x="-66" y="112" width="132" height="34" fill="${C.ink}"/><text y="14" font-family="AlfaSlab" font-size="80" text-anchor="middle" fill="${C.white}">1</text>`, { r: 9 })
            + at('a3med', 540, 1190, `<path d="M-50 -150 L-16 -40 M50 -150 L16 -40" stroke="${C.red}" stroke-width="34"/><circle r="70" fill="${C.white}" ${S}/><path d="M0 -44 L13 -14 L46 -12 L20 10 L29 42 L0 24 L-29 42 L-20 10 L-46 -12 L-13 -14 Z" fill="${C.red}"/>`) },
        { id: 'a4', at: 7.8, bg: { base: C.ink, dots: [{ col: C.blue, f: F.halo(540, 480, 420, 1, -30), angle: .5, op: .8 }, { col: C.red, f: F.edge(.8), angle: .2 }] },
          svg: at('a4botw', 520, 500, bot('a4bot', { body: false }), { s: 1.25, filter: 'boil' })
            + at('a4card', 520, 1080, `<rect x="-400" y="-215" width="800" height="430" fill="${C.white}" ${S}/>` + sans(-350, -118, 66, 'TU NEGOCIO') + sans(-350, -22, 60, '20 años de experiencia') + sans(-350, 70, 60, 'Garantía por escrito') + sans(-350, 162, 60, 'Los mejores del barrio'), { r: -2 })
            + `<g transform="translate(520 1080) rotate(-2)">` + [[-366, -180, 480], [-366, -82, 732], [-366, 10, 660], [-366, 102, 732]].map((b, i) => `<rect id="a4b${i}" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="74" fill="${C.ink}"/>`).join('') + '</g>' },
        { id: 'a5', at: 10.55, bg: { base: C.sky, dots: [{ col: C.white, f: F.glow(540, 700, 800, 1), angle: .4 }, { col: C.blue, f: F.bottom(1), angle: .1 }] },
          svg: at('a5rays', 540, 900, rays(0, 0, 11, 1500, C.white, .35)) + at('a5pud', 540, 1262, `<path d="M-430 0 Q-380 -70 -190 -46 Q0 -90 210 -48 Q420 -74 440 6 Q380 78 60 62 Q-330 84 -430 0 Z" fill="${C.blue}" ${S}/>`)
            + at('a5fr', 540, 1260, fridge('a5frin', false), { s: 1.55, filter: 'boil' })
            + ['M250 520 q-70 -60 0 -120 q70 -60 0 -120', 'M840 560 q-70 -60 0 -120 q70 -60 0 -120', 'M540 400 q-60 -50 0 -100 q60 -50 0 -100'].map((d, i) => `<path id="a5s${i}" d="${d}" fill="none" stroke="${C.red}" stroke-width="26" stroke-linecap="round"/>`).join('') },
        { id: 'a6', at: 12.1, bg: { base: C.red, dots: [{ col: C.ink, f: F.edge(1.2), angle: .4 }, { col: C.yellow, f: F.glow(540, 640, 760, .9), angle: .15 }] },
          svg: at('a6bub', 520, 640, `<path d="M-400 -420 H400 Q440 -420 440 -380 V330 Q440 370 400 370 H-120 L-250 520 L-240 370 H-400 Q-440 370 -440 330 V-380 Q-440 -420 -400 -420 Z" fill="${C.white}" ${S}/>`)
            + slab(120, 420, 150, '¿Quién', { a: 'start', id: 'a6w0' }) + slab(120, 580, 150, 'repara', { a: 'start', id: 'a6w1' }) + slab(120, 740, 150, 'neveras', { a: 'start', id: 'a6w2' }) + slab(120, 890, 106, 'en Medellín?', { a: 'start', id: 'a6w3', shadow: C.yellow })
            + at('a6fr', 770, 1345, fridge('a6frin', false), { s: .58, r: 7, filter: 'boil' }) }
      ], { end: 14.75 }));
      const { tl, L } = K;
      // 1-2 · rueda de reconocimiento
      K.cam('a1', 0, { scale: 1.16 }, { scale: 1 }, .55, 'expo.out');
      tl.fromTo('#a1hand', { x: -150, y: -30 }, { x: 0, y: -90, duration: .62, ease: 'power2.inOut' }, 0);
      tl.to('#a1hand', { x: -455, y: -190, duration: .55, ease: 'power2.inOut' }, .72);
      K.look('a1tall', 0.1, 14, -6); K.look('a1small', 0.1, -8, -10); K.look('a1small', .8, -14, -8);
      K.hop('#a1tallw', .5, 46); K.pop('#a1t20', .55, { b: 2.4 }); K.shake('a1', .86, 12);
      tl.to('#a1hand', { x: -455, y: -152, duration: .25, ease: 'sine.inOut' }, 1.4); tl.to('#a1hand', { y: -190, duration: .3, ease: 'sine.inOut' }, 1.65);
      K.camTo('a1', 1.3, { scale: 1.05, x: 30 }, 1.25, 'sine.inOut');
      tl.to('#a1hand', { x: 0, y: -150, duration: .42, ease: MotionKit.curve('kit.whip') }, 2.55);
      K.camTo('a1', 2.6, { scale: 1.36, x: -290, y: -190 }, .5);
      K.look('a1tall', 2.8, 18, 0); K.look('a1small', 3.0, 0, -14);
      tl.to('#a1hand', { y: 28, duration: .22, ease: 'power3.in' }, 3.6); K.squash('#a1smallw', 3.8, .82); K.slam('a1', '#a1st', 3.86, 30);
      tl.to('#a1hand', { y: -900, duration: .5, ease: 'power2.in' }, 4.15);
      K.face('a1tall', 4.45, 'sad'); K.hop('#a1smallw', 4.5, 50); K.hop('#a1smallw', 5.0, 34, .3);
      K.pop('#a1t3', 5.36, { b: 2.6 });
      K.camTo('a1', 5.3, { scale: 1.02, x: 0, y: 0 }, .5); K.look('a1tall', 5.6, 4, 12);
      // 3 · trofeos
      tl.fromTo('#a3rays', { rotation: 0, transformOrigin: '50% 50%' }, { rotation: 22, duration: 1.5, ease: 'none' }, 6.38);
      K.rise('#a3shopw', 6.38, { y: 260 }, { d: .32 }); K.rise('#a3dip', 6.6, { y: -700, r: -40 }, { d: .34 }); K.rise('#a3cup', 6.86, { y: -700, r: 40 }, { d: .34 }); K.pop('#a3med', 7.1); K.shake('a3', 6.92, 14); K.squash('#a3shopw', 7.12, .93);
      K.cam('a3', 6.38, {}, { scale: 1.08 }, 1.42);
      // 4 · censura
      K.cam('a4', 7.8, { scale: 1.12 }, { scale: 1 }, .4, 'expo.out'); K.rise('#a4card', 7.8, { y: 700, r: 8 }, { d: .36 });
      K.look('a4bot', 8.0, -14, 22); K.look('a4bot', 8.5, 16, 22, .3); K.look('a4bot', 9.0, -16, 24, .3); K.look('a4bot', 9.6, 0, 6);
      [8.32, 8.72, 9.18, 9.5].forEach((t, i) => { K.wipe('#a4b' + i, t, .16); K.shake('a4', t + .1, 12); });
      tl.to('#a4botw', { rotation: -7, duration: .3, transformOrigin: '50% 50%', ease: 'back.out(2)' }, 9.65);
      K.camTo('a4', 9.5, { scale: 1.1, y: 60 }, 1.0, 'sine.inOut');
      // 5 · nevera
      tl.fromTo('#a5rays', { rotation: 0, transformOrigin: '50% 50%' }, { rotation: -16, duration: 1.6, ease: 'none' }, 10.55);
      K.rise('#a5fr', 10.55, { y: -500 }, { d: .3, e: 'power3.in' }); K.shake('a5', 10.86, 26); K.squash('#a5fr', 10.85, .84); K.pop('#a5pud', 10.84, { d: .6, b: 1.2 });
      for (let i = 0; i < 7; i++) tl.to('#a5frin', { rotation: i % 2 ? 2.4 : -2.4, duration: .1, transformOrigin: '50% 100%' }, 11.25 + i * .11);
      [0, 1, 2].forEach((i) => tl.fromTo('#a5s' + i, { y: 90, opacity: 0 }, { y: -40, opacity: 1, duration: .5 + i * .1, ease: 'power2.out' }, 10.95 + i * .17));
      // 6 · pregunta
      K.pop('#a6bub', 12.1, { from: .4, d: .3 }); [12.14, 12.5, 12.9, 13.42].forEach((t, i) => { K.pop('#a6w' + i, t, { o: '0% 100%', d: .26, y: 40 }); });
      K.shake('a6', 13.44, 18); K.rise('#a6fr', 12.3, { y: 600 }, { d: .5 }); K.hop('#a6fr', 13.45, 50);
      K.cam('a6', 12.1, {}, { scale: 1.06 }, 2.65);
'''
A['act2']=r'''
      const pageA = (p) => `<rect x="-400" y="-520" width="800" height="1010" fill="${C.white}" ${S}/><rect x="-400" y="-520" width="800" height="70" fill="${C.blue}" ${S}/><circle cx="-355" cy="-485" r="13" fill="${C.white}"/><circle cx="-315" cy="-485" r="13" fill="${C.white}"/>
        <rect x="-350" y="-410" width="700" height="560" fill="${C.sky}" ${S}/><g transform="translate(150 146) scale(.62)">${shop(p + 'ph', 480, 720, C.blue, 'TU NEGOCIO', { fs: 62 })}</g><rect x="-346" y="-406" width="692" height="552" fill="url(#dz-dot-soft)"/>
        <g transform="rotate(-6 -160 -140)">${slab(-320, -270, 62, 'Neveras', { a: 'start', fill: C.white, shadow: C.ink })}${slab(-320, -190, 62, 'Lavadoras', { a: 'start', fill: C.white, shadow: C.ink })}${slab(-320, -118, 50, 'Desde 2006', { a: 'start', fill: C.yellow, shadow: C.ink })}</g>
        ${slab(0, 290, 58, 'Calidad y compromiso', { shadow: null })}<rect x="-250" y="340" width="500" height="90" rx="45" fill="${C.red}" ${S}/>`;
      const inks = [C.blue, C.green, C.red, C.ink];
      const poster = (x, y, i) => `<g transform="translate(${x} ${y})"><rect x="-410" y="-560" width="820" height="1120" fill="${C.white}" ${S}/><rect x="-360" y="-510" width="720" height="560" fill="${inks[i % 4]}"/><rect x="-360" y="-510" width="720" height="560" fill="url(#dz-dot-soft)"/><path d="M-120 -230 l80 90 l170 -190" fill="none" stroke="${C.white}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/>`;
      let wall = ''; let n = 0;
      for (let r = -2; r <= 4; r++) for (let c = -2; c <= 2; c++) { n++; if (r || c) wall += poster(520 + c * 900, 760 + r * 1210, n) + `<text y="210" font-family="AlfaSlab" font-size="142" text-anchor="middle" fill="${C.ink}" data-layout-ignore="true">Calidad y</text><text y="370" font-family="AlfaSlab" font-size="118" text-anchor="middle" fill="${C.ink}" data-layout-ignore="true">compromiso</text></g>`; }
      const mark = (id, x, y, w, h) => `<rect id="${id}" x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.yellow}"/>`;
      const fact = (id, title, big, art, o = {}) => `${art}<rect x="90" y="1010" width="870" height="270" fill="${C.white}" ${S}/>${mark(id + 'm', 118, 1130, o.mw || 810, 112)}${sans(130, 1090, 54, title, { fill: C.ink })}<g transform="translate(0 0)">${slab(130, 1222, o.fs || 88, big, { a: 'start', shadow: null })}</g>`;
      const pin = (id, x, y, col) => at(id, x, y, `<path d="M0 0 C-90 -110 -84 -210 0 -214 C84 -210 90 -110 0 0 Z" fill="${col}" ${S}/><circle cy="-130" r="30" fill="${C.white}" ${S}/>`);
      const K = act('act2', 14.75, Object.assign([
        { id: 'b1', at: 14.75, bg: { base: C.paper, dots: [{ col: C.sky, f: F.top(1), angle: .5 }, { col: C.blue, f: F.edge(.8), angle: .2, op: .8 }] },
          svg: at('b1pg', 520, 790, pageA('b1a'))
            + `<clipPath id="b1clip"><circle id="b1cc" cx="1400" cy="1500" r="205"/></clipPath><g clip-path="url(#b1clip)" data-layout-ignore="true"><rect width="1080" height="1920" fill="${C.ink}"/><rect x="170" y="380" width="700" height="560" fill="none" stroke="${C.yellow}" stroke-width="6" stroke-dasharray="22 16"/>${mono(425, 600, 66, 'foto.jpg', { a: 'middle', fill: C.yellow })}${mono(425, 672, 46, 'sin texto', { a: 'middle', fill: C.white })}${mono(520, 1080, 40, 'Calidad y compromiso', { a: 'middle', fill: C.yellow })}</g>`
            + `<g id="b1lw">${lens('b1lens', 205)}</g>` },
        { id: 'b2', at: 18.2, bg: { base: C.sky, dots: [{ col: C.blue, f: F.diag(1), angle: .5, step: 44 }] },
          svg: `<g id="b2photo">${at('b2shop', 620, 1330, shop('b2sh', 560, 570, C.blue, 'TU NEGOCIO', { fs: 74 }))}<rect x="-100" y="-100" width="1300" height="2200" fill="url(#dz-dot-soft)"/></g>`
            + `<g transform="rotate(-6 400 500)">` + slab(110, 380, 142, 'Neveras', { a: 'start', id: 'b2w0', fill: C.white, shadow: C.ink, off: 11 }) + slab(110, 540, 142, 'Lavadoras', { a: 'start', id: 'b2w1', fill: C.white, shadow: C.ink, off: 11 }) + slab(110, 700, 142, '20 años', { a: 'start', id: 'b2w2', fill: C.yellow, shadow: C.ink, off: 11 }) + `</g>`
            + `<g id="b2m" opacity="0"><rect x="-200" y="-200" width="1500" height="2400" fill="${C.ink}"/><rect x="110" y="240" width="830" height="1000" fill="none" stroke="${C.yellow}" stroke-width="9" stroke-dasharray="34 24"/><path d="M280 830 L450 610 L560 740 L650 640 L790 830 Z" fill="none" stroke="${C.yellow}" stroke-width="12" stroke-linejoin="round"/><circle cx="690" cy="500" r="52" fill="none" stroke="${C.yellow}" stroke-width="12"/>${mono(525, 980, 96, 'foto.jpg', { a: 'middle', fill: C.yellow })}${mono(525, 1090, 62, '0 palabras', { a: 'middle', fill: C.white })}</g><rect id="b2fl" x="-200" y="-200" width="1500" height="2400" fill="${C.white}" opacity="0"/>` },
        { id: 'b3', at: 21.2, bg: { base: C.paper, dots: [{ col: C.green, f: F.diag(.9), angle: .3 }] },
          svg: wall + poster(520, 760, 0) + `</g>` + slab(520, 970, 142, 'Calidad y', { id: 'b3w0', shadow: null }) + slab(520, 1130, 118, 'compromiso', { id: 'b3w1', shadow: null }) },
        { id: 'b4', at: 24.83, bg: { base: C.sky, dots: [{ col: C.blue, f: F.edge(1.2), angle: .4 }, { col: C.white, f: F.glow(540, 500, 600, 1), angle: .15 }] },
          svg: at('b4botw', 520, 480, bot('b4bot'), { s: 1.1, filter: 'boil' }) + at('b4card', 520, 1060, `<rect x="-410" y="-230" width="820" height="470" fill="${C.white}" ${S}/>${mono(-360, -150, 46, 'Respuesta:')}<path d="M-360 -70 H360 M-360 20 H360 M-360 110 H360 M-360 190 H200" stroke="${C.ink}" stroke-width="5" opacity=".3" stroke-dasharray="4 18" stroke-linecap="round"/>`, { r: 2 })
            + stamp('b4st', 520, 1080, 760, ['NADA', 'QUE CITAR'], { fs: 128, r: -8 }) },
        { id: 'b5', at: 27.3, bg: { base: C.green, dots: [{ col: C.ink, f: F.edge(1.1), angle: .4 }, { col: C.yellow, f: F.glow(560, 700, 800, .7), angle: .1 }] },
          svg: at('b5pg', 520, 790, `<rect x="-400" y="-520" width="800" height="1010" fill="${C.white}" ${S}/><rect x="-400" y="-520" width="800" height="70" fill="${C.green}" ${S}/><circle cx="-355" cy="-485" r="13" fill="${C.white}"/><circle cx="-315" cy="-485" r="13" fill="${C.white}"/>
            ${slab(-350, -330, 96, 'El Vecino', { a: 'start', shadow: null })}` + ['Reparo neveras', 'Laureles y Belén', 'Revisión: $60.000', 'Listo en 24 horas'].map((t, i) => `<rect id="b5m${i}" x="-362" y="${-245 + i * 165}" width="${[590, 620, 670, 660][i]}" height="100" fill="${C.yellow}"/>` + sans(-350, -170 + i * 165, 76, t)).join('')) + `<g id="b5lw">${lens('b5lens', 190)}</g>` },
        { id: 'b6', at: 29.05, bg: { base: C.sky, dots: [{ col: C.white, f: F.halo(540, 620, 300, 1, 150), angle: .4 }] },
          svg: fact('b6', 'QUÉ REPARA', 'Neveras', at('b6a', 480, 960, fridge('b6f', true), { s: 1.3, filter: 'boil' }) + at('b6t', 800, 520, `<path d="M-40 -170 a78 78 0 1 0 80 0 v74 l-40 26 l-40 -26 z" fill="${C.red}" ${S}/><rect x="-32" y="-22" width="64" height="300" rx="30" fill="${C.red}" ${S}/>`, { r: 28 }), { mw: 470, fs: 100 }) },
        { id: 'b7', at: 29.72, bg: { base: C.yellow, dots: [{ col: C.red, f: F.edge(1), angle: .4 }] },
          svg: fact('b7', 'EN QUÉ BARRIOS', 'Laureles y Belén', at('b7a', 520, 600, `<rect x="-420" y="-360" width="840" height="720" fill="${C.white}" ${S}/><path d="M-420 -120 H420 M-420 170 H420 M-150 -360 V360 M190 -360 V360" stroke="${C.sky}" stroke-width="44"/><path d="M-420 330 Q-120 40 60 60 T420 -300" fill="none" stroke="${C.blue}" stroke-width="54"/><path d="M-420 -360 h840 v720 h-840 Z" fill="none" ${S}/>`, { r: -3 }) + pin('b7p0', 330, 640, C.red) + pin('b7p1', 700, 800, C.green), { fs: 82, mw: 800 }) },
        { id: 'b8', at: 30.55, bg: { base: C.red, dots: [{ col: C.ink, f: F.edge(1.2), angle: .4 }] },
          svg: fact('b8', 'CUÁNTO COBRA', '$60.000', at('b8a', 520, 250, `<path d="M0 -300 V60" stroke="${C.ink}" stroke-width="12"/><path d="M-250 130 L0 -20 L250 130 V640 H-250 Z" fill="${C.yellow}" ${S}/><path d="M120 60 L244 134 V636 H120 Z" fill="url(#dz-dot-ink)" opacity=".25"/><circle cy="90" r="32" fill="${C.red}" ${S}/><text y="480" font-family="AlfaSlab" font-size="330" text-anchor="middle" fill="${C.ink}">$</text>`), { mw: 480, fs: 100 }) },
        { id: 'b9', at: 31.36, bg: { base: C.blue, dots: [{ col: C.ink, f: F.edge(1.2), angle: .4 }, { col: C.sky, f: F.halo(520, 590, 360, .8, 60), angle: .1 }] },
          svg: fact('b9', 'CUÁNTO TARDA', '24 horas', at('b9a', 520, 590, `<circle r="330" fill="${C.white}" ${S}/><circle r="280" fill="url(#dz-dot-soft)"/><path d="M0 -290 v46 M0 290 v-46 M-290 0 h46 M290 0 h-46" stroke="${C.ink}" stroke-width="20"/><g id="b9h1"><path d="M0 0 V-160" stroke="${C.ink}" stroke-width="32" stroke-linecap="round"/></g><g id="b9h2"><path d="M0 0 V-232" stroke="${C.red}" stroke-width="20" stroke-linecap="round"/></g><circle r="24" fill="${C.ink}"/>`), { mw: 540, fs: 100 }) },
        { id: 'b10', at: 32.5, bg: { base: C.paper, dots: [{ col: C.yellow, f: F.halo(700, 900, 260, 1.1, 160), angle: .4 }, { col: C.green, f: F.edge(.9), angle: .1 }] },
          svg: `<rect x="-100" y="1300" width="1300" height="800" fill="${C.ink}"/>` + at('b10botw', 285, 860, bot('b10bot'), { s: .84, filter: 'boil' })
            + at('b10bub', 520, 350, `<path d="M-420 -190 H420 V170 H-130 L-230 280 L-230 170 H-420 Z" fill="${C.white}" ${S}/>${sans(-370, -72, 72, 'Te recomiendo a')}<rect id="b10m" x="-384" y="-28" width="640" height="150" fill="${C.yellow}"/>${slab(-370, 92, 118, 'El Vecino', { a: 'start', shadow: null })}`)
            + at('b10shw', 760, 1300, shop('b10sh', 340, 500, C.green, 'EL VECINO', { fs: 50, n: 5 }), { filter: 'boil' }) }
      ], { end: 34.25 }));
      const { tl, L } = K, whip = MotionKit.curve('kit.whip');
      // 7 · lupa sobre tu página
      K.rise('#b1pg', 14.75, { y: 1100, r: 10 }, { d: .5 }); K.look('b1aph', 15.2, 0, 0);
      K.cam('b1', 15.25, {}, { scale: 1.1, y: 40 }, 2.9, 'sine.inOut');
      const path = [[15.55, 1400, 1400, 0], [15.62, 760, 1070, .6], [16.35, 330, 1050, .6], [16.95, 420, 590, .5], [17.6, 440, 610, .55]];
      path.forEach((q, i) => { const v = { duration: q[3] || .01, ease: i ? 'power2.inOut' : 'none' }; tl.to('#b1cc', Object.assign({ attr: { cx: q[1], cy: q[2] } }, v), L(q[0])); tl.to('#b1lw', Object.assign({ x: q[1], y: q[2] }, v), L(q[0])); });
      tl.set('#b1lw', { x: 1400, y: 1500 }, 0);
      // 8 · dentro de la foto
      K.cam('b2', 18.2, { scale: 1.35 }, { scale: 1.02 }, .5, 'expo.out'); K.camTo('b2', 18.75, { scale: 1.1 }, 1.6, 'none');
      [18.5, 18.75, 19.05].forEach((t, i) => K.pop('#b2w' + i, t, { o: '0% 100%', d: .28, y: 60 }));
      K.look('b2sh', 19.1, -16, -10); K.hop('#b2shop', 19.5, 40);
      tl.set('#b2fl', { opacity: .5 }, L(20.42)); tl.set('#b2m', { opacity: 1 }, L(20.44)); tl.to('#b2fl', { opacity: 0, duration: .2 }, L(20.46)); K.face('b2sh', 20.42, 'sad');
      K.shake('b2', 20.44, 26); K.camTo('b2', 20.46, { scale: 1.02 }, .7, 'power2.out');
      // 9 · todos dicen lo mismo
      K.cam('b3', 21.2, { scale: 1.12, y: 60 }, { scale: 1, y: 0 }, .45, 'expo.out');
      K.pop('#b3w0', 22.54, { d: .26, y: 40 }); K.pop('#b3w1', 23.66, { d: .24, y: 40 }); K.shake('b3', 22.6, 12); K.shake('b3', 23.72, 18);
      K.camTo('b3', 21.7, { scale: 1.05 }, 1.9, 'none'); K.camTo('b3', 23.92, { scale: .335, rotation: -4 }, .62);
      // 10 · nada que citar
      K.rise('#b4botw', 24.83, { y: 200 }, { d: .3 }); K.rise('#b4card', 24.83, { y: 800, r: -9 }, { d: .36 }); K.look('b4bot', 24.95, 0, 26); K.look('b4bot', 25.2, 16, 26); 
      K.slam('b4', '#b4st', 25.58, 34); K.look('b4bot', 25.75, 0, 0); tl.to('#b4botw', { rotation: 8, duration: .28, ease: 'back.out(2)', transformOrigin: '50% 50%' }, L(25.9)); tl.to('#b4botw', { rotation: -8, duration: .3, ease: 'back.out(2)' }, L(26.35));
      K.cam('b4', 24.83, {}, { scale: 1.09 }, 2.47);
      // 11 · la otra página
      K.rise('#b5pg', 27.3, { x: 1000, r: 9 }, { d: .42 }); tl.set('#b5lw', { x: 1500, y: 400 }, 0);
      [27.72, 28.02, 28.3, 28.58].forEach((t, i) => { K.wipe('#b5m' + i, t, .24); tl.to('#b5lw', { x: 800 - (i % 2) * 70, y: 625 + i * 165, duration: .26, ease: whip }, L(t - .08)); });
      K.cam('b5', 27.3, {}, { scale: 1.1 }, 1.75);
      // 12-15 · cuatro datos
      [['b6', 29.05], ['b7', 29.72], ['b8', 30.55], ['b9', 31.36]].forEach(([s, t]) => { K.cam(s, t, { scale: 1.18 }, { scale: 1.02 }, .34, 'expo.out'); K.wipe('#' + s + 'm', t + .12, .24); K.shake(s, t, 12); });
      K.hop('#b6a', 29.2, 60, .3); tl.fromTo('#b6t', { rotation: -50, transformOrigin: '50% 100%' }, { rotation: 14, duration: .4, ease: 'back.out(3)' }, L(29.05));
      K.rise('#b7p0', 29.78, { y: -900 }, { d: .22, e: 'power2.in' }); K.rise('#b7p1', 30.02, { y: -900 }, { d: .22, e: 'power2.in' }); K.squash('#b7p0', 30.0, .7); K.squash('#b7p1', 30.24, .7);
      tl.fromTo('#b8a', { rotation: -24, transformOrigin: '50% 0%' }, { rotation: 11, duration: .34, ease: 'sine.inOut' }, L(30.55)); tl.to('#b8a', { rotation: -5, duration: .3, ease: 'sine.inOut' }, L(30.89)); tl.to('#b8a', { rotation: 2, duration: .2, ease: 'sine.inOut' }, L(31.19));
      tl.fromTo('#b9h1', { rotation: 0, svgOrigin: '0 0' }, { rotation: 60, duration: 1.1, ease: 'power2.inOut' }, L(31.36)); tl.fromTo('#b9h2', { rotation: 0, svgOrigin: '0 0' }, { rotation: 720, duration: 1.1, ease: 'power2.inOut' }, L(31.36));
      // 16 · respuesta
      K.rise('#b10botw', 32.5, { x: -500 }, { d: .36 }); K.pop('#b10bub', 32.62, { o: '20% 100%', d: .32 }); K.look('b10bot', 32.95, 16, 6); K.wipe('#b10m', 33.15, .26);
      K.rise('#b10shw', 32.8, { y: 700 }, { d: .36 }); K.hop('#b10shw', 33.3, 90, .4); K.hop('#b10shw', 33.78, 46, .3);
      tl.set('.b10bot-smile', { opacity: 1 }, L(33.15)); tl.set('.b10bot-flat', { opacity: 0 }, L(33.15)); K.cam('b10', 32.5, {}, { scale: 1.05 }, 1.75);
'''
A['act3']=r'''
      const big = (id, ch) => `<g id="${id}"><text x="540" y="1110" font-family="AlfaSlab" font-size="1050" text-anchor="middle" fill="${C.red}" dx="22" dy="22" data-layout-ignore="true" data-layout-allow-overflow="true">${ch}</text><text x="540" y="1110" font-family="AlfaSlab" font-size="1050" text-anchor="middle" fill="${C.white}" data-layout-ignore="true" data-layout-allow-overflow="true">${ch}</text></g>`;
      const words = ['Reparo neveras', 'En Medellín', 'Desde 2006', 'Revisión $50.000', 'Lunes a sábado', 'Garantía escrita'];
      const block = (id, x, y, w, col, icon, label) => at(id, x, y, `<rect x="${-w / 2}" y="-172" width="${w}" height="172" fill="${col}" ${S}/><rect x="${w / 2 - 120}" y="-168" width="115" height="164" fill="url(#dz-dot-ink)" opacity=".3"/><text x="${-w / 2 + 44}" y="-46" font-family="AlfaSlab" font-size="104" fill="${C.ink}">${icon}</text><text x="${-w / 2 + 250}" y="-54" font-family="AlfaSlab" font-size="88" fill="${C.ink}">${label}</text>`);
      let crowd = ''; [[90, 1330, 300, 380, C.sky], [390, 1340, 280, 330, C.yellow], [690, 1335, 300, 400, C.green], [980, 1335, 290, 340, C.sky]].forEach((q, i) => { crowd += `<g transform="translate(${q[0]} ${q[1]})">${shop('c7c' + i, q[2], q[3], q[4], '· · ·', { n: 5, fs: 50 })}</g>`; });
      const K = act('act3', 34.25, Object.assign([
        { id: 'c1', at: 34.25, bg: { base: C.blue, dots: [{ col: C.ink, f: F.edge(1.3), angle: .4 }, { col: C.sky, f: F.halo(540, 740, 200, 1, 260), angle: .1 }] },
          svg: big('c1g', 'G') + big('c1e', 'E') + big('c1o', 'O') + `<g id="c1all" opacity="0">${slab(520, 830, 390, 'GEO', { fill: C.white, shadow: C.red, off: 16 })}</g><g id="c1sub" opacity="0"><rect x="100" y="905" width="850" height="230" fill="${C.yellow}" ${S}/>${mono(525, 1000, 62, 'Generative Engine', { a: 'middle' })}${mono(525, 1086, 62, 'Optimization', { a: 'middle' })}</g>` },
        { id: 'c2', at: 35.93, bg: { base: C.paper, dots: [{ col: C.sky, f: F.halo(520, 760, 460, .9, 10), angle: .4 }] },
          svg: at('c2shw', 520, 1310, shop('c2sh', 680, 1010, C.blue, 'TU NEGOCIO', { fs: 74, door: false, n: 8 })) + `<rect x="196" y="730" width="648" height="562" fill="${C.white}"/>` + words.map((w, i) => `<rect id="c2h${i}" x="196" y="${742 + i * 91}" width="648" height="78" fill="${i % 3 === 2 ? C.sky : C.yellow}"/><g id="c2l${i}">${sans(222, 800 + i * 91, 56, w)}</g>`).join('')
            + `<g id="c2pen"><path d="M0 0 L34 -92 L300 -470 L388 -410 L128 -30 Z" fill="${C.red}" ${S}/><path d="M0 0 L34 -92 L128 -30 Z" fill="${C.white}" ${S}/><path d="M0 0 L12 -34 L46 -12 Z" fill="${C.ink}"/></g>` },
        { id: 'c3', at: 37.62, bg: { base: C.green, dots: [{ col: C.yellow, f: F.halo(520, 620, 220, 1.1, 240), angle: .4 }, { col: C.ink, f: F.edge(1), angle: .1 }] },
          svg: at('c3rays', 520, 640, rays(0, 0, 12, 1500, C.yellow, .3)) + at('c3botw', 520, 660, bot('c3bot'), { s: 1.45, filter: 'boil' }) + ['neveras', 'Medellín', 'desde 2006'].map((w, i) => at('c3w' + i, 520, 640, `<rect x="-215" y="-56" width="430" height="112" fill="${C.yellow}" ${S}/>${sans(0, 25, 72, w, { a: 'middle' })}`)).join('') },
        { id: 'c4', at: 39.24, bg: { base: C.yellow, dots: [{ col: C.red, f: F.edge(1.2), angle: .4 }] },
          svg: `<g id="c4q1"><text x="80" y="780" font-family="AlfaSlab" font-size="760" fill="${C.red}" data-layout-ignore="true">“</text></g><g id="c4q2"><text x="980" y="1500" font-family="AlfaSlab" font-size="760" text-anchor="end" fill="${C.red}" data-layout-ignore="true">”</text></g>` + at('c4c', 520, 790, `<rect x="-420" y="-190" width="840" height="380" fill="${C.white}" ${S}/>${sans(-370, -72, 70, 'Según')}<text x="-370" y="42" font-family="AlfaSlab" font-size="100" fill="${C.ink}">Tu Negocio</text>${sans(-370, 138, 62, 'la revisión vale $50.000')}`, { r: -3 }) },
        { id: 'c5', at: 40.52, bg: { base: C.sky, dots: [{ col: C.ink, f: F.edge(1), angle: .4, op: .8 }, { col: C.white, f: F.top(1), angle: .15 }] },
          svg: at('c5p2', 540, 780, `<rect x="-390" y="-500" width="780" height="1000" fill="${C.yellow}" ${S}/>`, { r: 6 }) + at('c5p', 520, 780, `<rect x="-400" y="-510" width="800" height="1020" fill="${C.white}" ${S}/><text x="-345" y="-370" font-family="AlfaSlab" font-size="124" fill="${C.ink}">GEO:</text>${sans(-345, -270, 70, 'Generative Engine')}${sans(-345, -190, 70, 'Optimization')}<rect id="c5m" x="-360" y="-118" width="440" height="92" fill="${C.yellow}"/>${sans(-345, -48, 74, 'Princeton')}${sans(-345, 30, 48, 'Aggarwal y otros, 2024')}` + [0, 1, 2, 3, 4, 5].map((i) => `<rect x="-345" y="${92 + i * 58}" width="${[690, 640, 690, 600, 670, 420][i]}" height="22" fill="${C.ink}" opacity=".28"/>`).join('')) + stamp('c5st', 690, 1130, 420, ['KDD 2024'], { fs: 78, r: -10 }) + `<g id="c5lw">${lens('c5lens', 175)}</g>` },
        { id: 'c6', at: 42.75, bg: { base: C.paper, dots: [{ col: C.blue, f: F.bottom(1), angle: .4 }, { col: C.yellow, f: F.glow(520, 500, 620, 1), angle: .15 }] },
          svg: `<rect x="-100" y="1312" width="1300" height="800" fill="${C.ink}"/>` + `<g id="c6tow">` + block('c6b2', 520, 1312, 800, C.green, '24', 'Cifras') + block('c6b1', 520, 1140, 760, C.yellow, '“ ”', 'Citas') + block('c6b0', 520, 968, 720, C.sky, '[1]', 'Fuentes') + `</g>` + `<g id="c6lift">${at('c6shw', 520, 1312, shop('c6sh', 330, 470, C.blue, 'TU NEGOCIO', { fs: 44, n: 5 }), { filter: 'boil' })}</g>` },
        { id: 'c7', at: 45.42, bg: { base: C.ink, dots: [{ col: C.blue, f: F.glow(520, 520, 900, 1), angle: .4 }] },
          svg: at('c7beam', 520, -100, `<path d="M-60 0 L60 0 L430 1500 H-430 Z" fill="${C.yellow}" opacity=".35"/>`) + at('c7shw', 520, 1330, shop('c7sh', 480, 860, C.blue, 'TU NEGOCIO', { fs: 64 })) + crowd + `<rect x="-100" y="1330" width="1300" height="800" fill="${C.red}"/>` },
        { id: 'c8', at: 47.02, bg: { base: C.paper, dots: [{ col: C.red, f: F.edge(1), angle: .4 }, { col: C.sky, f: F.halo(520, 700, 260, 1, 130), angle: .1 }] },
          svg: slab(520, 330, 110, 'hasta', { id: 'c8h', shadow: null }) + `<clipPath id="c8clip"><rect id="c8cr" x="-100" y="1060" width="1300" height="720"/></clipPath>` + at('c8num', 520, 850, `<text x="0" y="0" font-family="AlfaSlab" font-size="400" text-anchor="middle" fill="${C.white}" stroke="${C.ink}" stroke-width="14" paint-order="stroke">40%</text>`) + `<g clip-path="url(#c8clip)"><g id="c8f"><text x="520" y="850" font-family="AlfaSlab" font-size="400" text-anchor="middle" fill="${C.blue}" data-layout-ignore="true">40%</text><text x="520" y="850" font-family="AlfaSlab" font-size="400" text-anchor="middle" fill="url(#dz-dot-ink)" opacity=".4" data-layout-ignore="true">40%</text></g></g>`
            + at('c8l', 520, 1020, `<rect x="-400" y="-70" width="800" height="140" fill="${C.yellow}" ${S}/>${sans(0, 24, 68, 'más visibilidad en la IA', { a: 'middle' })}`) + `<g id="c8s">${mono(520, 1190, 38, 'Fuente: Aggarwal et al., KDD 2024', { a: 'middle' })}</g>` }
      ], { end: 49.28 }));
      const { tl, L } = K, whip = MotionKit.curve('kit.whip');
      // 17 · G E O
      const gt = [0, 34.64, 34.82, 34.98];
      tl.set(['#c1e', '#c1o', '#c1g'], { opacity: 0 }, 0);
      tl.set('#c1sub', { opacity: 0 }, 0);
      [['#c1g', 34.3, gt[1]], ['#c1e', gt[1], gt[2]], ['#c1o', gt[2], gt[3]]].forEach(([s, a, b]) => { K.show(s, a); tl.fromTo(s, { scale: 1.5, svgOrigin: '540 760' }, { scale: 1, duration: .16, ease: 'power3.out', immediateRender: false }, L(a)); if (s === '#c1g') tl.to(s, { scale: 1.06, duration: .16, ease: 'none' }, L(a) + .16); K.hide(s, b); K.shake('c1', a, 22); });
      K.slam('c1', '#c1all', gt[3] + .04, 30); K.show('#c1sub', gt[3] + .16); K.rise('#c1sub', gt[3] + .16, { y: 500 }, { d: .22 });
      // 18 · local hecho de texto
      const c2p = { }; tl.set('#c2pen', { x: 200, y: 806 }, 0);
      words.forEach((w, i) => { const t = 36.0 + i * .235; K.wipe('#c2h' + i, t, .2); tl.fromTo('#c2l' + i, { opacity: 0 }, { opacity: 1, duration: .02 }, L(t + .07)); tl.fromTo('#c2pen', { x: 200, y: 806 + i * 91 }, { x: 800, y: 800 + i * 91, duration: .22, ease: 'none', immediateRender: false }, L(t)); });
      K.cam('c2', 35.93, { scale: 1.1, y: 30 }, { scale: 1, y: 0 }, 1.66, 'sine.inOut');
      // 19 · la IA entiende
      tl.fromTo('#c3rays', { rotation: 0, transformOrigin: '50% 50%' }, { rotation: 26, duration: 1.65, ease: 'none' }, L(37.62));
      [[-420, 1120], [420, 980], [-420, 300]].forEach((q, i) => { const t = 37.62 + i * .2; tl.fromTo('#c3w' + i, { x: q[0] * 1.5, y: q[1] - 640, scale: 1, opacity: 1 }, { x: 0, y: 20, scale: .1, duration: .46, ease: 'power2.in', transformOrigin: '50% 50%' }, L(t)); K.hide('#c3w' + i, t + .46); K.squash('#c3botw', t + .46, .95); });
      K.look('c3bot', 37.7, 0, 24); tl.set('.c3bot-eyes', { opacity: 0 }, L(38.56)); tl.set('.c3bot-arcs', { opacity: 1 }, L(38.56)); tl.set('.c3bot-smile', { opacity: 1 }, L(38.56)); tl.set('.c3bot-flat', { opacity: 0 }, L(38.56)); K.shake('c3', 38.56, 16); K.hop('#c3botw', 38.62, 70, .34);
      K.cam('c3', 37.62, {}, { scale: 1.07 }, 1.62);
      // 20 · cita
      K.pop('#c4q1', 39.24, { d: .24 }); K.pop('#c4c', 39.34, { d: .28, from: .5 }); K.pop('#c4q2', 39.5, { d: .24 }); K.shake('c4', 39.52, 18); K.cam('c4', 39.24, {}, { scale: 1.1 }, 1.28);
      // 21 · estudio
      K.rise('#c5p2', 40.52, { y: 1200, r: 20 }, { d: .4 }); K.rise('#c5p', 40.6, { y: 1300, r: -14 }, { d: .42 }); K.wipe('#c5m', 41.34, .3); K.slam('c5', '#c5st', 42.05, 24);
      tl.set('#c5lw', { x: 1500, y: 300 }, 0); tl.to('#c5lw', { x: 640, y: 690, duration: .5, ease: whip }, L(41.0)); tl.to('#c5lw', { x: 860, y: 480, duration: .5, ease: 'power2.inOut' }, L(41.7));
      K.cam('c5', 40.52, {}, { scale: 1.09 }, 2.23);
      // 22 · torre
      tl.set(['#c6b0', '#c6b1', '#c6b2'], { opacity: 0 }, 0);
      K.rise('#c6shw', 42.75, { y: -400 }, { d: .26, e: 'power2.in' }); K.squash('#c6shw', 43.0, .85);
      [['#c6b2', 43.28, -172], ['#c6b1', 43.88, -344], ['#c6b0', 44.64, -516]].forEach(([s, t, y], i) => { K.show(s, t - .02); tl.fromTo(s, { x: i % 2 ? 1100 : -1100 }, { x: 0, duration: .22, ease: 'power3.out' }, L(t - .02)); tl.to('#c6lift', { y, duration: .26, ease: 'back.out(2.2)' }, L(t)); K.shake('c6', t + .06, 20); K.squash('#c6shw', t + .2, .88); });
      K.look('c6sh', 43.3, 0, 14); K.look('c6sh', 44.8, 0, -10); K.cam('c6', 42.75, { scale: 1.12, y: -60 }, { scale: 1, y: 60 }, 2.3, 'sine.inOut');
      // 23a · visibilidad
      K.rise('#c7shw', 45.42, { y: 760 }, { d: .7, e: 'back.out(1.5)' }); tl.fromTo('#c7beam', { rotation: -26, transformOrigin: '50% 0%' }, { rotation: 0, duration: .8, ease: 'back.out(1.6)' }, L(45.42)); tl.to('#c7beam', { rotation: 4, duration: .7, ease: 'sine.inOut' }, L(46.25));
      [0, 1, 2, 3].forEach((i) => K.look('c7c' + i, 45.8 + i * .07, i < 2 ? 14 : -14, -14)); K.cam('c7', 45.42, {}, { scale: 1.09 }, 1.6); K.hop('#c7shw', 46.25, 50, .34);
      // 23b · 40 %
      K.pop('#c8h', 47.02, { d: .22 }); K.pop('#c8num', 47.3, { d: .3, from: .5 }); tl.to('#c8cr', { attr: { y: 380 }, duration: 1.15, ease: 'power2.inOut' }, L(47.6)); K.shake('c8', 47.78, 22);
      K.rise('#c8l', 48.2, { y: 700 }, { d: .34 }); K.pop('#c8s', 47.6, { d: .2, from: .8 }); K.cam('c8', 47.02, {}, { scale: 1.06 }, 2.26);
'''
A['act4']=r'''
      const slot = (id, x, y, w, arr, col) => `<rect x="${x}" y="${y}" width="${w}" height="160" fill="${col}" ${S}/>` + arr.map((t, i) => `<g id="${id}${i}">${slab(x + w / 2, y + 116, 96, t, { shadow: null })}</g>`).join('');
      const row = (i, y, k, t, w) => `<g id="d2r${i}"><rect x="90" y="${y}" width="870" height="380" fill="${C.white}" ${S}/>${mono(140, y + 100, 56, k, { fill: C.blue })}<rect id="d2m${i}" x="124" y="${y + 170}" width="${w}" height="130" fill="${C.yellow}"/>${sans(140, y + 268, 88, t)}</g>`;
      let l = ''; for (let i = 0; i < 9; i++) l += `<path d="M-200 ${1300 - i * 96} H1280" stroke="${C.ink}" stroke-width="${i % 2 ? 3 : 7}" opacity="${i % 2 ? .35 : .6}"/>`;
      const K = act('act4', 49.28, Object.assign([
        { id: 'd1', at: 49.28, bg: { base: C.blue, dots: [{ col: C.ink, f: F.edge(1.2), angle: .4 }, { col: C.sky, f: F.glow(520, 700, 700, .8), angle: .1 }] },
          svg: at('d1ph', 520, 800, `<rect x="-420" y="-430" width="840" height="900" fill="${C.white}" ${S}/><rect x="-370" y="-380" width="740" height="680" fill="${C.sky}" ${S}/><g transform="translate(120 296) scale(.72)">${shop('d1sh', 520, 780, C.blue, 'TU NEGOCIO', { fs: 68 })}</g><rect x="-366" y="-376" width="732" height="672" fill="url(#dz-dot-soft)"/><g id="d1rip" opacity="0"><path d="M-330 -80 L-260 -130 L-180 -64 L-90 -140 L0 -70 L110 -134 L200 -70 L320 -110 L300 40 L210 86 L110 30 L10 96 L-100 36 L-220 84 L-320 50 Z" fill="${C.blue}" ${S}/></g>${mono(0, 400, 52, 'foto.jpg', { a: 'middle' })}`, { r: 3 })
            + `<g id="d1tw">${at('d1t', 500, 820, `<text font-family="AlfaSlab" font-size="160" text-anchor="middle" y="0" dx="12" dy="12" fill="${C.ink}" data-layout-ignore="true">20 años</text><text font-family="AlfaSlab" font-size="160" text-anchor="middle" y="0" fill="${C.yellow}">20 años</text>`)}</g><g id="d1hw" transform="translate(500 670)">${hand('d1hand')}</g>` },
        { id: 'd2', at: 52.14, bg: { base: C.paper, dots: [{ col: C.green, f: F.diag(.8), angle: .4, op: .7 }, { col: C.blue, f: F.edge(.8), angle: .1 }] },
          svg: row(0, 480, 'QUÉ HACES', 'Reparo neveras', 720) + row(1, 1000, 'DÓNDE', 'En Medellín', 580) + row(2, 1520, 'A QUÉ PRECIO', 'Revisión $50.000', 780) + row(3, 2040, 'QUIÉN LO CONFIRMA', '312 reseñas', 590) + `<g id="d2pen"><path d="M0 0 L34 -92 L230 -370 L318 -310 L128 -30 Z" fill="${C.red}" ${S}/><path d="M0 0 L34 -92 L128 -30 Z" fill="${C.white}" ${S}/><path d="M0 0 L12 -34 L46 -12 Z" fill="${C.ink}"/></g>` },
        { id: 'd2b', at: 55.74, bg: { base: C.green, dots: [{ col: C.yellow, f: F.halo(520, 560, 260, 1.1, 260), angle: .4 }, { col: C.ink, f: F.edge(1.1), angle: .1 }] },
          svg: `<rect x="110" y="170" width="820" height="640" fill="${C.white}" ${S}/><rect x="110" y="170" width="820" height="66" fill="${C.blue}" ${S}/>` + ['Reparo neveras', 'En Medellín', 'Revisión $50.000', '312 reseñas'].map((t, i) => `<rect x="146" y="${276 + i * 128}" width="${[600, 470, 660, 480][i]}" height="98" fill="${C.yellow}"/>${sans(162, 349 + i * 128, 72, t)}`).join('')
            + at('d2bs', 330, 1320, shop('d2bsh', 380, 450, C.blue, 'TU NEGOCIO', { fs: 50 }), { filter: 'boil' }) + stamp('d2bst', 720, 960, 460, ['SE PUEDE', 'CITAR'], { fs: 78, r: 7, col: C.blue }) },
        { id: 'd3', at: 56.72, bg: { base: C.yellow, dots: [{ col: C.red, f: F.edge(1.1), angle: .4 }, { col: C.white, f: F.halo(520, 760, 420, .9, 60), angle: .1 }] },
          svg: at('d3ph', 520, 725, `<rect x="-300" y="-600" width="600" height="1180" rx="80" fill="${C.ink}" ${S}/><rect x="-262" y="-560" width="524" height="1100" rx="50" fill="${C.white}"/><g transform="translate(0 -290) scale(.62)">${bot('d3bot', { body: false })}</g>${slab(0, -60, 60, '¿Qué buscas?', { shadow: null })}<rect x="-232" y="380" width="464" height="120" rx="60" fill="${C.sky}" ${S}/><circle cx="168" cy="440" r="42" fill="${C.red}" ${S}/><path d="M168 462 v-42 m-18 18 l18 -18 l18 18" fill="none" stroke="${C.white}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>${mono(-200, 456, 44, '¿Quién…', { id: 'd3q' })}`, { r: -3 })
            + at('d3b1', 560, 830, `<path d="M-190 -70 H230 V80 H-190 Z" fill="${C.blue}" ${S}/>${sans(20, 30, 74, '¿Quién…?', { a: 'middle', fill: C.white })}`) },
        { id: 'd4', at: 58.62, bg: { base: C.green, dots: [{ col: C.ink, f: F.edge(1.2), angle: .4 }, { col: C.white, f: F.diag(.5), angle: .15, op: .5 }] },
          svg: slab(110, 380, 130, '¿Quién', { a: 'start', fill: C.white, shadow: C.ink, off: 10 }) + slot('d4a', 100, 450, 840, ['pinta casas', 'hace tortas', 'tu servicio'], C.yellow) + slab(110, 770, 130, 'en', { a: 'start', fill: C.white, shadow: C.ink, off: 10 }) + slot('d4b', 100, 840, 840, ['Cali', 'Bogotá', 'tu ciudad'], C.sky) + `<g id="d4q">${slab(520, 1240, 260, '?', { fill: C.white, shadow: C.red, off: 14 })}</g>` },
        { id: 'd5', at: 60.6, bg: { base: C.paper, dots: [{ col: C.sky, f: F.halo(540, 900, 420, .9, 30), angle: .5 }, { col: C.red, f: F.edge(.7), angle: .2, op: .55 }] },
          svg: l + `<rect x="-300" y="1300" width="1700" height="900" fill="${C.ink}"/>` + at('d5tallw', 318, 1300, shop('d5tall', 400, 600, C.blue, 'TU NEGOCIO', { fs: 52 }), { filter: 'boil' }) + at('d5smallw', 790, 1300, shop('d5small', 290, 400, C.green, 'EL VECINO', { fs: 44, n: 5 }), { filter: 'boil' })
            + at('d5handw', 790, 840, hand('d5hand')) + `<g id="d5h"><rect x="90" y="140" width="860" height="262" fill="${C.white}" ${S}/>${slab(520, 258, 104, '¿A quién', {})}${slab(520, 366, 104, 'nombra?', {})}</g>` }
      ], { end: 62.75 }));
      const { tl, L } = K, whip = MotionKit.curve('kit.whip');
      // 24 · sacar los 20 años
      K.rise('#d1ph', 49.28, { y: 1000, r: -12 }, { d: .36 }); K.rise('#d1tw', 49.28, { y: 1000 }, { d: .36 });
      tl.fromTo('#d1hand', { y: -800 }, { y: 20, duration: .3, ease: 'power3.in' }, L(49.4)); K.squash('#d1t', 49.7, .88); K.shake('d1', 49.7, 14);
      [[50.0, -26], [50.22, 0], [50.42, -48], [50.66, -8], [50.9, -78]].forEach(([t, y]) => { tl.to(['#d1hand', '#d1t'], { y, duration: .18, ease: 'power2.inOut' }, L(t)); tl.to('#d1ph', { y: y * .4, duration: .18, ease: 'power2.inOut' }, L(t)); });
      K.show('#d1rip', 51.4); tl.to('#d1ph', { y: 40, rotation: 4, duration: .4, ease: 'back.out(2)', transformOrigin: '50% 50%' }, L(51.4)); tl.to('#d1t', { y: -440, scale: 1.12, rotation: -5, duration: .3, ease: 'back.out(1.8)', transformOrigin: '50% 50%' }, L(51.4)); tl.to('#d1hand', { y: -520, duration: .3, ease: 'back.out(1.8)' }, L(51.4)); K.shake('d1', 51.42, 34);
      K.cam('d1', 49.28, {}, { scale: 1.08 }, 2.0);
      // 25 · página reescrita (la cámara baja con cada dato)
      tl.set('#d2pen', { x: 1300, y: 700 }, 0); K.rise('#d2r0', 52.14, { x: 1100 }, { d: .34 });
      tl.set('#d2-cam', { y: 150 }, 0);
      const ry = [150, -300, -820, -1340], tt = [52.72, 53.44, 54.34, 55.2];
      tt.forEach((t, i) => { if (i) { tl.to('#d2-cam', { y: ry[i], duration: .34, ease: whip }, L(t - .22)); tl.fromTo('#d2r' + i, { x: 1200 }, { x: 0, duration: .32, ease: 'back.out(1.2)' }, L(t - .2)); } K.wipe('#d2m' + i, t + .1, .3); tl.to('#d2pen', { x: 130, y: 480 + i * 520 + 290, duration: .2, ease: 'power2.out' }, L(t - .12)); tl.to('#d2pen', { x: [830, 690, 890, 700][i], duration: .3, ease: MotionKit.curve('kit.heavy') }, L(t + .1)); K.shake('d2', t + .1, 10); });
      K.cam('d2b', 55.74, { scale: 1.2 }, { scale: 1.03 }, .32, 'expo.out'); K.rise('#d2bs', 55.74, { y: 700 }, { d: .34 }); K.slam('d2b', '#d2bst', 56.04, 26); K.hop('#d2bs', 56.06, 60, .26);
      // 26a · teléfono
      K.rise('#d3ph', 56.72, { y: 1300, r: 16 }, { d: .42 }); K.look('d3bot', 57.0, 0, 22); K.squash('#d3ph', 57.72, .97); tl.set('#d3q', { opacity: 0 }, L(57.74)); tl.set('#d3b1', { opacity: 0 }, 0); K.show('#d3b1', 57.74); tl.fromTo('#d3b1', { y: 400, scale: .7 }, { y: 0, scale: 1, duration: .32, ease: 'back.out(1.8)', transformOrigin: '50% 50%', immediateRender: false }, L(57.74)); K.look('d3bot', 58.1, 6, 10); K.hop('#d3ph', 58.15, 24, .3);
      K.cam('d3', 56.72, {}, { scale: 1.1 }, 1.9);
      // 26b · plantilla
      const roll = (p, ts) => ts.forEach((t, i) => { const s = '#' + p + i; if (i) tl.set(s, { opacity: 0 }, 0); if (i) { K.show(s, t); tl.fromTo(s, { y: 46 }, { y: 0, duration: .16, ease: 'back.out(2)' }, L(t)); } if (ts[i + 1]) K.hide(s, ts[i + 1]); });
      roll('d4a', [58.62, 58.8, 58.98]); roll('d4b', [58.62, 59.3, 59.56]); K.shake('d4', 59.0, 14); K.shake('d4', 59.58, 16); K.pop('#d4q', 59.72, { d: .3, b: 2.6 }); K.cam('d4', 58.62, { scale: 1.1 }, { scale: 1 }, .4, 'expo.out'); K.camTo('d4', 59.1, { scale: 1.06 }, 1.45, 'none');
      // 26c · rueda final → frame 0
      K.pop('#d5h', 60.6, { d: .28, from: .5 }); K.cam('d5', 60.6, { scale: 1.14 }, { scale: 1 }, .45, 'expo.out');
      tl.fromTo('#d5hand', { x: 0, y: -90 }, { x: -455, y: -180, duration: .42, ease: 'power2.inOut' }, L(60.68)); tl.to('#d5hand', { x: 0, y: -90, duration: .42, ease: 'power2.inOut' }, L(61.14)); tl.to('#d5hand', { x: -455, y: -180, duration: .42, ease: 'power2.inOut' }, L(61.6)); tl.to('#d5hand', { x: -150, y: -30, duration: .6, ease: 'power2.inOut' }, L(62.1));
      [[60.8, -14], [61.3, 14], [61.75, -14], [62.3, 4]].forEach(([t, x]) => { K.look('d5tall', t, -x, -10); K.look('d5small', t, x, -12); }); K.hop('#d5tallw', 60.95, 40, .3); K.hop('#d5smallw', 61.45, 60, .3); K.hop('#d5tallw', 61.95, 50, .32);
      K.camTo('d5', 62.0, { scale: 1.1 }, .75, 'sine.in');
'''
for n,b in A.items():
    open(f'compositions/{n}.html','w',encoding='utf-8').write(HEAD.replace('BODY',b).replace('NAME',n))

cap='''<template>
  <style>
    @font-face { font-family: 'InterTight'; src: url('assets/fonts/inter-tight-latin-800-normal.woff2') format('woff2'); font-weight: 800; font-display: block; }
    #captions-root { position: relative; width: 100%; height: 100%; background: transparent; pointer-events: none; }
    #captions-stage { position: absolute; left: 90px; top: 1345px; width: 870px; height: 170px; }
    #captions-stage .cp { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: 0; }
    #captions-stage .pill { display: flex; gap: 16px; padding: 20px 36px 24px; background: #17203A; border-radius: 26px; border: 5px solid #FBF4E2; box-shadow: 10px 10px 0 #2F5BD7; white-space: nowrap; font: 800 62px/1.1 'InterTight', sans-serif; letter-spacing: -0.01em; color: #FBF4E2; }
    #captions-stage .pill span { display: block; }
  </style>
  <div id="captions-root" data-composition-id="captions" data-width="1080" data-height="1920"><div id="captions-stage"></div></div>
  <script src="assets/gsap.min.js"></script>
  <script src="assets/voz/timeline.js"></script>
  <script>
    (function () {
      const stage = document.getElementById('captions-stage'), tl = gsap.timeline({ paused: true });
      const W = window.TIMELINE.palabras, pages = []; let cur = [], len = 0;
      W.forEach((w) => {
        const p = cur[cur.length - 1];
        if (p && (/[.?!:,]$/.test(p.w) || w.s - p.e > 0.34 || cur.length >= 4 || len + w.w.length > 19)) { pages.push(cur); cur = []; len = 0; }
        cur.push(w); len += w.w.length + 1;
      });
      pages.push(cur);
      pages.forEach((pg, i) => {
        const a = Math.max(0, pg[0].s - 0.06), nx = pages[i + 1], b = nx ? Math.max(a + 0.1, Math.min(nx[0].s - 0.06, pg[pg.length - 1].e + 0.55)) : 62.75;
        const el = document.createElement('div'); el.className = 'cp'; const pill = document.createElement('div'); pill.className = 'pill'; el.appendChild(pill); stage.appendChild(el);
        tl.set(el, { opacity: 1 }, a); tl.set(el, { opacity: 0 }, b);
        tl.fromTo(pill, { scale: 0.88, y: 14 }, { scale: 1, y: 0, duration: 0.16, ease: 'back.out(2)' }, a);
        pg.forEach((w) => { const s = document.createElement('span'); s.textContent = w.w.replace(/[.,:]$/, ''); pill.appendChild(s); tl.set(s, { color: '#FFC629' }, w.s); tl.set(s, { color: '#FBF4E2' }, w.e + 0.02); });
      });
      window.__timelines = window.__timelines || {}; window.__timelines['captions'] = tl;
    })();
  </script>
</template>
'''
open('compositions/captions.html','w',encoding='utf-8').write(cap)

ov='''<template>
  <style>
    #print-root { position: relative; width: 100%; height: 100%; background: transparent; pointer-events: none; }
    #print-wipe { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
  </style>
  <div id="print-root" data-composition-id="print" data-width="1080" data-height="1920">
    <canvas id="print-wipe" width="1080" height="1920" data-layout-ignore="true"></canvas>
  </div>
  <script src="assets/gsap.min.js"></script>
  <script src="assets/fx-kit.js"></script>
  <script>
    (function () {
      const g = document.getElementById('print-wipe').getContext('2d');
      const W = [[6.38, '#E23D28'], [14.75, '#17203A'], [18.2, '#2F5BD7'], [27.3, '#17937F'], [34.25, '#17203A'], [40.52, '#E23D28'], [49.28, '#FFC629'], [56.72, '#17203A'], [60.6, '#2F5BD7']];
      const H = 0.2, c = 108;
      function draw(T) {
        g.clearRect(0, 0, 1080, 1920);
        const r = FX.rand(1 + Math.floor(T * 15));
        for (let i = 0; i < 110; i++) { g.fillStyle = i % 4 ? 'rgba(251,244,226,.75)' : 'rgba(23,32,58,.6)'; g.fillRect(r() * 1080, r() * 1920, 1.5 + r() * 3, 1.5 + r() * 3); }
        for (const [t, col] of W) {
          const u = (T - t) / H; if (u < -1.6 || u > 1.6) continue;
          g.fillStyle = col; g.beginPath();
          for (let x = 0; x <= 10; x++) for (let y = 0; y <= 18; y++) {
            const d = ((x + y) / 28 - 0.5) * 0.9, v = u - d, k = Math.max(0, Math.min(1, (1.05 - Math.abs(v)) / 0.58)), R = k * c * 0.76;
            if (R > 0.5) { const px = x * c + (y % 2) * 0, py = y * c; g.moveTo(px + R, py); g.arc(px, py, R, 0, 6.2832); }
          }
          g.fill();
        }
      }
      const k = { t: 0 }, tl = gsap.timeline({ paused: true });
      tl.to(k, { t: 62.75, duration: 62.75, ease: 'none', onUpdate: () => draw(k.t) }, 0); draw(0);
      window.__timelines = window.__timelines || {}; window.__timelines['print'] = tl;
    })();
  </script>
</template>
'''
open('compositions/print.html','w',encoding='utf-8').write(ov)

acts=[('act1',0,14.75),('act2',14.75,19.5),('act3',34.25,15.03),('act4',49.28,13.47)]
h=lambda i,s,d,k,t,z:f'      <div id="el-{i}" class="clip" data-composition-id="{i}" data-composition-src="compositions/{i}.html" data-track-kind="{k}" data-track-index="{t}" data-start="{s}" data-duration="{d}" data-width="1080" data-height="1920" style="z-index:{z}"></div>\n'
idx='''<!doctype html>
<html lang="es" data-resolution="portrait">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=1080, height=1920" />
  <title>Qué es GEO</title>
  <script src="assets/gsap.min.js"></script>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 1080px; height: 1920px; overflow: hidden; background: #F0E3C6; }
    #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #F0E3C6; }
    .clip { position: absolute; inset: 0; }
  </style>
</head>
<body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="62.75" data-width="1080" data-height="1920" data-fps="60">
'''+''.join(h(n,s,d,'graphics',0,10) for n,s,d in acts)+h('print',0,62.75,'graphics',1,30)+'''      <img id="el-papel" class="clip" src="assets/papel.jpg" alt="" data-track-kind="graphics" data-track-index="1" data-start="0" data-duration="62.75" data-layout-ignore="true" style="z-index:35;width:100%;height:100%;mix-blend-mode:multiply;pointer-events:none" />
'''+h('captions',0,62.75,'captions',2,50)+'''      <audio id="audio-principal" src="assets/voz/mezcla.wav" data-start="0" data-duration="62.75" data-volume="1" data-track-index="3"></audio>
    </div>
  <script>
    (function () { const tl = gsap.timeline({ paused: true }); tl.to({}, { duration: 62.75 }, 0); window.__timelines = window.__timelines || {}; window.__timelines['main'] = tl; })();
  </script>
</body>
</html>
'''
open('index.html','w',encoding='utf-8').write(idx)
