/* ═══ STILPROBE 3D: Konstanz als begehbare 3D-Welt, Aquariummon als Modelle ═══
   Eine Kachel ist eine Längeneinheit, x nach Osten, z nach Süden. */
const D3 = THREE;
const d3Light = () => {
  const name = ["Nacht", "Abendrot"].find(n => n === dayPhase().name) || "Tag", L = ({ // Licht je Tageszeit
  "Tag": { sky: ["#3f9ff0", "#a8e0fb", "#fff3d6"], sun: "#fff0d2", s: .7, amb: "#d6e8ff", low: "#a8a894", a: .6, fog: "#cfeaf6", water: "#2ea3cf", glow: 0, dir: [-9, 15, 7] },
  "Abendrot": { sky: ["#46439a", "#f07a72", "#ffd08a"], sun: "#ffb066", s: .62, amb: "#c7a6dc", low: "#8a5a60", a: .5, fog: "#f2a98a", water: "#7f6fae", glow: .8, dir: [-15, 8, 5] },
  "Nacht": { sky: ["#0b1138", "#22337c", "#5470b8"], sun: "#9db4ff", s: .3, amb: "#5a6cc0", low: "#262a55", a: .55, fog: "#2c3d80", water: "#1d3f8c", glow: 1, dir: [-8, 14, 8] }
})[name];
  return D3S ? { ...L, ...D3S.light(name) } : L;
};
const d3Ramp = (() => { let t; return () => { if (t) return t; const c = document.createElement("canvas"); c.width = 4; c.height = 1; const x = c.getContext("2d"); ["#8f8f9c", "#c4c4cc", "#f0f0f0", "#ffffff"].forEach((k, i) => { x.fillStyle = k; x.fillRect(i, 0, 1, 1); }); t = new D3.CanvasTexture(c); t.minFilter = t.magFilter = D3.NearestFilter; t.generateMipmaps = false; return t; }; })();
const d3Toon = o => D3S && D3S.real ? stStd(o) : new D3.MeshToonMaterial({ gradientMap: d3Ramp(), ...o });
/* Viele kleine Formen zu einem Körper verbinden: hält die Zahl der Zeichenvorgänge klein */
const d3Col = c => { const k = new D3.Color(D3S && D3S.tone && c[0] === "#" ? D3S.tone(c.length === 4 ? "#" + [...c.slice(1)].map(x => x + x).join("") : c.toLowerCase()) : c); return D3S && D3S.lin ? k.convertSRGBToLinear() : k; };
class D3Batch {
  constructor(smooth) { this.p = []; this.n = []; this.c = []; this.smooth = smooth; }
  add(geo, col, x = 0, y = 0, z = 0, r = [0, 0, 0], s = [1, 1, 1], grad) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (!this.smooth) g.computeVertexNormals();
    g.applyMatrix4(new D3.Matrix4().compose(new D3.Vector3(x, y, z), new D3.Quaternion().setFromEuler(new D3.Euler(...r)), new D3.Vector3(...s)));
    const P = g.attributes.position.array, N = g.attributes.normal.array, a = d3Col(col), b = grad ? d3Col(grad) : a, k = new D3.Color();
    let lo = 1e9, hi = -1e9;
    if (grad) for (let i = 1; i < P.length; i += 3) { lo = Math.min(lo, P[i]); hi = Math.max(hi, P[i]); }
    for (let i = 0; i < P.length; i += 3) { this.p.push(P[i], P[i + 1], P[i + 2]); this.n.push(N[i], N[i + 1], N[i + 2]); k.copy(a); if (grad) k.lerp(b, (P[i + 1] - lo) / (hi - lo || 1)); this.c.push(k.r, k.g, k.b); }
    return this;
  }
  mesh(mat, shadow = true) {
    const g = new D3.BufferGeometry();
    g.setAttribute("position", new D3.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new D3.Float32BufferAttribute(this.n, 3)); g.setAttribute("color", new D3.Float32BufferAttribute(this.c, 3));
    const m = new D3.Mesh(g, mat || d3Toon({ vertexColors: true })); m.castShadow = m.receiveShadow = shadow; return m;
  }
}
const d3Box = new D3.BoxGeometry(1, 1, 1), d3Ball = new D3.SphereGeometry(1, 28, 20), d3Rock = new D3.IcosahedronGeometry(1, 1), d3Bit = new D3.IcosahedronGeometry(1, 0), d3Cyl = new D3.CylinderGeometry(1, 1, 1, 14), d3Cone = new D3.ConeGeometry(1, 1, 14);
let d3Lines = false; // Umrisse auch in Stilen, deren Welt keine hat
const d3MonLined = k => { d3Lines = !!D3S && !D3S.real && D3S.id !== "natur"; const m = d3Mon(k); d3Lines = false; return m; };
const d3Outline = (mesh, w, col = "#1a1c40") => {
  if (D3S && D3S.noLine && !d3Lines) return mesh; if (d3Lines && D3S.id === "comic") { w *= 1.7; col = "#000000"; }
  // Umriss entlang gemittelter Normalen, sonst reißt er an Kanten auf
  const G = mesh.geometry, P = G.attributes.position.array, N = G.attributes.normal.array, sum = {}, out = new Float32Array(P.length), id = i => Math.round(P[i] * 2000) + "," + Math.round(P[i + 1] * 2000) + "," + Math.round(P[i + 2] * 2000);
  for (let i = 0; i < P.length; i += 3) { const q = sum[id(i)] || (sum[id(i)] = [0, 0, 0]); for (let k = 0; k < 3; k++) q[k] += N[i + k]; }
  for (let i = 0; i < P.length; i += 3) { const q = sum[id(i)], l = Math.hypot(...q) || 1; for (let k = 0; k < 3; k++) out[i + k] = q[k] / l; }
  const g = new D3.BufferGeometry(); g.setAttribute("position", G.attributes.position); g.setAttribute("normal", new D3.BufferAttribute(out, 3));
  const m = new D3.Mesh(g, new D3.ShaderMaterial({ side: D3.BackSide, uniforms: { w: { value: w }, c: { value: new D3.Color(col) } }, vertexShader: "uniform float w;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*w,1.);}", fragmentShader: "uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}" })); mesh.add(m); return mesh;
};
/* Was zwischen Kamera und Figur steht, wird durchlässig gerastert */
const d3See = { value: new D3.Vector3() };
const d3Through = m => { if (D3S && D3S.real) return stPatch(m, { through: 1, rough: m.isMeshStandardMaterial ? 1 : 0, basic: m.isMeshBasicMaterial ? 1 : 0 }); const hard = !!D3S && D3S.id === "comic"; m.customProgramCacheKey = () => "durch" + hard; m.onBeforeCompile = s => { s.uniforms.hero = d3See; s.vertexShader = "varying vec3 vWp;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;"); s.fragmentShader = "varying vec3 vWp;uniform vec3 hero;\n" + s.fragmentShader.replace("void main() {", "void main() {\nvec3 ca=hero-cameraPosition,cw=vWp-cameraPosition;float ct=dot(cw,ca)/dot(ca,ca);if(ct<.93&&vWp.y>.3){float cd=length(cw-ca*ct)/(.55+ct*1.1);if(cd<1.&&(cd<" + (hard ? "1." : ".8") + "||mod(gl_FragCoord.x+gl_FragCoord.y,4.)<2.))discard;}"); }; return m; };
/* Dach mit First in x-Richtung */
function d3Roof(w, h, d, hip = 0) { const a = w / 2, b = d / 2, r = a - hip, v = [[-a, 0, b], [a, 0, b], [r, h, 0], [-r, h, 0], [a, 0, -b], [-a, 0, -b]], f = [[0, 1, 2], [0, 2, 3], [4, 5, 3], [4, 3, 2], [1, 4, 2], [5, 0, 3], [5, 4, 1], [5, 1, 0]], g = new D3.BufferGeometry(); g.setAttribute("position", new D3.Float32BufferAttribute(f.flatMap(t => t.flatMap(i => v[i])), 3)); g.computeVertexNormals(); return g; }
function d3Flat(pts, depth = .06) { const s = new D3.Shape(); pts.forEach((p, i) => i ? p.length === 4 ? s.quadraticCurveTo(...p) : s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); const g = new D3.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: depth * .5, bevelSize: depth * .5, bevelSegments: 2, curveSegments: 10 }); g.translate(0, 0, -depth / 2); return g; }
const d3Glow = (() => { let t; return (size, col, o) => { if (!t) { const c = document.createElement("canvas"); c.width = c.height = 64; lookGlow(c.getContext("2d"), 32, 32, 32, "255,255,255", 1); t = new D3.CanvasTexture(c); } const s = new D3.Sprite(new D3.SpriteMaterial({ map: t, color: col, transparent: true, opacity: o, blending: D3.AdditiveBlending, depthWrite: false, fog: false })); s.scale.set(size, size, 1); return s; }; })();

/* ── Aquariummon als Modelle, Blick nach links (−x), etwa eine Einheit breit ── */
function d3Mon(key, gold) {
  const G = new D3.Group(), dx = key === "eisvogi" ? 0 : -.14, parts = [], mat = () => D3S && D3S.real ? stPatch(new D3.MeshStandardMaterial({ vertexColors: true, side: D3.DoubleSide, roughness: key === "eisvogi" ? .7 : .3, metalness: key === "eisvogi" ? 0 : .22, envMapIntensity: .3 }), { rough: 1, fine: 1 }) : d3Toon({ vertexColors: true, side: D3.DoubleSide });
  const piece = (fill, x = 0, y = 0, z = 0, name) => { const b = new D3Batch(true); fill(b); const m = d3Outline(b.mesh(mat()), .018, gold ? "#6b3d10" : "#14183c"), g = new D3.Group(); g.position.set(x, y, z); g.add(m); G.add(g); if (name) parts.push([name, g]); return g; };
  const c = (a, b) => gold ? b || "#ffc23a" : a, R = v => v; // gold: Brunnenfigur
  const eye = (x, y, z, r, iris) => { if (D3S && D3S.real) { for (const s of [-1, 1]) { const b = new D3Batch(true), q = z * s, k = r * .66; b.add(d3Ball, "#b8a26a", x, y, q, [0, 0, 0], [k, k, k * .6]).add(d3Ball, "#0c0a08", x - k * .05, y, q + s * k * .3, [0, 0, 0], [k * .56, k * .56, k * .4]); G.add(b.mesh(new D3.MeshStandardMaterial({ vertexColors: true, roughness: .08 }), false)); } return; } for (const s of [-1, 1]) { const b = new D3Batch(true), q = z * s; b.add(d3Ball, "#ffffff", x, y, q, [0, 0, 0], [r, r, r * .6]).add(d3Ball, iris, x - r * .16, y, q + s * r * .28, [0, 0, 0], [r * .7, r * .74, r * .42]).add(d3Ball, "#15102c", x - r * .2, y, q + s * r * .46, [0, 0, 0], [r * .42, r * .48, r * .28]).add(d3Ball, "#ffffff", x - r * .38, y + r * .3, q + s * r * .62, [0, 0, 0], [r * .2, r * .2, r * .12]); G.add(d3Outline(b.mesh(new D3.MeshBasicMaterial({ vertexColors: true }), false), .012, "#14183c")); } };
  const fin = "#ff9440", finD = "#e2562c";
  if (key === "karpfi") {
    piece(b => b.add(d3Ball, c("#eaf8ff", "#ffe48a"), 0, 0, 0, R([0, 0, -.06]), [.4, .32, .25], c("#2a78e4", "#f0a020")).add(d3Ball, c("#6cc4ff", "#fff0b0"), -.1, .15, 0, [0, 0, .2], [.24, .16, .18]));
    piece(b => b.add(d3Flat([[0, 0], [.1, .22, .26, .3], [.2, .12, .19, 0], [.22, -.14, .27, -.3], [.08, -.2, 0, 0]], .05), c(finD, "#e08a1c"), 0, 0, 0, [0, 0, 0], [1.15, 1.15, 1], c("#ffc46a", "#ffe07a")), .35, .02, 0, "tail");
    piece(b => b.add(d3Flat([[-.2, 0], [-.14, .24, .1, .2], [.2, .1, .24, 0]], .05), c(finD, "#e08a1c"), 0, 0, 0, [0, 0, 0], [1, 1, 1], c("#ffc46a", "#ffe07a")), .02, .26, 0);
    for (const s of [-1, 1]) piece(b => b.add(d3Flat([[0, 0], [.18, .04, .24, -.16], [.1, -.18, 0, -.06]], .035), c(fin, "#ffcf5a")), 0, -.09, s * .23, "fin" + s).rotation.set(s * -.5, s * -.35, 0);
    for (const s of [-1, 1]) for (const q of [.4]) { const cv = new D3.CatmullRomCurve3([[-.36 + q * .06, -.09, s * .09], [-.43 + q * .06, -.16, s * .13], [-.43 + q * .05, -.27, s * .12], [-.38 + q * .05, -.33, s * .13]].map(p => new D3.Vector3(...p))); piece(b => b.add(new D3.TubeGeometry(cv, 10, .023, 7), c("#ffd257", "#ffe07a"))); }
    for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - (r % 2); i++) for (const s of [-1, 1]) { const x = -.02 + i * .1 + (r % 2) * .05, y = .1 - r * .1, z = Math.sqrt(Math.max(0, 1 - (x / .4) ** 2 - (y / .32) ** 2)) * .25; piece.sc = piece.sc || 0; const b = new D3Batch(true).add(new D3.TorusGeometry(.034, .007, 5, 9, Math.PI), c("#bfe9ff", "#c9801c"), x, y, s * z, [0, s > 0 ? x * .9 : -x * .9, -Math.PI / 2]); G.add(b.mesh(mat(), false)); }
    eye(-.24, .07, .185, .085, "#ffb83a");
    piece(b => b.add(new D3.TorusGeometry(.07, .013, 6, 12, Math.PI * .8), "#14305e", -.365, -.045, 0, [Math.PI, Math.PI / 2, 0]));
  } else if (key === "hechtus") {
    const prof = [[0, -.62], [.05, -.6], [.085, -.5], [.105, -.36], [.155, -.2], [.19, 0], [.17, .2], [.1, .36], [.05, .44], [0, .45]].map(p => new D3.Vector2(...p)), g = new D3.LatheGeometry(new D3.SplineCurve(prof).getPoints(26).map(p => new D3.Vector2(Math.max(0, p.x), p.y)), 24); g.rotateZ(-Math.PI / 2);
    piece(b => b.add(g, "#eafad0", 0, 0, 0, [0, 0, 0], [1, 1.08, .8], "#2aa356"));
    piece(b => b.add(d3Flat([[0, 0], [.08, .2, .25, .28], [.18, .1, .18, 0], [.2, -.12, .26, -.27], [.08, -.18, 0, 0]], .045), "#d9702c", 0, 0, 0, [0, 0, 0], [1, 1, 1], "#ffd070"), .42, 0, 0, "tail");
    piece(b => b.add(d3Flat([[0, 0], [.02, .2, .2, .22], [.22, .1, .2, 0]], .045), "#d9702c", 0, 0, 0, [0, 0, 0], [1, 1, 1], "#ffd070"), .14, .15, 0);
    piece(b => b.add(d3Flat([[0, 0], [.04, -.16, .18, -.17], [.2, -.06, .18, .02]], .045), "#f2a23c"), .14, -.14, 0);
    for (const s of [-1, 1]) { piece(b => b.add(d3Flat([[0, 0], [.17, .02, .2, -.15], [.06, -.15, 0, -.05]], .03), "#ffb850"), -.12, -.1, s * .13, "fin" + s).rotation.set(s * -.6, s * -.4, 0); for (let i = 0; i < 9; i++) { const x = -.04 + (i % 5) * .085 + (i > 4 ? .04 : 0), y = i > 4 ? -.01 : .085, z = Math.sqrt(Math.max(0, 1 - (y / .19) ** 2)) * .15 * (1 - Math.max(0, x) * .75); const b = new D3Batch(true).add(d3Ball, "#e6ff9a", x, y, s * z, [0, 0, 0], [.027, .018, .012]); G.add(b.mesh(mat(), false)); } }
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) piece(b => b.add(d3Cone, "#ffffff", -.55 + i * .055, -.035, s * (.05 + i * .008), [Math.PI, 0, 0], [.013, .045, .013]));
    eye(-.27, .1, .095, .06, "#ff9a2e");
    for (const s of [-1, 1]) piece(b => b.add(d3Box, "#0d4a34", -.28, .165, s * .115, [0, 0, .32], [.13, .026, .035]));
  } else {
    piece(b => b.add(d3Ball, "#e0602a", .1, -.06, 0, [0, 0, -.45], [.25, .21, .2], "#ffb050"));
    piece(b => b.add(d3Ball, "#1579c0", -.1, .19, 0, [0, 0, 0], [.21, .2, .19], "#4fe0ee").add(d3Ball, "#ffa040", -.16, .115, 0, [0, 0, 0], [.165, .1, .18]).add(d3Ball, "#fffaf0", .03, .13, 0, [0, 0, 0], [.1, .07, .175]));
    piece(b => b.add(d3Cone, "#33405e", -.43, .16, 0, [0, 0, Math.PI / 2 + .1], [.052, .36, .045], "#5a6a94"));
    piece(b => b.add(d3Cone, "#f08a4a", -.41, .135, 0, [0, 0, Math.PI / 2 + .02], [.034, .3, .034]));
    for (let i = 0; i < 3; i++) piece(b => b.add(d3Cone, "#1fb4d4", .02 + i * .045, .37 - i * .045, 0, [0, 0, -.75 - i * .28], [.045, .17, .035]));
    piece(b => b.add(d3Flat([[0, 0], [.2, -.02, .28, -.1], [.24, -.17], [.1, -.13, 0, -.1]], .05), "#1a5ea8"), .24, -.08, 0, "tail");
    for (const s of [-1, 1]) piece(b => b.add(d3Flat([[0, .06], [.2, .1, .36, -.17], [.2, -.2, .06, -.1], [-.02, -.04, 0, .06]], .04), "#1660b0", 0, 0, 0, [0, 0, 0], [1, 1, 1], "#45d6ea"), .02, .02, s * .2, "wing" + s);
    for (const s of [-1, 1]) piece(b => b.add(d3Cyl, "#e2562c", .12, -.29, s * .06, [0, 0, 0], [.014, .1, .014]).add(d3Ball, "#e2562c", .1, -.335, s * .06, [0, 0, 0], [.05, .016, .025]));
    piece(b => b.add(new D3.CylinderGeometry(.04, .05, 1.05, 9), "#a8683f", .06, -.375, 0, [0, 0, Math.PI / 2 - .04]).add(d3Ball, "#7cc95a", .5, -.3, .02, [0, 0, .7], [.09, .045, .03]));
    eye(-.17, .22, .155, .062, "#7a4320");
  }
  if (D3S && D3S.id === "schwab" && !gold) { // Hut mit Feder
    const [hx, hy, hs, hr] = { karpfi: [-.2, .27, 1, .42], hechtus: [-.16, .175, .72, .24], eisvogi: [-.12, .37, .92, .12] }[key], h = new D3.Group(), b = new D3Batch(true);
    b.add(new D3.CylinderGeometry(.2, .21, .02, 22), "#3b7042", 0, 0, 0).add(new D3.CylinderGeometry(.09, .125, .13, 18), "#2f5a34", 0, .07, 0).add(new D3.CylinderGeometry(.122, .13, .035, 18), "#d8342c", 0, .028, 0).add(d3Ball, "#fdf6e6", .09, .14, .09, [0, 0, -.5], [.022, .13, .012]); h.add(d3Outline(b.mesh(mat()), .014)); h.position.set(hx, hy, 0); h.scale.setScalar(hs); h.rotation.z = hr; G.add(h);
  }
  G.children.forEach(o => { o.position.x += dx; });
  G.userData.tick = t => parts.forEach(([n, g]) => { if (n === "tail") g.rotation.y = Math.sin(t * 5) * (key === "eisvogi" ? .12 : .42); else if (n.startsWith("wing")) g.rotation.x = +n.slice(4) * -(Math.max(0, Math.sin(t * 2.2)) * .5); else if (n.startsWith("fin")) g.rotation.z = Math.sin(t * 4 + 1) * .3; });
  return G;
}
/* ── Spielfigur ── */
function d3Hero(anime) {
  const G = new D3.Group(), P = {}, H = D3S && D3S.hero || {}, mk = (n, x, y, z, f) => { const b = new D3Batch(true); f(b); const g = new D3.Group(); g.position.set(x, y, z); g.add(d3Outline(b.mesh(), .016)); G.add(g); P[n] = g; };
  const coat = H.coat || (anime ? "#1f8bff" : "#2f74d0"), coatD = H.coatD || (anime ? "#0f4fc0" : "#1f4f9e"), skin = "#ffd6ae";
  mk("body", 0, .42, 0, b => { b.add(new D3.CylinderGeometry(.14, .2, .34, 16), coatD, 0, 0, 0, [0, 0, 0], [1, 1, .82], coat).add(d3Box, "#fff", 0, 0, .152, [-.17, 0, 0], [.018, .3, .02]); if (!anime) b.add(new D3.SphereGeometry(1, 14, 10), "#d9824a", 0, .02, -.17, [0, 0, 0], [.14, .16, .09]); else b.add(new D3.TorusGeometry(.13, .05, 8, 16), "#ff2e55", 0, .17, 0, [Math.PI / 2, 0, 0]); });
  for (const s of [-1, 1]) { mk("leg" + s, s * .08, .27, 0, b => b.add(d3Cyl, "#46527a", 0, -.09, 0, [0, 0, 0], [.062, .2, .062]).add(d3Ball, "#8a5632", 0, -.21, .03, [0, 0, 0], [.08, .06, .12])); mk("arm" + s, s * .18, .54, 0, b => b.add(d3Cyl, coat, s * .025, -.1, 0, [0, 0, s * .22], [.052, .22, .052]).add(d3Ball, skin, s * .05, -.235, 0, [0, 0, 0], [.056, .056, .056])); }
  mk("head", 0, .78, 0, b => {
    b.add(d3Ball, skin, 0, 0, 0, [0, 0, 0], [.21, .2, .2]);
    if (anime) { [[0, .24, .02, 0, 0], [.13, .2, .04, .1, -.6], [-.13, .2, .04, .1, .6], [.06, .22, -.1, -.7, -.3], [-.08, .21, -.1, -.7, .4], [0, .13, -.2, -1.3, 0], [.17, .08, -.08, -.6, -1.2], [-.17, .08, -.08, -.6, 1.2], [.07, .15, .15, 1.0, -.35], [-.08, .15, .15, 1.0, .4], [.02, .02, -.21, -1.9, 0], [.12, -.02, -.17, -1.9, -.4], [-.12, -.02, -.17, -1.9, .4]].forEach(([x, y, z, rx, rz]) => b.add(new D3.ConeGeometry(.095, .32, 7), "#ff8a1c", x, y, z, [rx, 0, rz], [1, 1, 1], "#ffd23e")); b.add(d3Ball, "#ff9a1c", 0, .05, -.03, [0, 0, 0], [.215, .19, .2]); }
    else if (H.hood) b.add(d3Ball, H.hood, 0, .03, -.05, [0, 0, 0], [.25, .25, .235]).add(d3Cone, H.hood, 0, .2, -.16, [-.9, 0, 0], [.15, .3, .15]);
    else { b.add(d3Ball, "#5a3a22", 0, .02, -.035, [0, 0, 0], [.215, .2, .19]); b.add(new D3.CylinderGeometry(.33, .35, .035, 24), H.hatD || "#d9a548", 0, .1, 0, [-.34, 0, 0]).add(new D3.SphereGeometry(.2, 18, 10, 0, 7, 0, 1.6), H.hat || "#e9b85a", 0, .1, 0, [-.34, 0, 0], [1, H.fedora ? 1.15 : .95, 1], H.hat || "#ffe7a8").add(new D3.CylinderGeometry(.204, .206, .055, 24), H.band || "#3f9a5c", 0, .14, 0, [-.34, 0, 0]); }
    for (const s of [-1, 1]) b.add(d3Ball, "#fff", s * .078, -.012, .172, [0, 0, 0], anime ? [.052, .068, .03] : [.034, .046, .026]).add(d3Ball, anime ? "#12a070" : "#2b2340", s * .078, -.014, .186, [0, 0, 0], anime ? [.038, .056, .024] : [.026, .036, .02]).add(d3Ball, "#fff", s * .078 - .014, .012, .206, [0, 0, 0], [.013, .015, .008]);
  });
  if (H.lantern) { const l = new D3.PointLight("#ffb050", 1.1, 4.6, 1.4), g = d3Glow(1.1, "#ffb050", .85), b = new D3.Mesh(d3Bit, new D3.MeshBasicMaterial({ color: "#ffdf9a" })); b.scale.setScalar(.06); for (const o of [l, g, b]) { o.position.set(.27, .3, .1); G.add(o); } l.position.y = .8; }
  G.userData.tick = (t, mv) => { const s = mv ? Math.sin(t * 11) : 0; P["leg-1"].rotation.x = s * .85; P.leg1.rotation.x = -s * .85; P["arm-1"].rotation.x = -s * .8; P.arm1.rotation.x = s * .8; P.body.position.y = .42 + (mv ? Math.abs(Math.cos(t * 11)) * .04 : Math.sin(t * 2) * .006); P.head.position.y = .78 + (mv ? Math.abs(Math.cos(t * 11)) * .05 : Math.sin(t * 2) * .009); G.rotation.x = mv && anime ? .14 : 0; };
  return G;
}
/* ── Himmel, Berge, Licht ── */
function d3Sky(scene, L) {
  const c = document.createElement("canvas"); c.width = 16; c.height = 512; const x = c.getContext("2d"); x.fillStyle = lookGrad(x, 0, 130, 0, 264, ...L.sky); x.fillRect(0, 0, 16, 512);
  const dome = new D3.Mesh(new D3.SphereGeometry(180, 24, 16), new D3.MeshBasicMaterial({ map: new D3.CanvasTexture(c), side: D3.BackSide, fog: false, depthWrite: false })); dome.renderOrder = -2; scene.add(dome); if (D3S) dome.material = stDome(L);
  const lin = c => { const k = new D3.Color(c); return D3S && D3S.lin ? k.convertSRGBToLinear() : k; };
  if (L.glow === 1) { const p = []; for (let i = 0; i < 500; i++) { const a = lookRnd(i, 1) * 6.3, h = lookRnd(i, 2) * 1.35 + .1; p.push(Math.cos(a) * Math.cos(h) * 170, Math.sin(h) * 170, Math.sin(a) * Math.cos(h) * 170); } const g = new D3.BufferGeometry(); g.setAttribute("position", new D3.Float32BufferAttribute(p, 3)); dome.add(new D3.Points(g, new D3.PointsMaterial({ color: "#fff", size: 2.2, sizeAttenuation: false, fog: false }))); }
  scene.add(new D3.HemisphereLight(lin(L.amb), lin(L.low), L.a));
  const sun = new D3.DirectionalLight(lin(L.sun), L.s); sun.position.set(...L.dir); scene.add(sun, sun.target); return { sun, dome };
}
function d3Peak(b, x, z, r, h, seed, col, snow) {
  const g = new D3.ConeGeometry(r, h, 9, 5), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i) / h + .5, q = Math.round(Math.atan2(P.getZ(i), P.getX(i)) * 10), k = y < .98 ? (lookRnd(q, Math.round(y * 9), seed) - .5) * r * .34 * (1 - y * .5) : 0; P.setX(i, P.getX(i) + k); P.setZ(i, P.getZ(i) + k); P.setY(i, P.getY(i) + k * .5); }
  const n = b.p.length; b.add(g, col, x, h / 2 - 1, z); const C = new D3.Color(snow); for (let i = n; i < b.p.length; i += 9) { const y = (b.p[i + 1] + b.p[i + 4] + b.p[i + 7]) / 3; if (y > h * .52 + (lookRnd(i, seed) - .5) * h * .2) for (let k = 0; k < 9; k += 3) { b.c[i + k] = C.r; b.c[i + k + 1] = C.g; b.c[i + k + 2] = C.b; } }
}
const stSea = (L, o) => { const m = new D3.MeshStandardMaterial({ roughness: .06, metalness: 0, envMapIntensity: .55, transparent: o < 1, opacity: o }); m.color.set(L.water).convertSRGBToLinear().multiplyScalar(.45); return stPatch(m, { water: 1 }); };
function d3Water(w, h, L, seg = 60) { const g = new D3.PlaneGeometry(w, h, seg, Math.round(seg * h / w)); g.rotateX(-Math.PI / 2); const m = new D3.Mesh(g, D3S && D3S.real ? stSea(L, .84) : new D3.MeshPhongMaterial({ color: L.water, transparent: true, opacity: .8, shininess: 90, specular: L.sun, flatShading: true })); m.receiveShadow = true; const P = g.attributes.position, x = Float32Array.from(P.array); m.userData.tick = t => { for (let i = 0; i < P.count; i++) P.setY(i, Math.sin(x[i * 3] * 1.7 + t * 1.3) * .03 + Math.sin(x[i * 3 + 2] * 2.3 + t * 1.7 + x[i * 3] * .6) * .028); P.needsUpdate = true; }; return m; }
function d3Boat() { const b = new D3Batch(), hull = d3Flat([[-1, .32], [1, .32], [.8, -.1, .4, -.14], [-.5, -.14], [-.85, -.08, -1, .32]], .5); b.add(hull, "#ffffff", 0, 0, 0, [0, 0, 0], [1, 1, 1]).add(d3Box, "#2f86a8", 0, .27, 0, [0, 0, 0], [1.9, .07, .62]).add(d3Box, "#d9a566", 0, .33, 0, [0, 0, 0], [1.5, .03, .4]).add(d3Cyl, "#8a5a36", .05, 1.35, 0, [0, 0, 0], [.03, 2.1, .03]).add(d3Flat([[0, 0], [.85, 0], [.8, .9, 0, 1.75]], .03), "#fffdf5", .12, .5, 0).add(d3Flat([[0, 0], [-.7, 0], [-.6, .8, 0, 1.55]], .03), "#ef6a4e", 0, .5, 0); return b.mesh(); }

/* Pflaster und Wiese auf den Stil abstimmen */
function stGround(cv) { const x = cv.getContext("2d"), W = cv.width, H = cv.height, f = (m, c) => { x.globalCompositeOperation = m; x.fillStyle = c; x.fillRect(0, 0, W, H); }; if (["noir", "comic"].includes(D3S.id)) f("saturation", "#808080"); if (D3S.id === "duester") { f("saturation", "rgba(128,128,128,.55)"); f("multiply", "#6f6a86"); } if (D3S.id === "foto") { f("saturation", "rgba(128,128,128,.35)"); f("multiply", "#b9b2a4"); } if (D3S.id === "natur") { x.globalCompositeOperation = "multiply"; for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(${120 + lookRnd(i, 1) * 50},${150 + lookRnd(i, 2) * 40},90,.3)`; x.beginPath(); x.ellipse(lookRnd(i, 3) * W, lookRnd(i, 4) * H, 14 + lookRnd(i, 5) * 50, 10 + lookRnd(i, 6) * 30, i, 0, 7); x.fill(); } } if (D3S.id === "comic" && PROBE.dim === "3d") { x.globalCompositeOperation = "lighter"; x.fillStyle = "#2c2c2c"; x.fillRect(0, 0, W, H); } x.globalCompositeOperation = "source-over"; }
const stGroundMat = tex => { const m = stStd({ map: tex, roughness: .88 }); m.bumpMap = tex; m.bumpScale = .035; return m; };

/* ── Konstanz ── */
function d3City(scene, L) {
  const id = "konstanz", map = cityMap(id), S = new D3Batch(), W = new D3Batch(), C = D3S && new StCards(), lights = [], X = (KW + LOOK_MX * 2), Z = (KH + LOOK_MY * 2), wat = (x, y) => lookGround(map, x, y) === 3 ? 1 : 0;
  const field = (x, z) => { const a = x - .5, b = z - .5, i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j; return (wat(i, j) * (1 - u) + wat(i + 1, j) * u) * (1 - v) + (wat(i, j + 1) * (1 - u) + wat(i + 1, j + 1) * u) * v; };
  // Boden: das gemalte Pflaster als Textur, am See abgesenkt
  const gcv = lookPaintGround(map); if (D3S) stGround(gcv); const tex = new D3.CanvasTexture(gcv); tex.anisotropy = 4;
  const gg = new D3.PlaneGeometry(X, Z, X * 5, Z * 5); gg.rotateX(-Math.PI / 2); const GP = gg.attributes.position;
  for (let i = 0; i < GP.count; i++) { const x = GP.getX(i) + X / 2 - LOOK_MX, z = GP.getZ(i) + Z / 2 - LOOK_MY, f = Math.max(0, Math.min(1, (field(x, z) - .5) * 5)); GP.setXYZ(i, x, -f * .6, z); } gg.computeVertexNormals();
  const ground = new D3.Mesh(gg, D3S && D3S.real ? stGroundMat(tex) : d3Toon({ map: tex })); ground.receiveShadow = true; scene.add(ground);
  // Umland: Wiesen im Westen, der See im Osten, Alpen rundum
  const far = new D3.Mesh(new D3.PlaneGeometry(150, 220), d3Toon({ color: D3S ? D3S.tone("#6fb457") : "#6fb457" })); far.rotation.x = -Math.PI / 2; far.position.set(-75 + 16.4, -.03, 8); far.receiveShadow = true;
  const south = new D3.Mesh(new D3.PlaneGeometry(150, 110), far.material); south.rotation.x = -Math.PI / 2; south.position.set(70, -.03, KH + LOOK_MY - .5 + 55); scene.add(far, south);
  const water = d3Water(44, 46, L, 74); water.position.set(38, -.13, 2); const sea = new D3.Mesh(new D3.PlaneGeometry(200, 240), D3S && D3S.real ? stSea(L, 1) : new D3.MeshPhongMaterial({ color: lookMix(L.water, D3S && !D3S.leaf && D3S.id !== "pixel" ? "#000000" : "#123a6a", .18), shininess: 60 })); sea.rotation.x = -Math.PI / 2; sea.position.set(116, -.32, -20); scene.add(water, sea);
  const M = new D3Batch(); for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, r = 105 + lookRnd(i, 3) * 22; d3Peak(M, 10 + Math.cos(a) * r, 8 + Math.sin(a) * r, 15 + lookRnd(i, 4) * 10, 9 + lookRnd(i, 5) * 14, i, lookMix("#7f98bd", L.fog, .3), lookMix("#ffffff", L.fog, .15)); }
  for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2, r = 74 + lookRnd(i, 6) * 12; M.add(d3Rock, lookMix("#5e9a5a", L.fog, .25), 10 + Math.cos(a) * r, -2, 8 + Math.sin(a) * r, [0, a, 0], [15, 3 + lookRnd(i, 7) * 2.5, 15]); }
  const mm = M.mesh(d3Toon({ vertexColors: true }), false); scene.add(D3S && D3S.ridge ? stRidge(10, 8, L) : mm);
  const box = (c, x, y, z, w, h, d, r, g) => S.add(d3Box, c, x, y, z, r || [0, 0, 0], [w, h, d], g);
  const win = (x, y, z, w, h, side) => { const r = side ? [0, Math.PI / 2, 0] : [0, 0, 0]; S.add(d3Box, "#fff7e6", x, y, z, r, [w + .06, h + .06, .05]); W.add(d3Box, "#ffffff", x, y, z, r, [w, h, .07]); S.add(d3Box, "#fff7e6", x, y, z, r, [.02, h, .09]); };
  const ins = (x, z) => x > -1 && z > -1 && x < KW + 1 && z < KH + 1; // näher am Weg feiner
  const tree = (x, z, r, k) => { if (D3S && (D3S.leaf || D3S.id === "duester")) return stTree(S, C, x, z, r, k, ins(x, z)); S.add(d3Cyl, "#8a5a36", x, r * .8, z, [0, 0, 0], [r * .16, r * 1.7, r * .16]); const g = [["#2f7a3f", "#8fd05a"], ["#3a8038", "#a8d85a"], ["#2a7050", "#74c67c"]][k % 3]; [[0, 1.95, 0, .78], [.42, 1.6, .15, .56], [-.42, 1.62, -.1, .58], [.05, 1.55, -.42, .55], [-.05, 1.5, .42, .52]].forEach((p, i) => S.add(ins(x, z) ? d3Rock : d3Bit, g[0], x + p[0] * r, p[1] * r, z + p[2] * r, [k + i, k * 2 + i, 0], [p[3] * r, p[3] * r * .92, p[3] * r], g[1])); };
  const house = (x, z, w, d, kind, seed, door) => {
    if (D3S) stHouse(S, C, x, z, w, d, 1.25, z + d - .08, kind, seed);
    const wall = kind === "center" ? "#eef6f7" : kind === "stern" ? "#e6dcf6" : LOOK_WALLS[seed % 5], roof = kind === "center" ? "#2f8fb4" : kind === "stern" ? "#7a55c0" : LOOK_ROOFS[seed % 4], cx = x + w / 2, cz = z + d / 2, h = 1.25, f = z + d - .08;
    box("#b8a58c", cx, .1, cz, w - .06, .2, d - .1); box(wall, cx, h / 2, cz, w - .12, h, d - .16);
    S.add(d3Roof(w + .22, 1.15, d + .24, .28), lookMix(roof, "#3a1430", .22), cx, h - .04, cz, [0, 0, 0], [1, 1, 1], lookMix(roof, "#ffffff", .18)); box("#fff3dc", cx, h - .02, f + .06, w + .18, .06, .06);
    for (let i = 0; i < w; i++) {
      const X0 = x + i + .5;
      if (i === door) { const dc = kind === "center" ? "#1f6f95" : kind === "stern" ? "#5a35a0" : "#8a4b2d"; box("#fff3dc", X0, .43, f, .48, .86, .08); box(dc, X0, .4, f + .03, .36, .76, .08); W.add(d3Box, "#fff", X0, .58, f + .07, [0, 0, 0], [.2, .2, .03]); S.add(d3Bit, "#ffd257", X0 + .12, .36, f + .09, [0, 0, 0], [.025, .025, .025]); for (let k = 0; k < 6; k++) box(k % 2 ? (kind === "center" ? "#36a0c4" : "#8f63d2") : "#fff", X0 - .32 + k * .128, .98, f + .16, .128, .03, .36, [.42, 0, 0]); }
      else for (const s of [-.23, .23]) { win(X0 + s, .72, f, .2, .32); for (const q of [-1, 1]) box(kind === "stern" ? "#3d73a8" : "#5b8a45", X0 + s + q * .155, .72, f + .01, .07, .36, .05); box("#9a5d38", X0 + s, .5, f + .06, .28, .07, .1); for (let k = 0; k < 4; k++) S.add(d3Bit, ["#e8506a", "#ffd257", "#f58fb0", "#fff"][(k + i) % 4], X0 + s - .1 + k * .066, .565, f + .07, [k, 0, 0], [.04, .04, .04]); }
      const gz = f - .3; if (!(kind === "center" && i === door)) { box(wall, X0, h + .3, gz, .36, .42, .5); win(X0, h + .32, gz + .25, .17, .2); S.add(d3Roof(.62, .22, .5), lookMix(roof, "#ffffff", .1), X0, h + .5, gz + .02, [0, Math.PI / 2, 0], [1, 1, 1]); }
    }
    for (const s of [x + .06, x + w - .06]) for (const q of [.3, .7]) win(s, .72, z + d * q, .22, .32, true);
    if (kind === "stern") { S.add(d3Cyl, "#d6c8f2", cx, h + 1.02, cz, [0, 0, 0], [.4, .3, .4]).add(new D3.SphereGeometry(.42, 18, 9, 0, 7, 0, 1.57), "#7450b4", cx, h + 1.16, cz, [0, 0, 0], [1, 1, 1], "#cdb9f4"); W.add(d3Box, "#fff", cx, h + 1.36, cz + .3, [-.75, 0, 0], [.12, .36, .1]); }
    else { box("#b5644c", x + w - .5, h + .95, cz - .2, .22, .62, .22); box("#d9c6ae", x + w - .5, h + 1.27, cz - .2, .3, .07, .3); }
    if (kind === "center") { const ax = x + door + .5; S.add(d3Cyl, "#1f6f95", ax, h + .34, f + .02, [Math.PI / 2, 0, 0], [.33, .07, .33]).add(d3Cyl, "#ffffff", ax, h + .34, f + .05, [Math.PI / 2, 0, 0], [.28, .06, .28]); const q = f + .1; box("#1f6f95", ax, h + .33, q, .04, .34, .03); box("#1f6f95", ax, h + .41, q, .18, .035, .03); S.add(new D3.TorusGeometry(.13, .02, 6, 14, Math.PI), "#1f6f95", ax, h + .31, q, [0, 0, Math.PI]); }
  };
  const seen = new Set();
  for (let y = 0; y < KH; y++) for (let x = 0; x < KW; x++) { if (map[y][x] !== T_HOUSE || seen.has(y * 99 + x)) continue; let w = 1, h = 1; while (map[y][x + w] === T_HOUSE) w++; while (map[y + h][x] === T_HOUSE) h++; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) seen.add((y + j) * 99 + x + i); let door = 0, kind = ""; for (let i = 0; i < w; i++) { const t = map[y + h][x + i]; if (t === K_CENTER || t === K_SEESTERN) { door = i; kind = t === K_CENTER ? "center" : "stern"; } } house(x, y, w, h, kind, x + y, door); }
  // Münster
  { const x = 2, z = 2, w = 3, d = 2, st = "#dccfb9", stD = "#a99a94", cx = x + w / 2; box(stD, cx, .7, z + d / 2, w - .1, 1.4, d - .3, 0, "#ece1cd"); S.add(d3Roof(w + .1, 1.05, d + .02), "#7a4a48", cx, 1.38, z + d / 2, [0, 0, 0], [1, 1, 1], "#b5766a");
    for (const k of [.35, .85, 2.15, 2.65]) { win(x + k, .75, z + d - .15, .22, .7); S.add(d3Cone, "#fff7e6", x + k, 1.18, z + d - .15, [0, 0, 0], [.14, .2, .05]); } for (const k of [.08, .6, 2.4, 2.92]) { box(stD, x + k, .65, z + d - .06, .13, 1.3, .22, 0, st); S.add(d3Cone, stD, x + k, 1.42, z + d - .06, [0, 0, 0], [.09, .26, .09]); }
    const tz = z + d - .5; box(stD, cx, 1.7, tz, .92, 3.4, .92, 0, "#f2e8d6"); for (const y of [1.45, 2.35, 3.4]) box("#f7efdf", cx, y, tz, 1.02, .09, 1.02); for (const s of [-.2, .2]) { win(cx + s, 2.85, tz + .46, .2, .66); win(cx + .46, 2.85, tz + s, .2, .66, true); win(cx - .46, 2.85, tz + s, .2, .66, true); }
    S.add(d3Cyl, "#fff6e0", cx, 1.9, tz + .47, [Math.PI / 2, 0, 0], [.26, .06, .26]); box("#4b4350", cx, 1.98, tz + .52, .03, .18, .02); box("#4b4350", cx + .06, 1.9, tz + .52, .14, .03, .02);
    S.add(new D3.ConeGeometry(.52, 1.9, 8), "#4f9a86", cx, 4.38, tz, [0, Math.PI / 8, 0], [1, 1, 1], "#bfe8cf"); for (const a of [-1, 1]) for (const c of [-1, 1]) S.add(d3Cone, "#6fae95", cx + a * .42, 3.72, tz + c * .42, [0, 0, 0], [.1, .55, .1]); box("#ffd257", cx, 5.55, tz, .05, .46, .05); box("#ffd257", cx, 5.62, tz, .24, .05, .05); }
  // Konzil
  { const x = 14, z = 2, cx = 15, f = 3.94; box("#cdbcb0", cx, .85, 3, 1.88, 1.7, 1.84, 0, "#fffaf0"); S.add(d3Roof(2.3, 1.9, 2.3, .62), "#8f3a34", cx, 1.66, 3, [0, 0, 0], [1, 1, 1], "#d9705a"); for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) if (r || i === 0 || i === 3) win(x + .28 + i * .48, .5 + r * .72, f, .19, .3); for (const q of [.3, 1, 1.7]) for (const y of [.5, 1.22]) { win(x + .06, y, z + q, .19, .3, true); win(x + 1.94, y, z + q, .19, .3, true); } box("#e8cfa2", cx, .42, f, .52, .84, .08); box("#7a4228", cx, .38, f + .03, .4, .74, .08); for (let i = 0; i < 3; i++) { const g = x + .45 + i * .55; box("#fff4de", g, 2.1, 3.72, .26, .3, .4); win(g, 2.12, 3.93, .13, .15); S.add(d3Roof(.46, .17, .4), "#c8604a", g, 2.25, 3.74, [0, Math.PI / 2, 0]); } }
  // Arena-Tor
  { const x = 3, z = 4.15; for (const s of [.04, .96]) { box("#a88f86", x + s, .62, z, .24, 1.24, .26, 0, "#fff3dd"); box("#c8433c", x + s, .72, z + .14, .16, .56, .02); } box("#dcc7a8", x + .5, 1.32, z, 1.3, .24, .34, 0, "#fff3dd"); S.add(d3Cyl, "#ffd257", x + .5, 1.36, z + .17, [Math.PI / 2, 0, 0], [.22, .06, .22]); for (const s of [-1, 1]) box("#8a3a2c", x + .5, 1.36, z + .22, .05, .32, .03, [0, 0, s * .78]); box("#c8433c", x + .5, .012, z + .5, .7, .02, .8); lights.push([x + .5, .7, z + .3, "#ff9a5a", .8]); }
  // Kleinkram je Kachel
  for (let y = -LOOK_MY; y < KH + LOOK_MY; y++) for (let x = -LOOK_MX; x < KW + LOOK_MX; x++) {
    const t = lookTile(map, x, y), inside = x >= 0 && y >= 0 && x < KW && y < KH, r = lookRnd(x, y);
    if (t === T_TREE && (inside || lookRnd(x, y, 6) > .35)) tree(x + .5 + (lookRnd(x, y, 1) - .5) * .3, y + .5 + (lookRnd(x, y, 2) - .5) * .3, .52 + r * .24, Math.floor(lookRnd(x, y, 3) * 30));
    if (!inside) continue;
    if (t === K_FLOWER) { box("#8a5a3c", x + .5, .08, y + .5, .92, .16, .82); box("#4f9448", x + .5, .13, y + .5, .82, .1, .7); for (let i = 0; i < 16; i++) { const fx = x + .16 + (i % 4) * .22, fz = y + .22 + (i >> 2) * .19; box("#3f8a3f", fx, .22, fz, .02, .14, .02); S.add(d3Bit, ["#e8506a", "#ffd257", "#f58fb0", "#ffffff", "#8f7be0"][(x + i * 2) % 5], fx, .31, fz, [i, 0, i], [.065, .05, .065]); } }
    if (t === K_DECK || t === K_PIER) { for (let i = 0; i < 5; i++) box(lookMix("#d9a566", "#b87f48", lookRnd(x, y, i)), x + .5, .03, y + .1 + i * .2, 1, .08, .18); for (const [a, b] of [[.05, .05], [.95, .95]]) S.add(d3Cyl, "#8a5a36", x + a, -.1, y + b, [0, 0, 0], [.07, .7, .07]); }
    if (t === K_PIER) { S.add(new D3.CylinderGeometry(.13, .1, .22, 12), "#6fb7d6", x + .3, .18, y + .3); S.add(d3Cyl, "#7a4a28", x + .85, .55, y + .5, [0, 0, -.75], [.018, 1.3, .018]); }
    if (t === K_CENTER || t === K_SEESTERN) box(t === K_CENTER ? "#36a0c4" : "#8f63d2", x + .5, .015, y + .28, .7, .03, .42);
    if (t === T_GRASS) for (let i = 0; i < 5; i++) { const a = x + lookRnd(x, y, i + 20), b = y + lookRnd(x, y, i + 30); if (i < 3) for (let k = -1; k < 2; k++) S.add(d3Cone, "#3f8f45", a + k * .035, .07, b, [0, 0, -k * .35], [.018, .16, .018], "#8fd05a"); else S.add(d3Bit, ["#fff", "#ffe27a", "#f7b0c8"][i % 3], a, .07, b, [0, 0, 0], [.045, .03, .045]); }
  }
  cityLamps(id).forEach(([x, y]) => { const a = x + .5, b = y + .5; S.add(new D3.CylinderGeometry(.03, .08, 1.35, 8), "#4a4d6b", a, .67, b); W.add(new D3.CylinderGeometry(.13, .09, .26, 6), "#fff", a, 1.46, b); S.add(new D3.ConeGeometry(.2, .18, 6), "#4a4d6b", a, 1.67, b); lights.push([a, 1.46, b, L.lamp || "#ffc070", 1]); });
  const tr = isWinterMusic() && cityTree(id), bulbs = new D3Batch(); if (tr) { const a = tr.x + .5, b = tr.y + .6; S.add(d3Cyl, "#8a5a36", a, .15, b, [0, 0, 0], [.09, .3, .09]); [[.72, .3, .8], [.56, .75, .72], [.4, 1.15, .7]].forEach(([r, y, h]) => S.add(new D3.ConeGeometry(r, h, 9), "#1f6047", a, y + h / 2, b, [0, y, 0], [1, 1, 1], "#5fb377")); for (let i = 0; i < 26; i++) { const t = i / 26, r = .68 * (1 - t) + .05, q = i * 2.4; bulbs.add(d3Bit, ["#ff6b6b", "#ffd257", "#7cc7ff", "#f7a8d8"][i % 4], a + Math.cos(q) * r, .42 + t * 1.35, b + Math.sin(q) * r, [0, 0, 0], [.055, .055, .055]); } bulbs.add(d3Rock, "#ffe27a", a, 1.98, b, [0, 0, 0], [.14, .16, .14]); box("#e8506a", a + .55, .14, b + .35, .3, .28, .3); box("#ffd257", a + .55, .15, b + .35, .06, .29, .31); }
  // Karpfi-Brunnen
  const fx = 18.5, fz = 5.5; S.add(new D3.CylinderGeometry(.5, .38, .3, 18), "#c9b9a6", fx, .08, fz, [0, 0, 0], [1, 1, 1], "#f7eedd").add(new D3.CylinderGeometry(.42, .42, .04, 18), "#5fc6dc", fx, .24, fz).add(new D3.CylinderGeometry(.07, .12, .6, 10), "#efe4cf", fx, .5, fz);
  const gold = d3Mon("karpfi", true); gold.position.set(fx + .02, 1.02, fz); gold.scale.setScalar(.85); scene.add(gold);
  const drops = Array.from({ length: 14 }, () => { const m = new D3.Mesh(d3Rock, new D3.MeshBasicMaterial({ color: "#d9f6ff" })); scene.add(m); return m; });
  scene.add(bulbs.p.length ? bulbs.mesh(new D3.MeshBasicMaterial({ vertexColors: true }), false) : new D3.Group());
  scene.add(W.mesh(d3Through(L.glow ? new D3.MeshBasicMaterial({ color: lookMix(D3S && D3S.tone("#7fb4cc") || "#7fb4cc", L.lamp || "#ffd27a", L.glow) }) : d3Toon({ color: "#8fd0e6" })), false));
  if (L.glow) lights.forEach(([x, y, z, c, k]) => { const g = d3Glow(1.7, c, L.glow * .8 * k); g.position.set(x, y, z); scene.add(g); const p = new D3.PointLight(c, L.glow * (D3S && D3S.real ? 2.2 : .5) * k, 6.5, 1.5); p.position.set(x, y + .1, z + .2); scene.add(p); });
  const extra = D3S && stCity(scene, L, S, C, lights, map); if (C && C.p.length) scene.add(C.mesh(true));
  scene.add(S.mesh(d3Through(d3Toon({ vertexColors: true }))));
  const boat = d3Boat(); boat.position.set(19.6, 0, 8.7); boat.scale.setScalar(.85); boat.rotation.y = .35; const boat2 = d3Boat(); boat2.position.set(33, 0, -8); boat2.scale.setScalar(1.3); boat2.rotation.y = -.8; const swan = new D3.Group(), sb = new D3Batch(true); sb.add(d3Ball, "#fff", 0, .1, 0, [0, 0, .1], [.3, .15, .17]).add(new D3.TubeGeometry(new D3.CatmullRomCurve3([[.2, .12, 0], [.36, .3, 0], [.25, .48, 0], [.34, .56, 0]].map(p => new D3.Vector3(...p))), 12, .045, 8), "#fff").add(d3Ball, "#fff", .33, .56, 0, [0, 0, 0], [.075, .06, .055]).add(d3Cone, "#f08a3c", .44, .54, 0, [0, 0, -1.7], [.03, .12, .03]); swan.add(d3Outline(sb.mesh(), .014)); scene.add(boat, boat2, swan);
  const cl = []; for (let i = 0; i < 16; i++) { const b = new D3Batch(); for (let k = 0; k < 6; k++) b.add(d3Rock, lookMix("#dfe8f6", L.sky[1], .3), (k - 2.5) * 2.4, lookRnd(i, k) * 1.2, lookRnd(i, k, 2) * 2, [k, 0, 0], [2.4 + lookRnd(i, k, 3) * 1.6, 1.5 + lookRnd(i, k, 4), 2.1], lookMix("#ffffff", L.sky[2], .15)); const m = b.mesh(d3Toon({ vertexColors: true, fog: false }), false), a = i / 16 * 6.28; m.position.set(10 + Math.cos(a) * 88, 30 + lookRnd(i, 9) * 16, 8 + Math.sin(a) * 88); m.lookAt(10, m.position.y, 8); if (!D3S || D3S.id === "comic") scene.add(m); cl.push(m); }
  return t => { extra && extra(t); water.userData.tick(t); gold.position.y = 1.02; boat.position.y = -.05 + Math.sin(t * 1.4) * .04; boat.rotation.z = Math.sin(t * 1.1) * .05; boat2.rotation.z = Math.sin(t) * .05; boat2.position.x = 33 + Math.sin(t * .05) * 6; const a = t * .22; swan.position.set(19 + Math.cos(a) * .75, -.1, 2.2 + Math.sin(a) * 1.1); swan.rotation.y = -a - Math.PI / 2 - .2; drops.forEach((d, i) => { const q = (t * .9 + i / 14) % 1; d.position.set(fx - .32 - q * .16, .98 + q * .16 - q * q * .92, fz + (lookRnd(i, 1) - .5) * .05); d.scale.setScalar(.035); }); cl.forEach((m, i) => { m.position.x += Math.sin(i) * .002; }); };
}
const d3Free = r => { r.stPost && r.stPost.rt.dispose(); r.dispose(); r.forceContextLoss(); };
const d3Renderer = (cv, alpha) => { const r = new D3.WebGLRenderer({ canvas: cv, antialias: true, alpha: !!alpha }); r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); r.shadowMap.enabled = true; r.shadowMap.type = D3.PCFSoftShadowMap; return r; };
function City3D({ player, anime, oben, onArena, onFish, onExit, onSeestern, onMenu }) {
  const ref = useRef(null), [msg, setMsg] = useState("");
  useWalker();
  useEffect(() => {
    const cv = ref.current, map = cityMap("konstanz"), L = d3Light(), scene = new D3.Scene(), r = d3Renderer(cv), cam = new D3.PerspectiveCamera(46, 1, .1, 400); scene.fog = new D3.Fog(L.fog, 38, 190);
    if (oben) { L.s *= 1.5; L.a *= 2.2; } const { sun, dome } = d3Sky(scene, L); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 15, bottom: -15, near: 1, far: 70 }); sun.shadow.bias = -.0012; sun.shadow.normalBias = .03;
    const tick = d3City(scene, L), hero = D3S && D3S.sprite ? stSprite(L) : d3Hero(anime); scene.add(hero); stEnv(r, scene, L); if (D3S && D3S.ridge) scene.fog.far = 300; if (oben) { cam.near = 20; scene.fog.near = 300; scene.fog.far = 900; } if (D3S && D3S.far) { scene.fog.near = D3S.far[0]; scene.fog.far = D3S.far[1]; } if (D3S && D3S.lin) scene.fog.color.convertSRGBToLinear(); hero.traverse(o => { o.receiveShadow = false; }); sun.position.set(KW / 2 + L.dir[0] * 1.6, L.dir[1] * 1.6, KH / 2 + L.dir[2] * 1.6); sun.target.position.set(KW / 2, 0, KH / 2);
    let pos = { ...cityEntryPos("konstanz").pos }, yaw = 0, want = 0, pitch = oben ? .92 : .36, raf, dead = false, last = "", drag = null, W = 0, H = 0; const clock = makeClock(), key = {}; hero.rotation.y = 0;
    const free = (x, y) => { const t = map[Math.floor(y / KTS)]?.[Math.floor(x / KTS)]; return t !== undefined && !SOLID.has(t); };
    const kd = e => { key[e.key.toLowerCase()] = e.type === "keydown"; }, pd = e => { drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); }, pm = e => { if (!drag || drag.id !== e.pointerId || oben) return; yaw -= (e.clientX - drag.x) * .007; pitch = Math.max(.12, Math.min(1.05, pitch + (e.clientY - drag.y) * .004)); drag.x = e.clientX; drag.y = e.clientY; }, pu = () => { drag = null; };
    window.addEventListener("keydown", kd); window.addEventListener("keyup", kd); cv.addEventListener("pointerdown", pd); cv.addEventListener("pointermove", pm); cv.addEventListener("pointerup", pu); cv.addEventListener("pointercancel", pu);
    const look = new D3.Vector3(pos.x / KTS, .8, pos.y / KTS);
    const loop = now => {
      if (dead) return; raf = requestAnimationFrame(loop);
      const { f, frame } = clock(now), t = frame / 60; if (cv.clientWidth !== W || cv.clientHeight !== H) { W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return; r.setSize(W, H, false); cam.aspect = W / H; cam.fov = oben ? 10 : W < H ? 58 : 46; cam.updateProjectionMatrix(); }
      if (key.q && !oben) yaw += .035 * f; if (key.e && !oben) yaw -= .035 * f;
      const d = INPUT.move(), l = Math.hypot(d.x, d.y), mv = l > .1;
      if (mv) {
        const c = Math.cos(yaw), s = Math.sin(yaw), dir = { x: d.x * c + d.y * s, y: -d.x * s + d.y * c }, n = walkStep(pos, dir, 2.2 * f * (anime ? 1.25 : 1), free); if (n) pos = n;
        want = Math.atan2(dir.x, dir.y);
        const tx = Math.floor(pos.x / KTS), ty = Math.floor(pos.y / KTS), T = map[ty][tx], id = tx + "," + ty;
        if (id !== last) { last = id; const act = { [K_ARENA]: onArena, [K_PIER]: onFish, [K_EXIT]: onExit, [K_SEESTERN]: onSeestern }[T]; if (act) { act(); return; } if (T === K_CENTER) { setMsg("⚓ Deine Aquariummon sind vollständig erholt!"); setTimeout(() => dead || setMsg(""), 2200); } }
      }
      let q = (want - hero.rotation.y + Math.PI * 3) % (Math.PI * 2) - Math.PI; hero.rotation.y += q * Math.min(1, .2 * f); const X = pos.x / KTS, Z = pos.y / KTS; hero.position.set(X, map[Math.floor(Z)][Math.floor(X)] === K_DECK || map[Math.floor(Z)][Math.floor(X)] === K_PIER ? .07 : 0, Z); hero.userData.yaw = yaw; hero.userData.tick(t, mv); tick(t);
      look.lerp(new D3.Vector3(X, W < H ? 1.1 : 1.35, Z), Math.min(1, .14 * f)); const R = oben ? (W < H ? 62 : 50) : W < H ? 8.4 : 6.6; cam.position.set(look.x + Math.sin(yaw) * Math.cos(pitch) * R, look.y + Math.sin(pitch) * R, look.z + Math.cos(yaw) * Math.cos(pitch) * R); cam.lookAt(look);
      dome.position.copy(cam.position); d3See.value.set(X, .7, Z); cv.dataset.pos = Math.round(pos.x) + "," + Math.round(pos.y); stRender(r, scene, cam, R);
    };
    raf = requestAnimationFrame(loop);
    return () => { dead = true; cancelAnimationFrame(raf); window.removeEventListener("keydown", kd); window.removeEventListener("keyup", kd); d3Free(r); };
  }, [anime]);
  return React.createElement("div", { style: { width: "100%", height: "100%", position: "relative", overflow: "hidden" } }, React.createElement("canvas", { ref, "data-welt": "", style: { width: "100%", height: "100%", display: "block", touchAction: "none" } }), anime && React.createElement(PetalLayer), React.createElement(StOver),
    React.createElement(HudBox, { title: "📍 KONSTANZ", team: player.team, sky: true }), React.createElement(MenuButton, { onMenu }), React.createElement(MapMessage, { msg }), React.createElement(TouchPad), React.createElement(MapHints, { lines: [oben ? "Fester Blick von oben" : "Ziehen oder Q/E: Kamera drehen", "⚔ Arena · ⚓ Seestation"] }));
}
function PetalLayer() {
  const ref = useRef(null);
  useEffect(() => { const cv = ref.current, c = cv.getContext("2d"); let raf; const f = n => { raf = requestAnimationFrame(f); if (cv.width !== cv.clientWidth || cv.height !== cv.clientHeight) { cv.width = cv.clientWidth; cv.height = cv.clientHeight; } c.clearRect(0, 0, cv.width, cv.height); animeGradeLight(c, cv.width, cv.height, n / 16.7); }; raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); }, []);
  return React.createElement("canvas", { ref, style: { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" } });
}
function animeGradeLight(ctx, W, H, fr) { const P = anPal(); for (let i = 0; i < 5; i++) { const x = (i * .26 - .3) * W + Math.sin(fr * .006 + i) * 14, w = (.03 + lookRnd(i, 8) * .06) * W; ctx.fillStyle = lookGrad(ctx, 0, 0, 0, H, `rgba(${P.ray},${.09 + Math.sin(fr * .02 + i * 2) * .03})`, `rgba(${P.ray},0)`); ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + w, 0); ctx.lineTo(x + w + H * .6, H); ctx.lineTo(x + H * .6 - w, H); ctx.fill(); } anPetals(ctx, W, H, fr, Math.min(W, H) / 420, P.petal); }

/* ── Kampf: 3D-See, die Modelle stehen dort, wo die Oberfläche ihren Platz frei hält ── */
function Battle3D() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, L = d3Light(), scene = new D3.Scene(), r = d3Renderer(cv), cam = new D3.PerspectiveCamera(40, 1, .1, 400), clock = makeClock(), mons = new Map(); scene.fog = new D3.Fog(L.fog, 40, 170); scene.add(cam);
    const { sun } = d3Sky(scene, L); stEnv(r, scene, L); if (D3S && D3S.lin) scene.fog.color.convertSRGBToLinear(); if (D3S && D3S.far) { scene.fog.near = 12; scene.fog.far = 90; } sun.position.set(...(D3S && D3S.id !== "natur" ? L.dir : [-8, 14, 9])); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, far: 60 }); sun.shadow.bias = -.001;
    cam.position.set(0, 3.1, 9); cam.rotation.x = -.2;
    const deep = new D3.Mesh(new D3.PlaneGeometry(400, 400), D3S && D3S.real ? stSea(L, 1) : new D3.MeshPhongMaterial({ color: lookMix(L.water, D3S && !D3S.leaf && D3S.id !== "pixel" ? "#000000" : "#123a6a", .2), shininess: 70 })); deep.rotation.x = -Math.PI / 2; deep.position.y = -.12; const water = d3Water(56, 40, L, 96); water.position.z = -8; scene.add(deep, water);
    const M = new D3Batch(); const C = D3S && new StCards(); if (D3S && D3S.ridge) scene.add(stRidge(0, 0, L, 76, 30)); else for (let i = 0; i < 17; i++) d3Peak(M, (i - 8) * 13 + lookRnd(i, 1) * 6, -96 - lookRnd(i, 2) * 14, 11 + lookRnd(i, 3) * 7, 11 + lookRnd(i, 4) * 15, i, lookMix("#7f98bd", L.fog, .3), lookMix("#ffffff", L.fog, .12)); for (let i = 0; i < 26; i++) M.add(d3Rock, lookMix("#4f9a50", L.fog, .2), (i - 13) * 6.5, -.6, -64 - lookRnd(i, 5) * 5, [0, i, 0], [6, 2 + lookRnd(i, 6) * 2, 5]);
    for (let i = 0; i < 80; i++) { const x = (i - 40) * 1.9 + lookRnd(i, 7), z = -55 + lookRnd(i, 8) * 2; if (Math.abs(x - 10) > 9 && !(D3S && (D3S.leaf || D3S.id === "duester"))) M.add(d3Rock, lookMix("#2f7a3f", L.fog, .1), x, 1, z, [i, 0, 0], [1.3, 1.5 + lookRnd(i, 9), 1.3], lookMix("#8fd05a", L.fog, .1)); }
    M.add(d3Box, lookMix("#8ab56a", L.fog, .15), 0, -.05, -59, [0, 0, 0], [180, .5, 11]); for (let i = 0; i < 8; i++) { const x = 4 + i * 1.75, z = -54.5 + lookRnd(i, 11); M.add(d3Box, "#fbeed3", x, .9, z, [0, 0, 0], [1.3, 1.5, 1.4]).add(d3Roof(1.6, .9, 1.7), LOOK_ROOFS[i % 4], x, 1.6, z); } M.add(d3Box, "#efe5d2", 11, 2.2, -55, [0, 0, 0], [1.1, 4.4, 1.1]).add(new D3.ConeGeometry(.9, 2.6, 8), "#5fa592", 11, 5.7, -55);
    const more = D3S && stBattle(scene, L, M, C); if (C && C.p.length) scene.add(C.mesh());
    scene.add(M.mesh(null, false));
    const B = new D3Batch(); [[-4.6, 1.2, .7], [-3.6, .1, .45], [4.4, 3, .55], [5.4, -1.5, .6], [-6, -4, .7]].forEach(([x, z, s], i) => { B.add(new D3.CylinderGeometry(s, s, .05, 20, 1, false, .3, 5.8), "#3f9a55", x, .06, z, [0, i, 0], [1, 1, 1], "#8fd05a"); if (i % 2 === 0) for (let k = 0; k < 12; k++) B.add(d3Ball, k < 7 ? "#ffc2da" : "#ffffff", x + Math.cos(k * .9) * (k < 7 ? .17 : .08), .16 + (k < 7 ? 0 : .06), z + Math.sin(k * .9) * (k < 7 ? .17 : .08), [0, -k * .9, k < 7 ? .5 : 1], [.13, .035, .06]); }); for (let i = 0; i < 9; i++) { const x = 5.3 + lookRnd(i, 1) * 1.6, z = 1.2 + lookRnd(i, 2) * 2, h = 1.6 + lookRnd(i, 3) * 1.1; B.add(d3Cyl, "#2f7a3f", x, h / 2, z, [0, 0, (lookRnd(i, 4) - .5) * .15], [.025, h, .025], "#a8d85a"); if (i % 2) B.add(d3Cyl, "#8a5232", x, h * .92, z, [0, 0, 0], [.065, .36, .065]); } scene.add(B.mesh());
    const ringG = new D3.RingGeometry(.94, 1, 40); let raf, W = 0, H = 0;
    const loop = now => {
      raf = requestAnimationFrame(loop); const t = clock(now).frame / 60; if (cv.clientWidth !== W || cv.clientHeight !== H) { W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }
      water.userData.tick(t); const c0 = cv.getBoundingClientRect(), live = new Set(), k = 2 * Math.tan(cam.fov * Math.PI / 360) / H;
      document.querySelectorAll("[data-l3]").forEach(el => {
        const o = el.closest(".amon-battle"); if (!o || el.dataset.l3s < 60) return; live.add(el); let m = mons.get(el);
        if (!m || m.key !== el.dataset.l3) { if (m) scene.remove(m.g); m = { key: el.dataset.l3, g: new D3.Group(), mon: d3Mon(el.dataset.l3), rings: [] }; m.g.add(m.mon); for (let i = 0; i < 3; i++) { const q = new D3.Mesh(ringG, new D3.MeshBasicMaterial({ color: "#fff", transparent: true, side: D3.DoubleSide, depthWrite: false })); q.rotation.x = -Math.PI / 2; m.g.add(q); m.rings.push(q); } const sh = new D3.Mesh(new D3.CircleGeometry(.5, 30), new D3.MeshBasicMaterial({ color: "#0a2850", transparent: true, opacity: .32, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.scale.set(1, .6, 1); m.g.add(sh); m.sh = sh; scene.add(m.g); mons.set(el, m); }
        const b = el.getBoundingClientRect(), D = el.dataset.l3f === "1" ? 6.5 : 9, x = b.left + b.width / 2 - c0.left, y = b.top + b.height / 2 - c0.top, s = b.width * k * D; cam.updateMatrixWorld(); const v = new D3.Vector3((x - W / 2) * k * D, (H / 2 - y) * k * D, -D).applyMatrix4(cam.matrixWorld); m.g.position.copy(v); m.g.scale.setScalar(s * .9); const f = el.dataset.l3f === "1"; m.mon.rotation.y = (f ? Math.PI + .45 : .45) + Math.sin(t * .8) * .08; m.mon.userData.tick(t); const hot = /brightness\(1\.7\)/.test(el.parentElement.style.filter); m.mon.visible = !hot || Math.floor(t * 20) % 2 === 0; const Y = -.5; m.sh.position.y = Y; m.rings.forEach((q, i) => { const u = (t * .4 + i / 3) % 1; q.position.y = Y + .005; q.scale.setScalar(.3 + u * .55); q.material.opacity = (1 - u) * .85; });
      });
      mons.forEach((m, el) => { if (!live.has(el)) { scene.remove(m.g); mons.delete(el); } }); more && more(t); stRender(r, scene, cam, 8);
    };
    raf = requestAnimationFrame(loop); return () => { cancelAnimationFrame(raf); d3Free(r); };
  }, []);
  return React.createElement("canvas", { ref, "data-welt": "", style: { position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none" } });
}
/* Kleine Bilder der Modelle für Anzeigen: einmal gerendert, dann als Bild */
const stTone = (r, s) => { if (!D3S || !D3S.lin) return; r.outputEncoding = D3.sRGBEncoding; r.toneMapping = D3.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; stEnv(r, s, d3Light()); };
const d3Shots = {};
function d3Shot(key) {
  const id = D3S ? D3S.id : ""; if (d3Shots[id + key]) return d3Shots[id + key];
  const cv = document.createElement("canvas"), r = new D3.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }), s = new D3.Scene(), c = new D3.PerspectiveCamera(24, 1.25, .1, 20); const px = D3S && D3S.id === "pixel"; r.setSize(px ? 60 : 700, px ? 48 : 560, false); stTone(r, s); c.position.set(0, .35, 3); c.lookAt(0, 0, 0); s.add(new D3.HemisphereLight("#e4f1ff", "#8a9a8a", .52)); const l = new D3.DirectionalLight("#fff1d0", .62); l.position.set(-3, 4, 4); s.add(l); 
  for (const k of ["karpfi", "hechtus", "eisvogi"]) { s.remove(...s.children.filter(o => o.type === "Group")); const q = d3MonLined(k); q.rotation.y = .45; s.add(q); r.render(s, c); d3Shots[id + k] = cv.toDataURL(); } d3Free(r); return d3Shots[id + key];
}
function Mon3DView({ monKey, size, still, flip }) {
  const ref = useRef(null);
  useEffect(() => { const cv = ref.current, r = d3Renderer(cv, true), s = new D3.Scene(), c = new D3.PerspectiveCamera(24, 1.25, .1, 20); const px = D3S && D3S.id === "pixel"; if (px) r.setPixelRatio(46 / size); r.setSize(size, size * .8, false); stTone(r, s); c.position.set(0, .4, 3); c.lookAt(0, 0, 0); s.add(new D3.HemisphereLight("#e4f1ff", "#8a9a8a", .52)); const l = new D3.DirectionalLight("#fff1d0", .62); l.position.set(-3, 4, 4); s.add(l); const m = d3MonLined(monKey); s.add(m); let raf, a = still ? (flip ? Math.PI + .45 : .45) : 0, dr = null; const f = n => { raf = requestAnimationFrame(f); if (dr === null && !still) a += .008; m.rotation.y = a + (still ? Math.sin(n / 1250) * .08 : 0); m.userData.tick(n / 1000); r.render(s, c); }; raf = requestAnimationFrame(f); if (!still) cv.onpointerdown = e => { dr = e.clientX; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (dr !== null) { a += (e.clientX - dr) * .012; dr = e.clientX; } }; cv.onpointerup = cv.onpointercancel = () => { dr = null; }; return () => { cancelAnimationFrame(raf); d3Free(r); }; }, []);
  return React.createElement("canvas", { ref, "data-welt": "", style: { width: size, height: size * .8, touchAction: "pan-y", cursor: still ? "inherit" : "grab", imageRendering: D3S && D3S.id === "pixel" ? "pixelated" : "auto" } });
}
