
/* ═══════════════════════════════════════════════════ SCHRIFT ═══
   Alle Größen wachsen mit der Einstellung "Schriftgröße" (--ts).
   F(n)   runde Schrift für Überschriften und Knöpfe
   TXT(n) gut lesbare Schrift für Erklärungen, zum Einsetzen in style: { ...TXT(13) } */
const FT = n => `calc(${n}px * var(--ts, 1))`;
const F = n => FT(LOOK.on ? Math.round(n * 12.8) / 10 : n);
const TXT_FONT = "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
const TXT = n => ({ fontFamily: TXT_FONT, fontSize: FT(n), lineHeight: 1.45 });
