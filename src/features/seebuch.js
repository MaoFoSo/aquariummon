/* DEX-STECKBRIEFE (v9) */
const DEX_INFO = {
  karpfi: "Der gemütliche Allrounder des Sees. Karpfi lässt sich gern von der Strömung treiben und sammelt glänzende Schuppen.",
  hechtus: "Ein Lauerjäger im Schilf. Hechtus wartet reglos und schnappt im richtigen Moment zu.",
  barschi: "Lebt im Schwarm und trägt Tarnstreifen. Barschi ist neugierig und folgt jedem Angelhaken.",
  forellius: "Liebt klares, kühles Wasser. Forellius springt über Steine und schimmert wie ein Regenbogen.",
  welsio: "Ein gemächlicher Riese der Tiefe. Welsio spürt mit seinen Barteln jede Bewegung im Dunkeln.",
  zanderan: "Ein scheuer Räuber der Dämmerung. Seine glasigen Augen sehen selbst im trüben Wasser.",
  schnecki: "Trägt sein rotes Haus überall mit hin. Schnecki ist langsam, aber kaum zu knacken.",
  velvetto: "Ein flinker Krebs mit blauem Panzer. Velvetto flitzt rückwärts davon, wenn es brenzlig wird.",
  muschelix: "Öffnet seine Schale nur bei ruhigem Wasser. Manchmal blitzt darin eine kleine Perle auf.",
  wurmli: "Wühlt sich durch Ufer und Wiesen. Wurmli ist der Lieblingshappen vieler Fische.",
  moewix: "Die freche Möwe der Uferpromenade. Moewix klaut gern Köder – und manchmal die Angel dazu.",
  haubi: "Ein Haubentaucher, der elegant abtaucht. Seine Federhaube wippt beim Balztanz.",
  libella: "Schwirrt an sonnigen Tagen über das Wasser. Ihre Flügel glitzern wie Glas.",
  laeufi: "Läuft auf der Wasseroberfläche, ohne einzusinken. Läufi spürt jede Welle mit den Beinen.",
  krebsor: "Ein grantiger Flusskrebs, der gern im Nebel auftaucht. Seine Scheren knacken Nüsse.",
  aalwyn: "Ein geheimnisvoller Aal der Tiefe. Aalwyn lädt kleine Funken auf und taucht im Nebel auf.",
  eisvogi: "Sitzt still auf einem Ast über dem Bach und stößt blitzschnell ins Wasser. Wie sein Vorbild, der Eisvogel, brütet es in selbst gegrabenen Röhren in steilen Uferwänden.",
  quappo: "Ein nachtaktiver Bodenjäger mit einem einzelnen Bartfaden am Kinn. Wie sein Vorbild, die Trüsche, ist es der einzige Dorschverwandte im Süßwasser und laicht mitten im Winter in fast eiskaltem Wasser.",
  biberto: "Baut Dämme aus Ästen und Wohnburgen, deren Eingang unter Wasser liegt. Sein Vorbild, der Biber, ist das größte Nagetier Europas und lebt heute wieder im Rheindelta am Bodensee.",
  saeglino: "Taucht tagsüber blitzschnell nach kleinen Fischen und hält sie mit seinem gezähnten Schnabel fest. Sein Vorbild, der Gänsesäger, hat feine Hornzähnchen am Schnabelrand – daher der Name „Säger“ – und brütet sogar in Baumhöhlen.",
  ringelli: "Sonnt sich an warmen Uferstellen und gleitet dann elegant durchs Wasser auf Froschjagd. Sein Vorbild, die Ringelnatter, ist völlig harmlos, trägt zwei gelbe Halbmondflecken am Hinterkopf und stellt sich bei Gefahr tot."
};
function dexLocations(k) {
  const out = [];
  CITIES.forEach(c => { if ((c.wild || []).includes(k)) out.push("🎣 " + c.name); });
  Object.keys(WEATHER_GUESTS).forEach(w => { if (WEATHER_GUESTS[w].includes(k)) out.push({ klar: "🌤️ bei Klar", wolken: "☁️ bei Wolken", regen: "🌧️ bei Regen", nebel: "🌫️ bei Nebel", schnee: "❄️ bei Schnee" }[w]); });
  Object.keys(TIME_GUESTS).forEach(ph => { if (TIME_GUESTS[ph].includes(k)) out.push((TIME_ICO[ph] || "") + " bei " + ph); });
  return out;
}
