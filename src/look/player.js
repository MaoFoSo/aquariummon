
/* ═══════════════════════════════════════════════════ NEUER STIL: SPIELFIGUR ═══ */
function drawLookPlayer(ctx, px, py, facing, moving, fr, gender) {
  const f = gender === "f" || gender === "w", side = facing === "left" || facing === "right", back = facing === "up";
  const t = fr * .2, sw = moving ? Math.sin(t) : 0, bob = moving ? Math.abs(Math.cos(t)) * 1.5 : Math.sin(fr * .05) * .5;
  const line = "#33263f", coat = f ? "#17a08f" : "#2f74d0", coatD = f ? "#0d6f6a" : "#1f4f9e", skin = "#f8cfa6", hair = f ? "#7a4526" : "#5a3a22", hat = "#e9b85a", band = f ? "#ee6f9b" : "#3f9a5c";
  ctx.fillStyle = "rgba(48,40,92,.3)";
  ctx.beginPath();
  ctx.ellipse(px + 3, py + 13, 11, 4, 0, 0, 7);
  ctx.fill();
  ctx.save();
  ctx.translate(px, py + 1);
  if (facing === "left") ctx.scale(-1, 1); // Seitenansicht ist nach rechts gezeichnet
  const sh = (fill, path, lw = 1.1) => lookShape(ctx, fill, line, lw, path);
  // Beine und Stiefel
  for (const k of [-1, 1]) {
    const lx = side ? k * sw * 4.2 - 2.4 : k * 3.9 - 2.4, up = side ? Math.max(0, k * sw) * 1.4 : Math.max(0, k * sw) * 3;
    sh("#46527a", lookBox(lx, 2, 5, 8 - up, 1.6));
    sh("#8a5632", lookBox(lx - .8, 8 - up, side ? 7.6 : 6.6, 4.6, 2));
  }
  ctx.translate(0, -bob);
  // Rucksack
  if (back) sh("#d9824a", lookBox(-6, -10, 12, 11.5, 3.4));
  if (side) sh("#d9824a", lookBox(-10.5, -9.5, 6.5, 11, 2.6));
  // hinterer Arm
  const arm = (x, a) => { ctx.save(); ctx.translate(x, -7.5); ctx.rotate(a); sh(coat, lookBox(-2.3, 0, 4.6, 8.4, 2.3)); sh(skin, lookOval(0, 9.4, 2.2)); ctx.restore(); };
  if (side) arm(1, sw * .7); else { arm(-8, sw * .45 + .15); arm(8, sw * .45 - .15); }
  // Jacke
  sh(lookGrad(ctx, -8, 0, 8, 0, lookMix(coat, "#ffffff", .28), coat, coatD), c => { c.moveTo(-5.4, -11); c.quadraticCurveTo(-8.6, -6, -8, 3.4); c.quadraticCurveTo(0, 5.6, 8, 3.4); c.quadraticCurveTo(8.6, -6, 5.4, -11); c.closePath(); });
  if (back) sh("#d9824a", lookBox(-5.6, -9.5, 11.2, 10.5, 3.2));
  else if (!side) {
    lookShape(ctx, null, "rgba(255,255,255,.85)", .9, c => { c.moveTo(0, -9.6); c.lineTo(0, 4); });
    for (const k of [-5.8, 2]) lookShape(ctx, coatD, null, 0, lookBox(k, -3.2, 3.8, 3.8, .9));
    lookShape(ctx, null, "#d9824a", 1.7, c => { c.moveTo(-5, -10); c.lineTo(-5.4, -4); c.moveTo(5, -10); c.lineTo(5.4, -4); });
  }
  if (side) arm(-.4, -sw * .7);
  // Kopf
  if (f) sh(hair, back || !side ? lookBox(-9.4, -22, 18.8, 13.5, 6) : lookBox(-9.6, -22, 10, 14, 4.6));
  sh(back ? hair : lookGrad(ctx, -8, -24, 8, -10, "#ffe0bf", skin, "#eab488"), lookOval(0, -17, 8.8, 8.2));
  if (!back) {
    const ex = side ? [3.2] : [-3.3, 3.3];
    if (side) lookShape(ctx, hair, null, 0, c => { c.moveTo(-8.2, -20); c.quadraticCurveTo(-1, -23, -1.4, -15.5); c.quadraticCurveTo(-3.6, -11, -7, -12.4); c.closePath(); });
    else for (const k of [-1, 1]) lookShape(ctx, hair, null, 0, c => { c.moveTo(k * 8.6, -20); c.quadraticCurveTo(k * 5.6, -20, k * 6.6, -14.5); c.quadraticCurveTo(k * 8.8, -15, k * 8.6, -20); });
    const blink = fr % 190 < 6;
    ex.forEach(x => {
      if (blink) return lookShape(ctx, null, line, 1.1, c => { c.moveTo(x - 1.5, -15.6); c.lineTo(x + 1.5, -15.6); });
      lookShape(ctx, "#2b2340", null, 0, lookOval(x, -15.8, 1.45, 2.05));
      lookShape(ctx, "#ffffff", null, 0, lookOval(x - .5, -16.6, .62));
    });
    ctx.fillStyle = "rgba(240,110,110,.38)";
    (side ? [4.4] : [-5.4, 5.4]).forEach(x => { ctx.beginPath(); ctx.ellipse(x, -12.9, 1.7, 1.1, 0, 0, 7); ctx.fill(); });
    lookShape(ctx, null, "#a0563f", .9, c => { const m = side ? 4 : 0; c.moveTo(m - 1.4, -11.9); c.quadraticCurveTo(m, -10.7, m + 1.4, -11.9); });
  }
  // Hut
  sh(lookGrad(ctx, -9, -30, 9, -20, "#ffe7a8", hat, "#b9803a"), c => { c.moveTo(-7.2, -21); c.quadraticCurveTo(-7, -30.5, 0, -30.5); c.quadraticCurveTo(7, -30.5, 7.2, -21); c.closePath(); });
  lookShape(ctx, band, line, .7, c => { c.moveTo(-7.3, -23.6); c.quadraticCurveTo(0, -21.4, 7.3, -23.6); c.lineTo(7.4, -20.8); c.quadraticCurveTo(0, -18.6, -7.4, -20.8); c.closePath(); });
  sh(lookGrad(ctx, -12, 0, 12, 0, "#ffe7a8", hat, "#b9803a"), side ? lookOval(1.4, -20.6, 12, 2.5, .04) : lookOval(0, -20.6, 12, back ? 2.4 : 2.9));
  ctx.restore();
}
