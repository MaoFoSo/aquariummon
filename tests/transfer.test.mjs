import test from "node:test";
import assert from "node:assert/strict";
import { loadGame } from "./load-game.mjs";

const g = loadGame();
g.run(`var full = migrateSave({ name: "Käpt’n 🐟", gender: "f", caught: ["karpfi", "welsio"], beaten: ["konstanz"], rods: 7, perlen: 555,
  team: [{ ...mkMon("karpfi", 2), nick: "Blubb", hp: 5, shiny: true, partner: true }], box: [mkMon("hechtus", 3)],
  items: { heiltrank: 2, tauchmaske: 1 }, fishRecords: { karpfi: 40.5 }, dealDay: "2026-12-30", journal: [{ d: "2026-12-30", ico: "📖", t: "Neu" }], achSeen: ["seebaer"], owX: 592, owY: 880, owFacing: "left" });
  var pack = (o) => decodeSave(encodeSave(o))`);

test("Spielstand übersteht Sichern und Übernehmen unverändert", () => {
  const before = g.json("full"), after = g.json("pack(full).save");
  for (const k of Object.keys(before)) {
    if (k === "team" || k === "box") before[k].forEach((m, i) => { for (const f of Object.keys(m)) assert.deepEqual(after[k][i][f], m[f], `${k}.${f}`); });
    else assert.deepEqual(after[k], before[k], k);
  }
});

test("Code verträgt Umbrüche und Text drumherum", () => {
  assert.equal(g.json("decodeSave('Mein Stand:\\n' + encodeSave(full).replace(/(.{60})/g, '$1\\n') + '\\n').save.name"), "Käpt’n 🐟");
});

test("Unvollständige und fremde Eingaben werden abgelehnt", () => {
  assert.match(g.json("decodeSave(encodeSave(full).slice(0, -5))").error, /unvollständig/);
  for (const t of ["", "hallo", "{}"]) assert.match(g.json(`decodeSave(${JSON.stringify(t)})`).error, /kein AquariumMon/);
  for (const o of ["null", "[]", "{}", "{ name: 'A', team: [] }", "{ name: 'A', team: [{ key: 'gibtsnicht' }] }", "{ name: 'A', team: [{ key: 'constructor' }] }"])
    assert.ok(g.json(`pack(${o})`).error, o);
});

test("Manipulierte Werte werden auf gültige zurückgesetzt", () => {
  const s = g.json(`pack({ ...full, name: "x".repeat(50), perlen: "viel", caught: "alles", items: { heiltrank: { a: 1 }, netz: 2 }, journal: [{ t: {} }], owX: -5,
    team: [{ key: "karpfi", level: 99, hp: 1e9, color: "url(https://x)", moves: ["Quatsch"], nick: {} }] }).save`);
  assert.equal(s.name.length, 12);
  assert.equal(s.perlen, undefined); // migrateSave ergänzt den Standardwert
  assert.deepEqual([s.caught, s.items, s.journal, s.owX], [[], { netz: 2 }, [], undefined]);
  const m = s.team[0];
  assert.equal(m.level, 3);
  assert.equal(m.hp, m.maxHp);
  assert.match(m.color, /^#/);
  assert.ok(m.moves.length > 0 && !m.moves.includes("Quatsch"));
  assert.equal(m.nick, "");
});
