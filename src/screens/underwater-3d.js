
/* ═══════════════════════════════════════════════════ UNTERWASSERWELT 3D ═══
   2.5D mit three.js: echte Tiefe, Licht & Schatten – Figuren bleiben Pixel-Sprites.
   Die Szene wird einmal gebaut und bei jedem Betreten wiederverwendet
   (schont iPhone-Speicher und vermeidet Ladezeit nach Kämpfen).           */
let UW3D = null;
const UW3D_OPTS = {
  shadows: true,
  pixel: false
};
let _webgl = null;
function canUse3D() {
  if (typeof THREE === "undefined") return false;
  if (_webgl === null) {
    try {
      const c = document.createElement("canvas");
      _webgl = !!(c.getContext("webgl") || c.getContext("experimental-webgl"));
    } catch (e) {
      _webgl = false;
    }
  }
  return _webgl;
}
function getUW3D() {
  if (!UW3D) UW3D = buildUW3D();
  return UW3D;
}
function buildUW3D() {
  const PLAN = UW_PLAN,
    MW = PLAN[0].length,
    MH = PLAN.length,
    T = 2;
  const SOL = new Set(["R", "C"]);
  const tileAt = (tx, tz) => PLAN[tz] && PLAN[tz][tx] || "R";
  const wx = tx => tx * T + T / 2,
    wz = tz => tz * T + T / 2;
  let seed = 7;
  const rnd = () => ((seed = seed * 16807 % 2147483647) - 1) / 2147483646;
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance"
  });
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR);
  renderer.shadowMap.enabled = UW3D_OPTS.shadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  const cv = renderer.domElement;
  cv.style.display = "block";
  cv.style.width = "100%";
  cv.style.height = "100%";
  cv.style.touchAction = "none";
  const FOG = new THREE.Color(0x0a3f5c);
  const scene = new THREE.Scene();
  scene.background = FOG.clone();
  scene.fog = new THREE.FogExp2(FOG, 0.034);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  scene.add(new THREE.HemisphereLight(0x8fe3ff, 0x0b2b3d, 0.95));
  const sun = new THREE.DirectionalLight(0xd4f6ff, 0.9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -14,
    right: 14,
    top: 14,
    bottom: -14,
    near: 1,
    far: 60
  });
  sun.shadow.bias = -0.0015;
  scene.add(sun, sun.target);
  function canvasTex(w, h, draw, repeat) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    if (repeat) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(repeat[0], repeat[1]);
    }
    return t;
  }
  const sandTex = canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = "#5a9aad";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = ["#4d8a9d", "#6fb0c2", "#467e90", "#7fbccb"][i % 4];
      g.fillRect(rnd() * w | 0, rnd() * h | 0, 2, 2);
    }
    g.strokeStyle = "rgba(190,235,245,.22)";
    g.lineWidth = 2;
    for (let y = 8; y < h; y += 16) {
      g.beginPath();
      for (let x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x * .12 + y) * 3);
      g.stroke();
    }
  }, [MW / 2, MH / 2]);
  const causticTex = canvasTex(256, 256, (g, w, h) => {
    const pts = Array.from({
      length: 22
    }, () => [rnd() * w, rnd() * h]);
    const img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let d1 = 1e9,
        d2 = 1e9;
      for (const [px, py] of pts) for (let ox = -w; ox <= w; ox += w) for (let oy = -h; oy <= h; oy += h) {
        const dx = x - px - ox,
          dy = y - py - oy,
          d = dx * dx + dy * dy;
        if (d < d1) {
          d2 = d1;
          d1 = d;
        } else if (d < d2) d2 = d;
      }
      const e = Math.max(0, 1 - (Math.sqrt(d2) - Math.sqrt(d1)) / 7);
      const v = Math.pow(e, 2.2) * 255;
      const i = (y * w + x) * 4;
      img.data[i] = v * .8;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }, [MW / 3, MH / 3]);
  const rayTex = canvasTex(8, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, "rgba(200,245,255,.9)");
    gr.addColorStop(1, "rgba(200,245,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  });
  const bubbleTex = canvasTex(32, 32, g => {
    g.strokeStyle = "rgba(230,248,255,.95)";
    g.lineWidth = 2.4;
    g.beginPath();
    g.arc(16, 16, 12, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = "rgba(255,255,255,.9)";
    g.fillRect(9, 9, 4, 4);
  });
  const glowTex = canvasTex(64, 64, g => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(253,224,71,.9)");
    gr.addColorStop(1, "rgba(253,224,71,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
  });
  const blobTex = canvasTex(64, 64, g => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(0,10,20,.55)");
    gr.addColorStop(1, "rgba(0,10,20,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
  });

  // Seegrund mit Dünen + zwei gegenläufige Kaustik-Ebenen
  const floorGeo = new THREE.PlaneGeometry(MW * T, MH * T, MW * 3, MH * 3);
  floorGeo.rotateX(-Math.PI / 2);
  {
    const p = floorGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        z = p.getZ(i);
      p.setY(i, Math.sin(x * .35) * .12 + Math.cos(z * .28 + x * .1) * .14);
    }
    floorGeo.computeVertexNormals();
  }
  const floor = new THREE.Mesh(floorGeo, new THREE.MeshStandardMaterial({
    map: sandTex,
    roughness: 1,
    metalness: 0
  }));
  floor.position.set(MW * T / 2, 0, MH * T / 2);
  floor.receiveShadow = true;
  scene.add(floor);
  const caustics = [0, 1].map(i => {
    const t = causticTex.clone();
    t.needsUpdate = true;
    t.repeat.set(MW / (3 + i), MH / (3 + i));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(MW * T, MH * T), new THREE.MeshBasicMaterial({
      map: t,
      transparent: true,
      opacity: .22,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(MW * T / 2, .2 + i * .02, MH * T / 2);
    scene.add(m);
    return t;
  });

  // Felsen
  const rockSpots = [];
  PLAN.forEach((r, z) => {
    for (let x = 0; x < MW; x++) if (r[x] === "R") rockSpots.push([x, z]);
  });
  const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({
    color: 0x25546a,
    roughness: .95,
    flatShading: true
  }), rockSpots.length * 2);
  {
    const d = new THREE.Object3D();
    let n = 0;
    for (const [x, z] of rockSpots) for (let k = 0; k < 2; k++) {
      const edge = x === 0 || z === 0 || x === MW - 1 || z === MH - 1;
      d.position.set(wx(x) + (rnd() - .5) * .8, .2, wz(z) + (rnd() - .5) * .8);
      const sc = edge ? 1.3 + rnd() * .6 : .9 + rnd() * .5;
      d.scale.set(sc, (edge ? 1.6 : 1) * (.7 + rnd() * 1.1), sc);
      d.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
      d.updateMatrix();
      rocks.setMatrixAt(n++, d.matrix);
    }
    rocks.count = n;
  }
  rocks.castShadow = rocks.receiveShadow = true;
  scene.add(rocks);

  // Seegras & Kelp: Wiegen im Shader
  function weedField(ch, perTile, hMin, hMax, base, tip, width) {
    const spots = [];
    PLAN.forEach((r, z) => {
      for (let x = 0; x < MW; x++) if (r[x] === ch) spots.push([x, z]);
    });
    const geo = new THREE.PlaneGeometry(width, 1, 1, 7);
    geo.translate(0, .5, 0);
    const mat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: {
        uTime: {
          value: 0
        },
        uBase: {
          value: new THREE.Color(base)
        },
        uTip: {
          value: new THREE.Color(tip)
        },
        uFog: {
          value: FOG
        },
        uDen: {
          value: .034
        }
      },
      vertexShader: `uniform float uTime;varying float vH;varying float vD;
        void main(){vec4 wp=modelMatrix*instanceMatrix*vec4(position,1.0);float h=position.y;
          float ph=wp.x*.7+wp.z*.5;wp.x+=sin(uTime*1.3+ph)*.45*h*h;wp.z+=cos(uTime*.9+ph)*.3*h*h;
          vH=h;vec4 mv=viewMatrix*wp;vD=-mv.z;gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `uniform vec3 uBase,uTip,uFog;uniform float uDen;varying float vH;varying float vD;
        void main(){vec3 c=mix(uBase,uTip,pow(vH,.8));float f=1.0-exp(-uDen*uDen*vD*vD);gl_FragColor=vec4(mix(c,uFog,f),1.0);}`
    });
    const mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, spots.length * perTile));
    const d = new THREE.Object3D();
    let n = 0;
    for (const [x, z] of spots) for (let k = 0; k < perTile; k++) {
      d.position.set(wx(x) + (rnd() - .5) * 1.8, 0, wz(z) + (rnd() - .5) * 1.8);
      d.rotation.set(0, rnd() * Math.PI, 0);
      d.scale.set(1, hMin + rnd() * (hMax - hMin), 1);
      d.updateMatrix();
      mesh.setMatrixAt(n++, d.matrix);
    }
    mesh.count = n;
    scene.add(mesh);
    return mat;
  }
  const weedMat = weedField("w", 6, 1.1, 2.1, 0x0f5a2a, 0x5ee08a, .26);
  const kelpMat = weedField("K", 8, 3.2, 5.8, 0x0a3a1c, 0x2f9d57, .4);

  // Korallen
  PLAN.forEach((r, z) => {
    for (let x = 0; x < MW; x++) if (r[x] === "C") {
      const col = [0xfb7185, 0xfb923c, 0xc084fc][(x + z) % 3];
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        roughness: .6,
        emissive: col,
        emissiveIntensity: .12
      });
      for (let i = 0; i < 7; i++) {
        const h = .5 + rnd() * 1.1;
        const b = new THREE.Mesh(new THREE.CylinderGeometry(.06, .13, h, 6), mat);
        b.position.set((rnd() - .5) * .9, h / 2, (rnd() - .5) * .9);
        b.rotation.set((rnd() - .5) * .7, 0, (rnd() - .5) * .7);
        b.castShadow = true;
        g.add(b);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(.11, 6, 5), mat);
        tip.position.set(b.position.x, h, b.position.z);
        g.add(tip);
      }
      g.position.set(wx(x), 0, wz(z));
      scene.add(g);
    }
  });

  // Schatztruhen (IDs identisch mit dem Spielstand: "c{x}_{y}")
  const chests = [];
  PLAN.forEach((r, z) => {
    for (let x = 0; x < MW; x++) if (r[x] === "T") {
      const g = new THREE.Group();
      const wood = new THREE.MeshStandardMaterial({
        color: 0x6b3f1d,
        roughness: .85
      });
      const gold = new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        metalness: .8,
        roughness: .3,
        emissive: 0x7a5a00,
        emissiveIntensity: .4
      });
      const body = new THREE.Mesh(new THREE.BoxGeometry(1, .6, .7), wood);
      body.position.y = .3;
      body.castShadow = true;
      g.add(body);
      const band = new THREE.Mesh(new THREE.BoxGeometry(1.02, .08, .72), gold);
      band.position.y = .45;
      g.add(band);
      const pivot = new THREE.Group();
      pivot.position.set(0, .6, -.35);
      g.add(pivot);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(1, .26, .7), wood);
      lid.position.set(0, .13, .35);
      lid.castShadow = true;
      pivot.add(lid);
      const lock = new THREE.Mesh(new THREE.BoxGeometry(.16, .2, .06), gold);
      lock.position.set(0, .05, .72);
      pivot.add(lock);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true
      }));
      glow.scale.set(2.6, 2.6, 1);
      glow.position.y = .7;
      g.add(glow);
      g.position.set(wx(x), 0, wz(z));
      g.rotation.y = rnd() * .8 - .4;
      scene.add(g);
      chests.push({
        id: "c" + x + "_" + z,
        x,
        z,
        pivot,
        glow,
        open: false,
        t: 0
      });
    }
  });

  // Lichtsäule am Ausgang
  let exitTile = [2, 2];
  PLAN.forEach((r, z) => {
    const i = r.indexOf("X");
    if (i >= 0) exitTile = [i, z];
  });
  const exitBeam = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, 16, 20, 1, true), new THREE.MeshBasicMaterial({
    map: rayTex,
    transparent: true,
    opacity: .55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  }));
  exitBeam.position.set(wx(exitTile[0]), 8, wz(exitTile[1]));
  scene.add(exitBeam);

  // Lichtstrahlen, Blasen, Fischschwärme
  const rays = Array.from({
    length: 9
  }, () => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4 + rnd() * 2, 26), new THREE.MeshBasicMaterial({
      map: rayTex,
      transparent: true,
      opacity: .1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    }));
    m.userData = {
      bx: rnd() * MW * T,
      bz: rnd() * MH * T,
      ph: rnd() * 6
    };
    m.rotation.z = .18;
    scene.add(m);
    return m;
  });
  const NB = 260,
    bPos = new Float32Array(NB * 3),
    bSpd = new Float32Array(NB);
  for (let i = 0; i < NB; i++) {
    bPos[i * 3] = rnd() * MW * T;
    bPos[i * 3 + 1] = rnd() * 12;
    bPos[i * 3 + 2] = rnd() * MH * T;
    bSpd[i] = .5 + rnd() * 1.2;
  }
  const bGeo = new THREE.BufferGeometry();
  bGeo.setAttribute("position", new THREE.BufferAttribute(bPos, 3));
  scene.add(new THREE.Points(bGeo, new THREE.PointsMaterial({
    map: bubbleTex,
    size: .28,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: .8
  })));
  const fishGeo = new THREE.ConeGeometry(.12, .55, 5);
  fishGeo.rotateX(Math.PI / 2);
  const schools = [{
    cx: 18,
    cz: 12,
    r: 9,
    y: 3.4,
    sp: .18,
    n: 14,
    col: 0x7dd3fc
  }, {
    cx: 10,
    cz: 30,
    r: 6,
    y: 2.6,
    sp: -.25,
    n: 10,
    col: 0xfbbf24
  }, {
    cx: 52,
    cz: 20,
    r: 8,
    y: 4.2,
    sp: .14,
    n: 12,
    col: 0xc4b5fd
  }];
  const fishMesh = new THREE.InstancedMesh(fishGeo, new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: .35,
    roughness: .4
  }), schools.reduce((a, q) => a + q.n, 0));
  {
    let n = 0;
    const c = new THREE.Color();
    for (const q of schools) for (let i = 0; i < q.n; i++) fishMesh.setColorAt(n++, c.set(q.col));
  }
  fishMesh.castShadow = true;
  scene.add(fishMesh);
  const fishOff = schools.flatMap(q => Array.from({
    length: q.n
  }, () => [(rnd() - .5) * 1.6, (rnd() - .5) * .8, (rnd() - .5) * 1.6, rnd() * .4]));
  function blob(r) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(r, r), new THREE.MeshBasicMaterial({
      map: blobTex,
      transparent: true,
      depthWrite: false
    }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = .24;
    scene.add(m);
    return m;
  }

  // Spieler: dieselbe Zeichenroutine wie im 2D-Spiel, als Billboard
  const pCan = document.createElement("canvas");
  pCan.width = 128;
  pCan.height = 128;
  const pCtx = pCan.getContext("2d");
  pCtx.imageSmoothingEnabled = false;
  const pTex = new THREE.CanvasTexture(pCan);
  pTex.magFilter = THREE.NearestFilter;
  pTex.minFilter = THREE.NearestFilter;
  const playerSpr = new THREE.Sprite(new THREE.SpriteMaterial({
    map: pTex,
    transparent: true
  }));
  playerSpr.center.set(.5, .16);
  playerSpr.scale.set(2.5, 2.5, 1);
  scene.add(playerSpr);
  const pBlob = blob(1.4);
  let pFacing = "right",
    lastDraw = "";
  function redrawPlayer(moving, frame, gender) {
    const key = pFacing + gender + (moving ? Math.floor(frame / 6) % 4 : "i" + Math.floor(frame / 4) % 40);
    if (key === lastDraw) return;
    lastDraw = key;
    pCtx.setTransform(1, 0, 0, 1, 0, 0);
    pCtx.clearRect(0, 0, 128, 128);
    pCtx.setTransform(2, 0, 0, 2, 0, 0);
    drawPlayer(pCtx, 32, 40, pFacing, moving, frame, gender);
    drawDiveGear(pCtx, 32, 40, frame);
    pTex.needsUpdate = true;
  }

  // Umherschwimmende Aquariummon als Unterwasserleben (Begegnungen bleiben im Seegras)
  const SVG = {
    velvetto: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 0 110 70"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3a8a"/><stop offset=".5" stop-color="#2563eb"/><stop offset="1" stop-color="#93c5fd"/></linearGradient></defs><path d="M22,34 Q26,16 52,16 Q76,16 82,30 Q86,40 80,48 Q72,54 60,52" fill="url(#g)" stroke="#172554" stroke-width="1.6"/>${[30, 40, 50, 60, 70].map(x => `<path d="M${x},17 Q${x + 3},34 ${x - 2},50" fill="none" stroke="#1e3a8a" stroke-width="1.2" opacity=".6"/>`).join("")}<path d="M60,52 Q72,58 80,66 L90,60 Q84,52 80,48" fill="#2563eb" stroke="#172554" stroke-width="1.4"/><path d="M80,66 L98,62 L94,70 Z M84,64 L100,56 L92,54 Z" fill="#60a5fa" stroke="#1e3a8a"/><path d="M22,34 Q12,30 4,34 Q12,40 22,38 Z" fill="#3b82f6" stroke="#172554" stroke-width="1.2"/><path d="M8,32 Q-2,14 -4,2" fill="none" stroke="#93c5fd" stroke-width="1.3"/><path d="M10,32 Q6,12 14,0" fill="none" stroke="#93c5fd" stroke-width="1.3"/>${[34, 44, 54, 64].map(x => `<path d="M${x},52 L${x - 4},64" stroke="#1e40af" stroke-width="1.6" stroke-linecap="round"/>`).join("")}<circle cx="22" cy="28" r="5" fill="#0f172a"/><circle cx="20.6" cy="26.6" r="1.7" fill="#fff"/></svg>`,
    schnecki: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80"><defs><radialGradient id="g" cx=".45" cy=".4"><stop offset="0" stop-color="#fca5a5"/><stop offset=".55" stop-color="#dc2626"/><stop offset="1" stop-color="#7f1d1d"/></radialGradient></defs><path d="M8,66 Q10,56 26,56 L78,58 Q92,60 94,68 Q90,72 70,72 L16,72 Q8,72 8,66 Z" fill="#a8a29e" stroke="#57534e" stroke-width="1.4"/><circle cx="54" cy="38" r="27" fill="url(#g)" stroke="#7f1d1d" stroke-width="1.8"/><path d="M54,38 m-19,0 a19,19 0 1,1 38,0 a15,15 0 1,1 -30,0 a11,11 0 1,1 22,0 a7,7 0 1,1 -14,0 a3,3 0 1,1 6,0" fill="none" stroke="#7f1d1d" stroke-width="2.2"/><path d="M14,58 L10,38" stroke="#78716c" stroke-width="3" stroke-linecap="round"/><path d="M22,58 L22,40" stroke="#78716c" stroke-width="3" stroke-linecap="round"/><circle cx="10" cy="37" r="4" fill="#0f172a"/><circle cx="22" cy="39" r="4" fill="#0f172a"/><circle cx="9" cy="36" r="1.4" fill="#fff"/><circle cx="21" cy="38" r="1.4" fill="#fff"/></svg>`,
    aalwyn: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 64"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c4a6e"/><stop offset=".55" stop-color="#0ea5e9"/><stop offset="1" stop-color="#bae6fd"/></linearGradient></defs><path d="M100,34 Q86,14 70,32 Q56,50 40,30 Q26,14 12,28" fill="none" stroke="#082f49" stroke-width="19" stroke-linecap="round"/><path d="M100,34 Q86,14 70,32 Q56,50 40,30 Q26,14 12,28" fill="none" stroke="url(#g)" stroke-width="15" stroke-linecap="round"/><path d="M100,34 L110,26 L110,42 Z" fill="#0284c7" stroke="#082f49"/><path d="M54,40 l-3,6 l5,-2 l-2,7" fill="none" stroke="#fde047" stroke-width="1.6"/><circle cx="10" cy="24" r="4" fill="#fde047"/><circle cx="10" cy="24" r="2.2" fill="#0f172a"/></svg>`
  };
  const mons = [];
  function spawnMon(key, tx, tz, swim, y) {
    const tex = new THREE.Texture();
    tex.wrapS = THREE.RepeatWrapping;
    const img = new Image();
    img.onload = () => {
      tex.image = img;
      tex.needsUpdate = true;
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(SVG[key]());
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex,
      transparent: true
    }));
    spr.scale.set(1.9, 1.25, 1);
    spr.center.set(.5, .1);
    scene.add(spr);
    mons.push({
      spr,
      tex,
      x: wx(tx),
      z: wz(tz),
      hx: wx(tx),
      hz: wz(tz),
      tx: wx(tx),
      tz: wz(tz),
      swim,
      y,
      ph: rnd() * 6,
      shadow: blob(1.3)
    });
  }
  spawnMon("velvetto", 7, 2, true, 1.6);
  spawnMon("velvetto", 25, 6, true, 1.4);
  spawnMon("schnecki", 3, 15, false, 0);
  spawnMon("schnecki", 20, 16, false, 0);
  spawnMon("aalwyn", 21, 12, true, 2.2);
  spawnMon("aalwyn", 26, 20, true, 1.8);

  // ── Zustand & Steuerung ──
  const player = {
    x: 0,
    z: 0
  };
  let ctl = null,
    host = null,
    raf = 0,
    frame = 0,
    yaw = 0,
    yawT = 0,
    camX = 0,
    camZ = 0,
    lastTile = "",
    steps = 0,
    locked = false;
  const clock = new THREE.Clock();
  const tmp = new THREE.Object3D(),
    V = new THREE.Vector3();
  const blocked = (x, z) => {
    const r = .34 * T;
    return [[x - r, z - r], [x + r, z - r], [x - r, z + r], [x + r, z + r]].some(([cx, cz]) => SOL.has(tileAt(Math.floor(cx / T), Math.floor(cz / T))));
  };
  const reduceMotion = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Wischen über die Szene dreht die Kamera
  let drag = null;
  cv.addEventListener("pointerdown", e => {
    drag = {
      x: e.clientX,
      yaw: yawT
    };
    try {
      cv.setPointerCapture(e.pointerId);
    } catch (_) {}
  });
  cv.addEventListener("pointermove", e => {
    if (drag) yawT = drag.yaw - (e.clientX - drag.x) * .008;
  });
  ["pointerup", "pointercancel"].forEach(t => cv.addEventListener(t, () => drag = null));
  function resize() {
    if (!host) return;
    const w = host.clientWidth || 1,
      h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  function savePos() {
    UW_POS.pos = {
      x: player.x / T * UTS,
      y: player.z / T * UTS
    };
    UW_POS.facing = pFacing;
  }
  function stop() {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }
  function onTile(tx, tz) {
    const ch = tileAt(tx, tz),
      live = ctl.live.current;
    if (ch === "w" || ch === "K") {
      steps++;
      if (steps > 5 && Math.random() < (ch === "K" ? 0.26 : 0.2)) {
        steps = 0;
        locked = true;
        savePos();
        stop();
        const pool = ch === "K" ? ["aalwyn", "welsio", "krebsor", "muschelix", "aalwyn"] : ["velvetto", "schnecki", "muschelix", "krebsor", "haubi", "velvetto"];
        AUDIO.sfx("encounter");
        ctl.onWild(pool[Math.floor(Math.random() * pool.length)]);
        return true;
      }
    } else steps = 0;
    if (ch === "T") {
      const c = chests.find(q => q.x === tx && q.z === tz);
      if (c && !c.open && !(live.chests || []).includes(c.id)) {
        c.open = true;
        const [it, n] = chestLoot(c.id);
        ctl.onChest(c.id);
        AUDIO.sfx("catch");
        ctl.say(it === "perlen" ? `💰 Schatz! +${n} Perlen` : `🎁 Schatz! ${ITEMS[it].ico} ${ITEMS[it].name} ×${n}`, 2800);
      }
    }
    if (ch === "X") {
      locked = true;
      savePos();
      stop();
      AUDIO.sfx("door");
      ctl.say("🌊 Auftauchen...");
      setTimeout(() => ctl && ctl.onExit(), 350);
      return true;
    }
    return false;
  }
  function loop() {
    raf = requestAnimationFrame(loop);
    if (!ctl) return;
    const dt = Math.min(clock.getDelta(), .05),
      t = clock.elapsedTime;
    frame++;
    const k = ctl.keys,
      live = ctl.live.current;
    let ix = (k.right ? 1 : 0) - (k.left ? 1 : 0),
      iz = (k.down ? 1 : 0) - (k.up ? 1 : 0);
    const moving = !locked && !!(ix || iz);
    if (moving) {
      if (ix && iz) {
        ix *= .707;
        iz *= .707;
      }
      const sp = 4.2 * dt,
        fx = -Math.sin(yaw),
        fz = -Math.cos(yaw),
        rx = Math.cos(yaw),
        rz = -Math.sin(yaw);
      const mx = (rx * ix - fx * iz) * sp,
        mz = (rz * ix - fz * iz) * sp;
      if (!blocked(player.x + mx, player.z)) player.x += mx;
      if (!blocked(player.x, player.z + mz)) player.z += mz;
      pFacing = Math.abs(ix) >= Math.abs(iz) ? ix > 0 ? "right" : "left" : iz > 0 ? "down" : "up";
      const tx = Math.floor(player.x / T),
        tz = Math.floor(player.z / T),
        key = tx + "," + tz;
      if (key !== lastTile) {
        lastTile = key;
        savePos();
        if (onTile(tx, tz)) return;
      }
    }
    redrawPlayer(moving, frame, live.gender || "m");
    const bob = Math.sin(t * 2.2) * .07;
    playerSpr.position.set(player.x, .25 + bob, player.z);
    pBlob.position.x = player.x;
    pBlob.position.z = player.z;
    yaw += (yawT - yaw) * Math.min(1, dt * 6);
    camX += (player.x - camX) * Math.min(1, dt * 5);
    camZ += (player.z - camZ) * Math.min(1, dt * 5);
    camera.position.set(camX + Math.sin(yaw) * 11, 9.5, camZ + Math.cos(yaw) * 11);
    camera.lookAt(camX, 1.2, camZ);
    sun.position.set(camX + 6, 22, camZ + 4);
    sun.target.position.set(camX, 0, camZ);
    const m = reduceMotion ? .25 : 1;
    weedMat.uniforms.uTime.value = kelpMat.uniforms.uTime.value = t * m;
    caustics[0].offset.set(t * .012 * m, t * .008 * m);
    caustics[1].offset.set(-t * .009 * m, t * .013 * m);
    rays.forEach(r => {
      r.position.set(r.userData.bx + Math.sin(t * .1 + r.userData.ph) * 3, 9, r.userData.bz);
      r.rotation.y = Math.atan2(camera.position.x - r.position.x, camera.position.z - r.position.z);
      r.material.opacity = .08 + Math.max(0, Math.sin(t * .4 + r.userData.ph)) * .08;
    });
    for (let i = 0; i < NB; i++) {
      bPos[i * 3 + 1] += bSpd[i] * dt * m;
      bPos[i * 3] += Math.sin(t * 2 + i) * .004;
      if (bPos[i * 3 + 1] > 13) bPos[i * 3 + 1] = 0;
    }
    bGeo.attributes.position.needsUpdate = true;
    {
      let n = 0;
      for (const q of schools) for (let i = 0; i < q.n; i++) {
        const o = fishOff[n];
        const a = t * q.sp * m + o[3] * 6 + i * .07;
        const x = q.cx + Math.cos(a) * q.r + o[0],
          z = q.cz + Math.sin(a) * q.r + o[2],
          y = q.y + o[1] + Math.sin(t * 1.5 + i) * .12;
        tmp.position.set(x, y, z);
        const a2 = a + .05 * Math.sign(q.sp);
        V.set(q.cx + Math.cos(a2) * q.r + o[0], y, q.cz + Math.sin(a2) * q.r + o[2]);
        tmp.lookAt(V);
        tmp.updateMatrix();
        fishMesh.setMatrixAt(n++, tmp.matrix);
      }
      fishMesh.instanceMatrix.needsUpdate = true;
    }
    chests.forEach(c => {
      if (c.open && c.t < 1) {
        c.t = Math.min(1, c.t + dt * 2.5);
        c.pivot.rotation.x = -1.9 * (1 - Math.pow(1 - c.t, 3));
        c.glow.material.opacity = 1 - c.t;
      } else if (!c.open) c.glow.material.opacity = .55 + Math.sin(t * 3) * .3;
    });
    exitBeam.material.opacity = .4 + Math.sin(t * 2) * .15;
    for (const mo of mons) {
      if (Math.hypot(mo.tx - mo.x, mo.tz - mo.z) < .3) {
        const a = rnd() * 6.28,
          r = rnd() * 3.5,
          nx = mo.hx + Math.cos(a) * r,
          nz = mo.hz + Math.sin(a) * r;
        if (!blocked(nx, nz)) {
          mo.tx = nx;
          mo.tz = nz;
        }
      }
      const sp = (mo.swim ? 1.1 : .35) * dt * m,
        dx = mo.tx - mo.x,
        dz = mo.tz - mo.z,
        d = Math.hypot(dx, dz) || 1;
      mo.x += dx / d * sp;
      mo.z += dz / d * sp;
      const sx = dx * Math.cos(yaw) - dz * Math.sin(yaw);
      mo.tex.repeat.x = sx > 0 ? -1 : 1;
      mo.tex.offset.x = sx > 0 ? 1 : 0;
      mo.spr.position.set(mo.x, mo.swim ? mo.y + Math.sin(t * 1.6 + mo.ph) * .25 : .22, mo.z);
      mo.shadow.position.set(mo.x, .24, mo.z);
    }
    renderer.render(scene, camera);
  }
  function mount(el, c) {
    ctl = c;
    host = el;
    el.appendChild(cv);
    player.x = UW_POS.pos.x / UTS * T;
    player.z = UW_POS.pos.y / UTS * T;
    pFacing = UW_POS.facing || "right";
    if (blocked(player.x, player.z)) {
      const s0 = uwStartPos();
      player.x = s0.x / UTS * T;
      player.z = s0.y / UTS * T;
    }
    lastTile = Math.floor(player.x / T) + "," + Math.floor(player.z / T);
    steps = 0;
    locked = false;
    lastDraw = "";
    camX = player.x;
    camZ = player.z;
    const opened = new Set(c.live.current.chests || []);
    chests.forEach(q => {
      q.open = opened.has(q.id);
      q.t = q.open ? 1 : 0;
      q.pivot.rotation.x = q.open ? -1.9 : 0;
      q.glow.material.opacity = q.open ? 0 : .6;
    });
    resize();
    window.addEventListener("resize", resize);
    clock.getDelta();
    stop();
    raf = requestAnimationFrame(loop);
  }
  function unmount() {
    stop();
    window.removeEventListener("resize", resize);
    if (cv.parentNode) cv.parentNode.removeChild(cv);
    ctl = null;
    host = null;
  }
  function turn(d) {
    yawT += d * Math.PI / 4;
  }
  function setOptions(o) {
    if (o.shadows !== undefined && o.shadows !== renderer.shadowMap.enabled) {
      renderer.shadowMap.enabled = o.shadows;
      scene.traverse(x => {
        if (x.material) x.material.needsUpdate = true;
      });
    }
    if (o.pixel !== undefined) {
      renderer.setPixelRatio(o.pixel ? .34 : DPR);
      cv.style.imageRendering = o.pixel ? "pixelated" : "auto";
      resize();
    }
    Object.assign(UW3D_OPTS, o);
  }
  // Test-Zugriff (wird im Spiel nicht benutzt)
  const _test = {
    player,
    chests,
    blocked,
    tileAt,
    onTile,
    get locked() {
      return locked;
    },
    loopOnce: () => {
      const r = raf;
      loop();
      cancelAnimationFrame(raf);
      raf = r;
    }
  };
  return {
    mount,
    unmount,
    turn,
    setOptions,
    _test
  };
}
function Underwater3D({
  player,
  onWild,
  onExit,
  onMenu,
  onChest
}) {
  const hostRef = useRef(null);
  const keysRef = useRef({
    up: 0,
    down: 0,
    left: 0,
    right: 0
  });
  const liveRef = useRef(player);
  liveRef.current = player;
  const [msg, setMsg] = useState("");
  const msgTRef = useRef(null);
  const [shadows, setShadows] = useState(UW3D_OPTS.shadows);
  const [pixel, setPixel] = useState(UW3D_OPTS.pixel);
  function say(t, ms = 2400) {
    setMsg(t);
    clearTimeout(msgTRef.current);
    msgTRef.current = setTimeout(() => setMsg(""), ms);
  }
  const sayRef = useRef(say);
  sayRef.current = say;
  useEffect(() => {
    const E = getUW3D();
    E.mount(hostRef.current, {
      keys: keysRef.current,
      live: liveRef,
      say: (t, ms) => sayRef.current(t, ms),
      onWild,
      onExit,
      onChest
    });
    const KM = {
      ArrowUp: "up",
      w: "up",
      W: "up",
      ArrowDown: "down",
      s: "down",
      S: "down",
      ArrowLeft: "left",
      a: "left",
      A: "left",
      ArrowRight: "right",
      d: "right",
      D: "right"
    };
    const dn = e => {
      if (KM[e.key]) {
        keysRef.current[KM[e.key]] = 1;
        e.preventDefault();
      }
      if (e.key === "q" || e.key === "Q") E.turn(1);
      if (e.key === "e" || e.key === "E") E.turn(-1);
    };
    const up = e => {
      if (KM[e.key]) keysRef.current[KM[e.key]] = 0;
    };
    window.addEventListener("keydown", dn);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", dn);
      window.removeEventListener("keyup", up);
      E.unmount();
      clearTimeout(msgTRef.current);
    };
  }, []);
  useEffect(() => {
    getUW3D().setOptions({
      shadows,
      pixel
    });
  }, [shadows, pixel]);
  const K = k => v => {
    keysRef.current[k] = v ? 1 : 0;
  };
  const dBtn = (k, lbl) => /*#__PURE__*/React.createElement("button", {
    onTouchStart: e => {
      e.preventDefault();
      e.stopPropagation();
      K(k)(true);
    },
    onTouchEnd: e => {
      e.preventDefault();
      K(k)(false);
    },
    onMouseDown: e => {
      e.stopPropagation();
      K(k)(true);
    },
    onMouseUp: () => K(k)(false),
    onMouseLeave: () => K(k)(false),
    style: {
      width: 46,
      height: 46,
      background: "rgba(2,20,36,.8)",
      border: "1px solid #0e7490",
      color: "#67e8f9",
      fontSize: 20,
      borderRadius: 8,
      cursor: "pointer",
      userSelect: "none",
      WebkitUserSelect: "none",
      WebkitTouchCallout: "none",
      WebkitTapHighlightColor: "transparent",
      touchAction: "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, lbl);
  const small = {
    background: "rgba(2,20,36,.85)",
    border: "1px solid #0e7490",
    color: "#67e8f9",
    fontSize: "clamp(5px,1vw,7px)",
    fontFamily: "inherit",
    padding: "6px 8px",
    cursor: "pointer",
    borderRadius: 4,
    WebkitTouchCallout: "none",
    userSelect: "none"
  };
  const on = {
    background: "#06303f",
    color: "#fde047",
    borderColor: "#a16207"
  };
  const found = (player.chests || []).length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      position: "relative",
      overflow: "hidden",
      background: "#041d30"
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: hostRef,
    style: {
      position: "absolute",
      inset: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 8,
      left: 8,
      background: "rgba(2,20,36,.85)",
      border: "1px solid #0e7490",
      padding: "5px 8px",
      borderRadius: 4,
      display: "flex",
      gap: 4,
      alignItems: "center",
      pointerEvents: "none"
    }
  }, player.team.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      filter: `drop-shadow(0 0 3px ${m.color})`,
      opacity: m.hp > 0 ? 1 : .35
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: m.key,
    size: 20
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#67e8f9",
      fontSize: "clamp(5px,.9vw,7px)",
      marginLeft: 4
    }
  }, "🎁 ", found, "/", UW_CHESTS.length)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "calc(env(safe-area-inset-top, 0px) + 42px)",
      left: "50%",
      transform: "translateX(-50%)",
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#a5f3fc",
      fontSize: "clamp(9px,2vw,15px)",
      letterSpacing: "3px",
      textShadow: "0 2px 0 #082f49, 0 0 14px #06b6d4"
    }
  }, "UNTERWASSERWELT")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 8,
      right: 8,
      display: "flex",
      flexDirection: "column",
      gap: 5,
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onMenu,
    style: small
  }, "📋 MENÜ"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setPixel(v => !v),
    "aria-pressed": pixel,
    style: {
      ...small,
      ...(pixel ? on : {})
    }
  }, "Pixel-Look"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShadows(v => !v),
    "aria-pressed": shadows,
    style: {
      ...small,
      ...(shadows ? on : {})
    }
  }, "Schatten")), msg && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "38%",
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(2,20,36,.93)",
      border: "1px solid #0e7490",
      padding: "8px 16px",
      color: "#e0f2fe",
      fontSize: "clamp(6px,1.2vw,10px)",
      fontFamily: "'Press Start 2P',monospace",
      whiteSpace: "nowrap",
      borderRadius: 4,
      pointerEvents: "none"
    }
  }, msg), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: "calc(env(safe-area-inset-bottom, 0px) + 18px)",
      left: 16,
      display: "grid",
      gridTemplateColumns: "46px 46px 46px",
      gridTemplateRows: "46px 46px 46px",
      gap: 3,
      touchAction: "none",
      WebkitUserSelect: "none",
      userSelect: "none",
      WebkitTouchCallout: "none"
    }
  }, /*#__PURE__*/React.createElement("div", null), dBtn("up", "↑"), /*#__PURE__*/React.createElement("div", null), dBtn("left", "←"), /*#__PURE__*/React.createElement("div", null), dBtn("right", "→"), /*#__PURE__*/React.createElement("div", null), dBtn("down", "↓"), /*#__PURE__*/React.createElement("div", null)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: 16,
      bottom: "calc(env(safe-area-inset-bottom, 0px) + 22px)",
      display: "flex",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    "aria-label": "Kamera nach links drehen",
    onClick: () => getUW3D().turn(1),
    style: {
      ...small,
      fontSize: 18,
      width: 46,
      height: 46,
      padding: 0
    }
  }, "⟲"), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Kamera nach rechts drehen",
    onClick: () => getUW3D().turn(-1),
    style: {
      ...small,
      fontSize: 18,
      width: 46,
      height: 46,
      padding: 0
    }
  }, "⟳")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: 16,
      bottom: "calc(env(safe-area-inset-bottom, 0px) + 78px)",
      color: "#2a7892",
      fontSize: "clamp(4px,.7vw,6px)",
      textAlign: "right",
      lineHeight: 1.9,
      pointerEvents: "none"
    }
  }, "Wischen dreht die Kamera", /*#__PURE__*/React.createElement("br", null), "🌿 Seegras = Begegnung · ▲ Licht = Auftauchen"));
}

// Automatische Wahl: 3D wenn möglich, sonst die bewährte 2D-Unterwasserwelt
function UnderwaterScreen(props) {
  return canUse3D() ? /*#__PURE__*/React.createElement(Underwater3D, props) : /*#__PURE__*/React.createElement(UnderwaterScreen2D, props);
}
