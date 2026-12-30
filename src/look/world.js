/* ═══════════════════════════════════════════════════ NEUER STIL: OBERWELT ═══
   Die Landschaft wird in Stücken zu 8 × 8 Kacheln gemalt und danach nur noch kopiert.
   Fehlt ein sichtbares Stück, entsteht es sofort; die Nachbarn folgen einzeln, damit nichts ruckelt. */
const LOOK_CHUNK = 256, LOOK_CHUNKS_MAX = 30;
const LOOK_GATE = { 5: "#d8483c", 6: "#3b74cf", 7: "#8557c8", 8: "#2f9468", 9: "#e0932e", 13: "#1f938c" };
const lookOwTile = (x, y) => x < 0 || y < 0 || x >= MAP_W || y >= MAP_H ? T_TREE : THE_MAP[y][x];
function lookOwGround(x, y) {
  const t = lookOwTile(x, y);
  return t === T_WATER || t === T_OWPIER || t === T_WALOX ? 3 : t === T_SAND || t === T_DIVE ? 2 : t === T_GRASS || t === T_TREE ? 1 : 0;
}
let lookWorldData = null;
/* Alle Gegenstände der Oberwelt mit Fußlinie, dazu Listen für Licht, Rauch und Ufer */
function lookWorld() {
  if (lookWorldData) return lookWorldData;
  const S = LOOK_BASE, objs = [], L = { lit: [], smoke: [], shore: [] }, used = new Set();
  for (let y = -6; y < MAP_H + 6; y++) for (let x = -6; x < MAP_W + 6; x++) {
    const t = lookOwTile(x, y), X = x * S, Y = y * S;
    if (t === T_TREE) {
      const r = 14 + lookRnd(x, y) * 6, tx = X + 16 + (lookRnd(x, y, 1) - .5) * 9, ty = Y + 27 + (lookRnd(x, y, 2) - .5) * 6, sd = Math.floor(lookRnd(x, y, 3) * 90), fir = lookNoise(x * .3 + 5, y * .3) > .6;
      objs.push({ y: ty, x0: tx - r * 1.5, x1: tx + r * 1.7, y0: ty - r * 3, tree: [tx, ty, r], draw: c => fir ? lookSpruce(c, tx, ty, r, sd) : lookTree(c, tx, ty, r, sd) });
    } else if (t === T_HOUSE && !used.has(y * 99 + x)) {
      let w = 1, h = 1;
      while (lookOwTile(x + w, y) === T_HOUSE) w++;
      while (lookOwTile(x, y + h) === T_HOUSE) h++;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) used.add((y + j) * 99 + x + i);
      lookTown(objs, x, y, w, h);
    } else if (LOOK_GATE[t]) objs.push({ y: Y + 27, x0: X - 12, x1: X + 44, y0: Y - 34, gate: true, draw: c => lookGate(c, X, Y, LOOK_GATE[t]) });
    if (t === T_WATER) {
      if (lookOwGround(x - 1, y) !== 3) L.shore.push([X, Y, 0]);
      if (lookOwGround(x, y + 1) !== 3) L.shore.push([X, Y + S, 1]);
    }
  }
  objs.sort((a, b) => a.y - b.y);
  // einmal zur Probe zeichnen: füllt die Listen für Fenster und Rauch
  const probe = document.createElement("canvas").getContext("2d");
  objs.forEach(o => { if (o.house) o.draw(probe, L); });
  const pad = 8; // Rand in Kacheln, damit auch außerhalb der Karte Wald steht
  const ground = lookGroundPainter(MAP_W + pad * 2, MAP_H + pad * 2, (x, y) => lookOwGround(x - pad, y - pad));
  return lookWorldData = { objs, L, ground: (x, y, w, h, q) => ground(x + pad * S, y + pad * S, w, h, q), chunks: new Map(), s: 0, use: 0 };
}
/* Städtchen: vorne Häuser, dahinter eine Reihe mit Kirchturm. Es bleibt auf seinen Hauskacheln */
function lookTown(objs, x, y, w, h) {
  const S = LOOK_BASE, rows = Math.max(1, Math.floor(h / 1.5));
  for (let r = 0; r < rows; r++) {
    const by = y + h - 1 - (rows - 1 - r) * (h - 1) / Math.max(1, rows - 1);
    let i = 0;
    while (i < w) {
      const n = w - i <= 3 ? (w - i === 3 && (r + x) % 2 ? 3 : Math.min(2, w - i)) : 2, hx = x + i, seed = hx * 3 + Math.round(by) * 5 + r;
      objs.push({ house: true, y: (by + 1) * S, x0: hx * S - 6, x1: (hx + n) * S + 6, y0: by * S - 30, shadow: [hx * S, (by + 1) * S, n * S, 26], draw: (c, l) => lookHouse(c, l, { x: hx, y: by, w: n, h: 1, seed, door: -1, kind: "" }) });
      i += n;
    }
  }
  const cx = (x + w / 2) * S, ty = (y + Math.min(1, h - 1)) * S + 8;
  objs.push({ house: true, y: ty, x0: cx - 14, x1: cx + 14, y0: ty - 92, draw: (c, l) => lookSteeple(c, l, cx, ty) });
}
function lookSteeple(c, L, x, base) {
  const line = "#4b4350";
  lookShape(c, lookGrad(c, x - 9, 0, x + 9, 0, "#fff8ea", "#ecdcc0", "#b9a596"), line, 1.3, lookBox(x - 9, base - 56, 18, 56, 1));
  lookShape(c, "#5b7f96", line, .8, lookBox(x - 3, base - 38, 6, 9, 3));
  L.lit.push([x - 2, base - 36, 4, 6]);
  lookShape(c, "#fff6e0", line, .9, lookOval(x, base - 47, 4.4));
  lookShape(c, null, line, .9, k => { k.moveTo(x, base - 50); k.lineTo(x, base - 47); k.lineTo(x + 2.4, base - 46); });
  lookShape(c, lookGrad(c, x - 10, 0, x + 10, 0, "#b9e0c6", "#6fae95", "#3f7a72"), line, 1.3, lookPoly([[x - 11, base - 55], [x, base - 84], [x + 11, base - 55]]));
  lookShape(c, null, "#e9b63c", 1.5, k => { k.moveTo(x, base - 84); k.lineTo(x, base - 92); k.moveTo(x - 2.6, base - 89); k.lineTo(x + 2.6, base - 89); });
}
function lookSpruce(c, x, y, r, seed) {
  const k = r / 16, line = "#1f4a33", a = ["#5fae72", "#4f9d6c", "#6bb06a"][seed % 3];
  lookShape(c, "#8a5a36", "#4e3120", 1.1, lookBox(x - 2.4, y - 8, 4.8, 8, 1));
  [[15, 6, 16], [12, 16, 15], [8.6, 26, 15]].forEach(([w, up, h]) => lookShape(c, lookGrad(c, x - w * k, 0, x + w * k, 0, a, "#35805a", "#205a46"), line, 1.2, p => { p.moveTo(x, y - (up + h) * k); p.quadraticCurveTo(x + w * .4 * k, y - (up + h * .4) * k, x + w * k, y - up * k); p.quadraticCurveTo(x, y - (up - 4) * k, x - w * k, y - up * k); p.quadraticCurveTo(x - w * .4 * k, y - (up + h * .4) * k, x, y - (up + h) * k); }));
}
/* Stadttor: Holzbogen mit Wimpel in der Farbe der Stadt */
function lookGate(c, X, Y, col) {
  const line = "#4a2f2b", b = Y + 27;
  for (const x of [X - 5, X + 32]) lookShape(c, lookGrad(c, x, 0, x + 5, 0, "#d79a62", "#8a5632"), line, 1.1, lookBox(x, b - 40, 5, 40, 1.4));
  lookShape(c, lookGrad(c, 0, b - 50, 0, b - 38, "#e0a96f", "#a56a3c"), line, 1.2, k => { k.moveTo(X - 9, b - 37); k.quadraticCurveTo(X + 16, b - 53, X + 41, b - 37); k.lineTo(X + 41, b - 43); k.quadraticCurveTo(X + 16, b - 60, X - 9, b - 43); k.closePath(); });
  for (const x of [X + 2, X + 16, X + 30]) { const y = b - 43 - (x === X + 16 ? 3.4 : 0); lookShape(c, x === X + 16 ? "#fff6e0" : col, line, .9, lookPoly([[x - 4.6, y], [x + 4.6, y], [x + 4.6, y + 11], [x, y + 8], [x - 4.6, y + 11]])); }
  lookShape(c, col, line, .7, lookOval(X + 16, b - 42.4, 2.2));
}
function lookBuoy(c, x, y, fr) {
  const b = Math.sin(fr * .05) * 1.2;
  lookShape(c, null, "rgba(255,255,255,.8)", 1.2, lookOval(x, y + 5, 12 + b, 4));
  lookShape(c, "#4a4d6b", "#2e2f45", .8, lookBox(x - .9, y - 25 + b, 1.8, 22, .6));
  lookShape(c, "#e2483e", "#6e2430", 1, k => { k.moveTo(x + 1, y - 25 + b); k.lineTo(x + 16, y - 21 + b + Math.sin(fr * .09)); k.lineTo(x + 1, y - 13 + b); k.closePath(); });
  lookShape(c, null, "#fff", 2, k => { k.moveTo(x + 2, y - 23 + b); k.lineTo(x + 10, y - 17 + b); });
  lookShape(c, lookGrad(c, x - 8, 0, x + 8, 0, "#ffffff", "#ffb09a", "#e2483e"), "#6e2430", 1.1, lookOval(x, y - 1 + b, 7.4));
  lookShape(c, null, "#fff", 2.4, k => { k.moveTo(x - 7, y - 1 + b); k.quadraticCurveTo(x, y + 2 + b, x + 7, y - 1 + b); });
}
function lookOwPier(c, X, Y, t) {
  const line = "#5b3a26", n = 5;
  c.fillStyle = "rgba(20,60,90,.35)";
  c.fillRect(X + 7, Y, 24, n * 6.4 + 2);
  for (let i = 0; i < n; i++) lookShape(c, lookMix("#d9a566", "#b87f48", lookRnd(X, Y, i)), "rgba(91,58,38,.75)", .7, lookBox(X + 5, Y + i * 6.4, 22, 6.2, .8));
  for (const x of [X + 4, X + 28]) lookShape(c, lookGrad(c, x - 3, 0, x + 3, 0, "#c98f5a", "#7c4c2d"), line, .9, lookBox(x - 2.4, Y + 8, 4.8, 14, 1.6));
}
/* Malt ein Stück in zehn kurzen Schritten: acht Streifen Boden, Kleinteile, Gegenstände */
function* lookWorldChunk(w, cx, cy, s) {
  const S = LOOK_BASE, N = LOOK_CHUNK, x0 = cx * N, y0 = cy * N, cv = document.createElement("canvas"), c = cv.getContext("2d");
  cv.width = cv.height = Math.round(N * s);
  c.imageSmoothingQuality = "high";
  const soil = document.createElement("canvas"), g = soil.getContext("2d"), band = N / 8;
  soil.width = soil.height = N * 1.5;
  for (let i = 0; i < 8; i++) { g.drawImage(w.ground(x0, y0 + i * band, N, band, 1.5), 0, i * band * 1.5); yield; }
  c.drawImage(soil, 0, 0, cv.width, cv.height);
  c.setTransform(s, 0, 0, s, -x0 * s, -y0 * s);
  for (let y = cy * 8 - 1; y <= cy * 8 + 8; y++) for (let x = cx * 8 - 1; x <= cx * 8 + 8; x++) {
    const t = lookOwTile(x, y), X = x * S, Y = y * S;
    if (t === T_GRASS) lookTufts(c, x, y, lookNoise(x * .35, y * .35) > .52);
    else if (t === T_SAND && lookRnd(x, y, 7) > .55) { const a = X + 6 + lookRnd(x, y) * 18, b = Y + 8 + lookRnd(x, y, 1) * 16; lookShape(c, "#fff1dc", "#b98f6a", .7, k => { k.arc(a, b, 3, Math.PI, 0); k.lineTo(a, b + 2.4); k.closePath(); }); lookShape(c, "#cfc4b4", "#94867a", .6, lookOval(a + 9, b + 4, 2.4, 1.7)); }
    else if (t === T_OWPIER || t === T_WALOX) lookOwPier(c, X, Y, t);
    else if (LOOK_GATE[t]) lookShape(c, lookMix(LOOK_GATE[t], "#fff3dc", .35), lookMix(LOOK_GATE[t], "#3a2430", .4), 1, lookBox(X + 5, Y + 9, 22, 15, 4));
  }
  yield;
  const near = w.objs.filter(o => o.x1 + 30 > x0 && o.x0 - 4 < x0 + N && o.y + 14 > y0 && o.y0 < y0 + N);
  c.fillStyle = "rgba(48,40,92,.24)";
  near.forEach(o => {
    c.beginPath();
    if (o.shadow) { const [x, y, w2, d] = o.shadow; lookPoly([[x + 2, y - 2], [x + 12, y + d * .28], [x + w2 + d * .42, y + d * .28], [x + w2 + d * .42, y - d * .7], [x + w2 - 2, y - d]])(c); }
    if (o.tree) { const [x, y, r] = o.tree; lookOval(x + r * .55, y + 1, r * 1.15, r * .42)(c); }
    c.fill();
  });
  const none = { lit: [], smoke: [] };
  near.forEach(o => o.draw(c, none));
  return cv;
}
/* Zeichnet die Oberwelt. p: Figur in Weltpunkten */
function drawLookWorld(ctx, view, camX, camY, fr, p, player, drawFigure) {
  const w = lookWorld(), S = LOOK_BASE, N = LOOK_CHUNK, { W, H } = view, light = lookLight(), s = Math.min(3, view.s);
  if (w.s !== s) { w.s = s; w.chunks.clear(); w.job = null; }
  const get = (x, y) => { const k = x + "," + y; let e = w.chunks.get(k); if (!e) { const j = w.job && w.job.k === k ? w.job.g : lookWorldChunk(w, x, y, s); if (w.job && w.job.k === k) w.job = null; let q; do q = j.next(); while (!q.done); w.chunks.set(k, e = { cv: q.value }); } e.use = ++w.use; return e.cv; };
  const a = Math.floor(camX / N), b = Math.floor((camX + W) / N), c0 = Math.floor(camY / N), d = Math.floor((camY + H) / N);
  const made = w.chunks.size;
  ctx.imageSmoothingEnabled = s !== view.s;
  for (let y = c0; y <= d; y++) for (let x = a; x <= b; x++) ctx.drawImage(get(x, y), x * N - camX, y * N - camY, N, N);
  // Nachbarstücke auf Vorrat, je Bild ein kleiner Schritt
  if (made === w.chunks.size && w.job) {
    const q = w.job.g.next();
    if (q.done) { w.chunks.set(w.job.k, { cv: q.value, use: ++w.use }); w.job = null; }
  } else if (made === w.chunks.size) {
    find: for (let y = c0 - 1; y <= d + 1; y++) for (let x = a - 1; x <= b + 1; x++) if (x >= 0 && y >= 0 && x * 8 < MAP_W && y * 8 < MAP_H && !w.chunks.has(x + "," + y)) { w.job = { k: x + "," + y, g: lookWorldChunk(w, x, y, s) }; break find; }
  }
  if (w.chunks.size > Math.max(LOOK_CHUNKS_MAX, (b - a + 3) * (d - c0 + 3))) { let k = null, m = Infinity; w.chunks.forEach((e, q) => { if (e.use < m) { m = e.use; k = q; } }); w.chunks.delete(k); }
  ctx.save();
  ctx.translate(-camX, -camY);
  const seen = (x, y, m = 40) => x > camX - m && x < camX + W + m && y > camY - m && y < camY + H + m;
  ctx.lineCap = "round";
  for (let y = Math.floor(camY / S); y <= (camY + H) / S; y++) for (let x = Math.floor(camX / S); x <= (camX + W) / S; x++) {
    if (lookOwTile(x, y) !== T_WATER) continue;
    const q = Math.sin(fr * .03 + lookRnd(x, y) * 6.3);
    if (q < .1) continue;
    const wx = x * S + 6 + lookRnd(x, y, 4) * 20 + q * 2, wy = y * S + 5 + lookRnd(x, y, 7) * 22, l = 3 + q * 4;
    ctx.strokeStyle = `rgba(240,255,255,${q * .55})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(wx - l, wy);
    ctx.quadraticCurveTo(wx, wy - 1.8, wx + l, wy);
    ctx.stroke();
  }
  w.L.shore.forEach(([x, y, k]) => {
    if (!seen(x, y)) return;
    const q = Math.sin(fr * .045 + x * .2 + y * .13);
    ctx.strokeStyle = `rgba(255,255,255,${.4 + q * .22})`;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    if (k) { ctx.moveTo(x + 3, y - 5 - q); ctx.quadraticCurveTo(x + 16, y - 7 - q * 1.6, x + 29, y - 5 - q); } else { ctx.moveTo(x + 5 + q, y + 3); ctx.quadraticCurveTo(x + 7 + q * 1.6, y + 16, x + 5 + q, y + 29); }
    ctx.stroke();
  });
  // Boote und Schwäne auf dem See
  [[20, 17.2, 5, .0016, 0], [26, 21.4, 6, .0012, 2], [41, 18, 4, .0015, 4]].forEach(([x, y, r, v, o]) => { const bx = (x + Math.sin(fr * v + o) * r) * S, by = y * S + Math.sin(fr * .035 + o) * 1.2; if (seen(bx, by, 60)) lookBoat(ctx, bx, by, Math.sin(fr * .028 + o) * .035); });
  [[15, 21, 1], [30, 15, 3], [45, 21, 5]].forEach(([x, y, o]) => { const bx = x * S + Math.sin(fr * .004 + o) * 40; if (seen(bx, y * S)) lookSwan(ctx, bx, y * S, Math.cos(fr * .004 + o) > 0, fr); });
  const dx = DIVE_TILE.x * S + 16, dy = DIVE_TILE.y * S + 22;
  if (seen(dx, dy)) lookBuoy(ctx, dx, dy, fr);
  const wx = WALOX_TILE.x * S + 16;
  if (player.waloxDefeated) { const y = WALOX_TILE.y * S + 16; if (seen(wx, y, 70)) lookWhirl(ctx, wx, y, fr); }
  else if (player.waloxUnlocked) { const y = (WALOX_TILE.y - 2) * S + 16; if (seen(wx, y, 90)) lookWalox(ctx, wx, y, fr); }
  drawFigure(ctx);
  const none = { lit: [], smoke: [] };
  w.objs.forEach(o => { if (o.y > p.y + 10 && o.x1 > p.x - 14 && o.x0 < p.x + 14 && o.y0 < p.y + 14 && o.y < p.y + 110) o.draw(ctx, none); });
  w.L.smoke.forEach(([x, y], k) => { if (seen(x, y)) for (let i = 0; i < 4; i++) { const t = (fr * .0045 + i / 4 + k * .13) % 1; ctx.fillStyle = `rgba(255,252,246,${(1 - t) * .42})`; ctx.beginPath(); ctx.arc(x + Math.sin(t * 5 + k) * 3 + t * 9, y - t * 26, 2 + t * 4.5, 0, 7); ctx.fill(); } });
  if (light.mul) {
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = light.mul;
    ctx.fillRect(camX, camY, W, H);
    ctx.globalCompositeOperation = "source-over";
  }
  if (light.glow) {
    const lit = w.L.lit.filter(r => seen(r[0], r[1]));
    ctx.fillStyle = `rgba(255,214,120,${light.glow * .88})`;
    lit.forEach(r => ctx.fillRect(r[0], r[1], r[2], r[3]));
    ctx.globalCompositeOperation = "lighter";
    lit.forEach((r, i) => { if (i % 3 === 0) lookGlow(ctx, r[0] + r[2] / 2, r[1] + r[3] / 2 + 3, 20, "255,170,80", light.glow * .24); });
    lookGlow(ctx, p.x, p.y, 84, "255,190,110", light.glow * .3); // Laterne der Figur
    ctx.globalCompositeOperation = "source-over";
  }
  CITIES.forEach(c => {
    if (c.id === "ravensburg" && !player.waloxDefeated) return;
    const x = c.x * S + 16, y = c.y * S;
    if (!seen(x, y, 80)) return;
    const ok = player.beaten && player.beaten.includes(c.id);
    lookSign(ctx, c.name + (ok ? " ✓" : ""), x, y + 46, ok ? "#2c7a45" : "#4b4350", 11);
  });
  ctx.restore();
}
/* Aquariummon als Bild für Zeichenflächen */
const lookMonCache = {};
function lookMonImage(key) {
  if (lookMonCache[key]) return lookMonCache[key];
  const im = new Image(), svg = MON_ART[key]("m_").replace(/<ellipse class="lk-eye"[^>]*>/g, "");
  im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -14 144 124" width="576" height="496">${svg}</svg>`);
  return lookMonCache[key] = im;
}
/* Mitte bei x,y, size ist die Breite wie bei MonSprite */
function lookDrawMon(ctx, key, x, y, size, flip) {
  const im = lookMonImage(key), k = size / 120;
  if (!im.complete || !im.naturalWidth) return;
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(im, -72 * k, -62 * k, 144 * k, 124 * k);
  ctx.restore();
}
function lookWalox(c, x, y, fr) {
  const b = Math.sin(fr * .04) * 3;
  for (let i = 0; i < 3; i++) { const t = (fr * .008 + i / 3) % 1; lookShape(c, null, `rgba(255,255,255,${(1 - t) * .8})`, 2, lookOval(x, y + 14, 30 + t * 34, 10 + t * 12)); }
  c.save();
  c.beginPath();
  c.rect(x - 70, y - 90, 140, 108);
  c.clip();
  lookDrawMon(c, "walox", x, y - 8 + b, 84);
  c.restore();
  lookShape(c, null, "rgba(255,255,255,.85)", 2.4, k => { k.moveTo(x - 38, y + 17); k.quadraticCurveTo(x - 18, y + 13, x, y + 17); k.quadraticCurveTo(x + 18, y + 21, x + 38, y + 16); });
  lookSign(c, "⭐ Walox", x, y - 48, "#1f6f95", 11);
}
function lookWhirl(c, x, y, fr) {
  lookShape(c, "rgba(24,86,140,.45)", null, 0, lookOval(x, y, 34, 20));
  for (let i = 0; i < 4; i++) {
    const a = fr * .05 + i * Math.PI / 2;
    lookShape(c, null, `rgba(255,255,255,${.9 - i * .12})`, 2.6 - i * .3, k => { for (let t = 0; t < 4.6; t += .25) { const r = 4 + t * 6; k.lineTo(x + Math.cos(t * .9 + a) * r, y + Math.sin(t * .9 + a) * r * .6); } });
  }
  lookShape(c, "#1d5688", null, 0, lookOval(x, y, 5, 3));
  lookSign(c, "Strudel", x, y - 24, "#1f6f95", 11);
}
function lookMiniMap(ctx) {
  for (let y = 0; y < MAP_H; y++) for (let x = 0; x < MAP_W; x++) {
    const t = THE_MAP[y][x];
    ctx.fillStyle = LOOK_GATE[t] || { [T_WATER]: "#46a4cf", [T_TREE]: "#3f7f45", [T_GRASS]: "#8cc963", [T_SAND]: "#f3e0a6", [T_PATH]: "#e2cfa8", [T_HOUSE]: "#c8553d", [T_OWPIER]: "#a56a3c", [T_WALOX]: "#a56a3c", [T_DIVE]: "#e2483e" }[t] || "#e2cfa8";
    ctx.fillRect(x, y, 1, 1);
  }
}
