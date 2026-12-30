/* MUSIKBOX (v43): Titel + Freischalt-Bedingung je Musikstück */
const JUKEBOX = [
  ["title", "🌅 Titelmelodie", () => true],
  ["overworld", "🌊 Am Seeufer", () => true],
  ["city", "⚓ Hafenstadt", () => true],
  ["battle", "⚔️ Wilder Kampf", () => true],
  ["boss", "🏟️ Arena-Duell", p => (p.beaten || []).length > 0],
  ["underwater", "🤿 Unter Wasser", p => ((p.items || {}).tauchmaske || 0) > 0],
  ["legend", "🐳 Legende der Tiefe", p => !!(p.waloxUnlocked || p.waloxDefeated)],
  ["victory", "🏆 Siegesfanfare", p => (p.beaten || []).length > 0],
  ["winter", "❄️ Winterufer", () => true],
  ["wintercity", "🔔 Winterstadt", () => true]
];
