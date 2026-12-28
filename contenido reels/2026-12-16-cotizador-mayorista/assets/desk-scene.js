import * as THREE from './vendor/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';

/**
 * Tabletop App Flythrough (desktop-flythrough) · Autonomek Cotizador Mayorista
 * 100% deterministic Three.js r170+ engine for HyperFrames (1080×1920, 60 fps).
 * Zero Math.random(), zero Date.now(), zero requestAnimationFrame loops.
 */

const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);
const easeInCubic = (t) => Math.pow(clamp(t), 3);
const easeOutBack = (t, s = 1.6) => {
  const x = clamp(t) - 1;
  return 1 + (s + 1) * x * x * x + s * x * x;
};

// Deterministic PRNG (Mulberry32)
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Palette (cool mineral matte desk + warm oak + coral error + amber urgency + Autonomek 03-mineral-jade)
const COL = {
  paper: '#e7ecea',
  dot: '#becac6',
  card: '#fbfcfa',
  ink: '#131b18',
  mute: '#6f7e78',
  line: '#dbe2df',
  jadeDark: '#0b100e',
  jadeSurface: '#121b17',
  jadeMid: '#2c7052',
  jadeBright: '#55d099',
  jadeMint: '#a4cebb',
  amber: '#e8890c',
  amberSoft: '#ffdca8',
  blue: '#3b6ea5',
  blueSoft: '#b8d4f2',
  red: '#d23a3a',
  redSoft: '#fde8e8',
  excel: '#217346',
  wa: '#25a55b',
};

const FONT_SANS = "'Inter Tight', 'Inter', sans-serif";
const FONT_BODY = "'Inter', sans-serif";
const FONT_MONO = "'JetBrains Mono', monospace";

// Helpers for Canvas 2D rounded rects
function rr(ctx, x, y, w, h, r) {
  const rr0 = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr0, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr0);
  ctx.arcTo(x + w, y + h, x, y + h, rr0);
  ctx.arcTo(x, y + h, x, y, rr0);
  ctx.arcTo(x, y, x + w, y, rr0);
  ctx.closePath();
}

function addPaperGrain(ctx, w, h, seed = 42, alpha = 0.032) {
  const rnd = mulberry32(seed);
  ctx.save();
  ctx.fillStyle = `rgba(19, 27, 24, ${alpha})`;
  const count = Math.min(2800, Math.floor((w * h) / 480));
  for (let i = 0; i < count; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    ctx.fillRect(x, y, 1.5, 1.5);
  }
  ctx.restore();
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

// Create rounded paper card slab with CanvasTexture on top
function makeCard({ w, h, thick = 0.012, radius = 0.022, sideColor = 0xe9eeec, topCanvas, roughness = 0.78 }) {
  const group = new THREE.Group();
  const bodyGeo = new RoundedBoxGeometry(w, thick, h, 3, Math.min(radius, thick * 0.48));
  const bodyMat = new THREE.MeshStandardMaterial({ color: sideColor, roughness: 0.85, metalness: 0.02 });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = thick / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Top printed plane slightly inset inside the bevel
  const tex = new THREE.CanvasTexture(topCanvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const topMat = new THREE.MeshStandardMaterial({ map: tex, roughness, metalness: 0.04 });
  const topGeo = new THREE.PlaneGeometry(w - 0.008, h - 0.008);
  const topMesh = new THREE.Mesh(topGeo, topMat);
  topMesh.rotation.x = -Math.PI / 2;
  topMesh.position.y = thick + 0.0006;
  topMesh.receiveShadow = true;
  group.add(topMesh);

  group.userData = { tex, body, topMesh, thick, w, h, redraw: () => { tex.needsUpdate = true; } };
  return group;
}

// Build a crisp voxel character from a 2D pixel grid (12×12 or 12×13).
// '#' = transparent, 'B' = base color, 'L' = highlight/belly, 'D' = darker shade, 'E' = pure-black eye (protrudes & blinks!)
function makeVoxelSprite(pattern, palette, cell = 0.0086, depthK = 1.0) {
  const rows = pattern.length;
  const cols = pattern[0].length;
  const occupied = new Set();
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      if (pattern[j][i] !== '.') occupied.add(`${i},${j}`);
    }
  }
  const has = (i, j) => occupied.has(`${i},${j}`);

  // Compute distance from silhouette edge for organic bevel depth
  const cells = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const ch = pattern[j][i];
      if (ch === '.') continue;
      let dEdge = 0;
      if (has(i - 1, j) && has(i + 1, j) && has(i, j - 1) && has(i, j + 1)) dEdge = 1;
      if (dEdge === 1 && has(i - 2, j) && has(i + 2, j) && has(i, j - 2) && has(i, j + 2)) dEdge = 2;
      const isEye = ch === 'E';
      const depthCells = isEye ? (2.35 * depthK) : ((1.35 + dEdge * 0.45) * depthK);
      cells.push({ i, j, ch, depthCells, isEye });
    }
  }

  const root = new THREE.Group();
  const hinge = new THREE.Group();
  const squash = new THREE.Group();
  root.add(hinge);
  hinge.add(squash);

  const cubeGeo = new RoundedBoxGeometry(cell * 0.96, cell * 0.96, cell * 0.96, 2, cell * 0.14);
  const bodyMat = new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.08 });
  const bodyMesh = new THREE.InstancedMesh(cubeGeo, bodyMat, cells.length);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  squash.add(bodyMesh);

  const eyeMeshes = [];
  const eyeColor = new THREE.Color('#0c0f0e');
  const dummy = new THREE.Object3D();
  const colTmp = new THREE.Color();

  cells.forEach((c, idx) => {
    const x = (c.i - (cols - 1) / 2) * cell;
    const y = (rows - 1 - c.j + 0.5) * cell;
    const sz = c.depthCells;
    const z = c.isEye ? (cell * 0.52) : 0;
    dummy.position.set(x, y, z);
    dummy.scale.set(1, 1, sz);
    dummy.updateMatrix();
    bodyMesh.setMatrixAt(idx, dummy.matrix);
    colTmp.set(palette[c.ch] || palette.B);
    bodyMesh.setColorAt(idx, colTmp);
    if (c.isEye) {
      eyeMeshes.push({ idx, x, y, z, sz, lidColor: new THREE.Color(palette.B) });
    }
  });
  bodyMesh.instanceMatrix.needsUpdate = true;
  bodyMesh.instanceColor.needsUpdate = true;

  function setState({ pos, yaw = 0, hingeAng = 0, sy = 1, sxz = 1, scale = 1, blink = false, vis = true, tiltX = 0, tiltZ = 0 }) {
    root.visible = vis;
    if (!vis) return;
    root.position.set(pos[0], pos[1], pos[2]);
    root.rotation.set(0, yaw, 0);
    // hingeAng: 0 = standing upright, -PI/2 = lying flat sticker on card
    hinge.rotation.x = hingeAng;
    squash.scale.set(sxz * scale, sy * scale, sxz * scale);
    squash.rotation.set(tiltX, 0, tiltZ);

    for (const em of eyeMeshes) {
      bodyMesh.setColorAt(em.idx, blink ? em.lidColor : eyeColor);
    }
    if (eyeMeshes.length) bodyMesh.instanceColor.needsUpdate = true;
  }

  return { root, setState, height: rows * cell, width: cols * cell };
}

// Hop trajectory helper: arc + anticipation squash + landing squash
function evalHops(t, hopsList, restPos) {
  let pos = [restPos[0], restPos[1], restPos[2]];
  let sy = 1, sxz = 1, tiltX = 0;

  for (const h of hopsList) {
    // Anticipation before take-off
    if (t >= h.t0 - 0.12 && t < h.t0) {
      const u = (t - (h.t0 - 0.12)) / 0.12;
      sy = 1 - 0.24 * Math.sin(u * Math.PI);
      sxz = 1 + 0.14 * Math.sin(u * Math.PI);
      pos = [...h.from];
      return { pos, sy, sxz, tiltX: 0.10 * u, active: true };
    }
    // Airborne arc
    if (t >= h.t0 && t <= h.t1) {
      const u = (t - h.t0) / (h.t1 - h.t0);
      const px = lerp(h.from[0], h.to[0], u);
      const pz = lerp(h.from[2], h.to[2], u);
      const basePy = lerp(h.from[1], h.to[1], u);
      const arc = 4 * u * (1 - u) * h.h;
      const py = basePy + arc;
      const stretch = 1 + 0.18 * Math.sin(u * Math.PI);
      sy = stretch;
      sxz = 1 / Math.sqrt(stretch);
      tiltX = lerp(0.18, -0.14, u);
      return { pos: [px, py, pz], sy, sxz, tiltX, active: true };
    }
    // Landing squash right after touchdown
    if (t > h.t1 && t <= h.t1 + 0.22) {
      const u = (t - h.t1) / 0.22;
      const d = Math.exp(-u * 6.5) * Math.sin(u * Math.PI * 2.2);
      sy = 1 - 0.30 * Math.max(0, 1 - u * 2.2) + 0.08 * d;
      sxz = 1 / Math.sqrt(Math.max(0.55, sy));
      pos = [...h.to];
      return { pos, sy, sxz, tiltX: 0, active: false };
    }
    if (t > h.t1) {
      pos = [...h.to];
    }
  }
  return { pos, sy, sxz, tiltX, active: false };
}

// Create expanding flat impact ring mesh
function makeImpactRing(color, maxR = 0.24) {
  const geo = new THREE.RingGeometry(0.72, 1.0, 48);
  const mat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.visible = false;
  function updateAt(t, t0, dur = 0.68, x = 0, z = 0, y = 0.015) {
    if (t < t0 || t > t0 + dur) {
      mesh.visible = false;
      return;
    }
    const u = (t - t0) / dur;
    const e = easeOutCubic(u);
    mesh.visible = true;
    mesh.position.set(x, y, z);
    const s = lerp(0.03, maxR, e);
    mesh.scale.set(s, s, 1);
    mat.opacity = (1 - u) * (1 - u) * 0.85;
  }
  return { mesh, updateAt };
}

// Build oak plank desk texture
function makeOakTexture() {
  const c = makeCanvas(1024, 1024);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(101);
  ctx.fillStyle = '#d3b58c';
  ctx.fillRect(0, 0, 1024, 1024);
  const planks = 6;
  const ph = 1024 / planks;
  for (let p = 0; p < planks; p++) {
    const shade = (rnd() - 0.5) * 14;
    ctx.fillStyle = `rgb(${212 + shade}, ${181 + shade}, ${140 + shade})`;
    ctx.fillRect(0, p * ph, 1024, ph);
    // Plank seam
    ctx.fillStyle = 'rgba(115, 86, 52, 0.28)';
    ctx.fillRect(0, p * ph, 1024, 2.5);
    // Subtle grain lines
    for (let g = 0; g < 36; g++) {
      const gy = p * ph + rnd() * ph;
      ctx.strokeStyle = `rgba(130, 96, 58, ${0.06 + rnd() * 0.09})`;
      ctx.lineWidth = 1 + rnd() * 2.2;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      for (let x = 0; x <= 1024; x += 64) {
        ctx.lineTo(x, gy + Math.sin(x * 0.012 + g) * 5);
      }
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.5, 2.5);
  return tex;
}

// Dotted paper mat texture with printed workflow connector paths
function makeMatTexture(w = 2.64, h = 2.16) {
  const scale = 700;
  const cw = Math.round(w * scale);
  const ch = Math.round(h * scale);
  const c = makeCanvas(cw, ch);
  const ctx = c.getContext('2d');
  ctx.fillStyle = COL.paper;
  ctx.fillRect(0, 0, cw, ch);

  // Regular dot grid every 0.03 units
  const step = 0.03 * scale;
  ctx.fillStyle = COL.dot;
  for (let x = step; x < cw; x += step) {
    for (let y = step; y < ch; y += step) {
      ctx.beginPath();
      ctx.arc(x, y, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Helper to convert world (wx, wz) to mat canvas (cx, cy)
  const wx2c = (wx) => (wx + w / 2) * scale;
  const wz2c = (wz) => (wz + h / 2) * scale;

  // Printed subtle workflow arrows S1 -> S2 -> S3 -> S4 on mat
  ctx.save();
  ctx.strokeStyle = 'rgba(44, 112, 82, 0.28)';
  ctx.lineWidth = 5;
  ctx.setLineDash([12, 10]);
  ctx.lineCap = 'round';
  // S1 -> S2
  ctx.beginPath();
  ctx.moveTo(wx2c(-0.18), wz2c(-0.34));
  ctx.quadraticCurveTo(wx2c(0.02), wz2c(-0.42), wx2c(0.14), wz2c(-0.34));
  ctx.stroke();
  // S2 -> S3 (gentle diagonal S)
  ctx.beginPath();
  ctx.moveTo(wx2c(0.32), wz2c(-0.02));
  ctx.bezierCurveTo(wx2c(0.24), wz2c(0.16), wx2c(-0.28), wz2c(0.10), wx2c(-0.36), wz2c(0.24));
  ctx.stroke();
  // S3 -> S4
  ctx.strokeStyle = 'rgba(44, 112, 82, 0.48)';
  ctx.setLineDash([]);
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(wx2c(-0.02), wz2c(0.42));
  ctx.lineTo(wx2c(0.12), wz2c(0.42));
  ctx.stroke();
  ctx.restore();

  // Subtle printed mat corner marks
  ctx.strokeStyle = 'rgba(19, 27, 24, 0.14)';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, cw - 48, ch - 48);

  addPaperGrain(ctx, cw, ch, 77, 0.025);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Soft warm 4-pane window light patch
function makeWindowPatchTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);
  ctx.filter = 'blur(26px)';
  ctx.fillStyle = 'rgba(255, 244, 214, 0.92)';
  ctx.fillRect(56, 56, 178, 178);
  ctx.fillRect(278, 56, 178, 178);
  ctx.fillRect(56, 278, 178, 178);
  ctx.fillRect(278, 278, 178, 178);
  ctx.filter = 'none';
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Helper to draw Station 1: WhatsApp B2B Phone Card
function drawWhatsAppCard(ctx, w, h, stateKey) {
  ctx.clearRect(0, 0, w, h);
  // Dark titanium bezel
  rr(ctx, 0, 0, w, h, 72);
  ctx.fillStyle = '#181f1d';
  ctx.fill();
  // Inner screen
  rr(ctx, 20, 20, w - 40, h - 40, 54);
  ctx.fillStyle = '#f2f5f3';
  ctx.fill();

  // Dynamic Island
  rr(ctx, w / 2 - 74, 38, 148, 34, 17);
  ctx.fillStyle = '#0e1311';
  ctx.fill();

  // Status bar time
  ctx.fillStyle = '#181f1d';
  ctx.font = `700 28px ${FONT_MONO}`;
  ctx.fillText('10:12', 52, 66);

  // WhatsApp Header
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(20, 92, w - 40, 108);
  ctx.fillStyle = '#e0e6e3';
  ctx.fillRect(20, 198, w - 40, 2);
  // Avatar circle
  ctx.beginPath();
  ctx.arc(88, 146, 32, 0, Math.PI * 2);
  ctx.fillStyle = COL.amber;
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 30px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText('DN', 88, 156);
  ctx.textAlign = 'left';
  ctx.fillStyle = COL.ink;
  ctx.font = `800 34px ${FONT_SANS}`;
  ctx.fillText('Distribuidora Norte', 136, 140);
  ctx.fillStyle = COL.wa;
  ctx.font = `700 24px ${FONT_BODY}`;
  ctx.fillText('● en línea · pedido mayorista', 136, 174);

  // Chat wallpaper dots
  ctx.fillStyle = 'rgba(44,112,82,0.06)';
  for (let gx = 48; gx < w - 40; gx += 42) {
    for (let gy = 230; gy < h - 130; gy += 42) {
      ctx.beginPath();
      ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Incoming bubble (ALWAYS visible from Frame 0!)
  rr(ctx, 44, 240, w - 126, 200, 28);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#dde5e1';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Order badge inside bubble
  rr(ctx, 70, 266, 266, 46, 12);
  ctx.fillStyle = '#fff4e5';
  ctx.fill();
  ctx.fillStyle = '#b96504';
  ctx.font = `700 26px ${FONT_MONO}`;
  ctx.fillText('PEDIDO · 500 UDS', 90, 298);

  ctx.fillStyle = COL.ink;
  ctx.font = `700 36px ${FONT_SANS}`;
  ctx.fillText('Hola, ¿me cotizas', 70, 360);
  ctx.fillText('500 unidades hoy?', 70, 404);
  ctx.fillStyle = COL.mute;
  ctx.font = `500 22px ${FONT_MONO}`;
  ctx.fillText('10:12', w - 165, 420);

  // Outgoing bubble ("Ya te envío la cotización")
  if (stateKey >= 1) {
    rr(ctx, 118, 474, w - 162, 134, 28);
    ctx.fillStyle = '#dcf8e8';
    ctx.fill();
    ctx.strokeStyle = '#a4cebb';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = COL.ink;
    ctx.font = `700 36px ${FONT_SANS}`;
    ctx.fillText('¡Claro! Ya te envío', 148, 530);
    ctx.fillText('la cotización.', 148, 574);
    ctx.fillStyle = '#2570a8';
    ctx.font = `700 24px ${FONT_MONO}`;
    ctx.fillText('✓✓', w - 118, 588);
  }

  // Amber delay warning banner
  if (stateKey >= 2) {
    rr(ctx, 56, 650, w - 112, 86, 20);
    ctx.fillStyle = '#fff1f0';
    ctx.fill();
    ctx.strokeStyle = COL.red;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = COL.red;
    ctx.font = `800 30px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.fillText('REVISANDO PRECIOS Y BODEGA...', w / 2, 703);
    ctx.textAlign = 'left';
  }

  // Input bar at bottom (real complete phone screen!)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(20, h - 134, w - 40, 114);
  rr(ctx, 48, h - 114, w - 168, 66, 33);
  ctx.fillStyle = '#eef2f0';
  ctx.fill();
  ctx.fillStyle = COL.mute;
  ctx.font = `500 28px ${FONT_BODY}`;
  ctx.fillText('Escribe un mensaje...', 80, h - 71);
  ctx.beginPath();
  ctx.arc(w - 78, h - 81, 32, 0, Math.PI * 2);
  ctx.fillStyle = COL.wa;
  ctx.fill();
  // Home bar
  rr(ctx, w / 2 - 90, h - 38, 180, 9, 4.5);
  ctx.fillStyle = '#181f1d';
  ctx.fill();
}

// Tent card clock face
function drawTentClock(ctx, w, h, hoursVal, isRed) {
  ctx.fillStyle = isRed ? '#fff0f0' : '#fcfdfc';
  ctx.fillRect(0, 0, w, h);
  // Top bar
  ctx.fillStyle = isRed ? COL.red : COL.ink;
  ctx.fillRect(0, 0, w, 64);
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 26px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.fillText('TIEMPO DE RESPUESTA', w / 2, 41);

  // Huge clock display
  const hh = Math.floor(hoursVal);
  const mm = Math.floor((hoursVal - hh) * 60);
  const label = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')} H`;
  ctx.fillStyle = isRed ? COL.red : COL.amber;
  ctx.font = `800 94px ${FONT_MONO}`;
  ctx.fillText(label, w / 2, 188);

  // Sub badge
  rr(ctx, 76, 224, w - 152, 54, 14);
  ctx.fillStyle = isRed ? COL.red : '#fff4e5';
  ctx.fill();
  ctx.fillStyle = isRed ? '#ffffff' : '#b45f06';
  ctx.font = `800 28px ${FONT_SANS}`;
  ctx.fillText(isRed ? '24 HORAS PERDIDAS' : 'EN ESPERA...', w / 2, 261);
  ctx.textAlign = 'left';
}

// Station 2A: Excel price sheet card
function drawExcelCard(ctx, w, h, errState) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  // Classic Excel header
  ctx.fillStyle = COL.excel;
  ctx.fillRect(0, 0, w, 74);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 32px ${FONT_SANS}`;
  ctx.fillText('PRECIOS_V7_FINAL.XLSX', 26, 48);

  // fx formula bar
  ctx.fillStyle = '#f3f6f4';
  ctx.fillRect(0, 74, w, 50);
  ctx.fillStyle = '#217346';
  ctx.font = `italic 700 28px ${FONT_BODY}`;
  ctx.fillText('fx', 24, 109);
  ctx.fillStyle = errState ? COL.red : COL.ink;
  ctx.font = `500 25px ${FONT_MONO}`;
  ctx.fillText(errState ? '=BUSCARV(A4;#¡REF!;3)' : '=LISTA_MAYORISTA!C4', 76, 109);

  // Grid headers
  const cols = [0, 80, 290, 460, w];
  ctx.fillStyle = '#e7ece9';
  ctx.fillRect(0, 124, w, 46);
  ctx.strokeStyle = '#cbd5d0';
  ctx.lineWidth = 2;
  const rows = [124, 170, 240, 310, 380, h];
  for (let i = 0; i < rows.length; i++) {
    ctx.beginPath(); ctx.moveTo(0, rows[i]); ctx.lineTo(w, rows[i]); ctx.stroke();
  }
  for (let i = 0; i < cols.length; i++) {
    ctx.beginPath(); ctx.moveTo(cols[i], 124); ctx.lineTo(cols[i], h); ctx.stroke();
  }
  ctx.fillStyle = '#4e5c56';
  ctx.font = `700 24px ${FONT_MONO}`;
  ctx.fillText('A · SKU', 96, 155);
  ctx.fillText('B · CANT', 306, 155);
  ctx.fillText('C · TOTAL', 476, 155);

  const items = [
    ['KIT-PRO-01', '500', errState ? '#¡REF!' : '$85.00'],
    ['MOD-IND-04', '200', errState ? '#¡VALOR!' : '$42.50'],
    ['LOT-ESP-09', '500', errState ? '#¡REF!' : '$19.20'],
  ];
  items.forEach((it, idx) => {
    const y = 216 + idx * 70;
    ctx.fillStyle = COL.mute;
    ctx.font = `700 24px ${FONT_MONO}`;
    ctx.fillText(String(idx + 1), 32, y);
    ctx.fillStyle = COL.ink;
    ctx.font = `600 25px ${FONT_MONO}`;
    ctx.fillText(it[0], 96, y);
    ctx.fillText(it[1], 320, y);
    if (errState) {
      ctx.fillStyle = '#ffe5e5';
      ctx.fillRect(462, rows[idx + 1] + 2, w - 464, 66);
      ctx.fillStyle = COL.red;
      ctx.font = `800 28px ${FONT_MONO}`;
      ctx.fillText(it[2], 478, y);
    } else {
      ctx.fillStyle = COL.ink;
      ctx.fillText(it[2], 478, y);
    }
  });
}

// Station 2B: Bodega stock card
function drawStockCard(ctx, w, h, alertOn) {
  ctx.fillStyle = '#fcfdfc';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = alertOn ? COL.red : '#364540';
  ctx.fillRect(0, 0, w, 72);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 32px ${FONT_SANS}`;
  ctx.fillText('INVENTARIO BODEGA', 28, 48);

  const lines = [
    ['PASILLO A · 500 UDS', '¿320?'],
    ['PASILLO B · RESERVA', '¿---?'],
    ['SISTEMA VS EXCEL', 'NO COINCIDE'],
  ];
  lines.forEach((l, i) => {
    const y = 148 + i * 86;
    ctx.fillStyle = COL.ink;
    ctx.font = `700 26px ${FONT_MONO}`;
    ctx.fillText(l[0], 28, y);
    ctx.fillStyle = alertOn ? COL.red : COL.amber;
    ctx.font = `800 28px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.fillText(l[1], w - 28, y);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#e2e7e5';
    ctx.fillRect(28, y + 24, w - 56, 2);
  });

  if (alertOn) {
    ctx.save();
    ctx.translate(w / 2, h - 94);
    ctx.rotate(-0.08);
    rr(ctx, -185, -42, 370, 84, 14);
    ctx.fillStyle = 'rgba(255, 240, 240, 0.96)';
    ctx.fill();
    ctx.strokeStyle = COL.red;
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.fillStyle = COL.red;
    ctx.font = `800 38px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.fillText('SIN CONFIRMAR', 0, 14);
    ctx.restore();
  }
}

// Station 2C: Manual PDF card
function drawManualPdfCard(ctx, w, h, broken) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#5a3f3f';
  ctx.fillRect(0, 0, w, 72);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 32px ${FONT_SANS}`;
  ctx.fillText('PLANTILLA_COTIZ.PDF', 28, 48);

  // Skeleton misaligned table
  const bars = [
    [34, 120, 320, 28, '#cbd4d0'],
    [34, 166, 510, 24, '#e1e7e4'],
    [46, 212, 480, 24, '#e1e7e4'],
    [22, 258, 520, 24, '#e1e7e4'],
  ];
  bars.forEach(([x, y, bw, bh, c]) => {
    rr(ctx, x, y, bw, bh, 8);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Misaligned warning box
  rr(ctx, 34, 316, w - 68, 92, 16);
  ctx.fillStyle = broken ? '#ffe8e8' : '#f4f6f5';
  ctx.fill();
  ctx.strokeStyle = broken ? COL.red : '#cbd4d0';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = broken ? COL.red : COL.mute;
  ctx.font = `800 34px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText(broken ? 'FORMATO DESCUADRADO' : 'ARMANDO MANUAL...', w / 2, 374);
  ctx.textAlign = 'left';
}

// Station 3: Race Track card
function drawRaceCard(ctx, w, h, stage) {
  ctx.fillStyle = '#fcfdfc';
  ctx.fillRect(0, 0, w, h);

  // Header
  ctx.fillStyle = COL.ink;
  ctx.font = `700 28px ${FONT_MONO}`;
  ctx.fillText('QUIÉN CIERRA EL NEGOCIO', 44, 62);
  ctx.fillStyle = '#e0e6e3';
  ctx.fillRect(44, 86, w - 88, 3);

  // Top lane: MÁS BARATO (grey, slow)
  rr(ctx, 44, 130, w - 250, 152, 22);
  ctx.fillStyle = '#eff2f1';
  ctx.fill();
  ctx.strokeStyle = '#d3dbd7';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#5e6b66';
  ctx.font = `800 30px ${FONT_SANS}`;
  ctx.fillText('OPCIÓN A · MÁS BARATO', 74, 178);
  ctx.fillStyle = '#9aa6a1';
  ctx.font = `700 24px ${FONT_MONO}`;
  ctx.fillText('24H EN RESPONDER → TARDE', 74, 218);
  // Dashed lane track
  ctx.strokeStyle = '#b9c4c0';
  ctx.lineWidth = 6;
  ctx.setLineDash([16, 14]);
  ctx.beginPath(); ctx.moveTo(74, 250); ctx.lineTo(w - 240, 250); ctx.stroke();
  ctx.setLineDash([]);

  // Bottom lane: CLARA Y RÁPIDA (jade winner!)
  const winGlow = stage >= 2;
  rr(ctx, 44, 314, w - 250, 156, 22);
  ctx.fillStyle = winGlow ? '#e5f7ee' : '#f1f7f4';
  ctx.fill();
  ctx.strokeStyle = winGlow ? COL.jadeMid : '#bfd5c9';
  ctx.lineWidth = winGlow ? 6 : 3;
  ctx.stroke();
  ctx.fillStyle = COL.jadeMid;
  ctx.font = `800 30px ${FONT_SANS}`;
  ctx.fillText('OPCIÓN B · CLARA Y RÁPIDA', 74, 362);
  ctx.fillStyle = winGlow ? COL.jadeMid : '#5e7a6d';
  ctx.font = `700 24px ${FONT_MONO}`;
  ctx.fillText('MISMO DÍA · EN 1 CLIC', 74, 402);
  ctx.strokeStyle = winGlow ? COL.jadeBright : '#8cbca5';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(74, 434); ctx.lineTo(w - 240, 434); ctx.stroke();

  // Right Target Hub: CLIENTE
  const hubHot = stage >= 2;
  const hubWon = stage >= 3;
  rr(ctx, w - 184, 130, 140, 340, 26);
  ctx.fillStyle = hubWon ? COL.jadeDark : (hubHot ? '#fff3df' : '#f4f6f5');
  ctx.fill();
  ctx.strokeStyle = hubWon ? COL.jadeBright : (hubHot ? COL.amber : '#cbd4d0');
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = hubWon ? COL.jadeBright : (hubHot ? '#b96504' : COL.ink);
  ctx.font = `800 24px ${FONT_MONO}`;
  ctx.fillText('CLIENTE', w - 114, 210);
  // Warm thermal circle
  ctx.beginPath();
  ctx.arc(w - 114, 294, 38, 0, Math.PI * 2);
  ctx.fillStyle = hubWon ? COL.jadeBright : (hubHot ? COL.amber : '#bcc6c2');
  ctx.fill();
  ctx.fillStyle = hubWon ? COL.jadeDark : '#ffffff';
  ctx.font = `800 32px ${FONT_SANS}`;
  ctx.fillText(hubWon ? '✓' : '★', w - 114, 306);

  ctx.fillStyle = hubWon ? COL.jadeBright : (hubHot ? '#b96504' : COL.mute);
  ctx.font = `800 22px ${FONT_MONO}`;
  ctx.fillText(hubWon ? 'CERRADA' : (hubHot ? 'CALIENTE' : 'ESPERA'), w - 114, 376);
  ctx.fillText(hubWon ? 'HOY' : 'B2B', w - 114, 408);
  ctx.textAlign = 'left';
}

// Station 4: HERO Autonomek Mineral Jade Catalog & Cotizador Slab
function drawHeroCard(ctx, w, h, isoImg, tierActive, clicked) {
  // Deep Mineral Jade gradient surface
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#14201b');
  grad.addColorStop(0.55, '#0b120f');
  grad.addColorStop(1, '#070b09');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(164, 206, 187, 0.06)';
  ctx.lineWidth = 2;
  for (let gx = 48; gx < w; gx += 48) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
  }
  for (let gy = 48; gy < h; gy += 48) {
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
  }

  // Hairline jade border
  rr(ctx, 18, 18, w - 36, h - 36, 36);
  ctx.strokeStyle = clicked ? COL.jadeBright : 'rgba(85, 208, 153, 0.55)';
  ctx.lineWidth = clicked ? 7 : 4;
  ctx.stroke();

  // Official Keystone A isotipo
  if (isoImg && isoImg.complete && isoImg.naturalWidth > 0) {
    ctx.drawImage(isoImg, 54, 52, 66, 66);
  } else {
    rr(ctx, 54, 52, 66, 66, 14);
    ctx.fillStyle = COL.jadeMid;
    ctx.fill();
  }

  ctx.fillStyle = COL.jadeMint;
  ctx.font = `700 24px ${FONT_MONO}`;
  ctx.fillText('AUTONOMEK · CATÁLOGO B2B', 138, 78);
  ctx.fillStyle = '#f2f7f4';
  ctx.font = `800 38px ${FONT_SANS}`;
  ctx.fillText('Cotizador Interactivo', 138, 118);

  // Live stock pill
  rr(ctx, 54, 158, w - 108, 66, 18);
  ctx.fillStyle = 'rgba(85, 208, 153, 0.14)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(85, 208, 153, 0.5)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = COL.jadeBright;
  ctx.font = `700 26px ${FONT_MONO}`;
  ctx.fillText('● EN STOCK REAL · 2,400 UDS', 82, 200);

  // Tier selector chips
  ctx.fillStyle = COL.jadeMint;
  ctx.font = `700 22px ${FONT_MONO}`;
  ctx.fillText('ESCALA MAYORISTA', 54, 272);
  const tiers = ['100 UDS', '500 UDS', '1,000 UDS'];
  const tw = (w - 132) / 3;
  tiers.forEach((lbl, idx) => {
    const active = idx === tierActive;
    const x = 54 + idx * (tw + 12);
    rr(ctx, x, 290, tw, 82, 18);
    ctx.fillStyle = active ? COL.jadeMid : '#16221d';
    ctx.fill();
    ctx.strokeStyle = active ? COL.jadeBright : 'rgba(164, 206, 187, 0.25)';
    ctx.lineWidth = active ? 4.5 : 2;
    ctx.stroke();
    ctx.fillStyle = active ? '#ffffff' : COL.jadeMint;
    ctx.font = `800 26px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.fillText(lbl, x + tw / 2, 340);
    ctx.textAlign = 'left';
  });

  // Price summary box
  rr(ctx, 54, 404, w - 108, 146, 22);
  ctx.fillStyle = '#0e1713';
  ctx.fill();
  ctx.strokeStyle = 'rgba(164, 206, 187, 0.22)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  const prices = ['$9,800', '$42,500', '$78,000'];
  const units = ['100 UDS · $98 c/u', '500 UDS · $85 c/u', '1,000 UDS · $78 c/u'];
  ctx.fillStyle = COL.jadeMint;
  ctx.font = `600 24px ${FONT_MONO}`;
  ctx.fillText(units[tierActive], 82, 452);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 66px ${FONT_SANS}`;
  ctx.fillText(prices[tierActive], 82, 524);
  ctx.fillStyle = COL.jadeBright;
  ctx.font = `700 26px ${FONT_MONO}`;
  ctx.textAlign = 'right';
  ctx.fillText('TOTAL USD', w - 82, 514);
  ctx.textAlign = 'left';

  // Bottom slot hint beneath physical 3D button
  ctx.fillStyle = clicked ? COL.jadeBright : 'rgba(164,206,187,0.45)';
  ctx.font = `700 22px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.fillText(clicked ? '✓ PDF #COT-842 GENERADO' : 'LISTO PARA GENERAR PDF', w / 2, h - 56);
  ctx.textAlign = 'left';
}

// Extruded 3D PDF Document texture
function drawPdfDoc(ctx, w, h, isoImg) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = COL.jadeDark;
  ctx.fillRect(0, 0, w, 108);
  if (isoImg && isoImg.complete && isoImg.naturalWidth > 0) {
    ctx.drawImage(isoImg, 28, 22, 62, 62);
  }
  ctx.fillStyle = COL.jadeBright;
  ctx.font = `700 22px ${FONT_MONO}`;
  ctx.fillText('COTIZACIÓN FORMAL', 106, 48);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 38px ${FONT_SANS}`;
  ctx.fillText('#COT-842', 106, 86);

  // Invoice rows
  ctx.fillStyle = COL.mute;
  ctx.font = `700 20px ${FONT_MONO}`;
  ctx.fillText('CLIENTE: DISTRIBUIDORA NORTE', 30, 152);
  ctx.fillText('CANTIDAD: 500 UDS · EN STOCK', 30, 188);
  ctx.fillStyle = '#e0e7e4';
  ctx.fillRect(30, 210, w - 60, 3);
  for (let i = 0; i < 4; i++) {
    rr(ctx, 30, 232 + i * 38, w - 160, 20, 6);
    ctx.fillStyle = '#e6ece9';
    ctx.fill();
    rr(ctx, w - 110, 232 + i * 38, 80, 20, 6);
    ctx.fillStyle = '#c5dcd1';
    ctx.fill();
  }
  // Total bar
  rr(ctx, 30, 400, w - 60, 74, 14);
  ctx.fillStyle = '#e8f7f0';
  ctx.fill();
  ctx.strokeStyle = COL.jadeMid;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = COL.jadeDark;
  ctx.font = `800 34px ${FONT_SANS}`;
  ctx.fillText('$42,500 USD', 52, 449);

  // Stamp
  ctx.save();
  ctx.translate(w - 115, 345);
  ctx.rotate(-0.18);
  rr(ctx, -84, -26, 168, 52, 10);
  ctx.fillStyle = COL.jadeMid;
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 24px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.fillText('1 CLIC ✓', 0, 9);
  ctx.restore();
}

// Closing Curtain Call Card with official horizontal logo
function drawClosingCard(ctx, w, h, logoImg) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#14201b');
  g.addColorStop(1, '#060a08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  rr(ctx, 18, 18, w - 36, h - 36, 36);
  ctx.strokeStyle = COL.jadeBright;
  ctx.lineWidth = 6;
  ctx.stroke();

  if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
    const targetH = 112;
    const ratio = logoImg.naturalWidth / logoImg.naturalHeight;
    const targetW = Math.min(w - 140, targetH * ratio);
    const drawH = targetW / ratio;
    ctx.drawImage(logoImg, (w - targetW) / 2, 56 + (112 - drawH) / 2, targetW, drawH);
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 66px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.fillText('AUTONOMEK', w / 2, 134);
    ctx.textAlign = 'left';
  }

  // Bright CTA pill
  rr(ctx, 118, 210, w - 236, 112, 56);
  ctx.fillStyle = COL.jadeBright;
  ctx.fill();
  ctx.fillStyle = COL.jadeDark;
  ctx.font = `800 46px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText('COMENTA: COTIZADOR', w / 2, 282);

  ctx.fillStyle = COL.jadeMint;
  ctx.font = `600 28px ${FONT_BODY}`;
  ctx.fillText('Te enseñamos cómo acelerar tus cierres', w / 2, 378);
  ctx.textAlign = 'left';
}

// Smooth cubic interpolation for camera keyframes
function sampleCameraKeys(t, keys) {
  if (t <= keys[0][0]) return keys[0];
  if (t >= keys[keys.length - 1][0]) return keys[keys.length - 1];
  let idx = 0;
  for (let i = 0; i < keys.length - 1; i++) {
    if (t >= keys[i][0] && t <= keys[i + 1][0]) {
      idx = i;
      break;
    }
  }
  const a = keys[idx];
  const b = keys[idx + 1];
  const u = (t - a[0]) / Math.max(0.0001, b[0] - a[0]);
  const e = smooth(u);
  // Subtle upward arc during long camera whips so the desk stays in view!
  const distTargets = Math.hypot(a[1][0] - b[1][0], a[1][2] - b[1][2]);
  const arcBoost = distTargets > 0.35 ? Math.sin(u * Math.PI) * 0.16 : 0;
  return [
    t,
    [
      lerp(a[1][0], b[1][0], e),
      lerp(a[1][1], b[1][1], e),
      lerp(a[1][2], b[1][2], e),
    ],
    lerp(a[2], b[2], e) + arcBoost,
    lerp(a[3], b[3], e),
    lerp(a[4], b[4], e),
    lerp(a[5], b[5], e),
  ];
}

export function initDeskScene(canvas, timelineData) {
  const palabras = (timelineData && timelineData.palabras) || [];
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ]/g, '');
  const findWord = (word, fallback) => {
    const k = norm(word);
    for (const p of palabras) {
      const pw = norm(p.w);
      if (pw === k || (k.length >= 4 && pw.startsWith(k))) return p.s;
    }
    return fallback;
  };

  // Word anchors strictly tied to Whisper timeline.json
  const T = {
    ya: findWord('ya', 4.44),
    pero: findWord('pero', 6.52),
    precios: findWord('precios', 7.46),
    inventario: findWord('inventario', 8.26),
    pdf: findWord('pdf', 9.30),
    horas24: findWord('veinticuatro', 10.34),
    sabes: findWord('sabes', 12.46),
    barato: findWord('barato', 15.40),
    primero: findWord('primero', 17.16),
    caliente: findWord('caliente', 19.98),
    autonomek: findWord('autonomek', 21.70),
    catalogo: findWord('catalogo', 22.66),
    cotizador: findWord('cotizador', 23.20),
    mayoristas: findWord('mayoristas', 26.68),
    clic: findWord('clic', 29.02),
    cierran: findWord('cierran', 29.48),
    dia: findWord('dia', 30.56),
    comenta: findWord('comenta', 32.06),
    cta: findWord('cotizador', 32.98), // second occurrence handled below
    dur: ((timelineData && timelineData.dur) || 36.576) + 0.8,
  };
  // Grab the final COTIZADOR word cleanly
  for (let i = palabras.length - 1; i >= 0; i--) {
    if (norm(palabras[i].w) === 'cotizador') { T.cta = palabras[i].s; break; }
  }

  // Load pre-warmed brand images
  const isoImg = document.getElementById('img-isotipo');
  const logoImg = document.getElementById('img-logo-horiz');

  // Renderer
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
  renderer.setSize(1080, 1920, false);
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e6ebea');
  scene.fog = new THREE.FogExp2(0xe6ebea, 0.11);

  const camera = new THREE.PerspectiveCamera(40, 1080 / 1920, 0.08, 18);

  // Lights: low warm sun from back-left (22° elevation) + cool sky / warm oak hemisphere
  const hemi = new THREE.HemisphereLight(0xd2e4f2, 0xe2c49c, 0.96);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff1d6, 2.35);
  sun.position.set(-2.6, 1.38, -1.7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 9.0;
  sun.shadow.camera.left = -1.75;
  sun.shadow.camera.right = 1.75;
  sun.shadow.camera.top = 1.75;
  sun.shadow.camera.bottom = -1.75;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.015;
  sun.shadow.radius = 3.2;
  scene.add(sun);
  scene.add(sun.target);

  const rim = new THREE.DirectionalLight(0xeef6f2, 0.42);
  rim.position.set(2.2, 2.0, 2.4);
  scene.add(rim);

  // Light oak desk surface
  const deskGeo = new THREE.PlaneGeometry(7.0, 7.0);
  const deskMat = new THREE.MeshStandardMaterial({ map: makeOakTexture(), roughness: 0.82, metalness: 0.02 });
  const desk = new THREE.Mesh(deskGeo, deskMat);
  desk.rotation.x = -Math.PI / 2;
  desk.position.y = -0.008;
  desk.receiveShadow = true;
  scene.add(desk);

  // Dotted paper mat (2.64 x 2.16 -> top at y = 0)
  const matW = 2.64, matH = 2.16;
  const matGeo = new RoundedBoxGeometry(matW, 0.008, matH, 2, 0.003);
  const matSide = new THREE.MeshStandardMaterial({ color: 0xd6dedb, roughness: 0.9 });
  const matMesh = new THREE.Mesh(matGeo, matSide);
  matMesh.position.y = -0.004;
  matMesh.receiveShadow = true;
  scene.add(matMesh);

  const matTop = new THREE.Mesh(
    new THREE.PlaneGeometry(matW, matH),
    new THREE.MeshStandardMaterial({ map: makeMatTexture(matW, matH), roughness: 0.88, metalness: 0.01 })
  );
  matTop.rotation.x = -Math.PI / 2;
  matTop.position.y = 0.0005;
  matTop.receiveShadow = true;
  scene.add(matTop);

  // Soft warm 4-pane window light patch across the desk
  const winPatch = new THREE.Mesh(
    new THREE.PlaneGeometry(1.65, 1.45),
    new THREE.MeshBasicMaterial({
      map: makeWindowPatchTexture(),
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  winPatch.rotation.x = -Math.PI / 2;
  winPatch.rotation.z = 0.24;
  winPatch.position.set(0.18, 0.0014, 0.06);
  scene.add(winPatch);

  // Everyday desk perimeter props (depth + sunlit toy-photo realism)
  const mugGrp = new THREE.Group();
  const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.16, 28), new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.38 }));
  mugBody.position.y = 0.08;
  mugBody.castShadow = true; mugBody.receiveShadow = true;
  mugGrp.add(mugBody);
  const coffeeTop = new THREE.Mesh(new THREE.CircleGeometry(0.086, 24), new THREE.MeshStandardMaterial({ color: 0x3b2416, roughness: 0.2 }));
  coffeeTop.rotation.x = -Math.PI / 2; coffeeTop.position.y = 0.156;
  mugGrp.add(coffeeTop);
  const mugHandle = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.012, 10, 20, Math.PI), new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.38 }));
  mugHandle.rotation.z = -Math.PI / 2; mugHandle.position.set(0.095, 0.08, 0); mugHandle.castShadow = true;
  mugGrp.add(mugHandle);
  mugGrp.position.set(-0.96, 0, -0.62);
  scene.add(mugGrp);

  // Drafting pen with jade clip
  const penGrp = new THREE.Group();
  const penBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.38, 16), new THREE.MeshStandardMaterial({ color: 0x202b27, roughness: 0.35, metalness: 0.25 }));
  penBarrel.rotation.z = Math.PI / 2; penBarrel.position.y = 0.014; penBarrel.castShadow = true;
  penGrp.add(penBarrel);
  const penTip = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.045, 16), new THREE.MeshStandardMaterial({ color: 0xd9b36b, roughness: 0.3, metalness: 0.7 }));
  penTip.rotation.z = -Math.PI / 2; penTip.position.set(0.212, 0.014, 0);
  penGrp.add(penTip);
  const penClip = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.008, 0.012), new THREE.MeshStandardMaterial({ color: 0x55d099, roughness: 0.28, metalness: 0.5 }));
  penClip.position.set(-0.09, 0.029, 0);
  penGrp.add(penClip);
  penGrp.rotation.y = 0.52;
  penGrp.position.set(0.92, 0, -0.56);
  scene.add(penGrp);

  // Stack of sticky notes
  const stickyStack = new THREE.Mesh(new RoundedBoxGeometry(0.20, 0.028, 0.20, 2, 0.004), new THREE.MeshStandardMaterial({ color: 0xf6e6a6, roughness: 0.85 }));
  stickyStack.position.set(-0.98, 0.014, 0.30); stickyStack.rotation.y = -0.18;
  stickyStack.castShadow = true; stickyStack.receiveShadow = true;
  scene.add(stickyStack);
  const stickyTop = new THREE.Mesh(new RoundedBoxGeometry(0.195, 0.005, 0.195, 1, 0.002), new THREE.MeshStandardMaterial({ color: 0xb7e4cf, roughness: 0.85 }));
  stickyTop.position.set(-0.96, 0.031, 0.29); stickyTop.rotation.y = 0.08;
  stickyTop.castShadow = true;
  scene.add(stickyTop);

  // Wooden ruler along far right edge
  const ruler = new THREE.Mesh(new RoundedBoxGeometry(0.085, 0.010, 0.62, 2, 0.002), new THREE.MeshStandardMaterial({ color: 0xcba675, roughness: 0.72 }));
  ruler.position.set(1.02, 0.005, 0.18); ruler.rotation.y = -0.14;
  ruler.castShadow = true; ruler.receiveShadow = true;
  scene.add(ruler);

  // ── STATION 1: WhatsApp B2B Phone Card + Standing Tent Clock ──
  const waCanvas = makeCanvas(760, 920);
  drawWhatsAppCard(waCanvas.getContext('2d'), 760, 920, 0);
  const cardS1 = makeCard({ w: 0.48, h: 0.58, thick: 0.015, radius: 0.038, sideColor: 0x1b2320, topCanvas: waCanvas, roughness: 0.42 });
  cardS1.position.set(-0.44, 0, -0.34);
  scene.add(cardS1);

  // Standing Tent Card Clock beside S1
  const clockCanvas = makeCanvas(640, 320);
  drawTentClock(clockCanvas.getContext('2d'), 640, 320, 0, false);
  const clockTex = new THREE.CanvasTexture(clockCanvas);
  clockTex.colorSpace = THREE.SRGBColorSpace;
  clockTex.anisotropy = 8;
  const tentGrp = new THREE.Group();
  const tentGeo = new RoundedBoxGeometry(0.38, 0.19, 0.014, 2, 0.004);
  const tentBack = new THREE.Mesh(tentGeo, new THREE.MeshStandardMaterial({ color: 0xf4f6f5, roughness: 0.7 }));
  tentBack.position.set(0, 0.095, 0); tentBack.rotation.x = -0.22;
  tentBack.castShadow = true; tentBack.receiveShadow = true;
  tentGrp.add(tentBack);
  const tentFace = new THREE.Mesh(new THREE.PlaneGeometry(0.365, 0.18), new THREE.MeshStandardMaterial({ map: clockTex, roughness: 0.5 }));
  tentFace.position.set(0, 0.095, 0.0085); tentFace.rotation.x = -0.22;
  tentGrp.add(tentFace);
  tentGrp.position.set(-0.08, 0, -0.62);
  tentGrp.rotation.y = -0.18;
  scene.add(tentGrp);

  // ── STATION 2: Trío del Caos (Precios / Bodega / PDF) ──
  const excelCanvas = makeCanvas(700, 480);
  drawExcelCard(excelCanvas.getContext('2d'), 700, 480, false);
  const card2A = makeCard({ w: 0.44, h: 0.30, thick: 0.011, topCanvas: excelCanvas });
  card2A.position.set(0.28, 0, -0.46);
  card2A.rotation.y = -0.09;
  scene.add(card2A);

  const stockCanvas = makeCanvas(640, 480);
  drawStockCard(stockCanvas.getContext('2d'), 640, 480, false);
  const card2B = makeCard({ w: 0.40, h: 0.30, thick: 0.012, topCanvas: stockCanvas });
  card2B.position.set(0.56, 0.004, -0.28);
  card2B.rotation.y = 0.08;
  scene.add(card2B);

  // Red blinking alert lamp dome on Bodega card
  const lampDomeMat = new THREE.MeshStandardMaterial({ color: 0x6b2c2c, emissive: 0xd23a3a, emissiveIntensity: 0.0, roughness: 0.25 });
  const lampDome = new THREE.Mesh(new THREE.SphereGeometry(0.024, 18, 14, 0, Math.PI * 2, 0, Math.PI / 2), lampDomeMat);
  lampDome.position.set(0.14, 0.013, -0.11);
  card2B.add(lampDome);

  const pdfOldCanvas = makeCanvas(640, 450);
  drawManualPdfCard(pdfOldCanvas.getContext('2d'), 640, 450, false);
  const card2C = makeCard({ w: 0.42, h: 0.29, thick: 0.011, topCanvas: pdfOldCanvas });
  card2C.position.set(0.32, 0.008, -0.14);
  card2C.rotation.y = -0.04;
  scene.add(card2C);

  // 3 physical "paper jam" bricks that drop onto Station 2
  const jamBricks = [
    { x: 0.20, z: -0.38, t0: T.precios, c: 0xd23a3a },
    { x: 0.62, z: -0.22, t0: T.inventario, c: 0xe8890c },
    { x: 0.44, z: -0.08, t0: T.pdf, c: 0xd23a3a },
  ].map((b) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(0.056, 0.028, 0.042, 2, 0.005), new THREE.MeshStandardMaterial({ color: b.c, roughness: 0.45 }));
    m.castShadow = true; m.visible = false;
    scene.add(m);
    return { mesh: m, ...b };
  });

  // ── STATION 3: Race Track (Más barato vs. Clara y rápida) ──
  const raceCanvas = makeCanvas(960, 560);
  drawRaceCard(raceCanvas.getContext('2d'), 960, 560, 0);
  const cardS3 = makeCard({ w: 0.72, h: 0.42, thick: 0.013, radius: 0.026, topCanvas: raceCanvas });
  cardS3.position.set(-0.34, 0, 0.42);
  scene.add(cardS3);

  // Physical moving envelopes on the two lanes
  const slowEnv = new THREE.Mesh(new RoundedBoxGeometry(0.068, 0.018, 0.046, 2, 0.004), new THREE.MeshStandardMaterial({ color: 0x9aa6a1, roughness: 0.6 }));
  slowEnv.castShadow = true;
  cardS3.add(slowEnv);

  const fastEnv = new THREE.Mesh(new RoundedBoxGeometry(0.072, 0.022, 0.048, 2, 0.005), new THREE.MeshStandardMaterial({ color: 0x55d099, emissive: 0x2c7052, emissiveIntensity: 0.35, roughness: 0.3 }));
  fastEnv.castShadow = true;
  cardS3.add(fastEnv);

  // Red TARDE stamp block
  const tardeStamp = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.022, 0.042, 2, 0.005), new THREE.MeshStandardMaterial({ color: 0xd23a3a, roughness: 0.42 }));
  tardeStamp.castShadow = true; tardeStamp.visible = false;
  cardS3.add(tardeStamp);

  // Warm beacon sphere floating above CLIENTE hub
  const clientBeaconMat = new THREE.MeshStandardMaterial({ color: 0xe8890c, emissive: 0xe8890c, emissiveIntensity: 0.5, roughness: 0.25 });
  const clientBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.026, 20, 16), clientBeaconMat);
  clientBeacon.position.set(0.275, 0.048, 0.0);
  clientBeacon.castShadow = false;
  cardS3.add(clientBeacon);

  // ── STATION 4: HERO Autonomek Mineral Jade Slab ──
  const heroCanvas = makeCanvas(840, 920);
  drawHeroCard(heroCanvas.getContext('2d'), 840, 920, isoImg, 1, false);
  const cardS4 = makeCard({ w: 0.56, h: 0.61, thick: 0.020, radius: 0.032, sideColor: 0x0b100e, topCanvas: heroCanvas, roughness: 0.34 });
  cardS4.position.set(0.38, 0, 0.40);
  scene.add(cardS4);

  // Physical 3D raised button on Hero card ("GENERAR PDF · 1 CLIC")
  const btnCanvas = makeCanvas(560, 130);
  const bctx = btnCanvas.getContext('2d');
  rr(bctx, 0, 0, 560, 130, 26);
  bctx.fillStyle = COL.jadeBright;
  bctx.fill();
  bctx.fillStyle = COL.jadeDark;
  bctx.font = `800 44px ${FONT_SANS}`;
  bctx.textAlign = 'center';
  bctx.fillText('GENERAR PDF · 1 CLIC', 280, 81);
  const btnTex = new THREE.CanvasTexture(btnCanvas);
  btnTex.colorSpace = THREE.SRGBColorSpace;
  btnTex.anisotropy = 8;

  const btnBase = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.016, 0.098, 2, 0.008), new THREE.MeshStandardMaterial({ color: 0x164431, roughness: 0.45 }));
  btnBase.position.set(0, 0.028, 0.165);
  btnBase.castShadow = true;
  cardS4.add(btnBase);

  const btnCap = new THREE.Mesh(
    new RoundedBoxGeometry(0.405, 0.020, 0.088, 2, 0.008),
    new THREE.MeshStandardMaterial({ color: 0x55d099, emissive: 0x2c7052, emissiveIntensity: 0.35, roughness: 0.28 })
  );
  btnCap.castShadow = true;
  btnCap.position.set(0, 0.041, 0.165);
  cardS4.add(btnCap);

  const btnFace = new THREE.Mesh(new THREE.PlaneGeometry(0.39, 0.082), new THREE.MeshBasicMaterial({ map: btnTex }));
  btnFace.rotation.x = -Math.PI / 2;
  btnFace.position.y = 0.0106;
  btnCap.add(btnFace);

  // 3D Extruded PDF Document (#COT-842) rising out of the Hero card
  const pdfDocCanvas = makeCanvas(520, 520);
  drawPdfDoc(pdfDocCanvas.getContext('2d'), 520, 520, isoImg);
  const pdfDocTex = new THREE.CanvasTexture(pdfDocCanvas);
  pdfDocTex.colorSpace = THREE.SRGBColorSpace;
  pdfDocTex.anisotropy = 8;
  const pdfDocGrp = new THREE.Group();
  const pdfSlab = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.25, 0.012, 2, 0.004), new THREE.MeshStandardMaterial({ color: 0xf4f7f5, roughness: 0.5 }));
  pdfSlab.castShadow = true;
  pdfDocGrp.add(pdfSlab);
  const pdfFront = new THREE.Mesh(new THREE.PlaneGeometry(0.232, 0.242), new THREE.MeshStandardMaterial({ map: pdfDocTex, roughness: 0.4 }));
  pdfFront.position.z = 0.0068;
  pdfDocGrp.add(pdfFront);
  const pdfBack = pdfFront.clone();
  pdfBack.rotation.y = Math.PI; pdfBack.position.z = -0.0068;
  pdfDocGrp.add(pdfBack);
  pdfDocGrp.position.set(0.38, -0.05, 0.34);
  pdfDocGrp.visible = false;
  scene.add(pdfDocGrp);

  // ── Elevated winning jade route tube + Data Run Cubes (Station 4 -> Station 3 Cliente) ──
  const routeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.11, 0.024, 0.34),
    new THREE.Vector3(0.05, 0.088, 0.36),
    new THREE.Vector3(-0.02, 0.052, 0.42),
  ]);
  const routeTubeMat = new THREE.MeshStandardMaterial({ color: 0x2c7052, emissive: 0x55d099, emissiveIntensity: 0.12, roughness: 0.32 });
  const routeTube = new THREE.Mesh(new THREE.TubeGeometry(routeCurve, 28, 0.0085, 10, false), routeTubeMat);
  routeTube.castShadow = true;
  scene.add(routeTube);

  const dataCubes = Array.from({ length: 8 }, (_, i) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(0.022, 0.022, 0.022, 2, 0.004), new THREE.MeshStandardMaterial({ color: 0x55d099, emissive: 0x55d099, emissiveIntensity: 0.65, roughness: 0.2 }));
    m.castShadow = true; m.visible = false;
    scene.add(m);
    return { mesh: m, offset: i * 0.12 };
  });

  // Lane runner cubes (trailing the fast envelope in S3)
  const laneCubes = Array.from({ length: 5 }, (_, i) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(0.015, 0.015, 0.015, 1, 0.003), new THREE.MeshStandardMaterial({ color: 0x55d099, emissive: 0x55d099, emissiveIntensity: 0.7 }));
    m.visible = false;
    cardS3.add(m);
    return { mesh: m, idx: i };
  });

  // ── Closing Card (Curtain Call) ──
  const closeCanvas = makeCanvas(960, 440);
  drawClosingCard(closeCanvas.getContext('2d'), 960, 440, logoImg);
  const closeTex = new THREE.CanvasTexture(closeCanvas);
  closeTex.colorSpace = THREE.SRGBColorSpace;
  closeTex.anisotropy = 8;
  const closeGrp = new THREE.Group();
  const closeBody = new THREE.Mesh(new RoundedBoxGeometry(0.86, 0.39, 0.026, 3, 0.012), new THREE.MeshStandardMaterial({ color: 0x0b100e, roughness: 0.36, metalness: 0.18 }));
  closeBody.castShadow = true;
  closeGrp.add(closeBody);
  const closeFace = new THREE.Mesh(new THREE.PlaneGeometry(0.835, 0.375), new THREE.MeshBasicMaterial({ map: closeTex }));
  closeFace.position.z = 0.014;
  closeGrp.add(closeFace);
  closeGrp.position.set(0.0, 0.34, -0.06);
  closeGrp.rotation.x = -0.58; // readable upright toward the high pull-back camera!
  closeGrp.visible = false;
  scene.add(closeGrp);

  // ── Impact Rings ──
  const ringRed = makeImpactRing(0xd23a3a, 0.32);
  const ringAmber = makeImpactRing(0xe8890c, 0.24);
  const ringJade = makeImpactRing(0x55d099, 0.44);
  const ringClose = makeImpactRing(0x55d099, 0.68);
  scene.add(ringRed.mesh, ringAmber.mesh, ringJade.mesh, ringClose.mesh);

  // ── VOXEL CAST (3 expressive pixel characters!) ──
  const BUYER_SPRITE = [
    '..BB....BB..',
    '..BBBBBBBB..',
    '.BBBBBBBBBB.',
    '.BBEBBBBEEB.',
    '.BBBBBBBBBB.',
    '.BBLLLLLLBB.',
    '.BBLDDDDLBB.',
    '.BBBBBBBBBB.',
    '..BB.BB.BB..',
    '..DD....DD..',
  ];
  const HELPER_SPRITE = [
    '....BBBB....',
    '..BBBBBBBB..',
    '.BBLLLLLLBB.',
    '.BBEBBBBEEB.',
    '.BBBBBBBBBB.',
    'DBBBBBBBBBBD',
    '.BBLLDDLLBB.',
    '.BBBBBBBBBB.',
    '..BB....BB..',
    '..DD....DD..',
  ];
  const JADE_SPRITE = [
    '....LLLL....',
    '..BBBBBBBB..',
    '.BBLLLLLLBB.',
    '.BBEBBBBEEB.',
    '.BBBBBBBBBB.',
    'LBBBBLLBBBBL',
    '.BBBBBBBBBB.',
    '.BBDDDDDDBB.',
    '..BB....BB..',
    '..DD....DD..',
  ];

  const buyer = makeVoxelSprite(BUYER_SPRITE, { B: COL.amber, L: COL.amberSoft, D: '#9e5302', E: '#090b0a' }, 0.0088, 1.0);
  const helper = makeVoxelSprite(HELPER_SPRITE, { B: COL.blue, L: COL.blueSoft, D: '#224770', E: '#090b0a' }, 0.0088, 1.0);
  const jadeBot = makeVoxelSprite(JADE_SPRITE, { B: COL.jadeMid, L: COL.jadeBright, D: '#163d2c', E: '#090b0a' }, 0.0102, 1.05);
  scene.add(buyer.root, helper.root, jadeBot.root);

  // State change trackers (avoid unnecessary canvas redraws!)
  let lastWaState = -1;
  let lastClockKey = '';
  let lastExcelErr = false;
  let lastStockAlert = false;
  let lastPdfBroken = false;
  let lastRaceStage = -1;
  let lastHeroKey = '';
  let brandReadyDone = false;

  // Helper hops schedule (strictly chronological)
  const helperHops = [
    { t0: T.precios - 0.34, t1: T.precios + 0.04, from: [0.22, 0.012, -0.58], to: [0.28, 0.012, -0.44], h: 0.16 },
    { t0: T.inventario - 0.30, t1: T.inventario + 0.04, from: [0.28, 0.012, -0.44], to: [0.54, 0.016, -0.27], h: 0.17 },
    { t0: T.pdf - 0.30, t1: T.pdf + 0.04, from: [0.54, 0.016, -0.27], to: [0.34, 0.019, -0.13], h: 0.16 },
  ];

  const jadeHops = [
    { t0: T.mayoristas - 0.10, t1: T.mayoristas + 0.32, from: [0.52, 0.020, 0.24], to: [0.38, 0.020, 0.42], h: 0.16 },
    { t0: T.clic - 0.42, t1: T.clic + 0.02, from: [0.38, 0.020, 0.42], to: [0.38, 0.052, 0.56], h: 0.24 }, // Hero SLAM onto GENERAR PDF button!
    { t0: T.clic + 0.36, t1: T.clic + 0.72, from: [0.38, 0.052, 0.56], to: [0.56, 0.020, 0.54], h: 0.14 }, // Hop aside so PDF shines unobstructed!
  ];

  // Unbroken Camera Keys: [t, [tx, ty, tz], dist, az, el, fov]
  // Calibrated for vertical 9:16 so EVERY card fits whole inside margins & above karaoke captions!
  const CAM_KEYS = [
    [0.0,               [-0.36, 0.03, -0.34], 1.72, -0.14, 0.78, 39],  // Frame 0: whole WhatsApp + buyer + tent clock BELOW hook!
    [T.ya - 0.15,       [-0.38, 0.03, -0.30], 1.62, -0.08, 0.74, 39],  // Glide closer as advisor replies
    [T.pero - 0.28,     [-0.38, 0.03, -0.30], 1.58, -0.06, 0.72, 39],  // Launch whip from rest
    [T.pero + 0.32,     [0.36,  0.02, -0.24], 1.84,  0.12, 0.88, 39],  // Arrive Station 2 Chaos Trio (all 3 cards whole!)
    [T.pdf + 0.20,      [0.36,  0.02, -0.22], 1.74,  0.06, 0.88, 39],  // Tighter reading angle on Excel/Stock/PDF
    [T.horas24 - 0.05,  [0.14,  0.05, -0.38], 2.02, -0.06, 0.70, 40],  // Snap wide: full 24:00 H tent clock + chaos!
    [T.sabes - 0.50,    [0.14,  0.05, -0.38], 2.02, -0.06, 0.70, 40],  // Brief punch hold
    [T.sabes + 0.22,    [-0.34, 0.02,  0.50], 1.98, -0.08, 0.96, 40],  // Whip to Station 3 Race Track (FULL width end-to-end!)
    [T.primero + 0.0,   [-0.32, 0.02,  0.50], 1.90, -0.02, 0.92, 40],  // Follow fast jade envelope
    [T.caliente + 0.45, [-0.28, 0.02,  0.50], 1.84,  0.05, 0.88, 40],  // Client glowing warm amber
    [T.autonomek - 0.4, [0.36,  0.03,  0.48], 1.72,  0.12, 0.88, 39],  // Whip Right to HERO Mineral Jade Slab
    [T.cotizador + 0.9, [0.36,  0.03,  0.46], 1.62,  0.05, 0.90, 39],  // Crisp reading angle on catalog tiers + stock
    [T.clic - 0.55,     [0.36,  0.04,  0.46], 1.64,  0.08, 0.74, 39],  // Drop slightly for physical 3D button SLAM!
    [T.clic + 0.55,     [0.20,  0.06,  0.44], 1.88,  0.14, 0.68, 40],  // Extruded 3D PDF + Data Run cubes racing to S3!
    [T.dia + 0.55,      [0.10,  0.05,  0.44], 1.96,  0.05, 0.74, 40],  // Frame win at Cliente Hub
    [T.comenta - 0.15,  [0.0,   0.04,  0.12], 2.98,  0.00, 0.92, 41],  // Curtain Call pull-back framing ALL 4 stations!
    [T.dur,             [0.0,   0.05,  0.10], 2.72,  0.04, 0.88, 41],  // Gentle final push-in (never static!)
  ];

  // Camera impact shakes: [t0, amp, decay]
  const SHAKES = [
    [T.horas24, 0.024, 9.0],
    [T.barato,  0.015, 11.0],
    [T.clic,    0.032, 8.5],
    [T.cta,     0.018, 10.0],
  ];

  // Tempo beat helper (120 BPM = 0.5s beat)
  const beatBounce = (t, amp = 0.014, phase = 0) => Math.abs(Math.sin((t * 2 + phase) * Math.PI)) * amp;
  const shouldBlink = (t, offset = 0) => {
    const cyc = (t + offset) % 2.4;
    return cyc > 2.24;
  };

  function render(t) {
    // Ensure brand textures refresh once loaded
    if (!brandReadyDone && isoImg && isoImg.complete && logoImg && logoImg.complete) {
      brandReadyDone = true;
      lastHeroKey = '';
      drawClosingCard(closeCanvas.getContext('2d'), 960, 440, logoImg);
      closeTex.needsUpdate = true;
    }

    // 1. Station 1 WhatsApp state
    const waState = t >= T.pero ? 2 : (t >= T.ya ? 1 : 0);
    if (waState !== lastWaState) {
      lastWaState = waState;
      drawWhatsAppCard(waCanvas.getContext('2d'), 760, 920, waState);
      cardS1.userData.redraw();
    }

    // 2. Tent clock ticks upward from 00:00 H to 24:00 H
    let hrs = 0;
    let clockRed = false;
    if (t >= T.ya && t < T.horas24) {
      const u = clamp((t - T.ya) / Math.max(0.5, T.horas24 - T.ya));
      hrs = Math.floor(lerp(0, 23.5, Math.pow(u, 1.3)) * 2) / 2;
    } else if (t >= T.horas24) {
      hrs = 24;
      clockRed = true;
    }
    const cKey = `${hrs}-${clockRed ? 1 : 0}`;
    if (cKey !== lastClockKey) {
      lastClockKey = cKey;
      drawTentClock(clockCanvas.getContext('2d'), 640, 320, hrs, clockRed);
      clockTex.needsUpdate = true;
    }

    // 3. Station 2 Chaos Trio state
    const exErr = t >= T.precios;
    if (exErr !== lastExcelErr) {
      lastExcelErr = exErr;
      drawExcelCard(excelCanvas.getContext('2d'), 700, 480, exErr);
      card2A.userData.redraw();
    }
    const stAlert = t >= T.inventario;
    if (stAlert !== lastStockAlert) {
      lastStockAlert = stAlert;
      drawStockCard(stockCanvas.getContext('2d'), 640, 480, stAlert);
      card2B.userData.redraw();
    }
    lampDomeMat.emissiveIntensity = stAlert ? (0.4 + 0.9 * (0.5 + 0.5 * Math.sin(t * 14))) : 0;

    const pdBroken = t >= T.pdf;
    if (pdBroken !== lastPdfBroken) {
      lastPdfBroken = pdBroken;
      drawManualPdfCard(pdfOldCanvas.getContext('2d'), 640, 450, pdBroken);
      card2C.userData.redraw();
    }

    // Jam bricks slam onto Station 2
    for (const b of jamBricks) {
      if (t < b.t0 - 0.14) { b.mesh.visible = false; continue; }
      b.mesh.visible = true;
      const u = clamp((t - (b.t0 - 0.14)) / 0.14);
      const yDrop = lerp(0.28, 0.026, easeInCubic(u));
      b.mesh.position.set(b.x, yDrop, b.z);
      b.mesh.rotation.y = (b.x > 0.4 ? 0.3 : -0.2);
    }

    // 4. Station 3 Race Track
    const raceStage = t >= T.dia - 0.15 ? 3 : (t >= T.primero + 0.6 ? 2 : (t >= T.sabes ? 1 : 0));
    if (raceStage !== lastRaceStage) {
      lastRaceStage = raceStage;
      drawRaceCard(raceCanvas.getContext('2d'), 960, 560, raceStage);
      cardS3.userData.redraw();
    }
    // Slow grey envelope crawls & stalls
    const slowU = clamp((t - (T.sabes + 0.2)) / Math.max(0.5, T.barato - T.sabes - 0.2));
    slowEnv.position.set(lerp(-0.24, -0.02, easeOutCubic(slowU)), 0.023, -0.036);
    slowEnv.rotation.y = Math.sin(slowU * Math.PI * 3) * 0.06;

    // Red TARDE stamp slams on barato!
    if (t >= T.barato - 0.10) {
      tardeStamp.visible = true;
      const su = clamp((t - (T.barato - 0.10)) / 0.10);
      tardeStamp.position.set(-0.02, lerp(0.22, 0.041, easeInCubic(su)), -0.036);
      tardeStamp.rotation.y = -0.18;
    } else {
      tardeStamp.visible = false;
    }

    // Fast jade envelope rockets along bottom lane
    const fastU = clamp((t - T.primero) / 0.95);
    const fastX = lerp(-0.24, 0.145, easeOutCubic(fastU));
    fastEnv.position.set(fastX, 0.025 + Math.sin(fastU * Math.PI) * 0.025, 0.095);
    laneCubes.forEach((lc) => {
      const lu = fastU - (lc.idx + 1) * 0.09;
      if (lu > 0 && lu < 0.95) {
        lc.mesh.visible = true;
        lc.mesh.position.set(lerp(-0.24, 0.145, easeOutCubic(lu)), 0.028 + Math.sin(lu * 18) * 0.012, 0.095);
        lc.mesh.rotation.y = t * 4 + lc.idx;
      } else {
        lc.mesh.visible = false;
      }
    });

    // Thermal Client Beacon
    const won = t >= T.dia - 0.15;
    if (won) {
      clientBeaconMat.color.setHex(0x55d099);
      clientBeaconMat.emissive.setHex(0x55d099);
      clientBeaconMat.emissiveIntensity = 0.8 + 0.35 * Math.sin(t * 8);
    } else if (t >= T.primero + 0.4) {
      clientBeaconMat.color.setHex(0xf5a623);
      clientBeaconMat.emissive.setHex(0xf5a623);
      clientBeaconMat.emissiveIntensity = 0.7 + 0.45 * Math.sin(t * 10);
    } else {
      clientBeaconMat.color.setHex(0x9fb0aa);
      clientBeaconMat.emissive.setHex(0x2c3b36);
      clientBeaconMat.emissiveIntensity = 0.1;
    }
    clientBeacon.position.y = 0.048 + beatBounce(t, 0.012, 0.3);

    // 5. Station 4 Hero Autonomek Card
    const tier = t >= T.cotizador ? 1 : (t >= T.catalogo ? 2 : 0);
    const clicked = t >= T.clic;
    const hKey = `${tier}-${clicked ? 1 : 0}`;
    if (hKey !== lastHeroKey) {
      lastHeroKey = hKey;
      drawHeroCard(heroCanvas.getContext('2d'), 840, 920, isoImg, tier, clicked);
      cardS4.userData.redraw();
    }

    // Physical 3D button press on "clic"
    let btnPress = 0;
    if (t >= T.clic - 0.02 && t <= T.clic + 0.25) {
      const bu = (t - (T.clic - 0.02)) / 0.27;
      btnPress = Math.sin(clamp(bu) * Math.PI);
    } else if (t > T.clic + 0.25) {
      btnPress = 0.16;
    }
    btnCap.position.y = 0.041 - btnPress * 0.013;

    // 3D Extruded PDF rises cleanly out of Hero card behind the price/button
    if (t >= T.clic + 0.03) {
      pdfDocGrp.visible = true;
      const pu = clamp((t - (T.clic + 0.03)) / 0.55);
      const pe = easeOutBack(pu, 1.35);
      pdfDocGrp.position.set(0.38, lerp(0.02, 0.25, pe) + beatBounce(t, 0.010, 0.6), lerp(0.28, 0.20, pe));
      pdfDocGrp.rotation.set(-0.34, Math.sin(t * 1.4) * 0.14, 0.0);
    } else {
      pdfDocGrp.visible = false;
    }

    // Elevated Data Run cubes (Station 4 -> Station 3 Cliente)
    routeTubeMat.emissiveIntensity = clicked ? 0.55 : 0.08;
    const runStart = T.cierran - 0.35;
    dataCubes.forEach((dc) => {
      if (t < runStart) { dc.mesh.visible = false; return; }
      const raw = (t - runStart) * 0.95 - dc.offset;
      if (raw < 0) { dc.mesh.visible = false; return; }
      const u = raw % 1.0;
      const pt = routeCurve.getPoint(u);
      dc.mesh.visible = true;
      dc.mesh.position.set(pt.x, pt.y + Math.sin(u * Math.PI) * 0.025, pt.z);
      dc.mesh.rotation.set(t * 3, t * 4, 0);
    });

    // 6. Voxel Cast Rigging
    // Buyer (orange-amber) at open corner beside Station 1 (never covers chat bubbles!)
    const buyerCurtain = t >= T.comenta ? beatBounce(t - T.comenta, 0.06, 0.0) : 0;
    buyer.setState({
      pos: [-0.14, 0.010 + beatBounce(t, 0.012, 0.0) + buyerCurtain, -0.14],
      yaw: -0.22 + Math.sin(t * 1.6) * 0.1,
      hingeAng: 0,
      sy: 1 + 0.04 * Math.sin(t * 4),
      sxz: 1 - 0.02 * Math.sin(t * 4),
      scale: t >= T.comenta ? 1.18 : 1.0,
      blink: shouldBlink(t, 0.3),
      vis: true,
    });

    // Helper (blue) hopping frantically over Station 2 Chaos Trio
    const hPose = evalHops(t, helperHops, [0.22, 0.012, -0.58]);
    const helperCurtain = t >= T.comenta + 0.15 ? beatBounce(t - T.comenta - 0.15, 0.055, 0.25) : 0;
    helper.setState({
      pos: [hPose.pos[0], hPose.pos[1] + (hPose.active ? 0 : beatBounce(t, 0.010, 0.4)) + helperCurtain, hPose.pos[2]],
      yaw: -0.25,
      hingeAng: 0,
      sy: hPose.sy,
      sxz: hPose.sxz,
      tiltX: hPose.tiltX,
      scale: t >= T.comenta ? 1.18 : 1.0,
      blink: shouldBlink(t, 1.1),
      vis: true,
    });

    // Hero Jade Bot: Sticker-Pops up on Station 4 when Autonomek appears!
    const popStart = T.autonomek + 0.12;
    let jHinge = -Math.PI / 2;
    let jScale = 0.0;
    let jYBase = 0.020;
    if (t >= popStart) {
      const pu = clamp((t - popStart) / 0.42);
      jHinge = lerp(-Math.PI / 2, 0, easeOutBack(pu, 1.8));
      jScale = lerp(0.55, 1.0, easeOutBack(pu, 1.4));
      jYBase += Math.sin(pu * Math.PI) * 0.08;
    }
    const jPose = evalHops(t, jadeHops, [0.52, 0.020, 0.24]);
    const jadeCurtain = t >= T.comenta + 0.3 ? beatBounce(t - T.comenta - 0.3, 0.06, 0.5) : 0;
    jadeBot.setState({
      pos: [jPose.pos[0], (t < popStart + 0.42 ? jYBase : jPose.pos[1]) + (jPose.active ? 0 : beatBounce(t, 0.012, 0.7)) + jadeCurtain, jPose.pos[2]],
      yaw: -0.18 + Math.sin(t * 1.5) * 0.08,
      hingeAng: jHinge,
      sy: jPose.sy,
      sxz: jPose.sxz,
      tiltX: jPose.tiltX,
      scale: (t >= T.comenta ? 1.18 : 1.0) * (t >= popStart ? jScale : 0),
      blink: shouldBlink(t, 0.7),
      vis: t >= popStart,
    });

    // 7. Curtain Call Closing Card drop
    if (t >= T.cta - 0.16) {
      closeGrp.visible = true;
      const cu = clamp((t - (T.cta - 0.16)) / 0.42);
      const ce = easeOutBack(cu, 1.25);
      closeGrp.position.set(0.0, lerp(1.18, 0.34, ce) + Math.sin(t * 1.8) * 0.008, -0.06);
      closeGrp.rotation.x = lerp(-0.22, -0.58, ce);
      closeGrp.scale.setScalar(lerp(0.84, 1.0, easeOutCubic(cu)));
    } else {
      closeGrp.visible = false;
    }

    // 8. Impact rings
    ringRed.updateAt(t, T.horas24, 0.75, -0.08, -0.56, 0.008);
    ringAmber.updateAt(t, T.barato, 0.65, -0.36, 0.39, 0.018);
    ringJade.updateAt(t, T.clic, 0.78, 0.38, 0.56, 0.024);
    ringClose.updateAt(t, T.cta, 0.85, 0.0, -0.02, 0.014);

    // 9. Camera rig (unbroken take + gentle living drift + impact shakes!)
    const [, tgt, dist, az, el, fov] = sampleCameraKeys(t, CAM_KEYS);
    let shakeX = 0, shakeY = 0;
    for (const [st, amp, decay] of SHAKES) {
      if (t >= st && t < st + 0.6) {
        const dt = t - st;
        const env = Math.exp(-dt * decay) * amp;
        shakeX += Math.sin(dt * 52) * env;
        shakeY += Math.cos(dt * 44) * env;
      }
    }

    // Subtle breathing drift so zero frame is ever dead
    const driftAz = Math.sin(t * 0.55) * 0.024;
    const driftEl = Math.cos(t * 0.42) * 0.014;
    const finalAz = az + driftAz;
    const finalEl = el + driftEl;

    const cx = tgt[0] + dist * Math.cos(finalEl) * Math.sin(finalAz) + shakeX;
    const cy = tgt[1] + dist * Math.sin(finalEl) + shakeY;
    const cz = tgt[2] + dist * Math.cos(finalEl) * Math.cos(finalAz);

    camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.position.set(cx, cy, cz);
    camera.lookAt(tgt[0] + shakeX * 0.4, tgt[1] + shakeY * 0.4, tgt[2]);

    // Lighten fog during wide curtain call pull-back
    scene.fog.density = lerp(0.11, 0.055, clamp((dist - 1.3) / 1.1));

    // Keep shadow frustum centered around active subject
    sun.target.position.set(tgt[0], 0, tgt[2]);
    sun.position.set(tgt[0] - 2.4, 1.38, tgt[2] - 1.6);

    renderer.render(scene, camera);
  }

  // Paint frame 0 immediately!
  render(0);
  return { render, dur: T.dur, T };
}
