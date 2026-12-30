// Startposition = direkt über der Ausgangskachel
function cityEntryPos(id) {
  const M = cityMap(id);
  let ex = -1,
    ey = -1;
  for (let y = KH - 1; y >= 0 && ex < 0; y--) for (let x = 0; x < KW; x++) if (M[y][x] === K_EXIT) {
    ex = x;
    ey = y;
    break;
  }
  if (ex < 0) return {
    pos: {
      x: 10 * KTS + KTS / 2,
      y: 12 * KTS + KTS / 2
    },
    facing: "up"
  };
  // Ringsuche um den Ausgang nach dem nächsten begehbaren Feld (Ausgang selbst ausgenommen)
  for (let r = 1; r <= 6; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
    const nx = ex + dx,
      ny = ey + dy;
    if (nx < 0 || ny < 0 || nx >= KW || ny >= KH) continue;
    const t = M[ny][nx];
    if (t === K_EXIT || SOLID.has(t)) continue;
    return {
      pos: {
        x: nx * KTS + KTS / 2,
        y: ny * KTS + KTS / 2
      },
      facing: dy > 0 ? "up" : "down"
    };
  }
  return {
    pos: {
      x: ex * KTS + KTS / 2,
      y: ey * KTS + KTS / 2
    },
    facing: "up"
  };
}

/* ───── STADT-KACHELN (16-Bit-Look) ───── */
function drawCityTile(ctx, t, px, py, S, fr, gx = 0, gy = 0) {
  if (t === K_ARENA) {
    // Arena: Steinbau mit Säulen und Wimpel
    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#a8a29e";
    ctx.fillRect(px + 1, py + S * .3, S - 2, S * .7);
    ctx.fillStyle = "#78716c";
    for (let i = 0; i < 3; i++) ctx.fillRect(px + 3 + i * (S * .32), py + S * .38, S * .13, S * .55);
    ctx.fillStyle = "#b91c1c";
    ctx.beginPath();
    ctx.moveTo(px, py + S * .32);
    ctx.lineTo(px + S / 2, py + 2);
    ctx.lineTo(px + S, py + S * .32);
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.font = `bold ${S * .32 | 0}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("⚔", px + S / 2, py + S * .68);
  } else if (t === K_CENTER) {
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(px + 1, py + 1, S - 2, S * .28);
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(px + 1, py + S * .28, S - 2, 2);
    const pulse = .55 + Math.sin(fr * .06) * .3;
    // Anker als Zeichen der Seestation (bewusst kein rotes Kreuz: geschütztes Zeichen)
    ctx.fillStyle = `rgba(3,105,161,${pulse + .15})`;
    ctx.fillRect(px + S * .41, py + S * .36, S * .18, S * .1);
    ctx.fillRect(px + S * .46, py + S * .46, S * .08, S * .42);
    ctx.fillRect(px + S * .34, py + S * .5, S * .32, S * .07);
    ctx.fillRect(px + S * .28, py + S * .8, S * .44, S * .08);
    ctx.fillRect(px + S * .22, py + S * .68, S * .08, S * .14);
    ctx.fillRect(px + S * .7, py + S * .68, S * .08, S * .14);
  } else if (t === K_EXIT) {
    drawTile(ctx, T_PATH, px, py, S, fr, gx, gy);
    ctx.fillStyle = "rgba(253,224,71,.25)";
    ctx.fillRect(px + 2, py + 2, S - 4, S - 4);
    ctx.fillStyle = "#fde047";
    ctx.font = `bold ${S * .46 | 0}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("▼", px + S / 2, py + S * .55);
  } else if (t === K_PIER) {
    drawCityTile(ctx, K_DECK, px, py, S, fr, gx, gy);
    ctx.fillStyle = "#fde047";
    ctx.font = `bold ${S * .34 | 0}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🎣", px + S / 2, py + S * .5);
  } else if (t === K_SEESTERN) {
    ctx.fillStyle = "#4c1d95";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#6d28d9";
    ctx.fillRect(px + 1, py + S * .32, S - 2, S * .68);
    ctx.fillStyle = "#a78bfa";
    ctx.beginPath();
    ctx.moveTo(px - 1, py + S * .34);
    ctx.lineTo(px + S / 2, py + 1);
    ctx.lineTo(px + S + 1, py + S * .34);
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.fillRect(px + S * .36, py + S * .5, S * .28, S * .4);
    ctx.fillStyle = "#c4b5fd";
    ctx.fillRect(px + S * .12, py + S * .44, S * .16, S * .16);
    ctx.fillRect(px + S * .72, py + S * .44, S * .16, S * .16);
  } else if (t === K_DECK) {
    // Holzsteg über Wasser
    drawTile(ctx, T_WATER, px, py, S, fr, gx, gy);
    ctx.fillStyle = "#8b5a2b";
    ctx.fillRect(px, py + 2, S, S - 4);
    ctx.fillStyle = "#a16207";
    for (let i = 0; i < 3; i++) ctx.fillRect(px + 1, py + 3 + i * (S * .31), S - 2, S * .22);
    ctx.fillStyle = "#5c3317";
    ctx.fillRect(px, py + 2, S, 1);
    ctx.fillRect(px, py + S - 3, S, 1);
  } else if (t === K_WALL) {
    // Stadtmauer mit Zinnen
    ctx.fillStyle = "#57534e";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#78716c";
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) ctx.fillRect(px + 2 + c * (S * .5) + (r % 2 ? S * .25 : 0), py + 3 + r * (S * .32), S * .42, S * .26);
    ctx.fillStyle = "#44403c";
    ctx.fillRect(px, py, S, 2);
    ctx.fillStyle = "#a8a29e";
    for (let i = 0; i < 3; i++) ctx.fillRect(px + i * (S * .36) + 1, py, S * .22, 3);
  } else if (t === K_ROCK) {
    // Fels / Berghang (Pfänder)
    ctx.fillStyle = "#44403c";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#57534e";
    ctx.beginPath();
    ctx.moveTo(px, py + S);
    ctx.lineTo(px + S * .3, py + S * .25);
    ctx.lineTo(px + S * .62, py + S);
    ctx.fill();
    ctx.fillStyle = "#78716c";
    ctx.beginPath();
    ctx.moveTo(px + S * .4, py + S);
    ctx.lineTo(px + S * .72, py + S * .35);
    ctx.lineTo(px + S, py + S);
    ctx.fill();
    ctx.fillStyle = "#e7e5e4";
    ctx.beginPath();
    ctx.moveTo(px + S * .24, py + S * .36);
    ctx.lineTo(px + S * .3, py + S * .25);
    ctx.lineTo(px + S * .37, py + S * .37);
    ctx.fill();
  } else if (t === K_FLOWER) {
    drawTile(ctx, T_GRASS, px, py, S, fr, gx, gy);
    ctx.fillStyle = "#3f2a14";
    ctx.fillRect(px + 2, py + 2, S - 4, S - 4);
    const cols = ["#fb7185", "#fbbf24", "#f472b6", "#a3e635", "#93c5fd"];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      ctx.fillStyle = cols[(gx + gy + r * 3 + c) % cols.length];
      ctx.beginPath();
      ctx.arc(px + 7 + c * 9, py + 7 + r * 9, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (t === K_LAND) {
    // Sockel der Wahrzeichen – Detail kommt in drawCityDeco obendrauf
    ctx.fillStyle = "#6b7280";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#9ca3af";
    ctx.fillRect(px + 1, py + 1, S - 2, S - 2);
  } else drawTile(ctx, t, px, py, S, fr, gx, gy);
}

/* ───── WAHRZEICHEN ───── */
function drawLandmark(ctx, kind, x, y, w, h, fr) {
  const W = w * KTS,
    H = h * KTS,
    cx = x + W / 2;
  if (kind === "muenster") {
    // Münster mit hohem Turm
    ctx.fillStyle = "#57534e";
    ctx.fillRect(x, y + H * .25, W, H * .75);
    ctx.fillStyle = "#78716c";
    ctx.fillRect(x + 2, y + H * .3, W - 4, H * .65);
    ctx.fillStyle = "#7f1d1d";
    ctx.beginPath();
    ctx.moveTo(x - 2, y + H * .28);
    ctx.lineTo(cx, y + H * .05);
    ctx.lineTo(x + W + 2, y + H * .28);
    ctx.fill();
    ctx.fillStyle = "#44403c";
    ctx.fillRect(cx - W * .13, y - H * .5, W * .26, H * .78);
    ctx.fillStyle = "#166534";
    ctx.beginPath();
    ctx.moveTo(cx - W * .16, y - H * .48);
    ctx.lineTo(cx, y - H * .95);
    ctx.lineTo(cx + W * .16, y - H * .48);
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.fillRect(cx - 1.5, y - H * 1.06, 3, H * .12);
    ctx.fillRect(cx - 5, y - H * 1.0, 10, 3);
    ctx.fillStyle = "#1e293b";
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(x + W * (.25 + i * .25), y + H * .6, W * .06, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(x + W * (.25 + i * .25) - W * .06, y + H * .6, W * .12, H * .3);
    }
    ctx.fillStyle = "#93c5fd";
    ctx.beginPath();
    ctx.arc(cx, y - H * .2, W * .07, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === "konzil") {
    // Konzilgebäude am Hafen
    ctx.fillStyle = "#a16207";
    ctx.fillRect(x, y + H * .22, W, H * .78);
    ctx.fillStyle = "#ca8a04";
    ctx.fillRect(x + 2, y + H * .28, W - 4, H * .68);
    ctx.fillStyle = "#7c2d12";
    ctx.beginPath();
    ctx.moveTo(x - 3, y + H * .26);
    ctx.lineTo(cx, y - H * .06);
    ctx.lineTo(x + W + 3, y + H * .26);
    ctx.fill();
    ctx.fillStyle = "#78350f";
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) ctx.fillRect(x + W * .1 + c * W * .22, y + H * .4 + r * H * .26, W * .12, H * .16);
    ctx.fillStyle = "#e5e7eb";
    ctx.fillRect(x + W * .44, y + H * .7, W * .12, H * .3);
  } else if (kind === "imperia") {
    // Karpfi-Brunnen (eigene Erfindung): goldener Fisch auf einem Becken, der Wasser speit
    ctx.fillStyle = "#57534e";
    ctx.fillRect(x + W * .1, y + H * .74, W * .8, H * .26);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(x + W * .16, y + H * .72, W * .68, H * .08);
    ctx.fillStyle = "#a8a29e";
    ctx.fillRect(x + W * .42, y + H * .46, W * .16, H * .28);
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.ellipse(cx, y + H * .32, W * .24, H * .16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + W * .3, y + H * .32);
    ctx.lineTo(x + W * .08, y + H * .16);
    ctx.lineTo(x + W * .08, y + H * .48);
    ctx.fill();
    ctx.fillStyle = "#b45309";
    ctx.fillRect(x + W * .42, y + H * .13, W * .16, H * .06);
    ctx.fillStyle = "#1c1917";
    ctx.fillRect(x + W * .6, y + H * .25, W * .06, H * .06);
    ctx.fillStyle = "#bae6fd";
    for (let i = 0; i < 4; i++) {
      const t = (fr * .02 + i / 4) % 1;
      ctx.fillRect(x + W * (.74 + t * .1), y + H * (.32 + t * t * .4), W * .05, H * .06);
    }
  } else if (kind === "zeppelin") {
    // Luftschiff-Museum mit Luftschiff
    ctx.fillStyle = "#57534e";
    ctx.fillRect(x, y + H * .3, W, H * .7);
    ctx.fillStyle = "#d6d3d1";
    ctx.fillRect(x + 2, y + H * .34, W - 4, H * .62);
    ctx.fillStyle = "#1e293b";
    for (let c = 0; c < 5; c++) ctx.fillRect(x + W * .08 + c * W * .18, y + H * .44, W * .1, H * .3);
    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(x, y + H * .26, W, H * .08);
    const drift = Math.sin(fr * .02) * W * .06;
    ctx.fillStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.ellipse(cx + drift, y - H * .12, W * .34, H * .16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#94a3b8";
    ctx.beginPath();
    ctx.ellipse(cx + drift, y - H * .12, W * .34, H * .16, 0, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = "#475569";
    ctx.fillRect(cx + drift - W * .05, y - H * .02, W * .1, H * .07);
    ctx.fillStyle = "#64748b";
    ctx.beginPath();
    ctx.moveTo(cx + drift + W * .32, y - H * .12);
    ctx.lineTo(cx + drift + W * .42, y - H * .24);
    ctx.lineTo(cx + drift + W * .42, y - H * .01);
    ctx.fill();
  } else if (kind === "moleturm") {
    // Moleturm am Hafen
    ctx.fillStyle = "#e7e5e4";
    ctx.fillRect(x + W * .26, y - H * .5, W * .48, H * 1.5);
    ctx.fillStyle = "#b91c1c";
    for (let i = 0; i < 3; i++) ctx.fillRect(x + W * .26, y - H * .36 + i * H * .44, W * .48, H * .14);
    ctx.fillStyle = "#57534e";
    ctx.fillRect(x + W * .16, y - H * .66, W * .68, H * .18);
    const gl = .55 + Math.sin(fr * .09) * .35;
    ctx.fillStyle = `rgba(253,224,71,${gl})`;
    ctx.beginPath();
    ctx.arc(cx, y - H * .78, W * .3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(cx, y - H * .78, W * .14, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === "leuchtturm") {
    // Neuer Leuchtturm Lindau
    ctx.fillStyle = "#f5f5f4";
    ctx.fillRect(x + W * .22, y - H * .9, W * .56, H * 1.9);
    ctx.fillStyle = "#d6d3d1";
    ctx.fillRect(x + W * .22, y - H * .9, W * .12, H * 1.9);
    ctx.fillStyle = "#78716c";
    ctx.fillRect(x + W * .14, y - H * 1.06, W * .72, H * .2);
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(x + W * .3, y - H * 1.24, W * .4, H * .2);
    const gl = .5 + Math.sin(fr * .11) * .4;
    ctx.fillStyle = `rgba(253,224,71,${gl})`;
    ctx.beginPath();
    ctx.arc(cx, y - H * 1.14, W * .34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.fillRect(x + W * .32, y - H * 1.22, W * .36, H * .16);
    ctx.fillStyle = "#b91c1c";
    ctx.beginPath();
    ctx.moveTo(x + W * .24, y - H * 1.24);
    ctx.lineTo(cx, y - H * 1.42);
    ctx.lineTo(x + W * .76, y - H * 1.24);
    ctx.fill();
    ctx.fillStyle = "#1e293b";
    for (let i = 0; i < 3; i++) ctx.fillRect(cx - W * .06, y - H * .6 + i * H * .5, W * .12, H * .18);
  } else if (kind === "loewe") {
    // Bayerischer Löwe
    ctx.fillStyle = "#a8a29e";
    ctx.fillRect(x + W * .1, y + H * .6, W * .8, H * .4);
    ctx.fillStyle = "#78716c";
    ctx.fillRect(x + W * .14, y + H * .56, W * .72, H * .08);
    ctx.fillStyle = "#e7e5e4";
    ctx.beginPath();
    ctx.ellipse(cx + W * .04, y + H * .3, W * .3, H * .2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + W * .2, y + H * .34, W * .12, H * .24);
    ctx.fillRect(x + W * .6, y + H * .34, W * .12, H * .24);
    ctx.beginPath();
    ctx.arc(x + W * .26, y + H * .12, W * .19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d6d3d1";
    ctx.beginPath();
    ctx.arc(x + W * .26, y + H * .12, W * .25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e7e5e4";
    ctx.beginPath();
    ctx.arc(x + W * .26, y + H * .12, W * .17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#57534e";
    ctx.beginPath();
    ctx.arc(x + W * .2, y + H * .1, W * .03, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + W * .32, y + H * .1, W * .03, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e7e5e4";
    ctx.beginPath();
    ctx.moveTo(x + W * .78, y + H * .3);
    ctx.quadraticCurveTo(x + W * .98, y + H * .1, x + W * .88, y - H * .02);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#e7e5e4";
    ctx.stroke();
  } else if (kind === "seebuehne") {
    // Bregenzer Seebühne
    ctx.fillStyle = "#0c4a6e";
    ctx.fillRect(x, y + H * .55, W, H * .45);
    ctx.fillStyle = "#155e75";
    ctx.fillRect(x + 2, y + H * .58, W - 4, H * .38);
    ctx.fillStyle = "#78350f";
    ctx.fillRect(x, y + H * .5, W, H * .08);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = "#5c3317";
      ctx.fillRect(x + W * .06 + i * W * .16, y + H * .58, W * .03, H * .42);
    }
    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.arc(cx, y + H * .42, W * .36, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.arc(cx, y + H * .42, W * .28, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(cx, y + H * .42, W * .16, Math.PI, 0);
    ctx.fill();
    for (let i = 0; i < 5; i++) {
      const gl = .45 + Math.sin(fr * .07 + i) * .35;
      ctx.fillStyle = `rgba(253,224,71,${gl})`;
      ctx.beginPath();
      ctx.arc(x + W * .14 + i * W * .18, y + H * .2, W * .045, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(x + W * .44, y + H * .3, W * .12, H * .2);
  } else if (kind === "mehlsack") {
    // Mehlsack – weißer Rundturm Ravensburgs
    ctx.fillStyle = "#f5f5f4";
    ctx.fillRect(x + W * .24, y - H * 1.1, W * .52, H * 2.1);
    ctx.fillStyle = "#e7e5e4";
    ctx.fillRect(x + W * .24, y - H * 1.1, W * .14, H * 2.1);
    ctx.fillStyle = "#d6d3d1";
    for (let i = 0; i < 4; i++) ctx.fillRect(x + W * .24, y - H * .86 + i * H * .52, W * .52, 2);
    ctx.fillStyle = "#1e293b";
    for (let i = 0; i < 3; i++) ctx.fillRect(cx - W * .05, y - H * .7 + i * H * .5, W * .1, H * .16);
    ctx.fillStyle = "#7f1d1d";
    ctx.beginPath();
    ctx.moveTo(x + W * .16, y - H * 1.08);
    ctx.lineTo(cx, y - H * 1.5);
    ctx.lineTo(x + W * .84, y - H * 1.08);
    ctx.fill();
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(x + W * .18, y - H * 1.12, W * .64, H * .06);
    ctx.fillStyle = "#fde047";
    ctx.fillRect(cx - 1.5, y - H * 1.62, 3, H * .14);
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(cx, y - H * 1.64, W * .07, 0, Math.PI * 2);
    ctx.fill();
  }
}
function drawLightTree(ctx, x, by, fr) {
  ctx.fillStyle = "#78350f";
  ctx.fillRect(x - 3, by - 8, 6, 7);
  const tiers = [[16, by - 8, 13], [13, by - 18, 11], [9, by - 27, 9]];
  tiers.forEach(([w, b, h]) => {
    ctx.fillStyle = "#166534";
    ctx.beginPath();
    ctx.moveTo(x - w, b);
    ctx.lineTo(x, b - h);
    ctx.lineTo(x + w, b);
    ctx.closePath();
    ctx.fill();
  });
  const cols = ["#f87171", "#fbbf24", "#60a5fa", "#f0abfc", "#4ade80"];
  [[-9, -11], [6, -12], [-3, -16], [8, -21], [-6, -22], [2, -26], [-1, -31], [5, -8], [-12, -9]].forEach(([dx, dy], i) => {
    const on = Math.floor(fr / 15 + i) % 3 !== 0;
    ctx.fillStyle = on ? cols[i % cols.length] : "rgba(148,163,184,.45)";
    ctx.beginPath();
    ctx.arc(x + dx, by + dy, 1.7, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = `rgba(253,224,71,${.75 + Math.sin(fr * .08) * .25})`;
  ctx.font = "10px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("⭐", x, by - 37);
  ctx.fillText("🎁", x + 13, by - 3);
}
function drawCityDeco(ctx, cityId, camX, camY, fr, found) {
  found = found || [];
  // Laternen
  cityLamps(cityId).forEach(([x, y]) => {
    const lx = x * KTS - camX + KTS / 2,
      ly = y * KTS - camY + KTS / 2;
    ctx.fillStyle = "#3f3f46";
    ctx.fillRect(lx - 2, ly - 6, 4, 20);
    ctx.fillStyle = "#52525b";
    ctx.fillRect(lx - 4, ly + 12, 8, 3);
    const glow = .45 + Math.sin(fr * .05 + x) * .3;
    ctx.fillStyle = `rgba(253,224,71,${glow * .5})`;
    ctx.beginPath();
    ctx.arc(lx, ly - 10, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(lx, ly - 10, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#a16207";
    ctx.beginPath();
    ctx.moveTo(lx - 5, ly - 12);
    ctx.lineTo(lx, ly - 17);
    ctx.lineTo(lx + 5, ly - 12);
    ctx.fill();
    if (isWinterMusic()) {
      // v37: bunte Lichterkette um den Laternenmast
      const cols = ["#f87171", "#4ade80", "#60a5fa", "#fbbf24"];
      for (let k = 0; k < 4; k++) {
        const on = Math.floor(fr / 20 + k + x) % 2 === 0;
        ctx.fillStyle = on ? cols[k] : "rgba(148,163,184,.5)";
        ctx.beginPath();
        ctx.arc(lx + (k % 2 ? 3 : -3), ly - 2 + k * 4, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
  if (isWinterMusic()) {
    const tr = cityTree(cityId);
    if (tr) drawLightTree(ctx, tr.x * KTS - camX + KTS / 2, tr.y * KTS - camY + KTS, fr);
  }
  // Wahrzeichen + Beschriftung
  cityMarks(cityId).forEach(mk => {
    const px = mk.x * KTS - camX,
      py = mk.y * KTS - camY;
    drawLandmark(ctx, mk.kind, px, py, mk.w, mk.h, fr);
    if (mk.label) {
      ctx.font = "bold 8px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const lx = px + mk.w * KTS / 2,
        ly = py + mk.h * KTS + 3;
      const isFound = found.includes(cityId + ":" + mk.kind);
      const lbl = (isFound ? "✓ " : "") + mk.label;
      ctx.fillStyle = "rgba(2,12,24,.72)";
      const tw = ctx.measureText(lbl).width;
      ctx.fillRect(lx - tw / 2 - 3, ly - 1, tw + 6, 11);
      ctx.fillStyle = isFound ? "#86efac" : "#e0f2fe";
      ctx.fillText(lbl, lx, ly);
    }
  });
}

/* ───── TILE DRAW ───── */
