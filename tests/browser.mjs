#!/usr/bin/env node
// Spielt die wichtigsten Abläufe in einem echten Browser durch:
// neues Spiel, alter Spielstand, Kampf, Angeln, Tastatur, Gamepad und Touch. Alle bis auf 3D laufen gleichzeitig.
// Aufruf: node tests/browser.mjs [ordner-für-screenshots]
// Nur einzelne Abläufe: NUR="Kampf|Angeln" node tests/browser.mjs
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import assert from "node:assert/strict";

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  if (process.env.CI) { console.error("✗ Playwright fehlt"); process.exit(1); }
  console.log("⚠ Playwright nicht installiert – Browser-Abläufe übersprungen.");
  process.exit(0);
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const shots = process.argv[2];
const html = readFileSync(join(root, "index.html"), "utf8");
// Testseite: gleiches Spiel, aber statt der App werden einzelne Bildschirme bereitgestellt.
const mount = "ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(AquariumMon));";
assert.equal(html.split(mount).length, 2, "Startzeile der App nicht gefunden");
const benchFile = join(root, `.test-bench-${process.pid}.html`);
writeFileSync(benchFile, html.replace(mount, () =>
  "window.T = { INPUT, BattleScreen, FishingScreen, CityInterior, CITIES, mkMon, show: (C, p) => ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(C, p)) };"));

const game = pathToFileURL(join(root, "index.html")).href, bench = pathToFileURL(benchFile).href;
const readSave = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("aquamon_save")));
const waitSave = (page) => page.waitForFunction(() => { const s = JSON.parse(localStorage.getItem("aquamon_save") || "null"); return s && s.dailyLast; });

// Punkt auf der Minikarte: waagerechte Position der Figur in Prozent
const dotX = (page) => page.evaluate(() => parseFloat([...document.querySelectorAll("div")].find((d) => d.style.left.endsWith("%") && d.style.top.endsWith("%")).style.left));

const STILE = ["Bisher", "Bilderbuch", "Anime", "Naturverbunden", "Düster", "Noir", "Schwarzweiß-Comic", "Fotorealistisch", "Pixel", "Schwäbischer Bodensee"];
const flows = {
  async "neues Spiel bis zur Oberwelt"(page) {
    await page.goto(game);
    assert.equal(await page.getByText("Datenschutz").count(), 0);
    await page.getByRole("button", { name: /NEUES SPIEL/ }).click();
    await page.locator("input").fill("Testkind");
    await page.getByRole("button", { name: /ABENTEUER STARTEN/ }).click();
    // Dialoge per Klick weiterschalten, bis die Starterwahl erscheint
    const pick = page.getByRole("button", { name: /Barschi/ });
    for (let i = 0; i < 60 && !(await pick.count()); i++) { await page.mouse.click(450, 300); await page.waitForTimeout(80); }
    await pick.click();
    await page.getByRole("button", { name: /Barschi wählen/ }).click();
    const menu = page.getByRole("button", { name: /📋 Menü/ });
    for (let i = 0; i < 60 && !(await menu.count()); i++) { await page.mouse.click(450, 300); await page.waitForTimeout(80); }
    await menu.waitFor();
    await waitSave(page);
    const s = await readSave(page);
    assert.equal(s.name, "Testkind");
    assert.equal(s.team[0].key, "barschi");
  },
  async "alter Spielstand lädt und bleibt erhalten"(page) {
    await page.goto(game);
    await page.evaluate(() => localStorage.setItem("aquamon_save", JSON.stringify({
      name: "Altstand", gender: "w", caught: ["karpfi"], beaten: ["konstanz"], perlen: 777,
      landmarks: ["konstanz:imperia"], team: [{ key: "karpfi", name: "Karpfi", type: "Wasser", color: "#38bdf8", hp: 40, maxHp: 45, atk: 12, def: 15, spd: 8, moves: ["Schwanzflosse"] }],
    })));
    await page.reload();
    await page.getByRole("button", { name: /LADEN — Altstand/ }).click();
    const menu = page.getByRole("button", { name: /📋 Menü/ });
    await menu.waitFor();
    await waitSave(page);
    const s = await readSave(page);
    assert.ok(s.perlen >= 777);
    assert.equal(s.team[0].level, 1);
    assert.deepEqual(s.landmarks, ["konstanz:imperia"]);
    await menu.click();
    await page.getByText("Altstand").first().waitFor();
    // Der Datenschutzhinweis steht unten in den Optionen
    await page.getByRole("tab", { name: "Optionen" }).click();
    const link = page.getByRole("link", { name: "Datenschutz" });
    await link.scrollIntoViewIfNeeded();
    assert.match(await link.getAttribute("href"), /\/datenschutz\.html$/);
  },
  async "Kampf bis zum Sieg"(page) {
    await page.goto(bench);
    await page.evaluate(() => {
      const enemy = { ...T.mkMon("schnecki"), hp: 60, maxHp: 60 };
      T.show(T.BattleScreen, { data: { enemies: [enemy] }, player: { team: [T.mkMon("zanderan", 3)], box: [], items: {}, battleFast: true },
        onWin: (...a) => { window.won = a; }, onLose: () => { window.lost = true; }, onUseItem() {}, onFast() {} });
    });
    const attack = page.locator("button:enabled", { hasText: "⚡" }).first();
    for (let i = 0; i < 20 && !(await page.evaluate(() => window.won || window.lost)); i++) {
      await attack.click({ timeout: 4000 }).catch(() => {});
      await page.waitForTimeout(150);
    }
    await page.waitForFunction(() => window.won, null, { timeout: 5000 });
    assert.equal(await page.evaluate(() => window.lost), undefined);
    assert.deepEqual(await page.evaluate(() => window.won[3]), [0]); // beteiligtes Aquariummon
  },
  async "Angeln: zwei Treffer ergeben einen Fang"(page) {
    await page.goto(bench);
    await page.evaluate(() => T.show(T.FishingScreen, { city: T.CITIES[0], onCaught: (...a) => { window.caught = a; }, onBack() {}, onEscape: () => { window.escaped = true; } }));
    await page.getByRole("button", { name: /Angel auswerfen/ }).click();
    // Zieht, sobald der Zeiger sicher in der grünen Zone steht
    await page.evaluate(() => new Promise((done, fail) => {
      const end = performance.now() + 20000;
      let armed = true;
      const step = () => {
        const btn = [...document.querySelectorAll("button")].find((b) => b.textContent.includes("ZIEHEN"));
        if ([...document.querySelectorAll("button")].some((b) => b.textContent.includes("Zum Team"))) return done();
        if (performance.now() > end) return fail(new Error("kein Fang in 20 Sekunden"));
        if (!btn) armed = true;
        else if (armed) {
          const bars = [...document.querySelectorAll("div")].filter((d) => d.style.left.endsWith("%") && d.style.top !== "" && d.style.bottom !== "");
          const zone = bars.find((d) => d.style.width.endsWith("%")), hand = bars.find((d) => d.style.width === "12px");
          const s = parseFloat(zone.style.left), w = parseFloat(zone.style.width), p = parseFloat(hand.style.left);
          if (p > s + 5 && p < s + w - 5) { armed = false; btn.click(); setTimeout(() => { armed = true; }, 700); }
        }
        requestAnimationFrame(step);
      };
      step();
    }));
    await page.getByRole("button", { name: /Zum Team/ }).click();
    const [key, size, perfect] = await page.evaluate(() => window.caught);
    assert.ok(key && size > 0);
    assert.equal(perfect, true);
  },
  async "Spielstand sichern und auf anderem Gerät übernehmen"(page, browser) {
    const mon = (key, name) => ({ key, name, type: "Wasser", color: "#38bdf8", hp: 40, maxHp: 45, atk: 12, def: 15, spd: 8, moves: ["Schwanzflosse"] });
    await page.goto(game);
    await page.evaluate((m) => localStorage.setItem("aquamon_save", JSON.stringify({ name: "Quelle", gender: "m", caught: ["karpfi"], perlen: 4321, team: [m] })), mon("karpfi", "Karpfi"));
    await page.reload();
    await page.getByRole("button", { name: /Spielstand übertragen/ }).click();
    const wait = page.waitForEvent("download");
    await page.getByRole("button", { name: /Datei sichern/ }).click();
    const file = await (await wait).path();
    const code = readFileSync(file, "utf8");
    assert.match(code, /^AQM1\./);
    // zweites Gerät mit eigenem Spielstand, mitten im Spiel
    const other = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    other.setDefaultTimeout(15000);
    await other.goto(game);
    await other.evaluate((m) => localStorage.setItem("aquamon_save", JSON.stringify({ name: "Ziel", gender: "f", caught: ["barschi"], perlen: 5, team: [m] })), mon("barschi", "Barschi"));
    await other.reload();
    await other.getByRole("button", { name: /LADEN/ }).click();
    await other.getByRole("button", { name: /📋 Menü/ }).click();
    await other.getByRole("tab", { name: "Optionen" }).click();
    await other.getByRole("button", { name: /Code einfügen/ }).click();
    const box = other.getByRole("textbox", { name: "Spielstand-Code" });
    await box.fill(code.slice(0, 200));
    await other.getByRole("button", { name: "Code prüfen" }).click();
    await other.getByText(/unvollständig/).waitFor();
    await other.locator("input[type=file]").setInputFiles({ name: "stand.txt", mimeType: "text/plain", buffer: Buffer.from(code) });
    await other.getByText("Diesen Spielstand laden?").waitFor();
    assert.equal((await readSave(other)).name, "Ziel"); // vor der Bestätigung passiert nichts
    await other.getByRole("button", { name: "✓ Laden" }).click();
    await other.waitForFunction(() => JSON.parse(localStorage.getItem("aquamon_save")).name === "Quelle");
    assert.ok((await readSave(other)).perlen >= 4321);
    // und wieder zurück
    await other.getByRole("button", { name: /📋 Menü/ }).click();
    await other.getByRole("tab", { name: "Optionen" }).click();
    await other.getByRole("button", { name: /Vorheriger Spielstand/ }).click();
    await other.getByRole("button", { name: "✓ Laden" }).click();
    await other.waitForFunction(() => JSON.parse(localStorage.getItem("aquamon_save")).name === "Ziel");
  },
  "offline spielbar, neue Version kommt sofort": Object.assign(async (page) => {
    const types = { js: "text/javascript", html: "text/html", woff2: "font/woff2", png: "image/png", webmanifest: "application/manifest+json" };
    let mark = "", online = true;
    const server = createServer((q, r) => {
      if (!online) return q.socket.destroy();
      const f = q.url.split("?")[0].slice(1) || "index.html";
      try {
        let d = readFileSync(join(root, f));
        if (f === "index.html") d = String(d).replace("<title>", mark + "<title>");
        r.writeHead(200, { "content-type": types[f.split(".").pop()] });
        r.end(d);
      } catch { r.writeHead(404); r.end(); }
    });
    await new Promise((ok) => server.listen(0, ok));
    try {
      await page.goto(`http://localhost:${server.address().port}/`);
      await page.evaluate(() => navigator.serviceWorker.ready.then(() => 0));
      await page.waitForFunction(() => navigator.serviceWorker.controller);
      mark = "<!--neu--><script>window.NEU=1</script>";
      await page.reload();
      assert.equal(await page.evaluate(() => window.NEU), 1, "neue Version kam nicht sofort");
      online = false;
      server.closeAllConnections();
      await page.reload();
      assert.equal(await page.evaluate(() => window.NEU), 1);
      await page.getByRole("button", { name: /NEUES SPIEL/ }).click();
      await page.locator("input").waitFor();
      assert.ok(await page.evaluate(() => typeof THREE === "object" && document.fonts.load("12px Fredoka").then((f) => f.length > 0)));
      await page.goto(page.url() + "datenschutz.html");
      await page.getByRole("heading", { name: "Datenschutz" }).waitFor();
    } finally { server.closeAllConnections(); server.close(); }
  }, { local: true }),
  async "nur Tastatur: neues Spiel, laufen, Menü, Schriftgröße"(page) {
    await page.goto(game);
    const key = async (k, n = 1) => { for (let i = 0; i < n; i++) { await page.keyboard.press(k); await page.waitForTimeout(60); } };
    await page.getByRole("button", { name: /NEUES SPIEL/ }).waitFor();
    await key("Enter");
    await page.locator("input").waitFor();
    await page.keyboard.type("Wasd");
    await key("Enter");
    const pick = page.getByRole("button", { name: /Barschi/ });
    for (let i = 0; i < 60 && !(await pick.count()); i++) await key("Enter");
    await key("ArrowRight", 2);
    await key("Enter");
    await key("ArrowDown");
    await key("Enter");
    const menu = page.getByRole("button", { name: /📋 Menü/ });
    for (let i = 0; i < 60 && !(await menu.count()); i++) await key("Enter");
    await waitSave(page);
    assert.equal((await readSave(page)).name, "Wasd");
    await page.waitForTimeout(400);
    const x = await dotX(page);
    await page.keyboard.down("d"); await page.waitForTimeout(500); await page.keyboard.up("d");
    assert.ok((await dotX(page)) > x, "Figur läuft nicht nach rechts");
    await key("Escape");
    const opts = page.getByRole("tab", { name: "Optionen" });
    await opts.waitFor();
    for (let i = 0; i < 12 && (await opts.getAttribute("aria-selected")) !== "true"; i++) {
      await key("ArrowRight");
      if (await page.evaluate(() => document.activeElement.textContent.includes("Optionen"))) await key("Enter");
      else if (i === 1) await key("ArrowDown");
    }
    assert.equal(await opts.getAttribute("aria-selected"), "true");
    const still = await dotX(page); // im Menü darf die Figur nicht laufen
    await key("ArrowDown"); await key("ArrowDown");
    assert.equal(await dotX(page), still);
    await page.getByRole("button", { name: "Sehr groß" }).click();
    await page.reload();
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--ts")), "1.4");
  },
  async "Gamepad: laufen, Menü öffnen, Reiter wechseln, zurück"(page) {
    await page.addInitScript(() => {
      window.pad = { axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) };
      navigator.getGamepads = () => [window.pad];
    });
    const press = async (i) => { for (const v of [true, false]) { await page.evaluate(([i, v]) => { pad.buttons[i].pressed = v; }, [i, v]); await page.waitForTimeout(90); } };
    await page.goto(game);
    await page.evaluate(() => localStorage.setItem("aquamon_save", JSON.stringify({ name: "Pad", gender: "m", caught: ["karpfi"], team: [{ key: "karpfi", name: "Karpfi", type: "Wasser", color: "#38bdf8", hp: 40, maxHp: 45, atk: 12, def: 15, spd: 8, moves: ["Schwanzflosse"] }] })));
    await page.reload();
    await page.getByRole("button", { name: /LADEN/ }).waitFor();
    await press(0); // A lädt den Spielstand
    await page.getByRole("button", { name: /📋 Menü/ }).waitFor();
    await page.waitForTimeout(700);
    const x = await dotX(page);
    await page.evaluate(() => { pad.axes[0] = 1; }); await page.waitForTimeout(500); await page.evaluate(() => { pad.axes[0] = 0; });
    assert.ok((await dotX(page)) > x, "Figur läuft nicht mit dem Stick");
    await press(9); // Start
    await page.getByRole("tab", { name: "Team" }).waitFor();
    await press(5); // RB
    assert.equal(await page.getByRole("tab", { name: "Tasche" }).getAttribute("aria-selected"), "true");
    await press(1); // B
    assert.equal(await page.getByRole("tab").count(), 0);
  },
  "Handy: langes Drücken öffnet kein Textmenü": Object.assign(async (page) => {
    await page.goto(game);
    await page.evaluate((m) => localStorage.setItem("aquamon_save", JSON.stringify({ name: "Testfisch", gender: "m", caught: ["karpfi"], team: [m] })),
      { key: "karpfi", name: "Karpfi", type: "Wasser", color: "#38bdf8", hp: 40, maxHp: 45, atk: 12, def: 15, spd: 8, moves: ["Schwanzflosse"] });
    await page.reload();
    // Der Testbrowser zeigt selbst kein Textmenü, deshalb werden die Sperren geprüft
    const blocked = async (where, touch) => assert.deepEqual(await page.evaluate((touch) => {
      const bad = [], root = document.getElementById("root");
      const free = (el, type, init) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, ...init }));
      for (const el of root.querySelectorAll("*")) {
        if (el.matches("input,textarea,style")) continue;
        if (getComputedStyle(el).userSelect !== "none") bad.push("markierbar: " + el.tagName);
        if (free(el, "contextmenu", { pointerType: "touch" }) || free(el, "selectstart")) bad.push("Menü: " + el.tagName);
      }
      for (const q of touch) {
        const el = document.querySelector(q), t = new Touch({ identifier: 1, target: el, clientX: 200, clientY: 400 });
        if (el.dispatchEvent(new TouchEvent("touchstart", { bubbles: true, cancelable: true, touches: [t], changedTouches: [t] }))) bad.push("Berührung: " + q);
      }
      return [...new Set(bad)];
    }, touch), [], where);
    await blocked("Titelbild", []);
    await page.getByRole("button", { name: /LADEN/ }).tap();
    await page.getByRole("button", { name: /📋 Menü/ }).waitFor();
    await blocked("Karte", ["canvas[style*='touch-action']", "[data-pad]"]);
    // Finger halten: laufen geht weiter
    const before = await readSave(page);
    const cdp = await page.context().newCDPSession(page), b = await page.getByRole("group", { name: "Steuerkreuz" }).boundingBox();
    await page.waitForTimeout(700);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: b.x + b.width / 2, y: b.y + b.height - 10 }] });
    await page.waitForTimeout(700);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await page.getByRole("button", { name: /📋 Menü/ }).tap();
    await page.getByRole("button", { name: /Speichern/ }).tap();
    const after = await readSave(page);
    assert.ok(after.owX !== before.owX || after.owY !== before.owY, "Figur lief nicht");
    await page.getByRole("tab", { name: "Optionen" }).tap();
    await blocked("Menü", []);
    // In Eingabefeldern muss Markieren und Einfügen weiter gehen
    await page.getByRole("button", { name: /Code einfügen/ }).click();
    const box = page.getByRole("textbox", { name: "Spielstand-Code" });
    await box.fill("AQM1");
    assert.deepEqual(await box.evaluate((e) => [getComputedStyle(e).userSelect, e.dispatchEvent(new Event("selectstart", { bubbles: true, cancelable: true })), e.dispatchEvent(new PointerEvent("contextmenu", { bubbles: true, cancelable: true, pointerType: "touch" }))]), ["text", true, true]);
  }, { phone: true }),
  "Handy: Antippen läuft nicht, Stil umschalten, Meldungen einzeln": Object.assign(async (page) => {
    await page.goto(game);
    const mon = (key, name) => ({ key, name, type: "Wasser", color: "#38bdf8", hp: 40, maxHp: 45, atk: 12, def: 15, level: 1, xp: 0, moves: ["Schwanzflosse"] });
    await page.evaluate((m) => localStorage.setItem("aquamon_save", JSON.stringify({ name: "Kim", gender: "m", caught: ["karpfi"], team: [m] })), mon("karpfi", "Karpfi"));
    await page.reload();
    await page.getByRole("button", { name: /LADEN/ }).tap();
    const menu = page.getByRole("button", { name: /📋 Menü/ });
    await menu.waitFor();
    // Beim Start: erst Ruhe, dann höchstens eine Meldung
    const toast = () => page.evaluate(() => [...document.querySelectorAll("div")].filter((d) => d.style.zIndex === "300").length);
    await page.waitForTimeout(1500);
    assert.equal(await toast(), 0, "Meldung direkt beim Start");
    const a = await dotX(page), cdp = await page.context().newCDPSession(page);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 350, y: 420 }] });
    await page.waitForTimeout(600);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    assert.equal(await dotX(page), a, "Figur läuft beim Antippen der Karte");
    await page.waitForFunction(() => [...document.querySelectorAll("div")].some((d) => d.style.zIndex === "300"));
    await menu.tap();
    await page.getByRole("tab", { name: "Optionen" }).tap();
    const farbe = () => page.evaluate(() => getComputedStyle(document.querySelector("#root > div")).backgroundColor);
    const neu = await farbe();
    await page.getByRole("button", { name: "Klassisch" }).tap();
    assert.notEqual(await farbe(), neu);
    await page.reload(); // bleibt gemerkt
    await page.getByText("ABENTEUER", { exact: true }).waitFor();
    await page.getByRole("button", { name: /LADEN/ }).tap();
    await menu.tap();
    await page.getByRole("tab", { name: "Optionen" }).tap();
    await page.getByRole("button", { name: "Bilderbuch" }).tap();
    assert.equal(await farbe(), neu);
  }, { phone: true }),
  async "Startbild: Fisch antippen wechselt den Stil"(page) {
    await page.goto(game);
    await page.getByRole("button", { name: "Karpfi antippen: klassischer Stil" }).click();
    await page.getByText("ABENTEUER", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Karpfi antippen: Bilderbuchstil" }).dispatchEvent("click");
    await page.getByText("AquariumMon", { exact: true }).waitFor();
    assert.equal(await page.getByText(/Bodensee/).count(), 0);
  },
  "Stilprobe: alle Stile in 2D": Object.assign((page) => stilprobe(page, ".stilprobe-2d", STILE, "2D", async (stil) => {
    if (stil === "Fotorealistisch") return page.locator("canvas[data-pos]").waitFor(); // dort dieselbe 3D-Welt von oben
    for (const zeit of ["Abend", "Nacht", "Tag"]) { await page.getByRole("combobox", { name: "Tageszeit" }).selectOption({ index: ["Tag", "Abend", "Nacht"].indexOf(zeit) }); await page.waitForTimeout(120); }
    assert.ok(await farben(page, page.locator("canvas").first()) > 30, "Stadt leer: " + stil);
  }), { solo: true, size: { width: 480, height: 460 } }),
  "Stilprobe: alle Stile in 3D": Object.assign((page) => stilprobe(page, ".stilprobe-3d", STILE.slice(1), "3D", async (stil) => {
    const welt = page.locator("canvas[data-pos]");
    await welt.waitFor();
    assert.ok(await farben(page, welt) > 90, stil + ": Bild fast leer");
  }), { solo: true, size: { width: 480, height: 460 } }),
  "Stilprobe: laufen und Kamera drehen in 3D": Object.assign(async (page) => {
    const dir = join(root, ".stilprobe-kamera");
    execFileSync(process.execPath, [join(root, "scripts/stilprobe.mjs"), dir]);
    try {
      await page.goto(pathToFileURL(join(dir, "index.html")).href + "?t=stadt&s=buch&w=3d");
      const welt = page.locator("canvas[data-pos]"), pos = async () => (await welt.getAttribute("data-pos")).split(",").map(Number);
      await welt.waitFor();
      const go = async (key) => { const a = await pos(); await page.keyboard.down(key); await page.waitForFunction(([x, y]) => { const p = document.querySelector("canvas[data-pos]").dataset.pos.split(",").map(Number); return Math.hypot(p[0] - x, p[1] - y) > 20; }, a); await page.keyboard.up(key); const b = await pos(); return [b[0] - a[0], b[1] - a[1]]; };
      const up = await go("ArrowUp");
      assert.ok(up[1] < -15 && Math.abs(up[0]) < 5, "nach Norden " + up);
      const r = await welt.boundingBox(), x = r.x + r.width / 2, y = r.y + r.height * .3; // Vierteldrehung: "hoch" führt jetzt nach Westen
      await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x - Math.PI / 2 / .007, y, { steps: 4 }); await page.mouse.up();
      const west = await go("ArrowUp");
      assert.ok(west[0] < -15 && Math.abs(west[1]) < 5, "nach dem Drehen " + west);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  }, { solo: true, size: { width: 640, height: 460 } }),
  "Handy: Steuerkreuz, Drehen, nichts ragt hinaus": Object.assign(async (page) => {
    await page.goto(bench);
    await page.evaluate(() => { T.INPUT.init(); T.show(T.CityInterior, { city: T.CITIES[0], player: { team: [T.mkMon("karpfi")], landmarks: [], items: {}, gender: "w" }, beaten: false,
      onArena() {}, onCenter() {}, onFish() {}, onExit() {}, onMenu() {}, onSeestern() {}, onLandmark() {}, onTree() {} }); });
    const pad = page.getByRole("group", { name: "Steuerkreuz" });
    await pad.waitFor();
    const send = (type, dx) => pad.evaluate((el, [type, dx]) => { const r = el.getBoundingClientRect(); el.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: "touch", pointerId: 7, pressure: .5, buttons: 1, clientX: r.left + r.width / 2 + dx, clientY: r.top + r.height / 2 })); }, [type, dx]);
    await send("pointerdown", 45);
    assert.deepEqual(await page.evaluate(() => T.INPUT.move()), { x: 1, y: 0 });
    await send("pointermove", -45); // ohne Absetzen in die Gegenrichtung
    assert.deepEqual(await page.evaluate(() => T.INPUT.move()), { x: -1, y: 0 });
    await send("pointerup", -45);
    assert.deepEqual(await page.evaluate(() => T.INPUT.move()), { x: 0, y: 0 });
    for (const [width, height] of [[390, 844], [844, 390], [320, 568]]) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(200);
      const bad = await page.evaluate(() => {
        const c = document.querySelector("canvas"), dpr = Math.min(2, devicePixelRatio), out = [];
        if (Math.abs(c.width - innerWidth * dpr) > 2 || Math.abs(c.height - innerHeight * dpr) > 2) out.push(`Karte ${c.width}x${c.height}`);
        const box = (s) => document.querySelector(s).getBoundingClientRect(), a = box("[data-pad]"), m = box("[data-menu]");
        if (a.left < 0 || a.bottom > innerHeight || m.right > innerWidth || m.height < 40) out.push("Bedienelemente");
        return out;
      });
      assert.deepEqual(bad, [], `${width}x${height}`);
    }
  }, { phone: true }),
  async "Konstanz mit Karpfi-Brunnen wird gezeichnet"(page) {
    await page.goto(bench);
    await page.evaluate(() => T.show(T.CityInterior, { city: T.CITIES[0], player: { team: [T.mkMon("karpfi")], landmarks: [], items: {}, gender: "w" }, beaten: [],
      onArena() {}, onCenter() {}, onFish() {}, onExit() {}, onMenu() {}, onSeestern() {}, onLandmark() {}, onTree() {} }));
    await page.waitForTimeout(500);
    const colors = await page.evaluate(() => { const c = document.querySelector("canvas"); return new Set(new Uint32Array(c.getContext("2d").getImageData(0, 0, c.width, c.height).data.buffer)).size; });
    assert.ok(colors > 20, "Stadtbild ist leer");
  },
};

/* Baut die Stilprobe und geht je Stil durch Stadt, Kampf und Aquariummon; die Figuren wechseln reihum */
async function stilprobe(page, dir, stile, welt, stadt) {
  dir = join(root, dir);
  execFileSync(process.execPath, [join(root, "scripts/stilprobe.mjs"), dir]);
  const wahl = (name, o) => page.getByRole("combobox", { name, exact: true }).selectOption(o), knopf = (name) => page.getByRole("button", { name, exact: true }).click();
  try {
    await page.goto(pathToFileURL(join(dir, "index.html")).href);
    for (const [i, stil] of stile.entries()) {
      await knopf("Aquariummon"); // hier lädt der Wechsel keine Stadt
      await wahl("Stil", { index: STILE.indexOf(stil) });
      if (stil !== "Bisher") { await knopf(welt); await wahl("Figuren", { index: i % 3 }); }
      await page.getByText("Eisvogi").waitFor();
      await knopf("Stadt");
      await stadt(stil);
      await knopf("Kampf");
      await page.getByRole("button", { name: /Schwanzfloss/ }).click();
      await page.getByText(/→ Schwanzfloss[ea]: \d+ Schad/).first().waitFor();
      await page.getByText(/^Hechtus → /).first().waitFor(); // der Gegner lebt noch und schlägt zurück
    }
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
/* Zahl der Farben im sichtbaren Bild eines Elements */
async function farben(page, el) {
  const png = (await el.screenshot()).toString("base64");
  return page.evaluate(async (b) => { const im = new Image(); im.src = "data:image/png;base64," + b; await im.decode(); const c = document.createElement("canvas"); c.width = 90; c.height = 60; const x = c.getContext("2d"); x.drawImage(im, 0, 0, 90, 60); return new Set(new Uint32Array(x.getImageData(0, 0, 90, 60).data.buffer)).size; }, png);
}
const browser = await chromium.launch();
let failed = 0;
try {
  const run = async ([name, flow], i) => {
    const page = await (await browser.newContext(flow.phone ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: flow.size || { width: 900, height: 600 } })).newPage();
    page.setDefaultTimeout(flow.solo ? 40000 : 15000);
    const errors = [], external = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => { if (!/^(file|data|blob):/.test(r.url()) && !(flow.local && r.url().startsWith("http://localhost:"))) external.push(r.url()); });
    try {
      await flow(page, browser);
      const shown = await page.evaluate(() => { const e = document.getElementById("err"); return e && getComputedStyle(e).display !== "none" ? e.textContent : ""; });
      assert.equal(shown, "");
      assert.deepEqual(errors, []);
      assert.deepEqual(external, []);
      console.log("✓ " + name);
    } catch (e) {
      failed++;
      console.error("✗ " + name + "\n  " + e.message + (errors.length ? "\n  JS-Fehler: " + errors.join("; ") : ""));
    }
    if (shots) await page.screenshot({ path: join(shots, `ablauf-${i}.png`) }).catch(() => {});
  };
  // 3D ohne Grafikkarte belegt den ganzen Rechner: läuft danach allein, sonst verpassen die anderen ihre Tastendrücke
  const list = Object.entries(flows).filter(([n]) => !process.env.NUR || new RegExp(process.env.NUR).test(n)), last = ([, flow]) => flow.solo;
  await Promise.all(list.map((f, i) => last(f) || run(f, i)));
  for (const f of list.filter(last)) await run(f, list.indexOf(f));
} finally {
  await browser.close();
  rmSync(benchFile, { force: true });
}
process.exit(failed ? 1 : 0);
