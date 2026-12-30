/* ───── TAGESZEIT (v3): Färbung nach der echten Uhrzeit des Geräts ───── */
function dayPhase(d) {
  const h = (d || new Date()).getHours();
  if (h >= 22 || h < 5) return { name: "Nacht", ico: "🌙", rgb: "6,12,48", a: .5 };
  if (h < 8) return { name: "Morgenrot", ico: "🌅", rgb: "251,146,60", a: .16 };
  if (h < 17) return { name: "Tag", ico: "☀️", rgb: "0,0,0", a: 0 };
  if (h < 20) return { name: "Abendrot", ico: "🌇", rgb: "249,115,22", a: .2 };
  return { name: "Dämmerung", ico: "🌆", rgb: "30,27,75", a: .34 };
}
function drawDayNight(ctx, W, H, px, py, hudY) {
  const ph = dayPhase();
  if (ph.a > 0) {
    // Mitte um den Spieler bleibt heller (wie Laternenlicht), Ränder werden dunkler
    const g = ctx.createRadialGradient(px, py, 36, px, py, Math.max(W, H) * .75);
    g.addColorStop(0, `rgba(${ph.rgb},${ph.a * .3})`);
    g.addColorStop(1, `rgba(${ph.rgb},${ph.a})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  let lbl = ph.ico + " " + ph.name;
  try { if (ph.name === "Nacht" || ph.name === "Dämmerung") { const mp = moonPhase(); lbl += " · " + mp.ico + (mp.full ? " Vollmond" : ""); } } catch (e) {}
  ctx.font = "bold 9px monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const tw = ctx.measureText(lbl).width;
  ctx.fillStyle = "rgba(2,12,24,.78)";
  ctx.fillRect(8, hudY, tw + 12, 16);
  ctx.fillStyle = "#e0f2fe";
  ctx.fillText(lbl, 14, hudY + 8);
}


/* ───── WETTER (v4): deterministisch je Datum + 3-Stunden-Block, Anzeige unter der Tageszeit ───── */
function weatherNow(d) {
  d = d || new Date();
  const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const blk = Math.floor(d.getHours() / 3);
  const h = ((seed * 8 + blk) * 2654435761 >>> 0) % 100;
  if (h < 45) return { id: "klar", name: "Klar", ico: "🌤️" };
  if (h < 70) return { id: "wolken", name: "Wolken", ico: "☁️" };
  // v27: im Winter (Dez–Feb) fällt ein Teil des Niederschlags als Schnee
  const winter = d.getMonth() === 11 || d.getMonth() <= 1;
  if (winter && h >= 78 && h < 90) return { id: "schnee", name: "Schnee", ico: "❄️" };
  if (h < 90) return { id: "regen", name: "Regen", ico: "🌧️" };
  return { id: "nebel", name: "Nebel", ico: "🌫️" };
}
/* WETTER-GÄSTE (v7): zusätzliche Arten je nach Wetterlage */
const WEATHER_GUESTS = {
  klar: ["libella", "ringelli"],
  wolken: ["moewix"],
  regen: ["wurmli", "schnecki"],
  nebel: ["krebsor", "aalwyn"],
  schnee: []
};
function weatherGuests() {
  try { return WEATHER_GUESTS[weatherNow().id] || []; } catch (e) { return []; }
}
/* TAGESZEIT-GÄSTE (v11): zusätzliche Arten je nach Tageszeit (Phasen aus dayPhase) */
const TIME_GUESTS = {
  "Morgenrot": ["haubi"],
  "Tag": ["saeglino"],
  "Abendrot": ["laeufi"],
  "Dämmerung": ["zanderan"],
  "Nacht": ["welsio"]
};
const TIME_ICO = { "Morgenrot": "🌅", "Tag": "☀️", "Abendrot": "🌇", "Dämmerung": "🌆", "Nacht": "🌙" };
function timeGuests() {
  try {
    // v31: in Vollmondnächten (Dämmerung/Nacht) sind alle Tageszeit-Gäste unterwegs
    if (isMoonNight()) return [...new Set(Object.keys(TIME_GUESTS).reduce((a, ph) => a.concat(TIME_GUESTS[ph]), []))];
    return TIME_GUESTS[dayPhase().name] || [];
  } catch (e) { return []; }
}
/* MONDPHASEN (v31): astronomisch genähert (synodischer Monat ab Neumond 6.1.2000) */
const MOON_SYN = 29.530588853;
const MOON_NAMES = [["🌑", "Neumond"], ["🌒", "Zunehmende Sichel"], ["🌓", "Erstes Viertel"], ["🌔", "Zunehmender Mond"], ["🌕", "Vollmond"], ["🌖", "Abnehmender Mond"], ["🌗", "Letztes Viertel"], ["🌘", "Abnehmende Sichel"]];
function moonAge(d) {
  const t = (d || new Date()).getTime() / 864e5 - 10962.76; // Tage seit Neumond 6.1.2000 18:14 UTC
  return ((t % MOON_SYN) + MOON_SYN) % MOON_SYN;
}
function moonPhase(d) {
  const age = moonAge(d);
  const full = Math.abs(age - MOON_SYN / 2) < 1.5;
  const idx = full ? 4 : Math.floor((age / MOON_SYN) * 8 + 0.5) % 8;
  const toFull = age < MOON_SYN / 2 ? MOON_SYN / 2 - age : MOON_SYN * 1.5 - age;
  return { ico: MOON_NAMES[idx][0], name: MOON_NAMES[idx][1], full, daysToFull: Math.max(0, Math.round(toFull)) };
}
function isMoonNight(d) {
  const n = dayPhase(d).name;
  return moonPhase(d).full && (n === "Nacht" || n === "Dämmerung");
}
/* Seebuch-Filter (v20): Arten, die gerade als Wetter- oder Tageszeit-Gast auftauchen */
function dexNowKeys() {
  return weatherGuests().concat(timeGuests());
}
/* SILVESTER-FEUERWERK (v56) */
const NY_PERLEN = 50;
const isFireworkTime = d => { d = d || new Date(); return (d.getMonth() === 11 && d.getDate() === 31 && d.getHours() >= 18) || (d.getMonth() === 0 && d.getDate() === 1 && d.getHours() < 4); };
const nyGiftYear = d => { d = d || new Date(); if (d.getMonth() === 11 && d.getDate() === 31) return d.getFullYear() + 1; if (d.getMonth() === 0 && d.getDate() <= 2) return d.getFullYear(); return 0; };
const FW_COLS = ["#f87171", "#fbbf24", "#4ade80", "#60a5fa", "#e879f9", "#f9fafb"];
function drawFireworks(ctx, W, H, fr, hudY) {
  if (!isFireworkTime()) return;
  const P = 150, rnd = n => { const v = Math.sin(n * 78.233) * 43758.5453; return v - Math.floor(v); };
  for (let i = 0; i < 4; i++) {
    const t0 = fr + i * 41, cyc = Math.floor(t0 / P), t = t0 % P;
    const seed = cyc * 7 + i * 13;
    const x = W * (.12 + rnd(seed) * .76), y = (hudY || 0) + H * (.12 + rnd(seed + 1) * .25);
    const col = FW_COLS[Math.floor(rnd(seed + 2) * FW_COLS.length)];
    if (t < 45) {
      const k = t / 45, yy = H - (H - y) * k;
      ctx.fillStyle = "rgba(255,237,213,.9)";
      ctx.fillRect(x - 1, yy, 2, 6);
    } else if (t < 120) {
      const k = (t - 45) / 75, r = 6 + k * (34 + rnd(seed + 3) * 26);
      const al = Math.max(0, 1 - k);
      if (k < .15) { ctx.globalAlpha = (.15 - k) * 2; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2); ctx.fill(); }
      ctx.shadowColor = col;
      ctx.shadowBlur = 10;
      for (let j = 0; j < 28; j++) {
        const a = j / 28 * Math.PI * 2, rr = r * (j % 2 ? .72 : 1);
        const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr + k * k * 16;
        ctx.globalAlpha = al * .45;
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a) * rr * .6, y + Math.sin(a) * rr * .6 + k * k * 10);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.globalAlpha = al;
        ctx.fillStyle = j % 3 ? col : "#fff";
        ctx.beginPath();
        ctx.arc(px, py, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    }
  }
}
function drawWeather(ctx, W, H, fr, hudY) {
  const w = weatherNow();
  if (w.id === "wolken") {
    ctx.fillStyle = "rgba(30,41,59,.14)";
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 4; i++) {
      const x = ((fr * .25 + i * W * .33) % (W + 240)) - 120;
      const y = H * (.18 + i * .2);
      ctx.fillStyle = "rgba(15,23,42,.10)";
      ctx.beginPath();
      ctx.ellipse(x, y, 90, 34, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (w.id === "regen") {
    ctx.fillStyle = "rgba(30,41,59,.24)";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(186,230,253,.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 110; i++) {
      const x = ((i * 97 + fr * 2.2) % (W + 60)) - 30;
      const y = ((i * 61 + fr * 9) % (H + 30)) - 15;
      ctx.moveTo(x, y);
      ctx.lineTo(x - 3, y + 11);
    }
    ctx.stroke();
  } else if (w.id === "schnee") {
    ctx.fillStyle = "rgba(226,232,240,.13)";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,.9)";
    const rnd = n => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };
    for (let i = 0; i < 90; i++) {
      const sp = .5 + rnd(i + .3) * 1.1;
      const sway = Math.sin(fr * .03 + i * 1.7) * 6;
      const x = ((rnd(i) * (W + 40) + fr * .35) % (W + 40)) - 20 + sway;
      const y = ((rnd(i + .7) * (H + 20) + fr * sp) % (H + 20)) - 10;
      const r = .9 + sp * .9;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (w.id === "nebel") {
    for (let i = 0; i < 3; i++) {
      const x = ((fr * (.15 + i * .06) + i * 200) % (W + 400)) - 200;
      const g = ctx.createLinearGradient(x, 0, x + 400, 0);
      g.addColorStop(0, "rgba(226,232,240,0)");
      g.addColorStop(.5, "rgba(226,232,240,.2)");
      g.addColorStop(1, "rgba(226,232,240,0)");
      ctx.fillStyle = g;
      ctx.fillRect(x, H * (.1 + i * .3), 400, H * .35);
    }
    ctx.fillStyle = "rgba(203,213,225,.15)";
    ctx.fillRect(0, 0, W, H);
  }
  const lbl = w.ico + " " + w.name;
  ctx.font = "bold 9px monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const tw = ctx.measureText(lbl).width;
  ctx.fillStyle = "rgba(2,12,24,.78)";
  ctx.fillRect(8, hudY + 18, tw + 12, 16);
  ctx.fillStyle = "#e0f2fe";
  ctx.fillText(lbl, 14, hudY + 26);
}

