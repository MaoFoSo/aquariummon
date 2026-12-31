/* PERLEN-SPARBUCH (v47): 2 % Tageszins, max. 20 Perlen/Tag, max. 7 Tage rückwirkend */
const BANK_RATE = 0.02, BANK_DAYCAP = 20, BANK_MAXDAYS = 7;
function bankAccrue(p, today) {
  let bal = Math.max(0, Math.floor((p && p.bank) || 0));
  if (!bal || !p.bankDay) return { bal, gain: 0 };
  const days = Math.max(0, Math.min(BANK_MAXDAYS, dayDiffStr(p.bankDay, today || todayStr())));
  let gain = 0;
  for (let i = 0; i < days; i++) { const z = Math.min(BANK_DAYCAP, Math.floor(bal * BANK_RATE)); bal += z; gain += z; }
  return { bal, gain };
}
function BankCard({ player, onBank }) {
  const E = React.createElement;
  const { bal, gain } = bankAccrue(player);
  const purse = player.perlen || 0;
  const tomorrow = Math.min(BANK_DAYCAP, Math.floor(bal * BANK_RATE));
  const btn = (lbl, ok, fn) => E("button", { disabled: !ok, onClick: () => { AUDIO.sfx("click"); fn(); }, style: { ...G(ok ? "#e2f1fa" : "#efe6d2", ok ? "#2c7a45" : "#66748f"), fontSize: F(10), padding: "5px 7px", opacity: ok ? 1 : .5 } }, lbl);
  return E("div", { style: { width: "100%", maxWidth: 600, padding: 8, background: "#e4f6d8", border: "1px solid #34d39966", borderRadius: 12 } },
    E("div", { style: { color: "#2c7a45", fontSize: F(11), marginBottom: 5 } }, "🏦 Perlen-Sparbuch: ", bal, " 💰"),
    E("div", { style: { color: "#5a6a8c", fontFamily: TXT_FONT, fontSize: FT(13), lineHeight: 1.8, marginBottom: 6 } },
      gain > 0 ? "Seit deinem letzten Besuch: +" + gain + " Perlen Zinsen! " : "",
      bal > 0 ? "Morgen kommen " + tomorrow + " Perlen dazu." : "Zahl Perlen ein – das Guthaben wächst jeden Tag um 2 % (max. " + BANK_DAYCAP + " pro Tag)."),
    E("div", { style: { display: "flex", gap: 5, flexWrap: "wrap" } },
      btn("+10", purse >= 10, () => onBank("in", 10)),
      btn("+50", purse >= 50, () => onBank("in", 50)),
      btn("Alles einzahlen", purse > 0, () => onBank("in", purse)),
      btn("Alles abheben", bal > 0, () => onBank("out", bal))));
}
