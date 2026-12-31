
/* ═══════════════════════════════════════════════════ KARTENANSICHT ═══
   Passt die Karte an jede Bildschirmgröße an. Gezeichnet wird weiter in
   Weltpunkten (Kachel = 32), die Vergrößerung steckt in der Zeichenfläche. */
const VIEW_TILE = 32;
/* Bildschirmpunkte je Weltpunkt: etwa 13 Kacheln hoch und 11 breit, nie kleiner als 1.
   Kleine Karten (Städte) werden bis zum Bildschirmrand vergrößert, solange 9 Kacheln sichtbar bleiben. */
function viewZoom(cssW, cssH, worldW, worldH) {
  const base = Math.max(1, Math.min(cssW / (11 * VIEW_TILE), cssH / (13 * VIEW_TILE)));
  const cover = Math.max(cssW / worldW, cssH / worldH);
  const near = Math.min(cssW, cssH) / (9 * VIEW_TILE);
  return Math.max(base, Math.min(cover, near));
}
/* Linke/obere Kante des Ausschnitts: folgt der Figur, kleine Karten stehen mittig */
const camAxis = (pos, world, view) => view >= world ? (world - view) / 2 : Math.max(0, Math.min(pos - view / 2, world - view));
function makeView(canvas) {
  const ctx = canvas.getContext("2d");
  let dirty = true, dpr = 1;
  const mark = () => { dirty = true; };
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(mark) : null;
  if (ro) ro.observe(canvas);
  window.addEventListener("resize", mark);
  const v = {
    ctx, W: 1, H: 1, s: 1,
    begin(worldW, worldH) {
      v.worldW = worldW;
      v.worldH = worldH;
      if (dirty) {
        dirty = false;
        const cw = canvas.clientWidth || 1, ch = canvas.clientHeight || 1;
        dpr = Math.min(SETTINGS.v.gfx === "sparsam" ? 1 : 2, window.devicePixelRatio || 1);
        canvas.width = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
        // ganze Pixel je Kachel, damit keine Fugen entstehen
        v.s = Math.round(VIEW_TILE * viewZoom(cw, ch, worldW, worldH) * dpr) / VIEW_TILE;
        v.W = canvas.width / v.s;
        v.H = canvas.height / v.s;
      }
      ctx.setTransform(v.s, 0, 0, v.s, 0, 0);
      ctx.imageSmoothingEnabled = false;
    },
    cam(pos) {
      // Hochformat: Karte zwischen Anzeige oben und Steuerkreuz unten halten
      const tall = v.H > v.W * 1.2, k = dpr / v.s;
      const top = tall ? 84 * k : 0, bottom = tall ? padHeight() * k : 0;
      const snap = n => Math.round(n * v.s) / v.s;
      const x = snap(camAxis(pos.x, v.worldW, v.W)), y = snap(camAxis(pos.y, v.worldH, v.H - top - bottom) - top);
      return [x, y];
    },
    close() {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", mark);
    }
  };
  return v;
}
/* Vergangene Zeit in 1/60-Sekunden: gleiches Lauftempo auf 60- und 120-Hz-Geräten */
function makeClock() {
  let last = 0, sum = 0;
  return now => {
    const f = last ? Math.min(3, (now - last) / (1000 / 60)) : 1;
    last = now;
    sum += f;
    return { f, frame: Math.floor(sum) };
  };
}
/* Ein Schritt mit Kollision. An Wänden gleitet die Figur entlang. */
function walkStep(pos, dir, dist, free) {
  const ok = (x, y) => [[x - 9, y - 5], [x + 9, y - 5], [x - 9, y + 9], [x + 9, y + 9]].every(c => free(c[0], c[1]));
  const nx = pos.x + dir.x * dist, ny = pos.y + dir.y * dist;
  if (ok(nx, ny)) return { x: nx, y: ny };
  if (dir.x && ok(nx, pos.y)) return { x: nx, y: pos.y };
  if (dir.y && ok(pos.x, ny)) return { x: pos.x, y: ny };
  // Knapp an einer Ecke hängen geblieben: seitlich daran vorbeischieben
  if (!dir.x !== !dir.y) for (let d = 2; d <= 13; d++) for (const s of [-1, 1]) {
    if (dir.x ? ok(nx, pos.y + s * d) && ok(pos.x, pos.y + s * dist) : ok(pos.x + s * d, ny) && ok(pos.x + s * dist, pos.y)) return dir.x ? { x: pos.x, y: pos.y + s * Math.min(d, dist) } : { x: pos.x + s * Math.min(d, dist), y: pos.y };
  }
  return null;
}
const facingOf = (dir, old) => !dir.x && !dir.y ? old : Math.abs(dir.x) >= Math.abs(dir.y) ? dir.x < 0 ? "left" : "right" : dir.y < 0 ? "up" : "down";
