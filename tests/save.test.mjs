import test from "node:test";
import assert from "node:assert/strict";
import { loadGame } from "./load-game.mjs";
const g = loadGame();
const migrate = (s) => g.json(`migrateSave(${JSON.stringify(s)})`);

test("ein Spielstand aus der Anfangszeit bekommt alle neuen Felder", () => {
  const s = migrate({ name: "Mia", caught: ["karpfi"], team: [{ key: "karpfi", hp: 12 }], beaten: [], baits: ["insekt"] });
  assert.equal(s.name, "Mia");
  assert.deepEqual(s.seen, ["karpfi"]);
  assert.deepEqual(s.box, []);
  assert.equal(s.perlen, 100);
  assert.deepEqual(s.items, { heiltrank: 3, tauchmaske: 1 });
  assert.deepEqual(s.team[0], { level: 1, xp: 0, key: "karpfi", hp: 12, maxHp: 45 });
});
test("vorhandene Werte bleiben erhalten", () => {
  const full = { name: "Mia", caught: ["karpfi"], seen: ["karpfi", "hechtus"], perlen: 0, items: { beleber: 2 }, playMinutes: 77, homeCity: "lindau",
    landmarks: ["konstanz:imperia"], team: [{ key: "karpfi", level: 3, xp: 600, hp: 5, maxHp: 68, nick: "Blub", shiny: true, wins: 26 }], box: [] };
  const s = migrate(full);
  for (const k of Object.keys(full)) assert.deepEqual(s[k], full[k], k);
});
test("zweimaliges Laden ändert nichts mehr", () => {
  const once = migrate({ name: "Mia", caught: [], team: [] });
  assert.deepEqual(migrate(once), once);
});
test("Speichern, Laden und Löschen", async () => {
  await g.run(`saveGame({ name: "Mia", perlen: 5 })`);
  assert.deepEqual([...g.store.keys()], ["aquamon_save"]);
  assert.equal((await g.run("loadSave()")).perlen, 5);
  await g.run("deleteSave()");
  assert.equal(await g.run("loadSave()"), null);
});
test("ein beschädigter Spielstand führt nicht zum Absturz", async () => {
  g.store.set("aquamon_save", "{kaputt");
  assert.equal(await g.run("loadSave()"), null);
});
test("alte Wahrzeichen-IDs aus Spielständen gelten weiter", () => {
  assert.ok(g.json("LANDMARK_IDS").includes("konstanz:imperia"));
});
