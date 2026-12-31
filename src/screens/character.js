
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
    c.width = 330;
    c.height = 330;
    const ctx = c.getContext("2d"), clock = makeClock();
    let raf;
    const loop = now => {
      raf = requestAnimationFrame(loop);
      const fr = clock(now).frame;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (!LOOK.on) {
        ctx.imageSmoothingEnabled = false;
        ctx.fillStyle = "#041624";
        ctx.fillRect(0, 0, 330, 330);
        ctx.setTransform(4, 0, 0, 4, 0, 0);
        ctx.fillStyle = "#92400e";
        ctx.fillRect(18, 62, 46, 4);
        drawPlayer(ctx, 41, 54, "down", false, 0, gender);
        return;
      }
      ctx.fillStyle = lookGrad(ctx, 0, 0, 0, 330, "#bfe6f7", "#e9f7ee", "#9fd47e", "#6fb258");
      ctx.fillRect(0, 0, 330, 330);
      ctx.setTransform(5.6, 0, 0, 5.6, 165, 196);
      drawLookPlayer(ctx, 0, 0, ["down", "right", "up", "left"][Math.floor(fr / 90) % 4], true, fr, gender);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [gender]);
  function submit() {
    const n = name.trim();
    if (!n) {
      setErr("Bitte einen Namen eingeben!");
      return;
    }
    onDone(n, gender);
  }
  return /*#__PURE__*/React.createElement(LookPage, {
    gap: 14
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#23709b",
      fontSize: F(17),
      marginBottom: 4
    }
  }, "CHARAKTER ERSTELLEN"), React.createElement("div", { style: { display: "flex", gap: 10, justifyContent: "center" } }, LOOK.on && React.createElement(LookPerson, { who: lookPersonOf("PLAYER", gender), size: "min(150px, 32vh)" }), /*#__PURE__*/React.createElement("canvas", {
    ref: canvasRef,
    style: {
      width: "min(150px, 32vh)",
      height: "min(150px, 32vh)",
      border: "2px solid #233a63",
      borderRadius: 18
    }
  })), /*#__PURE__*/React.createElement("div", {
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
      background: gender === g ? "#d6eefb" : "#f6edd8",
      border: `2px solid ${gender === g ? g === "f" ? "#a8366f" : "#23709b" : "#d9c49c"}`,
      color: gender === g ? g === "f" ? "#a8366f" : "#23709b" : "#66748f",
      fontFamily: "Fredoka,ui-rounded,system-ui,sans-serif",
      fontSize: F(12),
      padding: "8px 14px",
      cursor: "pointer",
      borderRadius: 11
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
      color: "#5a6a8c",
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
      background: "#fffaf0",
      border: "2px solid #233a63",
      color: "#1d2c4d",
      fontFamily: "Fredoka,ui-rounded,system-ui,sans-serif",
      fontSize: 16,
      borderRadius: 12,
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
    style: { ...TXT(14), background: "none", border: "1px solid #d9c49c", borderRadius: 13, color: "#56647f", padding: "6px 14px" }
  }, "🎲 Name vorschlagen"), err && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#b8362f",
      fontFamily: TXT_FONT, fontSize: FT(13)
    }
  }, err)), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      AUDIO.unlock();
      AUDIO.sfx("click");
      submit();
    },
    "data-primary": "",
    style: {
      background: "#d6eefb",
      border: "2px solid #23709b",
      color: "#23709b",
      fontFamily: "Fredoka,ui-rounded,system-ui,sans-serif",
      fontSize: F(13),
      borderRadius: 14,
      padding: "12px 28px",
      cursor: "pointer",
      boxShadow: "0 0 20px #3a93bf50",
      marginTop: 4,
      flex: "0 0 auto"
    }
  }, "▶ ABENTEUER STARTEN"));
}
