
/* ═══════════════════════════════════════════════════ STEUERUNG ═══
   Eine Stelle für Tastatur, Touch, Maus und Gamepad.
   Auf Karten fragt der Bildschirm INPUT.move() ab. In Menüs und Kämpfen bewegt
   dieselbe Eingabe die Auswahl. Welche Knöpfe gemeint sind, steht am Element:
     data-layer    liegt über allem anderen (Menü, Shop, Auswahl im Kampf)
     data-scroll   scrollbarer Inhalt eines Bildschirms
     data-primary  Hauptaktion, wenn nichts ausgewählt ist (Enter, A)
     data-back     Zurück (Escape, B)
     data-menu     Menü öffnen (Escape, M, Start)
     data-tabs     Reiterleiste (LB/RB blättern)
     data-lb/-rb   Schultertasten auf der Karte */
const DIRS = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] };
const INPUT = {
  keys: new Set(),
  pad: { x: 0, y: 0 },
  stick: { x: 0, y: 0 },
  point: null, // gedrückte Maus/Finger auf der Karte
  anchor: null, // Spielfigur auf dem Bildschirm
  walkers: 0, // aktive Kartenbildschirme
  mode: "mouse", // "touch" | "mouse" | "keys" | "pad"
  subs: new Set(),
  lastEl: null,

  setMode(m) {
    if (this.mode === m) return;
    this.mode = m;
    document.documentElement.dataset.input = m;
    this.subs.forEach(f => f());
  },
  layer() {
    const l = document.querySelectorAll("[data-layer]");
    return l.length ? l[l.length - 1] : null;
  },
  uiRoot() {
    return this.layer() || document.getElementById("root");
  },
  walking() {
    return this.walkers > 0 && !this.layer();
  },
  reset() {
    this.keys.clear();
    this.pad = { x: 0, y: 0 };
    this.stick = { x: 0, y: 0 };
    this.point = null;
  },
  /* Laufrichtung als Vektor mit Länge 0 bis 1 */
  move() {
    if (!this.walking()) return { x: 0, y: 0 };
    let x = this.pad.x + this.stick.x, y = this.pad.y + this.stick.y;
    this.keys.forEach(k => { x += DIRS[k][0]; y += DIRS[k][1]; });
    if (!x && !y && this.point && this.anchor) {
      const dx = this.point.x - this.anchor.x, dy = this.point.y - this.anchor.y;
      if (Math.hypot(dx, dy) > 16) { x = dx; y = dy; }
    }
    const len = Math.hypot(x, y);
    return len > 1 ? { x: x / len, y: y / len } : { x, y };
  },

  /* ── Auswahl in Menüs ── */
  usable(el) {
    return !!el && el.isConnected && !el.disabled && el.getClientRects().length > 0;
  },
  current(root) {
    const a = document.activeElement;
    if (a && a !== document.body && root.contains(a) && this.usable(a)) return a;
    return this.lastEl && root.contains(this.lastEl) && this.usable(this.lastEl) ? this.lastEl : null;
  },
  focus(el) {
    this.lastEl = el;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "nearest", inline: "nearest" });
  },
  nav(dx, dy) {
    const root = this.uiRoot();
    const els = [...root.querySelectorAll("button,a[href],input,textarea,[role=button]")].filter(e => this.usable(e));
    const cur = this.current(root);
    if (!cur) {
      const first = els.find(e => e.dataset.autofocus !== undefined) || els[0];
      if (first) this.focus(first); else this.scroll(dy * 140);
      return;
    }
    if (document.activeElement !== cur) return this.focus(cur);
    const c = cur.getBoundingClientRect();
    const gap = (a1, a2, b1, b2) => Math.max(0, b1 - a2, a1 - b2);
    let best = null, cost = Infinity;
    for (const e of els) {
      if (e === cur) continue;
      const r = e.getBoundingClientRect();
      const mx = (r.left + r.right - c.left - c.right) / 2, my = (r.top + r.bottom - c.top - c.bottom) / 2;
      if (mx * dx + my * dy < 4) continue;
      const gx = gap(c.left, c.right, r.left, r.right), gy = gap(c.top, c.bottom, r.top, r.bottom);
      if (dx && gy > 0) continue; // links/rechts bleibt in der Zeile
      if (dy && !gy) continue;
      const k = dx ? gx : gy + gx * 2 + Math.abs(mx) * .1;
      if (k < cost) { cost = k; best = e; }
    }
    // Text ohne Knöpfe nicht überspringen: erst weiterscrollen, dann springen
    const sc = root.querySelector("[data-scroll]");
    if (dy && sc) {
      const room = dy > 0 ? sc.scrollHeight - sc.clientHeight - sc.scrollTop > 2 : sc.scrollTop > 2;
      const v = sc.getBoundingClientRect(), b = best && best.getBoundingClientRect();
      const seen = b && sc.contains(best) && b.top < v.bottom && b.bottom > v.top;
      if (room && !seen) return this.scroll(dy * 140);
    }
    if (best) this.focus(best);
  },
  scroll(px) {
    const root = this.uiRoot();
    const sc = root.querySelector("[data-scroll]") || root;
    sc.scrollTop += px;
  },
  click(sel, root) {
    const l = [...(root || this.uiRoot()).querySelectorAll(sel)].filter(e => this.usable(e));
    if (!l.length) return false;
    l[l.length - 1].click();
    return true;
  },
  openMenu() {
    return this.click("[data-menu]", document);
  },
  confirm() {
    const cur = this.current(this.uiRoot());
    if (cur && document.activeElement === cur && !["INPUT", "TEXTAREA"].includes(cur.tagName)) cur.click(); else this.click("[data-primary]");
  },
  switchTab(d) {
    const tabs = [...this.uiRoot().querySelectorAll("[data-tabs] button")];
    const i = tabs.findIndex(t => t.getAttribute("aria-selected") === "true");
    if (i >= 0) this.focus(tabs[(i + d + tabs.length) % tabs.length]), document.activeElement.click();
  },

  /* ── Tastatur ── */
  onKeyDown(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const typing = e.target && ["INPUT", "TEXTAREA"].includes(e.target.tagName);
    if (typing && e.target.tagName === "TEXTAREA" && k !== "Escape") return;
    if (typing && !["ArrowUp", "ArrowDown", "Escape"].includes(k)) return;
    if (this.walking()) {
      if (DIRS[k]) {
        this.keys.add(k);
        this.setMode("keys");
        e.preventDefault();
      } else if ((k === "Escape" || k === "m") && !e.repeat) this.openMenu();
      else if (k === "q") this.click("[data-lb]");
      else if (k === "e") this.click("[data-rb]");
      else if (k === " ") e.preventDefault();
      return;
    }
    if (DIRS[k]) {
      this.setMode("keys");
      this.nav(...DIRS[k]);
      e.preventDefault();
    } else if (k === "Escape") {
      if (!e.repeat) this.click("[data-back]");
    } else if (k === "Enter" || k === " ") {
      // Ein ausgewählter Knopf reagiert von selbst
      const a = document.activeElement;
      const on = a && a !== document.body && this.uiRoot().contains(a);
      if (on && a.tagName !== "DIV") return;
      e.preventDefault();
      if (on) { if (!e.repeat) a.click(); return; }
      if (!e.repeat) this.click("[data-primary]");
    }
  },

  /* ── Gamepad (Standardbelegung) ── */
  polling: false,
  held: {},
  repeatAt: 0,
  poll(now) {
    const list = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : [];
    if (!list.length) {
      this.polling = false;
      this.stick = { x: 0, y: 0 };
      return;
    }
    requestAnimationFrame(t => this.poll(t));
    const down = i => list.some(g => g.buttons[i] && g.buttons[i].pressed);
    const axis = i => { const v = list.map(g => g.axes[i] || 0).sort((a, b) => Math.abs(b) - Math.abs(a))[0]; return Math.abs(v) < .25 ? 0 : v; };
    const x = (down(15) ? 1 : 0) - (down(14) ? 1 : 0) || axis(0);
    const y = (down(13) ? 1 : 0) - (down(12) ? 1 : 0) || axis(1);
    const hit = i => { const d = down(i), was = this.held[i]; this.held[i] = d; return d && !was; };
    const [a, b, yb, lb, rb, start] = [0, 1, 3, 4, 5, 9].map(hit);
    if (x || y || a || b || yb || lb || rb || start) this.setMode("pad");
    if (this.walking()) {
      this.stick = { x, y };
      if (start || yb) this.openMenu();
      if (lb) this.click("[data-lb]");
      if (rb) this.click("[data-rb]");
      this.repeatAt = Infinity; // gehaltene Richtung nicht ins Menü mitnehmen
      return;
    }
    this.stick = { x: 0, y: 0 };
    const dir = Math.hypot(x, y) > .5;
    if (!dir) this.repeatAt = 0;
    else if (now >= this.repeatAt) {
      this.repeatAt = now + (this.repeatAt ? 130 : 350);
      if (Math.abs(x) > Math.abs(y)) this.nav(Math.sign(x), 0); else this.nav(0, Math.sign(y));
    }
    const sy = axis(3);
    if (sy) this.scroll(sy * 12);
    if (lb) this.switchTab(-1);
    if (rb) this.switchTab(1);
    if (a) this.confirm();
    else if (b || start) this.click("[data-back]");
  },
  startPolling() {
    if (this.polling) return;
    this.polling = true;
    requestAnimationFrame(t => this.poll(t));
  },

  init() {
    this.mode = matchMedia("(pointer: coarse)").matches ? "touch" : "mouse";
    document.documentElement.dataset.input = this.mode;
    window.addEventListener("keydown", e => this.onKeyDown(e));
    window.addEventListener("keyup", e => {
      this.keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key);
    });
    window.addEventListener("blur", () => this.reset());
    document.addEventListener("visibilitychange", () => document.hidden && this.reset());
    window.addEventListener("pointerdown", e => {
      this.lastEl = null;
      this.setMode(e.pointerType === "mouse" ? "mouse" : "touch");
    }, true);
    // Langes Drücken darf kein Menü zum Markieren, Kopieren oder Einfügen öffnen (außer in Eingabefeldern)
    const field = e => e.target.closest && e.target.closest("input,textarea");
    const block = e => { if (!field(e)) e.preventDefault(); };
    document.addEventListener("selectstart", block);
    document.addEventListener("contextmenu", e => { if (e.pointerType !== "mouse") block(e); });
    // Karten und Steuerkreuz: iPhones fragen sonst trotzdem nach
    document.addEventListener("touchstart", e => {
      const el = e.target;
      if (e.cancelable && el.closest && (el.closest("[data-pad]") || el.tagName === "CANVAS" && el.style.touchAction === "none")) e.preventDefault();
    }, { passive: false });
    window.addEventListener("gamepadconnected", () => this.startPolling());
    this.startPolling();
  }
};
/* Meldet einen Kartenbildschirm an, solange er sichtbar ist */
function useWalker() {
  useEffect(() => {
    INPUT.walkers++;
    return () => {
      INPUT.walkers--;
      INPUT.reset();
    };
  }, []);
}
function useInputMode() {
  const [, redraw] = useState(0);
  useEffect(() => {
    const f = () => redraw(n => n + 1);
    INPUT.subs.add(f);
    return () => INPUT.subs.delete(f);
  }, []);
  return INPUT.mode;
}
/* Gedrückt halten (Maus oder Finger): Figur läuft dorthin */
const MAP_POINTER = {
  onPointerDown: e => {
    if (e.button) return;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {}
    INPUT.point = { x: e.clientX, y: e.clientY, id: e.pointerId };
  },
  onPointerMove: e => {
    if (INPUT.point && INPUT.point.id === e.pointerId) INPUT.point = { x: e.clientX, y: e.clientY, id: e.pointerId };
  },
  onPointerUp: () => { INPUT.point = null; },
  onPointerCancel: () => { INPUT.point = null; }
};
/* Tastatur und Gamepad: beim Öffnen eines Bildschirms (oder wenn sich deps ändern) gleich etwas auswählen */
function useAutoFocus(...deps) {
  useEffect(() => {
    if (INPUT.mode !== "keys" && INPUT.mode !== "pad") return;
    const t = setTimeout(() => {
      const root = INPUT.uiRoot(), a = document.activeElement;
      if (a && a !== document.body && root.contains(a) && INPUT.usable(a)) return;
      const cur = INPUT.current(root);
      if (cur) INPUT.focus(cur); else INPUT.nav(0, 1);
    }, 30);
    return () => clearTimeout(t);
  }, deps);
}
