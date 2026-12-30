
/* ═══════════════════════════════════════════════════ DIALOGUE ═══ */
function DialogueScreen({
  state,
  playerName,
  playerGender,
  onNext
}) {
  const ev = state.events[state.idx];
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);
  const ico = ev.ico;
  const spkRaw = ev.spk;
  const spk = spkRaw === "PLAYER" ? playerName || "Du" : spkRaw;
  useEffect(() => {
    setShown("");
    setDone(false);
    let i = 0;
    const ti = setInterval(() => {
      i++;
      setShown(ev.txt.slice(0, i));
      if (i >= ev.txt.length) {
        clearInterval(ti);
        setDone(true);
      }
    }, 26);
    return () => clearInterval(ti);
  }, [state.idx, ev.txt]);
  const click = () => {
    if (!done) {
      setShown(ev.txt);
      setDone(true);
    } else onNext();
  };
  return /*#__PURE__*/React.createElement("div", {
    onClick: click,
    "data-primary": "",
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      isolation: "isolate",
      cursor: "pointer",
      padding: "16px",
      justifyContent: "flex-end",
      userSelect: "none"
    }
  }, React.createElement("div", { "aria-hidden": true, style: { position: "fixed", inset: 0, zIndex: -1 } }, React.createElement(LookBackdrop)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...LOOK_PAPER,
      borderRadius: "50%",
      width: "1.9em",
      height: "1.9em",
      display: "grid",
      placeItems: "center",
      lineHeight: 1,
      fontSize: "clamp(48px,min(11vw,14vh),96px)"
    }
  }, ico), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#1d2c4d",
      background: "rgba(255,250,236,.85)",
      borderRadius: 999,
      padding: "2px 10px",
      fontFamily: TXT_FONT, fontSize: FT(13)
    }
  }, "[", state.idx + 1, "/", state.events.length, "]")), /*#__PURE__*/React.createElement("div", {
    style: {
      ...LOOK_PAPER,
      padding: "16px 20px",
      maxWidth: "680px",
      margin: "0 auto",
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#23709b",
      fontSize: F(13),
      marginBottom: "10px"
    }
  }, spkRaw === "PLAYER" ? playerGender === "f" ? "👧" : "👦" : ico, " ", spk), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#1d2c4d",
      fontFamily: TXT_FONT,
      fontSize: FT(18),
      lineHeight: 1.55,
      minHeight: "5em"
    }
  }, shown, !done && /*#__PURE__*/React.createElement("span", {
    style: {
      animation: "blink .55s infinite"
    }
  }, "|")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right",
      fontSize: F(11),
      color: "#23709b",
      marginTop: "8px",
      opacity: done ? 1 : 0
    }
  }, state.idx < state.events.length - 1 ? "► WEITER" : "► SCHLIESSEN")), /*#__PURE__*/React.createElement("style", null, `@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}`));
}
