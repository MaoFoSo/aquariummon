
/* ═══════════════════════════════════════════════════ BEDIENELEMENTE AUF KARTEN ═══ */
const HUD_TONES = {
  land: { bg: "rgba(255,250,236,.93)", line: "#233a63", col: "#1f6f95" },
  water: { bg: "rgba(255,250,236,.93)", line: "#3a93a8", col: "#187a8c" }
};
const safe = (side, px) => `calc(env(safe-area-inset-${side}, 0px) + ${px}px)`;
const PAD_BASE = 146, PAD_RIM = 20;
const padVisible = () => SETTINGS.v.pad === "an" || SETTINGS.v.pad === "auto" && INPUT.mode === "touch";
const padHeight = () => padVisible() ? PAD_BASE * SETTINGS.v.padSize + PAD_RIM + 12 : 0;

/* Richtung aus der Daumenlage: gerade Richtungen haben 58°, schräge 32°. Die alte Richtung bleibt am
   Rand etwas länger gültig, damit die Figur nicht hin und her springt. */
function padDir(dx, dy, size, old = { x: 0, y: 0 }) {
  if (Math.hypot(dx, dy) < size * (old.x || old.y ? .07 : .1)) return { x: 0, y: 0 };
  const deg = Math.atan2(dy, dx) * 180 / Math.PI, off = a => Math.abs(((deg - a + 540) % 360) - 180);
  if (old.x || old.y) {
    const a = Math.atan2(old.y, old.x) * 180 / Math.PI;
    if (off(a) < (old.x && old.y ? 16 : 29) + 6) return old;
  }
  for (const [x, y] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) if (off(Math.atan2(y, x) * 180 / Math.PI) <= 29) return { x, y };
  return { x: dx < 0 ? -1 : 1, y: dy < 0 ? -1 : 1 };
}
/* Steuerkreuz: eine Fläche, der Daumen darf rutschen und die Richtung ohne Absetzen wechseln.
   Der unsichtbare Rand gehört dazu, so trifft man es auch ohne hinzusehen. */
function TouchPad({ tone = "land" }) {
  const set = useSettings(), E = React.createElement;
  useInputMode();
  const [dir, setDir] = useState({ x: 0, y: 0 });
  const [thumb, setThumb] = useState(null);
  const dirRef = useRef(dir), finger = useRef(null);
  const show = padVisible();
  useEffect(() => () => { INPUT.pad = { x: 0, y: 0 }; }, [show]);
  if (!show) return null;
  const t = HUD_TONES[tone], size = PAD_BASE * set.padSize, rim = PAD_RIM;
  const apply = d => { INPUT.pad = d; if (dirRef.current.x === d.x && dirRef.current.y === d.y) return; dirRef.current = d; setDir(d); };
  const read = e => {
    const r = e.currentTarget.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const len = Math.hypot(dx, dy), k = Math.min(1, size * .3 / (len || 1));
    setThumb({ x: dx * k, y: dy * k });
    apply(padDir(dx, dy, size, dirRef.current));
  };
  const stop = e => { if (finger.current !== e.pointerId) return; finger.current = null; setThumb(null); apply({ x: 0, y: 0 }); };
  const arm = (on, rot) => E("g", { transform: `rotate(${rot} 50 50)` },
    E("path", { d: "M35 38V13Q35 4 44 4H56Q65 4 65 13V38L50 50Z", fill: on ? "#ffd257" : "transparent" }),
    E("path", { d: "M50 11L58.500 23H41.500Z", fill: on ? "#8a4a0c" : t.col, stroke: on ? "#8a4a0c" : t.col, strokeWidth: 2.500, strokeLinejoin: "round" }));
  const cross = "M35 13Q35 4 44 4H56Q65 4 65 13V35H87Q96 35 96 44V56Q96 65 87 65H65V87Q65 96 56 96H44Q35 96 35 87V65H13Q4 65 4 56V44Q4 35 13 35H35Z";
  const paper = LOOK.on ? "#fffaec" : "#041624", edge = LOOK.on ? t.line : tone === "water" ? "#0e7490" : "#1e5a8a", active = dir.x || dir.y;
  return E("div", {
    role: "group",
    "aria-label": "Steuerkreuz",
    "data-pad": "",
    onPointerDown: e => { e.preventDefault(); if (finger.current !== null) return; finger.current = e.pointerId; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} read(e); },
    onPointerMove: e => { if (finger.current === e.pointerId) read(e); },
    onPointerUp: stop,
    onPointerCancel: stop,
    onLostPointerCapture: stop,
    onContextMenu: e => e.preventDefault(),
    style: { position: "absolute", bottom: safe("bottom", 0), [set.padSide]: safe(set.padSide, 0), width: size + rim * 2, height: size + rim * 2, padding: rim, touchAction: "none", userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none", zIndex: 5 }
  }, E("svg", { viewBox: "0 0 100 104", width: size, height: size * 1.04, "aria-hidden": true, style: { display: "block", overflow: "visible", opacity: active ? 1 : .86, pointerEvents: "none" } },
    E("circle", { cx: 50, cy: 50, r: 50, fill: LOOK.on ? "rgba(35,58,99,.2)" : "rgba(2,12,24,.45)" }),
    E("path", { d: cross, transform: "translate(0 4)", fill: edge, stroke: edge, strokeWidth: 3 }),
    E("g", { transform: active ? `translate(${dir.x * .8} ${1.600 + dir.y * .8})` : undefined },
      E("path", { d: cross, fill: paper, stroke: edge, strokeWidth: 3 }),
      arm(dir.y < 0, 0), arm(dir.x > 0, 90), arm(dir.y > 0, 180), arm(dir.x < 0, 270),
      E("circle", { cx: 50, cy: 50, r: 13, fill: "none", stroke: edge, strokeWidth: 1.500, opacity: .35 }),
      E("circle", { cx: 50 + (thumb ? thumb.x / size * 100 : 0), cy: 50 + (thumb ? thumb.y / size * 100 : 0), r: thumb ? 14 : 10, fill: thumb ? "#f28a35" : t.col, opacity: thumb ? .95 : .3, stroke: thumb ? edge : "none", strokeWidth: 2.500 }))));
}
function MenuButton({ onMenu, tone = "land" }) {
  const t = HUD_TONES[tone];
  return React.createElement("button", {
    onClick: onMenu,
    "data-menu": "",
    style: { position: "absolute", top: safe("top", 8), right: safe("right", 8), minHeight: 44, background: t.bg, border: "2px solid " + t.line, color: t.col,
      fontSize: F(11), fontFamily: "inherit", padding: "8px 12px", borderRadius: 13, zIndex: 5 }
  }, "📋 Menü");
}
/* Kasten oben links: Ort oder Name, Team, darunter Tageszeit und Wetter */
function HudBox({ title, titleCol, who, team, extra, sky, tone = "land" }) {
  const t = HUD_TONES[tone];
  const [, tick] = useState(0);
  useEffect(() => {
    if (!sky) return;
    const iv = setInterval(() => tick(n => n + 1), 30000);
    return () => clearInterval(iv);
  }, []);
  const box = { background: t.bg, border: "2px solid " + t.line, borderRadius: 13, padding: "6px 9px" };
  return React.createElement("div", {
    style: { position: "absolute", top: safe("top", 8), left: safe("left", 8), maxWidth: "calc(100% - 30px - 118px * var(--ts, 1))", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 5, pointerEvents: "none", zIndex: 4 }
  }, React.createElement("div", { style: { ...box, display: "flex", flexWrap: "wrap", gap: "4px 6px", alignItems: "center" } },
    who && LOOK.on && React.createElement(LookPerson, { who, size: 30, style: { margin: "-2px 0 -2px -4px" } }),
    title && React.createElement("span", { style: { color: titleCol || "#96590c", fontSize: F(11), lineHeight: 1.4, maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, title),
    React.createElement("span", { style: { display: "inline-flex", gap: 4, alignItems: "center" } }, team.map((m, i) => React.createElement("span", { key: i, style: { filter: `drop-shadow(0 2px 2px rgba(48,40,92,.22))`, opacity: m.hp > 0 ? 1 : .35 } },
      React.createElement(MonSprite, { monKey: m.key, size: 22 })))),
    extra && React.createElement("span", { style: { ...TXT(13), color: t.col } }, extra)),
    sky && React.createElement("div", { style: { ...box, padding: "3px 8px", ...TXT(12), color: "#1d2c4d" } }, skyLabel()));
}
/* Kurze Meldung in der Kartenmitte */
function MapMessage({ msg, tone = "land" }) {
  const t = HUD_TONES[tone];
  return msg ? React.createElement("div", {
    role: "status",
    style: { position: "absolute", top: "30%", left: 0, right: 0, display: "flex", justifyContent: "center", padding: "0 14px", pointerEvents: "none", zIndex: 6 }
  }, React.createElement("div", { style: { background: "#fffaec", border: "2px solid " + t.line, padding: "10px 16px", color: "#1d2c4d", fontSize: F(12), lineHeight: 1.7, borderRadius: 13, textAlign: "center", maxWidth: 520 } }, msg)) : null;
}
/* Kleine Legende gegenüber vom Steuerkreuz */
function MapHints({ lines, tone = "land", bottom = 10 }) {
  const side = useSettings().padSide === "right" ? "left" : "right";
  useInputMode();
  const t = HUD_TONES[tone];
  return React.createElement("div", {
    style: { position: "absolute", bottom: safe("bottom", bottom), [side]: safe(side, 10), ...TXT(12), color: t.col, background: "rgba(255,250,236,.85)", borderRadius: 13, padding: "4px 8px", textAlign: side, maxWidth: padVisible() ? `calc(100% - ${padHeight() + 20}px)` : "60%", pointerEvents: "none", zIndex: 4 }
  }, lines.map((l, i) => React.createElement("div", { key: i }, l)));
}
