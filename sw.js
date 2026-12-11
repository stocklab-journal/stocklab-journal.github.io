// Service worker de StockLab (iPhone). Aucune donnée personnelle ne passe ici : les données restent
// dans le stockage privé de l'app ; les requêtes vers le serveur de synchronisation ne sont jamais mises en cache.
// Mises à jour : la nouvelle version attend ; elle n'est activée qu'après l'accord de l'utilisateur.
const PREFIX = "stocklab-mobile-";
const CACHE = PREFIX + "a3560b54a167";
const ASSETS = ["./","./assets/dist-js-BMkRz5Da.js","./assets/dist-js-KTDzzEOy.js","./assets/dist-js-WDC_a1e0.js","./assets/index-CGc8P7u0.js","./assets/index-cMCZc3x5.css","./assets/sql-wasm-Bu87Kycj.wasm","./favicon-64.png","./icon-180.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./index.html","./manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
});

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "ACTIVER") self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  if (req.mode === "navigate") {
    e.respondWith(caches.open(CACHE).then((c) => c.match("./index.html")).then((hit) => hit || fetch(req)));
    return;
  }
  e.respondWith(caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((hit) => hit || fetch(req)));
});
