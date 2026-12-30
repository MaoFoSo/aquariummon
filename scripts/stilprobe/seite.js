/* Seite der Stilprobe, wird von scripts/stilprobe.mjs statt des Spiels gestartet */
const PROBE = { stil: "buch", base: { MonArt: { ...MON_ART }, card: { ...lookCard }, btn: { ...LOOK_BTN }, LookMon, LookStand, LookBackdrop, drawLookPlayer, drawLookCity } };
const STILE = [["alt", "Bisher"], ["buch", "Bilderbuch"], ["anime", "Anime"], ["3d", "3D-Welt"], ["mix", "3D+Anime"], ["natur", "Naturverbunden"], ["duester", "Düster"], ["noir", "Noir"], ["comic", "Schwarzweiß-Comic"], ["foto", "Fotorealistisch"], ["pixel", "Pixel in 3D"], ["schwab", "Schwäbischer Bodensee"]];
function setProbeStyle(s) {
  const B = PROBE.base, an = s === "anime" || s === "mix", welt = s === "3d" || s === "mix" || !!ST3D[s];
  const N = ST3D[s] || null, U = ST_UI[s];
  if (PROBE.stil === s && PROBE.set) return;
  PROBE.set = true;
  PROBE.stil = s;
  D3S = N;
  LOOK.on = s !== "alt";
  LOOK.fx = an || U && U.fx ? AnimeFx : null;
  FXC.now = U && U.fx || FXC.anime;
  Object.assign(MON_ART, an ? ANIME_ART : ST_ART[s] ? ST_ART[s]() : B.MonArt);
  for (const k in lookCard) delete lookCard[k];
  Object.assign(lookCard, B.card, an ? ANIME_CARD : U && U.card);
  Object.assign(LOOK_BTN, an ? ANIME_BTN : U ? U.btn : B.btn);
  drawLookPlayer = an ? drawAnimePlayer : B.drawLookPlayer;
  drawLookCity = an ? (ctx, view, ...a) => { B.drawLookCity(ctx, view, ...a); animeGrade(ctx, view.W, view.H, a[3]); } : B.drawLookCity;
  LookBackdrop = N ? StBattle3D : welt ? Battle3D : an ? AnimeBackdrop : B.LookBackdrop;
  LookStand = s === "3d" || s === "foto" ? () => null : B.LookStand;
  LookMon = s === "pixel" ? StPixelMon : s !== "3d" && s !== "foto" ? B.LookMon : ({ monKey, size, flip }) => size >= 60 && size < 400
    ? React.createElement("div", { "data-l3": monKey, "data-l3s": size, "data-l3f": flip ? "1" : "0", style: { width: size, height: size * .8 } })
    : React.createElement("img", { src: d3Shot(monKey), alt: "", width: size, height: size * .8, style: { transform: flip ? "scaleX(-1)" : "none" } });
}
function StyleProbe() {
  const E = React.createElement, start = new URLSearchParams(location.search);
  const [tab, setTab] = useState(start.get("t") || "stadt");
  const [stil, setStil] = useState(STILE.some((x) => x[0] === start.get("s")) ? start.get("s") : "buch");
  const [hour, setHour] = useState(+(start.get("h") || 12));
  const [round, setRound] = useState(0);
  const [msg, setMsg] = useState("");
  LOOK.hour = hour;
  setProbeStyle(stil);
  const neu = stil !== "alt", an = stil === "anime" || stil === "mix", m3 = stil === "3d" || stil === "foto", welt = m3 || stil === "mix" || !!ST3D[stil];
  const say = (t) => { setMsg(t); clearTimeout(window.probeT); window.probeT = setTimeout(() => setMsg(""), 2200); };
  const team = ["karpfi", "hechtus", "eisvogi"].map((k) => mkMon(k, 3));
  const player = useRef({ name: "Probe", gender: "m", team, box: [], items: { heiltrank: 2, profikoeder: 1 }, landmarks: [], rods: 5, caught: [], baits: [] }).current;
  const enemies = useRef(null);
  if (!enemies.current || enemies.current.round !== round) enemies.current = { round, list: [mkMon(["hechtus", "eisvogi", "karpfi"][round % 3], 3)] };
  const css = (on) => ({ ...TXT(13), fontWeight: 600, minHeight: 38, padding: "4px 8px", borderRadius: 9, border: "1px solid " + (on ? "#7dd3fc" : "#33507a"), background: on ? "#1f5f9e" : "#0e213c", color: on ? "#fff" : "#b9cbe4" });
  const group = (label, val, set, opts) => E("div", { role: "group", "aria-label": label, style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 3 } }, opts.map(([v, l]) => E("button", { key: v, "aria-pressed": v === val, onClick: () => set(v), style: css(v === val) }, l)));
  const step = (d) => setStil(STILE[(STILE.findIndex((x) => x[0] === stil) + d + STILE.length) % STILE.length][0]);
  const key = [tab, stil, round, welt ? hour : ""].join();
  const city = () => E(welt ? City3D : CityInterior, { anime: an, key, city: CITIES.find((c) => c.id === "konstanz"), player, beaten: false, onArena: () => { setTab("kampf"); }, onCenter() {}, onFish: () => { say("Angeln gehört nicht zur Probe"); setRound(round + 1); },
    onExit: () => setRound(round + 1), onMenu: () => say("Das Menü gehört nicht zur Probe"), onSeestern: () => { say("Prof. Seestern ist gerade nicht da"); setRound(round + 1); }, onLandmark() {}, onTree() {} });
  const fight = () => E(BattleScreen, { key, data: { enemies: enemies.current.list, isTrainer: false }, player, onWin: () => setRound(round + 1), onLose: () => setRound(round + 1), onUseItem() {}, onFast() {} });
  const mons = () => E("div", { style: { height: "100%", overflowY: "auto", padding: 16, background: ST_UI[stil] ? ST_UI[stil].bg : an ? "repeating-conic-gradient(from 0deg at 50% 40%,#1f8bff 0 6deg,#3ac6ff 6deg 12deg)" : neu ? "linear-gradient(#bfe8f5,#5fb4d8 60%,#3a86bd)" : "#0b2136" } }, E("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 16, maxWidth: 1050, margin: "0 auto" } },
    ["karpfi", "hechtus", "eisvogi"].map((k) => E("div", { key: k, style: neu ? { ...lookCard, textAlign: "center", paddingTop: 18 } : { background: "#041624", border: "1px solid #1e5a8a", borderRadius: 6, padding: 18, textAlign: "center", color: "#e0f2fe" } },
      E("div", { style: { height: 200, display: "flex", alignItems: "center", justifyContent: "center" } }, m3 ? E(Mon3DView, { key: "v" + stil + k, monKey: k, size: 250 }) : E(MonSprite, { monKey: k, size: an ? 190 : 220, idle: true })),
      E("div", { style: { ...TXT(20), fontWeight: 700, marginTop: 10 } }, MONS[k].name),
      E("div", { style: { ...TXT(14), opacity: .75 } }, MONS[k].type),
      E("div", { style: { display: "flex", gap: 14, justifyContent: "center", alignItems: "end", marginTop: 12 } }, (m3 ? [54, 36, 22] : [64, 36, 22]).map((s) => E(MonSprite, { key: s, monKey: k, size: s, idle: true })))))));
  return E("div", { style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#081628" } },
    E("style", null, "@font-face{font-family:'Press Start 2P';src:url(vendor/fonts/press-start-2p-latin-400-normal.woff2) format('woff2')}*{box-sizing:border-box;margin:0;padding:0}button{cursor:pointer}@keyframes monIdle{from{transform:translateY(0)}to{transform:translateY(-5px)}}.amon-moves{grid-template-columns:repeat(2,minmax(0,1fr))}@media (max-height:600px){.amon-type{display:none}}@media (max-height:480px) and (min-width:561px){.amon-moves{grid-template-columns:repeat(4,minmax(0,1fr))}}" + LOOK_CSS + ANIME_CSS + ST_CSS),
    E("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px 14px", justifyContent: "center", padding: "6px 8px" } },
      group("Ansicht", tab, setTab, [["stadt", "Stadt"], ["kampf", "Kampf"], ["mons", "Aquariummon"]]),
      E("div", { role: "group", "aria-label": "Stil", style: { display: "flex", gap: 3 } },
        E("button", { "aria-label": "Voriger Stil", onClick: () => step(-1), style: css(false) }, "◀"),
        E("select", { "aria-label": "Stil", value: stil, onChange: (e) => setStil(e.target.value), style: { ...css(true), fontSize: 16, width: 262, maxWidth: "62vw", textAlign: "center" } }, STILE.map(([v, l], i) => E("option", { key: v, value: v }, `${i + 1}. ${l}`))),
        E("button", { "aria-label": "Nächster Stil", onClick: () => step(1), style: css(false) }, "▶")),
      tab !== "mons" && group("Tageszeit", hour, setHour, [[12, "Tag"], [18, "Abend"], [23, "Nacht"]])),
    E("div", { className: (an ? "pb-anime" : "pb-" + stil) + (tab === "stadt" ? " pb-stadt" : ""), style: { flex: 1, minHeight: 0, position: "relative", fontFamily: "'Press Start 2P',monospace", lineHeight: 1.4 } }, tab === "stadt" ? city() : tab === "kampf" ? fight() : mons(),
      msg && E("div", { role: "status", style: { ...TXT(15), position: "absolute", left: "50%", top: 60, transform: "translateX(-50%)", background: "#fffdf5", color: "#1d2c4d", border: "2px solid #233a63", borderRadius: 12, padding: "8px 14px", zIndex: 9 } }, msg)));
}
SETTINGS.load();
INPUT.init();
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(StyleProbe));
