const CACHE = "police-v3";
const FICHIERS = [
  "/Fonts/",
  "/Fonts/index.html",
  "/Fonts/manifest.json",
  "/Fonts/icons/icon-192.png",
  "/Fonts/icons/icon-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      Promise.all(FICHIERS.map((f) => c.add(f).catch(() => null)))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((noms) =>
      Promise.all(noms.filter((n) => n !== CACHE).map((n) => caches.delete(n)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((rep) => rep || fetch(e.request).then((net) => {
      const copie = net.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copie));
      return net;
    }).catch(() => caches.match("/Fonts/index.html")))
  );
});