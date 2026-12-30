
/* ═══════════════════════════════════════════════════ BATTLE ═══ */
/* Level & XP: max Level 3, +25% Werte pro Level */
const MAXLV = 3;
const BOX_MAX = 10; // max. Aquariummon in der Box
const LV_XP = [0, 180, 520]; // benötigtes Gesamt-XP für Level 1/2/3
const scaleStat = (base, level) => Math.round(base * (1 + (level - 1) * 0.25));
const lvlFromXp = xp => {
  let l = 1;
  for (let i = 1; i < LV_XP.length; i++) if (xp >= LV_XP[i]) l = i + 1;
  return Math.min(MAXLV, l);
};
const xpToNext = mon => {
  const l = mon.level || 1;
  return l >= MAXLV ? null : LV_XP[l];
}; // Gesamt-XP nötig fürs nächste Level
const mkMon = (k, level = 1, xp = 0) => {
  const b = MONS[k];
  return {
    ...b,
    key: k,
    level,
    xp,
    maxHp: scaleStat(b.maxHp, level),
    atk: scaleStat(b.atk, level),
    def: scaleStat(b.def, level),
    spd: scaleStat(b.spd || 10, level),
    hp: scaleStat(b.maxHp, level),
    atkMod: 0,
    defMod: 0
  };
};
// XP gutschreiben → ggf. Level-Up (Werte neu skalieren, HP um Zuwachs erhöhen)
const grantXp = (mon, amount) => {
  const b = MONS[mon.key];
  if (!b) return mon;
  let xp = (mon.xp || 0) + amount;
  let level = mon.level || 1;
  let leveled = false;
  while (level < MAXLV && xp >= LV_XP[level]) {
    level++;
    leveled = true;
  }
  const maxHp = scaleStat(b.maxHp, level);
  const dHp = maxHp - (mon.maxHp || scaleStat(b.maxHp, mon.level || 1));
  return {
    ...mon,
    xp,
    level,
    maxHp,
    atk: scaleStat(b.atk, level),
    def: scaleStat(b.def, level),
    spd: scaleStat(b.spd || 10, level),
    hp: Math.min(maxHp, (mon.hp || maxHp) + (leveled ? dHp : 0)),
    _leveled: leveled
  };
};
const calcDmg = (a, d, mv) => {
  const p = MOVES[mv]?.p || 0;
  if (!p) return 0;
  const atk = a.atk * (1 + (a.atkMod || 0) * .3);
  const def = d.def * (1 + (d.defMod || 0) * .3);
  return Math.max(1, Math.floor(atk / def * p * (.85 + Math.random() * .15)));
};
/* SPITZNAMEN (v29): optionales Feld m.nick, sonst Artname */
const NICK_MAX = 12;
const cleanNick = s => String(s || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, NICK_MAX);
const monLabel = m => (m && m.nick) || (m && m.name) || "";
const hpCol = p => p > 60 ? "#00e676" : p > 30 ? "#ffb300" : "#ff1744";
