import test from "node:test";
import assert from "node:assert/strict";
import { loadGame } from "./load-game.mjs";
const g = loadGame();

test("Tagesabstand über Monats- und Jahreswechsel und Zeitumstellung", () => {
  assert.deepEqual(g.json(`[["2026-12-31","2027-01-01"],["2027-03-27","2027-03-29"],["kaputt","2027-01-01"]].map(x => dayDiffStr(...x))`), [1, 2, 99]);
});
test("Tagesgeschenk steigt sieben Tage lang", () => {
  assert.deepEqual(g.json("[1,2,6,8,30].map(n => dailyReward(n).perlen)"), [20, 30, 70, 80, 80]);
  assert.deepEqual(g.json("dailyReward(7)"), { perlen: 130, item: "beleber", n: 1 });
});
test("Sparbuch: 2 % Zinsen, höchstens 20 am Tag und 7 Tage", () => {
  const acc = (bank, bankDay) => g.json(`bankAccrue(${JSON.stringify({ bank, bankDay })}, "2027-01-10")`);
  assert.deepEqual(acc(100, "2027-01-09"), { bal: 102, gain: 2 });
  assert.deepEqual(acc(5000, "2026-01-01"), { bal: 5140, gain: 140 });
  assert.deepEqual(acc(100, "2027-01-20"), { bal: 100, gain: 0 }); // Uhr zurückgestellt
});
test("Tagesauftrag und Quiz sind für jeden Tag des Jahres lösbar", () => {
  const bad = g.json(`Array.from({ length: 366 }, (_, i) => todayStr(new Date(2027, 0, 1 + i))).filter(t => {
    const q = quizFor(t);
    return !BASE_KEYS.includes(questTarget(t)) || q.opts.length !== 3 || new Set(q.opts).size !== 3 || !(q.ans >= 0 && q.ans < 3);
  })`);
  assert.deepEqual(bad, []);
});
