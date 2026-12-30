/* ANGELREKORDE (v18): typische Länge je Art in cm; jeder Fang streut um diesen Wert */
const FISH_LEN = {
  karpfi: 60, hechtus: 85, barschi: 28, forellius: 45, welsio: 150, zanderan: 65,
  schnecki: 4.5, velvetto: 12, muschelix: 9, wurmli: 15, moewix: 42, haubi: 48,
  libella: 7, laeufi: 1.4, krebsor: 13, aalwyn: 75, eisvogi: 17, quappo: 50, biberto: 100, saeglino: 62, ringelli: 95
};
function rollFishSize(k, perfect) {
  const base = FISH_LEN[k] || 30;
  let f = 0.7 + Math.random() * 0.45 + (perfect ? 0.15 : 0);
  try { if (weatherNow().id === "schnee") f *= 1.1; } catch (e) {}
  return Math.round(base * f * 10) / 10;
}
function fmtCm(v) {
  return (v < 10 ? v.toFixed(1) : String(Math.round(v))).replace(".", ",") + " cm";
}
/* SCHILLERNDE AQUARIUMMON (v14): 1/16 Chance bei wilden Begegnungen */
const SHINY_CHANCE = 1 / 16;
/* WOCHENEND-GLÜCK (v23): Samstag/Sonntag doppelte Chance auf Schillernde */
const isWeekend = d => { const w = (d || new Date()).getDay(); return w === 0 || w === 6; };
const shinyChance = d => isWeekend(d) ? SHINY_CHANCE * 2 : SHINY_CHANCE;
function weekendText(d) {
  d = d || new Date();
  if (isWeekend(d)) return "✨ Wochenend-Glück: Schillernde sind heute doppelt so häufig (1/8)!";
  const days = 6 - d.getDay();
  return "✨ Wochenend-Glück (doppelte Chance auf Schillernde) " + (days === 1 ? "ab morgen" : "in " + days + " Tagen") + ".";
}
const SHINY_FILTER = "hue-rotate(150deg) saturate(1.5) brightness(1.1) ";
function rollShiny(mon) {
  if (mon && Math.random() < shinyChance()) mon.shiny = true;
  return mon;
}
