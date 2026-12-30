function AquariumMon() {
  const [scr, setScr] = useState("title");
  const [player, setPlayer] = useState(null);
  const [dlg, setDlg] = useState(null);
  const [curCity, setCurCity] = useState(null);
  const [battle, setBattle] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [savedName, setSavedName] = useState(null);
  const [toast, setToast] = useState("");
  const [evolving, setEvolving] = useState(null); // {loc,idx,fromKey,toKey}
  const evoReturnRef = useRef("overworld");
  const toastTRef = useRef(null);
  function showToast(txt, ms = 2600) {
    setToast(txt);
    clearTimeout(toastTRef.current);
    toastTRef.current = setTimeout(() => setToast(""), ms);
  }
  // XP an alle Team-Mons vergeben, Level-Ups sammeln
  // EP bekommen nur Aquariummon, die am Kampf beteiligt waren – aufgeteilt unter ihnen
  function awardXp(amount, participants, perlen) {
    setPlayer(p => {
      if (!p) return p;
      const idx = (participants && participants.length ? participants : p.team.map((_, i) => i)).filter(i => i >= 0 && i < p.team.length);
      if (!idx.length) return p;
      const share = Math.max(1, Math.round(amount / idx.length));
      const ups = [];
      const team = p.team.map((m, i) => {
        if (!idx.includes(i)) return m;
        const nm = grantXp({ ...m, wins: (m.wins || 0) + 1 }, m.partner ? Math.round(share * PARTNER_XP) : share);
        if (vetBadge(nm) !== vetBadge(m)) setTimeout(() => showToast(vetBadge(nm) + " " + monLabel(nm) + " ist jetzt Veteran mit " + nm.wins + " Siegen!", 3600), 2800);
        if (nm._leveled) ups.push(`${monLabel(nm)} → Lv${nm.level}!`);
        delete nm._leveled;
        return nm;
      });
      if (ups.length) AUDIO.sfx("levelup");
      const who = idx.length === 1 ? monLabel(p.team[idx[0]]) : `${idx.length} Kämpfer`;
      const pl = perlen ? `  💰+${perlen}` : "";
      setTimeout(() => showToast(ups.length ? `⭐ ${ups.join("  ")}${pl}` : `+${share} EP · ${who}${pl}`), 0);
      return {
        ...p,
        team
      };
    });
  }

  // Check for existing save on mount
  useEffect(() => {
    loadSave().then(s => {
      if (s) setSavedName(s.name);
    });
  }, []);

  // Audio bei der ersten Nutzergeste freischalten (iOS/Chrome verlangen das)
  useEffect(() => {
    const unlock = () => {
      AUDIO.unlock();
      AUDIO.resume();
    };
    window.addEventListener("pointerdown", unlock, {
      passive: true
    });
    window.addEventListener("keydown", unlock);
    window.addEventListener("touchstart", unlock, {
      passive: true
    });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
  }, []);

  // Passende Musik je Bildschirm
  useEffect(() => {
    let track = null;
    if (scr === "title" || scr === "character" || scr === "starter") track = "title";else if (scr === "underwater") track = "underwater";else if (scr === "overworld") track = "overworld";else if (scr === "city" || scr === "fishing") track = "city";else if (scr === "battle") track = battle?.walox ? "legend" : battle?.rival || battle?.isTrainer ? "boss" : "battle";else if (scr === "legend" || scr === "rivalwin" || scr === "bregenzwin") track = "victory";
    if (scr === "dialogue" || scr === "evolve") return; // laufende Musik weiterlaufen lassen
    if (isWinterMusic()) { if (track === "overworld") track = "winter"; else if (track === "city") track = "wintercity"; }
    if (track) AUDIO.playMusic(track, true);else AUDIO.stopMusic(true);
  }, [scr, battle]);

  // Auto-save when player changes
  useEffect(() => {
    if (player && scr !== "title" && scr !== "character") {
      saveGame({
        ...player,
        owX: OW.pos.x,
        owY: OW.pos.y,
        owFacing: OW.facing
      }).then(() => setSavedName(player.name));
    }
  }, [player]);

  // Erfolge: neue Freischaltungen melden (achSeen verhindert Wiederholung)
  useEffect(() => {
    if (!player || scr === "title" || scr === "character" || scr === "starter") return;
    const seenA = player.achSeen || [];
    const fresh = achUnlocked(player).filter(id => !seenA.includes(id));
    if (!fresh.length) return;
    const first = ACHIEVEMENTS.find(a => a.id === fresh[0]);
    AUDIO.sfx("levelup");
    setTimeout(() => showToast(fresh.length === 1 ? `🏅 Erfolg: ${first.name}!` : `🏅 ${fresh.length} neue Erfolge! (Menü → 🏅)`, 3600), 0);
    setPlayer(p => p ? { ...p, achSeen: [...(p.achSeen || []), ...fresh.filter(id => !(p.achSeen || []).includes(id))] } : p);
  }, [player]);

  // Tagesgeschenk (v8): einmal pro Kalendertag beim Spielen in Oberwelt oder Stadt
  // Abenteuer-Tagebuch (v45): Änderungen am Spielstand als Einträge festhalten
  const journalRef = useRef(null);
  useEffect(() => {
    const prev = journalRef.current;
    journalRef.current = player;
    if (!player || !prev || scr === "title" || scr === "character" || scr === "starter") return;
    const add = journalDiff(prev, player);
    if (!add.length) return;
    setPlayer(p => p ? { ...p, journal: [...add.reverse(), ...(p.journal || [])].slice(0, JOURNAL_MAX) } : p);
  }, [player]);
  const dailyRef = useRef("");
  useEffect(() => {
    if (!player || (scr !== "overworld" && scr !== "city")) return;
    const today = todayStr();
    if (player.dailyLast === today || dailyRef.current === today) return;
    dailyRef.current = today;
    const prev = player.dailyLast || "";
    const streak = prev && dayDiffStr(prev, today) === 1 ? (player.dailyStreak || 0) + 1 : 1;
    const r = dailyReward(streak);
    setPlayer(p => {
      if (!p || p.dailyLast === today) return p;
      const items = { ...(p.items || {}) };
      if (r.item) items[r.item] = (items[r.item] || 0) + r.n;
      return { ...p, dailyLast: today, dailyStreak: streak, perlen: (p.perlen || 0) + r.perlen, items, playDays: (p.playDays || 0) + 1 };
    });
    AUDIO.sfx("catch");
    const extra = r.item ? `  +${ITEMS[r.item].ico} ${ITEMS[r.item].name}` : "";
    setTimeout(() => showToast(`🎁 Tagesgeschenk! Tag ${streak} in Folge: 💰+${r.perlen}${extra}`, 4200), 0);
    setTimeout(() => showToast("📜 Neuer Tagesauftrag: Fange " + MONS[questTarget(today)].name + "! (Menü → 🎒)", 4200), 4500);
    if (isWeekend()) setTimeout(() => showToast(weekendText(), 4200), 13500);
    setTimeout(() => { const dk = dealKey(today); showToast("🏷️ Angebot des Tages in der Seestation: " + ITEMS[dk].ico + " " + ITEMS[dk].name + " für " + dealPrice(dk) + " 💰", 4200); }, 9000);
  }, [player, scr]);

  // Spielzeit-Uhr (v60): jede Minute bei sichtbarem Spiel zählen
  const sessionMin = useRef(0);
  const scrNow = useRef(scr);
  scrNow.current = scr;
  const hasPlayer = !!player;
  useEffect(() => {
    if (!hasPlayer) return;
    const iv = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      if (["title", "character", "starter"].includes(scrNow.current)) return;
      sessionMin.current += 1;
      if (sessionMin.current % BREAK_EVERY === 0) {
        AUDIO.sfx("bell");
        showToast("🍵 Du spielst seit " + fmtPlay(sessionMin.current) + " – Zeit für eine kleine Pause? Der See wartet auf dich.", 6000);
      }
      setPlayer(p => p ? { ...p, playMinutes: (p.playMinutes || 0) + 1 } : p);
    }, 60000);
    return () => clearInterval(iv);
  }, [hasPlayer]);
  // Neujahrsgeschenk (v56): einmal pro Jahreswechsel (31.12.–2.1.) in Oberwelt oder Stadt
  useEffect(() => {
    if (!player || (scr !== "overworld" && scr !== "city")) return;
    const y = nyGiftYear();
    if (!y || player.nyYear === y) return;
    AUDIO.sfx("levelup");
    setTimeout(() => showToast("🎆 Frohes neues Jahr " + y + "! Neujahrsgeschenk: 💰+" + NY_PERLEN + "  +🎯 Profi-Köder", 4800), 600);
    setPlayer(p => {
      if (!p || p.nyYear === y) return p;
      const items = { ...(p.items || {}) };
      items.profikoeder = (items.profikoeder || 0) + 1;
      return { ...p, nyYear: y, items, perlen: (p.perlen || 0) + NY_PERLEN };
    });
  }, [player, scr]);
  // Dex-Belohnungen (v12): Meilensteine automatisch auszahlen
  useEffect(() => {
    if (!player || (scr !== "overworld" && scr !== "city")) return;
    const got = player.dexRewards || [];
    const cnt = dexCount(player);
    const due = DEX_MILESTONES.filter(m => cnt >= m.n && !got.includes(m.n));
    if (!due.length) return;
    setPlayer(p => {
      if (!p) return p;
      const g = p.dexRewards || [];
      const d = DEX_MILESTONES.filter(m => dexCount(p) >= m.n && !g.includes(m.n));
      if (!d.length) return p;
      const items = { ...(p.items || {}) };
      let perlen = p.perlen || 0;
      d.forEach(m => {
        perlen += m.perlen;
        Object.keys(m.items).forEach(k => { items[k] = (items[k] || 0) + m.items[k]; });
      });
      return { ...p, perlen, items, dexRewards: [...g, ...d.map(m => m.n)] };
    });
    AUDIO.sfx("levelup");
    const last = due[due.length - 1];
    setTimeout(() => showToast("📖 Seebuch-Belohnung! " + last.n + " Arten gefangen: " + dexRewardText(last) + (due.length > 1 ? " (+" + (due.length - 1) + " weitere)" : ""), 4600), 700);
  }, [player, scr]);

  // Bildschirmwechsel mit Übergang. Der Zielbildschirm wird erst gesetzt,
  // wenn der Vorhang zu ist – so sieht man kein Springen.
  const [trans, setTrans] = useState(null); // {kind,to,phase:"in"|"out"}
  const scrRef = useRef(scr);
  scrRef.current = scr;
  const FADE_TO = new Set(["overworld", "city", "battle", "fishing", "legend", "rivalend", "rivalwin", "bregenzwin", "credits", "underwater"]);
  function go(target) {
    if (scrRef.current === target) return;
    if (!FADE_TO.has(target)) {
      setScr(target);
      return;
    } // Menüs/Dialoge: sofort
    setTrans({
      kind: target === "battle" ? "battle" : "fade",
      to: target,
      phase: "in"
    });
  }
  // Vorhang ist zu → Bildschirm wechseln, dann Vorhang öffnen
  function transCovered() {
    setTrans(t => {
      if (!t) return null;
      setScr(t.to);
      return {
        ...t,
        phase: "out"
      };
    });
  }
  function transDone() {
    setTrans(null);
  }
  function showDlg(events, cb) {
    setDlg({
      events,
      idx: 0,
      cb
    });
    go("dialogue");
  }
  function nextDlg() {
    const next = dlg.idx + 1;
    if (next >= dlg.events.length) {
      const cb = dlg.cb;
      setDlg(null);
      if (cb) cb();
    } else setDlg(d => ({
      ...d,
      idx: next
    }));
  }
  function resetStart() {
    OW.pos = {
      x: 18 * TS + TS / 2,
      y: 27 * TS + TS / 2
    };
    OW.facing = "left";
  }
  function startNew() {
    resetStart();
    go("character");
  }
  function onCharDone(name, gender) {
    backupSave(); // ein vorhandener Spielstand wird gleich überschrieben
    setPlayer({
      name,
      gender,
      team: [],
      box: [],
      caught: [],
      seen: [],
      beaten: [],
      baits: [],
      rods: 5,
      waloxUnlocked: false,
      waloxDefeated: false,
      items: {
        heiltrank: 3
      },
      perlen: 100,
      chests: [],
      achSeen: [],
      landmarks: [],
      dailyLast: "",
      dailyStreak: 0,
      dexRewards: [],
      questDone: "",
      questCount: 0,
      shinyCount: 0,
      catchTotal: 0,
      catchLog: {},
      fishRecords: {},
      dealDay: "",
      dealBought: 0,
      dealCount: 0,
      achClaimed: [],
      weekendShiny: 0,
      playDays: 0,
      advent: [],
      quizDay: "",
      quizPick: -1,
      quizCount: 0,
      moonCatch: 0,
      bottles: [],
      skipDay: "",
      skipThrows: 0,
      skipBest: 0,
      treeDay: "",
      treeCities: [],
      wheelDay: "",
      wheelCount: 0,
      journal: [],
      wishList: [],
      wishDone: 0,
      bank: 0,
      bankDay: "",
      bankInterest: 0,
      bankBest: 0,
      shellDay: "",
      shellPicks: [],
      shellTotal: 0,
      arenaWins: {},
      rematchDay: {},
      rematchCount: 0,
      planDay: "",
      planCount: 0,
      title: "",
      picnicCount: 0,
      fishStreak: 0,
      fishStreakBest: 0,
      nyYear: 0,
      homeCity: "",
      playMinutes: 0
    });
    showDlg(DLGS[0], () => go("starter"));
  }
  function onStarterPick(key) {
    setPlayer(p => p ? {
      ...p,
      team: [mkMon(key)],
      caught: [key],
      seen: [key]
    } : p);
    showDlg([{
      spk: "Prof. Seestern",
      ico: "🧑‍🔬",
      txt: `Ausgezeichnete Wahl! ${MONS[key].name} wird dir treu zur Seite stehen.`
    }, {
      spk: player?.name || "Du",
      ico: "🎣",
      txt: "Auf zum Abenteuer! [WASD / Pfeiltasten zum Laufen]"
    }], () => go("overworld"));
  }
  async function loadGame() {
    const s = await loadSave();
    if (s) applySave(s);
  }
  const [epoch, setEpoch] = useState(0);
  // Übertragenen Spielstand übernehmen, der bisherige bleibt als Sicherheitskopie
  function importSave(s) {
    backupSave(player && { ...player, owX: OW.pos.x, owY: OW.pos.y, owFacing: OW.facing });
    saveGame(s);
    if (!s.owX) resetStart();
    applySave(s);
    showToast("✓ Spielstand von " + s.name + " geladen", 3600);
  }
  function applySave(s) {
    setShowMenu(false);
    setShowShop(false);
    setCurCity(null);
    setBattle(null);
    journalRef.current = null;
    dailyRef.current = "";
    setEpoch(n => n + 1);
    if (s.owX) {
      OW.pos = {
        x: s.owX,
        y: s.owY
      };
      OW.facing = s.owFacing || "left";
    }
    const merged = migrateSave(s);
    AUDIO.setMusic(merged.musicOn !== false);
    AUDIO.setSfx(merged.sfxOn !== false);
    AUDIO.setVolume(merged.volume || 1);
    setPlayer(merged);
    go("overworld");
  }

  // Gefangene kommen frisch ins Team: nie auf Entwicklungsstufe, damit Training nötig bleibt
  function tameMon(mon) {
    const lv = Math.min(mon.level || 1, MAXLV - 1); // höchstens Lv2 – Lv3 muss man selbst erspielen
    const fresh = mkMon(mon.key, lv);
    fresh.xp = LV_XP[lv - 1] || 0; // startet am Anfang seiner Stufe
    if (mon.shiny) fresh.shiny = true;
    return fresh;
  }
  // Tagesauftrag (v13): Belohnung, wenn das Ziel-Aquariummon des Tages gefangen wurde
  function questCheck(np, key) {
    const t = todayStr();
    if (!np || np.questDone === t || questTarget(t) !== key) return np;
    const items = { ...(np.items || {}) };
    items[QUEST_REWARD.item] = (items[QUEST_REWARD.item] || 0) + QUEST_REWARD.n;
    setTimeout(() => {
      AUDIO.sfx("levelup");
      showToast("📜 Tagesauftrag erfüllt! " + MONS[key].name + ": 💰+" + QUEST_REWARD.perlen + " +" + ITEMS[QUEST_REWARD.item].ico + " " + ITEMS[QUEST_REWARD.item].name, 4200);
    }, 1200);
    return { ...np, items, perlen: (np.perlen || 0) + QUEST_REWARD.perlen, questDone: t, questCount: (np.questCount || 0) + 1 };
  }
  // Neues Aquariummon erhalten: ins Team wenn Platz, sonst in die Box.
  function gainMon(mon) {
    if (player && (player.wishList || []).includes(mon.key)) setTimeout(() => showToast("📌 Wunschfang erfüllt: " + MONS[mon.key].name + "!", 3600), 1500);
    setPlayer(p => p && (p.wishList || []).includes(mon.key) ? { ...p, wishList: p.wishList.filter(x => x !== mon.key), wishDone: (p.wishDone || 0) + 1 } : p);
    setPlayer(p => {
      if (!p) return p;
      const caught = p.caught.includes(mon.key) ? p.caught : [...p.caught, mon.key];
      const seen = (p.seen || []).includes(mon.key) ? p.seen : [...(p.seen || []), mon.key];
      let np;
      if (p.team.length < 3) np = { ...p, team: [...p.team, mon], caught, seen };
      else if ((p.box || []).length < BOX_MAX) np = { ...p, box: [...(p.box || []), mon], caught, seen };
      else np = { ...p, caught, seen };
      if (mon.shiny) {
        np = { ...np, shinyCount: (np.shinyCount || 0) + 1, weekendShiny: (np.weekendShiny || 0) + (isWeekend() ? 1 : 0) };
        setTimeout(() => { AUDIO.sfx("levelup"); showToast("✨ Schillerndes " + mon.name + " gefangen!", 3600); }, 900);
      }
      if (isMoonNight()) np = { ...np, moonCatch: (np.moonCatch || 0) + 1 };
      np = { ...np, catchTotal: (np.catchTotal || 0) + 1, catchLog: { ...(np.catchLog || {}), [mon.key]: ((np.catchLog || {})[mon.key] || 0) + 1 } };
      return questCheck(np, mon.key);
    });
  }
  function toBox(i) {
    setPlayer(p => {
      if (!p || p.team.length <= 1 || (p.box || []).length >= BOX_MAX) return p;
      const team = [...p.team];
      const [m] = team.splice(i, 1);
      return {
        ...p,
        team,
        box: [...(p.box || []), m]
      };
    });
  }
  function toTeam(i) {
    setPlayer(p => {
      if (!p || p.team.length >= 3) return p;
      const box = [...(p.box || [])];
      const [m] = box.splice(i, 1);
      if (!m) return p;
      return {
        ...p,
        team: [...p.team, m],
        box
      };
    });
  }
  function claimPlan() {
    const t = todayStr();
    if (!player || player.planDay === t) return;
    const { must } = planItems(player);
    if (!must.every(x => x[2])) return;
    AUDIO.sfx("levelup");
    setTimeout(() => showToast("✅ Tagesplan geschafft! 💰+" + PLAN_BONUS, 3200), 0);
    setPlayer(p => p && p.planDay !== t ? { ...p, planDay: t, planCount: (p.planCount || 0) + 1, perlen: (p.perlen || 0) + PLAN_BONUS } : p);
  }
  function digShell(i) {
    const t = todayStr();
    if (!player || i < 0 || i > 8) return;
    const picks = shellPicks(player);
    if (picks.includes(i) || picks.length >= SHELL_DIGS) return;
    const f = shellField(t)[i];
    const pr = SHELL_PRIZE[f];
    AUDIO.sfx(f === "leer" ? "click" : f === "perle" ? "levelup" : "catch");
    setTimeout(() => showToast("🐚 Du findest " + pr.txt + "!", 2600), 0);
    setPlayer(p => {
      if (!p) return p;
      const pk = shellPicks(p);
      if (pk.includes(i) || pk.length >= SHELL_DIGS) return p;
      const items = { ...(p.items || {}) };
      if (pr.item) items[pr.item] = (items[pr.item] || 0) + 1;
      const found = f === "muschel" || f === "perle" ? 1 : 0;
      return { ...p, items, perlen: (p.perlen || 0) + (pr.perlen || 0), shellDay: t, shellPicks: [...pk, i], shellTotal: (p.shellTotal || 0) + found };
    });
  }
  function throwStone(n) {
    const t = todayStr();
    const paid = player && skipLeft(player) > 0;
    const pl = paid ? n * SKIP_PERLEN : 0;
    AUDIO.sfx(n >= 10 ? "levelup" : n > 0 ? "reel" : "deny");
    if (player && n > (player.skipBest || 0) && n > 0) setTimeout(() => showToast("🪨 Neuer Rekord: " + n + " Sprünge!" + (pl ? " 💰+" + pl : ""), 3200), 0);
    else if (pl) setTimeout(() => showToast("🪨 " + n + " Sprünge · 💰+" + pl, 2400), 0);
    setPlayer(p => {
      if (!p) return p;
      const thr = p.skipDay === t ? (p.skipThrows || 0) : 0;
      return { ...p, skipDay: t, skipThrows: thr + 1, skipBest: Math.max(p.skipBest || 0, n), perlen: (p.perlen || 0) + (thr < SKIP_DAILY ? n * SKIP_PERLEN : 0) };
    });
  }
  function setPartner(loc, i) {
    setPlayer(p => {
      if (!p) return p;
      const src = (loc === "team" ? p.team : p.box) || [];
      const m = src[i];
      if (!m) return p;
      const on = !m.partner;
      const clear = arr => (arr || []).map(x => x && x.partner ? (({ partner, ...rest }) => rest)(x) : x);
      const team = clear(p.team), box = clear(p.box);
      if (on) (loc === "team" ? team : box)[i] = { ...(loc === "team" ? team : box)[i], partner: true };
      setTimeout(() => { AUDIO.sfx(on ? "heal" : "click"); showToast(on ? "❤️ " + monLabel(m) + " ist jetzt dein Partner! (+20 % EP)" : "🤍 " + monLabel(m) + " ist nicht mehr dein Partner.", 3200); }, 0);
      return { ...p, team, box };
    });
  }
  function sortBoxBy(mode) {
    AUDIO.sfx("click");
    setPlayer(p => p ? { ...p, box: sortBox(p.box || [], mode) } : p);
  }
  function reorderTeam(from, to) {
    setPlayer(p => {
      if (!p) return p;
      const t = [...p.team];
      if (to < 0 || to >= t.length) return p;
      const [m] = t.splice(from, 1);
      t.splice(to, 0, m);
      return {
        ...p,
        team: t
      };
    });
  }
  function renameMon(loc, i, val) {
    const nick = cleanNick(val);
    setPlayer(p => {
      if (!p) return p;
      const arr = [...((loc === "team" ? p.team : p.box) || [])];
      const m = arr[i];
      if (!m) return p;
      const nm = { ...m };
      if (nick && nick !== m.name) nm.nick = nick; else delete nm.nick;
      arr[i] = nm;
      if ((m.nick || "") !== (nm.nick || "")) setTimeout(() => showToast(nm.nick ? `🏷️ ${m.name} heißt jetzt „${nm.nick}“!` : `🏷️ ${m.name} trägt wieder seinen Artnamen.`), 0);
      return loc === "team" ? { ...p, team: arr } : { ...p, box: arr };
    });
  }
  function releaseBox(i) {
    setPlayer(p => {
      if (!p) return p;
      const box = [...(p.box || [])];
      const [m] = box.splice(i, 1);
      if (m) setTimeout(() => showToast(`${monLabel(m)} wurde freigelassen.`), 0);
      return {
        ...p,
        box
      };
    });
  }
  // Entwicklung starten (Level-3-Starter) → Sequenz-Screen
  function onEvolve(loc, idx) {
    const src = (loc === "team" ? player.team : player.box) || [];
    const m = src[idx];
    if (!m || !EVO[m.key] || (m.level || 1) < MAXLV) return;
    evoReturnRef.current = scr;
    setEvolving({
      loc,
      idx,
      fromKey: m.key,
      toKey: EVO[m.key]
    });
    setShowMenu(false);
    go("evolve");
  }
  function applyEvolve() {
    if (!evolving) return;
    AUDIO.sfx("evolve");
    const {
      loc,
      idx,
      toKey
    } = evolving;
    setPlayer(p => {
      if (!p) return p;
      const arr = [...(loc === "team" ? p.team : p.box)];
      const old = arr[idx];
      if (!old) {
        return p;
      }
      const nm = mkMon(toKey, MAXLV);
      nm.xp = LV_XP[MAXLV - 1] || 0; // bleibt auf Max-Level
      if (old.shiny) nm.shiny = true;
      if (old.nick) nm.nick = old.nick;
      if (old.partner) nm.partner = true;
      if (old.wins) nm.wins = old.wins;
      arr[idx] = nm;
      const caught = p.caught.includes(toKey) ? p.caught : [...p.caught, toKey];
      const seen = (p.seen || []).includes(toKey) ? p.seen : [...(p.seen || []), toKey];
      return loc === "team" ? {
        ...p,
        team: arr,
        caught,
        seen
      } : {
        ...p,
        box: arr,
        caught,
        seen
      };
    });
    const ret = evoReturnRef.current;
    setEvolving(null);
    go(ret === "city" ? "city" : "overworld");
  }
  // Prof. Seestern (Konstanz) → Parole-Eingabe
  function onSeestern() {
    go("parole");
  }
  function devUnlockAll() {
    setPlayer(p => {
      if (!p) return p;
      const allKeys = [...BASE_KEYS, "walox"];
      const box = ["walox", ...allKeys.filter(k => k !== "walox")].map(k => mkMon(k, MAXLV)); // alle auf Max-Level, unentwickelt
      const caught = Array.from(new Set([...(p.caught || []), ...allKeys]));
      const seen = Array.from(new Set([...(p.seen || []), ...allKeys]));
      const beaten = CITIES.filter(c => !c.rival).map(c => c.id); // alle Städte-Bosse, nicht Yuri
      const baits = Object.keys(BAITS);
      return {
        ...p,
        box: box.slice(0, BOX_MAX),
        caught,
        seen,
        beaten,
        baits,
        waloxUnlocked: true,
        waloxDefeated: true,
        perlen: 9999,
        items: {
          heiltrank: 9,
          supertrank: 5,
          beleber: 5,
          koederdose: 3,
          profikoeder: 5,
          tauchmaske: 1
        }
      };
    });
    setTimeout(() => showToast("🔧 Entwickler-Testmodus aktiviert!", 3200), 60);
    setCurCity(null);
    go("overworld");
  }
  // Kein Platz für ein neues Aquariummon (Team voll UND Box voll)
  const noRoom = (player?.team?.length || 0) >= 3 && (player?.box?.length || 0) >= BOX_MAX;
  function trainMon(i) {
    const t = todayStr();
    const m = player && player.team[i];
    if (!m || (m.level || 1) >= MAXLV || trainLeft(player) <= 0 || (player.perlen || 0) < TRAIN_COST) return;
    setPlayer(p => {
      if (!p || trainLeft(p) <= 0 || (p.perlen || 0) < TRAIN_COST) return p;
      const team = [...p.team];
      const cur = team[i];
      if (!cur || (cur.level || 1) >= MAXLV) return p;
      const nm = grantXp(cur, TRAIN_XP);
      const up = nm._leveled;
      delete nm._leveled;
      team[i] = nm;
      setTimeout(() => { AUDIO.sfx(up ? "levelup" : "buff"); showToast(up ? "🏋️ " + monLabel(nm) + " trainiert hart → Lv" + nm.level + "!" : "🏋️ " + monLabel(nm) + " trainiert: +" + TRAIN_XP + " EP (💰-" + TRAIN_COST + ")", 3000); }, 0);
      const cnt = p.trainDay === t ? (p.trainCount || 0) : 0;
      return { ...p, team, perlen: (p.perlen || 0) - TRAIN_COST, trainDay: t, trainCount: cnt + 1, trainTotal: (p.trainTotal || 0) + 1 };
    });
  }
  function ferryTo(cityId) {
    const c = CITIES.find(x => x.id === cityId);
    const fc = ferryCost(player, c);
    if (!player || !ferryOk(player, c) || (player.perlen || 0) < fc || (curCity && curCity.id === cityId)) return;
    setPlayer(p => p ? { ...p, perlen: Math.max(0, (p.perlen || 0) - fc), ferryCount: (p.ferryCount || 0) + 1 } : p);
    OW.pos = { x: c.ex * TS + TS / 2, y: c.ey * TS + TS / 2 };
    OW.facing = "down";
    setShowMenu(false);
    setTimeout(() => showToast("⛴️ Die Fähre legt in " + c.name + " an. " + (fc ? "(💰-" + fc + ")" : "Willkommen im Heimathafen! 🏠"), 3200), 0);
    enterTown(c);
  }
  function enterTown(city) {
    AUDIO.sfx("door");
    setCurCity(city);
    go("city");
  }
  function fightTrainer(city) {
    const B = city.boss;
    if (city.rival) {
      // Yuri ist immer besiegbar, aber die härteste Prüfung im Spiel
      const evoCount = STARTER_EVOS.filter(k => (player?.team || []).some(m => m.key === k)).length;
      const tough = (B.tough || 1.3) * (1 - evoCount * 0.06); // mit entwickelten Startern etwas milder
      const rivalMons = B.mons.map(k => {
        const m = mkMon(k, B.lv || 3);
        m.maxHp = m.hp = Math.round(m.maxHp * tough);
        m.atk = Math.round(m.atk * (1 + (tough - 1) * 0.55));
        return m;
      });
      setBattle({
        isTrainer: true,
        trainerName: B.name,
        enemies: rivalMons,
        cityId: null,
        finale: false,
        rival: true
      });
      showDlg(evoCount === 3 ? [{
        spk: B.name,
        ico: "🥷",
        txt: "Du kommst mit voll entwickelten Startern? Endlich ein echtes Duell!"
      }, {
        spk: player?.name || "Du",
        ico: "🎣",
        txt: "Koidrako, Barrakoloss, Salmorai — machen wir's, Yuri!"
      }] : [{
        spk: B.name,
        ico: "🥷",
        txt: "Ah, der berühmte Angler vom Bodensee. Ich bin Yuri, dein Rivale."
      }, {
        spk: B.name,
        ico: "🥷",
        txt: "Meine Aquariummon sind alle voll entwickelt. Zeig mir, was du draufhast!"
      }, {
        spk: player?.name || "Du",
        ico: "🎣",
        txt: "Das werden wir sehen!"
      }], () => go("battle"));
      return;
    }
    // Städte-Bosse: steigende Level, größere Teams, mehr Zähigkeit
    const t = B.tough || 1;
    const bossMons = B.mons.map(k => {
      const m = mkMon(k, B.lv || 1);
      m.maxHp = m.hp = Math.round(m.maxHp * t);
      m.atk = Math.round(m.atk * (1 + (t - 1) * 0.6));
      return m;
    });
    setBattle({
      isTrainer: true,
      trainerName: B.name,
      enemies: bossMons,
      cityId: city.id,
      finale: !!city.finale,
      bait: city.bait
    });
    DLGS[city.si] ? showDlg(DLGS[city.si], () => go("battle")) : go("battle");
  }
  function treeGift(cityId) {
    const t = todayStr();
    if (!player || player.treeDay === t) return;
    const c = CITIES.find(x => x.id === cityId);
    AUDIO.sfx("bell");
    showToast("🎄 Unter dem Lichterbaum in " + (c ? c.name : "der Stadt") + " liegt ein Geschenk: 💰+" + TREE_GIFT + "!", 4200);
    setPlayer(p => {
      if (!p || p.treeDay === t) return p;
      const tc = p.treeCities || [];
      return { ...p, treeDay: t, perlen: (p.perlen || 0) + TREE_GIFT, treeCities: tc.includes(cityId) ? tc : [...tc, cityId] };
    });
  }
  function discoverLandmark(id, label) {
    let isNew = false;
    setPlayer(p => {
      if (!p || (p.landmarks || []).includes(id)) return p;
      isNew = true;
      return {
        ...p,
        landmarks: [...(p.landmarks || []), id],
        perlen: (p.perlen || 0) + 25
      };
    });
    AUDIO.sfx("levelup");
    setTimeout(() => showToast(`🧭 Wahrzeichen entdeckt: ${label}! 💰+25`, 3200), 0);
    if (LANDMARK_FACTS[id]) setTimeout(() => showToast("💡 " + LANDMARK_FACTS[id], 6500), 3300);
  }
  function centerOpen() {
    centerHeal();
    setShowShop(true);
  }
  function centerHeal() {
    AUDIO.sfx("heal");
    setPlayer(p => p ? {
      ...p,
      team: p.team.map(m => ({
        ...m,
        hp: m.maxHp
      })),
      rods: Math.max(p.rods || 0, 5)
    } : p);
  }
  function exitCity() {
    if (curCity) {
      OW.pos = {
        x: curCity.ex * TS + TS / 2,
        y: curCity.ey * TS + TS / 2
      };
      OW.facing = "down";
    }
    setCurCity(null);
    go("overworld");
  }
  function markSeen(monKey) {
    if (player && (player.wishList || []).includes(monKey) && MONS[monKey]) {
      AUDIO.sfx("bell");
      setTimeout(() => showToast("📌 Dein Wunschfang " + MONS[monKey].name + " ist aufgetaucht!", 3600), 0);
    }
    setPlayer(p => p && !(p.seen || []).includes(monKey) ? {
      ...p,
      seen: [...(p.seen || []), monKey]
    } : p);
  }
  const [showShop, setShowShop] = useState(false);
  function diveIn() {
    UW_POS.pos = uwStartPos();
    UW_POS.facing = "right";
    setCurCity(null);
    go("underwater");
  }
  function surface() {
    OW.pos = {
      x: DIVE_TILE.x * TS + TS / 2,
      y: DIVE_TILE.y * TS + TS / 2
    };
    OW.facing = "down";
    go("overworld");
  }
  function uwWild(monKey) {
    markSeen(monKey);
    const prog = (player?.baits || []).length;
    const byProg = prog >= 4 ? 3 : 2; // Unterwasser ist etwas anspruchsvoller
    const best = Math.max(1, ...(player?.team || []).map(m => m.level || 1));
    const lv = Math.max(1, Math.min(byProg, best));
    setBattle({
      isTrainer: false,
      enemies: [rollShiny(mkMon(monKey, lv))],
      cityId: null,
      finale: false,
      underwater: true,
      returnTo: "underwater"
    });
    go("battle");
  }
  function openChest(id) {
    const [it, n] = chestLoot(id);
    setPlayer(p => {
      if (!p || (p.chests || []).includes(id)) return p;
      const chests = [...(p.chests || []), id];
      if (it === "perlen") return {
        ...p,
        chests,
        perlen: (p.perlen || 0) + n
      };
      return {
        ...p,
        chests,
        items: {
          ...(p.items || {}),
          [it]: ((p.items || {})[it] || 0) + n
        }
      };
    });
  }
  function consumeItem(key) {
    setPlayer(p => p ? {
      ...p,
      picnicCount: (p.picnicCount || 0) + (ITEMS[key] && ITEMS[key].healAll ? 1 : 0),
      items: {
        ...(p.items || {}),
        [key]: Math.max(0, ((p.items || {})[key] || 0) - 1)
      }
    } : p);
  }
  // Item außerhalb des Kampfes benutzen (idx = Teamplatz)
  function useItemOn(key, idx) {
    const it = ITEMS[key];
    setPlayer(p => {
      if (!p || !(((p.items || {})[key] || 0) > 0)) return p;
      const items = {
        ...p.items,
        [key]: p.items[key] - 1
      };
      if (it.rods) return {
        ...p,
        items,
        rods: (p.rods || 0) + it.rods
      };
      if (it.healAll) {
        if (!p.team.some(m => m.hp > 0 && m.hp < m.maxHp)) return p;
        return { ...p, items, picnicCount: (p.picnicCount || 0) + 1, team: p.team.map(m => m.hp > 0 ? { ...m, hp: Math.min(m.maxHp, m.hp + it.healAll) } : m) };
      }
      const m = p.team[idx];
      if (!m) return p;
      if (it.heal) {
        if (m.hp <= 0 || m.hp >= m.maxHp) return p;
        const team = [...p.team];
        team[idx] = {
          ...m,
          hp: Math.min(m.maxHp, m.hp + it.heal)
        };
        return {
          ...p,
          team,
          items
        };
      }
      if (it.revive) {
        if (m.hp > 0) return p;
        const team = [...p.team];
        team[idx] = {
          ...m,
          hp: Math.max(1, Math.round(m.maxHp * it.revive))
        };
        return {
          ...p,
          team,
          items
        };
      }
      return p;
    });
    AUDIO.sfx("heal");
  }
  function answerQuiz(i) {
    const t = todayStr();
    if (!player || player.quizDay === t) return;
    const qz = quizFor(t), ok = i === qz.ans;
    AUDIO.sfx(ok ? "levelup" : "deny");
    showToast(ok ? "❓ Richtig! 💰+" + QUIZ_REWARD : "❓ Leider falsch – richtig ist „" + qz.opts[qz.ans] + "“.", 3600);
    setPlayer(p => {
      if (!p || p.quizDay === t) return p;
      return { ...p, quizDay: t, quizPick: i, quizCount: (p.quizCount || 0) + (ok ? 1 : 0), perlen: (p.perlen || 0) + (ok ? QUIZ_REWARD : 0) };
    });
  }
  function openAdvent(day) {
    const st = adventState();
    const id = st.year + "-" + day;
    if (!player || day > st.open || (player.advent || []).includes(id)) return;
    const g = adventGift(day);
    AUDIO.sfx("bell");
    showToast("🎄 Türchen " + day + ": " + adventGiftText(g) + (g.item ? " " + ITEMS[g.item].name : ""), 3600);
    setPlayer(p => {
      if (!p || (p.advent || []).includes(id)) return p;
      const items = { ...(p.items || {}) };
      if (g.item) items[g.item] = (items[g.item] || 0) + g.n;
      return { ...p, advent: [...(p.advent || []), id], perlen: (p.perlen || 0) + g.perlen, items };
    });
  }
  function claimAch(ids) {
    const open = achOpen(player).filter(id => ids.includes(id));
    if (!open.length) return;
    AUDIO.sfx("levelup");
    showToast("🏅 Erfolgs-Belohnung: 💰+" + open.length * ACH_REWARD + " Perlen");
    setPlayer(p => {
      if (!p) return p;
      const have = p.achClaimed || [];
      const add = open.filter(id => !have.includes(id));
      return { ...p, achClaimed: [...have, ...add], perlen: (p.perlen || 0) + add.length * ACH_REWARD };
    });
  }
  function bankOp(kind, n) {
    const t = todayStr();
    setPlayer(p => {
      if (!p) return p;
      const { bal, gain } = bankAccrue(p, t);
      const amt = Math.max(0, Math.floor(n || 0));
      let bank = bal, perlen = p.perlen || 0;
      if (kind === "in") { const x = Math.min(amt, perlen); bank += x; perlen -= x; }
      else { const x = Math.min(amt, bank); bank -= x; perlen += x; }
      return { ...p, bank, perlen, bankDay: t, bankInterest: (p.bankInterest || 0) + gain, bankBest: Math.max(p.bankBest || 0, bank) };
    });
    AUDIO.sfx("catch");
  }
  function spinWheel(idx) {
    const w = WHEEL[idx];
    if (!player || !w || !wheelFree(player)) return;
    const t = todayStr();
    setTimeout(() => { AUDIO.sfx("levelup"); showToast("🎡 Glücksrad: " + wheelText(w) + "!", 3200); }, 2700);
    setPlayer(p => {
      if (!p || !wheelFree(p)) return p;
      const items = { ...(p.items || {}) };
      if (w.item) items[w.item] = (items[w.item] || 0) + 1;
      return { ...p, items, perlen: (p.perlen || 0) + (w.perlen || 0), wheelDay: t, wheelCount: (p.wheelCount || 0) + 1 };
    });
  }
  function buyItem(key) {
    const it = ITEMS[key];
    if (!it || it.key) return;
    const t = todayStr();
    const deal = key === dealKey(t) && dealLeft(player, t) > 0;
    const price = deal ? dealPrice(key) : it.price;
    if ((player?.perlen || 0) < price) {
      AUDIO.sfx("deny");
      showToast("💰 Nicht genug Perlen.");
      return;
    }
    AUDIO.sfx("catch");
    if (deal) showToast("🏷️ Schnäppchen! " + (it.price - price) + " Perlen gespart.");
    setPlayer(p => p ? {
      ...p,
      perlen: p.perlen - price,
      items: {
        ...(p.items || {}),
        [key]: ((p.items || {})[key] || 0) + 1
      },
      ...(deal ? {
        dealDay: t,
        dealBought: (p.dealDay === t ? p.dealBought || 0 : 0) + 1,
        dealCount: (p.dealCount || 0) + 1
      } : {})
    } : p);
  }
  function owWild(monKey) {
    markSeen(monKey);
    // Wildes Level folgt dem Fortschritt UND dem Team – nie stärker als das eigene Beste
    const prog = (player?.baits || []).length;
    const byProg = prog >= 4 ? 3 : prog >= 2 ? 2 : 1;
    const best = Math.max(1, ...(player?.team || []).map(m => m.level || 1));
    const lv = Math.max(1, Math.min(byProg, best));
    setBattle({
      isTrainer: false,
      enemies: [rollShiny(mkMon(monKey, lv))],
      cityId: null,
      finale: false
    });
    go("battle");
  }
  function startWalox() {
    showDlg([{
      spk: "???",
      ico: "🌊",
      txt: "Das Wasser der Seemitte beginnt zu brodeln..."
    }, {
      spk: "Walox",
      ico: "🐳",
      txt: "Ein gewaltiger Schatten steigt empor — der legendäre Walox!"
    }, {
      spk: player?.name || "Du",
      ico: "🎣",
      txt: "Als bester Angler nehme ich die Herausforderung an!"
    }], () => {
      const w = mkMon("walox", 3);
      w.maxHp = w.hp = Math.round(w.maxHp * 1.4);
      w.atk = Math.round(w.atk * 1.1);
      w.def = Math.round(w.def * 1.1);
      setBattle({
        isTrainer: true,
        trainerName: "⭐ Legendär",
        enemies: [w],
        cityId: null,
        finale: false,
        walox: true
      });
      go("battle");
    });
  }
  // Strudel betreten (nachdem Walox bezwungen) → Bester-Angler-Bildschirm
  function enterStrudel() {
    go("legend");
  }
  function continuePlaying() {
    setCurCity(null);
    go("overworld");
  }
  // Nach dem Bester-Angler-Bildschirm: Hinweis auf Ravensburg & weitere Seen
  function legendContinue() {
    setCurCity(null);
    showDlg([{
      spk: "Prof. Seestern",
      ico: "🧑‍🔬",
      txt: "Du hast Walox bezwungen — der beste Angler am ganzen Bodensee!"
    }, {
      spk: "Prof. Seestern",
      ico: "🧑‍🔬",
      txt: "Im Norden liegt Ravensburg. Dort soll ein starker Rivale auf dich warten."
    }, {
      spk: "Prof. Seestern",
      ico: "🧑‍🔬",
      txt: "Und denk dran: Der Bodensee ist nicht der einzige See. Sieh dich ruhig weiter um!"
    }], () => go("overworld"));
  }
  function onBattleWin(cityId, isFinale, caughtMon, participants, finalTeam) {
    AUDIO.sfx("win");
    // Kampfschaden bleibt erhalten – K.O. bleibt K.O. bis Center oder Beleber
    if (finalTeam) setPlayer(p => p ? {
      ...p,
      team: p.team.map((m, i) => ({
        ...m,
        hp: Math.max(0, Math.min(m.maxHp, finalTeam[i]?.hp ?? m.hp))
      }))
    } : p);
    const enemyLv = (battle?.enemies || []).reduce((a, e) => a + (e.level || 1), 0) || 1;
    const xpGain = battle?.walox ? 420 : battle?.rival ? 400 : battle?.isTrainer ? 40 * enemyLv : 26 * (battle?.enemies?.[0]?.level || 1);
    const lvSum = (battle?.enemies || []).reduce((a, e) => a + (e.level || 1), 0) || 1;
    const perlen = battle?.walox ? 300 : battle?.rival ? 500 : battle?.isTrainer ? 30 * lvSum : 12 * lvSum;
    setPlayer(p => p ? {
      ...p,
      perlen: (p.perlen || 0) + perlen
    } : p);
    awardXp(xpGain, participants, perlen);
    if (caughtMon) gainMon(tameMon(caughtMon));
    if (cityId && rematchReady(player, cityId)) {
      const cn = (CITIES.find(c => c.id === cityId) || {}).name || "der Arena";
      setTimeout(() => showToast("🏟️ Revanche gewonnen in " + cn + "! Bonus 💰+" + REMATCH_BONUS, 3600), 1200);
    }
    if (cityId) setPlayer(p => {
      if (!p) return p;
      const t = todayStr();
      const rematch = rematchReady(p, cityId);
      const arenaWins = { ...(p.arenaWins || {}), [cityId]: (((p.arenaWins || {})[cityId]) || 0) + 1 };
      p = rematch ? { ...p, arenaWins, perlen: (p.perlen || 0) + REMATCH_BONUS, rematchDay: { ...(p.rematchDay || {}), [cityId]: t }, rematchCount: (p.rematchCount || 0) + 1 } : { ...p, arenaWins };
      const beaten = p.beaten.includes(cityId) ? p.beaten : [...p.beaten, cityId];
      const bait = battle?.bait;
      const baits = bait && !(p.baits || []).includes(bait) ? [...(p.baits || []), bait] : p.baits || [];
      const items = {
        ...(p.items || {})
      };
      if (bait === "insekt" && !items.tauchmaske) {
        items.tauchmaske = 1;
        setTimeout(() => showToast("🤿 Tauchmaske erhalten! Der Tauchplatz am Nordufer ist offen.", 4200), 1800);
      }
      return {
        ...p,
        beaten,
        baits,
        items
      };
    });
    setPlayer(p => p ? {
      ...p,
      team: p.team.map(m => m.hp > 0 ? {
        ...m,
        hp: Math.min(m.maxHp, m.hp + Math.floor(m.maxHp * .15))
      } : m)
    } : p);
    // Rivale Yuri bezwungen (nur mit 3 entwickelten Startern möglich)
    if (battle?.rival) {
      go("rivalwin");
      return;
    }
    // Walox bezwungen → er bittet darum, dem Team beizutreten
    if (battle?.walox) {
      setPlayer(p => p ? {
        ...p,
        waloxDefeated: true
      } : p);
      showDlg([{
        spk: "Walox",
        ico: "🐳",
        txt: "Du hast mich im ehrlichen Kampf bezwungen, Angler."
      }, {
        spk: "Walox",
        ico: "🐳",
        txt: "Selten traf ich auf solche Stärke. Ich möchte fortan an DEINER Seite kämpfen!"
      }, {
        spk: "Walox",
        ico: "🐳",
        txt: "Nimm mich in dein Team auf — gemeinsam beschützen wir den Bodensee."
      }, {
        spk: player?.name || "Du",
        ico: "🎣",
        txt: "Willkommen im Team, Walox!"
      }], () => {
        gainMon(mkMon("walox", 3));
        setTimeout(() => showToast("🐳 Walox ist deinem Team beigetreten!", 3200), 60);
        go("overworld");
      });
      return;
    }
    if (isFinale) {
      setPlayer(p => p ? {
        ...p,
        waloxUnlocked: true
      } : p);
      go("bregenzwin");
      return;
    }
    if (battle?.returnTo === "underwater") {
      go("underwater");
      return;
    }
    if (curCity) go("city");else go("overworld");
  }
  // Flaschenpost (v34): neue Notiz (falls noch welche fehlen) + Perlen
  function findBottle() {
    const have = (player && player.bottles) || [];
    const open = BOTTLE_NOTES.map((_, i) => i).filter(i => !have.includes(i));
    const idx = open.length ? open[Math.floor(Math.random() * open.length)] : -1;
    setTimeout(() => { AUDIO.sfx("bell"); showToast("🍾 Flaschenpost! 💰+" + BOTTLE_PERLEN + (idx >= 0 ? " · " + BOTTLE_NOTES[idx] : ""), 7000); }, 2600);
    setPlayer(p => {
      if (!p) return p;
      const b = p.bottles || [];
      return { ...p, perlen: (p.perlen || 0) + BOTTLE_PERLEN, bottles: idx >= 0 && !b.includes(idx) ? [...b, idx] : b };
    });
  }
  function onFishCaught(k, size, perfect) {
    AUDIO.sfx("catch");
    if (player) {
      const ns = perfect ? (player.fishStreak || 0) + 1 : 0;
      if (perfect) setTimeout(() => showToast("🎯 Fehlerfrei-Serie " + ns + "! 💰+" + streakBonus(ns), 3000), 900);
      else if ((player.fishStreak || 0) > 0) setTimeout(() => showToast("🎯 Serie beendet (" + player.fishStreak + "). Nächstes Mal ohne Fehlgriff!", 3000), 900);
      setPlayer(p => p ? { ...p, fishStreak: ns, fishStreakBest: Math.max(p.fishStreakBest || 0, ns), perlen: (p.perlen || 0) + (perfect ? streakBonus(ns) : 0) } : p);
    }
    gainMon(tameMon(rollShiny(mkMon(k, 2))));
    setPlayer(p => {
      if (!p) return p;
      const recs = { ...(p.fishRecords || {}) };
      if (size > 0 && size > (recs[k] || 0)) recs[k] = size;
      return {
        ...p,
        rods: Math.max(0, (p.rods || 0) - 1),
        fishRecords: recs
      };
    });
    if (Math.random() < BOTTLE_CHANCE) findBottle();
    go("city");
  }
  function onGameOver(finalTeam) {
    AUDIO.sfx("lose");
    setPlayer(p => p ? {
      ...p,
      team: p.team.map(m => ({
        ...m,
        hp: Math.max(1, Math.floor(m.maxHp * .5))
      })),
      perlen: Math.floor((p.perlen || 0) * .9)
    } : p);
    if (battle?.returnTo === "underwater") {
      OW.pos = {
        x: DIVE_TILE.x * TS + TS / 2,
        y: DIVE_TILE.y * TS + TS / 2
      };
      OW.facing = "down";
      go("overworld");
      return;
    }
    if (battle?.rival) {
      go("rivalend");
      return;
    } // gegen den Rivalen verloren → Ausblick/Feedback
    go(battle?.walox ? "overworld" : curCity ? "city" : "overworld");
  }
  async function doSave() {
    if (player) await saveGame({
      ...player,
      owX: OW.pos.x,
      owY: OW.pos.y,
      owFacing: OW.facing
    });
  }
  // Nach Bregenz-Sieg zurück in die Welt, Spieler erscheint am Bregenz-Ausgang
  function continueAfterBregenz() {
    const b = CITIES.find(c => c.id === "bregenz");
    if (b) {
      OW.pos = {
        x: b.ex * TS + TS / 2,
        y: b.ey * TS + TS / 2
      };
      OW.facing = "down";
    }
    setCurCity(null);
    go("overworld");
  }
  const baitBonus = (player?.baits || []).reduce((s, bk) => s + (BAITS[bk]?.bonus || 0), 0);
  // Bregenz (Finale) erst betretbar, wenn alle 4 anderen Köder gesammelt sind
  function cityEntryGate(city) {
    if (city.id === "bregenz") {
      const need = ["wurm", "insekt", "spinner", "blinker"];
      const have = player?.baits || [];
      const missing = need.filter(b => !have.includes(b));
      if (missing.length > 0) return `🔒 Bregenz versiegelt! Erst alle ${need.length} Köder sammeln (${need.length - missing.length}/${need.length}).`;
    }
    if (city.id === "ravensburg" && !player?.waloxDefeated) {
      return "🔒 Ravensburg ist noch verschlossen. Beweise dich erst überall am Bodensee.";
    }
    return null;
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100dvh",
      overflow: "hidden",
      // Karten füllen den ganzen Bildschirm, alles andere bleibt neben Kamera-Aussparung und Gestenleiste
      padding: ["overworld", "city", "underwater"].includes(scr) ? 0 : `${safe("top", 0)} ${safe("right", 0)} ${safe("bottom", 0)} ${safe("left", 0)}`,
      fontFamily: "'Press Start 2P',monospace",
      lineHeight: 1.4,
      background: "#020c18"
    }
  }, /*#__PURE__*/React.createElement("style", null, `@font-face{font-family:'Press Start 2P';font-style:normal;font-weight:400;font-display:swap;src:url(vendor/fonts/press-start-2p-latin-400-normal.woff2) format('woff2')}*{box-sizing:border-box;margin:0;padding:0}button{cursor:pointer;min-height:34px;touch-action:manipulation}html[data-input=touch] button{min-height:40px}
html[data-input=keys] :focus,html[data-input=pad] :focus{outline:3px solid #fde047;outline-offset:2px}
.amon-tabs{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px;width:100%;max-width:640px}.amon-moves button{overflow-wrap:anywhere}.amon-moves{grid-template-columns:repeat(2,minmax(0,1fr))}
@media (max-height:600px){.amon-type{display:none}}
@media (max-width:560px){.amon-tabs{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media (max-height:480px) and (min-width:561px){.amon-moves button{overflow-wrap:anywhere}.amon-moves{grid-template-columns:repeat(4,minmax(0,1fr))}}::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#0e4a7a}@keyframes monIdle{from{transform:translateY(0)}to{transform:translateY(-5px)}}`), scr === "title" && /*#__PURE__*/React.createElement(TitleScreen, {
    onNewGame: startNew,
    onLoad: loadGame,
    onImport: importSave,
    savedName: savedName
  }), scr === "character" && /*#__PURE__*/React.createElement(CharacterScreen, {
    onDone: onCharDone
  }), scr === "starter" && player && /*#__PURE__*/React.createElement(StarterScreen, {
    playerName: player.name,
    onPick: onStarterPick
  }), scr === "dialogue" && dlg && /*#__PURE__*/React.createElement(DialogueScreen, {
    state: dlg,
    playerName: player?.name,
    playerGender: player?.gender,
    onNext: nextDlg
  }), scr === "overworld" && player && /*#__PURE__*/React.createElement(OverworldScreen, {
    key: epoch,
    player: player,
    onEnterTown: enterTown,
    onWild: owWild,
    onMenu: () => setShowMenu(true),
    canEnter: cityEntryGate,
    onWalox: startWalox,
    onStrudel: enterStrudel,
    onDive: diveIn
  }), scr === "underwater" && player && /*#__PURE__*/React.createElement(UnderwaterScreen, {
    player: player,
    onWild: uwWild,
    onExit: surface,
    onMenu: () => setShowMenu(true),
    onChest: openChest
  }), scr === "city" && curCity && player && /*#__PURE__*/React.createElement(CityInterior, {
    city: curCity,
    player: player,
    beaten: player.beaten.includes(curCity.id),
    onArena: () => fightTrainer(curCity),
    onCenter: centerOpen,
    onFish: () => go("fishing"),
    onExit: exitCity,
    onMenu: () => setShowMenu(true),
    onSeestern: onSeestern,
    onLandmark: discoverLandmark,
    onTree: treeGift
  }), scr === "fishing" && curCity && player && /*#__PURE__*/React.createElement(FishingScreen, {
    city: curCity,
    baitBonus: baitBonus,
    records: player.fishRecords || {},
    onCaught: onFishCaught,
    onBack: () => go("city"),
    onEscape: () => setPlayer(p => p && (p.fishStreak || 0) > 0 ? { ...p, fishStreak: 0 } : p),
    streak: player.fishStreak || 0,
    streakBest: player.fishStreakBest || 0,
    caughtKeys: player.caught || [],
    seenKeys: player.seen || []
  }), scr === "battle" && battle && player && /*#__PURE__*/React.createElement(BattleScreen, {
    data: battle,
    player: player,
    onWin: onBattleWin,
    onLose: onGameOver,
    onUseItem: consumeItem,
    onFast: f => setPlayer(p => p ? { ...p, battleFast: f } : p)
  }), scr === "evolve" && evolving && /*#__PURE__*/React.createElement(EvolveScreen, {
    fromKey: evolving.fromKey,
    toKey: evolving.toKey,
    onDone: applyEvolve
  }), scr === "parole" && /*#__PURE__*/React.createElement(ParoleScreen, {
    onSubmit: devUnlockAll,
    onCancel: () => go(curCity ? "city" : "overworld")
  }), scr === "bregenzwin" && /*#__PURE__*/React.createElement(CreditsScreen, {
    onRestart: continueAfterBregenz
  }), scr === "legend" && /*#__PURE__*/React.createElement(LegendScreen, {
    onRestart: () => {
      deleteSave();
      setPlayer(null);
      setSavedName(null);
      go("title");
    },
    onContinue: legendContinue
  }), scr === "rivalend" && /*#__PURE__*/React.createElement(RivalEndScreen, {
    onContinue: continuePlaying
  }), scr === "rivalwin" && /*#__PURE__*/React.createElement(RivalWinScreen, {
    onContinue: continuePlaying
  }), showMenu && player && /*#__PURE__*/React.createElement(MenuScreen, {
    player: player,
    onClose: () => setShowMenu(false),
    onSave: doSave,
    onImport: importSave,
    onToBox: toBox,
    onToTeam: toTeam,
    onRelease: releaseBox,
    onEvolve: onEvolve,
    onReorder: reorderTeam,
    onAudio: (mu, sx) => setPlayer(p => p ? {
      ...p,
      musicOn: mu,
      sfxOn: sx
    } : p),
    onUseItem: useItemOn,
    onClaimAch: claimAch,
    onFerry: ferryTo,
    onTrain: trainMon,
    onWish: k => setPlayer(p => {
      if (!p || (p.caught || []).includes(k)) return p;
      const wl = p.wishList || [];
      if (wl.includes(k)) return { ...p, wishList: wl.filter(x => x !== k) };
      return wl.length >= WISH_MAX ? p : { ...p, wishList: [...wl, k] };
    }),
    onJuke: k => setPlayer(p => p && !(p.jukebox || []).includes(k) ? { ...p, jukebox: [...(p.jukebox || []), k] } : p),
    here: curCity ? curCity.id : null,
    onVolume: v => setPlayer(p => p ? { ...p, volume: v } : p),
    onFast: f => setPlayer(p => p ? { ...p, battleFast: f } : p),
    onAdvent: openAdvent,
    onNick: renameMon,
    onQuiz: answerQuiz,
    onSortBox: sortBoxBy,
    onPartner: setPartner,
    onSkip: throwStone,
    onDig: digShell,
    onPlan: claimPlan,
    onTitle: id => setPlayer(p => p && (id === "" || achUnlocked(p).includes(id)) ? { ...p, title: id } : p),
    onHome: id => setPlayer(p => p && (id === "" || ferryOk(p, CITIES.find(c => c.id === id))) ? { ...p, homeCity: id } : p)
  }), showShop && player && /*#__PURE__*/React.createElement(ShopScreen, {
    player: player,
    onBuy: buyItem,
    onClose: () => setShowShop(false),
    onSpin: spinWheel,
    onBank: bankOp
  }), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      // Karte: unter der Anzeige. Sonst unten, damit Kopfzeile und Reiter frei bleiben
      ...(["overworld", "city", "underwater"].includes(scr) && !showMenu && !showShop ? { top: safe("top", 104) } : { bottom: safe("bottom", 14) }),
      left: 0,
      right: 0,
      margin: "0 auto",
      width: "fit-content",
      zIndex: 300,
      background: "rgba(2,12,24,.95)",
      border: "1px solid #a78bfa",
      color: "#ddd6fe",
      ...TXT(15),
      pointerEvents: "none",
      padding: "8px 14px",
      borderRadius: 6,
      whiteSpace: "normal",
      maxWidth: "92vw",
      textAlign: "center",
      lineHeight: 1.6,
      boxShadow: "0 0 18px #7c3aed55"
    }
  }, toast), trans && /*#__PURE__*/React.createElement(ScreenTransition, {
    trans: trans,
    onCovered: transCovered,
    onDone: transDone
  }));
}
SETTINGS.load();
INPUT.init();
APP.init();
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(AquariumMon));
