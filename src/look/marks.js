/* ═══ NEUER STIL: WEITERE WAHRZEICHEN, MAUERN UND BERG ═══ X, Y ist die linke obere Ecke in Weltpunkten */
const lookCyl = (c, x, w, y0, y1, a, b, d, line, lw = 1.3, top = w) => lookShape(c, lookGrad(c, x - w, 0, x + w, 0, a, b, d), line, lw, lookPoly([[x - top, y0], [x + top, y0], [x + w, y1], [x - w, y1]]));
Object.assign(LOOK_MARKS, {
  zeppelin(c, L, X, Y, W, H) {
    const b = Y + H - 1, line = "#3f3f5a", cx = X + W / 2, ay = Y - 16;
    lookShape(c, lookGrad(c, X, 0, X + W, 0, "#ffffff", "#e6ecf2", "#aab6c8"), line, 1.4, lookBox(X + 2, b - 34, W - 4, 34, 2));
    for (let i = 0; i < 6; i++) if (i !== 2 && i !== 3) lookWindow(c, L.lit, X + 9 + i * 19.6, b - 24, 12, 13, null);
    lookShape(c, "#5b8fb8", line, 1, lookBox(cx - 14, b - 24, 28, 24, 3));
    lookShape(c, lookGrad(c, cx - 12, 0, cx + 12, 0, "#d6f1fb", "#7fb7d6"), line, .8, lookBox(cx - 12, b - 22, 11.4, 22, 2));
    lookShape(c, lookGrad(c, cx - 12, 0, cx + 12, 0, "#d6f1fb", "#7fb7d6"), line, .8, lookBox(cx + .6, b - 22, 11.4, 22, 2));
    L.lit.push([cx - 11, b - 20, 22, 14]);
    lookShape(c, lookGrad(c, 0, b - 48, 0, b - 32, "#8fa6c4", "#5b7396"), line, 1.4, k => { k.moveTo(X - 2, b - 33); k.quadraticCurveTo(cx, b - 58, X + W + 2, b - 33); k.closePath(); });
    for (const s of [-1, 1]) lookShape(c, "#4a4d6b", line, .8, lookPoly([[cx + s * 26 - 2, b - 40], [cx + s * 22, ay + 12], [cx + s * 26 + 2, b - 40]]));
    for (const s of [-1, 1]) lookShape(c, "#e2584a", line, 1.1, lookPoly([[cx + 40, ay + s * 7], [cx + 60, ay + s * 21], [cx + 66, ay + s * 17], [cx + 58, ay + s * 2]]));
    lookShape(c, lookGrad(c, 0, ay - 17, 0, ay + 17, "#ffffff", "#dfe5ee", "#93a0b8"), line, 1.5, k => { k.moveTo(cx - 60, ay); k.bezierCurveTo(cx - 54, ay - 21, cx + 18, ay - 22, cx + 64, ay); k.bezierCurveTo(cx + 18, ay + 22, cx - 54, ay + 21, cx - 60, ay); });
    lookShape(c, null, "rgba(80,90,120,.4)", .9, k => { k.moveTo(cx - 58, ay - 2); k.quadraticCurveTo(cx, ay - 9, cx + 60, ay - 1); k.moveTo(cx - 58, ay + 3); k.quadraticCurveTo(cx, ay + 10, cx + 60, ay + 2); });
    lookShape(c, "#e2584a", null, 0, k => { k.moveTo(cx - 59, ay - 1.6); k.quadraticCurveTo(cx, ay - 4, cx + 62, ay - 1); k.lineTo(cx + 62, ay + 1.4); k.quadraticCurveTo(cx, ay + 1, cx - 59, ay + 2.4); k.closePath(); });
    lookShape(c, "#5b8fb8", line, 1, lookBox(cx - 18, ay + 14, 24, 7, 2.6));
    for (let i = 0; i < 4; i++) { c.fillStyle = "#e8f7ff"; c.fillRect(cx - 15 + i * 5, ay + 16, 3.2, 2.6); L.lit.push([cx - 15 + i * 5, ay + 16, 3.2, 2.6]); }
  },
  moleturm(c, L, X, Y) {
    const x = X + 16, b = Y + 26, line = "#3b4660";
    lookShape(c, "#cbbfae", line, 1.1, lookBox(x - 14, b - 5, 28, 8, 2));
    for (const s of [-1, 1]) lookShape(c, null, "#6f86a4", 3, k => { k.moveTo(x + s * 11, b - 4); k.lineTo(x + s * 7, b - 78); });
    for (let i = 0; i < 6; i++) lookShape(c, null, i % 2 ? "#e2584a" : "#8ba0ba", 1.8, k => { const y = b - 8 - i * 12, r = 10.6 - i * .6; k.moveTo(x - r, y); k.lineTo(x + r, y - 6); k.moveTo(x - r, y - 6); k.lineTo(x + r, y - 6); });
    lookShape(c, lookGrad(c, x - 13, 0, x + 13, 0, "#ffffff", "#d3deea", "#8fa2ba"), line, 1.3, lookBox(x - 13, b - 92, 26, 14, 2));
    for (let i = 0; i < 3; i++) { lookShape(c, "#7fc0de", line, .6, lookBox(x - 10.4 + i * 7.2, b - 89, 5.8, 6.4, 1)); L.lit.push([x - 10 + i * 7.2, b - 88.6, 5, 5.6]); }
    lookShape(c, "#e2584a", line, 1.2, lookPoly([[x - 16, b - 92], [x, b - 103], [x + 16, b - 92]]));
    lookShape(c, null, line, 1.3, k => { k.moveTo(x, b - 103); k.lineTo(x, b - 114); });
    lookShape(c, "#ffd257", line, .7, lookPoly([[x + .6, b - 114], [x + 11, b - 110.6], [x + .6, b - 107]]));
  },
  leuchtturm(c, L, X, Y) {
    const x = X + 16, b = Y + 26, line = "#3b4660";
    lookShape(c, "#c9bba8", line, 1.1, lookBox(x - 15, b - 6, 30, 9, 2));
    lookCyl(c, x, 11, b - 76, b - 5, "#ffffff", "#f1ead9", "#b8b0bc", line, 1.4, 7.4);
    for (const [y, r] of [[b - 24, 10], [b - 52, 8.6]]) lookShape(c, lookGrad(c, x - r, 0, x + r, 0, "#ff8f7a", "#d8483c", "#9c2f38"), line, .8, lookPoly([[x - r + .6, y - 11], [x + r - .6, y - 11], [x + r + .4, y], [x - r - .4, y]]));
    lookShape(c, "#8a4b2d", line, .8, lookBox(x - 3.4, b - 17, 6.8, 12, 3));
    for (const y of [b - 44, b - 70]) { lookShape(c, "#5b7f96", line, .6, lookBox(x - 1.8, y, 3.6, 5, 1.6)); L.lit.push([x - 1.6, y + .3, 3.2, 4.4]); }
    lookShape(c, "#4a4d6b", line, 1, lookBox(x - 10, b - 80, 20, 4.4, 1.4));
    lookShape(c, "#fff0a8", line, 1, lookBox(x - 5.6, b - 91, 11.2, 11, 1.6));
    L.lit.push([x - 5, b - 90, 10, 9]);
    lookShape(c, lookGrad(c, x - 8, 0, x + 8, 0, "#ff8f7a", "#c8403a"), line, 1.1, k => { k.moveTo(x - 8, b - 91); k.quadraticCurveTo(x, b - 104, x + 8, b - 91); k.closePath(); });
    lookShape(c, null, line, 1.2, k => { k.moveTo(x, b - 97); k.lineTo(x, b - 104); });
  },
  loewe(c, L, X, Y) {
    const x = X + 16, b = Y + 27, line = "#5a4a4a", st = ["#fff8ea", "#e2d4bd", "#a89789"], g = (y0, y1) => lookGrad(c, x - 12, y0, x + 12, y1, ...st);
    lookShape(c, g(b - 26, b), line, 1.2, lookBox(x - 13, b - 24, 26, 24, 1.4));
    lookShape(c, "#fff4de", line, 1, lookBox(x - 15, b - 27, 30, 4.6, 1.4));
    lookShape(c, "#fff4de", line, 1, lookBox(x - 15, b - 3, 30, 4.6, 1.4));
    lookShape(c, null, line, 4.6, k => { k.moveTo(x + 9, b - 31); k.quadraticCurveTo(x + 18, b - 36, x + 14, b - 45); });
    lookShape(c, null, st[1], 2.4, k => { k.moveTo(x + 9, b - 31); k.quadraticCurveTo(x + 18, b - 36, x + 14, b - 45); });
    lookShape(c, st[1], line, .9, lookOval(x + 14, b - 46, 3, 3.6));
    lookShape(c, g(b - 50, b - 26), line, 1.3, k => { k.moveTo(x - 8, b - 27); k.quadraticCurveTo(x - 9, b - 46, x, b - 50); k.quadraticCurveTo(x + 12, b - 44, x + 12, b - 33); k.quadraticCurveTo(x + 13, b - 27, x + 9, b - 27); k.closePath(); });
    for (const s of [-7, -1]) lookShape(c, st[0], line, 1, lookBox(x + s - 2.4, b - 38, 5, 11.4, 2));
    lookShape(c, lookGrad(c, x - 16, b - 66, x + 8, b - 44, "#f2dfb4", "#cfae78", "#9a7a58"), line, 1.3, k => { for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283, r = 11.4; const px = x - 4 + Math.cos(a) * r, py = b - 55 + Math.sin(a) * r; i ? k.quadraticCurveTo(x - 4 + Math.cos(a - .285) * 14.4, b - 55 + Math.sin(a - .285) * 14.4, px, py) : k.moveTo(px, py); } k.quadraticCurveTo(x - 4 + Math.cos(-.285) * 14.4, b - 55 + Math.sin(-.285) * 14.4, x + 7.4, b - 55); });
    lookShape(c, st[0], line, 1.1, lookOval(x - 5, b - 54, 8, 7.6));
    for (const s of [-8, -2]) lookShape(c, "#3a2a2a", null, 0, lookOval(x + s, b - 56, 1.2, 1.5));
    lookShape(c, "#7a4a3a", null, 0, lookPoly([[x - 7, b - 53], [x - 3, b - 53], [x - 5, b - 50.6]]));
    lookShape(c, null, line, 1, k => { k.moveTo(x - 8, b - 49.6); k.quadraticCurveTo(x - 6.4, b - 48, x - 5, b - 50.4); k.quadraticCurveTo(x - 3.6, b - 48, x - 2, b - 49.6); });
  },
  seebuehne(c, L, X, Y, W, H) {
    // Offene Muschel über der Bühne, davor Sitzreihen
    const b = Y + H - 2, cx = X + W / 2, line = "#4a2f4a";
    lookShape(c, "#b87f48", line, 1.2, lookBox(X + 2, b - 34, W - 4, 32, 3));
    for (let i = 0; i < 9; i++) lookShape(c, i % 2 ? "#ffb84a" : "#ff8a5a", line, 1, k => { const a = Math.PI + i * Math.PI / 9, z = Math.PI + (i + 1) * Math.PI / 9, r = 52; k.moveTo(cx, b - 22); k.lineTo(cx + Math.cos(a) * r, b - 22 + Math.sin(a) * r * 1.05); k.quadraticCurveTo(cx + Math.cos((a + z) / 2) * r * 1.12, b - 22 + Math.sin((a + z) / 2) * r * 1.18, cx + Math.cos(z) * r, b - 22 + Math.sin(z) * r * 1.05); k.closePath(); });
    lookShape(c, lookGrad(c, 0, b - 52, 0, b - 22, "#7a3f8a", "#3a2460"), line, 1.1, k => { k.arc(cx, b - 22, 31, Math.PI, 0); k.closePath(); });
    lookShape(c, "#ffe27a", line, .9, lookOval(cx + 11, b - 38, 6));
    for (const [x, y] of [[-18, -32], [-6, -42], [-12, -26], [20, -28]]) { c.fillStyle = "#fff6c8"; c.beginPath(); c.arc(cx + x, b + y, 1.2, 0, 7); c.fill(); }
    lookShape(c, "#e2b070", line, 1.1, lookBox(cx - 40, b - 23, 80, 8, 2));
    for (const s of [-1, 1]) { lookShape(c, "#5a5f7c", line, .9, lookBox(cx + s * 55 - 2, b - 52, 4, 34, 1)); lookShape(c, "#fff0a8", line, .9, lookBox(cx + s * 55 - 5, b - 58, 10, 7, 2)); L.lit.push([cx + s * 55 - 4, b - 57, 8, 5]); }
    L.lit.push([cx - 30, b - 24, 60, 3]);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) lookShape(c, ["#4f86d8", "#e8506a", "#3f9a6c"][(i + r) % 3], line, .6, lookBox(X + 8 + i * 9.6 + (r ? 4 : 0) - r * 2, b - 13 + r * 6.4, 6.4, 5.4, 1.8));
  },
  mehlsack(c, L, X, Y, W, H) {
    const x = X + W / 2, b = Y + H - 1, line = "#4b4a60", w = 17;
    lookCyl(c, x, w, b - 104, b, "#ffffff", "#f3ede2", "#b7aeb8", line, 1.5, w - 1);
    c.strokeStyle = "rgba(90,80,110,.16)";
    c.lineWidth = 1;
    for (let i = 0; i < 16; i++) { const y = b - 6 - i * 6, a = x - 14 + lookRnd(i, 3) * 20; c.beginPath(); c.moveTo(a, y); c.lineTo(a + 6, y); c.stroke(); }
    for (const [dx, y] of [[-6, 84], [6, 66], [-5, 48], [5, 32]]) { lookShape(c, "#4a5570", line, .8, lookBox(x + dx - 2, b - y, 4, 8, 2)); L.lit.push([x + dx - 1.4, b - y + .8, 2.8, 6]); }
    lookShape(c, lookGrad(c, x - w - 4, 0, x + w + 4, 0, "#fff", "#e9e0d2", "#a69caa"), line, 1.3, lookBox(x - w - 3, b - 114, w * 2 + 6, 12, 1.4));
    for (let i = 0; i < 5; i++) lookShape(c, "#f3ede2", line, 1, lookBox(x - w - 3 + i * 8.4, b - 121, 6, 8, .8));
    lookShape(c, "#8a4b2d", line, 1, lookBox(x - 5, b - 17, 10, 17, 5));
    lookShape(c, null, line, 1.3, k => { k.moveTo(x, b - 114); k.lineTo(x, b - 140); });
    lookShape(c, "#3b74cf", line, .8, lookPoly([[x + .6, b - 140], [x + 17, b - 140], [x + 13, b - 135.6], [x + 17, b - 131], [x + .6, b - 131]]));
    lookShape(c, "#fff", null, 0, lookBox(x + .8, b - 137, 14, 3, 0));
  }
});
/* Stadtmauer: eine Kachel mit Zinnen, Krone oben und Steinen vorne */
function lookWall(c, map, x, y) {
  const S = LOOK_BASE, X = x * S, Y = y * S, line = "#5a4f60", at = (a, b) => (map[b] || [])[a] === K_WALL, below = at(x, y + 1);
  lookShape(c, "#d8ccba", null, 0, lookBox(X, Y - 12, S, S, 0));
  c.fillStyle = "rgba(90,80,100,.18)";
  for (let i = 0; i < 4; i++) c.fillRect(X + 3 + lookRnd(x, y, i) * 22, Y - 8 + i * 6, 6, 1.2);
  if (!below) {
    c.fillStyle = lookGrad(c, 0, Y + 16, 0, Y + S, "#cbbba6", "#a08f86");
    c.fillRect(X, Y + 14, S, S - 14);
    for (let r = 0; r < 3; r++) for (let i = -1; i < 3; i++) { const bx = Math.max(X, X + i * 12 + (r & 1) * 6), bw = Math.min(X + S, X + i * 12 + (r & 1) * 6 + 11.4) - bx; if (bw > 1) lookShape(c, lookMix("#d3c4b0", "#a8988e", lookRnd(x * 3 + i, y, r)), "rgba(90,79,96,.55)", .6, lookBox(bx, Y + 14.4 + r * 5.8, bw, 5.4, 1)); }
    for (let i = 0; i < 2; i++) lookShape(c, "#efe5d4", line, .9, lookBox(X + 2 + i * 16, Y + 6, 11, 9, 1));
  }
  for (const s of [-1, 1]) if (!at(x + s, y)) { lookShape(c, null, line, 1.2, k => { const a = s < 0 ? X + .6 : X + S - .6; k.moveTo(a, Y - 12); k.lineTo(a, below ? Y + 20 : Y + S); }); if (below || at(x, y - 1)) for (let i = 0; i < 2; i++) lookShape(c, "#efe5d4", line, .9, lookBox(s < 0 ? X - 1 : X + S - 7, Y - 10 + i * 16, 8, 10, 1)); }
  if (!at(x, y - 1)) lookShape(c, null, line, 1.2, k => { k.moveTo(X, Y - 12); k.lineTo(X + S, Y - 12); });
  if (!below) lookShape(c, null, line, 1.2, k => { k.moveTo(X, Y + S - .6); k.lineTo(X + S, Y + S - .6); });
}
/* Bewaldeter Berg über den Felskacheln eines Stadtplans */
function lookHill(c, x0, x1, base) {
  const line = "#3f5a4a", w = x1 - x0, at = t => [x0 + w * t, base - 26 - Math.sin(t * Math.PI) * 74 - Math.sin(t * 9) * 9];
  lookShape(c, lookGrad(c, x0, base - 110, x1, base, "#9fc97a", "#5b9a62", "#3f7a58"), line, 1.6, k => { k.moveTo(x0 - 8, base); for (let i = 0; i <= 30; i++) k.lineTo(...at(i / 30)); k.lineTo(x1 + 8, base); k.quadraticCurveTo((x0 + x1) / 2, base + 16, x0 - 8, base); });
  for (const [t, u, r] of [[.36, 40, 26], [.62, 30, 30], [.8, 16, 18], [.16, 14, 16]]) { const [x, y] = at(t), py = y + u; lookShape(c, lookGrad(c, x - r, py - r, x + r, py + r, "#f1e8d8", "#b9aca0", "#8b7f86"), "#6a5f6c", 1.2, lookPoly([[x - r, py + r * .5], [x - r * .5, py - r * .4], [x - r * .1, py - r * .1], [x + r * .3, py - r * .7], [x + r, py + r * .5]])); }
  for (let i = 0; i < 26; i++) { const t = .04 + lookRnd(i, 71) * .92, [x, y] = at(t), py = y + 12 + (i / 26) * (base - y - 8); lookSpruce(c, x, py, 9 + lookRnd(i, 72) * 5, i); }
  const [gx, gy] = at(.5);
  lookShape(c, null, "#4a4d6b", 2, k => { k.moveTo(gx, gy + 2); k.lineTo(gx, gy - 26); });
  lookShape(c, "#e2584a", "#4a4d6b", .8, lookOval(gx, gy - 27, 2.2));
}
