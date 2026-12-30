
/* ═══════════════════════════════════════════════════ GAMEOVER / CREDITS ═══ */
function GameOverScreen({
  onBack
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "safe center",
      overflowY: "auto",
      background: "#020c18",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#ef4444",
      fontSize: F(26)
    }
  }, "GAME OVER"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#a3b3c7",
      fontSize: F(12)
    }
  }, "Deine Aquariummon erschöpft..."), /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    "data-primary": "",
    style: {
      ...G("#041624", "#38bdf8"),
      marginTop: 8
    }
  }, "→ Weiter"));
}
function CreditsScreen({
  onRestart
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "safe center",
      overflowY: "auto",
      background: "radial-gradient(#041a2e,#020c18)",
      gap: 12,
      padding: 24,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "3rem"
    }
  }, "🏆"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fbbf24",
      fontSize: F(18)
    }
  }, "TEAM ANGLER BESIEGT!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: F(13),
      lineHeight: 2.2
    }
  }, "Dr. Haken ist Geschichte — der Bodensee ist gerettet!"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap",
      justifyContent: "center",
      marginTop: 8
    }
  }, BASE_KEYS.map((k, i) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      filter: `drop-shadow(0 0 8px ${MONS[k].color})`,
      animation: "monIdle 2s ease-in-out infinite alternate",
      animationDelay: `${i * .3}s`
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: k,
    size: 44
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#22d3ee",
      fontSize: F(12),
      lineHeight: 1.9,
      marginTop: 6,
      maxWidth: 380
    }
  }, "🌊 Doch in der Mitte des Sees regt sich etwas Gewaltiges... Ein legendärer Schatten ist erwacht!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#94a3b8",
      fontFamily: TXT_FONT, fontSize: F(13),
      lineHeight: 1.7
    }
  }, "Vollende das Seebuch und gehe zum Steg in der Seemitte."), /*#__PURE__*/React.createElement("button", {
    onClick: onRestart,
    "data-primary": "",
    style: {
      ...G("#041624", "#38bdf8"),
      marginTop: 12
    }
  }, "→ Weiter erkunden"));
}
function LegendScreen({
  onRestart,
  onContinue
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "safe center",
      overflowY: "auto",
      background: "radial-gradient(ellipse at 50% 45%,#06303a,#020c18)",
      gap: 14,
      padding: 24,
      textAlign: "center",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      filter: "drop-shadow(0 0 24px #22d3ee)",
      animation: "monIdle 2.4s ease-in-out infinite alternate"
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: "walox",
    size: 130
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#22d3ee",
      fontSize: F(22),
      textShadow: "0 0 24px #0891b2"
    }
  }, "DER BESTE ANGLER"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fde047",
      fontSize: F(17),
      textShadow: "0 0 16px #ca8a04"
    }
  }, "🏅 DU BIST DER BESTE ANGLER", /*#__PURE__*/React.createElement("br", null), "AM BODENSEE!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: F(13),
      lineHeight: 2,
      maxWidth: 420
    }
  }, "Walox kämpft nun an deiner Seite. Dein Name wird am ganzen Bodensee in Ehren gehalten."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      flexWrap: "wrap",
      justifyContent: "center",
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onContinue,
    "data-primary": "",
    style: {
      ...G("#041a0c", "#4ade80")
    }
  }, "↩ Weiterspielen"), /*#__PURE__*/React.createElement("button", {
    onClick: onRestart,
    style: {
      ...G("#041624", "#22d3ee")
    }
  }, "↺ Neues Spiel")));
}
function RivalEndScreen({
  onContinue
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "safe center",
      overflowY: "auto",
      background: "radial-gradient(ellipse at 50% 45%,#241033,#020c18)",
      gap: 14,
      padding: 24,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "3rem"
    }
  }, "🥷"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#c084fc",
      fontSize: F(20),
      textShadow: "0 0 20px #7c3aed"
    }
  }, "RIVALE YURI"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#e9d5ff",
      fontSize: F(13),
      lineHeight: 2,
      maxWidth: 440
    }
  }, "„Stark — aber noch nicht stark genug. Trainiere deine Aquariummon, entwickle sie weiter und fordere mich erneut heraus.\""), /*#__PURE__*/React.createElement("button", {
    onClick: onContinue,
    "data-primary": "",
    style: {
      ...G("#041624", "#c084fc"),
      marginTop: 10
    }
  }, "↩ Weiterspielen"));
}
function RivalWinScreen({
  onContinue
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "safe center",
      overflowY: "auto",
      background: "radial-gradient(ellipse at 50% 45%,#0a2a1a,#020c18)",
      gap: 14,
      padding: 24,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "3rem"
    }
  }, "🏆"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fde047",
      fontSize: F(20),
      textShadow: "0 0 22px #ca8a04"
    }
  }, "RIVALE YURI BEZWUNGEN!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#e9d5ff",
      fontSize: F(13),
      lineHeight: 2,
      maxWidth: 440
    }
  }, "Yuri: „Unglaublich... du bist der wahre Champion des Bodensees!\""), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#a3e635",
      fontSize: F(13),
      lineHeight: 1.9,
      maxWidth: 440,
      marginTop: 4
    }
  }, "💬 Über Feedback würde ich mich sehr freuen — damit es künftig noch mehr zu erleben gibt!"), /*#__PURE__*/React.createElement("button", {
    onClick: onContinue,
    "data-primary": "",
    style: {
      ...G("#041a0c", "#4ade80"),
      marginTop: 10
    }
  }, "↩ Weiterspielen"));
}
function EvolveScreen({
  fromKey,
  toKey,
  onDone
}) {
  const [phase, setPhase] = useState(0); // 0 start, 1 flash, 2 revealed
  useEffect(() => {
    const a = setTimeout(() => setPhase(1), 900);
    const b = setTimeout(() => setPhase(2), 1900);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);
  const key = phase < 2 ? fromKey : toKey;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "safe center",
      overflowY: "auto",
      background: "radial-gradient(ellipse at 50% 45%,#0b1e3a,#020c18)",
      gap: 16,
      padding: 24,
      textAlign: "center",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("style", null, `@keyframes evoFlash{0%{filter:brightness(1)}50%{filter:brightness(6) saturate(0)}100%{filter:brightness(1)}}@keyframes evoSpin{0%{transform:scale(1) rotate(0)}100%{transform:scale(1.08) rotate(360deg)}}`), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#a5b4fc",
      fontSize: F(15)
    }
  }, phase < 2 ? "⭐ Entwicklung..." : "✨ Entwicklung abgeschlossen!"), /*#__PURE__*/React.createElement("div", {
    style: {
      animation: phase === 1 ? "evoFlash .5s linear infinite, evoSpin 1s linear infinite" : "monIdle 2s ease-in-out infinite alternate",
      filter: `drop-shadow(0 0 ${phase < 2 ? 18 : 26}px ${MONS[key].color})`
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: key,
    size: 140
  })), phase === 2 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: MONS[toKey].color,
      fontSize: F(17),
      textShadow: `0 0 14px ${MONS[toKey].color}`
    }
  }, MONS[fromKey].name, " → ", MONS[toKey].name, "!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: F(11),
      lineHeight: 1.8
    }
  }, MONS[toKey].type, " · HP", MONS[toKey].maxHp, " ATK", MONS[toKey].atk, " DEF", MONS[toKey].def), /*#__PURE__*/React.createElement("button", {
    onClick: onDone,
    "data-primary": "",
    style: {
      ...G("#041a0c", "#4ade80"),
      marginTop: 6
    }
  }, "Weiter")));
}
function ParoleScreen({
  onSubmit,
  onCancel
}) {
  const [val, setVal] = useState("");
  const [err, setErr] = useState("");
  function go() {
    if (val.trim().toUpperCase() === "ALPHA") onSubmit();else {
      setErr("Falsche Parole. Die Fische schweigen...");
      setVal("");
    }
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "safe center",
      overflowY: "auto",
      background: "radial-gradient(ellipse at 50% 55%,#062040,#020c18)",
      gap: 14,
      padding: 22,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "clamp(40px,8vw,64px)"
    }
  }, "🧑‍🔬"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#38bdf8",
      fontSize: F(13),
      lineHeight: 1.9,
      maxWidth: 400
    }
  }, "Prof. Seestern: „Nur wahre Angler kennen die geheime Angelparole. Wie lautet sie?\""), /*#__PURE__*/React.createElement("input", {
    value: val,
    onChange: e => setVal(e.target.value),
    onKeyDown: e => e.key === "Enter" && go(),
    placeholder: "Parole...",
    autoFocus: true,
    style: {
      background: "#041624",
      border: "2px solid #1e5a8a",
      color: "#e0f2fe",
      fontFamily: "'Press Start 2P',monospace",
      fontSize: 16,
      padding: "10px 16px",
      outline: "none",
      width: 220,
      textAlign: "center",
      borderRadius: 2,
      textTransform: "uppercase"
    }
  }), err && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#f87171",
      fontFamily: TXT_FONT, fontSize: F(13)
    }
  }, err), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: go,
    "data-primary": "",
    style: G("#041a0c", "#4ade80")
  }, "▶ Bestätigen"), /*#__PURE__*/React.createElement("button", {
    onClick: onCancel,
    "data-back": "",
    style: G("#0a0a14", "#94a3b8")
  }, "← Zurück")));
}
