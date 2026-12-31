/* ═══ NEUER STIL: SEITEN ═══ Landschaft im Hintergrund, der Inhalt steht auf einer Papierkarte */
function LookPage({ children, scene, gap = 14, max = 560, ...rest }) {
  const E = React.createElement;
  if (!LOOK.on) return E("div", { ...rest, style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "safe center", overflowY: "auto", overflowX: "hidden", background: "radial-gradient(ellipse at 50% 60%,#062040,#020c18)", padding: 20, textAlign: "center", gap } }, children);
  return E("div", { ...rest, style: { width: "100%", height: "100%", position: "relative", isolation: "isolate", overflowY: "auto", overflowX: "hidden", display: "flex", padding: 12 } },
    E("div", { "aria-hidden": true, style: { position: "fixed", inset: 0, zIndex: -1, pointerEvents: "none" } }, E(LookBackdrop, { scene })),
    E("div", { className: "lk-page", style: { margin: "auto", width: "fit-content", minWidth: "min(100%, 320px)", maxWidth: max, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap } }, children));
}
/* Kräftige Artfarbe so weit abdunkeln, dass sie auf hellem Papier gut lesbar ist */
const lookInkCache = {};
function lookInk(c) {
  if (!LOOK.on) return c;
  if (typeof c !== "string" || !/^#[0-9a-f]{6}$/i.test(c)) return "#1d2c4d";
  if (lookInkCache[c]) return lookInkCache[c];
  const lum = h => lookRgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
  let o = c.toLowerCase();
  for (let i = 0; i < 20 && .92 / (lum(o) + .05) < 4.7; i++) o = lookMix(o, "#14203c", .1);
  return lookInkCache[c] = o;
}
const LOOK_PAPER = { background: "linear-gradient(#fffdf5,#f6ecd6)", border: "2px solid #233a63", borderRadius: 18, boxShadow: "0 4px 0 rgba(35,58,99,.55)" };
const LOOK_FONT = "Fredoka,ui-rounded,system-ui,sans-serif";
