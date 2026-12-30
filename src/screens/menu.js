
/* ═══════════════════════════════════════════════════ MENU + DEX ═══ */
const G = (bg, col, x = {}) => ({
  background: bg,
  border: `1px solid ${col}`,
  color: col,
  fontFamily: "'Press Start 2P',monospace",
  fontSize: "clamp(5px,1.1vw,9px)",
  padding: "8px 10px",
  cursor: "pointer",
  lineHeight: 1.5,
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
  onHome
}) {
  const [musicOn, setMusicOn] = useState(AUDIO.musicOn);
  const [vol, setVol] = useState(AUDIO.volume);
  const [jukeOpen, setJukeOpen] = useState(false);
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
    style: { width: 86, fontFamily: "inherit", fontSize: "clamp(5px,.9vw,8px)", background: "#020c18", color: "#e0f2fe", border: "1px solid #38bdf8", padding: "2px 3px" }
  }), React.createElement("button", {
    onClick: nickSave,
    title: "Spitzname speichern (leer = Artname)",
    style: { ...G("#041a0c", "#4ade80"), fontSize: "clamp(4px,.8vw,7px)", padding: "2px 4px" }
  }, "✓")) : React.createElement("span", null, m.nick || m.name, m.nick ? React.createElement("span", {
    style: { color: "#64748b", fontSize: "clamp(4px,.7vw,6px)" }
  }, " (", m.name, ")") : null, " ", React.createElement("button", {
    onClick: () => setNickEdit({ loc, i, val: m.nick || "" }),
    title: "Spitzname vergeben",
    "aria-label": "Spitzname vergeben",
    style: { background: "none", border: "none", cursor: "pointer", padding: 0, fontSize: "clamp(5px,.9vw,8px)" }
  }, "✏️"), " ", React.createElement("button", {
    onClick: () => onPartner && onPartner(loc, i),
    title: m.partner ? "Partner (+20 % EP) – erneut tippen zum Abwählen" : "Als Partner wählen (+20 % EP)",
    "aria-label": m.partner ? "Partner abwählen" : "Als Partner wählen",
    style: { background: "none", border: "none", cursor: "pointer", padding: 0, fontSize: "clamp(5px,.9vw,8px)", opacity: m.partner ? 1 : .45 }
  }, m.partner ? "❤️" : "🤍"));
  async function doSave() {
    await onSave();
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }
  const caught = player.caught || [];
  const seen = player.seen || [];
  const baits = player.baits || [];
  const tabBtn = (id, lbl) => /*#__PURE__*/React.createElement("button", {
    onClick: () => setTab(id),
    style: {
      ...G(tab === id ? "#062040" : "#020c18", tab === id ? "#38bdf8" : "#334155"),
      fontSize: "clamp(5px,1vw,8px)",
      padding: "7px 9px"
    }
  }, lbl);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(2,12,24,.96)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      zIndex: 200,
      padding: 14,
      gap: 10,
      overflowY: "auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#38bdf8",
      fontSize: "clamp(8px,1.5vw,12px)",
      marginTop: 4
    }
  }, "📋 ", player.name, titleOf(player) && React.createElement("span", { style: { color: "#fbbf24", fontSize: "clamp(5px,.9vw,8px)", marginLeft: 6 } }, "🏷️ ", titleOf(player))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, tabBtn("team", "TEAM"), tabBtn("items", "🎒"), tabBtn("dex", "📖 SEEBUCH"), tabBtn("baits", "🪝"), tabBtn("ach", achOpen(player).length ? "🏅🔴" : "🏅"), tabBtn("atlas", "🗺️"), tabBtn("log", "📔")), tab === "team" && /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 360,
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: "clamp(5px,.9vw,8px)",
      textAlign: "center"
    }
  }, "AKTIVES TEAM (", player.team.length, "/3) — #1 startet den Kampf"), onTrain && React.createElement("div", {
    style: { color: "#94a3b8", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", lineHeight: 1.8 }
  }, "🏋️ Training: +", TRAIN_XP, " EP für 💰", TRAIN_COST, " · heute noch ", Math.max(0, trainLeft(player)), "×"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#041624",
      border: "1px solid #0e2a4a",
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
        background: i === 0 ? "#062040" : "transparent",
        borderRadius: 4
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
        ...G("#0a1420", "#7dd3fc"),
        fontSize: "clamp(5px,1vw,9px)",
        padding: "2px 5px",
        opacity: i === 0 ? .25 : 1,
        lineHeight: 1
      }
    }, "▲"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: i === 0 ? "#fbbf24" : "#475569",
        fontSize: "clamp(5px,.9vw,8px)"
      }
    }, i + 1), /*#__PURE__*/React.createElement("button", {
      onClick: () => i < player.team.length - 1 && onReorder && onReorder(i, i + 1),
      disabled: i === player.team.length - 1,
      style: {
        ...G("#0a1420", "#7dd3fc"),
        fontSize: "clamp(5px,1vw,9px)",
        padding: "2px 5px",
        opacity: i === player.team.length - 1 ? .25 : 1,
        lineHeight: 1
      }
    }, "▼")), /*#__PURE__*/React.createElement("div", {
      style: {
        filter: (m.shiny ? SHINY_FILTER : "") + `drop-shadow(0 0 5px ${m.color})`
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
        color: m.color,
        fontSize: "clamp(5px,.9vw,8px)"
      }
    }, m.shiny ? "✨ " : "", nickEl("team", i, m), " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#fbbf24"
      }
    }, "Lv", m.level || 1), vetEl(m)), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 88,
        height: 5,
        background: "#0e1a2a",
        borderRadius: 3,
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
        background: "#0e1a2a",
        borderRadius: 2,
        marginTop: 2,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: "100%",
        width: `${pct}%`,
        background: "#a78bfa"
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#475569",
        fontSize: "clamp(4px,.7vw,6px)",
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
        ...G("#12082a", "#c084fc"),
        fontSize: "clamp(4px,.8vw,7px)",
        padding: "5px 6px"
      }
    }, "✨ Entw."), onTrain && (m.level || 1) < MAXLV && React.createElement("button", {
      onClick: () => onTrain(i),
      disabled: trainLeft(player) <= 0 || (player.perlen || 0) < TRAIN_COST,
      title: "Training: +" + TRAIN_XP + " EP für 💰" + TRAIN_COST + " (noch " + Math.max(0, trainLeft(player)) + "× heute)",
      style: {
        ...G("#04121f", "#fbbf24"),
        fontSize: "clamp(4px,.8vw,7px)",
        padding: "5px 6px",
        opacity: trainLeft(player) <= 0 || (player.perlen || 0) < TRAIN_COST ? .35 : 1
      }
    }, "🏋️ 💰", TRAIN_COST), player.team.length > 1 && /*#__PURE__*/React.createElement("button", {
      onClick: () => onToBox && onToBox(i),
      style: {
        ...G("#1a0a0a", "#f87171"),
        fontSize: "clamp(4px,.8vw,7px)",
        padding: "5px 6px"
      }
    }, "↓ Box")));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: "clamp(5px,.9vw,8px)",
      textAlign: "center"
    }
  }, "BOX (", (player.box || []).length, "/", BOX_MAX, ")"), (player.box || []).length > 1 && React.createElement("div", {
    style: { display: "flex", gap: 5, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }
  }, React.createElement("span", { style: { color: "#475569", fontSize: "clamp(4px,.7vw,6px)" } }, "Sortieren:"), BOX_SORTS.map(([id, lbl]) => React.createElement("button", {
    key: id,
    onClick: () => { setRelIdx(null); setNickEdit(null); onSortBox && onSortBox(id); },
    style: { ...G("#020c18", "#7dd3fc"), fontSize: "clamp(4px,.75vw,7px)", padding: "4px 6px" }
  }, lbl))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#041624",
      border: "1px solid #0e2a4a",
      padding: 10,
      minHeight: 30
    }
  }, (player.box || []).length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#334155",
      fontSize: "clamp(4px,.8vw,7px)",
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
      filter: (m.shiny ? SHINY_FILTER : "") + `drop-shadow(0 0 4px ${m.color})`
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
      color: m.color,
      fontSize: "clamp(5px,.9vw,8px)"
    }
  }, m.shiny ? "✨ " : "", nickEl("box", i, m), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#fbbf24"
    }
  }, "Lv", m.level || 1), vetEl(m)), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#475569",
      fontSize: "clamp(4px,.7vw,6px)",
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
      ...G("#12082a", "#c084fc"),
      fontSize: "clamp(4px,.8vw,7px)",
      padding: "5px 6px"
    }
  }, "✨ Entw."), /*#__PURE__*/React.createElement("button", {
    onClick: () => player.team.length < 3 && onToTeam && onToTeam(i),
    disabled: player.team.length >= 3,
    style: {
      ...G("#041a0c", "#4ade80"),
      fontSize: "clamp(4px,.8vw,7px)",
      padding: "5px 6px",
      opacity: player.team.length >= 3 ? .4 : 1
    }
  }, "↑ Team"), relIdx === i ? /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      onRelease && onRelease(i);
      setRelIdx(null);
    },
    style: {
      ...G("#2a0808", "#f87171"),
      fontSize: "clamp(4px,.8vw,7px)",
      padding: "5px 6px"
    }
  }, "Sicher?") : /*#__PURE__*/React.createElement("button", {
    onClick: () => setRelIdx(i),
    style: {
      ...G("#1a0a0a", "#9a3412"),
      fontSize: "clamp(4px,.8vw,7px)",
      padding: "5px 6px"
    }
  }, "✕ Frei"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#334155",
      fontSize: "clamp(4px,.7vw,7px)",
      textAlign: "center"
    }
  }, "🎣 ", player.rods, " Angelwürfe · Team max 3 · Box max ", BOX_MAX)), tab === "items" && /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 360
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fbbf24",
      fontSize: "clamp(6px,1.1vw,9px)",
      textAlign: "center",
      marginBottom: 8
    }
  }, "💰 ", player.perlen || 0, " Perlen · 🎣 ", player.rods || 0, " Würfe"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#86efac",
      fontSize: "clamp(4px,.7vw,6px)",
      textAlign: "center",
      marginBottom: 8,
      lineHeight: 1.8
    }
  }, "📅 Tagesserie: ", player.dailyStreak || 0, (player.dailyStreak || 0) === 1 ? " Tag" : " Tage", " · Geschenk ", player.dailyLast === todayStr() ? "heute abgeholt ✓" : "wartet auf dich", " · Tag 3: 🧪 · Tag 7: 💫"), planCard(player, onPlan), adventCard(player, onAdvent), questCard(player), quizCard(player, onQuiz), bottleCard(player), React.createElement(SkipGame, { player, onThrow: onSkip }), onDig && React.createElement(ShellGame, { player, onDig }), statsCard(player), Object.keys(ITEMS).filter(k => ((player.items || {})[k] || 0) > 0).length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#334155",
      fontSize: "clamp(4px,.8vw,7px)",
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
        background: "#0f1409",
        border: "1px solid #3f3a14",
        borderRadius: 5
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
        color: it.key ? "#67e8f9" : "#fbbf24",
        fontSize: "clamp(5px,.9vw,8px)"
      }
    }, it.name, it.key ? "" : ` ×${n}`), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#78716c",
        fontSize: "clamp(3.5px,.65vw,6px)",
        marginTop: 2
      }
    }, it.desc)), it.healAll && /*#__PURE__*/React.createElement("button", {
      onClick: () => onUseItem && onUseItem(k, 0),
      disabled: !player.team.some(m => m.hp > 0 && m.hp < m.maxHp),
      title: player.team.some(m => m.hp > 0 && m.hp < m.maxHp) ? "" : "Niemand braucht Heilung.",
      style: {
        ...G("#141004", "#fbbf24"),
        fontSize: "clamp(4px,.8vw,7px)",
        padding: "5px 7px",
        opacity: player.team.some(m => m.hp > 0 && m.hp < m.maxHp) ? 1 : .4
      }
    }, "Benutzen"), it.rods && /*#__PURE__*/React.createElement("button", {
      onClick: () => onUseItem && onUseItem(k, 0),
      style: {
        ...G("#141004", "#fbbf24"),
        fontSize: "clamp(4px,.8vw,7px)",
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
        color: "#44403c",
        fontSize: "clamp(3.5px,.65vw,6px)"
      }
    }, it.heal ? "Niemand braucht Heilung." : "Niemand ist K.O."), targets.map(({
      m,
      i
    }) => /*#__PURE__*/React.createElement("button", {
      key: i,
      onClick: () => onUseItem && onUseItem(k, i),
      style: {
        ...G("#0a1420", "#7dd3fc"),
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "3px 6px",
        fontSize: "clamp(3.5px,.7vw,6px)"
      }
    }, /*#__PURE__*/React.createElement(MonSprite, {
      monKey: m.key,
      size: 16
    }), m.hp, "/", m.maxHp))), it.catchBonus && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#44403c",
        fontSize: "clamp(3.5px,.65vw,6px)",
        marginTop: 4
      }
    }, "Nur im Kampf gegen wilde Aquariummon."));
  })), tab === "dex" && /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 390
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: "clamp(5px,.9vw,8px)",
      textAlign: "center",
      marginBottom: 3
    }
  }, "SEEBUCH — ", BASE_KEYS.filter(k => caught.includes(k)).length, "/", BASE_KEYS.length, " gefangen"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#475569",
      fontSize: "clamp(4px,.7vw,6px)",
      textAlign: "center",
      marginBottom: 8
    }
  }, "Entwicklungen: ", EVOLVED_KEYS.filter(k => caught.includes(k)).length, "/", EVOLVED_KEYS.length, " freigeschaltet · ✨ Schillernde: ", player.shinyCount || 0, " · 🎯 Fänge: ", player.catchTotal || 0, isWeekend() ? /*#__PURE__*/React.createElement("div", {
    style: { color: "#f0abfc", marginTop: 3 }
  }, "✨ Wochenend-Glück: heute doppelte Chance auf Schillernde!") : null), (() => {
    const cnt = dexCount(player);
    const got = player.dexRewards || [];
    const nxt = DEX_MILESTONES.find(m => !got.includes(m.n));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#fcd34d",
        fontSize: "clamp(4px,.7vw,6px)",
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
        ...G(dexFilter === id ? "#062040" : "#020c18", dexFilter === id ? "#38bdf8" : "#334155"),
        fontSize: "clamp(4px,.7vw,6px)",
        padding: "5px 7px"
      }
    }, lbl, " (", n, ")")));
  })(), (() => {
    const now = dexNowKeys();
    const list = BASE_KEYS.filter(k => dexFilter === "gefangen" ? caught.includes(k) : dexFilter === "fehlt" ? !caught.includes(k) : dexFilter === "jetzt" ? now.includes(k) : dexFilter === "wunsch" ? (player.wishList || []).includes(k) : true);
    return list.length ? null : /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#64748b",
        fontSize: "clamp(4px,.7vw,6px)",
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
      onClick: () => {
        AUDIO.sfx("click");
        setDexOpen(o => o === k ? null : k);
      },
      style: {
        flexWrap: "wrap",
        cursor: "pointer",
        background: isCaught ? "#041828" : "#0a0e16",
        border: `1px solid ${isCaught ? mon.color + "55" : "#1e293b"}`,
        borderRadius: 6,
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
        width: 78
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        filter: isCaught ? `drop-shadow(0 0 5px ${mon.color})` : "brightness(0) opacity(0.45)"
      }
    }, isSeen ? /*#__PURE__*/React.createElement(MonSprite, {
      monKey: k,
      size: 38
    }) : /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 26,
        color: "#1e293b"
      }
    }, "❓")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: isCaught ? mon.color : "#475569",
        fontSize: "clamp(4.5px,.8vw,7px)"
      }
    }, isSeen ? mon.name : "???"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#475569",
        fontSize: "clamp(3.5px,.6vw,5.5px)",
        textAlign: "center",
        lineHeight: 1.4
      }
    }, isCaught ? `HP${mon.maxHp} A${mon.atk} D${mon.def}` : isSeen ? "gesichtet" : "unbekannt"), dexNowKeys().includes(k) && /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#fbbf24",
        fontSize: "clamp(3.5px,.6vw,5.5px)"
      }
    }, "⏳ jetzt unterwegs")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: eCaught ? "#c084fc" : "#1e293b",
        fontSize: "clamp(7px,1.3vw,11px)"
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
        filter: eCaught ? `drop-shadow(0 0 6px ${emon.color})` : "brightness(0) opacity(0.4)"
      }
    }, eCaught ? /*#__PURE__*/React.createElement(MonSprite, {
      monKey: ek,
      size: 40
    }) : /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 26,
        color: "#1e293b"
      }
    }, "✨")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: eCaught ? emon.color : "#475569",
        fontSize: "clamp(4.5px,.8vw,7px)"
      }
    }, eCaught ? emon.name : "???"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#475569",
        fontSize: "clamp(3.5px,.6vw,5.5px)",
        textAlign: "center",
        lineHeight: 1.4
      }
    }, eCaught ? `${emon.type} · HP${emon.maxHp} A${emon.atk} D${emon.def}` : emon ? "Lv3 → entwickeln" : "keine Entwicklung")), dexOpen === k && /*#__PURE__*/React.createElement("div", {
      style: {
        flexBasis: "100%",
        marginTop: 4,
        paddingTop: 6,
        borderTop: "1px solid #1e3a5a",
        color: "#94a3b8",
        fontSize: "clamp(4px,.7vw,6px)",
        lineHeight: 1.9
      }
    }, isCaught ? (DEX_INFO[k] || "") : isSeen ? "Gesichtet – fang es, um den Steckbrief freizuschalten." : "Noch nie gesichtet.", /*#__PURE__*/React.createElement("br", null), "Fundorte: ", isSeen ? dexLocations(k).join(" · ") || "unbekannt" : "???", (MONS[k].catch || 0) > 0 && isCaught ? ` · Fangrate ${MONS[k].catch}%` : "", isCaught && ((player.catchLog || {})[k] || 0) > 0 ? " · Gefangen: " + player.catchLog[k] + "×" : "", isCaught && (player.fishRecords || {})[k] ? " · 📏 Angelrekord: " + fmtCm(player.fishRecords[k]) : "", !isCaught && onWish && (() => {
      const wl = player.wishList || [];
      const on = wl.includes(k);
      const full = !on && wl.length >= WISH_MAX;
      return React.createElement("div", { style: { marginTop: 6 } },
        React.createElement("button", { disabled: full, onClick: e => { e.stopPropagation(); AUDIO.sfx("click"); onWish(k); }, style: { ...G(on ? "#2a0a14" : "#062040", on ? "#fb7185" : full ? "#334155" : "#38bdf8"), fontSize: "clamp(4px,.7vw,6px)", padding: "5px 8px", opacity: full ? .5 : 1 } }, on ? "📌 Von der Merkliste nehmen" : full ? "📌 Merkliste voll (" + WISH_MAX + ")" : "📌 Auf die Merkliste"));
    })()));
  })), (() => {
    const wCaught = caught.includes("walox");
    const ready = (player.team || []).some(m => (m.level || 1) >= MAXLV);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        padding: 10,
        borderRadius: 6,
        background: wCaught ? "#06212a" : "#0a0e16",
        border: `1px solid ${wCaught ? "#22d3ee" : "#155e75"}`,
        display: "flex",
        alignItems: "center",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        filter: wCaught ? "drop-shadow(0 0 10px #22d3ee)" : "brightness(.3) opacity(.6)"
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
        color: wCaught ? "#22d3ee" : "#475569",
        fontSize: "clamp(6px,1.1vw,9px)"
      }
    }, "★ ", wCaught ? "Walox" : "???", " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#64748b",
        fontSize: "clamp(4px,.7vw,6px)"
      }
    }, "Legendär")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#475569",
        fontSize: "clamp(4px,.7vw,6px)",
        marginTop: 3,
        lineHeight: 1.6
      }
    }, wCaught ? "Der legendäre Wal des Bodensees – bezwungen!" : ready ? "Erwacht in der Seemitte. Stelle dich ihm – er ist gewaltig!" : "Bring ein Aquariummon auf Lv3, um ihn herauszufordern.")));
  })()), tab === "baits" && /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 360
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: "clamp(5px,.9vw,8px)",
      textAlign: "center",
      marginBottom: 8
    }
  }, "KÖDER-SAMMLUNG — ", baits.length, "/", Object.keys(BAITS).length), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#334155",
      fontSize: "clamp(4px,.7vw,7px)",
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
        background: have ? "#041624" : "#0a0e16",
        border: `1px solid ${have ? b.col + "55" : "#1e293b"}`,
        borderRadius: 5,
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
        color: have ? b.col : "#475569",
        fontSize: "clamp(5px,.9vw,8px)"
      }
    }, have ? b.name : "???"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#475569",
        fontSize: "clamp(3.5px,.6vw,6px)",
        marginTop: 2
      }
    }, have ? `+${b.bonus}% Fang · von ${b.by}` : `besiege ${b.by}`)), have && /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#4ade80",
        fontSize: "clamp(6px,1vw,10px)"
      }
    }, "✓"));
  })), tab === "log" && (() => {
    const J = player.journal || [];
    const E = React.createElement;
    let last = "";
    return E("div", { style: { width: "100%", maxWidth: 360 } },
      E("div", { style: { color: "#fbbf24", fontSize: "clamp(5px,.9vw,8px)", textAlign: "center", marginBottom: 4 } }, "📔 ABENTEUER-TAGEBUCH"),
      E("div", { style: { color: "#94a3b8", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, J.length ? "Die letzten " + J.length + " Erlebnisse am See (höchstens " + JOURNAL_MAX + ")." : "Noch leer – fang neue Aquariummon, besiege Arenen und sammle Erfolge, dann füllen sich die Seiten."),
      J.map((e, i) => {
        const head = e.d !== last;
        last = e.d;
        return E(React.Fragment, { key: i },
          head && E("div", { style: { color: "#7dd3fc", fontSize: "clamp(4px,.7vw,7px)", margin: "8px 0 4px", borderBottom: "1px solid #1e293b", paddingBottom: 3 } }, "📅 ", fmtDay(e.d)),
          E("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "4px 6px", color: "#cbd5e1", fontSize: "clamp(4px,.7vw,7px)", lineHeight: 1.6 } },
            E("span", { style: { fontSize: 14 } }, e.ico), E("span", null, e.t)));
      }));
  })(), tab === "ach" && (() => {
    const got = achUnlocked(player);
    const open = achOpen(player);
    const claimed = player.achClaimed || [];
    return React.createElement("div", { style: { width: "100%", maxWidth: 360 } },
      React.createElement("div", { style: { color: "#fbbf24", fontSize: "clamp(5px,.9vw,8px)", textAlign: "center", marginBottom: 4 } }, "ERFOLGE — ", got.length, "/", ACHIEVEMENTS.length),
      React.createElement("div", { style: { color: "#94a3b8", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, "💰 Jeder Erfolg bringt ", ACH_REWARD, " Perlen.", open.length ? " Offen: " + open.length + " (" + open.length * ACH_REWARD + " Perlen)" : " Alle Belohnungen abgeholt."),
      (() => { const nx = achNext(player); return nx && React.createElement("div", { style: { color: "#7dd3fc", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, "🎯 Fast geschafft: ", nx.a.ico, " ", nx.a.name, " (", nx.pr[0], "/", nx.pr[1], ")"); })(),
      open.length > 1 && onClaimAch && React.createElement("div", { style: { textAlign: "center", marginBottom: 8 } },
        React.createElement("button", { onClick: () => onClaimAch(open), style: { ...G("#1f1405", "#fbbf24"), fontSize: "clamp(4px,.8vw,7px)", padding: "6px 10px" } }, "💰 Alle abholen (+", open.length * ACH_REWARD, ")")),
      ACHIEVEMENTS.map(a => {
        const on = got.includes(a.id);
        return React.createElement("div", { key: a.id, style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 7, padding: 8, background: on ? "#141004" : "#0a0e16", border: `1px solid ${on ? "#fbbf2455" : "#1e293b"}`, borderRadius: 5, opacity: on ? 1 : .55 } },
          React.createElement("div", { style: { fontSize: 22, filter: on ? "none" : "grayscale(1) opacity(.5)" } }, on ? a.ico : "🔒"),
          React.createElement("div", { style: { flex: 1 } },
            React.createElement("div", { style: { color: on ? "#fbbf24" : "#475569", fontSize: "clamp(5px,.9vw,8px)" } }, a.name),
            React.createElement("div", { style: { color: "#475569", fontSize: "clamp(3.5px,.6vw,6px)", marginTop: 2 } }, a.desc),
            on && onTitle && React.createElement("button", { onClick: () => { AUDIO.sfx("click"); onTitle(player.title === a.id ? "" : a.id); }, title: player.title === a.id ? "Titel ablegen" : "Als Ehrentitel tragen", style: { ...G(player.title === a.id ? "#1f1405" : "#0a0e16", player.title === a.id ? "#fbbf24" : "#64748b"), fontSize: "clamp(3.5px,.6vw,6px)", padding: "3px 6px", marginTop: 4 } }, player.title === a.id ? "🏷️ Dein Titel ✓" : "🏷️ Als Titel tragen"),
            !on && (() => { const pr = achProgress(player, a.id); return pr && React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 5, marginTop: 4 } },
              React.createElement("div", { style: { flex: 1, height: 4, background: "#1e293b", borderRadius: 2, overflow: "hidden" } },
                React.createElement("div", { style: { width: (pr[0] / pr[1] * 100) + "%", height: "100%", background: "#38bdf8" } })),
              React.createElement("span", { style: { color: "#7dd3fc", fontSize: "clamp(3.5px,.6vw,6px)" } }, pr[0], "/", pr[1])); })()),
          on && !claimed.includes(a.id) && onClaimAch ? React.createElement("button", { onClick: () => onClaimAch([a.id]), style: { ...G("#1f1405", "#fbbf24"), fontSize: "clamp(4px,.75vw,7px)", padding: "5px 7px" } }, "+", ACH_REWARD, " 💰") : on && React.createElement("span", { style: { color: "#4ade80", fontSize: "clamp(6px,1vw,10px)" } }, "✓"));
      }),
      React.createElement("div", { style: { color: "#1e3a5a", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginTop: 8 } }, "AquariumMon ", VERSION_LABEL),
      // Volle Adresse, damit der Link auch in Archivkopien und heruntergeladenen Dateien stimmt
      React.createElement("div", { style: { textAlign: "center" } }, React.createElement("a", {
        href: "https://maofoso.github.io/aquariummon/datenschutz.html", target: "_blank", rel: "noopener",
        style: { display: "inline-block", color: "#64748b", fontSize: 9, padding: 10 } }, "Datenschutz")));
  })(), tab === "atlas" && (() => {
    const E = React.createElement;
    return E("div", { style: { width: "100%", maxWidth: 360 } },
      E("div", { style: { color: "#38bdf8", fontSize: "clamp(5px,.9vw,8px)", textAlign: "center", marginBottom: 4 } }, "BODENSEE-ATLAS"),
      E("div", { style: { color: "#475569", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginBottom: 4 } }, "Orte, Wahrzeichen und die Aquariummon, die dort leben."),
      E("div", { style: { color: "#86efac", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginBottom: 8 } }, "🧭 Wahrzeichen entdeckt: ", LANDMARK_IDS.filter(id => (player.landmarks || []).includes(id)).length, "/", LANDMARKS_TOTAL, " – geh in den Städten nah heran!"),
      E("div", { style: { color: "#93c5fd", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, weatherNow().ico, " Wetter-Gäste (", weatherNow().name, "): ", weatherGuests().length ? weatherGuests().map(k => caught.includes(k) ? "✓ " + MONS[k].name : seen.includes(k) ? "👁 " + MONS[k].name : "❓ ???").join("  ·  ") : weatherNow().id === "schnee" ? "keine – dafür größere Fänge beim Angeln (+10 %)" : "keine"),
      E("div", { style: { color: "#fcd34d", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, (TIME_ICO[dayPhase().name] || "") + " Tageszeit-Gäste (" + dayPhase().name + "): ", timeGuests().length ? timeGuests().map(k => caught.includes(k) ? "✓ " + MONS[k].name : seen.includes(k) ? "👁 " + MONS[k].name : "❓ ???").join("  ·  ") : "tagsüber keine – abends, nachts und morgens schauen!"),
      E("div", { style: { color: "#e9d5ff", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, (() => { const mp = moonPhase(); return mp.ico + " Mond: " + mp.name + (mp.full ? " – in der Dämmerung und nachts sind alle Tageszeit-Gäste unterwegs!" : " · nächster Vollmond in " + mp.daysToFull + (mp.daysToFull === 1 ? " Tag" : " Tagen") + " (dann nachts alle Tageszeit-Gäste)"); })()),
      E("div", { style: { color: isWeekend() ? "#f0abfc" : "#64748b", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, weekendText()),
      E("div", { style: { color: "#7dd3fc", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginBottom: 8, lineHeight: 1.8 } }, "🔮 Wetterbericht: ", [0, 1, 2, 3].map(i => { const d = new Date(Date.now() + i * 3 * 3600 * 1000); const w = weatherNow(d); return (i === 0 ? "jetzt" : Math.floor(d.getHours() / 3) * 3 + " Uhr") + " " + w.ico + " " + w.name; }).join("  ·  ")),
      CITIES.map(c => {
        const marks = cityMarks(c.id).map(m => m.label).filter(Boolean);
        const bk = c.bait ? BAITS[c.bait] : null;
        const won = bk ? baits.includes(c.bait) : false;
        return E("div", { key: c.id, style: { marginBottom: 8, padding: 8, background: "#041624", border: "1px solid #38bdf855", borderRadius: 5 } },
          E("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            E("span", { style: { color: "#38bdf8", fontSize: "clamp(5px,.9vw,8px)" } }, "📍 ", c.name,
              onFerry && ferryOk(player, c) && (here === c.id ? E("span", { style: { color: "#475569", fontSize: "clamp(3.5px,.6vw,6px)", marginLeft: 6 } }, "(du bist hier)") : E("button", {
                onClick: () => onFerry(c.id),
                disabled: (player.perlen || 0) < ferryCost(player, c),
                title: "Mit der Fähre nach " + c.name,
                style: { ...G("#04121f", "#38bdf8"), fontSize: "clamp(3.5px,.65vw,6px)", padding: "3px 5px", marginLeft: 6, opacity: (player.perlen || 0) < ferryCost(player, c) ? .4 : 1 }
              }, "⛴️ Fähre ", ferryCost(player, c) ? "💰" + ferryCost(player, c) : "gratis")),
              onHome && ferryOk(player, c) && E("button", {
                onClick: () => { AUDIO.sfx("click"); onHome(player.homeCity === c.id ? "" : c.id); },
                title: player.homeCity === c.id ? "Heimathafen aufgeben" : "Zum Heimathafen machen",
                style: { ...G(player.homeCity === c.id ? "#1f1405" : "#04121f", player.homeCity === c.id ? "#fbbf24" : "#475569"), fontSize: "clamp(3.5px,.65vw,6px)", padding: "3px 5px", marginLeft: 4 }
              }, player.homeCity === c.id ? "🏠 Heimathafen" : "🏠")),
            bk ? E("span", { style: { color: won ? "#4ade80" : "#475569", fontSize: "clamp(3.5px,.6vw,6px)" } }, won ? bk.ico + " " + bk.name + " ✓" + (((player.arenaWins || {})[c.id] || 0) > 0 ? " · 🏟️ " + player.arenaWins[c.id] + " Siege" : "") + (rematchReady(player, c.id) ? " · Revanche-Bonus 💰" + REMATCH_BONUS : "") : "Boss: " + c.boss.name) : E("span", { style: { color: "#f87171", fontSize: "clamp(3.5px,.6vw,6px)" } }, "Rivale: " + c.boss.name)),
          cityMarks(c.id).length > 0 && E("div", { style: { color: "#fbbf24", fontSize: "clamp(3.5px,.6vw,6px)", marginTop: 4, lineHeight: 1.8 } }, "🏛️ ", cityMarks(c.id).map(m => ((player.landmarks || []).includes(c.id + ":" + m.kind) ? "✓ " : "❓ ") + ((player.landmarks || []).includes(c.id + ":" + m.kind) ? m.label : "???")).join(" · ")),
          cityMarks(c.id).filter(m => (player.landmarks || []).includes(c.id + ":" + m.kind) && LANDMARK_FACTS[c.id + ":" + m.kind]).map(m => E("div", { key: m.kind, style: { color: "#a5b4fc", fontSize: "clamp(3.5px,.6vw,6px)", marginTop: 4, lineHeight: 1.8 } }, "💡 ", m.label, ": ", LANDMARK_FACTS[c.id + ":" + m.kind])),
          E("div", { style: { color: "#94a3b8", fontSize: "clamp(3.5px,.6vw,6px)", marginTop: 4, lineHeight: 1.8 } }, "Wild: ", c.wild.map(k => caught.includes(k) ? "✓ " + MONS[k].name : seen.includes(k) ? "👁 " + MONS[k].name : "❓ ???").join("  ·  ")));
      }));
  })(), jukeOpen && React.createElement("div", {
    style: { width: "100%", maxWidth: 360, marginTop: "auto", padding: 8, background: "#0b1426", border: "1px solid #a78bfa66", borderRadius: 5 }
  }, React.createElement("div", { style: { color: "#c4b5fd", fontSize: "clamp(5px,.9vw,8px)", marginBottom: 6, textAlign: "center" } }, "🎶 MUSIKBOX"),
    !musicOn && React.createElement("div", { style: { color: "#f87171", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginBottom: 6 } }, "Musik ist aus – schalte 🎵 an, um etwas zu hören."),
    React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 5, justifyContent: "center" } }, JUKEBOX.map(([k, lbl, ok]) => {
      const open = ok(player);
      return React.createElement("button", {
        key: k,
        disabled: !open || !musicOn,
        onClick: () => playJuke(k),
        style: { ...G(jukeNow === k ? "#1e1240" : "#020c18", jukeNow === k ? "#c4b5fd" : open ? "#7dd3fc" : "#334155"), fontSize: "clamp(4px,.75vw,7px)", padding: "5px 7px", opacity: open ? 1 : .45 }
      }, open ? (jukeNow === k ? "▶ " : "") + lbl : "🔒 ???");
    })),
    React.createElement("div", { style: { color: "#64748b", fontSize: "clamp(3.5px,.6vw,6px)", textAlign: "center", marginTop: 6, lineHeight: 1.8 } }, "Gehört: ", (player.jukebox || []).length, "/", JUKEBOX.length, " · Beim Schließen des Menüs läuft wieder die passende Musik.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginTop: jukeOpen ? 0 : "auto",
      paddingTop: 8,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const n = !musicOn;
      setMusicOn(n);
      AUDIO.setMusic(n);
      AUDIO.sfx("click");
      onAudio && onAudio(n, sfxOn);
    },
    style: {
      ...G(musicOn ? "#041a2a" : "#0a0a14", musicOn ? "#7dd3fc" : "#334155"),
      fontSize: "clamp(4px,.85vw,7px)",
      padding: "7px 8px"
    }
  }, musicOn ? "🎵 AN" : "🎵 AUS"), React.createElement("button", {
    onClick: () => { AUDIO.sfx("click"); setJukeOpen(!jukeOpen); },
    title: "Musikbox",
    style: { ...G(jukeOpen ? "#1e1240" : "#0a0a14", jukeOpen ? "#c4b5fd" : "#7dd3fc"), fontSize: "clamp(4px,.85vw,7px)", padding: "7px 8px" }
  }, "🎶"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const n = !sfxOn;
      setSfxOn(n);
      AUDIO.setSfx(n);
      if (n) AUDIO.sfx("click");
      onAudio && onAudio(musicOn, n);
    },
    style: {
      ...G(sfxOn ? "#041a2a" : "#0a0a14", sfxOn ? "#7dd3fc" : "#334155"),
      fontSize: "clamp(4px,.85vw,7px)",
      padding: "7px 8px"
    }
  }, sfxOn ? "🔊 AN" : "🔇 AUS"), /*#__PURE__*/React.createElement("button", {
    title: "Lautstärke",
    onClick: () => {
      const steps = [0.25, 0.5, 0.75, 1];
      const i = steps.findIndex(x => Math.abs(x - vol) < 0.01);
      const n = steps[(i + 1) % steps.length];
      setVol(n);
      AUDIO.setVolume(n);
      AUDIO.sfx("click");
      onVolume && onVolume(n);
    },
    style: {
      ...G("#041a2a", "#7dd3fc"),
      fontSize: "clamp(4px,.85vw,7px)",
      padding: "7px 8px"
    }
  }, (vol <= 0.25 ? "🔈 " : vol < 1 ? "🔉 " : "🔊 ") + Math.round(vol * 100) + "%"), /*#__PURE__*/React.createElement("button", {
    onClick: doSave,
    style: {
      ...G("#041a0c", "#4ade80"),
      opacity: saved ? .6 : 1,
      fontSize: "clamp(4px,.9vw,8px)",
      padding: "7px 8px"
    }
  }, saved ? "✓ OK" : "💾 SPEICHERN"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      AUDIO.sfx("back");
      onClose();
    },
    style: {
      ...G("#041624", "#38bdf8"),
      fontSize: "clamp(4px,.9vw,8px)",
      padding: "7px 8px"
    }
  }, "← WEITER")));
}
