# AquariumMon – Changelog

Jeden Tag kommt ein neues Feature dazu. Jede Version ist spielbar:

- **Neueste Version:** https://maofoso.github.io/aquariummon/
- **Alle Versionen:** https://maofoso.github.io/aquariummon/versions/
- **Originaldateien:** jede Version als Release `vN` mit der HTML-Datei zum Herunterladen

Format jeder Überschrift: `## vN · JJJJ-MM-TT · Titel` (wird von `scripts/archive.mjs` und `scripts/check.mjs` gelesen).

<!-- NEUE EINTRÄGE HIER OBEN EINFÜGEN -->

## v65 · 2026-12-31 · Neuer Grafikstil: Bilderbuch

**Version 0.65.** Das ganze Spiel ist neu gemalt. Wer den bisherigen Stil lieber mag, schaltet jederzeit zurück.

- Neu gezeichnet: alle Aquariummon mit ihren Entwicklungen, Oberwelt, Städte, Wahrzeichen, Kämpfe, Tauchplatz, Menüs und Startbild. Dazu eine runde, gut lesbare Schrift.
- Spielfigur, Prof. Seestern und alle Gegner haben gemalte Porträts in Gesprächen und Kämpfen.
- Menü → Optionen → „Grafikstil“ wechselt zwischen Bilderbuch und Klassisch. Oder auf dem Startbild einen Fisch antippen.
- Neue Optionen: „Grafik: Sparsam“ für ältere Geräte und „Tauchen: 3D“ für die bisherige Unterwasserwelt.
- Neues Steuerkreuz, das leichter zu treffen ist und die Richtung ruhiger hält. Tippen auf die Karte bewegt die Figur nicht mehr. An Ecken rutscht sie vorbei.
- Meldungen kommen einzeln mit Pause dazwischen und nie, während jemand spricht oder gekämpft wird. Tagesauftrag und Angebot des Tages stehen im Tagesplan.

## v64 · 2026-12-30 · Kein Textmenü beim langen Drücken

**Version 0.64.** Wer auf dem Handy den Finger länger auf Karte, Steuerkreuz oder Texte hält, soll kein Menü zum Kopieren oder Einfügen mehr sehen.

- Texte und Bilder im Spiel lassen sich nicht mehr versehentlich markieren.
- In Eingabefeldern, zum Beispiel beim Namen oder beim Spielstand-Code, geht Markieren und Einfügen weiter wie gewohnt.

## v63 · 2026-12-30 · Als App, ohne Internet, auf jedem Gerät

**Version 0.63.** AquariumMon lässt sich jetzt wie eine App installieren, läuft ohne Internet, und dein Spielstand kann auf ein anderes Gerät umziehen.

- **Als App:** Auf Handy, Tablet und Computer bekommt das Spiel ein eigenes Symbol und startet ohne Browserleiste.
- **Ohne Internet:** Nach dem ersten Besuch ist das ganze Spiel auf dem Gerät. Mit Internet kommt trotzdem immer die neueste Version.
- **Spielstand sichern:** Als Datei oder als Code zum Kopieren.
- **Spielstand übernehmen:** Vor dem Laden siehst du Name, Team und Fortschritt. Der bisherige Spielstand bleibt als „Vorheriger Spielstand“ erhalten, auch wenn du ein neues Spiel beginnst.

**So findest du es:** Titelbild → 🔁 Spielstand übertragen oder Menü → ⚙️ Optionen.

## v62 · 2026-12-30 · Steuerung und Bedienung

**Version 0.62.** Das Spiel lässt sich jetzt auf Handy, Tablet und Computer gleich gut bedienen.

- **Steuerkreuz:** Auf Touch-Geräten wechselst du die Richtung, ohne den Daumen abzusetzen. Du kannst auch den Finger auf die Karte halten, dann läuft die Figur dorthin.
- **Tastatur und Gamepad:** Das ganze Spiel lässt sich ohne Maus spielen, auch Menüs, Kämpfe und Gespräche.
- **Lesbare Schrift:** Alle Texte sind deutlich größer, Erklärungen stehen in einer klaren Schrift.
- **Karten:** Städte, Oberwelt und Unterwasserwelt füllen jeden Bildschirm und passen sich beim Drehen an. Das Lauftempo ist auf allen Geräten gleich, und an Wänden gleitet die Figur entlang.
- **Menü:** Alle Reiter sind beschriftet. Neu ist der Reiter **Optionen** mit Schriftgröße, Steuerkreuz, Kampftempo, Ton und Musikbox.
- **Behoben:** Aquariummon in der 3D-Unterwasserwelt konnten als schwarze Kästen erscheinen.

**So findest du es:** Menü → ⚙️ Optionen. Dort stehen auch alle Tasten und der Datenschutzhinweis.

## v61 · 2026-12-30 · Fundament für 2.0

**Version 0.61.** Dieses Update räumt vor allem hinter den Kulissen auf und bereitet die großen Neuerungen bei Steuerung und Grafik vor. Ab jetzt zeigt das Spiel die Version als 0.61 an.

- Das Aquariummon-Center heißt jetzt **Seestation** und trägt einen Anker.
- Im Hafen von Konstanz steht jetzt der **Karpfi-Brunnen**, eine eigene Erfindung. Bereits entdeckte Wahrzeichen bleiben entdeckt.
- Der Quelltext liegt in Modulen unter `src/`; `index.html` wird daraus gebaut.
- Automatische Tests prüfen Kampf, Angeln, Spielstand und Tagesfunktionen.
- Neuer **Datenschutzhinweis**.

**So findest du es:** Seestation und Karpfi-Brunnen stehen in Konstanz. Den Datenschutzhinweis findest du im Menü → 🏅, ganz unten.

## v60 · 2026-12-30 · Spielzeit-Uhr

Das Spiel zählt jetzt deine **Spielzeit** minutengenau, aber nur, solange es sichtbar ist. Nach jeder Stunde am Stück erinnert ein freundlicher **Pausen-Hinweis** daran, kurz durchzuatmen. Neuer Erfolg **„Seeveteran“** für 10 Stunden.

**So findest du es:** Menü → 🎒 → Reisebilanz, Zeile „⏱️ Spielzeit“.

## v59 · 2026-12-29 · Fang-Vorschau am Angelplatz

Am Angelplatz steht jetzt, welche Arten dort **gerade beißen**, einschließlich der aktuellen Wetter- und Tageszeit-Gäste. Jede Art ist markiert: ✓ gefangen, 👁 gesichtet oder ❓ unbekannt. Neuer Erfolg **„Revierkenner“** für alle wilden Arten einer Stadt.

**So findest du es:** In einer Stadt zum Angelplatz gehen. Die Vorschau steht unter dem Knopf „Angel auswerfen“.

## v58 · 2026-12-28 · Heimathafen

Du kannst jetzt eine Stadt mit gemeisterter Arena zu deinem **Heimathafen** machen. Die Fähre dorthin ist kostenlos, und du wirst bei der Ankunft begrüßt. Neuer Erfolg **„Heimathafen“**.

**So findest du es:** Menü → 🗺️ Atlas → bei einer gemeisterten Stadt auf 🏠 tippen.

## v57 · 2026-12-27 · Neues Aquariummon: Ringelli

**Ringelli** (Typ Reptil) ist eine flinke, harmlose Schwimmschlange mit olivgrünem Körper und gelbem Halbmond am Hinterkopf. Neue Attacken sind „Natternbiss“, „Schlängelstoß“ und „Totstellen“, das die Verteidigung stärkt. Vorbild ist die **Ringelnatter**, die sich bei Gefahr totstellt und am Bodenseeufer Frösche jagt. Ringelli entwickelt sich zu **Goldringel**.

**So findest du es:** Ringelli ist Wetter-Gast bei klarem Himmel (🌤️) und taucht dann in der Oberwelt auf. Im 📖 Seebuch steht der Fundort unter „🌤️ bei Klar“.

## v56 · 2026-12-27 · Silvester-Feuerwerk

Am Silvesterabend ab 18 Uhr und in der Neujahrsnacht bis 4 Uhr leuchtet **Feuerwerk** über der Oberwelt und den Städten. Vom 31. Dezember bis 2. Januar gibt es einmal ein **Neujahrsgeschenk** (50 Perlen + Profi-Köder). Neuer Erfolg **„Prosit Neujahr“**.

**So findest du es:** Zum Jahreswechsel einfach spielen. Das Geschenk kommt automatisch in Oberwelt oder Stadt, das Feuerwerk siehst du am Himmel.

## v55 · 2026-12-26 · Kampferfahrung

Jedes Aquariummon zählt jetzt die gewonnenen Kämpfe, an denen es beteiligt war. Ab 10, 25 und 50 Siegen trägt es ein Veteranen-Abzeichen (🥉/🥈/🥇), das auch nach der Entwicklung erhalten bleibt. Neuer Erfolg **„Kampferprobt“** für ein Aquariummon mit 25 Siegen.

**So findest du es:** Menü → TEAM: Neben der Stufe steht ⚔️ mit der Zahl der Siege bzw. das Abzeichen. In der Box ebenso.

## v54 · 2026-12-25 · Fehlerfrei-Serie beim Angeln

Wer beim Angeln ohne einen einzigen Fehlgriff einholt, baut eine **Fehlerfrei-Serie** auf. Jeder fehlerfreie Fang bringt 3 Perlen je Serienstufe, höchstens 15. Ein Fehlgriff oder ein entkommener Fisch beendet die Serie. Neuer Erfolg **„Ruhige Hand“** für eine Serie von 5.

**So findest du es:** Am Angelplatz einer Stadt. Serie, Rekord und der nächste Bonus stehen unter dem Angel-Knopf.

## v53 · 2026-12-24 · Picknickkorb

Neues Item **Picknickkorb** (🧺, 120 Perlen): Er heilt jedes kampfbereite Aquariummon im Team um 30 KP. Das geht im Menü genauso wie mitten im Kampf. Neuer Erfolg **„Picknickfreund“** für 5 benutzte Körbe.

**So findest du es:** Im Aquariummon-Center kaufen, dann im Menü → 🎒 oder im Kampf unter Items „Benutzen“.

## v52 · 2026-12-23 · Ehrentitel

Jeder freigeschaltete Erfolg kann jetzt als **Ehrentitel** getragen werden, zum Beispiel „Sparfuchs“ oder „Muschelsammler“. Der Titel erscheint neben deinem Namen im Menü und in der Team-Leiste. Neuer Erfolg **„Titelträger“**.

**So findest du es:** Menü → 🏅 → bei einem freigeschalteten Erfolg „🏷️ Als Titel tragen“.

## v51 · 2026-12-22 · Tagesplan

Ein neuer **Tagesplan** zeigt auf einen Blick, was heute noch zu tun ist: Tagesgeschenk, Seequiz, Steine flitschen, Muschelsuche und Glücksrad, dazu Extras wie Tagesauftrag, Adventstürchen, Lichterbaum oder ein wartender Arena-Revanche-Bonus. Sind alle fünf Pflichtpunkte erledigt, gibt es 25 Perlen Bonus. Neuer Erfolg **„Fleißiges Tagwerk“** für 5 abgeschlossene Tage.

**So findest du es:** Menü → 🎒 → ganz oben „✅ Tagesplan“.

## v50 · 2026-12-21 · Arena-Revanche

Bereits besiegte Arenen lohnen sich wieder: Der erste **Revanche-Sieg** pro Arena und Tag bringt zusätzlich 40 Perlen Bonus. Der Atlas zählt jetzt deine Siege je Arena und zeigt, wo heute noch ein Bonus wartet. Neuer Erfolg **„Arena-Stammgast“** für 5 Revanche-Siege.

**So findest du es:** Eine besiegte Stadt-Arena erneut herausfordern. Siege und offene Boni stehen unter Menü → 🗺️ Atlas.

## v49 · 2026-12-20 · Neues Aquariummon: Säglino

**Säglino** (Typ Luft) ist eine flinke Tauchente mit dunkelgrünem Kopf und rotem, gezähntem Sägeschnabel. Damit hält sie glitschige Fische fest; zu ihren Attacken gehören das neue „Sägeschnabel“ und „Gefiederpflege“. Vorbild ist der **Gänsesäger**, dessen Schnabelrand feine Hornzähnchen trägt und der sogar in Baumhöhlen brütet. Säglino entwickelt sich zu **Frostsäger**.

**So findest du es:** Säglino ist Tageszeit-Gast bei Tag (☀️) und taucht dann in der Oberwelt auf, in Vollmondnächten ebenfalls. Im 📖 Seebuch steht der Fundort unter „☀️ bei Tag“.

## v48 · 2026-12-20 · Muschelsuche am Ufer

Neues Tages-Minispiel: Jeden Tag liegen am Ufer 9 Sandhügel, und 3 davon darfst du umgraben. Darin stecken Muscheln (+5 Perlen), eine Seeperle (+20 Perlen), ein Heiltrank oder nur Kiesel. Neuer Erfolg **„Muschelsammler“** für 25 Funde.

**So findest du es:** Menü → 🎒 → „🐚 Muschelsuche am Ufer“ (unter „Steine flitschen“).

## v47 · 2026-12-19 · Perlen-Sparbuch

Im Aquariummon-Center gibt es jetzt ein **Perlen-Sparbuch**. Eingezahlte Perlen wachsen jeden Tag um 2 % Zinsen, höchstens 20 Perlen pro Tag und bis zu 7 Tage rückwirkend. Neuer Erfolg **„Sparfuchs“** für 500 angesparte Perlen.

**So findest du es:** In einer Stadt ins Aquariummon-Center gehen. Das Sparbuch steht unter dem Glücksrad.

## v46 · 2026-12-18 · Wunschfang-Merkliste

Im Seebuch kannst du jetzt bis zu 5 noch nicht gefangene Arten mit 📌 auf eine **Merkliste** setzen. Taucht eine davon in freier Wildbahn auf, meldet das Spiel deinen Wunschfang; beim Fang wird sie automatisch abgehakt. Neuer Erfolg **„Wunscherfüller“** für 3 erfüllte Wünsche.

**So findest du es:** Menü → 📖 SEEBUCH → fehlende Art antippen → „📌 Auf die Merkliste“. Der Filter „📌 Merkliste“ zeigt alle vorgemerkten Arten.

## v45 · 2026-12-17 · Abenteuer-Tagebuch

Ein neues **Abenteuer-Tagebuch** hält deine Erlebnisse mit Datum fest: neue Seebuch-Einträge, Entwicklungen, Arena-Siege, Erfolge und schillernde Fänge. Es behält die letzten 40 Einträge. Neuer Erfolg **„Chronist“** für 20 Einträge.

**So findest du es:** Menü öffnen → Reiter **📔**.

## v44 · 2026-12-16 · Glücksrad

Im Aquariummon-Center steht jetzt ein **Glücksrad**, an dem man einmal am Tag gratis drehen darf. Auf den 8 Feldern warten 10 bis 50 Perlen, Heiltrank, Supertrank, Köderdose oder Profi-Köder. Neuer Erfolg **„Glücksritter“** für 7 Drehungen.

**So findest du es:** In einer Stadt ins Aquariummon-Center gehen. Das Glücksrad steht unter dem Angebot des Tages.

## v43 · 2026-12-15 · Musikbox

Im Menü gibt es jetzt eine **Musikbox**: Dort lassen sich alle Melodien des Spiels anhören, von der Titelmelodie bis zur Winterstadt. Einige Stücke werden erst im Spielverlauf freigeschaltet. Beim Schließen des Menüs läuft wieder die passende Musik. Neuer Erfolg **„Musikfreund“** für 5 verschiedene Stücke.

**So findest du es:** Menü → unten der Knopf 🎶 neben 🎵 (Musik muss an sein).

## v42 · 2026-12-14 · Training

Aquariummon im Team, die noch nicht Lv3 erreicht haben, lassen sich jetzt **trainieren**. Jedes Training kostet 💰30 und bringt +40 EP, bis zu 3-mal am Tag. So kommt man auch ohne Kämpfe der nächsten Entwicklung näher. Neuer Erfolg **„Trainingsfleiß“** für 10 Trainings.

**So findest du es:** Menü → TEAM-Tab → Knopf „🏋️ 💰30“ neben dem Aquariummon.

## v41 · 2026-12-13 · Neues Aquariummon: Biberto

**Biberto** (Typ Boden) ist ein fleißiger Dammbauer mit leuchtend orangen Nagezähnen und einem breiten, schuppigen Kellenschwanz. Es kämpft mit den neuen Attacken **Nagezahn** und **Dammbau** (erhöht die Abwehr). Vorbild ist der **Biber**: Er ist das größte Nagetier Europas und baut Wohnburgen, deren Eingang unter Wasser liegt. Im Rheindelta am Bodensee ist er wieder heimisch. Ab Lv3 entwickelt sich Biberto zu **Dammfürst**.

**So findest du es:** Beim Angeln in Bregenz. Den Steckbrief findest du im 📖 Seebuch.

## v40 · 2026-12-13 · Fähre

Mit der **Fähre** geht es für 💰20 direkt in jede Stadt, deren Arena du schon gemeistert hast. Du landest gleich in der Stadt, und beim Verlassen stehst du vor ihrem Tor in der Oberwelt. Neuer Erfolg **„Fährgast“** für 3 Fahrten.

**So findest du es:** Menü → 🗺️ Atlas → Knopf „⛴️ Fähre“ neben dem Stadtnamen. Er erscheint, sobald der Arena-Boss der Stadt besiegt ist.

## v39 · 2026-12-12 · Kampftempo

Kämpfe lassen sich jetzt beschleunigen: Der Knopf **⏩ 2×** halbiert alle Wartezeiten zwischen den Zügen und verkürzt die Animationen. Die Einstellung wird mit dem Spielstand gespeichert und gilt für alle weiteren Kämpfe.

**So findest du es:** Im Kampf oben links auf „▶ 1×“ tippen, dann steht dort „⏩ 2×“.

## v38 · 2026-12-11 · Erfolgs-Fortschritt

Noch gesperrte Erfolge zeigen jetzt einen **Fortschrittsbalken** mit Zähler, zum Beispiel 3/5 Flaschenposten oder 412/1000 Perlen. Oben im 🏅-Tab weist **„🎯 Fast geschafft“** auf den Erfolg hin, der am nächsten am Ziel ist.

**So findest du es:** Menü → 🏅 Erfolge.

## v37 · 2026-12-10 · Lichterglanz

Vom 1. Dezember bis 6. Januar blinken bunte Lichterketten an den Stadtlaternen. Außerdem steht in jeder Stadt ein geschmückter **Lichterbaum**. Wer sich daneben stellt, findet einmal am Tag ein Geschenk (💰15). Neuer Erfolg **„Lichterwanderer“** für Geschenke in 5 verschiedenen Städten.

**So findest du es:** In einer Stadt zum Lichterbaum mit ⭐ und 🎁 in der Nähe der Stadtmitte laufen.

## v36 · 2026-12-09 · Steine flitschen

Neues Minispiel am Ufer: Ein Stein pendelt über die Leiste, und je näher an der grünen Mitte du wirfst, desto öfter springt er übers Wasser (bis zu 12-mal). Die ersten 3 Würfe am Tag bringen 💰3 pro Sprung, der beste Wurf wird gespeichert. Neuer Erfolg **„Flitschkönig“** für 10 Sprünge.

**So findest du es:** Menü → 🎒-Tab → Karte „🪨 Steine flitschen“.

## v35 · 2026-12-08 · Partner-Aquariummon

Ein Aquariummon lässt sich jetzt per ❤️ als **Partner** wählen. Es erhält aus Kämpfen 20 % mehr EP und trägt das Herz auch in der Kampfanzeige. Es gibt immer nur einen Partner, und nach einer Entwicklung bleibt er Partner. Neuer Erfolg **„Herzensband“**.

**So findest du es:** Menü → TEAM-Tab → 🤍 neben dem Namen antippen (erneut tippen zum Abwählen).

## v34 · 2026-12-07 · Flaschenpost

Beim Angeln treibt manchmal eine **Flaschenpost** an, etwa bei jedem 7. Fang. Sie bringt 💰25 und enthält eine von 12 Notizen mit echtem Wissen über den Bodensee. Gefundene Notizen werden gesammelt. Neuer Erfolg **„Strandgutsammler“** für 5 Flaschenposten.

**So findest du es:** Einfach angeln. Die gesammelten Notizen stehen im Menü → 🎒-Tab unter dem Seequiz.

## v33 · 2026-12-06 · Neues Aquariummon: Quappo

**Quappo** (Typ Tiefsee) ist ein marmoriert braunes Aquariummon. Es lauert nachts am Grund und tastet mit seinem einzelnen Kinnbartel nach Beute. Es kämpft mit den neuen Attacken **Kältestoß** und **Winterlaich** (erhöht den Angriff). Vorbild ist die **Trüsche**: Sie ist der einzige Dorschverwandte im Süßwasser und laicht mitten im Winter in fast eiskaltem Wasser. Ab Lv3 entwickelt sich Quappo zu **Rutterich**.

**So findest du es:** Beim Angeln in Überlingen. Den Steckbrief findest du im 📖 Seebuch.

## v32 · 2026-12-06 · Box sortieren

Die Box lässt sich jetzt per Knopfdruck ordnen: nach **Level** (höchstes zuerst), alphabetisch nach **Name** (Spitznamen zählen mit), in **Seebuch-Reihenfolge** oder mit **Schillernden zuerst**. Die neue Reihenfolge wird mit dem Spielstand gespeichert.

**So findest du es:** Menü → TEAM-Tab → unter „BOX“ die Knöpfe „Sortieren: Lv ↓ · A–Z · 📖 Nr. · ✨ zuerst“ (ab zwei Aquariummon in der Box).

## v31 · 2026-12-05 · Mondphasen

Der Mond am Himmel folgt jetzt dem echten Mondkalender. Der 🗺️-Atlas zeigt die aktuelle Phase und die Tage bis zum nächsten Vollmond, nachts steht sie auch in der Tageszeit-Anzeige. In **Vollmondnächten** (Dämmerung und Nacht) sind alle Tageszeit-Gäste gleichzeitig unterwegs: in der Oberwelt und beim Angeln. Neuer Erfolg **„Mondscheinfänger“** für einen Fang bei Vollmond.

**So findest du es:** Menü → 🗺️ Atlas (Zeile mit dem Mond) und abends die Anzeige oben links.

## v30 · 2026-12-04 · Seequiz

Prof. Seestern stellt jeden Tag eine neue **Quizfrage** zu Aquariummon-Typen, Wahrzeichen der Städte oder Seebuch-Steckbriefen. Es gibt drei Antworten zur Auswahl und einen Versuch pro Tag. Eine richtige Antwort bringt 💰40 Perlen. Neuer Erfolg **„Seekundig“** für 5 richtige Antworten.

**So findest du es:** Menü → 🎒-Tab, unter dem Tagesauftrag.

## v29 · 2026-12-03 · Spitznamen

Eigene Aquariummon können jetzt einen **Spitznamen** (bis 12 Zeichen) bekommen. Er erscheint im Team, in der Box und im Kampf, und die Art steht klein dahinter. Bei der Entwicklung bleibt der Spitzname erhalten. Ein leeres Feld stellt den Artnamen wieder her. Neuer Erfolg **„Taufpate“** für den ersten Spitznamen.

**So findest du es:** Menü → TEAM-Tab → ✏️ neben dem Namen, eingeben und mit ✓ oder Enter speichern.

## v28 · 2026-12-02 · Winterklänge

Vom 1. Dezember bis 6. Januar spielen Oberwelt und Städte eigene winterliche Chiptune-Melodien mit leisen Glöckchen statt der üblichen Musik. Beim Öffnen eines Türchens im Adventskalender klingelt es jetzt. Danach kehrt die gewohnte Musik zurück.

**So findest du es:** Mit eingeschalteter Musik (🎵 AN) in der Oberwelt oder einer Stadt unterwegs sein.

## v27 · 2026-12-01 · Schneefall

Im Winter (Dezember bis Februar) fällt in einem Teil der Niederschlagsphasen **Schnee** statt Regen: Flocken rieseln über Oberwelt und Städte, die Wetteranzeige und der Wetterbericht im 🗺️-Atlas zeigen ❄️. Beim Angeln im Schnee sind die Fänge 10 % größer – gute Zeit für neue Angelrekorde.

**So findest du es:** Oberwelt (Wetteranzeige oben links) und Menü → 🗺️ Atlas → Wetterbericht.

## v26 · 2026-11-30 · Adventskalender

Vom 1. bis 24. Dezember öffnet sich im 🎒-Tab jeden Tag ein Türchen mit Perlen oder Items – am Nikolaustag (🎅) und an Heiligabend (⭐) mit Extra-Geschenk. Verpasste Türchen lassen sich bis Silvester nachholen; schon jetzt zählt der Kalender die Tage bis zum 1. Dezember herunter. Neuer Erfolg **„Türchenöffner“** für 12 geöffnete Türchen.

**So findest du es:** Menü → 🎒-Tab, ganz oben.

## v25 · 2026-11-29 · Neues Aquariummon: Eisvogi

**Eisvogi** (Typ Luft) ist ein flinker Stoßtaucher mit türkisblauem Rücken und orangem Bauch. Es lauert auf einem Ast über dem Wasser und schlägt mit den neuen Attacken **Stoßtauchen** und **Schillergefieder** (erhöht die Initiative) zu. Vorbild ist der **Eisvogel**, der an klaren Bächen rund um den Bodensee jagt und seine Brutröhren in steile Uferwände gräbt. Ab Lv3 entwickelt sich Eisvogi zu **Azurschwinge**.

**So findest du es:** Beim Angeln in Ravensburg (an der Schussen); Steckbrief im 📖 Seebuch.

## v24 · 2026-11-29 · Reisebilanz

Im 🎒-Tab fasst die neue Karte **📊 Reisebilanz** die eigene Reise zusammen: Spieltage, Fänge, Arten im Seebuch, Schillernde, Angelrekorde, Wahrzeichen, Truhen, Köder, Erfolge, Tagesaufträge und Schnäppchen. Spieltage werden ab dieser Version mit dem Tagesgeschenk gezählt. Neuer Erfolg **„Seebär“** für 7 Spieltage.

**So findest du es:** Menü → 🎒-Tab, unter dem Tagesauftrag.

## v23 · 2026-11-28 · Wochenend-Glück

Samstags und sonntags sind schillernde Aquariummon doppelt so häufig (1/8 statt 1/16) – in der Oberwelt, beim Angeln und unter Wasser. Am Wochenende weist eine Meldung beim Tagesgeschenk darauf hin, außerdem stehen Hinweise im 🗺️-Atlas (unter der Woche: wann es wieder so weit ist) und im 📖 Seebuch. Neuer Erfolg **„Sonntagskind“** für einen schillernden Fang am Wochenende.

**So findest du es:** Am Wochenende einfach fangen gehen; Hinweis im Menü → 🗺️ Atlas.

## v22 · 2026-11-27 · Lautstärke

Neben 🎵 und 🔊 gibt es im Menü jetzt einen Lautstärke-Knopf: Er schaltet die Gesamtlautstärke von Musik und Effekten in vier Stufen (25 / 50 / 75 / 100 %). Die Einstellung wird mit dem Spielstand gespeichert; 100 % entspricht dem bisherigen Pegel.

**So findest du es:** Menü → unten der Knopf 🔉 mit Prozentangabe.

## v21 · 2026-11-26 · Erfolgs-Belohnungen

Erfolge lohnen sich jetzt: Für jeden freigeschalteten Erfolg gibt es im 🏅-Tab **50 Perlen** zum Abholen – einzeln per Knopf oder gesammelt mit „Alle abholen“. Ein 🔴 am 🏅-Knopf zeigt, dass noch Belohnungen warten. Auch Erfolge aus älteren Spielständen können nachträglich abgeholt werden.

**So findest du es:** Menü → 🏅 Erfolge.

## v20 · 2026-11-25 · Seebuch-Filter

Das 📖 Seebuch hat jetzt Filter: **Alle**, **Gefangen**, **Fehlt** und **⏳ Jetzt unterwegs** (mit Anzahl). „Jetzt unterwegs“ zeigt die Wetter- und Tageszeit-Gäste, die gerade auftauchen – sie tragen auch in der normalen Liste das Abzeichen „⏳ jetzt unterwegs“. So sieht man sofort, welche fehlenden Arten man gerade fangen kann.

**So findest du es:** Menü → 📖 SEEBUCH → Filterknöpfe über der Liste.

## v19 · 2026-11-24 · Angebot des Tages

Im Aquariummon-Center ist jeden Tag ein anderer Artikel 40 % günstiger, bis zu 3 Stück pro Tag zum Angebotspreis. Beim Tagesgeschenk verrät eine Meldung, was heute im Angebot ist. Neuer Erfolg **„Schnäppchenjäger“** für 10 gekaufte Angebote.

**So findest du es:** In einer Stadt ins ✚ Aquariummon-Center gehen – das Angebot steht oben und ist mit 🏷️ markiert.

## v18 · 2026-11-23 · Angelrekorde

Jeder geangelte Fang bekommt jetzt eine Größe in Zentimetern. Wer fehlerfrei zieht (kein Fehlversuch), bekommt einen Größenbonus. Für jede Art wird der Rekord gespeichert: Das Fangergebnis zeigt ihn an und feiert jeden neuen Rekord, im 📖 Seebuch-Steckbrief steht der „Angelrekord“. Neuer Erfolg **„Rekordangler“** für Rekorde bei 6 verschiedenen Arten.

**So findest du es:** In einer Stadt angeln gehen; danach Menü → 📖 SEEBUCH → Eintrag antippen.

## v17 · 2026-11-18 · Seebuch & ohne fremde Server

Der Aquariumdex heißt jetzt **Seebuch** (📖 SEEBUCH im Menü, Erfolg „Seebuch-Meister“, Seebuch-Belohnungen). Das Zeppelin-Museum in Friedrichshafen heißt jetzt **Luftschiff-Museum**. Schrift, React und three.js liegen jetzt direkt im Spiel (`vendor/`): Beim Spielen werden keine Verbindungen mehr zu Google Fonts oder anderen fremden Servern aufgebaut. Bestehende Spielstände bleiben gültig.

**So findest du es:** Menü → 📖 SEEBUCH.

## v16 · 2026-11-18 · Fangbuch

Jeder Fang wird gezählt. Im 📖 DEX-Steckbrief steht „Gefangen: N×“ je Art, im DEX-Kopf die Gesamtzahl aller Fänge. Neuer Erfolg **„Serienfänger“** für 25 Fänge insgesamt.

**So findest du es:** Menü → 📖 DEX → Eintrag antippen.

## v15 · 2026-11-17 · Wahrzeichen-Wissen

Wer ein Wahrzeichen entdeckt, erfährt dazu einen Wissenshappen. Im 🗺️-Atlas steht der Steckbrief jedes entdeckten Wahrzeichens unter der jeweiligen Stadt.

**So findest du es:** In einer Stadt nah an ein Wahrzeichen laufen (z. B. Münster in Konstanz); danach Menü → 🗺️ Atlas.

## v14 · 2026-11-16 · Schillernde Aquariummon

Jedes wilde Aquariummon (Oberwelt, Angeln, Unterwasser) ist mit 1/16 Chance schillernd (✨, andere Farbe). Gefangene Schillernde behalten ihren Glanz im Team und in der Box, auch nach der Entwicklung. Zähler im 📖 DEX, neuer Erfolg **„Glückspilz“**.

**So findest du es:** Einfach fangen gehen – Schillernde erkennt man am ✨.

## v13 · 2026-11-15 · Tagesauftrag

Prof. Seestern gibt jeden Tag ein Ziel-Aquariummon vor. Wer es fängt (Kampf, Angeln, Unterwasser), bekommt 80 Perlen + 1 Profi-Köder. Neuer Erfolg **„Auftragsprofi“** für 5 erledigte Aufträge.

**So findest du es:** Menü → 🎒-Tab (Auftragskarte); Hinweis auch beim Tagesgeschenk.

## v12 · 2026-11-14 · Dex-Belohnungen

Meilensteine im Aquariumdex: Bei 4, 8, 12 und allen 16 gefangenen Arten gibt es automatisch Perlen und Items (Heiltränke, Supertrank, Beleber, Profi-Köder).

**So findest du es:** Menü → 📖 DEX zeigt die nächste Belohnung.

## v11 · 2026-11-13 · Tageszeit-Gäste

Je nach Tageszeit tauchen besondere Aquariummon auf: Morgenrot – Haubi, Abendrot – Läufi, Dämmerung – Zanderan, Nacht – Welsio. Sie erscheinen in der Oberwelt und beißen beim Angeln. Neuer Erfolg **„Zeitreisender“** für alle 4.

**So findest du es:** Zur passenden Uhrzeit spielen; Übersicht im 🗺️ Atlas und in den Dex-Fundorten.

## v10 · 2026-11-12 · Wetterbericht

Im 🗺️-Atlas zeigt eine Vorhersage das Wetter der nächsten 9 Stunden (3-Stunden-Blöcke). Neuer Erfolg **„Wetterfrosch“** für alle 6 Wetter-Gäste.

**So findest du es:** Menü → 🗺️ Atlas.

## v9 · 2026-11-11 · Dex-Steckbriefe

Im 📖 DEX einen Eintrag antippen: Steckbrief, Fundorte (Städte, Wetter, Unterwasser) und Wetter-Hinweis. Gefangene Arten zeigen die ganze Geschichte, nur gesichtete nur die Fundorte.

**So findest du es:** Menü → 📖 DEX → Eintrag antippen.

## v8 · 2026-11-10 · Tagesgeschenk mit Serie

Beim ersten Spielen pro Tag gibt es Perlen (steigend bis 7 Tage in Folge), alle 3 Tage einen Heiltrank, am 7. Tag einen Beleber. Neuer Erfolg **„Stammgast“**.

**So findest du es:** Erscheint automatisch beim ersten Start am Tag; Serie im 🎒-Tab.

## v7 · 2026-11-09 · Wetter-Gäste

Je nach Wetter tauchen besondere Aquariummon auf (Regen: Wurmli/Schnecki, Nebel: Krebsor/Aalwyn, Wolken: Möwix, Klar: Libella). Bei Regen und Nebel beißen sie auch beim Angeln, Regen vergrößert zusätzlich die Fangzone.

**So findest du es:** Oberwelt und Angeln; wer gerade unterwegs ist, steht im 🗺️ Atlas.

## v6 · 2026-11-08 · Wahrzeichen entdecken

Wer in den Städten nah an ein Wahrzeichen (Münster, Imperia, Leuchtturm, Mehlsack …) herangeht, entdeckt es: +25 Perlen, ✓ am Namensschild und im Atlas. Neuer Erfolg **„Weltenbummler“** für alle 10.

**So findest du es:** In den Städten zu den beschrifteten Gebäuden laufen.

## v5 · 2026-11-07 · Bodensee-Atlas

Neuer 🗺️-Tab im Menü: alle Orte mit Wahrzeichen, Boss-/Köder-Status und den dort lebenden Aquariummon (gesehen/gefangen).

**So findest du es:** Menü → 🗺️ Atlas.

## v4 · 2026-11-06 · Wettereffekt

Oberwelt und Städte zeigen wechselnde Bodensee-Wetterlagen (Klar, Wolken, Regen, Nebel), die sich alle 3 Stunden ändern. Anzeige unter der Tageszeit.

**So findest du es:** Oben links in der Oberwelt.

## v3 · 2026-11-05 · Tageszeit-Effekt

Oberwelt und Städte färben sich je nach Uhrzeit (Morgenrot, Tag, Abendrot, Dämmerung, Nacht), mit Anzeige oben links.

**So findest du es:** Oben links in der Oberwelt.

## v2 · 2026-11-04 · Erfolge

Erfolge-Tab (🏅) im Menü mit 14 Achievements und Freischalt-Hinweis; Versionsanzeige auf dem Titelbild.

**So findest du es:** Menü → 🏅 Erfolge.

## v1 · 2026-11-03 · Ausgangsversion

Grundspiel als Claude-Artefakt: Bodensee-Karte von Konstanz bis Bregenz, Ravensburg, Unterwasserwelt mit Tauchplatz, legendärer Walox, Rivale Yuri, Arena-Bosse mit Ködern, Angeln, Entwicklungen, Shop, Chiptune-Musik.

*Die Dateien von v1–v15 wurden damals nur als Artefakt veröffentlicht und sind hier noch nicht archiviert. Wer die täglich verschickten Dateien `aquariummon_vN_JJJJ-MM-TT.html` noch hat, kann sie unter `versions/vN/index.html` nachtragen (siehe README).*

## v0 · 2026-07-24 · Prototyp (Sommer)

Erste Fassung, im Juni/Juli 2026 von Hand hochgeladen (Uploads vom 28.06. bis 24.07.). Liegt spielbar unter `versions/v0/`.
