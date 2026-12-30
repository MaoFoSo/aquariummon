/* ───── WALOX surfacing in the lake (canvas) ───── */
function drawWaloxOnMap(ctx, cx, cy, fr) {
  const bob = Math.sin(fr * .04) * 4;
  cy += bob;
  // ripple rings
  for (let i = 0; i < 3; i++) {
    const r = 18 + i * 12 + fr * .6 % 12;
    ctx.strokeStyle = `rgba(125,211,252,${.28 - i * .08})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 10, r, r * .4, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // spout
  ctx.strokeStyle = "rgba(165,243,252,.85)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - 14, cy - 10);
  ctx.quadraticCurveTo(cx - 18, cy - 26 - Math.abs(bob), cx - 12, cy - 34 - Math.abs(bob));
  ctx.stroke();
  // body (surfaced back)
  const grad = ctx.createLinearGradient(cx, cy - 14, cx, cy + 14);
  grad.addColorStop(0, "#155e75");
  grad.addColorStop(1, "#0e7490");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 30, 15, 0, Math.PI, 0, true);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx, cy, 30, 15, 0, 0, Math.PI);
  ctx.fillStyle = "#0c4a6e";
  ctx.fill();
  // dorsal fin
  ctx.fillStyle = "#155e75";
  ctx.beginPath();
  ctx.moveTo(cx + 4, cy - 12);
  ctx.quadraticCurveTo(cx + 10, cy - 24, cx + 16, cy - 11);
  ctx.fill();
  // tail
  ctx.fillStyle = "#0e7490";
  ctx.beginPath();
  ctx.moveTo(cx + 26, cy - 2);
  ctx.quadraticCurveTo(cx + 40, cy - 12, cx + 44, cy - 4);
  ctx.quadraticCurveTo(cx + 40, cy + 2, cx + 44, cy + 8);
  ctx.quadraticCurveTo(cx + 38, cy + 4, cx + 26, cy + 4);
  ctx.fill();
  // eye + sparkle
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(cx - 16, cy - 3, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#67e8f9";
  ctx.beginPath();
  ctx.arc(cx - 16, cy - 3, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fde047";
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("★", cx, cy - 20 - Math.abs(bob));
  // label
  ctx.fillStyle = "rgba(34,211,238,.95)";
  ctx.font = "bold 9px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText("WALOX", cx, cy - 30 - Math.abs(bob));
}
/* ───── Strudel (nachdem Walox bezwungen) ───── */
function drawStrudel(ctx, cx, cy, fr) {
  for (let i = 0; i < 4; i++) {
    const a = fr * .06 + i * Math.PI / 2;
    const rr = 8 + i * 7;
    ctx.strokeStyle = `rgba(125,211,252,${.6 - i * .12})`;
    ctx.lineWidth = 3 - i * .4;
    ctx.beginPath();
    for (let t = 0; t < Math.PI * 1.6; t += .2) {
      const r = rr + t * 3;
      ctx.lineTo(cx + Math.cos(t + a) * r, cy + Math.sin(t + a) * r * .6);
    }
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(2,12,24,.7)";
  ctx.beginPath();
  ctx.ellipse(cx, cy, 6, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(125,211,252,.95)";
  ctx.font = "bold 9px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText("STRUDEL", cx, cy - 26);
}
