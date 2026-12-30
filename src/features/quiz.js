/* SEEQUIZ (v30): eine Frage pro Tag (aus dem Datum abgeleitet), ein Versuch */
const QUIZ_REWARD = 40;
function quizFor(dateStr) {
  let h = 5;
  const str = "quiz:" + String(dateStr || todayStr());
  for (let i = 0; i < str.length; i++) h = (h * 37 + str.charCodeAt(i)) >>> 0;
  const rnd = () => { h = (Math.imul(h ^ (h >>> 13), 1597334677) + 0x6d2b79f5) >>> 0; return h / 4294967296; };
  const pick = a => a[Math.floor(rnd() * a.length)];
  const mix = (right, pool) => {
    const opts = [right];
    const rest = pool.filter(x => x !== right);
    while (opts.length < 3 && rest.length) opts.push(rest.splice(Math.floor(rnd() * rest.length), 1)[0]);
    for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
    return { opts, ans: opts.indexOf(right) };
  };
  const kind = Math.floor(rnd() * 3);
  if (kind === 0) {
    const k = pick(BASE_KEYS), types = [...new Set(BASE_KEYS.map(x => MONS[x].type))];
    return { q: "Welchen Typ hat " + MONS[k].name + "?", ...mix(MONS[k].type, types) };
  }
  if (kind === 1) {
    const all = CITIES.flatMap(c => cityMarks(c.id).map(m => ({ city: c.name, label: m.label })));
    const lm = pick(all);
    return { q: "In welcher Stadt steht das Wahrzeichen „" + lm.label + "“?", ...mix(lm.city, CITIES.map(c => c.name)) };
  }
  const ks = BASE_KEYS.filter(x => DEX_INFO[x]), k = pick(ks), nm = MONS[k].name;
  const txt = DEX_INFO[k].split(nm).join("???");
  return { q: "Wer ist gemeint? „" + txt + "“", ...mix(nm, ks.map(x => MONS[x].name)) };
}
function quizCard(p, onQuiz) {
  const E = React.createElement, t = todayStr(), qz = quizFor(t);
  const done = p.quizDay === t, pick = done ? p.quizPick : -1, ok = done && pick === qz.ans;
  return E("div", { style: { padding: 8, marginBottom: 8, background: done ? (ok ? "#e4f6d8" : "#fde4da") : "#e2f1fa", border: "1px solid " + (done ? (ok ? "#2c7a4588" : "#b8362f66") : "#23709b66"), borderRadius: 12 } },
    E("div", { style: { color: "#1f6f95", fontSize: F(11), marginBottom: 5 } }, "❓ Seequiz von Prof. Seestern", done ? (ok ? " ✓" : " ✗") : " · 💰" + QUIZ_REWARD),
    E("div", { style: { color: "#1d2c4d", fontFamily: TXT_FONT, fontSize: FT(13), lineHeight: 1.8, marginBottom: 6 } }, qz.q),
    E("div", { style: { display: "flex", flexWrap: "wrap", gap: 5 } }, qz.opts.map((o, i) => {
      const col = !done ? "#23709b" : i === qz.ans ? "#2c7a45" : i === pick ? "#b8362f" : "#334155";
      return E("button", { key: i, disabled: done, onClick: () => onQuiz && onQuiz(i), style: { ...G(done && i === qz.ans ? "#e4f6d8" : "#f6edd8", col), fontSize: F(10), padding: "5px 7px", cursor: done ? "default" : "pointer" } }, o);
    })),
    E("div", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), marginTop: 6, lineHeight: 1.8 } },
      done ? (ok ? "Richtig! 💰" + QUIZ_REWARD + " gutgeschrieben. Morgen gibt es eine neue Frage." : "Leider falsch – richtig ist „" + qz.opts[qz.ans] + "“. Morgen gibt es eine neue Frage.") : "Ein Versuch pro Tag. Tipp: 📖 Seebuch und 🗺️ Atlas helfen!",
      E("br", null), "Richtige Antworten: " + (p.quizCount || 0)));
}
