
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
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      background: "linear-gradient(180deg,#020c18,#041a2e 60%,#031220)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "safe center",
      overflowY: "auto",
      padding: "20px",
      textAlign: "center",
      gap: "14px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#38bdf8",
      fontSize: F(15)
    }
  }, "🎣 ANGELN — ", city.name.toUpperCase()), baitBonus > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#a3e635",
      fontFamily: TXT_FONT, fontSize: F(13)
    }
  }, "🪝 Köder aktiv: +", Math.round(baitBonus * 0.35), "% Fangzone"), weatherNow().id !== "klar" && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#93c5fd",
      fontFamily: TXT_FONT, fontSize: F(13)
    }
  }, weatherNow().ico, " ", weatherNow().name, weatherNow().id === "regen" ? ": Fangzone +6 %, Wetter-Gäste beißen" : weatherNow().id === "nebel" ? ": Wetter-Gäste beißen" : weatherNow().id === "schnee" ? ": Winterfische – Fänge 10 % größer" : ""), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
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
      height: 30,
      background: "#020c18",
      border: "1px solid #0e4a7a",
      borderRadius: 4,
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
      background: "rgba(0,230,118,.22)",
      borderLeft: "2px solid #00e676",
      borderRight: "2px solid #00e676"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 3,
      bottom: 3,
      width: 6,
      marginLeft: -3,
      left: `${pos}%`,
      background: "#fbbf24",
      borderRadius: 2,
      boxShadow: "0 0 8px #f59e0b"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 3,
      color: "#8fa1b8",
      fontFamily: TXT_FONT, fontSize: F(13)
    }
  }, /*#__PURE__*/React.createElement("span", null, "Treffer:", hits, "/2"), /*#__PURE__*/React.createElement("span", null, "Versuche:", misses, "/3"))), phase === "idle" && /*#__PURE__*/React.createElement("button", {
    onClick: cast,
    "data-primary": "",
    style: {
      ...G("#041a0c", "#4ade80", {
        padding: "12px 24px",
        fontSize: F(13)
      })
    }
  }, "🎣 Angel auswerfen"), phase === "reeling" && /*#__PURE__*/React.createElement("button", {
    onClick: pull,
    "data-primary": "",
    style: {
      ...G("#041a10", "#00e676", {
        padding: "12px 24px",
        fontSize: F(13),
        boxShadow: "0 0 12px #00e67640"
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
      filter: `drop-shadow(0 0 20px ${MONS[caught].color})`,
      animation: "monIdle 1.5s ease-in-out infinite alternate"
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: caught,
    size: 110
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#4ade80",
      fontSize: F(15)
    }
  }, MONS[caught].name, " gefangen!"), (() => {
    const old = records[caught] || 0, isRec = size > old;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        color: isRec ? "#fbbf24" : "#94a3b8",
        fontSize: F(11),
        lineHeight: 1.8
      }
    }, "📏 ", fmtCm(size), isRec ? (old ? " · 🏆 NEUER REKORD! (vorher " + fmtCm(old) + ")" : " · 🏆 Erster Rekord!") : " · Rekord: " + fmtCm(old), misses === 0 ? /*#__PURE__*/React.createElement("div", {
      style: { color: "#4ade80", fontFamily: TXT_FONT, fontSize: F(13) }
    }, "Fehlerfrei gezogen: Größenbonus!") : null);
  })(), /*#__PURE__*/React.createElement("button", {
    onClick: () => onCaught(caught, size, misses === 0),
    "data-primary": "",
    style: {
      ...G("#041a0c", "#4ade80"),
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
    style: G("#041624", "#38bdf8")
  }, "↺ Nochmal")), phase === "idle" && React.createElement("div", {
    style: { color: "#94a3b8", fontFamily: TXT_FONT, fontSize: F(13), textAlign: "center", lineHeight: 1.9, maxWidth: 420 }
  }, "🎣 Hier beißen gerade: ", [...new Set(fishPoolFor(city))].map(k => caughtKeys.includes(k) ? "✓ " + MONS[k].name : seenKeys.includes(k) ? "👁 " + MONS[k].name : "❓ ???").join("  ·  ")), (phase === "idle" || phase === "result") && React.createElement("div", {
    style: { color: streak > 0 ? "#4ade80" : "#a3b3c7", fontFamily: TXT_FONT, fontSize: F(13), textAlign: "center", lineHeight: 1.8 }
  }, "🎯 Fehlerfrei-Serie: ", streak, " · Rekord: ", streakBest, phase === "idle" ? " · nächster fehlerfreier Fang: 💰+" + streakBonus(streak + 1) : ""), phase !== "result" && /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    "data-back": "",
    style: {
      ...G("#0a0a14", "#8fa1b8"),
      marginTop: "auto"
    }
  }, "← Zurück"));
}
