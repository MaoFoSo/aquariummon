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
    ["🎡", "Glücksrad drehen", !wheelFree(p), "Seestation"]
  ];
  const extra = [["📜", "Tagesauftrag: " + MONS[questTarget(t)].name + " fangen", p.questDone === t, "Fundort im Seebuch"]];
  const st = adventState();
  if (st.show && st.open > 0) { const day = new Date().getDate(); if (day <= 24) extra.push(["🎄", "Adventstürchen " + day + " öffnen", (p.advent || []).includes(st.year + "-" + day), "🎒-Tab"]); }
  if (isWinterMusic()) extra.push(["🌟", "Geschenk am Lichterbaum", p.treeDay === t, "in einer Stadt"]);
  if ((p.beaten || []).some(id => rematchReady(p, id))) extra.push(["🏟️", "Arena-Revanche (Bonus wartet)", false, "🗺️ Atlas zeigt wo"]);
  const dk = dealKey(t), info = ["🏷️ Angebot in der Seestation: " + ITEMS[dk].ico + " " + ITEMS[dk].name + " für " + dealPrice(dk) + " 💰"];
  if (isWeekend()) info.push(weekendText());
  return { must, extra, info };
}
function planCard(p, onPlan) {
  const E = React.createElement;
  const { must, extra, info } = planItems(p);
  const doneN = must.filter(x => x[2]).length;
  const all = doneN === must.length;
  const claimed = p.planDay === todayStr();
  const row = (x, i) => E("div", { key: i, style: { display: "flex", alignItems: "center", gap: 6, padding: "2px 0", color: x[2] ? "#2c7a45" : "#3f4d6b", fontFamily: TXT_FONT, fontSize: FT(13), lineHeight: 1.7 } },
    E("span", { style: { width: 12 } }, x[2] ? "✓" : "○"), E("span", null, x[0], " ", x[1]), !x[2] && E("span", { style: { color: "#5a6a8c", marginLeft: "auto" } }, x[3]));
  return E("div", { style: { padding: 8, marginBottom: 8, background: "#e2f1fa", border: "1px solid " + (all && !claimed ? "#96590c" : "#23709b55"), borderRadius: 12 } },
    E("div", { style: { color: "#1f6f95", fontSize: F(11), marginBottom: 5 } }, "✅ Tagesplan – ", doneN, "/", must.length, claimed ? " · Bonus abgeholt ✓" : ""),
    E("div", { style: { height: 4, background: "#d9d2c2", borderRadius: 2, overflow: "hidden", marginBottom: 6 } }, E("div", { style: { width: (doneN / must.length * 100) + "%", height: "100%", background: all ? "#96590c" : "#23709b" } })),
    must.map(row),
    extra.length > 0 && E("div", { style: { color: "#56647f", fontFamily: TXT_FONT, fontSize: FT(13), margin: "5px 0 2px" } }, "Extras:"),
    extra.map((x, i) => row(x, "e" + i)),
    info.map((x, i) => E("div", { key: "i" + i, style: { color: "#96590c", ...TXT(13), marginTop: 3 } }, x)),
    all && !claimed && onPlan && E("button", { onClick: onPlan, style: { ...G("#fff0c4", "#96590c"), fontSize: F(10), padding: "6px 10px", marginTop: 6 } }, "🎉 Tagesplan-Bonus abholen (💰+", PLAN_BONUS, ")"));
}
