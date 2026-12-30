
/* ═══════════════════════════════════════════════════ GAME DATA ═══ */
const MONS = {
  karpfi: {
    name: "Karpfi",
    type: "Wasser",
    color: "#38bdf8",
    maxHp: 45,
    atk: 12,
    def: 15,
    spd: 8,
    catch: 70,
    moves: ["Schwanzflosse", "Blasenwerfen", "Schuppenschild", "Tauchstoß"]
  },
  hechtus: {
    name: "Hechtus",
    type: "Räuber",
    color: "#4ade80",
    maxHp: 40,
    atk: 18,
    def: 10,
    spd: 14,
    catch: 50,
    moves: ["Hechtsprung", "Reißzahnbiss", "Blitzangriff", "Jagdtaktik"]
  },
  barschi: {
    name: "Barschi",
    type: "Wasser",
    color: "#fbbf24",
    maxHp: 42,
    atk: 14,
    def: 13,
    spd: 11,
    catch: 65,
    moves: ["Flossenschlag", "Kiemenstoß", "Tarnmuster", "Gegenangriff"]
  },
  forellius: {
    name: "Forellius",
    type: "Bergbach",
    color: "#f87171",
    maxHp: 36,
    atk: 15,
    def: 9,
    spd: 18,
    catch: 55,
    moves: ["Strömungsstoß", "Sprungsalto", "Schillerschuppe", "Regenbogenstrahl"]
  },
  welsio: {
    name: "Welsio",
    type: "Tiefsee",
    color: "#c084fc",
    maxHp: 65,
    atk: 20,
    def: 18,
    spd: 5,
    catch: 25,
    moves: ["Bartfühler", "Bodenschlamm", "Nachtjagd", "Klammergriff"]
  },
  zanderan: {
    name: "Zanderan",
    type: "Apex",
    color: "#fb923c",
    maxHp: 55,
    atk: 22,
    def: 12,
    spd: 13,
    catch: 30,
    moves: ["Zanderbiss", "Dunkelwasser", "Fangstoß", "Tiefentauchen"]
  },
  walox: {
    name: "Walox",
    type: "Legendär",
    color: "#22d3ee",
    maxHp: 190,
    atk: 30,
    def: 30,
    spd: 22,
    catch: 0,
    legend: true,
    moves: ["Flutwelle", "Echoschall", "Tiefenstrudel", "Walgesang"]
  },
  // Entwickelte Starter-Formen (Level 3, im Menü aktivierbar)
  koidrako: {
    name: "Koidrako",
    type: "Drache",
    color: "#2563eb",
    maxHp: 88,
    atk: 28,
    def: 30,
    spd: 16,
    catch: 0,
    evo: true,
    moves: ["Flutwelle", "Tauchstoß", "Schuppenschild", "Regenbogenstrahl"]
  },
  barrakoloss: {
    name: "Barrakoloss",
    type: "Titan",
    color: "#f59e0b",
    maxHp: 92,
    atk: 32,
    def: 26,
    spd: 18,
    catch: 0,
    evo: true,
    moves: ["Zanderbiss", "Kiemenstoß", "Jagdtaktik", "Fangstoß"]
  },
  salmorai: {
    name: "Salmorai",
    type: "Klinge",
    color: "#ef4444",
    maxHp: 78,
    atk: 34,
    def: 22,
    spd: 30,
    catch: 0,
    evo: true,
    moves: ["Regenbogenstrahl", "Strömungsstoß", "Schillerschuppe", "Tiefenstrudel"]
  },
  hechtaris: {
    name: "Hechtaris",
    type: "Jäger",
    color: "#22c55e",
    maxHp: 80,
    atk: 36,
    def: 20,
    spd: 28,
    catch: 0,
    evo: true,
    moves: ["Hechtsprung", "Reißzahnbiss", "Blitzangriff", "Jagdtaktik"]
  },
  welsemoth: {
    name: "Welsemoth",
    type: "Abgrund",
    color: "#a855f7",
    maxHp: 112,
    atk: 30,
    def: 34,
    spd: 10,
    catch: 0,
    evo: true,
    moves: ["Nachtjagd", "Bodenschlamm", "Klammergriff", "Tiefenstrudel"]
  },
  zanderex: {
    name: "Zanderex",
    type: "Apex+",
    color: "#f97316",
    maxHp: 96,
    atk: 38,
    def: 24,
    spd: 24,
    catch: 0,
    evo: true,
    moves: ["Zanderbiss", "Dunkelwasser", "Fangstoß", "Tiefentauchen"]
  },
  // ── Neue Arten: Schnecken, Garnelen, Muscheln, Würmer, Vögel, Insekten, Krebse ──
  schnecki: {
    name: "Schnecki",
    type: "Panzer",
    color: "#dc2626",
    maxHp: 50,
    atk: 10,
    def: 20,
    spd: 4,
    catch: 75,
    moves: ["Schleimspur", "Rammschnecke", "Hausrückzug", "Kalkschuss"]
  },
  velvetto: {
    name: "Velvetto",
    type: "Krebstier",
    color: "#2563eb",
    maxHp: 36,
    atk: 16,
    def: 11,
    spd: 20,
    catch: 65,
    moves: ["Scherenzwick", "Rückwärtssprung", "Häutung", "Schwarmstoß"]
  },
  muschelix: {
    name: "Muschelix",
    type: "Schale",
    color: "#a8a29e",
    maxHp: 48,
    atk: 9,
    def: 26,
    spd: 3,
    catch: 55,
    moves: ["Schalenklapp", "Filterstrahl", "Einschließen", "Perlschuss"]
  },
  wurmli: {
    name: "Wurmli",
    type: "Boden",
    color: "#f472b6",
    maxHp: 42,
    atk: 14,
    def: 12,
    spd: 9,
    catch: 85,
    moves: ["Grabwühl", "Schlängeln", "Zappeln", "Bodenschlamm"]
  },
  moewix: {
    name: "Möwix",
    type: "Luft",
    color: "#e5e7eb",
    maxHp: 38,
    atk: 16,
    def: 10,
    spd: 19,
    catch: 55,
    moves: ["Schnabelhieb", "Windstoß", "Kreischen", "Sturzflug"]
  },
  haubi: {
    name: "Haubi",
    type: "Luft",
    color: "#b45309",
    maxHp: 42,
    atk: 17,
    def: 13,
    spd: 16,
    catch: 45,
    moves: ["Schnabelhieb", "Tauchstoß", "Federkamm", "Sturzflug"]
  },
  libella: {
    name: "Libella",
    type: "Insekt",
    color: "#06b6d4",
    maxHp: 30,
    atk: 17,
    def: 8,
    spd: 24,
    catch: 55,
    moves: ["Flügelsurren", "Stichattacke", "Facettenblick", "Sturzflug"]
  },
  laeufi: {
    name: "Läufi",
    type: "Insekt",
    color: "#84cc16",
    maxHp: 34,
    atk: 15,
    def: 11,
    spd: 22,
    catch: 70,
    moves: ["Oberflächengleiten", "Stichattacke", "Zappeln", "Schwarmstoß"]
  },
  krebsor: {
    name: "Krebsor",
    type: "Krebstier",
    color: "#b91c1c",
    maxHp: 42,
    atk: 17,
    def: 14,
    spd: 8,
    catch: 40,
    moves: ["Scherenzwick", "Panzerramme", "Häutung", "Zangengriff"]
  },
  aalwyn: {
    name: "Aalwyn",
    type: "Tiefsee",
    color: "#0ea5e9",
    maxHp: 52,
    atk: 22,
    def: 12,
    spd: 18,
    catch: 22,
    moves: ["Schlängeln", "Stromschlag", "Glitschhaut", "Tiefentauchen"]
  },
  eisvogi: {
    name: "Eisvogi",
    type: "Luft",
    color: "#06b6d4",
    maxHp: 34,
    atk: 19,
    def: 9,
    spd: 22,
    catch: 40,
    moves: ["Schnabelhieb", "Stoßtauchen", "Schillergefieder", "Sturzflug"]
  },
  quappo: {
    name: "Quappo",
    type: "Tiefsee",
    color: "#a16207",
    maxHp: 50,
    atk: 18,
    def: 13,
    spd: 9,
    catch: 45,
    moves: ["Bartfühler", "Kältestoß", "Winterlaich", "Bodenschlamm"]
  },
  biberto: {
    name: "Biberto",
    type: "Boden",
    color: "#92400e",
    maxHp: 55,
    atk: 17,
    def: 17,
    spd: 8,
    catch: 40,
    moves: ["Nagezahn", "Schwanzflosse", "Dammbau", "Tiefentauchen"]
  },
  saeglino: {
    name: "Säglino",
    type: "Luft",
    color: "#047857",
    maxHp: 40,
    atk: 18,
    def: 11,
    spd: 18,
    catch: 45,
    moves: ["Sägeschnabel", "Tauchstoß", "Gefiederpflege", "Schnabelhieb"]
  },
  ringelli: {
    name: "Ringelli",
    type: "Reptil",
    color: "#65a30d",
    maxHp: 40,
    atk: 17,
    def: 11,
    spd: 17,
    catch: 50,
    moves: ["Natternbiss", "Schlängelstoß", "Totstellen", "Tauchstoß"]
  }
};
// Entwicklungen der neuen Arten: Werte aus der Basis abgeleitet, Sprite = veredelte Basisform
[["schnecki", "spiralon", "Spiralon", 30], ["velvetto", "velvaris", "Velvaris", -40], ["muschelix", "perlmuttor", "Perlmuttor", 200], ["wurmli", "wurmodon", "Wurmodon", -60], ["moewix", "sturmwix", "Sturmwix", 190], ["haubi", "haubenkoenig", "Haubenkönig", 30], ["libella", "libellara", "Libellara", 60], ["laeufi", "laeufurio", "Läufurio", -70], ["krebsor", "krebsidon", "Krebsidon", 25], ["aalwyn", "voltaal", "Voltaal", -30], ["eisvogi", "azurschwinge", "Azurschwinge", 25], ["quappo", "rutterich", "Rutterich", -25], ["biberto", "dammfuerst", "Dammfürst", -15], ["saeglino", "frostsaeger", "Frostsäger", 160], ["ringelli", "goldringel", "Goldringel", -35]].forEach(([b, k, n, hue]) => {
  const B = MONS[b];
  MONS[k] = {
    name: n,
    type: B.type + "+",
    color: B.color,
    maxHp: Math.round(B.maxHp * 1.95),
    atk: Math.round(B.atk * 2.2),
    def: Math.round(B.def * 1.95),
    spd: Math.round(B.spd * 1.5),
    catch: 0,
    evo: true,
    base: b,
    hue,
    moves: B.moves.slice()
  };
});
const EVO = {
  karpfi: "koidrako",
  barschi: "barrakoloss",
  forellius: "salmorai",
  hechtus: "hechtaris",
  welsio: "welsemoth",
  zanderan: "zanderex",
  schnecki: "spiralon",
  velvetto: "velvaris",
  muschelix: "perlmuttor",
  wurmli: "wurmodon",
  moewix: "sturmwix",
  haubi: "haubenkoenig",
  libella: "libellara",
  laeufi: "laeufurio",
  krebsor: "krebsidon",
  aalwyn: "voltaal",
  eisvogi: "azurschwinge",
  quappo: "rutterich",
  biberto: "dammfuerst",
  saeglino: "frostsaeger",
  ringelli: "goldringel"
};
const STARTER_EVOS = ["koidrako", "barrakoloss", "salmorai"];
const EVOLVED_KEYS = Object.values(EVO);
const BASE_KEYS = Object.keys(MONS).filter(k => !MONS[k].legend && !MONS[k].evo); // alle fangbaren Basisarten
const dexComplete = p => BASE_KEYS.every(k => (p?.caught || []).includes(k));
