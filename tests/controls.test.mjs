import test from "node:test";
import assert from "node:assert/strict";
import { loadGame } from "./load-game.mjs";

const g = loadGame();

test("Steuerkreuz: gerade Richtungen sind breiter, die Richtung springt am Rand nicht", () => {
  const dir = (deg, old = "{x:0,y:0}", r = 50) => g.json(`padDir(Math.cos(${deg} * Math.PI / 180) * ${r}, Math.sin(${deg} * Math.PI / 180) * ${r}, 146, ${old})`);
  assert.deepEqual([0, 25, 45, 90, 180, 225, 270].map((d) => { const { x, y } = dir(d); return [x, y]; }), [[1, 0], [1, 0], [1, 1], [0, 1], [-1, 0], [-1, -1], [0, -1]]);
  assert.deepEqual(dir(33), { x: 1, y: 1 });
  assert.deepEqual(dir(33, "{x:1,y:0}"), { x: 1, y: 0 });
  assert.deepEqual(dir(40, "{x:1,y:0}"), { x: 1, y: 1 });
  assert.deepEqual(dir(0, undefined, 8), { x: 0, y: 0 });
});

test("Figur rutscht an Ecken vorbei, aber nicht durch Wände", () => {
  const walk = (free, n = 40) => g.json(`(() => { let p = { x: 50, y: 50 }; for (let i = 0; i < ${n}; i++) p = walkStep(p, { x: 1, y: 0 }, 2, ${free}) || p; return p; })()`);
  assert.ok(walk("(x, y) => !(x > 70 && x < 100 && y > 54)").x > 100, "bleibt an der Ecke hängen");
  assert.ok(walk("(x, y) => x < 70").x < 70, "läuft durch die Wand");
  assert.deepEqual(walk("(x, y) => x < 70"), walk("(x, y) => x < 70", 41));
});

test("Neuigkeiten warten auf Ruhe und kommen einzeln, Antworten sofort", () => {
  const log = g.json(`(() => {
    const out = []; let now = 0; const n = makeNotices(t => out.push([now, t]));
    n.news("A", 4000); n.news("B", 4000); n.news("B", 4000);
    const run = (to, calm) => { for (; now < to; now += 200) n.tick(calm, now); };
    run(5000, false); run(60000, true); n.say("sofort", 2000, now); run(70000, true);
    return out;
  })()`);
  const at = (t) => log.filter((l) => l[1] === t).map((l) => l[0]);
  assert.deepEqual([at("A").length, at("B").length], [1, 1]);
  assert.ok(at("A")[0] >= 7500, "Neuigkeit kommt zu früh");
  assert.ok(at("B")[0] - at("A")[0] >= 29000, "Neuigkeiten folgen zu dicht");
  assert.equal(at("sofort")[0], 60000);
});

test("Kurz unterbrochene Neuigkeit kommt später noch einmal", () => {
  assert.equal(g.json(`(() => { let c = 0; const n = makeNotices(t => { if (t === "A") c++; }); n.news("A", 4000);
    for (let t = 200; t < 90000; t += 200) { if (t === 3400) n.say("x", 1000, t); n.tick(true, t); } return c; })()`), 2);
});

test("Klassischer Stil übersetzt Papierfarben zurück, Artfarben bleiben", () => {
  assert.deepEqual(g.json(`classicStyle({ color: "#1d2c4d", background: "#fffaf0", border: "2px solid #233a63", borderRadius: 13, width: 20 })`), { color: "#e0f2fe", background: "#041624", border: "2px solid #1e5a8a", borderRadius: 6, width: 20 });
  assert.equal(g.json(`classicStyle({ color: "#ff00aa" }).color`), "#ff00aa");
});

test("Alle sprechenden Personen haben ein Porträt", () => {
  assert.deepEqual(g.json(`[...DLGS.flat().map(d => d.spk), ...CITIES.map(c => c.boss.name)].filter(n => !LOOK_PEOPLE[lookPersonOf(n, "m")])`), []);
});

test("Beim Reden und Kämpfen erscheint keine Meldung, danach kommen sie der Reihe nach", () => {
  const log = g.json(`(() => {
    const out = []; let now = 0; const n = makeNotices(t => out.push([now, t]));
    const run = (to, calm) => { for (; now < to; now += 200) n.tick(calm, now); };
    n.say("vorher", 3000, now); run(400, true); n.setBusy(true, now);
    n.say("EP", 2000, now); n.news("Neu", 3000); run(20000, false); n.setBusy(false, now); run(60000, true);
    return out;
  })()`);
  const texte = log.filter((l) => l[1]);
  assert.deepEqual(texte.map((l) => l[1]), ["vorher", "vorher", "EP", "Neu"]);
  assert.ok(texte.slice(1).every((l) => l[0] > 20000));
  assert.ok(log.some((l) => l[0] === 400 && l[1] === ""), "laufende Meldung verschwindet nicht");
});
