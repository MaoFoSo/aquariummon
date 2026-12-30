import test from "node:test";
import assert from "node:assert/strict";
import { loadGame } from "./load-game.mjs";
const g = loadGame({ random: 0 });

test("Werte wachsen um 25 % je Stufe", () => {
  assert.deepEqual(g.json("[1,2,3].map(l => scaleStat(100, l))"), [100, 125, 150]);
});
test("Stufengrenzen liegen bei 180 und 520 EP", () => {
  assert.deepEqual(g.json("[0,179,180,519,520,99999].map(lvlFromXp)"), [1, 1, 2, 2, 3, 3]);
});
test("EP lassen aufsteigen und heilen um den KP-Zuwachs", () => {
  const m = g.json(`grantXp({ ...mkMon("karpfi"), hp: 10 }, 180)`);
  assert.equal(m.level, 2);
  assert.equal(m._leveled, true);
  assert.equal(m.maxHp, 56);
  assert.equal(m.hp, 21);
});
test("viele EP überspringen eine Stufe, aber nie das Maximum", () => {
  assert.equal(g.json(`grantXp(mkMon("karpfi"), 100000)`).level, 3);
});
test("Schaden folgt Angriff, Abwehr und Stärke", () => {
  const dmg = `calcDmg({ atk: 20 }, { def: 10 }, "Schwanzflosse")`; // Stärke 30
  g.setRandom(0);
  assert.equal(g.json(dmg), 51);
  g.setRandom(0.999999);
  assert.equal(g.json(dmg), 59);
  g.setRandom(0);
  assert.ok(g.json(`calcDmg({ atk: 20, atkMod: 1 }, { def: 10 }, "Schwanzflosse")`) > 51);
  assert.ok(g.json(`calcDmg({ atk: 20 }, { def: 10, defMod: 1 }, "Schwanzflosse")`) < 51);
});
test("ein Treffer macht mindestens 1 Schaden, ein Buff keinen", () => {
  assert.equal(g.json(`calcDmg({ atk: 1 }, { def: 9999 }, "Schwanzflosse")`), 1);
  assert.equal(g.json(`calcDmg({ atk: 50 }, { def: 1 }, "Schuppenschild")`), 0);
});
test("Veteranen-Abzeichen ab 10, 25 und 50 Siegen", () => {
  assert.deepEqual(g.json("[9,10,25,50].map(wins => vetBadge({ wins }))"), ["", "🥉", "🥈", "🥇"]);
});
test("Spitznamen werden gekürzt und bereinigt", () => {
  assert.equal(g.json(`cleanNick("  <b>Blub   der Große  ")`), "bBlub der Gr");
});
