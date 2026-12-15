// fx-kit.js — Seek-safe procedural VFX engine for HyperFrames GSAP timelines.
// Inspired by mo.js (Burst, Shape, Shockwave, Swirl), engineered 100% deterministic for frame-by-frame
// HyperFrames rendering without requestAnimationFrame, unseeded Math.random(), or external runtime deps.
//
// All SVG layers created by FX carry data-layout-ignore="true" so HyperFrames layout/occlusion lint
// ignores transient particle bursts and speed lines over content.
//
// Usage in a HyperFrames composition:
//   <script src="assets/gsap.min.js"></script>
//   <script src="assets/motion-kit.js"></script>
//   <script src="assets/fx-kit.js"></script>
//   const svg = FX.ensureLayer('#root', 'fx-layer', 1080, 1920);
//   FX.burst(tl, svg, 540, 960, 1.25, { color: '#55d099', count: 12, radius: 160 });
//   FX.shockwave(tl, svg, 540, 960, 1.25, { color: '#a4cebb', toR: 220 });
//   FX.cameraPunch(tl, '#cam', 1.25, { scale: 1.07, intensity: 10 });

(function (root) {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  function getGsap(tl) {
    if (typeof gsap !== 'undefined') return gsap;
    if (root && root.gsap) return root.gsap;
    if (tl && tl.constructor && typeof tl.constructor.to === 'function') return tl.constructor;
    return null;
  }

  function resolveEl(target, doc) {
    if (!target) return null;
    if (typeof target === 'string') {
      var d = doc || (typeof document !== 'undefined' ? document : null);
      return d ? d.querySelector(target) : null;
    }
    return target;
  }

  function getDoc(el) {
    if (el && el.ownerDocument) return el.ownerDocument;
    if (typeof document !== 'undefined') return document;
    return null;
  }

  function svgEl(doc, tag, attrs) {
    var node = doc.createElementNS(SVG_NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        node.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    return node;
  }

  // Mulberry32 seeded PRNG: completely deterministic across play, scrub, and frame-exact renders.
  function rand(seed) {
    var s = (seed === undefined ? 1 : seed) >>> 0;
    return function () {
      s = (s + 0x6d2b79f5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Ensures a dedicated non-blocking overlay SVG layer inside parent with data-layout-ignore="true".
  function ensureLayer(parent, id, w, h) {
    var layerId = id || 'fx-layer';
    var width = w || 1080;
    var height = h || 1920;
    var doc = typeof document !== 'undefined' ? document : (parent && parent.ownerDocument);
    var host = resolveEl(parent || '#root', doc) || (doc && doc.body);
    if (!doc || !host) return null;
    if (host.ownerDocument) doc = host.ownerDocument;

    var existing = doc.getElementById ? doc.getElementById(layerId) : null;
    if (existing) return existing;

    var svg = svgEl(doc, 'svg', {
      id: layerId,
      viewBox: '0 0 ' + width + ' ' + height,
      preserveAspectRatio: 'xMidYMid slice',
      'data-layout-ignore': 'true',
      'data-layout-allow-overflow': 'true',
      'aria-hidden': 'true'
    });
    svg.style.position = 'absolute';
    svg.style.inset = '0';
    svg.style.width = '100%';
    svg.style.height = '100%';
    svg.style.pointerEvents = 'none';
    svg.style.overflow = 'visible';
    svg.style.zIndex = '40';
    host.appendChild(svg);
    return svg;
  }

  function armGroup(tl, grp, at, dur) {
    if (at > 0) {
      tl.set(grp, { opacity: 0 }, 0);
    }
    tl.set(grp, { opacity: 1 }, at);
    tl.set(grp, { opacity: 0 }, at + dur);
  }

  // 1. Radial geometric burst (mo.js Burst style)
  function burst(tl, svgInput, x, y, at, opts) {
    var o = opts || {};
    var svg = resolveEl(svgInput);
    var doc = getDoc(svg);
    if (!tl || !svg || !doc) return null;

    var count = o.count || 10;
    var radius = o.radius !== undefined ? o.radius : 120;
    var innerRadius = o.innerRadius !== undefined ? o.innerRadius : 20;
    var shape = o.shape || 'mixed';
    var color = o.color || '#55d099';
    var colors = Array.isArray(o.colors) && o.colors.length ? o.colors : [color];
    var strokeWidth = o.strokeWidth !== undefined ? o.strokeWidth : 4;
    var size = o.size !== undefined ? o.size : 14;
    var dur = o.duration !== undefined ? o.duration : 0.45;
    var spin = o.spin !== undefined ? o.spin : 0;
    var rng = rand(o.seed !== undefined ? o.seed : 1);

    var grp = svgEl(doc, 'g', {
      class: 'fx-burst',
      'data-layout-ignore': 'true',
      transform: 'translate(' + x + ' ' + y + ')'
    });
    svg.appendChild(grp);
    armGroup(tl, grp, at, dur);

    if (spin) {
      tl.fromTo(grp, { rotation: 0, svgOrigin: x + ' ' + y }, { rotation: spin, duration: dur, ease: 'expo.out' }, at);
    }

    var kinds = ['line', 'circle', 'cross', 'triangle'];
    for (var i = 0; i < count; i++) {
      var baseAngle = (Math.PI * 2 * i) / count;
      var angle = baseAngle + (rng() - 0.5) * (0.28 / Math.max(1, count / 8));
      var c = colors[i % colors.length];
      var kind = shape === 'mixed' ? kinds[i % kinds.length] : shape;
      var r0 = innerRadius + rng() * Math.max(0, innerRadius * 0.35);
      var r1 = radius * (0.82 + rng() * 0.36);

      var x0 = Math.cos(angle) * r0;
      var y0 = Math.sin(angle) * r0;
      var x1 = Math.cos(angle) * r1;
      var y1 = Math.sin(angle) * r1;

      var el;
      if (kind === 'line') {
        var len = size * (0.8 + rng() * 0.6);
        var deg = (angle * 180) / Math.PI;
        el = svgEl(doc, 'line', {
          x1: (-len * 0.5).toFixed(2),
          y1: '0',
          x2: (len * 0.5).toFixed(2),
          y2: '0',
          stroke: c,
          'stroke-width': strokeWidth,
          'stroke-linecap': 'round'
        });
        tl.fromTo(
          el,
          { x: x0, y: y0, rotation: deg, scaleX: 0.4, opacity: 1 },
          { x: x1, y: y1, rotation: deg, scaleX: 1.25, opacity: 0, duration: dur, ease: 'expo.out', transformOrigin: '50% 50%' },
          at
        );
      } else if (kind === 'cross') {
        var half = size * 0.45;
        el = svgEl(doc, 'path', {
          d: 'M' + (-half) + ' 0 L' + half + ' 0 M0 ' + (-half) + ' L0 ' + half,
          stroke: c,
          'stroke-width': strokeWidth,
          'stroke-linecap': 'round',
          fill: 'none'
        });
        tl.fromTo(
          el,
          { x: x0, y: y0, scale: 0.5, rotation: 0, opacity: 1 },
          { x: x1, y: y1, scale: 1.15, rotation: (rng() > 0.5 ? 90 : -90), opacity: 0, duration: dur, ease: 'expo.out', transformOrigin: '50% 50%' },
          at
        );
      } else if (kind === 'triangle') {
        var tr = size * 0.55;
        el = svgEl(doc, 'polygon', {
          points: '0,' + (-tr) + ' ' + (tr * 0.866).toFixed(2) + ',' + (tr * 0.5).toFixed(2) + ' ' + (-tr * 0.866).toFixed(2) + ',' + (tr * 0.5).toFixed(2),
          fill: 'none',
          stroke: c,
          'stroke-width': Math.max(2, strokeWidth * 0.8),
          'stroke-linejoin': 'round'
        });
        tl.fromTo(
          el,
          { x: x0, y: y0, scale: 0.6, rotation: 0, opacity: 1 },
          { x: x1, y: y1, scale: 0.15, rotation: (rng() > 0.5 ? 140 : -140), opacity: 0, duration: dur, ease: 'expo.out', transformOrigin: '50% 50%' },
          at
        );
      } else {
        var cr = Math.max(2, size * 0.35);
        el = svgEl(doc, 'circle', {
          cx: '0',
          cy: '0',
          r: cr.toFixed(2),
          fill: c
        });
        tl.fromTo(
          el,
          { x: x0, y: y0, scale: 0.9, opacity: 1 },
          { x: x1, y: y1, scale: 0.08, opacity: 0, duration: dur, ease: 'expo.out', transformOrigin: '50% 50%' },
          at
        );
      }
      grp.appendChild(el);
    }

    return grp;
  }

  // 2. Concentric expanding shockwave rings
  function shockwave(tl, svgInput, x, y, at, opts) {
    var o = opts || {};
    var svg = resolveEl(svgInput);
    var doc = getDoc(svg);
    if (!tl || !svg || !doc) return null;

    var rings = o.rings !== undefined ? o.rings : 2;
    var fromR = o.fromR !== undefined ? o.fromR : 12;
    var toR = o.toR !== undefined ? o.toR : 180;
    var color = o.color || '#55d099';
    var strokeWidth = o.strokeWidth !== undefined ? o.strokeWidth : 6;
    var dur = o.duration !== undefined ? o.duration : 0.5;
    var stagger = o.stagger !== undefined ? o.stagger : 0.07;
    var dashArray = o.dashArray || '';

    var grp = svgEl(doc, 'g', {
      class: 'fx-shockwave',
      'data-layout-ignore': 'true'
    });
    svg.appendChild(grp);
    var totalDur = dur + Math.max(0, rings - 1) * stagger;
    armGroup(tl, grp, at, totalDur);

    var baseScale = fromR / Math.max(1, toR);
    for (var i = 0; i < rings; i++) {
      var attrs = {
        cx: x,
        cy: y,
        r: toR,
        fill: 'none',
        stroke: color,
        'stroke-width': strokeWidth
      };
      if (dashArray) attrs['stroke-dasharray'] = dashArray;
      var circle = svgEl(doc, 'circle', attrs);
      grp.appendChild(circle);

      var tStart = at + i * stagger;
      if (tStart > 0) {
        tl.set(circle, { opacity: 0 }, 0);
      }
      tl.fromTo(
        circle,
        { scale: baseScale, opacity: 0.95, strokeWidth: strokeWidth, svgOrigin: x + ' ' + y },
        { scale: 1, opacity: 0, strokeWidth: 0.5, duration: dur, ease: 'expo.out' },
        tStart
      );
    }

    return grp;
  }

  // 3. Radial or directional comic/kinetic speed lines
  function speedLines(tl, svgInput, at, opts) {
    var o = opts || {};
    var svg = resolveEl(svgInput);
    var doc = getDoc(svg);
    if (!tl || !svg || !doc) return null;

    var mode = o.mode || 'radial';
    var dir = o.dir !== undefined ? o.dir : -1;
    var count = o.count !== undefined ? o.count : 18;
    var color = o.color || '#ffffff';
    var peakOpacity = o.opacity !== undefined ? o.opacity : 0.35;
    var dur = o.duration !== undefined ? o.duration : 0.32;
    var width = o.width !== undefined ? o.width : 1080;
    var height = o.height !== undefined ? o.height : 1920;
    var rng = rand(o.seed !== undefined ? o.seed : 7);

    var grp = svgEl(doc, 'g', {
      class: 'fx-speed-lines',
      'data-layout-ignore': 'true'
    });
    svg.appendChild(grp);
    armGroup(tl, grp, at, dur);

    var cx = o.cx !== undefined ? o.cx : width * 0.5;
    var cy = o.cy !== undefined ? o.cy : height * 0.5;
    var maxR = Math.hypot(width, height) * 0.62;

    for (var i = 0; i < count; i++) {
      var line;
      var delay = rng() * Math.min(0.06, dur * 0.2);
      var lineDur = dur - delay;

      if (mode === 'horizontal') {
        var yPos = (0.06 + 0.88 * rng()) * height;
        var lenH = width * (0.25 + rng() * 0.45);
        var startX = dir < 0 ? width + lenH : -lenH;
        var endX = dir < 0 ? -lenH : width + lenH;
        line = svgEl(doc, 'line', {
          x1: '0',
          y1: yPos.toFixed(1),
          x2: lenH.toFixed(1),
          y2: yPos.toFixed(1),
          stroke: color,
          'stroke-width': (2 + rng() * 5).toFixed(1),
          'stroke-linecap': 'round'
        });
        grp.appendChild(line);
        tl.fromTo(
          line,
          { x: startX, opacity: 0 },
          { x: endX, opacity: peakOpacity, duration: lineDur * 0.55, ease: 'power3.in' },
          at + delay
        );
        tl.to(line, { opacity: 0, duration: lineDur * 0.45, ease: 'none' }, at + delay + lineDur * 0.55);
      } else if (mode === 'vertical') {
        var xPos = (0.06 + 0.88 * rng()) * width;
        var lenV = height * (0.22 + rng() * 0.4);
        var startY = dir < 0 ? height + lenV : -lenV;
        var endY = dir < 0 ? -lenV : height + lenV;
        line = svgEl(doc, 'line', {
          x1: xPos.toFixed(1),
          y1: '0',
          x2: xPos.toFixed(1),
          y2: lenV.toFixed(1),
          stroke: color,
          'stroke-width': (2 + rng() * 5).toFixed(1),
          'stroke-linecap': 'round'
        });
        grp.appendChild(line);
        tl.fromTo(
          line,
          { y: startY, opacity: 0 },
          { y: endY, opacity: peakOpacity, duration: lineDur * 0.55, ease: 'power3.in' },
          at + delay
        );
        tl.to(line, { opacity: 0, duration: lineDur * 0.45, ease: 'none' }, at + delay + lineDur * 0.55);
      } else {
        var ang = (Math.PI * 2 * i) / count + (rng() - 0.5) * 0.14;
        var rInner = maxR * (0.34 + rng() * 0.16);
        var rOuter = maxR * (0.85 + rng() * 0.25);
        var xA = cx + Math.cos(ang) * rInner;
        var yA = cy + Math.sin(ang) * rInner;
        var xB = cx + Math.cos(ang) * rOuter;
        var yB = cy + Math.sin(ang) * rOuter;
        line = svgEl(doc, 'line', {
          x1: xA.toFixed(1),
          y1: yA.toFixed(1),
          x2: xB.toFixed(1),
          y2: yB.toFixed(1),
          stroke: color,
          'stroke-width': (2 + rng() * 5.5).toFixed(1),
          'stroke-linecap': 'round'
        });
        grp.appendChild(line);
        var dx = Math.cos(ang) * 90;
        var dy = Math.sin(ang) * 90;
        tl.fromTo(
          line,
          { x: 0, y: 0, opacity: peakOpacity, scale: 0.92, svgOrigin: cx + ' ' + cy },
          { x: dx, y: dy, opacity: 0, scale: 1.08, duration: lineDur, ease: 'expo.out' },
          at + delay
        );
      }
    }

    return grp;
  }

  // 4. Deterministic camera punch-in + decaying micro-shake
  function cameraPunch(tl, camElInput, at, opts) {
    var o = opts || {};
    var camEl = resolveEl(camElInput);
    if (!tl || !camEl) return null;

    var scale = o.scale !== undefined ? o.scale : 1.08;
    var returnScale = o.returnScale !== undefined ? o.returnScale : 1.0;
    var intensity = o.intensity !== undefined ? o.intensity : 10;
    var shakes = o.shakes !== undefined ? o.shakes : 4;
    var dur = o.duration !== undefined ? o.duration : 0.34;
    var rng = rand(o.seed !== undefined ? o.seed : 3);

    var punchDur = Math.min(0.11, dur * 0.32);
    var settleDur = Math.max(0.08, dur - punchDur);

    tl.to(
      camEl,
      {
        scale: scale,
        x: (rng() - 0.5) * intensity * 1.4,
        y: (rng() - 0.5) * intensity * 1.4,
        rotation: (rng() - 0.5) * 1.2,
        duration: punchDur,
        ease: 'power2.out'
      },
      at
    );

    var stepCount = Math.max(1, shakes);
    var stepDur = settleDur / (stepCount + 1);
    for (var i = 0; i < stepCount; i++) {
      var decay = 1 - (i + 1) / (stepCount + 1);
      var t = at + punchDur + i * stepDur;
      tl.to(
        camEl,
        {
          x: (rng() - 0.5) * 2 * intensity * decay,
          y: (rng() - 0.5) * 2 * intensity * decay,
          rotation: (rng() - 0.5) * 1.4 * decay,
          scale: returnScale + (scale - returnScale) * decay * 0.65,
          duration: stepDur,
          ease: 'power1.out'
        },
        t
      );
    }

    tl.to(
      camEl,
      {
        x: 0,
        y: 0,
        rotation: 0,
        scale: returnScale,
        duration: stepDur,
        ease: 'expo.out'
      },
      at + punchDur + stepCount * stepDur
    );

    return camEl;
  }

  // 5. Physical squash-and-stretch landing
  function squashImpact(tl, elInput, at, opts) {
    var o = opts || {};
    var el = resolveEl(elInput);
    if (!tl || !el) return null;

    var scaleX = o.scaleX !== undefined ? o.scaleX : 1.22;
    var scaleY = o.scaleY !== undefined ? o.scaleY : 0.78;
    var dropY = o.dropY !== undefined ? o.dropY : -40;
    var dur = o.duration !== undefined ? o.duration : 0.36;
    var origin = o.transformOrigin || '50% 100%';

    var tFall = dur * 0.28;
    var tSquash = dur * 0.22;
    var tRebound = dur * 0.25;
    var tSettle = dur * 0.25;

    tl.fromTo(
      el,
      { y: dropY, scaleX: 0.92, scaleY: 1.08, transformOrigin: origin },
      { y: 0, scaleX: 0.96, scaleY: 1.04, duration: tFall, ease: 'power2.in', transformOrigin: origin },
      at
    );
    tl.to(
      el,
      { scaleX: scaleX, scaleY: scaleY, y: 0, duration: tSquash, ease: 'power2.out', transformOrigin: origin },
      at + tFall
    );
    tl.to(
      el,
      { scaleX: 0.95, scaleY: 1.06, y: -4, duration: tRebound, ease: 'power2.out', transformOrigin: origin },
      at + tFall + tSquash
    );
    tl.to(
      el,
      { scaleX: 1, scaleY: 1, y: 0, duration: tSettle, ease: 'power3.out', transformOrigin: origin },
      at + tFall + tSquash + tRebound
    );

    return el;
  }

  // 6. Seeded spark scatter along a list of {x, y} waypoints
  function sparkTrail(tl, svgInput, points, at, opts) {
    var o = opts || {};
    var svg = resolveEl(svgInput);
    var doc = getDoc(svg);
    if (!tl || !svg || !doc || !Array.isArray(points) || !points.length) return null;

    var count = o.count !== undefined ? o.count : 16;
    var color = o.color || '#55d099';
    var size = o.size !== undefined ? o.size : 8;
    var spread = o.spread !== undefined ? o.spread : 36;
    var dur = o.duration !== undefined ? o.duration : 0.55;
    var rng = rand(o.seed !== undefined ? o.seed : 11);

    var grp = svgEl(doc, 'g', {
      class: 'fx-spark-trail',
      'data-layout-ignore': 'true'
    });
    svg.appendChild(grp);
    armGroup(tl, grp, at, dur);

    var lifeSpan = Math.min(dur * 0.55, 0.28);
    var staggerWindow = Math.max(0.01, dur - lifeSpan);

    for (var i = 0; i < count; i++) {
      var u = count > 1 ? i / (count - 1) : 0;
      var pt = points[Math.min(points.length - 1, Math.floor(u * (points.length - 1)))];
      var ox = (rng() - 0.5) * spread * 0.5;
      var oy = (rng() - 0.5) * spread * 0.5;
      var dx = (rng() - 0.5) * spread * 2;
      var dy = (rng() - 0.5) * spread * 2 - spread * 0.25;
      var r = Math.max(1.8, size * (0.35 + rng() * 0.45));

      var dot = svgEl(doc, 'circle', {
        cx: (pt.x + ox).toFixed(1),
        cy: (pt.y + oy).toFixed(1),
        r: r.toFixed(1),
        fill: color
      });
      grp.appendChild(dot);

      var tSpark = at + u * staggerWindow;
      if (tSpark > 0) tl.set(dot, { opacity: 0 }, 0);
      tl.fromTo(
        dot,
        { x: 0, y: 0, scale: 1, opacity: 0.95 },
        { x: dx, y: dy, scale: 0.05, opacity: 0, duration: lifeSpan, ease: 'expo.out' },
        tSpark
      );
    }

    return grp;
  }

  // 7. Kinetic stroke draw-in underline / strike emphasis
  function accentUnderline(tl, svgInput, x1, y1, x2, y2, at, opts) {
    var o = opts || {};
    var svg = resolveEl(svgInput);
    var doc = getDoc(svg);
    if (!tl || !svg || !doc) return null;

    var color = o.color || '#55d099';
    var strokeWidth = o.strokeWidth !== undefined ? o.strokeWidth : 8;
    var curveOffset = o.curve !== undefined ? o.curve : 12;
    var dur = o.duration !== undefined ? o.duration : 0.32;

    var mx = (x1 + x2) * 0.5;
    var my = (y1 + y2) * 0.5 - curveOffset;
    var d = 'M' + x1 + ' ' + y1 + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + x2 + ' ' + y2;
    var approxLen = Math.hypot(x2 - x1, y2 - y1) * 1.15 + Math.abs(curveOffset) * 2;

    var path = svgEl(doc, 'path', {
      class: 'fx-underline',
      'data-layout-ignore': 'true',
      d: d,
      fill: 'none',
      stroke: color,
      'stroke-width': strokeWidth,
      'stroke-linecap': 'round',
      'stroke-dasharray': approxLen.toFixed(1),
      'stroke-dashoffset': approxLen.toFixed(1)
    });
    svg.appendChild(path);

    if (at > 0) tl.set(path, { opacity: 0 }, 0);
    tl.fromTo(
      path,
      { strokeDashoffset: approxLen, opacity: 1 },
      { strokeDashoffset: 0, opacity: 1, duration: dur, ease: 'expo.out' },
      at
    );

    return path;
  }

  // 8. Seek-safe numeric counter roll
  function counterRoll(tl, elInput, fromVal, toVal, at, opts) {
    var o = opts || {};
    var el = resolveEl(elInput);
    if (!tl || !el) return null;

    var prefix = o.prefix || '';
    var suffix = o.suffix || '';
    var decimals = o.decimals !== undefined ? o.decimals : 0;
    var dur = o.duration !== undefined ? o.duration : 0.7;
    var ease = o.ease || 'power3.out';
    var formatter = typeof o.formatter === 'function' ? o.formatter : null;

    var proxy = { v: fromVal };
    function renderValue() {
      var txt = formatter
        ? formatter(proxy.v)
        : prefix + proxy.v.toFixed(decimals) + suffix;
      el.textContent = txt;
    }

    renderValue();
    tl.fromTo(
      proxy,
      { v: fromVal },
      {
        v: toVal,
        duration: dur,
        ease: ease,
        onUpdate: renderValue
      },
      at
    );

    return el;
  }

  var FX = {
    rand: rand,
    ensureLayer: ensureLayer,
    burst: burst,
    shockwave: shockwave,
    speedLines: speedLines,
    cameraPunch: cameraPunch,
    squashImpact: squashImpact,
    sparkTrail: sparkTrail,
    accentUnderline: accentUnderline,
    counterRoll: counterRoll
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = FX;
  }
  if (root) {
    root.FX = FX;
  }
  getGsap;
})(typeof window !== 'undefined' ? window : globalThis);
