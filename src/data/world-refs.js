// Eingangskachel-Wert → Stadt-ID
const ENTRANCE = {
  5: "konstanz",
  6: "ueberling",
  7: "fhafen",
  8: "lindau",
  9: "bregenz",
  13: "ravensburg"
};
// Köder = Orden-Ersatz. Jeder besiegte Boss schenkt einen Köder, der die Fangchance erhöht.
const BAITS = {
  wurm: {
    name: "Wurm-Köder",
    ico: "🪱",
    col: "#f9a8d4",
    bonus: 8,
    by: "Angler Grunter"
  },
  insekt: {
    name: "Insekten-Köder",
    ico: "🦗",
    col: "#a3e635",
    bonus: 10,
    by: "Angler Hilde"
  },
  spinner: {
    name: "Spinner-Köder",
    ico: "🌀",
    col: "#38bdf8",
    bonus: 12,
    by: "Boss Dorsch"
  },
  blinker: {
    name: "Blinker-Köder",
    ico: "✨",
    col: "#fbbf24",
    bonus: 14,
    by: "Boss Dorsch II"
  },
  tiefsee: {
    name: "Tiefsee-Köder",
    ico: "🔱",
    col: "#c084fc",
    bonus: 18,
    by: "Dr. Haken"
  }
};
