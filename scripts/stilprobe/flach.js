/* ═══ STILPROBEN IN 2D: die gemalte Welt je Stil umfärben, umbauen und nachbearbeiten ═══ */
const FL_BASE = { lookShape, lookGrad, lookTree, lookHouse, lookPaintGround, lookPaintLake, light: JSON.parse(JSON.stringify(LOOK_LIGHT)) };
const FL = { tone: null, map: null }; // tone: Farben der Welt, map: Farben der Spielfigur
const flCol = c => { if (!FL.tone && !FL.map || typeof c !== "string" || c[0] !== "#") return c; c = (c.length === 4 ? "#" + [...c.slice(1)].map(x => x + x).join("") : c).toLowerCase(); return FL.map ? FL.map[c] || c : FL.tone(c); };
lookShape = (ctx, fill, line, lw, path) => FL_BASE.lookShape(ctx, flCol(fill), flCol(line), lw, path);
lookGrad = (ctx, a, b, c, d, ...cols) => FL_BASE.lookGrad(ctx, a, b, c, d, ...cols.map(flCol));
/* Bauteile je Stil */
lookTree = (ctx, x, y, r, seed) => {
  const id = LOOK.on && PROBE.dim === "2d" && D3S ? D3S.id : "";
  if (id === "duester") { const seg = (x0, y0, a, l, w, d) => { const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; FL_BASE.lookShape(ctx, null, "#17131f", w, c => { c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + (lookRnd(seed, d) - .5) * 4, (y0 + y1) / 2, x1, y1); }); if (d < 4) for (const s of [-1, 1]) seg(x1, y1, a + s * (.38 + lookRnd(seed, d, s + 2) * .45), l * .7, w * .62, d + 1); }; seg(x, y, -Math.PI / 2 + (lookRnd(seed, 9) - .5) * .2, r * 1.05, 4.6, 0); return; }
  if (id === "natur") { FL_BASE.lookShape(ctx, seed % 4 ? "#6d4c33" : "#ded8c8", "#4a3a24", .7, lookPoly([[x - 2.6, y], [x - 1.4, y - r], [x + 1.4, y - r], [x + 3, y]])); for (let i = 0; i < 95; i++) { const a = i * 2.4 + seed, q = Math.sqrt(i / 95), k = 1 - i / 95; const px = x + Math.cos(a) * r * 1.12 * q - k * 2, py = y - r * 1.35 + Math.sin(a) * r * 1.05 * q - k * 3; ctx.save(); ctx.translate(px, py); ctx.rotate(a * 1.7); ctx.fillStyle = lookMix(lookMix(["#2f5a2c", "#3d6430", "#2d5a40"][seed % 3], ["#b2c661", "#c9c25a", "#8fbf6a"][seed % 3], Math.max(0, Math.min(1, .5 - Math.sin(a) * q * .4 - Math.cos(a) * q * .25 + (lookRnd(i, seed) - .5) * .4))), "#8a7a3a", .08); ctx.beginPath(); ctx.ellipse(0, 0, r * .25, r * .13, 0, 0, 7); ctx.fill(); ctx.restore(); } return; }
  FL_BASE.lookTree(ctx, x, y, r, seed);
  if (id === "schwab") for (let i = 0; i < 9; i++) { const a = i * 2.4 + seed, q = Math.sqrt((i + .5) / 9) * r * .95, ax = x + Math.cos(a) * q, ay = y - r * 1.25 + Math.sin(a) * q * .85; FL_BASE.lookShape(ctx, (seed + i) % 4 ? "#d8342c" : "#e8b832", "#7a1c18", .5, lookOval(ax, ay, 1.9)); ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(ax - 1, ay - 1.1, .8, .8); }
};
lookHouse = (ctx, L, b) => {
  const id = LOOK.on && PROBE.dim === "2d" && D3S ? D3S.id : "", S = LOOK_BASE, X = b.x * S, W = b.w * S, base = (b.y + b.h) * S - 1, top = base - 29;
  FL_BASE.lookHouse(ctx, L, id === "schwab" ? { ...b, seed: b.seed * 2 } : b);
  if (id === "schwab") {
    const bar = (x0, y0, x1, y1) => FL_BASE.lookShape(ctx, null, "#6b3a22", 2, c => { c.moveTo(x0, y0); c.lineTo(x1, y1); });
    bar(X + 3.4, top + 5, X + W - 3.4, top + 5); bar(X + 3.4, base - 4.6, X + W - 3.4, base - 4.6);
    for (let i = 0; i <= b.w; i++) { const bx = X + Math.max(3.6, Math.min(W - 3.6, i * S)); bar(bx, top + 4, bx, base - 4); if (i < b.w && i !== b.door) for (const s of [-1, 1]) bar(X + (i + .5) * S + s * 15, base - 5, X + (i + .5) * S + s * 9.5, base - 10); }
    if (b.kind) { const px = X + W - 1, py = base - 20; FL_BASE.lookShape(ctx, null, "#2e2a2a", 1.2, c => { c.moveTo(px, py - 5); c.lineTo(px + 11, py - 5); c.moveTo(px + 6, py - 5); c.lineTo(px + 6, py - 1); }); for (const [c, w] of [["#4a2614", 4], ["#c4702c", 2.3]]) FL_BASE.lookShape(ctx, null, c, w, k => { k.moveTo(px + 2, py + 7); k.bezierCurveTo(px - 4, py, px + 1, py - 4, px + 5, py + 1); k.quadraticCurveTo(px + 8, py + 5, px + 10, py + 7); k.moveTo(px + 10, py + 7); k.bezierCurveTo(px + 16, py, px + 11, py - 4, px + 7, py + 1); k.quadraticCurveTo(px + 4, py + 5, px + 2, py + 7); }); }
  }
  if (id === "natur") for (let i = 0; i < b.w * 62; i++) { const u = lookRnd(i, b.seed), hh = 7 + lookRnd(Math.floor(u * b.w * 6), b.seed, 3) * 30, v = lookRnd(i, b.seed, 1), x = X + 3 + u * (W - 6), y = base - v * hh, m = (u * b.w % 1); if (Math.abs(m - .5) < .36 && y > top + 3 && lookRnd(i, 5) > .14) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(i); ctx.fillStyle = lookMix("#2f5a2c", "#a5c25a", lookRnd(i, 6)); ctx.beginPath(); ctx.ellipse(0, 0, 2.9, 1.8, 0, 0, 7); ctx.fill(); ctx.restore(); }
  if (id === "duester") for (let i = 0; i < b.w; i++) if (i !== b.door && (i + b.seed) % 2) for (const s of [-.3, .22]) FL_BASE.lookShape(ctx, "#4a3a36", "#17131f", .7, c => { const cx = X + (i + .5) * S - 6.5, cy = top + 11.5; c.moveTo(cx - 6, cy - s * 14); c.lineTo(cx + 6, cy + s * 14); c.lineTo(cx + 6, cy + 2.6 + s * 14); c.lineTo(cx - 6, cy + 2.6 - s * 14); c.closePath(); });
};
lookPaintGround = map => { const cv = FL_BASE.lookPaintGround(map); if (LOOK.on && PROBE.dim === "2d" && D3S) stGround(cv); return cv; };
/* Kampfufer: Zusätze je Stil */
lookPaintLake = (c, W, H, name) => {
  FL_BASE.lookPaintLake(c, W, H, name); const id = PROBE.dim === "2d" && D3S ? D3S.id : "", hz = H * .235, u = Math.max(.7, Math.min(W, H) / 420);
  if (id === "duester") { c.fillStyle = "rgba(38,42,60,.62)"; c.globalCompositeOperation = "multiply"; c.fillStyle = name === "Abendrot" ? "#c08a88" : "#a4adc6"; c.fillRect(0, 0, W, H); c.globalCompositeOperation = "source-over"; c.save(); for (let i = 0; i * 34 * u < W + 40 * u; i++) { const k = (1.1 + lookRnd(i, 3) * .9) * u; c.save(); c.translate((i * 34 + lookRnd(i, 4) * 20) * u, hz + 5 * u); c.scale(k, k); lookTree(c, 0, 0, 17, i * 7); c.restore(); } c.restore(); }
  if (id === "comic") { c.globalCompositeOperation = "multiply"; c.fillStyle = lookGrad(c, 0, 0, 0, H, "#b4b4b4", "#f4f4f4", "#b0b0b0"); c.fillRect(0, 0, W, H); c.globalCompositeOperation = "source-over"; }
  if (id === "schwab") for (let r = 5; r >= 0; r--) for (let x = -5; x < W * .52; x += 8 * u) { const y = hz - (4 + r * 7.5) * u - Math.sin(x / (120 * u) + 1.2) * 5 * u; c.fillStyle = lookMix(name === "Nacht" ? "#1f4030" : "#3f7a2c", name === "Nacht" ? "#3a6040" : "#b5cf4a", lookRnd(x | 0, r)); c.beginPath(); c.ellipse(x, y, 5.4 * u, 3 * u, 0, 0, 7); c.fill(); c.fillStyle = "rgba(90,60,30,.6)"; c.fillRect(x, y + 2 * u, 1 * u, 3 * u); }
  if (id === "natur") for (let i = 0; i * 7 * u < W; i++) { const r = (6 + lookRnd(i, 2) * 7) * u; for (let k = 0; k < 7; k++) { c.fillStyle = lookMix(name === "Nacht" ? "#1d3a34" : "#3d6430", name === "Nacht" ? "#3f6050" : "#b2c661", lookRnd(i, k)); c.beginPath(); c.ellipse(i * 7 * u + (lookRnd(i, k, 1) - .5) * r * 1.6, hz - r * .7 + (lookRnd(i, k, 2) - .5) * r, r * .5, r * .32, k, 0, 7); c.fill(); } }
};
/* ── Nachbearbeitung eines 2D-Bildes auf der Grafikkarte ── */
const flGL = {};
function flPost(ctx, dpr, hero, time) {
  if (!D3S || !ST_POST[D3S.post]) return;
  const cv = ctx.canvas, W = cv.width, H = cv.height; if (!W || !H) return;
  if (!flGL.r) { flGL.cv = document.createElement("canvas"); flGL.r = new D3.WebGLRenderer({ canvas: flGL.cv }); flGL.r.setPixelRatio(1); flGL.scene = new D3.Scene(); flGL.cam = new D3.Camera(); flGL.q = new D3.Mesh(new D3.PlaneGeometry(2, 2)); flGL.q.frustumCulled = false; flGL.scene.add(flGL.q); flGL.mats = {}; flGL.w = 0; }
  if (flGL.w !== W || flGL.h !== H) { flGL.w = W; flGL.h = H; flGL.r.setSize(W, H, false); }
  if (flGL.src !== cv) { flGL.tex && flGL.tex.dispose(); flGL.src = cv; flGL.tex = new D3.CanvasTexture(cv); flGL.tex.generateMipmaps = false; flGL.tex.minFilter = flGL.tex.magFilter = D3.LinearFilter; }
  const m = flGL.mats[D3S.id] || (flGL.mats[D3S.id] = stPostMat(FL_POST[D3S.id] || ST_POST[D3S.post], true)), U = m.uniforms; U.t.value = flGL.tex; U.px.value.set(dpr / W, dpr / H); U.time.value = Math.floor(time / 50) % 97; U.hero.value.set(hero ? hero[0] / W : -9, hero ? 1 - hero[1] / H : -9);
  flGL.tex.needsUpdate = true; flGL.q.material = m; flGL.r.render(flGL.scene, flGL.cam);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.drawImage(flGL.cv, 0, 0, W, H); ctx.restore();
}
const FL_POST = {
  pixel: `vec2 g=px*3.;vec2 u=(floor(uv/g)+.5)*g;c=T(u);c=mix(vec3(L(c)),c,1.3);vec2 cell=mod(floor(uv/g),2.);float di=(cell.x*2.+cell.y*3.-cell.x*cell.y*4.)/4.-.4;c=floor(clamp(c,0.,1.)*11.+.5+di*.5)/11.;`,
  duester: ST_POST.duester.replace("vec3(1.18)", "vec3(.94)").replace("*.82;", "*.6;").replace("vec2 e=uv-.5;", "{vec2 d=(uv-hero)/px;float f=exp(-dot(d,d)/9000.);c=mix(c*1.02,T(uv)*vec3(1.35,.92,.5)*1.15,f*.85);}vec2 e=uv-.5;"),
  comic: ST_POST.comic.replace("smoothstep(.2,.36", "smoothstep(.3,.5").replace("(.66-l)/.42", "(.74-l)/.5").replace("l>.66", "l>.74").replace(/if\(l<.25\).*?;if\(l<.07\)v=0.;/, "v*=smoothstep(.24,.32,l);")
};
/* Stadt: Zusätze im Bild, danach die Nachbearbeitung */
function flCity(ctx, view, id, camX, camY, fr, p, fig) {
  const st = D3S.id;
  PROBE.base.drawLookCity(ctx, view, id, camX, camY, fr, p, fig); const S = LOOK_BASE, { W, H } = view;
  ctx.save(); ctx.translate(-camX, -camY);
  if (st === "schwab") {
    const ls = cityLamps(id).map(l => [l[0] * S + 16, l[1] * S - 12]); for (let a = 0; a < ls.length; a++) for (let b = a + 1; b < ls.length; b++) { const A = ls[a], B = ls[b], D = Math.hypot(A[0] - B[0], A[1] - B[1]); if (D > 11 * S || Math.abs(A[0] - B[0]) < 8) continue; const n = Math.round(D / 12), at = t => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t + Math.sin(t * Math.PI) * 17]; FL_BASE.lookShape(ctx, null, "#5a3a2a", .8, c => { for (let i = 0; i <= n; i++) c.lineTo(...at(i / n)); }); for (let i = 1; i < n; i++) { const [x, y] = at(i / n), w = Math.sin(fr * .05 + i) * 1.2; FL_BASE.lookShape(ctx, ["#d8342c", "#fff6e0", "#e8b832", "#2f6ab0"][i % 4], "#4a2f2b", .6, lookPoly([[x - 3.6, y], [x + 3.6, y], [x + w, y + 8.5]])); } }
    const zx = ((fr * .22) % (KW * S + 420)) - 190, zy = 5.2 * S; ctx.fillStyle = "rgba(48,40,92,.2)"; ctx.beginPath(); ctx.ellipse(zx + 34, zy + 74, 62, 15, 0, 0, 7); ctx.fill();
    FL_BASE.lookShape(ctx, FL_BASE.lookGrad(ctx, 0, zy - 20, 0, zy + 20, "#ffffff", "#d3dae0", "#8f9aa8"), "#3b3a52", 1.4, lookOval(zx, zy, 66, 19)); FL_BASE.lookShape(ctx, "#d8342c", "#3b3a52", 1, c => { c.moveTo(zx - 64, zy - 3); c.quadraticCurveTo(zx, zy - 6, zx + 64, zy - 3); c.lineTo(zx + 64, zy + 3); c.quadraticCurveTo(zx, zy + 1, zx - 64, zy + 3); c.closePath(); }); for (const s of [-1, 1]) FL_BASE.lookShape(ctx, "#d8342c", "#3b3a52", 1, lookPoly([[zx - 50, zy + s * 9], [zx - 70, zy + s * 25], [zx - 78, zy + s * 23], [zx - 64, zy + s * 3]])); FL_BASE.lookShape(ctx, "#8a5a3a", "#3b3a52", 1, lookBox(zx - 8, zy + 17, 26, 7, 2));
  }
  if (st === "natur") for (let i = 0; i < 9; i++) { const q = fr * .02 + i * 1.7, x = (2 + lookRnd(i, 31) * (KW - 5)) * S + Math.sin(q) * 40, y = (2 + lookRnd(i, 32) * (KH - 3)) * S + Math.cos(q * 1.3) * 30, w = 1 + Math.abs(Math.sin(fr * .35 + i)) * 3.6; ctx.fillStyle = ["#e8842c", "#4f86d8", "#f4e27a", "#d85a98"][i % 4]; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(x + s * w * .6, y - 1.4, w, 3.4, s * .5, 0, 7); ctx.fill(); } }
  if (st === "duester") {
    for (let i = 0; i < 16; i++) { const x = (i * 97 + fr * (.12 + lookRnd(i, 3) * .2)) % (KW * S + 260) - 130, y = lookRnd(i, 5) * KH * S; lookGlow(ctx, x, y, 66 + lookRnd(i, 1) * 40, "150,160,190", .17); }
    const map = cityMap(id); for (let i = 0; i < 90; i++) { const x = Math.floor(lookRnd(i, 1) * KW), y = Math.floor(lookRnd(i, 2) * KH); if (lookTile(map, x, y) !== T_TREE || Math.sin(fr * .012 + i * 2) < -.4) continue; const ex = x * S + 16, ey = y * S + 20; ctx.fillStyle = i % 3 ? "#ffcf3a" : "#ff4a2a"; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(ex + s * 3.4, ey, 1.9, 1.1, s * .35, 0, 7); ctx.fill(); } }
    ctx.globalCompositeOperation = "lighter"; lookGlow(ctx, p.x + 9, p.y - 2, 34, "255,170,70", .55); ctx.globalCompositeOperation = "source-over"; FL_BASE.lookShape(ctx, "#ffe39a", "#17131f", .9, lookBox(p.x + 7, p.y - 5, 4.6, 6, 1));
  }
  ctx.restore(); const k = ctx.canvas.width / W; flPost(ctx, Math.min(2, window.devicePixelRatio || 1), [(p.x - camX) * k, (p.y - 6 - camY) * k], performance.now());
}
/* Kampf: gemalte Kulisse mit Nachbearbeitung darüber */
function FlBackdrop() {
  const box = useRef(null), ref = useRef(null);
  useEffect(() => { let raf; const c = ref.current.getContext("2d"), f = n => { raf = requestAnimationFrame(f); const s = box.current.querySelector("canvas"); if (!s || !s.width || !D3S) return; if (ref.current.width !== s.width || ref.current.height !== s.height) { ref.current.width = s.width; ref.current.height = s.height; } c.drawImage(s, 0, 0); const W = s.width, H = s.height, u = Math.max(.7, Math.min(W, H) / 420);
    if (D3S.id === "schwab") { const x = ((n * .012 * u) % (W * 1.3)) - W * .15, y = H * .075; lookShape(c, FL_BASE.lookGrad(c, 0, y - 9 * u, 0, y + 9 * u, "#ffffff", "#a9b4c0"), "#3b3a52", 1.2 * u, lookOval(x, y, 34 * u, 9 * u)); lookShape(c, "#d8342c", null, 0, lookBox(x - 33 * u, y - 1.4 * u, 66 * u, 2.8 * u, 1)); for (const q of [-1, 1]) lookShape(c, "#d8342c", "#3b3a52", .8 * u, lookPoly([[x - 25 * u, y + q * 4 * u], [x - 38 * u, y + q * 12 * u], [x - 33 * u, y + q * u]])); lookShape(c, "#8a5a3a", "#3b3a52", .8 * u, lookBox(x - 4 * u, y + 8 * u, 13 * u, 3.6 * u, 1)); }
    if (D3S.id === "duester") for (let i = 0; i < 12; i++) lookGlow(c, (i * 171 * u + n * .012 * u) % (W * 1.3) - W * .15, H * (.24 + lookRnd(i, 2) * .4), 90 * u, "150,160,190", .15);
    flPost(c, Math.min(2, window.devicePixelRatio || 1), null, n); }; raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); }, []);
  const st = { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 };
  return React.createElement(React.Fragment, null, React.createElement("div", { ref: box, style: st }, React.createElement(PROBE.base.LookBackdrop)), React.createElement("canvas", { ref, style: st }), React.createElement(StOver, { kampf: true }));
}
const FL_HERO = {
  natur: { "#2f74d0": "#6f8a4a", "#1f4f9e": "#4d6635", "#3f9a5c": "#8a5a36" }, duester: { "#2f74d0": "#3a3350", "#1f4f9e": "#231e36", "#e9b85a": "#3a3350", "#3f9a5c": "#17131f" },
  noir: { "#2f74d0": "#b9b9b9", "#1f4f9e": "#7d7d7d", "#e9b85a": "#242424", "#3f9a5c": "#d8141e", "#f8cfa6": "#e6e6e6", "#5a3a22": "#1c1c1c" }, comic: { "#2f74d0": "#ffffff", "#1f4f9e": "#bdbdbd", "#e9b85a": "#ffffff", "#3f9a5c": "#1c1c1c" },
  schwab: { "#2f74d0": "#c23028", "#1f4f9e": "#8f1f1c", "#e9b85a": "#3a3640", "#3f9a5c": "#d8a83c" }
};
const flPlayer = (...a) => { FL.map = FL_HERO[D3S && D3S.id] || null; PROBE.base.drawLookPlayer(...a); FL.map = null; };
/* Tageslicht je Stil: Düster und Noir haben auch tagsüber Licht in den Fenstern */
const FL_LIGHT = { duester: { "Tag": { mul: "#c2cade", glow: .7 }, "Abendrot": { mul: "#d08a78", glow: .95 }, "Nacht": { mul: "#7484b0", glow: 1 } }, noir: { "Tag": { mul: "#c4c4c4", glow: .4 }, "Abendrot": { mul: "#8a8a8a", glow: .9 }, "Nacht": { mul: "#5c5c5c", glow: 1 } }, comic: { "Tag": { mul: null, glow: 0 }, "Abendrot": { mul: "#c4c4c4", glow: .5 }, "Nacht": { mul: "#7c7c7c", glow: 1 } } };
function flSet() {
  const on = PROBE.dim === "2d" && D3S; FL.tone = on ? c => D3S.tone(c) : null; lookCityCache = null;
  for (const k in LOOK_LIGHT) Object.assign(LOOK_LIGHT[k], FL_BASE.light[k], on && FL_LIGHT[D3S.id] && FL_LIGHT[D3S.id][k]);
}
