
/* ═══════════════════════════════════════════════════ STARTER WAHL ═══ */
function StarterScreen({
  playerName,
  onPick
}) {
  const starters = ["karpfi", "barschi", "forellius"];
  const [sel, setSel] = useState(null);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "radial-gradient(ellipse at 50% 60%,#062040,#020c18)",
      padding: 18,
      gap: 12,
      overflowY: "auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "clamp(40px,8vw,70px)",
      filter: "drop-shadow(0 0 15px #0284c7)"
    }
  }, "🧑‍🔬"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#38bdf8",
      fontSize: "clamp(7px,1.4vw,11px)",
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
        background: on ? "#062040" : "#041624",
        border: `2px solid ${on ? mon.color : "#1e3a5a"}`,
        borderRadius: 8,
        padding: "10px 8px",
        width: 104,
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
        filter: `drop-shadow(0 0 8px ${mon.color})`
      }
    }, /*#__PURE__*/React.createElement(MonSprite, {
      monKey: k,
      size: 56
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        color: mon.color,
        fontSize: "clamp(6px,1.1vw,9px)"
      }
    }, mon.name), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#64748b",
        fontSize: "clamp(4px,.7vw,6px)",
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
    style: {
      background: "#062040",
      border: `2px solid ${sel ? "#4ade80" : "#1e3a5a"}`,
      color: sel ? "#4ade80" : "#334155",
      fontFamily: "'Press Start 2P',monospace",
      fontSize: "clamp(8px,1.4vw,11px)",
      padding: "12px 26px",
      cursor: sel ? "pointer" : "default",
      marginTop: 4,
      opacity: sel ? 1 : .6
    }
  }, sel ? `▶ ${MONS[sel].name} wählen` : "Wähle ein Aquariummon"));
}
