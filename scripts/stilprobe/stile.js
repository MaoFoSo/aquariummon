/* ═══ STILPROBEN AUF DER 3D-WELT: Natur, Düster, Noir, Comic, Foto, Pixel+3D, Schwäbisch ═══
   D3S ist der gewählte Stil: Licht, Bauteile und eine Bildbearbeitung (post) über dem fertigen Bild. */
let D3S = null;
const stLum = c => { const [r, g, b] = lookRgb(c); return (r * .3 + g * .59 + b * .11) / 255; };
const stGrey = v => { const k = Math.max(0, Math.min(255, Math.round(v * 255))).toString(16).padStart(2, "0"); return "#" + k + k + k; };
const stSat = (c, k) => lookMix(stGrey(stLum(c)), c, k);
const ST_NOISE = `float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm3(vec3 p){return n3(p)*.5+n3(p*2.03)*.27+n3(p*4.1)*.15+n3(p*8.3)*.08;}`;
/* ── Bildbearbeitung über dem fertigen Bild ── */
const ST_POST = {
  natur: `vec2 q=px*1.7;vec3 m[4];float s[4];
    for(int k=0;k<4;k++){vec3 a=vec3(0.),b=vec3(0.);vec2 d=vec2(k==0||k==2?-1.:1.,k<2?-1.:1.);for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec3 x=T(uv+d*vec2(float(i),float(j))*q);a+=x;b+=x*x;}a/=9.;b=abs(b/9.-a*a);m[k]=a;s[k]=b.r+b.g+b.b;}
    c=m[0];float lo=s[0];for(int k=1;k<4;k++)if(s[k]<lo){lo=s[k];c=m[k];}
    float g=n3(vec3(uv/px*.55,1.))*.5+n3(vec3(uv/px*.16,4.))*.5;c*=.93+g*.14;c=mix(vec3(L(c)),c,1.06);c=mix(c,c*vec3(1.04,1.02,.9)+vec3(.025,.02,0.),.8);
    vec2 e=abs(uv-.5)*2.;float w=smoothstep(.86,1.02,max(e.x,e.y)+(n3(vec3(uv*22.,2.))-.5)*.13);c=mix(c,vec3(.96,.93,.84),w*.85);`,
  duester: `c=T(uv);float l=L(c),warm=smoothstep(.06,.3,c.r-c.b);c=mix(mix(vec3(l),c,.45),c,warm);c=mix(c*vec3(.72,.86,1.02),c,warm);c=pow(max(c,0.),vec3(1.18));
    vec2 e=uv-.5;c*=1.-smoothstep(.18,.78,length(e*vec2(.95,1.1)))*.82;c+=(h3(vec3(gl_FragCoord.xy,time))-.5)*.045;`,
  noir: `c=T(uv);float l=L(c),red=smoothstep(.16,.34,c.r-max(c.g,c.b)*1.25);l=smoothstep(.1,.82,l);l=mix(l,l*l*(3.-2.*l),.7);
    vec3 b=vec3(l)*vec3(.97,.99,1.03);c=mix(b,vec3(.86,.05,.09)*(.55+l*.9),red);vec2 e=uv-.5;c*=1.-smoothstep(.25,.8,length(e))*.75;c+=(h3(vec3(gl_FragCoord.xy,time))-.5)*.09;`,
  comic: `vec2 o=px*1.25;float z=Z(uv),za=Z(uv+vec2(o.x,0.)),zb=Z(uv-vec2(o.x,0.)),zc=Z(uv+vec2(0.,o.y)),zd=Z(uv-vec2(0.,o.y));
    float e=abs(za+zb-2.*z)+abs(zc+zd-2.*z);e=smoothstep(.012,.03,e/z);
    float a=L(T(uv+o))-L(T(uv-o)),b=L(T(uv+vec2(o.x,-o.y)))-L(T(uv+vec2(-o.x,o.y)));float f=1.-smoothstep(18.,60.,z);e=max(e,smoothstep(.2,.36,length(vec2(a,b)))*(.35+.65*f));
    float l=L(T(uv));vec2 p=uv/px;float A=.7854;vec2 r=mat2(cos(A),-sin(A),sin(A),cos(A))*p/5.2;float dot_=length(fract(r)-.5);
    float rad=sqrt(clamp((.66-l)/.42,0.,1.))*.62;float v=l>.66?1.:smoothstep(rad-.09,rad+.09,dot_);if(l<.25)v=min(v,step(.42,fract((p.x+p.y)/6.)));if(l<.07)v=0.;c=vec3(mix(v,0.,e));c=mix(vec3(.05,.05,.07),vec3(.985,.98,.96),c);`,
  foto: `float z=Z(uv),bl=clamp(abs(1./focus-1./z)*focus*1.1-.12,0.,1.)*2.6;c=T(uv);float n=1.;for(int i=0;i<10;i++){float a=float(i)*2.4,r=sqrt(float(i)+.5)*.33;vec2 u=uv+vec2(cos(a),sin(a))*r*bl*px;c+=T(u);n+=1.;}c/=n;
    vec3 h=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.785;h+=max(T(uv+vec2(cos(a),sin(a))*px*9.)-1.1,0.);}c+=min(h/8.,vec3(1.))*.35;
    c*=.82;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(1./2.2));c=mix(vec3(L(c)),c,1.05);c=mix(c,c*c*(3.-2.*c),.22);vec2 e=uv-.5;c*=1.-dot(e,e)*.5;c+=(h3(vec3(gl_FragCoord.xy,time))-.5)*.022;`,
  pixel: `vec2 g=px*3.;vec2 u=(floor(uv/g)+.5)*g;float z=Z(u),bl=smoothstep(.12,.75,abs(z-focus)/focus);bl=max(bl,smoothstep(.62,1.,abs(uv.y-.47)*2.)*.8);
    vec3 s=T(u);c=vec3(0.);for(int i=0;i<16;i++){float a=float(i)*2.4,r=sqrt(float(i)+.5)*1.05;c+=T(uv+vec2(cos(a),sin(a))*r*bl*px);}c=mix(s,c/16.,smoothstep(.08,.3,bl));
    vec3 h=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*2.4,r=2.+float(i)*1.6;h+=max(T(uv+vec2(cos(a),sin(a))*r*px)-.72,0.);}c+=h/12.*.7;c=mix(vec3(L(c)),c,1.22);c=mix(c,c*c*(3.-2.*c),.3);vec2 e=uv-.5;c*=1.-smoothstep(.3,.85,length(e))*.5;`,
  schwab: `c=T(uv);c=mix(vec3(L(c)),c,1.16);c=mix(c,c*vec3(1.07,1.0,.86)+vec3(.02,.01,0.),.8);vec2 e=uv-.5;c*=1.-smoothstep(.35,.9,length(e))*.32;`
};
function stPostMat(body, flat) {
  return new D3.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, d: { value: null }, px: { value: new D3.Vector2() }, nf: { value: new D3.Vector2(.1, 400) }, focus: { value: 7 }, time: { value: 0 }, hero: { value: new D3.Vector2() } }, vertexShader: "varying vec2 uv_;void main(){uv_=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 uv_;uniform sampler2D t,d;uniform vec2 px,nf,hero;uniform float focus,time;${ST_NOISE}\nvec3 T(vec2 u){return texture2D(t,clamp(u,.001,.999)).rgb;}float L(vec3 c){return dot(c,vec3(.3,.59,.11));}float Z(vec2 u){return ${flat ? "10." : "nf.x*nf.y/(nf.y-(nf.y-nf.x)*texture2D(d,clamp(u,.001,.999)).x)"};}
    void main(){vec2 uv=uv_;vec3 c;${body}gl_FragColor=vec4(c,1.);}` });
}
function stRender(r, scene, cam, focus) {
  if (!D3S) return r.render(scene, cam);
  const v = r.getDrawingBufferSize(new D3.Vector2()); let P = r.stPost;
  if (!P || P.id !== D3S.id) {
    const m = stPostMat(ST_POST[D3S.post]); m.uniforms.nf.value.set(cam.near, cam.far);
    P = r.stPost = { id: D3S.id, m, scene: new D3.Scene(), cam: new D3.Camera(), w: 0 }; const q = new D3.Mesh(new D3.PlaneGeometry(2, 2), m); q.frustumCulled = false; P.scene.add(q);
  }
  // Kanten glätten: größer rechnen als anzeigen, aber höchstens gut zwei Millionen Bildpunkte
  const k = Math.min(r.getPixelRatio() > 1.4 ? 1 : 1.5, Math.sqrt(2.2e6 / (v.x * v.y))), w = Math.round(v.x * k), h = Math.round(v.y * k);
  if (P.w !== w || P.h !== h) { P.rt && P.rt.dispose(); P.w = w; P.h = h; P.rt = new D3.WebGLRenderTarget(w, h, { type: D3S.lin ? D3.HalfFloatType : D3.UnsignedByteType }); P.rt.depthTexture = new D3.DepthTexture(w, h, D3.UnsignedIntType); P.m.uniforms.t.value = P.rt.texture; P.m.uniforms.d.value = P.rt.depthTexture; }
  const U = P.m.uniforms; U.px.value.set(r.getPixelRatio() / v.x, r.getPixelRatio() / v.y); U.focus.value = focus; U.time.value = Math.floor(performance.now() / 50) % 97;
  r.setRenderTarget(P.rt); r.render(scene, cam); r.setRenderTarget(null); r.render(P.scene, P.cam);
}
/* ── Himmel mit gerechneten Wolken ── */
function stDome(L) {
  const C = c => { const k = new D3.Color(c); return { value: D3S.lin ? k.convertSRGBToLinear() : k }; };
  return new D3.ShaderMaterial({ side: D3.BackSide, depthWrite: false, fog: false, uniforms: { a: C(L.sky[0]), b: C(L.sky[1]), h: C(L.sky[2]), s: C(L.sun), cl: C(L.cloud || "#ffffff"), sd: { value: new D3.Vector3(...L.dir).normalize() }, cov: { value: L.cover === undefined ? .5 : L.cover }, hot: { value: D3S.lin && L.glow < 1 ? 9 : 1 } },
    vertexShader: "varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec3 v;uniform vec3 a,b,h,s,cl,sd;uniform float cov,hot;${ST_NOISE}
    void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(h,b,smoothstep(0.,.16,y));c=mix(c,a,smoothstep(.1,.65,y));float k=max(dot(d,sd),0.);c+=s*(pow(k,500.)*hot+pow(k,24.)*.22);
    vec2 p=d.xz/(d.y+.16)*1.5;float f=fbm3(vec3(p,3.)),g=fbm3(vec3(p+sd.xz*.22,3.));float m=smoothstep(1.-cov-.08,1.-cov+.2,f+.12)*smoothstep(.01,.13,d.y);c=mix(c,mix(cl,cl*.6+b*.1,smoothstep(-.06,.12,g-f+.03)*.8+.1)*(1.+pow(k,8.)*.35),m*.92);gl_FragColor=vec4(c,1.);}` });
}
/* Spiegelungen und Umgebungslicht aus dem Himmel */
function stEnv(r, scene, L) {
  if (!D3S || !D3S.lin) return; const c = document.createElement("canvas"); c.width = 256; c.height = 128; const x = c.getContext("2d");
  x.fillStyle = lookGrad(x, 0, 0, 0, 64, L.sky[0], L.sky[1], L.sky[2]); x.fillRect(0, 0, 256, 64); x.fillStyle = lookGrad(x, 0, 64, 0, 128, lookMix(L.fog, "#4a4a38", .5), "#3a3a2e"); x.fillRect(0, 64, 256, 64);
  for (let i = 0; i < 26; i++) lookGlow(x, lookRnd(i, 1) * 256, 14 + lookRnd(i, 2) * 40, 8 + lookRnd(i, 3) * 14, "255,255,255", .5 * (L.glow < 1 ? 1 : .15));
  const t = new D3.CanvasTexture(c); t.mapping = D3.EquirectangularReflectionMapping; t.encoding = D3.sRGBEncoding; const g = new D3.PMREMGenerator(r); scene.environment = g.fromEquirectangular(t).texture; g.dispose(); t.dispose();
}
/* ── Material: raue Oberflächen, Durchsicht zur Figur ── */
function stPatch(m, o) {
  const key = JSON.stringify(o); m.customProgramCacheKey = () => key;
  m.onBeforeCompile = s => {
    s.uniforms.hero = d3See; s.uniforms.tm = stTime;
    s.vertexShader = "varying vec3 vWp;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;");
    let f = "varying vec3 vWp;uniform vec3 hero;uniform float tm;\n" + ST_NOISE + "\n" + s.fragmentShader;
    if (o.through) f = f.replace("void main() {", "void main() {\nvec3 ca=hero-cameraPosition,cw=vWp-cameraPosition;float ct=dot(cw,ca)/dot(ca,ca);if(ct<.93&&vWp.y>.3){float cd=length(cw-ca*ct)/(.55+ct*1.1);if(cd<1.&&(cd<.8||mod(gl_FragCoord.x+gl_FragCoord.y,4.)<2.))discard;}");
    if (o.card) f = f.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal=normalize(vNormal);geometryNormal=normal;");
    if (o.rough) f = f.replace("#include <color_fragment>", "#include <color_fragment>\nfloat fb=fbm3(vWp*vec3(5.,9.,5.)),fl=fbm3(vWp*1.1);diffuseColor.rgb*=.62+fb*.5+fl*.28;")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n{vec3 q=vWp*${o.fine ? "46." : "22."};float n0=n3(q);vec3 gn=vec3(n3(q+vec3(.35,0,0))-n0,n3(q+vec3(0,.35,0))-n0,n3(q+vec3(0,0,.35))-n0);normal=normalize(normal-(viewMatrix*vec4(gn,0.)).xyz*.55*(1.-smoothstep(8.,30.,length(vWp-cameraPosition))));}`);
    if (o.water) f = f.replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n{vec2 w=vWp.xz;float D=length(vWp-cameraPosition);vec3 a=vec3(w*2.1+tm*.35,tm*.3),b=vec3(w*5.3-tm*.5,tm*.4);float e=.25;vec2 g=vec2(n3(a+vec3(e,0,0))-n3(a),n3(a+vec3(0,e,0))-n3(a))*.7+vec2(n3(b+vec3(e,0,0))-n3(b),n3(b+vec3(0,e,0))-n3(b))*.45;normal=normalize(normal-(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz*(1./(1.+D*.035)));}");
    s.fragmentShader = f;
  };
  return m;
}
const stTime = { value: 0 };
function stStd(o) { const { gradientMap, map, color, ...q } = o, m = new D3.MeshStandardMaterial({ roughness: .82, metalness: 0, envMapIntensity: .22, ...q }); if (color) m.color.set(color).convertSRGBToLinear(); if (map) { m.map = map; map.encoding = D3.sRGBEncoding; } return o.plain ? m : stPatch(m, { rough: 1 }); }
/* ── Laub und Gras aus kleinen Bildkarten ── */
let stLeafT;
function stLeafTex() {
  if (stLeafT) return stLeafT; const c = document.createElement("canvas"); c.width = 512; c.height = 256; const x = c.getContext("2d");
  for (let i = 0; i < 46; i++) { const a = lookRnd(i, 1) * 6.28, r = Math.sqrt(lookRnd(i, 2)) * 92, v = Math.round(150 + lookRnd(i, 3) * 105); x.save(); x.translate(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); x.rotate(a + (lookRnd(i, 4) - .5) * 2); x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.moveTo(-26, 0); x.quadraticCurveTo(0, -15, 27, 0); x.quadraticCurveTo(0, 15, -26, 0); x.fill(); x.strokeStyle = `rgba(90,90,90,.5)`; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-22, 0); x.lineTo(23, 0); x.stroke(); x.restore(); }
  for (let i = 0; i < 34; i++) { const b = 276 + lookRnd(i, 5) * 216, h = 90 + lookRnd(i, 6) * 150, l = (lookRnd(i, 7) - .5) * 70, v = Math.round(130 + lookRnd(i, 8) * 120); x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.moveTo(b - 6, 256); x.quadraticCurveTo(b - 3 + l * .2, 256 - h * .6, b + l, 256 - h); x.quadraticCurveTo(b + 6 + l * .2, 256 - h * .6, b + 7, 256); x.fill(); }
  stLeafT = new D3.CanvasTexture(c); return stLeafT;
}
class StCards {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; }
  quad(x, y, z, w, h, yaw, tilt, nor, col, grass) {
    const c = Math.cos(yaw), s = Math.sin(yaw), X = [c, 0, s], Y = [-s * Math.sin(tilt), Math.cos(tilt), c * Math.sin(tilt)], k = new D3.Color(D3S.tone ? D3S.tone(col) : col); if (D3S.lin) k.convertSRGBToLinear();
    const V = (a, b) => [0, 1, 2].map(i => [x, y, z][i] + X[i] * a * w / 2 + Y[i] * b * h / 2), q = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
    for (const [a, b] of q) { this.p.push(...V(a, b)); this.n.push(...nor); this.c.push(k.r, k.g, k.b); this.u.push((grass ? .5 : 0) + (a + 1) / 4, (b + 1) / 2); }
  }
  crown(x, y, z, rx, ry, n, s, dark, light, seed) { for (let i = 0; i < n; i++) { const a = i * 2.4 + seed, v = 1 - (i + .5) / n * 1.75, r = Math.sqrt(Math.max(0, 1 - v * v)), q = .72 + lookRnd(i, seed, 1) * .3, d = [Math.cos(a) * r, v, Math.sin(a) * r]; const l = Math.max(0, Math.min(1, v * .45 + .45 + (lookRnd(i, seed, 2) - .5) * .5)); this.quad(x + d[0] * rx * q, y + d[1] * ry * q, z + d[2] * rx * q, s, s, a + 1.57 + (lookRnd(i, seed, 3) - .5), (lookRnd(i, seed, 4) - .5) * 1.4, [d[0], d[1] * .8 + .35, d[2]], lookMix(dark, light, l)); } }
  tuft(x, z, h, col, y = 0) { for (const k of [0, 1.05, 2.1]) this.quad(x, y + h / 2, z, h * 1.1, h, k + x * 9, 0, [0, 1, 0], col, true); }
  mesh(through) {
    const g = new D3.BufferGeometry(); for (const [n, a, k] of [["position", this.p, 3], ["normal", this.n, 3], ["uv", this.u, 2], ["color", this.c, 3]]) g.setAttribute(n, new D3.Float32BufferAttribute(a, k));
    const o = { map: stLeafTex(), alphaTest: .4, vertexColors: true, side: D3.DoubleSide }, m = D3S.lin ? new D3.MeshStandardMaterial({ ...o, roughness: .85, envMapIntensity: .16 }) : new D3.MeshToonMaterial({ gradientMap: d3Ramp(), ...o });
    stPatch(m, { card: 1, through: through ? 1 : 0, lin: D3S.lin ? 1 : 0 }); const q = new D3.Mesh(g, m); q.castShadow = q.receiveShadow = true; q.customDepthMaterial = new D3.MeshDepthMaterial({ depthPacking: D3.RGBADepthPacking, map: o.map, alphaTest: .4 }); return q;
  }
}
/* Gebirge als zusammenhängendes Gelände statt einzelner Zacken */
function stRidge(cx, cz, L, R0 = 84, H = 34) {
  const A = 220, B = 16, p = [], ix = [], n2 = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, f = t => t * t * (3 - 2 * t), m = (a, b, t) => a + (b - a) * f(t); return m(m(lookRnd(i, j, 5), lookRnd(i + 1, j, 5), u), m(lookRnd(i, j + 1, 5), lookRnd(i + 1, j + 1, 5), u), v); };
  for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const a = i / A * Math.PI * 2, r = R0 + j * 4.2, x = Math.cos(a) * r, z = Math.sin(a) * r; let h = 0, k = 1, q = .045; for (let o = 0; o < 5; o++) { h += (1 - Math.abs(n2(x * q + 90, z * q + 90) * 2 - 1)) * k; k *= .5; q *= 2.05; } p.push(cx + x, -1 + Math.pow(h / 1.94, 2.1) * H * Math.pow(Math.min(1, j / 9), 1.15) + j * .12, cz + z); }
  for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i, b = a + A + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new D3.BufferGeometry(); g.setAttribute("position", new D3.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const N = g.attributes.normal.array, c = [], w = D3S.tone || (v => v);
  const cols = ["#4d7a44", "#7a7f86", "#f4f7fb"].map(k => { const q = new D3.Color(w(k)); return D3S.lin ? q.convertSRGBToLinear() : q; }), fc = new D3.Color(L.fog); if (D3S.lin) fc.convertSRGBToLinear();
  for (let i = 0; i < p.length; i += 3) { const y = p[i + 1] / H, up = Math.abs(N[i + 1]), k = cols[0].clone().lerp(cols[1], Math.min(1, Math.max(0, (y - .16) * 7))); if (y > .4) k.lerp(cols[2], Math.min(1, (y - .4) * 8) * Math.min(1, up * 1.5)); k.lerp(fc, .16); c.push(k.r, k.g, k.b); }
  g.setAttribute("color", new D3.Float32BufferAttribute(c, 3)); return new D3.Mesh(g, D3S.lin ? new D3.MeshStandardMaterial({ vertexColors: true, roughness: 1, envMapIntensity: .12, side: D3.DoubleSide }) : new D3.MeshLambertMaterial({ vertexColors: true, side: D3.DoubleSide }));
}
/* ── Bauteile ── */
const ST_GREEN = { natur: ["#2f5a2c", "#8fb84c"], foto: ["#23401a", "#7f9a45"], schwab: ["#2f6a2c", "#a6d050"] };
function stTree(S, C, x, z, r, k, near) {
  if (D3S.id === "duester") { S.add(new D3.CylinderGeometry(r * .07, r * .2, r * 2.2, 7), "#3a2f3f", x, r * 1.1, z, [(lookRnd(k, 1) - .5) * .16, 0, (lookRnd(k, 2) - .5) * .16]); for (let i = 0; i < 7; i++) { const a = i * 2.4 + k, h = r * (1.1 + i * .17), l = r * (1.15 - i * .09); S.add(new D3.CylinderGeometry(.006, r * .06, l, 5), "#3a2f3f", x + Math.cos(a) * l * .36, h + l * .3, z + Math.sin(a) * l * .36, [Math.sin(a) * .85, 0, -Math.cos(a) * .85]); } return; }
  const g = ST_GREEN[D3S.id], t = D3S.id === "natur" && k % 4 === 0; S.add(new D3.CylinderGeometry(r * .1, r * .19, r * 1.9, 8), t ? "#e9e4d8" : "#6d4c33", x, r * .85, z); for (let i = 0; i < 3; i++) { const a = i * 2.1 + k; S.add(new D3.CylinderGeometry(r * .035, r * .075, r * .95, 6), t ? "#e9e4d8" : "#6d4c33", x + Math.cos(a) * r * .28, r * 1.45, z + Math.sin(a) * r * .28, [Math.sin(a) * .7, 0, -Math.cos(a) * .7]); }
  const h = lookMix(g[0], ["#5a6a20", "#1f5a3a", "#6a5a1a"][k % 3], .28), l = lookMix(g[1], ["#d9d060", "#7fb866", "#c9a84a"][k % 3], .3); C.crown(x, r * 1.85, z, r * .86, r * .92, near ? 85 : 34, r * (near ? .6 : .85), h, l, k);
  if (D3S.id === "schwab" && near) for (let i = 0; i < 12; i++) { const a = i * 2.4 + k, y = .9 - i * .14, q = Math.sqrt(1 - Math.min(.95, y * y)); S.add(d3Rock, i % 3 ? "#d8342c" : "#e8b832", x + Math.cos(a) * r * .86 * q, r * (1.8 + y * .85), z + Math.sin(a) * r * .86 * q, [0, 0, 0], [.062, .058, .062]); }
}
/* Haus-Extras: Fachwerk, Efeu, zugenagelte Fenster */
function stHouse(S, C, x, z, w, d, h, f, kind, seed) {
  if (D3S.id === "schwab") {
    const b = "#6b3a22", bar = (c, X, Y, Z, a, l, side) => S.add(d3Box, c, X, Y, Z, side ? [a, 0, 0] : [0, 0, a], side ? [.05, l, .07] : [.07, l, .05]);
    for (const Y of [.24, .5, .96, 1.2]) for (const Z of [f + .005, z + .08]) S.add(d3Box, b, x + w / 2, Y, Z, [0, 0, 0], [w - .1, .06, .05]);
    for (let i = 0; i <= w; i++) bar(b, x + Math.max(.09, Math.min(w - .09, i)), .72, f + .006, 0, 1); for (let i = 0; i < w; i++) for (const s of [-1, 1]) bar(b, x + i + .5 + s * .42, 1.08, f + .004, s * .5, .26);
    for (const X of [x + .055, x + w - .055]) { for (const Y of [.24, .96, 1.2]) S.add(d3Box, b, X, Y, z + d / 2, [0, 0, 0], [.05, .06, d - .2]); for (const q of [.06, .5, .94]) bar(b, X, .72, z + .08 + (d - .16) * q, 0, 1, true); for (const s of [-1, 1]) bar(b, X, .6, z + d / 2 + s * .42, s * .55, .82, true); }
    if (kind) { const px = x + w - .1, pz = f + .3; S.add(d3Box, "#33302e", px, 1.12, f + .2, [0, 0, 0], [.03, .03, .5]); for (const s of [-1, 1]) S.add(new D3.TorusGeometry(.085, .03, 7, 14, 4.4), "#b8692c", px, .92, pz + s * .075, [0, Math.PI / 2, s * .5]); S.add(new D3.TorusGeometry(.1, .03, 7, 14, 3), "#b8692c", px, .89, pz, [Math.PI, Math.PI / 2, 0]); }
  }
  if (D3S.id === "natur") { for (let i = 0; i < w * 52; i++) { const u = lookRnd(i, seed), e = lookRnd(i, seed, 1), top = .5 + lookRnd(Math.floor(u * w * 5), seed) * .95; const X = x + .06 + u * (w - .12); if (Math.abs((u * w % 1) - .5) < .4 && e < .75 && lookRnd(i, seed, 5) > .18) continue; C.quad(X, .1 + e * top, f + .04, .22, .22, (lookRnd(i, 3) - .5) * .9, (lookRnd(i, 4) - .5), [0, .3, 1], lookMix("#2f5a2c", "#9cc054", lookRnd(i, 6))); } for (const X of [x + .02, x + w - .02]) for (let i = 0; i < 55; i++) { const u = lookRnd(i, seed, 7), top = .5 + lookRnd(Math.floor(u * 9), seed, 8) * .9; C.quad(X, .1 + lookRnd(i, seed, 9) * top, z + .1 + u * (d - .2), .24, .24, Math.PI / 2 + (lookRnd(i, 3) - .5) * .9, 0, [X < x + 1 ? -1 : 1, .3, 0], lookMix("#2f5a2c", "#9cc054", lookRnd(i, 6))); } for (let i = 0; i < w * 9; i++) { const u = lookRnd(i, seed, 11), e = lookRnd(i, seed, 12) * .7; C.quad(x + .3 + u * (w - .6), h + .1 + e, f + .02 - e * (d * .5), .34, .3, 0, -.9, [0, .8, .6], lookMix("#5a7a35", "#b7c060", lookRnd(i, 13))); } }
  if (D3S.id === "duester") for (let i = 0; i < w; i++) if (!kind && (i + seed) % 2) for (const a of [-.3, .25]) S.add(d3Box, "#4a3a36", x + i + .73, .72, f + .09, [0, 0, a], [.4, .07, .03]);
}
/* Stadt-Extras. Rückgabe: Bewegung je Bild */
function stCity(scene, L, S, C, lamps, map) {
  const id = D3S.id, tick = [], R = (i, k) => lookRnd(i, k, 77);
  const land = (x, y) => { const t = map[Math.floor(y)] && map[Math.floor(y)][Math.floor(x)]; return t; };
  if (id === "natur" || id === "foto" || id === "schwab") {
    for (let i = 0; i < 2600; i++) { const x = -5 + R(i, 1) * (KW + 6), z = -4 + R(i, 2) * (KH + 8), t = land(x, z), out = x < 0 || z < 0 || x >= KW || z >= KH; if (t !== T_GRASS && t !== T_TREE && !out) continue; if (out && x > 13) continue; C.tuft(x, z, .13 + R(i, 3) * (id === "natur" ? .26 : .15), lookMix(id === "foto" ? "#3f5a22" : "#4a8a35", id === "foto" ? "#93a64f" : "#b9d860", R(i, 4))); }
  }
  if (id === "natur") {
    for (let i = 0; i < 260; i++) { const x = R(i, 11) * KW, z = R(i, 12) * KH, t = land(x, z); if (t !== T_GRASS && t !== T_TREE) continue; S.add(d3Cyl, "#4f8a3a", x, .1, z, [0, 0, 0], [.008, .2, .008]).add(d3Bit, ["#e8503a", "#f4d24a", "#9a7be0", "#ffffff", "#5f8fe0"][i % 5], x, .21, z, [i, 0, 0], [.05, .03, .05]); }
    for (let i = 0; i < 16; i++) { const x = 1 + R(i, 21) * (KW - 5), z = 1 + R(i, 22) * (KH - 2), t = land(x, z); if (t !== T_GRASS && t !== T_TREE) continue; S.add(d3Cyl, "#f3ead6", x, .07, z, [0, 0, 0], [.03, .14, .03]).add(new D3.SphereGeometry(.09, 10, 6, 0, 7, 0, 1.6), "#c8402c", x, .12, z); }
    const g = d3Flat([[0, 0], [.06, .1, .13, .07], [.12, 0, .07, -.02], [.1, -.09, .04, -.08], [0, -.04, 0, 0]], .004); for (let i = 0; i < 14; i++) { const b = new D3.Group(), m = new D3.MeshBasicMaterial({ color: ["#ff9a3c", "#6fa8f0", "#fff2a0", "#f07ab0"][i % 4], side: D3.DoubleSide }), a = new D3.Mesh(g, m), c = new D3.Mesh(g, m); c.scale.x = -1; b.add(a, c); scene.add(b); tick.push(t => { const q = t * .35 + i * 1.7, X = 2 + R(i, 31) * (KW - 5) + Math.sin(q) * 1.6, Z = 2 + R(i, 32) * (KH - 3) + Math.cos(q * 1.3) * 1.2; b.position.set(X, .7 + Math.sin(t * 1.9 + i) * .28, Z); b.rotation.set(-1.1, -q, 0); a.rotation.y = -Math.abs(Math.sin(t * 11 + i)) * 1.1; c.rotation.y = -a.rotation.y; }); }
  }
  if (id === "duester") {
    for (let i = 0; i < 26; i++) { const x = i % 2 ? R(i, 1) * KW : (R(i, 1) < .5 ? .5 : KW - 6 + R(i, 4)), z = i % 2 ? (R(i, 2) < .5 ? .6 : KH - .7) : R(i, 2) * KH; if (land(x, z) !== T_TREE) continue; const e = new D3.Group(); for (const s of [-1, 1]) { const m = new D3.Mesh(d3Bit, new D3.MeshBasicMaterial({ color: i % 3 ? "#ffcf3a" : "#ff4a2a", fog: false })); m.scale.set(.05, .028, .03); m.position.x = s * .085; m.rotation.z = s * .35; e.add(m); } e.position.set(x, .55 + R(i, 5) * .5, z + (z < 3 ? .5 : -.5)); scene.add(e); tick.push(t => { e.visible = Math.sin(t * .7 + i * 2) > -.75; e.lookAt(d3See.value.x, .7, d3See.value.z + .01); }); }
    for (let i = 0; i < 24; i++) { const s = d3Glow(5 + R(i, 1) * 4, L.fog, .16); s.material = s.material.clone(); s.material.blending = D3.NormalBlending; s.scale.y *= .32; scene.add(s); tick.push(t => s.position.set((R(i, 2) * 24 + t * (.12 + R(i, 3) * .2)) % 24 - 3, .35 + R(i, 4) * .5, R(i, 5) * KH)); }
    const g = d3Flat([[0, 0], [.1, .12, .3, .1], [.16, .02, .06, -.05], [0, 0]], .01); for (let i = 0; i < 7; i++) { const b = new D3.Group(), m = new D3.MeshBasicMaterial({ color: "#0b0912", side: D3.DoubleSide }), a = new D3.Mesh(g, m), c = new D3.Mesh(g, m); c.scale.x = -1; b.add(a, c); scene.add(b); tick.push(t => { const q = t * .4 + i * .9; b.position.set(3.5 + Math.cos(q) * (2 + i * .3), 5 + i * .2 + Math.sin(t + i) * .2, 3 + Math.sin(q) * 2); b.rotation.set(-1.3, 0, -q); a.rotation.y = Math.sin(t * 9 + i) * .7; c.rotation.y = -a.rotation.y; }); }
  }
  if (id === "noir" && L.glow) for (const [x, y, z, , k] of lamps) { if (k < 1) continue; const c = new D3.Mesh(new D3.ConeGeometry(1.15, 1.5, 24, 1, true), new D3.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: .13, blending: D3.AdditiveBlending, depthWrite: false, side: D3.DoubleSide })); c.position.set(x, .72, z); scene.add(c); }
  if (id === "schwab") {
    // Reben und Obst im Umland, Wimpel über dem Platz, Luftschiff
    for (let r = 0; r < 13; r++) for (let i = 0; i < 30; i++) { const x = -7 - r * 1.5, z = -9 + i * 1.05, y = .15 + r * .42; if (i % 3 === 0) S.add(d3Cyl, "#8a6a48", x, y + .35, z, [0, 0, 0], [.03, .8, .03]); C.quad(x, y + .45, z, 1.15, .8, Math.PI / 2, 0, [.5, .8, .2], lookMix("#3f7a2c", "#b5cf4a", R(r * 40 + i, 1))); C.quad(x, y + .4, z, .8, .75, .4 + R(i, 3), 0, [.3, .9, .2], lookMix("#3f7a2c", "#a5c74a", R(r * 40 + i, 2))); }
    const hill = new D3Batch(); hill.add(d3Box, "#8aa84c", -16.5, .55, 6, [0, 0, -.272], [22, 4.4, 34]); const hm = hill.mesh(); hm.position.y = .1; scene.add(hm);
    const ls = lamps.filter(l => l[4] === 1); for (let a = 0; a < ls.length; a++) for (let b = a + 1; b < ls.length; b++) { const A = ls[a], B = ls[b], D = Math.hypot(A[0] - B[0], A[2] - B[2]); if (D > 11) continue; const n = Math.round(D * 2.6); for (let i = 1; i < n; i++) { const t = i / n, s = Math.sin(t * Math.PI) * .42, X = A[0] + (B[0] - A[0]) * t, Z = A[2] + (B[2] - A[2]) * t, yw = -Math.atan2(B[2] - A[2], B[0] - A[0]); S.add(new D3.CylinderGeometry(.13, .001, .24, 3, 1), ["#d8342c", "#fff6e0", "#e8b832", "#2f6ab0"][i % 4], X, 1.78 - s, Z, [0, yw, 0], [1, 1, .16]).add(d3Box, "#5a4a3a", X, 1.91 - s, Z, [0, yw, 0], [D / n, .014, .014]); } }
    const z = stAirship(); scene.add(z); tick.push(t => { z.position.set(15 + Math.sin(t * .05) * 12, 11.5 + Math.sin(t * .3) * .3, -17); });
  }
  return t => { stTime.value = t; tick.forEach(f => f(t)); };
}
function stAirship() { const b = new D3Batch(true); b.add(d3Ball, "#c9d0d6", 0, 0, 0, [0, 0, 0], [4.6, 1.05, 1.05], "#ffffff").add(d3Box, "#d8342c", 0, 0, 0, [0, 0, 0], [6.6, .13, 1.9]).add(d3Box, "#8a5a3a", -.6, -1.15, 0, [0, 0, 0], [1.5, .34, .5]); for (const a of [0, 1.571]) b.add(d3Box, "#d8342c", 3.9, 0, 0, [a, 0, 0], [1, 2.1, .09]); return b.mesh(); }
/* Kampf-Extras */
function stBattle(scene, L, M, C) {
  const id = D3S.id, tick = [], R = (i, k) => lookRnd(i, k, 55), cl = ST_GREEN[id];
  if (cl) for (let i = 0; i < 95; i++) { const x = (i - 47) * 1.7 + R(i, 1), z = -54 + R(i, 2) * 3; if (Math.abs(x - 10) < 8) continue; const r = 1.3 + R(i, 3) * 1.1; C.crown(x, r * .95 + .4, z, r * 1.05, r, 40, r * .85, cl[0], lookMix(cl[1], "#c9b84a", R(i, 4) * .35), i); }
  if (cl) for (let i = 0; i < 46; i++) C.tuft(5 + R(i, 5) * 2.4, .6 + R(i, 6) * 2.8, .8 + R(i, 7) * 1, lookMix("#4a7a30", "#b9c860", R(i, 8)), -.1);
  if (id === "schwab") { for (let r = 0; r < 9; r++) for (let i = 0; i < 44; i++) { const x = -52 + i * 1.35; C.quad(x, 2.6 + r * .95, -60 - r * 2.2, 1.6, 1.15, 0, 0, [0, .8, .5], lookMix("#3f7a2c", "#b5cf4a", R(r * 50 + i, 9))); } M.add(d3Box, "#8aa84c", -22, 2.4, -70, [.4, 0, 0], [62, 7, 26]); const z = stAirship(); z.scale.setScalar(1.15); scene.add(z); tick.push(t => z.position.set(-9 + t * .35 % 30, 13, -46)); }
  if (id === "duester") for (let i = 0; i < 46; i++) { const x = (i - 23) * 2.6 + R(i, 1), z = -40 + R(i, 2) * 6, r = 2 + R(i, 3) * 1.4; stTree(M, null, x, z, r, i * 7); }
  if (id === "duester") for (let i = 0; i < 18; i++) { const s = d3Glow(12, L.fog, .2); s.material = s.material.clone(); s.material.blending = D3.NormalBlending; s.scale.y = 2; scene.add(s); tick.push(t => s.position.set((R(i, 2) * 44 + t * .5) % 44 - 22, .3, -14 + R(i, 5) * 15)); }
  return t => { stTime.value = t; tick.forEach(f => f(t)); };
}
/* ── Figur als Pixelbild, steht als Schild in der 3D-Welt ── */
function stSprite(L) {
  const c = document.createElement("canvas"); c.width = 48; c.height = 60; const x = c.getContext("2d", { willReadFrequently: true }), t = new D3.CanvasTexture(c); t.magFilter = t.minFilter = D3.NearestFilter; t.generateMipmaps = false;
  const s = new D3.Sprite(new D3.SpriteMaterial({ map: t, alphaTest: .5, color: L.tint || "#ffffff" })), G = new D3.Group(), sh = new D3.Mesh(new D3.CircleGeometry(.26, 16), new D3.MeshBasicMaterial({ color: "#141030", transparent: true, opacity: .4, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .02; s.center.set(.5, .1); s.scale.set(1.12, 1.4, 1); G.add(s, sh); let last = "";
  G.userData.tick = (tm, mv) => { const f = Math.floor(tm * 8), a = ((G.rotation.y - (G.userData.yaw || 0)) % 6.2832 + 6.2832) % 6.2832, dir = a < .8 || a > 5.48 ? "down" : a < 2.35 ? "right" : a < 3.93 ? "up" : "left", k = f + dir + mv; if (k === last) return; last = k; x.clearRect(0, 0, 48, 60); PROBE.base.drawLookPlayer(x, 24, 42, dir, mv, f * 5, "m"); const d = x.getImageData(0, 0, 48, 60), q = d.data; for (let i = 0; i < q.length; i += 4) { q[i + 3] = q[i + 3] > 150 ? 255 : 0; for (let j = 0; j < 3; j++) q[i + j] = Math.round(q[i + j] / 28) * 28; } x.putImageData(d, 0, 0); t.needsUpdate = true; };
  return G;
}
/* ── Regen und Jalousien für Noir ── */
function StRain({ blinds }) {
  const ref = useRef(null);
  useEffect(() => { const cv = ref.current, c = cv.getContext("2d"); let raf; const f = n => { raf = requestAnimationFrame(f); const W = cv.clientWidth, H = cv.clientHeight; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } c.clearRect(0, 0, W, H); for (let i = 0; i < 150; i++) { const s = .7 + lookRnd(i, 1), y = (lookRnd(i, 2) * H + n * .95 * s) % (H + 60) - 30, x = (lookRnd(i, 3) * W * 1.2 - y * .18 + W) % W; c.strokeStyle = `rgba(235,240,255,${.13 + lookRnd(i, 4) * .24})`; c.lineWidth = s; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4 * s, y + 22 * s); c.stroke(); } }; raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); }, []);
  return React.createElement(React.Fragment, null, blinds && React.createElement("div", { style: { position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none", background: "repeating-linear-gradient(172deg,rgba(0,0,0,.42) 0 17px,rgba(0,0,0,0) 20px 40px,rgba(0,0,0,.42) 43px)", maskImage: "linear-gradient(105deg,transparent 30%,#000 60%)", WebkitMaskImage: "linear-gradient(105deg,transparent 30%,#000 60%)" } }), React.createElement("canvas", { ref, style: { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 } }));
}
const StOver = ({ kampf }) => D3S && D3S.id === "noir" ? React.createElement(StRain, { blinds: kampf }) : null;
const StBattle3D = () => React.createElement(React.Fragment, null, React.createElement(Battle3D), React.createElement(StOver, { kampf: true }));
/* ── Aquariummon je Stil umfärben oder verkleiden ── */
const ST_IRIS = new Set(["#ffc94d", "#ffb52e", "#a86a3a", "#a65a1c", "#a1460f", "#4a2614", "#ffb01c", "#ff4a2e", "#22e0a0", "#a83200", "#8a0f1f", "#0a4a3c"]);
const stArt = (base, fn, post) => Object.fromEntries(["karpfi", "hechtus", "eisvogi"].map(k => [k, i => { const s = base[k](i).replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi, (m, h) => fn((h.length === 3 ? "#" + [...h].map(c => c + c).join("") : m).toLowerCase(), k)); return post ? post(s, i, k) : s; }]));
const stHat = (x, y, a, s) => `<g transform="translate(${x},${y}) rotate(${a}) scale(${s})" stroke="#1c1a22" stroke-width="2" stroke-linejoin="round"><path d="M10,-10 C16,-24 25,-27 29,-24 C24,-20 18,-14 14,-8 Z" fill="#fdf6e6"/><path d="M-13,1 C-12,-16 -7,-18 0,-15 C7,-18 12,-16 13,1 Z" fill="#2f5a34"/><path d="M-13,-1 L13,-1 L13,-6 L-12.6,-6 Z" fill="#d8342c"/><path d="M-24,1 C-12,-4 12,-4 24,1 C14,6 -14,6 -24,1 Z" fill="#3b7042"/></g>`;
const stBrezel = (x, y, s, a) => `<g transform="translate(${x},${y}) rotate(${a}) scale(${s})" fill="none" stroke-linecap="round"><path d="M-9,8 C-20,-2 -14,-13 -4,-8 C2,-4 4,4 9,9 M9,8 C20,-2 14,-13 4,-8 C-2,-4 -4,4 -9,9" stroke="#4a2614" stroke-width="7.4"/><path d="M-9,8 C-20,-2 -14,-13 -4,-8 C2,-4 4,4 9,9 M9,8 C20,-2 14,-13 4,-8 C-2,-4 -4,4 -9,9" stroke="#c4702c" stroke-width="4.4"/><path d="M-12,-5 l1,1 M12,-5 l-1,1 M-2,-3 l1,1 M4,-4 l1,1" stroke="#fff" stroke-width="1.8"/></g>`;
const stTuch = (x, y, a, s) => `<g transform="translate(${x},${y}) rotate(${a}) scale(${s})" stroke="#1c1a22" stroke-width="2" stroke-linejoin="round"><path d="M-13,-4 Q0,4 13,-4 L3,14 Z" fill="#d8342c"/><g fill="#fff" stroke="none"><circle cx="-5" cy="1" r="1.4"/><circle cx="4" cy="1.6" r="1.4"/><circle cx="1" cy="7" r="1.4"/></g></g>`;
const ST_ART = {
  natur: A => stArt(A, (c, k) => stLum(c) < .3 ? lookMix(c, "#4a3a24", .55) : lookMix(stSat(c, .68), k === "hechtus" ? "#8a8a3a" : "#b59a62", .2), s => s.replace(/stroke-width="([\d.]+)"/g, (m, w) => `stroke-width="${(w * .55).toFixed(2)}"`)),
  duester: A => stArt(A, c => ST_IRIS.has(c) ? lookMix(c, "#ff5a1a", stLum(c) > .3 ? .5 : 0) : c === "#ffffff" ? "#8f86b0" : stLum(c) < .14 ? "#05040c" : lookMix(stSat(c, .5), "#120c26", .6)),
  noir: A => stArt(A, c => ST_IRIS.has(c) ? (stLum(c) > .3 ? "#ff2438" : "#8a0010") : stLum(c) < .14 ? "#08080a" : stGrey(Math.pow(stLum(c), 1.5) * 1.02)),
  comic: A => stArt(A, c => { const l = stLum(c); return l < .24 ? "#000000" : l > .66 || ST_IRIS.has(c) ? "#ffffff" : l > .42 ? "#d1d1d2" : "#8f8f90"; }, (s, i) => `<defs><pattern id="${i}d1" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="4" fill="#fff"/><circle cx="1.7" cy="1.7" r=".8" fill="#000"/></pattern><pattern id="${i}d2" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="4" fill="#fff"/><circle cx="1.7" cy="1.7" r="1.42" fill="#000"/></pattern></defs>` + s.replace(/fill="#d1d1d2"/g, `fill="url(#${i}d1)"`).replace(/fill="#8f8f90"/g, `fill="url(#${i}d2)"`)),
  schwab: A => stArt(A, c => c, (s, i, k) => s + (k === "karpfi" ? stHat(33, 21, -24, .86) + stBrezel(72, 82, .8, 12) : k === "hechtus" ? stHat(41, 32, -20, .7) + stTuch(48, 66, -6, .8) : stHat(43, 13, -10, .8) + stTuch(46, 56, 4, .85)))
};
/* Pixelbilder: einmal klein gezeichnet und dann groß gezeigt */
const stPixCache = {};
function StPixelMon({ monKey, size, flip }) {
  const id = PROBE.mon + monKey, [src, setSrc] = useState(stPixCache[id] || "");
  useEffect(() => { if (stPixCache[id]) { setSrc(stPixCache[id]); return; } let on = true; const im = new Image(), W = 52, H = 42; im.onload = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"); x.drawImage(im, 0, 0, W, H); const d = x.getImageData(0, 0, W, H), q = d.data; for (let i = 0; i < q.length; i += 4) { q[i + 3] = q[i + 3] > 120 ? 255 : 0; for (let j = 0; j < 3; j++) q[i + j] = Math.min(255, Math.round(q[i + j] / 30) * 30); } x.putImageData(d, 0, 0); stPixCache[id] = c.toDataURL(); on && setSrc(stPixCache[id]); };
    im.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${PROBE.mon === "anime" ? "-16 -18 150 121.4" : "-3 -4 126 102"}" width="520" height="420">${MON_ART[monKey]("px" + monKey).replace(/<ellipse class="lk-eye"[^>]*>/g, "").replace(/<g class="an-aura">.*?<\/g>/s, "")}</svg>`); return () => { on = false; }; }, [id]);
  return React.createElement("div", { style: { width: size, height: size * .81, transform: flip ? "scaleX(-1)" : "none" } }, src && React.createElement("img", { src, alt: "", width: size, height: size * .81, style: { imageRendering: "pixelated", display: "block" } }));
}
/* ── Die Stile ── */
const stDay = (tag, abend, nacht) => n => n === "Tag" ? tag : n === "Abendrot" ? abend : nacht;
const ST_RED = new Set(["#c8433c", "#e8506a", "#ff6b6b", "#ef6a4e", "#3b7042"]);
const ST_IRIS3 = new Set(["#ffb83a", "#ff9a2e", "#7a4320"]);
const ST3D = {
  natur: { id: "natur", post: "natur", noLine: true, leaf: true, ridge: true, tone: c => lookMix(stSat(c, .82), "#8a9a55", .12), hero: { coat: "#6f8a4a", coatD: "#4d6635", band: "#8a5a36" },
    light: stDay({ s: .52, a: .56, sky: ["#6aa8cf", "#bfe0e2", "#f6efd6"], fog: "#dbe6d2", water: "#4f9a9a", cover: .56 }, { fog: "#eac09a", water: "#8a8a8a", cover: .55, cloud: "#ffd9b8" }, { fog: "#3a5566", water: "#24506a", cover: .4, cloud: "#6a86a8" }) },
  duester: { id: "duester", post: "duester", noLine: true, ridge: true, tone: c => ST_IRIS3.has(c) ? "#ff8a2a" : lookMix(stSat(c, .6), "#3a3448", .42), hero: { coat: "#3a3350", coatD: "#231e36", hood: "#3a3350", lantern: true }, far: [7, 46],
    light: stDay({ sky: ["#3f4654", "#6b7280", "#8f949c"], sun: "#dbe4f2", s: .62, amb: "#b4bfd6", low: "#5a5468", a: .72, fog: "#7b828e", water: "#33414f", cloud: "#6f7682", cover: .78, glow: .75 }, { sky: ["#1c1226", "#5a1f2c", "#a8402c"], sun: "#ff7a4a", s: .5, amb: "#7a5a78", low: "#2a1c2c", a: .46, fog: "#5a2c34", water: "#3a2434", cloud: "#4a2030", cover: .66, glow: .95 }, { sky: ["#06080f", "#141c2c", "#2a3a4a"], sun: "#9ab8e0", s: .3, amb: "#54688a", low: "#1a1828", a: .5, fog: "#25323f", water: "#14222e", cloud: "#2f3c4c", cover: .62, glow: 1 }) },
  noir: { id: "noir", post: "noir", noLine: true, ridge: true, tone: c => ST_IRIS3.has(c) ? "#ff2438" : ST_RED.has(c) ? "#d8141e" : stGrey(stLum(c) * .92), hero: { coat: "#b9b9b9", coatD: "#7d7d7d", hat: "#2c2c2c", hatD: "#1c1c1c", band: "#c8433c", fedora: true },
    light: stDay({ sky: ["#5a5a5a", "#a2a2a2", "#d6d6d6"], sun: "#ffffff", s: .6, amb: "#c4c4c4", low: "#3c3c3c", a: .34, fog: "#b2b2b2", water: "#a2a2a2", cloud: "#dcdcdc", cover: .66, dir: [-13, 9, 6] }, { sky: ["#1f1f1f", "#6a6a6a", "#c2c2c2"], sun: "#ffffff", s: .9, amb: "#969696", low: "#222222", a: .24, fog: "#848484", water: "#858585", cloud: "#8a8a8a", cover: .6, glow: .8, dir: [-16, 6, 4] }, { sky: ["#050505", "#161616", "#3a3a3a"], sun: "#ffffff", s: .3, amb: "#8a8a8a", low: "#141414", a: .26, fog: "#303030", water: "#707070", cloud: "#3c3c3c", cover: .55, glow: 1, lamp: "#ffffff" }) },
  comic: { id: "comic", post: "comic", noLine: true, tone: c => stGrey(Math.min(1, .16 + stLum(c) * 1.02)), hero: { coat: "#ffffff", coatD: "#bdbdbd", hat: "#ffffff", hatD: "#e6e6e6", band: "#1c1c1c" }, plain: true,
    light: stDay({ sky: ["#9c9c9c", "#f2f2f2", "#ffffff"], sun: "#ffffff", s: .72, amb: "#ffffff", low: "#9a9a9a", a: .55, fog: "#ffffff", water: "#a2a2a2" }, { sky: ["#4a4a4a", "#8c8c8c", "#ffffff"], sun: "#ffffff", s: .72, amb: "#dedede", low: "#5a5a5a", a: .46, fog: "#dcdcdc", water: "#9a9a9a", glow: .4, lamp: "#ffffff" }, { sky: ["#000000", "#1c1c1c", "#6a6a6a"], sun: "#ffffff", s: .3, amb: "#c2c2c2", low: "#2a2a2a", a: .44, fog: "#5c5c5c", water: "#3a3a3a", glow: 1, lamp: "#ffffff" }) },
  foto: { id: "foto", post: "foto", noLine: true, leaf: true, ridge: true, lin: true, real: true, tone: c => lookMix(stSat(c, .74), "#7a7060", .16), hero: { coat: "#3f5f86", coatD: "#2c4668" },
    light: stDay({ sky: ["#2f6fb8", "#86b8e0", "#dfe9ee"], sun: "#fff0d8", s: 2.3, amb: "#bcd4f0", low: "#6a6450", a: .32, fog: "#c3d6e2", water: "#2a6070", cover: .52, dir: [-9, 11, 7] }, { sky: ["#3f5a94", "#d79a86", "#ffc98a"], sun: "#ff9a4a", s: 3, amb: "#a9a0c8", low: "#6a4a3a", a: .3, fog: "#e0a888", water: "#3f5068", cover: .56, cloud: "#ffd2b0", dir: [-15, 5, 5] }, { sky: ["#0a1230", "#1c2c58", "#3f5684"], sun: "#a8c0ff", s: .5, amb: "#6a80b8", low: "#1c2030", a: .3, fog: "#28385c", water: "#0f2438", cover: .45, cloud: "#56688c" }) },
  pixel: { id: "pixel", post: "pixel", noLine: true, sprite: true, tone: c => stSat(c, 1.0),
    light: stDay({ s: .64, a: .5, fog: "#d6e8ee", cloud: "#ffffff", cover: .5 }, { s: .85, a: .42, tint: "#ffd9b8", cover: .5, cloud: "#ffc0a0" }, { s: .36, a: .46, tint: "#a8b4e8", cover: .4, cloud: "#54689c" }) },
  schwab: { id: "schwab", post: "schwab", leaf: true, ridge: true, tone: c => LOOK_ROOFS.includes(c) ? "#b8432c" : LOOK_WALLS.includes(c) ? "#fbf1da" : c, hero: { coat: "#c23028", coatD: "#8f1f1c", hat: "#2c2a30", hatD: "#1c1a20", band: "#d8a83c" },
    light: stDay({ s: .62, a: .54, cover: .46 }, { cover: .5, cloud: "#ffd0a8" }, { cover: .4, cloud: "#56689c" }) }
};
/* Oberfläche je Stil: Karten, Knöpfe, Angriffe */
const ST_UI = {
  natur: { card: { background: "linear-gradient(#f8f2df,#e9dfc0)", border: "2px solid #6b5a38", borderRadius: "22px 14px 24px 12px", boxShadow: "0 3px 10px rgba(60,50,20,.35)" }, btn: { attack: ["#dfe8c0", "#a9bf74"], buff: ["#ece0ee", "#bfa6c4"], swap: ["#f5eedb", "#d6c79c"], item: ["#f4dfae", "#d9ab58"], catch: ["#cfe6dc", "#7fb3a0"] }, css: "border-radius:20px 13px 22px 12px;border-color:#6b5a38;box-shadow:0 3px 6px rgba(60,50,20,.4);color:#33301c", bg: "linear-gradient(#dfe6c4,#a5b980)" },
  duester: { card: { background: "linear-gradient(#cfc7dc,#a79fba)", border: "2px solid #15101f", borderRadius: 3, boxShadow: "0 0 22px rgba(0,0,0,.9)", color: "#15101f" }, btn: { attack: ["#4a4166", "#221c36"], buff: ["#5a3560", "#2a1430"], swap: ["#45454f", "#1f1f27"], item: ["#6a4a26", "#2e1e10"], catch: ["#2f5548", "#12261f"] }, css: "border-radius:3px;border-color:#0a0812;color:#efe8ff;box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 0 12px rgba(0,0,0,.7)", bg: "radial-gradient(#3a3450,#0a0812)", fx: { bg: () => "#1c0f2c", words: ["GRRR…", "KNIRSCH", "ZISCH", "DUMPF"], hit: ["#05040c", "#4a1f6a", "#b9a0e8"], num: "#ffcf3a", sub: "#ffffff" } },
  noir: { card: { background: "linear-gradient(#fafafa,#d4d4d4)", border: "2px solid #000", borderRadius: 0, boxShadow: "7px 7px 0 rgba(0,0,0,.75)", color: "#000" }, btn: { attack: ["#3a3a3a", "#0c0c0c"], buff: ["#5c5c5c", "#262626"], swap: ["#7a7a7a", "#3f3f3f"], item: ["#7a7a7a", "#3f3f3f"], catch: ["#c8202c", "#7a0a12"] }, css: "border-radius:0;border-color:#000;color:#fff;box-shadow:0 4px 0 #000;-webkit-text-stroke:3px #000;paint-order:stroke fill", bg: "repeating-linear-gradient(172deg,#0c0c0c 0 22px,#5a5a5a 26px 50px,#0c0c0c 54px)", fx: { bg: () => "#141414", words: ["PENG!", "KLIRR!", "RUMMS!", "PATSCH!"], hit: ["#000000", "#f2f2f2", "#ffffff"], num: "#c8101e", sub: "#ffffff" } },
  comic: { card: { background: "#fff", border: "4px solid #000", borderRadius: 2, boxShadow: "6px 6px 0 #000", color: "#000" }, btn: { attack: ["#ffffff", "#ffffff"], buff: ["#ffffff", "#d6d6d6"], swap: ["#ffffff", "#ffffff"], item: ["#ffffff", "#ffffff"], catch: ["#e6e6e6", "#ffffff"] }, css: "border-radius:2px;border:3px solid #000;color:#000;font-weight:900;font-style:italic;box-shadow:4px 4px 0 #000;filter:grayscale(1)", bg: "radial-gradient(circle,#000 28%,transparent 30%) 0 0/9px 9px #fff", fx: { bg: () => "#101010", words: ["WUMMS!", "KRACH!", "ZACK!", "PLATSCH!"], hit: ["#000000", "#ffffff", "#ffffff"], num: "#000000", sub: "#ffffff", numStroke: "#ffffff" } },
  foto: { card: { background: "rgba(250,251,252,.84)", border: "1px solid rgba(255,255,255,.9)", borderRadius: 14, boxShadow: "0 8px 26px rgba(10,25,40,.35)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }, btn: { attack: ["#eef4f8", "#cbdbe6"], buff: ["#f2eff7", "#d6cde4"], swap: ["#f6f6f4", "#dcdbd6"], item: ["#f8f2e2", "#e4d4ac"], catch: ["#ebf4ec", "#c2dcc6"] }, css: "border-radius:12px;border:1px solid rgba(255,255,255,.85);box-shadow:0 4px 14px rgba(10,25,40,.32)", bg: "linear-gradient(#dfe7ec,#9fb4c0)" },
  pixel: { card: { background: "#fdf3d8", border: "4px solid #2b2140", borderRadius: 0, boxShadow: "inset 0 0 0 3px #d9b36a,0 5px 0 rgba(0,0,0,.45)", color: "#2b2140", padding: "11px 14px" }, btn: { attack: ["#7cc7f2 50%", "#4a9fd8 50%"], buff: ["#c9a6f0 50%", "#a07cd6 50%"], swap: ["#f0e4c4 50%", "#d6c59a 50%"], item: ["#ffd76a 50%", "#eab03c 50%"], catch: ["#a0dc86 50%", "#74bd5c 50%"] }, css: "border-radius:0;border:4px solid #2b2140;color:#1c1430;box-shadow:inset 0 3px 0 rgba(255,255,255,.55),0 4px 0 rgba(0,0,0,.5);font:400 calc(11px * var(--ts,1))/1.5 'Press Start 2P',monospace", bg: "repeating-linear-gradient(0deg,#5fa8d0 0 12px,#569dc6 12px 24px)" },
  schwab: { card: { background: "linear-gradient(#fffaf0,#fff4dc) padding-box,repeating-conic-gradient(#c8302a 0 25%,#fff 0 50%) 0 0/14px 14px border-box", border: "7px solid transparent", borderRadius: 10, boxShadow: "0 4px 10px rgba(60,20,10,.45)", padding: "6px 11px" }, btn: { attack: ["#f7dfb4", "#dba860"], buff: ["#f3cfc4", "#d98a74"], swap: ["#fff6e0", "#e8d5a8"], item: ["#ffe08a", "#e8ad38"], catch: ["#d8e8b0", "#98ba58"] }, css: "border-radius:9px;border-color:#6b3a22;box-shadow:0 4px 0 #6b3a22;color:#3f1f10", bg: "repeating-conic-gradient(#c8302a 0 25%,#f6e6dc 0 50%) 0 0/44px 44px", fx: { bg: () => "#a8241f", words: ["HEILANDZACK!", "OBACHT!", "HA NOI!", "BÄTSCH!"], hit: ["#4a1a10", "#e8b832", "#fffaf0"], num: "#c8302a", sub: "#ffffff" } }
};
const ST_CSS = Object.entries(ST_UI).map(([k, u]) => `.pb-${k} .lk-btn{${u.css}}`).join("") + "\n.pb-comic>*{filter:grayscale(1) contrast(1.35)}.pb-pixel .lk-live,.pb-comic .lk-live .an-aura{animation-timing-function:steps(2)}";
/* ── Mundart ── */
const ST_DIALEKT = [[/^(.*?)Wilder (\S+) erscheint!$/, "$1Obacht! Do kommt a wilder $2!"], [/Schwanzflosse/g, "Schwanzflossa"], [/Blasenwerfen/g, "Blosa macha"], [/Schuppenschild/g, "Schuppaschild"], [/Tauchstoß/g, "Dauchstoß"], [/Schaden/g, "Schada"], [/^Wechseln$|Wechseln$/, "Wechsla"], [/Items$/, "Veschper"], [/Fangen$/, "Fanga"], [/^Räuber$/, "Räuberle"], [/^Wasser$/, "Wässerle"], [/^Luft$/, "Lüftle"], [/besiegt!/g, "isch hee!"], [/Kamera drehen/, "rondum gucka"], [/Ziehen oder/, "Zieha oder"], [/Seestation/, "Seestatio"], [/📍 KONSTANZ/, "📍 KOSCHDANZ"]];
const stCreate = React.createElement;
React.createElement = (t, p, ...c) => D3S && D3S.id === "schwab" ? stCreate(t, p, ...c.map(x => typeof x === "string" ? ST_DIALEKT.reduce((s, [a, b]) => s.replace(a, b), x) : x)) : stCreate(t, p, ...c);
/* 3D-Figur in einem eigenen kleinen Bild, für gemalte Welten */
const St3DMon = ({ monKey, size, flip }) => {
  const E = React.createElement;
  if (size < 60 || size >= 400) return E("img", { src: d3Shot(monKey), alt: "", width: size, height: size * .8, style: { transform: flip ? "scaleX(-1)" : "none", imageRendering: D3S && D3S.id === "pixel" ? "pixelated" : "auto" } });
  return PROBE.dim === "3d" ? E("div", { "data-l3": monKey, "data-l3s": size, "data-l3f": flip ? "1" : "0", style: { width: size, height: size * .8 } }) : E(Mon3DView, { key: monKey + (flip ? 1 : 0), monKey, size, still: true, flip });
};
