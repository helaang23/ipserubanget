/* Service worker IPSeru!: jaringan dulu (agar selalu versi terbaru), cache sebagai cadangan offline. */
const CACHE = "ipseru-v20";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./fonts/baloo2.woff2", "./fonts/jakarta.woff2", "./fonts/inter.woff2", "./css/dark.css", "./css/ios.css", "./js/icons.js", "./js/ios.js", "./css/fonts.css", "./css/style.css", "./js/polyfill.js", "./js/config.js", "./js/content.js", "./js/content-pkn.js", "./js/content-sejarah.js", "./js/content-khas.js", "./js/content-sos2.js", "./js/content-geo2.js", "./js/content-eko2.js", "./js/content-pkn2.js", "./js/content-ideologi.js", "./js/content-sej2.js", "./js/content-islam.js", "./js/content-seru.js", "./js/content-mtk1.js", "./js/content-mtk2.js", "./js/content-mtk3.js", "./js/content-bindo.js", "./js/content-bing.js", "./js/content-user.js", "./js/content-glos.js", "./js/content-hots1.js", "./js/content-hots2.js", "./js/content-hots3.js", "./js/content-hots4.js", "./js/content-hots5.js", "./js/content-bank.js", "./js/avatar.js", "./js/games.js", "./js/games-party.js", "./js/games-khas.js", "./js/games-otak.js", "./js/games-seru.js", "./js/games-bot.js", "./js/games-solo.js", "./js/games-mtk.js", "./js/games-bab.js", "./js/games-bab-sos.js", "./js/games-bab-geo.js", "./js/games-bab-eko.js", "./js/games-bab-pkn.js", "./js/games-bab-ideo.js", "./js/games-bab-sej.js", "./js/games-bab-bahasa.js", "./js/games-dunia.js", "./js/content-bank2.js", "./js/content-fix.js", "./js/vendor/peerjs.min.js", "./js/hub.js", "./js/tka-data.js", "./js/tka-data2.js", "./js/tka-wacana.js", "./js/tka.js", "./js/pasang.js", "./js/tutor.js", "./js/tutorial.js", "./js/tutorial-demo.js", "./js/unggah.js", "./js/jurnal.js", "./js/akun.js", "./js/kurikulum.js", "./js/app.js", "./vendor/fflate.min.js"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => Promise.all(CORE.map((u) => c.add(new Request(u, { cache: "reload" })).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== self.location.origin && !font) return;
  if (url.pathname.includes("/api/") || url.pathname.includes("/video/") || e.request.headers.has("range")) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((res) => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || (e.request.mode === "navigate" ? caches.match("./index.html") : undefined))));
});
