
/* ═══════════════════════════════════════════════════ KAMPF-KULISSE ═══ */
/* Ortsabhängiger, animierter Hintergrund hinter dem Kampf-UI. */
/* ═══════════════════════════════════════════════════ BILDSCHIRM-ÜBERGANG ═══ */
function ScreenTransition({
  trans,
  onCovered,
  onDone
}) {
  const {
    kind,
    phase
  } = trans;
  useEffect(() => {
    // "in" = zudecken, danach Bildschirm wechseln; "out" = wieder aufdecken
    const dur = kind === "battle" ? phase === "in" ? 620 : 380 : phase === "in" ? 260 : 300;
    const id = setTimeout(() => {
      phase === "in" ? onCovered() : onDone();
    }, dur);
    return () => clearTimeout(id);
  }, [kind, phase]);
  if (kind === "battle") {
    // Kampfstart: Blitze + zulaufende Balken
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 900,
        pointerEvents: "none",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("style", null, `
          @keyframes bFlash{0%,100%{opacity:0}20%{opacity:.85}40%{opacity:.15}60%{opacity:.7}80%{opacity:.1}}
          @keyframes barIn{from{transform:scaleX(0)}to{transform:scaleX(1)}}
          @keyframes barOut{from{transform:scaleX(1)}to{transform:scaleX(0)}}
        `), phase === "in" && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        inset: 0,
        background: "#e0f2fe",
        animation: "bFlash .6s ease-out forwards"
      }
    }), [...Array(7)].map((_, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        position: "absolute",
        left: 0,
        right: 0,
        top: `${i * (100 / 7)}%`,
        height: `${100 / 7 + 0.6}%`,
        background: "#020c18",
        transformOrigin: i % 2 ? "right" : "left",
        animation: `${phase === "in" ? "barIn" : "barOut"} ${phase === "in" ? .42 : .34}s ease-${phase === "in" ? "in" : "out"} forwards`,
        animationDelay: `${(phase === "in" ? i : 6 - i) * 0.035}s`,
        transform: phase === "in" ? "scaleX(0)" : "scaleX(1)"
      }
    })));
  }
  // Sanftes Abblenden für Karte/Stadt/Menüs
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 900,
      pointerEvents: "none",
      background: "#020c18",
      animation: `${phase === "in" ? "fadeIn" : "fadeOut"} ${phase === "in" ? .26 : .3}s ease-${phase === "in" ? "in" : "out"} forwards`,
      opacity: phase === "in" ? 0 : 1
    }
  }, /*#__PURE__*/React.createElement("style", null, `@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes fadeOut{from{opacity:1}to{opacity:0}}`));
}
function BattleBackdrop({
  scene
}) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let raf,
      fr = 0;
    const resize = () => {
      cv.width = cv.clientWidth;
      cv.height = cv.clientHeight;
    };
    resize();
    const onR = () => resize();
    window.addEventListener("resize", onR);
    const ctx = cv.getContext("2d");
    const PAL = {
      lake: {
        sky: ["#0b2f52", "#134b73"],
        sun: "#7dd3fc",
        water: ["#0b4f7e", "#062f4d"],
        land: "#1a6b34"
      },
      harbor: {
        sky: ["#0a2540", "#1b3f5e"],
        sun: "#93c5fd",
        water: ["#0d4468", "#062b45"],
        land: "#3f4756"
      },
      arena: {
        sky: ["#2a1206", "#4a220c"],
        sun: "#fbbf24",
        water: null,
        land: "#7c2d12"
      },
      deep: {
        sky: ["#03121f", "#062033"],
        sun: "#22d3ee",
        water: ["#062033", "#010a12"],
        land: null
      },
      night: {
        sky: ["#050b1c", "#0b1836"],
        sun: "#a5b4fc",
        water: ["#08263f", "#04121f"],
        land: "#123d2a"
      }
    };
    const P = PAL[scene] || PAL.lake;
    const loop = () => {
      fr++;
      const W = cv.width,
        H = cv.height;
      if (!W || !H) {
        raf = requestAnimationFrame(loop);
        return;
      }
      // Himmel
      const g = ctx.createLinearGradient(0, 0, 0, H * .62);
      g.addColorStop(0, P.sky[0]);
      g.addColorStop(1, P.sky[1]);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      // Sterne (nachts / Tiefsee)
      if (scene === "night" || scene === "deep") {
        for (let i = 0; i < 26; i++) {
          const h = i * 2654435761 >>> 0;
          const x = h % W,
            y = (h >> 7) % Math.round(H * .5);
          const tw = .35 + Math.sin(fr * .05 + i) * .3;
          ctx.fillStyle = `rgba(226,240,255,${Math.max(0, tw)})`;
          ctx.fillRect(x, y, 2, 2);
        }
      }
      // Sonne / Mond / Leuchten
      const cx = W * .76,
        cy = H * .2;
      ctx.fillStyle = P.sun;
      ctx.globalAlpha = .18;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(W, H) * .16, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = .75;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(W, H) * .065, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      if (scene === "arena") {
        // Arena: Ränge + Fackeln statt Wasser
        ctx.fillStyle = "#3f1d0a";
        ctx.fillRect(0, H * .34, W, H * .66);
        ctx.fillStyle = "#5a2b10";
        for (let r = 0; r < 3; r++) ctx.fillRect(0, H * .34 + r * H * .09, W, H * .055);
        for (let i = 0; i < 6; i++) {
          const fx = W * (.08 + i * .17),
            fy = H * .36;
          const fl = .55 + Math.sin(fr * .13 + i * 1.7) * .4;
          ctx.fillStyle = "#57534e";
          ctx.fillRect(fx - 2, fy, 4, H * .1);
          ctx.fillStyle = `rgba(251,146,60,${fl})`;
          ctx.beginPath();
          ctx.ellipse(fx, fy - 4, 5, 9 + Math.sin(fr * .2 + i) * 2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(253,224,71,${fl * .9})`;
          ctx.beginPath();
          ctx.ellipse(fx, fy - 3, 2.5, 5, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = P.land;
        ctx.fillRect(0, H * .66, W, H * .34);
        ctx.fillStyle = "rgba(0,0,0,.18)";
        for (let i = 0; i < W; i += 18) ctx.fillRect(i, H * .66, 9, H * .34);
      } else {
        // Ferne Uferlinie / Berge
        if (P.land) {
          ctx.fillStyle = "rgba(12,40,30,.85)";
          ctx.beginPath();
          ctx.moveTo(0, H * .56);
          for (let x = 0; x <= W; x += W / 8) {
            const hgt = H * .56 - (Math.sin(x * .006 + 2) * H * .05 + H * .04);
            ctx.lineTo(x, hgt);
          }
          ctx.lineTo(W, H * .62);
          ctx.lineTo(0, H * .62);
          ctx.closePath();
          ctx.fill();
        }
        // Wasserfläche
        if (P.water) {
          const wg = ctx.createLinearGradient(0, H * .6, 0, H);
          wg.addColorStop(0, P.water[0]);
          wg.addColorStop(1, P.water[1]);
          ctx.fillStyle = wg;
          ctx.fillRect(0, H * .6, W, H * .4);
          // Lichtreflex-Bahn unter der Sonne
          ctx.fillStyle = P.sun;
          for (let i = 0; i < 9; i++) {
            const yy = H * .63 + i * (H * .04);
            const ww = W * .16 * (1 - i * .07) + Math.sin(fr * .06 + i) * 7;
            ctx.globalAlpha = .14 - i * .012;
            if (ctx.globalAlpha > 0) ctx.fillRect(cx - ww / 2, yy, ww, 2.5);
          }
          ctx.globalAlpha = 1;
          // Wellenlinien
          ctx.strokeStyle = "rgba(147,197,253,.16)";
          ctx.lineWidth = 2;
          for (let i = 0; i < 5; i++) {
            const yy = H * .64 + i * (H * .07);
            ctx.beginPath();
            for (let x = 0; x <= W; x += 8) ctx.lineTo(x, yy + Math.sin(x * .03 + fr * .04 + i) * 2.5);
            ctx.stroke();
          }
        }
        // Aufsteigende Blasen in der Tiefsee
        if (scene === "deep") {
          for (let i = 0; i < 14; i++) {
            const h = i * 2246822519 >>> 0;
            const x = h % W;
            const y = H - (fr * 1.1 + (h >> 5) % H) % (H * 1.05);
            const r = 1.5 + h % 3;
            ctx.fillStyle = "rgba(165,243,252,.30)";
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      // Vignette für Fokus aufs UI
      const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .25, W / 2, H / 2, Math.max(W, H) * .72);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, "rgba(2,8,18,.72)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onR);
    };
  }, [scene]);
  return /*#__PURE__*/React.createElement("canvas", {
    ref: ref,
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      zIndex: 0,
      pointerEvents: "none"
    }
  });
}
