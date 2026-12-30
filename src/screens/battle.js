const BATTLE_BTN = { ...TXT(15), fontWeight: 600, padding: "9px 6px", minHeight: 44 };
function BattleScreen({
  data,
  player,
  onWin,
  onLose,
  onUseItem,
  onFast
}) {
  // Kampftempo (v39): alle Wartezeiten im Kampf laufen über later()
  const fastRef = useRef(!!player.battleFast);
  const [fast, setFast] = useState(!!player.battleFast);
  const later = (fn, ms) => setTimeout(fn, Math.round(ms * (fastRef.current ? BATTLE_FAST : 1)));
  const toggleFast = () => {
    const nf = !fastRef.current;
    fastRef.current = nf;
    setFast(nf);
    AUDIO.sfx("click");
    onFast && onFast(nf);
  };
  const firstAlive = Math.max(0, player.team.findIndex(m => m.hp > 0));
  const bref = useRef({
    pTeam: player.team.map(m => ({
      ...m
    })),
    eTeam: data.enemies.map(m => ({
      ...m
    })),
    pIdx: firstAlive,
    eIdx: 0,
    part: new Set([firstAlive]),
    catchBoost: 0,
    items: {
      ...(player.items || {})
    },
    log: [data.isTrainer ? `${data.trainerName} fordert heraus!` : `${data.enemies[0].shiny ? "✨ Schillernder" : "Wilder"} ${data.enemies[0].name} erscheint!`],
    shakeP: false,
    shakeE: false,
    phase: "player"
  });
  const [, rr] = useState(0);
  const tick = () => rr(n => n + 1);
  const [anim, setAnim] = useState(null); // {side,phase,moveName,dmg,color,isBuff}
  const [showSwitch, setShowSwitch] = useState(false);
  const busy = useRef(false);
  const bs = bref.current;
  const pm = bs.pTeam[bs.pIdx];
  const em = bs.eTeam[bs.eIdx];
  const addLog = m => {
    bs.log = [...bs.log.slice(-4), m];
    tick();
  };
  function shake(w) {
    bs[w === "p" ? "shakeP" : "shakeE"] = true;
    tick();
    later(() => {
      bs[w === "p" ? "shakeP" : "shakeE"] = false;
      tick();
    }, 360);
  }
  function triggerAnim(cfg) {
    AUDIO.sfx(cfg.isBuff ? "buff" : "cast");
    later(() => AUDIO.sfx(cfg.dmg >= 45 ? "crit" : "hit"), 300);
    setAnim({
      ...cfg,
      phase: 1
    });
    later(() => setAnim(a => a ? {
      ...a,
      phase: 2
    } : null), 300);
    later(() => setAnim(null), 750);
  }
  function enemyTurn() {
    const ce = bs.eTeam[bs.eIdx];
    const cp = bs.pTeam[bs.pIdx];
    const atks = ce.moves.filter(mv => MOVES[mv]?.p > 0);
    const mv = atks[Math.floor(Math.random() * atks.length)] || ce.moves[0];
    const dmg = calcDmg(ce, cp, mv);
    triggerAnim({
      side: "e",
      moveName: mv,
      dmg,
      color: ce.color,
      isBuff: false
    });
    addLog(`${ce.name} → ${mv}: ${dmg} Schaden!`);
    shake("p");
    const nHp = Math.max(0, cp.hp - dmg);
    later(() => {
      bs.pTeam[bs.pIdx] = {
        ...cp,
        hp: nHp
      };
      tick();
      later(() => {
        if (nHp <= 0) {
          addLog(`${monLabel(cp)} besiegt!`);
          const npi = bs.pTeam.findIndex((m, i) => i !== bs.pIdx && m.hp > 0);
          if (npi >= 0) {
            bs.pIdx = npi;
            bs.part.add(npi);
            addLog(`${monLabel(bs.pTeam[npi])} weiter!`);
            busy.current = false;
            tick();
          } else {
            bs.phase = "ended";
            tick();
            later(() => onLose(bs.pTeam), 900);
          }
        } else {
          busy.current = false;
          tick();
        }
      }, 300);
    }, 350);
  }
  function useMove(mv) {
    if (busy.current || bs.phase !== "player") return;
    busy.current = true;
    const move = MOVES[mv];
    const cp = bs.pTeam[bs.pIdx];
    const ce = bs.eTeam[bs.eIdx];
    if (move.buff) {
      triggerAnim({
        side: "p",
        moveName: mv,
        dmg: 0,
        color: cp.color,
        isBuff: true
      });
      const k = `${move.buff}Mod`;
      bs.pTeam[bs.pIdx] = {
        ...cp,
        [k]: (cp[k] || 0) + 1
      };
      addLog(`${monLabel(cp)}: ${mv}! ↑`);
      later(() => enemyTurn(), 700);
      return;
    }
    const dmg = calcDmg(cp, ce, mv);
    triggerAnim({
      side: "p",
      moveName: mv,
      dmg,
      color: cp.color,
      isBuff: false
    });
    addLog(`${monLabel(cp)} → ${mv}: ${dmg} Schaden!`);
    shake("e");
    const nEHp = Math.max(0, ce.hp - dmg);
    later(() => {
      bs.eTeam[bs.eIdx] = {
        ...ce,
        hp: nEHp
      };
      tick();
      later(() => {
        if (nEHp <= 0) {
          addLog(`${ce.name} besiegt! ✓`);
          const nei = bs.eIdx + 1;
          if (nei < bs.eTeam.length) {
            bs.eIdx = nei;
            addLog(`${bs.eTeam[nei].name} tritt an!`);
            busy.current = false;
            tick();
          } else {
            bs.phase = "ended";
            tick();
            later(() => onWin(data.cityId, data.finale || false, null, [...bs.part], bs.pTeam), 900);
          }
        } else {
          later(() => enemyTurn(), 320);
        }
      }, 200);
    }, 380);
  }
  const catchNoRoom = (player.team?.length || 0) >= 3 && (player.box?.length || 0) >= BOX_MAX;
  function tryCatch() {
    if (busy.current || data.isTrainer || bs.phase !== "player") return;
    if (catchNoRoom) {
      addLog("Box voll! Lass erst eines frei.");
      tick();
      return;
    }
    busy.current = true;
    const ce = bs.eTeam[bs.eIdx];
    const baitBonus = (player.baits || []).reduce((s, bk) => s + (BAITS[bk]?.bonus || 0), 0);
    const chance = ce.catch * (1.5 - ce.hp / ce.maxHp * .8) + baitBonus + (bs.catchBoost || 0);
    AUDIO.sfx("reel");
    addLog(`Angelrute ausgeworfen... 🎣`);
    tick();
    later(() => {
      if (Math.random() * 100 < chance) {
        AUDIO.sfx("catch");
        addLog(`${ce.name} gefangen! 🎉`);
        bs.phase = "ended";
        tick();
        later(() => onWin(data.cityId, false, {
          ...ce
        }, [...bs.part], bs.pTeam), 1000);
      } else {
        addLog(`${ce.name} entkam!`);
        later(() => enemyTurn(), 350);
      }
    }, 1100);
  }
  function doSwitch(idx) {
    if (busy.current || bs.phase !== "player") return;
    if (idx === bs.pIdx || bs.pTeam[idx].hp <= 0) return;
    busy.current = true;
    setShowSwitch(false);
    bs.pIdx = idx;
    bs.part.add(idx);
    addLog(`${monLabel(bs.pTeam[idx])} kommt in den Kampf!`);
    tick();
    later(() => enemyTurn(), 700);
  }
  const [showItems, setShowItems] = useState(false);
  function useItem(key) {
    if (busy.current || bs.phase !== "player") return;
    const it = ITEMS[key];
    if (!it || !(bs.items[key] > 0)) return;
    const cp = bs.pTeam[bs.pIdx];
    let used = false;
    if (it.healAll) {
      if (!bs.pTeam.some(m => m.hp > 0 && m.hp < m.maxHp)) {
        addLog("Niemand braucht Heilung.");
        tick();
        return;
      }
      bs.pTeam = bs.pTeam.map(m => m.hp > 0 ? { ...m, hp: Math.min(m.maxHp, m.hp + it.healAll) } : m);
      addLog(`${it.ico} ${it.name}: Das ganze Team +${it.healAll} KP`);
      used = true;
      AUDIO.sfx("heal");
    } else if (it.heal) {
      if (cp.hp >= cp.maxHp) {
        addLog(`${monLabel(cp)} ist schon bei voller KP.`);
        tick();
        return;
      }
      const nh = Math.min(cp.maxHp, cp.hp + it.heal);
      addLog(`${it.ico} ${it.name}: ${cp.name} +${nh - cp.hp} KP`);
      bs.pTeam[bs.pIdx] = {
        ...cp,
        hp: nh
      };
      used = true;
      AUDIO.sfx("heal");
    } else if (it.revive) {
      const fi = bs.pTeam.findIndex(m => m.hp <= 0);
      if (fi < 0) {
        addLog("Niemand ist K.O.");
        tick();
        return;
      }
      const m = bs.pTeam[fi];
      bs.pTeam[fi] = {
        ...m,
        hp: Math.max(1, Math.round(m.maxHp * it.revive))
      };
      addLog(`${it.ico} ${monLabel(m)} ist wieder kampfbereit!`);
      used = true;
      AUDIO.sfx("heal");
    } else if (it.catchBonus) {
      if (data.isTrainer) {
        addLog("Profi-Köder nur gegen wilde Aquariummon.");
        tick();
        return;
      }
      bs.catchBoost = (bs.catchBoost || 0) + it.catchBonus;
      addLog(`${it.ico} Profi-Köder ausgelegt: Fangchance +${it.catchBonus} %`);
      used = true;
      AUDIO.sfx("buff");
    } else {
      addLog("Das kann man im Kampf nicht benutzen.");
      tick();
      return;
    }
    if (!used) return;
    bs.items = {
      ...bs.items,
      [key]: bs.items[key] - 1
    };
    onUseItem && onUseItem(key);
    busy.current = true;
    setShowItems(false);
    tick();
    later(() => enemyTurn(), 700);
  }
  const battleItems = Object.keys(ITEMS).filter(k => !ITEMS[k].key && !ITEMS[k].rods && (bs.items[k] || 0) > 0);
  const aliveCount = bref.current.pTeam.filter(m => m.hp > 0).length;
  const hpP = m => Math.round(m.hp / m.maxHp * 100);
  const dis = busy.current || bs.phase !== "player";
  useAutoFocus(dis, showItems, showSwitch);
  // Kulisse passend zum Anlass
  const scene = data.walox || data.underwater ? "deep" : data.rival ? "night" : data.isTrainer ? "arena" : "lake";
  const look = LOOK.on && scene === "lake"; // neuer Stil: bisher nur der Kampf am See
  const eSize = look ? lookMonSize(2.5, 4) : 0, pSize = look ? lookMonSize(2.4, 4.2) : 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      background: "#020c18",
      display: "flex",
      flexDirection: "column",
      padding: "8px",
      gap: "6px",
      position: "relative",
      overflow: "hidden"
    },
    className: "amon-battle"
  }, /*#__PURE__*/(look ? React.createElement(LookBackdrop) : React.createElement(BattleBackdrop, {
    scene: scene
  })), /*#__PURE__*/React.createElement("style", null, `
        @keyframes monIdle{from{transform:translateY(0)}to{transform:translateY(-5px)}}
        @keyframes floatDmg{0%{transform:translateY(0);opacity:1}100%{transform:translateY(-48px);opacity:0}}
        @keyframes atkBounce{0%{transform:scale(1)}40%{transform:scale(1.18) rotate(-4deg)}100%{transform:scale(1) rotate(0deg)}}
        @keyframes hitFlash{0%{opacity:.75}100%{opacity:0}}
        @keyframes slideInR{from{transform:translateX(28px);opacity:0}to{transform:translateX(0);opacity:1}}
        @keyframes slideInL{from{transform:translateX(-28px);opacity:0}to{transform:translateX(0);opacity:1}}
        @keyframes slashFade{0%{opacity:1;scaleX:.2}100%{opacity:0;scaleX:1}}
        @keyframes buffSpark{0%{transform:scale(1);opacity:1}50%{transform:scale(1.3);opacity:.8}100%{transform:scale(1);opacity:0}}
      ` + (look ? LOOK_CSS : "") + (fast ? `.amon-battle *{animation-duration:.5s!important}` : "")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "3 1 0",
      minHeight: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: 12,
      background: "rgba(3,16,32,.72)",
      border: "1px solid rgba(30,90,138,.55)",
      backdropFilter: "blur(1px)",
      zIndex: 1,
      padding: "4px 14px",
      borderRadius: 4,
      position: "relative",
      overflow: "hidden",
      ...(look ? lookPanel : null)
    }
  }, !look && anim?.side === "p" && anim?.phase === 2 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "white",
      opacity: .35,
      animation: "hitFlash .35s ease-out forwards",
      pointerEvents: "none",
      zIndex: 2
    }
  }), !(look && LOOK.fx) && anim?.side === "p" && anim?.phase === 1 && !anim?.isBuff && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "30%",
      left: "10%",
      width: "65%",
      height: 5,
      background: `linear-gradient(90deg,transparent,${anim.color},white)`,
      transform: "rotate(-18deg)",
      borderRadius: 3,
      boxShadow: `0 0 10px ${anim.color}`,
      animation: "slashFade .35s ease-out forwards",
      zIndex: 3
    }
  }), !(look && LOOK.fx) && anim?.side === "p" && anim?.phase === 2 && anim?.dmg > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "10%",
      right: "12%",
      color: "white",
      fontSize: F(22),
      fontWeight: "bold",
      textShadow: `0 2px 6px #000,0 0 14px ${em.color}`,
      animation: "floatDmg .75s ease-out forwards",
      zIndex: 4,
      pointerEvents: "none"
    }
  }, "-", anim.dmg), look ? React.createElement(LookCard, { mon: em, extra: data.isTrainer && "⚔️ " + data.trainerName, right: !data.isTrainer && "🎣 " + em.catch + " %" }) : /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, data.isTrainer && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#f87171",
      fontFamily: TXT_FONT, fontSize: F(13),
      marginBottom: 3
    }
  }, "⚔️ ", data.trainerName), /*#__PURE__*/React.createElement("div", {
    style: {
      color: em.color,
      fontSize: F(13)
    }
  }, em.shiny ? "✨ " : "", em.name, em.level ? ` Lv${em.level}` : ""), /*#__PURE__*/React.createElement("div", {
    className: "amon-type",
    style: {
      color: "#8fa1b8",
      fontFamily: TXT_FONT, fontSize: F(13)
    }
  }, "[", em.type, "] 🎣", em.catch, "%"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "min(38vw, 220px)",
      height: 10,
      background: "#0e1a2a",
      borderRadius: 4,
      margin: "4px 0 2px",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      width: `${hpP(em)}%`,
      background: hpCol(hpP(em)),
      transition: "width .35s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#94a3b8",
      fontFamily: TXT_FONT, fontSize: F(13)
    }
  }, em.hp, "/", em.maxHp, " HP")), /*#__PURE__*/React.createElement("div", {
    style: {
      transform: bs.shakeE ? "translateX(14px)" : "none",
      transition: "transform .08s",
      filter: (em.shiny ? SHINY_FILTER : "") + (look ? anim?.side === "p" && anim?.phase === 2 ? " brightness(1.7)" : " brightness(1)" : `drop-shadow(0 0 12px ${em.color}70)`),
      position: "relative",
      animation: anim?.side === "p" && anim?.phase === 1 && !anim?.isBuff ? "atkBounce .35s ease-out" : "monIdle 2s ease-in-out infinite alternate"
    }
  }, look && React.createElement(LookStand, { size: eSize }), /*#__PURE__*/React.createElement(MonSprite, {
    monKey: em.key,
    size: look ? eSize : Math.min(190, Math.max(56, typeof window !== "undefined" ? Math.min(window.innerWidth / 5, window.innerHeight / 5) : 80)),
    flip: !look, // im neuen Stil sehen sich beide an
    idle: !(anim?.side === "p" && anim?.phase === 1)
  }))), look && LOOK.fx && React.createElement(LOOK.fx, { anim, pm, em }), !(look && LOOK.fx) && anim?.phase === 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "28%",
      left: "50%",
      transform: "translateX(-50%)",
      color: anim.color,
      fontSize: F(13),
      textShadow: `0 0 12px ${anim.color},0 0 24px ${anim.color}`,
      background: "rgba(2,12,24,.88)",
      padding: "5px 12px",
      border: `1px solid ${anim.color}40`,
      borderRadius: 3,
      animation: anim.side === "p" ? "slideInR .25s ease-out" : "slideInL .25s ease-out",
      zIndex: 10,
      whiteSpace: "nowrap"
    }
  }, anim.isBuff ? "✨" : anim.side === "p" ? "⚡→" : "←⚡", " ", anim.moveName), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "2 1 0",
      minHeight: 0,
      display: "flex",
      alignItems: "center",
      gap: 12,
      background: "rgba(3,16,32,.72)",
      border: "1px solid rgba(30,90,138,.55)",
      backdropFilter: "blur(1px)",
      zIndex: 1,
      padding: "4px 14px",
      borderRadius: 4,
      position: "relative",
      overflow: "hidden",
      ...(look ? lookPanel : null)
    }
  }, !look && anim?.side === "e" && anim?.phase === 2 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "white",
      opacity: .3,
      animation: "hitFlash .35s ease-out forwards",
      pointerEvents: "none",
      zIndex: 2
    }
  }), !(look && LOOK.fx) && anim?.side === "e" && anim?.phase === 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "25%",
      right: "10%",
      width: "55%",
      height: 5,
      background: `linear-gradient(270deg,transparent,${anim.color},white)`,
      transform: "rotate(18deg)",
      borderRadius: 3,
      boxShadow: `0 0 10px ${anim.color}`,
      animation: "slashFade .35s ease-out forwards",
      zIndex: 3
    }
  }), !(look && LOOK.fx) && anim?.side === "e" && anim?.phase === 2 && anim?.dmg > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "8%",
      left: "12%",
      color: "white",
      fontSize: F(22),
      fontWeight: "bold",
      textShadow: `0 2px 6px #000,0 0 14px ${pm.color}`,
      animation: "floatDmg .75s ease-out forwards",
      zIndex: 4,
      pointerEvents: "none"
    }
  }, "-", anim.dmg), anim?.side === "p" && anim?.phase === 1 && anim?.isBuff && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "10%",
      left: "30%",
      fontSize: F(26),
      animation: "buffSpark .5s ease-out forwards",
      zIndex: 4
    }
  }, "✨"), /*#__PURE__*/React.createElement("div", {
    style: {
      transform: `${bs.shakeP ? "translateX(-14px)" : "none"} ${anim?.side === "e" && anim?.phase === 1 ? "rotate(2deg)" : ""}`,
      transition: "transform .08s",
      filter: (pm.shiny ? SHINY_FILTER : "") + (look ? anim?.side === "e" && anim?.phase === 2 ? " brightness(1.7)" : " brightness(1)" : `drop-shadow(0 0 10px ${pm.color}70)`),
      position: "relative",
      animation: "monIdle 2.4s ease-in-out infinite alternate"
    }
  }, look && React.createElement(LookStand, { size: pSize }), /*#__PURE__*/React.createElement(MonSprite, {
    monKey: pm.key,
    flip: look,
    size: look ? pSize : Math.min(150, Math.max(44, typeof window !== "undefined" ? Math.min(window.innerWidth / 6, window.innerHeight / 7) : 70)),
    idle: true
  })), look ? React.createElement("div", { style: { flex: 1, display: "flex", justifyContent: "flex-end" } }, React.createElement(LookCard, { mon: pm })) : /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: pm.color,
      fontSize: F(13)
    }
  }, pm.partner ? "❤️ " : "", pm.shiny ? "✨ " : "", monLabel(pm), pm.level ? ` Lv${pm.level}` : ""), /*#__PURE__*/React.createElement("div", {
    className: "amon-type",
    style: {
      color: "#8fa1b8",
      fontFamily: TXT_FONT, fontSize: F(13)
    }
  }, "[", pm.type, "]"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "min(38vw, 220px)",
      height: 10,
      background: "#0e1a2a",
      borderRadius: 4,
      margin: "4px 0 2px",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      width: `${hpP(pm)}%`,
      background: hpCol(hpP(pm)),
      transition: "width .35s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#94a3b8",
      fontFamily: TXT_FONT, fontSize: F(13)
    }
  }, pm.hp, "/", pm.maxHp, " HP")), !look && /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#8fa1b8",
      fontFamily: TXT_FONT, fontSize: F(13),
      marginBottom: 3
    }
  }, "Team"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 2
    }
  }, bs.pTeam.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      opacity: i === bs.pIdx ? 1 : .28,
      filter: `drop-shadow(0 0 3px ${m.color})`
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: m.key,
    size: 18
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(2,14,26,.82)",
      border: "1px solid rgba(30,90,138,.5)",
      padding: "7px 10px",
      minHeight: 46,
      zIndex: 1,
      display: "flex",
      gap: 8,
      ...(look ? lookCard : null)
    }
  }, React.createElement("div", { style: { flex: 1, minWidth: 0 } }, bs.log.slice(-2).map((l, i, arr) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      color: look ? i === arr.length - 1 ? "#1d2c4d" : "#6b7893" : i === arr.length - 1 ? "#e0f2fe" : "#8fa1b8",
      ...(look ? { ...TXT(15), fontWeight: i === arr.length - 1 ? 600 : 400 } : { fontSize: F(12), lineHeight: 1.7 })
    }
  }, l))), React.createElement("button", {
    onClick: toggleFast,
    title: fast ? "Kampftempo: schnell (antippen für normal)" : "Kampftempo: normal (antippen für schnell)",
    "aria-label": "Kampftempo umschalten",
    style: look ? { ...TXT(13), fontWeight: 600, flex: "0 0 auto", alignSelf: "center", background: fast ? "#f7c64f" : "#fffdf5", border: "2px solid #233a63", borderRadius: 10, color: "#1d2c4d", padding: "4px 8px" } : { flex: "0 0 auto", alignSelf: "center", background: fast ? "#1f1405" : "rgba(2,12,24,.85)", border: "1px solid " + (fast ? "#fbbf24" : "#334155"), color: fast ? "#fbbf24" : "#94a3b8", fontFamily: "inherit", fontSize: F(10), padding: "4px 6px", borderRadius: 4, cursor: "pointer" }
  }, fast ? "⏩ 2×" : "▶ 1×")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: 6,
      position: "relative",
      zIndex: 1
    },
    className: "amon-moves"
  }, pm.moves.map(mv => /*#__PURE__*/React.createElement("button", {
    key: mv,
    onClick: () => useMove(mv),
    disabled: dis,
    style: {
      ...G(MOVES[mv]?.buff ? "#0d0a20" : "#020a1a", MOVES[mv]?.buff ? "#c084fc" : "#38bdf8"),
      ...BATTLE_BTN,
      opacity: dis ? .38 : 1,
      ...(look ? { ...lookBtn(MOVES[mv]?.buff ? "buff" : "attack"), border: undefined, color: undefined, fontFamily: undefined, fontSize: undefined, padding: undefined, borderRadius: undefined, lineHeight: undefined, opacity: 1 } : null)
    },
    className: look ? "lk-btn" : undefined
  }, MOVES[mv]?.buff ? "✨" : "⚡", " ", mv, MOVES[mv]?.p > 0 && ` (${MOVES[mv].p})`))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 5,
      position: "relative",
      zIndex: 1
    }
  }, aliveCount > 1 && /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowSwitch(true),
    disabled: dis,
    style: {
      ...G("#0a1420", "#7dd3fc", {
        textAlign: "center",
        flex: 1,
        ...BATTLE_BTN
      }),
      opacity: dis ? .38 : 1,
      ...(look ? { ...lookBtn("swap"), border: undefined, color: undefined, fontFamily: undefined, fontSize: undefined, padding: undefined, borderRadius: undefined, lineHeight: undefined, opacity: 1 } : null)
    },
    className: look ? "lk-btn" : undefined
  }, "🔄 Wechseln"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowItems(true),
    disabled: dis || !battleItems.length,
    style: {
      ...G("#1a1405", "#fbbf24", {
        textAlign: "center",
        flex: 1,
        ...BATTLE_BTN
      }),
      opacity: dis || !battleItems.length ? .38 : 1,
      ...(look ? { ...lookBtn("item"), border: undefined, color: undefined, fontFamily: undefined, fontSize: undefined, padding: undefined, borderRadius: undefined, lineHeight: undefined, opacity: 1 } : null)
    },
    className: look ? "lk-btn" : undefined
  }, "🎒 Items"), !data.isTrainer && /*#__PURE__*/React.createElement("button", {
    onClick: tryCatch,
    disabled: dis || catchNoRoom,
    style: {
      ...G("#041a0c", "#4ade80", {
        textAlign: "center",
        flex: 1,
        ...BATTLE_BTN
      }),
      opacity: dis || catchNoRoom ? .38 : 1,
      ...(look ? { ...lookBtn("catch"), border: undefined, color: undefined, fontFamily: undefined, fontSize: undefined, padding: undefined, borderRadius: undefined, lineHeight: undefined, opacity: 1 } : null)
    },
    className: look ? "lk-btn" : undefined
  }, catchNoRoom ? "🎣 Box voll" : "🎣 Fangen")), showItems && /*#__PURE__*/React.createElement("div", {
    "data-layer": "",
    style: {
      position: "absolute",
      inset: 0,
      background: "rgba(2,12,24,.95)",
      zIndex: 30,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "safe center",
      overflowY: "auto",
      gap: 9,
      textAlign: "center",
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fbbf24",
      fontSize: F(13)
    }
  }, "🎒 ITEM EINSETZEN"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#94a3b8",
      fontFamily: TXT_FONT, fontSize: F(13)
    }
  }, "Ein Item kostet einen Zug."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      width: "100%",
      maxWidth: 320
    }
  }, battleItems.map(k => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => useItem(k),
    style: {
      ...G("#141004", "#fbbf24"),
      display: "flex",
      alignItems: "center",
      gap: 10,
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18
    }
  }, ITEMS[k].ico), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, ITEMS[k].name, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#b5aea9",
      fontFamily: TXT_FONT, fontSize: F(13)
    }
  }, ITEMS[k].desc)), /*#__PURE__*/React.createElement("span", null, "×", bs.items[k])))), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowItems(false),
    "data-back": "",
    style: {
      ...G("#0a0a14", "#94a3b8"),
      marginTop: 4
    }
  }, "← Zurück")), showSwitch && /*#__PURE__*/React.createElement("div", {
    "data-layer": "",
    style: {
      position: "absolute",
      inset: 0,
      background: "rgba(2,12,24,.94)",
      zIndex: 30,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "safe center",
      overflowY: "auto",
      gap: 10,
      textAlign: "center",
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#7dd3fc",
      fontSize: F(13)
    }
  }, "🔄 AQUARIUMMON WECHSELN"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#94a3b8",
      fontFamily: TXT_FONT, fontSize: F(13),
      textAlign: "center",
      marginBottom: 4
    }
  }, "Wechseln kostet einen Zug — der Gegner greift danach an."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 7,
      width: "100%",
      maxWidth: 340
    }
  }, bs.pTeam.map((m, i) => {
    const fainted = m.hp <= 0,
      active = i === bs.pIdx,
      canPick = !fainted && !active;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      onClick: () => canPick && doSwitch(i),
      disabled: !canPick,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: 8,
        background: active ? "#062040" : canPick ? "#041624" : "#0a0a14",
        border: `1px solid ${active ? m.color : canPick ? "#1e5a8a" : "#1e293b"}`,
        borderRadius: 5,
        cursor: canPick ? "pointer" : "default",
        opacity: fainted ? .4 : 1,
        fontFamily: "inherit"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        filter: `drop-shadow(0 0 4px ${m.color})`
      }
    }, /*#__PURE__*/React.createElement(MonSprite, {
      monKey: m.key,
      size: 32
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        textAlign: "left"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: m.color,
        fontSize: F(11)
      }
    }, monLabel(m), active ? " (aktiv)" : fainted ? " (K.O.)" : ""), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 90,
        height: 5,
        background: "#0e1a2a",
        borderRadius: 3,
        marginTop: 3,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: "100%",
        width: `${hpP(m)}%`,
        background: hpCol(hpP(m))
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#94a3b8",
        fontFamily: TXT_FONT, fontSize: F(13),
        marginTop: 2
      }
    }, m.hp, "/", m.maxHp, " HP")), canPick && /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#7dd3fc",
        fontSize: F(12)
      }
    }, "►"));
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowSwitch(false),
    "data-back": "",
    style: {
      ...G("#0a0a14", "#94a3b8"),
      marginTop: 6
    }
  }, "← Abbrechen")));
}
