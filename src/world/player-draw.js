/* ───── PLAYER DRAW (gender aware) ───── */
function drawPlayer(ctx, px, py, facing, moving, fr, gender = "m") {
  const f = gender === "f";
  // 4-Phasen-Laufzyklus statt zwei – wirkt deutlich flüssiger
  const ph = moving ? Math.floor(fr / 6) % 4 : 0;
  const legL = [0, 3, 0, -3][ph],
    legR = [0, -3, 0, 3][ph];
  const bob = moving ? [0, -1, 0, -1][ph] : Math.round(Math.sin(fr * .05) * 0.6); // leichtes Atmen im Stand
  const armSw = moving ? [0, 2, 0, -2][ph] : 0;
  const y = py + bob;

  // Farben
  const COAT = f ? "#0f766e" : "#1d4ed8",
    COAT_D = f ? "#0b5b55" : "#1e3a8a",
    COAT_L = f ? "#14b8a6" : "#3b82f6";
  const SKIN = "#f2c396",
    SKIN_SH = "#d9a071";
  const HAIR = f ? "#4a2c12" : "#3b2410",
    HAIR_L = f ? "#6b4423" : "#5c3a1e";
  const PANTS = "#1f2937",
    PANTS_D = "#111827",
    BOOT = "#3f2a17",
    BOOT_D = "#2a1b0e";
  const HAT = "#a16207",
    HAT_D = "#78350f",
    HAT_BAND = f ? "#f472b6" : "#166534";

  // Schlagschatten
  ctx.fillStyle = "rgba(0,0,0,.32)";
  ctx.beginPath();
  ctx.ellipse(px, py + 11, 9.5, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // ── Beine ──
  ctx.fillStyle = PANTS;
  ctx.fillRect(px - 6, y + 2, 5, 8 + legL);
  ctx.fillRect(px + 1, y + 2, 5, 8 + legR);
  ctx.fillStyle = PANTS_D;
  ctx.fillRect(px - 6, y + 2, 2, 8 + legL);
  ctx.fillRect(px + 1, y + 2, 2, 8 + legR);
  // Stiefel mit Sohle
  ctx.fillStyle = BOOT;
  ctx.fillRect(px - 7, y + 10 + legL, 6, 4);
  ctx.fillRect(px + 1, y + 10 + legR, 6, 4);
  ctx.fillStyle = BOOT_D;
  ctx.fillRect(px - 7, y + 13 + legL, 6, 1);
  ctx.fillRect(px + 1, y + 13 + legR, 6, 1);

  // ── Rumpf: Anglerweste über Pullover ──
  ctx.fillStyle = COAT;
  ctx.fillRect(px - 8, y - 10, 16, 13);
  ctx.fillStyle = COAT_D;
  ctx.fillRect(px - 8, y - 10, 4, 13); // Schattenseite
  ctx.fillStyle = COAT_L;
  ctx.fillRect(px + 5, y - 10, 3, 13); // Lichtkante
  // Reißverschluss / Knopfleiste
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(px - 1, y - 9, 1, 11);
  // Westentaschen
  ctx.fillStyle = COAT_D;
  ctx.fillRect(px - 7, y - 3, 4, 4);
  ctx.fillRect(px + 3, y - 3, 4, 4);
  ctx.fillStyle = "#facc15";
  ctx.fillRect(px - 7, y - 3, 4, 1);
  ctx.fillRect(px + 3, y - 3, 4, 1);
  // Gurt quer über die Brust
  ctx.fillStyle = "#7c2d12";
  if (facing === "left") ctx.fillRect(px - 8, y - 7, 13, 2);else if (facing === "right") ctx.fillRect(px - 5, y - 7, 13, 2);else ctx.fillRect(px - 8, y - 6, 16, 2);

  // ── Arme ──
  ctx.fillStyle = COAT;
  if (facing === "left") {
    ctx.fillRect(px - 12, y - 8 + armSw, 5, 9);
  } else if (facing === "right") {
    ctx.fillRect(px + 7, y - 8 - armSw, 5, 9);
  } else {
    ctx.fillRect(px - 12, y - 7 + armSw, 5, 9);
    ctx.fillRect(px + 7, y - 7 - armSw, 5, 9);
  }
  // Hände
  ctx.fillStyle = SKIN;
  if (facing === "left") {
    ctx.fillRect(px - 12, y + 1 + armSw, 5, 3);
  } else if (facing === "right") {
    ctx.fillRect(px + 7, y + 1 - armSw, 5, 3);
  } else {
    ctx.fillRect(px - 12, y + 2 + armSw, 5, 3);
    ctx.fillRect(px + 7, y + 2 - armSw, 5, 3);
  }

  // ── Hals & Kopf ──
  ctx.fillStyle = SKIN_SH;
  ctx.fillRect(px - 2, y - 12, 4, 3);
  ctx.fillStyle = SKIN;
  ctx.beginPath();
  ctx.arc(px, y - 16, 7.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = SKIN_SH;
  ctx.beginPath();
  ctx.arc(px - 2.5, y - 16, 7.6, 0, Math.PI * 2);
  ctx.fill(); // Wangenschatten
  ctx.fillStyle = SKIN;
  ctx.beginPath();
  ctx.arc(px + 0.6, y - 16.4, 7, 0, Math.PI * 2);
  ctx.fill();
  // Ohren
  ctx.fillStyle = SKIN_SH;
  if (facing !== "up") {
    ctx.fillRect(px - 8, y - 17, 2, 3);
    ctx.fillRect(px + 6, y - 17, 2, 3);
  }

  // ── Haare ──
  ctx.fillStyle = HAIR;
  if (f) {
    ctx.fillRect(px - 9, y - 15, 3, 10);
    ctx.fillRect(px + 6, y - 15, 3, 10); // seitliche Strähnen
    ctx.fillRect(px - 10, y - 13, 2, 11);
    ctx.fillRect(px + 8, y - 13, 2, 11);
    ctx.fillStyle = HAIR_L;
    ctx.fillRect(px - 9, y - 15, 1, 10);
    ctx.fillStyle = HAIR;
    ctx.fillRect(px - 4, y - 22, 8, 4); // Pony
  } else {
    ctx.fillRect(px - 7, y - 21, 14, 4);
    ctx.fillStyle = HAIR_L;
    ctx.fillRect(px - 7, y - 21, 14, 1);
    ctx.fillStyle = HAIR;
    ctx.fillRect(px - 8, y - 19, 2, 4);
    ctx.fillRect(px + 6, y - 19, 2, 4);
  }

  // ── Anglerhut ──
  ctx.fillStyle = HAT_D;
  ctx.beginPath();
  ctx.ellipse(px, y - 20, 11, 3.4, 0, 0, Math.PI * 2);
  ctx.fill(); // Krempe
  ctx.fillStyle = HAT;
  ctx.beginPath();
  ctx.ellipse(px, y - 21, 11, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = HAT;
  ctx.fillRect(px - 6, y - 27, 12, 6); // Kopfteil
  ctx.fillStyle = HAT_D;
  ctx.fillRect(px - 6, y - 27, 3, 6);
  ctx.beginPath();
  ctx.ellipse(px, y - 27, 6, 2.2, 0, 0, Math.PI * 2);
  ctx.fillStyle = HAT;
  ctx.fill();
  ctx.fillStyle = HAT_BAND;
  ctx.fillRect(px - 6, y - 23, 12, 2); // Hutband
  // Angelfliege am Hut
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(px + 5, y - 24, 2, 2);
  ctx.fillStyle = "#fbbf24";
  ctx.fillRect(px + 7, y - 25, 1, 1);

  // ── Gesicht ──
  ctx.fillStyle = "#1e1b16";
  if (facing === "left") {
    ctx.fillRect(px - 5, y - 17, 2, 2);
    ctx.fillStyle = "#fff";
    ctx.fillRect(px - 5, y - 17, 1, 1);
  } else if (facing === "right") {
    ctx.fillRect(px + 3, y - 17, 2, 2);
    ctx.fillStyle = "#fff";
    ctx.fillRect(px + 4, y - 17, 1, 1);
  } else if (facing === "up") {
    ctx.fillRect(px - 4, y - 19, 2, 2);
    ctx.fillRect(px + 2, y - 19, 2, 2);
  } else {
    ctx.fillRect(px - 4, y - 16, 2, 2);
    ctx.fillRect(px + 2, y - 16, 2, 2);
    ctx.fillStyle = "#fff";
    ctx.fillRect(px - 4, y - 16, 1, 1);
    ctx.fillRect(px + 2, y - 16, 1, 1);
    ctx.fillStyle = "#b45309";
    ctx.fillRect(px - 1, y - 12, 3, 1); // Mund
  }
  // Wangenröte
  if (facing !== "up") {
    ctx.fillStyle = "rgba(239,68,68,.22)";
    ctx.fillRect(px - 6, y - 14, 3, 2);
    ctx.fillRect(px + 3, y - 14, 3, 2);
  }

  // ── Angelrute mit Rolle und Schnur ──
  const right = facing === "right" || facing === "down";
  const bx = right ? px + 9 : px - 9,
    by = y - 5 - armSw * (right ? -1 : 1);
  const tx = right ? px + 25 : px - 25,
    ty = y - 23;
  ctx.strokeStyle = "#6b4423";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(tx, ty);
  ctx.stroke();
  ctx.strokeStyle = "#8b5a2b";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(bx, by - 0.5);
  ctx.lineTo(tx, ty - 0.5);
  ctx.stroke();
  // Rolle
  ctx.fillStyle = "#94a3b8";
  ctx.beginPath();
  ctx.arc(right ? px + 13 : px - 13, y - 9, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#475569";
  ctx.beginPath();
  ctx.arc(right ? px + 13 : px - 13, y - 9, 1.2, 0, Math.PI * 2);
  ctx.fill();
  // Schnur mit leichtem Durchhang
  ctx.strokeStyle = "rgba(226,232,240,.75)";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.quadraticCurveTo(tx + (right ? 5 : -5), ty + 9, tx + (right ? 4 : -4), ty + 15);
  ctx.stroke();
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.arc(tx + (right ? 4 : -4), ty + 16, 1.5, 0, Math.PI * 2);
  ctx.fill();
}

/* ───── Umgebungspartikel der Oberwelt ───── */
const AMBIENT = Array.from({
  length: 26
}, (_, i) => ({
  x: i * 97 % MAP_W * TS + i * 37 % TS,
  y: i * 53 % MAP_H * TS + i * 19 % TS,
  kind: i % 5 === 0 ? "fly" : "pollen",
  ph: i * 1.7,
  sp: .35 + i % 4 * .12,
  col: ["#fde047", "#f9a8d4", "#bef264", "#fff7ae"][i % 4]
}));
function drawAmbient(ctx, camX, camY, W, H, fr) {
  AMBIENT.forEach(p => {
    const wx = p.x + Math.sin(fr * .012 * p.sp + p.ph) * 40 + fr * p.sp * .15;
    const wy = p.y + Math.cos(fr * .017 * p.sp + p.ph) * 22;
    const mw = MAP_W * TS,
      mh = MAP_H * TS;
    const x = (wx % mw + mw) % mw - camX,
      y = (wy % mh + mh) % mh - camY;
    if (x < -10 || y < -10 || x > W + 10 || y > H + 10) return;
    if (p.kind === "fly") {
      const flap = Math.abs(Math.sin(fr * .3 + p.ph)) * 4 + 1;
      ctx.fillStyle = p.col;
      ctx.beginPath();
      ctx.ellipse(x - 2, y, flap, 3, -.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + 2, y, flap, 3, .4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1f2937";
      ctx.fillRect(x - .5, y - 2, 1, 4);
    } else {
      ctx.fillStyle = "rgba(255,250,210," + (.35 + Math.sin(fr * .05 + p.ph) * .25) + ")";
      ctx.fillRect(x, y, 2, 2);
    }
  });
}

