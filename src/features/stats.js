/* REISEBILANZ (v24): Statistik-Karte im 🎒-Tab */
/* SPIELZEIT-UHR (v60): Minuten zählen, Pausen-Hinweis je Stunde am Stück */
const BREAK_EVERY = 60;
const fmtPlay = m => { m = Math.max(0, Math.floor(m || 0)); const h = Math.floor(m / 60); return (h ? h + " Std " : "") + (m % 60) + " Min"; };
function statsCard(p) {
  const E = React.createElement;
  const rows = [
    ["📅", "Spieltage", p.playDays || 0],
    ["⏱️", "Spielzeit", fmtPlay(p.playMinutes)],
    ["🎯", "Fänge", p.catchTotal || 0],
    ["📖", "Arten im Seebuch", dexCount(p) + "/" + BASE_KEYS.length],
    ["✨", "Schillernde", p.shinyCount || 0],
    ["📏", "Angelrekorde", Object.keys(p.fishRecords || {}).length],
    ["🧭", "Wahrzeichen", (p.landmarks || []).length + "/" + LANDMARKS_TOTAL],
    ["🎁", "Truhen", (p.chests || []).length + "/" + UW_CHESTS.length],
    ["🪝", "Köder", (p.baits || []).length + "/" + Object.keys(BAITS).length],
    ["🏅", "Erfolge", achUnlocked(p).length + "/" + ACHIEVEMENTS.length],
    ["📜", "Tagesaufträge", p.questCount || 0],
    ["🏷️", "Schnäppchen", p.dealCount || 0]
  ];
  return E("div", { style: { padding: 8, marginBottom: 8, background: "#e2f1fa", border: "1px solid #23709b55", borderRadius: 12 } },
    E("div", { style: { color: "#23709b", fontSize: F(11), marginBottom: 6 } }, "📊 Reisebilanz von ", p.name || "dir"),
    E("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3px 10px" } },
      rows.map(([ico, lbl, val]) => E("div", { key: lbl, style: { display: "flex", justifyContent: "space-between", gap: 6, color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), lineHeight: 1.9 } },
        E("span", null, ico, " ", lbl), E("span", { style: { color: "#1d2c4d" } }, val)))));
}
function questCard(p) {
  const E = React.createElement, t = todayStr(), k = questTarget(t), mon = MONS[k];
  const done = p.questDone === t;
  const known = (p.seen || []).includes(k) || (p.caught || []).includes(k);
  const locs = dexLocations(k).join(" · ") || "unbekannt";
  return E("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: 8, marginBottom: 8, background: done ? "#e4f6d8" : "#e2f1fa", border: "1px solid " + (done ? "#2c7a4588" : "#96590c66"), borderRadius: 12 } },
    E("div", { style: { filter: known ? "drop-shadow(0 0 5px " + mon.color + ")" : "brightness(0) opacity(.5)" } }, E(MonSprite, { monKey: k, size: 34 })),
    E("div", { style: { flex: 1 } },
      E("div", { style: { color: done ? "#2c7a45" : "#96590c", fontSize: F(11) } }, "📜 Tagesauftrag: ", mon.name, done ? " ✓" : ""),
      E("div", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), marginTop: 3, lineHeight: 1.8 } },
        done ? "Erledigt – morgen gibt Prof. Seestern einen neuen Auftrag!" : "Fange heute " + mon.name + ": 💰" + QUEST_REWARD.perlen + " + 🎯 Profi-Köder",
        E("br", null), "Fundorte: " + locs,
        E("br", null), "Erledigte Aufträge: " + (p.questCount || 0))));
}
