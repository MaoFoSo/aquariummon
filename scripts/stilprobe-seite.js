/* Seite der Stilprobe, wird von scripts/stilprobe.mjs statt des Spiels gestartet */
function StyleProbe() {
  const E = React.createElement, start = new URLSearchParams(location.search);
  const [tab, setTab] = useState(start.get("t") || "stadt");
  const [neu, setNeu] = useState(start.get("s") !== "alt");
  const [hour, setHour] = useState(+(start.get("h") || 12));
  const [round, setRound] = useState(0);
  const [msg, setMsg] = useState("");
  LOOK.on = neu;
  LOOK.hour = hour;
  const say = (t) => { setMsg(t); clearTimeout(window.probeT); window.probeT = setTimeout(() => setMsg(""), 2200); };
  const team = ["karpfi", "hechtus", "eisvogi"].map((k) => mkMon(k, 3));
  const player = useRef({ name: "Probe", gender: "m", team, box: [], items: { heiltrank: 2, profikoeder: 1 }, landmarks: [], rods: 5, caught: [], baits: [] }).current;
  const enemies = useRef(null);
  if (!enemies.current || enemies.current.round !== round) enemies.current = { round, list: [mkMon(["hechtus", "eisvogi", "karpfi"][round % 3], 3)] };
  const css = (on) => ({ ...TXT(14), fontWeight: 600, minHeight: 38, padding: "4px 11px", borderRadius: 9, border: "1px solid " + (on ? "#7dd3fc" : "#33507a"), background: on ? "#1f5f9e" : "#0e213c", color: on ? "#fff" : "#b9cbe4" });
  const group = (label, val, set, opts) => E("div", { role: "group", "aria-label": label, style: { display: "flex", gap: 4 } }, opts.map(([v, l]) => E("button", { key: v, "aria-pressed": v === val, onClick: () => set(v), style: css(v === val) }, l)));
  const key = [tab, neu, round].join();
  const city = () => E(CityInterior, { key, city: CITIES.find((c) => c.id === "konstanz"), player, beaten: false, onArena: () => { setTab("kampf"); }, onCenter() {}, onFish: () => { say("Angeln gehört nicht zur Probe"); setRound(round + 1); },
    onExit: () => setRound(round + 1), onMenu: () => say("Das Menü gehört nicht zur Probe"), onSeestern: () => { say("Prof. Seestern ist gerade nicht da"); setRound(round + 1); }, onLandmark() {}, onTree() {} });
  const fight = () => E(BattleScreen, { key, data: { enemies: enemies.current.list, isTrainer: false }, player, onWin: () => setRound(round + 1), onLose: () => setRound(round + 1), onUseItem() {}, onFast() {} });
  const mons = () => E("div", { style: { height: "100%", overflowY: "auto", padding: 16, background: neu ? "linear-gradient(#bfe8f5,#5fb4d8 60%,#3a86bd)" : "#0b2136" } }, E("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 16, maxWidth: 1050, margin: "0 auto" } },
    ["karpfi", "hechtus", "eisvogi"].map((k) => E("div", { key: k, style: neu ? { ...lookCard, textAlign: "center", paddingTop: 18 } : { background: "#041624", border: "1px solid #1e5a8a", borderRadius: 6, padding: 18, textAlign: "center", color: "#e0f2fe" } },
      E("div", { style: { height: 200, display: "flex", alignItems: "center", justifyContent: "center" } }, E(MonSprite, { monKey: k, size: 220, idle: true })),
      E("div", { style: { ...TXT(20), fontWeight: 700, marginTop: 10 } }, MONS[k].name),
      E("div", { style: { ...TXT(14), opacity: .75 } }, MONS[k].type),
      E("div", { style: { display: "flex", gap: 14, justifyContent: "center", alignItems: "end", marginTop: 12 } }, [64, 36, 22].map((s) => E(MonSprite, { key: s, monKey: k, size: s, idle: true })))))));
  return E("div", { style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#081628" } },
    E("style", null, "@font-face{font-family:'Press Start 2P';src:url(vendor/fonts/press-start-2p-latin-400-normal.woff2) format('woff2')}*{box-sizing:border-box;margin:0;padding:0}button{cursor:pointer}@keyframes monIdle{from{transform:translateY(0)}to{transform:translateY(-5px)}}.amon-moves{grid-template-columns:repeat(2,minmax(0,1fr))}@media (max-height:600px){.amon-type{display:none}}@media (max-height:480px) and (min-width:561px){.amon-moves{grid-template-columns:repeat(4,minmax(0,1fr))}}" + LOOK_CSS),
    E("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px 14px", justifyContent: "center", padding: "6px 8px" } },
      group("Ansicht", tab, setTab, [["stadt", "Stadt"], ["kampf", "Kampf"], ["mons", "Aquariummon"]]),
      group("Stil", neu, setNeu, [[false, "Bisher"], [true, "Neu"]]),
      tab !== "mons" && group("Tageszeit", hour, setHour, [[12, "Tag"], [18, "Abend"], [23, "Nacht"]])),
    E("div", { style: { flex: 1, minHeight: 0, position: "relative", fontFamily: "'Press Start 2P',monospace", lineHeight: 1.4 } }, tab === "stadt" ? city() : tab === "kampf" ? fight() : mons(),
      msg && E("div", { role: "status", style: { ...TXT(15), position: "absolute", left: "50%", top: 60, transform: "translateX(-50%)", background: "#fffdf5", color: "#1d2c4d", border: "2px solid #233a63", borderRadius: 12, padding: "8px 14px", zIndex: 9 } }, msg)));
}
SETTINGS.load();
INPUT.init();
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(StyleProbe));
