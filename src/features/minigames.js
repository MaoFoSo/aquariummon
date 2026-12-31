/* STEINE FLITSCHEN (v36): Timing-Minispiel, 3 belohnte Würfe pro Tag */
const SKIP_DAILY = 3, SKIP_PERLEN = 3, SKIP_MAX = 12;
function skipCount(pos, rnd) {
  const acc = Math.max(0, 1 - Math.abs(pos - 0.5) / 0.5);
  const r = rnd === undefined ? Math.random() : rnd;
  return Math.max(0, Math.min(SKIP_MAX, Math.round(Math.pow(acc, 1.6) * SKIP_MAX + (r - 0.5) * 2)));
}
const skipLeft = p => SKIP_DAILY - (p.skipDay === todayStr() ? (p.skipThrows || 0) : 0);
/* MUSCHELSUCHE (v48): 9 Sandhügel pro Tag, 3 Grabungen; Belegung hängt nur vom Datum ab */
const SHELL_DIGS = 3;
const SHELL_PRIZE = { muschel: { ico: "🐚", perlen: 5, txt: "eine Muschel (+5 Perlen)" }, perle: { ico: "⚪", perlen: 20, txt: "eine Seeperle (+20 Perlen)" }, trank: { ico: "🧪", item: "heiltrank", txt: "einen Heiltrank" }, leer: { ico: "🪨", txt: "nur einen Kiesel" } };
function shellField(dateStr) {
  let h = 11;
  const str = "muschel:" + String(dateStr || todayStr());
  for (let i = 0; i < str.length; i++) h = (h * 41 + str.charCodeAt(i)) >>> 0;
  const rnd = () => { h = (Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9) >>> 0; return h / 4294967296; };
  const a = ["perle", "trank", "muschel", "muschel", "muschel", "leer", "leer", "leer", "leer"];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const shellPicks = p => p && p.shellDay === todayStr() ? (p.shellPicks || []) : [];
function ShellGame({ player, onDig }) {
  const E = React.createElement;
  const field = shellField(todayStr());
  const picks = shellPicks(player);
  const left = SHELL_DIGS - picks.length;
  const last = picks.length ? SHELL_PRIZE[field[picks[picks.length - 1]]] : null;
  return E("div", { style: { width: "100%", maxWidth: 360, padding: 8, marginBottom: 8, background: "#fff0c4", border: "1px solid #96590c66", borderRadius: 12 } },
    E("div", { style: { color: "#96590c", fontSize: F(11), marginBottom: 4 } }, "🐚 Muschelsuche am Ufer"),
    E("div", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), lineHeight: 1.8, marginBottom: 6 } },
      left > 0 ? "Grab " + left + "× in den Sand – irgendwo steckt eine Seeperle!" : "Für heute ist alles umgegraben. Morgen spült der See Neues an.",
      last ? " Zuletzt: " + last.txt + "." : ""),
    E("div", { style: { display: "grid", gridTemplateColumns: "repeat(9, 1fr)", gap: 4 } },
      field.map((f, i) => {
        const open = picks.includes(i);
        const can = !open && left > 0;
        return E("button", { key: i, disabled: !can, onClick: () => can && onDig && onDig(i), title: open ? SHELL_PRIZE[f].txt : "Sandhügel", style: { height: 30, padding: 0, background: open ? "#fff0c4" : "#fff0c4", border: "1px solid " + (open ? "#8b7d6a" : "#96590c"), borderRadius: 11, fontSize: 15, cursor: can ? "pointer" : "default", opacity: !open && !can ? .45 : 1 } }, open ? SHELL_PRIZE[f].ico : "🟫");
      })),
    E("div", { style: { color: "#56647f", fontFamily: TXT_FONT, fontSize: FT(13), marginTop: 5 } }, "Gefunden insgesamt: ", player.shellTotal || 0, " Muscheln & Perlen"));
}
function SkipGame({ player, onThrow }) {
  const E = React.createElement;
  const [pos, setPos] = useState(0);
  const [res, setRes] = useState(null);
  const posRef = useRef(0);
  useEffect(() => {
    if (res !== null) return;
    let raf, t0 = performance.now();
    const loop = t => {
      const x = ((t - t0) / 1100) % 2;
      posRef.current = x < 1 ? x : 2 - x;
      setPos(posRef.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [res]);
  const left = Math.max(0, skipLeft(player));
  const doThrow = () => {
    if (res !== null) { setRes(null); return; }
    const n = skipCount(posRef.current);
    setRes(n);
    onThrow && onThrow(n);
  };
  const txt = { fontFamily: TXT_FONT, fontSize: FT(13), lineHeight: 1.8 };
  return E("div", { style: { padding: 8, marginBottom: 8, background: "#e2f1fa", border: "1px solid #5a6a8c66", borderRadius: 12 } },
    E("div", { style: { color: "#3f4d6b", fontSize: F(11), marginBottom: 5 } }, "🪨 Steine flitschen", " · Bester Wurf: ", player.skipBest || 0, " Sprünge"),
    E("div", { style: { position: "relative", height: 12, background: "#d6eefb", borderRadius: 10, overflow: "hidden", marginBottom: 6 } },
      E("div", { style: { position: "absolute", left: "38%", width: "24%", top: 0, bottom: 0, background: "#16a34a66" } }),
      E("div", { style: { position: "absolute", left: "47%", width: "6%", top: 0, bottom: 0, background: "#2c7a45aa" } }),
      E("div", { style: { position: "absolute", left: `calc(${(res === null ? pos : posRef.current) * 100}% - 2px)`, width: 4, top: 0, bottom: 0, background: "#96590c" } })),
    res !== null && E("div", { style: { color: "#1f6f95", fontSize: F(13), letterSpacing: 2, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden" } }, "🪨", "〰".repeat(res) || "💦", res ? "" : " plumps"),
    E("button", { onClick: doThrow, style: { ...G("#f6edd8", "#3f4d6b"), fontSize: F(10), padding: "6px 10px" } }, res === null ? "🪨 WERFEN!" : "↺ Neuer Stein"),
    E("div", { style: { color: "#5a6a8c", ...txt, marginTop: 5 } },
      res !== null ? (res === 0 ? "Plumps – versunken! " : res + (res === 1 ? " Sprung! " : " Sprünge! ")) : "",
      left > 0 ? "Belohnte Würfe heute: " + left + " (je Sprung 💰" + SKIP_PERLEN + ")" : "Für heute gibt es keine Perlen mehr – üben geht immer!",
      E("br", null), "Tipp: Wirf, wenn der Stein in der grünen Mitte ist."));
}
