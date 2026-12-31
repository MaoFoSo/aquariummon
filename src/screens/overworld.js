
/* Minikarte unter dem Menüknopf, die Karte selbst wird nur einmal gezeichnet */
function MiniMap({ dotRef, walox }) {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    if (LOOK.on) { lookMiniMap(ctx); return; }
    for (let y = 0; y < MAP_H; y++) for (let x = 0; x < MAP_W; x++) {
      const t = THE_MAP[y][x];
      ctx.fillStyle = t === T_WATER ? "#0e4a7a" : t === T_TREE ? "#0d2008" : t >= 5 && t <= 9 || t === T_RAVENS ? "#fbbf24" : t === T_HOUSE ? "#374151" : t === T_PATH ? "#92400e" : t === T_SAND ? "#ca8a04" : t === T_OWPIER ? "#78350f" : t === T_WALOX ? walox ? "#7dd3fc" : "#22d3ee" : t === T_DIVE ? "#f87171" : "#166534";
      ctx.fillRect(x, y, 1, 1);
    }
  }, [walox]);
  return React.createElement("div", {
    style: { position: "absolute", top: safe("top", 60), right: safe("right", 8), width: "clamp(72px, 13vmin, 130px)", border: "2px solid #233a63", borderRadius: 11, overflow: "hidden", opacity: .92, pointerEvents: "none", zIndex: 4 }
  }, React.createElement("canvas", { ref, width: MAP_W, height: MAP_H, style: { display: "block", width: "100%", imageRendering: "pixelated" } }),
    React.createElement("div", { ref: dotRef, style: { position: "absolute", width: 6, height: 6, margin: "-3px 0 0 -3px", borderRadius: "50%", background: "#f87171", border: "1px solid #fff" } }));
}

/* Oberwelt im bisherigen Stil */
function drawOldWorld(ctx, W, H, camX, camY, frame, p, player, drawFigure) {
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
    ctx.font = "bold 13px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    const tw = ctx.measureText(nm).width;
    ctx.fillStyle = "rgba(2,12,24,.8)";
    ctx.fillRect(lx - tw / 2 - 5, ly - 15, tw + 10, 17);
    ctx.strokeStyle = beaten ? "rgba(0,230,118,.6)" : "rgba(251,191,36,.6)";
    ctx.lineWidth = 1;
    ctx.strokeRect(lx - tw / 2 - 5, ly - 15, tw + 10, 17);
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
  drawFigure();
  drawDayNight(ctx, W, H, p.x - camX, p.y - camY);
}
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
  useWalker();
  const stepRef = useRef(0);
  const lastTRef = useRef({
    x: Math.floor(OW.pos.x / TS),
    y: Math.floor(OW.pos.y / TS)
  });
  const rafRef = useRef(null);
  const dotRef = useRef(null);
  const [msg, setMsg] = useState("");
  const msgTRef = useRef(null);
  const genderRef = useRef(player.gender);
  const liveRef = useRef(player);
  liveRef.current = player;
  function showMsg(txt, ms = 2200) {
    setMsg(txt);
    clearTimeout(msgTRef.current);
    msgTRef.current = setTimeout(() => setMsg(""), ms);
  }
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const view = makeView(canvas), ctx = view.ctx, clock = makeClock();
    const SPEED = 2.4;
    const loop = now => {
      const { f, frame } = clock(now);
      const dir = INPUT.move();
      facingRef.current = facingOf(dir, facingRef.current);
      const moving = !!(dir.x || dir.y);
      if (moving) {
        const next = walkStep(posRef.current, dir, SPEED * f, (cx, cy) => {
          const t2 = THE_MAP[Math.floor(cy / TS)]?.[Math.floor(cx / TS)];
          return t2 !== undefined && t2 !== T_TREE && t2 !== T_WATER && t2 !== T_HOUSE;
        });
        if (next) {
          const { x: nx, y: ny } = next;
          posRef.current = next;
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
      view.begin((MAP_W - 1) * TS, (MAP_H - 1) * TS);
      const { W, H } = view;
      ctx.fillStyle = "#020c18";
      ctx.fillRect(0, 0, W, H);
      const [camX, camY] = view.cam(posRef.current);
      if (LOOK.on) drawLookWorld(ctx, view, camX, camY, frame, posRef.current, player, c => drawLookPlayer(c, posRef.current.x, posRef.current.y, facingRef.current, moving, frame, genderRef.current));
      else drawOldWorld(ctx, W, H, camX, camY, frame, posRef.current, player, () => drawPlayer(ctx, posRef.current.x - camX, posRef.current.y - camY, facingRef.current, moving, frame, genderRef.current));
      drawWeather(ctx, W, H, frame);
      drawFireworks(ctx, W, H, frame);
      if (dotRef.current) {
        dotRef.current.style.left = posRef.current.x / (MAP_W * TS) * 100 + "%";
        dotRef.current.style.top = posRef.current.y / (MAP_H * TS) * 100 + "%";
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      view.close();
    };
  }, []);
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
      height: "100%",
      touchAction: "none"
    }
  }), React.createElement(HudBox, {
    title: player.name + (titleOf(player) ? " «" + titleOf(player) + "»" : ""),
    who: lookPersonOf("PLAYER", player.gender),
    titleCol: player.gender === "f" ? "#a8366f" : "#1f6f95",
    team: player.team,
    sky: true
  }), React.createElement(MenuButton, { onMenu }), React.createElement(MiniMap, { dotRef, walox: player.waloxDefeated }), React.createElement(MapMessage, { msg }), React.createElement(TouchPad, null));
}
