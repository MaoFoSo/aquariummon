
/* Titelbild der Versionen bis 0.64, zu sehen im klassischen Stil */
function ClassicTitle({
  onNewGame,
  onLoad,
  onImport,
  savedName
}) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const i = setInterval(() => setT(x => x + 1), 80);
    return () => clearInterval(i);
  }, []);
  useAutoFocus(savedName);
  const [transfer, setTransfer] = useState(false);
  const blink = Math.floor(t / 7) % 2 === 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "radial-gradient(ellipse at 50% 75%,#062040,#020c18)",
      position: "relative",
      overflow: "hidden"
    }
  }, [...Array(10)].map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: "absolute",
      bottom: `${(t * .35 + i * 11) % 108}%`,
      left: `${8 + i * 9}%`,
      width: `${3 + i % 4}px`,
      height: `${3 + i % 4}px`,
      borderRadius: "50%",
      border: "1px solid #1e6a9a",
      opacity: .25
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      zIndex: 1,
      textAlign: "center",
      padding: "20px",
      userSelect: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: "clamp(16px,3.2vw,28px)",
      letterSpacing: "3px",
      marginBottom: "4px",
      textShadow: "0 0 25px #0ea5e9"
    }
  }, "AQUARIUMMON"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#38bdf8",
      fontSize: "clamp(30px,6.5vw,58px)",
      marginBottom: "2px",
      textShadow: "0 0 35px #0284c7"
    }
  }, "BODENSEE"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: F(16),
      marginBottom: "36px",
      letterSpacing: "4px",
      opacity: .75
    }
  }, "ABENTEUER"), /*#__PURE__*/React.createElement("div", {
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
      background: "#062040",
      border: "1px solid #38bdf8",
      color: "#38bdf8",
      fontFamily: "'Press Start 2P',monospace",
      padding: "14px 32px",
      fontSize: F(14),
      cursor: "pointer",
      boxShadow: "0 0 20px #0284c750",
      opacity: blink ? 1 : .65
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
      background: "#0a1a10",
      border: "1px solid #4ade80",
      color: "#4ade80",
      fontFamily: "'Press Start 2P',monospace",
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
    style: { ...TXT(14), background: "none", border: "1px solid #24425f", borderRadius: 6, color: "#a3b8cc", padding: "6px 14px", marginTop: 6 }
  }, "🔁 Spielstand übertragen")), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#93b4ff",
      fontFamily: TXT_FONT, fontSize: F(13),
      marginTop: "16px",
      opacity: .7
    }
  }, "Von Konstanz bis Bregenz · Erkunde den Bodensee! · ", VERSION_LABEL)), React.createElement("button", {
    onClick: () => { AUDIO.unlock(); AUDIO.sfx("catch"); SETTINGS.set("look", "buch"); },
    "aria-label": "Karpfi antippen: Bilderbuchstil",
    style: { position: "absolute", bottom: "7%", left: `${(t * .35 + 20) % 124 - 12}%`, background: "none", border: "none", padding: 0, zIndex: 2 }
  }, React.createElement(MonSprite, { monKey: "karpfi", size: 72, flip: true, idle: true })), transfer && React.createElement(TransferDialog, { onImport, onClose: () => setTransfer(false) }));
}
