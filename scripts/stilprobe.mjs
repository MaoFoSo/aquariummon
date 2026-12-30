#!/usr/bin/env node
// Baut die Stilprobe für Etappe 4 als eigene Seite: Konstanz, ein Kampf und drei Aquariummon,
// umschaltbar zwischen mehreren Stilen (scripts/stilprobe/). Gehört nicht zum veröffentlichten Spiel.
// Aufruf: node scripts/stilprobe.mjs <zielordner>
import { readFileSync, writeFileSync, mkdirSync, cpSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), ".."), out = process.argv[2];
if (!out) { console.error("Aufruf: node scripts/stilprobe.mjs <zielordner>"); process.exit(1); }
const mount = "ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(AquariumMon));";
const html = readFileSync(join(root, "index.html"), "utf8").replace(/<!-- App -->[\s\S]*?<!-- \/App -->\n/, "");
if (html.split(mount).length !== 2) throw new Error("Startzeile der App nicht gefunden");
mkdirSync(out, { recursive: true });
cpSync(join(root, "vendor"), join(out, "vendor"), { recursive: true, filter: (f) => !f.includes("babel") });
writeFileSync(join(out, "index.html"), html.replace(mount, () => ["anime.js", "welt3d.js", "stile.js", "flach.js", "seite.js"].map((f) => readFileSync(join(root, "scripts/stilprobe", f), "utf8")).join("\n")));
console.log("✓ Stilprobe in " + out);
