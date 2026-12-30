const CITIES = [{
  id: "konstanz",
  name: "Konstanz",
  x: 14,
  y: 27,
  ex: 15,
  ey: 27,
  wild: ["karpfi", "barschi", "schnecki"],
  boss: {
    name: "Angler Grunter",
    mons: ["hechtus"],
    lv: 1,
    tough: 1.15
  },
  si: 0,
  bait: "wurm"
}, {
  id: "ueberling",
  name: "Überlingen",
  x: 10,
  y: 11,
  ex: 11,
  ey: 11,
  wild: ["karpfi", "forellius", "velvetto", "quappo"],
  boss: {
    name: "Angler Hilde",
    mons: ["barschi", "forellius"],
    lv: 2,
    tough: 1.35
  },
  si: 1,
  bait: "insekt"
}, {
  id: "fhafen",
  name: "Friedrichshafen",
  x: 30,
  y: 11,
  ex: 31,
  ey: 11,
  wild: ["hechtus", "forellius", "muschelix"],
  boss: {
    name: "Boss Dorsch",
    mons: ["hechtus", "forellius", "barschi"],
    lv: 2,
    tough: 1.50
  },
  si: 2,
  bait: "spinner"
}, {
  id: "lindau",
  name: "Lindau",
  x: 47,
  y: 11,
  ex: 48,
  ey: 11,
  wild: ["zanderan", "hechtus", "krebsor"],
  boss: {
    name: "Boss Dorsch II",
    mons: ["zanderan", "hechtus", "forellius"],
    lv: 3,
    tough: 1.45
  },
  si: 3,
  bait: "blinker"
}, {
  id: "bregenz",
  name: "Bregenz",
  x: 50,
  y: 27,
  ex: 51,
  ey: 27,
  wild: ["welsio", "zanderan", "aalwyn", "biberto"],
  boss: {
    name: "Dr. Haken",
    mons: ["welsio", "zanderan", "hechtus"],
    lv: 3,
    tough: 1.65
  },
  si: 4,
  finale: true,
  bait: "tiefsee"
}, {
  id: "ravensburg",
  name: "Ravensburg",
  x: 20,
  y: 5,
  ex: 20,
  ey: 6,
  wild: ["forellius", "barschi", "eisvogi"],
  boss: {
    name: "Rivale Yuri",
    mons: ["zanderex", "welsemoth", "hechtaris"],
    lv: 3,
    tough: 1.45
  },
  rival: true
}];
