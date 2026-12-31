
/* ═══════════════════════════════════════════════════ EINSTELLUNGEN ═══
   Gelten für dieses Gerät, nicht für den Spielstand (eigener Speicher-Schlüssel). */
const SETTINGS_DEFAULT = { text: 1, pad: "auto", padSide: "left", padSize: 1, dive: "2d", gfx: "voll", look: "buch" };
const SETTINGS = {
  v: { ...SETTINGS_DEFAULT },
  subs: new Set(),
  load() {
    try {
      const s = JSON.parse(localStorage.getItem("aquamon_settings") || "{}") || {};
      const v = { ...SETTINGS_DEFAULT };
      if ([1, 1.2, 1.4].includes(s.text)) v.text = s.text;
      if (["auto", "an", "aus"].includes(s.pad)) v.pad = s.pad;
      if (["left", "right"].includes(s.padSide)) v.padSide = s.padSide;
      if ([1, 1.3].includes(s.padSize)) v.padSize = s.padSize;
      if (["2d", "3d"].includes(s.dive)) v.dive = s.dive;
      if (["voll", "sparsam"].includes(s.gfx)) v.gfx = s.gfx;
      if (["buch", "alt"].includes(s.look)) v.look = s.look;
      this.v = v;
    } catch (e) {}
    this.apply();
  },
  set(k, val) {
    this.v = { ...this.v, [k]: val };
    try { localStorage.setItem("aquamon_settings", JSON.stringify(this.v)); } catch (e) {}
    this.apply();
    this.subs.forEach(f => f());
  },
  apply() {
    LOOK.on = this.v.look !== "alt";
    document.documentElement.dataset.look = this.v.look;
    // Auf sehr kleinen Handys passt die größte Schrift nicht neben die Knöpfe
    const max = Math.min(window.innerWidth, window.innerHeight) < 360 ? 1.15 : 1.4;
    document.documentElement.style.setProperty("--ts", Math.min(this.v.text, max));
  }
};
function useSettings() {
  const [, redraw] = useState(0);
  useEffect(() => {
    const f = () => redraw(n => n + 1);
    SETTINGS.subs.add(f);
    return () => SETTINGS.subs.delete(f);
  }, []);
  return SETTINGS.v;
}
