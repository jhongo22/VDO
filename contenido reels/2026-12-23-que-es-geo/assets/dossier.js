// dossier.js · lenguaje visual "expediente impreso" (tramas, locales con cara, lectora IA, sellos, lupa).
// Todo es función pura del tiempo: sin relojes vivos ni azar sin semilla.
(function () {
  const C = { paper: '#F0E3C6', white: '#FBF4E2', ink: '#17203A', blue: '#2F5BD7', green: '#17937F', yellow: '#FFC629', red: '#E23D28', sky: '#9CC3E6' };
  const S = `stroke="${C.ink}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"`;

  function defs() {
    if (document.getElementById('dz-defs')) return;
    const d = document.createElement('div');
    d.innerHTML = `<svg id="dz-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
      <filter id="dz-boil" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="1" seed="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7"/></filter>
      <filter id="dz-rough" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="8" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="2" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 5.6" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
      <pattern id="dz-dot-ink" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="10" cy="10" r="5" fill="${C.ink}"/></pattern>
      <pattern id="dz-dot-blue" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><circle cx="11" cy="11" r="6" fill="${C.blue}"/></pattern>
      <pattern id="dz-dot-soft" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><circle cx="11" cy="11" r="5" fill="${C.ink}" fill-opacity=".28"/></pattern>
    </defs></svg>`;
    document.body.appendChild(d.firstChild);
  }

  // ── texto ──────────────────────────────────────────────────────────────
  const slab = (x, y, s, t, o = {}) => {
    const a = `x="${x}" y="${y}" font-family="AlfaSlab" font-size="${s}" text-anchor="${o.a || 'middle'}"`;
    const sh = o.shadow === null ? '' : `<text ${a} dx="${o.off || 7}" dy="${o.off || 7}" fill="${o.shadow || C.blue}" aria-hidden="true" data-layout-ignore="true">${t}</text>`;
    return `<g ${o.id ? `id="${o.id}"` : ''}>${sh}<text ${a} fill="${o.fill || C.ink}">${t}</text></g>`;
  };
  const mono = (x, y, s, t, o = {}) => `<text ${o.id ? `id="${o.id}"` : ''} x="${x}" y="${y}" font-family="PlexMono" font-weight="700" font-size="${s}" text-anchor="${o.a || 'start'}" fill="${o.fill || C.ink}">${t}</text>`;
  const sans = (x, y, s, t, o = {}) => `<text ${o.id ? `id="${o.id}"` : ''} x="${x}" y="${y}" font-family="InterTight" font-weight="800" font-size="${s}" text-anchor="${o.a || 'start'}" fill="${o.fill || C.ink}">${t}</text>`;

  // Grupo colocado en (x,y) con un hijo animable: #id
  const at = (id, x, y, inner, o = {}) => `<g transform="translate(${x} ${y}) scale(${o.s || 1}) rotate(${o.r || 0})"><g id="${id}" ${o.filter ? `filter="url(#dz-${o.filter})"` : ''}>${inner}</g></g>`;

  // ── local con cara · origen abajo-centro ───────────────────────────────
  function shop(id, w, h, col, sign, o = {}) {
    const n = o.n || 6, aw = (w + 50) / n, ay = -h + 92, er = Math.min(w * 0.13, 52), ey = ay + 118 + er * 0.5, ex = w * 0.23;
    let aw1 = '';
    for (let i = 0; i < n; i++) {
      const x = -w / 2 - 25 + i * aw;
      aw1 += `<path d="M${x} ${ay} h${aw} v52 a${aw / 2} ${aw / 2} 0 0 1 ${-aw} 0 z" fill="${i % 2 ? C.white : col}" ${S}/>`;
    }
    const eye = (sx) => `<g transform="translate(${sx * ex} ${ey})"><ellipse rx="${er}" ry="${er * 1.12}" fill="${C.white}" ${S}/><g class="${id}-pup"><ellipse rx="${er * 0.5}" ry="${er * 0.6}" fill="${C.ink}"/><circle cx="${er * 0.18}" cy="${-er * 0.22}" r="${er * 0.17}" fill="${C.white}"/></g></g>`;
    const my = ey + er * 1.9, mw = w * 0.13;
    const dh = Math.max(0, -my - er * 1.3);
    return `<g id="${id}">
      <rect x="${-w / 2}" y="${-h + 60}" width="${w}" height="${h - 60}" fill="${col}" ${S}/>
      <rect x="${w * 0.24}" y="${-h + 64}" width="${w * 0.26 - 5}" height="${h - 70}" fill="url(#dz-dot-ink)" opacity=".42"/>
      ${dh > 70 && o.door !== false ? `<rect x="${-w * 0.17}" y="${-dh}" width="${w * 0.34}" height="${dh}" fill="${C.ink}"/><circle cx="${w * 0.1}" cy="${-dh * 0.5}" r="8" fill="${C.yellow}"/>` : ''}
      ${aw1}
      <rect x="${-w / 2 - 12}" y="${-h - 8}" width="${w + 24}" height="100" rx="10" fill="${C.white}" ${S}/>
      <text y="${-h + 60}" font-family="AlfaSlab" font-size="${o.fs || w * 0.135}" text-anchor="middle" fill="${C.ink}">${sign}</text>
      ${eye(-1)}${eye(1)}
      <path class="${id}-happy" d="M${-mw} ${my} Q0 ${my + er * 0.95} ${mw} ${my}" fill="none" ${S} ${o.sad ? 'opacity="0"' : ''}/>
      <path class="${id}-sad" d="M${-mw} ${my + er * 0.45} Q0 ${my - er * 0.35} ${mw} ${my + er * 0.45}" fill="none" ${S} ${o.sad ? '' : 'opacity="0"'}/>
    </g>`;
  }

  // ── la lectora (IA) · origen en el centro de la cabeza · 440×360 ───────
  function bot(id, o = {}) {
    return `<g id="${id}">
      ${o.body === false ? '' : `<path d="M-150 170 L-210 520 H210 L150 170 Z" fill="${C.sky}" ${S}/><path d="M20 176 L60 516 H205 L148 176 Z" fill="url(#dz-dot-ink)" opacity=".3"/><rect x="-62" y="262" width="124" height="86" rx="12" fill="${C.white}" ${S}/><text y="326" font-family="AlfaSlab" font-size="60" text-anchor="middle" fill="${C.ink}">IA</text>`}
      <path d="M0 -180 V-240" ${S} fill="none"/><circle class="${id}-ant" cy="-258" r="24" fill="${C.red}" ${S}/>
      <rect x="-262" y="-60" width="60" height="130" rx="22" fill="${C.blue}" ${S}/><rect x="202" y="-60" width="60" height="130" rx="22" fill="${C.blue}" ${S}/>
      <rect x="-220" y="-180" width="440" height="360" rx="84" fill="${C.sky}" ${S}/>
      <path d="M80 -174 H140 Q214 -170 214 -96 V96 Q214 172 140 174 H80 Z" fill="url(#dz-dot-ink)" opacity=".26"/>
      <rect x="-172" y="-118" width="344" height="190" rx="62" fill="${C.ink}"/>
      <g class="${id}-eyes"><g transform="translate(-78 -22)"><ellipse rx="52" ry="58" fill="${C.white}"/><g class="${id}-pup"><ellipse rx="25" ry="32" fill="${C.ink}"/><circle cx="9" cy="-13" r="9" fill="${C.white}"/></g></g>
      <g transform="translate(78 -22)"><ellipse rx="52" ry="58" fill="${C.white}"/><g class="${id}-pup"><ellipse rx="25" ry="32" fill="${C.ink}"/><circle cx="9" cy="-13" r="9" fill="${C.white}"/></g></g></g>
      <g class="${id}-arcs" opacity="0" fill="none" stroke="${C.yellow}" stroke-width="22" stroke-linecap="round"><path d="M-126 -4 Q-78 -78 -30 -4"/><path d="M30 -4 Q78 -78 126 -4"/></g>
      <path class="${id}-flat" d="M-44 124 H44" ${S} fill="none"/><path class="${id}-smile" d="M-62 112 Q0 162 62 112" ${S} fill="none" opacity="0"/>
    </g>`;
  }

  // Mano de la IA señalando hacia abajo · origen en la punta del dedo
  const hand = (id) => `<g id="${id}">
    <rect x="-20" y="-1300" width="150" height="910" fill="${C.blue}" ${S}/><rect x="60" y="-1296" width="64" height="902" fill="url(#dz-dot-ink)" opacity=".35"/>
    <rect x="-44" y="-420" width="198" height="60" rx="16" fill="${C.yellow}" ${S}/>
    <rect x="-46" y="-366" width="204" height="190" rx="54" fill="${C.sky}" ${S}/>
    <path d="M-40 -290 Q-112 -262 -92 -198 Q-70 -164 -34 -210" fill="${C.sky}" ${S}/>
    <rect x="-38" y="-240" width="76" height="240" rx="38" fill="${C.sky}" ${S}/>
    <path d="M56 -178 v-62 M108 -180 v-58" ${S} fill="none"/></g>`;

  // Lupa · origen en el centro del cristal
  const lens = (id, r) => `<g id="${id}"><path d="M${r * 0.74} ${r * 0.74} L${r * 1.5} ${r * 1.5}" stroke="${C.ink}" stroke-width="66" stroke-linecap="round"/><path d="M${r * 0.92} ${r * 0.92} L${r * 1.48} ${r * 1.48}" stroke="${C.red}" stroke-width="44" stroke-linecap="round"/><circle r="${r + 10}" fill="none" stroke="${C.ink}" stroke-width="38"/><circle r="${r + 10}" fill="none" stroke="${C.yellow}" stroke-width="18"/><path d="M${-r * 0.62} ${-r * 0.42} Q${-r * 0.42} ${-r * 0.7} ${-r * 0.1} ${-r * 0.76}" fill="none" stroke="${C.white}" stroke-width="13" stroke-linecap="round" opacity=".8"/></g>`;

  // Sello · origen centro. El fondo claro asegura que se lea sobre cualquier cosa.
  function stamp(id, x, y, w, lines, o = {}) {
    const fs = o.fs || 90, h = lines.length * fs * 1.08 + 62, col = o.col || C.red;
    const t = lines.map((l, i) => `<text y="${-h / 2 + 31 + fs * 0.88 + i * fs * 1.08}" font-family="InterTight" font-weight="800" font-size="${fs}" text-anchor="middle" fill="${col}">${l}</text>`).join('');
    return `<g transform="translate(${x} ${y}) rotate(${o.r === undefined ? -8 : o.r})"><g id="${id}" opacity="0"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="${C.white}"/><g filter="url(#dz-rough)"><rect x="${-w / 2 + 8}" y="${-h / 2 + 8}" width="${w - 16}" height="${h - 16}" rx="18" fill="none" stroke="${col}" stroke-width="13"/><rect x="${-w / 2 + 25}" y="${-h / 2 + 25}" width="${w - 50}" height="${h - 50}" rx="9" fill="none" stroke="${col}" stroke-width="5"/>${t}</g></g></g>`;
  }

  // Nevera con cara · origen abajo-centro · 300×520
  function fridge(id, ok) {
    return `<g id="${id}"><rect x="-120" y="-24" width="44" height="30" fill="${C.ink}"/><rect x="76" y="-24" width="44" height="30" fill="${C.ink}"/>
      <rect x="-150" y="-520" width="300" height="500" rx="44" fill="${C.white}" ${S}/><path d="M60 -514 H106 Q145 -512 145 -476 V-64 Q145 -26 106 -25 H60 Z" fill="url(#dz-dot-blue)" opacity=".5"/>
      <path d="M-150 -330 H150" ${S}/><path d="M-112 -480 v90 M-112 -290 v120" stroke="${C.ink}" stroke-width="18" stroke-linecap="round"/>
      ${ok ? `<path d="M-52 -232 q24 -34 48 0 M40 -232 q24 -34 48 0" fill="none" ${S}/><path d="M-24 -180 Q20 -132 64 -180" fill="none" ${S}/>`
        : `<path d="M-50 -262 l40 40 m0 -40 l-40 40 M42 -262 l40 40 m0 -40 l-40 40" ${S}/><path d="M-26 -140 Q18 -186 62 -140" fill="none" ${S}/>`}</g>`;
  }

  const rays = (cx, cy, n, r, col, op) => { let p = ''; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = a + 3.1416 / n; p += `M${cx} ${cy} L${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)} L${(cx + r * Math.cos(b)).toFixed(1)} ${(cy + r * Math.sin(b)).toFixed(1)} Z `; } return `<path d="${p}" fill="${col}" opacity="${op || 1}"/>`; };

  // ── acto: planos + cámara + fondo de trama ─────────────────────────────
  function act(name, t0, shots) {
    defs();
    const root = document.getElementById(name + '-stage'), cv = document.getElementById(name + '-bg'), g = cv.getContext('2d');
    root.innerHTML = shots.map((s, i) => `<div id="${s.id}" class="dz-shot" style="visibility:${i ? 'hidden' : 'visible'}"><svg viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"><g id="${s.id}-shk"><g id="${s.id}-cam">${s.svg}</g></g></svg></div>`).join('');
    const tl = gsap.timeline({ paused: true });
    const L = (t) => Math.max(0, t - t0);
    shots.forEach((s, i) => {
      const a = L(s.at), b = shots[i + 1] ? L(shots[i + 1].at) : null;
      if (i) tl.set('#' + s.id, { visibility: 'visible' }, a);
      if (b !== null) tl.set('#' + s.id, { visibility: 'hidden' }, b);
    });
    const boil = document.querySelector('#dz-boil feTurbulence');
    function draw(T) {
      let s = shots[0]; for (const q of shots) if (T >= q.at - 1e-4) s = q;
      const f = s.bg, u = T - s.at;
      g.fillStyle = f.base; g.fillRect(0, 0, 1080, 1920);
      (f.dots || []).forEach((d) => {
        const st = d.step || 26, an = d.angle || 0.4, ca = Math.cos(an), sa = Math.sin(an);
        g.fillStyle = d.col; g.globalAlpha = d.op || 1; g.beginPath();
        for (let i = -52; i <= 52; i++) for (let j = -46; j <= 46; j++) {
          const x = 540 + (i * ca - j * sa) * st, y = 960 + (i * sa + j * ca) * st;
          if (x < -20 || x > 1100 || y < -20 || y > 1940) continue;
          const r = Math.min(1.05, Math.max(0, d.f(x, y, u))) * st * 0.62;
          if (r > 1.6) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.2832); }
        }
        g.fill(); g.globalAlpha = 1;
      });
      if (boil) boil.setAttribute('seed', String(1 + Math.floor(T * 9) % 5));
    }
    const clk = { t: 0 }, DUR = shots.end - t0;
    tl.to(clk, { t: DUR, duration: DUR, ease: 'none', onUpdate: () => draw(t0 + clk.t) }, 0);
    draw(t0);

    const K = {
      tl, L,
      cam(id, t, a, b, dur, ease) { tl.fromTo(`#${id}-cam`, Object.assign({ svgOrigin: '540 760', x: 0, y: 0, scale: 1 }, a), Object.assign({ svgOrigin: '540 760', x: 0, y: 0, scale: 1, duration: dur, ease: ease || 'none', immediateRender: false }, b), L(t)); },
      camTo(id, t, b, dur, ease) { tl.to(`#${id}-cam`, Object.assign({ duration: dur, ease: ease || MotionKit.curve('kit.whip') }, b), L(t)); },
      shake(id, t, amp = 18) { const r = FX.rand(Math.round(t * 100)); for (let i = 0; i < 6; i++) { const k = amp * Math.pow(1 - i / 6, 2); tl.set(`#${id}-shk`, { x: (r() - .5) * 2 * k, y: (r() - .5) * 2 * k }, L(t) + i * 0.034); } tl.set(`#${id}-shk`, { x: 0, y: 0 }, L(t) + 0.21); },
      pop(sel, t, o = {}) { tl.fromTo(sel, { scale: o.from === undefined ? 0 : o.from, rotation: o.rot || 0, y: o.y || 0, opacity: 0, transformOrigin: o.o || '50% 50%' }, { scale: 1, rotation: 0, y: 0, duration: o.d || 0.36, ease: `back.out(${o.b || 1.9})`, transformOrigin: o.o || '50% 50%' }, L(t)); tl.set(sel, { opacity: 1 }, L(t) + 0.001); },
      slam(shotId, sel, t, amp) { tl.fromTo(sel, { scale: 2.7, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.1, ease: 'power3.in' }, L(t) - 0.1); tl.set(sel, { opacity: 1 }, L(t) - 0.07); tl.to(sel, { scale: 1.09, duration: 0.05 }, L(t)); tl.to(sel, { scale: 1, duration: 0.16, ease: 'power2.out' }, L(t) + 0.05); this.shake(shotId, t, amp || 22); },
      rise(sel, t, from, o = {}) { tl.fromTo(sel, { x: from.x || 0, y: from.y || 0, rotation: from.r || 0 }, { x: 0, y: 0, rotation: 0, duration: o.d || 0.42, ease: o.e || 'back.out(1.35)' }, L(t)); },
      wipe(sel, t, d = 0.34) { tl.fromTo(sel, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: d, ease: MotionKit.curve('kit.heavy'), transformOrigin: '0% 50%' }, L(t)); },
      show(sel, t) { tl.set(sel, { opacity: 1 }, L(t)); }, hide(sel, t) { tl.set(sel, { opacity: 0 }, L(t)); },
      face(id, t, mood) { tl.set(`.${id}-happy`, { opacity: mood === 'happy' ? 1 : 0 }, L(t)); tl.set(`.${id}-sad`, { opacity: mood === 'sad' ? 1 : 0 }, L(t)); },
      look(id, t, x, y, d = 0.16) { tl.to(`.${id}-pup`, { x, y, duration: d, ease: 'power2.out' }, L(t)); },
      squash(sel, t, k = 0.86) { tl.to(sel, { scaleY: k, scaleX: 2 - k, duration: 0.07, transformOrigin: '50% 100%', ease: 'power2.out' }, L(t)); tl.to(sel, { scaleY: 1, scaleX: 1, duration: 0.3, ease: 'back.out(2.4)', transformOrigin: '50% 100%' }, L(t) + 0.07); },
      hop(sel, t, h = 60, d = 0.36) { tl.to(sel, { y: -h, duration: d / 2, ease: 'power2.out' }, L(t)); tl.to(sel, { y: 0, duration: d / 2, ease: 'power2.in' }, L(t) + d / 2); this.squash(sel, t + d); },
      done() { window.__timelines = window.__timelines || {}; window.__timelines[name] = tl; }
    };
    return K;
  }

  // densidades de trama
  const F = {
    edge: (k = 1) => (x, y) => k * (Math.pow(Math.abs(x - 540) / 540, 3) * 0.55 + Math.pow(Math.abs(y - 860) / 1000, 3) * 0.75),
    top: (k = 1) => (x, y) => k * Math.max(0, 0.85 - y / 900),
    bottom: (k = 1) => (x, y) => k * Math.max(0, (y - 900) / 900),
    halo: (cx, cy, r, k = 1, sp = 0) => (x, y, u) => { const d = Math.hypot(x - cx, y - cy); return k * Math.max(0, 1 - Math.abs(d - (r + sp * u)) / 330); },
    glow: (cx, cy, r, k = 1) => (x, y) => k * Math.max(0, 1 - Math.hypot(x - cx, y - cy) / r),
    diag: (k = 1) => (x, y, u) => k * (0.32 + 0.3 * Math.sin((x + y) / 170 - u * 2.2))
  };
  window.DZ = { C, S, slab, mono, sans, at, shop, bot, hand, lens, stamp, fridge, rays, act, F };
})();
