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
  return E("div", { style: { padding: 8, marginBottom: 8, background: done ? (ok ? "#06210f" : "#1a0d10") : "#0b1830", border: "1px solid " + (done ? (ok ? "#4ade8088" : "#f8717166") : "#38bdf866"), borderRadius: 5 } },
    E("div", { style: { color: "#7dd3fc", fontSize: "clamp(5px,.9vw,8px)", marginBottom: 5 } }, "❓ Seequiz von Prof. Seestern", done ? (ok ? " ✓" : " ✗") : " · 💰" + QUIZ_REWARD),
    E("div", { style: { color: "#e0f2fe", fontSize: "clamp(4px,.7vw,7px)", lineHeight: 1.8, marginBottom: 6 } }, qz.q),
    E("div", { style: { display: "flex", flexWrap: "wrap", gap: 5 } }, qz.opts.map((o, i) => {
      const col = !done ? "#38bdf8" : i === qz.ans ? "#4ade80" : i === pick ? "#f87171" : "#334155";
      return E("button", { key: i, disabled: done, onClick: () => onQuiz && onQuiz(i), style: { ...G(done && i === qz.ans ? "#06210f" : "#020c18", col), fontSize: "clamp(4px,.8vw,7px)", padding: "5px 7px", cursor: done ? "default" : "pointer" } }, o);
    })),
    E("div", { style: { color: "#94a3b8", fontSize: "clamp(3.5px,.6vw,6px)", marginTop: 6, lineHeight: 1.8 } },
      done ? (ok ? "Richtig! 💰" + QUIZ_REWARD + " gutgeschrieben. Morgen gibt es eine neue Frage." : "Leider falsch – richtig ist „" + qz.opts[qz.ans] + "“. Morgen gibt es eine neue Frage.") : "Ein Versuch pro Tag. Tipp: 📖 Seebuch und 🗺️ Atlas helfen!",
      E("br", null), "Richtige Antworten: " + (p.quizCount || 0)));
}
