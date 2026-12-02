// Guarda la app en el teléfono para que funcione sin internet.
// Con internet, la página siempre busca primero la versión nueva.
// Lo privado (exámenes, audios) lo guarda app.js aparte, en la caché "n1-privado".
const VERSION = "n1-v1";
const FILES = ["./", "./index.html", "./app.js", "./estilos.css", "./temario/temas.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== "n1-privado").map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.pathname.includes("/api/")) return; // el servidor privado no pasa por acá

  if (req.mode === "navigate") {
    e.respondWith(fetch(req, { cache: "no-cache" })
      .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put("./", copy)); return res; })
      .catch(() => caches.match("./")));
    return;
  }

  // Archivos de la app y fuentes: primero internet (para tener lo último), si no hay, lo guardado.
  e.respondWith(fetch(req)
    .then(res => { if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; })
    .catch(() => caches.match(req)));
});
