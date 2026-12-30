
/* ═══════════════════════════════════════════════════ APP ═══ */
/* ═══════════════════════════════════════════════════ ÜBERGÄNGE ═══ */
/* Legt sich kurz über den Bildschirm beim Wechsel. "battle" = Kachel-Wisch,
   sonst weiches Abblenden. */
function TransitionOverlay({
  kind,
  onCovered,
  onDone
}) {
  const [ph, setPh] = useState(0); // 0 = einblenden (zudecken), 1 = aufdecken
  useEffect(() => {
    const dur = kind === "battle" ? 420 : 300;
    const a = setTimeout(() => {
      onCovered && onCovered();
      setPh(1);
    }, dur);
    const b = setTimeout(() => {
      onDone && onDone();
    }, dur * 2);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);
  if (kind === "battle") {
    const cols = 6,
      rows = 8,
      cells = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const delay = (r + c) % (rows + cols) * 22;
      cells.push(/*#__PURE__*/React.createElement("div", {
        key: r + "-" + c,
        style: {
          background: "#e2f1fa",
          animation: `${ph === 0 ? "tileIn" : "tileOut"} .26s ease-in-out ${delay}ms both`
        }
      }));
    }
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 500,
        pointerEvents: "none",
        display: "grid",
        gridTemplateColumns: `repeat(${cols},1fr)`,
        gridTemplateRows: `repeat(${rows},1fr)`
      }
    }, /*#__PURE__*/React.createElement("style", null, `@keyframes tileIn{from{transform:scale(0);opacity:.2}to{transform:scale(1.05);opacity:1}}
                 @keyframes tileOut{from{transform:scale(1.05);opacity:1}to{transform:scale(0);opacity:0}}`), cells);
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 500,
      pointerEvents: "none",
      background: "#f6edd8",
      animation: `${ph === 0 ? "fadeCover" : "fadeReveal"} .3s ease-in-out both`
    }
  }, /*#__PURE__*/React.createElement("style", null, `@keyframes fadeCover{from{opacity:0}to{opacity:1}}
               @keyframes fadeReveal{from{opacity:1}to{opacity:0}}`));
}
