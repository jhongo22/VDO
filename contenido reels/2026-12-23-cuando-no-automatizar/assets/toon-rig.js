/* toon-rig.js · Rubber-hose 1930s character rig + midnight workshop stage helper (seek-safe GSAP) */
(function () {
  const INK = '#1A1512';
  const CREAM = '#F3E7CE';
  const CREAM_SHADE = '#DCCBA8';
  const RED = '#F2543D';
  const AMBER = '#F4B83A';
  const JADE = '#55D099';
  const JADE_DARK = '#2C7052';
  const COAL = '#2A2522';
  const STEEL = '#303936';

  function mulberry32(a) {
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildStageSVG(prefix, opts) {
    opts = opts || {};
    const accent = opts.accent || AMBER;
    const floorY = opts.floorY || 1210;
    const wallTop = opts.wallTop || '#171C1A';
    const wallBot = opts.wallBot || '#0D1110';
    const beamCol = opts.beamCol || '#1F2623';
    const coneCol = opts.coneCol || accent;
    const coneOp = opts.coneOp !== undefined ? opts.coneOp : 0.11;
    const lampX = opts.lampX !== undefined ? opts.lampX : 540;
    return `
      <defs>
        <linearGradient id="${prefix}-wall-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${wallTop}"/>
          <stop offset="100%" stop-color="${wallBot}"/>
        </linearGradient>
        <linearGradient id="${prefix}-floor-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#222825"/>
          <stop offset="35%" stop-color="#171C1A"/>
          <stop offset="100%" stop-color="#0B0E0D"/>
        </linearGradient>
        <linearGradient id="${prefix}-cone-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${coneCol}" stop-opacity="${coneOp * 2.1}"/>
          <stop offset="65%" stop-color="${coneCol}" stop-opacity="${coneOp}"/>
          <stop offset="100%" stop-color="${coneCol}" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="${prefix}-vig" cx="50%" cy="46%" r="68%">
          <stop offset="55%" stop-color="#0A0D0C" stop-opacity="0"/>
          <stop offset="100%" stop-color="#050706" stop-opacity="0.72"/>
        </radialGradient>
        <filter id="${prefix}-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed="7" result="n"/>
          <feColorMatrix type="saturate" values="0" in="n" result="g"/>
          <feComponentTransfer in="g">
            <feFuncA type="linear" slope="0.06"/>
          </feComponentTransfer>
        </filter>
        <pattern id="${prefix}-brick" width="120" height="56" patternUnits="userSpaceOnUse">
          <rect width="120" height="56" fill="none"/>
          <path d="M0 28 H120 M0 56 H120 M60 0 V28 M0 28 V56 M120 28 V56" stroke="#FFFFFF" stroke-opacity="0.032" stroke-width="2"/>
        </pattern>
      </defs>
      <g id="${prefix}-far">
        <rect x="-120" y="-120" width="1320" height="2160" fill="url(#${prefix}-wall-grad)"/>
        <rect x="-120" y="-120" width="1320" height="${floorY + 120}" fill="url(#${prefix}-brick)"/>
        <!-- Arched 1930s industrial windows -->
        <g opacity="0.22">
          <path d="M110 1050 V520 A140 140 0 0 1 390 520 V1050 Z" fill="#23302C" stroke="${INK}" stroke-width="6"/>
          <path d="M250 380 V1050 M110 640 H390 M110 830 H390" stroke="${INK}" stroke-width="5"/>
          <path d="M690 1050 V520 A140 140 0 0 1 970 520 V1050 Z" fill="#23302C" stroke="${INK}" stroke-width="6"/>
          <path d="M830 380 V1050 M690 640 H970 M690 830 H970" stroke="${INK}" stroke-width="5"/>
        </g>
        <!-- Subtle background steel arch rafters -->
        <path d="M-80 280 Q540 110 1160 280" fill="none" stroke="${beamCol}" stroke-width="28"/>
        <path d="M-80 280 Q540 110 1160 280" fill="none" stroke="${INK}" stroke-width="5" opacity="0.6"/>
        <!-- Overhead vintage pipe -->
        <rect x="-80" y="96" width="1240" height="20" rx="8" fill="#252C29" stroke="${INK}" stroke-width="4"/>
      </g>
      <g id="${prefix}-mid">
        <!-- Hanging tungsten lamp + cone -->
        <line x1="${lampX}" y1="0" x2="${lampX}" y2="112" stroke="${INK}" stroke-width="7"/>
        <polygon points="${lampX - 58},148 ${lampX + 58},148 ${lampX + 490},${floorY + 140} ${lampX - 490},${floorY + 140}" fill="url(#${prefix}-cone-grad)"/>
        <path d="M${lampX - 66} 148 Q${lampX - 60} 102 ${lampX} 102 Q${lampX + 60} 102 ${lampX + 66} 148 Z" fill="#2E3430" stroke="${INK}" stroke-width="6"/>
        <ellipse cx="${lampX}" cy="150" rx="44" ry="12" fill="${coneCol}" opacity="0.9"/>
        <!-- Background riveted floor deck -->
        <rect x="-160" y="${floorY}" width="1400" height="840" fill="url(#${prefix}-floor-grad)"/>
        <line x1="-160" y1="${floorY}" x2="1240" y2="${floorY}" stroke="${INK}" stroke-width="9"/>
        <line x1="-160" y1="${floorY + 9}" x2="1240" y2="${floorY + 9}" stroke="${accent}" stroke-opacity="0.32" stroke-width="4"/>
        <!-- Riveted floor seam lines -->
        <g stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="3">
          <line x1="20" y1="${floorY}" x2="-120" y2="${floorY + 420}"/>
          <line x1="280" y1="${floorY}" x2="210" y2="${floorY + 420}"/>
          <line x1="540" y1="${floorY}" x2="540" y2="${floorY + 420}"/>
          <line x1="800" y1="${floorY}" x2="870" y2="${floorY + 420}"/>
          <line x1="1060" y1="${floorY}" x2="1200" y2="${floorY + 420}"/>
        </g>
        <line x1="-160" y1="${floorY + 56}" x2="1240" y2="${floorY + 56}" stroke="${INK}" stroke-opacity="0.55" stroke-width="4"/>
      </g>
    `;
  }

  function buildFilmOverlay(prefix) {
    return `
      <rect x="0" y="0" width="1080" height="1920" fill="url(#${prefix}-vig)" pointer-events="none"/>
      <rect x="0" y="0" width="1080" height="1920" filter="url(#${prefix}-grain)" pointer-events="none"/>
      <!-- Soft 1930s rounded aperture vignette frame -->
      <rect x="14" y="14" width="1052" height="1892" rx="44" fill="none" stroke="${INK}" stroke-width="26" opacity="0.55" pointer-events="none"/>
    `;
  }

  function buildDonSVG(id, opts) {
    opts = opts || {};
    const tieCol = opts.tie || AMBER;
    const hatBand = opts.hatBand || RED;
    const flip = opts.flip ? 'scale(-1,1)' : '';
    return `
      <g id="${id}">
        <ellipse id="${id}-shadow" cx="0" cy="4" rx="108" ry="18" fill="${INK}" opacity="0.48"/>
        <g id="${id}-lift">
          <g id="${id}-squash">
            <g id="${id}-breath">
              <g transform="${flip}">
                <!-- Noodle legs -->
                <g id="${id}-leg-l">
                  <path d="M-38 -122 Q-52 -66 -46 -18" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
                  <ellipse cx="-66" cy="-14" rx="38" ry="19" fill="${COAL}" stroke="${INK}" stroke-width="7"/>
                  <path d="M-86 -20 Q-70 -28 -52 -20" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
                </g>
                <g id="${id}-leg-r">
                  <path d="M38 -122 Q52 -66 46 -18" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
                  <ellipse cx="66" cy="-14" rx="38" ry="19" fill="${COAL}" stroke="${INK}" stroke-width="7"/>
                  <path d="M46 -20 Q62 -28 80 -20" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
                </g>

                <!-- Left Noodle Arm (behind/side) -->
                <g id="${id}-arm-l">
                  <path d="M-76 -230 Q-148 -204 -146 -142" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
                  <g transform="translate(-146,-132) rotate(-18)">
                    <ellipse cx="0" cy="0" rx="28" ry="24" fill="${CREAM}" stroke="${INK}" stroke-width="6"/>
                    <ellipse cx="-18" cy="-12" rx="11" ry="15" transform="rotate(-25 -18 -12)" fill="${CREAM}" stroke="${INK}" stroke-width="5"/>
                    <line x1="-10" y1="-6" x2="-4" y2="10" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="2" y1="-8" x2="6" y2="9" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="12" y1="-6" x2="14" y2="8" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
                  </g>
                </g>

                <!-- Stout Rubber-Hose Torso -->
                <g id="${id}-torso">
                  <ellipse cx="0" cy="-196" rx="92" ry="86" fill="${CREAM}" stroke="${INK}" stroke-width="8"/>
                  <!-- Cel shadow -->
                  <path d="M-84 -176 A92 86 0 0 0 88 -182 A82 72 0 0 1 -84 -176 Z" fill="${CREAM_SHADE}"/>
                  <!-- Dark work trousers -->
                  <path d="M-86 -170 Q0 -146 86 -170 Q84 -116 0 -114 Q-84 -116 -86 -170 Z" fill="${COAL}" stroke="${INK}" stroke-width="7"/>
                  <!-- Suspenders -->
                  <rect x="-46" y="-270" width="16" height="114" rx="4" fill="${COAL}" stroke="${INK}" stroke-width="4"/>
                  <rect x="30" y="-270" width="16" height="114" rx="4" fill="${COAL}" stroke="${INK}" stroke-width="4"/>
                  <circle cx="-38" cy="-164" r="6" fill="${AMBER}" stroke="${INK}" stroke-width="3"/>
                  <circle cx="38" cy="-164" r="6" fill="${AMBER}" stroke="${INK}" stroke-width="3"/>
                  <!-- Bowtie -->
                  <g id="${id}-tie" transform="translate(0,-254)">
                    <polygon points="0,0 -30,-16 -30,16" fill="${tieCol}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
                    <polygon points="0,0 30,-16 30,16" fill="${tieCol}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
                    <circle cx="0" cy="0" r="9" fill="${tieCol}" stroke="${INK}" stroke-width="5"/>
                  </g>
                </g>

                <!-- Right Noodle Arm -->
                <g id="${id}-arm-r">
                  <path d="M76 -230 Q148 -204 146 -142" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
                  <g transform="translate(146,-132) rotate(18)">
                    <ellipse cx="0" cy="0" rx="28" ry="24" fill="${CREAM}" stroke="${INK}" stroke-width="6"/>
                    <ellipse cx="18" cy="-12" rx="11" ry="15" transform="rotate(25 18 -12)" fill="${CREAM}" stroke="${INK}" stroke-width="5"/>
                    <line x1="-12" y1="-6" x2="-14" y2="8" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="-2" y1="-8" x2="-6" y2="9" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="10" y1="-6" x2="4" y2="10" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
                  </g>
                </g>

                <!-- Head Group -->
                <g id="${id}-head" transform="translate(0,-346)">
                  <!-- Ears -->
                  <circle cx="-90" cy="8" r="20" fill="${CREAM}" stroke="${INK}" stroke-width="7"/>
                  <circle cx="90" cy="8" r="20" fill="${CREAM}" stroke="${INK}" stroke-width="7"/>
                  <!-- Round classic face -->
                  <ellipse cx="0" cy="0" rx="88" ry="78" fill="${CREAM}" stroke="${INK}" stroke-width="8"/>
                  <path d="M-82 26 A88 78 0 0 0 82 26 A80 54 0 0 1 -82 26 Z" fill="${CREAM_SHADE}"/>

                  <!-- Pie-cut 1930s eyes with clean clipped eyelids -->
                  <g class="eye" transform="translate(-30,-10)">
                    <ellipse cx="0" cy="0" rx="22" ry="30" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>
                    <g class="pupil">
                      <path d="M0 0 L13 -12 A15 21 0 1 1 12 10 Z" fill="${INK}"/>
                    </g>
                    <ellipse class="lid" cx="0" cy="0" rx="20" ry="28" fill="${CREAM}" stroke="none"/>
                  </g>
                  <g class="eye" transform="translate(30,-10)">
                    <ellipse cx="0" cy="0" rx="22" ry="30" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>
                    <g class="pupil">
                      <path d="M0 0 L13 -12 A15 21 0 1 1 12 10 Z" fill="${INK}"/>
                    </g>
                    <ellipse class="lid" cx="0" cy="0" rx="20" ry="28" fill="${CREAM}" stroke="none"/>
                  </g>

                  <!-- Expressive brows -->
                  <path class="brow brow-l" d="M-54 -48 Q-32 -60 -12 -46" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
                  <path class="brow brow-r" d="M12 -46 Q32 -60 54 -48" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>

                  <!-- Nose -->
                  <ellipse cx="0" cy="14" rx="14" ry="11" fill="${RED}" stroke="${INK}" stroke-width="5"/>

                  <!-- Mouth shapes (opacity toggled) -->
                  <g class="mouths" transform="translate(0,44)">
                    <path data-mouth="closed" d="M-24 0 Q0 6 24 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
                    <path data-mouth="small" opacity="0" d="M-14 -4 Q0 14 14 -4 Z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
                    <path data-mouth="wide" opacity="0" d="M-30 -6 Q0 28 30 -6 Z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
                    <ellipse data-mouth="o" opacity="0" cx="0" cy="4" rx="15" ry="18" fill="${INK}" stroke="${INK}" stroke-width="4"/>
                    <path data-mouth="smile" opacity="0" d="M-34 -6 Q0 26 34 -6" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
                    <path data-mouth="frown" opacity="0" d="M-28 10 Q0 -12 28 10" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
                  </g>

                  <!-- Handlebar mustache -->
                  <path d="M0 24 Q-22 14 -44 30 Q-58 38 -64 26 Q-50 48 -24 38 Q-8 32 0 28 Q8 32 24 38 Q50 48 64 26 Q58 38 44 30 Q22 14 0 24 Z" fill="${INK}"/>

                  <!-- Tilted Bowler Hat (outer static placement, inner animated!) -->
                  <g transform="translate(6,-62) rotate(5)">
                    <g id="${id}-hat">
                      <path d="M-64 0 C-66 -72 66 -72 64 0 Z" fill="${COAL}" stroke="${INK}" stroke-width="7"/>
                      <rect x="-62" y="-20" width="124" height="16" rx="4" fill="${hatBand}" stroke="${INK}" stroke-width="4"/>
                      <path d="M-32 -44 Q-12 -56 12 -50" fill="none" stroke="${CREAM}" stroke-width="5" stroke-linecap="round" opacity="0.28"/>
                      <ellipse cx="0" cy="2" rx="92" ry="17" fill="${COAL}" stroke="${INK}" stroke-width="7"/>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    `;
  }

  const FACES = {
    neutral:  { tilt: 0,   lift: 0,   eye: 1.0,  look: [0, 0],    mouth: 'closed' },
    happy:    { tilt: 4,   lift: -8,  eye: 1.02, look: [0, 0],    mouth: 'smile'  },
    shocked:  { tilt: 8,   lift: -22, eye: 1.24, look: [0, -2],   mouth: 'o'      },
    worried:  { tilt: 16,  lift: -8,  eye: 0.96, look: [0, 5],    mouth: 'frown'  },
    angry:    { tilt: -16, lift: 4,   eye: 0.92, look: [0, 0],    mouth: 'frown'  },
    smug:     { tilt: -6,  lift: -4,  eye: 0.85, look: [6, 0],    mouth: 'smile'  },
    thinking: { tilt: 9,   lift: -10, eye: 1.0,  look: [7, -6],   mouth: 'small'  }
  };

  function rig(tl, root, id) {
    const q = (s) => root.querySelector(s);
    const qa = (s) => [...root.querySelectorAll(s)];
    const el = (p) => q('#' + id + '-' + p);
    const all = (s) => qa('#' + id + ' ' + s);
    const rand = mulberry32(id.split('').reduce((a, c) => a + c.charCodeAt(0) * 13, 17));

    tl.set(all('.lid'), { scaleY: 0, transformOrigin: '50% 0%' }, 0);

    const api = {
      rand,
      mouth(t, shape) {
        all('[data-mouth]').forEach((m) => {
          tl.set(m, { opacity: m.dataset.mouth === shape ? 1 : 0 }, t);
        });
      },
      face(t, name, how) {
        how = how || 'take';
        const f = FACES[name] || FACES.neutral;
        const k = how === 'set' ? 0 : 1;
        const at = t + (how === 'take' ? 0.08 : 0);
        if (how === 'take') {
          tl.to(el('squash'), { scaleY: 0.92, scaleX: 1.07, duration: 0.08, ease: 'power2.in', transformOrigin: '50% 100%' }, t)
            .to(el('squash'), { scaleY: 1.0, scaleX: 1.0, duration: 0.36, ease: 'elastic.out(1, 0.5)' }, at);
        }
        tl.to(all('.brow-l'), { rotation: -f.tilt, y: f.lift, duration: 0.16 * k, ease: 'back.out(2)', transformOrigin: '50% 50%' }, at)
          .to(all('.brow-r'), { rotation: f.tilt, y: f.lift, duration: 0.16 * k, ease: 'back.out(2)', transformOrigin: '50% 50%' }, at + 0.02 * k)
          .to(all('.eye'), { scale: f.eye, duration: 0.15 * k, ease: 'back.out(2)', transformOrigin: '50% 50%' }, at)
          .to(all('.pupil'), { x: f.look[0], y: f.look[1], duration: 0.12 * k, ease: 'power2.out' }, at);
        api.mouth(at, f.mouth);
      },
      blink(t) {
        tl.to(all('.lid'), { scaleY: 1, duration: 0.045, ease: 'power2.in', transformOrigin: '50% 0%' }, t)
          .to(all('.lid'), { scaleY: 0, duration: 0.075, ease: 'power2.out', transformOrigin: '50% 0%' }, t + 0.06);
      },
      blinks(t0, t1) {
        for (let t = t0 + 0.55 + rand() * 1.1; t < t1 - 0.25; t += 2.1 + rand() * 2.0) {
          api.blink(t);
        }
      },
      idle(t0, t1, period) {
        period = period || 1.1;
        const maxCycles = Math.max(1, Math.floor((t1 - t0) / period));
        const safeRepeat = Math.max(1, maxCycles * 2 - 3);
        tl.to(el('breath'), {
          scaleY: 1.035,
          scaleX: 0.985,
          duration: period / 2,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: safeRepeat,
          transformOrigin: '50% 100%'
        }, t0);
      },
      talk(words, sceneStart, sceneEnd, rest) {
        rest = rest || 'closed';
        const local = words
          .filter((w) => w.e > sceneStart && w.s < sceneEnd)
          .map((w) => ({ text: w.w, start: Math.max(0, w.s - sceneStart), end: Math.max(0.05, w.e - sceneStart) }));
        local.forEach((w, i) => {
          const vowels = w.text.toLowerCase().match(/[aeiouáéíóúü]+/g) || ['a'];
          const step = (w.end - w.start) / vowels.length;
          vowels.forEach((v, k) => {
            const shape = /[aá]/.test(v) ? 'wide' : /[oóuúü]/.test(v) ? 'o' : 'small';
            api.mouth(w.start + k * step, shape);
          });
          const next = local[i + 1];
          if (!next || next.start - w.end > 0.09) api.mouth(w.end, rest);
        });
      },
      hatPop(t, h) {
        h = h || 44;
        tl.to(el('hat'), { y: -h, rotation: -12, duration: 0.14, ease: 'power3.out', transformOrigin: '50% 100%' }, t)
          .to(el('hat'), { y: 0, rotation: 0, duration: 0.34, ease: 'elastic.out(1, 0.45)', transformOrigin: '50% 100%' }, t + 0.14);
      },
      armSwing(side, t, deg, dur, ease) {
        const origin = side === 'l' ? '-76px -230px' : '76px -230px';
        tl.to(el('arm-' + side), { rotation: deg, duration: dur || 0.22, ease: ease || 'back.out(1.7)', svgOrigin: side === 'l' ? '-76 -230' : '76 -230' }, t);
      },
      jump(t, h) {
        h = h || 120;
        tl.to(el('squash'), { scaleY: 0.82, scaleX: 1.15, duration: 0.1, ease: 'power2.in', transformOrigin: '50% 100%' }, t)
          .to(el('squash'), { scaleY: 1.12, scaleX: 0.9, duration: 0.1, ease: 'power2.out' }, t + 0.1)
          .to(el('lift'), { y: -h, duration: 0.24, ease: 'power2.out' }, t + 0.1)
          .to(el('squash'), { scaleY: 1, scaleX: 1, duration: 0.16, ease: 'sine.out' }, t + 0.2)
          .to(el('lift'), { y: 0, duration: 0.22, ease: 'power2.in' }, t + 0.34)
          .to(el('squash'), { scaleY: 0.82, scaleX: 1.18, duration: 0.06, ease: 'power2.out' }, t + 0.56)
          .to(el('squash'), { scaleY: 1, scaleX: 1, duration: 0.38, ease: 'elastic.out(1, 0.45)' }, t + 0.62)
          .to(el('shadow'), { scale: 0.65, opacity: 0.22, duration: 0.24, ease: 'power2.out', transformOrigin: '50% 50%' }, t + 0.1)
          .to(el('shadow'), { scale: 1, opacity: 0.48, duration: 0.22, ease: 'power2.in' }, t + 0.34);
      },
      walk(t0, t1, x0, x1, stride) {
        stride = stride || 0.28;
        tl.fromTo(q('#' + id), { x: x0 }, { x: x1, duration: t1 - t0, ease: 'none' }, t0);
        for (let k = 0, t = t0; t + stride <= t1 + 0.01; k++, t += stride) {
          const s = k % 2 ? 1 : -1;
          tl.to(el('lift'), { y: -16, duration: stride / 2, ease: 'sine.out' }, t)
            .to(el('lift'), { y: 0, duration: stride / 2, ease: 'sine.in' }, t + stride / 2)
            .to(el('leg-l'), { rotation: 24 * s, duration: stride, ease: 'sine.inOut', svgOrigin: '-38 -122' }, t)
            .to(el('leg-r'), { rotation: -24 * s, duration: stride, ease: 'sine.inOut', svgOrigin: '38 -122' }, t);
        }
      },
      gateWeave(camEl, dur, seed) {
        const wr = mulberry32(seed || 99);
        const steps = Math.floor(dur * 10);
        for (let i = 0; i < steps; i++) {
          tl.set(camEl, { x: +((wr() - 0.5) * 2.2).toFixed(2), y: +((wr() - 0.5) * 2.2).toFixed(2) }, i / 10);
        }
      },
      sweat(layer, x, y, at, count, seed) {
        const sr = mulberry32(seed || 33);
        const ns = 'http://www.w3.org/2000/svg';
        count = count || 4;
        for (let i = 0; i < count; i++) {
          const dir = i % 2 === 0 ? 1 : -1;
          const drop = document.createElementNS(ns, 'path');
          drop.setAttribute('d', 'M0 -14 C10 0 10 14 0 14 C-10 14 -10 0 0 -14 Z');
          drop.setAttribute('fill', '#7EE0F6');
          drop.setAttribute('stroke', INK);
          drop.setAttribute('stroke-width', '3.5');
          drop.setAttribute('opacity', '0');
          layer.appendChild(drop);
          const delay = at + i * 0.09;
          tl.fromTo(drop,
            { x, y, scale: 0.4, opacity: 0, rotation: dir * -25 },
            { x: x + dir * (65 + sr() * 75), y: y - 55 - sr() * 45, scale: 1.0, opacity: 1, duration: 0.22, ease: 'power2.out', immediateRender: false },
            delay
          ).to(drop,
            { y: y + 115 + sr() * 55, x: x + dir * (110 + sr() * 95), scale: 0.3, opacity: 0, duration: 0.32, ease: 'power2.in' },
            delay + 0.22
          );
        }
      },
      dustPuff(layer, x, y, at, count, color, seed) {
        const sr = mulberry32(seed || 51);
        const ns = 'http://www.w3.org/2000/svg';
        color = color || CREAM;
        count = count || 6;
        for (let i = 0; i < count; i++) {
          const c = document.createElementNS(ns, 'circle');
          const r = 18 + sr() * 20;
          c.setAttribute('r', String(r));
          c.setAttribute('fill', color);
          c.setAttribute('stroke', INK);
          c.setAttribute('stroke-width', '4');
          c.setAttribute('opacity', '0');
          layer.appendChild(c);
          const dir = i % 2 === 0 ? -1 : 1;
          tl.fromTo(c,
            { x, y, scale: 0.25, opacity: 0.92 },
            { x: x + dir * (40 + sr() * 120), y: y - 16 - sr() * 55, scale: 1.15, opacity: 0, duration: 0.42 + sr() * 0.14, ease: 'power2.out', immediateRender: false },
            at + i * 0.02
          );
        }
      }
    };
    return api;
  }

  window.ToonRig = {
    INK, CREAM, CREAM_SHADE, RED, AMBER, JADE, JADE_DARK, COAL, STEEL,
    mulberry32, buildStageSVG, buildFilmOverlay, buildDonSVG, rig
  };
})();
