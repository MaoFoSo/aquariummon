# 🐟 AquariumMon – Bodensee-Abenteuer

Ein Browser-RPG rund um den Bodensee (auf Deutsch): Aquariummon fangen, angeln, tauchen, Arena-Bosse besiegen – von Konstanz bis Bregenz. Gespielt wird eine einzige HTML-Datei, entwickelt wird in kleinen Modulen unter `src/`.

| | |
|---|---|
| ▶ **Spielen (neueste Version)** | https://maofoso.github.io/aquariummon/ |
| 🗂️ **Alle Versionen spielen** | https://maofoso.github.io/aquariummon/versions/ |
| 📜 **Was ist neu?** | [CHANGELOG.md](CHANGELOG.md) |
| 📦 **Originaldateien** | [Releases](https://github.com/MaoFoSo/aquariummon/releases) – je Version eine HTML-Datei |

## Als App und ohne Internet

- `manifest.webmanifest` und `icons/` machen das Spiel installierbar. `node scripts/icons.mjs` zeichnet die Symbole neu.
- `sw.js` hält das Spiel offline bereit. Die Spielseite kommt immer zuerst aus dem Netz, neue Versionen sind also sofort da. Kommt eine Datei in `vendor/` dazu oder ändert sie sich, muss sie in die Liste `FILES` und `CACHE` eine neue Nummer bekommen.
- `src/core/transfer.js` macht aus einem Spielstand einen Textcode und prüft ihn beim Übernehmen.

## Grafikstil

Das ganze Spiel ist im Stil „Bilderbuch 2D“ gemalt. Die Zeichnungen liegen in `src/look/`: Regeln und Helfer in `look.js`, Städte in `city.js`, Oberwelt in `world.js`, Kämpfe in `battle.js`, Tauchen in `dive.js`, Aquariummon in `mons*.js`. Personen sind in `people.js`, die Spielfigur in `player.js`. In den Optionen lässt sich jederzeit auf den klassischen Stil (bis 0.64) umschalten: `LOOK.on` wird dann falsch, die alten Zeichnungen laufen wieder und `classic.js` übersetzt die Menüfarben. Dazu gibt es „Grafik: Sparsam“ für ältere Geräte und das Tauchen in 3D im alten Stil.

### Für spätere Versionen vorgemerkt

Diese Stile sind ausprobiert und bleiben in `scripts/stilprobe/` erhalten, sie sind nicht Teil des Spiels:

- **Welt in 3D** mit drehbarer Kamera
- **Anime**, auch mit übertriebenen Angriffseffekten im Kampf
- **Naturverbunden**, **Düster**, **Noir**, **Schwarzweiß-Comic**, **Fotorealistisch**, **Pixel**
- **Schwäbischer Bodensee** mit Details aus der Region
- **Figuren** im Anime-Stil oder als 3D-Modelle

`node scripts/stilprobe.mjs <ordner>` baut eine Probeseite mit einer Stadt, einem Kampf und drei Aquariummon. Dort sind Stil, Welt (2D oder 3D) und Figuren frei kombinierbar.

## Wie die tägliche Weiterentwicklung abläuft

Jeden Morgen kommt **ein** neues Feature dazu, jede Woche zusätzlich ein neues Aquariummon:

```
feature/v17-2026-11-19  ──PR──▶  main  ──▶  GitHub Pages (sofort spielbar)
                                   └──▶  Release + Tag v17 (Originaldatei)
```

1. Neuer Branch `feature/vN-JJJJ-MM-TT` von `main`.
2. Feature in `src/` einbauen, `GAME_VERSION` in `src/core/version.js` hochzählen (v61 erscheint im Spiel als 0.61), Zeile in `src/changelog.txt` und Abschnitt in `CHANGELOG.md` ergänzen.
3. `node scripts/build.mjs` (baut `index.html`), `node --test tests/*.test.mjs`, `node tests/browser.mjs`, `node scripts/check.mjs` (Syntax + Versionsnummern) und `node scripts/archive.mjs` (spielbare Kopie unter `versions/vN/`, Übersicht neu).
4. Pull Request mit Beschreibung des Features → nach grüner Prüfung in `main` gemergt.
5. GitHub Actions legt Tag `vN` und ein Release mit `aquariummon_vN_JJJJ-MM-TT.html` an.

**Warum so?** `main` ist immer der spielbare Stand (GitHub Pages zeigt ihn). Jeder Tag hat einen eigenen Branch und Pull Request – dort sieht man genau, was sich geändert hat. Tags/Releases sichern jede Version dauerhaft, und `versions/` macht sie direkt im Browser spielbar.

## Gesichert ist jeder Stand dreifach

- **Git-Historie + Tag `vN`** – der exakte Code jedes Tages (`git checkout v12`).
- **Release-Datei** – die Originaldatei zum Herunterladen.
- **`versions/vN/`** – sofort spielbar. Diese Kopien nutzen einen eigenen Spielstand (`aquamon_save_vN`), damit das Ausprobieren alter Versionen den Hauptspielstand (`aquamon_save`) nicht überschreibt.

## Alte Versionen nachtragen

Die Versionen v1–v15 wurden nur als Artefakt veröffentlicht. Wer die verschickten Dateien noch hat:

```bash
mkdir -p versions/v7 && cp ~/Downloads/aquariummon_v7_2026-11-09.html versions/v7/index.html
sed -i 's/"aquamon_save"/"aquamon_save_v7"/g' versions/v7/index.html
```

Danach `node scripts/archive.mjs` ausführen (baut die Übersicht neu) und committen.

## Projektaufbau

```
index.html               das Spiel (neueste Version) – wird gebaut, NICHT von Hand ändern
src/data/                Aquariummon, Attacken, Städte, Items, Dialoge, Musik
src/features/            Tagesgeschenk, Seebuch, Sparbuch, Minispiele …
src/battle/              Kampfregeln und Kampfkulisse
src/world/               Karten, Gelände, Wetter, Tageszeit, Spielfigur
src/screens/             je Bildschirm eine Datei
src/ui/                  Aquariummon-Grafiken und Übergänge
src/core/                Version, Ton, Spielstand
src/app.js               verbindet alles
tests/                   Regeltests und Browser-Abläufe
datenschutz.html         Datenschutzhinweis
vendor/                  Schrift, React, three.js (lokal, damit keine fremden Server geladen werden)
vendor/licenses/         Lizenzen dieser Bibliotheken (MIT bzw. SIL OFL)
versions/vN/index.html   spielbare Archivkopien, versions/index.html = Übersicht
CHANGELOG.md             alle Features pro Version
scripts/modules.mjs      Reihenfolge der Module
scripts/build.mjs        baut index.html aus src/ (ohne weitere Werkzeuge)
scripts/check.mjs        Prüfung vor jeder Veröffentlichung
scripts/archive.mjs      Archivkopie + Übersicht erzeugen
```

## Datenschutz & Lizenzen

Das Spiel lädt nichts von fremden Servern: Schriften (Fredoka, für ältere Versionen Press Start 2P, beide SIL Open Font License), React 18 (MIT), three.js r128 (MIT) und für v0 Babel Standalone (MIT) liegen unter `vendor/`, die Lizenztexte unter `vendor/licenses/`. Der Spielstand wird nur im eigenen Browser gespeichert (localStorage). `scripts/check.mjs` und der Browser-Test schlagen fehl, sobald eine externe Ressource auftaucht.

AquariumMon ist ein privates, nicht-kommerzielles Spiel und steht in keiner Verbindung zu anderen Spielen oder Marken. Orte und die meisten Wahrzeichen sind dem echten Bodensee nachempfunden; Figuren, Namen und Grafiken sind eigene Erfindungen. Näheres zum Datenschutz steht in [datenschutz.html](datenschutz.html).
