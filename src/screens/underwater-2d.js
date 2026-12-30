
/* ═══════════════════════════════════════════════════ UNTERWASSERWELT ═══ */
const UW_W = 36,
  UW_H = 24,
  UTS = 32;
const U_SAND = 40,
  U_ROCK = 41,
  U_WEED = 42,
  U_CORAL = 43,
  U_CHEST = 44,
  U_EXIT = 45,
  U_KELP = 46;
const U_CH = {
  "R": U_ROCK,
  ".": U_SAND,
  "w": U_WEED,
  "K": U_KELP,
  "C": U_CORAL,
  "T": U_CHEST,
  "X": U_EXIT
};
const U_SOLID = new Set([U_ROCK, U_CORAL]);
const UW_PLAN = ["RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR", "R....wwww......RR......wwwww.....T.R", "R.X..wwww..C...RR..C...wwwww.......R", "R....wwww......RR......wwwww..C....R", "R..................................R", "R..C.....RRR..........RRR....wwww..R", "R........RRR...wwwww..RRR....wwww..R", "Rwwww.........wwwww.........C.wwwwwR", "Rwwww....C....wwwww..C..........wwwR", "Rwwww..............................R", "R........RRRRR.....RRRRR....C......R", "R..C.....R.T.R.....RKKKR..wwwww....R", "R........R...R.....RKKKR..wwwww....R", "R........R...R.....RKKKR..wwwww....R", "R..wwwww.RR.RR.....RK.KR...........R", "R..wwwww.......C..........C........R", "R..wwwww..........wwwwwww..........R", "R.........C.......wwwwwww....RRR...R", "RRR...............wwwwwww....RTR...R", "RRR..wwww...RRR..............R.R...R", "R....wwww...RRR....C.....KKK.......R", "R.T..wwww..........KKKK..KKK..C....R", "R...................KKKK.........T.R", "RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR"];
const UW_MAP = UW_PLAN.map(r => {
  const a = new Uint8Array(UW_W);
  for (let x = 0; x < UW_W; x++) a[x] = U_CH[r[x]] ?? U_SAND;
  return a;
});
// Truhen in Lesereihenfolge, jede mit festem Inhalt
const UW_CHESTS = [];
UW_PLAN.forEach((r, y) => {
  for (let x = 0; x < UW_W; x++) if (r[x] === "T") UW_CHESTS.push({
    x,
    y,
    id: "c" + x + "_" + y
  });
});
const CHEST_LOOT = [["supertrank", 1], ["beleber", 1], ["profikoeder", 2], ["perlen", 200], ["heiltrank", 3], ["koederdose", 1]];
function chestLoot(id) {
  const i = UW_CHESTS.findIndex(c => c.id === id);
  return CHEST_LOOT[Math.max(0, i) % CHEST_LOOT.length];
}
function uwStartPos() {
  for (let y = 0; y < UW_H; y++) for (let x = 0; x < UW_W; x++) if (UW_MAP[y][x] === U_EXIT) return {
    x: (x + 1) * UTS + UTS / 2,
    y: y * UTS + UTS / 2
  };
  return {
    x: 3 * UTS,
    y: 3 * UTS
  };
}
const UW_POS = {
  pos: uwStartPos(),
  facing: "right"
};
const UW_BUBBLES = Array.from({
  length: 34
}, (_, i) => ({
  x: i * 151 % (UW_W * UTS),
  ph: i * .9,
  r: 1 + i % 4 * .8,
  sp: .4 + i % 5 * .12
}));
const UW_FISH = Array.from({
  length: 7
}, (_, i) => ({
  y: 60 + i * 90,
  sp: .25 + i % 3 * .18,
  dir: i % 2 ? 1 : -1,
  ph: i * 400,
  s: .6 + i % 3 * .3
}));
function drawUwTile(ctx, t, px, py, S, fr, gx, gy) {
  const H = a => (gx * 73856093 ^ gy * 19349663 ^ a * 83492791) >>> 0;
  // Grund: gedämpfter Sand mit Rippeln
  const sand = () => {
    ctx.fillStyle = "#3f7e93";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#4b8fa3";
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) if ((gx + gy + r + c & 1) === 0) ctx.fillRect(px + c * S / 2, py + r * S / 2, S / 2, S / 2);
    ctx.strokeStyle = "rgba(170,220,235,.18)";
    ctx.lineWidth = 1;
    for (let k = 0; k < 2; k++) {
      const oy = 6 + k * 14 + H(k) % 5;
      ctx.beginPath();
      ctx.moveTo(px + 2, py + oy);
      ctx.quadraticCurveTo(px + S / 2, py + oy - 3, px + S - 2, py + oy);
      ctx.stroke();
    }
    for (let k = 0; k < 3; k++) {
      const h = H(k + 9);
      ctx.fillStyle = ["#2f6678", "#6fb0c2", "#355f6e"][h % 3];
      ctx.fillRect(px + h % (S - 2), py + (h >> 6) % (S - 2), 2, 2);
    }
  };
  if (t === U_ROCK) {
    ctx.fillStyle = "#12303f";
    ctx.fillRect(px, py, S, S);
    ctx.fillStyle = "#1c4356";
    ctx.beginPath();
    ctx.moveTo(px, py + S);
    ctx.lineTo(px + S * .18, py + S * .22);
    ctx.lineTo(px + S * .55, py + S * .08);
    ctx.lineTo(px + S * .9, py + S * .3);
    ctx.lineTo(px + S, py + S);
    ctx.fill();
    ctx.fillStyle = "#2a5a70";
    ctx.beginPath();
    ctx.moveTo(px + S * .2, py + S * .26);
    ctx.lineTo(px + S * .55, py + S * .12);
    ctx.lineTo(px + S * .62, py + S * .34);
    ctx.lineTo(px + S * .3, py + S * .42);
    ctx.fill();
    ctx.fillStyle = "#2f7d4a";
    ctx.fillRect(px + S * .1, py + S * .72, S * .3, 3);
    ctx.fillRect(px + S * .6, py + S * .8, S * .28, 3);
  } else if (t === U_WEED || t === U_KELP) {
    if (t === U_KELP) {
      ctx.fillStyle = "#1f5b6c";
      ctx.fillRect(px, py, S, S);
      ctx.fillStyle = "#1a4f5e";
      ctx.fillRect(px, py, S / 2, S / 2);
      ctx.fillRect(px + S / 2, py + S / 2, S / 2, S / 2);
    } else sand();
    const n = t === U_KELP ? 4 : 3;
    for (let k = 0; k < n; k++) {
      const bx = px + 5 + k * (S - 8) / (n - 1 || 1) + (H(k) % 3 - 1);
      const hgt = t === U_KELP ? S * 1.25 : S * .8;
      const sw = Math.sin(fr * .04 + gx * .9 + gy * .6 + k) * (t === U_KELP ? 5 : 3.5);
      ctx.strokeStyle = t === U_KELP ? "#14532d" : "#15803d";
      ctx.lineWidth = t === U_KELP ? 4 : 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(bx, py + S);
      ctx.quadraticCurveTo(bx + sw, py + S - hgt * .5, bx + sw * 1.6, py + S - hgt);
      ctx.stroke();
      ctx.strokeStyle = t === U_KELP ? "#166534" : "#4ade80";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(bx + 1, py + S);
      ctx.quadraticCurveTo(bx + sw + 1, py + S - hgt * .5, bx + sw * 1.6 + 1, py + S - hgt);
      ctx.stroke();
    }
  } else if (t === U_CORAL) {
    sand();
    const cols = [["#fb7185", "#be123c"], ["#fb923c", "#c2410c"], ["#c084fc", "#7e22ce"]][H(3) % 3];
    ctx.strokeStyle = cols[1];
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    const b = [[.5, 1, .5, .35], [.5, .6, .25, .3], [.5, .55, .78, .22], [.25, .3, .18, .12], [.78, .22, .86, .08]];
    b.forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(px + S * x1, py + S * y1);
      ctx.lineTo(px + S * x2, py + S * y2);
      ctx.stroke();
    });
    ctx.strokeStyle = cols[0];
    ctx.lineWidth = 2.4;
    b.forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(px + S * x1, py + S * y1);
      ctx.lineTo(px + S * x2, py + S * y2);
      ctx.stroke();
    });
  } else if (t === U_EXIT) {
    sand();
    const g = ctx.createLinearGradient(px, py - S * 2, px, py + S);
    g.addColorStop(0, "rgba(186,230,253,0)");
    g.addColorStop(1, "rgba(186,230,253,.45)");
    ctx.fillStyle = g;
    ctx.fillRect(px + 4, py - S * 2, S - 8, S * 3);
    ctx.fillStyle = "#e0f2fe";
    ctx.font = `bold ${S * .42 | 0}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("▲", px + S / 2, py + S * .5 + Math.sin(fr * .08) * 2);
  } else if (t === U_CHEST) {
    sand();
  } else sand();
}
function drawUwChest(ctx, px, py, S, open, fr) {
  ctx.fillStyle = "rgba(0,0,0,.3)";
  ctx.beginPath();
  ctx.ellipse(px + S / 2, py + S * .86, S * .36, S * .09, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#6b3f1d";
  ctx.fillRect(px + S * .16, py + S * .44, S * .68, S * .4);
  ctx.fillStyle = "#8b5a2b";
  ctx.fillRect(px + S * .16, py + S * .44, S * .68, S * .08);
  ctx.fillStyle = "#facc15";
  ctx.fillRect(px + S * .16, py + S * .6, S * .68, 3);
  ctx.fillRect(px + S * .46, py + S * .52, S * .08, S * .16);
  if (open) {
    ctx.fillStyle = "#4a2c12";
    ctx.fillRect(px + S * .16, py + S * .26, S * .68, S * .18);
    ctx.fillStyle = "#1c1917";
    ctx.fillRect(px + S * .2, py + S * .44, S * .6, S * .06);
  } else {
    ctx.fillStyle = "#7c4a22";
    ctx.beginPath();
    ctx.moveTo(px + S * .16, py + S * .44);
    ctx.quadraticCurveTo(px + S / 2, py + S * .2, px + S * .84, py + S * .44);
    ctx.fill();
    const gl = .35 + Math.sin(fr * .1) * .3;
    ctx.fillStyle = `rgba(253,224,71,${gl})`;
    ctx.beginPath();
    ctx.arc(px + S / 2, py + S * .4, S * .34, 0, Math.PI * 2);
    ctx.fill();
  }
}
function drawUwOverlay(ctx, W, H, camX, camY, fr) {
  // Lichtstrahlen von oben
  for (let i = 0; i < 5; i++) {
    const x = ((i * 230 - camX * .3 + fr * .25) % (W + 300) + W + 300) % (W + 300) - 150;
    const g = ctx.createLinearGradient(x, 0, x + 80, H);
    g.addColorStop(0, "rgba(186,230,253,.16)");
    g.addColorStop(1, "rgba(186,230,253,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 46, 0);
    ctx.lineTo(x + 150, H);
    ctx.lineTo(x + 70, H);
    ctx.fill();
  }
  // Fischschwärme im Hintergrund
  UW_FISH.forEach(f => {
    const span = W + 200;
    const x = ((f.ph + fr * f.sp * f.dir * 2) % span + span) % span - 100;
    const y = f.y + Math.sin(fr * .02 + f.ph) * 12 - camY * .15;
    if (y < -20 || y > H + 20) return;
    ctx.fillStyle = "rgba(8,47,73,.45)";
    for (let k = 0; k < 4; k++) {
      const fx = x + k * 14 * f.dir,
        fy = y + k % 2 * 8;
      ctx.beginPath();
      ctx.ellipse(fx, fy, 8 * f.s, 3.5 * f.s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(fx - 8 * f.s * f.dir, fy);
      ctx.lineTo(fx - 13 * f.s * f.dir, fy - 4 * f.s);
      ctx.lineTo(fx - 13 * f.s * f.dir, fy + 4 * f.s);
      ctx.fill();
    }
  });
  // Aufsteigende Blasen
  UW_BUBBLES.forEach(b => {
    const x = ((b.x - camX) % W + W) % W + Math.sin(fr * .03 + b.ph) * 6;
    const y = H - (fr * b.sp * 2 + b.ph * 120) % (H + 40) + 20;
    ctx.strokeStyle = "rgba(224,242,254,.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, b.r * 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.5)";
    ctx.fillRect(x - b.r * .6, y - b.r * .9, 1, 1);
  });
  // Tiefenfärbung + Vignette
  const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .25, W / 2, H / 2, Math.max(W, H) * .75);
  v.addColorStop(0, "rgba(3,30,48,0)");
  v.addColorStop(1, "rgba(2,16,30,.6)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(10,70,110,.12)";
  ctx.fillRect(0, 0, W, H);
}
function drawDiveGear(ctx, px, py, fr) {
  // Taucherbrille + Schnorchel über dem Spieler, dazu Atemblasen
  ctx.fillStyle = "rgba(125,211,252,.65)";
  ctx.fillRect(px - 6, py - 18, 12, 5);
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 1.2;
  ctx.strokeRect(px - 6, py - 18, 12, 5);
  ctx.fillStyle = "#f97316";
  ctx.fillRect(px + 6, py - 26, 2, 11);
  ctx.fillRect(px + 4, py - 27, 5, 2);
  for (let i = 0; i < 3; i++) {
    const t = (fr * .8 + i * 22) % 66;
    ctx.strokeStyle = `rgba(224,242,254,${1 - t / 66})`;
    ctx.beginPath();
    ctx.arc(px + 7 + Math.sin(t * .2) * 2, py - 30 - t * .6, 1.5 + i * .4, 0, Math.PI * 2);
    ctx.stroke();
  }
}
function UnderwaterScreen2D({
  player,
  onWild,
  onExit,
  onMenu,
  onChest
}) {
  const canvasRef = useRef(null);
  const posRef = useRef({
    ...UW_POS.pos
  });
  const facingRef = useRef(UW_POS.facing);
  const keysRef = useRef({});
  const stepRef = useRef(0);
  const lastTRef = useRef({
    x: Math.floor(UW_POS.pos.x / UTS),
    y: Math.floor(UW_POS.pos.y / UTS)
  });
  const rafRef = useRef(null);
  const [msg, setMsg] = useState("");
  const msgTRef = useRef(null);
  const liveRef = useRef(player);
  liveRef.current = player;
  const lockRef = useRef(false);
  function showMsg(t, ms = 2400) {
    setMsg(t);
    clearTimeout(msgTRef.current);
    msgTRef.current = setTimeout(() => setMsg(""), ms);
  }
  useEffect(() => {
    const dn = e => {
      keysRef.current[e.key] = true;
      ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key) && e.preventDefault();
    };
    const up = e => {
      keysRef.current[e.key] = false;
    };
    window.addEventListener("keydown", dn);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", dn);
      window.removeEventListener("keyup", up);
    };
  }, []);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    let frame = 0;
    const SPEED = 1.8; // unter Wasser etwas langsamer
    const loop = () => {
      frame++;
      const k = keysRef.current;
      let dx = 0,
        dy = 0;
      if (!lockRef.current) {
        if (k["ArrowLeft"] || k["a"] || k["A"]) {
          dx = -SPEED;
          facingRef.current = "left";
        }
        if (k["ArrowRight"] || k["d"] || k["D"]) {
          dx = SPEED;
          facingRef.current = "right";
        }
        if (k["ArrowUp"] || k["w"] || k["W"]) {
          dy = -SPEED;
          facingRef.current = "up";
        }
        if (k["ArrowDown"] || k["s"] || k["S"]) {
          dy = SPEED;
          facingRef.current = "down";
        }
        if (dx && dy) {
          dx *= .707;
          dy *= .707;
        }
      }
      const moving = !!(dx || dy);
      if (moving) {
        const nx = posRef.current.x + dx,
          ny = posRef.current.y + dy;
        const ok = [[nx - 9, ny - 5], [nx + 9, ny - 5], [nx - 9, ny + 9], [nx + 9, ny + 9]].every(([cx, cy]) => {
          const t2 = UW_MAP[Math.floor(cy / UTS)]?.[Math.floor(cx / UTS)];
          return t2 !== undefined && !U_SOLID.has(t2);
        });
        if (ok) {
          posRef.current = {
            x: nx,
            y: ny
          };
          UW_POS.pos = {
            ...posRef.current
          };
          UW_POS.facing = facingRef.current;
          const tx = Math.floor(nx / UTS),
            ty = Math.floor(ny / UTS);
          if (tx !== lastTRef.current.x || ty !== lastTRef.current.y) {
            lastTRef.current = {
              x: tx,
              y: ty
            };
            const tile = UW_MAP[ty]?.[tx];
            if (tile === U_WEED || tile === U_KELP) {
              stepRef.current++;
              const rate = tile === U_KELP ? 0.26 : 0.2;
              if (stepRef.current > 5 && Math.random() < rate) {
                stepRef.current = 0;
                const pool = tile === U_KELP ? ["aalwyn", "welsio", "krebsor", "muschelix", "aalwyn"] : ["velvetto", "schnecki", "muschelix", "krebsor", "haubi", "velvetto"];
                AUDIO.sfx("encounter");
                cancelAnimationFrame(rafRef.current);
                onWild(pool[Math.floor(Math.random() * pool.length)]);
                return;
              }
            } else stepRef.current = 0;
            if (tile === U_CHEST && !lockRef.current) {
              const c = UW_CHESTS.find(q => q.x === tx && q.y === ty);
              if (c && !(liveRef.current.chests || []).includes(c.id)) {
                const [it, n] = chestLoot(c.id);
                onChest && onChest(c.id);
                AUDIO.sfx("catch");
                showMsg(it === "perlen" ? `💰 Schatz! +${n} Perlen` : `🎁 Schatz! ${ITEMS[it].ico} ${ITEMS[it].name} ×${n}`, 2800);
              }
            }
            if (tile === U_EXIT && !lockRef.current) {
              lockRef.current = true;
              cancelAnimationFrame(rafRef.current);
              AUDIO.sfx("door");
              showMsg("🌊 Auftauchen...");
              setTimeout(() => onExit(), 350);
              return;
            }
          }
        }
      }
      const W = canvas.width,
        H = canvas.height;
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#0b4a6b");
      bg.addColorStop(1, "#041d30");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      const camX = Math.max(0, Math.min(posRef.current.x - W / 2, Math.max(0, UW_W * UTS - W)));
      const camY = Math.max(0, Math.min(posRef.current.y - H / 2, Math.max(0, UW_H * UTS - H)));
      const sx = Math.floor(camX / UTS),
        sy = Math.floor(camY / UTS),
        ex = Math.ceil((camX + W) / UTS) + 1,
        ey = Math.ceil((camY + H) / UTS) + 1;
      const opened = liveRef.current.chests || [];
      for (let y = sy; y < ey; y++) for (let x = sx; x < ex; x++) {
        if (y < 0 || y >= UW_H || x < 0 || x >= UW_W) continue;
        drawUwTile(ctx, UW_MAP[y][x], x * UTS - camX, y * UTS - camY, UTS, frame, x, y);
      }
      UW_CHESTS.forEach(c => {
        const px = c.x * UTS - camX,
          py = c.y * UTS - camY;
        if (px > -UTS && py > -UTS && px < W && py < H) drawUwChest(ctx, px, py, UTS, opened.includes(c.id), frame);
      });
      const ppx = posRef.current.x - camX,
        ppy = posRef.current.y - camY + Math.sin(frame * .06) * 1.5; // leichtes Schweben
      drawPlayer(ctx, ppx, ppy, facingRef.current, moving, frame, liveRef.current.gender);
      drawDiveGear(ctx, ppx, ppy, frame);
      drawUwOverlay(ctx, W, H, camX, camY, frame);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);
  const K = k => v => {
    keysRef.current[k] = v;
  };
  const dBtn = (k, lbl) => /*#__PURE__*/React.createElement("button", {
    onTouchStart: e => {
      e.preventDefault();
      K(k)(true);
    },
    onTouchEnd: e => {
      e.preventDefault();
      K(k)(false);
    },
    onMouseDown: () => K(k)(true),
    onMouseUp: () => K(k)(false),
    onMouseLeave: () => K(k)(false),
    style: {
      width: 46,
      height: 46,
      background: "rgba(2,20,36,.8)",
      border: "1px solid #0e7490",
      color: "#67e8f9",
      fontSize: 20,
      borderRadius: 8,
      cursor: "pointer",
      userSelect: "none",
      WebkitUserSelect: "none",
      WebkitTouchCallout: "none",
      WebkitTapHighlightColor: "transparent",
      touchAction: "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, lbl);
  const found = (player.chests || []).length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      position: "relative",
      overflow: "hidden",
      background: "#041d30"
    }
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: canvasRef,
    style: {
      display: "block",
      width: "100%",
      height: "100%"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 8,
      left: 8,
      background: "rgba(2,20,36,.85)",
      border: "1px solid #0e7490",
      padding: "5px 8px",
      borderRadius: 4,
      display: "flex",
      gap: 4,
      alignItems: "center"
    }
  }, player.team.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      filter: `drop-shadow(0 0 3px ${m.color})`,
      opacity: m.hp > 0 ? 1 : .35
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: m.key,
    size: 20
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#67e8f9",
      fontSize: "clamp(5px,.9vw,7px)",
      marginLeft: 4
    }
  }, "🎁 ", found, "/", UW_CHESTS.length)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "calc(env(safe-area-inset-top, 0px) + 42px)",
      left: "50%",
      transform: "translateX(-50%)",
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#a5f3fc",
      fontSize: "clamp(9px,2vw,15px)",
      letterSpacing: "3px",
      textShadow: "0 2px 0 #082f49, 0 0 14px #06b6d4"
    }
  }, "UNTERWASSERWELT")), /*#__PURE__*/React.createElement("button", {
    onClick: onMenu,
    style: {
      position: "absolute",
      top: 8,
      right: 8,
      background: "rgba(2,20,36,.85)",
      border: "1px solid #0e7490",
      color: "#67e8f9",
      fontSize: "clamp(5px,1vw,8px)",
      fontFamily: "inherit",
      padding: "5px 8px",
      cursor: "pointer",
      borderRadius: 4
    }
  }, "📋 MENÜ"), msg && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "38%",
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(2,20,36,.93)",
      border: "1px solid #0e7490",
      padding: "8px 16px",
      color: "#e0f2fe",
      fontSize: "clamp(6px,1.2vw,10px)",
      fontFamily: "'Press Start 2P',monospace",
      whiteSpace: "nowrap",
      borderRadius: 4
    }
  }, msg), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: "calc(env(safe-area-inset-bottom, 0px) + 18px)",
      left: 16,
      display: "grid",
      gridTemplateColumns: "46px 46px 46px",
      gridTemplateRows: "46px 46px 46px",
      gap: 3,
      touchAction: "none",
      WebkitUserSelect: "none",
      userSelect: "none",
      WebkitTouchCallout: "none"
    }
  }, /*#__PURE__*/React.createElement("div", null), dBtn("ArrowUp", "↑"), /*#__PURE__*/React.createElement("div", null), dBtn("ArrowLeft", "←"), /*#__PURE__*/React.createElement("div", null), dBtn("ArrowRight", "→"), /*#__PURE__*/React.createElement("div", null), dBtn("ArrowDown", "↓"), /*#__PURE__*/React.createElement("div", null)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: 8,
      right: 8,
      color: "#155e75",
      fontSize: "clamp(4px,.7vw,6px)",
      textAlign: "right",
      lineHeight: 1.8
    }
  }, "🌿 Seegras = Begegnung", /*#__PURE__*/React.createElement("br", null), "🎁 Truhen suchen", /*#__PURE__*/React.createElement("br", null), "▲ Licht = Auftauchen"));
}
