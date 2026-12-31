
/* ═══════════════════════════════════════════════════ FISHING ═══ */
function FishingScreen({
  city,
  baitBonus = 0,
  records = {},
  onCaught,
  onBack,
  onEscape,
  streak = 0,
  streakBest = 0,
  caughtKeys = [],
  seenKeys = []
}) {
  const [phase, setPhase] = useState("idle");
  const [pos, setPos] = useState(50);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [caught, setCaught] = useState(null);
  const [size, setSize] = useState(0);
  const [msg, setMsg] = useState("Wirf die Angel aus!");
  const [round, setRound] = useState(0); // bumped every time reeling (re)starts so the effect re-fires even if phase stays "reeling"
  const [zoneS] = useState(() => 18 + Math.random() * 30);
  const rainy = weatherNow().id === "regen";
  const [zoneW] = useState(() => 18 + Math.random() * 10 + baitBonus * 0.35 + (rainy ? 6 : 0));
  const rafRef = useRef(null);
  const posRef = useRef(50);
  const dirRef = useRef(1);
  const spdRef = useRef(1.4);
  const zoneE = Math.min(92, zoneS + zoneW);
  function startReeling() {
    posRef.current = 50;
    setPos(50);
    setPhase("reeling");
    setRound(r => r + 1);
  }
  useEffect(() => {
    if (phase !== "reeling") return;
    const tick = () => {
      posRef.current += spdRef.current * dirRef.current;
      if (posRef.current >= 100) {
        posRef.current = 100;
        dirRef.current = -1;
      }
      if (posRef.current <= 0) {
        posRef.current = 0;
        dirRef.current = 1;
      }
      setPos(posRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [phase, round]);
  function cast() {
    spdRef.current = 1.2 + Math.random() * .9;
    dirRef.current = 1;
    setHits(0);
    setMisses(0);
    setPhase("casting");
    setMsg("Ein Fisch nähert sich...");
    setTimeout(() => {
      startReeling();
      setMsg("Klicke wenn Zeiger im GRÜNEN Bereich ist!");
    }, 1400);
  }
  function pull() {
    if (phase !== "reeling") return;
    cancelAnimationFrame(rafRef.current);
    const inZ = pos >= zoneS && pos <= zoneE;
    if (inZ) {
      const nh = hits + 1;
      setHits(nh);
      if (nh >= 2) {
        const wid = weatherNow().id;
        const fishPool = fishPoolFor(city);
        const key = fishPool[Math.floor(Math.random() * fishPool.length)];
        setCaught(key);
        setSize(rollFishSize(key, misses === 0));
        setPhase("result");
        setMsg(`${MONS[key].name} gefangen!`);
      } else {
        setMsg("✅ Treffer! Nochmal!");
        spdRef.current += .4;
        dirRef.current = 1;
        setTimeout(() => startReeling(), 500);
      }
    } else {
      const nm = misses + 1;
      setMisses(nm);
      spdRef.current += .3;
      dirRef.current = 1;
      if (nm >= 3) {
        setPhase("result");
        setMsg("❌ Der Fisch entkam...");
        onEscape && onEscape();
      } else {
        setMsg(`❌ Daneben! Noch ${3 - nm}.`);
        setTimeout(() => startReeling(), 600);
      }
    }
  }
  return /*#__PURE__*/React.createElement(LookPage, {
    gap: 14
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#23709b",
      fontSize: F(15)
    }
  }, "🎣 ANGELN — ", city.name.toUpperCase()), baitBonus > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#4f7a1c",
      fontFamily: TXT_FONT, fontSize: FT(13)
    }
  }, "🪝 Köder aktiv: +", Math.round(baitBonus * 0.35), "% Fangzone"), weatherNow().id !== "klar" && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#2f5fae",
      fontFamily: TXT_FONT, fontSize: FT(13)
    }
  }, weatherNow().ico, " ", weatherNow().name, weatherNow().id === "regen" ? ": Fangzone +6 %, Wetter-Gäste beißen" : weatherNow().id === "nebel" ? ": Wetter-Gäste beißen" : weatherNow().id === "schnee" ? ": Winterfische – Fänge 10 % größer" : ""), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#1f6f95",
      fontSize: F(13),
      textAlign: "center",
      minHeight: "22px"
    }
  }, msg), (phase === "reeling" || phase === "casting") && /*#__PURE__*/React.createElement("div", {
    onClick: phase === "reeling" ? pull : undefined,
    style: {
      width: "min(92%,380px)",
      cursor: phase === "reeling" ? "pointer" : "default"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: 40,
      background: "linear-gradient(#a7e3ea,#3fa3cf 60%,#2b83b8)",
      border: "2px solid #233a63",
      borderRadius: 14,
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: `${zoneS}%`,
      width: `${zoneE - zoneS}%`,
      background: "linear-gradient(#c9f59a,#6cc24a)",
      borderLeft: "2px solid #2c7a45",
      borderRight: "2px solid #2c7a45"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 3,
      bottom: 3,
      width: 12,
      marginLeft: -6,
      left: `${pos}%`,
      background: "#fffdf5",
      border: "2px solid #233a63",
      borderRadius: 5
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 3,
      color: "#66748f",
      fontFamily: TXT_FONT, fontSize: FT(13)
    }
  }, /*#__PURE__*/React.createElement("span", null, "Treffer:", hits, "/2"), /*#__PURE__*/React.createElement("span", null, "Versuche:", misses, "/3"))), phase === "idle" && /*#__PURE__*/React.createElement("button", {
    onClick: cast,
    "data-primary": "",
    style: {
      ...G("#e4f6d8", "#2c7a45", {
        padding: "12px 24px",
        fontSize: F(13)
      })
    }
  }, "🎣 Angel auswerfen"), phase === "reeling" && /*#__PURE__*/React.createElement("button", {
    onClick: pull,
    "data-primary": "",
    style: {
      ...G("#e4f6d8", "#2c7a45", {
        padding: "12px 24px",
        fontSize: F(13),
        boxShadow: "0 0 12px #2c7a4540"
      })
    }
  }, "⚡ JETZT ZIEHEN!"), phase === "result" && caught && /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      filter: `drop-shadow(0 2px 2px rgba(48,40,92,.22))`,
      animation: "monIdle 1.5s ease-in-out infinite alternate"
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: caught,
    size: 110
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#2c7a45",
      fontSize: F(15)
    }
  }, MONS[caught].name, " gefangen!"), (() => {
    const old = records[caught] || 0, isRec = size > old;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        color: isRec ? "#96590c" : "#5a6a8c",
        fontSize: F(11),
        lineHeight: 1.8
      }
    }, "📏 ", fmtCm(size), isRec ? (old ? " · 🏆 NEUER REKORD! (vorher " + fmtCm(old) + ")" : " · 🏆 Erster Rekord!") : " · Rekord: " + fmtCm(old), misses === 0 ? /*#__PURE__*/React.createElement("div", {
      style: { color: "#2c7a45", fontFamily: TXT_FONT, fontSize: FT(13) }
    }, "Fehlerfrei gezogen: Größenbonus!") : null);
  })(), /*#__PURE__*/React.createElement("button", {
    onClick: () => onCaught(caught, size, misses === 0),
    "data-primary": "",
    style: {
      ...G("#e4f6d8", "#2c7a45"),
      marginTop: 6
    }
  }, "→ Zum Team")), phase === "result" && !caught && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "3rem"
    }
  }, "🌊"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setPhase("idle"),
    "data-primary": "",
    style: G("#fffaf0", "#23709b")
  }, "↺ Nochmal")), phase === "idle" && React.createElement("div", {
    style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", lineHeight: 1.9, maxWidth: 420 }
  }, "🎣 Hier beißen gerade: ", [...new Set(fishPoolFor(city))].map(k => caughtKeys.includes(k) ? "✓ " + MONS[k].name : seenKeys.includes(k) ? "👁 " + MONS[k].name : "❓ ???").join("  ·  ")), (phase === "idle" || phase === "result") && React.createElement("div", {
    style: { color: streak > 0 ? "#2c7a45" : "#56647f", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", lineHeight: 1.8 }
  }, "🎯 Fehlerfrei-Serie: ", streak, " · Rekord: ", streakBest, phase === "idle" ? " · nächster fehlerfreier Fang: 💰+" + streakBonus(streak + 1) : ""), phase !== "result" && /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    "data-back": "",
    style: {
      ...G("#efe6d2", "#66748f"),
      marginTop: "auto"
    }
  }, "← Zurück"));
}
