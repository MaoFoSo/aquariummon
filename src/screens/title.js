
/* ═══════════════════════════════════════════════════ TITLE ═══ */
function TitleScreen({
  onNewGame,
  onLoad,
  savedName
}) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const i = setInterval(() => setT(x => x + 1), 80);
    return () => clearInterval(i);
  }, []);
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
      fontSize: "clamp(9px,2.2vw,18px)",
      letterSpacing: "3px",
      marginBottom: "4px",
      textShadow: "0 0 25px #0ea5e9"
    }
  }, "AQUARIUMMON"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#38bdf8",
      fontSize: "clamp(14px,4vw,34px)",
      marginBottom: "2px",
      textShadow: "0 0 35px #0284c7"
    }
  }, "BODENSEE"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: "clamp(8px,1.8vw,14px)",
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
    style: {
      background: "#062040",
      border: "1px solid #38bdf8",
      color: "#38bdf8",
      fontFamily: "'Press Start 2P',monospace",
      padding: "14px 32px",
      fontSize: "clamp(8px,1.6vw,13px)",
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
    style: {
      background: "#0a1a10",
      border: "1px solid #4ade80",
      color: "#4ade80",
      fontFamily: "'Press Start 2P',monospace",
      padding: "10px 24px",
      fontSize: "clamp(7px,1.3vw,11px)",
      cursor: "pointer"
    }
  }, "📁 LADEN — ", savedName)), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#1e40af",
      fontSize: "clamp(5px,.8vw,7px)",
      marginTop: "16px",
      opacity: .7
    }
  }, "Von Konstanz bis Bregenz · Erkunde den Bodensee! · ", GAME_VERSION), React.createElement("a", {
    // Volle Adresse, damit der Link auch in Archivkopien und heruntergeladenen Dateien stimmt
    href: "https://maofoso.github.io/aquariummon/datenschutz.html",
    target: "_blank",
    rel: "noopener",
    style: { display: "inline-block", color: "#7dd3fc", fontSize: 10, marginTop: 14, padding: 12 }
  }, "Datenschutz")));
}
