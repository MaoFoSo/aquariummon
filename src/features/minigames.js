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
  return E("div", { style: { width: "100%", maxWidth: 360, padding: 8, marginBottom: 8, background: "#1a1408", border: "1px solid #d9a85a66", borderRadius: 5 } },
    E("div", { style: { color: "#fcd34d", fontSize: "clamp(5px,.95vw,8px)", marginBottom: 4 } }, "🐚 Muschelsuche am Ufer"),
    E("div", { style: { color: "#94a3b8", fontSize: "clamp(3.5px,.65vw,6px)", lineHeight: 1.8, marginBottom: 6 } },
      left > 0 ? "Grab " + left + "× in den Sand – irgendwo steckt eine Seeperle!" : "Für heute ist alles umgegraben. Morgen spült der See Neues an.",
      last ? " Zuletzt: " + last.txt + "." : ""),
    E("div", { style: { display: "grid", gridTemplateColumns: "repeat(9, 1fr)", gap: 4 } },
      field.map((f, i) => {
        const open = picks.includes(i);
        const can = !open && left > 0;
        return E("button", { key: i, disabled: !can, onClick: () => can && onDig && onDig(i), title: open ? SHELL_PRIZE[f].txt : "Sandhügel", style: { height: 30, padding: 0, background: open ? "#2a2010" : "#3b2f14", border: "1px solid " + (open ? "#78716c" : "#d9a85a"), borderRadius: 4, fontSize: 15, cursor: can ? "pointer" : "default", opacity: !open && !can ? .45 : 1 } }, open ? SHELL_PRIZE[f].ico : "🟫");
      })),
    E("div", { style: { color: "#64748b", fontSize: "clamp(3.5px,.6vw,6px)", marginTop: 5 } }, "Gefunden insgesamt: ", player.shellTotal || 0, " Muscheln & Perlen"));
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
  const txt = { fontSize: "clamp(3.5px,.6vw,6px)", lineHeight: 1.8 };
  return E("div", { style: { padding: 8, marginBottom: 8, background: "#0a1a2a", border: "1px solid #94a3b866", borderRadius: 5 } },
    E("div", { style: { color: "#cbd5e1", fontSize: "clamp(5px,.9vw,8px)", marginBottom: 5 } }, "🪨 Steine flitschen", " · Bester Wurf: ", player.skipBest || 0, " Sprünge"),
    E("div", { style: { position: "relative", height: 12, background: "#0e2a4a", borderRadius: 3, overflow: "hidden", marginBottom: 6 } },
      E("div", { style: { position: "absolute", left: "38%", width: "24%", top: 0, bottom: 0, background: "#16a34a66" } }),
      E("div", { style: { position: "absolute", left: "47%", width: "6%", top: 0, bottom: 0, background: "#4ade80aa" } }),
      E("div", { style: { position: "absolute", left: `calc(${(res === null ? pos : posRef.current) * 100}% - 2px)`, width: 4, top: 0, bottom: 0, background: "#fbbf24" } })),
    res !== null && E("div", { style: { color: "#7dd3fc", fontSize: "clamp(6px,1.1vw,10px)", letterSpacing: 2, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden" } }, "🪨", "〰".repeat(res) || "💦", res ? "" : " plumps"),
    E("button", { onClick: doThrow, style: { ...G("#020c18", "#cbd5e1"), fontSize: "clamp(4px,.8vw,7px)", padding: "6px 10px" } }, res === null ? "🪨 WERFEN!" : "↺ Neuer Stein"),
    E("div", { style: { color: "#94a3b8", ...txt, marginTop: 5 } },
      res !== null ? (res === 0 ? "Plumps – versunken! " : res + (res === 1 ? " Sprung! " : " Sprünge! ")) : "",
      left > 0 ? "Belohnte Würfe heute: " + left + " (je Sprung 💰" + SKIP_PERLEN + ")" : "Für heute gibt es keine Perlen mehr – üben geht immer!",
      E("br", null), "Tipp: Wirf, wenn der Stein in der grünen Mitte ist."));
}
