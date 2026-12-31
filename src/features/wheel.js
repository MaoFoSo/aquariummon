/* GLÜCKSRAD (v44): 8 gleich große Felder, ein Gratis-Dreh pro Tag */
const WHEEL = [
  { perlen: 10, col: "#3a93a8" }, { item: "heiltrank", col: "#15803d" }, { perlen: 30, col: "#a16207" }, { item: "koederdose", col: "#7040b4" },
  { perlen: 20, col: "#0369a1" }, { item: "supertrank", col: "#be123c" }, { perlen: 50, col: "#b45309" }, { item: "profikoeder", col: "#4d7c0f" }
];
const wheelLabel = w => w.item ? ITEMS[w.item].ico : "💰" + w.perlen;
const wheelText = w => w.item ? ITEMS[w.item].ico + " " + ITEMS[w.item].name : "💰" + w.perlen + " Perlen";
const wheelFree = p => !!p && p.wheelDay !== todayStr();
function WheelCard({ player, onSpin }) {
  const E = React.createElement;
  const [rot, setRot] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [res, setRes] = useState(null);
  const free = wheelFree(player);
  const spin = () => {
    if (spinning || !free) return;
    const idx = Math.floor(Math.random() * WHEEL.length);
    const c = idx * 45 + 22.5;
    setRot(r => r - (r % 360) + 360 * 5 + (360 - c));
    setSpinning(true);
    setRes(null);
    AUDIO.sfx("reel");
    onSpin && onSpin(idx);
    setTimeout(() => { setSpinning(false); setRes(idx); }, 2700);
  };
  const R = 46;
  const seg = i => {
    const a0 = (i * 45 - 90) * Math.PI / 180, a1 = ((i + 1) * 45 - 90) * Math.PI / 180;
    return "M50,50 L" + (50 + R * Math.cos(a0)).toFixed(2) + "," + (50 + R * Math.sin(a0)).toFixed(2) + " A" + R + "," + R + " 0 0 1 " + (50 + R * Math.cos(a1)).toFixed(2) + "," + (50 + R * Math.sin(a1)).toFixed(2) + " Z";
  };
  return E("div", { style: { width: "100%", maxWidth: 600, padding: 8, background: "#eee4fb", border: "1px solid #5a4ab888", borderRadius: 12, display: "flex", alignItems: "center", gap: 10 } },
    E("div", { style: { position: "relative", width: 96, height: 96, flex: "0 0 96px" } },
      E("svg", { viewBox: "0 0 100 100", width: 96, height: 96, style: { transform: "rotate(" + rot + "deg)", transition: spinning ? "transform 2.6s cubic-bezier(.15,.7,.2,1)" : "none" } },
        WHEEL.map((w, i) => E("path", { key: i, d: seg(i), fill: w.col, stroke: "#e9dfc8", strokeWidth: 1 })),
        WHEEL.map((w, i) => { const a = (i * 45 + 22.5 - 90) * Math.PI / 180; return E("text", { key: "t" + i, x: 50 + 31 * Math.cos(a), y: 50 + 31 * Math.sin(a), fontSize: w.item ? 11 : 7, textAnchor: "middle", dominantBaseline: "middle", fill: "#1d2c4d", transform: "rotate(" + (i * 45 + 22.5) + " " + (50 + 31 * Math.cos(a)) + " " + (50 + 31 * Math.sin(a)) + ")" }, wheelLabel(w)); }),
        E("circle", { cx: 50, cy: 50, r: 7, fill: "#96590c", stroke: "#78350f", strokeWidth: 1.5 })),
      E("div", { style: { position: "absolute", top: -6, left: "50%", transform: "translateX(-50%)", width: 0, height: 0, borderLeft: "6px solid transparent", borderRight: "6px solid transparent", borderTop: "11px solid #96590c" } })),
    E("div", { style: { flex: 1 } },
      E("div", { style: { color: "#5a35a0", fontSize: F(11), marginBottom: 5 } }, "🎡 Glücksrad"),
      E("div", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), lineHeight: 1.8, marginBottom: 6 } },
        res !== null ? "Gewonnen: " + wheelText(WHEEL[res]) + "!" : spinning ? "Das Rad dreht sich …" : free ? "Einmal am Tag gratis drehen!" : "Heute schon gedreht – morgen wieder!"),
      E("button", { onClick: spin, disabled: spinning || !free, style: { ...G(free ? "#eee4fb" : "#efe6d2", free ? "#5a35a0" : "#66748f"), fontSize: F(10), padding: "6px 9px", opacity: spinning || !free ? .5 : 1 } }, "🎡 DREHEN")));
}
