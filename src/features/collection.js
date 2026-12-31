/* BOX SORTIEREN (v32): stabile Sortierung, Reihenfolge wird im Spielstand gespeichert */
const BOX_SORTS = [["lv", "Lv ↓"], ["name", "A–Z"], ["dex", "📖 Nr."], ["shiny", "✨ zuerst"]];
function sortBox(box, mode) {
  const order = Object.keys(MONS);
  const nm = m => String((m && (m.nick || m.name)) || "");
  const dex = m => { const i = order.indexOf(m && m.key); return i < 0 ? 999 : i; };
  const cmp = {
    lv: (a, b) => (b.level || 1) - (a.level || 1) || dex(a) - dex(b),
    name: (a, b) => nm(a).localeCompare(nm(b), "de"),
    dex: (a, b) => dex(a) - dex(b) || (b.level || 1) - (a.level || 1),
    shiny: (a, b) => (b.shiny ? 1 : 0) - (a.shiny ? 1 : 0) || (b.level || 1) - (a.level || 1)
  }[mode];
  if (!cmp) return box;
  return (box || []).map((m, i) => [m, i]).sort((x, y) => cmp(x[0], y[0]) || x[1] - y[1]).map(x => x[0]);
}
/* FLASCHENPOST (v34): Chance pro Angelfang, jede Notiz ein echter Bodensee-Fakt */
const BOTTLE_CHANCE = 0.15, BOTTLE_PERLEN = 25;
const BOTTLE_NOTES = [
  "Der Bodensee ist mit rund 536 km² der drittgrößte See Mitteleuropas.",
  "An seiner tiefsten Stelle zwischen Fischbach und Uttwil ist der See 251 m tief.",
  "Der Alpenrhein mündet in Vorarlberg in den See und verlässt ihn bei Stein am Rhein wieder.",
  "Deutschland, Österreich und die Schweiz grenzen an den See – eine vereinbarte Grenze auf dem Wasser gibt es nicht überall.",
  "Rund vier Millionen Menschen trinken Wasser, das aus dem Bodensee gewonnen wird.",
  "Auf der Blumeninsel Mainau wachsen dank des milden Klimas sogar Palmen.",
  "Die Klosterinsel Reichenau gehört seit dem Jahr 2000 zum Welterbe.",
  "Bei Unteruhldingen kann man nachgebaute Pfahlbauten aus der Stein- und Bronzezeit besuchen.",
  "Zuletzt fror der ganze See im Winter 1963 zu – diese „Seegfrörne“ ist sehr selten.",
  "Der See besteht aus dem großen Obersee mit dem Überlinger See und dem kleineren Untersee.",
  "Das Ufer des Bodensees ist rund 273 km lang.",
  "Bei Föhn wirken die Alpen vom Nordufer aus zum Greifen nah."
];
function bottleCard(p) {
  const E = React.createElement, got = (p.bottles || []).filter(i => BOTTLE_NOTES[i]);
  return E("div", { style: { padding: 8, marginBottom: 8, background: "#e2f1fa", border: "1px solid #187a8c66", borderRadius: 12 } },
    E("div", { style: { color: "#187a8c", fontSize: F(11), marginBottom: 5 } }, "🍾 Flaschenpost: ", got.length, "/", BOTTLE_NOTES.length, " Notizen"),
    got.length ? got.slice().sort((a, b) => a - b).map(i => E("div", { key: i, style: { color: "#3f4d6b", fontFamily: TXT_FONT, fontSize: FT(13), lineHeight: 1.8, marginTop: 2 } }, "📜 " + BOTTLE_NOTES[i])) :
      E("div", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), lineHeight: 1.8 } }, "Noch keine gefunden. Beim Angeln treibt ab und zu eine Flasche an – jede bringt 💰" + BOTTLE_PERLEN + "."));
}
/* ABENTEUER-TAGEBUCH (v45): Ereignisse aus dem Vergleich alter/neuer Spielstand */
const JOURNAL_MAX = 40;
function journalDiff(a, b) {
  if (!a || !b || a.name !== b.name) return [];
  const out = [];
  const add = (ico, t) => out.push({ d: todayStr(), ico, t });
  const ca = a.caught || [];
  (b.caught || []).filter(k => !ca.includes(k) && MONS[k]).forEach(k => add(MONS[k].evo ? "✨" : "📖", (MONS[k].evo ? "Entwicklung zu " : "Neu im Seebuch: ") + MONS[k].name));
  const ba = a.beaten || [];
  (b.beaten || []).filter(id => !ba.includes(id)).forEach(id => { const c = CITIES.find(x => x.id === id); add("🏟️", "Arena von " + (c ? c.name : id) + " gewonnen"); });
  const aa = a.achSeen || [];
  (b.achSeen || []).filter(id => !aa.includes(id)).forEach(id => { const x = ACHIEVEMENTS.find(y => y.id === id); if (x) add("🏅", "Erfolg: " + x.name); });
  if ((b.shinyCount || 0) > (a.shinyCount || 0)) add("✨", "Ein schillerndes Aquariummon gefangen!");
  return out;
}
const fmtDay = d => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(d || ""); return m ? m[3] + "." + m[2] + "." + m[1] : d; };
/* WUNSCHFANG-MERKLISTE (v46) */
const WISH_MAX = 5;
