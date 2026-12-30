
/* ═══════════════════════════════════════════════════ MAP ENGINE ═══ */
const MAP_W = 58,
  MAP_H = 38,
  TS = 32;
const T_TREE = 0,
  T_GRASS = 1,
  T_PATH = 2,
  T_WATER = 3,
  T_SAND = 4,
  T_HOUSE = 10,
  T_OWPIER = 11,
  T_WALOX = 12,
  T_RAVENS = 13,
  T_DIVE = 14;
const DIVE_TILE = {
  x: 0,
  y: 0
}; // wird beim Kartenbau gesetzt
const WALOX_TILE = {
  x: 33,
  y: 20
}; // Stand am Stegende, von dem aus Walox in der Seemitte erscheint
function buildMap() {
  const m = Array.from({
    length: MAP_H
  }, () => new Uint8Array(MAP_W).fill(T_GRASS));
  for (let y = 0; y < MAP_H; y++) for (let x = 0; x < MAP_W; x++) if (x < 2 || x >= MAP_W - 2 || y < 2 || y >= MAP_H - 2) m[y][x] = T_TREE;
  [[3, 3, 5, 4], [27, 2, 8, 3], [50, 3, 6, 4], [2, 26, 4, 8], [52, 26, 4, 8]].forEach(([x, y, w, h]) => {
    for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) if (m[y + dy]) m[y + dy][x + dx] = T_TREE;
  });
  for (let y = 0; y < MAP_H; y++) for (let x = 0; x < MAP_W; x++) {
    const a = (x - 27) / 17,
      b = (y - 19) / 7,
      c = (x - 40) / 12,
      d = (y - 20) / 5.5;
    if (a * a + b * b < 1 || c * c + d * d < 0.88) m[y][x] = T_WATER;
  }
  const snap = m.map(r => new Uint8Array(r));
  for (let y = 1; y < MAP_H - 1; y++) for (let x = 1; x < MAP_W - 1; x++) if (snap[y][x] === T_GRASS && [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([dy, dx]) => snap[y + dy]?.[x + dx] === T_WATER)) m[y][x] = T_SAND;
  const addH = (y, x1, x2) => {
    for (let x = x1; x <= x2; x++) if (m[y]?.[x] !== T_WATER && m[y]?.[x] !== T_TREE) m[y][x] = T_PATH;
  };
  const addV = (x, y1, y2) => {
    for (let y = y1; y <= y2; y++) if (m[y]?.[x] !== T_WATER && m[y]?.[x] !== T_TREE) m[y][x] = T_PATH;
  };
  addH(11, 4, 54);
  addH(27, 4, 54);
  addV(8, 11, 27);
  // Ravensburg (Inland-Stadt im Norden) mit Anbindung an die Nordroute
  addV(20, 6, 11);
  for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 5; dx++) if (m[3 + dy]?.[18 + dx] !== undefined && m[3 + dy][18 + dx] !== T_WATER) m[3 + dy][18 + dx] = T_HOUSE;
  m[5][20] = T_RAVENS;
  // Steg von der Südküste in die Seemitte (über Wasser, begehbar)
  for (let y = 21; y <= 26; y++) m[y][WALOX_TILE.x] = T_OWPIER;
  m[WALOX_TILE.y][WALOX_TILE.x] = T_WALOX;
  // Tauchplatz: erstes Sandufer westlich von Friedrichshafen (Nordufer)
  outer: for (let y = 11; y <= 16; y++) for (let x = 18; x <= 26; x++) {
    if (m[y][x] === T_SAND && m[y + 1]?.[x] === T_WATER) {
      m[y][x] = T_DIVE;
      DIVE_TILE.x = x;
      DIVE_TILE.y = y;
      break outer;
    }
  }
  [[5, 14, 27, 12, 29, 5, 3], [6, 10, 11, 8, 5, 5, 6], [7, 30, 11, 28, 4, 6, 7], [8, 47, 11, 45, 5, 5, 6], [9, 50, 27, 48, 29, 5, 3]].forEach(([tile, ex, ey, bx, by, bw, bh]) => {
    for (let dy = 0; dy < bh; dy++) for (let dx = 0; dx < bw; dx++) if (m[by + dy]?.[bx + dx] !== undefined && m[by + dy][bx + dx] !== T_WATER) m[by + dy][bx + dx] = T_HOUSE;
    if (m[ey]?.[ex] !== undefined) m[ey][ex] = tile;
  });
  return m;
}
const THE_MAP = buildMap();
const OW = {
  pos: {
    x: 18 * TS + TS / 2,
    y: 27 * TS + TS / 2
  },
  facing: "left"
};

/* ───── CITY INTERIOR (walkable sub-map, shared by all towns) ───── */
const KW = 20,
  KH = 15,
  KTS = 32;
const K_ARENA = 20,
  K_CENTER = 21,
  K_EXIT = 22,
  K_PIER = 23,
  K_SEESTERN = 24,
  K_LAND = 25,
  K_WALL = 26,
  K_DECK = 27,
  K_FLOWER = 28,
  K_ROCK = 29;
