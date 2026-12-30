import test from "node:test";
import assert from "node:assert/strict";
import { loadGame } from "./load-game.mjs";

const g = loadGame();

test("Der neue Grafikstil ist im Spiel noch ausgeschaltet", () => {
  assert.equal(g.json("LOOK.on"), false);
  assert.equal(g.json("LOOK.hour"), null);
});

test("Jede Tageszeit hat ein Licht und einen Himmel, jede Figur einen Eintrag", () => {
  for (const h of [2, 6, 12, 18, 21]) assert.ok(g.json(`(() => { const n = dayPhase(new Date(2027, 0, 5, ${h})).name; return !!LOOK_LIGHT[n] && !!LOOK_SKY[n]; })()`), h + " Uhr");
  assert.ok(g.json("Object.keys(MON_ART).every(k => MONS[k])"));
});
