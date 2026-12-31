
/* ═══════════════════════════════════════════════════ NEUER STIL: STADT ═══
   Boden und Gebäude werden einmal gemalt und danach nur noch als Bild kopiert.
   Pro Bild kommen Wasserglanz, Rauch, Lichter und die Figur dazu. */
const LOOK_MX = 3, LOOK_MY = 8; // so viele Kacheln geht die Landschaft über den Stadtrand hinaus
const LOOK_BASE = 32;
const LOOK_WALLS = ["#fbeed3", "#f7d9b8", "#f6e3a8", "#dfe9ea", "#f3cfc0"];
const LOOK_ROOFS = ["#c8553d", "#b8483a", "#d06a43", "#a94b45"];

/* Kachel, wie sie gemalt wird: Der Baumrand weicht am See dem Wasser und am Ausgang dem Weg */
function lookTile(map, x, y) {
  const out = x < 0 || y < 0 || x >= KW || y >= KH;
  x = Math.max(0, Math.min(KW - 1, x));
  y = Math.max(0, Math.min(KH - 1, y));
  const at = (a, b) => (map[b] || [])[a], t = map[y][x];
  // Ausgang am Ende eines Stegs: Der Steg läuft aus dem Bild hinaus
  const quay = (a, b) => at(a, b) === K_EXIT && [at(a, b - 1), at(a - 1, b), at(a + 1, b)].includes(K_DECK);
  if (quay(x, y) || t === T_TREE && quay(x, y - 1)) return K_DECK;
  if (out && (t === K_WALL || t === K_ROCK)) return T_TREE;
  if (t !== T_TREE) return t;
  const near = [at(x, y - 1), at(x, y + 1), at(x - 1, y), at(x + 1, y)];
  if (near.includes(K_EXIT)) return T_PATH;
  return near.some(n => n === T_WATER || n === K_DECK || n === K_PIER) || near.includes(K_LAND) && [[x, y - 1], [x, y + 1]].some(p => (map[p[1]] || [])[p[0] - 1] === T_WATER || [K_PIER, K_DECK].includes((map[p[1]] || [])[p[0] - 1])) ? T_WATER : t;
}
/* 0 Pflaster, 1 Wiese, 2 Sand, 3 Wasser */
function lookGround(map, x, y) {
  const t = lookTile(map, x, y);
  if (t === T_WATER || t === K_DECK || t === K_PIER) return 3;
  if (t === K_LAND && [[0, -1], [0, 1], [-1, 0], [1, 0]].some(d => [T_WATER, K_DECK].includes(lookTile(map, x + d[0], y + d[1])))) return 3;
  if (t === T_SAND) return 2;
  return t === T_GRASS || t === T_TREE || t === K_FLOWER || t === K_ROCK ? 1 : 0;
}

/* ── Boden Punkt für Punkt ── */
function lookPaintGround(map) {
  const TW = KW + LOOK_MX * 2, TH = KH + LOOK_MY * 2;
  return lookGroundPainter(TW, TH, (x, y) => lookGround(map, x - LOOK_MX, y - LOOK_MY))(0, 0, TW * LOOK_BASE, TH * LOOK_BASE, 1.5);
}
/* Bereitet eine Karte vor und liefert (x0, y0, Breite, Höhe, Auflösung) => Bild des Ausschnitts */
function lookGroundPainter(TW, TH, kindAt) {
  const S = LOOK_BASE, kind = [], depth = [];
  for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) kind.push(kindAt(x, y));
  const K = (x, y) => kind[Math.max(0, Math.min(TH - 1, y)) * TW + Math.max(0, Math.min(TW - 1, x))];
  for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
    let d = 5;
    if (K(x, y) !== 3) d = 0;
    else for (let r = 1; r < 5 && d === 5; r++) for (let j = -r; j <= r && d === 5; j++) for (let i = -r; i <= r; i++) if (K(x + i, y + j) !== 3) { d = r; break; }
    depth.push(d);
  }
  const col = o => Object.fromEntries(Object.entries(o).map(e => [e[0], lookRgb(e[1])]));
  const P = col({ g1: "#8cc963", g2: "#5fa84f", g3: "#4b9148", p1: "#ecdcbd", p2: "#d8c29b", pm: "#b99d74", s1: "#f6e6b8", s2: "#e6cd92", w1: "#8fe0d8", w2: "#46b3cf", w3: "#2b83b8", w4: "#256fa6", rim: "#f7efdc", rimd: "#9c8b72", foam: "#eafcfb" });
  return (x0, y0, ww, hh, q) => {
  const w = Math.round(ww * q), h = Math.round(hh * q), cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const c = cv.getContext("2d"), img = c.createImageData(w, h), D = img.data;
  let r, g, b;
  const put = (a, z, t) => { t = t < 0 ? 0 : t > 1 ? 1 : t; r = a[0] + (z[0] - a[0]) * t; g = a[1] + (z[1] - a[1]) * t; b = a[2] + (z[2] - a[2]) * t; };
  const over = (z, t) => { if (t <= 0) return; if (t > 1) t = 1; r += (z[0] - r) * t; g += (z[1] - g) * t; b += (z[2] - b) * t; };
  for (let y = 0, o = 0; y < h; y++) for (let x = 0; x < w; x++, o += 4) {
    const wx = x / q + x0, wy = y / q + y0; // Weltpunkte ab linker oberer Ecke
    const n1 = lookNoise(wx * .06, wy * .06), n2 = lookNoise(wx * .06 + 31, wy * .06 + 17), n3 = lookNoise(wx * .22, wy * .22);
    const fx = (wx + (n1 - .5) * 9 + (n3 - .5) * 3) / S - .5, fy = (wy + (n2 - .5) * 9 + (n3 - .5) * 3) / S - .5;
    const ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy;
    let wat = 0, gra = 0, san = 0;
    for (let k = 0; k < 4; k++) {
      const f = (k & 1 ? u : 1 - u) * (k & 2 ? v : 1 - v), t = K(ix + (k & 1), iy + (k >> 1));
      if (t === 3) wat += f; else if (t === 1) gra += f; else if (t === 2) san += f;
    }
    if (wat > .5) {
      const d0 = (a, z) => depth[Math.max(0, Math.min(TH - 1, z)) * TW + Math.max(0, Math.min(TW - 1, a))];
      const d = (d0(ix, iy) * (1 - u) + d0(ix + 1, iy) * u) * (1 - v) + (d0(ix, iy + 1) * (1 - u) + d0(ix + 1, iy + 1) * u) * v + (n1 - .5) * .9;
      if (d < 1) put(P.w1, P.w2, d); else if (d < 3) put(P.w2, P.w3, (d - 1) / 2); else put(P.w3, P.w4, (d - 3) / 2);
      const wave = lookNoise(wx * .05 + 9, wy * .16);
      over(P.foam, wave > .72 ? (wave - .72) * .7 : 0);
      over(P.rimd, san < .05 ? (.6 - wat) * 5 : 0); // Schatten der Kaimauer
      over(P.foam, san >= .05 ? (.62 - wat) * 6 : 0);
    } else {
      const land = 1 - wat, edge = .5 - Math.max(gra, san) / land;
      if (san / land > .5) {
        put(P.s1, P.s2, n1 * .8 + (n3 - .5) * .5);
        over(P.s2, (wat - .3) * 3);
      } else if (gra / land > .5) {
        const m = n1 * .75 + n3 * .35;
        put(P.g1, P.g2, m);
        over(P.g3, (.58 - gra / land) * 7); // dunkler Rand der Wiese
        const tuft = lookNoise(wx * .5, wy * .9);
        over(P.g3, tuft > .74 ? (tuft - .74) * 1.6 : 0);
      } else {
        // Kopfsteinpflaster in versetzten Reihen
        const row = Math.floor(wy / 8), sx = wx + (row & 1) * 6 + (lookRnd(row, 5) - .5) * 4, cx = Math.floor(sx / 12);
        const ex = Math.min(sx - cx * 12, (cx + 1) * 12 - sx), ey = Math.min(wy - row * 8, (row + 1) * 8 - wy);
        put(P.p1, P.p2, lookRnd(cx, row, 11) * .55 + n1 * .5);
        const e = ex < ey ? ex : ey;
        over(P.pm, e < 1.1 ? (1.1 - e) * .5 : 0);
        over(P.rim, e >= 1.1 && (wy - row * 8) < 2.6 ? .3 : 0);
        over(P.pm, (.12 - edge) * 3 * (gra + san > 0 ? 1 : 0));
      }
      if (san / land <= .5) over(P.rim, wat > .3 ? 1 : 0); // helle Kante der Kaimauer
      if (san / land <= .5) over(P.rimd, wat > .3 && wat < .335 ? .5 : 0);
    }
    D[o] = r;
    D[o + 1] = g;
    D[o + 2] = b;
    D[o + 3] = 255;
  }
  c.putImageData(img, 0, 0);
  return cv;
  };
}

/* Grasbüschel und Blümchen einer Wiesenkachel */
function lookTufts(c, x, y, bloom = true) {
  const X = x * LOOK_BASE, Y = y * LOOK_BASE;
  for (let i = 0; i < 4; i++) {
      const gx = X + lookRnd(x, y, i) * 28 + 2, gy = Y + lookRnd(x, y, i + 9) * 26 + 4;
        if (i === 3 && !bloom) break;
      if (i < 3) lookShape(c, null, "#4b9148", 1, k => { k.moveTo(gx - 2, gy - 3); k.lineTo(gx, gy); k.lineTo(gx + .4, gy - 4.4); k.moveTo(gx, gy); k.lineTo(gx + 2.6, gy - 3); });
      else { c.fillStyle = ["#ffffff", "#ffe27a", "#f7b0c8"][(x + y) % 3]; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(gx + Math.cos(k * 1.257) * 1.5, gy + Math.sin(k * 1.257) * 1.5, 1, 0, 7); c.fill(); } c.fillStyle = "#f2b632"; c.beginPath(); c.arc(gx, gy, .8, 0, 7); c.fill(); }
  }
}

/* ── Bäume ── */
function lookTree(ctx, x, y, r, seed) {
  const dark = ["#2f6b3c", "#35703a", "#2a6446"][seed % 3], mid = ["#4c9a4c", "#5aa548", "#3f9058"][seed % 3], light = ["#83c95f", "#9bd05e", "#6dbf76"][seed % 3];
  lookShape(ctx, "#8a5a36", "#4e3120", 1.2, lookPoly([[x - 3, y], [x - 2, y - r], [x + 2, y - r], [x + 3.5, y]]));
  const cy = y - r * 1.25, blobs = [[0, -.42, .7], [-.55, -.02, .6], [.55, 0, .6], [-.25, .32, .58], [.3, .34, .56], [0, 0, .75]];
  const put = (col, dx, dy, k) => { ctx.fillStyle = col; ctx.beginPath(); blobs.forEach(b => { const bx = x + b[0] * r + dx, by = cy + b[1] * r + dy; ctx.moveTo(bx + b[2] * r * k, by); ctx.arc(bx, by, b[2] * r * k, 0, Math.PI * 2); }); ctx.fill(); };
  put("#1f4a33", 0, 0, 1.09);
  put(dark, 0, 0, 1);
  put(mid, -1.6, -1.8, .86);
  ctx.fillStyle = light;
  [[-.38, -.42, .3], [.12, -.68, .26], [-.66, .02, .2], [-.08, -.06, .2], [.42, -.2, .18]].forEach(b => { ctx.beginPath(); ctx.arc(x + b[0] * r, cy + b[1] * r, b[2] * r, 0, Math.PI * 2); ctx.fill(); });
  ctx.fillStyle = "rgba(255,255,220,.35)";
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x + (lookRnd(seed, i) - .75) * r * .9, cy + (lookRnd(seed, i, 4) - .85) * r * .9, 1.1, 0, Math.PI * 2); ctx.fill(); }
}

/* ── Häuser ── */
function lookWindow(ctx, lit, x, y, w, h, shut) {
  if (shut) for (const sx of [x - 3.4, x + w + .4]) lookShape(ctx, shut, "rgba(60,40,30,.6)", .5, lookBox(sx, y, 3, h, .6));
  lookShape(ctx, "#fff7e6", "#6b5140", .7, lookBox(x - .8, y - .8, w + 1.6, h + 1.6, 1));
  ctx.fillStyle = lookGrad(ctx, x, y, x + w, y + h, "#bfe6f2", "#5b93b5");
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#fff7e6";
  ctx.fillRect(x + w / 2 - .4, y, .8, h);
  ctx.fillRect(x, y + h * .42, w, .8);
  lit.push([x, y, w, h]);
}
function lookFlowers(ctx, x, y, w, seed) {
  lookShape(ctx, "#9a5d38", "#5b3523", .6, lookBox(x, y, w, 2.6, .8));
  for (let i = 0; i * 2.2 < w; i++) { ctx.fillStyle = ["#e8506a", "#ffd257", "#f58fb0", "#fff"][(i + seed) % 4]; ctx.beginPath(); ctx.arc(x + 1 + i * 2.2, y - .4 - i % 2, 1.4, 0, Math.PI * 2); ctx.fill(); }
}
function lookRoof(ctx, x0, x1, yTop, yEave, inset, col, line) {
  const pts = [[x0, yEave], [x0 + inset, yTop], [x1 - inset, yTop], [x1, yEave]];
  lookShape(ctx, lookGrad(ctx, x0, yTop, x1, yEave, lookMix(col, "#ffffff", .22), col, lookMix(col, "#3a1430", .28)), null, 0, lookPoly(pts));
  ctx.save();
  ctx.beginPath();
  lookPoly(pts)(ctx);
  ctx.clip();
  ctx.lineWidth = .8;
  for (let y = yTop + 4, r = 0; y < yEave + 4; y += 4.4, r++) {
    ctx.strokeStyle = "rgba(70,20,30,.3)";
    ctx.beginPath();
    for (let x = x0 - 6 + (r & 1) * 3; x < x1 + 6; x += 6) { ctx.moveTo(x, y - 1); ctx.quadraticCurveTo(x + 3, y + 2.4, x + 6, y - 1); }
    ctx.stroke();
    for (let x = x0 + (r & 1) * 3; x < x1; x += 6) if (lookRnd(x, r, 9) > .72) { ctx.fillStyle = "rgba(255,225,190,.22)"; ctx.fillRect(x - 5.5, y - 4, 5, 3.6); }
  }
  ctx.restore();
  lookShape(ctx, null, line, 1.5, lookPoly(pts));
  lookShape(ctx, null, "rgba(255,240,215,.6)", 1.1, c => { c.moveTo(x0 + inset + 1, yTop + 1.4); c.lineTo(x1 - inset - 1, yTop + 1.4); });
}
function lookHouse(ctx, L, b) {
  const { x, y, w, h, seed, door, kind } = b;
  const X = x * LOOK_BASE, Y = y * LOOK_BASE, W = w * LOOK_BASE, base = Y + h * LOOK_BASE - 1, wallH = 29, top = base - wallH;
  const line = "#4a2f2b", wall = kind === "center" ? "#eef6f7" : kind === "stern" ? "#e6dcf6" : LOOK_WALLS[seed % 5];
  const roof = kind === "center" ? "#2f86a8" : kind === "stern" ? "#7450b4" : LOOK_ROOFS[seed % 4];
  // Wand mit Sockel
  lookShape(ctx, lookGrad(ctx, X, 0, X + W, 0, lookMix(wall, "#ffffff", .3), wall, lookMix(wall, "#8a6a7a", .28)), line, 1.4, lookBox(X + 2, top - 2, W - 4, wallH + 2, 1.5));
  ctx.fillStyle = "#b8a58c";
  ctx.fillRect(X + 2.8, base - 4, W - 5.6, 3.4);
  if (!kind && seed % 2 === 0) {
    // Fachwerk
    ctx.strokeStyle = "#8a5238";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let i = 0; i <= w * 2; i++) { const bx = X + 4 + i * (W - 8) / (w * 2); ctx.moveTo(bx, top + 4); ctx.lineTo(bx, base - 4); }
    ctx.moveTo(X + 4, top + 15);
    ctx.lineTo(X + W - 4, top + 15);
    ctx.moveTo(X + 4, base - 5);
    ctx.lineTo(X + 4 + (W - 8) / (w * 2), top + 15);
    ctx.moveTo(X + W - 4, base - 5);
    ctx.lineTo(X + W - 4 - (W - 8) / (w * 2), top + 15);
    ctx.stroke();
  }
  // Tür und Fenster: je Kachel eine Achse
  const dCol = door >= 0 ? door : seed % w, shut = ["#3f8a7a", "#3d73a8", "#b5533c", "#5b8a45"][seed % 4];
  for (let i = 0; i < w; i++) {
    const cx = X + i * LOOK_BASE + LOOK_BASE / 2;
    if (i === dCol) {
      const dc = kind === "center" ? "#1f6f95" : kind === "stern" ? "#5a35a0" : "#8a4b2d";
      lookShape(ctx, "#fff3dc", line, .9, lookBox(cx - 6.4, base - 20, 12.8, 19.5, 5));
      lookShape(ctx, lookGrad(ctx, cx - 5, 0, cx + 5, 0, lookMix(dc, "#ffffff", .25), dc), line, .8, lookBox(cx - 4.8, base - 18, 9.6, 17.5, 4));
      L.lit.push([cx - 2.6, base - 15.5, 5.2, 5]);
      lookShape(ctx, "#ffe39a", "#6b4a20", .5, lookBox(cx - 2.6, base - 15.5, 5.2, 5, 2));
      ctx.fillStyle = "#ffd257";
      ctx.beginPath();
      ctx.arc(cx + 3, base - 8, .9, 0, Math.PI * 2);
      ctx.fill();
      if (kind) {
        // Markise
        const a = kind === "center" ? ["#ffffff", "#36a0c4"] : ["#ffffff", "#8f63d2"];
        for (let k = 0; k < 6; k++) lookShape(ctx, a[k & 1], line, .5, lookPoly([[cx - 11 + k * 3.7, base - 23], [cx - 7.3 + k * 3.7, base - 23], [cx - 8.2 + k * 4.1, base - 16.5], [cx - 12.3 + k * 4.1, base - 16.5]]));
      }
    } else {
      lookWindow(ctx, L.lit, cx - 9.5, top + 7, 6, 9, shut);
      lookWindow(ctx, L.lit, cx + 3.5, top + 7, 6, 9, shut);
      lookFlowers(ctx, cx - 10.5, top + 19, 8, seed + i);
      lookFlowers(ctx, cx + 2.5, top + 19, 8, seed + i + 1);
    }
  }
  // Schatten unter der Traufe, dann das Dach
  ctx.fillStyle = "rgba(70,35,60,.28)";
  ctx.fillRect(X + 2.6, top - 1, W - 5.2, 4.5);
  lookRoof(ctx, X - 2.5, X + W + 2.5, Y - 9, top + 1.5, 9, roof, line);
  // Gauben
  for (let i = 0; i < w; i++) {
    if (kind === "center" && i === dCol) continue; // dort hängt das Schild
    const gx = X + i * LOOK_BASE + 16, gy = top - 10;
    lookShape(ctx, lookMix(wall, "#ffffff", .2), line, .9, lookBox(gx - 5.5, gy - 6, 11, 11, 1));
    lookWindow(ctx, L.lit, gx - 3, gy - 3.6, 6, 6.4, null);
    lookShape(ctx, lookMix(roof, "#ffffff", .1), line, 1, lookPoly([[gx - 8, gy - 4.4], [gx, gy - 11.5], [gx + 8, gy - 4.4]]));
  }
  // Schornstein
  const sx = X + W - 17;
  if (kind !== "stern") {
    lookShape(ctx, "#b5644c", line, 1, lookBox(sx, Y - 18, 7, 13, .8));
    lookShape(ctx, "#d9c6ae", line, .8, lookBox(sx - 1, Y - 19.5, 9, 3, .8));
    L.smoke.push([sx + 3.5, Y - 21]);
  } else {
    // Sternwarte
    const kx = X + W / 2;
    lookShape(ctx, "#d6c8f2", line, 1.1, lookBox(kx - 10, Y - 15, 20, 9, 1));
    lookShape(ctx, lookGrad(ctx, kx - 10, 0, kx + 10, 0, "#c9b4f0", "#7450b4"), line, 1.2, c => { c.arc(kx, Y - 14, 11, Math.PI, 0); c.closePath(); });
    lookShape(ctx, "#ffe39a", line, .8, lookPoly([[kx - 1, Y - 25], [kx + 4, Y - 24], [kx + 3, Y - 14], [kx - 1, Y - 14]]));
    L.lit.push([kx - 1, Y - 24, 4, 9]);
  }
  if (kind === "center") {
    // Schild mit Anker
    const ax = X + dCol * LOOK_BASE + 16, ay = top - 9;
    lookShape(ctx, "#ffffff", line, 1.1, lookOval(ax, ay, 9.5));
    lookShape(ctx, null, "#1f6f95", 1.7, c => { c.moveTo(ax, ay - 3.6); c.lineTo(ax, ay + 5); c.moveTo(ax - 3, ay - 1.6); c.lineTo(ax + 3, ay - 1.6); c.moveTo(ax - 5, ay + 1.4); c.quadraticCurveTo(ax - 4, ay + 5, ax, ay + 5.4); c.quadraticCurveTo(ax + 4, ay + 5, ax + 5, ay + 1.4); });
    lookShape(ctx, null, "#1f6f95", 1.2, lookOval(ax, ay - 5, 1.4));
  }
}

/* ── Wahrzeichen ── */
const LOOK_MARKS = {
  muenster(ctx, L, X, Y, W, H) {
    const base = Y + H - 1, cx = X + W / 2, line = "#4b4350", st = "#d9cdb8", roof = "#8a5a52";
    const stone = (x, y, w, h, c = st) => {
      lookShape(ctx, lookGrad(ctx, x, 0, x + w, 0, lookMix(c, "#ffffff", .35), c, lookMix(c, "#5a4a78", .32)), line, 1.3, lookBox(x, y, w, h, .8));
      ctx.fillStyle = "rgba(90,70,80,.13)";
      for (let r = 0; r * 5 < h - 4; r++) for (let k = 0; k * 9 < w - 8; k++) if (lookRnd(r, k, x | 0) > .5) ctx.fillRect(x + 2 + k * 9 + (r & 1) * 3, y + 2 + r * 5, 5.5, 2.8);
    };
    const arch = (x, y, w, h) => { lookShape(ctx, lookGrad(ctx, x, y, x + w, y + h, "#8fd0e8", "#4d6fb0", "#c06a8e"), line, .9, c => { c.moveTo(x, y + h); c.lineTo(x, y + w * .5); c.quadraticCurveTo(x, y, x + w / 2, y - w * .25); c.quadraticCurveTo(x + w, y, x + w, y + w * .5); c.lineTo(x + w, y + h); c.closePath(); }); L.lit.push([x + .6, y, w - 1.2, h]); lookShape(ctx, null, "rgba(255,250,235,.75)", .7, c => { c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); }); };
    // Langhaus mit Strebepfeilern
    stone(X + 3, base - 32, W - 6, 32);
    lookRoof(ctx, X, X + W, Y - 4, base - 30, 7, roof, line);
    for (const k of [.13, .29, .71, .87]) { arch(X + W * k - 3.6, base - 25, 7.2, 17); }
    for (const k of [.03, .21, .79, .97]) { stone(X + W * k - 2.4, base - 27, 4.8, 27, "#cabda9"); lookShape(ctx, "#a79a8c", line, .8, lookPoly([[X + W * k - 3.2, base - 26], [X + W * k, base - 34], [X + W * k + 3.2, base - 26]])); }
    // Turm
    const tw = 25, ty = Y - 34;
    stone(cx - tw / 2 - 2, ty + 34, tw + 4, base - ty - 34);
    stone(cx - tw / 2, ty, tw, 36);
    lookShape(ctx, "#efe5d2", line, .9, lookBox(cx - tw / 2 - 2.6, ty + 32, tw + 5.2, 3.4, 1));
    lookShape(ctx, "#efe5d2", line, .9, lookBox(cx - tw / 2 - 2, ty - 2, tw + 4, 3.4, 1));
    arch(cx - 8.4, ty + 9, 6.4, 19);
    arch(cx + 2, ty + 9, 6.4, 19);
    for (const k of [-1, 1]) lookShape(ctx, "#7fb39a", line, .9, lookPoly([[cx + k * 11 - 2.6, ty - 2], [cx + k * 11, ty - 14], [cx + k * 11 + 2.6, ty - 2]]));
    lookShape(ctx, lookGrad(ctx, cx - 9, 0, cx + 9, 0, "#b9e0c6", "#6fae95", "#3f7a72"), line, 1.3, lookPoly([[cx - 9, ty - 2], [cx, ty - 44], [cx + 9, ty - 2]]));
    lookShape(ctx, null, "rgba(255,255,255,.45)", .8, c => { c.moveTo(cx - 3, ty - 4); c.lineTo(cx - .6, ty - 36); });
    lookShape(ctx, null, "#e9b63c", 1.6, c => { c.moveTo(cx, ty - 44); c.lineTo(cx, ty - 53); c.moveTo(cx - 3, ty - 50); c.lineTo(cx + 3, ty - 50); });
    // Rosette, Uhr und Portal
    lookShape(ctx, "#fff6e0", line, 1, lookOval(cx, ty + 44, 6.4));
    lookShape(ctx, null, "#4b4350", 1, c => { c.moveTo(cx, ty + 44); c.lineTo(cx, ty + 40); c.moveTo(cx, ty + 44); c.lineTo(cx + 3, ty + 45.4); });
    lookShape(ctx, "#efe5d2", line, 1, c => { c.moveTo(cx - 8.5, base); c.lineTo(cx - 8.5, base - 15); c.quadraticCurveTo(cx - 7, base - 23, cx, base - 27); c.quadraticCurveTo(cx + 7, base - 23, cx + 8.5, base - 15); c.lineTo(cx + 8.5, base); });
    lookShape(ctx, lookGrad(ctx, cx - 6, 0, cx + 6, 0, "#a4623c", "#6e3c28"), line, .9, c => { c.moveTo(cx - 5.6, base); c.lineTo(cx - 5.6, base - 13); c.quadraticCurveTo(cx - 5, base - 19, cx, base - 21.5); c.quadraticCurveTo(cx + 5, base - 19, cx + 5.6, base - 13); c.lineTo(cx + 5.6, base); });
    lookShape(ctx, null, "#4a2a1e", .8, c => { c.moveTo(cx, base); c.lineTo(cx, base - 21); });
  },
  konzil(ctx, L, X, Y, W, H) {
    const base = Y + H - 1, line = "#4a332c", wall = "#fbf1dc";
    lookShape(ctx, lookGrad(ctx, X, 0, X + W, 0, "#ffffff", wall, "#cbb9b4"), line, 1.4, lookBox(X + 1, base - 36, W - 2, 36, 1));
    // Eckquader
    for (let i = 0; i < 6; i++) for (const k of [X + 1.6, X + W - 7.6 + (i & 1)]) { ctx.fillStyle = i & 1 ? "#d9b98c" : "#c9a272"; ctx.fillRect(k, base - 34 + i * 5.6, i & 1 ? 5 : 6, 4.8); }
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) if (!(r && (i === 1 || i === 2))) lookWindow(ctx, L.lit, X + 11 + i * 12, base - 31 + r * 14, 5.4, 7.6, "#b5533c");
    lookShape(ctx, "#e8cfa2", line, 1, lookBox(X + W / 2 - 8.5, base - 18, 17, 18, 8));
    lookShape(ctx, lookGrad(ctx, X + W / 2 - 6, 0, X + W / 2 + 6, 0, "#9a5a36", "#6a3826"), line, .9, lookBox(X + W / 2 - 6, base - 15, 12, 15, 6));
    ctx.fillStyle = "rgba(70,35,60,.28)";
    ctx.fillRect(X + 1.6, base - 36, W - 3.2, 5);
    lookRoof(ctx, X - 4, X + W + 4, Y - 24, base - 33, 13, "#a8493c", line);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 3 - r; i++) {
      const gx = X + 16 + r * 8 + i * 16, gy = Y + 14 - r * 16;
      lookShape(ctx, "#fff4de", line, .8, lookBox(gx - 3.4, gy - 3, 6.8, 6.4, .6));
      L.lit.push([gx - 1.8, gy - 1.4, 3.6, 4]);
      ctx.fillStyle = "#5b7f96";
      ctx.fillRect(gx - 1.8, gy - 1.4, 3.6, 4);
      lookShape(ctx, "#c8604a", line, .9, lookPoly([[gx - 5.4, gy - 2.4], [gx, gy - 7.4], [gx + 5.4, gy - 2.4]]));
    }
  },
  imperia(ctx, L, X, Y) {
    // Karpfi-Brunnen: Becken, Säule, goldener Karpfi
    const cx = X + 16, by = Y + 24, line = "#5a4a4a";
    lookShape(ctx, lookGrad(ctx, cx - 16, 0, cx + 16, 0, "#f3e9d6", "#c9b9a6", "#9c8b8c"), line, 1.3, c => { c.moveTo(cx - 16, by - 4); c.lineTo(cx - 13, by + 5); c.quadraticCurveTo(cx, by + 11, cx + 13, by + 5); c.lineTo(cx + 16, by - 4); });
    lookShape(ctx, "#efe4cf", line, 1.2, lookOval(cx, by - 4, 16, 6.4));
    lookShape(ctx, lookGrad(ctx, 0, by - 8, 0, by + 1, "#5fc6dc", "#2f93bd"), null, 0, lookOval(cx, by - 4, 13.2, 4.6));
    lookShape(ctx, lookGrad(ctx, cx - 4, 0, cx + 4, 0, "#fff6e4", "#b9a794"), line, 1, lookPoly([[cx - 4, by - 4], [cx - 2.6, by - 17], [cx + 2.6, by - 17], [cx + 4, by - 4]]));
    const fy = by - 24, gold = lookGrad(ctx, cx - 10, fy - 8, cx + 8, fy + 8, "#fff0a8", "#f2b632", "#b8741c"), gl = "#7a4614";
    lookShape(ctx, gold, gl, 1.1, lookPoly([[cx + 6, fy], [cx + 15, fy - 8], [cx + 12.6, fy], [cx + 15, fy + 8]]));
    lookShape(ctx, gold, gl, 1, c => { c.moveTo(cx - 5, fy - 5); c.quadraticCurveTo(cx, fy - 13, cx + 6, fy - 4); });
    lookShape(ctx, gold, gl, 1.2, lookOval(cx - 1, fy, 10, 7.2));
    lookShape(ctx, null, "rgba(122,70,20,.5)", .7, c => { for (let i = 0; i < 3; i++) { c.moveTo(cx - 1 + i * 3, fy - 4); c.quadraticCurveTo(cx + 1.6 + i * 3, fy, cx - 1 + i * 3, fy + 4); } });
    lookShape(ctx, "#fffbe8", gl, .8, lookOval(cx - 6, fy - 1.4, 2.4));
    lookShape(ctx, "#3a1f0c", null, 0, lookOval(cx - 6.5, fy - 1.2, 1.2));
  }
};
function lookArena(ctx, L, X, Y) {
  // Tor mit Bannern: man geht vorne auf der Kachel hinein
  const base = Y + 17, line = "#4b3a40";
  const pillar = x => {
    lookShape(ctx, lookGrad(ctx, x, 0, x + 8, 0, "#fff3dd", "#dcc7a8", "#a88f86"), line, 1.1, lookBox(x, base - 30, 8, 30, 1));
    lookShape(ctx, "#f5e7cc", line, .9, lookBox(x - 1.2, base - 4, 10.4, 4.4, 1));
    lookShape(ctx, "#c8433c", line, .8, lookPoly([[x + 1.4, base - 25], [x + 6.6, base - 25], [x + 6.6, base - 10], [x + 4, base - 13], [x + 1.4, base - 10]]));
  };
  ctx.fillStyle = "#4a2530";
  ctx.fillRect(X + 6, base - 27, 20, 27);
  L.lit.push([X + 9, base - 22, 14, 21]);
  pillar(X - 1);
  pillar(X + 25);
  lookShape(ctx, lookGrad(ctx, X, 0, X + 32, 0, "#fff3dd", "#dcc7a8", "#a88f86"), line, 1.2, lookBox(X - 3.5, base - 37, 39, 9, 2));
  lookShape(ctx, "#ffd257", line, 1, lookOval(X + 16, base - 33, 7));
  lookShape(ctx, null, "#8a3a2c", 1.7, c => { c.moveTo(X + 12.8, base - 36); c.lineTo(X + 19.2, base - 30); c.moveTo(X + 19.2, base - 36); c.lineTo(X + 12.8, base - 30); });
}
function lookLamp(ctx, x, y) {
  const line = "#2e2f45";
  lookShape(ctx, "#4a4d6b", line, .8, lookPoly([[x - 3.6, y + 14], [x - 1.4, y + 8], [x - 1.2, y - 14], [x + 1.2, y - 14], [x + 1.4, y + 8], [x + 3.6, y + 14]]));
  lookShape(ctx, "#fff0b0", line, 1, lookPoly([[x - 3.2, y - 14], [x - 4.6, y - 23], [x + 4.6, y - 23], [x + 3.2, y - 14]]));
  lookShape(ctx, "#4a4d6b", line, .8, lookPoly([[x - 6, y - 22.6], [x, y - 28.5], [x + 6, y - 22.6]]));
}
function lookDeck(ctx, map, tx, ty) {
  const X = tx * LOOK_BASE, Y = ty * LOOK_BASE, isD = (a, b) => [K_DECK, K_PIER].includes(lookTile(map, a, b)), wat = (a, b) => lookTile(map, a, b) === T_WATER, line = "#5b3a26";
  for (let i = 0; i < 5; i++) {
    const c = lookMix("#d9a566", "#b87f48", lookRnd(tx, ty, i));
    lookShape(ctx, c, "rgba(91,58,38,.75)", .7, lookBox(X + (wat(tx - 1, ty) ? 1 : 0), Y + i * 6.4, 32 - (wat(tx - 1, ty) ? 1 : 0) - (wat(tx + 1, ty) ? 1 : 0), 6.2, .8));
    ctx.fillStyle = "rgba(255,240,205,.35)";
    ctx.fillRect(X + 2, Y + i * 6.4 + .9, 28, .9);
    ctx.fillStyle = "rgba(91,58,38,.5)";
    ctx.fillRect(X + 3.4, Y + i * 6.4 + 2.8, 1, 1);
    ctx.fillRect(X + 27.6, Y + i * 6.4 + 2.8, 1, 1);
  }
  for (const s of [-1, 1]) if (!isD(tx + s, ty) && wat(tx + s, ty)) { const px = X + (s < 0 ? 1.5 : 30.5); lookShape(ctx, lookGrad(ctx, px - 3, 0, px + 3, 0, "#c98f5a", "#7c4c2d"), line, .9, lookBox(px - 2.6, Y + 9, 5.2, 14, 1.6)); lookShape(ctx, "#f0dcb8", line, .7, lookOval(px, Y + 9.6, 2.7, 1.5)); }
  if (wat(tx, ty + 1)) { ctx.fillStyle = "rgba(20,60,90,.4)"; ctx.fillRect(X + 1, Y + 32, 30, 4); }
}
function lookPierSpot(ctx, X, Y) {
  // Angelplatz: Eimer und Rute
  lookShape(ctx, "#6fb7d6", "#2c4f6b", 1, lookPoly([[X + 5, Y + 8], [X + 14, Y + 8], [X + 12.6, Y + 17], [X + 6.4, Y + 17]]));
  lookShape(ctx, "#bfe9f5", "#2c4f6b", .9, lookOval(X + 9.5, Y + 8, 4.6, 1.8));
  lookShape(ctx, null, "#7a4a28", 1.8, c => { c.moveTo(X + 17, Y + 22); c.quadraticCurveTo(X + 26, Y + 6, X + 37, Y - 5); });
  lookShape(ctx, null, "rgba(255,255,255,.8)", .6, c => { c.moveTo(X + 37, Y - 5); c.quadraticCurveTo(X + 39, Y + 6, X + 37, Y + 17); });
}
function lookBed(ctx, X, Y, seed) {
  lookShape(ctx, "#8a5a3c", "#53331f", 1.1, lookBox(X + 1.5, Y + 5, 29, 24, 5));
  lookShape(ctx, "#4f9448", null, 0, lookBox(X + 3.5, Y + 6, 25, 20, 4));
  for (let i = 0; i < 15; i++) {
    const x = X + 6 + i % 5 * 5 + (lookRnd(seed, i) - .5) * 2, y = Y + 9 + (i / 5 | 0) * 6.4 + (lookRnd(seed, i, 2) - .5) * 2, c = ["#e8506a", "#ffd257", "#f58fb0", "#ffffff", "#8f7be0"][(seed + i * 2) % 5];
    for (let k = 0; k < 5; k++) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + Math.cos(k * 1.257) * 1.7, y + Math.sin(k * 1.257) * 1.7, 1.25, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = c === "#ffd257" ? "#b8741c" : "#ffd257";
    ctx.beginPath();
    ctx.arc(x, y, .95, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* ── Stadt zusammensetzen: Objekte mit Fußlinie, dazu Listen für Licht und Rauch ── */
function lookBuildCity(id) {
  const map = cityMap(id), objs = [], L = { lit: [], smoke: [], lamps: [], shore: [] }, used = new Set(), S = LOOK_BASE;
  const at = (x, y) => (map[y] || [])[x];
  // zusammenhängende Haus-Kacheln
  for (let y = 0; y < KH; y++) for (let x = 0; x < KW; x++) {
    if (at(x, y) !== T_HOUSE || used.has(y * 99 + x)) continue;
    let w = 1, h = 1;
    while (at(x + w, y) === T_HOUSE) w++;
    while (at(x, y + h) === T_HOUSE) h++;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) used.add((y + j) * 99 + x + i);
    let door = -1, kind = "";
    for (let i = 0; i < w; i++) { const t = at(x + i, y + h); if (t === K_CENTER || t === K_SEESTERN) { door = i; kind = t === K_CENTER ? "center" : "stern"; } }
    objs.push({ y: (y + h) * S, x0: x * S - 6, x1: (x + w) * S + 6, y0: y * S - 30, shadow: [x * S, (y + h) * S, w * S, 34], draw: (c, l) => lookHouse(c, l, { x, y, w, h, seed: x * 3 + y + w, door, kind }) });
  }
  cityMarks(id).forEach(m => {
    const f = LOOK_MARKS[m.kind], X = m.x * S, Y = m.y * S, W = m.w * S, H = m.h * S;
    objs.push({ y: Y + H, x0: X - 8, x1: X + W + 8, y0: Y - 90, shadow: m.w > 1 ? [X, Y + H, W, 46] : null, draw: (c, l) => f ? f(c, l, X, Y, W, H) : drawLandmark(c, m.kind, X, Y, m.w, m.h, 0) });
  });
  for (let y = -LOOK_MY; y < KH + LOOK_MY; y++) for (let x = -LOOK_MX; x < KW + LOOK_MX; x++) {
    const t = lookTile(map, x, y), X = x * S, Y = y * S, inside = x >= 0 && y >= 0 && x < KW && y < KH;
    if (t === T_TREE) {
      const r = 14 + lookRnd(x, y) * 5, tx = X + 16 + (lookRnd(x, y, 1) - .5) * 8, ty = Y + 27 + (lookRnd(x, y, 2) - .5) * 5, sd = Math.floor(lookRnd(x, y, 3) * 90);
      objs.push({ y: ty, x0: tx - r * 1.4, x1: tx + r * 1.4, y0: ty - r * 2.6, tree: [tx, ty, r], draw: c => lookTree(c, tx, ty, r, sd) });
    } else if (inside && t === K_ARENA) objs.push({ y: Y + 16, x0: X - 6, x1: X + 38, y0: Y - 24, shadow: [X, Y + 17, 32, 16], draw: (c, l) => lookArena(c, l, X, Y) });
    if (inside && t === K_WALL) objs.push({ y: Y + S, x0: X, x1: X + S, y0: Y - 14, shadow: at(x, y + 1) === K_WALL ? null : [X, Y + S, S, 14], draw: c => lookWall(c, map, x, y) });
    if (inside && t === K_CENTER && at(x, y - 1) !== T_HOUSE) objs.push({ y: Y + 17, x0: X - 6, x1: X + 38, y0: Y - 34, shadow: [X, Y + 17, 32, 18], draw: (c, l) => lookHouse(c, l, { x, y: y - .45, w: 1, h: 1, seed: 1, door: 0, kind: "center" }) });
    if (inside && t === T_WATER) {
      if (lookGround(map, x - 1, y) !== 3) L.shore.push([X, Y, 0]);
      if (lookGround(map, x, y + 1) !== 3) L.shore.push([X, Y + S, 1]);
    }
  }
  const rocks = [];
  for (let y = 0; y < KH; y++) for (let x = 0; x < KW; x++) if (at(x, y) === K_ROCK) rocks.push([x, y]);
  if (rocks.length) { const xs = rocks.map(r => r[0]), x0 = Math.min(...xs) * S, x1 = (Math.max(...xs) + 1) * S, y = (Math.max(...rocks.map(r => r[1])) + 1) * S - 6; objs.push({ y, x0, x1, y0: y - 130, draw: c => lookHill(c, x0, x1, y) }); }
  cityLamps(id).forEach(p => { const x = p[0] * S + 16, y = p[1] * S + 14; L.lamps.push([x, y - 18]); objs.push({ y: y + 14, x0: x - 8, x1: x + 8, y0: y - 30, tree: [x, y + 13, 4], draw: c => lookLamp(c, x, y) }); });
  const tr = isWinterMusic() && cityTree(id);
  if (tr) {
    const x = tr.x * S + 16, y = tr.y * S + 30;
    L.xmas = [x, y];
    objs.push({ y, x0: x - 24, x1: x + 24, y0: y - 60, tree: [x, y, 15], draw: c => lookFir(c, x, y) });
  }
  objs.sort((a, b) => a.y - b.y);
  return { id, map, objs, L };
}
function lookFir(ctx, x, y) {
  const line = "#1c4434";
  lookShape(ctx, "#8a5a36", "#4e3120", 1.1, lookBox(x - 3, y - 9, 6, 9, 1));
  [[20, 7, 20], [16, 20, 19], [12, 33, 18]].forEach(([w, up, h]) => {
    lookShape(ctx, lookGrad(ctx, x - w, 0, x + w, 0, "#5fb377", "#33875a", "#1f6047"), line, 1.3, c => { c.moveTo(x, y - up - h); c.quadraticCurveTo(x + w * .4, y - up - h * .4, x + w, y - up); c.quadraticCurveTo(x + w * .5, y - up + 4, x, y - up + 2.4); c.quadraticCurveTo(x - w * .5, y - up + 4, x - w, y - up); c.quadraticCurveTo(x - w * .4, y - up - h * .4, x, y - up - h); });
  });
  lookShape(ctx, "#e8506a", "#7a2036", .9, lookBox(x + 9, y - 7, 10, 7, 1));
  lookShape(ctx, null, "#ffd257", 1.4, c => { c.moveTo(x + 14, y - 7); c.lineTo(x + 14, y); });
}
function lookBake(id, s) {
  const city = lookBuildCity(id), S = LOOK_BASE, W = (KW + LOOK_MX * 2) * S, H = (KH + LOOK_MY * 2) * S, cv = document.createElement("canvas");
  s = Math.min(3, s);
  cv.width = Math.round(W * s);
  cv.height = Math.round(H * s);
  const c = cv.getContext("2d");
  c.imageSmoothingQuality = "high";
  c.drawImage(lookPaintGround(city.map), 0, 0, cv.width, cv.height);
  c.setTransform(s, 0, 0, s, LOOK_MX * S * s, LOOK_MY * S * s);
  const { map, objs, L } = city;
  // Kleinigkeiten auf dem Boden
  for (let y = 0; y < KH; y++) for (let x = 0; x < KW; x++) {
    const t = lookTile(map, x, y), X = x * S, Y = y * S;
    if (t === T_GRASS) lookTufts(c, x, y);
    else if (t === K_FLOWER) lookBed(c, X, Y, x + y);
    else if (t === K_DECK || t === K_PIER) { lookDeck(c, map, x, y); if (t === K_PIER) lookPierSpot(c, X, Y); }
    else if (t === K_CENTER || t === K_SEESTERN) {
      const a = t === K_CENTER ? "#36a0c4" : "#8f63d2";
      lookShape(c, a, lookMix(a, "#1c1c40", .5), 1, lookBox(X + 5, Y + 3, 22, 13, 3));
      lookShape(c, null, "rgba(255,255,255,.75)", 1, lookBox(X + 7.2, Y + 5.2, 17.6, 8.6, 2));
    } else if (t === K_ARENA) lookShape(c, "#c8433c", "#6e2430", 1, lookPoly([[X + 6, Y + 16], [X + 26, Y + 16], [X + 28, Y + 31], [X + 4, Y + 31]]));
  }
  // Schatten nach rechts unten
  c.fillStyle = "rgba(48,40,92,.24)";
  objs.forEach(o => {
    c.beginPath();
    if (o.shadow) { const [x, y, w, d] = o.shadow; lookPoly([[x + 2, y - 2], [x + 12, y + d * .28], [x + w + d * .42, y + d * .28], [x + w + d * .42, y - d * .7], [x + w - 2, y - d]])(c); }
    if (o.tree) { const [x, y, r] = o.tree; lookOval(x + r * .55, y + 1, r * 1.15, r * .42)(c); }
    c.fill();
  });
  objs.forEach(o => o.draw(c, L));
  city.cv = cv;
  city.s = s;
  return city;
}
let lookCityCache = null;
/* Zeichnet die ganze Stadt im neuen Stil. p: Figur in Weltpunkten */
function drawLookCity(ctx, view, id, camX, camY, fr, p, drawFigure) {
  if (!lookCityCache || lookCityCache.id !== id || lookCityCache.want !== view.s) {
    lookCityCache = lookBake(id, view.s);
    lookCityCache.want = view.s;
  }
  const C = lookCityCache, { L, objs, cv, s, map } = C, { W, H } = view, S = LOOK_BASE, light = lookLight();
  const ox = camX + LOOK_MX * S, oy = camY + LOOK_MY * S, sx = Math.max(0, ox), sy = Math.max(0, oy);
  const w = Math.min(W - (sx - ox), cv.width / s - sx), h = Math.min(H - (sy - oy), cv.height / s - sy);
  ctx.imageSmoothingEnabled = s !== view.s;
  ctx.drawImage(cv, sx * s, sy * s, w * s, h * s, sx - ox, sy - oy, w, h);
  ctx.save();
  ctx.translate(-camX, -camY);
  const x0 = Math.floor(camX / S), x1 = Math.ceil((camX + W) / S), y0 = Math.floor(camY / S), y1 = Math.ceil((camY + H) / S);
  // Wasserglanz
  ctx.lineCap = "round";
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    if (lookTile(map, x, y) !== T_WATER) continue;
    for (let i = 0; i < 2; i++) {
      const a = Math.sin(fr * .03 + lookRnd(x, y, i) * 6.3);
      if (a < .1) continue;
      const wx = x * S + 6 + lookRnd(x, y, i + 4) * 20 + a * 2, wy = y * S + 5 + lookRnd(x, y, i + 7) * 22, l = 3 + a * 4;
      ctx.strokeStyle = `rgba(240,255,255,${a * .55})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(wx - l, wy);
      ctx.quadraticCurveTo(wx, wy - 1.8, wx + l, wy);
      ctx.stroke();
    }
  }
  L.shore.forEach(([x, y, k]) => {
    const a = Math.sin(fr * .045 + x * .2 + y * .13);
    ctx.strokeStyle = `rgba(255,255,255,${.4 + a * .22})`;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    if (k) { ctx.moveTo(x + 3, y - 5 - a); ctx.quadraticCurveTo(x + 16, y - 7 - a * 1.6, x + 29, y - 5 - a); } else { ctx.moveTo(x + 5 + a, y + 3); ctx.quadraticCurveTo(x + 7 + a * 1.6, y + 16, x + 5 + a, y + 29); }
    ctx.stroke();
  });
  if (id === "konstanz") {
    lookBoat(ctx, 18.35 * S, 8.7 * S + Math.sin(fr * .035) * 1.2, Math.sin(fr * .028) * .035);
    lookSwan(ctx, 17.8 * S + Math.sin(fr * .006) * 14, 2.7 * S, Math.cos(fr * .006) > 0, fr);
  }
  const front = objs.filter(o => o.y > p.y + 10 && o.x1 > p.x - 14 && o.x0 < p.x + 14 && o.y0 < p.y + 14);
  if (L.xmas) lookXmas(ctx, L.xmas[0], L.xmas[1], fr);
  drawFigure(ctx);
  front.forEach(o => { o.draw(ctx, { lit: [], smoke: [], lamps: [] }); if (L.xmas && o.x0 === L.xmas[0] - 24) lookXmas(ctx, L.xmas[0], L.xmas[1], fr); });
  // Brunnenstrahl
  cityMarks(id).forEach(m => {
    if (m.kind !== "imperia") return;
    const bx = m.x * S + 5.6, by = m.y * S + 1;
    for (let i = 0; i < 7; i++) { const t = (fr * .022 + i / 7) % 1; ctx.fillStyle = `rgba(225,248,255,${.95 - t * .4})`; ctx.beginPath(); ctx.arc(bx - t * 5, by - 4 * t + 26 * t * t, 1.5 - t * .5, 0, 7); ctx.fill(); }
  });
  L.smoke.forEach(([x, y], k) => { for (let i = 0; i < 4; i++) { const t = (fr * .0045 + i / 4 + k * .13) % 1; ctx.fillStyle = `rgba(255,252,246,${(1 - t) * .42})`; ctx.beginPath(); ctx.arc(x + Math.sin(t * 5 + k) * 3 + t * 9, y - t * 26, 2 + t * 4.5, 0, 7); ctx.fill(); } });
  // Tageslicht, danach leuchten Fenster und Laternen
  if (light.mul) {
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = light.mul;
    ctx.fillRect(camX, camY, W, H);
    ctx.globalCompositeOperation = "source-over";
  }
  if (light.glow) {
    ctx.fillStyle = `rgba(255,214,120,${light.glow * .88})`;
    L.lit.forEach(r => ctx.fillRect(r[0], r[1], r[2], r[3]));
    ctx.globalCompositeOperation = "lighter";
    L.lit.forEach((r, i) => { if (i % 2 === 0) lookGlow(ctx, r[0] + r[2] / 2, r[1] + r[3] / 2 + 3, 17, "255,170,80", light.glow * .22); });
    L.lamps.forEach(([x, y], i) => { const f = light.glow * (.93 + Math.sin(fr * .07 + i) * .07); lookGlow(ctx, x, y, 15, "255,230,160", f); lookGlow(ctx, x, y + 26, 74, "255,170,85", f * .5); });
    ctx.globalCompositeOperation = "source-over";
  }
  ctx.restore();
}
function lookXmas(ctx, x, y, fr) {
  const cols = ["#ff6b6b", "#ffd257", "#7cc7ff", "#f7a8d8", "#8ff0a0"];
  [[-14, -10], [-6, -7], [4, -7], [13, -10], [-10, -23], [0, -20], [9, -23], [-6, -36], [5, -35], [0, -45]].forEach(([a, b], i) => {
    const on = Math.floor(fr / 24 + i) % 3;
    ctx.fillStyle = on ? cols[i % 5] : lookMix(cols[i % 5], "#26443a", .55);
    ctx.beginPath();
    ctx.arc(x + a, y + b, 1.8, 0, 7);
    ctx.fill();
  });
  lookShape(ctx, "#ffe27a", "#b8741c", .9, c => { for (let k = 0; k < 10; k++) { const r = k & 1 ? 2.4 : 5.4, a = -Math.PI / 2 + k * Math.PI / 5; c.lineTo(x + Math.cos(a) * r, y - 53 + Math.sin(a) * r); } c.closePath(); });
}
function lookBoat(ctx, x, y, rot) {
  const line = "#3b3a52";
  ctx.fillStyle = "rgba(20,60,100,.28)";
  ctx.beginPath();
  ctx.ellipse(x + 3, y + 8, 21, 4.6, 0, 0, 7);
  ctx.fill();
  ctx.save();
  ctx.translate(x, y + 5);
  ctx.rotate(rot);
  lookShape(ctx, "#8a5a36", line, .9, lookBox(-1, -44, 2, 40, 1));
  lookShape(ctx, lookGrad(ctx, 0, -42, 18, -8, "#ffffff", "#dfe8f4"), line, 1.1, c => { c.moveTo(2, -42); c.quadraticCurveTo(17, -24, 16, -9); c.lineTo(2, -9); c.closePath(); });
  lookShape(ctx, lookGrad(ctx, -14, 0, 0, 0, "#ff8a6b", "#e0533f"), line, 1.1, c => { c.moveTo(-2, -38); c.quadraticCurveTo(-13, -22, -14, -10); c.lineTo(-2, -10); c.closePath(); });
  lookShape(ctx, lookGrad(ctx, 0, -5, 0, 6, "#ffffff", "#c9d6e6"), line, 1.2, c => { c.moveTo(-20, -5); c.lineTo(20, -5); c.quadraticCurveTo(16, 5, 9, 6); c.lineTo(-11, 6); c.quadraticCurveTo(-17, 4, -20, -5); });
  ctx.fillStyle = "#2f86a8";
  ctx.fillRect(-18.4, -2.6, 36.6, 2);
  ctx.restore();
}
function lookSwan(ctx, x, y, right, fr) {
  const line = "#5a6480", b = Math.sin(fr * .05) * .7;
  ctx.save();
  ctx.translate(x, y + b);
  if (!right) ctx.scale(-1, 1);
  ctx.strokeStyle = "rgba(255,255,255,.5)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(0, 4, 13, 3.4, 0, 0, 7);
  ctx.stroke();
  lookShape(ctx, "#ffffff", line, 1, c => { c.moveTo(-11, -3); c.quadraticCurveTo(-8, 5, 2, 4.4); c.quadraticCurveTo(9, 4, 8, -2); c.quadraticCurveTo(3, -7, -4, -5); c.quadraticCurveTo(-8, -4, -11, -3); });
  lookShape(ctx, null, line, 4.4, c => { c.moveTo(6, -1); c.quadraticCurveTo(12, -6, 7.4, -11); c.quadraticCurveTo(6, -14, 10, -14.4); });
  lookShape(ctx, null, "#ffffff", 2.7, c => { c.moveTo(6, -1); c.quadraticCurveTo(12, -6, 7.4, -11); c.quadraticCurveTo(6, -14, 10, -14.4); });
  lookShape(ctx, "#f08a3c", line, .6, lookPoly([[11.4, -15.4], [15.6, -13], [11.4, -12.8]]));
  ctx.fillStyle = "#20263c";
  ctx.beginPath();
  ctx.arc(9.8, -14.6, .8, 0, 7);
  ctx.fill();
  lookShape(ctx, null, "#c8d2e4", 1, c => { c.moveTo(-7, -2); c.quadraticCurveTo(-2, 2, 4, -1); });
  ctx.restore();
}
/* Schild: helles Papier mit dunkler Schrift. Zweimal gleiche Stelle ist erlaubt, y ist die Unterkante */
function lookSign(ctx, txt, x, y, col, px = 8.5) {
  const k = px / 8.5;
  ctx.font = `600 ${px}px ` + TXT_FONT;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const w = ctx.measureText(txt).width + 10 * k, h = 13 * k;
  lookShape(ctx, "rgba(48,40,92,.25)", null, 0, lookBox(x - w / 2 + 1, y - h + 1, w, h, 5 * k));
  lookShape(ctx, "#fffaec", col, 1.1, lookBox(x - w / 2, y - h, w, h, 5 * k));
  ctx.fillStyle = col;
  ctx.fillText(txt, x, y - h / 2 + .3);
}
function lookCityLabels(ctx, id, camX, camY, found) {
  cityMarks(id).forEach(m => {
    if (!m.label) return;
    const ok = (found || []).includes(id + ":" + m.kind);
    lookSign(ctx, (ok ? "✓ " : "") + m.label, (cityMap(id)[m.y + m.h]?.[Math.floor(m.x + m.w / 2)] === K_ARENA ? m.x : m.x + m.w / 2) * KTS - camX, (m.y + m.h) * KTS - camY + 15, ok ? "#2c7a45" : "#4b4350");
  });
}
