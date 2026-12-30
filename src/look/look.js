
/* ═══════════════════════════════════════════════════ NEUER GRAFIKSTIL (Etappe 4) ═══
   Regeln: Licht immer von links oben, warme helle Farben, weiche Schatten nach rechts unten,
   dunkle Kontur in der Farbe des Körpers (nie reines Schwarz), runde Formen.
   Solange LOOK.on false ist, zeichnet das Spiel wie bisher. */
const LOOK = {
  on: false,
  fx: null, // eigene Angriffseffekte im Kampf (nur in Stilproben)
  hour: null // feste Stunde zum Ausprobieren, sonst zählt die echte Uhrzeit
};
/* Licht je Tageszeit: mul färbt das ganze Bild, glow ist die Stärke von Fenstern und Laternen */
const LOOK_LIGHT = {
  "Tag": { mul: null, glow: 0 },
  "Morgenrot": { mul: "#ffe2cc", glow: .35 },
  "Abendrot": { mul: "#ffcfa6", glow: .6 },
  "Dämmerung": { mul: "#9a92d0", glow: .95 },
  "Nacht": { mul: "#5d6fb8", glow: 1 }
};
const lookLight = () => LOOK_LIGHT[dayPhase().name] || LOOK_LIGHT.Tag;
const lookRgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const lookMix = (a, b, t) => {
  const A = lookRgb(a), B = lookRgb(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
/* Wiederholbarer Zufall 0…1 je Feld */
const lookRnd = (x, y = 0, z = 0) => {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483629);
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
/* Weiches Rauschen für Boden und Ufer */
const lookNoise = (() => {
  const T = Float32Array.from({ length: 4096 }, (_, i) => lookRnd(i, 7, 3));
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    let u = x - xi, v = y - yi;
    u = u * u * (3 - 2 * u);
    v = v * v * (3 - 2 * v);
    const a = T[(xi & 63) + ((yi & 63) << 6)], b = T[(xi + 1 & 63) + ((yi & 63) << 6)], c = T[(xi & 63) + ((yi + 1 & 63) << 6)], d = T[(xi + 1 & 63) + ((yi + 1 & 63) << 6)];
    return a + (b - a) * u + (c - a + (a - b - c + d) * u) * v;
  };
})();
/* Zeichenhelfer: gefüllte Form mit Kontur */
function lookShape(ctx, fill, line, lw, path) {
  ctx.beginPath();
  path(ctx);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.lineJoin = ctx.lineCap = "round"; ctx.stroke(); }
}
const lookPoly = pts => c => { pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };
const lookBox = (x, y, w, h, r = 2) => c => {
  r = Math.min(r, w / 2, h / 2);
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
};
const lookOval = (x, y, rx, ry = rx, rot = 0) => c => { c.moveTo(x + rx * Math.cos(rot), y + rx * Math.sin(rot)); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); };
function lookGrad(ctx, x0, y0, x1, y1, ...cols) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  cols.forEach((c, i) => g.addColorStop(i / (cols.length - 1), c));
  return g;
}
function lookGlow(ctx, x, y, r, rgb, a) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`);
  g.addColorStop(.35, `rgba(${rgb},${a * .45})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
