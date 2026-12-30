import test from "node:test";
import assert from "node:assert/strict";
import { loadGame } from "./load-game.mjs";

const g = loadGame();

test("Das Spiel zeigt den gemalten Stil ohne Zusatzeffekte aus der Stilprobe", () => {
  assert.equal(g.json("LOOK.on"), true);
  assert.equal(g.json("LOOK.fx"), null);
  assert.equal(g.json("LOOK.hour"), null);
});

test("Jedes Aquariummon ist im neuen Stil gemalt", () => {
  assert.deepEqual(g.json("Object.keys(MONS).filter(k => !MON_ART[k])"), []);
});

test("Artfarben sind als Schrift auf hellem Papier gut lesbar", () => {
  const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
  for (const [k, c] of g.json("Object.entries(MONS).map(([k, m]) => [k, lookInk(m.color)])")) assert.ok(1.05 * .92 / (lum(c) + .05) >= 4.5, k + " " + c);
});

test("Jede Tageszeit hat ein Licht und einen Himmel, jede Figur einen Eintrag", () => {
  for (const h of [2, 6, 12, 18, 21]) assert.ok(g.json(`(() => { const n = dayPhase(new Date(2027, 0, 5, ${h})).name; return !!LOOK_LIGHT[n] && !!LOOK_SKY[n]; })()`), h + " Uhr");
  assert.ok(g.json("Object.keys(MON_ART).every(k => MONS[k])"));
});
