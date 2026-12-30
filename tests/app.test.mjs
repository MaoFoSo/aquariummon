import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(root, f), "utf8");

test("Offline-Liste enthält alles, was index.html lädt, und jede Datei gibt es", () => {
  const list = [...read("sw.js").match(/const FILES = \[([\s\S]*?)\]/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  for (const f of list) assert.ok(f === "./" || existsSync(join(root, f)), f);
  const used = new Set([...read("index.html").matchAll(/(?:src="|url\()(vendor\/[^")]+)/g)].map((m) => m[1]));
  assert.ok(used.size >= 4);
  for (const f of used) assert.ok(list.includes(f), f + " fehlt in sw.js");
});

test("Symbole im Manifest haben die angegebene Größe", () => {
  for (const i of JSON.parse(read("manifest.webmanifest")).icons) {
    const png = readFileSync(join(root, i.src));
    assert.equal(png.readUInt32BE(16) + "x" + png.readUInt32BE(20), i.sizes);
  }
});
