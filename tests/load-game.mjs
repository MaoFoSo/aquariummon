// Lädt die Spielregeln aus src/ (ohne app.js, also ohne Start) in eine eigene Umgebung.
// So testen wir genau den Code, der auch im Spiel landet.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { MODULES } from "../scripts/modules.mjs";

const src = join(dirname(fileURLToPath(import.meta.url)), "..", "src");

/** random: feste Zahl für Math.random, now: feste Uhrzeit (ISO, Ortszeit) */
export function loadGame({ random, now } = {}) {
  const store = new Map();
  const ctx = vm.createContext({
    console, setTimeout, clearTimeout, btoa, atob, TextEncoder, TextDecoder,
    React: { createElement: () => null, useState: () => [], useEffect() {}, useRef: () => ({}) },
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
  });
  const run = (code) => vm.runInContext(code, ctx);
  if (now) run(`{ const D = Date, t = new D(${JSON.stringify(now)}).getTime();
    globalThis.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(t); } static now() { return t; } }; }`);
  for (const f of MODULES.filter((m) => m !== "app.js")) vm.runInContext(readFileSync(join(src, f), "utf8"), ctx, { filename: "src/" + f });
  const setRandom = (v) => { ctx.__r = v; run("Math.random = () => __r"); };
  if (random !== undefined) setRandom(random);
  // Werte kommen aus einer anderen Umgebung; als JSON kopiert lassen sie sich mit deepEqual vergleichen.
  const json = (code) => { const s = run(`JSON.stringify(${code})`); return s === undefined ? undefined : JSON.parse(s); };
  return { run, json, setRandom, store };
}
