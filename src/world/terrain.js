/* ───── AUTOTILING: weiche Übergänge zwischen Geländearten ─────
   Zeichnet nach dem Grundtile die Kanten zu andersartigen Nachbarn.
   "Rang" bestimmt, wer über wen läuft (höherer Rang überlagert). */
const TERRAIN_RANK = {
  [T_WATER]: 0,
  [T_SAND]: 1,
  [T_GRASS]: 2,
  [T_PATH]: 3
};
function terrainAt(map, x, y, W, H) {
  if (x < 0 || y < 0 || x >= W || y >= H) return null;
  const t = map[y]?.[x];
  return TERRAIN_RANK[t] !== undefined ? t : null;
}
function edgeColors(t) {
  if (t === T_SAND) return ["#d9b166", "#c69a52"];
  if (t === T_GRASS) return ["#1a6b34", "#2f8f4a"];
  if (t === T_PATH) return ["#a97142", "#8a5a2b"];
  return null;
}
// Zeichnet die Übergangskanten der Kachel (gx,gy) auf ihre Nachbarn
function drawAutotileEdges(ctx, map, t, px, py, S, fr, gx, gy, W, H) {
  const myRank = TERRAIN_RANK[t];
  if (myRank === undefined) return;
  const N = terrainAt(map, gx, gy - 1, W, H),
    So = terrainAt(map, gx, gy + 1, W, H),
    E = terrainAt(map, gx + 1, gy, W, H),
    Wt = terrainAt(map, gx - 1, gy, W, H);
  const sides = [[N, "n"], [So, "s"], [E, "e"], [Wt, "w"]];
  // Höherrangige Nachbarn ragen in diese Kachel hinein
  for (const [nb, dir] of sides) {
    if (nb === null || TERRAIN_RANK[nb] <= myRank) continue;
    const cols = edgeColors(nb);
    if (!cols) continue;
    const [c1, c2] = cols;
    const d = Math.max(3, Math.round(S * 0.18));
    ctx.fillStyle = c1;
    if (dir === "n") ctx.fillRect(px, py, S, d);
    if (dir === "s") ctx.fillRect(px, py + S - d, S, d);
    if (dir === "e") ctx.fillRect(px + S - d, py, d, S);
    if (dir === "w") ctx.fillRect(px, py, d, S);
    // Ausgefranste Kante: einzelne Pixel in Sekundärfarbe
    ctx.fillStyle = c2;
    const n = Math.round(S / 4);
    for (let i = 0; i < n; i++) {
      const h = (gx * 73856093 ^ gy * 19349663 ^ i * 83492791 ^ dir.charCodeAt(0)) >>> 0;
      const j = h % 3; // Tiefe der Ausfransung
      const o = i * 4 + (h >> 3) % 2; // Position entlang der Kante
      if (o >= S) continue;
      if (dir === "n") ctx.fillRect(px + o, py + d, 2, j);
      if (dir === "s") ctx.fillRect(px + o, py + S - d - j, 2, j);
      if (dir === "e") ctx.fillRect(px + S - d - j, py + o, j, 2);
      if (dir === "w") ctx.fillRect(px + d, py + o, j, 2);
    }
  }
  // Uferschaum: Wasser, das an Land grenzt
  if (t === T_WATER) {
    const foam = (dir, nb) => {
      if (nb === null || nb === T_WATER) return;
      const wob = Math.sin(fr * .07 + gx * 1.7 + gy * 2.1) * 1.6;
      ctx.fillStyle = "rgba(226,244,255,.62)";
      const th = 3;
      if (dir === "n") ctx.fillRect(px, py + 1 + wob * .4, S, th);
      if (dir === "s") ctx.fillRect(px, py + S - th - 1 + wob * .4, S, th);
      if (dir === "e") ctx.fillRect(px + S - th - 1 + wob * .4, py, th, S);
      if (dir === "w") ctx.fillRect(px + 1 + wob * .4, py, th, S);
      ctx.fillStyle = "rgba(255,255,255,.35)";
      for (let i = 0; i < 4; i++) {
        const h = (gx * 2654435761 ^ gy * 40503 ^ i * 97) >>> 0;
        const o = h % (S - 4);
        if (dir === "n") ctx.fillRect(px + o, py + 4 + wob * .4, 2, 1);
        if (dir === "s") ctx.fillRect(px + o, py + S - 5 + wob * .4, 2, 1);
        if (dir === "e") ctx.fillRect(px + S - 5 + wob * .4, py + o, 1, 2);
        if (dir === "w") ctx.fillRect(px + 4 + wob * .4, py + o, 1, 2);
      }
    };
    foam("n", N);
    foam("s", So);
    foam("e", E);
    foam("w", Wt);
  }
}
function drawTile(ctx, t, px, py, S, fr, gx = 0, gy = 0) {
  const H = (a, b) => (gx * 73856093 ^ gy * 19349663 ^ a * 83492791 + b) >>> 0; // stabiler Hash je Weltkachel
  if (t === T_TREE) {
    // Waldboden + Baum mit Volumen
    ctx.fillStyle = "#123d12";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#0d2f0d";
    for (let i = 0; i < 4; i++) {
      const h = H(i, 7);
      ctx.fillRect(px + h % S, py + (h >> 4) % S, 2, 2);
    }
    ctx.fillStyle = "rgba(0,0,0,.3)";
    ctx.beginPath();
    ctx.ellipse(px + S / 2, py + S * .9, S * .34, S * .1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#5c3a1e";
    ctx.fillRect(px + S * .44, py + S * .66, S * .12, S * .28);
    ctx.fillStyle = "#3f2812";
    ctx.fillRect(px + S * .44, py + S * .66, S * .05, S * .28);
    const sw = Math.sin(fr * .025 + gx * 1.3 + gy * .7) * 1.2;
    ctx.fillStyle = "#0f3d1f";
    ctx.beginPath();
    ctx.arc(px + S / 2 + sw, py + S * .56, S * .42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#166534";
    ctx.beginPath();
    ctx.arc(px + S * .44 + sw, py + S * .5, S * .34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(px + S * .4 + sw, py + S * .38, S * .22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#4ade80";
    ctx.beginPath();
    ctx.arc(px + S * .36 + sw, py + S * .3, S * .1, 0, Math.PI * 2);
    ctx.fill();
  } else if (t === T_GRASS) {
    // Zweifarbiger Grasteppich mit Büscheln, Halmen und seltenen Blumen
    ctx.fillStyle = "#1a6b34";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#175c2c";
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) if ((gx + gy + r + c & 1) === 0) ctx.fillRect(px + c * S / 2, py + r * S / 2, S / 2, S / 2);
    ctx.fillStyle = "#2f8f4a";
    [[4, 6], [13, 17], [22, 8], [18, 23], [8, 13]].forEach(([bx, by], i) => {
      if (H(i, 3) % 5 < 3) {
        ctx.fillRect(px + bx, py + by, 2, 5);
        ctx.fillRect(px + bx - 2, py + by + 3, 6, 2);
      }
    });
    ctx.fillStyle = "#3faa5c";
    for (let i = 0; i < 3; i++) {
      const h = H(i, 11);
      ctx.fillRect(px + h % (S - 3), py + (h >> 5) % (S - 3), 1, 3);
    }
    const fh = (gx * 7 + gy * 13 >> 1) % 23;
    if (fh < 3) {
      const fc = ["#fde047", "#f9a8d4", "#fca5a5"][fh % 3];
      const fx = px + 6 + (gx * 3 + gy * 5) % 14,
        fy = py + 8 + (gx * 5 + gy) % 12;
      ctx.fillStyle = "#166534";
      ctx.fillRect(fx, fy, 1, 4);
      ctx.fillStyle = fc;
      ctx.beginPath();
      ctx.arc(fx, fy, 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(fx + 3, fy + 2, 1.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff7ae";
      ctx.fillRect(fx - 0.5, fy - 0.5, 1, 1);
    }
  } else if (t === T_PATH) {
    // Kopfsteinpflaster
    ctx.fillStyle = "#8a5a2b";
    ctx.fillRect(px, py, S, S);
    const stones = [[2, 2, 12, 9], [16, 3, 13, 8], [3, 13, 10, 8], [15, 13, 14, 9], [4, 23, 11, 7], [17, 24, 12, 6]];
    stones.forEach(([sx, sy, sw2, sh], i) => {
      const v = H(i, 5) % 3;
      ctx.fillStyle = ["#a97142", "#b58253", "#9c6636"][v];
      ctx.fillRect(px + sx, py + sy, sw2, sh);
      ctx.fillStyle = "rgba(255,235,200,.18)";
      ctx.fillRect(px + sx, py + sy, sw2, 1);
      ctx.fillStyle = "rgba(60,30,10,.28)";
      ctx.fillRect(px + sx, py + sy + sh - 1, sw2, 1);
    });
  } else if (t === T_WATER) {
    // Tiefenverlauf + wandernde Lichtreflexe
    const g = ctx.createLinearGradient(px, py, px, py + S);
    g.addColorStop(0, "#0b4f7e");
    g.addColorStop(1, "#083a5f");
    ctx.fillStyle = g;
    ctx.fillRect(px, py, S, S);
    const t1 = fr * .03;
    ctx.strokeStyle = "rgba(147,197,253,.20)";
    ctx.lineWidth = 1.6;
    [6, 15, 24].forEach((oy, i) => {
      ctx.beginPath();
      for (let sx2 = 0; sx2 <= S; sx2 += 4) {
        const yy = py + oy + Math.sin((px + sx2) * .09 + t1 + i) * 1.8;
        sx2 === 0 ? ctx.moveTo(px, yy) : ctx.lineTo(px + sx2, yy);
      }
      ctx.stroke();
    });
    const sparkle = (Math.sin(t1 * 2 + gx * 1.7 + gy * 2.3) + 1) / 2;
    if (sparkle > .86) {
      ctx.fillStyle = "rgba(219,240,255,.75)";
      ctx.fillRect(px + (gx * 5 + gy * 3) % (S - 6) + 3, py + (gx * 7 + gy) % (S - 6) + 3, 2, 2);
    }
  } else if (t === T_SAND) {
    // Kiesiger Uferstreifen
    ctx.fillStyle = "#d9b166";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#c69a52";
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) if ((gx + gy + r * 2 + c & 1) === 0) ctx.fillRect(px + c * S / 2, py + r * S / 2, S / 2, S / 2);
    for (let i = 0; i < 7; i++) {
      const h = H(i, 17);
      ctx.fillStyle = ["#a97a3a", "#e6c98d", "#b98c46"][h % 3];
      ctx.fillRect(px + h % (S - 3), py + (h >> 6) % (S - 3), 2, 2);
    }
  } else if (t === T_HOUSE) {
    // Fachwerk-Altstadthaus
    ctx.fillStyle = "#e8dcc8";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#8a2b2b";
    ctx.beginPath();
    ctx.moveTo(px - 1, py + S * .42);
    ctx.lineTo(px + S / 2, py + 2);
    ctx.lineTo(px + S + 1, py + S * .42);
    ctx.fill();
    ctx.fillStyle = "#a13333";
    for (let i = 0; i < 3; i++) ctx.fillRect(px + 2, py + S * .14 + i * S * .1, S - 4, 2);
    ctx.fillStyle = "#f5ecd9";
    ctx.fillRect(px + 1, py + S * .42, S - 2, S * .58);
    ctx.fillStyle = "#6b4423";
    ctx.fillRect(px + 1, py + S * .42, S - 2, 2);
    ctx.fillRect(px + 1, py + S * .7, S - 2, 2);
    ctx.fillRect(px + S * .46, py + S * .44, 2, S * .26);
    ctx.fillRect(px + 2, py + S * .44, 2, S * .54);
    ctx.fillRect(px + S - 4, py + S * .44, 2, S * .54);
    ctx.fillStyle = "#7dd3fc";
    ctx.fillRect(px + S * .14, py + S * .5, S * .22, S * .16);
    ctx.fillRect(px + S * .62, py + S * .5, S * .22, S * .16);
    ctx.fillStyle = "#5c3317";
    ctx.fillRect(px + S * .38, py + S * .74, S * .24, S * .26);
    ctx.fillStyle = "#fbbf24";
    ctx.fillRect(px + S * .56, py + S * .85, 2, 2);
  } else if (t === T_OWPIER) {
    // Wasser drunter
    drawTile(ctx, T_WATER, px, py, S, fr, gx, gy);
    // Holzplanken
    ctx.fillStyle = "#78350f";
    ctx.fillRect(px + S * .18, py, S * .64, S);
    ctx.fillStyle = "#92400e";
    for (let i = 0; i < 4; i++) ctx.fillRect(px + S * .18, py + i * S * .26 + 2, S * .64, S * .16);
    ctx.fillStyle = "#5c2c0a";
    ctx.fillRect(px + S * .18, py, 2, S);
    ctx.fillRect(px + S * .8, py, 2, S);
  } else if (t === T_DIVE) {
    drawTile(ctx, T_SAND, px, py, S, fr, gx, gy);
    const bob = Math.sin(fr * .08) * 1.5;
    ctx.fillStyle = "rgba(0,0,0,.25)";
    ctx.beginPath();
    ctx.ellipse(px + S / 2, py + S * .86, S * .26, S * .08, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.arc(px + S / 2, py + S * .62 + bob, S * .2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(px + S * .3, py + S * .56 + bob, S * .4, S * .1);
    ctx.fillStyle = "#475569";
    ctx.fillRect(px + S * .48, py + S * .12 + bob, 2, S * .42);
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(px + S * .52, py + S * .12 + bob, S * .34, S * .22);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px + S * .52, py + S * .12 + bob);
    ctx.lineTo(px + S * .86, py + S * .34 + bob);
    ctx.stroke();
  } else if (t === T_WALOX) {
    drawTile(ctx, T_WATER, px, py, S, fr, gx, gy);
    ctx.fillStyle = "#78350f";
    ctx.fillRect(px + S * .18, py, S * .64, S * .7);
    ctx.fillStyle = "#92400e";
    for (let i = 0; i < 2; i++) ctx.fillRect(px + S * .18, py + i * S * .26 + 2, S * .64, S * .16);
    ctx.fillStyle = "#5c2c0a";
    ctx.fillRect(px + S * .18, py, 2, S * .7);
    ctx.fillRect(px + S * .8, py, 2, S * .7);
  } else {
    const cols = {
      5: "#dc2626",
      6: "#2563eb",
      7: "#7c3aed",
      8: "#059669",
      9: "#d97706",
      13: "#0d9488"
    };
    ctx.fillStyle = "#a16207";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = cols[t] || "#fff";
    ctx.fillRect(px + 3, py + 3, S - 6, S - 6);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(px + S * .28 | 0, py + S * .22 | 0, S * .44 | 0, S * .78 | 0);
    ctx.fillStyle = "white";
    ctx.font = `bold ${S * .38 | 0}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("▲", px + S / 2, py + S * .35);
  }
}
