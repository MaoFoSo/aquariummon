/* EHRENTITEL (v52): ein freigeschalteter Erfolg als Titel neben dem Namen */
const titleOf = p => { const a = p && p.title ? ACHIEVEMENTS.find(x => x.id === p.title) : null; return a ? a.name : ""; };
/* FEHLERFREI-SERIE (v54): fehlerfreie Angelfänge in Folge */
const STREAK_PERLEN = 3, STREAK_CAP = 5;
const streakBonus = n => STREAK_PERLEN * Math.min(n, STREAK_CAP);
/* KAMPFERFAHRUNG (v55): Siege je Aquariummon, Abzeichen ab 10/25/50 */
const VET_RANKS = [[50, "🥇"], [25, "🥈"], [10, "🥉"]];
const vetBadge = m => { const w = (m && m.wins) || 0; const r = VET_RANKS.find(x => w >= x[0]); return r ? r[1] : ""; };
const vetEl = m => (m && m.wins) ? React.createElement("span", { title: m.wins + " gewonnene Kämpfe", style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), marginLeft: 4 } }, vetBadge(m) || "⚔️", m.wins) : null;
/* FANG-VORSCHAU (v59): wer am Angelplatz gerade beißt */
function fishPoolFor(city) {
  const wid = weatherNow().id;
  return (wid === "regen" || wid === "nebel" ? city.wild.concat(weatherGuests()) : city.wild).concat(timeGuests());
}
const revierDone = p => CITIES.filter(c => !c.rival && (c.wild || []).length && c.wild.every(k => (p.caught || []).includes(k)));
