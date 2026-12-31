/* ═══ KLASSISCHER STIL ═══ Menüs sind mit den Farben des Bilderbuchstils geschrieben. Ist in den
   Optionen „Klassisch“ gewählt, werden sie beim Zeichnen in die dunklen Farben und die
   Pixelschrift der Versionen bis 0.64 übersetzt. */
const CLASSIC_TEXT = { "#1d2c4d": "#e0f2fe", "#1f6f95": "#7dd3fc", "#23709b": "#38bdf8", "#187a8c": "#67e8f9", "#96590c": "#fbbf24", "#a5660c": "#fde047", "#2c7a45": "#4ade80", "#b8362f": "#f87171", "#7040b4": "#c084fc", "#5a35a0": "#c4b5fd", "#5a4ab8": "#a78bfa", "#2f5fae": "#93c5fd", "#5a6a8c": "#94a3b8", "#66748f": "#8fa1b8", "#56647f": "#a3b3c7", "#3f4d6b": "#cbd5e1", "#8b7d6a": "#78716c", "#4f7a1c": "#a3e635", "#a8366f": "#f9a8d4", "#d08a1c": "#f59e0b" };
const CLASSIC_BACK = { "#f6edd8": "#020c18", "#fffaf0": "#041624", "#fffaec": "#020c18", "#fffdf5": "#0b1f33", "#f3ead6": "#041624", "#f6ecd6": "#041624", "#eaf6fb": "#041d30", "#d6eefb": "#062040", "#bfe4f8": "#0b3560", "#efe6d2": "#0a0a14", "#d9d2c2": "#0e1a2a", "#e9dfc8": "#0f172a", "#fff3cf": "#141004", "#fff0c4": "#1f1405", "#e4f6d8": "#041a0c", "#fde4da": "#1a0a0a", "#dfe8fb": "#172554", "#e2f1fa": "#04121f", "#eee4fb": "#1a0a2e", "#9db6ea": "#1e3a8a", "#e8a598": "#7f1d1d", "#ffe9a8": "#06303f" };
const CLASSIC_LINE = { "#233a63": "#1e5a8a", "#d9c49c": "#1e3a5a", "#d9d2c2": "#1e293b", "#3a93a8": "#0e7490", "#3a93bf": "#0284c7" };
const CLASSIC_WHOLE = {
  "linear-gradient(#a7e3ea,#3fa3cf 60%,#2b83b8)": "#020c18", "linear-gradient(#c9f59a,#6cc24a)": "rgba(0,230,118,.22)",
  "linear-gradient(#fffdf5,#f6ecd6)": "rgba(2,12,24,.95)", "0 4px 0 rgba(35,58,99,.55)": "none"
};
const classicMaps = { color: [CLASSIC_TEXT], background: [CLASSIC_BACK, CLASSIC_TEXT], border: [CLASSIC_LINE, CLASSIC_TEXT, CLASSIC_BACK] };
const classicCache = new Map();
function classicValue(key, v) {
  const id = key + "|" + v;
  if (classicCache.has(id)) return classicCache.get(id);
  const maps = classicMaps[key.startsWith("border") ? "border" : key.startsWith("background") ? "background" : "color"];
  const out = CLASSIC_WHOLE[v] || v.replace(/#[0-9a-f]{6}/gi, h => { h = h.toLowerCase(); for (const m of maps) if (m[h]) return m[h]; return h; })
    .replace(/rgba\(255,250,236,/g, "rgba(2,12,24,").replace(/Fredoka,ui-rounded,system-ui,sans-serif/, "'Press Start 2P',monospace");
  if (classicCache.size > 3000) classicCache.clear();
  classicCache.set(id, out);
  return out;
}
const CLASSIC_KEYS = /^(color|background|border|boxShadow|fontFamily|outline|textShadow)/;
function classicStyle(style) {
  const o = {};
  for (const k in style) {
    const v = style[k];
    o[k] = typeof v === "string" && CLASSIC_KEYS.test(k) ? classicValue(k, v) : k === "borderRadius" && v >= 10 && v <= 18 ? Math.max(3, v - 7) : v;
  }
  return o;
}
{
  const create = React.createElement;
  React.createElement = function (type, props, ...kids) {
    if (!LOOK.on && props && props.style && typeof type === "string") props = { ...props, style: classicStyle(props.style) };
    return create(type, props, ...kids);
  };
}
