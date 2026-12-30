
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
  useWalker();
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
    const canvas = canvasRef.current;
    if (!canvas) return;
    const view = makeView(canvas), ctx = view.ctx, clock = makeClock();
    const SPEED = 2.2;
    const loop = now => {
      const { f, frame } = clock(now);
      const dir = lockRef.current ? { x: 0, y: 0 } : INPUT.move();
      facingRef.current = facingOf(dir, facingRef.current);
      const moving = !!(dir.x || dir.y);
      if (moving) {
        const next = walkStep(posRef.current, dir, SPEED * f, (cx, cy) => {
          const t2 = CMAP[Math.floor(cy / KTS)]?.[Math.floor(cx / KTS)];
          return t2 !== undefined && !SOLID.has(t2);
        });
        if (next) {
          const { x: nx, y: ny } = next;
          posRef.current = next;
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
      view.begin(KW * KTS, KH * KTS);
      const { W, H } = view;
      ctx.fillStyle = "#020c18";
      ctx.fillRect(0, 0, W, H);
      const [camX, camY] = view.cam(posRef.current);
      if (LOOK.on) drawLookCity(ctx, view, city.id, camX, camY, frame, posRef.current, c => drawLookPlayer(c, posRef.current.x, posRef.current.y, facingRef.current, moving, frame, genderRef.current));
      const sx = Math.floor(camX / KTS),
        sy = Math.floor(camY / KTS),
        ex = Math.ceil((camX + W) / KTS) + 1,
        ey = Math.ceil((camY + H) / KTS) + 1;
      if (!LOOK.on) for (let ty2 = sy; ty2 < ey; ty2++) for (let tx2 = sx; tx2 < ex; tx2++) {
        if (ty2 < 0 || ty2 >= KH || tx2 < 0 || tx2 >= KW) continue;
        const tt = CMAP[ty2]?.[tx2] ?? 1,
          ppx = tx2 * KTS - camX,
          ppy = ty2 * KTS - camY;
        drawCityTile(ctx, tt, ppx, ppy, KTS, frame, tx2, ty2);
        drawAutotileEdges(ctx, CMAP, tt, ppx, ppy, KTS, frame, tx2, ty2, KW, KH);
      }
      if (LOOK.on) lookCityLabels(ctx, city.id, camX, camY, liveRef.current.landmarks);else drawCityDeco(ctx, city.id, camX, camY, frame, liveRef.current.landmarks);
      // Schilder über Arena / Center / Seestern (Positionen aus der Karte)
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      for (let ty2 = 0; ty2 < KH; ty2++) for (let tx2 = 0; tx2 < KW; tx2++) {
        const t2 = CMAP[ty2][tx2];
        if (t2 !== K_ARENA && t2 !== K_CENTER && t2 !== K_SEESTERN) continue;
        const lx = tx2 * KTS - camX + KTS / 2,
          ly = ty2 * KTS - camY - (LOOK.on ? t2 === K_ARENA ? -47 : -31 : 3);
        const txt = t2 === K_ARENA ? (LOOK.on ? "Arena" : "ARENA") + (beaten ? " ✓" : "") : t2 === K_CENTER ? LOOK.on ? "Seestation" : "SEESTATION" : "Prof. Seestern";
        const col = t2 === K_ARENA ? beaten ? "#4ade80" : "#f87171" : t2 === K_CENTER ? "#7dd3fc" : "#c4b5fd";
        if (LOOK.on) {
          lookSign(ctx, txt, lx, ly, t2 === K_ARENA ? "#b23a3a" : t2 === K_CENTER ? "#1f6f95" : "#5a35a0");
          continue;
        }
        const tw = ctx.measureText(txt).width;
        ctx.fillStyle = "rgba(2,12,24,.72)";
        ctx.fillRect(lx - tw / 2 - 3, ly - 12, tw + 6, 13);
        ctx.fillStyle = col;
        ctx.fillText(txt, lx, ly);
      }
      if (!LOOK.on) drawPlayer(ctx, posRef.current.x - camX, posRef.current.y - camY, facingRef.current, moving, frame, genderRef.current);
      if (!LOOK.on) drawDayNight(ctx, W, H, posRef.current.x - camX, posRef.current.y - camY);
      drawWeather(ctx, W, H, frame);
      drawFireworks(ctx, W, H, frame);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      view.close();
    };
  }, [beaten]);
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
    ...MAP_POINTER,
    style: {
      display: "block",
      width: "100%",
      height: "100%",
      touchAction: "none"
    }
  }), React.createElement(HudBox, {
    title: "📍 " + city.name.toUpperCase() + (city.finale ? " ★" : ""),
    team: player.team,
    sky: true
  }), React.createElement(MenuButton, { onMenu }), React.createElement(MapMessage, { msg }), React.createElement(TouchPad, null), React.createElement(MapHints, {
    lines: ["⚔ Arena · ⚓ Seestation", "🎣 Steg: Angeln", "▼ Süden: Ausgang"]
  }));
}
