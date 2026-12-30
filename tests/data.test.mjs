import test from "node:test";
import assert from "node:assert/strict";
import { loadGame } from "./load-game.mjs";
const g = loadGame();
const [MONS, EVO, MOVES, CITIES, ITEMS, DEX, LEN, KEYS] = ["MONS", "EVO", "MOVES", "CITIES", "ITEMS", "DEX_INFO", "FISH_LEN", "BASE_KEYS"].map((n) => g.json(n));

test("jede Attacke eines Aquariummon ist definiert", () => {
  for (const [k, m] of Object.entries(MONS)) for (const mv of m.moves) assert.ok(MOVES[mv], `${k}: ${mv}`);
});
test("jedes Aquariummon hat mindestens eine Schadensattacke", () => {
  for (const [k, m] of Object.entries(MONS)) assert.ok(m.moves.some((mv) => MOVES[mv].p > 0), k);
});
test("jede Basisart hat Entwicklung, Steckbrief, Länge und Fundort", () => {
  for (const k of KEYS) {
    assert.ok(MONS[EVO[k]]?.evo, `${k}: Entwicklung`);
    assert.ok(DEX[k], `${k}: Steckbrief`);
    assert.ok(LEN[k], `${k}: Länge`);
    assert.ok(g.json(`dexLocations("${k}")`).length, `${k}: Fundort`);
  }
});
test("Städte verweisen nur auf vorhandene Arten", () => {
  for (const c of CITIES) for (const k of [...(c.wild || []), ...(c.boss?.mons || [])]) assert.ok(MONS[k], `${c.id}: ${k}`);
});
test("Shop-Artikel existieren und kosten etwas", () => {
  for (const k of g.json("SHOP_KEYS")) assert.ok(ITEMS[k]?.price > 0, k);
});
test("jedes Wahrzeichen hat einen Wissenstext", () => {
  for (const id of g.json("LANDMARK_IDS")) assert.ok(g.json("LANDMARK_FACTS")[id], id);
});
test("Erfolge haben eindeutige IDs", () => {
  const ids = g.json("ACHIEVEMENTS.map(a => a.id)");
  assert.equal(new Set(ids).size, ids.length);
});
