/* Service worker IPSeru!: jaringan dulu (agar selalu versi terbaru), cache sebagai cadangan offline. */
const CACHE = "ipseru-v9";
const CORE = ["./", "./index.html", "./css/style.css", "./css/fonts.css", "./fonts/baloo2.woff2", "./fonts/jakarta.woff2", "./js/polyfill.js", "./manifest.webmanifest", "./icon.svg", "./js/app.js", "./js/content-eko2.js", "./js/content-geo2.js", "./js/content-glos.js", "./js/content-mtk1.js", "./js/content-mtk2.js", "./js/content-mtk3.js", "./js/games-mtk.js", "./js/games-bab.js", "./js/games-bab-sos.js", "./js/games-bab-geo.js", "./js/games-bab-eko.js", "./js/games-bab-pkn.js", "./js/games-bab-ideo.js", "./js/games-bab-sej.js", "./js/games-dunia.js", "./js/hub.js", "./js/content-hots1.js", "./js/content-hots2.js", "./js/content-hots3.js", "./js/content-hots4.js", "./js/content-ideologi.js", "./js/content-islam.js", "./js/content-khas.js", "./js/content-pkn.js", "./js/content-pkn2.js", "./js/content-sej2.js", "./js/content-sejarah.js", "./js/content-seru.js", "./js/content-sos2.js", "./js/content.js", "./js/games-khas.js", "./js/games-otak.js", "./js/games-party.js", "./js/games-seru.js", "./js/games-bot.js", "./js/games-solo.js", "./js/games.js", "./js/avatar.js", "./js/vendor/peerjs.min.js"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== self.location.origin && !font) return;
  if (url.pathname.includes("/api/")) return;
  e.respondWith(fetch(e.request).then((res) => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request).then((hit) => hit || (e.request.mode === "navigate" ? caches.match("./index.html") : undefined))));
});
