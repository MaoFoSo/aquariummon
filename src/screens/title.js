
/* ═══════════════════════════════════════════════════ TITLE ═══ */
function TitleScreen(props) {
  return React.createElement(LOOK.on ? LookTitle : ClassicTitle, props);
}
function LookTitle({
  onNewGame,
  onLoad,
  onImport,
  savedName
}) {
  useAutoFocus(savedName);
  const [transfer, setTransfer] = useState(false), [splash, setSplash] = useState(false);
  const E = React.createElement, logo = (txt, size, col) => E("div", { style: { fontFamily: LOOK_FONT, fontSize: size, fontWeight: 600, lineHeight: 1.02, color: col, WebkitTextStroke: "calc(.17em) #1d2c4d", paintOrder: "stroke fill", letterSpacing: ".01em", filter: "drop-shadow(0 .07em 0 rgba(29,44,77,.55))" } }, txt);
  // Gimmick: Wer einen Fisch antippt, landet im klassischen Stil
  const dive = () => { AUDIO.unlock(); AUDIO.sfx("catch"); setTimeout(() => SETTINGS.set("look", "alt"), 320); setSplash(true); };
  const swim = (key, w, pos, flip, d, fish) => E(fish ? "button" : "div", { ...(fish ? { onClick: dive, "aria-label": MONS[key].name + " antippen: klassischer Stil" } : { "aria-hidden": true }), key, style: { position: "absolute", ...pos, background: "none", border: "none", padding: 0, zIndex: fish ? 2 : 0, transition: "transform .3s ease-in, opacity .3s ease-in", transform: splash && fish ? "translateY(38%) scale(.7)" : "none", opacity: splash && fish ? 0 : 1 } }, E("div", { style: { animation: `monIdle 2.2s ease-in-out ${d}s infinite alternate` } }, E(LookStand, { size: w }), E(MonSprite, { monKey: key, size: w, flip, idle: true })));
  const w = Math.max(84, Math.min(230, window.innerWidth / 3.6, window.innerHeight / 3.4));
  return E("div", {
    style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }
  }, E(LookBackdrop),
  E("div", {
    style: { zIndex: 1, textAlign: "center", padding: 20, userSelect: "none", maxWidth: "100%" }
  }, logo("AquariumMon", "clamp(40px, min(12.4vw, 15vh), 104px)", "#ffd257"), E("div", { style: { height: "clamp(18px, 5vh, 44px)" } }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      AUDIO.unlock();
      AUDIO.sfx("click");
      onNewGame();
    },
    "data-primary": "",
    style: {
      ...LOOK_PAPER,
      background: "linear-gradient(#d9f1ff,#7cc7f2)",
      color: "#1d2c4d",
      fontFamily: "Fredoka,ui-rounded,system-ui,sans-serif",
      padding: "14px 32px",
      fontSize: F(14),
      cursor: "pointer"
    }
  }, "▶ NEUES SPIEL"), savedName && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      AUDIO.unlock();
      AUDIO.sfx("click");
      onLoad();
    },
    "data-primary": "",
    "data-autofocus": "",
    style: {
      ...LOOK_PAPER,
      background: "linear-gradient(#e6f9d6,#8fd47c)",
      color: "#1d2c4d",
      fontFamily: "Fredoka,ui-rounded,system-ui,sans-serif",
      padding: "10px 24px",
      fontSize: F(13),
      cursor: "pointer"
    }
  }, "📁 LADEN — ", savedName), React.createElement("button", {
    onClick: () => {
      AUDIO.unlock();
      AUDIO.sfx("click");
      setTransfer(true);
    },
    style: { ...TXT(14), background: "rgba(255,250,236,.92)", border: "2px solid #233a63", borderRadius: 13, color: "#1d2c4d", padding: "6px 14px", marginTop: 6 }
  }, "🔁 Spielstand übertragen"))), swim("karpfi", w, { left: "5%", bottom: "9%" }, true, 0, true), swim("hechtus", w * .92, { right: "5%", bottom: "13%" }, false, -.8, true), swim("eisvogi", w * .62, { right: "13%", top: "15%" }, false, -1.4), E("div", { style: { position: "absolute", bottom: 10, left: 0, right: 0, textAlign: "center", fontFamily: LOOK_FONT, fontSize: FT(14), color: "#fffaec", textShadow: "0 1px 2px rgba(29,44,77,.7)", pointerEvents: "none" } }, "Version ", VERSION_LABEL), transfer && React.createElement(TransferDialog, { onImport, onClose: () => setTransfer(false) }));
}
