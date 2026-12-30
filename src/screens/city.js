
/* ═══════════════════════════════════════════════════ CITY INTERIOR ═══ */
function CityInterior({
  city,
  player,
  beaten,
  onArena,
  onCenter,
  onFish,
  onExit,
  onMenu,
  onSeestern,
  onLandmark,
  onTree
}) {
  const canvasRef = useRef(null);
  const lmSeenRef = useRef(new Set());
  const treeRef = useRef(false);
  const CMAP = cityMap(city.id);
  const start = cityEntryPos(city.id);
  const posRef = useRef({
    ...start.pos
  });
  const facingRef = useRef(start.facing);
  const keysRef = useRef({});
  const lastTRef = useRef({
    x: Math.floor(start.pos.x / KTS),
    y: Math.floor(start.pos.y / KTS)
  });
  const rafRef = useRef(null);
  const [msg, setMsg] = useState("");
  const msgTRef = useRef(null);
  const genderRef = useRef(player.gender);
  const liveRef = useRef(player);
  liveRef.current = player;
  const lockRef = useRef(false);
  function showMsg(txt, ms = 2200) {
    setMsg(txt);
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
    const SPEED = 2.2;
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
        const corners = [[nx - 9, ny - 5], [nx + 9, ny - 5], [nx - 9, ny + 9], [nx + 9, ny + 9]];
        const ok = corners.every(([cx, cy]) => {
          const tx = Math.floor(cx / KTS),
            ty = Math.floor(cy / KTS);
          const t2 = CMAP[ty]?.[tx];
          return t2 !== undefined && !SOLID.has(t2);
        });
        if (ok) {
          posRef.current = {
            x: nx,
            y: ny
          };
          const tx = Math.floor(nx / KTS),
            ty = Math.floor(ny / KTS);
          const last = lastTRef.current;
          if (tx !== last.x || ty !== last.y) {
            lastTRef.current = {
              x: tx,
              y: ty
            };
            const tile = CMAP[ty]?.[tx];
            // Wahrzeichen entdecken (v6): Spieler steht höchstens 1 Kachel neben dem Wahrzeichen
            cityMarks(city.id).forEach(mk => {
              const id = city.id + ":" + mk.kind;
              if (lmSeenRef.current.has(id) || (liveRef.current.landmarks || []).includes(id)) return;
              if (tx >= mk.x - 1 && tx <= mk.x + mk.w && ty >= mk.y - 1 && ty <= mk.y + mk.h) {
                lmSeenRef.current.add(id);
                onLandmark && onLandmark(id, mk.label);
              }
            });
            // Lichterbaum (v37): Geschenk einmal pro Tag
            if (isWinterMusic()) {
              const tr = cityTree(city.id);
              const lp = liveRef.current;
              if (tr && Math.abs(tx - tr.x) <= 1 && Math.abs(ty - tr.y) <= 1 && lp.treeDay !== todayStr() && !treeRef.current) {
                treeRef.current = true;
                onTree && onTree(city.id);
              }
            }
            if (tile === K_ARENA && !lockRef.current) {
              lockRef.current = true;
              if (beaten) {
                showMsg("🏟 Arena bereits gemeistert!");
                setTimeout(() => lockRef.current = false, 900);
              } else {
                cancelAnimationFrame(rafRef.current);
                onArena();
                return;
              }
            } else if (tile === K_CENTER && !lockRef.current) {
              lockRef.current = true;
              showMsg("⚓ Deine Aquariummon sind vollständig erholt!", 2400);
              onCenter();
              setTimeout(() => lockRef.current = false, 1200);
            } else if (tile === K_PIER && !lockRef.current) {
              if ((liveRef.current.rods || 0) <= 0) {
                AUDIO.sfx("deny");
                showMsg("🎣 Keine Angelwürfe mehr! In der Seestation auffüllen (⚓).", 3000);
              } else if (liveRef.current.team.length >= 3 && (liveRef.current.box?.length || 0) >= BOX_MAX) {
                AUDIO.sfx("deny");
                showMsg("🐟 Box voll! Lass erst ein Aquariummon frei (Menü → Box).", 3000);
              } else {
                lockRef.current = true;
                cancelAnimationFrame(rafRef.current);
                onFish();
                return;
              }
            } else if (tile === K_EXIT && !lockRef.current) {
              lockRef.current = true;
              cancelAnimationFrame(rafRef.current);
              showMsg(`→ Verlasse ${city.name}...`);
              setTimeout(() => onExit(), 350);
              return;
            } else if (tile === K_SEESTERN && !lockRef.current) {
              lockRef.current = true;
              cancelAnimationFrame(rafRef.current);
              onSeestern && onSeestern();
              return;
            }
          }
        }
      }
      const W = canvas.width,
        H = canvas.height;
      ctx.fillStyle = "#020c18";
      ctx.fillRect(0, 0, W, H);
      const worldW = KW * KTS,
        worldH = KH * KTS;
      const camX = Math.max(0, Math.min(posRef.current.x - W / 2, Math.max(0, worldW - W)));
      const camY = Math.max(0, Math.min(posRef.current.y - H / 2, Math.max(0, worldH - H)));
      const sx = Math.floor(camX / KTS),
        sy = Math.floor(camY / KTS),
        ex = Math.ceil((camX + W) / KTS) + 1,
        ey = Math.ceil((camY + H) / KTS) + 1;
      for (let ty2 = sy; ty2 < ey; ty2++) for (let tx2 = sx; tx2 < ex; tx2++) {
        if (ty2 < 0 || ty2 >= KH || tx2 < 0 || tx2 >= KW) continue;
        const tt = CMAP[ty2]?.[tx2] ?? 1,
          ppx = tx2 * KTS - camX,
          ppy = ty2 * KTS - camY;
        drawCityTile(ctx, tt, ppx, ppy, KTS, frame, tx2, ty2);
        drawAutotileEdges(ctx, CMAP, tt, ppx, ppy, KTS, frame, tx2, ty2, KW, KH);
      }
      drawCityDeco(ctx, city.id, camX, camY, frame, liveRef.current.landmarks);
      // Schilder über Arena / Center / Seestern (Positionen aus der Karte)
      ctx.font = "bold 8px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      for (let ty2 = 0; ty2 < KH; ty2++) for (let tx2 = 0; tx2 < KW; tx2++) {
        const t2 = CMAP[ty2][tx2];
        if (t2 !== K_ARENA && t2 !== K_CENTER && t2 !== K_SEESTERN) continue;
        const lx = tx2 * KTS - camX + KTS / 2,
          ly = ty2 * KTS - camY - 3;
        const txt = t2 === K_ARENA ? beaten ? "ARENA ✓" : "ARENA" : t2 === K_CENTER ? "SEESTATION" : "Prof. Seestern";
        const col = t2 === K_ARENA ? beaten ? "#4ade80" : "#f87171" : t2 === K_CENTER ? "#7dd3fc" : "#c4b5fd";
        const tw = ctx.measureText(txt).width;
        ctx.fillStyle = "rgba(2,12,24,.72)";
        ctx.fillRect(lx - tw / 2 - 3, ly - 10, tw + 6, 11);
        ctx.fillStyle = col;
        ctx.fillText(txt, lx, ly);
      }
      drawPlayer(ctx, posRef.current.x - camX, posRef.current.y - camY, facingRef.current, moving, frame, genderRef.current);
      drawDayNight(ctx, W, H, posRef.current.x - camX, posRef.current.y - camY, 70);
      drawWeather(ctx, W, H, frame, 70);
      drawFireworks(ctx, W, H, frame, 70);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [beaten]);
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
      color: "#fbbf24",
      fontSize: "clamp(6px,1vw,9px)",
      marginRight: 4
    }
  }, "📍 ", city.name.toUpperCase(), city.finale ? " ★" : ""), player.team.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      filter: `drop-shadow(0 0 3px ${m.color})`
    }
  }, /*#__PURE__*/React.createElement(MonSprite, {
    monKey: m.key,
    size: 20
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "calc(env(safe-area-inset-top, 0px) + 42px)",
      left: "50%",
      transform: "translateX(-50%)",
      textAlign: "center",
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fde047",
      fontSize: "clamp(9px,2vw,15px)",
      letterSpacing: "3px",
      textShadow: "0 2px 0 #1c1917, 0 0 14px #ca8a04"
    }
  }, city.name.toUpperCase())), /*#__PURE__*/React.createElement("button", {
    onClick: onMenu,
    style: {
      position: "absolute",
      top: 8,
      right: 8,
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
      top: "38%",
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(2,12,24,.92)",
      border: "1px solid #1e5a8a",
      padding: "8px 16px",
      color: "#e0f2fe",
      fontSize: "clamp(6px,1.2vw,10px)",
      fontFamily: "'Press Start 2P',monospace",
      whiteSpace: "nowrap",
      borderRadius: 4,
      textAlign: "center"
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
      color: "#1e3a5a",
      fontSize: "clamp(4px,.7vw,6px)",
      textAlign: "right",
      lineHeight: 1.8
    }
  }, "⚔ Arena · ⚓ Seestation", /*#__PURE__*/React.createElement("br", null), "🎣 Steg = Angeln", /*#__PURE__*/React.createElement("br", null), "▼ Süden = Ausgang"));
}
