
/* ═══════════════════════════════════════════════════ OVERWORLD ═══ */
function OverworldScreen({
  player,
  onEnterTown,
  onWild,
  onMenu,
  canEnter,
  onWalox,
  onStrudel,
  onDive
}) {
  const canvasRef = useRef(null);
  const posRef = useRef({
    ...OW.pos
  });
  const facingRef = useRef(OW.facing);
  const keysRef = useRef({});
  const stepRef = useRef(0);
  const lastTRef = useRef({
    x: Math.floor(OW.pos.x / TS),
    y: Math.floor(OW.pos.y / TS)
  });
  const rafRef = useRef(null);
  const [, redraw] = useState(0);
  const [msg, setMsg] = useState("");
  const msgTRef = useRef(null);
  const genderRef = useRef(player.gender);
  const liveRef = useRef(player);
  liveRef.current = player;
  function showMsg(txt) {
    setMsg(txt);
    clearTimeout(msgTRef.current);
    msgTRef.current = setTimeout(() => setMsg(""), 2200);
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
    const SPEED = 2.4;
    const loop = () => {
      frame++;
      const k = keysRef.current;
      let dx = 0,
        dy = 0;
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
      const moving = !!(dx || dy);
      if (moving) {
        const nx = posRef.current.x + dx,
          ny = posRef.current.y + dy;
        const corners = [[nx - 9, ny - 5], [nx + 9, ny - 5], [nx - 9, ny + 9], [nx + 9, ny + 9]];
        const ok = corners.every(([cx, cy]) => {
          const tx = Math.floor(cx / TS),
            ty = Math.floor(cy / TS);
          const t2 = THE_MAP[ty]?.[tx];
          return t2 !== undefined && t2 !== T_TREE && t2 !== T_WATER && t2 !== T_HOUSE;
        });
        if (ok) {
          posRef.current = {
            x: nx,
            y: ny
          };
          OW.pos = {
            ...posRef.current
          };
          OW.facing = facingRef.current;
          const tx = Math.floor(nx / TS),
            ty = Math.floor(ny / TS);
          const last = lastTRef.current;
          if (tx !== last.x || ty !== last.y) {
            lastTRef.current = {
              x: tx,
              y: ty
            };
            const tile = THE_MAP[ty]?.[tx];
            if (tile === T_GRASS || tile === T_SAND) {
              stepRef.current++;
              const rate = tile === T_GRASS ? 0.22 : 0.12;
              if (stepRef.current > 6 && Math.random() < rate) {
                stepRef.current = 0;
                let pool;
                if (tile === T_SAND) {
                  pool = tx < 30 ? ["moewix", "laeufi", "wurmli"] : ["moewix", "laeufi", "krebsor", "haubi"];
                } else if (tx < 22) {
                  pool = ty < 18 ? ["karpfi", "forellius", "wurmli", "libella"] : ["karpfi", "barschi", "wurmli"];
                } else if (tx < 36) {
                  pool = ty < 18 ? ["hechtus", "forellius", "libella"] : ["barschi", "karpfi", "libella", "wurmli"];
                } else if (tx < 48) {
                  pool = ty < 18 ? ["hechtus", "zanderan", "libella"] : ["hechtus", "forellius", "moewix"];
                } else {
                  pool = ty < 20 ? ["zanderan", "hechtus", "haubi"] : ["welsio", "zanderan", "haubi"];
                }
                pool = pool.concat(weatherGuests(), timeGuests());
                AUDIO.sfx("encounter");
                cancelAnimationFrame(rafRef.current);
                onWild(pool[Math.floor(Math.random() * pool.length)]);
                return;
              }
            } else {
              stepRef.current = 0;
            }
            if (tile === T_DIVE) {
              if (!(liveRef.current.items?.tauchmaske > 0)) {
                AUDIO.sfx("deny");
                showMsg("🤿 Hier könnte man tauchen – dafür braucht man eine Tauchmaske.", 3000);
              } else {
                AUDIO.sfx("door");
                cancelAnimationFrame(rafRef.current);
                showMsg("🤿 Abtauchen...");
                setTimeout(() => onDive(), 350);
                return;
              }
            }
            const cid = ENTRANCE[tile];
            if (cid) {
              const city = CITIES.find(c => c.id === cid);
              if (city) {
                const reason = canEnter ? canEnter(city) : null;
                if (reason) {
                  AUDIO.sfx("deny");
                  lastTRef.current = {
                    x: tx,
                    y: ty
                  };
                  showMsg(reason, 2600);
                } else {
                  cancelAnimationFrame(rafRef.current);
                  showMsg(`→ ${city.name}`);
                  setTimeout(() => onEnterTown(city), 350);
                  return;
                }
              }
            }
            if (tile === T_WALOX) {
              if (player.waloxDefeated) {
                cancelAnimationFrame(rafRef.current);
                setTimeout(() => onStrudel(), 250);
                return;
              } else if (!player.waloxUnlocked) {
                showMsg("Die Mitte des Sees liegt still da...");
              } else if (liveRef.current.team.every(m => (m.level || 1) < MAXLV)) {
                showMsg("Etwas Gewaltiges regt sich in der Tiefe! Komm mit einem Aquariummon auf Lv3 wieder.", 3000);
              } else if (liveRef.current.team.length >= 3 && (liveRef.current.box?.length || 0) >= BOX_MAX) {
                showMsg("🐳 Box voll! Walox braucht Platz – lass erst ein Aquariummon frei.", 3000);
              } else {
                cancelAnimationFrame(rafRef.current);
                AUDIO.sfx("legend");
                showMsg("⭐ WALOX erhebt sich!");
                setTimeout(() => onWalox(), 550);
                return;
              }
            }
          }
        }
      }
      const W = canvas.width,
        H = canvas.height;
      ctx.fillStyle = "#020c18";
      ctx.fillRect(0, 0, W, H);
      const camX = Math.max(0, Math.min(posRef.current.x - W / 2, (MAP_W - 1) * TS - W));
      const camY = Math.max(0, Math.min(posRef.current.y - H / 2, (MAP_H - 1) * TS - H));
      const sx = Math.floor(camX / TS),
        sy = Math.floor(camY / TS),
        ex = Math.ceil((camX + W) / TS) + 1,
        ey = Math.ceil((camY + H) / TS) + 1;
      for (let ty2 = sy; ty2 < ey; ty2++) for (let tx2 = sx; tx2 < ex; tx2++) {
        if (ty2 < 0 || ty2 >= MAP_H || tx2 < 0 || tx2 >= MAP_W) continue;
        const tt = THE_MAP[ty2]?.[tx2] ?? 0,
          ppx = tx2 * TS - camX,
          ppy = ty2 * TS - camY;
        drawTile(ctx, tt, ppx, ppy, TS, frame, tx2, ty2);
        drawAutotileEdges(ctx, THE_MAP, tt, ppx, ppy, TS, frame, tx2, ty2, MAP_W, MAP_H);
      }
      CITIES.forEach(c => {
        if (c.id === "ravensburg" && !player.waloxDefeated) return;
        const beaten = player.beaten?.includes(c.id);
        const lx = c.x * TS - camX + TS / 2,
          ly = c.y * TS - camY - 8;
        if (lx < -60 || lx > W + 60 || ly < -30 || ly > H + 30) return;
        const nm = c.name + (beaten ? " ✓" : "");
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        const tw = ctx.measureText(nm).width;
        ctx.fillStyle = "rgba(2,12,24,.8)";
        ctx.fillRect(lx - tw / 2 - 5, ly - 12, tw + 10, 14);
        ctx.strokeStyle = beaten ? "rgba(0,230,118,.6)" : "rgba(251,191,36,.6)";
        ctx.lineWidth = 1;
        ctx.strokeRect(lx - tw / 2 - 5, ly - 12, tw + 10, 14);
        ctx.fillStyle = beaten ? "#4ade80" : "#fbbf24";
        ctx.fillText(nm, lx, ly);
      });
      if (player.waloxDefeated) {
        const sx2 = WALOX_TILE.x * TS - camX + TS / 2,
          sy2 = WALOX_TILE.y * TS - camY + TS / 2;
        if (sx2 > -60 && sx2 < W + 60 && sy2 > -60 && sy2 < H + 60) drawStrudel(ctx, sx2, sy2, frame);
      } else if (player.waloxUnlocked) {
        const wsx = WALOX_TILE.x * TS - camX + TS / 2,
          wsy = (WALOX_TILE.y - 2) * TS - camY + TS / 2;
        if (wsx > -60 && wsx < W + 60 && wsy > -60 && wsy < H + 60) drawWaloxOnMap(ctx, wsx, wsy, frame);
      }
      drawAmbient(ctx, camX, camY, W, H, frame);
      drawPlayer(ctx, posRef.current.x - camX, posRef.current.y - camY, facingRef.current, moving, frame, genderRef.current);
      drawDayNight(ctx, W, H, posRef.current.x - camX, posRef.current.y - camY, 46);
      drawWeather(ctx, W, H, frame, 46);
      drawFireworks(ctx, W, H, frame, 46);
      // Minimap
      const mm = 48,
        mms = mm / Math.max(MAP_W, MAP_H),
        mmx = W - mm - 8,
        mmy = 8;
      ctx.fillStyle = "rgba(2,12,24,.75)";
      ctx.fillRect(mmx - 2, mmy - 2, mm + 4, mm + 4);
      ctx.strokeStyle = "#1e5a8a";
      ctx.lineWidth = 1;
      ctx.strokeRect(mmx - 2, mmy - 2, mm + 4, mm + 4);
      for (let ty2 = 0; ty2 < MAP_H; ty2++) for (let tx2 = 0; tx2 < MAP_W; tx2++) {
        const t2 = THE_MAP[ty2][tx2];
        ctx.fillStyle = t2 === T_WATER ? "#0e4a7a" : t2 === T_TREE ? "#0d2008" : t2 >= 5 && t2 <= 9 || t2 === T_RAVENS ? "#fbbf24" : t2 === T_HOUSE ? "#374151" : t2 === T_PATH ? "#92400e" : t2 === T_SAND ? "#ca8a04" : t2 === T_OWPIER ? "#78350f" : t2 === T_WALOX ? player.waloxDefeated ? "#7dd3fc" : "#22d3ee" : t2 === T_DIVE ? "#f87171" : "#166534";
        ctx.fillRect(mmx + tx2 * mms, mmy + ty2 * mms, Math.ceil(mms), Math.ceil(mms));
      }
      ctx.fillStyle = "#f87171";
      ctx.beginPath();
      ctx.arc(mmx + Math.floor(posRef.current.x / TS) * mms + mms / 2, mmy + Math.floor(posRef.current.y / TS) * mms + mms / 2, 2, 0, Math.PI * 2);
      ctx.fill();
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
      background: "rgba(2,12,24,.82)",
      border: "1px solid #1e5a8a",
      color: "#38bdf8",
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
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      position: "relative",
      overflow: "hidden",
      background: "#020c18"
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
      background: "rgba(2,12,24,.85)",
      border: "1px solid #0e2a4a",
      padding: "5px 8px",
      borderRadius: 4,
      display: "flex",
      gap: 4,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: player.gender === "f" ? "#f9a8d4" : "#93c5fd",
      fontSize: "clamp(5px,.9vw,7px)",
      marginRight: 2
    }
  }, player.name, titleOf(player) && React.createElement("span", { style: { color: "#fbbf24", marginLeft: 3 } }, "«", titleOf(player), "»")), player.team.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      filter: `drop-shadow(0 0 3px ${m.color})`
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: m.key,
    size: 20
  })))), /*#__PURE__*/React.createElement("button", {
    onClick: onMenu,
    style: {
      position: "absolute",
      top: 8,
      right: 62,
      background: "rgba(2,12,24,.85)",
      border: "1px solid #1e5a8a",
      color: "#38bdf8",
      fontSize: "clamp(5px,1vw,8px)",
      fontFamily: "inherit",
      padding: "5px 8px",
      cursor: "pointer",
      borderRadius: 4
    }
  }, "📋 MENÜ"), msg && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "40%",
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(2,12,24,.92)",
      border: "1px solid #1e5a8a",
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
  }, /*#__PURE__*/React.createElement("div", null), dBtn("ArrowUp", "↑"), /*#__PURE__*/React.createElement("div", null), dBtn("ArrowLeft", "←"), /*#__PURE__*/React.createElement("div", null), dBtn("ArrowRight", "→"), /*#__PURE__*/React.createElement("div", null), dBtn("ArrowDown", "↓"), /*#__PURE__*/React.createElement("div", null)));
}
