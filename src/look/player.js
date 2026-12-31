/* ═══════════════════════════════════════════════════ NEUER STIL: SPIELFIGUR ═══
   Passt zu den Porträts in people.js: Anglerhut mit Köder, Weste mit Taschen, Rute und Rucksack */
const LOOK_HERO = {
  m: { hair: "#6b3f22", hairL: "#a86a3a", shirt: "#fff1d6", coat: "#2f74d0", pants: "#5b5238", shoe: "#8a5632", bag: "#c9743a" },
  f: { hair: "#b4512a", hairL: "#e88a50", shirt: "#ffd9e2", coat: "#17a08f", pants: "#4a4f78", shoe: "#8a5632", bag: "#e0903c" }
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
  // Angelrute über der Schulter (beim Tauchen bleibt sie oben)
  const rod = () => {
    if (dive) return;
    const x0 = side ? -9 : back ? -7 : 7, x1 = side ? -15 : back ? -15 : 15, w = Math.sin(t) * (moving ? .8 : 0);
    const p = c => { c.moveTo(x0, 1 - bob); c.quadraticCurveTo((x0 + x1) / 2, -20 - bob, x1 + w, -38 - bob); };
    lookShape(ctx, null, line, 3, p);
    lookShape(ctx, null, "#c98a4a", 1.5, p);
    lookShape(ctx, "#e2483e", line, 1, lookOval(x0 + (x1 - x0) * .16, -6 - bob, 2.6));
    lookShape(ctx, null, "rgba(255,255,255,.85)", .7, c => { const s = x1 > 0 ? 1 : -1; c.moveTo(x1 + w, -38 - bob); c.quadraticCurveTo(x1 + s * 5, -34 - bob, x1 + s * 4 + w * 2, -26 - bob); });
    lookShape(ctx, "#e2483e", line, .8, lookOval(x1 + (x1 > 0 ? 4 : -4) + w * 2, -24.6 - bob, 1.7));
  };
  if (!back) rod();
  // Beine und Stiefel
  for (const k of [-1, 1]) {
    const lx = side ? k * sw * 4.8 - 2.5 : k * 3.8 - 2.5, up = side ? Math.max(0, k * sw) * 1.8 : Math.max(0, k * sw) * 3.2;
    sh(P.pants, lookBox(lx, 1.5, 5, 8.5 - up, 1.8));
    sh(P.shoe, lookBox(lx - .8, 8 - up, side ? 8 : 6.6, 4.4, 2.1));
  }
  ctx.translate(0, -bob);
  if (side) sh(hue(P.bag, -11, -4), lookBox(-11.2, -10, 7.4, 11.5, 3));
  const arm = (x, a) => { ctx.save(); ctx.translate(x, -7.6); ctx.rotate(a); sh(skin, lookOval(0, 9.8, 2.3)); sh(hue(P.shirt, -3, 3), lookBox(-2.6, -.6, 5.2, 9, 2.6)); ctx.restore(); };
  if (side) arm(1, sw * .8); else { arm(-7.9, sw * .5 + .18); arm(7.9, sw * .5 - .18); }
  // Weste mit Taschen
  sh(hue(P.coat), c => { c.moveTo(-5.4, -11); c.quadraticCurveTo(-8.4, -6, -7.6, 3.4); c.quadraticCurveTo(0, 5.6, 7.6, 3.4); c.quadraticCurveTo(8.4, -6, 5.4, -11); c.closePath(); });
  if (back) {
    sh(hue(P.bag, -6, 6), lookBox(-5.8, -9.8, 11.6, 11.4, 3.4));
    sh(lookMix(P.bag, "#ffffff", .22), lookBox(-3.7, -4.6, 7.4, 4.8, 1.6), .9);
  } else if (!side) {
    lookShape(ctx, P.shirt, line, .8, lookPoly([[-3.2, -11], [3.2, -11], [.7, -4], [.7, 4.4], [-.7, 4.4], [-.7, -4]]));
    for (const k of [-6.4, 2]) { lookShape(ctx, lookMix(P.coat, "#ffffff", .16), line, .8, lookBox(k, -2.8, 4.4, 4.8, 1)); lookShape(ctx, "#ffe28a", line, .6, lookBox(k - .2, -3.2, 4.8, 1.8, .7)); }
  } else {
    lookShape(ctx, lookMix(P.coat, "#ffffff", .16), line, .8, lookBox(2.4, -2.8, 4, 4.8, 1));
  }
  if (side) arm(-.4, -sw * .8);
  if (back) rod();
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
  if (!girl && dive) sh(hairG, side ? lookPoly([[-6.4, -25.8], [-9.6, -29], [-3.4, -28.6], [-3, -32], [1.6, -28.8]]) : lookPoly([[-5.6, -27.2], [-6.6, -31], [-1.4, -28.8], [1.4, -32.6], [3.4, -28.6], [7.4, -30], [6.4, -26.4]]));
  if (dive) return ctx.restore();
  // Anglerhut mit Band und Köder
  const hat = "#d9a659", hatG = lookGrad(ctx, -10, -33, 11, -20, "#ffe3a6", hat, "#9c6a34");
  sh(hatG, c => { c.moveTo(-8.2, -22); c.quadraticCurveTo(-8.6, -33.5, 0, -33.5); c.quadraticCurveTo(8.6, -33.5, 8.2, -22); c.closePath(); });
  lookShape(ctx, P.coat, line, .8, c => { c.moveTo(-8.4, -26.6); c.quadraticCurveTo(0, -24, 8.4, -26.6); c.lineTo(8.5, -22.8); c.quadraticCurveTo(0, -20.4, -8.5, -22.8); c.closePath(); });
  sh(hatG, side ? lookOval(1.6, -21.8, 13, 2.8, .05) : lookOval(0, -21.8, 13.4, back ? 2.7 : 3.1));
  if (!back) {
    lookShape(ctx, "#ff7a4a", line, .8, lookOval(5, -27.6, 1.5, 2.9, .35));
    lookShape(ctx, "#ffd257", line, .7, lookOval(-4, -24.6, 2.2, 1.3));
  }
  ctx.restore();
}
