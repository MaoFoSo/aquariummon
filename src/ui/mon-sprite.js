
/* ═══════════════════════════════════════════════════ MONSTER SPRITES ═══ */
function MonSprite({
  monKey,
  size = 80,
  flip = false,
  idle = false
}) {
  if (LOOK.on && MON_ART[monKey]) return React.createElement(LookMon, { monKey, size, flip, idle });
  const EB = MONS[monKey]?.base;
  if (EB) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        display: "inline-flex",
        filter: `hue-rotate(${MONS[monKey].hue || 0}deg) saturate(1.45) contrast(1.08) drop-shadow(0 0 ${Math.max(3, size * .08)}px #fde047aa)`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        transform: "scale(1.14)"
      }
    }, /*#__PURE__*/React.createElement(MonSprite, {
      monKey: EB,
      size: size,
      flip: flip,
      idle: idle
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        top: -size * .12,
        left: "50%",
        transform: "translateX(-50%)",
        fontSize: Math.max(8, size * .2),
        filter: "hue-rotate(0deg) drop-shadow(0 0 3px #fde047)",
        pointerEvents: "none"
      }
    }, "👑"));
  }
  const gid = `mg_${monKey}_${size}`;
  const sp = {
    karpfi: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 72",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
      id: gid,
      cx: "38%",
      cy: "40%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#60a5fa"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#1d4ed8"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M72,22 L94,12 L97,37 L94,60 L72,50 Z",
      fill: "#f97316",
      stroke: "#c2410c",
      strokeWidth: "1.2"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "44",
      cy: "37",
      rx: "30",
      ry: "21",
      fill: `url(#${gid})`,
      stroke: "#1e3a8a",
      strokeWidth: "1.5"
    }), [[18, 24], [30, 24], [42, 24], [54, 26], [18, 34], [30, 34], [42, 34], [54, 35]].map(([x, y], i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: `M${x},${y} a7,5 0 0,1 13,0`,
      fill: "none",
      stroke: "#93c5fd",
      strokeWidth: "1",
      opacity: "0.6"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M26,17 Q44,2 62,17",
      fill: "#f97316",
      fillOpacity: "0.9",
      stroke: "#c2410c",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "42",
      cy: "52",
      rx: "18",
      ry: "6",
      fill: "#bfdbfe",
      opacity: "0.45"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M30,54 Q20,66 14,60",
      fill: "#fbbf24",
      stroke: "#d97706",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "33",
      r: "7.5",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "33",
      r: "6.5",
      fill: "#fbbf24"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "33",
      r: "3.8",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "18.2",
      cy: "31.2",
      r: "1.5",
      fill: "white"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14,41 Q6,46 2,54",
      fill: "none",
      stroke: "#fbbf24",
      strokeWidth: "2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14,43 Q5,49 1,58",
      fill: "none",
      stroke: "#fbbf24",
      strokeWidth: "2",
      strokeLinecap: "round"
    })),
    hechtus: /*#__PURE__*/React.createElement("svg", {
      viewBox: "-4 4 108 58",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#166534"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "50%",
      stopColor: "#16a34a"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#bbf7d0"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M86,22 L102,12 L100,30 Z",
      fill: "#4ade80",
      stroke: "#16a34a",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M86,42 L102,36 L100,52 Z",
      fill: "#4ade80",
      stroke: "#16a34a",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M0,32 Q10,16 50,16 Q86,16 92,32 Q86,48 50,48 Q10,48 0,32 Z",
      fill: `url(#${gid})`,
      stroke: "#14532d",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M2,25 Q50,12 90,25",
      fill: "none",
      stroke: "#14532d",
      strokeWidth: "10",
      opacity: "0.45"
    }), [[26, 20], [38, 18], [52, 20], [64, 21], [36, 36], [52, 38]].map(([x, y], i) => /*#__PURE__*/React.createElement("ellipse", {
      key: i,
      cx: x,
      cy: y,
      rx: "3.5",
      ry: "2.5",
      fill: "#14532d",
      opacity: "0.5"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M64,16 Q72,6 80,16",
      fill: "#4ade80",
      stroke: "#16a34a",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M64,48 Q72,58 80,48",
      fill: "#4ade80",
      stroke: "#16a34a",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M0,32 L-4,28 L-4,36 Z",
      fill: "#16a34a",
      stroke: "#14532d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "-2",
      y1: "29",
      x2: "1",
      y2: "27.5",
      stroke: "white",
      strokeWidth: "1.2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "1",
      y1: "29.5",
      x2: "3.5",
      y2: "28",
      stroke: "white",
      strokeWidth: "1.2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "13",
      cy: "26",
      r: "6.5",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "13",
      cy: "26",
      r: "5.5",
      fill: "#fde047"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "13",
      cy: "26",
      rx: "2.2",
      ry: "3.8",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "11.5",
      cy: "24.5",
      r: "1.1",
      fill: "white"
    })),
    barschi: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 74",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
      id: gid,
      cx: "42%",
      cy: "43%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#ca8a04"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#713f12"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M74,20 L96,12 L98,37 L96,62 L74,54 Z",
      fill: "#ea580c",
      stroke: "#9a3412",
      strokeWidth: "1.2"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "45",
      cy: "37",
      rx: "31",
      ry: "23",
      fill: `url(#${gid})`,
      stroke: "#713f12",
      strokeWidth: "1.5"
    }), [18, 26, 34, 42, 50, 58, 66].map((x, i) => /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: x,
      y: 14,
      width: 4,
      height: 46,
      fill: "#1c1917",
      opacity: "0.45",
      rx: "2"
    })), /*#__PURE__*/React.createElement("polyline", {
      points: "14,14 18,7 22,13 26,5 30,10 34,3 38,9 42,14",
      fill: "none",
      stroke: "#dc2626",
      strokeWidth: "2",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "14",
      y1: "14",
      x2: "42",
      y2: "14",
      stroke: "#dc2626",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M46,14 Q58,5 68,14",
      fill: "#fbbf24",
      fillOpacity: "0.9",
      stroke: "#d97706",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M28,56 Q17,70 11,62",
      fill: "#f97316",
      stroke: "#ea580c",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "17",
      cy: "31",
      r: "8",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "17",
      cy: "31",
      r: "7",
      fill: "#ef4444"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "17",
      cy: "31",
      r: "4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15.2",
      cy: "29.2",
      r: "1.5",
      fill: "white"
    })),
    forellius: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 4 100 62",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#15803d"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "45%",
      stopColor: "#94a3b8"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#f1f5f9"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M76,22 L94,11 L92,30 Z",
      fill: "#94a3b8",
      stroke: "#64748b",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M76,46 L94,38 L92,54 Z",
      fill: "#94a3b8",
      stroke: "#64748b",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "43",
      cy: "34",
      rx: "33",
      ry: "19",
      fill: `url(#${gid})`,
      stroke: "#64748b",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12,34 Q43,37 74,34",
      fill: "none",
      stroke: "#ec4899",
      strokeWidth: "4.5",
      opacity: "0.9"
    }), [[20, 26], [30, 30], [24, 38], [38, 26], [46, 30], [54, 27], [36, 40], [52, 39], [60, 33]].map(([x, y], i) => /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: x,
      cy: y,
      r: "2.8",
      fill: "#0f172a",
      opacity: "0.65"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M24,15 Q40,3 56,15",
      fill: "#166534",
      fillOpacity: "0.9",
      stroke: "#14532d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "13",
      cy: "30",
      r: "7",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "13",
      cy: "30",
      r: "6",
      fill: "#a3e635"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "13",
      cy: "30",
      r: "3.5",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "11.5",
      cy: "28.5",
      r: "1.4",
      fill: "white"
    })),
    welsio: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 80",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
      id: gid,
      cx: "28%",
      cy: "38%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#4b5563"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#111827"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M22,16 Q50,11 82,20 L86,34 Q82,50 50,54 Q26,52 22,46 Z",
      fill: `url(#${gid})`,
      stroke: "#030712",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M0,22 Q8,13 22,16 L22,46 Q8,50 0,42 Z",
      fill: `url(#${gid})`,
      stroke: "#030712",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M34,11 Q44,3 52,11",
      fill: "#374151",
      stroke: "#1f2937",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M80,20 L96,13 L95,34 L96,50 L80,48 Z",
      fill: "#374151",
      stroke: "#1f2937",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "18",
      r: "5",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "18",
      r: "4",
      fill: "#6b7280"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "18",
      r: "2.2",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "7.8",
      cy: "17",
      r: "0.9",
      fill: "white"
    }), [[6, 28, 2, 45], [12, 28, 8, 45], [4, 36, 2, 49], [8, 38, 6, 51], [13, 38, 12, 51], [17, 37, 17, 51]].map(([x1, y1, x2, y2], i) => /*#__PURE__*/React.createElement("line", {
      key: i,
      x1: x1,
      y1: y1,
      x2: x2,
      y2: y2,
      stroke: "#9ca3af",
      strokeWidth: i < 2 ? 2.2 : 1.6,
      strokeLinecap: "round"
    }))),
    zanderan: /*#__PURE__*/React.createElement("svg", {
      viewBox: "-2 6 106 60",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#92400e"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "55%",
      stopColor: "#b45309"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#fef9c3"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M88,24 L104,13 L102,32 Z",
      fill: "#d97706",
      stroke: "#92400e",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M88,44 L104,38 L102,56 Z",
      fill: "#d97706",
      stroke: "#92400e",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M6,34 Q14,18 52,18 Q87,18 92,34 Q87,50 52,50 Q14,50 6,34 Z",
      fill: `url(#${gid})`,
      stroke: "#92400e",
      strokeWidth: "1.5"
    }), [30, 40, 50, 60, 70, 80].map((x, i) => /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: x,
      y: 18,
      width: 3.5,
      height: 32,
      fill: "#451a03",
      opacity: "0.32",
      rx: "1.5"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M6,34 L0,29 L0,39 Z",
      fill: "#b45309",
      stroke: "#92400e",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "20,18 24,10 28,17 32,8 36,15 40,18",
      fill: "none",
      stroke: "#fbbf24",
      strokeWidth: "2",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "20",
      y1: "18",
      x2: "40",
      y2: "18",
      stroke: "#fbbf24",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M52,18 Q62,9 72,18",
      fill: "#d97706",
      fillOpacity: "0.9",
      stroke: "#92400e",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "13",
      cy: "28",
      r: "7.5",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "13",
      cy: "28",
      r: "6.5",
      fill: "#f97316"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "13",
      cy: "28",
      rx: "2.5",
      ry: "4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "11.2",
      cy: "26.2",
      r: "1.3",
      fill: "white"
    })),
    walox: /*#__PURE__*/React.createElement("svg", {
      viewBox: "-4 0 116 72",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#0e7490"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "55%",
      stopColor: "#155e75"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#a5f3fc"
    })), /*#__PURE__*/React.createElement("radialGradient", {
      id: gid + "b",
      cx: "50%",
      cy: "40%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#67e8f9"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#0891b2"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M20,10 Q18,2 22,1 Q24,6 26,2 Q28,7 30,3 Q31,9 28,12",
      fill: "none",
      stroke: "#a5f3fc",
      strokeWidth: "2",
      strokeLinecap: "round",
      opacity: "0.85"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M92,34 Q108,18 112,24 Q104,34 110,40 Q112,50 96,40 Z",
      fill: "#0e7490",
      stroke: "#155e75",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,38 Q10,16 44,16 Q86,16 94,37 Q86,56 44,56 Q12,56 8,38 Z",
      fill: `url(#${gid})`,
      stroke: "#0c4a6e",
      strokeWidth: "1.6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14,44 Q44,62 88,44 Q80,57 44,57 Q16,57 14,44 Z",
      fill: "#cffafe",
      opacity: "0.55"
    }), [40, 44, 48, 52].map((y, i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: `M16,${y} Q30,${y + 5} 46,${y + 4}`,
      fill: "none",
      stroke: "#0c4a6e",
      strokeWidth: "0.8",
      opacity: "0.4"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M44,50 Q50,64 60,60 Q54,52 52,48 Z",
      fill: "#0e7490",
      stroke: "#155e75",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M60,16 Q66,6 72,17",
      fill: "#0e7490",
      stroke: "#155e75",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "34",
      r: "6.5",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "34",
      r: "5.3",
      fill: `url(#${gid + "b"})`
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "34",
      r: "2.6",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "18.3",
      cy: "32.3",
      r: "1.3",
      fill: "white"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,42 Q18,47 30,46",
      fill: "none",
      stroke: "#0c4a6e",
      strokeWidth: "1.4",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M44,12 l2,-6 l2,6 l6,2 l-6,2 l-2,6 l-2,-6 l-6,-2 z",
      fill: "#fde047",
      opacity: "0.9"
    })),
    koidrako: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 104 78",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#1e3a8a"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "55%",
      stopColor: "#2563eb"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#93c5fd"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M74,20 L98,6 L100,38 L98,66 L74,52 Z",
      fill: "#1d4ed8",
      stroke: "#1e3a8a",
      strokeWidth: "1.4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M70,14 Q84,2 92,14",
      fill: "#60a5fa",
      stroke: "#1e3a8a",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M70,58 Q84,70 92,58",
      fill: "#60a5fa",
      stroke: "#1e3a8a",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "44",
      cy: "38",
      rx: "32",
      ry: "23",
      fill: `url(#${gid})`,
      stroke: "#172554",
      strokeWidth: "1.6"
    }), [[16, 24], [28, 22], [40, 23], [52, 25], [18, 36], [30, 36], [42, 37], [54, 38]].map(([x, y], i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: `M${x},${y} a8,6 0 0,1 15,0`,
      fill: "none",
      stroke: "#bfdbfe",
      strokeWidth: "1.1",
      opacity: "0.6"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M20,15 L26,3 L32,14 L40,2 L46,14 L54,4 L60,15",
      fill: "none",
      stroke: "#facc15",
      strokeWidth: "2.5",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M24,60 Q16,74 9,66",
      fill: "#1d4ed8",
      stroke: "#1e3a8a",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "33",
      r: "9",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "33",
      r: "7.5",
      fill: "#facc15"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "20",
      cy: "33",
      rx: "3",
      ry: "5",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "17.6",
      cy: "30.6",
      r: "1.8",
      fill: "white"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12,42 Q2,48 -2,60",
      fill: "none",
      stroke: "#60a5fa",
      strokeWidth: "2.4",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14,44 Q4,52 0,64",
      fill: "none",
      stroke: "#60a5fa",
      strokeWidth: "2.4",
      strokeLinecap: "round"
    })),
    barrakoloss: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 104 80",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
      id: gid,
      cx: "42%",
      cy: "42%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#fbbf24"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "70%",
      stopColor: "#b45309"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#7c2d12"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M74,18 L98,8 L100,40 L98,66 L74,56 Z",
      fill: "#c2410c",
      stroke: "#7c2d12",
      strokeWidth: "1.4"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "44",
      cy: "40",
      rx: "33",
      ry: "25",
      fill: `url(#${gid})`,
      stroke: "#7c2d12",
      strokeWidth: "1.8"
    }), [16, 24, 32, 40, 48, 56, 64].map((x, i) => /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: x,
      y: 14,
      width: 5,
      height: 52,
      fill: "#451a03",
      opacity: "0.5",
      rx: "2"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M14,14 L20,2 L26,12 L32,0 L38,12 L44,2 L50,12 L56,3 L62,14",
      fill: "#f59e0b",
      stroke: "#b45309",
      strokeWidth: "1.5",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,40 L0,34 L2,40 L0,46 Z",
      fill: "#7c2d12"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12,50 L4,52 M12,54 L5,58",
      stroke: "#e5e7eb",
      strokeWidth: "2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M26,58 Q16,72 8,64",
      fill: "#c2410c",
      stroke: "#7c2d12",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "18",
      cy: "34",
      r: "9",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "18",
      cy: "34",
      r: "7.5",
      fill: "#ef4444"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "18",
      cy: "34",
      r: "4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15.8",
      cy: "31.8",
      r: "1.7",
      fill: "white"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M60,20 Q70,10 78,22",
      fill: "#f59e0b",
      stroke: "#b45309",
      strokeWidth: "1"
    })),
    salmorai: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 106 72",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#7f1d1d"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "50%",
      stopColor: "#ef4444"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#fecaca"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M78,18 L102,4 L98,26 Z",
      fill: "#dc2626",
      stroke: "#7f1d1d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M78,50 L102,42 L98,62 Z",
      fill: "#dc2626",
      stroke: "#7f1d1d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M6,34 Q14,16 50,16 Q86,16 92,34 Q86,52 50,52 Q14,52 6,34 Z",
      fill: `url(#${gid})`,
      stroke: "#7f1d1d",
      strokeWidth: "1.6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10,34 Q50,22 90,34",
      fill: "none",
      stroke: "#fca5a5",
      strokeWidth: "4",
      opacity: "0.8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M50,16 L58,4 L66,16 Z",
      fill: "#b91c1c",
      stroke: "#7f1d1d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M50,52 Q60,64 70,52",
      fill: "#dc2626",
      stroke: "#7f1d1d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M6,34 L-4,28 L-2,34 L-4,40 Z",
      fill: "#b91c1c",
      stroke: "#7f1d1d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "12",
      y: "30",
      width: "14",
      height: "5",
      fill: "#0f172a",
      opacity: "0.85",
      rx: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "17",
      cy: "32.5",
      r: "4.5",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "17",
      cy: "32.5",
      r: "3.3",
      fill: "#fde047"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "17",
      cy: "32.5",
      rx: "1.4",
      ry: "2.4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M28,50 L24,60 M34,51 L31,62 M40,51 L38,62",
      stroke: "#fca5a5",
      strokeWidth: "1.4",
      strokeLinecap: "round"
    })),
    hechtaris: /*#__PURE__*/React.createElement("svg", {
      viewBox: "-6 2 116 62",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#14532d"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "50%",
      stopColor: "#22c55e"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#dcfce7"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M88,20 L108,6 L104,30 Z",
      fill: "#16a34a",
      stroke: "#14532d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M88,44 L108,38 L104,60 Z",
      fill: "#16a34a",
      stroke: "#14532d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M0,32 Q8,14 52,14 Q92,14 96,32 Q92,50 52,50 Q8,50 0,32 Z",
      fill: `url(#${gid})`,
      stroke: "#052e16",
      strokeWidth: "1.6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M2,24 Q52,10 94,24",
      fill: "none",
      stroke: "#052e16",
      strokeWidth: "10",
      opacity: "0.45"
    }), [[26, 20], [38, 17], [52, 19], [66, 20], [36, 36], [54, 38], [70, 34]].map(([x, y], i) => /*#__PURE__*/React.createElement("ellipse", {
      key: i,
      cx: x,
      cy: y,
      rx: "4",
      ry: "2.8",
      fill: "#052e16",
      opacity: "0.5"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M40,14 L46,2 L52,13 L58,3 L64,14",
      fill: "none",
      stroke: "#fde047",
      strokeWidth: "2.4",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M60,50 Q70,62 80,50",
      fill: "#16a34a",
      stroke: "#14532d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M0,32 L-6,26 L-6,38 Z",
      fill: "#16a34a",
      stroke: "#052e16",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M-6,26 Q-3,32 -6,38",
      fill: "none",
      stroke: "#052e16",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "-4",
      y1: "27",
      x2: "0",
      y2: "25",
      stroke: "white",
      strokeWidth: "1.4",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "0",
      y1: "28",
      x2: "4",
      y2: "26",
      stroke: "white",
      strokeWidth: "1.4",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "-4",
      y1: "37",
      x2: "0",
      y2: "39",
      stroke: "white",
      strokeWidth: "1.4",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "14",
      cy: "25",
      r: "8",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "14",
      cy: "25",
      r: "6.6",
      fill: "#fde047"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "14",
      cy: "25",
      rx: "2.6",
      ry: "4.4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "23",
      r: "1.5",
      fill: "white"
    })),
    welsemoth: /*#__PURE__*/React.createElement("svg", {
      viewBox: "-2 0 108 84",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
      id: gid,
      cx: "30%",
      cy: "38%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#6d28d9"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "70%",
      stopColor: "#3b0764"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#1e1b4b"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M24,14 Q52,8 86,18 L92,34 Q88,54 52,58 Q28,56 24,48 Z",
      fill: `url(#${gid})`,
      stroke: "#0f0524",
      strokeWidth: "1.7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M0,20 Q8,10 24,14 L24,48 Q8,54 0,44 Z",
      fill: `url(#${gid})`,
      stroke: "#0f0524",
      strokeWidth: "1.7"
    }), [[18, 24], [32, 20], [46, 22], [60, 22], [72, 24], [26, 38], [46, 42], [66, 38]].map(([x, y], i) => /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: x,
      cy: y,
      r: 2.8 + i % 2,
      fill: "#c084fc",
      opacity: "0.55"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M32,8 Q46,-2 58,9",
      fill: "#4c1d95",
      stroke: "#2e1065",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M86,18 L102,10 L100,36 L102,56 L86,52 Z",
      fill: "#4c1d95",
      stroke: "#2e1065",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "10",
      cy: "17",
      r: "6",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "10",
      cy: "17",
      r: "4.8",
      fill: "#c084fc"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "10",
      cy: "17",
      r: "2.4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "8.6",
      cy: "15.8",
      r: "1",
      fill: "white"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M20,10 Q22,2 28,0",
      fill: "none",
      stroke: "#c084fc",
      strokeWidth: "2",
      strokeLinecap: "round"
    }), [[6, 30, 0, 52], [13, 30, 8, 54], [3, 38, -1, 58], [9, 40, 5, 60], [15, 40, 13, 60], [20, 38, 20, 58]].map(([x1, y1, x2, y2], i) => /*#__PURE__*/React.createElement("line", {
      key: i,
      x1: x1,
      y1: y1,
      x2: x2,
      y2: y2,
      stroke: "#d8b4fe",
      strokeWidth: i < 2 ? 2.6 : 1.8,
      strokeLinecap: "round"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M0,26 Q10,34 0,42",
      fill: "none",
      stroke: "#0f0524",
      strokeWidth: "2.2"
    })),
    zanderex: /*#__PURE__*/React.createElement("svg", {
      viewBox: "-4 2 114 66",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#7c2d12"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "50%",
      stopColor: "#ea580c"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#fed7aa"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M92,22 L110,6 L106,32 Z",
      fill: "#ea580c",
      stroke: "#7c2d12",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M92,46 L110,40 L106,64 Z",
      fill: "#ea580c",
      stroke: "#7c2d12",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M4,34 Q12,16 54,16 Q92,16 98,34 Q92,52 54,52 Q12,52 4,34 Z",
      fill: `url(#${gid})`,
      stroke: "#7c2d12",
      strokeWidth: "1.7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M6,25 Q54,11 96,25",
      fill: "none",
      stroke: "#431407",
      strokeWidth: "10",
      opacity: "0.45"
    }), [28, 40, 52, 64, 76].map((x, i) => /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: x,
      y: 16,
      width: 4.5,
      height: 36,
      fill: "#431407",
      opacity: "0.38",
      rx: "2"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M18,16 L24,4 L30,15 L36,2 L42,14 L48,4 L54,16",
      fill: "none",
      stroke: "#fbbf24",
      strokeWidth: "2.6",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M54,52 Q66,64 78,52",
      fill: "#ea580c",
      stroke: "#7c2d12",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M4,34 L-4,28 L-2,34 L-4,40 Z",
      fill: "#c2410c",
      stroke: "#7c2d12",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,42 L2,46 M14,44 L9,49",
      stroke: "white",
      strokeWidth: "1.6",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "16",
      cy: "28",
      r: "8.5",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "16",
      cy: "28",
      r: "7",
      fill: "#fbbf24"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "16",
      cy: "28",
      rx: "2.8",
      ry: "4.6",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "13.8",
      cy: "25.8",
      r: "1.6",
      fill: "white"
    })),
    schnecki: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 80",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
      id: gid,
      cx: "45%",
      cy: "40%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#fca5a5"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "55%",
      stopColor: "#dc2626"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#7f1d1d"
    }))), /*#__PURE__*/React.createElement("ellipse", {
      cx: "50",
      cy: "72",
      rx: "40",
      ry: "5",
      fill: "#000",
      opacity: "0.18"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,66 Q10,56 26,56 L78,58 Q92,60 94,68 Q90,72 70,72 L16,72 Q8,72 8,66 Z",
      fill: "#a8a29e",
      stroke: "#57534e",
      strokeWidth: "1.4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16,64 Q40,61 88,65",
      fill: "none",
      stroke: "#d6d3d1",
      strokeWidth: "1.5",
      opacity: "0.7"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "54",
      cy: "38",
      r: "27",
      fill: `url(#${gid})`,
      stroke: "#7f1d1d",
      strokeWidth: "1.8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M54,38 m-19,0 a19,19 0 1,1 38,0 a15,15 0 1,1 -30,0 a11,11 0 1,1 22,0 a7,7 0 1,1 -14,0 a3,3 0 1,1 6,0",
      fill: "none",
      stroke: "#7f1d1d",
      strokeWidth: "2.2"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "46",
      cy: "24",
      rx: "7",
      ry: "4",
      fill: "#fff",
      opacity: "0.35"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14,58 L10,38",
      stroke: "#78716c",
      strokeWidth: "3",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22,58 L22,40",
      stroke: "#78716c",
      strokeWidth: "3",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "10",
      cy: "37",
      r: "4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "22",
      cy: "39",
      r: "4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "36",
      r: "1.4",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "21",
      cy: "38",
      r: "1.4",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,66 Q14,70 20,66",
      fill: "none",
      stroke: "#57534e",
      strokeWidth: "1.2"
    })),
    velvetto: /*#__PURE__*/React.createElement("svg", {
      viewBox: "-4 0 110 70",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#1e3a8a"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "50%",
      stopColor: "#2563eb"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#93c5fd"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M22,34 Q26,16 52,16 Q76,16 82,30 Q86,40 80,48 Q72,54 60,52",
      fill: `url(#${gid})`,
      stroke: "#172554",
      strokeWidth: "1.6"
    }), [30, 40, 50, 60, 70].map((x, i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: `M${x},17 Q${x + 3},34 ${x - 2},50`,
      fill: "none",
      stroke: "#1e3a8a",
      strokeWidth: "1.2",
      opacity: "0.6"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M60,52 Q72,58 80,66 L90,60 Q84,52 80,48",
      fill: "#2563eb",
      stroke: "#172554",
      strokeWidth: "1.4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M80,66 L98,62 L94,70 Z M84,64 L100,56 L92,54 Z",
      fill: "#60a5fa",
      stroke: "#1e3a8a",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22,34 Q12,30 4,34 Q12,40 22,38 Z",
      fill: "#3b82f6",
      stroke: "#172554",
      strokeWidth: "1.2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,32 Q-2,14 -4,2",
      fill: "none",
      stroke: "#93c5fd",
      strokeWidth: "1.3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10,32 Q6,12 14,0",
      fill: "none",
      stroke: "#93c5fd",
      strokeWidth: "1.3"
    }), [34, 44, 54, 64].map((x, i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: `M${x},52 L${x - 4},64`,
      stroke: "#1e40af",
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })), /*#__PURE__*/React.createElement("circle", {
      cx: "22",
      cy: "28",
      r: "5",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "20.6",
      cy: "26.6",
      r: "1.7",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M38,20 Q52,17 68,21",
      fill: "none",
      stroke: "#dbeafe",
      strokeWidth: "2",
      opacity: "0.7"
    })),
    muschelix: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 78",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
      id: gid,
      cx: "50%",
      cy: "80%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#f5f5f4"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "60%",
      stopColor: "#a8a29e"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#57534e"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M8,50 Q12,14 50,10 Q88,14 92,50 Z",
      fill: `url(#${gid})`,
      stroke: "#44403c",
      strokeWidth: "1.8"
    }), [18, 30, 42, 50, 58, 70, 82].map((x, i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: `M50,48 L${x},${i === 3 ? 12 : 16 + Math.abs(3 - i) * 3}`,
      stroke: "#57534e",
      strokeWidth: "1.3",
      opacity: "0.7"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M8,50 Q50,70 92,50 Q88,62 50,66 Q12,62 8,50 Z",
      fill: "#78716c",
      stroke: "#44403c",
      strokeWidth: "1.6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22,50 Q50,58 78,50",
      fill: "#fef3c7",
      stroke: "#d6d3d1",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "50",
      cy: "52",
      r: "5.5",
      fill: "#fdf4ff",
      stroke: "#e9d5ff",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "48.4",
      cy: "50.4",
      r: "1.8",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "36",
      cy: "50",
      r: "3.6",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "64",
      cy: "50",
      r: "3.6",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "35",
      cy: "49",
      r: "1.2",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "63",
      cy: "49",
      r: "1.2",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M30,22 Q40,16 50,15",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "2",
      opacity: "0.5"
    })),
    wurmli: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 104 70",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#fbcfe8"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#db2777"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M92,54 Q80,30 64,46 Q50,62 36,40 Q24,20 12,34",
      fill: "none",
      stroke: "#9d174d",
      strokeWidth: "17",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M92,54 Q80,30 64,46 Q50,62 36,40 Q24,20 12,34",
      fill: "none",
      stroke: `url(#${gid})`,
      strokeWidth: "14",
      strokeLinecap: "round"
    }), [[78, 40], [68, 44], [56, 52], [44, 48], [34, 36], [24, 30]].map(([x, y], i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: `M${x - 3},${y - 6} Q${x},${y} ${x - 3},${y + 6}`,
      fill: "none",
      stroke: "#9d174d",
      strokeWidth: "1.3",
      opacity: "0.6"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M40,30 Q46,24 52,30",
      fill: "#f9a8d4",
      stroke: "#9d174d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "30",
      r: "3.4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "17",
      cy: "28",
      r: "3.4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "8.4",
      cy: "29",
      r: "1.1",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "16.4",
      cy: "27",
      r: "1.1",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,38 Q12,41 16,38",
      fill: "none",
      stroke: "#831843",
      strokeWidth: "1.4",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "60",
      cy: "66",
      rx: "34",
      ry: "3",
      fill: "#000",
      opacity: "0.15"
    })),
    moewix: /*#__PURE__*/React.createElement("svg", {
      viewBox: "-6 0 116 76",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#ffffff"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#cbd5e1"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M40,34 Q56,2 92,6 Q74,18 64,34 Z",
      fill: "#94a3b8",
      stroke: "#475569",
      strokeWidth: "1.4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M56,12 L86,8 M60,18 L80,14",
      stroke: "#1e293b",
      strokeWidth: "2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "46",
      cy: "44",
      rx: "30",
      ry: "16",
      fill: `url(#${gid})`,
      stroke: "#64748b",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M72,40 L100,34 L96,46 Z",
      fill: "#e2e8f0",
      stroke: "#64748b",
      strokeWidth: "1.2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M92,38 L100,34 L98,42 Z",
      fill: "#1e293b"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "34",
      r: "13",
      fill: `url(#${gid})`,
      stroke: "#64748b",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,34 L-6,38 L8,40 Z",
      fill: "#facc15",
      stroke: "#a16207",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "-1",
      cy: "38",
      r: "1.6",
      fill: "#dc2626"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15",
      cy: "31",
      r: "3.2",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "14",
      cy: "30",
      r: "1.1",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M11,27 L19,28",
      stroke: "#475569",
      strokeWidth: "1.6",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M40,58 L36,70 M50,58 L50,70",
      stroke: "#f59e0b",
      strokeWidth: "2.4",
      strokeLinecap: "round"
    })),
    haubi: /*#__PURE__*/React.createElement("svg", {
      viewBox: "-6 0 116 76",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#57534e"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "55%",
      stopColor: "#78716c"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#fafaf9"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M8,62 Q50,54 98,62",
      fill: "none",
      stroke: "#38bdf8",
      strokeWidth: "2",
      opacity: "0.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M26,44 Q30,26 62,28 Q94,30 98,50 Q86,62 56,62 Q30,62 26,44 Z",
      fill: `url(#${gid})`,
      stroke: "#292524",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M50,34 Q70,30 88,40",
      fill: "none",
      stroke: "#44403c",
      strokeWidth: "3",
      opacity: "0.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M28,44 L22,20 Q24,12 18,8",
      fill: "none",
      stroke: "#e7e5e4",
      strokeWidth: "8",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M28,44 L22,20 Q24,12 18,8",
      fill: "none",
      stroke: "#fafaf9",
      strokeWidth: "5",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "16",
      cy: "10",
      r: "9",
      fill: "#44403c",
      stroke: "#1c1917",
      strokeWidth: "1.3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12,2 L6,-4 M16,1 L16,-6 M20,2 L26,-3",
      stroke: "#b45309",
      strokeWidth: "2.6",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,12 Q10,18 18,18 Q14,14 12,12",
      fill: "#c2410c"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,11 L-6,13 L8,15 Z",
      fill: "#292524"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "13",
      cy: "9",
      r: "2.6",
      fill: "#dc2626"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12.4",
      cy: "8.4",
      r: "0.9",
      fill: "#fff"
    })),
    eisvogi: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 72",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#22d3ee"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#0369a1"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M4,63 Q50,57 96,59",
      fill: "none",
      stroke: "#78350f",
      strokeWidth: "4",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M24,40 L6,50 L11,55 L28,46 Z",
      fill: "#0e7490",
      stroke: "#164e63",
      strokeWidth: "1.2"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "42",
      cy: "39",
      rx: "21",
      ry: "15",
      fill: `url(#${gid})`,
      stroke: "#0c4a6e",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "47",
      cy: "47",
      rx: "14",
      ry: "8",
      fill: "#f97316"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M28,33 Q44,24 57,36 Q45,46 28,41 Z",
      fill: "#0284c7",
      stroke: "#075985",
      strokeWidth: "1.2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "38",
      cy: "33",
      r: "1.3",
      fill: "#a5f3fc"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "45",
      cy: "35",
      r: "1.3",
      fill: "#a5f3fc"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "41",
      cy: "38",
      r: "1.1",
      fill: "#a5f3fc"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M44,54 L43,61 M51,54 L51,61",
      stroke: "#ea580c",
      strokeWidth: "2.2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "64",
      cy: "26",
      r: "13",
      fill: `url(#${gid})`,
      stroke: "#0c4a6e",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "59",
      cy: "19",
      r: "1.1",
      fill: "#a5f3fc"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "64",
      cy: "16",
      r: "1.1",
      fill: "#a5f3fc"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "69",
      cy: "17",
      r: "1.1",
      fill: "#a5f3fc"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "65",
      cy: "30",
      rx: "6.5",
      ry: "3.6",
      fill: "#fb923c"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "59",
      cy: "35",
      rx: "4",
      ry: "2.4",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M74,23 L99,28 L74,31 Z",
      fill: "#1c1917",
      stroke: "#0c0a09",
      strokeWidth: "0.8",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "69",
      cy: "23",
      r: "2.7",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "69.9",
      cy: "22.2",
      r: "0.9",
      fill: "#fff"
    })),
    quappo: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 60",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#6b5a2a"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#d6b25e"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M44,17 Q66,12 87,24 L87,28 Q66,21 44,23 Z",
      fill: "#57471f",
      stroke: "#3f3212",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M50,41 Q70,46 87,35 L87,32 Q68,40 50,37 Z",
      fill: "#57471f",
      stroke: "#3f3212",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M28,18 Q34,9 41,18 Z",
      fill: "#57471f",
      stroke: "#3f3212",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M86,25 Q100,20 98,30 Q100,40 86,35 Z",
      fill: "#57471f",
      stroke: "#3f3212",
      strokeWidth: "1.2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M7,30 Q9,16 30,17 Q60,18 89,29 Q60,42 30,43 Q9,44 7,30 Z",
      fill: `url(#${gid})`,
      stroke: "#3f3212",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "36",
      cy: "38",
      rx: "20",
      ry: "3.6",
      fill: "#f1e2ae",
      opacity: ".7"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "34",
      cy: "24",
      rx: "4",
      ry: "2.4",
      fill: "#3f3212",
      opacity: ".55"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "47",
      cy: "28",
      rx: "3.2",
      ry: "2",
      fill: "#3f3212",
      opacity: ".55"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "58",
      cy: "23",
      rx: "3.6",
      ry: "2.2",
      fill: "#3f3212",
      opacity: ".55"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "68",
      cy: "29",
      rx: "3",
      ry: "1.8",
      fill: "#3f3212",
      opacity: ".55"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "77",
      cy: "26",
      rx: "2.4",
      ry: "1.5",
      fill: "#3f3212",
      opacity: ".55"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "26",
      cy: "31",
      rx: "2.6",
      ry: "1.6",
      fill: "#3f3212",
      opacity: ".5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M25,32 Q33,40 23,43 Z",
      fill: "#78612a",
      stroke: "#3f3212",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "16",
      cy: "24",
      r: "3.4",
      fill: "#fde68a",
      stroke: "#3f3212",
      strokeWidth: ".8"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15.5",
      cy: "24",
      r: "1.7",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M7,31 Q12,34 17,32",
      fill: "none",
      stroke: "#3f3212",
      strokeWidth: "1.3",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12,36 Q10,43 14,48",
      fill: "none",
      stroke: "#3f3212",
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })),
    ringelli: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 72",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#84cc16"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#3f6212"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M2,64 Q50,58 98,62",
      fill: "none",
      stroke: "#38bdf8",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      opacity: ".7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,56 Q16,40 30,50 Q44,62 56,48 Q66,36 74,30",
      fill: "none",
      stroke: "#1a2e05",
      strokeWidth: "14",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8,56 Q16,40 30,50 Q44,62 56,48 Q66,36 74,30",
      fill: "none",
      stroke: `url(#${gid})`,
      strokeWidth: "11",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10,54 Q17,43 29,52 Q44,64 56,51 Q66,40 73,34",
      fill: "none",
      stroke: "#ecfccb",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      opacity: ".75"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M18,46 l2,3 M28,48 l1,4 M40,56 l2,-3 M50,53 l2,-4 M61,42 l2,-3",
      stroke: "#1a2e05",
      strokeWidth: "2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "82",
      cy: "25",
      rx: "11",
      ry: "8",
      fill: `url(#${gid})`,
      stroke: "#1a2e05",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M71,19 Q72,33 80,35 Q74,28 76,18 Z",
      fill: "#fde047",
      stroke: "#a16207",
      strokeWidth: "0.8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M70,24 Q71,34 76,36 L73,38 Q67,33 68,24 Z",
      fill: "#111827"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "85",
      cy: "21.5",
      r: "2.6",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "85.8",
      cy: "21.5",
      r: "1.5",
      fill: "#111827"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "86.2",
      cy: "21",
      r: "0.5",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M92,27 L99,28 M99,28 L102,26 M99,28 L102,30",
      stroke: "#dc2626",
      strokeWidth: "1.3",
      strokeLinecap: "round"
    })),
    saeglino: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 72",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#fff7ed"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#fdba74"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M2,58 Q14,54 26,58 T50,58 T74,58 T98,58",
      fill: "none",
      stroke: "#38bdf8",
      strokeWidth: "2.4",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12,46 Q14,34 34,33 L66,35 Q78,38 76,48 Q70,58 44,58 Q18,58 12,46 Z",
      fill: `url(#${gid})`,
      stroke: "#9a3412",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22,37 Q40,28 66,36 Q52,42 26,43 Z",
      fill: "#1f2937",
      stroke: "#111827",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M30,44 Q46,40 60,45",
      fill: "none",
      stroke: "#e5e7eb",
      strokeWidth: "2.2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12,44 L3,38 L6,48 Z",
      fill: "#374151",
      stroke: "#111827",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M64,38 Q62,28 66,22 L74,22 Q76,30 74,38 Z",
      fill: "#065f46",
      stroke: "#022c22",
      strokeWidth: "1.3"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "71",
      cy: "17",
      r: "10",
      fill: "#065f46",
      stroke: "#022c22",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M64,10 Q70,5 77,9",
      fill: "none",
      stroke: "#34d399",
      strokeWidth: "1.6",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M79,18 L98,21 Q99,23 97,24 L79,23 Z",
      fill: "#dc2626",
      stroke: "#7f1d1d",
      strokeWidth: "1",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M82,23 L83,25 M86,23.4 L87,25.4 M90,23.7 L91,25.7",
      stroke: "#fecaca",
      strokeWidth: "0.9",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "74",
      cy: "15",
      r: "2.6",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "74.6",
      cy: "15",
      r: "1.5",
      fill: "#7f1d1d"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "75.1",
      cy: "14.4",
      r: "0.5",
      fill: "#fff"
    })),
    biberto: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 72",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#a16c3c"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#6b4423"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M2,67 Q50,62 98,65",
      fill: "none",
      stroke: "#38bdf8",
      strokeWidth: "2.5",
      strokeLinecap: "round",
      opacity: ".55"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M28,50 Q10,46 3,56 Q4,66 26,63 Z",
      fill: "#3f2a1d",
      stroke: "#1c1917",
      strokeWidth: "1.2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9,52 L19,62 M15,49 L24,59 M6,58 L13,64 M10,49 L25,54 M5,56 L24,60",
      stroke: "#5b4330",
      strokeWidth: ".9"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "38",
      cy: "63",
      rx: "9",
      ry: "3.6",
      fill: "#4a2f1b"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "46",
      cy: "46",
      rx: "25",
      ry: "18",
      fill: `url(#${gid})`,
      stroke: "#3f2a1d",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "51",
      cy: "53",
      rx: "14",
      ry: "8",
      fill: "#c8925a",
      opacity: ".7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M30,38 Q34,34 38,38 M40,34 Q44,30 48,34",
      fill: "none",
      stroke: "#5b3a1e",
      strokeWidth: "1",
      opacity: ".7"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "64",
      cy: "20",
      r: "3.6",
      fill: "#6b4423",
      stroke: "#3f2a1d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "79",
      cy: "20",
      r: "3.2",
      fill: "#6b4423",
      stroke: "#3f2a1d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "72",
      cy: "32",
      r: "14",
      fill: `url(#${gid})`,
      stroke: "#3f2a1d",
      strokeWidth: "1.5"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "84",
      cy: "37",
      rx: "8",
      ry: "6",
      fill: "#8b5a32",
      stroke: "#3f2a1d",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "83",
      y: "41.5",
      width: "5.5",
      height: "6.5",
      rx: "1",
      fill: "#f97316",
      stroke: "#7c2d12",
      strokeWidth: ".7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M85.7,42 L85.7,48",
      stroke: "#7c2d12",
      strokeWidth: ".6"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "90",
      cy: "34",
      rx: "2.6",
      ry: "2",
      fill: "#1c1917"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "74",
      cy: "28",
      r: "2.4",
      fill: "#1c1917"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "74.8",
      cy: "27.2",
      r: ".8",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M86,38 L97,36 M86,39.5 L97,41 M84,38.5 L76,40",
      stroke: "#e7d3b5",
      strokeWidth: ".6",
      opacity: ".8"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "67",
      cy: "57",
      rx: "5",
      ry: "3.4",
      fill: "#4a2f1b"
    })),
    libella: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 110 70",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "100%",
      y2: "0%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#22d3ee"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#0e7490"
    }))), /*#__PURE__*/React.createElement("g", {
      opacity: "0.55"
    }, /*#__PURE__*/React.createElement("ellipse", {
      cx: "38",
      cy: "16",
      rx: "28",
      ry: "8",
      fill: "#cffafe",
      stroke: "#67e8f9",
      strokeWidth: "1",
      transform: "rotate(-18 38 16)"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "40",
      cy: "48",
      rx: "28",
      ry: "8",
      fill: "#cffafe",
      stroke: "#67e8f9",
      strokeWidth: "1",
      transform: "rotate(18 40 48)"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "54",
      cy: "18",
      rx: "24",
      ry: "7",
      fill: "#e0f2fe",
      stroke: "#67e8f9",
      strokeWidth: "1",
      transform: "rotate(-8 54 18)"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "56",
      cy: "46",
      rx: "24",
      ry: "7",
      fill: "#e0f2fe",
      stroke: "#67e8f9",
      strokeWidth: "1",
      transform: "rotate(8 56 46)"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M40,32 L106,30 L106,34 L40,34 Z",
      fill: `url(#${gid})`,
      stroke: "#155e75",
      strokeWidth: "1"
    }), [52, 62, 72, 82, 92].map((x, i) => /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: x,
      y: "29.5",
      width: "2",
      height: "5",
      fill: "#155e75"
    })), /*#__PURE__*/React.createElement("ellipse", {
      cx: "36",
      cy: "32",
      rx: "10",
      ry: "7",
      fill: "#0891b2",
      stroke: "#155e75",
      strokeWidth: "1.3"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "22",
      cy: "32",
      r: "9",
      fill: "#0e7490",
      stroke: "#164e63",
      strokeWidth: "1.3"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "17",
      cy: "27",
      r: "6",
      fill: "#34d399",
      stroke: "#065f46",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "17",
      cy: "37",
      r: "6",
      fill: "#34d399",
      stroke: "#065f46",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15.5",
      cy: "25.5",
      r: "1.8",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15.5",
      cy: "35.5",
      r: "1.8",
      fill: "#fff"
    })),
    laeufi: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 110 66",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#bef264"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#4d7c0f"
    }))), /*#__PURE__*/React.createElement("ellipse", {
      cx: "55",
      cy: "58",
      rx: "50",
      ry: "4",
      fill: "#38bdf8",
      opacity: "0.35"
    }), [[18, 58], [40, 58], [70, 58], [92, 58]].map(([x, y], i) => /*#__PURE__*/React.createElement("ellipse", {
      key: i,
      cx: x,
      cy: y,
      rx: "6",
      ry: "1.8",
      fill: "#bae6fd",
      opacity: "0.8"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M44,34 Q30,40 18,58 M48,36 Q40,46 40,58 M62,36 Q70,46 70,58 M66,34 Q80,40 92,58",
      fill: "none",
      stroke: "#365314",
      strokeWidth: "2.4",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M40,28 Q30,14 20,10 M42,26 Q40,12 34,4",
      fill: "none",
      stroke: "#365314",
      strokeWidth: "1.8",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "60",
      cy: "30",
      rx: "26",
      ry: "8",
      fill: `url(#${gid})`,
      stroke: "#365314",
      strokeWidth: "1.4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M40,30 L84,30",
      stroke: "#65a30d",
      strokeWidth: "1.2",
      opacity: "0.7"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "36",
      cy: "28",
      r: "7.5",
      fill: "#65a30d",
      stroke: "#365314",
      strokeWidth: "1.3"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "33",
      cy: "26",
      r: "3",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "32.2",
      cy: "25.2",
      r: "1",
      fill: "#fff"
    })),
    krebsor: /*#__PURE__*/React.createElement("svg", {
      viewBox: "-6 0 116 78",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
      id: gid,
      cx: "45%",
      cy: "35%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#f87171"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "60%",
      stopColor: "#b91c1c"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#450a0a"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M72,40 Q90,40 100,48 Q92,58 76,52",
      fill: "#991b1b",
      stroke: "#450a0a",
      strokeWidth: "1.3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100,48 L110,42 L108,56 Z",
      fill: "#b91c1c",
      stroke: "#450a0a",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "50",
      cy: "44",
      rx: "28",
      ry: "16",
      fill: `url(#${gid})`,
      stroke: "#450a0a",
      strokeWidth: "1.7"
    }), [40, 50, 60].map((x, i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: `M${x},30 Q${x + 3},44 ${x},58`,
      fill: "none",
      stroke: "#7f1d1d",
      strokeWidth: "1.3",
      opacity: "0.7"
    })), [36, 46, 56, 66].map((x, i) => /*#__PURE__*/React.createElement("path", {
      key: i,
      d: `M${x},58 L${x - 6},70`,
      stroke: "#7f1d1d",
      strokeWidth: "2.2",
      strokeLinecap: "round"
    })), /*#__PURE__*/React.createElement("path", {
      d: "M26,36 Q14,26 4,26",
      fill: "none",
      stroke: "#991b1b",
      strokeWidth: "5",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M4,26 Q-6,18 -2,10 L8,20 Q10,12 16,14 Q12,24 4,26 Z",
      fill: "#dc2626",
      stroke: "#450a0a",
      strokeWidth: "1.3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M28,52 Q14,58 6,62",
      fill: "none",
      stroke: "#991b1b",
      strokeWidth: "5",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M6,62 Q-6,64 -4,72 L8,66 Q12,74 18,70 Q14,62 6,62 Z",
      fill: "#dc2626",
      stroke: "#450a0a",
      strokeWidth: "1.3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M26,34 L24,22 M32,32 L32,20",
      stroke: "#7f1d1d",
      strokeWidth: "2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "24",
      cy: "21",
      r: "3.4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "32",
      cy: "19",
      r: "3.4",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "23.2",
      cy: "20.2",
      r: "1.1",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "31.2",
      cy: "18.2",
      r: "1.1",
      fill: "#fff"
    })),
    aalwyn: /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 112 64",
      width: size,
      overflow: "visible"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: gid,
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0%",
      stopColor: "#0c4a6e"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "55%",
      stopColor: "#0ea5e9"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "100%",
      stopColor: "#bae6fd"
    }))), /*#__PURE__*/React.createElement("path", {
      d: "M100,34 Q86,14 70,32 Q56,50 40,30 Q26,14 12,28",
      fill: "none",
      stroke: "#082f49",
      strokeWidth: "19",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100,34 Q86,14 70,32 Q56,50 40,30 Q26,14 12,28",
      fill: "none",
      stroke: `url(#${gid})`,
      strokeWidth: "15",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M96,26 Q86,10 72,24 Q58,40 42,22 Q30,10 20,20",
      fill: "none",
      stroke: "#38bdf8",
      strokeWidth: "3",
      opacity: "0.8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M100,34 L110,26 L110,42 Z",
      fill: "#0284c7",
      stroke: "#082f49",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M54,40 l-3,6 l5,-2 l-2,7",
      fill: "none",
      stroke: "#fde047",
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M78,18 l3,-6 l-5,2 l2,-7",
      fill: "none",
      stroke: "#fde047",
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "10",
      cy: "24",
      r: "4",
      fill: "#fde047"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "10",
      cy: "24",
      r: "2.2",
      fill: "#0f172a"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9.2",
      cy: "23.2",
      r: "0.8",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M4,30 Q8,33 13,31",
      fill: "none",
      stroke: "#082f49",
      strokeWidth: "1.5",
      strokeLinecap: "round"
    }))
  };
  const s = sp[monKey];
  if (!s) return /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: size * .6
    }
  }, "?");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      transform: flip ? "scaleX(-1)" : "none",
      animation: idle ? "monIdle 2.2s ease-in-out infinite alternate" : "none",
      filter: "drop-shadow(0 4px 8px #00000060)"
    }
  }, s);
}
