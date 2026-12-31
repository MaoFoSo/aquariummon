
/* ═══════════════════════════════════════════════════ MENU + DEX ═══ */
const G = (bg, col, x = {}) => ({
  background: bg,
  border: `${LOOK.on ? 2 : 1}px solid ${col}`,
  boxShadow: LOOK.on ? `0 3px 0 ${col}` : "none",
  color: col,
  fontWeight: LOOK.on ? 600 : 400,
  fontFamily: "Fredoka,ui-rounded,system-ui,sans-serif",
  fontSize: F(12),
  padding: "10px 12px",
  borderRadius: 12,
  cursor: "pointer",
  lineHeight: 1.35,
  ...x
});
function MenuScreen({
  player,
  onClose,
  onSave,
  onToBox,
  onToTeam,
  onRelease,
  onEvolve,
  onReorder,
  onAudio,
  onUseItem,
  onClaimAch,
  onVolume,
  onAdvent,
  onNick,
  onQuiz,
  onSortBox,
  onPartner,
  onSkip,
  onFerry,
  here,
  onTrain,
  onJuke,
  onWish,
  onDig,
  onPlan,
  onTitle,
  onHome,
  onFast,
  onImport
}) {
  const set = useSettings();
  const [musicOn, setMusicOn] = useState(AUDIO.musicOn);
  const [vol, setVol] = useState(AUDIO.volume);
  const [jukeNow, setJukeNow] = useState(null);
  const jukePrev = useRef(AUDIO._track);
  // Musikbox (v43): beim Schließen des Menüs wieder die Musik des Bildschirms spielen
  useEffect(() => () => { if (jukePrev.current !== undefined && AUDIO._track !== jukePrev.current) { if (jukePrev.current) AUDIO.playMusic(jukePrev.current, true); else AUDIO.stopMusic(true); } }, []);
  const playJuke = k => {
    setJukeNow(k);
    AUDIO.playMusic(k, true);
    onJuke && onJuke(k);
  };
  const [sfxOn, setSfxOn] = useState(AUDIO.sfxOn);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState("team");
  const bodyRef = useRef(null);
  useAutoFocus(tab);
  const [relIdx, setRelIdx] = useState(null);
  const [dexOpen, setDexOpen] = useState(null);
  const [dexFilter, setDexFilter] = useState("alle");
  const [nickEdit, setNickEdit] = useState(null);
  const nickSave = () => {
    if (nickEdit && onNick) onNick(nickEdit.loc, nickEdit.i, nickEdit.val);
    setNickEdit(null);
  };
  const nickEl = (loc, i, m) => nickEdit && nickEdit.loc === loc && nickEdit.i === i ? React.createElement("span", {
    style: { display: "inline-flex", gap: 3, alignItems: "center" }
  }, React.createElement("input", {
    value: nickEdit.val,
    autoFocus: true,
    maxLength: NICK_MAX,
    placeholder: m.name,
    "aria-label": "Spitzname",
    onChange: e => setNickEdit({ ...nickEdit, val: e.target.value.slice(0, NICK_MAX) }),
    onKeyDown: e => {
      e.stopPropagation();
      if (e.key === "Enter") nickSave();
      if (e.key === "Escape") setNickEdit(null);
    },
    onKeyUp: e => e.stopPropagation(),
    style: { width: 140, fontFamily: "inherit", fontSize: 16, background: "#f6edd8", color: "#1d2c4d", border: "1px solid #23709b", padding: "4px 6px" }
  }), React.createElement("button", {
    onClick: nickSave,
    title: "Spitzname speichern (leer = Artname)",
    style: { ...G("#e4f6d8", "#2c7a45"), fontSize: F(10), padding: "2px 4px" }
  }, "✓")) : React.createElement("span", null, m.nick || m.name, m.nick ? React.createElement("span", {
    style: { color: "#56647f", fontFamily: TXT_FONT, fontSize: FT(13) }
  }, " (", m.name, ")") : null, " ", React.createElement("button", {
    onClick: () => setNickEdit({ loc, i, val: m.nick || "" }),
    title: "Spitzname vergeben",
    "aria-label": "Spitzname vergeben",
    style: { background: "none", border: "none", cursor: "pointer", padding: 0, fontSize: F(11) }
  }, "✏️"), " ", React.createElement("button", {
    onClick: () => onPartner && onPartner(loc, i),
    title: m.partner ? "Partner (+20 % EP) – erneut tippen zum Abwählen" : "Als Partner wählen (+20 % EP)",
    "aria-label": m.partner ? "Partner abwählen" : "Als Partner wählen",
    style: { background: "none", border: "none", cursor: "pointer", padding: 0, fontSize: F(11), opacity: m.partner ? 1 : .45 }
  }, m.partner ? "❤️" : "🤍"));
  async function doSave() {
    await onSave();
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }
  const caught = player.caught || [];
  const seen = player.seen || [];
  const baits = player.baits || [];
  const TABS = [["team", "👥", "Team"], ["items", "🎒", "Tasche"], ["dex", "📖", "Seebuch"], ["baits", "🪝", "Köder"], ["ach", "🏅", "Erfolge"], ["atlas", "🗺️", "Atlas"], ["log", "📔", "Tagebuch"], ["opts", "⚙️", "Optionen"]];
  const tabBtn = ([id, ico, lbl]) => React.createElement("button", {
    key: id,
    role: "tab",
    "aria-selected": tab === id,
    onClick: () => {
      AUDIO.sfx("click");
      setTab(id);
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
    },
    style: { background: tab === id ? "#bfe4f8" : "#fffaf0", border: "1px solid " + (tab === id ? "#23709b" : "#d9c49c"), color: tab === id ? "#1d2c4d" : "#56647f",
      borderRadius: 13, padding: "5px 2px", minHeight: 48, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }
  }, React.createElement("span", { style: { fontSize: 18, lineHeight: 1.2 } }, ico), React.createElement("span", { style: { ...TXT(12), lineHeight: 1.2, fontWeight: 600 } }, lbl),
    id === "ach" && achOpen(player).length > 0 && React.createElement("span", { title: "Belohnungen offen", style: { position: "absolute", top: 5, right: 7, width: 9, height: 9, borderRadius: "50%", background: "#b8362f" } }));
  return React.createElement("div", {
    "data-layer": "",
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(255,250,236,1)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      zIndex: 200,
      gap: 8,
      padding: `${safe("top", 10)} ${safe("right", 10)} ${safe("bottom", 10)} ${safe("left", 10)}`
    }
  }, React.createElement("div", {
    className: "amon-menu-head",
    style: { width: "100%", maxWidth: 640, display: "flex", alignItems: "center", gap: 8 }
  }, React.createElement("div", { style: { flex: 1, minWidth: 0, color: "#23709b", fontSize: F(13), lineHeight: 1.4 } }, React.createElement("div", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, player.name),
    titleOf(player) && React.createElement("div", { style: { ...TXT(12), color: "#96590c" } }, "🏷️ ", titleOf(player))), React.createElement("button", {
    onClick: doSave,
    style: { ...G(saved ? "#e4f6d8" : "#e4f6d8", "#2c7a45"), ...TXT(14), fontWeight: 600 }
  }, saved ? "✓ Gespeichert" : "💾 Speichern"), React.createElement("button", {
    onClick: () => {
      AUDIO.sfx("back");
      onClose();
    },
    "data-back": "",
    "aria-label": "Menü schließen",
    style: { ...G("#fffaf0", "#23709b"), ...TXT(18), padding: "4px 10px", minWidth: 44 }
  }, "✕")), React.createElement("div", {
    role: "tablist",
    "data-tabs": "",
    className: "amon-tabs"
  }, TABS.map(tabBtn)), React.createElement("div", {
    ref: bodyRef,
    "data-scroll": "",
    style: { flex: 1, minHeight: 0, width: "100%", overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", padding: "2px 2px 14px" }
  }, tab === "team" && /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 600,
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#1f6f95",
      fontSize: F(11),
      textAlign: "center"
    }
  }, "AKTIVES TEAM (", player.team.length, "/3) — #1 startet den Kampf"), onTrain && React.createElement("div", {
    style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", lineHeight: 1.8 }
  }, "🏋️ Training: +", TRAIN_XP, " EP für 💰", TRAIN_COST, " · heute noch ", Math.max(0, trainLeft(player)), "×"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fffaf0",
      border: "1px solid #d6eefb",
      padding: 10
    }
  }, player.team.map((m, i) => {
    const nxt = xpToNext(m);
    const pct = nxt ? Math.min(100, (m.xp - (LV_XP[m.level - 1] || 0)) / (nxt - (LV_XP[m.level - 1] || 0)) * 100) : 100;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 8,
        padding: i === 0 ? "4px" : "0",
        background: i === 0 ? "#d6eefb" : "transparent",
        borderRadius: 11
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 2,
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => i > 0 && onReorder && onReorder(i, i - 1),
      disabled: i === 0,
      style: {
        ...G("#fffaf0", "#1f6f95"),
        fontSize: F(12),
        padding: "2px 5px",
        opacity: i === 0 ? .25 : 1,
        lineHeight: 1
      }
    }, "▲"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: i === 0 ? "#96590c" : "#5a6a8c",
        fontSize: F(11)
      }
    }, i + 1), /*#__PURE__*/React.createElement("button", {
      onClick: () => i < player.team.length - 1 && onReorder && onReorder(i, i + 1),
      disabled: i === player.team.length - 1,
      style: {
        ...G("#fffaf0", "#1f6f95"),
        fontSize: F(12),
        padding: "2px 5px",
        opacity: i === player.team.length - 1 ? .25 : 1,
        lineHeight: 1
      }
    }, "▼")), /*#__PURE__*/React.createElement("div", {
      style: {
        filter: (m.shiny ? SHINY_FILTER : "") + `drop-shadow(0 2px 2px rgba(48,40,92,.22))`
      }
    }, /*#__PURE__*/React.createElement(MonSprite, {
      monKey: m.key,
      size: 34
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: lookInk(m.color),
        fontSize: F(11)
      }
    }, m.shiny ? "✨ " : "", nickEl("team", i, m), " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#96590c"
      }
    }, "Lv", m.level || 1), vetEl(m)), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 88,
        height: 5,
        background: "#d9d2c2",
        borderRadius: 10,
        marginTop: 3,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: "100%",
        width: `${m.hp / m.maxHp * 100}%`,
        background: hpCol(Math.round(m.hp / m.maxHp * 100))
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 88,
        height: 3,
        background: "#d9d2c2",
        borderRadius: 2,
        marginTop: 2,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: "100%",
        width: `${pct}%`,
        background: "#5a4ab8"
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#5a6a8c",
        fontFamily: TXT_FONT, fontSize: FT(13),
        marginTop: 2
      }
    }, m.hp, "/", m.maxHp, "HP · A", m.atk, " D", m.def, " · ", nxt ? `${m.xp}/${nxt}XP` : "MAX")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, EVO[m.key] && (m.level || 1) >= MAXLV && /*#__PURE__*/React.createElement("button", {
      onClick: () => onEvolve && onEvolve("team", i),
      style: {
        ...G("#eee4fb", "#7040b4"),
        fontSize: F(10),
        padding: "5px 6px"
      }
    }, "✨ Entw."), onTrain && (m.level || 1) < MAXLV && React.createElement("button", {
      onClick: () => onTrain(i),
      disabled: trainLeft(player) <= 0 || (player.perlen || 0) < TRAIN_COST,
      title: "Training: +" + TRAIN_XP + " EP für 💰" + TRAIN_COST + " (noch " + Math.max(0, trainLeft(player)) + "× heute)",
      style: {
        ...G("#fffaf0", "#96590c"),
        fontSize: F(10),
        padding: "5px 6px",
        opacity: trainLeft(player) <= 0 || (player.perlen || 0) < TRAIN_COST ? .35 : 1
      }
    }, "🏋️ 💰", TRAIN_COST), player.team.length > 1 && /*#__PURE__*/React.createElement("button", {
      onClick: () => onToBox && onToBox(i),
      style: {
        ...G("#fde4da", "#b8362f"),
        fontSize: F(10),
        padding: "5px 6px"
      }
    }, "↓ Box")));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#1f6f95",
      fontSize: F(11),
      textAlign: "center"
    }
  }, "BOX (", (player.box || []).length, "/", BOX_MAX, ")"), (player.box || []).length > 1 && React.createElement("div", {
    style: { display: "flex", gap: 5, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }
  }, React.createElement("span", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13) } }, "Sortieren:"), BOX_SORTS.map(([id, lbl]) => React.createElement("button", {
    key: id,
    onClick: () => { setRelIdx(null); setNickEdit(null); onSortBox && onSortBox(id); },
    style: { ...G("#f6edd8", "#1f6f95"), fontSize: F(10), padding: "4px 6px" }
  }, lbl))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fffaf0",
      border: "1px solid #d6eefb",
      padding: 10,
      minHeight: 30
    }
  }, (player.box || []).length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#66748f",
      fontFamily: TXT_FONT, fontSize: FT(13),
      textAlign: "center"
    }
  }, "Keine Aquariummon in der Box."), (player.box || []).map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      filter: (m.shiny ? SHINY_FILTER : "") + `drop-shadow(0 2px 2px rgba(48,40,92,.22))`
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: m.key,
    size: 30
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: lookInk(m.color),
      fontSize: F(11)
    }
  }, m.shiny ? "✨ " : "", nickEl("box", i, m), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#96590c"
    }
  }, "Lv", m.level || 1), vetEl(m)), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#5a6a8c",
      fontFamily: TXT_FONT, fontSize: FT(13),
      marginTop: 2
    }
  }, m.hp, "/", m.maxHp, "HP · A", m.atk, " D", m.def)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, EVO[m.key] && (m.level || 1) >= MAXLV && /*#__PURE__*/React.createElement("button", {
    onClick: () => onEvolve && onEvolve("box", i),
    style: {
      ...G("#eee4fb", "#7040b4"),
      fontSize: F(10),
      padding: "5px 6px"
    }
  }, "✨ Entw."), /*#__PURE__*/React.createElement("button", {
    onClick: () => player.team.length < 3 && onToTeam && onToTeam(i),
    disabled: player.team.length >= 3,
    style: {
      ...G("#e4f6d8", "#2c7a45"),
      fontSize: F(10),
      padding: "5px 6px",
      opacity: player.team.length >= 3 ? .4 : 1
    }
  }, "↑ Team"), relIdx === i ? /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      onRelease && onRelease(i);
      setRelIdx(null);
    },
    style: {
      ...G("#fde4da", "#b8362f"),
      fontSize: F(10),
      padding: "5px 6px"
    }
  }, "Sicher?") : /*#__PURE__*/React.createElement("button", {
    onClick: () => setRelIdx(i),
    style: {
      ...G("#fde4da", "#96590c"),
      fontSize: F(10),
      padding: "5px 6px"
    }
  }, "✕ Frei"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#66748f",
      fontFamily: TXT_FONT, fontSize: FT(13),
      textAlign: "center"
    }
  }, "🎣 ", player.rods, " Angelwürfe · Team max 3 · Box max ", BOX_MAX)), tab === "items" && /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 600
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#96590c",
      fontSize: F(12),
      textAlign: "center",
      marginBottom: 8
    }
  }, "💰 ", player.perlen || 0, " Perlen · 🎣 ", player.rods || 0, " Würfe"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#2c7a45",
      fontFamily: TXT_FONT, fontSize: FT(13),
      textAlign: "center",
      marginBottom: 8,
      lineHeight: 1.8
    }
  }, "📅 Tagesserie: ", player.dailyStreak || 0, (player.dailyStreak || 0) === 1 ? " Tag" : " Tage", " · Geschenk ", player.dailyLast === todayStr() ? "heute abgeholt ✓" : "wartet auf dich", " · Tag 3: 🧪 · Tag 7: 💫"), planCard(player, onPlan), adventCard(player, onAdvent), questCard(player), quizCard(player, onQuiz), bottleCard(player), React.createElement(SkipGame, { player, onThrow: onSkip }), onDig && React.createElement(ShellGame, { player, onDig }), statsCard(player), Object.keys(ITEMS).filter(k => ((player.items || {})[k] || 0) > 0).length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#66748f",
      fontFamily: TXT_FONT, fontSize: FT(13),
      textAlign: "center",
      padding: 12
    }
  }, "Keine Items. In der Seestation kannst du einkaufen."), Object.keys(ITEMS).filter(k => ((player.items || {})[k] || 0) > 0).map(k => {
    const it = ITEMS[k],
      n = player.items[k];
    const targets = it.heal ? player.team.map((m, i) => ({
      m,
      i
    })).filter(({
      m
    }) => m.hp > 0 && m.hp < m.maxHp) : it.revive ? player.team.map((m, i) => ({
      m,
      i
    })).filter(({
      m
    }) => m.hp <= 0) : [];
    return /*#__PURE__*/React.createElement("div", {
      key: k,
      style: {
        padding: 8,
        marginBottom: 7,
        background: "#e4f6d8",
        border: "1px solid #fff0c4",
        borderRadius: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 18
      }
    }, it.ico), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: it.key ? "#187a8c" : "#96590c",
        fontSize: F(11)
      }
    }, it.name, it.key ? "" : ` ×${n}`), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#66748f",
        fontFamily: TXT_FONT, fontSize: FT(13),
        marginTop: 2
      }
    }, it.desc)), it.healAll && /*#__PURE__*/React.createElement("button", {
      onClick: () => onUseItem && onUseItem(k, 0),
      disabled: !player.team.some(m => m.hp > 0 && m.hp < m.maxHp),
      title: player.team.some(m => m.hp > 0 && m.hp < m.maxHp) ? "" : "Niemand braucht Heilung.",
      style: {
        ...G("#fff3cf", "#96590c"),
        fontSize: F(10),
        padding: "5px 7px",
        opacity: player.team.some(m => m.hp > 0 && m.hp < m.maxHp) ? 1 : .4
      }
    }, "Benutzen"), it.rods && /*#__PURE__*/React.createElement("button", {
      onClick: () => onUseItem && onUseItem(k, 0),
      style: {
        ...G("#fff3cf", "#96590c"),
        fontSize: F(10),
        padding: "5px 7px"
      }
    }, "Benutzen")), (it.heal || it.revive) && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 5,
        marginTop: 6,
        flexWrap: "wrap"
      }
    }, targets.length === 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#66748f",
        fontFamily: TXT_FONT, fontSize: FT(13)
      }
    }, it.heal ? "Niemand braucht Heilung." : "Niemand ist K.O."), targets.map(({
      m,
      i
    }) => /*#__PURE__*/React.createElement("button", {
      key: i,
      onClick: () => onUseItem && onUseItem(k, i),
      style: {
        ...G("#fffaf0", "#1f6f95"),
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "3px 6px",
        fontSize: F(10)
      }
    }, /*#__PURE__*/React.createElement(MonSprite, {
      monKey: m.key,
      size: 16
    }), m.hp, "/", m.maxHp))), it.catchBonus && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#66748f",
        fontFamily: TXT_FONT, fontSize: FT(13),
        marginTop: 4
      }
    }, "Nur im Kampf gegen wilde Aquariummon."));
  })), tab === "dex" && /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 600
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#1f6f95",
      fontSize: F(11),
      textAlign: "center",
      marginBottom: 3
    }
  }, "SEEBUCH — ", BASE_KEYS.filter(k => caught.includes(k)).length, "/", BASE_KEYS.length, " gefangen"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#5a6a8c",
      fontFamily: TXT_FONT, fontSize: FT(13),
      textAlign: "center",
      marginBottom: 8
    }
  }, "Entwicklungen: ", EVOLVED_KEYS.filter(k => caught.includes(k)).length, "/", EVOLVED_KEYS.length, " freigeschaltet · ✨ Schillernde: ", player.shinyCount || 0, " · 🎯 Fänge: ", player.catchTotal || 0, isWeekend() ? /*#__PURE__*/React.createElement("div", {
    style: { color: "#a8366f", marginTop: 3 }
  }, "✨ Wochenend-Glück: heute doppelte Chance auf Schillernde!") : null), (() => {
    const cnt = dexCount(player);
    const got = player.dexRewards || [];
    const nxt = DEX_MILESTONES.find(m => !got.includes(m.n));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#96590c",
        fontFamily: TXT_FONT, fontSize: FT(13),
        textAlign: "center",
        marginBottom: 8,
        lineHeight: 1.8
      }
    }, "🎁 Seebuch-Belohnungen: ", DEX_MILESTONES.map(m => (got.includes(m.n) ? "✓" : "○") + m.n).join("  "), /*#__PURE__*/React.createElement("br", null), nxt ? "Nächste bei " + nxt.n + " Arten (noch " + Math.max(0, nxt.n - cnt) + "): " + dexRewardText(nxt) : "Alle Belohnungen abgeholt!");
  })(), (() => {
    /* SEEBUCH-FILTER (v20) */
    const now = dexNowKeys();
    const opts = [["alle", "Alle", BASE_KEYS.length], ["gefangen", "Gefangen", BASE_KEYS.filter(k => caught.includes(k)).length], ["fehlt", "Fehlt", BASE_KEYS.filter(k => !caught.includes(k)).length], ["jetzt", "⏳ Jetzt unterwegs", BASE_KEYS.filter(k => now.includes(k)).length], ["wunsch", "📌 Merkliste", BASE_KEYS.filter(k => (player.wishList || []).includes(k)).length]];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 5,
        marginBottom: 8
      }
    }, opts.map(([id, lbl, n]) => /*#__PURE__*/React.createElement("button", {
      key: id,
      onClick: () => {
        AUDIO.sfx("click");
        setDexFilter(id);
        setDexOpen(null);
      },
      style: {
        ...G(dexFilter === id ? "#d6eefb" : "#f6edd8", dexFilter === id ? "#23709b" : "#66748f"),
        fontSize: F(10),
        padding: "5px 7px"
      }
    }, lbl, " (", n, ")")));
  })(), (() => {
    const now = dexNowKeys();
    const list = BASE_KEYS.filter(k => dexFilter === "gefangen" ? caught.includes(k) : dexFilter === "fehlt" ? !caught.includes(k) : dexFilter === "jetzt" ? now.includes(k) : dexFilter === "wunsch" ? (player.wishList || []).includes(k) : true);
    return list.length ? null : /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#56647f",
        fontFamily: TXT_FONT, fontSize: FT(13),
        textAlign: "center",
        padding: 10,
        lineHeight: 1.8
      }
    }, dexFilter === "wunsch" ? "Merkliste leer – öffne eine fehlende Art und tippe auf 📌." : dexFilter === "fehlt" ? "Alle Arten gefangen – stark!" : dexFilter === "gefangen" ? "Noch nichts gefangen." : "Gerade sind keine Wetter- oder Tageszeit-Gäste unterwegs.");
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 7
    }
  }, BASE_KEYS.filter(k => dexFilter === "gefangen" ? caught.includes(k) : dexFilter === "fehlt" ? !caught.includes(k) : dexFilter === "jetzt" ? dexNowKeys().includes(k) : dexFilter === "wunsch" ? (player.wishList || []).includes(k) : true).map(k => {
    const mon = MONS[k];
    const isCaught = caught.includes(k);
    const isSeen = seen.includes(k) || isCaught;
    const ek = EVO[k];
    const emon = ek ? MONS[ek] : null;
    const eCaught = ek && caught.includes(ek);
    return /*#__PURE__*/React.createElement("div", {
      key: k,
      role: "button",
      tabIndex: 0,
      "aria-expanded": dexOpen === k,
      onClick: () => {
        AUDIO.sfx("click");
        setDexOpen(o => o === k ? null : k);
      },
      style: {
        flexWrap: "wrap",
        cursor: "pointer",
        background: isCaught ? "#e2f1fa" : "#efe6d2",
        border: `1px solid ${isCaught ? mon.color + "55" : "#d9d2c2"}`,
        borderRadius: 13,
        padding: 7,
        display: "flex",
        alignItems: "center",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
        width: 120
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        filter: isCaught ? `drop-shadow(0 2px 2px rgba(48,40,92,.22))` : "brightness(0) opacity(0.45)"
      }
    }, isSeen ? /*#__PURE__*/React.createElement(MonSprite, {
      monKey: k,
      size: 38
    }) : /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 26,
        color: "#66748f"
      }
    }, "❓")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: isCaught ? lookInk(mon.color) : "#5a6a8c",
        fontFamily: TXT_FONT, fontSize: FT(13)
      }
    }, isSeen ? mon.name : "???"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#5a6a8c",
        fontFamily: TXT_FONT, fontSize: FT(12),
        textAlign: "center",
        lineHeight: 1.4
      }
    }, isCaught ? `HP${mon.maxHp} A${mon.atk} D${mon.def}` : isSeen ? "gesichtet" : "unbekannt"), dexNowKeys().includes(k) && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#96590c",
        fontFamily: TXT_FONT, fontSize: FT(12)
      }
    }, "⏳ jetzt unterwegs")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: eCaught ? "#7040b4" : "#66748f",
        fontSize: F(13)
      }
    }, "➜"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        filter: eCaught ? `drop-shadow(0 2px 2px rgba(48,40,92,.22))` : "brightness(0) opacity(0.4)"
      }
    }, eCaught ? /*#__PURE__*/React.createElement(MonSprite, {
      monKey: ek,
      size: 40
    }) : /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 26,
        color: "#66748f"
      }
    }, "✨")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: eCaught ? lookInk(emon.color) : "#5a6a8c",
        fontFamily: TXT_FONT, fontSize: FT(13)
      }
    }, eCaught ? emon.name : "???"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#5a6a8c",
        fontFamily: TXT_FONT, fontSize: FT(12),
        textAlign: "center",
        lineHeight: 1.4
      }
    }, eCaught ? `${emon.type} · HP${emon.maxHp} A${emon.atk} D${emon.def}` : emon ? "Lv3 → entwickeln" : "keine Entwicklung")), dexOpen === k && /*#__PURE__*/React.createElement("div", {
      style: {
        flexBasis: "100%",
        marginTop: 4,
        paddingTop: 6,
        borderTop: "1px solid #d9c49c",
        color: "#5a6a8c",
        fontFamily: TXT_FONT, fontSize: FT(13),
        lineHeight: 1.9
      }
    }, isCaught ? (DEX_INFO[k] || "") : isSeen ? "Gesichtet – fang es, um den Steckbrief freizuschalten." : "Noch nie gesichtet.", /*#__PURE__*/React.createElement("br", null), "Fundorte: ", isSeen ? dexLocations(k).join(" · ") || "unbekannt" : "???", (MONS[k].catch || 0) > 0 && isCaught ? ` · Fangrate ${MONS[k].catch}%` : "", isCaught && ((player.catchLog || {})[k] || 0) > 0 ? " · Gefangen: " + player.catchLog[k] + "×" : "", isCaught && (player.fishRecords || {})[k] ? " · 📏 Angelrekord: " + fmtCm(player.fishRecords[k]) : "", !isCaught && onWish && (() => {
      const wl = player.wishList || [];
      const on = wl.includes(k);
      const full = !on && wl.length >= WISH_MAX;
      return React.createElement("div", { style: { marginTop: 6 } },
        React.createElement("button", { disabled: full, onClick: e => { e.stopPropagation(); AUDIO.sfx("click"); onWish(k); }, style: { ...G(on ? "#fde4da" : "#d6eefb", on ? "#b8362f" : full ? "#66748f" : "#23709b"), fontSize: F(10), padding: "5px 8px", opacity: full ? .5 : 1 } }, on ? "📌 Von der Merkliste nehmen" : full ? "📌 Merkliste voll (" + WISH_MAX + ")" : "📌 Auf die Merkliste"));
    })()));
  })), (() => {
    const wCaught = caught.includes("walox");
    const ready = (player.team || []).some(m => (m.level || 1) >= MAXLV);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        padding: 10,
        borderRadius: 13,
        background: wCaught ? "#e2f1fa" : "#efe6d2",
        border: `1px solid ${wCaught ? "#187a8c" : "#155e75"}`,
        display: "flex",
        alignItems: "center",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        filter: wCaught ? "drop-shadow(0 3px 3px rgba(48,40,92,.22))" : "brightness(.3) opacity(.6)"
      }
    }, /*#__PURE__*/React.createElement(MonSprite, {
      monKey: "walox",
      size: 52
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: wCaught ? "#187a8c" : "#5a6a8c",
        fontSize: F(12)
      }
    }, "★ ", wCaught ? "Walox" : "???", " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#56647f",
        fontFamily: TXT_FONT, fontSize: FT(13)
      }
    }, "Legendär")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#5a6a8c",
        fontFamily: TXT_FONT, fontSize: FT(13),
        marginTop: 3,
        lineHeight: 1.6
      }
    }, wCaught ? "Der legendäre Wal des Bodensees – bezwungen!" : ready ? "Erwacht in der Seemitte. Stelle dich ihm – er ist gewaltig!" : "Bring ein Aquariummon auf Lv3, um ihn herauszufordern.")));
  })()), tab === "baits" && /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 600
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#1f6f95",
      fontSize: F(11),
      textAlign: "center",
      marginBottom: 8
    }
  }, "KÖDER-SAMMLUNG — ", baits.length, "/", Object.keys(BAITS).length), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#66748f",
      fontFamily: TXT_FONT, fontSize: FT(13),
      textAlign: "center",
      marginBottom: 10
    }
  }, "Jeder besiegte Arena-Boss schenkt einen Köder.", /*#__PURE__*/React.createElement("br", null), "Köder erhöhen deine Fang-Chance beim Angeln."), Object.keys(BAITS).map(bk => {
    const b = BAITS[bk];
    const have = baits.includes(bk);
    return /*#__PURE__*/React.createElement("div", {
      key: bk,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 7,
        padding: 8,
        background: have ? "#fffaf0" : "#efe6d2",
        border: `1px solid ${have ? b.col + "55" : "#d9d2c2"}`,
        borderRadius: 12,
        opacity: have ? 1 : .5
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 24,
        filter: have ? "none" : "grayscale(1) opacity(.5)"
      }
    }, have ? b.ico : "🔒"), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: have ? lookInk(b.col) : "#5a6a8c",
        fontSize: F(11)
      }
    }, have ? b.name : "???"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#5a6a8c",
        fontFamily: TXT_FONT, fontSize: FT(13),
        marginTop: 2
      }
    }, have ? `+${b.bonus}% Fang · von ${b.by}` : `besiege ${b.by}`)), have && /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#2c7a45",
        fontSize: F(13)
      }
    }, "✓"));
  })), tab === "log" && (() => {
    const J = player.journal || [];
    const E = React.createElement;
    let last = "";
    return E("div", { style: { width: "100%", maxWidth: 600 } },
      E("div", { style: { color: "#96590c", fontSize: F(11), textAlign: "center", marginBottom: 4 } }, "📔 ABENTEUER-TAGEBUCH"),
      E("div", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, J.length ? "Die letzten " + J.length + " Erlebnisse am See (höchstens " + JOURNAL_MAX + ")." : "Noch leer – fang neue Aquariummon, besiege Arenen und sammle Erfolge, dann füllen sich die Seiten."),
      J.map((e, i) => {
        const head = e.d !== last;
        last = e.d;
        return E(React.Fragment, { key: i },
          head && E("div", { style: { color: "#1f6f95", fontFamily: TXT_FONT, fontSize: FT(13), margin: "8px 0 4px", borderBottom: "1px solid #d9d2c2", paddingBottom: 3 } }, "📅 ", fmtDay(e.d)),
          E("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "4px 6px", color: "#3f4d6b", fontFamily: TXT_FONT, fontSize: FT(13), lineHeight: 1.6 } },
            E("span", { style: { fontSize: 14 } }, e.ico), E("span", null, e.t)));
      }));
  })(), tab === "ach" && (() => {
    const got = achUnlocked(player);
    const open = achOpen(player);
    const claimed = player.achClaimed || [];
    return React.createElement("div", { style: { width: "100%", maxWidth: 600 } },
      React.createElement("div", { style: { color: "#96590c", fontSize: F(11), textAlign: "center", marginBottom: 4 } }, "ERFOLGE — ", got.length, "/", ACHIEVEMENTS.length),
      React.createElement("div", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, "💰 Jeder Erfolg bringt ", ACH_REWARD, " Perlen.", open.length ? " Offen: " + open.length + " (" + open.length * ACH_REWARD + " Perlen)" : " Alle Belohnungen abgeholt."),
      (() => { const nx = achNext(player); return nx && React.createElement("div", { style: { color: "#1f6f95", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, "🎯 Fast geschafft: ", nx.a.ico, " ", nx.a.name, " (", nx.pr[0], "/", nx.pr[1], ")"); })(),
      open.length > 1 && onClaimAch && React.createElement("div", { style: { textAlign: "center", marginBottom: 8 } },
        React.createElement("button", { onClick: () => onClaimAch(open), style: { ...G("#fff0c4", "#96590c"), fontSize: F(10), padding: "6px 10px" } }, "💰 Alle abholen (+", open.length * ACH_REWARD, ")")),
      ACHIEVEMENTS.map(a => {
        const on = got.includes(a.id);
        return React.createElement("div", { key: a.id, style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 7, padding: 8, background: on ? "#fff3cf" : "#efe6d2", border: `1px solid ${on ? "#96590c55" : "#d9d2c2"}`, borderRadius: 12, opacity: on ? 1 : .55 } },
          React.createElement("div", { style: { fontSize: 22, filter: on ? "none" : "grayscale(1) opacity(.5)" } }, on ? a.ico : "🔒"),
          React.createElement("div", { style: { flex: 1 } },
            React.createElement("div", { style: { color: on ? "#96590c" : "#5a6a8c", fontSize: F(11) } }, a.name),
            React.createElement("div", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), marginTop: 2 } }, a.desc),
            on && onTitle && React.createElement("button", { onClick: () => { AUDIO.sfx("click"); onTitle(player.title === a.id ? "" : a.id); }, title: player.title === a.id ? "Titel ablegen" : "Als Ehrentitel tragen", style: { ...G(player.title === a.id ? "#fff0c4" : "#efe6d2", player.title === a.id ? "#96590c" : "#56647f"), fontSize: F(10), padding: "3px 6px", marginTop: 4 } }, player.title === a.id ? "🏷️ Dein Titel ✓" : "🏷️ Als Titel tragen"),
            !on && (() => { const pr = achProgress(player, a.id); return pr && React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 5, marginTop: 4 } },
              React.createElement("div", { style: { flex: 1, height: 4, background: "#d9d2c2", borderRadius: 2, overflow: "hidden" } },
                React.createElement("div", { style: { width: (pr[0] / pr[1] * 100) + "%", height: "100%", background: "#23709b" } })),
              React.createElement("span", { style: { color: "#1f6f95", fontFamily: TXT_FONT, fontSize: FT(13) } }, pr[0], "/", pr[1])); })()),
          on && !claimed.includes(a.id) && onClaimAch ? React.createElement("button", { onClick: () => onClaimAch([a.id]), style: { ...G("#fff0c4", "#96590c"), fontSize: F(10), padding: "5px 7px" } }, "+", ACH_REWARD, " 💰") : on && React.createElement("span", { style: { color: "#2c7a45", fontSize: F(13) } }, "✓"));
      }));
  })(), tab === "atlas" && (() => {
    const E = React.createElement;
    return E("div", { style: { width: "100%", maxWidth: 600 } },
      E("div", { style: { color: "#23709b", fontSize: F(11), textAlign: "center", marginBottom: 4 } }, "BODENSEE-ATLAS"),
      E("div", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", marginBottom: 4 } }, "Orte, Wahrzeichen und die Aquariummon, die dort leben."),
      E("div", { style: { color: "#2c7a45", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", marginBottom: 8 } }, "🧭 Wahrzeichen entdeckt: ", LANDMARK_IDS.filter(id => (player.landmarks || []).includes(id)).length, "/", LANDMARKS_TOTAL, " – geh in den Städten nah heran!"),
      E("div", { style: { color: "#2f5fae", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, weatherNow().ico, " Wetter-Gäste (", weatherNow().name, "): ", weatherGuests().length ? weatherGuests().map(k => caught.includes(k) ? "✓ " + MONS[k].name : seen.includes(k) ? "👁 " + MONS[k].name : "❓ ???").join("  ·  ") : weatherNow().id === "schnee" ? "keine – dafür größere Fänge beim Angeln (+10 %)" : "keine"),
      E("div", { style: { color: "#96590c", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, (TIME_ICO[dayPhase().name] || "") + " Tageszeit-Gäste (" + dayPhase().name + "): ", timeGuests().length ? timeGuests().map(k => caught.includes(k) ? "✓ " + MONS[k].name : seen.includes(k) ? "👁 " + MONS[k].name : "❓ ???").join("  ·  ") : "tagsüber keine – abends, nachts und morgens schauen!"),
      E("div", { style: { color: "#7040b4", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, (() => { const mp = moonPhase(); return mp.ico + " Mond: " + mp.name + (mp.full ? " – in der Dämmerung und nachts sind alle Tageszeit-Gäste unterwegs!" : " · nächster Vollmond in " + mp.daysToFull + (mp.daysToFull === 1 ? " Tag" : " Tagen") + " (dann nachts alle Tageszeit-Gäste)"); })()),
      E("div", { style: { color: isWeekend() ? "#a8366f" : "#56647f", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, weekendText()),
      E("div", { style: { color: "#1f6f95", fontFamily: TXT_FONT, fontSize: FT(13), textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, "🔮 Wetterbericht: ", [0, 1, 2, 3].map(i => { const d = new Date(Date.now() + i * 3 * 3600 * 1000); const w = weatherNow(d); return (i === 0 ? "jetzt" : Math.floor(d.getHours() / 3) * 3 + " Uhr") + " " + w.ico + " " + w.name; }).join("  ·  ")),
      CITIES.map(c => {
        const marks = cityMarks(c.id).map(m => m.label).filter(Boolean);
        const bk = c.bait ? BAITS[c.bait] : null;
        const won = bk ? baits.includes(c.bait) : false;
        return E("div", { key: c.id, style: { marginBottom: 8, padding: 8, background: "#fffaf0", border: "1px solid #23709b55", borderRadius: 12 } },
          E("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            E("span", { style: { color: "#23709b", fontSize: F(11) } }, "📍 ", c.name,
              onFerry && ferryOk(player, c) && (here === c.id ? E("span", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), marginLeft: 6 } }, "(du bist hier)") : E("button", {
                onClick: () => onFerry(c.id),
                disabled: (player.perlen || 0) < ferryCost(player, c),
                title: "Mit der Fähre nach " + c.name,
                style: { ...G("#fffaf0", "#23709b"), fontSize: F(10), padding: "3px 5px", marginLeft: 6, opacity: (player.perlen || 0) < ferryCost(player, c) ? .4 : 1 }
              }, "⛴️ Fähre ", ferryCost(player, c) ? "💰" + ferryCost(player, c) : "gratis")),
              onHome && ferryOk(player, c) && E("button", {
                onClick: () => { AUDIO.sfx("click"); onHome(player.homeCity === c.id ? "" : c.id); },
                title: player.homeCity === c.id ? "Heimathafen aufgeben" : "Zum Heimathafen machen",
                style: { ...G(player.homeCity === c.id ? "#fff0c4" : "#fffaf0", player.homeCity === c.id ? "#96590c" : "#5a6a8c"), fontSize: F(10), padding: "3px 5px", marginLeft: 4 }
              }, player.homeCity === c.id ? "🏠 Heimathafen" : "🏠")),
            bk ? E("span", { style: { color: won ? "#2c7a45" : "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13) } }, won ? bk.ico + " " + bk.name + " ✓" + (((player.arenaWins || {})[c.id] || 0) > 0 ? " · 🏟️ " + player.arenaWins[c.id] + " Siege" : "") + (rematchReady(player, c.id) ? " · Revanche-Bonus 💰" + REMATCH_BONUS : "") : "Boss: " + c.boss.name) : E("span", { style: { color: "#b8362f", fontFamily: TXT_FONT, fontSize: FT(13) } }, "Rivale: " + c.boss.name)),
          cityMarks(c.id).length > 0 && E("div", { style: { color: "#96590c", fontFamily: TXT_FONT, fontSize: FT(13), marginTop: 4, lineHeight: 1.8 } }, "🏛️ ", cityMarks(c.id).map(m => ((player.landmarks || []).includes(c.id + ":" + m.kind) ? "✓ " : "❓ ") + ((player.landmarks || []).includes(c.id + ":" + m.kind) ? m.label : "???")).join(" · ")),
          cityMarks(c.id).filter(m => (player.landmarks || []).includes(c.id + ":" + m.kind) && LANDMARK_FACTS[c.id + ":" + m.kind]).map(m => E("div", { key: m.kind, style: { color: "#5a4ab8", fontFamily: TXT_FONT, fontSize: FT(13), marginTop: 4, lineHeight: 1.8 } }, "💡 ", m.label, ": ", LANDMARK_FACTS[c.id + ":" + m.kind])),
          E("div", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), marginTop: 4, lineHeight: 1.8 } }, "Wild: ", c.wild.map(k => caught.includes(k) ? "✓ " + MONS[k].name : seen.includes(k) ? "👁 " + MONS[k].name : "❓ ???").join("  ·  ")));
      }));
  })(), tab === "opts" && React.createElement(OptionsTab, {
    player, onImport, set, musicOn, sfxOn, vol, onFast, playJuke, jukeNow,
    toggleMusic: () => {
      const n = !musicOn;
      setMusicOn(n);
      AUDIO.setMusic(n);
      onAudio && onAudio(n, sfxOn);
    },
    toggleSfx: () => {
      const n = !sfxOn;
      setSfxOn(n);
      AUDIO.setSfx(n);
      onAudio && onAudio(musicOn, n);
    },
    pickVol: n => {
      setVol(n);
      AUDIO.setVolume(n);
      onVolume && onVolume(n);
    }
  })));
}
/* Optionen: alles, was Bedienung und Ton betrifft, an einer Stelle */
function OptionsTab({ player, onImport, set, musicOn, sfxOn, vol, onFast, playJuke, jukeNow, toggleMusic, toggleSfx, pickVol }) {
  const E = React.createElement;
  const choice = (on, lbl, fn, key) => E("button", {
    key: key || lbl,
    "aria-pressed": on,
    onClick: () => { fn(); AUDIO.sfx("click"); },
    style: optBtn(on)
  }, lbl);
  const row = (title, help, ...kids) => E("div", { style: { padding: "10px 0", borderBottom: "1px solid #e2f1fa" } },
    E("div", { style: { ...TXT(15), fontWeight: 600, color: "#1d2c4d" } }, title),
    help && E("div", { style: { ...TXT(13), color: "#5a6a8c" } }, help),
    E("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 7 } }, ...kids));
  const head = t => E("div", { style: { color: "#1f6f95", fontSize: F(12), marginTop: 14 } }, t);
  const pick = (k, list) => list.map(([v, lbl]) => choice(set[k] === v, lbl, () => SETTINGS.set(k, v)));
  const heard = (player.jukebox || []).length;
  return E("div", { style: { width: "100%", maxWidth: 600 } },
    head("ANZEIGE"),
    row("Schriftgröße", null, ...pick("text", [[1, "Normal"], [1.2, "Groß"], [1.4, "Sehr groß"]])),
    row("Grafikstil", "Jederzeit umschaltbar. Klassisch ist die Grafik bis Version 0.64.", ...pick("look", [["buch", "Bilderbuch"], ["alt", "Klassisch"]])),
    row("Grafik", "Sparsam: weniger fein, dafür flüssiger auf älteren Geräten.", ...pick("gfx", [["voll", "Voll"], ["sparsam", "Sparsam"]])),
    LOOK.on && canUse3D() && row("Tauchen", null, ...pick("dive", [["2d", "Gemalt"], ["3d", "3D (alter Stil)"]])),
    head("STEUERUNG"),
    row("Steuerkreuz auf dem Bildschirm", "Automatisch: erscheint, sobald du den Bildschirm berührst.", ...pick("pad", [["auto", "Automatisch"], ["an", "Immer"], ["aus", "Aus"]])),
    row("Seite", null, ...pick("padSide", [["left", "Links"], ["right", "Rechts"]])),
    row("Größe", null, ...pick("padSize", [[1, "Normal"], [1.3, "Groß"]])),
    row("Kampftempo", null, choice(!player.battleFast, "Normal", () => onFast(false)), choice(!!player.battleFast, "Schnell", () => onFast(true))),
    E("div", { style: { ...TXT(13), color: "#56647f", padding: "10px 0" } },
      E("div", null, "👆 Touch: Steuerkreuz. Der Daumen kann liegen bleiben und die Richtung wechseln, auch schräg."),
      E("div", null, "⌨️ Tastatur: Pfeile oder WASD laufen und wählen aus, Enter bestätigt, Esc öffnet das Menü und geht zurück."),
      E("div", null, "🎮 Gamepad: Stick oder Steuerkreuz, A bestätigt, B geht zurück, Start öffnet das Menü, LB/RB wechseln den Reiter.")),
    head("TON"),
    row("Musik", null, choice(musicOn, "An", () => musicOn || toggleMusic(), "m1"), choice(!musicOn, "Aus", () => musicOn && toggleMusic(), "m0")),
    row("Geräusche", null, choice(sfxOn, "An", () => sfxOn || toggleSfx(), "s1"), choice(!sfxOn, "Aus", () => sfxOn && toggleSfx(), "s0")),
    row("Lautstärke", null, ...[.25, .5, .75, 1].map(n => choice(Math.abs(n - vol) < .01, n * 100 + " %", () => pickVol(n)))),
    row("🎶 Musikbox", musicOn ? "Gehört: " + heard + "/" + JUKEBOX.length + ". Nach dem Schließen läuft wieder die passende Musik." : "Musik ist aus. Schalte sie oben an, um etwas zu hören.",
      ...JUKEBOX.map(([k, lbl, ok]) => {
        const open = ok(player);
        return E("button", { key: k, disabled: !open || !musicOn, onClick: () => playJuke(k),
          style: { ...TXT(14), minHeight: 42, padding: "6px 12px", borderRadius: 13, background: jukeNow === k ? "#eee4fb" : "#fffaf0", border: "1px solid " + (jukeNow === k ? "#5a35a0" : "#d9c49c"), color: jukeNow === k ? "#5a35a0" : "#56647f", opacity: open && musicOn ? 1 : .5 }
        }, open ? (jukeNow === k ? "▶ " : "") + lbl : "🔒 ???");
      })),
    head("SPIELSTAND"),
    E(TransferPanel, { save: { ...player, owX: OW.pos.x, owY: OW.pos.y, owFacing: OW.facing }, onImport }),
    APP.possible() && head("APP"),
    E(InstallInfo),
    E("div", { style: { ...TXT(13), color: "#56647f", textAlign: "center", marginTop: 14 } }, "AquariumMon ", VERSION_LABEL, " · ",
      // Volle Adresse, damit der Link auch in Archivkopien und heruntergeladenen Dateien stimmt
      E("a", { href: "https://maofoso.github.io/aquariummon/datenschutz.html", target: "_blank", rel: "noopener", style: { display: "inline-block", color: "#1f6f95", padding: 10 } }, "Datenschutz")));
}
