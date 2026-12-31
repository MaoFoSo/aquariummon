/* ═══ NEUER STIL: TAUCHEN ═══ Der Seegrund wird einmal gemalt, Pflanzen, Truhen und Licht bewegen sich darüber */
const LOOK_DIVE = { s: 0, cv: null };
const lookUw = (x, y) => UW_MAP[y] ? UW_MAP[y][x] ?? U_ROCK : U_ROCK;
function lookPaintDive(s) {
  const cv = document.createElement("canvas"), S = UTS, W = UW_W * S, H = UW_H * S;
  cv.width = Math.round(W * s);
  cv.height = Math.round(H * s);
  const c = cv.getContext("2d");
  c.scale(s, s);
  c.fillStyle = "#86cfc9";
  c.fillRect(0, 0, W, H);
  // helle und dunkle Sandflächen
  for (let i = 0; i < 90; i++) {
    const x = lookRnd(i, 201) * W, y = lookRnd(i, 202) * H, r = 50 + lookRnd(i, 203) * 90, g = c.createRadialGradient(x, y, 0, x, y, r), a = i % 3 ? "232,236,190" : "38,128,160";
    g.addColorStop(0, `rgba(${a},.3)`);
    g.addColorStop(1, `rgba(${a},0)`);
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Rippeln im Sand
  for (let i = 0; i < 420; i++) {
    const x = lookRnd(i, 211) * W, y = lookRnd(i, 212) * H, l = 7 + lookRnd(i, 213) * 12;
    lookShape(c, null, i % 2 ? "rgba(255,255,235,.38)" : "rgba(33,110,135,.24)", 1.5, k => { k.moveTo(x - l, y); k.quadraticCurveTo(x - l / 2, y - 4, x, y); k.quadraticCurveTo(x + l / 2, y + 4, x + l, y); });
  }
  for (let y = 0; y < UW_H; y++) for (let x = 0; x < UW_W; x++) {
    const t = lookUw(x, y), px = x * S, py = y * S, r = lookRnd(x, y, 21);
    if (t === U_KELP || t === U_WEED) lookShape(c, t === U_KELP ? "rgba(16,82,92,.42)" : "rgba(36,120,104,.26)", null, 0, lookOval(px + 16, py + 20, 23, 18));
    if (t !== U_SAND) continue;
    if (r < .1) lookShape(c, ["#f3dcc6", "#c3cfd2", "#9db9c4"][Math.floor(r * 30)], "rgba(38,74,104,.7)", 1.2, lookOval(px + 8 + r * 150, py + 20, 3.6 + r * 14, 2.8 + r * 10));
    else if (r < .135) { // Muschel
      const mx = px + 16, my = py + 18;
      lookShape(c, "#ffd9c9", "#a35d62", 1.3, k => { k.moveTo(mx, my + 5); k.quadraticCurveTo(mx - 9, my, mx - 5, my - 5); k.quadraticCurveTo(mx, my - 9, mx + 5, my - 5); k.quadraticCurveTo(mx + 9, my, mx, my + 5); });
      lookShape(c, null, "rgba(163,93,98,.6)", 1, k => { for (const d of [-3, 0, 3]) { k.moveTo(mx, my + 4); k.lineTo(mx + d, my - 5); } });
    } else if (r < .16) { // Seestern
      lookShape(c, "#ffb05c", "#a8542a", 1.3, lookPoly([...Array(10)].map((_, i) => { const a = i * Math.PI / 5 - 1.57, q = i % 2 ? 3 : 7; return [px + 16 + Math.cos(a) * q, py + 17 + Math.sin(a) * q]; })));
    }
  }
  // Felsen: alle Buckel verschmelzen zu einer Form mit gemeinsamer Kontur
  const bumps = [];
  for (let y = -1; y <= UW_H; y++) for (let x = -1; x <= UW_W; x++) if (lookUw(x, y) === U_ROCK) for (const [dx, dy, i] of [[10, 10, 0], [23, 11, 1], [11, 23, 2], [23, 22, 3]]) bumps.push([x * S + dx + (lookRnd(x, y, i) - .5) * 5, y * S + dy + (lookRnd(x, y, i + 5) - .5) * 5, 11 + lookRnd(x, y, i + 9) * 3.6]);
  const all = (dx, dy, g, col) => { c.fillStyle = col; for (const [x, y, r] of bumps) { c.beginPath(); c.arc(x + dx, y + dy, r + g, 0, 7); c.fill(); } };
  all(7, 9, 1, "#5fb0b4");
  all(0, 5, 2.2, "#1d3a5c");
  all(0, 0, 2.2, "#1d3a5c");
  all(0, 4, 0, "#3a6184");
  all(0, 0, 0, "#5f8ba6");
  for (const [x, y, r] of bumps) {
    const k = lookRnd(x, y, 3), g = c.createRadialGradient(x - r * .4, y - r * .5, 0, x, y, r);
    g.addColorStop(0, k > .5 ? "rgba(196,226,232,.62)" : "rgba(160,204,218,.5)");
    g.addColorStop(1, "rgba(140,190,208,0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
    if (k > .72) lookShape(c, "#6fbb78", null, 0, lookOval(x - 1, y - r * .35, r * .55, r * .3));
    if (k < .12) lookShape(c, null, "rgba(29,58,92,.45)", 1.2, l => { l.moveTo(x - 5, y + 2); l.lineTo(x, y + 5); l.lineTo(x + 5, y + 2); });
  }
  return cv;
}
function lookDivePlant(c, x, y, h, sway, dark) {
  const cols = dark ? ["#0f4f4a", "#1f7f62", "#43a873"] : ["#1d6a4c", "#46b06a", "#92db7d"];
  for (const [w, col, o] of [[7, cols[0], 0], [4.4, cols[1], 0], [1.5, cols[2], -1]]) lookShape(c, null, col, w, k => { k.moveTo(x + o, y); k.bezierCurveTo(x + o - sway * .6, y - h * .35, x + o + sway, y - h * .7, x + o + sway * 1.3, y - h); });
}
function lookDiveCoral(c, x, y, k) {
  const [dark, mid, lite] = [["#9c3350", "#f0708a", "#ffb3bd"], ["#a8502a", "#ff9b52", "#ffd09a"], ["#61389c", "#ab7ae6", "#dcc0ff"]][k];
  lookShape(c, "rgba(25,84,112,.32)", null, 0, lookOval(x + 5, y + 1, 17, 6));
  const arms = [[0, 0, -2, -14], [-2, -12, -11, -22], [-1, -12, 9, -23], [-8, -18, -15, -17], [6, -18, 14, -16], [-2, -12, -1, -29]];
  for (const [w, col, o] of [[9.5, dark, 0], [6.4, mid, 0], [1.9, lite, -1.4]]) lookShape(c, null, col, w, p => arms.forEach(([a, b, d, e]) => { p.moveTo(x + a + o, y + b); p.quadraticCurveTo(x + (a + d) / 2 + o + 1, y + b - 4, x + d + o, y + e); }));
}
function lookChest(c, x, y, open, fr) {
  const line = "#4a2a1c";
  lookShape(c, "rgba(25,84,112,.35)", null, 0, lookOval(x + 4, y + 1, 17, 6));
  if (!open) lookGlow(c, x, y - 11, 30, "255,226,120", .5 + Math.sin(fr * .08) * .2);
  if (open) {
    lookShape(c, "#8a4f2c", line, 1.8, k => { k.moveTo(x - 13, y - 14); k.lineTo(x - 12, y - 24); k.quadraticCurveTo(x, y - 30, x + 12, y - 24); k.lineTo(x + 13, y - 14); k.closePath(); });
    lookShape(c, "#3a2027", line, 1.4, lookBox(x - 13, y - 17, 26, 7, 2));
  }
  lookShape(c, lookGrad(c, x - 13, y - 14, x + 13, y, "#d99654", "#b06a37", "#7e4527"), line, 1.8, lookBox(x - 13, y - 13, 26, 14, 2.5));
  if (!open) lookShape(c, lookGrad(c, x - 13, y - 24, x + 10, y - 12, "#f0b46c", "#bf773e", "#8a4d2b"), line, 1.8, k => { k.moveTo(x - 14, y - 12); k.lineTo(x - 14, y - 15); k.quadraticCurveTo(x - 13, y - 24, x, y - 24); k.quadraticCurveTo(x + 13, y - 24, x + 14, y - 15); k.lineTo(x + 14, y - 12); k.closePath(); });
  for (const d of [-9, 6]) lookShape(c, "#ffd257", "#8a5a1c", 1, lookBox(x + d, open ? y - 13 : y - 22, 3, open ? 14 : 23, 1));
  if (!open) lookShape(c, "#ffe28a", "#8a5a1c", 1.2, lookBox(x - 3.4, y - 14, 6.8, 7, 2));
}
function drawLookDive(ctx, view, camX, camY, fr, p, facing, moving, player) {
  const S = UTS, { W, H } = view, s = Math.min(2.4, view.s), opened = player.chests || [];
  if (LOOK_DIVE.s !== s) { LOOK_DIVE.cv = lookPaintDive(s); LOOK_DIVE.s = s; }
  ctx.fillStyle = "#2f6f92";
  ctx.fillRect(0, 0, W, H);
  ctx.imageSmoothingEnabled = s !== view.s;
  ctx.drawImage(LOOK_DIVE.cv, -camX, -camY, UW_W * S, UW_H * S);
  ctx.save();
  ctx.translate(-camX, -camY);
  // Lichtnetz auf dem Sand
  ctx.lineCap = "round";
  ctx.globalAlpha = .3;
  for (let y = Math.floor(camY / 46) - 1; y < (camY + H) / 46 + 1; y++) for (let x = Math.floor(camX / 58) - 1; x < (camX + W) / 58 + 1; x++) {
    const a = x * 58 + (y & 1) * 29 + Math.sin(fr * .017 + x * 1.7 + y) * 7, b = y * 46 + Math.cos(fr * .014 + y * 1.3 + x) * 6;
    lookShape(ctx, null, "#f4fff0", 1.7, k => { k.moveTo(a, b); k.quadraticCurveTo(a + 15, b - 13, a + 31, b - 2); k.quadraticCurveTo(a + 24, b + 13, a + 30, b + 25); k.moveTo(a + 31, b - 2); k.quadraticCurveTo(a + 44, b - 8, a + 56, b + 1); });
  }
  ctx.globalAlpha = 1;
  const x0 = Math.max(0, Math.floor(camX / S) - 1), x1 = Math.min(UW_W - 1, Math.ceil((camX + W) / S)), bob = Math.sin(fr * .06) * 1.6;
  const me = () => {
    lookShape(ctx, "rgba(22,80,110,.3)", null, 0, lookOval(p.x + 3, p.y + 12, 11, 4));
    drawLookPlayer(ctx, p.x, p.y + bob, facing, moving, fr, player.gender, true);
    lookDiveGear(ctx, p.x, p.y + bob, facing, fr);
  };
  let done = false;
  for (let y = Math.max(0, Math.floor(camY / S) - 1); y <= Math.min(UW_H - 1, Math.ceil((camY + H) / S) + 1); y++) {
    if (!done && p.y + 10 < y * S + 26) { me(); done = true; }
    for (let x = x0; x <= x1; x++) {
      const t = lookUw(x, y), px = x * S, py = y * S;
      if (t === U_WEED || t === U_KELP) {
        const kelp = t === U_KELP;
        for (let k = 0; k < (kelp ? 4 : 3); k++) lookDivePlant(ctx, px + 5 + k * (kelp ? 7.4 : 11) + lookRnd(x, y, k) * 3, py + 27 + lookRnd(x, y, k + 4) * 5, (kelp ? 36 : 20) + lookRnd(x, y, k + 8) * (kelp ? 12 : 9), Math.sin(fr * .035 + x * .9 + y * .6 + k * .5) * (kelp ? 6 : 4), kelp);
      } else if (t === U_CORAL) lookDiveCoral(ctx, px + 16, py + 28, Math.floor(lookRnd(x, y, 2) * 3));
      else if (t === U_CHEST) lookChest(ctx, px + 16, py + 26, opened.includes("c" + x + "_" + y), fr);
      else if (t === U_EXIT) {
        lookShape(ctx, lookGrad(ctx, 0, py - 90, 0, py + 30, "rgba(255,255,230,0)", "rgba(255,255,220,.75)"), null, 0, lookPoly([[px + 6, py - 90], [px + 26, py - 90], [px + 34, py + 26], [px - 2, py + 26]]));
        lookShape(ctx, "rgba(255,255,235,.8)", null, 0, lookOval(px + 16, py + 25, 18, 6));
        const q = py + 7 + Math.sin(fr * .08) * 3;
        lookShape(ctx, "#fffdf5", "#233a63", 1.8, lookPoly([[px + 16, q - 10], [px + 27, q + 2], [px + 20, q + 2], [px + 20, q + 11], [px + 12, q + 11], [px + 12, q + 2], [px + 5, q + 2]]));
      }
    }
  }
  if (!done) me();
  ctx.restore();
  // kleine Fischschwärme über dem Grund
  UW_FISH.forEach((f, n) => {
    const span = W + 200, x = ((f.ph + fr * f.sp * f.dir * 2 - camX * .9) % span + span) % span - 100, y = ((f.y - camY * .9 + Math.sin(fr * .02 + f.ph) * 10) % (H + 80) + H + 80) % (H + 80) - 40, z = 5.5 * f.s + 2.4;
    for (let k = 0; k < 4; k++) {
      const a = x + k * 19 * f.dir - (k % 2) * 6, b = y + [0, 11, -9, 5][k], d = f.dir, w = Math.sin(fr * .2 + k + n) * z * .35;
      ctx.globalAlpha = .85;
      lookShape(ctx, ["#bfe9f2", "#ffd98a", "#ffb39c"][n % 3], "#2a5f86", 1.1, c => { c.moveTo(a + z * 1.3 * d, b); c.quadraticCurveTo(a, b - z, a - z * d, b); c.lineTo(a - z * 1.9 * d, b - z * .6 + w); c.lineTo(a - z * 1.9 * d, b + z * .6 + w); c.lineTo(a - z * d, b); c.quadraticCurveTo(a, b + z, a + z * 1.3 * d, b); c.closePath(); });
      lookShape(ctx, "#1d2c4d", null, 0, lookOval(a + z * .65 * d, b - z * .12, z * .16));
    }
  });
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 5; i++) {
    const x = ((i * 230 - camX * .3 + fr * .25) % (W + 300) + W + 300) % (W + 300) - 150;
    lookShape(ctx, lookGrad(ctx, 0, 0, 0, H, "rgba(200,245,235,.2)", "rgba(200,245,235,0)"), null, 0, lookPoly([[x, 0], [x + 46, 0], [x + 150, H], [x + 60, H]]));
  }
  ctx.globalCompositeOperation = "source-over";
  UW_BUBBLES.forEach(b => {
    const x = ((b.x - camX) % W + W) % W + Math.sin(fr * .03 + b.ph) * 6, y = H - (fr * b.sp * 2 + b.ph * 120) % (H + 40) + 20;
    lookShape(ctx, "rgba(225,252,255,.25)", "rgba(240,255,255,.8)", 1, lookOval(x, y, b.r * 1.7));
  });
  const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .4, W / 2, H / 2, Math.max(W, H) * .8);
  v.addColorStop(0, "rgba(20,60,110,0)");
  v.addColorStop(1, "rgba(20,60,110,.42)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}
/* Taucherbrille, Schnorchel und Atemblasen */
function lookDiveGear(c, x, y, facing, fr) {
  const side = facing === "left" ? -1 : 1, front = facing === "down", back = facing === "up", e = y - 11.5;
  const tube = x + side * 8.5;
  lookShape(c, null, "#8a3a22", 3.6, k => { k.moveTo(tube - side * 3, e + 5); k.quadraticCurveTo(tube, e + 5, tube, e); k.lineTo(tube, e - 13); });
  lookShape(c, null, "#ff8a3c", 2, k => { k.moveTo(tube - side * 3, e + 5); k.quadraticCurveTo(tube, e + 5, tube, e); k.lineTo(tube, e - 13); });
  if (!back) lookShape(c, "rgba(170,232,255,.55)", "#233a63", 1.5, front ? lookBox(x - 7, e - 3.4, 14, 7, 3) : lookBox(x + (side > 0 ? 0 : -8), e - 3.4, 8, 7, 3));
  for (let i = 0; i < 3; i++) {
    const t = (fr * .8 + i * 22) % 66;
    c.globalAlpha = 1 - t / 66;
    lookShape(c, "rgba(225,252,255,.3)", "#f2ffff", 1, lookOval(tube + Math.sin(t * .2) * 2.4, e - 17 - t * .6, 1.8 + i * .5));
  }
  c.globalAlpha = 1;
}
