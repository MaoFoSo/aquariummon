
/* ═══════════════════════════════════════════════════ ALS APP INSTALLIEREN ═══
   sw.js hält das Spiel offline bereit. Archivkopien haben kein Manifest und bleiben normale Seiten. */
const APP = {
  prompt: null, // Installationsangebot des Browsers
  offline: false, // Spiel ist vollständig auf dem Gerät
  failed: false, // Browser erlaubt kein Offline-Spiel
  subs: new Set(),
  changed() {
    this.subs.forEach(f => f());
  },
  possible: () => !!document.querySelector("link[rel=manifest]") && location.protocol.startsWith("http"),
  installed: () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true,
  ios: () => /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1,
  init() {
    if (!this.possible()) return;
    window.addEventListener("beforeinstallprompt", e => {
      e.preventDefault();
      this.prompt = e;
      this.changed();
    });
    window.addEventListener("appinstalled", () => {
      this.prompt = null;
      this.changed();
    });
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {
        this.failed = true;
        this.changed();
      });
      navigator.serviceWorker.ready.then(() => {
        this.offline = true;
        this.changed();
      });
    } else this.failed = true;
    // Installierte App: Browser bitten, den Spielstand nicht von selbst zu löschen
    if (this.installed() && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  },
  async install() {
    const p = this.prompt;
    if (!p) return;
    this.prompt = null;
    p.prompt();
    await p.userChoice;
    this.changed();
  }
};
function useApp() {
  const [, redraw] = useState(0);
  useEffect(() => {
    const f = () => redraw(n => n + 1);
    APP.subs.add(f);
    return () => APP.subs.delete(f);
  }, []);
}
