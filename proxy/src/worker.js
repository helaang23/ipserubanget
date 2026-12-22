/* IPSeru! proxy: /saran → WhatsApp (Fonnte), /chat → Claude (tutor). Semua rahasia ada di secret Worker. */
import Anthropic from "@anthropic-ai/sdk";

const MAX_SARAN = 1500, MAX_Q = 1500, MAX_CTX = 12000, MAX_TURNS = 12;
const hits = new Map(); // batas sederhana per IP (per instance)
function limited(ip, key, max, winMs) {
  const k = key + ip, now = Date.now(), a = (hits.get(k) || []).filter((t) => now - t < winMs);
  a.push(now); hits.set(k, a); return a.length > max;
}
function cors(req, env) {
  // Aplikasi Android memuat halaman dari file:// sehingga Origin-nya "null"; izinkan bila ALLOW_APP=1 (bawaan).
  const o = req.headers.get("Origin") || "", list = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim());
  const ok = list.includes(o) || (o === "null" && env.ALLOW_APP !== "0");
  return { "Access-Control-Allow-Origin": ok ? o : "", "X-Origin-Ok": ok ? "1" : "0", "Access-Control-Allow-Methods": "POST, GET, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
}
const json = (obj, status, h) => new Response(JSON.stringify(obj), { status, headers: { ...h, "Content-Type": "application/json" } });
const clean = (s, n) => String(s || "").replace(/[\u0000-\u0008\u000b-\u001f]/g, "").slice(0, n).trim();

const SYSTEM = `Kamu adalah "Kak Seru", tutor AI di IPSeru!, platform belajar SMA Indonesia (Kurikulum Merdeka) untuk Sosiologi, Geografi, Ekonomi, PPKn, Sejarah, Matematika, Bahasa Indonesia, dan Bahasa Inggris, serta persiapan TKA/UTBK.
Cara menjawab:
- Pakai bahasa Indonesia yang ramah dan jelas untuk siswa SMA (kecuali siswa bertanya dalam bahasa Inggris atau soal Bahasa Inggris).
- Utamakan isi "Materi IPSeru" yang dilampirkan bila relevan; jika di luar materi, jawab dari pengetahuan umum yang akurat dan katakan bila kamu tidak yakin.
- Jelaskan bertahap, beri contoh sehari-hari, dan untuk matematika tunjukkan langkah penyelesaian.
- Untuk soal latihan/ujian, bimbing cara berpikirnya dulu, lalu beri jawaban dan alasannya.
- Jawaban ringkas (umumnya di bawah 250 kata), boleh pakai poin. Jangan mengarang sumber, angka statistik, atau pasal.
- Tolak dengan sopan permintaan yang tidak pantas untuk pelajar, lalu arahkan kembali ke belajar.`;

async function saran(req, env, h) {
  if (!env.FONNTE_TOKEN || !env.WA_TARGET) return json({ ok: false, error: "not_configured" }, 503, h);
  const b = await req.json().catch(() => ({}));
  const pesan = clean(b.pesan, MAX_SARAN);
  if (pesan.length < 3) return json({ ok: false, error: "empty" }, 400, h);
  const msg = `📮 Saran IPSeru!\nDari: ${clean(b.nama, 60) || "Anonim"}${b.kontak ? " (" + clean(b.kontak, 80) + ")" : ""}\nJenis: ${clean(b.jenis, 30) || "Saran"}\nHalaman: ${clean(b.hal, 120) || "-"}\nPerangkat: ${clean(b.ua, 120) || "-"}\n\n${pesan}`;
  const fd = new FormData(); fd.append("target", env.WA_TARGET); fd.append("message", msg); fd.append("countryCode", "62");
  const r = await fetch("https://api.fonnte.com/send", { method: "POST", headers: { Authorization: env.FONNTE_TOKEN }, body: fd });
  const d = await r.json().catch(() => ({}));
  return d && d.status ? json({ ok: true }, 200, h) : json({ ok: false, error: "gateway", reason: String(d && d.reason || r.status) }, 502, h);
}

async function chat(req, env, h) {
  if (!env.ANTHROPIC_API_KEY) return json({ ok: false, error: "not_configured" }, 503, h);
  const b = await req.json().catch(() => ({}));
  const turns = (Array.isArray(b.messages) ? b.messages : []).slice(-MAX_TURNS)
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: clean(m.content, MAX_Q) }));
  if (!turns.length || turns[turns.length - 1].role !== "user") return json({ ok: false, error: "empty" }, 400, h);
  while (turns.length && turns[0].role !== "user") turns.shift();
  const ctx = clean(b.context, MAX_CTX);
  if (ctx) turns[turns.length - 1].content = `Materi IPSeru yang relevan:\n<materi>\n${ctx}\n</materi>\n\nPertanyaan siswa: ${turns[turns.length - 1].content}`;
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  try {
    const res = await client.beta.messages.create({
      model: env.CLAUDE_MODEL || "claude-opus-5-6",
      max_tokens: 4000,
      output_config: { effort: env.CLAUDE_EFFORT || "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      cache_control: { type: "ephemeral" },
      system: SYSTEM,
      messages: turns,
    });
    if (res.stop_reason === "refusal") return json({ ok: true, text: "Maaf, Kak Seru tidak bisa membantu pertanyaan itu. Yuk tanya hal lain seputar pelajaran! 😊" }, 200, h);
    const text = res.content.filter((c) => c.type === "text").map((c) => c.text).join("\n").trim();
    return json({ ok: true, text: text || "Maaf, belum ada jawaban. Coba ulangi pertanyaannya." }, 200, h);
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return json({ ok: false, error: "busy" }, 429, h);
    if (e instanceof Anthropic.AuthenticationError) return json({ ok: false, error: "not_configured" }, 503, h);
    if (e instanceof Anthropic.APIError) return json({ ok: false, error: "api", status: e.status }, 502, h);
    return json({ ok: false, error: "network" }, 502, h);
  }
}

async function ice(env, h) {
  // Kredensial TURN Cloudflare berumur pendek (opsional): secret CF_TURN_KEY_ID + CF_TURN_TOKEN.
  if (!env.CF_TURN_KEY_ID || !env.CF_TURN_TOKEN) return json({ ok: false, iceServers: [] }, 200, h);
  const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.CF_TURN_KEY_ID}/credentials/generate-ice-servers`, {
    method: "POST", headers: { Authorization: `Bearer ${env.CF_TURN_TOKEN}`, "Content-Type": "application/json" }, body: JSON.stringify({ ttl: 43200 }),
  });
  const d = await r.json().catch(() => ({}));
  const list = Array.isArray(d.iceServers) ? d.iceServers : d.iceServers ? [d.iceServers] : [];
  return json({ ok: list.length > 0, iceServers: list }, 200, h);
}

export default {
  async fetch(req, env) {
    const h = cors(req, env), url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { headers: h });
    if (h["X-Origin-Ok"] !== "1") return json({ ok: false, error: "origin" }, 403, h);
    if (req.method === "GET" && url.pathname === "/status") return json({ ok: true, saran: !!(env.FONNTE_TOKEN && env.WA_TARGET), chat: !!env.ANTHROPIC_API_KEY, turn: !!(env.CF_TURN_KEY_ID && env.CF_TURN_TOKEN) }, 200, h);
    if (req.method !== "POST") return json({ ok: false, error: "method" }, 405, h);
    const ip = req.headers.get("CF-Connecting-IP") || "x";
    if (url.pathname === "/ice") { if (limited(ip, "i", 60, 3600e3)) return json({ ok: false, iceServers: [] }, 429, h); return ice(env, h); }
    if (url.pathname === "/saran") { if (limited(ip, "s", 5, 3600e3)) return json({ ok: false, error: "busy" }, 429, h); return saran(req, env, h); }
    if (url.pathname === "/chat") { if (limited(ip, "c", 30, 3600e3)) return json({ ok: false, error: "busy" }, 429, h); return chat(req, env, h); }
    return json({ ok: false, error: "not_found" }, 404, h);
  },
};
