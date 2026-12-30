import test from "node:test";
import assert from "node:assert/strict";
import { loadGame } from "./load-game.mjs";

const g = loadGame();

test("Karte füllt den Bildschirm und bleibt nah genug", () => {
  // Stadt 640×480 auf Desktop: kein leerer Rand
  const z = g.json("viewZoom(1440, 900, 640, 480)");
  assert.ok(640 * z >= 1440 && 480 * z >= 900);
  // Handy: nie kleiner als Originalgröße, mindestens 9 Kacheln breit
  for (const [w, h] of [[390, 844], [320, 568], [844, 390]]) {
    const s = g.json(`viewZoom(${w}, ${h}, 640, 480)`);
    assert.ok(s >= 1 && Math.min(w, h) / s / 32 >= 8.99, `${w}x${h}: ${s}`);
  }
});

test("Kamera hält am Kartenrand und zentriert kleine Karten", () => {
  assert.equal(g.json("camAxis(0, 1000, 300)"), 0);
  assert.equal(g.json("camAxis(500, 1000, 300)"), 350);
  assert.equal(g.json("camAxis(1000, 1000, 300)"), 700);
  assert.equal(g.json("camAxis(50, 200, 300)"), -50);
});

test("Schritt gleitet an Wänden entlang und stoppt in Ecken", () => {
  g.run("var wall = (x, y) => x < 100");
  assert.deepEqual(g.json("walkStep({ x: 50, y: 50 }, { x: .6, y: .8 }, 5, wall)"), { x: 53, y: 54 });
  assert.deepEqual(g.json("walkStep({ x: 90, y: 50 }, { x: .6, y: .8 }, 5, wall)"), { x: 90, y: 54 });
  assert.equal(g.json("walkStep({ x: 90, y: 50 }, { x: 1, y: 0 }, 5, wall)"), null);
});

test("Lauftempo hängt nicht von der Bildrate ab", () => {
  const run = (hz) => g.json(`(() => { const c = makeClock(); let s = 0; c(1000); for (let i = 1; i <= ${hz}; i++) s += c(1000 + i * 1000 / ${hz}).f; return s; })()`);
  assert.ok(Math.abs(run(60) - 60) < .01);
  assert.ok(Math.abs(run(120) - 60) < .01);
});
