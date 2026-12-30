/* Seite der Stilprobe, wird von scripts/stilprobe.mjs statt des Spiels gestartet */
const PROBE = { stil: "buch", base: { MonArt: { ...MON_ART }, card: { ...lookCard }, btn: { ...LOOK_BTN }, LookMon, LookStand, LookBackdrop, drawLookPlayer, drawLookCity } };
const STILE = [["alt", "Bisher"], ["buch", "Bilderbuch"], ["anime", "Anime"], ["natur", "Naturverbunden"], ["duester", "Düster"], ["noir", "Noir"], ["comic", "Schwarzweiß-Comic"], ["foto", "Fotorealistisch"], ["pixel", "Pixel"], ["schwab", "Schwäbischer Bodensee"]];
const WELTEN = [["2d", "2D"], ["3d", "3D"]], FIGUREN = [["buch", "Bilderbuch"], ["anime", "Anime"], ["3d", "3D"]];
/* Stil, Welt (2D/3D) und Figuren sind frei kombinierbar */
function setProbeStyle(s, dim, mon) {
  if (PROBE.now === s + dim + mon) return;
  const B = PROBE.base, N = ST3D[s] || null, U = ST_UI[s], an = s === "anime", welt = dim === "3d", art = mon === "anime" ? ANIME_ART : B.MonArt;
  Object.assign(PROBE, { now: s + dim + mon, stil: s, dim, mon });
  D3S = N;
  LOOK.on = s !== "alt";
  LOOK.fx = an || U && U.fx ? AnimeFx : null;
  FXC.now = U && U.fx || FXC.anime;
  Object.assign(MON_ART, ST_ART[s] ? ST_ART[s](art) : art);
  for (const k in lookCard) delete lookCard[k];
  Object.assign(lookCard, B.card, an ? ANIME_CARD : U && U.card);
  Object.assign(LOOK_BTN, an ? ANIME_BTN : U ? U.btn : B.btn);
  drawLookPlayer = an ? drawAnimePlayer : N ? flPlayer : B.drawLookPlayer;
  drawLookCity = an ? (ctx, view, ...a) => { B.drawLookCity(ctx, view, ...a); animeGrade(ctx, view.W, view.H, a[3]); } : N ? flCity : B.drawLookCity;
  // Fotorealistisch gibt es nicht gemalt: 2D ist dort dieselbe Welt mit festem Blick
  LookBackdrop = welt || s === "foto" ? (N ? StBattle3D : Battle3D) : an ? AnimeBackdrop : N ? FlBackdrop : B.LookBackdrop;
  LookStand = mon === "3d" && welt ? () => null : B.LookStand;
  LookMon = mon === "3d" ? St3DMon : s === "pixel" ? StPixelMon : B.LookMon;
  flSet();
}
function StyleProbe() {
  const E = React.createElement, start = new URLSearchParams(location.search);
  const [tab, setTab] = useState(start.get("t") || "stadt");
  const [stil, setStil] = useState(STILE.some((x) => x[0] === start.get("s")) ? start.get("s") : "buch");
  const pick = (k, l, d) => l.some((x) => x[0] === start.get(k)) ? start.get(k) : d;
  const [dim, setDim] = useState(pick("w", WELTEN, "2d"));
  const [mon, setMon] = useState(pick("f", FIGUREN, "buch"));
  const [hour, setHour] = useState(+(start.get("h") || 12));
  const [round, setRound] = useState(0);
  const [msg, setMsg] = useState("");
  LOOK.hour = hour;
  setProbeStyle(stil, dim, mon);
  const neu = stil !== "alt", an = stil === "anime", m3 = neu && mon === "3d", welt = neu && (dim === "3d" || stil === "foto");
  const say = (t) => { setMsg(t); clearTimeout(window.probeT); window.probeT = setTimeout(() => setMsg(""), 2200); };
  const team = ["karpfi", "hechtus", "eisvogi"].map((k) => mkMon(k, 3));
  const player = useRef({ name: "Probe", gender: "m", team, box: [], items: { heiltrank: 2, profikoeder: 1 }, landmarks: [], rods: 5, caught: [], baits: [] }).current;
  const enemies = useRef(null);
  if (!enemies.current || enemies.current.round !== round) enemies.current = { round, list: [mkMon(["hechtus", "eisvogi", "karpfi"][round % 3], 3)] };
  const css = (on) => ({ ...TXT(13), fontWeight: 600, minHeight: 38, padding: "4px 8px", borderRadius: 9, border: "1px solid " + (on ? "#7dd3fc" : "#33507a"), background: on ? "#1f5f9e" : "#0e213c", color: on ? "#fff" : "#b9cbe4" });
  const group = (label, val, set, opts) => E("div", { role: "group", "aria-label": label, style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 3 } }, opts.map(([v, l]) => E("button", { key: v, "aria-pressed": v === val, onClick: () => set(v), style: css(v === val) }, l)));
  const step = (d) => setStil(STILE[(STILE.findIndex((x) => x[0] === stil) + d + STILE.length) % STILE.length][0]);
  const key = [tab, stil, dim, mon, round, welt ? hour : ""].join();
  const city = () => E(welt ? City3D : CityInterior, { anime: an, oben: dim === "2d", key, city: CITIES.find((c) => c.id === "konstanz"), player, beaten: false, onArena: () => { setTab("kampf"); }, onCenter() {}, onFish: () => { say("Angeln gehört nicht zur Probe"); setRound(round + 1); },
    onExit: () => setRound(round + 1), onMenu: () => say("Das Menü gehört nicht zur Probe"), onSeestern: () => { say("Prof. Seestern ist gerade nicht da"); setRound(round + 1); }, onLandmark() {}, onTree() {} });
  const fight = () => E(BattleScreen, { key, data: { enemies: enemies.current.list, isTrainer: false }, player, onWin: () => setRound(round + 1), onLose: () => setRound(round + 1), onUseItem() {}, onFast() {} });
  const mons = () => E("div", { style: { height: "100%", overflowY: "auto", padding: 16, background: ST_UI[stil] ? ST_UI[stil].bg : an ? "repeating-conic-gradient(from 0deg at 50% 40%,#1f8bff 0 6deg,#3ac6ff 6deg 12deg)" : neu ? "linear-gradient(#bfe8f5,#5fb4d8 60%,#3a86bd)" : "#0b2136" } }, E("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 16, maxWidth: 1050, margin: "0 auto" } },
    ["karpfi", "hechtus", "eisvogi"].map((k) => E("div", { key: k, style: neu ? { ...lookCard, textAlign: "center", paddingTop: 18 } : { background: "#041624", border: "1px solid #1e5a8a", borderRadius: 6, padding: 18, textAlign: "center", color: "#e0f2fe" } },
      E("div", { style: { height: 200, display: "flex", alignItems: "center", justifyContent: "center" } }, m3 ? E(Mon3DView, { key: "v" + stil + dim + k, monKey: k, size: 250 }) : E(MonSprite, { monKey: k, size: mon === "anime" ? 190 : 220, idle: true })),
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
      E("div", { style: { display: "flex", gap: 3 } }, E("div", { role: "group", "aria-label": "Welt", style: { display: "flex", gap: 3, opacity: neu ? 1 : .45 } }, WELTEN.map(([v, l]) => E("button", { key: v, disabled: !neu, "aria-pressed": v === dim, onClick: () => setDim(v), style: css(v === dim) }, l))),
        E("select", { "aria-label": "Figuren", value: mon, disabled: !neu, onChange: (e) => setMon(e.target.value), style: { ...css(true), fontSize: 16, opacity: neu ? 1 : .45 } }, FIGUREN.map(([v, l]) => E("option", { key: v, value: v }, "🐟 " + l))),
        E("select", { "aria-label": "Tageszeit", value: hour, onChange: (e) => setHour(+e.target.value), style: { ...css(true), fontSize: 16 } }, [[12, "☀️ Tag"], [18, "🌇 Abend"], [23, "🌙 Nacht"]].map(([v, l]) => E("option", { key: v, value: v }, l))))),
    E("div", { className: (an ? "pb-anime" : "pb-" + stil) + (tab === "stadt" ? " pb-stadt" : ""), style: { flex: 1, minHeight: 0, position: "relative", fontFamily: "'Press Start 2P',monospace", lineHeight: 1.4 } }, tab === "stadt" ? E(React.Fragment, null, city(), !welt && E("div", { style: { position: "absolute", inset: 0, pointerEvents: "none" } }, E(StOver))) : tab === "kampf" ? fight() : mons(),
      msg && E("div", { role: "status", style: { ...TXT(15), position: "absolute", left: "50%", top: 60, transform: "translateX(-50%)", background: "#fffdf5", color: "#1d2c4d", border: "2px solid #233a63", borderRadius: 12, padding: "8px 14px", zIndex: 9 } }, msg)));
}
SETTINGS.load();
INPUT.init();
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(StyleProbe));
