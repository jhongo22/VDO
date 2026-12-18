/* Deterministic precision gear & horology SVG generator (seek-safe, zero Math.random/rAF) */
(function (global) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, parent) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const k in attrs) {
        if (attrs[k] !== undefined && attrs[k] !== null) node.setAttribute(k, String(attrs[k]));
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  /**
   * Builds a crisp trapezoidal/involute-inspired mechanical gear tooth path centered at (0,0).
   * Exact pitch radius = (module * teeth) / 2.
   */
  function gearPath(teeth, mod, opts) {
    opts = opts || {};
    const rPitch = (mod * teeth) / 2;
    const addendum = opts.addendum !== undefined ? opts.addendum : mod * 0.92;
    const dedendum = opts.dedendum !== undefined ? opts.dedendum : mod * 1.12;
    const rOut = rPitch + addendum;
    const rRoot = Math.max(8, rPitch - dedendum);
    const step = (Math.PI * 2) / teeth;
    // Slight angular fractions give authentic machined tooth flanks
    const aRoot1 = -step * 0.29;
    const aTip1 = -step * 0.145;
    const aTip2 = step * 0.145;
    const aRoot2 = step * 0.29;
    const pts = [];

    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const p1 = [Math.cos(a0 + aRoot1) * rRoot, Math.sin(a0 + aRoot1) * rRoot];
      const p2 = [Math.cos(a0 + aTip1) * rOut, Math.sin(a0 + aTip1) * rOut];
      const p3 = [Math.cos(a0 + aTip2) * rOut, Math.sin(a0 + aTip2) * rOut];
      const p4 = [Math.cos(a0 + aRoot2) * rRoot, Math.sin(a0 + aRoot2) * rRoot];
      pts.push((i === 0 ? 'M ' : 'L ') + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2));
      pts.push('L ' + p2[0].toFixed(2) + ' ' + p2[1].toFixed(2));
      pts.push('L ' + p3[0].toFixed(2) + ' ' + p3[1].toFixed(2));
      pts.push('L ' + p4[0].toFixed(2) + ' ' + p4[1].toFixed(2));
    }
    pts.push('Z');
    return pts.join(' ');
  }

  /**
   * Creates a multi-layer precision watchmaking gear group centered at (cx, cy).
   * Returns { outer, rotor, rim, accentRing, spokes, hub, rPitch, teeth, mod }
   */
  function createGear(parent, cfg) {
    const cx = cfg.cx || 0;
    const cy = cfg.cy || 0;
    const teeth = cfg.teeth || 16;
    const mod = cfg.mod || 10;
    const rPitch = (mod * teeth) / 2;
    const rRimIn = rPitch - mod * 1.95;
    const rHub = cfg.rHub !== undefined ? cfg.rHub : Math.max(20, rRimIn * 0.34);
    const spokeCount = cfg.spokes !== undefined ? cfg.spokes : (teeth >= 14 ? 5 : 4);
    const accent = cfg.accent || '#a4cebb';
    const baseFill = cfg.baseFill || '#101815';
    const stroke = cfg.stroke || '#4a5c54';
    const label = cfg.label || '';

    const outer = el('g', { id: cfg.id || undefined, transform: `translate(${cx} ${cy})` }, parent);
    const rotor = el('g', { class: 'gear-rotor' }, outer);

    // Subtle machined drop backing
    el('circle', { r: rPitch + mod * 0.9, fill: 'rgba(0,0,0,0.42)', cx: 0, cy: 7 }, rotor);

    // Gear body with teeth
    const toothD = gearPath(teeth, mod);
    const body = el('path', {
      d: toothD,
      fill: baseFill,
      stroke: stroke,
      'stroke-width': cfg.strokeWidth || 3.2,
      'stroke-linejoin': 'round'
    }, rotor);

    // Inner recessed ring creating a real open spoked gear wheel
    const cutoutR = Math.max(rHub + 8, rRimIn);
    const innerBg = el('circle', {
      r: cutoutR,
      fill: '#070b09',
      stroke: stroke,
      'stroke-width': 2.2
    }, rotor);

    // Spokes
    const spokesG = el('g', {}, rotor);
    if (spokeCount > 0 && cutoutR > rHub + 16) {
      const spokeW = Math.max(10, Math.min(20, rPitch * 0.14));
      for (let i = 0; i < spokeCount; i++) {
        const ang = (i * 360) / spokeCount;
        const g = el('g', { transform: `rotate(${ang.toFixed(2)})` }, spokesG);
        el('rect', {
          x: (-spokeW / 2).toFixed(1),
          y: (-cutoutR - 1).toFixed(1),
          width: spokeW.toFixed(1),
          height: (cutoutR - rHub + 6).toFixed(1),
          rx: 3,
          fill: baseFill,
          stroke: stroke,
          'stroke-width': 1.8
        }, g);
        // Tiny lightening hole on larger spokes
        if (cutoutR - rHub > 52) {
          el('circle', {
            cx: 0,
            cy: (-(rHub + (cutoutR - rHub) * 0.56)).toFixed(1),
            r: Math.max(3.5, spokeW * 0.22).toFixed(1),
            fill: '#070b09',
            stroke: stroke,
            'stroke-width': 1.2
          }, g);
        }
      }
    }

    // Color-coded functional pitch ring (dashed horology gauge)
    const accentRing = el('circle', {
      r: (rPitch - mod * 1.48).toFixed(1),
      fill: 'none',
      stroke: accent,
      'stroke-width': cfg.accentWidth || 4.5,
      opacity: cfg.accentOpacity !== undefined ? cfg.accentOpacity : 1
    }, rotor);

    // Index tick marks on face to make rotation unmistakably readable
    const ticks = el('g', { opacity: 0.72 }, rotor);
    const tickCount = Math.max(8, teeth);
    for (let i = 0; i < tickCount; i++) {
      const a = (i * Math.PI * 2) / tickCount;
      const r1 = rPitch - mod * 1.05;
      const r2 = rPitch - mod * (i % 2 === 0 ? 1.55 : 1.3);
      el('line', {
        x1: (Math.cos(a) * r1).toFixed(1),
        y1: (Math.sin(a) * r1).toFixed(1),
        x2: (Math.cos(a) * r2).toFixed(1),
        y2: (Math.sin(a) * r2).toFixed(1),
        stroke: i % 4 === 0 ? accent : '#5c6d65',
        'stroke-width': i % 4 === 0 ? 2.4 : 1.4
      }, ticks);
    }

    // Center hub + bolts
    const hub = el('g', {}, rotor);
    el('circle', {
      r: rHub.toFixed(1),
      fill: baseFill,
      stroke: accent,
      'stroke-width': 3.2
    }, hub);
    el('circle', {
      r: Math.max(8, rHub * 0.42).toFixed(1),
      fill: '#050706',
      stroke: '#6c7e76',
      'stroke-width': 2
    }, hub);
    const boltCount = rHub >= 30 ? 4 : 3;
    for (let i = 0; i < boltCount; i++) {
      const a = (i * Math.PI * 2) / boltCount + Math.PI / 4;
      const br = rHub * 0.68;
      el('circle', {
        cx: (Math.cos(a) * br).toFixed(1),
        cy: (Math.sin(a) * br).toFixed(1),
        r: Math.max(2.6, rHub * 0.085).toFixed(1),
        fill: accent
      }, hub);
    }

    // Optional upright label badge (outside rotor so text stays legible while gear spins!)
    let badge = null;
    if (label) {
      const by = cfg.labelOffsetY !== undefined ? cfg.labelOffsetY : (rPitch + mod + 34);
      badge = el('g', { transform: `translate(0 ${by})` }, outer);
      el('text', {
        x: 0,
        y: 0,
        'text-anchor': 'middle',
        fill: cfg.labelColor || accent,
        'font-family': 'JetBrains Mono, monospace',
        'font-weight': 700,
        'font-size': cfg.labelSize || 24,
        'letter-spacing': '0.1em'
      }, badge).textContent = label;
    }

    return {
      outer,
      rotor,
      body,
      innerBg,
      spokes: spokesG,
      accentRing,
      ticks,
      hub,
      badge,
      rPitch,
      teeth,
      mod,
      cx,
      cy,
      setAngle: function (deg) {
        rotor.setAttribute('transform', `rotate(${deg.toFixed(3)})`);
      },
      setColor: function (col, rimStroke, op) {
        accentRing.setAttribute('stroke', col);
        hub.querySelector('circle').setAttribute('stroke', col);
        if (rimStroke) body.setAttribute('stroke', rimStroke);
        if (op !== undefined) accentRing.setAttribute('opacity', String(op));
        if (badge) badge.querySelector('text').setAttribute('fill', col);
      }
    };
  }

  /**
   * Computes exact phase angle (deg) so gear B meshes tooth-into-space with gear A
   * when B sits at angle `contactDeg` relative to A's center.
   */
  function meshPhaseDeg(teethA, teethB, contactDeg, angleADeg) {
    // At contact line from A to B (angle `contactDeg`), A's tooth should meet B's valley (angle `contactDeg + 180`).
    const ratio = teethA / teethB;
    const valleyOffset = 180 / teethB;
    return -angleADeg * ratio + contactDeg * (1 + ratio) + 180 + valleyOffset;
  }

  /**
   * Architectural watchmaker backdrop: obsidian #050706 + fine radial reticle + crisp crosshairs.
   */
  function drawBackdrop(svg, opts) {
    opts = opts || {};
    const w = opts.width || 1080;
    const h = opts.height || 1920;
    const cx = opts.cx || 540;
    const cy = opts.cy || 840;
    const bg = el('g', { id: 'backdrop', 'data-layout-ignore': 'true' }, svg);

    const defs = el('defs', {}, svg);
    const rg = el('radialGradient', { id: opts.gradId || 'bg-mineral', cx: '50%', cy: '44%', r: '62%' }, defs);
    el('stop', { offset: '0%', 'stop-color': opts.centerColor || '#13241c' }, rg);
    el('stop', { offset: '55%', 'stop-color': '#09100d' }, rg);
    el('stop', { offset: '100%', 'stop-color': '#050706' }, rg);

    el('rect', { x: 0, y: 0, width: w, height: h, fill: `url(#${opts.gradId || 'bg-mineral'})` }, bg);

    // Subtle engineering grid
    const step = 90;
    const grid = el('g', { stroke: 'rgba(164,206,187,0.055)', 'stroke-width': 1 }, bg);
    for (let x = 0; x <= w; x += step) {
      el('line', { x1: x, y1: 0, x2: x, y2: h }, grid);
    }
    for (let y = 0; y <= h; y += step) {
      el('line', { x1: 0, y1: y, x2: w, y2: y }, grid);
    }

    // Concentric drafting rings around mechanism center
    const rings = el('g', { fill: 'none', stroke: 'rgba(164,206,187,0.10)', 'stroke-width': 1.4 }, bg);
    [210, 340, 470].forEach((r, idx) => {
      el('circle', {
        cx, cy, r,
        'stroke-dasharray': idx === 1 ? '6 10' : undefined
      }, rings);
    });

    // Fine drafting axis ticks around middle ring
    const axis = el('g', { stroke: 'rgba(164,206,187,0.18)', 'stroke-width': 1.5 }, bg);
    for (let i = 0; i < 36; i++) {
      const a = (i * Math.PI * 2) / 36;
      const major = i % 3 === 0;
      const r1 = 470;
      const r2 = r1 + (major ? 16 : 8);
      el('line', {
        x1: (cx + Math.cos(a) * r1).toFixed(1),
        y1: (cy + Math.sin(a) * r1).toFixed(1),
        x2: (cx + Math.cos(a) * r2).toFixed(1),
        y2: (cy + Math.sin(a) * r2).toFixed(1)
      }, axis);
    }
    return bg;
  }

  /**
   * Exact official Autonomek Keystone A vector path (256x256 viewBox).
   * Always solid #a4cebb on dark backgrounds (branding-mineral-jade.md).
   */
  function createKeystoneA(parent, scale, fill) {
    const g = el('g', { transform: `scale(${scale}) translate(-128 -128)`, fill: fill || '#a4cebb' }, parent);
    el('path', { d: 'M 18 221 L 18 190 L 108 34.12 L 148 34.12 L 198.74 122 L 154.86 122 L 128 75.47 L 61.88 190 L 61.88 221 Z' }, g);
    el('path', { d: 'M 113.84 144 L 211.44 144 L 238 190 L 238 221 L 194.12 221 L 194.12 190 L 187.77 179 L 93.63 179 Z' }, g);
    return g;
  }

  global.Gears = {
    SVG_NS,
    el,
    gearPath,
    createGear,
    meshPhaseDeg,
    drawBackdrop,
    createKeystoneA
  };
})(window);
