/* ARENA-REVANCHE (v50): Siege je Arena zählen, erster Revanche-Sieg pro Arena und Tag gibt Bonus */
const REMATCH_BONUS = 40;
const rematchReady = (p, cityId) => !!p && !!cityId && (p.beaten || []).includes(cityId) && (p.rematchDay || {})[cityId] !== todayStr();
const arenaWinTotal = p => Object.values((p && p.arenaWins) || {}).reduce((a, n) => a + (n || 0), 0);
/* TAGESPLAN (v51): Checkliste der täglichen Aktivitäten, Bonus wenn alle Pflichtpunkte erledigt */
const PLAN_BONUS = 25;
function planItems(p) {
  const t = todayStr();
  const must = [
    ["🎁", "Tagesgeschenk abholen", p.dailyLast === t, "kommt automatisch in Oberwelt oder Stadt"],
    ["❓", "Seequiz beantworten", p.quizDay === t, "🎒-Tab"],
    ["🪨", "Steine flitschen (3 Würfe)", skipLeft(p) <= 0, "🎒-Tab"],
    ["🐚", "Muschelsuche (3 Grabungen)", shellPicks(p).length >= SHELL_DIGS, "🎒-Tab"],
    ["🎡", "Glücksrad drehen", !wheelFree(p), "Aquariummon-Center"]
  ];
  const extra = [["📜", "Tagesauftrag: " + MONS[questTarget(t)].name + " fangen", p.questDone === t, "Fundort im Seebuch"]];
  const st = adventState();
  if (st.show && st.open > 0) { const day = new Date().getDate(); if (day <= 24) extra.push(["🎄", "Adventstürchen " + day + " öffnen", (p.advent || []).includes(st.year + "-" + day), "🎒-Tab"]); }
  if (isWinterMusic()) extra.push(["🌟", "Geschenk am Lichterbaum", p.treeDay === t, "in einer Stadt"]);
  if ((p.beaten || []).some(id => rematchReady(p, id))) extra.push(["🏟️", "Arena-Revanche (Bonus wartet)", false, "🗺️ Atlas zeigt wo"]);
  return { must, extra };
}
function planCard(p, onPlan) {
  const E = React.createElement;
  const { must, extra } = planItems(p);
  const doneN = must.filter(x => x[2]).length;
  const all = doneN === must.length;
  const claimed = p.planDay === todayStr();
  const row = (x, i) => E("div", { key: i, style: { display: "flex", alignItems: "center", gap: 6, padding: "2px 0", color: x[2] ? "#4ade80" : "#cbd5e1", fontSize: "clamp(3.5px,.65vw,6px)", lineHeight: 1.7 } },
    E("span", { style: { width: 12 } }, x[2] ? "✓" : "○"), E("span", null, x[0], " ", x[1]), !x[2] && E("span", { style: { color: "#475569", marginLeft: "auto" } }, x[3]));
  return E("div", { style: { padding: 8, marginBottom: 8, background: "#06121f", border: "1px solid " + (all && !claimed ? "#fbbf24" : "#38bdf855"), borderRadius: 5 } },
    E("div", { style: { color: "#7dd3fc", fontSize: "clamp(5px,.9vw,8px)", marginBottom: 5 } }, "✅ Tagesplan – ", doneN, "/", must.length, claimed ? " · Bonus abgeholt ✓" : ""),
    E("div", { style: { height: 4, background: "#1e293b", borderRadius: 2, overflow: "hidden", marginBottom: 6 } }, E("div", { style: { width: (doneN / must.length * 100) + "%", height: "100%", background: all ? "#fbbf24" : "#38bdf8" } })),
    must.map(row),
    extra.length > 0 && E("div", { style: { color: "#64748b", fontSize: "clamp(3.5px,.6vw,6px)", margin: "5px 0 2px" } }, "Extras:"),
    extra.map((x, i) => row(x, "e" + i)),
    all && !claimed && onPlan && E("button", { onClick: onPlan, style: { ...G("#1f1405", "#fbbf24"), fontSize: "clamp(4px,.8vw,7px)", padding: "6px 10px", marginTop: 6 } }, "🎉 Tagesplan-Bonus abholen (💰+", PLAN_BONUS, ")"));
}
