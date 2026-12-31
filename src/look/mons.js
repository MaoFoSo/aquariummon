
/* ═══════════════════════════════════════════════════ NEUER STIL: AQUARIUMMON ═══
   Alle blicken nach links, Fläche 120 × 96. Bewegliche Teile tragen eine Klasse:
   lk-tail Schwanz, lk-fin Flosse oder Flügel, lk-eye Augenlid. i ist ein eindeutiges Kürzel für Farbverläufe. */
const lookLin = (id, x, y, X, Y, ...c) => `<linearGradient id="${id}" x1="${x}" y1="${y}" x2="${X}" y2="${Y}">${c.map((k, n) => `<stop offset="${n / (c.length - 1)}" stop-color="${k}"/>`).join("")}</linearGradient>`;
const lookRad = (id, x, y, r, ...c) => `<radialGradient id="${id}" cx="${x}" cy="${y}" r="${r}">${c.map((k, n) => `<stop offset="${n / (c.length - 1)}" stop-color="${k}"/>`).join("")}</radialGradient>`;
/* Auge mit Glanzlicht und Lid */
const lookEye = (x, y, r, iris, irisD, lid, line) => `
  <circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf6" stroke="${line}" stroke-width="2"/>
  <circle cx="${x - r * .16}" cy="${y + r * .06}" r="${r * .7}" fill="${irisD}"/>
  <circle cx="${x - r * .16}" cy="${y + r * .2}" r="${r * .54}" fill="${iris}"/>
  <circle cx="${x - r * .18}" cy="${y + r * .06}" r="${r * .4}" fill="#1a1530"/>
  <circle cx="${x - r * .4}" cy="${y - r * .28}" r="${r * .26}" fill="#fff"/>
  <circle cx="${x + r * .12}" cy="${y + r * .34}" r="${r * .12}" fill="#fff" opacity=".85"/>
  <ellipse class="lk-eye" cx="${x}" cy="${y}" rx="${r + .4}" ry="${r + .4}" fill="${lid}" stroke="${line}" stroke-width="2"/>`;
const MON_ART = {
  karpfi: i => {
    const L = "#17346e", body = "M14,50 C13,29 32,17 54,17 C74,17 88,31 93,45 C89,64 74,79 52,79 C30,79 15,69 14,50 Z";
    return `<defs>${lookRad(i + "b", .36, .24, .85, "#8fdcff", "#3f9df0", "#2463c9", "#1b3f94")}${lookLin(i + "f", 0, 0, 1, 1, "#ffd07a", "#ff9440", "#e2562c")}${lookLin(i + "y", 0, 0, 0, 1, "#ffe9a0", "#f5b63a")}<clipPath id="${i}c"><path d="${body}"/></clipPath></defs>
    <g class="lk-tail" style="transform-origin:86px 47px"><path d="M84,47 C92,34 101,22 113,21 C117,30 112,38 106,46 C113,53 118,63 113,73 C101,72 91,60 84,47 Z" fill="url(#${i}f)" stroke="${L}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M92,44 Q101,33 110,28 M94,47 L104,47 M92,51 Q101,61 110,66" fill="none" stroke="#b53a22" stroke-width="1.8" stroke-linecap="round" opacity=".6"/></g>
    <path d="M36,21 C40,8 53,2 67,5 C73,11 75,19 76,27 Z" fill="url(#${i}f)" stroke="${L}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M48,18 L55,8 M58,18 L65,9 M67,21 L71,14" stroke="#b53a22" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>
    <path d="${body}" fill="url(#${i}b)"/>
    <g clip-path="url(#${i}c)">
      <path d="M8,62 C28,72 60,72 98,46 L98,90 L8,90 Z" fill="#12306f" opacity=".28"/>
      <path d="M12,55 C16,66 40,76 66,68 C56,84 20,86 10,66 Z" fill="#e4f6ff" opacity=".9"/>
      <g fill="none" stroke="#d5f3ff" stroke-width="1.7" stroke-linecap="round" opacity=".6"><path d="M52,30 q5,5 0,10 M62,28 q5,5 0,10 M72,32 q5,5 0,10 M57,41 q5,5 0,10 M67,41 q5,5 0,10 M77,43 q5,5 0,10 M52,52 q5,5 0,10 M62,53 q5,5 0,9 M72,53 q5,4 0,8"/></g>
      <path d="M24,28 C34,18 58,16 72,25 C58,21 38,24 27,34 Z" fill="#fff" opacity=".55"/>
    </g>
    <path d="${body}" fill="none" stroke="${L}" stroke-width="2.8"/>
    <path d="M43,33 C49,43 48,57 41,66" fill="none" stroke="${L}" stroke-width="2" stroke-linecap="round" opacity=".55"/>
    <g class="lk-fin" style="transform-origin:48px 60px"><path d="M47,58 C57,57 66,63 68,74 C59,78 49,73 45,64 Z" fill="url(#${i}f)" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/><path d="M52,63 L61,71" stroke="#b53a22" stroke-width="1.7" stroke-linecap="round" opacity=".6"/></g>
    <path d="M17,60 C12,66 9,72 11,80 M23,64 C20,71 19,77 22,83" fill="none" stroke="${L}" stroke-width="5.4" stroke-linecap="round"/>
    <path d="M17,60 C12,66 9,72 11,80 M23,64 C20,71 19,77 22,83" fill="none" stroke="url(#${i}y)" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M17,58 Q23,64 31,60" fill="none" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="38" cy="58" rx="5" ry="3" fill="#ff8f8f" opacity=".55"/>
    ${lookEye(28, 43, 9.4, "#ffc94d", "#a65a1c", "#4aa6f2", L)}`;
  },
  hechtus: i => {
    const L = "#124432", body = "M3,53 C12,46 22,41 34,35 C52,27 78,29 97,44 C80,62 56,68 36,65 C24,63 12,61 4,59 C1,57 1,55 3,53 Z";
    return `<defs>${lookLin(i + "b", .2, 0, .5, 1, "#c9f57a", "#4cbf5a", "#1f8a5c", "#d9f3c4")}${lookLin(i + "f", 0, 0, 1, 1, "#ffe08a", "#f2a23c", "#c9632c")}<clipPath id="${i}c"><path d="${body}"/></clipPath></defs>
    <g class="lk-tail" style="transform-origin:92px 45px"><path d="M91,44 C98,33 106,25 117,23 C118,33 113,40 109,45 C115,51 119,59 117,69 C105,66 97,56 91,44 Z" fill="url(#${i}f)" stroke="${L}" stroke-width="2.6" stroke-linejoin="round"/><path d="M99,40 L111,30 M100,46 L108,46 M99,51 L111,62" stroke="#9c4a1c" stroke-width="1.8" stroke-linecap="round" opacity=".6"/></g>
    <path d="M68,33 C72,20 82,15 92,18 C93,27 91,34 88,39 Z" fill="url(#${i}f)" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M70,61 C75,72 84,76 92,72 C92,64 89,57 86,53 Z" fill="url(#${i}f)" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="${body}" fill="url(#${i}b)"/>
    <g clip-path="url(#${i}c)">
      <path d="M30,34 C52,24 80,28 97,44 C78,35 54,34 32,42 Z" fill="#12573f" opacity=".45"/>
      <g fill="#f2ffc4" opacity=".85"><ellipse cx="54" cy="40" rx="3.6" ry="2.2"/><ellipse cx="66" cy="39" rx="3.4" ry="2"/><ellipse cx="78" cy="41" rx="3" ry="1.8"/><ellipse cx="60" cy="48" rx="3.8" ry="2.2"/><ellipse cx="72" cy="48" rx="3.4" ry="2"/><ellipse cx="84" cy="47" rx="2.6" ry="1.6"/><ellipse cx="54" cy="56" rx="3" ry="1.8"/><ellipse cx="67" cy="56" rx="2.8" ry="1.6"/></g>
      <path d="M8,50 C18,44 28,40 38,34 C46,31 58,29 66,30 C52,31 40,38 32,43 C24,47 15,50 9,53 Z" fill="#fff" opacity=".45"/>
    </g>
    <path d="${body}" fill="none" stroke="${L}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M46,34 C51,43 50,55 45,64" fill="none" stroke="${L}" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <path d="M3,55 C12,56 21,56 31,53" fill="none" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M8,55.6 l2,4 l2,-3.8 M15,56 l2,3.8 l2,-4 M22,55 l1.8,3.4 l1.8,-4" fill="#fff" stroke="${L}" stroke-width="1.1" stroke-linejoin="round"/>
    <g class="lk-fin" style="transform-origin:49px 59px"><path d="M47,57 C56,58 63,65 63,75 C54,76 47,70 45,62 Z" fill="url(#${i}f)" stroke="${L}" stroke-width="2.3" stroke-linejoin="round"/></g>
    ${lookEye(33, 42, 6.8, "#ffb52e", "#a1460f", "#5fca61", L)}
    <path d="M25,33.5 L40,36" stroke="${L}" stroke-width="3" stroke-linecap="round"/>`;
  },
  eisvogi: i => {
    const L = "#113b5c", body = "M44,35 C60,33 80,42 88,58 C88,72 74,81 59,80 C44,79 36,68 36,54 Z", head = "M24,36 C23,20 36,10 50,11 C64,12 71,23 69,36 C66,49 54,55 42,53 C31,51 25,45 24,36 Z";
    return `<defs>${lookLin(i + "b", .1, 0, .8, 1, "#7ff0ee", "#1fb4d4", "#1579b8", "#174f94")}${lookLin(i + "o", 0, 0, .5, 1, "#ffd27a", "#ff9a3d", "#e0602a")}<clipPath id="${i}h"><path d="${head}"/></clipPath></defs>
    <path d="M6,88 C36,82 80,84 114,80" fill="none" stroke="#4b2d1d" stroke-width="8.4" stroke-linecap="round"/><path d="M6,87.4 C36,81.4 80,83.4 114,79.4" fill="none" stroke="#a8683f" stroke-width="5" stroke-linecap="round"/><path d="M10,86 C40,80.6 80,82.4 110,78.6" fill="none" stroke="#dba06b" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M98,81 C101,72 109,69 115,71 C114,78 106,82 98,81 Z" fill="#7cc95a" stroke="#2c6b3a" stroke-width="2"/>
    <g class="lk-tail" style="transform-origin:82px 62px"><path d="M80,56 L108,66 L104,75 L78,70 Z" fill="#1a5ea8" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/><path d="M86,62 L104,69" stroke="#6fd6ee" stroke-width="1.8" stroke-linecap="round"/></g>
    <path d="${body}" fill="url(#${i}o)" stroke="${L}" stroke-width="2.8"/>
    <path d="M42,62 q3,3 6,0 M50,68 q3,3 6,0 M46,74 q3,3 6,0" fill="none" stroke="#b8451c" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
    <g class="lk-fin" style="transform-origin:58px 44px"><path d="M55,42 C72,38 90,49 97,68 C84,74 66,71 58,60 C54,54 53,47 55,42 Z" fill="url(#${i}b)" stroke="${L}" stroke-width="2.6" stroke-linejoin="round"/><path d="M64,58 C72,65 82,67 91,66 M67,51 C74,57 81,60 88,60" fill="none" stroke="#0f4c86" stroke-width="1.9" stroke-linecap="round" opacity=".65"/><g fill="#c6fbff"><circle cx="64" cy="48" r="1.7"/><circle cx="71" cy="49" r="1.6"/><circle cx="62" cy="54" r="1.5"/><circle cx="78" cy="54" r="1.5"/></g></g>
    <path d="M53,80 L52,86 M62,80 L62,86" stroke="#e2562c" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M56,14 C62,6 71,4 78,7 C74,10 74,12 77,15 C72,15 70,18 70,22 Z" fill="#1fb4d4" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M27,31 L1,38 C0,39.4 1,40.6 3,40.6 L28,43 Z" fill="#33405e" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/><path d="M3,40 L28,38" stroke="#0e1f38" stroke-width="1.5"/><path d="M9,41.4 L27,43 L28,39.6 Z" fill="#f08a4a"/><path d="M8,36.8 L25,32.4" stroke="#8fa3c8" stroke-width="1.5" stroke-linecap="round"/>
    <path d="${head}" fill="url(#${i}b)"/>
    <g clip-path="url(#${i}h)"><path d="M20,42 C32,36 48,40 55,47 C52,58 34,60 24,52 Z" fill="url(#${i}o)"/><path d="M55,42 C60,36 68,37 72,41 C70,50 61,54 52,52 C56,49 57,45 55,42 Z" fill="#fffaf0"/><path d="M27,24 C34,13 48,11 58,16 C46,16 36,21 31,29 Z" fill="#fff" opacity=".6"/><g fill="#c6fbff"><circle cx="50" cy="20" r="1.6"/><circle cx="57" cy="23" r="1.6"/><circle cx="62" cy="29" r="1.5"/><circle cx="55" cy="30" r="1.4"/></g></g>
    <path d="${head}" fill="none" stroke="${L}" stroke-width="2.8"/>
    ${lookEye(39, 32, 7.6, "#a86a3a", "#4a2614", "#35c3dc", L)}`;
  }
};
let lookMonId = 0;
function LookMon({ monKey, size, flip, idle }) {
  const id = useRef(0);
  if (!id.current) id.current = "lk" + ++lookMonId + "_";
  // Winzige Bilder (Teamleiste) ohne Bewegung
  const live = idle && size >= 40;
  return React.createElement("div", {
    style: { display: "inline-flex", alignItems: "center", justifyContent: "center", transform: flip ? "scaleX(-1)" : "none" }
  }, React.createElement("svg", {
    viewBox: "0 0 120 96", width: size, className: live ? "lk-live" : "lk-still", style: { overflow: "visible", display: "block" },
    dangerouslySetInnerHTML: { __html: MON_ART[monKey](id.current) }
  }));
}
const LOOK_CSS = `
.lk-eye{transform:scaleY(0);transform-box:fill-box;transform-origin:50% 0}
.lk-live .lk-eye{animation:lkBlink 4.6s infinite}
.lk-live .lk-tail{animation:lkTail .9s ease-in-out infinite alternate}
.lk-live .lk-fin{animation:lkFin 1.15s ease-in-out infinite alternate}
@keyframes lkBlink{0%,94%,100%{transform:scaleY(0)}96%,98%{transform:scaleY(1)}}
@keyframes lkTail{from{transform:rotate(-7deg) scaleX(1.03)}to{transform:rotate(8deg) scaleX(.93)}}
@keyframes lkFin{from{transform:rotate(-5deg)}to{transform:rotate(11deg)}}
@keyframes lkRing{from{transform:scale(.55);opacity:.95}to{transform:scale(1.25);opacity:0}}
@media (prefers-reduced-motion:reduce){.lk-live *{animation:none!important}}
.lk-btn{font:600 calc(15px * var(--ts,1))/1.3 ${TXT_FONT};min-height:46px;padding:8px 10px;border-radius:14px;border:2px solid #233a63;color:#1d2c4d;box-shadow:0 3px 0 #233a63;cursor:pointer;flex:1}
.lk-btn:active{transform:translateY(2px);box-shadow:0 1px 0 #233a63}.lk-btn:disabled{filter:saturate(.45) brightness(.88);cursor:default}`;
