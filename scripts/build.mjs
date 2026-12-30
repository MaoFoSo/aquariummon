#!/usr/bin/env node
// Setzt index.html aus den Quelldateien in src/ zusammen (ohne weitere Werkzeuge).
//   node scripts/build.mjs          schreibt index.html
//   node scripts/build.mjs --check  prüft nur, ob index.html zu src/ passt
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { MODULES } from "./modules.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src");
const read = (f) => readFileSync(join(src, f), "utf8");
const fail = (m) => { console.error("✗ " + m); process.exit(1); };

const found = readdirSync(src, { recursive: true, withFileTypes: true })
  .filter((d) => d.isFile() && d.name.endsWith(".js"))
  .map((d) => relative(src, join(d.parentPath ?? d.path, d.name)).split(sep).join("/"));
const unlisted = found.filter((f) => !MODULES.includes(f));
const missing = MODULES.filter((f) => !found.includes(f));
if (unlisted.length) fail("Nicht in scripts/modules.mjs eingetragen: " + unlisted.join(", "));
if (missing.length) fail("Datei fehlt in src/: " + missing.join(", "));
if (new Set(MODULES).size !== MODULES.length) fail("Doppelter Eintrag in scripts/modules.mjs");
for (const f of [...MODULES, "changelog.txt"]) if (!read(f).endsWith("\n")) fail(`src/${f} muss mit einem Zeilenumbruch enden`);

// Ersetzung als Funktion, damit "$" im Quelltext nicht als Platzhalter gilt.
const fill = (html, mark, text) => {
  if (html.split(mark).length !== 2) fail(`${mark.trim()} muss genau einmal in src/index.template.html stehen`);
  return html.replace(mark, () => text);
};
let html = read("index.template.html");
html = fill(html, "/*{{CHANGELOG}}*/\n", read("changelog.txt"));
html = fill(html, "/*{{SPIEL}}*/\n", MODULES.map(read).join(""));

const out = join(root, "index.html");
if (process.argv.includes("--check")) {
  if (readFileSync(out, "utf8") !== html) fail("index.html passt nicht zu src/. Bitte in src/ ändern und \"node scripts/build.mjs\" ausführen.");
  console.log(`✓ index.html entspricht src/ (${MODULES.length} Module)`);
} else {
  writeFileSync(out, html);
  console.log(`✓ index.html aus ${MODULES.length} Modulen gebaut`);
}
