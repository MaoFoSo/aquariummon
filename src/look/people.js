/* ═══ NEUER STIL: PERSONEN ═══ Gemalte Porträts (240×260) für Gespräche, Kämpfe und Figurenwahl */
const LP_LINE = "#2b2340";
const lpP = (d, fill = "none", w = 3.4, line = LP_LINE, more = "") => `<path d="${d}" fill="${fill}"${w ? ` stroke="${line}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${more}/>`;
const lpO = (x, y, rx, ry = rx, fill = "none", w = 0, line = LP_LINE, more = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${w ? ` stroke="${line}" stroke-width="${w}"` : ""} ${more}/>`;
/* Verlauf von links oben nach rechts unten aus einer Farbe */
const lpG = (id, c, hi = .35, lo = .32) => `<linearGradient id="${id}" x1=".1" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="${lookMix(c, "#ffffff", hi)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${lookMix(c, "#2a1a50", lo)}"/></linearGradient>`;
const LP_FACE = "M77 98C75 58 165 58 163 98C164 130 146 159 120 161C94 159 76 130 77 98Z";
const LP_BODY = "M22 264C24 218 58 200 100 188L140 188C182 200 216 218 218 264Z";
const LP_LIPS = {
  smile: lpP("M106 140Q120 152 134 140", "none", 3, "#8a3f3c"),
  grin: lpP("M103 138Q120 141 137 138Q134 154 120 154Q106 154 103 138Z", "#7c2b3a", 2.6) + lpP("M106 140Q120 143 134 140L132.500 145Q120 147 107.500 145Z", "#fff", 0) + lpO(120, 151, 7, 3, "#f0808a"),
  grim: lpP("M107 145Q120 138 133 145", "none", 3, "#8a3f3c"),
  smirk: lpP("M107 144Q124 148 136 137", "none", 3, "#8a3f3c") + lpP("M135 134Q139 136 138 140", "none", 2.200, "#8a3f3c"),
  teeth: lpP("M101 137Q120 143 139 135Q138 154 119 155Q104 153 101 137Z", "#fff", 2.6) + lpP("M108 139.500V152M116 141V155M124 141V155M132 139V151M102 146Q120 149 138 145", "none", 1.5)
};
function lpEyes(col, mood) {
  const angry = mood === "böse", low = angry || mood === "cool";
  return [101, 139].map((x, i) => {
    const s = i ? -1 : 1;
    return lpO(x, 113, 10.5, low ? 10 : 12.500, "#fff", 2.2) + lpO(x + s * 1.200, 114, 7.2, low ? 8.200 : 9.800, col) + lpO(x + s * 1.200, 116, 6, 6, lookMix(col, "#ffffff", .35)) + lpO(x + s * 1.200, 113.500, 3.900, 5.400, "#1c1730") + lpO(x - 1.800, 109.500, 2.900, 3.300, "#fff") + lpO(x + 3.500, 118, 1.500, 1.700, "#fff")
      + lpP(low ? `M${x - s * 12} 106Q${x + s * 1} ${angry ? 102 : 103} ${x + s * 12} ${angry ? 111 : 107}` : `M${x - s * 12} 109Q${x - s * 3} 98 ${x + s * 11} 105`, "none", 4.200)
      + (low ? "" : lpP(`M${x - s * 12} 109l${-s * 4} -3`, "none", 2.800));
  }).join("");
}
function lpBrows(col, mood) {
  const [a, b, w] = { böse: [90, 101, 6.500], cool: [93, 97, 5], froh: [95, 93, 4.600], mild: [94, 90, 6] }[mood];
  return [101, 139].map((x, i) => { const s = i ? -1 : 1; return lpP(`M${x - s * 12} ${a}Q${x} ${(a + b) / 2 - 5} ${x + s * 11} ${b}`, "none", w + 2.400) + lpP(`M${x - s * 12} ${a}Q${x} ${(a + b) / 2 - 5} ${x + s * 11} ${b}`, "none", w - 1, col); }).join("");
}
/* Anglerhut mit Ködern im Band */
const lpHat = band => `<g transform="translate(0 -9)">` + lpP("M72 74C70 6 170 6 168 74Z", "url(#A)", 3.600) + lpP("M89 46Q93 32 108 28", "none", 4, "#ffffff", 'opacity=".4"') + lpP("M71 56Q120 70 169 56L169 76Q120 88 71 76Z", band, 3) + lpP("M38 84Q52 62 82 66Q120 76 158 66Q188 62 202 84Q162 95 120 95Q78 95 38 84Z", "url(#A)", 3.600) + lpP("M54 80Q66 71 84 73", "none", 3.200, "#ffffff", 'opacity=".4"')
  + lpP("M146 62q-9 -12 2 -24q11 12 -2 24M147 60q12 -8 18 -2q-6 9 -18 4", "#ff7a4a", 2.600) + lpO(148, 48, 2.400, 2.400, "#fff") + lpP("M146 63q-2 11 6 11q6 -1 4 -7", "none", 2.800) + lpO(98, 69, 7, 4.500, "#ffd257", 2.400) + lpP("M91 69l-6 -4v8z", "#ffd257", 2.200) + lpO(101, 68, 1.300, 1.300, LP_LINE) + "</g>";
/* Angelrute über der Schulter, s = Seite */
const lpRod = (x0, x1) => lpP(`M${x0} 262L${x1} -4`, "none", 8) + lpP(`M${x0} 262L${x1} -4`, "none", 3.600, "#c98a4a") + lpP(`M${x0} 262L${x0 + (x1 - x0) * .2} 209`, "none", 13) + lpP(`M${x0} 262L${x0 + (x1 - x0) * .2} 209`, "none", 8, "#4a5578") + [.42, .62, .82].map(t => lpO(x0 + (x1 - x0) * t, 262 - 266 * t, 4.500, 4.500, "none", 2.600)).join("") + lpO(x0 + (x1 - x0) * .27, 191, 12, 12, "#e2483e", 3.200) + lpO(x0 + (x1 - x0) * .27, 191, 4.500, 4.500, "#ffe28a", 2);
/* Anglerweste mit Taschen über dem Hemd */
const lpVest = () => lpP(LP_BODY, "url(#K)") + lpP("M100 188L120 212L140 188L132 184H108Z", "url(#K)") + lpP("M98 189L82 194Q70 226 74 264H116L118 224Z", "url(#B)") + lpP("M142 189L158 194Q170 226 166 264H124L122 224Z", "url(#B)") + lpP("M82 194Q56 202 48 214Q60 236 62 264H76Q72 226 82 194ZM158 194Q184 202 192 214Q180 236 178 264H164Q168 226 158 194Z", "url(#B)")
  + lpP("M80 222h28v22h-28zM132 222h28v22h-28z", "url(#B)", 2.800) + lpP("M79 221h30v8h-30zM131 221h30v8h-30z", "#ffe28a", 2.600) + lpP("M136 221q3 -12 9 -11q5 2 1 8", "none", 2.600);
/* Jede Person: Haut, Augen, Stimmung, Mund und eigene Teile hinter (h) und vor (v) dem Gesicht, k = Kleidung */
const LOOK_PEOPLE = {
  junge: { skin: "#f6c79c", eye: "#2f7fd0", hair: "#6b3f22", mood: "froh", lips: "grin", bg: ["#bfeaff", "#5fb8e6"],
    h: lpRod(184, 216) + lpP("M70 122C62 96 68 66 98 58H142C172 66 178 96 172 122L162 132L78 132Z", "url(#H)"),
    k: lpVest, kc: "#fff1d6", bc: "#2f74d0", ac: "#d9a659",
    v: lpP("M80 106C68 92 70 70 80 62H160C170 70 172 92 160 106C158 98 154 94 150 92L142 97L134 90L124 97L114 90L104 97L94 90Q84 96 80 106Z", "url(#H)") + lpHat("#2f74d0") },
  maedchen: { skin: "#f8cda6", eye: "#1f9a86", hair: "#b4512a", mood: "froh", lips: "grin", bg: ["#ffe3c4", "#ff9f7c"],
    h: lpRod(56, 24) + lpP("M160 62C206 40 224 92 206 132C200 156 212 172 222 176C196 186 172 170 172 140C172 116 164 100 156 92Z", "url(#H)") + lpP("M182 74Q202 96 192 136", "none", 4, "#ffffff", 'opacity=".3"') + lpP("M70 126C56 92 64 44 104 36C146 26 180 56 170 126Z", "url(#H)") + lpP("M156 62Q170 54 178 66Q180 82 166 86Q154 80 156 62Z", "#ffd257"),
    k: lpVest, kc: "#ffd9e2", bc: "#17a08f", ac: "#d9a659",
    v: lpP("M78 108C66 84 72 54 92 44C120 26 168 42 166 84C166 94 164 102 162 108C158 94 148 84 138 76C128 88 104 94 90 88C84 94 80 100 78 108Z", "url(#H)") + lpP("M76 98Q68 126 78 146Q86 132 84 104Z", "url(#H)") + lpP("M90 56Q106 42 126 44", "none", 4, "#ffffff", 'opacity=".4"') + lpHat("#17a08f") },
  seestern: { skin: "#f3c39a", eye: "#3b78b8", hair: "#e9edf4", mood: "mild", lips: "", bg: ["#d6f3e4", "#6fc5b0"],
    h: lpP("M74 128C52 130 44 108 56 96C40 84 52 60 68 62C66 40 92 28 104 38C118 22 142 26 146 40C164 32 182 48 174 66C196 70 198 94 184 100C196 114 184 132 166 128Z", "url(#H)"),
    k: () => lpP(LP_BODY, "url(#K)") + lpP("M98 190L120 232L142 190L132 184H108Z", "#5fb3d9") + lpP("M115 204h10l4 10-9 38-9-38z", "#ee7a3a", 2.800) + lpP("M98 188Q78 200 84 232L112 264H62M142 188Q162 200 156 232L128 264H178", "url(#K)") + lpP("M160 236h28v22h-28z", "#e4eaf4", 2.600) + lpP("M166 240v-14M173 240v-17", "none", 4.500) + lpP("M166 240v-14", "none", 2.200, "#e8503f") + lpP("M173 240v-17", "none", 2.200, "#3b78d0") + lpP("M64 226l5 9 10 1-7 7 2 10-10-5-10 5 2-10-7-7 10-1z", "#ff9a45", 2.600),
    kc: "#f7f9fd", bc: "#5fb3d9",
    v: lpP("M80 100C74 84 80 66 98 60C94 68 98 72 104 72C108 60 126 54 142 60C136 64 138 70 146 70C160 74 166 88 160 102C176 84 170 54 146 46C122 34 88 40 78 62C70 76 72 92 80 100Z", "url(#H)") + lpO(101, 113, 18.500, 18.500, "rgba(214,244,255,.28)", 4.200, "#8a5a24") + lpO(139, 113, 18.500, 18.500, "rgba(214,244,255,.28)", 4.200, "#8a5a24") + lpP("M119 111Q120 108 121 111M82 109L76 106M158 109L164 106", "none", 4, "#8a5a24") + lpP("M90 104l8 -5M129 104l8 -5", "none", 3, "#fff") + lpP("M120 136C112 130 98 132 92 142C86 150 78 148 76 144C80 160 104 164 120 152C136 164 160 160 164 144C162 148 154 150 148 142C142 132 128 130 120 136Z", "url(#H)", 3.200) + lpP("M112 156Q120 162 128 156", "none", 2.800, "#8a3f3c") },
  grunter: { skin: "#eeb088", eye: "#6a8a35", hair: "#a8512a", mood: "böse", lips: "", bg: ["#e3efb8", "#86a850"],
    h: lpP("M68 134C60 110 66 84 78 76H162C174 84 180 110 172 134Z", "url(#H)"),
    k: () => lpP("M8 264C10 214 48 196 98 186H142C192 196 230 214 232 264Z", "url(#B)") + lpP("M30 264C32 226 58 206 88 194L104 264ZM210 264C208 226 182 206 152 194L136 264Z", "url(#K)") + lpP("M46 236h30v20h-30zM164 236h30v20h-30z", "#5c7a3c", 2.600) + lpP("M182 214q14 4 8 16q-8 6 -10 -3M182 214v-8", "none", 3) + lpO(182, 204, 3, 3, "#e8503f", 2),
    kc: "#6f8f45", bc: "#d9583e",
    v: lpP("M76 116C70 150 82 184 120 188C158 184 170 150 164 116C160 128 152 132 142 130C134 126 126 128 120 132C114 128 106 126 98 130C88 132 80 128 76 116Z", "url(#H)") + lpP("M105 143Q120 135 135 143Q120 152 105 143Z", "#7c2b3a", 2.600) + lpP("M110 143h20", "none", 3, "#fff") + lpP("M88 146q2 16 14 26M152 146q-2 16 -14 26M112 164l8 14l8 -14", "none", 3, "#6d2f1c") + lpP("M80 78C80 34 160 34 160 78Z", "url(#K)") + lpP("M80 66Q120 78 160 66V80Q120 92 80 80Z", "#d9583e", 2.800) + lpP("M50 88Q60 72 84 76Q120 86 156 76Q180 72 190 88Q160 96 120 96Q80 96 50 88Z", "url(#K)") + lpP("M146 62q12 -18 18 -4M150 64q14 -8 18 2", "none", 3, "#ffd257") },
  hilde: { skin: "#f9d0ae", eye: "#3f8fc9", hair: "#f2c14e", mood: "böse", lips: "grim", bg: ["#ffd9d2", "#e2776c"],
    h: lpP("M72 100C58 130 56 160 44 188C38 206 52 224 62 214C58 226 72 232 78 218C92 190 92 150 88 120ZM168 100C182 130 184 160 196 188C202 206 188 224 178 214C182 226 168 232 162 218C148 190 148 150 152 120Z", "url(#H)") + lpP("M66 140l20 8M60 160l22 8M54 180l24 8M174 140l-20 8M180 160l-22 8M186 180l-24 8", "none", 3, "#a8752a") + lpP("M46 200l28 10M194 200l-28 10", "none", 8) + lpP("M46 200l28 10M194 200l-28 10", "none", 4.500, "#e2483e"),
    k: () => lpP(LP_BODY, "url(#K)") + lpP("M96 190Q120 214 144 190L150 196Q146 230 120 234Q94 230 90 196Z", "url(#B)") + lpP("M62 212V264M178 212V264", "none", 13) + lpP("M62 212V264M178 212V264", "none", 8, "#2d6a86") + lpO(62, 238, 5, 5, "#ffd257", 2.200) + lpO(178, 238, 5, 5, "#ffd257", 2.200),
    kc: "#3a87a8", bc: "#fff1dc",
    v: lpP("M80 104C76 88 82 76 98 72L120 84L142 72C158 76 164 88 160 104C158 92 148 86 138 86L120 90L102 86C92 86 82 92 80 104Z", "url(#H)") + lpP("M72 88C68 42 172 42 168 88C152 72 136 70 120 74C104 70 88 72 72 88Z", "url(#R)") + lpP("M72 88C88 72 104 70 120 74C136 70 152 72 168 88", "none", 5) + lpP("M166 76Q188 64 192 80Q184 90 168 84ZM166 80Q184 92 178 104Q168 100 164 88Z", "url(#R)") + [[92, 62], [112, 54], [134, 54], [152, 64], [124, 66], [102, 72]].map(([x, y]) => lpO(x, y, 3.600, 3.600, "#fff4dc")).join("") + [[92, 128], [98, 132], [90, 134], [148, 128], [142, 132], [150, 134]].map(([x, y]) => lpO(x, y, 1.700, 1.700, "#c9764a")).join(""), rc: "#e2483e" },
  wellen: { skin: "#d99a6c", eye: "#6a4326", hair: "#3d2a55", mood: "cool", lips: "smile", bg: ["#dfe6ff", "#8f9fe0"],
    h: lpP("M72 158C48 146 54 118 60 104C52 62 84 32 122 34C164 34 190 66 180 104C188 122 190 148 168 158C160 150 158 140 160 128H80C82 140 80 150 72 158Z", "url(#H)"),
    k: () => lpP(LP_BODY, "url(#K)") + lpP("M98 190L120 226L142 190L132 184H108Z", "#fff6ea") + lpP("M98 188Q80 200 88 224L116 264H70M142 188Q160 200 152 224L124 264H170", "url(#K)") + lpP("M66 208Q82 246 120 250Q158 246 174 208", "none", 8.500) + lpP("M66 208Q82 246 120 250Q158 246 174 208", "none", 5, "#ffd257", 'stroke-dasharray="1 8"') + lpO(120, 250, 11, 11, "#ffd257", 3) + lpP("M112 251q4 -5 8 0t8 0", "none", 2.600, "#2c6fb0"),
    kc: "#3a4f9e", bc: "#fff6ea",
    v: lpP("M78 116C68 78 84 48 122 46C158 46 172 78 162 116C160 100 150 88 134 76C118 90 92 92 84 98C80 104 78 110 78 116Z", "url(#H)") + lpP("M92 62Q108 50 128 52M150 66Q160 78 162 92", "none", 4, "#ffffff", 'opacity=".28"') + lpP("M110 141Q120 137 130 141Q120 149 110 141Z", "#c2455a", 1.800) + lpO(76, 128, 4.500, 4.500, "#ffd257", 2.200) + lpO(164, 128, 4.500, 4.500, "#ffd257", 2.200) },
  dorsch: { skin: "#e9b98e", eye: "#d0912a", hair: "#1f8a78", mood: "böse", lips: "smirk", bg: ["#d9d0f4", "#7b63b8"],
    h: lpP("M74 124C64 90 74 62 92 56H148C166 62 176 90 166 124Z", "#245a5a"),
    k: () => lpP(LP_BODY, "url(#K)") + lpP("M96 196L58 150C46 170 44 196 60 216L120 238ZM144 196L182 150C194 170 196 196 180 216L120 238Z", "url(#B)") + lpP("M104 214L120 264L136 214L120 222Z", "#e6dcf6") + lpO(120, 224, 9, 9, "#ffd257", 3) + lpP("M113 224q5 -6 11 0q-6 6 -11 0l-3 -3v6z", "#7b4a12", 0),
    kc: "#5a3f96", bc: "#8a63cc",
    v: lpP("M96 84C88 52 98 18 132 4C126 14 130 20 140 18C134 26 140 32 150 32C144 40 148 46 156 48C146 56 150 72 144 84C130 72 110 72 96 84Z", "url(#H)") + lpP("M106 74Q104 42 126 18M118 72Q118 48 136 28M130 74Q130 56 144 42", "none", 3, "#0f5a50") + lpP("M80 100C80 86 88 78 98 78M160 100C160 86 152 78 142 78", "none", 5, "#1b4848") + lpP("M150 128l10 12M153 138l8 -8", "none", 2.400, "#a85a4a"), maske: "#2f2352" },
  dorsch2: { skin: "#e4b084", eye: "#e0482e", hair: "#d63d33", mood: "böse", lips: "teeth", bg: ["#ffd2b8", "#c24a42"],
    h: lpP("M74 124C64 90 74 62 92 56H148C166 62 176 90 166 124Z", "#5a1f2c"),
    k: () => lpP("M10 264C12 214 52 200 98 188H142C188 200 228 214 230 264Z", "url(#K)") + lpP("M96 196L54 142C40 168 40 198 58 220L120 240ZM144 196L186 142C200 168 200 198 182 220L120 240Z", "url(#B)") + [[34, 224], [52, 210], [206, 224], [188, 210]].map(([x, y]) => lpP(`M${x - 8} ${y + 6}L${x} ${y - 14}L${x + 8} ${y + 6}Z`, "#ffd257", 2.600)).join("") + lpO(120, 230, 12, 12, "#ffd257", 3) + lpP("M111 230q7 -8 15 0q-8 8 -15 0l-4 -4v8z", "#8a2a1c", 0),
    kc: "#38304e", bc: "#a82f3a",
    v: lpP("M92 86C78 50 92 12 134 -4C126 10 132 18 144 14C138 24 146 32 158 30C150 40 156 48 166 50C152 58 154 74 148 86C132 72 108 72 92 86Z", "url(#H)") + lpP("M104 76Q100 42 126 12M118 72Q118 46 140 24M132 74Q132 56 150 42", "none", 3.200, "#8a1f22") + lpP("M80 100C80 86 88 78 98 78M160 100C160 86 152 78 142 78", "none", 5, "#4a1822") + lpP("M146 88L156 132M147 100l9 -3M150 114l9 -3", "none", 3, "#a83f36"), maske: "#241c3a" },
  haken: { skin: "#e6d0c4", eye: "#a82fd0", hair: "#2f2a44", mood: "böse", lips: "teeth", bg: ["#e2c6f2", "#6b3f94"],
    h: lpP("M76 124C46 118 36 84 50 58C58 74 68 72 74 62C80 44 96 38 108 40H132C144 38 160 44 166 62C172 72 182 74 190 58C204 84 194 118 164 124Z", "url(#H)"),
    k: () => lpP(LP_BODY, "url(#K)") + lpP("M98 194L48 140C44 176 52 206 74 224L120 262ZM142 194L192 140C196 176 188 206 166 224L120 262Z", "url(#R)") + lpP("M102 194L120 250L138 194Z", "#f4eef8") + lpP("M108 200l12 8l12 -8v18l-12 -8l-12 8z", "#a81f34", 2.800) + lpP("M196 262V222Q196 208 210 210Q226 214 220 232Q214 242 204 236", "none", 13) + lpP("M196 262V222Q196 208 210 210Q226 214 220 232Q214 242 204 236", "none", 7.500, "#cdd7e6") + lpP("M194 224V258", "none", 2.200, "#fff") + lpP("M182 250h28v14h-28z", "#ffd257", 3),
    kc: "#352a50", bc: "#f4eef8", rc: "#c22f42",
    v: lpP("M80 92C82 64 104 50 120 74C136 50 158 64 160 92C168 74 160 44 138 40C128 38 124 44 120 52C116 44 112 38 102 40C80 44 72 74 80 92Z", "url(#H)") + lpP("M100 48Q90 54 86 66", "none", 4, "#ffffff", 'opacity=".3"') + lpO(139, 113, 17.500, 17.500, "rgba(190,240,255,.25)", 4.400, "#d9a531") + lpP("M156 118Q168 140 160 176", "none", 2.200, "#d9a531") + lpP("M130 104l9 -5", "none", 3, "#fff") + lpP("M120 131C110 126 98 128 88 120C92 134 108 138 120 134C132 138 148 134 152 120C142 128 130 126 120 131Z", "url(#H)", 2.600) + lpP("M112 157Q120 162 128 157Q126 176 119 184Q112 176 112 157Z", "url(#H)", 2.600), rcOn: 1 },
  yuri: { skin: "#f5cfb0", eye: "#7a4fd8", hair: "#5b7cf0", mood: "cool", lips: "smirk", bg: ["#c9d2ff", "#4f57b8"],
    h: lpP("M78 132C50 134 38 116 30 128C28 104 40 96 48 90C32 90 26 76 22 82C22 58 44 54 58 58C46 44 54 30 52 22C76 26 84 32 94 36C100 18 118 14 124 4C136 16 138 26 142 34C156 24 172 26 184 16C184 36 180 46 178 54C196 50 206 58 218 54C212 76 200 80 192 84C204 90 206 104 214 112C198 116 182 124 162 132Z", "url(#H)"),
    k: () => lpP(LP_BODY, "url(#K)") + lpP("M58 214L104 264M182 214L136 264", "none", 12) + lpP("M58 214L104 264M182 214L136 264", "none", 7, "#6b55c8") + lpP("M166 196Q204 200 222 232Q226 246 214 250Q190 222 158 220Z", "url(#B)") + lpP("M70 184Q120 208 170 184Q182 200 172 214Q120 240 68 214Q58 200 70 184Z", "url(#B)") + lpP("M80 202Q120 222 160 200M96 218Q120 226 146 216", "none", 3, "#7a1f58"),
    kc: "#2c3158", bc: "#d8427e",
    v: lpP("M78 108C66 86 72 58 92 52C88 62 92 68 98 70C104 56 116 50 128 50C122 58 126 66 132 68C140 58 152 58 160 64C172 78 170 96 162 108C162 94 156 84 148 80C146 90 140 96 132 98C134 90 130 84 124 82C118 92 104 98 92 98C94 92 92 88 90 86C82 92 78 100 78 108Z", "url(#H)") + lpP("M54 66Q70 58 84 60M176 40Q164 38 152 46M120 20Q114 30 108 36", "none", 3.400, "#c9d6ff") + lpP("M80 128l14 4M160 126l-10 5", "none", 2.400, "#c98a6a") }
};
const LOOK_PERSON_OF = { "Prof. Seestern": "seestern", "Angler Grunter": "grunter", "Angler Hilde": "hilde", "BM Wellen": "wellen", "Boss Dorsch": "dorsch", "Boss Dorsch II": "dorsch2", "Dr. Haken": "haken", "Rivale Yuri": "yuri" };
const lookPersonOf = (name, gender) => name === "PLAYER" ? gender === "f" || gender === "w" ? "maedchen" : "junge" : LOOK_PERSON_OF[name] || null;
const lookPersonCache = {};
function lookPersonSvg(who, bust) {
  const key = who + (bust ? 1 : 0);
  if (lookPersonCache[key]) return lookPersonCache[key];
  const p = LOOK_PEOPLE[who], u = c => `lp-${who}-${bust ? 1 : 0}-${c}`;
  const defs = lpG("H", p.hair) + lpG("K", p.kc) + lpG("B", p.bc) + (p.rc ? lpG("R", p.rc) : "") + (p.ac ? lpG("A", p.ac) : "") + lpG("S", p.skin, .3, .16) + `<clipPath id="F"><path d="${LP_FACE}"/></clipPath><linearGradient id="W" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.bg[0]}"/><stop offset="1" stop-color="${p.bg[1]}"/></linearGradient>`;
  const body = (bust ? "" : `<rect width="240" height="260" fill="url(#W)"/>` + lpO(66, 52, 74, 74, "#fff", 0, "", 'opacity=".28"') + lpO(196, 236, 92, 70, "#fff", 0, "", 'opacity=".12"'))
    + p.h + lpP("M100 146V176Q120 194 140 176V146Z", lookMix(p.skin, "#8a3f5c", .22)) + `<g transform="translate(-9.600 -25) scale(1.080 1)">` + p.k() + "</g>"
    + lpO(76, 114, 9, 12, "url(#S)", 3.200) + lpO(164, 114, 9, 12, "url(#S)", 3.200)
    + lpP(LP_FACE, "url(#S)", 3.600)
    + `<g clip-path="url(#F)">` + lpO(126, 72, 56, 30, lookMix(p.skin, "#7a2f5c", .3), 0, "", 'opacity=".38"') + lpP("M150 80Q160 130 122 162L170 160V80Z", lookMix(p.skin, "#7a2f5c", .35), 0, "", 'opacity=".3"') + lpO(90, 131, 9, 5.500, "#ef6f6a", 0, "", 'opacity=".36"') + lpO(150, 131, 9, 5.500, "#ef6f6a", 0, "", 'opacity=".36"') + `</g>`
    + (p.maske ? lpP("M76 104Q98 92 120 104Q142 92 164 104Q166 124 150 129Q132 130 120 119Q108 130 90 129Q74 124 76 104Z", p.maske, 3) : "")
    + lpEyes(p.eye, p.mood) + lpBrows(lookMix(p.hair, "#2b2340", p.mood === "mild" ? .08 : .25), p.mood)
    + lpP("M118 122Q116 129 122 130", "none", 2.800, lookMix(p.skin, "#8a2f3c", .5)) + (LP_LIPS[p.lips] || "") + p.v;
  return lookPersonCache[key] = `<defs>${defs}</defs>${body}`.replace(/id="([A-Z])"/g, (m, c) => `id="${u(c)}"`).replace(/url\(#([A-Z])\)/g, (m, c) => `url(#${u(c)})`);
}
/* bust = freigestellt ohne Hintergrund, sonst Bild im Rahmen */
function LookPerson({ who, size = 120, bust, flip, style }) {
  return React.createElement("svg", { viewBox: bust ? "0 -8 240 246" : "14 8 212 212", width: size, height: bust ? size * 246 / 240 : size, "aria-hidden": true,
    style: { display: "block", flex: "0 0 auto", overflow: "hidden", transform: flip ? "scaleX(-1)" : undefined, ...(bust ? null : { border: "2px solid #233a63", borderRadius: size > 90 || typeof size === "string" ? 18 : 11 }), ...style },
    dangerouslySetInnerHTML: { __html: lookPersonSvg(who, bust) } });
}
