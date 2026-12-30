
/* ═══════════════════════════════════════════════════ SPIELSTAND ÜBERTRAGEN ═══
   Ein Spielstand als Textcode: AQM1.<Prüfsumme>.<Inhalt>. Derselbe Code steht in der Datei. */
const saveSum = s => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
};
function encodeSave(save) {
  let bin = "";
  new TextEncoder().encode(JSON.stringify(save)).forEach(b => { bin += String.fromCharCode(b); });
  const body = btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return "AQM1." + saveSum(body) + "." + body;
}
/* Liefert { save } oder { error }. Fremde Eingaben werden geprüft, bevor sie ins Spiel kommen. */
function decodeSave(text) {
  const m = /AQM1\.([0-9a-z]+)\.([\w-]+)/.exec(String(text || "").replace(/\s+/g, ""));
  if (!m) return { error: "Das ist kein AquariumMon-Spielstand." };
  if (saveSum(m[2]) !== m[1]) return { error: "Der Spielstand ist unvollständig. Bitte den ganzen Code kopieren oder die Datei verwenden." };
  try {
    const bin = atob(m[2].replace(/-/g, "+").replace(/_/g, "/"));
    const save = cleanSave(JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)))));
    return save ? { save } : { error: "In diesem Spielstand fehlen wichtige Daten." };
  } catch (e) {
    return { error: "Der Spielstand ist beschädigt." };
  }
}
const kindOf = v => Array.isArray(v) ? "array" : v === null ? "null" : typeof v;
function cleanMon(m) {
  const base = m && typeof m === "object" && Object.hasOwn(MONS, m.key) && MONS[m.key];
  if (!base) return null;
  const num = (v, lo, hi, def) => Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : def;
  const level = Math.round(num(m.level, 1, MAXLV, 1));
  const fresh = mkMon(m.key, level);
  const maxHp = num(m.maxHp, 1, 9999, fresh.maxHp);
  const moves = (Array.isArray(m.moves) ? m.moves : []).filter(x => Object.hasOwn(MOVES, x)).slice(0, 4);
  return { ...m, name: fresh.name, type: fresh.type, color: fresh.color, level, xp: num(m.xp, 0, 1e6, 0), maxHp, hp: num(m.hp, 0, maxHp, maxHp),
    atk: num(m.atk, 1, 9999, fresh.atk), def: num(m.def, 1, 9999, fresh.def), spd: num(m.spd, 1, 9999, fresh.spd),
    moves: moves.length ? moves : fresh.moves, wins: num(m.wins, 0, 1e6, 0), nick: typeof m.nick === "string" ? m.nick.slice(0, NICK_MAX) : "" };
}
function cleanSave(s) {
  if (kindOf(s) !== "object" || typeof s.name !== "string" || !s.name.trim() || !Array.isArray(s.team)) return null;
  const team = s.team.map(cleanMon).filter(Boolean).slice(0, 3);
  if (!team.length) return null;
  const out = { ...s, name: s.name.trim().slice(0, 12), gender: s.gender === "f" ? "f" : "m", team, box: (Array.isArray(s.box) ? s.box : []).map(cleanMon).filter(Boolean).slice(0, BOX_MAX) };
  // Jedes bekannte Feld muss den Typ seines Standardwerts haben, sonst gilt der Standardwert
  const kinds = { ...migrateSave({}), caught: [], beaten: [], jukebox: [], rods: 0, trainTotal: 0, volume: 1, battleFast: false, owX: 0, owY: 0, owFacing: "" };
  Object.keys(kinds).forEach(k => {
    if (k in out && (kindOf(out[k]) !== kindOf(kinds[k]) || typeof out[k] === "number" && !Number.isFinite(out[k]))) delete out[k];
  });
  // Listen und Tabellen dürfen nur einfache Werte enthalten, das Tagebuch nur Texteinträge
  const simple = v => typeof v === "string" || Number.isFinite(v);
  Object.keys(kinds).forEach(k => {
    if (k === "team" || k === "box" || k === "journal") return;
    if (kindOf(out[k]) === "array") out[k] = out[k].filter(simple);
    else if (kindOf(out[k]) === "object") out[k] = Object.fromEntries(Object.entries(out[k]).filter(e => simple(e[1])));
  });
  if (out.items) out.items = Object.fromEntries(Object.entries(out.items).filter(e => e[1] > 0));
  if (out.journal) out.journal = out.journal.filter(e => e && ["d", "ico", "t"].every(x => typeof e[x] === "string")).slice(0, JOURNAL_MAX);
  if (!out.caught) out.caught = [];
  if (!out.beaten) out.beaten = [];
  if (out.rods === undefined) out.rods = 5;
  if ("volume" in out) out.volume = Math.max(0, Math.min(1, out.volume));
  // Startpunkt außerhalb der Karte oder in einer Wand: am normalen Startpunkt beginnen
  const tile = (THE_MAP[Math.floor(out.owY / TS)] || [])[Math.floor(out.owX / TS)];
  if (tile === undefined || [T_TREE, T_WATER, T_HOUSE].includes(tile)) {
    delete out.owX;
    delete out.owY;
  }
  return out;
}
const saveInfo = s => s.name + " · " + s.team.map(m => (m.nick || m.name) + " Lv" + (m.level || 1)).join(", ") + " · " + dexCount(s) + "/" + BASE_KEYS.length + " Arten · Spielzeit " + fmtPlay(s.playMinutes || 0);

/* Sicherheitskopie des Spielstands, der gerade überschrieben wird */
const BACKUP_KEY = "aquamon_save" + "_backup";
function backupSave(save) {
  try {
    const old = save ? JSON.stringify(save) : localStorage.getItem("aquamon_save");
    if (old) localStorage.setItem(BACKUP_KEY, old);
  } catch (e) {}
}
function readBackup() {
  try {
    return cleanSave(JSON.parse(localStorage.getItem(BACKUP_KEY) || "null"));
  } catch (e) {
    return null;
  }
}
