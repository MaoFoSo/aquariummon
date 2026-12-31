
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
  const [transfer, setTransfer] = useState(false);
  const E = React.createElement, logo = (txt, size, col) => E("div", { style: { fontFamily: LOOK_FONT, fontSize: size, fontWeight: 600, lineHeight: 1.02, color: col, WebkitTextStroke: "calc(.17em) #1d2c4d", paintOrder: "stroke fill", letterSpacing: ".01em", filter: "drop-shadow(0 .07em 0 rgba(29,44,77,.55))" } }, txt);
  const swim = (key, w, pos, flip, d) => E("div", { "aria-hidden": true, style: { position: "absolute", ...pos, animation: `monIdle 2.2s ease-in-out ${d}s infinite alternate`, zIndex: 0 } }, E(LookStand, { size: w }), E(MonSprite, { monKey: key, size: w, flip, idle: true }));
  const w = Math.max(84, Math.min(230, window.innerWidth / 3.6, window.innerHeight / 3.4));
  return E("div", {
    style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }
  }, E(LookBackdrop), swim("karpfi", w, { left: "5%", bottom: "9%" }, true, 0), swim("hechtus", w * .92, { right: "5%", bottom: "13%" }, false, -.8), swim("eisvogi", w * .62, { right: "13%", top: "15%" }, false, -1.4),
  E("div", {
    style: { zIndex: 1, textAlign: "center", padding: 20, userSelect: "none", maxWidth: "100%" }
  }, logo("AquariumMon", "clamp(40px, min(12.4vw, 15vh), 104px)", "#ffd257"), E("div", { style: { display: "inline-block", ...LOOK_PAPER, borderRadius: 999, color: "#1f6f95", fontSize: F(14), padding: "5px 18px", margin: "10px 0 26px" } }, "Bodensee-Abenteuer"), /*#__PURE__*/React.createElement("div", {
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
  }, "🔁 Spielstand übertragen")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-block",
      color: "#1d2c4d",
      background: "rgba(255,250,236,.85)",
      borderRadius: 999,
      padding: "3px 12px",
      fontFamily: TXT_FONT, fontSize: FT(13),
      marginTop: "16px"
    }
  }, "Von Konstanz bis Bregenz · Erkunde den Bodensee! · ", VERSION_LABEL)), transfer && React.createElement(TransferDialog, { onImport, onClose: () => setTransfer(false) }));
}
