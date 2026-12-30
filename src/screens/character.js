
/* ═══════════════════════════════════════════════════ CHARACTER CREATE ═══ */
function CharacterScreen({
  onDone
}) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("m");
  const [err, setErr] = useState("");
  const canvasRef = useRef(null);
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    c.width = 100;
    c.height = 110;
    const ctx = c.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#041624";
    ctx.fillRect(0, 0, 100, 110);
    // simple ground
    ctx.fillStyle = "#92400e";
    ctx.fillRect(20, 88, 60, 4);
    drawPlayer(ctx, 50, 80, "down", false, 0, gender);
  }, [gender]);
  function submit() {
    const n = name.trim();
    if (!n) {
      setErr("Bitte einen Namen eingeben!");
      return;
    }
    onDone(n, gender);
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
      background: "radial-gradient(ellipse at 50% 70%,#062040,#020c18)",
      textAlign: "center",
      padding: 20,
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#38bdf8",
      fontSize: F(17),
      textShadow: "0 0 20px #0284c7",
      marginBottom: 4
    }
  }, "CHARAKTER ERSTELLEN"), /*#__PURE__*/React.createElement("canvas", {
    ref: canvasRef,
    style: {
      border: "1px solid #1e5a8a",
      borderRadius: 6,
      imageRendering: "pixelated"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: 8
    }
  }, ["m", "f"].map(g => /*#__PURE__*/React.createElement("button", {
    key: g,
    onClick: () => {
      AUDIO.sfx("click");
      setGender(g);
    },
    style: {
      background: gender === g ? "#062040" : "#020c18",
      border: `2px solid ${gender === g ? g === "f" ? "#f472b6" : "#38bdf8" : "#1e3a5a"}`,
      color: gender === g ? g === "f" ? "#f9a8d4" : "#38bdf8" : "#8fa1b8",
      fontFamily: "'Press Start 2P',monospace",
      fontSize: F(12),
      padding: "8px 14px",
      cursor: "pointer",
      borderRadius: 4
    }
  }, g === "m" ? "♂ MÄNNLICH" : "♀ WEIBLICH"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#94a3b8",
      fontSize: F(11)
    }
  }, "DEIN NAME (max 12 Zeichen)"), /*#__PURE__*/React.createElement("input", {
    value: name,
    onChange: e => setName(e.target.value.slice(0, 12)),
    onKeyDown: e => e.key === "Enter" && submit(),
    placeholder: "z.B. Marina",
    maxLength: 12,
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
      borderRadius: 2
    }
  }), React.createElement("button", {
    onClick: () => {
      AUDIO.sfx("click");
      setErr("");
      setName(n => { const l = ["Marina", "Finn", "Nele", "Jonas", "Mila", "Luca", "Ronja", "Till"].filter(x => x !== n); return l[Math.floor(Math.random() * l.length)]; });
    },
    style: { ...TXT(14), background: "none", border: "1px solid #24425f", borderRadius: 6, color: "#a3b8cc", padding: "6px 14px" }
  }, "🎲 Name vorschlagen"), err && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#f87171",
      fontFamily: TXT_FONT, fontSize: F(13)
    }
  }, err)), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      AUDIO.unlock();
      AUDIO.sfx("click");
      submit();
    },
    "data-primary": "",
    style: {
      background: "#062040",
      border: "2px solid #38bdf8",
      color: "#38bdf8",
      fontFamily: "'Press Start 2P',monospace",
      fontSize: F(13),
      padding: "12px 28px",
      cursor: "pointer",
      boxShadow: "0 0 20px #0284c750",
      marginTop: 4,
      flex: "0 0 auto"
    }
  }, "▶ ABENTEUER STARTEN"));
}
