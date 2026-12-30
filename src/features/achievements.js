
/* ═══════════════════════════════════════════════════ ERFOLGE (v2) ═══ */
const ACHIEVEMENTS = [
  {id:"erster_fang",ico:"🎣",name:"Erster Fang",desc:"Fange dein erstes Aquariummon.",test:p=>(p.caught||[]).length>=2},
  {id:"sammler",ico:"📖",name:"Sammler",desc:"Fange 8 verschiedene Arten.",test:p=>BASE_KEYS.filter(k=>(p.caught||[]).includes(k)).length>=8},
  {id:"dex_komplett",ico:"🏆",name:"Seebuch-Meister",desc:"Vervollständige das Seebuch.",test:p=>dexComplete(p)},
  {id:"erster_koeder",ico:"🪝",name:"Köder-Anfänger",desc:"Besiege den ersten Arena-Boss.",test:p=>(p.baits||[]).length>=1},
  {id:"koeder_meister",ico:"🔱",name:"Köder-Meister",desc:"Sammle alle 5 Köder.",test:p=>(p.baits||[]).length>=Object.keys(BAITS).length},
  {id:"taucher",ico:"🤿",name:"Taucher",desc:"Erhalte die Tauchmaske.",test:p=>((p.items||{}).tauchmaske||0)>0},
  {id:"schatzsucher",ico:"🎁",name:"Schatzsucher",desc:"Öffne 3 Truhen unter Wasser.",test:p=>(p.chests||[]).length>=3},
  {id:"schatzkoenig",ico:"👑",name:"Schatzkönig",desc:"Öffne alle Truhen der Unterwasserwelt.",test:p=>(p.chests||[]).length>=UW_CHESTS.length},
  {id:"entwickler",ico:"✨",name:"Entwickler",desc:"Entwickle ein Aquariummon.",test:p=>EVOLVED_KEYS.some(k=>(p.caught||[]).includes(k))},
  {id:"meisterklasse",ico:"⭐",name:"Meisterklasse",desc:"Bringe ein Aquariummon auf Lv3.",test:p=>[...(p.team||[]),...(p.box||[])].some(m=>(m.level||1)>=MAXLV)},
  {id:"volles_team",ico:"👥",name:"Volles Team",desc:"Habe 3 Aquariummon im Team.",test:p=>(p.team||[]).length>=3},
  {id:"volle_box",ico:"🗄️",name:"Großes Aquarium",desc:"Fülle die Box mit 10 Aquariummon.",test:p=>(p.box||[]).length>=BOX_MAX},
  {id:"perlenhai",ico:"💰",name:"Perlenhai",desc:"Besitze 1000 Perlen.",test:p=>(p.perlen||0)>=1000},
  {id:"walox",ico:"🐳",name:"Walbezwinger",desc:"Bezwinge den legendären Walox.",test:p=>!!p.waloxDefeated},
  {id:"stammgast",ico:"📅",name:"Stammgast",desc:"Hol dir das Tagesgeschenk 3 Tage in Folge.",test:p=>(p.dailyStreak||0)>=3},
  {id:"weltenbummler",ico:"🧭",name:"Weltenbummler",desc:"Entdecke alle Wahrzeichen der Städte.",test:p=>LANDMARK_IDS.every(id=>(p.landmarks||[]).includes(id))},
  {id:"wetterfrosch",ico:"🐸",name:"Wetterfrosch",desc:"Fange alle 6 Wetter-Gäste (Libella, Möwix, Wurmli, Schnecki, Krebsor, Aalwyn).",test:p=>Object.keys(WEATHER_GUESTS).reduce((a,w)=>a.concat(WEATHER_GUESTS[w]),[]).every(k=>(p.caught||[]).includes(k))},
  {id:"auftragsprofi",ico:"📜",name:"Auftragsprofi",desc:"Erledige 5 Tagesaufträge.",test:p=>(p.questCount||0)>=5},
  {id:"glueckspilz",ico:"✨",name:"Glückspilz",desc:"Fange ein schillerndes Aquariummon.",test:p=>(p.shinyCount||0)>=1},
  {id:"zeitreisender",ico:"⏰",name:"Zeitreisender",desc:"Fange alle 4 Tageszeit-Gäste (Haubi, Läufi, Zanderan, Welsio).",test:p=>Object.keys(TIME_GUESTS).reduce((a,ph)=>a.concat(TIME_GUESTS[ph]),[]).every(k=>(p.caught||[]).includes(k))},
  {id:"serienfaenger",ico:"🎯",name:"Serienfänger",desc:"Fange insgesamt 25 Aquariummon (Fangbuch im 📖 Seebuch).",test:p=>(p.catchTotal||0)>=25},
  {id:"schnaeppchen",ico:"🏷️",name:"Schnäppchenjäger",desc:"Kaufe 10 Angebote des Tages im Aquariummon-Center.",test:p=>(p.dealCount||0)>=10},
  {id:"sonntagskind",ico:"🌟",name:"Sonntagskind",desc:"Fange am Wochenende ein schillerndes Aquariummon.",test:p=>(p.weekendShiny||0)>=1},
  {id:"seebaer",ico:"⚓",name:"Seebär",desc:"Spiele an 7 verschiedenen Tagen (Reisebilanz im 🎒-Tab).",test:p=>(p.playDays||0)>=7},
  {id:"tuerchen",ico:"🎄",name:"Türchenöffner",desc:"Öffne 12 Türchen im Adventskalender (🎒-Tab, Dezember).",test:p=>(p.advent||[]).length>=12},
  {id:"taufpate",ico:"🏷️",name:"Taufpate",desc:"Gib einem Aquariummon einen Spitznamen (✏️ im TEAM-Tab).",test:p=>[...(p.team||[]),...(p.box||[])].some(m=>m&&m.nick)},
  {id:"seekundig",ico:"🎓",name:"Seekundig",desc:"Beantworte 5 Fragen im Seequiz richtig (🎒-Tab).",test:p=>(p.quizCount||0)>=5},
  {id:"mondschein",ico:"🌕",name:"Mondscheinfänger",desc:"Fange ein Aquariummon in einer Vollmondnacht (Mond im 🗺️-Atlas).",test:p=>(p.moonCatch||0)>=1},
  {id:"strandgut",ico:"🍾",name:"Strandgutsammler",desc:"Finde beim Angeln 5 Flaschenposten (🎒-Tab).",test:p=>(p.bottles||[]).length>=5},
  {id:"herzensband",ico:"❤️",name:"Herzensband",desc:"Wähle ein Aquariummon als Partner (❤️ im TEAM-Tab).",test:p=>[...(p.team||[]),...(p.box||[])].some(m=>m&&m.partner)},
  {id:"flitschkoenig",ico:"🪨",name:"Flitschkönig",desc:"Lass einen Stein 10-mal übers Wasser springen (🎒-Tab).",test:p=>(p.skipBest||0)>=10},
  {id:"lichterwanderer",ico:"🎄",name:"Lichterwanderer",desc:"Hole dir im Advent Geschenke an Lichterbäumen in 5 verschiedenen Städten.",test:p=>(p.treeCities||[]).length>=5},
  {id:"faehrgast",ico:"⛴️",name:"Fährgast",desc:"Reise 3-mal mit der Fähre (🗺️ Atlas).",test:p=>(p.ferryCount||0)>=3},
  {id:"trainingsfleiss",ico:"🏋️",name:"Trainingsfleiß",desc:"Trainiere deine Aquariummon 10-mal (TEAM-Tab).",test:p=>(p.trainTotal||0)>=10},
  {id:"musikfreund",ico:"🎶",name:"Musikfreund",desc:"Hör dir 5 verschiedene Stücke in der Musikbox an (Menü unten).",test:p=>(p.jukebox||[]).length>=5},
  {id:"gluecksritter",ico:"🎡",name:"Glücksritter",desc:"Drehe 7-mal am Glücksrad im Aquariummon-Center.",test:p=>(p.wheelCount||0)>=7},
  {id:"chronist",ico:"📔",name:"Chronist",desc:"Sammle 20 Einträge im Abenteuer-Tagebuch.",test:p=>(p.journal||[]).length>=20},
  {id:"wunscherfueller",ico:"📌",name:"Wunscherfüller",desc:"Fange 3 Aquariummon von deiner Merkliste.",test:p=>(p.wishDone||0)>=3},
  {id:"sparfuchs",ico:"🏦",name:"Sparfuchs",desc:"Spare 500 Perlen im Perlen-Sparbuch an.",test:p=>(p.bankBest||0)>=500},
  {id:"muschelsammler",ico:"🐚",name:"Muschelsammler",desc:"Finde 25 Muscheln oder Seeperlen bei der Muschelsuche.",test:p=>(p.shellTotal||0)>=25},
  {id:"arenastammgast",ico:"🏟️",name:"Arena-Stammgast",desc:"Gewinne 5 Revanche-Kämpfe in den Arenen.",test:p=>(p.rematchCount||0)>=5},
  {id:"tagwerk",ico:"✅",name:"Fleißiges Tagwerk",desc:"Schließe den Tagesplan an 5 Tagen ab.",test:p=>(p.planCount||0)>=5},
  {id:"titeltraeger",ico:"🏷️",name:"Titelträger",desc:"Wähle einen Erfolg als Ehrentitel (🏅-Tab → 🏷️).",test:p=>!!p.title},
  {id:"picknickfreund",ico:"🧺",name:"Picknickfreund",desc:"Benutze 5 Picknickkörbe (Aquariummon-Center).",test:p=>(p.picnicCount||0)>=5},
  {id:"ruhigehand",ico:"🎯",name:"Ruhige Hand",desc:"Schaffe beim Angeln eine Fehlerfrei-Serie von 5.",test:p=>(p.fishStreakBest||0)>=5},
  {id:"kampferprobt",ico:"🥈",name:"Kampferprobt",desc:"Ein Aquariummon gewinnt 25 Kämpfe (🥈 im TEAM-Tab).",test:p=>[...(p.team||[]),...(p.box||[])].some(m=>(m.wins||0)>=25)},
  {id:"prositneujahr",ico:"🎆",name:"Prosit Neujahr",desc:"Hole dir zum Jahreswechsel (31.12.–2.1.) das Neujahrsgeschenk ab.",test:p=>(p.nyYear||0)>0},
  {id:"heimathafen",ico:"🏠",name:"Heimathafen",desc:"Wähle im 🗺️ Atlas einen Heimathafen.",test:p=>!!p.homeCity},
  {id:"revierkenner",ico:"🗺️",name:"Revierkenner",desc:"Fange alle wilden Arten einer Stadt (Fang-Vorschau am Angelplatz).",test:p=>revierDone(p).length>0},
  {id:"seeveteran",ico:"⏱️",name:"Seeveteran",desc:"Spiele insgesamt 10 Stunden (Reisebilanz im 🎒-Tab).",test:p=>(p.playMinutes||0)>=600},
  {id:"rekordangler",ico:"📏",name:"Rekordangler",desc:"Stelle beim Angeln Größenrekorde für 6 verschiedene Arten auf.",test:p=>Object.keys(p.fishRecords||{}).length>=6}
];
/* ERFOLGS-FORTSCHRITT (v38): [aktuell, Ziel] für zählbare Erfolge */
const ACH_PROGRESS = {
  sammler: p => [BASE_KEYS.filter(k => (p.caught || []).includes(k)).length, 8],
  dex_komplett: p => [BASE_KEYS.filter(k => (p.caught || []).includes(k)).length, BASE_KEYS.length],
  koeder_meister: p => [(p.baits || []).length, Object.keys(BAITS).length],
  schatzsucher: p => [(p.chests || []).length, 3],
  schatzkoenig: p => [(p.chests || []).length, UW_CHESTS.length],
  volles_team: p => [(p.team || []).length, 3],
  volle_box: p => [(p.box || []).length, BOX_MAX],
  perlenhai: p => [p.perlen || 0, 1000],
  stammgast: p => [p.dailyStreak || 0, 3],
  weltenbummler: p => [LANDMARK_IDS.filter(id => (p.landmarks || []).includes(id)).length, LANDMARK_IDS.length],
  wetterfrosch: p => { const g = [...new Set(Object.keys(WEATHER_GUESTS).reduce((a, w) => a.concat(WEATHER_GUESTS[w]), []))]; return [g.filter(k => (p.caught || []).includes(k)).length, g.length]; },
  zeitreisender: p => { const g = [...new Set(Object.keys(TIME_GUESTS).reduce((a, w) => a.concat(TIME_GUESTS[w]), []))]; return [g.filter(k => (p.caught || []).includes(k)).length, g.length]; },
  auftragsprofi: p => [p.questCount || 0, 5],
  serienfaenger: p => [p.catchTotal || 0, 25],
  schnaeppchen: p => [p.dealCount || 0, 10],
  seebaer: p => [p.playDays || 0, 7],
  tuerchen: p => [(p.advent || []).length, 12],
  seekundig: p => [p.quizCount || 0, 5],
  strandgut: p => [(p.bottles || []).length, 5],
  flitschkoenig: p => [p.skipBest || 0, 10],
  lichterwanderer: p => [(p.treeCities || []).length, 5],
  faehrgast: p => [p.ferryCount || 0, 3],
  trainingsfleiss: p => [p.trainTotal || 0, 10],
  musikfreund: p => [(p.jukebox || []).length, 5],
  gluecksritter: p => [p.wheelCount || 0, 7],
  chronist: p => [(p.journal || []).length, 20],
  wunscherfueller: p => [p.wishDone || 0, 3],
  sparfuchs: p => [Math.min(500, p.bankBest || 0), 500],
  muschelsammler: p => [p.shellTotal || 0, 25],
  arenastammgast: p => [p.rematchCount || 0, 5],
  tagwerk: p => [p.planCount || 0, 5],
  titeltraeger: p => [p.title ? 1 : 0, 1],
  picknickfreund: p => [p.picnicCount || 0, 5],
  ruhigehand: p => [Math.min(5, p.fishStreakBest || 0), 5],
  seeveteran: p => [Math.min(600, p.playMinutes || 0), 600],
  kampferprobt: p => [Math.min(25, Math.max(0, ...[...(p.team || []), ...(p.box || [])].map(m => m.wins || 0))), 25],
  rekordangler: p => [Object.keys(p.fishRecords || {}).length, 6]
};
function achProgress(p, id) {
  const f = ACH_PROGRESS[id];
  if (!f || !p) return null;
  try { const [c, m] = f(p); return m > 0 ? [Math.min(c, m), m] : null; } catch (e) { return null; }
}
function achNext(p) {
  const got = achUnlocked(p);
  let best = null, br = -1;
  ACHIEVEMENTS.forEach(a => {
    if (got.includes(a.id)) return;
    const pr = achProgress(p, a.id);
    if (!pr || pr[0] <= 0) return;
    const r = pr[0] / pr[1];
    if (r < 1 && r > br) { br = r; best = { a, pr }; }
  });
  return best;
}
