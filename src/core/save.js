
/* ═══════════════════════════════════════════════════ SAVE / LOAD ═══ */
async function saveGame(data) {
  try {
    localStorage.setItem("aquamon_save", JSON.stringify(data));
  } catch {}
}
async function loadSave() {
  try {
    const r = localStorage.getItem("aquamon_save");
    return r ? JSON.parse(r) : null;
  } catch {
    return null;
  }
}
async function deleteSave() {
  try {
    localStorage.removeItem("aquamon_save");
  } catch {}
}
/* Ergänzt fehlende Felder in älteren Spielständen. Verändert nichts, was schon da ist.
   Neue Spielstand-Felder hier mit Standardwert eintragen. */
function migrateSave(s) {
  // backfill new fields for old saves (Box, Level/XP)
  const fix = m => ({
    level: 1,
    xp: 0,
    ...m,
    maxHp: m.maxHp || scaleStat(MONS[m.key]?.maxHp || 40, m.level || 1)
  });
  const merged = {
    seen: s.caught ? [...s.caught] : [],
    baits: [],
    waloxUnlocked: false,
    waloxDefeated: false,
    box: [],
    musicOn: true,
    sfxOn: true,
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
    playMinutes: 0,
    ...s
  };
  merged.items = {
    ...(merged.items || {})
  };
  if ((merged.baits || []).includes("insekt")) merged.items.tauchmaske = 1; // Tauchmaske für bestehende Stände
  merged.team = (merged.team || []).map(fix);
  merged.box = (merged.box || []).map(fix);
  return merged;
}
