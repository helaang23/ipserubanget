/* =========================================================
   IPSeru! — Server tanpa dependensi (cukup Node.js 18+)
   - Menyajikan file statis di folder public/
   - Mengelola room online: host menjalankan logika game,
     server meneruskan aksi pemain ke host dan menyiarkan state
     ke semua pemain lewat Server-Sent Events (SSE).
   Jalankan: node server.js   (port bawaan 3000, ubah dengan PORT=xxxx)
   ========================================================= */
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = process.env.PORT || 3000;
const PUB = fs.existsSync(path.join(__dirname, "public", "index.html")) ? path.join(__dirname, "public") : __dirname;
const MAX_PLAYERS = 12;
const ROOM_TTL = 3 * 60 * 60 * 1000;
const rooms = new Map();

const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".json": "application/json", ".webmanifest": "application/manifest+json" };

const cleanAv = (a) => (a && typeof a === "object" && !Array.isArray(a) ? Object.fromEntries(Object.entries(a).filter(([k, v]) => /^[a-z]{1,3}$/.test(k) && Number.isInteger(v) && v >= 0 && v < 100).slice(0, 24)) : undefined);
const newCode = () => { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let c; do { c = Array.from({ length: 5 }, () => A[crypto.randomInt(A.length)]).join(""); } while (rooms.has(c)); return c; };
const newId = () => crypto.randomBytes(6).toString("hex");
const cleanName = (n) => String(n || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 16) || "Pemain";

function push(res, msg) { try { res.write(`data: ${JSON.stringify(msg)}\n\n`); } catch {} }
function sendTo(room, pid, msg) { for (const res of room.clients.get(pid) || []) push(res, msg); }
function broadcast(room, msg, except) { for (const [pid, set] of room.clients) if (pid !== except) for (const res of set) push(res, msg); }
function lobby(room) {
  broadcast(room, { t: "lobby", host: room.host, players: room.players.map((p) => ({ id: p.id, name: p.name, av: p.av, online: room.clients.has(p.id), voice: !!(room.voice && room.voice[p.id]) })) });
}
function json(res, code, obj) { res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store" }); res.end(JSON.stringify(obj)); }
function body(req) {
  return new Promise((ok, bad) => {
    let d = "";
    req.on("data", (c) => { d += c; if (d.length > 1e6) { bad(new Error("too big")); req.destroy(); } });
    req.on("end", () => { try { ok(JSON.parse(d || "{}")); } catch (e) { bad(e); } });
  });
}
function auth(b) {
  const room = rooms.get(String(b.code || "").toUpperCase());
  if (!room) return {};
  const p = room.players.find((x) => x.id === b.pid && x.token === b.token);
  return p ? { room, p } : { room };
}

async function api(req, res, url) {
  const route = url.pathname.replace(/^\/api\//, "");
  if (route === "ping") return json(res, 200, { ok: true, rooms: rooms.size });

  if (route === "events" && req.method === "GET") {
    const q = Object.fromEntries(url.searchParams);
    const { room, p } = auth(q);
    if (!p) return json(res, 404, { error: "Room atau pemain tidak ditemukan" });
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive", "X-Accel-Buffering": "no" });
    res.write("retry: 2000\n\n");
    if (!room.clients.has(p.id)) room.clients.set(p.id, new Set());
    room.clients.get(p.id).add(res);
    room.touched = Date.now();
    lobby(room);
    if (room.state) push(res, { t: "state", state: room.state });
    req.on("close", () => {
      const set = room.clients.get(p.id);
      if (set) { set.delete(res); if (!set.size) room.clients.delete(p.id); }
      lobby(room);
    });
    return;
  }

  if (req.method !== "POST") return json(res, 405, { error: "Metode tidak didukung" });
  let b;
  try { b = await body(req); } catch { return json(res, 400, { error: "Data tidak valid" }); }

  if (route === "create") {
    const code = newCode(), p = { id: newId(), token: newId(), name: cleanName(b.name), av: cleanAv(b.av) };
    rooms.set(code, { code, host: p.id, players: [p], clients: new Map(), state: null, touched: Date.now() });
    return json(res, 200, { code, pid: p.id, token: p.token, host: true });
  }
  if (route === "join") {
    const room = rooms.get(String(b.code || "").toUpperCase());
    if (!room) return json(res, 404, { error: "Kode room tidak ditemukan" });
    if (room.players.length >= MAX_PLAYERS) return json(res, 409, { error: "Room sudah penuh" });
    let name = cleanName(b.name);
    while (room.players.some((x) => x.name.toLowerCase() === name.toLowerCase())) name = name.slice(0, 13) + Math.floor(Math.random() * 90 + 10);
    const p = { id: newId(), token: newId(), name, av: cleanAv(b.av) };
    room.players.push(p); room.touched = Date.now();
    lobby(room);
    return json(res, 200, { code: room.code, pid: p.id, token: p.token, host: false });
  }
  if (route === "send") {
    const { room, p } = auth(b);
    if (!p) return json(res, 403, { error: "Sesi tidak valid, silakan gabung ulang" });
    const m = b.msg || {};
    room.touched = Date.now();
    if (m.t === "state" && p.id === room.host) { room.state = m.state || null; broadcast(room, { t: "state", state: room.state }, p.id); }
    else if (m.t === "action") sendTo(room, room.host, { t: "action", from: p.id, action: m.action });
    else if (m.t === "kick" && p.id === room.host && m.pid !== room.host) {
      sendTo(room, m.pid, { t: "closed", reason: "Kamu dikeluarkan dari room oleh host." });
      room.players = room.players.filter((x) => x.id !== m.pid);
      lobby(room);
    } else if (m.t === "chat" || m.t === "react") {
      broadcast(room, { t: m.t, from: p.id, name: p.name, text: String(m.text || "").slice(0, 200), e: String(m.e || "").slice(0, 8) });
    } else if (m.t === "voice") {
      room.voice = room.voice || {};
      if (m.on) room.voice[p.id] = 1; else delete room.voice[p.id];
      lobby(room);
    } else if (m.t === "leave") {
      room.players = room.players.filter((x) => x.id !== p.id);
      if (!room.players.length) rooms.delete(room.code);
      else { if (room.host === p.id) room.host = room.players[0].id; lobby(room); }
    }
    return json(res, 200, { ok: true });
  }
  json(res, 404, { error: "Tidak ditemukan" });
}

function serveStatic(req, res, url) {
  let file = path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
  if (file.endsWith("/") || file === "\\") file += "index.html";
  const full = path.join(PUB, file);
  if (!full.startsWith(PUB) || /(^|[\\/])\./.test(path.relative(PUB, full)) || path.relative(PUB, full) === "server.js") { res.writeHead(403); return res.end(); }
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("404"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(full)] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(data);
  });
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname.startsWith("/api/")) return api(req, res, url).catch(() => json(res, 500, { error: "Kesalahan server" }));
  serveStatic(req, res, url);
}).listen(PORT, () => {
  console.log(`\n  🎮 IPSeru! berjalan di http://localhost:${PORT}`);
  const nets = require("os").networkInterfaces();
  for (const list of Object.values(nets)) for (const n of list || []) if (n.family === "IPv4" && !n.internal) console.log(`  📶 Teman satu jaringan: http://${n.address}:${PORT}`);
  console.log("");
});

setInterval(() => {
  for (const room of rooms.values()) {
    for (const set of room.clients.values()) for (const res of set) { try { res.write(": ping\n\n"); } catch {} }
    if (Date.now() - room.touched > ROOM_TTL && !room.clients.size) rooms.delete(room.code);
  }
}, 25000);
