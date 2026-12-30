/* ═══ ITEMS ═══ Preise in Perlen. key:true = Schlüsselgegenstand (nicht kaufbar) */
const ITEMS = {
  heiltrank: {
    name: "Heiltrank",
    ico: "🧪",
    price: 40,
    heal: 40,
    desc: "+40 KP für ein Aquariummon"
  },
  supertrank: {
    name: "Supertrank",
    ico: "💊",
    price: 110,
    heal: 9999,
    desc: "füllt KP komplett auf"
  },
  beleber: {
    name: "Beleber",
    ico: "💫",
    price: 160,
    revive: 0.5,
    desc: "belebt ein K.O. mit 50 % KP"
  },
  koederdose: {
    name: "Köderdose",
    ico: "🪱",
    price: 60,
    rods: 5,
    desc: "+5 Angelwürfe"
  },
  profikoeder: {
    name: "Profi-Köder",
    ico: "🎯",
    price: 90,
    catchBonus: 30,
    desc: "+30 % Fangchance (im Kampf)"
  },
  picknick: {
    name: "Picknickkorb",
    ico: "🧺",
    price: 120,
    healAll: 30,
    desc: "+30 KP für das ganze Team (nicht K.O.)"
  },
  tauchmaske: {
    name: "Tauchmaske",
    ico: "🤿",
    key: true,
    desc: "Öffnet die Unterwasserwelt am Tauchplatz"
  }
};
const SHOP_KEYS = ["heiltrank", "supertrank", "beleber", "koederdose", "profikoeder", "picknick"];
/* ANGEBOT DES TAGES (v19): ein Shop-Artikel pro Tag 40 % günstiger, max. 3 Stück */
const DEAL_OFF = 0.4, DEAL_MAX = 3;
function dealKey(dateStr) {
  let h = 11;
  const str = "deal:" + String(dateStr || "");
  for (let i = 0; i < str.length; i++) h = (h * 33 + str.charCodeAt(i)) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 2654435761) >>> 0;
  return SHOP_KEYS[h % SHOP_KEYS.length];
}
const dealPrice = k => Math.max(5, Math.round(ITEMS[k].price * (1 - DEAL_OFF) / 5) * 5);
function dealLeft(p, dateStr) {
  return p && p.dealDay === dateStr ? Math.max(0, DEAL_MAX - (p.dealBought || 0)) : DEAL_MAX;
}
