/* TAGESGESCHENK (v8): lokales Datum, Serie bei aufeinanderfolgenden Tagen */
function todayStr(d) {
  d = d || new Date();
  const z = n => (n < 10 ? "0" : "") + n;
  return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
}
function dayDiffStr(a, b) {
  const pa = String(a).split("-").map(Number), pb = String(b).split("-").map(Number);
  if (pa.length !== 3 || pb.length !== 3 || pa.some(isNaN) || pb.some(isNaN)) return 99;
  return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 864e5);
}
function dailyReward(streak) {
  const perlen = 20 + 10 * Math.min(Math.max(streak, 1) - 1, 6);
  if (streak % 7 === 0) return { perlen: perlen + 50, item: "beleber", n: 1 };
  if (streak % 3 === 0) return { perlen, item: "heiltrank", n: 1 };
  return { perlen, item: null, n: 0 };
}
/* DEX-BELOHNUNGEN (v12): Meilensteine nach Anzahl gefangener Basisarten */
const DEX_MILESTONES = [
  { n: 4, perlen: 50, items: { heiltrank: 2 } },
  { n: 8, perlen: 100, items: { supertrank: 1 } },
  { n: 12, perlen: 200, items: { beleber: 1 } },
  { n: BASE_KEYS.length, perlen: 400, items: { profikoeder: 3 } }
];
const dexCount = p => BASE_KEYS.filter(k => ((p && p.caught) || []).includes(k)).length;
function dexRewardText(m) {
  return "💰" + m.perlen + Object.keys(m.items).map(k => " " + ITEMS[k].ico + "×" + m.items[k]).join("");
}
/* TAGESAUFTRAG (v13): jeden Tag ein festes Ziel-Aquariummon (aus dem Datum abgeleitet) */
const QUEST_REWARD = { perlen: 80, item: "profikoeder", n: 1 };
function questTarget(dateStr) {
  let h = 7;
  const str = String(dateStr || todayStr());
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
  return BASE_KEYS[h % BASE_KEYS.length];
}
/* ADVENTSKALENDER (v26): 1.–24. Dezember je ein Türchen; Nachholen bis 31.12. */
function adventGift(day) {
  if (day === 24) return { perlen: 200, item: "beleber", n: 2 };
  if (day === 6) return { perlen: 60, item: "supertrank", n: 1 };
  const cyc = [{ perlen: 40 }, { perlen: 20, item: "heiltrank", n: 1 }, { perlen: 30, item: "koederdose", n: 1 }, { perlen: 50 }, { perlen: 20, item: "profikoeder", n: 1 }];
  return cyc[(day - 1) % cyc.length];
}
const adventGiftText = g => "💰" + g.perlen + (g.item ? " + " + ITEMS[g.item].ico + "×" + g.n : "");
function adventState(d) {
  d = d || new Date();
  const m = d.getMonth(), day = d.getDate(), y = d.getFullYear();
  if (m === 11) return { show: true, open: Math.min(day, 24), year: y, days: 0 };
  if (m === 10 && day >= 23) return { show: true, open: 0, year: y, days: 31 - day + 0 };
  return { show: false, open: 0, year: y, days: 0 };
}
function adventCard(p, onOpen) {
  const E = React.createElement, st = adventState();
  if (!st.show) return null;
  const done = (p.advent || []).filter(id => String(id).startsWith(st.year + "-"));
  return E("div", { style: { padding: 8, marginBottom: 8, background: "#1a0a0a", border: "1px solid #ef444477", borderRadius: 5 } },
    E("div", { style: { color: "#fca5a5", fontSize: "clamp(5px,.9vw,8px)", marginBottom: 4 } }, "🎄 Adventskalender ", st.year, " – ", done.length, "/24 geöffnet"),
    E("div", { style: { color: "#94a3b8", fontSize: "clamp(3.5px,.6vw,6px)", marginBottom: 6, lineHeight: 1.8 } }, st.open ? "Jeden Tag bis Heiligabend ein Türchen – verpasste kannst du bis Silvester nachholen." : "Ab 1. Dezember öffnet sich hier jeden Tag ein Türchen" + (st.days === 1 ? " – schon morgen!" : " – noch " + st.days + " Tage.")),
    E("div", { style: { display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 4 } },
      Array.from({ length: 24 }, (_, i) => {
        const day = i + 1, id = st.year + "-" + day, isDone = done.includes(id), can = !isDone && day <= st.open;
        return E("button", { key: day, disabled: !can, title: can ? adventGiftText(adventGift(day)) : "", onClick: () => can && onOpen && onOpen(day),
          style: { padding: "5px 0", borderRadius: 4, cursor: can ? "pointer" : "default", fontFamily: "inherit", fontSize: "clamp(4px,.75vw,7px)",
            background: isDone ? "#14532d" : can ? "#7f1d1d" : "#1e1b1b", color: isDone ? "#86efac" : can ? "#fde68a" : "#57534e",
            border: "1px solid " + (isDone ? "#22c55e88" : can ? "#fbbf24" : "#292524"), boxShadow: can ? "0 0 6px #fbbf2466" : "none" } },
          isDone ? "✓" : day === 24 ? "⭐" : day === 6 ? "🎅" : day);
      })));
}
