
/* ═══════════════════════════════════════════════════ APP UND SPIELSTAND (Oberfläche) ═══ */
const optBtn = (on = false) => ({ ...TXT(14), fontWeight: 600, minHeight: 42, padding: "6px 14px", borderRadius: 6, background: on ? "#0b3560" : "#041220", border: "1px solid " + (on ? "#38bdf8" : "#24425f"), color: on ? "#e0f2fe" : "#a3b8cc" });

function InstallInfo() {
  useApp();
  const E = React.createElement;
  if (!APP.possible()) return null;
  const inst = APP.installed();
  return E("div", { style: { ...TXT(13), color: "#a3b8cc", padding: "10px 0" } },
    inst ? "✓ AquariumMon läuft als App." : APP.prompt ? E("button", { onClick: () => { AUDIO.sfx("click"); APP.install(); }, style: optBtn(true) }, "📲 Als App installieren") :
      APP.ios() ? "Als App installieren: In Safari auf Teilen tippen, dann „Zum Home-Bildschirm“. Die App startet mit einem eigenen Spielstand. Sichere deinen vorher unten und öffne ihn in der App." :
        "Als App installieren: Im Browser-Menü „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen.",
    E("div", { style: { marginTop: 6 } }, APP.offline ? "✓ Spielt auch ohne Internet." : APP.failed ? "Ohne Internet spielen geht in diesem Browser nicht." : "Wird für das Spielen ohne Internet vorbereitet …"));
}

/* save: aktueller Spielstand (fehlt auf dem Titelbildschirm, wenn es keinen gibt) */
function TransferPanel({ save, onImport }) {
  const E = React.createElement;
  const [note, setNote] = useState(null); // { ok, txt }
  const [code, setCode] = useState("");
  const [open, setOpen] = useState(false);
  const [found, setFound] = useState(null);
  const [backup] = useState(readBackup);
  const fileRef = useRef(null);
  const codeRef = useRef(null);
  const say = (ok, txt) => setNote({ ok, txt });
  const check = txt => {
    const r = decodeSave(txt);
    if (r.error) return say(false, r.error);
    setNote(null);
    setFound(r.save);
  };
  const file = () => new File([encodeSave(save)], "aquariummon-" + todayStr() + ".txt", { type: "text/plain" });
  const saveFile = async () => {
    AUDIO.sfx("click");
    const f = file();
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [f] })) {
      try {
        await navigator.share({ files: [f], title: "AquariumMon-Spielstand" });
        return say(true, "Spielstand weitergegeben.");
      } catch (e) {
        if (e.name === "AbortError") return;
      }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(f);
    a.download = f.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    say(true, "Datei gespeichert: " + f.name);
  };
  const copy = async () => {
    AUDIO.sfx("click");
    const c = encodeSave(save);
    try {
      await navigator.clipboard.writeText(c);
      say(true, "Code kopiert. Füge ihn auf dem anderen Gerät ein.");
    } catch (e) {
      // Kopieren nicht erlaubt: Code zum Markieren anzeigen
      setCode(c);
      setOpen(true);
      say(false, "Automatisches Kopieren ist hier nicht erlaubt. Der Code steht unten: alles markieren und kopieren.");
      setTimeout(() => codeRef.current && codeRef.current.select(), 50);
    }
  };
  const readFile = async e => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    if (f.size > 1e6) return say(false, "Diese Datei ist zu groß für einen Spielstand.");
    check(await f.text());
  };
  const line = { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 7 };
  const txt = { ...TXT(13), color: "#a3b8cc" };
  if (found) return E("div", { style: { padding: 12, margin: "10px 0", background: "#041624", border: "1px solid #38bdf8", borderRadius: 6 } },
    E("div", { style: { ...TXT(15), fontWeight: 600, color: "#e0f2fe" } }, "Diesen Spielstand laden?"),
    E("div", { style: { ...TXT(14), color: "#7dd3fc", margin: "6px 0" } }, saveInfo(found)),
    save && E("div", { style: txt }, "Ersetzt deinen jetzigen: ", saveInfo(save), ". Er wird als vorheriger Spielstand aufgehoben."),
    E("div", { style: line },
      E("button", { onClick: () => { AUDIO.sfx("catch"); onImport(found); }, style: optBtn(true) }, "✓ Laden"),
      E("button", { onClick: () => { AUDIO.sfx("back"); setFound(null); }, style: optBtn() }, "Abbrechen")));
  return E("div", { style: { padding: "10px 0", textAlign: "left" } },
    save && E("div", null,
      E("div", { style: { ...TXT(15), fontWeight: 600, color: "#e0f2fe" } }, "Sichern"),
      E("div", { style: txt }, "Als Datei oder als Code für ein anderes Gerät."),
      E("div", { style: line },
        E("button", { onClick: saveFile, style: optBtn() }, "📤 Datei sichern"),
        E("button", { onClick: copy, style: optBtn() }, "📋 Code kopieren"))),
    E("div", { style: { ...TXT(15), fontWeight: 600, color: "#e0f2fe", marginTop: save ? 14 : 0 } }, "Übernehmen"),
    E("div", { style: line },
      E("button", { onClick: () => { AUDIO.sfx("click"); fileRef.current.click(); }, style: optBtn() }, "📂 Datei öffnen"),
      E("button", { onClick: () => { AUDIO.sfx("click"); setNote(null); setOpen(!open); setCode(""); }, "aria-expanded": open, style: optBtn(open) }, "⌨️ Code einfügen"),
      backup && E("button", { onClick: () => { AUDIO.sfx("click"); setFound(backup); }, style: optBtn() }, "↩ Vorheriger Spielstand")),
    E("input", { ref: fileRef, type: "file", accept: ".txt,text/plain", onChange: readFile, tabIndex: -1, "aria-label": "Spielstand-Datei", style: { display: "none" } }),
    open && E("div", { style: { marginTop: 8 } },
      E("textarea", { ref: codeRef, value: code, onChange: e => setCode(e.target.value), rows: 4, placeholder: "AQM1.…", "aria-label": "Spielstand-Code", spellCheck: false, autoCapitalize: "off",
        style: { width: "100%", fontSize: 16, fontFamily: "monospace", background: "#020c18", color: "#e0f2fe", border: "1px solid #24425f", borderRadius: 6, padding: 8 } }),
      E("div", { style: line }, E("button", { onClick: () => { AUDIO.sfx("click"); check(code); }, disabled: !code.trim(), style: { ...optBtn(true), opacity: code.trim() ? 1 : .5 } }, "Code prüfen"))),
    note && E("div", { role: "status", style: { ...TXT(14), marginTop: 8, color: note.ok ? "#4ade80" : "#fca5a5" } }, note.txt));
}

/* Eigenes Fenster für den Titelbildschirm */
function TransferDialog({ onImport, onClose }) {
  const [save, setSave] = useState(undefined);
  useEffect(() => { loadSave().then(s => setSave(s ? cleanSave(s) : null)); }, []);
  useAutoFocus(save);
  return React.createElement("div", {
    "data-layer": "",
    "data-scroll": "",
    style: { position: "fixed", inset: 0, zIndex: 200, background: "rgba(2,12,24,.97)", overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center",
      padding: `${safe("top", 14)} ${safe("right", 14)} ${safe("bottom", 14)} ${safe("left", 14)}` }
  }, React.createElement("div", { style: { width: "100%", maxWidth: 600 } },
    React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 } },
      React.createElement("div", { style: { color: "#38bdf8", fontSize: F(13), lineHeight: 1.5 } }, "SPIELSTAND ÜBERTRAGEN"),
      React.createElement("button", { onClick: () => { AUDIO.sfx("back"); onClose(); }, "data-back": "", "aria-label": "Schließen", style: { ...G("#041624", "#38bdf8"), ...TXT(18), padding: "4px 10px", minWidth: 44 } }, "✕")),
    save !== undefined && React.createElement(TransferPanel, { save, onImport })));
}
