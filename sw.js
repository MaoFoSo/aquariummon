// Hält AquariumMon offline bereit.
// Das Spiel selbst kommt immer zuerst frisch aus dem Netz, damit neue Versionen sofort ankommen.
// Bibliotheken, Schrift und Symbole ändern sich nicht und kommen aus dem Speicher.
// Archivversionen (versions/) laufen unverändert am Speicher vorbei.
const CACHE = "aquariummon-2";
const FILES = [
  "./",
  "datenschutz.html",
  "manifest.webmanifest",
  "vendor/react-18.2.0.production.min.js",
  "vendor/react-dom-18.2.0.production.min.js",
  "vendor/three-r128.min.js",
  "vendor/fonts/fredoka-latin-600-normal.woff2",
  "vendor/fonts/press-start-2p-latin-400-normal.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
];
const PAGES = ["", "index.html", "datenschutz.html"];
const WAIT = 4000; // so lange darf ein langsames Netz brauchen (ms)
const url = (f) => new URL(f, self.registration.scope).href;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(url(f), { cache: "no-cache" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("aquariummon-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function page(e, key) {
  const cache = await caches.open(CACHE);
  const fresh = fetch(key, { cache: "no-cache" }).then(async (r) => {
    if (r.ok) await cache.put(key, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  const saved = await cache.match(key);
  if (!saved) return fresh;
  const late = new Promise((ok) => setTimeout(ok, WAIT, saved));
  return Promise.race([fresh.then((r) => (r.ok ? r : saved), () => saved), late]);
}

async function asset(req) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(req, { ignoreSearch: true });
  if (saved) return saved;
  const r = await fetch(req);
  if (r.ok) await cache.put(req, r.clone());
  return r;
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const path = e.request.url.slice(self.registration.scope.length).replace(/[?#].*/, "");
  if (e.request.mode === "navigate" && PAGES.includes(path)) e.respondWith(page(e, url(path === "index.html" || !path ? "./" : path)));
  else if (/^(vendor|icons)\//.test(path)) e.respondWith(asset(e.request));
  else if (path === "manifest.webmanifest") e.respondWith(fetch(e.request).catch(() => caches.match(url(path))));
});
