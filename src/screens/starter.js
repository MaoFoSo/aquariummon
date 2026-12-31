
/* ═══════════════════════════════════════════════════ STARTER WAHL ═══ */
function StarterScreen({
  playerName,
  onPick
}) {
  const starters = ["karpfi", "barschi", "forellius"];
  const [sel, setSel] = useState(null);
  useAutoFocus();
  return /*#__PURE__*/React.createElement(LookPage, {
    "data-scroll": "",
    gap: 12
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "clamp(40px,8vw,70px)",
      filter: "drop-shadow(0 3px 3px rgba(48,40,92,.22))"
    }
  }, LOOK.on ? React.createElement(LookPerson, { who: "seestern", size: 124 }) : "🧑‍🔬"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#23709b",
      fontSize: F(13),
      textAlign: "center",
      lineHeight: 1.9,
      maxWidth: 420
    }
  }, "Prof. Seestern: „Wähle dein erstes Aquariummon, ", playerName || "Angler", "!\""), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      flexWrap: "wrap",
      justifyContent: "center"
    }
  }, starters.map(k => {
    const mon = MONS[k];
    const on = sel === k;
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      onClick: () => {
        AUDIO.sfx("click");
        setSel(k);
      },
      style: {
        background: on ? "#d6eefb" : "#fffaf0",
        border: `2px solid ${on ? mon.color : "#d9c49c"}`,
        borderRadius: 15,
        padding: "10px 8px",
        width: F(112),
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        fontFamily: "inherit",
        boxShadow: on ? `0 0 16px ${mon.color}66` : "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        filter: `drop-shadow(0 2px 2px rgba(48,40,92,.22))`
      }
    }, /*#__PURE__*/React.createElement(MonSprite, {
      monKey: k,
      size: 56
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        color: lookInk(mon.color),
        fontSize: F(12)
      }
    }, mon.name), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#56647f",
        fontFamily: TXT_FONT, fontSize: FT(13),
        lineHeight: 1.5,
        textAlign: "center"
      }
    }, mon.type, /*#__PURE__*/React.createElement("br", null), "HP", mon.maxHp, " A", mon.atk, " D", mon.def));
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (sel) {
        AUDIO.sfx("catch");
        onPick(sel);
      }
    },
    disabled: !sel,
    "data-primary": "",
    style: {
      background: "#d6eefb",
      border: `2px solid ${sel ? "#2c7a45" : "#d9c49c"}`,
      color: sel ? "#2c7a45" : "#66748f",
      fontFamily: "Fredoka,ui-rounded,system-ui,sans-serif",
      fontSize: F(13),
      borderRadius: 14,
      padding: "12px 26px",
      cursor: sel ? "pointer" : "default",
      marginTop: 4,
      opacity: sel ? 1 : .6
    }
  }, sel ? `▶ ${MONS[sel].name} wählen` : "Wähle ein Aquariummon"));
}
