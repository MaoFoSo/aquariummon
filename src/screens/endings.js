
/* ═══════════════════════════════════════════════════ GAMEOVER / CREDITS ═══ */
function GameOverScreen({
  onBack
}) {
  return /*#__PURE__*/React.createElement(LookPage, {
    gap: 16
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#b8362f",
      fontSize: F(26)
    }
  }, "GAME OVER"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#56647f",
      fontSize: F(12)
    }
  }, "Deine Aquariummon erschöpft..."), /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    "data-primary": "",
    style: {
      ...G("#fffaf0", "#23709b"),
      marginTop: 8
    }
  }, "→ Weiter"));
}
function CreditsScreen({
  onRestart
}) {
  return /*#__PURE__*/React.createElement(LookPage, {
    gap: 12
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "3rem"
    }
  }, "🏆"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#96590c",
      fontSize: F(18)
    }
  }, "TEAM ANGLER BESIEGT!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#1f6f95",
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
      filter: `drop-shadow(0 2px 2px rgba(48,40,92,.22))`,
      animation: "monIdle 2s ease-in-out infinite alternate",
      animationDelay: `${i * .3}s`
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: k,
    size: 44
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#187a8c",
      fontSize: F(12),
      lineHeight: 1.9,
      marginTop: 6,
      maxWidth: 380
    }
  }, "🌊 Doch in der Mitte des Sees regt sich etwas Gewaltiges... Ein legendärer Schatten ist erwacht!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#5a6a8c",
      fontFamily: TXT_FONT, fontSize: FT(13),
      lineHeight: 1.7
    }
  }, "Vollende das Seebuch und gehe zum Steg in der Seemitte."), /*#__PURE__*/React.createElement("button", {
    onClick: onRestart,
    "data-primary": "",
    style: {
      ...G("#fffaf0", "#23709b"),
      marginTop: 12
    }
  }, "→ Weiter erkunden"));
}
function LegendScreen({
  onRestart,
  onContinue
}) {
  return /*#__PURE__*/React.createElement(LookPage, {
    gap: 14
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      filter: "drop-shadow(0 3px 3px rgba(48,40,92,.22))",
      animation: "monIdle 2.4s ease-in-out infinite alternate"
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: "walox",
    size: 130
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#187a8c",
      fontSize: F(22)
    }
  }, "DER BESTE ANGLER"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#a5660c",
      fontSize: F(17)
    }
  }, "🏅 DU BIST DER BESTE ANGLER", /*#__PURE__*/React.createElement("br", null), "AM BODENSEE!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#1f6f95",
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
      ...G("#e4f6d8", "#2c7a45")
    }
  }, "↩ Weiterspielen"), /*#__PURE__*/React.createElement("button", {
    onClick: onRestart,
    style: {
      ...G("#fffaf0", "#187a8c")
    }
  }, "↺ Neues Spiel")));
}
function RivalEndScreen({
  onContinue
}) {
  return /*#__PURE__*/React.createElement(LookPage, {
    gap: 14
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "3rem"
    }
  }, "🥷"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7040b4",
      fontSize: F(20)
    }
  }, "RIVALE YURI"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7040b4",
      fontSize: F(13),
      lineHeight: 2,
      maxWidth: 440
    }
  }, "„Stark — aber noch nicht stark genug. Trainiere deine Aquariummon, entwickle sie weiter und fordere mich erneut heraus.\""), /*#__PURE__*/React.createElement("button", {
    onClick: onContinue,
    "data-primary": "",
    style: {
      ...G("#fffaf0", "#7040b4"),
      marginTop: 10
    }
  }, "↩ Weiterspielen"));
}
function RivalWinScreen({
  onContinue
}) {
  return /*#__PURE__*/React.createElement(LookPage, {
    gap: 14
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "3rem"
    }
  }, LOOK.on ? React.createElement(LookPerson, { who: "yuri", size: 124 }) : "🏆"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#a5660c",
      fontSize: F(20)
    }
  }, "RIVALE YURI BEZWUNGEN!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7040b4",
      fontSize: F(13),
      lineHeight: 2,
      maxWidth: 440
    }
  }, "Yuri: „Unglaublich... du bist der wahre Champion des Bodensees!\""), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#4f7a1c",
      fontSize: F(13),
      lineHeight: 1.9,
      maxWidth: 440,
      marginTop: 4
    }
  }, "💬 Über Feedback würde ich mich sehr freuen — damit es künftig noch mehr zu erleben gibt!"), /*#__PURE__*/React.createElement("button", {
    onClick: onContinue,
    "data-primary": "",
    style: {
      ...G("#e4f6d8", "#2c7a45"),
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
  return /*#__PURE__*/React.createElement(LookPage, {
    gap: 16
  }, /*#__PURE__*/React.createElement("style", null, `@keyframes evoFlash{0%{filter:brightness(1)}50%{filter:brightness(6) saturate(0)}100%{filter:brightness(1)}}@keyframes evoSpin{0%{transform:scale(1) rotate(0)}100%{transform:scale(1.08) rotate(360deg)}}`), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#5a4ab8",
      fontSize: F(15)
    }
  }, phase < 2 ? "⭐ Entwicklung..." : "✨ Entwicklung abgeschlossen!"), /*#__PURE__*/React.createElement("div", {
    style: {
      animation: phase === 1 ? "evoFlash .5s linear infinite, evoSpin 1s linear infinite" : "monIdle 2s ease-in-out infinite alternate",
      filter: `drop-shadow(0 2px 2px rgba(48,40,92,.22))`
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: key,
    size: 140
  })), phase === 2 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: lookInk(MONS[toKey].color),
      fontSize: F(17)
    }
  }, MONS[fromKey].name, " → ", MONS[toKey].name, "!"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#1f6f95",
      fontSize: F(11),
      lineHeight: 1.8
    }
  }, MONS[toKey].type, " · HP", MONS[toKey].maxHp, " ATK", MONS[toKey].atk, " DEF", MONS[toKey].def), /*#__PURE__*/React.createElement("button", {
    onClick: onDone,
    "data-primary": "",
    style: {
      ...G("#e4f6d8", "#2c7a45"),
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
  return /*#__PURE__*/React.createElement(LookPage, {
    gap: 14
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "clamp(40px,8vw,64px)"
    }
  }, LOOK.on ? React.createElement(LookPerson, { who: "seestern", size: 124 }) : "🧑‍🔬"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#23709b",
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
      background: "#fffaf0",
      border: "2px solid #233a63",
      color: "#1d2c4d",
      fontFamily: "Fredoka,ui-rounded,system-ui,sans-serif",
      fontSize: 16,
      padding: "10px 16px",
      outline: "none",
      width: 220,
      textAlign: "center",
      borderRadius: 12,
      textTransform: "uppercase"
    }
  }), err && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#b8362f",
      fontFamily: TXT_FONT, fontSize: FT(13)
    }
  }, err), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: go,
    "data-primary": "",
    style: G("#e4f6d8", "#2c7a45")
  }, "▶ Bestätigen"), /*#__PURE__*/React.createElement("button", {
    onClick: onCancel,
    "data-back": "",
    style: G("#efe6d2", "#5a6a8c")
  }, "← Zurück")));
}
