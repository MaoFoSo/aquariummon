
/* ═══════════════════════════════════════════════════ NEUER STIL: KAMPF AM SEE ═══ */
const LOOK_SKY = {
  "Tag": { sky: ["#4fa9e8", "#a5dcf7", "#fdf3dc"], sun: "#fff6cf", far: "#a9c4e4", mid: "#7fa9cf", near: "#6fae86", shore: "#4f9458", water: ["#a7e3ea", "#3fa3cf", "#1f6fae"], snow: "#ffffff" },
  "Morgenrot": { sky: ["#6f8fd6", "#f3b9b4", "#ffe6b5"], sun: "#fff0c0", far: "#b7a5cf", mid: "#8f8fc4", near: "#6f9a8c", shore: "#4a8060", water: ["#ffd9b8", "#7f9fd0", "#3a5f9e"], snow: "#ffe6dc" },
  "Abendrot": { sky: ["#4d4a9e", "#ee7f7a", "#ffd089"], sun: "#ffe59a", far: "#a07aae", mid: "#74609c", near: "#4d6f74", shore: "#33584f", water: ["#ffbf8a", "#a8638f", "#3f3f86"], snow: "#ffd3bd" },
  "Dämmerung": { sky: ["#232656", "#5a4f96", "#d98a9a"], sun: "#ffd9b0", far: "#5f5c98", mid: "#474a82", near: "#2f4d63", shore: "#234048", water: ["#a77a9e", "#4a4f92", "#22285e"], snow: "#c9bfe6" },
  "Nacht": { sky: ["#0f1640", "#24357a", "#4d6db0"], sun: "#f3f1d8", far: "#3a4d8a", mid: "#2b3b74", near: "#1f3f56", shore: "#17303f", water: ["#5d82c0", "#27488c", "#121f52"], snow: "#aebfe8" }
};
function lookPaintLake(c, W, H, name) {
  const P = LOOK_SKY[name] || LOOK_SKY.Tag, hz = H * .235, u = Math.max(.7, Math.min(W, H) / 420), dark = name === "Nacht" || name === "Dämmerung";
  c.fillStyle = lookGrad(c, 0, 0, 0, hz, ...P.sky);
  c.fillRect(0, 0, W, hz + 2);
  if (dark) for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(255,250,225,${.25 + lookRnd(i, 1) * .7})`; c.beginPath(); c.arc(lookRnd(i, 2) * W, lookRnd(i, 3) * hz * .75, (.5 + lookRnd(i, 4)) * u, 0, 7); c.fill(); }
  const sx = W * .3, sy = hz * .42;
  lookGlow(c, sx, sy, 130 * u, dark ? "210,220,255" : "255,240,190", dark ? .4 : .8);
  lookShape(c, P.sun, null, 0, lookOval(sx, sy, 15 * u));
  if (name === "Nacht") [[-4, -4, 3.4], [5, 3, 2.6], [-3, 6, 2], [5, -6, 1.6]].forEach(m => lookShape(c, "#d9d5b8", null, 0, lookOval(sx + m[0] * u, sy + m[1] * u, m[2] * u)));
  // Alpen in zwei Ketten
  const ridge = (base, amp, step, seed, col, snow) => {
    const pts = [];
    for (let x = -step, i = 0; x <= W + step; x += step, i++) pts.push([x + (lookRnd(i, seed, 8) - .5) * step * .5, base - amp * (i % 2 ? .45 + lookRnd(i, seed) * .55 : .12 + lookRnd(i, seed) * .3)]);
    lookShape(c, lookGrad(c, 0, base - amp, 0, base, col, lookMix(col, P.sky[2], .45)), null, 0, lookPoly([[-step, base + 3], ...pts, [W + step, base + 3]]));
    for (let i = 1; i < pts.length - 1; i++) {
      const [x, y] = pts[i], [ax, ay] = pts[i - 1], [bx, by] = pts[i + 1];
      if (y > ay || y > by) continue;
      lookShape(c, "rgba(40,40,110,.13)", null, 0, lookPoly([[x, y], [bx, by], [x + (bx - x) * .25, by]]));
      if (!snow) continue;
      const k = .42, L = [x + (ax - x) * k, y + (ay - y) * k], R = [x + (bx - x) * k, y + (by - y) * k], my = (L[1] + R[1]) / 2;
      lookShape(c, P.snow, null, 0, lookPoly([[x, y], R, [x + (R[0] - x) * .45, my - 3 * u], [x + (R[0] - x) * .1, my + 2 * u], [x + (L[0] - x) * .4, my - 3 * u], L]));
    }
  };
  ridge(hz, hz * .6, 46 * u, 3, P.far, true);
  ridge(hz, hz * .34, 34 * u, 8, P.mid, false);
  // Hügel, Dorf und Uferbäume
  lookShape(c, P.near, null, 0, k => { k.moveTo(-5, hz + 2); for (let x = -5; x <= W + 10; x += 8) k.lineTo(x, hz - (7 + 6 * Math.sin(x / (52 * u) + 1) + 4 * Math.sin(x / (23 * u))) * u); k.lineTo(W + 10, hz + 2); k.closePath(); });
  for (let i = 0; i * 9 * u < W + 10; i++) { const r = (3 + lookRnd(i, 6) * 3) * u; c.fillStyle = lookMix(P.shore, P.near, lookRnd(i, 7) * .6); c.beginPath(); c.arc(i * 9 * u, hz - r * .4, r, 0, 7); c.fill(); }
  const vx = W * .64;
  for (let i = 0; i < 9; i++) {
    const x = vx + (i - 4) * 10 * u + lookRnd(i, 12) * 3 * u, h = (5 + lookRnd(i, 13) * 3) * u;
    c.fillStyle = lookMix("#fff3dc", P.near, dark ? .62 : .12);
    c.fillRect(x, hz - h, 8 * u, h);
    lookShape(c, lookMix("#cf5d45", P.near, dark ? .55 : .1), null, 0, lookPoly([[x - 1.4 * u, hz - h], [x + 4 * u, hz - h - 5 * u], [x + 9.4 * u, hz - h]]));
    c.fillStyle = dark ? "#ffd980" : "#7a90ad";
    c.fillRect(x + 2.6 * u, hz - h + 2 * u, 2 * u, 2 * u);
  }
  c.fillStyle = lookMix("#fff3dc", P.near, dark ? .55 : .08);
  c.fillRect(vx + 2 * u, hz - 19 * u, 6 * u, 19 * u);
  lookShape(c, lookMix("#5fa592", P.near, .2), null, 0, lookPoly([[vx + u, hz - 19 * u], [vx + 5 * u, hz - 32 * u], [vx + 9 * u, hz - 19 * u]]));
  // Wasser mit Spiegelung
  c.fillStyle = lookGrad(c, 0, hz, 0, H, P.water[0], lookMix(P.water[0], P.water[1], .7), P.water[1], lookMix(P.water[1], P.water[2], .6), P.water[2]);
  c.fillRect(0, hz, W, H - hz);
  c.fillStyle = P.shore;
  c.globalAlpha = .32;
  c.fillRect(0, hz, W, 6 * u);
  c.globalAlpha = 1;
  lookShape(c, "rgba(255,255,255,.75)", null, 0, lookBox(0, hz - .4 * u, W, 1.2 * u, 0));
  for (let i = 0; i < 26; i++) { const t = i / 26, w = (10 + 46 * t) * u * (.6 + lookRnd(i, 21) * .7); lookShape(c, P.sun, null, 0, lookOval(sx + (lookRnd(i, 22) - .5) * 24 * u * (1 + t * 2), hz + 5 * u + t * t * H * .42, w / 2, (.7 + t * 1.6) * u)); if (i === 0) c.globalAlpha = .5; c.globalAlpha = .5 * (1 - t); }
  c.globalAlpha = 1;
  // Seerosen und Schilf rahmen das Bild
  const pad = (x, y, r, fl) => {
    lookShape(c, "rgba(15,45,95,.3)", null, 0, lookOval(x + r * .12, y + r * .16, r, r * .4));
    lookShape(c, lookGrad(c, x - r, y, x + r, y, lookMix("#a5dc6c", P.water[2], dark ? .5 : 0), lookMix("#3f9a55", P.water[2], dark ? .5 : 0)), lookMix("#1f5a42", P.water[2], .3), 1.6 * u, k => { k.moveTo(x, y); k.ellipse(x, y, r, r * .4, 0, .35, Math.PI * 2 - .15); k.closePath(); });
    if (fl) for (let q = 0; q < 7; q++) { const a = Math.PI + q * Math.PI / 6; lookShape(c, lookMix(q % 2 ? "#ffffff" : "#ffc2da", P.water[2], dark ? .35 : 0), "#b8517f", .9 * u, lookOval(x + Math.cos(a) * r * .24, y - r * .16 + Math.sin(a) * r * .2, r * .2, r * .1, a)); }
  };
  pad(W * .07, H * .4, 26 * u, true);
  pad(W * .17, H * .43, 17 * u, false);
  pad(W * .94, H * .52, 24 * u, false);
  pad(W * .86, H * .56, 15 * u, true);
}
function LookBackdrop() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d"), still = document.createElement("canvas"), clock = makeClock();
    let raf, want = "";
    const loop = now => {
      raf = requestAnimationFrame(loop);
      const fr = clock(now).frame, dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr), name = dayPhase().name;
      if (!W || !H) return;
      if (want !== W + "x" + H + name) {
        want = W + "x" + H + name;
        cv.width = still.width = W;
        cv.height = still.height = H;
        lookPaintLake(still.getContext("2d"), W, H, name);
      }
      const P = LOOK_SKY[name], hz = H * .235, u = Math.max(.7, Math.min(W, H) / 420);
      ctx.drawImage(still, 0, 0);
      // Wolken
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, hz * .62);
      ctx.clip();
      for (let i = 0; i < 4; i++) {
        const x = (lookRnd(i, 31) * W * 1.4 + fr * (.1 + i * .035) * u) % (W * 1.4) - W * .2, y = hz * (.12 + lookRnd(i, 32) * .3), k = (.55 + lookRnd(i, 33) * .5) * u;
        ctx.fillStyle = lookMix("#ffffff", P.sky[1], name === "Tag" ? .05 : .45);
        ctx.globalAlpha = .85;
        ctx.beginPath();
        [[0, 0, 12], [13, -5, 14], [28, 0, 12], [40, 3, 8], [-11, 3, 8]].forEach(b => { ctx.moveTo(x + (b[0] + b[2]) * k, y + b[1] * k); ctx.ellipse(x + b[0] * k, y + b[1] * k, b[2] * k, b[2] * k * .72, 0, 0, 7); });
        ctx.fill();
      }
      ctx.restore();
      // Wellen: vorne größer und langsamer
      ctx.lineCap = "round";
      for (let i = 0; i < 46; i++) {
        const t = lookRnd(i, 41), a = Math.sin(fr * .035 + i * 1.9);
        if (a < 0) continue;
        const y = hz + 8 * u + t * t * (H - hz), x = lookRnd(i, 42) * W + Math.sin(fr * .012 + i) * 10 * u, l = (5 + 22 * t) * u;
        ctx.strokeStyle = `rgba(255,255,255,${a * .5})`;
        ctx.lineWidth = (.9 + t * 1.5) * u;
        ctx.beginPath();
        ctx.moveTo(x - l, y);
        ctx.quadraticCurveTo(x, y - (1 + 4 * t) * u, x + l, y);
        ctx.stroke();
      }
      // Schilf wiegt sich am Rand
      const reed = (x, base, h, k) => {
        const s = Math.sin(fr * .02 + k) * 5 * u, d = name === "Nacht" || name === "Dämmerung" ? .5 : 0;
        lookShape(ctx, null, lookMix("#2c6b45", P.water[2], d), 3.4 * u, c => { c.moveTo(x, base); c.quadraticCurveTo(x, base - h * .5, x + s, base - h); });
        lookShape(ctx, null, lookMix("#79bd58", P.water[2], d), 1.8 * u, c => { c.moveTo(x, base); c.quadraticCurveTo(x, base - h * .5, x + s, base - h); });
        if (k % 2 === 0) lookShape(ctx, lookMix("#9a5f38", P.water[2], d), "#4b2d1d", 1.1 * u, lookOval(x + s * .9, base - h * .9, 3 * u, 9 * u, s * .008));
      };
      for (let k = 0; k < 6; k++) { reed(W - (4 + k * 8) * u, H * .47 + k * 2 * u, (74 - k * 8 + lookRnd(k, 51) * 12) * u, k); }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return React.createElement("canvas", { ref, style: { position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none" } });
}
/* Wasserringe unter einem Aquariummon */
function LookStand({ size }) {
  const ring = (d, k) => React.createElement("div", { key: k, style: { position: "absolute", inset: 0, borderRadius: "50%", border: "2.5px solid rgba(255,255,255,.9)", animation: "lkRing 2.7s linear infinite", animationDelay: d + "s" } });
  return React.createElement("div", { style: { position: "absolute", left: "50%", bottom: -size * .13, width: size * 1.12, height: size * .3, marginLeft: -size * .56, pointerEvents: "none" } },
    React.createElement("div", { style: { position: "absolute", inset: "8%", borderRadius: "50%", background: "radial-gradient(closest-side,rgba(14,50,110,.5),rgba(14,50,110,.18) 70%,transparent)" } }), ring(0, 1), ring(-.9, 2), ring(-1.8, 3));
}
const lookPanel = { background: "none", border: "0 solid transparent", backdropFilter: "none", overflow: "visible", padding: "4px clamp(12px, 15vw - 60px, 300px)" };
const lookCard = { background: "linear-gradient(#fffdf5,#f3ead6)", border: "2px solid #233a63", borderRadius: 16, boxShadow: "0 4px 0 rgba(35,58,99,.55)", padding: "8px 12px", color: "#1d2c4d" };
const lookMonSize = (kw, kh) => Math.max(80, Math.min(300, window.innerWidth / kw, window.innerHeight / (window.innerHeight < 480 ? 4.8 : kh)));
/* Knopf im Kampf: Farbe sagt, was er tut */
const LOOK_BTN = { attack: ["#d9f1ff", "#7cc7f2"], buff: ["#efe2ff", "#bd9cf0"], swap: ["#fffdf5", "#e6dcc4"], item: ["#fff1c4", "#f7c64f"], catch: ["#dcf7cf", "#84cf74"] };
const lookBtn = k => ({ background: `linear-gradient(${LOOK_BTN[k].join(",")})` });
/* Namensschild mit Lebensbalken */
function LookCard({ mon, extra, right }) {
  const E = React.createElement, p = Math.round(mon.hp / mon.maxHp * 100);
  return E("div", { style: { ...lookCard, minWidth: "min(42vw,230px)", textAlign: "left" } },
    extra && E("div", { style: { ...TXT(13), color: "#b23a3a", fontWeight: 600 } }, extra),
    E("div", { style: { display: "flex", justifyContent: "space-between", gap: 8, alignItems: "baseline" } },
      E("span", { style: { ...TXT(17), fontWeight: 700 } }, mon.partner ? "❤️ " : "", mon.shiny ? "✨ " : "", monLabel(mon)),
      E("span", { style: { ...TXT(13), fontWeight: 700, color: "#5a6a8c" } }, "Lv ", mon.level || 1)),
    E("div", { style: { height: 13, background: "#cfd6df", border: "2px solid #233a63", borderRadius: 8, overflow: "hidden", margin: "4px 0 3px" } },
      E("div", { style: { height: "100%", width: p + "%", borderRadius: 5, transition: "width .35s", background: p > 60 ? "linear-gradient(#a6ec7c,#4fb950)" : p > 30 ? "linear-gradient(#ffe07a,#f0a52e)" : "linear-gradient(#ff9d8a,#dc4438)" } })),
    E("div", { style: { ...TXT(13), color: "#4a5a7c", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0 8px" } }, E("span", { className: "amon-type" }, mon.type), E("span", { style: { whiteSpace: "nowrap" } }, right), E("span", { style: { fontWeight: 600 } }, mon.hp, "/", mon.maxHp)));
}
