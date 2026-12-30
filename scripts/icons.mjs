#!/usr/bin/env node
// Zeichnet die App-Symbole (icons/) mit der Karpfi-Grafik aus dem Spiel neu.
// Der Fisch bleibt in der Mitte, damit runde Symbolmasken nichts abschneiden.
// Aufruf: node scripts/icons.mjs   (braucht Playwright)
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");

const mount = "ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(AquariumMon));";
const file = resolve(".test-bench.html");
writeFileSync(file, readFileSync("index.html", "utf8").replace(mount, () => `ReactDOM.createRoot(document.getElementById('root')).render(
  React.createElement("div", { style: { position: "fixed", inset: 0, overflow: "hidden", background: "linear-gradient(#0b5c8f,#063a63 55%,#02203c)" } },
    React.createElement("div", { style: { position: "absolute", left: "-10%", top: "-34%", width: "120%", height: "50%", borderRadius: "50%", background: "rgba(125,211,252,.28)" } }),
    [[18, 74, 5], [26, 82, 3], [80, 26, 4], [74, 18, 2.5]].map(([x, y, r]) => React.createElement("div", { key: x, style: { position: "absolute", left: x + "%", top: y + "%", width: r + "%", height: r + "%", borderRadius: "50%", border: "2px solid rgba(186,230,253,.8)" } })),
    React.createElement("div", { style: { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", filter: "drop-shadow(0 6px 10px rgba(0,0,0,.45))" } }, React.createElement(MonSprite, { monKey: "karpfi", size: 330 }))));`));
const browser = await chromium.launch();
try {
  for (const [name, px] of [["icon-512", 512], ["icon-192", 192], ["apple-touch-icon", 180]]) {
    const page = await browser.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: px / 512 });
    await page.goto(pathToFileURL(file).href);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `icons/${name}.png`, animations: "disabled" });
  }
} finally {
  await browser.close();
  rmSync(file, { force: true });
}
console.log("✓ icons/ neu gezeichnet");
