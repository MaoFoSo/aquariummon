
/* ═══════════════════════════════════════════════════ BEDIENELEMENTE AUF KARTEN ═══ */
const HUD_TONES = {
  land: { bg: "rgba(255,250,236,.88)", line: "#233a63", col: "#1f6f95" },
  water: { bg: "rgba(255,250,236,.88)", line: "#3a93a8", col: "#187a8c" }
};
const safe = (side, px) => `calc(env(safe-area-inset-${side}, 0px) + ${px}px)`;
const PAD_BASE = 138;
const padVisible = () => SETTINGS.v.pad === "an" || SETTINGS.v.pad === "auto" && INPUT.mode === "touch";
const padHeight = () => padVisible() ? PAD_BASE * SETTINGS.v.padSize + 24 : 0;

/* Steuerkreuz: eine Fläche, der Daumen kann ohne Absetzen die Richtung wechseln */
function TouchPad({ tone = "land" }) {
  const set = useSettings();
  useInputMode();
  const [dir, setDir] = useState({ x: 0, y: 0 });
  const show = padVisible();
  useEffect(() => () => { INPUT.pad = { x: 0, y: 0 }; }, [show]);
  if (!show) return null;
  const t = HUD_TONES[tone], size = PAD_BASE * set.padSize;
  const apply = d => { INPUT.pad = d; setDir(o => o.x === d.x && o.y === d.y ? o : d); };
  const read = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    if (Math.hypot(dx, dy) < size * .1) return { x: 0, y: 0 };
    const a = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
    return { x: Math.round(Math.cos(a)), y: Math.round(Math.sin(a)) };
  };
  const stop = () => apply({ x: 0, y: 0 });
  const arrow = (lbl, on, pos) => React.createElement("span", {
    style: { position: "absolute", ...pos, width: size / 3, height: size / 3, display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * .15, color: on ? "#a5660c" : t.col, background: on ? "rgba(253,224,71,.16)" : "transparent", borderRadius: 10 }
  }, lbl);
  const mid = size / 3;
  return React.createElement("div", {
    role: "group",
    "aria-label": "Steuerkreuz",
    "data-pad": "",
    onPointerDown: e => { e.preventDefault(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} apply(read(e)); },
    onPointerMove: e => { if (e.pressure > 0 || e.buttons) apply(read(e)); },
    onPointerUp: stop,
    onPointerCancel: stop,
    onLostPointerCapture: stop,
    onContextMenu: e => e.preventDefault(),
    style: { position: "absolute", bottom: safe("bottom", 14), [set.padSide]: safe(set.padSide, 14), width: size, height: size, borderRadius: "50%",
      background: t.bg, border: "2px solid " + t.line, touchAction: "none", userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none", zIndex: 5 }
  }, arrow("▲", dir.y < 0, { top: 2, left: mid }), arrow("▼", dir.y > 0, { bottom: 2, left: mid }),
    arrow("◀", dir.x < 0, { left: 2, top: mid }), arrow("▶", dir.x > 0, { right: 2, top: mid }));
}
function MenuButton({ onMenu, tone = "land" }) {
  const t = HUD_TONES[tone];
  return React.createElement("button", {
    onClick: onMenu,
    "data-menu": "",
    style: { position: "absolute", top: safe("top", 8), right: safe("right", 8), minHeight: 44, background: t.bg, border: "1px solid " + t.line, color: t.col,
      fontSize: F(11), fontFamily: "inherit", padding: "8px 12px", borderRadius: 13, zIndex: 5 }
  }, "📋 MENÜ");
}
/* Kasten oben links: Ort oder Name, Team, darunter Tageszeit und Wetter */
function HudBox({ title, titleCol, team, extra, sky, tone = "land" }) {
  const t = HUD_TONES[tone];
  const [, tick] = useState(0);
  useEffect(() => {
    if (!sky) return;
    const iv = setInterval(() => tick(n => n + 1), 30000);
    return () => clearInterval(iv);
  }, []);
  const box = { background: t.bg, border: "1px solid " + t.line, borderRadius: 13, padding: "6px 9px" };
  return React.createElement("div", {
    style: { position: "absolute", top: safe("top", 8), left: safe("left", 8), maxWidth: "calc(100% - 30px - 118px * var(--ts, 1))", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 5, pointerEvents: "none", zIndex: 4 }
  }, React.createElement("div", { style: { ...box, display: "flex", flexWrap: "wrap", gap: "4px 6px", alignItems: "center" } },
    title && React.createElement("span", { style: { color: titleCol || "#96590c", fontSize: F(11), lineHeight: 1.4, maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, title),
    React.createElement("span", { style: { display: "inline-flex", gap: 4 } }, team.map((m, i) => React.createElement("span", { key: i, style: { filter: `drop-shadow(0 2px 2px rgba(48,40,92,.22))`, opacity: m.hp > 0 ? 1 : .35 } },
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
  }, React.createElement("div", { style: { background: t.bg.replace(".85", ".94"), border: "1px solid " + t.line, padding: "10px 16px", color: "#1d2c4d", fontSize: F(12), lineHeight: 1.7, borderRadius: 13, textAlign: "center", maxWidth: 520 } }, msg)) : null;
}
/* Kleine Legende gegenüber vom Steuerkreuz */
function MapHints({ lines, tone = "land", bottom = 10 }) {
  const side = useSettings().padSide === "right" ? "left" : "right";
  useInputMode();
  const t = HUD_TONES[tone];
  return React.createElement("div", {
    style: { position: "absolute", bottom: safe("bottom", bottom), [side]: safe(side, 10), ...TXT(12), color: t.col, background: "rgba(255,250,236,.73)", borderRadius: 13, padding: "4px 8px", textAlign: side, maxWidth: padVisible() ? `calc(100% - ${padHeight() + 20}px)` : "60%", pointerEvents: "none", zIndex: 4 }
  }, lines.map((l, i) => React.createElement("div", { key: i }, l)));
}
