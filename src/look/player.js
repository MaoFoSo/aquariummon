/* ═══════════════════════════════════════════════════ NEUER STIL: SPIELFIGUR ═══
   Passt zu den Porträts in people.js: Taucherbrille auf der Stirn, Kapuzenjacke, Rucksack */
const LOOK_HERO = {
  m: { hair: "#6b3f22", hairL: "#a86a3a", coat: "#f28a35", trim: "#2c5fa8", mask: "#e8503f", pants: "#33466f", shoe: "#e8503f", bag: "#2f8f86" },
  f: { hair: "#b4512a", hairL: "#e88a50", coat: "#17a08f", trim: "#f0688c", mask: "#7a5ad0", pants: "#4a3f78", shoe: "#ffd257", bag: "#f0a03c" }
};
function drawLookPlayer(ctx, px, py, facing, moving, fr, gender, dive) {
  const girl = gender === "f" || gender === "w", P = LOOK_HERO[girl ? "f" : "m"], side = facing === "left" || facing === "right", back = facing === "up";
  const t = fr * .21, sw = moving ? Math.sin(t) : 0, bob = moving ? Math.abs(Math.cos(t)) * 1.8 : Math.sin(fr * .05) * .5, line = "#2b2340", skin = "#f6c79c";
  ctx.fillStyle = "rgba(48,40,92,.3)";
  ctx.beginPath();
  ctx.ellipse(px + 3, py + 13, 11 - bob, 4, 0, 0, 7);
  ctx.fill();
  ctx.save();
  ctx.translate(px, py + 1);
  if (facing === "left") ctx.scale(-1, 1); // Seitenansicht ist nach rechts gezeichnet
  const sh = (fill, path, lw = 1.2) => lookShape(ctx, fill, line, lw, path), hue = (c, x0 = -8, x1 = 8) => lookGrad(ctx, x0, -10, x1, 4, lookMix(c, "#ffffff", .32), c, lookMix(c, "#2a1a50", .28));
  // Beine und Turnschuhe
  for (const k of side ? [-1, 1] : [-1, 1]) {
    const lx = side ? k * sw * 4.8 - 2.5 : k * 3.8 - 2.5, up = side ? Math.max(0, k * sw) * 1.8 : Math.max(0, k * sw) * 3.2;
    sh(P.pants, lookBox(lx, 1.5, 5, 8.5 - up, 1.8));
    sh(P.shoe, lookBox(lx - .8, 8 - up, side ? 8 : 6.6, 4.4, 2.1));
    lookShape(ctx, "#fff", null, 0, lookBox(lx - .2, 10.9 - up, side ? 6.8 : 5.4, 1, .5));
  }
  ctx.translate(0, -bob);
  if (side) sh(hue(P.bag, -11, -4), lookBox(-11.2, -10, 7.4, 11.5, 3));
  const arm = (x, a) => { ctx.save(); ctx.translate(x, -7.6); ctx.rotate(a); sh(skin, lookOval(0, 9.8, 2.3)); sh(hue(P.coat, -3, 3), lookBox(-2.6, -.6, 5.2, 9, 2.6)); lookShape(ctx, P.trim, line, .7, lookBox(-2.6, 6.2, 5.2, 2.2, 1)); ctx.restore(); };
  if (side) arm(1, sw * .8); else { arm(-7.9, sw * .5 + .18); arm(7.9, sw * .5 - .18); }
  // Kapuzenjacke
  sh(hue(P.coat), c => { c.moveTo(-5.4, -11); c.quadraticCurveTo(-8.4, -6, -7.6, 3.2); c.quadraticCurveTo(0, 5.4, 7.6, 3.2); c.quadraticCurveTo(8.4, -6, 5.4, -11); c.closePath(); });
  lookShape(ctx, P.trim, line, .8, c => { c.moveTo(-7.8, .6); c.quadraticCurveTo(0, 2.8, 7.8, .6); c.lineTo(7.6, 3.3); c.quadraticCurveTo(0, 5.4, -7.6, 3.3); c.closePath(); });
  if (back) {
    sh(hue(P.bag, -6, 6), lookBox(-5.8, -9.8, 11.6, 11.4, 3.4));
    sh(lookMix(P.bag, "#ffffff", .22), lookBox(-3.7, -4.6, 7.4, 4.8, 1.6), .9);
  } else if (!side) {
    lookShape(ctx, null, "#ffe9a8", 1.1, c => { c.moveTo(0, -8.6); c.lineTo(0, 1.4); });
    lookShape(ctx, null, line, 2.6, c => { for (const k of [-1, 1]) { c.moveTo(k * 4.8, -9.6); c.quadraticCurveTo(k * 6, -6, k * 5.4, -2.4); } });
    lookShape(ctx, null, P.bag, 1.5, c => { for (const k of [-1, 1]) { c.moveTo(k * 4.8, -9.6); c.quadraticCurveTo(k * 6, -6, k * 5.4, -2.4); } });
  }
  if (side) arm(-.4, -sw * .8);
  sh(hue(P.trim), lookBox(side ? -6.4 : -6.2, -11.8, side ? 11 : 12.4, 4.2, 2.1));
  // Pferdeschwanz schwingt mit
  const tail = Math.sin(t * .5) * (moving ? 2.4 : .7), hairG = lookGrad(ctx, -9, -28, 9, -10, P.hairL, P.hair, lookMix(P.hair, "#2a1a50", .4));
  if (girl) {
    const tx = side ? -7.4 : back ? 0 : 8;
    sh(hairG, back ? c => { c.moveTo(-3, -20); c.quadraticCurveTo(-6.500 + tail, -10, -2 + tail, -1.500); c.quadraticCurveTo(4 + tail, -4, 3.500, -20); c.closePath(); } : c => { const k = side ? -1 : 1; c.moveTo(tx - k, -24); c.quadraticCurveTo(tx + k * 9, -25, tx + k * 7 + tail, -13); c.quadraticCurveTo(tx + k * 7.5 + tail, -8, tx + k * 10 + tail, -5.500); c.quadraticCurveTo(tx + k * 1, -7, tx, -17); c.closePath(); });
  }
  // Kopf
  if (!back) sh(hairG, side ? c => { c.moveTo(4, -26); c.quadraticCurveTo(-10.5, -28, -10, -17); c.quadraticCurveTo(-9.500, -10.500, -5, -9.500); c.lineTo(3, -13); c.closePath(); } : lookOval(0, -18.6, 9.9, 9));
  sh(back ? hairG : lookGrad(ctx, -8, -24, 8, -9, "#ffe2c2", skin, "#e6ad82"), back ? c => { c.ellipse(0, -18, 9.8, 9.4, 0, 0, 7); } : lookOval(side ? 1 : 0, -16.6, side ? 8 : 8.7, 7.9));
  if (!back) {
    if (side) lookShape(ctx, "#eab488", "#a8674a", .8, lookOval(-3.6, -14.6, 1.4, 2));
    const ex = side ? [4.4] : [-3.5, 3.5], blink = fr % 190 < 6;
    ex.forEach(x => {
      if (blink) return lookShape(ctx, null, line, 1.2, c => { c.moveTo(x - 1.8, -14.8); c.quadraticCurveTo(x, -14, x + 1.8, -14.8); });
      lookShape(ctx, "#fff", line, .7, lookOval(x, -15, side ? 1.9 : 2.3, 2.9));
      lookShape(ctx, girl ? "#1f9a86" : "#2f7fd0", null, 0, lookOval(x + .2, -14.7, 1.6, 2.3));
      lookShape(ctx, "#1c1730", null, 0, lookOval(x + .2, -14.6, .95, 1.5));
      lookShape(ctx, "#fff", null, 0, lookOval(x - .5, -15.8, .75));
    });
    ctx.fillStyle = "rgba(240,100,100,.36)";
    (side ? [5] : [-5.8, 5.8]).forEach(x => { ctx.beginPath(); ctx.ellipse(x, -11.8, 1.7, 1.1, 0, 0, 7); ctx.fill(); });
    const m = side ? 5.2 : 0;
    lookShape(ctx, "#8a2f3c", line, .6, c => { c.moveTo(m - 1.700, -11.4); c.quadraticCurveTo(m, -11, m + 1.700, -11.4); c.quadraticCurveTo(m, -8.6, m - 1.700, -11.4); });
    // Pony unter der Brille
    sh(hairG, side ? c => { c.moveTo(-6, -17); c.quadraticCurveTo(-9, -29, 2, -28.5); c.quadraticCurveTo(9.500, -27.500, 9.2, -19); c.lineTo(6.6, -20.4); c.lineTo(5.6, -17.6); c.lineTo(2.4, -20.4); c.lineTo(.6, -17); c.lineTo(-2.4, -19); c.closePath(); }
      : c => { c.moveTo(-9.4, -15); c.quadraticCurveTo(-11, -29.5, 0, -29); c.quadraticCurveTo(11, -29.5, 9.4, -15); c.lineTo(7.2, -19.8); c.lineTo(4.4, -17.8); c.lineTo(1.8, -20.2); c.lineTo(-1.2, -17.6); c.lineTo(-4, -20.2); c.lineTo(-7.2, -17.4); c.closePath(); });
  }
  if (!girl) sh(hairG, side ? lookPoly([[-6.4, -25.8], [-9.6, -29], [-3.4, -28.6], [-3, -32], [1.6, -28.8]]) : lookPoly([[-5.6, -27.2], [-6.6, -31], [-1.4, -28.8], [1.4, -32.6], [3.4, -28.6], [7.4, -30], [6.4, -26.4]]));
  // Taucherbrille (beim Tauchen sitzt sie vor den Augen)
  if (dive) return ctx.restore();
  lookShape(ctx, null, line, 3.4, c => { c.moveTo(-9.6, -21.6); c.quadraticCurveTo(0, back ? -19.4 : -25, 9.6, -21.6); });
  lookShape(ctx, null, lookMix(P.mask, "#2a1a50", .25), 2, c => { c.moveTo(-9.4, -21.6); c.quadraticCurveTo(0, back ? -19.4 : -25, 9.4, -21.6); });
  if (!back) {
    sh(P.mask, side ? lookBox(1.6, -26.4, 8.4, 6.6, 2.8) : lookBox(-7.6, -27, 15.2, 6.8, 3.2), 1.1);
    lookShape(ctx, "#a9ecff", line, .7, side ? lookBox(3.2, -25.2, 5.4, 4.2, 1.8) : lookBox(-6, -25.7, 12, 4.2, 2));
    lookShape(ctx, "#fff", null, 0, side ? lookPoly([[4.4, -24.8], [6, -24.8], [4.8, -21.8], [3.8, -21.8]]) : lookPoly([[-4.4, -25.2], [-2, -25.2], [-3.6, -22], [-5.2, -22]]));
  }
  ctx.restore();
}
