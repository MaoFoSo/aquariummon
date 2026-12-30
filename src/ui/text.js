
/* ═══════════════════════════════════════════════════ SCHRIFT ═══
   Alle Größen wachsen mit der Einstellung "Schriftgröße" (--ts).
   F(n)   Pixelschrift für Überschriften und Knöpfe
   TXT(n) gut lesbare Schrift für Erklärungen, zum Einsetzen in style: { ...TXT(13) } */
const F = n => `calc(${n}px * var(--ts, 1))`;
const TXT_FONT = "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
const TXT = n => ({ fontFamily: TXT_FONT, fontSize: F(n), lineHeight: 1.45 });
