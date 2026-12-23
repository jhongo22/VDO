/* beto.js · muñecos articulados en Canvas 2D, dibujados como función pura del tiempo.
   Línea que «hierve» a 8 dibujos/s, extremidades con cinemática inversa y pies plantados. */
(function () {
  const C = { ink: '#1B2430', cream: '#FFF6E4', jade: '#35C08A', jadeD: '#1F8E66', coral: '#FF6A5A', sun: '#FFC555', blue: '#3A63D8', sky: '#BDE7F2', lila: '#B9A7F0', wood: '#C98352', gray: '#9AA3B5', night: '#232B52' };
  const S = { g: null, T: 0, bf: 0, n: 0 };
  const hash = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
  const J = (i, w) => hash(S.n, i, S.bf) * w;
  // ── tiempo y curvas ──
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const p = (t0, d) => cl((S.T - t0) / d);
  const lerp = (a, b, k) => a + (b - a) * k;
  const E = {
    out: (k) => 1 - Math.pow(1 - k, 3), out5: (k) => 1 - Math.pow(1 - k, 5), in: (k) => k * k * k, io: (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
    back: (k, s = 1.9) => (k <= 0 ? 0 : 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2)),
    el: (k) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.exp(-6 * k) * Math.cos(k * 15))
  };
  const pop = (t0, d = .32, s) => E.back(p(t0, d), s);
  const ev = (t0, a, b, d = .4, e = E.out) => lerp(a, b, e(p(t0, d)));
  const hit = (t0, d = .3) => (S.T < t0 ? 0 : Math.pow(1 - p(t0, d), 2));                    // 1 → 0 desde el golpe
  const shake = (t0, amp = 18, d = .32) => { const k = hit(t0, d) * amp, f = Math.floor((S.T - t0) * 30); return [hash(f, 1, t0) * k, hash(f, 2, t0) * k]; };
  const mix = (a, b, k) => { const f = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), x = f(a), y = f(b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
  // ── primitivas ──
  const at = (x, y, o, fn) => { const g = S.g; g.save(); g.translate(x, y); if (o.r) g.rotate(o.r); const s = o.s === undefined ? 1 : o.s; g.scale((o.sx === undefined ? 1 : o.sx) * s, (o.sy === undefined ? 1 : o.sy) * s); if (o.a !== undefined) g.globalAlpha *= o.a; if (s !== 0) fn(); g.restore(); };
  const paint = (o) => { const g = S.g; if (o.fill) { g.fillStyle = o.fill; g.fill(); } if (o.w !== 0) { g.lineWidth = o.w || 11; g.strokeStyle = o.col || C.ink; g.lineCap = g.lineJoin = 'round'; g.stroke(); } };
  function curve(pts, o = {}) { // suave por puntos medios
    const g = S.g, j = o.j === undefined ? 1.7 : o.j; S.n++;
    const q = pts.map((a, i) => [a[0] + J(i, j), a[1] + J(i + 50, j)]), n = q.length; g.beginPath();
    if (o.close) { const m = (i) => [(q[i % n][0] + q[(i + 1) % n][0]) / 2, (q[i % n][1] + q[(i + 1) % n][1]) / 2]; let a = m(0); g.moveTo(a[0], a[1]); for (let i = 1; i <= n; i++) { a = m(i); g.quadraticCurveTo(q[i % n][0], q[i % n][1], a[0], a[1]); } g.closePath(); }
    else { g.moveTo(q[0][0], q[0][1]); for (let i = 1; i < n - 1; i++) g.quadraticCurveTo(q[i][0], q[i][1], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2); g.lineTo(q[n - 1][0], q[n - 1][1]); }
    paint(o);
  }
  function poly(pts, o = {}) { const g = S.g, j = o.j === undefined ? 1.7 : o.j; S.n++; g.beginPath(); pts.forEach((a, i) => g[i ? 'lineTo' : 'moveTo'](a[0] + J(i, j), a[1] + J(i + 50, j))); if (o.close !== false) g.closePath(); paint(o); }
  const ln = (a, b, c, d, w, col) => { S.n++; const g = S.g; g.beginPath(); g.moveTo(a + J(1, 1.2), b + J(2, 1.2)); g.quadraticCurveTo((a + c) / 2 + J(3, 2.4), (b + d) / 2 + J(4, 2.4), c + J(5, 1.2), d + J(6, 1.2)); paint({ w: w || 11, col }); };
  function rr(x, y, w, h, r, fill, o = {}) { S.n++; const g = S.g, j = o.j === undefined ? 1.8 : o.j, q = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map((a, i) => [a[0] + J(i, j), a[1] + J(i + 9, j)]); r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo((q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2); for (let i = 1; i <= 4; i++) g.arcTo(q[i % 4][0], q[i % 4][1], q[(i + 1) % 4][0], q[(i + 1) % 4][1], r); g.closePath(); paint(Object.assign({ fill }, o)); }
  function el(x, y, rx, ry, fill, o = {}) { const pts = []; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; pts.push([x + Math.cos(a) * rx * 1.035, y + Math.sin(a) * ry * 1.035]); } curve(pts, Object.assign({ close: true, fill, j: Math.min(1.7, rx * .05) }, o)); }
  const flat = (x, y, w, h, c) => { S.g.fillStyle = c; S.g.fillRect(x, y, w, h); };
  function tx(s, x, y, size, o = {}) { const g = S.g; at(x, y, { s: o.s, r: o.r, a: o.a }, () => { g.font = `${size}px ${o.f || 'Lilita'}`; g.textAlign = o.al || 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; if (o.out !== 0) { g.lineWidth = o.ow || size * .2; g.strokeStyle = o.out || C.ink; g.strokeText(s, 0, 0); if (o.drop !== 0) g.strokeText(s, 0, size * .07); } g.fillStyle = o.col || C.cream; g.fillText(s, 0, 0); }); }
  // cámara: foco (x,y), zoom z, giro r. par = paralaje de la capa
  function cam(c, fn, par = 1) { const g = S.g, z = 1 + ((c.z || 1) - 1) * par, x = 540 + ((c.x === undefined ? 540 : c.x) - 540) * par, y = 860 + ((c.y === undefined ? 860 : c.y) - 860) * par, k = c.k || [0, 0]; g.save(); g.translate(540 + k[0], 860 + k[1]); if (c.r) g.rotate(c.r); g.scale(z, z); g.translate(-x, -y); fn(); g.restore(); }
  // ── cinemática inversa ──
  function limb(ax, ay, bx, by, l, side, w, col) { let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1; const m = l * 1.992; if (d > m) { dx *= m / d; dy *= m / d; d = m; } const h = Math.sqrt(Math.max(0, l * l - d * d / 4)), mx = ax + dx / 2 - dy / d * h * side, my = ay + dy / 2 + dx / d * h * side, g = S.g; S.n++; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(lerp(ax, mx, .9), lerp(ay, my, .9), mx + J(1, 1.4), my + J(2, 1.4)); g.quadraticCurveTo(lerp(ax + dx, mx, .9), lerp(ay + dy, my, .9), ax + dx, ay + dy); paint({ w, col }); return [ax + dx, ay + dy]; }
  // zancada con pies plantados: dist = distancia recorrida
  function stride(dist, L = 100, lift = 44) { const ph = ((dist / (2 * L)) % 1 + 1) % 1, foot = (q) => { q %= 1; if (q < .5) return [L / 2 - q * 2 * L, 0]; const k = (q - .5) * 2; return [-L / 2 + k * L, -Math.sin(Math.PI * k) * lift]; }; const a = Math.sin(ph * 6.2832); return { fl: foot(ph), fr: foot(ph + .5), hip: [0, -188 - Math.abs(Math.cos(ph * 6.2832)) * 10], hl: [-a * 74, 96], hr: [a * 74, 96] }; }
  // cabeza · radio 66 · mira a la derecha salvo front
  function head(o) {
    const mood = o.mood || 'neutral', lk = o.look || [0, 0], f = o.front ? 0 : 20, ex = 23, bl = mood !== 'shock' && mood !== 'sleep' && ((S.T * .37 + (o.seed || 0)) % 1) > .965;
    if (o.hat === 'bun') { el(-30, -78, 32, 30, C.ink); el(0, -10, 72, 74, C.ink); }
    if (o.hat === 'afro') { el(-4, -22, 92, 84, '#7A3F2B'); }
    el(0, 0, 64, 64, o.skin || C.cream, { w: 12 });
    [-1, 1].forEach((sd, i) => { const x = f + sd * ex + lk[0] * 9, y = (o.front ? 7 : -4) + lk[1] * 9;
      if (mood === 'happy' || mood === 'love') curve([[x - 12, y + 5], [x, y - 13], [x + 12, y + 5]], { w: 8, j: .6 });
      else if (mood === 'sleep' || bl) ln(x - 11, y + 2, x + 11, y + 2, 7);
      else if (mood === 'shock') { el(x, y - 4, 19, 23, '#FFFFFF', { w: 6 }); el(x + lk[0] * 5, y - 4 + lk[1] * 6, 6, 7, C.ink, { w: 0 }); }
      else if (mood === 'load') { el(x, y - 2, 21, 21, '#FFFFFF', { w: 6 }); const g = S.g; g.beginPath(); const a = S.T * 9; g.arc(x, y - 2, 11, a, a + 4.4); paint({ w: 6, col: C.blue }); }
      else { el(x, y, 7.5, 12, C.ink, { w: 0, j: .4 }); if (mood === 'tired') { S.g.fillStyle = o.skin || C.cream; S.g.fillRect(x - 13, y - 17, 26, 14); ln(x - 12, y - 3, x + 12, y - 3, 6); } }
      const b = { sad: [-9, 7], tired: [0, 0], shock: [-6, -6], angry: [10, -8], worry: [-10, 5], smug: [2, -5] }[mood]; if (b && mood !== 'tired') { const by = mood === 'shock' ? -44 : -31, up = sd > 0 ? 1 : -1; ln(x - 13, y + by - b[0] * up * .8, x + 13, y + by + b[0] * up * .8, 7); }
    });
    const mx = f + 2 + lk[0] * 6, my = (o.front ? 34 : 28) + lk[1] * 4;
    if (mood === 'happy' || mood === 'smug' || mood === 'love') curve([[mx - 20, my - 4], [mx, my + 16], [mx + 22, my - 6]], { w: 8, j: .6 });
    else if (mood === 'grin') curve([[mx - 24, my - 8], [mx, my - 6], [mx + 26, my - 8], [mx + 14, my + 20], [mx - 12, my + 20]], { close: true, fill: C.coral, w: 7, j: .6 });
    else if (mood === 'sad' || mood === 'worry') curve([[mx - 18, my + 10], [mx, my - 8], [mx + 18, my + 10]], { w: 8, j: .6 });
    else if (mood === 'shock') el(mx, my + 8, 11, 15, C.coral, { w: 7 });
    else if (mood === 'load') curve([[mx - 18, my + 4], [mx - 8, my - 4], [mx + 4, my + 6], [mx + 18, my]], { w: 7, j: .6 });
    else if (mood === 'sleep') el(mx + 4, my + 4, 8, 8 + 4 * Math.sin(S.T * 4), C.coral, { w: 6 });
    else ln(mx - 15, my + 3, mx + 15, my + 3, 8);
    if (o.hat === 'cap' || o.hat === undefined) { const c = o.acc || C.jade; curve([[-69, -16], [-72, -62], [-34, -92], [14, -90], [62, -62], [66, -18], [0, -26]], { close: true, fill: c, w: 11, j: .9 }); if (o.front) curve([[-52, -28], [0, -44], [52, -28], [40, -10], [0, -18], [-40, -10]], { close: true, fill: mix(c, C.ink, .22), w: 10, j: .9 }); else rr(24, -38, 92, 22, 11, mix(c, C.ink, .22), { w: 10, j: .8 }); el(-4, -92, 9, 7, c, { w: 8 }); }
    if (o.hat === 'bun') curve([[-66, -14], [-48, -58], [0, -74], [46, -58], [66, -16], [40, -40], [2, -48], [-34, -36]], { close: true, fill: C.ink, w: 4, j: .8 });
    if (o.hat === 'afro') curve([[-66, -12], [-60, -62], [0, -84], [58, -62], [66, -14], [36, -40], [0, -46], [-36, -38]], { close: true, fill: '#7A3F2B', w: 4, j: .8 });
  }
  // personaje completo · origen en el suelo entre los pies
  function man(o) {
    at(o.x, o.y, { sx: (o.dir || 1) * (2 - (o.sq || 1)), sy: o.sq || 1, s: o.s || 1, r: o.r || 0 }, () => {
      const hip = o.hip || [0, -190], le = o.lean || 0, L = 148, sh = [hip[0] + Math.sin(le) * L, hip[1] - Math.cos(le) * L], tl = le * .7 + (o.tilt || 0), hd = [sh[0] + Math.sin(tl) * 76, sh[1] - Math.cos(tl) * 76];
      const w = 17, fl = o.fl || [-34, 0], fr = o.fr || [34, 0], hl = o.hl || [-48, 120], hr = o.hr || [48, 120], acc = o.acc || C.jade;
      if (!o.noShadow) { S.g.globalAlpha *= .18; el(hip[0] * .4, 6, 92, 13, C.ink, { w: 0 }); S.g.globalAlpha /= .18; }
      const foot = (q, l) => { el(q[0] + 15, q[1] - 8, 25, 12, C.ink, { w: 5, j: .5 }); };
      const A = (h, sd) => { const q = limb(sh[0], sh[1] + 12, sh[0] + h[0], sh[1] + h[1], 80, sd, w); el(q[0], q[1], 13, 13, C.cream, { w: 8, j: .5 }); return q; };
      const ks = o.knee || -1, es = o.elbow || 1;
      A(hl, o.front ? (hl[1] < 0 ? -1 : 1) : es); foot(limb(hip[0], hip[1], fl[0], fl[1] - 8, 99, ks, w)); foot(limb(hip[0], hip[1], fr[0], fr[1] - 8, 99, ks, w));
      if (o.shirt) { curve([[sh[0] - 30, sh[1] + 2], [sh[0] + 30, sh[1] + 2], [hip[0] + 34, hip[1] + 4], [hip[0] - 34, hip[1] + 4]], { close: true, fill: o.shirt, w: 11 }); } else ln(sh[0], sh[1], hip[0], hip[1], w + 2);
      if (o.scarf !== false) { const v = o.wind === undefined ? .15 : o.wind, t = []; for (let i = 0; i < 5; i++) t.push([sh[0] - 12 - i * lerp(7, 30, v), sh[1] + 6 + i * lerp(24, 3, v) + Math.sin(S.T * (4 + v * 9) - i * 1.1) * i * lerp(2, 7, v)]); curve(t, { w: 27, col: C.ink, j: .5 }); curve(t, { w: 15, col: acc, j: .5 }); ln(sh[0] - 17, sh[1] + 1, sh[0] + 19, sh[1] + 1, 32); ln(sh[0] - 17, sh[1] + 1, sh[0] + 19, sh[1] + 1, 19, acc); }
      at(hd[0], hd[1], { r: tl }, () => head(Object.assign({}, o, { acc })));
      const q = A(hr, o.front ? (hr[1] < 0 ? 1 : -1) : es); if (o.hold) at(q[0], q[1], {}, o.hold);
    });
  }
  // programas con patas: 'tienda' | 'inventario'
  function prog(kind, o) {
    at(o.x, o.y, { sx: (2 - (o.sq || 1)), sy: o.sq || 1, s: o.s || 1, r: o.r || 0 }, () => {
      const hy = (o.hy === undefined ? -96 : o.hy), fl = o.fl || [-52, 0], fr = o.fr || [52, 0], b = o.b || 0;
      if (!o.noLegs) { S.g.globalAlpha *= .18; el(0, 6, 150, 15, C.ink, { w: 0 }); S.g.globalAlpha /= .18; [[-52, fl], [52, fr]].forEach(([x, f]) => { const q = limb(x, hy, f[0], f[1] - 8, 56, -1, 17); el(q[0] + 14, q[1], 27, 13, C.ink, { w: 5 }); }); }
      const arm = (x, h, sd) => { const q = limb(x, hy - 110, x + h[0], hy - 110 + h[1], 84, sd, 16); el(q[0], q[1], 14, 14, C.cream, { w: 8 }); return q; };
      const hl = o.hl || [-54, 96], hr = o.hr || [54, 96]; if (!o.noL) arm(-140, hl, 1);
      const lk = o.look || [0, 0], face = (y) => { [-1, 1].forEach((d) => { const x = d * 44 + lk[0] * 14, yy = y + lk[1] * 12; if (o.mood === 'happy') curve([[x - 17, yy + 8], [x, yy - 17], [x + 17, yy + 8]], { w: 10 }); else if (o.mood === 'tired') { ln(x - 17, yy, x + 17, yy, 9); el(x, yy + 9, 8, 8, C.ink, { w: 0 }); } else { el(x, yy, 11, ((S.T * .41 + .3) % 1) > .96 ? 2 : 17, C.ink, { w: 0 }); } }); const m = y + 46 + lk[1] * 8, x = lk[0] * 10; if (o.mood === 'happy') curve([[x - 26, m - 6], [x, m + 18], [x + 26, m - 6]], { w: 9 }); else if (o.mood === 'talk') el(x, m, 17, 6 + 14 * Math.abs(Math.sin(S.T * 17)), C.coral, { w: 8 }); else if (o.mood === 'tired') curve([[x - 22, m + 8], [x, m - 6], [x + 22, m + 8]], { w: 9 }); else ln(x - 17, m, x + 17, m, 9); };
      if (kind === 'tienda') { rr(-150, hy - 236 + b, 300, 240, 30, C.cream); rr(-122, hy - 172 + b, 244, 150, 16, '#DDF3FA', { w: 7 }); face(hy - 116 + b); for (let i = 0; i < 6; i++) { const x = -174 + i * 58; curve([[x, hy - 262 + b], [x + 58, hy - 262 + b], [x + 60, hy - 200 + b], [x + 29, hy - 168 + b], [x - 2, hy - 200 + b]], { close: false, fill: i % 2 ? C.cream : C.coral, w: 9 }); } ln(-176, hy - 262 + b, 176, hy - 262 + b, 15); }
      else { rr(-150, hy - 290 + b, 300, 294, 18, C.sun); rr(-124, hy - 196 + b, 248, 124, 14, C.cream, { w: 7 }); face(hy - 146 + b); [-98, -30, 42].forEach((x, i) => { rr(x, hy - 266 + b, 56, 46, 6, [C.wood, '#E8A66C', C.wood][i], { w: 7 }); }); ln(-134, hy - 218 + b, 134, hy - 218 + b, 9); ln(-108, hy - 36 + b, 108, hy - 36 + b, 9); }
      const q = arm(140, hr, -1); if (o.hold) at(q[0], q[1], {}, o.hold);
    });
  }
  // ── utilería ──
  function mailbox(x, y, s, open, o = {}) { at(x, y, { s, r: o.r || 0, sy: o.sq || 1 }, () => { const col = o.col || C.blue, D = (dx) => [[-52 + dx, 0], [-52 + dx, -120], [-44 + dx, -180], [dx, -218], [44 + dx, -180], [52 + dx, -120], [52 + dx, 0]];
    S.g.globalAlpha *= .18; el(0, 6, 120, 14, C.ink, { w: 0 }); S.g.globalAlpha /= .18; rr(-20, -340, 40, 340, 4, C.wood); S.g.save(); S.g.translate(0, -330);
    curve([[-150, 0], [-150, 0], [176, 0], [176, 0], [188, -110], [160, -214], [90, -218], [-150, -214], [-150, -214]], { close: true, fill: col }); ln(-60, -168, 120, -168, 9, mix(col, '#FFFFFF', .45));
    at(-150, 0, {}, () => { poly(D(0), { fill: '#141B33' }); if (o.inside) o.inside(); }); at(-150, 0, { sy: lerp(1, -.42, open), sx: lerp(1, 1.06, open) }, () => { poly(D(0), { fill: mix(col, '#FFFFFF', open > .5 ? .35 : .16) }); if (open < .5) el(0, -150, 10, 10, C.sun, { w: 7 }); });
    const f = o.flag || 0; at(70, -110, { r: -f * 1.57 }, () => { ln(0, 0, 92, 0, 12); rr(62, -48, 58, 46, 6, C.coral, { w: 9 }); }); S.g.restore(); }); }
  function box(x, y, s, o = {}) { at(x, y, { s, r: o.r || 0, sy: o.sq || 1, sx: 2 - (o.sq || 1) }, () => { rr(-95, -150, 190, 150, 8, o.col || '#E2A468'); rr(-18, -150, 36, 60, 2, C.cream, { w: 7 }); if (o.face) { [-1, 1].forEach((d) => { if (o.face === 'happy') curve([[d * 40 - 13, -62], [d * 40, -82], [d * 40 + 13, -62]], { w: 8 }); else el(d * 40, -66, 8, 12, C.ink, { w: 0 }); }); curve([[-20, -44], [0, -30], [20, -44]], { w: 8 }); } }); }
  function bubble(x, y, w, h, s, o = {}) { if (s <= 0) return; at(x, y, { s, r: o.r || 0 }, () => { const d = o.tail || -1; poly([[d * w * .18, h * .3], [d * w * .42, h * .82], [d * w * .38, h * .3]], { fill: o.fill || C.cream }); rr(-w / 2, -h / 2, w, h, 40, o.fill || C.cream); poly([[d * w * .2, h * .42], [d * w * .36, h * .42]], { w: 14, col: o.fill || C.cream, close: false }); }); }
  function burst(x, y, t0, o = {}) { const k = p(t0, o.d || .45); if (k <= 0 || k >= 1) return; const n = o.n || 12, R = o.R || 210, a0 = o.a || .2; for (let i = 0; i < n; i++) { const a = a0 + i / n * 6.2832, r1 = lerp(o.r0 || 60, R, E.out(k)), r0 = lerp(o.r0 || 60, R, E.out(cl(k * 1.25 - .25))); ln(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, (o.w || 15) * (1 - k * .5), (o.cols || [C.ink])[i % (o.cols || [1]).length]); } }
  function rings(x, y, t0, o = {}) { for (let i = 0; i < (o.n || 3); i++) { const k = p(t0 + i * (o.gap || .13), o.d || .6); if (k <= 0 || k >= 1) continue; S.g.globalAlpha = 1 - k; S.g.beginPath(); S.g.arc(x, y, lerp(o.r0 || 60, o.R || 460, E.out(k)), 0, 6.2832); paint({ w: (o.w || 24) * (1 - k * .6), col: o.col || C.jade }); S.g.globalAlpha = 1; } }
  function dust(x, y, t0, o = {}) { const k = p(t0, o.d || .5); if (k <= 0 || k >= 1) return; for (let i = 0; i < 8; i++) { const a = -Math.PI * (i + .5) / 8, r = (o.R || 150) * E.out(k); el(x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * .45, 28 * (1 - k), 28 * (1 - k), o.col || C.cream, { w: 7 * (1 - k) + .1 }); } }
  function confetti(x, y, t0, o = {}) { const u = S.T - t0; if (u < 0 || u > (o.d || 1.6)) return; const cs = [C.coral, C.jade, C.sun, C.blue, C.cream]; for (let i = 0; i < (o.n || 34); i++) { const a = -Math.PI / 2 + hash(i, 3, 1) * 1.25, v = 950 + hash(i, 5, 2) * 420, px = x + Math.cos(a) * v * u, py = y + Math.sin(a) * v * u + 1250 * u * u; at(px, py, { r: u * 8 + i, sx: Math.cos(u * 11 + i) }, () => rr(-16, -9, 32, 18, 3, cs[i % 5], { w: 5 })); } }
  const speed = (dir, seed, n = 14, col = C.cream, a = .8) => { S.g.globalAlpha = a; for (let i = 0; i < n; i++) { const y = 120 + (hash(i, seed, 1) * .5 + .5) * 1500, L = 220 + hash(i, seed, 2) * 140, x = ((hash(i, seed, 3) * .5 + .5) * 1700 + S.T * 3600 * dir) % 1700; ln((x < 0 ? x + 1700 : x) - 300, y, (x < 0 ? x + 1700 : x) - 300 + L, y, 9, col); } S.g.globalAlpha = 1; };
  const sunburst = (x, y, a, b, spin = .25) => { flat(-400, -400, 1900, 2800, a); S.g.fillStyle = b; S.g.beginPath(); for (let i = 0; i < 14; i++) { const q = i / 14 * 6.2832 + S.T * spin, r = 2200; S.g.moveTo(x, y); S.g.lineTo(x + Math.cos(q) * r, y + Math.sin(q) * r); S.g.lineTo(x + Math.cos(q + .224) * r, y + Math.sin(q + .224) * r); } S.g.fill(); };
  // calle · tod 0 mañana, 1 mediodía, 2 atardecer, 3 noche
  const TOD = [['#FFE9C2', '#FFD398', '#F2B880', '#E2976A', '#F9DDA8'], ['#BDE7F2', '#F1FAEE', '#F6C78B', '#EBA36F', '#FBE3B4'], ['#FF9E7A', '#FFD592', '#C9716F', '#9E5570', '#EDB184'], ['#1F2750', '#414E90', '#3C4478', '#2C335F', '#6A70A8']];
  const tone = (t, i) => { t = cl(t, 0, 2.999); const a = Math.floor(t); return mix(TOD[a][i], TOD[a + 1][i], t - a); };
  function street(c, tod, o = {}) {
    const g = S.g, gr = g.createLinearGradient(0, 0, 0, 1300); gr.addColorStop(0, tone(tod, 0)); gr.addColorStop(1, tone(tod, 1)); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
    cam(c, () => { const k = o.sun === undefined ? .3 + tod * .2 : o.sun, a = Math.PI * (1 - k); el(540 + Math.cos(a) * 560, 900 - Math.sin(a) * 640, 92, 92, tod > 2.5 ? C.cream : '#FFF1B8', { w: 0 }); if (tod > 2.2) for (let i = 0; i < 26; i++) { el(hash(i, 1, 9) * 700 + 540, hash(i, 2, 9) * 420 + 480, 4, 4, C.cream, { w: 0 }); } }, .15);
    cam(c, () => { for (let i = -1; i < 5; i++) { const x = ((i * 430 + S.T * 26) % 2150 + 2150) % 2150 - 500; at(x, 330 + (i & 1) * 190 + (i % 3) * 50, { s: .9 + (i & 1) * .3, a: tod > 2.4 ? .25 : .85 }, () => curve([[-110, 20], [-90, -26], [-40, -34], [0, -66], [56, -38], [100, -24], [120, 20], [0, 28]], { close: true, fill: C.cream, w: 0 })); } }, .3);
    cam(c, () => { curve([[-900, 1400], [-900, 980], [-420, 800], [60, 960], [430, 830], [860, 960], [1300, 800], [1900, 960], [1900, 1400]], { close: true, fill: tone(tod, 2), w: 0 }); }, .5);
    cam(c, () => { curve([[-1200, 1500], [-1200, 1080], [-500, 1010], [120, 1090], [640, 1000], [1180, 1080], [1900, 1000], [2300, 1090], [2300, 1500]], { close: true, fill: tone(tod, 3), w: 0 }); for (let i = -4; i < 9; i++) { const x = i * 260 + 60, y = 1090 + (i & 1) * 18; ln(x, y, x, y - 90, 12, mix(tone(tod, 3), C.ink, .5)); el(x, y - 140, 50, 76, mix(tone(tod, 2), tone(tod, 3), .4), { w: 0 }); el(x + 14, y - 128, 34, 58, mix(tone(tod, 3), C.ink, .18), { w: 0 }); } }, .75);
    cam(c, () => { flat(-2600, 1200, 6400, 1900, tone(tod, 4)); ln(-2600, 1200, 3800, 1200, 8, mix(tone(tod, 4), C.ink, .45)); for (let i = -9; i < 20; i++) { const x = i * 190 + hash(i, 7, 1) * 60, y = 1330 + (hash(i, 8, 1) * .5 + .5) * 400; curve([[x, y], [x + 12, y - 26], [x + 20, y], [x + 34, y - 22], [x + 40, y]], { w: 6, col: mix(tone(tod, 4), C.ink, .35) }); } });
  }
  function house(x, y, s, o = {}) { at(x, y, { s }, () => { rr(-190, -400, 380, 400, 6, o.wall || C.cream); poly([[-240, -390], [0, -590], [240, -390]], { fill: o.roof || C.coral }); rr(-70, -250, 140, 250, 8, o.door || C.blue); el(44, -120, 9, 9, C.sun, { w: 6 }); }); }
  window.BETO = { C, S, hash, cl, p, lerp, E, pop, ev, hit, shake, mix, at, curve, poly, ln, rr, el, flat, tx, cam, stride, head, man, prog, mailbox, box, bubble, burst, rings, dust, confetti, speed, sunburst, street, house, tone, paint };
})();
