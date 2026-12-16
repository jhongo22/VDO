// tiltshift-engine.js — Motor determinista Three.js para escenas /tilt-shift en HyperFrames
// Renderiza a WebGLRenderTarget y aplica banda óptica de enfoque selectivo + gradación de maqueta en GLSL.
// 100% determinista: cero requestAnimationFrame, cero Math.random() sin semilla.

(function (global) {
  'use strict';

  function createTiltShiftStage(canvas, opts) {
    var o = opts || {};
    var THREE = global.THREE;
    var W = o.width || 1080;
    var H = o.height || 1920;
    var isNight = !!o.isNight;

    var renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: false,
      preserveDrawingBuffer: true
    });
    renderer.setSize(W, H, false);
    renderer.setPixelRatio(1);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isNight ? 1.15 : 1.08;

    var scene = new THREE.Scene();
    var bgCol = new THREE.Color(o.bgColor || (isNight ? 0x050907 : 0xdbeafe));
    scene.background = bgCol;
    scene.fog = new THREE.FogExp2(o.fogColor || (isNight ? 0x060b08 : 0xe0f2fe), o.fogDensity || (isNight ? 0.0085 : 0.0055));

    // Lente teleobjetivo moderada (~28 deg FOV) para efecto maqueta real
    var camera = new THREE.PerspectiveCamera(28, W / H, 1, 350);
    camera.position.set(0, 56, 62);
    camera.lookAt(0, 0, 0);

    // Iluminación solar direccional (o noche jade Autonomek)
    var hemi = new THREE.HemisphereLight(
      isNight ? 0x2c7052 : 0xbae6fd,
      isNight ? 0x050706 : 0x856a4d,
      isNight ? 0.85 : 0.95
    );
    scene.add(hemi);

    var sun = new THREE.DirectionalLight(
      isNight ? 0xa4cebb : 0xfff5e0,
      isNight ? 1.45 : 2.35
    );
    sun.position.set(o.sunX !== undefined ? o.sunX : 34, o.sunY !== undefined ? o.sunY : 52, o.sunZ !== undefined ? o.sunZ : 28);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 10;
    sun.shadow.camera.far = 160;
    var d = 46;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    // RenderTarget + Post-proceso Tilt-Shift GLSL (banda nítida horizontal + bokeh en espiral + saturación maqueta)
    var rt = new THREE.WebGLRenderTarget(W, H, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      depthBuffer: true
    });

    var postScene = new THREE.Scene();
    var postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    var uniforms = {
      uTex: { value: rt.texture },
      uRes: { value: new THREE.Vector2(W, H) },
      uFocusY: { value: o.focusY !== undefined ? o.focusY : 0.52 },
      uBandHalf: { value: o.bandHalf !== undefined ? o.bandHalf : 0.14 },
      uMaxBlur: { value: o.maxBlur !== undefined ? o.maxBlur : 18.0 },
      uSat: { value: o.saturation !== undefined ? o.saturation : (isNight ? 1.24 : 1.42) },
      uContrast: { value: o.contrast !== undefined ? o.contrast : 1.08 },
      uVignette: { value: o.vignette !== undefined ? o.vignette : (isNight ? 0.34 : 0.20) }
    };

    var postMat = new THREE.ShaderMaterial({
      uniforms: uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = vec4(position.xy, 0.0, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform sampler2D uTex;',
        'uniform vec2 uRes;',
        'uniform float uFocusY;',
        'uniform float uBandHalf;',
        'uniform float uMaxBlur;',
        'uniform float uSat;',
        'uniform float uContrast;',
        'uniform float uVignette;',
        'varying vec2 vUv;',
        '',
        'void main() {',
        '  float dy = abs(vUv.y - uFocusY);',
        '  float edge = max(0.0, dy - uBandHalf);',
        '  float coc = clamp(pow(edge / 0.36, 1.25), 0.0, 1.0) * uMaxBlur;',
        '  vec2 px = vec2(1.0) / uRes;',
        '  vec3 col = texture2D(uTex, vUv).rgb;',
        '  if (coc > 0.35) {',
        '    vec3 acc = col;',
        '    float tot = 1.0;',
        '    float rot = fract(sin(dot(vUv * uRes, vec2(12.9898, 78.233))) * 43758.5453) * 6.28318;',
        '    for (int i = 0; i < 16; i++) {',
        '      float fi = float(i);',
        '      float r = sqrt((fi + 0.5) / 16.0) * coc;',
        '      float a = fi * 2.399963 + rot;',
        '      vec2 off = vec2(cos(a), sin(a)) * r * px;',
        '      vec2 suv = clamp(vUv + off, vec2(0.002), vec2(0.998));',
        '      acc += texture2D(uTex, suv).rgb;',
        '      tot += 1.0;',
        '    }',
        '    col = acc / tot;',
        '  }',
        '  // Gradación de maqueta: saturación vibrante + contraste limpio + viñeta suave',
        '  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));',
        '  col = mix(vec3(luma), col, uSat);',
        '  col = (col - 0.5) * uContrast + 0.5;',
        '  float dist = length((vUv - 0.5) * vec2(1.0, 1.15));',
        '  col *= (1.0 - smoothstep(0.48, 0.96, dist) * uVignette);',
        '  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);',
        '}'
      ].join('\n')
    });

    var quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat);
    postScene.add(quad);

    function render(focusY) {
      if (focusY !== undefined) uniforms.uFocusY.value = focusY;
      renderer.setRenderTarget(rt);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(postScene, postCam);
    }

    function projectToScreen(pos3) {
      var v = pos3.clone().project(camera);
      return {
        x: (v.x * 0.5 + 0.5) * W,
        y: (-v.y * 0.5 + 0.5) * H
      };
    }

    return {
      THREE: THREE,
      renderer: renderer,
      scene: scene,
      camera: camera,
      sun: sun,
      hemi: hemi,
      uniforms: uniforms,
      render: render,
      projectToScreen: projectToScreen
    };
  }

  // Crea edificio miniatura con cornisa, bahías de ventanas reflectantes y detalle de azotea
  function makeBuilding(THREE, opts) {
    var o = opts || {};
    var w = o.w || 6;
    var h = o.h || 7;
    var d = o.d || 6;
    var wallCol = o.wallColor || 0xf8fafc;
    var roofCol = o.roofColor || 0x059669;
    var winCol = o.winColor || 0x1e293b;
    var winEmissive = o.winEmissive || 0x000000;
    var winEmissiveIntensity = o.winEmissiveIntensity || 0;

    var grp = new THREE.Group();

    // Base / zócalo oscuro con sombra de contacto
    var plinth = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.55, 0.5, d + 0.55),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 })
    );
    plinth.position.y = 0.25;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    grp.add(plinth);

    // Cuerpo principal
    var body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: wallCol, roughness: 0.65, metalness: 0.08 })
    );
    body.position.y = 0.5 + h * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    grp.add(body);

    // Franja superior pintada del color de la app + cornisa
    var crown = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.35, 0.85, d + 0.35),
      new THREE.MeshStandardMaterial({
        color: roofCol,
        roughness: 0.45,
        metalness: 0.15,
        emissive: o.roofEmissive || 0x000000,
        emissiveIntensity: o.roofEmissiveIntensity || 0
      })
    );
    crown.position.y = 0.5 + h + 0.32;
    crown.castShadow = true;
    crown.receiveShadow = true;
    grp.add(crown);

    // Ventanas en bahías frontales y laterales
    var floors = Math.max(2, Math.floor(h / 2.0));
    var cols = Math.max(2, Math.floor(w / 2.0));
    var winMat = new THREE.MeshStandardMaterial({
      color: winCol,
      roughness: 0.2,
      metalness: 0.6,
      emissive: winEmissive,
      emissiveIntensity: winEmissiveIntensity
    });
    for (var f = 0; f < floors; f++) {
      var wy = 1.6 + f * ((h - 1.4) / floors);
      for (var c = 0; c < cols; c++) {
        var wx = -w * 0.34 + (cols > 1 ? (c / (cols - 1)) * w * 0.68 : 0);
        var wf = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.05, 0.12), winMat);
        wf.position.set(wx, wy, d * 0.5 + 0.02);
        grp.add(wf);
        var wb = wf.clone();
        wb.position.z = -d * 0.5 - 0.02;
        grp.add(wb);
      }
      var ws1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, d * 0.55), winMat);
      ws1.position.set(w * 0.5 + 0.02, wy, 0);
      grp.add(ws1);
      var ws2 = ws1.clone();
      ws2.position.x = -w * 0.5 - 0.02;
      grp.add(ws2);
    }

    // Detalle de azotea (módulo técnico / claraboya / antena)
    var ac = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.36, 0.7, d * 0.32),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 })
    );
    ac.position.set(-w * 0.16, 0.5 + h + 1.05, -d * 0.12);
    ac.castShadow = true;
    grp.add(ac);

    grp.userData.topY = 0.5 + h + 1.4;
    return grp;
  }

  // Vehículo en miniatura con cabina oscura y sombra de contacto
  function makeVehicle(THREE, color, glow) {
    var grp = new THREE.Group();
    var body = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.9, 1.15),
      new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.35,
        metalness: 0.25,
        emissive: glow ? color : 0x000000,
        emissiveIntensity: glow ? 0.55 : 0
      })
    );
    body.position.y = 0.58;
    body.castShadow = true;
    grp.add(body);

    var cabin = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.55, 0.96),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.7 })
    );
    cabin.position.set(-0.15, 1.18, 0);
    cabin.castShadow = true;
    grp.add(cabin);

    // Faros frontales
    var headMat = new THREE.MeshBasicMaterial({ color: glow ? 0xa4cebb : 0xfef9c3 });
    var h1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.22, 0.22), headMat);
    h1.position.set(1.06, 0.58, 0.35);
    var h2 = h1.clone();
    h2.position.z = -0.35;
    grp.add(h1, h2);

    return grp;
  }

  // Árbol miniatura estilo maqueta ferroviaria
  function makeTree(THREE, color, s) {
    var sc = s || 1;
    var grp = new THREE.Group();
    var trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18 * sc, 0.26 * sc, 1.1 * sc, 7),
      new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 })
    );
    trunk.position.y = 0.55 * sc;
    trunk.castShadow = true;
    grp.add(trunk);

    var crown = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15 * sc, 1),
      new THREE.MeshStandardMaterial({ color: color || 0x16a34a, roughness: 0.75 })
    );
    crown.position.y = 1.75 * sc;
    crown.castShadow = true;
    grp.add(crown);
    return grp;
  }

  // Cuadrícula urbana base (calzadas oscuras + aceras + pasos peatonales)
  function buildCityGround(THREE, scene, opts) {
    var o = opts || {};
    var groundCol = o.groundCol || 0x262f3b;
    var blockCol = o.blockCol || 0xd1d9e2;
    var lineCol = o.lineCol || 0xf8fafc;

    var base = new THREE.Mesh(
      new THREE.PlaneGeometry(180, 180),
      new THREE.MeshStandardMaterial({ color: groundCol, roughness: 0.92 })
    );
    base.rotation.x = -Math.PI / 2;
    base.receiveShadow = true;
    scene.add(base);

    // Bloques de acera elevada
    var blockOffsets = [
      [-18, -16], [0, -16], [18, -16],
      [-18, 0], [0, 0], [18, 0],
      [-18, 16], [0, 16], [18, 16]
    ];
    var blockMat = new THREE.MeshStandardMaterial({ color: blockCol, roughness: 0.8 });
    blockOffsets.forEach(function (pos) {
      var blk = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.28, 10.6), blockMat);
      blk.position.set(pos[0], 0.14, pos[1]);
      blk.receiveShadow = true;
      scene.add(blk);
    });

    // Rayas discontinuas blancas en las calles horizontales y verticales
    var dashMat = new THREE.MeshBasicMaterial({ color: lineCol });
    [-8, 8].forEach(function (zRoad) {
      for (var x = -34; x <= 34; x += 3.6) {
        var dash = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.24), dashMat);
        dash.rotation.x = -Math.PI / 2;
        dash.position.set(x, 0.03, zRoad);
        scene.add(dash);
      }
    });
    [-9, 9].forEach(function (xRoad) {
      for (var z = -30; z <= 30; z += 3.6) {
        var dashV = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 1.5), dashMat);
        dashV.rotation.x = -Math.PI / 2;
        dashV.position.set(xRoad, 0.03, z);
        scene.add(dashV);
      }
    });
  }

  // Time-lapse step quantizer (estilo maqueta acelerada)
  function stepTime(t, hz) {
    return hz > 0 ? Math.floor(t * hz) / hz : t;
  }

  global.TiltShiftKit = {
    createTiltShiftStage: createTiltShiftStage,
    makeBuilding: makeBuilding,
    makeVehicle: makeVehicle,
    makeTree: makeTree,
    buildCityGround: buildCityGround,
    stepTime: stepTime
  };
})(typeof window !== 'undefined' ? window : globalThis);
