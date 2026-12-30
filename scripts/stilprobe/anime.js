/* ═══ STILPROBE ANIME: große Augen, harte Schatten, Energie und Nahaufnahmen ═══ */
const anStar = (cx, cy, r1, r2, n, seed = 1) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? r2 : r1 * (.78 + lookRnd(i, seed) * .4); d += (i ? "L" : "M") + (cx + Math.cos(a) * r).toFixed(1) + "," + (cy + Math.sin(a) * r).toFixed(1); } return d + "Z"; };
/* Auge: hoch, glänzend, mit kräftigem Lidstrich. mad 0…1 zieht die Braue herunter */
const anEye = (i, x, y, rx, ry, a, b, line, mad) => `<defs>${lookLin(i + "e", 0, 0, 0, 1, a, b, "#ffffff")}<clipPath id="${i}ec"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath></defs>
  <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff"/>
  <g clip-path="url(#${i}ec)"><ellipse cx="${x - rx * .14}" cy="${y + ry * .1}" rx="${rx * .8}" ry="${ry * .92}" fill="${a}"/><ellipse cx="${x - rx * .14}" cy="${y + ry * .2}" rx="${rx * .66}" ry="${ry * .76}" fill="url(#${i}e)"/>
    <ellipse cx="${x - rx * .16}" cy="${y + ry * .02}" rx="${rx * .32}" ry="${ry * .46}" fill="#0c0820"/><path d="M${x - rx * 1.2},${y - ry * 1.2} h${rx * 2.4} v${ry * .55} q${-rx * 1.2},${-ry * .3} ${-rx * 2.4},0 Z" fill="#0c0820" opacity=".35"/>
    <ellipse cx="${x - rx * .42}" cy="${y - ry * .36}" rx="${rx * .34}" ry="${ry * .27}" fill="#fff"/><ellipse cx="${x + rx * .26}" cy="${y + ry * .5}" rx="${rx * .2}" ry="${ry * .16}" fill="#fff"/><path d="M${x - rx * .7},${y + ry * .72} q${rx * .5},${ry * .3} ${rx},${-ry * .02}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".8"/></g>
  <ellipse class="lk-eye" cx="${x}" cy="${y}" rx="${rx + .6}" ry="${ry + .6}" fill="${b}"/>
  <path d="M${x - rx * 1.12},${y - ry * .3} C${x - rx * .8},${y - ry * 1.22} ${x + rx * .7},${y - ry * 1.28} ${x + rx * 1.06},${y - ry * .2} L${x + rx * 1.55},${y - ry * .62} C${x + rx * .9},${y - ry * 1.62} ${x - rx * .8},${y - ry * 1.5} ${x - rx * 1.12},${y - ry * .3} Z" fill="${line}"/>
  <path d="M${x - rx * .6},${y + ry * 1.02} q${rx * .6},${ry * .16} ${rx * 1.2},${-ry * .04}" fill="none" stroke="${line}" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M${x - rx * 1.3},${y - ry * (1.5 - mad * .55)} L${x + rx * 1.35},${y - ry * (1.95 - mad * .1)} L${x + rx * 1.1},${y - ry * (1.62 - mad * .1)} L${x - rx * 1.2},${y - ry * (1.28 - mad * .55)} Z" fill="${line}"/>`;
const anAura = (i, a, b) => `<defs>${lookRad(i + "a", .5, .5, .5, a, a, b)}</defs><g class="an-aura"><path d="${anStar(60, 48, 72, 44, 15, 3)}" fill="${b}" opacity=".55"/><path d="${anStar(60, 48, 60, 40, 13, 8)}" fill="url(#${i}a)" opacity=".75"/></g>`;
const ANIME_ART = {
  karpfi: i => {
    const L = "#0c1450", body = "M8,50 C9,26 30,10 56,14 C78,17 90,34 97,47 C89,66 72,82 47,81 C24,80 9,68 8,50 Z";
    return anAura(i, "#8ff4ff", "#2c8bff") + `<defs><clipPath id="${i}c"><path d="${body}"/></clipPath></defs>
    <g class="lk-tail" style="transform-origin:90px 47px"><path d="M88,47 L112,10 L110,29 L126,20 L115,40 L131,48 L114,54 L125,74 L109,64 L108,86 Z" fill="#ff7a1c" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M94,46 L108,24 L106,36 L117,31 L109,45 L120,48 L107,50 Z" fill="#ffd23e"/></g>
    <path d="M30,24 L22,2 L40,11 L46,-12 L60,7 L78,-6 L77,14 L92,12 L80,30 Z" fill="#ff7a1c" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M36,20 L33,9 L43,15 L49,-1 L59,13 L72,3 L71,18 Z" fill="#ffd23e"/>
    <path d="${body}" fill="#2f9bff"/>
    <g clip-path="url(#${i}c)"><path d="M0,58 C22,64 44,48 62,54 C76,58 88,44 100,36 L100,96 L0,96 Z" fill="#1550d8"/><path d="M4,66 C26,78 56,74 80,60 C70,86 24,92 4,74 Z" fill="#c9f4ff"/><path d="M20,32 C28,18 48,14 66,20 L58,24 C44,20 32,24 25,36 Z" fill="#fff"/><path d="M70,23 L78,27 L75,30 L67,26 Z" fill="#fff"/><path d="M58,34 l9,4 l-7,5 Z M70,38 l9,4 l-7,5 Z M62,46 l8,3 l-6,5 Z M75,50 l8,2 l-6,5 Z" fill="#8be2ff"/></g>
    <path d="${body}" fill="none" stroke="${L}" stroke-width="3.4"/>
    <g class="lk-fin" style="transform-origin:52px 62px"><path d="M50,58 L78,62 L69,67 L82,78 L66,76 L66,90 L48,70 Z" fill="#ff7a1c" stroke="${L}" stroke-width="2.8" stroke-linejoin="round"/><path d="M54,62 L68,64 L62,68 L70,74 L58,71 Z" fill="#ffd23e"/></g>
    <path d="M12,64 C2,70 -2,82 6,94 M20,69 C14,78 16,88 26,95" fill="none" stroke="${L}" stroke-width="6.4" stroke-linecap="round"/><path d="M12,64 C2,70 -2,82 6,94 M20,69 C14,78 16,88 26,95" fill="none" stroke="#ffd23e" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M12,61 Q22,68 38,61 Q32,74 22,72 Q15,70 12,61 Z" fill="#a3163f" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/><path d="M28,65.4 L34,63.4 L31.6,69 Z" fill="#fff"/>
    <path d="M42,57 l3,-4 M46,58 l3,-4 M50,58 l2.4,-3.4" stroke="#ff5a7a" stroke-width="1.8" stroke-linecap="round"/>
    ${anEye(i, 28, 43, 11, 14, "#a83200", "#ffb01c", L, .8)}`;
  },
  hechtus: i => {
    const L = "#052a26", body = "M-4,56 C10,46 22,38 36,30 C56,20 82,26 100,43 C82,64 56,72 34,68 C20,66 6,64 -2,62 Z";
    return anAura(i, "#e2ff6a", "#1fd36a") + `<defs><clipPath id="${i}c"><path d="${body}"/></clipPath></defs>
    <g class="lk-tail" style="transform-origin:94px 44px"><path d="M93,44 L112,8 L112,30 L130,24 L117,42 L132,54 L115,54 L120,80 L103,62 Z" fill="#ffb21a" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M99,43 L109,25 L108,37 L119,34 L110,44 L119,50 L107,50 Z" fill="#fff08a"/></g>
    <path d="M46,28 L44,8 L56,18 L62,-4 L74,14 L90,0 L88,20 L100,20 L90,38 Z" fill="#ffb21a" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M53,24 L52,16 L60,22 L64,8 L73,20 L83,12 L82,26 Z" fill="#fff08a"/>
    <path d="M66,64 L76,90 L80,74 L94,82 L88,56 Z" fill="#ffb21a" stroke="${L}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="${body}" fill="#27d95f"/>
    <g clip-path="url(#${i}c)"><path d="M-6,58 C20,60 40,44 62,52 C78,56 90,46 102,40 L102,90 L-6,90 Z" fill="#0b8f5a"/><path d="M-6,62 C20,70 50,72 78,58 C60,78 10,78 -6,66 Z" fill="#efffc2"/><path d="M4,50 C16,42 28,34 42,29 C54,25 66,26 74,28 L66,31 C52,30 40,35 30,41 C22,46 12,51 6,54 Z" fill="#fff"/><path d="M58,32 L70,36 L62,39 L76,45 L60,44 L66,49 L52,44 L60,40 L50,37 Z" fill="#f4ff5a" stroke="${L}" stroke-width="1.2" stroke-linejoin="round"/><path d="M80,34 L88,39 L82,41 L90,46 L79,45 Z" fill="#f4ff5a"/></g>
    <path d="${body}" fill="none" stroke="${L}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M-3,58 C10,60 24,60 38,53 C34,64 16,68 -1,62 Z" fill="#8c1038" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/><path d="M2,58.8 l3,5.4 l3.6,-5 M11,59.6 l3,5.6 l3.8,-5.8 M20,59 l3,5 l3.6,-6 M28.6,57 l2.4,4 l3,-5.6" fill="#fff" stroke="${L}" stroke-width="1.2" stroke-linejoin="round"/>
    <g class="lk-fin" style="transform-origin:52px 62px"><path d="M48,58 L72,64 L64,68 L76,82 L60,77 L58,90 L45,68 Z" fill="#ffb21a" stroke="${L}" stroke-width="2.8" stroke-linejoin="round"/></g>
    ${anEye(i, 35, 41, 8, 9.4, "#8a0f1f", "#ff4a2e", L, 1.25)}`;
  },
  eisvogi: i => {
    const L = "#0a1f5c", head = "M22,38 C20,18 36,4 54,6 C70,8 78,22 74,38 C70,54 54,60 40,57 C28,54 22,48 22,38 Z", bod = "M46,38 C66,36 86,46 92,62 C90,76 76,86 60,84 C44,82 36,70 38,56 Z";
    return anAura(i, "#ffe27a", "#ff7a2a") + `<defs><clipPath id="${i}h"><path d="${head}"/></clipPath><clipPath id="${i}b"><path d="${bod}"/></clipPath></defs>
    <g class="lk-tail" style="transform-origin:86px 62px"><path d="M84,56 L122,58 L108,65 L120,74 L102,73 L108,86 L80,72 Z" fill="#1564ff" stroke="${L}" stroke-width="3" stroke-linejoin="round"/></g>
    <path d="${bod}" fill="#ff9a2a"/><g clip-path="url(#${i}b)"><path d="M34,70 C54,76 76,66 96,56 L96,92 L34,92 Z" fill="#e4501a"/></g><path d="${bod}" fill="none" stroke="${L}" stroke-width="3.2"/>
    <path d="M52,82 L46,94 M52,82 L55,95 M66,83 L62,95 M66,83 L71,94" stroke="${L}" stroke-width="5" stroke-linecap="round"/><path d="M52,82 L46,94 M52,82 L55,95 M66,83 L62,95 M66,83 L71,94" stroke="#ffcf3e" stroke-width="2.4" stroke-linecap="round"/>
    <g class="lk-fin" style="transform-origin:62px 50px"><path d="M56,46 L98,16 L92,32 L112,26 L101,41 L118,42 L102,54 L110,64 L86,68 L64,62 Z" fill="#12c4f0" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M66,56 L104,43 L94,54 L100,60 L84,63 Z" fill="#1564ff"/><path d="M64,48 L88,31 L84,41 L70,51 Z" fill="#c4fbff"/></g>
    <g class="lk-tail" style="transform-origin:64px 52px"><path d="M62,52 L98,72 L90,76 L112,92 L84,86 L56,62 Z" fill="#ff2e55" stroke="${L}" stroke-width="2.8" stroke-linejoin="round"/></g>
    <path d="M44,8 L50,-14 L58,2 L74,-12 L73,6 L92,2 L82,16 L96,22 L76,30 Z" fill="#12c4f0" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M52,6 L54,-4 L60,8 L69,-1 L69,11 L80,9 L73,19 Z" fill="#c4fbff"/>
    <path d="M26,33 L-12,42 L-4,45 L28,50 Z" fill="#2a3470" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M-4,45 L28,50 L28,44 Z" fill="#ff7a2a"/><path d="M-4,41 L22,35.6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    <path d="${head}" fill="#12b4f4"/><g clip-path="url(#${i}h)"><path d="M18,48 C34,40 52,46 60,56 C54,66 28,66 18,56 Z" fill="#ff9a2a"/><path d="M58,44 C64,38 74,40 78,44 C74,56 64,60 56,56 Z" fill="#fff"/><path d="M76,16 C70,30 72,44 62,58 L84,58 L84,12 Z" fill="#1564ff"/><path d="M26,26 C32,12 48,8 60,12 C48,14 38,20 32,30 Z" fill="#fff"/></g><path d="${head}" fill="none" stroke="${L}" stroke-width="3.4"/>
    <path d="M38,56 C50,64 66,60 73,46 L80,54 C74,68 52,74 36,64 Z" fill="#ff2e55" stroke="${L}" stroke-width="2.8" stroke-linejoin="round"/>
    ${anEye(i, 41, 33, 10, 13, "#0a4a3c", "#22e0a0", L, .6)}`;
  }
};
/* ── Kulisse: Wolkentürme, Lichtstrahlen, Funkeln ── */
const AN_SKY = {
  "Tag": { sky: ["#0a4fd8", "#19a5ff", "#aef2ff"], cloud: ["#ffffff", "#bfe2ff", "#7fb0f0"], sea: ["#7ff6ff", "#12a8f0", "#0a48c0"], land: "#138a6e", ray: "255,255,255", petal: "#ffb3d6" },
  "Abendrot": { sky: ["#3a0f8c", "#ff2e7e", "#ffd23e"], cloud: ["#fff0b8", "#ff8a7a", "#a8329a"], sea: ["#ffd23e", "#ff4a7e", "#4a1296"], land: "#4a1a70", ray: "255,226,120", petal: "#ffe27a" },
  "Nacht": { sky: ["#050828", "#1c1a80", "#6a3ae0"], cloud: ["#8a9aff", "#4a48c0", "#24207a"], sea: ["#8a8aff", "#2430b0", "#070a3a"], land: "#0c1048", ray: "170,190,255", petal: "#9ff4ff" }
};
const anPal = () => AN_SKY[dayPhase().name] || AN_SKY.Tag;
function anPaint(c, W, H) {
  const P = anPal(), n = dayPhase().name, hz = H * .3, u = Math.max(.7, Math.min(W, H) / 420), night = n === "Nacht";
  c.fillStyle = lookGrad(c, 0, 0, 0, hz, ...P.sky);
  c.fillRect(0, 0, W, hz + 2);
  if (night) {
    c.save(); c.translate(W * .5, hz * .45); c.rotate(-.5);
    for (let i = 0; i < 260; i++) { const x = (lookRnd(i, 1) - .5) * W * 1.6, y = (lookRnd(i, 2) - .5) * (lookRnd(i, 3)) * hz * 1.1; c.fillStyle = `rgba(${i % 3 ? "255,255,255" : "255,170,250"},${.3 + lookRnd(i, 4) * .7})`; c.beginPath(); c.arc(x, y, (.4 + lookRnd(i, 5) * 1.5) * u, 0, 7); c.fill(); }
    c.restore();
    lookGlow(c, W * .24, hz * .5, 190 * u, "150,170,255", .75); lookShape(c, "#fbf6ff", null, 0, lookOval(W * .24, hz * .5, 44 * u)); [[-14, -10, 9], [12, 12, 12], [16, -16, 6], [-10, 18, 7]].forEach(m => lookShape(c, "#dcd8fa", null, 0, lookOval(W * .24 + m[0] * u, hz * .5 + m[1] * u, m[2] * u)));
  } else { lookGlow(c, W * .24, hz * .3, 230 * u, P.ray, .95); lookShape(c, "#fff", null, 0, lookOval(W * .24, hz * .3, 26 * u)); }
  // Wolkentürme mit harten Schattenkanten
  const tower = (x, base, s, seed) => {
    const b = []; for (let i = 0; i < 16; i++) { const t = i / 16; b.push([x + (lookRnd(i, seed) - .5) * s * 1.5 * (1 - t * .72), base - t * s * 1.35, s * (.34 - t * .17) * (.8 + lookRnd(i, seed, 2) * .5)]); }
    [[2, 0, 0, 1], [1, -.05, -.05, .93], [0, -.12, -.14, .74]].forEach(([k, dx, dy, m]) => { c.fillStyle = P.cloud[k]; c.beginPath(); b.forEach(q => { const X = q[0] + dx * s, Y = q[1] + dy * s; c.moveTo(X + q[2] * m, Y); c.arc(X, Y, q[2] * m, 0, 7); }); c.fill(); });
  };
  c.save(); c.beginPath(); c.rect(0, 0, W, hz); c.clip();
  for (let i = 0; i * 95 * u < W + 90 * u; i++) tower(i * 95 * u + (lookRnd(i, 40) - .5) * 40 * u, hz + 8 * u, (46 + lookRnd(i, 41) * 44) * u, i + 60);
  tower(W * .82, hz + 10 * u, 128 * u, 9);
  c.restore();
  // Ufer als scharfe Silhouette
  c.fillStyle = P.land; c.beginPath(); c.moveTo(0, hz + 3 * u);
  for (let x = 0, i = 0; x <= W + 12 * u; x += 9 * u, i++) { const near = Math.abs(x - W * .5) < 60 * u; c.lineTo(x, hz - (near ? 5 + (i % 2) * 9 : 5 + lookRnd(i, 70) * 8) * u); }
  c.lineTo(W, hz + 3 * u); c.fill();
  lookShape(c, P.land, null, 0, lookPoly([[W * .5 - 5 * u, hz], [W * .5 - 5 * u, hz - 26 * u], [W * .5, hz - 44 * u], [W * .5 + 5 * u, hz - 26 * u], [W * .5 + 5 * u, hz]]));
  c.fillStyle = lookGrad(c, 0, hz, 0, H, ...P.sea); c.fillRect(0, hz, W, H - hz);
  for (let i = 0; i < 70; i++) { const t = Math.pow(lookRnd(i, 80), 1.6), y = hz + 4 * u + t * (H - hz), l = (8 + 90 * t) * u, x = lookRnd(i, 81) * W, h = (1 + 7 * t) * u; lookShape(c, i % 3 ? "rgba(255,255,255,.5)" : P.sea[2] + "66", null, 0, lookPoly([[x - l, y], [x - l * .2, y - h], [x + l, y], [x + l * .1, y + h * .6]])); }
}
function AnimeBackdrop() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d"), still = document.createElement("canvas"), clock = makeClock();
    let raf, want = "";
    const loop = now => {
      raf = requestAnimationFrame(loop);
      const fr = clock(now).frame, d = Math.min(2, window.devicePixelRatio || 1), W = Math.round(cv.clientWidth * d), H = Math.round(cv.clientHeight * d), P = anPal();
      if (!W || !H) return;
      if (want !== W + "x" + H + LOOK.hour) { want = W + "x" + H + LOOK.hour; cv.width = still.width = W; cv.height = still.height = H; anPaint(still.getContext("2d"), W, H); }
      const u = Math.max(.7, Math.min(W, H) / 420), hz = H * .3;
      ctx.drawImage(still, 0, 0);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 9; i++) { const a = .35 + i * .19 + Math.sin(fr * .004 + i) * .05, w = .035 + lookRnd(i, 5) * .04, R = W + H; ctx.fillStyle = `rgba(${P.ray},${.07 + Math.sin(fr * .02 + i * 2) * .035})`; ctx.beginPath(); ctx.moveTo(W * .24, hz * .35); ctx.lineTo(W * .24 + Math.cos(a - w) * R, hz * .35 + Math.sin(a - w) * R); ctx.lineTo(W * .24 + Math.cos(a + w) * R, hz * .35 + Math.sin(a + w) * R); ctx.fill(); }
      for (let i = 0; i < 26; i++) { const s = Math.sin(fr * .07 + i * 2.3); if (s < .2) continue; const x = lookRnd(i, 90) * W, y = hz + 6 * u + Math.pow(lookRnd(i, 91), 1.5) * (H - hz) * .8, r = s * (4 + lookRnd(i, 92) * 9) * u; ctx.fillStyle = "#fff"; ctx.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? r * .16 : r; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.fill(); }
      ctx.globalCompositeOperation = "source-over";
      anPetals(ctx, W, H, fr, u, P.petal);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return React.createElement("canvas", { ref, style: { position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none" } });
}
function anPetals(ctx, W, H, fr, u, col) {
  for (let i = 0; i < 20; i++) {
    const sp = .6 + lookRnd(i, 3) * 1.3, x = W * 1.1 - (lookRnd(i, 1) * W * 1.2 + fr * sp * 1.7 * u) % (W * 1.2), y = (lookRnd(i, 2) * H + fr * sp * .8 * u) % (H * 1.1) - H * .05, r = (3 + lookRnd(i, 4) * 3.4) * u;
    ctx.save(); ctx.translate(x, y); ctx.rotate(fr * .03 * sp + i); ctx.scale(1, .45 + Math.abs(Math.sin(fr * .05 + i)) * .55); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-r, 0); ctx.quadraticCurveTo(0, -r, r, 0); ctx.quadraticCurveTo(0, r, -r, 0); ctx.fill(); ctx.restore();
  }
}
/* ── Angriffe: Nahaufnahme, Geschwindigkeitslinien, Treffer ── */
const AN_WORD = ["WUMMS!", "ZACK!", "KRACH!", "PLATSCH!"];
const FXC = { anime: { bg: k => k === "karpfi" ? "#1550d8" : k === "hechtus" ? "#0b8f5a" : "#e4501a", words: AN_WORD, hit: ["#0c0820", "#ffd23e", "#ffffff"], num: "#ff2e55", sub: "#ffd23e" } };
FXC.now = FXC.anime;
function AnimeFx({ anim, pm, em }) {
  const E = React.createElement, F = FXC.now, [cut, setCut] = useState(null), n = useRef(0);
  useEffect(() => {
    if (!anim || anim.phase !== 1) return;
    const me = anim.side === "p";
    setCut({ id: ++n.current, me, mon: me ? pm : em, name: anim.moveName, buff: anim.isBuff });
    const t = setTimeout(() => setCut(null), 1050);
    return () => clearTimeout(t);
  }, [anim && anim.side, anim && anim.moveName, anim && anim.phase === 1]);
  const me = cut && cut.me, w = window.innerWidth, big = Math.max(560, w * .85), h = Math.min(190, window.innerHeight * .24);
  const hit = anim && anim.phase === 2 && anim.dmg > 0, onE = anim && anim.side === "p";
  return E("div", { style: { position: "absolute", inset: 0, zIndex: 20, pointerEvents: "none", overflow: "hidden" } },
    cut && E("div", { key: cut.id, style: { position: "absolute", left: "-6%", right: "-6%", top: "33%", height: h, overflow: "hidden", transform: "rotate(-5deg)", borderTop: "5px solid #fff", borderBottom: "5px solid #fff", boxShadow: "0 0 0 4px #0c0820", background: F.bg(cut.mon.key), animation: `anCut${me ? "L" : "R"} 1.05s cubic-bezier(.1,.9,.2,1) both` } },
      E("div", { style: { position: "absolute", inset: "0 -200px", background: "repeating-linear-gradient(90deg,transparent 0 60px,rgba(255,255,255,.4) 60px 150px,transparent 150px 210px),repeating-linear-gradient(0deg,transparent 0 9px,rgba(255,255,255,.28) 9px 11px,transparent 11px 23px)", maskImage: "repeating-linear-gradient(0deg,#000 0 4px,transparent 4px 13px)", WebkitMaskImage: "repeating-linear-gradient(0deg,#000 0 4px,transparent 4px 13px)", animation: `anRush .3s linear infinite ${me ? "" : "reverse"}` } }),
      E("div", { style: { position: "absolute", top: h / 2 - big * .8 * .43, [me ? "right" : "left"]: big * (me ? -.02 : -.1) } }, E(LookMon, { monKey: cut.mon.key, size: big, flip: me })),
      E("div", { style: { ...anType, position: "absolute", [me ? "left" : "right"]: "9%", bottom: 6, fontSize: Math.min(58, w * .088), animation: "anName .35s .12s cubic-bezier(.1,1.6,.4,1) both" } }, cut.name + "!")),
    hit && E("div", { key: "h" + n.current, style: { position: "absolute", [onE ? "right" : "left"]: "4%", top: onE ? "4%" : "36%", width: "min(46vw,330px)", height: "min(46vw,330px)" } },
      E("svg", { viewBox: "0 0 200 200", style: { position: "absolute", inset: 0, overflow: "visible", animation: "anHit .6s cubic-bezier(.1,1.5,.4,1) both" } }, E("path", { d: anStar(100, 100, 118, 58, 13, 5), fill: F.hit[0] }), E("path", { d: anStar(100, 100, 106, 54, 13, 5), fill: F.hit[1] }), E("path", { d: anStar(100, 100, 74, 40, 11, 7), fill: F.hit[2] })),
      E("div", { style: { ...anType, position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: F.num, WebkitTextStroke: "7px " + (F.numStroke || "#0c0820"), fontSize: "min(13vw,84px)", animation: "anHit .6s cubic-bezier(.1,1.5,.4,1) both" } }, anim.dmg, E("div", { style: { fontSize: F.words[anim.dmg % 4].length > 9 ? "min(4.6vw,28px)" : "min(6vw,36px)", color: F.sub, WebkitTextStroke: "7px #0c0820" } }, F.words[anim.dmg % 4]))));
}
const anType = { fontFamily: "Impact,'Arial Black',system-ui,sans-serif", fontWeight: 900, fontStyle: "italic", lineHeight: 1, color: "#fff", whiteSpace: "nowrap", WebkitTextStroke: "7px #0c0820", paintOrder: "stroke fill", textTransform: "uppercase" };
const ANIME_CSS = `
@keyframes anCutL{0%{transform:translateX(-105%) rotate(-5deg)}22%,72%{transform:none;transform:rotate(-5deg)}100%{transform:translateX(105%) rotate(-5deg)}}
@keyframes anCutR{0%{transform:translateX(105%) rotate(-5deg)}22%,72%{transform:rotate(-5deg)}100%{transform:translateX(-105%) rotate(-5deg)}}
@keyframes anRush{from{transform:translateX(0)}to{transform:translateX(-210px)}}
@keyframes anName{from{transform:scale(2.6);opacity:0}to{transform:none;opacity:1}}
@keyframes anHit{0%{transform:scale(.2) rotate(-20deg);opacity:0}30%{opacity:1}60%{transform:none}100%{transform:scale(1.04)}}
@keyframes anAura{0%{transform:scale(.86) rotate(0)}50%{transform:scale(1.04) rotate(6deg)}100%{transform:scale(.9) rotate(-5deg)}}
@keyframes anShake{0%,100%{transform:none}20%{transform:translate(-9px,5px)}40%{transform:translate(8px,-6px)}60%{transform:translate(-6px,-3px)}80%{transform:translate(4px,4px)}}
.an-aura{transform-box:fill-box;transform-origin:center;display:none}.lk-live .an-aura{display:block;animation:anAura .42s steps(4) infinite alternate}
.pb-anime .lk-btn{border-radius:5px;transform:skewX(-9deg);font-weight:900;font-style:italic;border:3px solid #0c0820;box-shadow:5px 5px 0 #0c0820;color:#fff;-webkit-text-stroke:4px #0c0820;paint-order:stroke fill;letter-spacing:.3px}
.pb-anime .lk-btn:active{transform:skewX(-9deg) translate(3px,3px);box-shadow:2px 2px 0 #0c0820}
.pb-anime.pb-stadt canvas{filter:saturate(1.55) contrast(1.1)}
@media (prefers-reduced-motion:reduce){.an-aura{animation:none!important}}`;
const ANIME_CARD = { background: "linear-gradient(100deg,#fff 62%,#ffe23e 62.4%)", border: "3px solid #0c0820", borderRadius: 5, boxShadow: "6px 6px 0 #0c0820", padding: "7px 14px 7px 12px", color: "#0c0820" };
const ANIME_BTN = { attack: ["#3ac6ff", "#1a5cf0"], buff: ["#e07aff", "#7a2cf0"], swap: ["#aab6d8", "#59668f"], item: ["#ffd23e", "#ff8a1c"], catch: ["#6aff8a", "#0fae5a"] };
/* ── Stadt: kräftige Farben, Lichtbahnen, Blüten ── */
function animeGrade(ctx, W, H, fr) {
  const P = anPal(), night = dayPhase().name === "Nacht";
  ctx.save();
  ctx.globalCompositeOperation = "overlay"; ctx.fillStyle = lookGrad(ctx, 0, 0, W, H, night ? "#7a5cff" : "#fff2a0", night ? "#2430ff" : "#ff9ac0", night ? "#ff4ae0" : "#3a8aff"); ctx.globalAlpha = night ? .4 : .26; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) { const x = (i * .24 - .3) * W + Math.sin(fr * .006 + i) * 14, w = (.03 + lookRnd(i, 8) * .06) * W; ctx.fillStyle = lookGrad(ctx, 0, 0, 0, H, `rgba(${P.ray},${.1 + Math.sin(fr * .02 + i * 2) * .04})`, `rgba(${P.ray},0)`); ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + w, 0); ctx.lineTo(x + w + H * .6, H); ctx.lineTo(x + H * .6 - w, H); ctx.fill(); }
  ctx.globalCompositeOperation = "source-over";
  anPetals(ctx, W, H, fr, Math.min(W, H) / 420, P.petal);
  ctx.restore();
}
/* ── Spielfigur: großer Kopf, Stachelhaar, wehender Schal ── */
function drawAnimePlayer(ctx, px, py, facing, moving, fr) {
  const L = "#0c0820", side = facing === "left" || facing === "right", back = facing === "up", t = fr * .3, sw = moving ? Math.sin(t) : 0;
  ctx.fillStyle = "rgba(20,10,70,.4)"; ctx.beginPath(); ctx.ellipse(px + 3, py + 13, 13, 4.4, 0, 0, 7); ctx.fill();
  if (moving) { // Staub und Tempolinien
    const bx = facing === "left" ? 1 : facing === "right" ? -1 : 0, by = facing === "up" ? 1 : facing === "down" ? -1 : 0;
    for (let i = 0; i < 5; i++) { const q = (fr * .06 + i / 5) % 1; lookShape(ctx, `rgba(255,255,255,${.85 * (1 - q)})`, `rgba(12,8,32,${.5 * (1 - q)})`, .8, lookOval(px + bx * (8 + q * 26) + (lookRnd(i, 1) - .5) * 12, py + 12 + by * q * 18 - q * 7, 3 + q * 4)); }
    if (side) for (let i = 0; i < 4; i++) lookShape(ctx, null, "rgba(255,255,255,.85)", 1.3, c => { const y = py - 26 + i * 10, o = 16 + (fr * 5 + i * 13) % 16; c.moveTo(px + bx * o, y); c.lineTo(px + bx * (o + 18), y); });
  }
  ctx.save(); ctx.translate(px, py + 1 - (moving ? Math.abs(Math.cos(t)) * 3 : Math.sin(fr * .06) * .6)); if (facing === "left") ctx.scale(-1, 1);
  if (side && moving) ctx.rotate(.16);
  const s = (f, p, w = 1.4) => lookShape(ctx, f, L, w, p);
  // Schal weht nach hinten
  const wv = Math.sin(fr * .16) * 3, sx = side ? -1 : back ? .3 : -.75;
  s("#ff2e55", c => { c.moveTo(-1, -12); c.quadraticCurveTo(sx * 14, -14 + wv, sx * 27, -6 - wv); c.lineTo(sx * 24, -1 - wv); c.lineTo(sx * 28, 4 - wv); c.quadraticCurveTo(sx * 13, -5 + wv, 1, -7); c.closePath(); });
  for (const k of [-1, 1]) { const x = side ? k * sw * 6 - 2.6 : k * 3.9 - 2.6, up = side ? 0 : Math.max(0, k * sw) * 4; s("#26306e", lookBox(x, 1, 5.2, 8 - up, 1.4)); s("#ff7a1c", lookBox(x - 1, 7.4 - up, side ? 8.6 : 7.2, 5, 2)); }
  s("#1f8bff", c => { c.moveTo(-6, -11); c.lineTo(-8, 3.4); c.lineTo(8, 3.4); c.lineTo(6, -11); c.closePath(); });
  lookShape(ctx, "#0f4fc0", null, 0, lookPoly([[1.5, -10.4], [5.6, -10.4], [7.2, 2.8], [3, 2.8]]));
  if (!back) lookShape(ctx, null, "#ffe23e", 1.8, c => { c.moveTo(-6.6, -3); c.lineTo(6.8, -3); });
  const arm = (x, a) => { ctx.save(); ctx.translate(x, -8); ctx.rotate(a); s("#1f8bff", lookBox(-2.4, 0, 4.8, 8, 2)); s("#ffd9b3", lookOval(0, 9.2, 2.6)); ctx.restore(); };
  if (side) arm(0, -sw * 1.1); else { arm(-8, sw * .6 + .2); arm(8, sw * .6 - .2); }
  s("#ff2e55", lookBox(-6.6, -14, 13.2, 4.6, 2));
  s(back ? "#ff9a1c" : "#ffdfc0", lookOval(0, -21, 10.6, 10));
  if (!back) {
    lookShape(ctx, "#f2b48c", null, 0, c => { c.moveTo(-9.6, -24); c.lineTo(-3, -19.6); c.lineTo(3, -23); c.lineTo(9.6, -20); c.lineTo(9, -27); c.lineTo(-9, -28); c.closePath(); });
    (side ? [4.2] : [-4.4, 4.4]).forEach(x => {
      if (fr % 200 < 6) return lookShape(ctx, null, L, 1.5, c => { c.moveTo(x - 2.4, -18); c.lineTo(x + 2.4, -18); });
      lookShape(ctx, "#fff", null, 0, lookOval(x, -18.6, 2.7, 3.9)); lookShape(ctx, "#0f7a5a", null, 0, lookOval(x, -18.2, 2.1, 3.3)); lookShape(ctx, "#4affb0", null, 0, lookOval(x, -16.8, 1.5, 1.7)); lookShape(ctx, L, null, 0, lookOval(x, -18.6, 1, 1.7)); lookShape(ctx, "#fff", null, 0, lookOval(x - .8, -20, .95, 1.1));
      lookShape(ctx, null, L, 1.5, c => { c.moveTo(x - 2.9, -20.6); c.quadraticCurveTo(x, -23.6, x + 3, -20.8); });
    });
    lookShape(ctx, "#a3163f", L, .8, c => { const m = side ? 5 : 0; c.moveTo(m - 2, -14); c.quadraticCurveTo(m, -11, m + 2, -14); c.closePath(); });
  }
  // Haare
  const H1 = side ? [[9, -25], [13, -30], [6, -30], [7, -40], [0, -33], [-5, -42], [-7, -33], [-17, -36], [-12, -28], [-19, -23], [-10, -21], [-9, -15], [-5, -21], [-1, -25], [2, -22], [5, -27]] : [[11, -20], [16, -26], [10, -28], [14, -37], [5, -33], [2, -43], [-3, -34], [-12, -39], [-9, -30], [-17, -28], [-11, -21], ...(back ? [[-9, -13], [-4, -17], [0, -11], [4, -17], [9, -13]] : [[-8, -25], [-4, -21], [-1, -26], [3, -21], [6, -26]])];
  s("#ff9a1c", lookPoly(H1), 1.6);
  lookShape(ctx, "#ffe23e", null, 0, lookPoly(side ? [[3, -31], [-1, -36], [-6, -31], [-10, -33], [-6, -28], [1, -28]] : [[6, -30], [1, -37], [-3, -31], [-9, -35], [-6, -28], [4, -28]]));
  ctx.restore();
}
