import test from "node:test";
import assert from "node:assert/strict";
import { loadGame } from "./load-game.mjs";

test("in jeder Stadt beißt zu jeder Tages- und Wetterlage nur Bekanntes", () => {
  for (const day of ["2027-01-15", "2027-07-15"]) for (let h = 0; h < 24; h += 3) {
    const g = loadGame({ now: `${day}T${String(h).padStart(2, "0")}:30:00` });
    const bad = g.json("CITIES.filter(c => (c.wild || []).length).flatMap(c => fishPoolFor(c)).filter(k => !MONS[k])");
    assert.deepEqual(bad, []);
  }
});
test("die eigenen Arten der Stadt beißen immer", () => {
  const g = loadGame();
  assert.ok(g.run("CITIES.every(c => (c.wild || []).every(k => fishPoolFor(c).includes(k)))"));
});
test("fehlerfreies Einholen bringt größere Fische", () => {
  const g = loadGame({ random: 0.5 });
  assert.ok(g.json(`rollFishSize("karpfi", true)`) > g.json(`rollFishSize("karpfi", false)`));
});
test("Serienbonus steigt um 3 und endet bei 15", () => {
  assert.deepEqual(loadGame().json("[1,2,5,6,100].map(streakBonus)"), [3, 6, 15, 15, 15]);
});
test("Schillernde sind am Wochenende doppelt so häufig", () => {
  const g = loadGame();
  assert.equal(g.json("shinyChance(new Date(2027, 0, 2))"), 1 / 8); // Samstag
  assert.equal(g.json("shinyChance(new Date(2027, 0, 4))"), 1 / 16); // Montag
});
