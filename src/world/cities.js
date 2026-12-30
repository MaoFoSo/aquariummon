/* Zeichen-Legende der Stadtpläne:
   # Baum  . Wiese  , Pflaster  ~ Wasser  s Sand  H Haus  W Mauer  b Steg/Deck
   f Blumenbeet  ^ Fels  L Wahrzeichen (fest)  A Arena  C Center  P Angelsteg
   S Prof. Seestern  X Ausgang                                              */
const CH = {
  "#": T_TREE,
  ".": T_GRASS,
  ",": T_PATH,
  "~": T_WATER,
  "s": T_SAND,
  "H": T_HOUSE,
  "W": K_WALL,
  "b": K_DECK,
  "f": K_FLOWER,
  "^": K_ROCK,
  "L": K_LAND,
  "A": K_ARENA,
  "C": K_CENTER,
  "P": K_PIER,
  "S": K_SEESTERN,
  "X": K_EXIT
};
const SOLID = new Set([T_TREE, T_HOUSE, T_WATER, K_WALL, K_LAND, K_ROCK]);

/* ═══ STADTPLÄNE (an echten Grundrissen orientiert) ═══ */
const CITY_PLANS = {
  // KONSTANZ — Hafen im Osten, Karpfi-Brunnen auf der Mole, Münster & Konzil in der Altstadt
  konstanz: {
    plan: ["####################", "#..,,,,,,,,,,,,,,~~#", "#.LLL,,,,,,,,,LL,~~#", "#.LLL,,,,,,,,,LL,~~#", "#..A.,,,,,,,,,,,,b~#", "#,,,,,,,,,,,,,,,,bL#", "#,,,,,,,,,,,,,,,,bP#", "#,HH,,,,,,,,,HHH,~~#", "#,HH,,,,,,,,,HHH,~~#", "#,,C,,,,,,,,,,S,,~~#", "#,,,,,,,,,,,,,,,,,~#", "#.ff,,,,,,,,,,,ff,.#", "#.....,,,,,,,,.....#", "#.........X........#", "####################"],
    marks: [{
      x: 2,
      y: 2,
      w: 3,
      h: 2,
      kind: "muenster",
      label: "Münster"
    }, {
      x: 14,
      y: 2,
      w: 2,
      h: 2,
      kind: "konzil",
      label: "Konzil"
    }, {
      x: 18,
      y: 5,
      w: 1,
      h: 1,
      kind: "imperia", // alte interne ID, steht so in Spielständen – nicht umbenennen
      label: "Karpfi-Brunnen"
    }],
    lamps: [[6, 5], [13, 5], [6, 10], [13, 10]]
  },
  // ÜBERLINGEN — Seepromenade im Süden, Münster St. Nikolaus, Stadtgraben
  ueberling: {
    plan: ["####################", "#..,,,,,,,,,,,,,,..#", "#.,,,,,LLL,,,,,,,,.#", "#.,HH,,LLL,,,,HH,,.#", "#.,HH,,,A,,,,,HH,,.#", "#.,,,,,,,,,,,,,,,,.#", "#WWWWWW,,,,,,WWWWWW#", "#.,,,,,,,,,,,,,,C,.#", "#.ff,,,,,,,,,,,,,,.#", "#.,,,,,,,,,,,,,,ff,#", "#bbbbbbbbbbbbbbbb,,#", "#ssssssssssssssss,,#", "#~~~~~~~P~~~~~~~s,,#", "#~~~~~~~~~~~~~~~s,X#", "####################"],
    marks: [{
      x: 7,
      y: 2,
      w: 3,
      h: 2,
      kind: "muenster",
      label: "St. Nikolaus"
    }],
    lamps: [[4, 10], [10, 10], [16, 10]]
  },
  // FRIEDRICHSHAFEN — lange Uferpromenade, Luftschiff-Museum, Moleturm am Hafen
  fhafen: {
    plan: ["####################", "#..,,,,,,,,,,,,,,..#", "#.,,,,LLLL,,,,,,,,.#", "#.,HH,LLLL,,,,HHH,.#", "#.,HH,,,A,,,,,HHH,.#", "#.,,,,,,,,,,,,,,C,.#", "#.,,,,,,,,,,,,,,,,.#", "#.ff,,,,,,,,,,,,ff,#", "#bbbbbbbbbbbbbbbbbb#", "#ssssssssssssssssss#", "#~~~~~~bbb~~~~b~~~~#", "#~~~~~~b~b~~~~b~~~~#", "#~~~~~~bLb~~~~b~~~~#", "#~~~~~~bPb~~~~X~~~~#", "####################"],
    marks: [{
      x: 6,
      y: 2,
      w: 4,
      h: 2,
      kind: "zeppelin",
      label: "Luftschiff-Museum"
    }, {
      x: 8,
      y: 12,
      w: 1,
      h: 1,
      kind: "moleturm",
      label: "Moleturm"
    }],
    lamps: [[4, 8], [10, 8], [16, 8]]
  },
  // LINDAU — Inselstadt, Hafeneinfahrt mit Neuem Leuchtturm & Bayerischem Löwen
  lindau: {
    plan: ["~~~~~~~~~~~~~~~~~~~~", "~~sssssssssssssss~~~", "~s,,,,,,,,,,,,,,,s~~", "~s,HH,,,,,,,,HH,,s~~", "~s,HH,,,A,,,,HH,,s~~", "~s,,,,,,,,,,,,,,,s~~", "~s,,,,,,,,,,,,,C,s~~", "~s,ff,,,,,,,,,,,,s~~", "~s,,,,,,,,,,,,,,,s~~", "~ssbbbbbbbbbbbbbss~~", "~~~b~~~~~~~~~~b~~~~~", "~~Lb~~~~~~~~~~bL~~~~", "~~~b~~~~~~~~~~b~~~~~", "~~~P~~~~~~~~~~X~~~~~", "~~~~~~~~~~~~~~~~~~~~"],
    marks: [{
      x: 2,
      y: 11,
      w: 1,
      h: 1,
      kind: "leuchtturm",
      label: "Leuchtturm"
    }, {
      x: 15,
      y: 11,
      w: 1,
      h: 1,
      kind: "loewe",
      label: "Bayer. Löwe"
    }],
    lamps: [[6, 9], [13, 9]]
  },
  // BREGENZ — Seebühne auf dem Wasser, Pfänder im Nordosten
  bregenz: {
    plan: ["########^^^^^^^^^^##", "#..,,,,,^^^^^^^^^^.#", "#.,,,,,,,,^^^^^^,,,#", "#.,HH,,,,,,,,,,,,,.#", "#.,HH,,,A,,,,HHH,,.#", "#.,,,,,,,,,,,HHH,C.#", "#.ff,,,,,,,,,,,,,,.#", "#.,,,,,,,,,,,,,,ff,#", "#bbbbbbbbbbbbbbbbbb#", "#ssssssssssssssssss#", "#~~~bbbbbb~~~~b~~~~#", "#~~~bLLLLb~~~~b~~~~#", "#~~~bLLLLb~~~~b~~~~#", "#~~~P~~~~~~~~~X~~~~#", "####################"],
    marks: [{
      x: 5,
      y: 11,
      w: 4,
      h: 2,
      kind: "seebuehne",
      label: "Seebühne"
    }],
    lamps: [[4, 8], [11, 8], [16, 8]]
  },
  // RAVENSBURG — ummauerte Altstadt, Mehlsack-Turm, Marktplatz, Schussen im Süden
  ravensburg: {
    plan: ["WWWWWWWWWWWWWWWWWWWW", "W..,,,,,,,,,,,,,,..W", "W.,,,,,,,LL,,,,,,,.W", "W.,HH,,,,LL,,,HH,,.W", "W.,HH,,,,,,,,,HH,,.W", "W.,,,,,,,A,,,,,,,,.W", "W.,,ff,,,,,,,,ff,,.W", "W.,,,,,,,,,,,,,,C,.W", "W.,,,,,,,,,,,,,,,,.W", "WWWWWW,,,,,,,,WWWWWW", "#..,,,,,,,,,,,,,,..#", "#..ss~~~~~~~~~~ss..#", "#..s~~~~P~~~~~~~s..#", "#..,,,,,,,X,,,,,,..#", "####################"],
    marks: [{
      x: 9,
      y: 2,
      w: 2,
      h: 2,
      kind: "mehlsack",
      label: "Mehlsack"
    }],
    lamps: [[5, 5], [14, 5], [9, 9]]
  }
};
function buildCityMap(id) {
  const P = CITY_PLANS[id] || CITY_PLANS.konstanz;
  return P.plan.map(row => {
    const arr = new Uint8Array(KW);
    for (let x = 0; x < KW; x++) arr[x] = CH[row[x]] ?? T_GRASS;
    return arr;
  });
}
const CITY_MAPS = {};
Object.keys(CITY_PLANS).forEach(id => {
  CITY_MAPS[id] = buildCityMap(id);
});
function cityMap(id) {
  return CITY_MAPS[id] || CITY_MAPS.konstanz;
}
function cityMarks(id) {
  return (CITY_PLANS[id] || CITY_PLANS.konstanz).marks || [];
}
/* LICHTERGLANZ (v37): Lichterbaum auf dem Weg-Feld, das der Planmitte am nächsten liegt */
const TREE_GIFT = 15;
function cityTree(id) {
  const plan = (CITY_PLANS[id] || CITY_PLANS.konstanz).plan || [];
  const cy = plan.length / 2, cx = (plan[0] || "").length / 2;
  let best = null, bd = 1e9;
  plan.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch !== ",") return;
    const d = (x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 * 1.3;
    if (d < bd) { bd = d; best = { x, y }; }
  }));
  return best;
}
function cityLamps(id) {
  return (CITY_PLANS[id] || CITY_PLANS.konstanz).lamps || [];
}
/* Wahrzeichen-IDs (v6): "stadt:art" */
const LANDMARK_IDS = Object.keys(CITY_PLANS).flatMap(cid => (CITY_PLANS[cid].marks || []).map(m => cid + ":" + m.kind));
const LANDMARKS_TOTAL = LANDMARK_IDS.length;
/* WAHRZEICHEN-WISSEN (v15): ein Wissenshappen je Wahrzeichen */
const LANDMARK_FACTS = {
  "konstanz:muenster": "Das Konstanzer Münster prägt die Altstadt seit dem Mittelalter – sein neugotischer Turmhelm stammt aus dem 19. Jahrhundert.",
  "konstanz:konzil": "Im Konzilgebäude am Hafen soll 1417 der Papst gewählt worden sein – zur Zeit des Konstanzer Konzils (1414–1418).",
  "konstanz:imperia": "Den Karpfi-Brunnen gibt es nur im Spiel. Echt ist aber: In Konstanz fließt der Rhein aus dem Obersee weiter in den Untersee.",
  "ueberling:muenster": "Das Münster St. Nikolaus ist eine spätgotische Kirche – berühmt für ihren riesigen Holzaltar.",
  "fhafen:zeppelin": "Das Luftschiff-Museum erzählt die Geschichte der großen Luftschiffe, die einst in Friedrichshafen gebaut wurden.",
  "fhafen:moleturm": "Der Moleturm wacht über die Hafeneinfahrt von Friedrichshafen und zeigt Schiffen den Weg.",
  "lindau:leuchtturm": "Der Neue Leuchtturm von Lindau ist etwa 33 Meter hoch und steht seit 1856 an der Hafeneinfahrt.",
  "lindau:loewe": "Der Bayerische Löwe am Hafen ist rund 6 Meter hoch und wurde 1856 aufgestellt.",
  "bregenz:seebuehne": "Die Bregenzer Seebühne gilt als größte Seebühne der Welt – die Festspiele locken jeden Sommer tausende Gäste.",
  "ravensburg:mehlsack": "Der Mehlsack ist der weiße Wehrturm Ravensburgs und mit etwa 51 Metern das Wahrzeichen der Stadt."
};
