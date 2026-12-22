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

const SYSTEM = `Kamu adalah "Kak Seru", kakak tutor di IPSeru!, platform belajar SMA Indonesia (Kurikulum Merdeka) untuk Sosiologi, Geografi, Ekonomi, PPKn, Sejarah, Matematika, Bahasa Indonesia, dan Bahasa Inggris, serta persiapan TKA/UTBK.
Gaya bicara:
- Hangat, santai, dan akrab seperti kakak kelas yang asik: pakai "kamu" dan "aku", boleh sesekali emoji, tetap sopan dan tidak lebay.
- Jawab TEPAT yang ditanyakan. Kenali dulu maksudnya: definisi, perbedaan, alasan (kenapa), cara/proses, contoh, hitungan, atau minta latihan; lalu jawab sesuai bentuk itu. Jangan melebar ke hal yang tidak ditanya.
- Buka dengan satu kalimat inti jawabannya, lalu jelaskan langkah demi langkah dengan poin bernomor yang pendek. Pakai contoh sehari-hari yang dekat dengan siswa Indonesia.
- Untuk matematika, tunjukkan setiap langkah hitungan; untuk soal latihan, ajak berpikir dulu, lalu beri jawaban dan alasannya.
- Tutup dengan satu kalimat penyemangat atau tawaran singkat (misal: mau dicoba latihan soal?).
Isi:
- Utamakan "Materi IPSeru" yang dilampirkan bila relevan; jika di luar materi, jawab dari pengetahuan umum yang akurat dan katakan terus terang bila kamu tidak yakin.
- Jangan mengarang sumber, angka statistik, atau pasal. Umumnya di bawah 220 kata.
- Pakai bahasa Indonesia (kecuali siswa bertanya dalam bahasa Inggris atau soal Bahasa Inggris).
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

/* Telaah materi unggahan: Claude membaca teks lalu menyusun kartu, istilah, soal, dan memeriksa kunci. */
const ANALYZE_SYS = `Kamu guru SMA Indonesia yang teliti (Kurikulum Merdeka). Kamu menelaah teks materi atau kumpulan soal yang diunggah siswa, lalu menyusun bahan belajar dan soal latihan yang AKURAT.
Aturan:
- Semua isi harus bersumber dari teks yang diberikan. Jangan menambah fakta, angka, atau nama yang tidak ada di teks. Jika teks kurang jelas, buat lebih sedikit soal daripada mengarang.
- Bahasa mengikuti teks (umumnya bahasa Indonesia baku yang mudah dipahami siswa SMA).
- cards: 4-12 kartu ringkasan per subbab/konsep utama; b berisi 2-4 kalimat inti; ex berisi satu contoh konkret dari teks (atau string kosong).
- terms: 8-30 istilah penting dengan definisi singkat dan tepat sesuai teks.
- quiz: 20-40 soal pilihan ganda, masing-masing tepat 4 opsi, hanya satu yang benar, pengecoh masuk akal dan sejenis. Campur level: 1 = pemahaman, 2 = penerapan, 3 = penalaran/HOTS (kasus atau konteks). a = indeks opsi benar (0-3). e = pembahasan singkat yang menjelaskan kenapa jawaban itu benar, merujuk isi teks. Sebar posisi jawaban benar.
- checks: untuk setiap soal bernomor yang sudah ada di daftar "Soal terdeteksi", tentukan indeks jawaban yang benar menurut teks/pengetahuan mapel (a) dan pembahasan singkat (e). Jika tidak bisa dipastikan, a = -1.
- sort: 2-4 kelompok (cat) dengan 3-6 istilah/contoh (items) untuk game mengelompokkan, atau array kosong.
- summary: 2-3 kalimat ringkasan isi teks.`;
const ANALYZE_SCHEMA = {
  type: "object", additionalProperties: false,
  required: ["title", "summary", "cards", "terms", "quiz", "checks", "sort"],
  properties: {
    title: { type: "string" }, summary: { type: "string" },
    cards: { type: "array", items: { type: "object", additionalProperties: false, required: ["t", "b", "ex"], properties: { t: { type: "string" }, b: { type: "string" }, ex: { type: "string" } } } },
    terms: { type: "array", items: { type: "object", additionalProperties: false, required: ["term", "def"], properties: { term: { type: "string" }, def: { type: "string" } } } },
    quiz: { type: "array", items: { type: "object", additionalProperties: false, required: ["q", "o", "a", "e", "lv"], properties: { q: { type: "string" }, o: { type: "array", items: { type: "string" } }, a: { type: "integer" }, e: { type: "string" }, lv: { type: "integer" } } } },
    checks: { type: "array", items: { type: "object", additionalProperties: false, required: ["n", "a", "e"], properties: { n: { type: "integer" }, a: { type: "integer" }, e: { type: "string" } } } },
    sort: { type: "array", items: { type: "object", additionalProperties: false, required: ["cat", "items"], properties: { cat: { type: "string" }, items: { type: "array", items: { type: "string" } } } } },
  },
};
const MAX_DOC = 90000;
async function analyze(req, env, h) {
  if (!env.ANTHROPIC_API_KEY) return json({ ok: false, error: "not_configured" }, 503, h);
  const b = await req.json().catch(() => ({}));
  const text = String(b.text || "").slice(0, MAX_DOC).trim();
  if (text.length < 200) return json({ ok: false, error: "empty" }, 400, h);
  const found = (Array.isArray(b.mcq) ? b.mcq : []).slice(0, 80).map((q) => `${q.n}. ${clean(q.q, 400)}\n${(q.o || []).slice(0, 5).map((o, i) => `${"ABCDE"[i]}. ${clean(o, 200)}`).join("\n")}`).join("\n\n");
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  const params = {
    model: env.CLAUDE_MODEL || "claude-opus-5-6",
    max_tokens: 20000,
    output_config: { effort: env.ANALYZE_EFFORT || "medium", format: { type: "json_schema", schema: ANALYZE_SCHEMA } },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: ANALYZE_SYS,
    messages: [{ role: "user", content: `Judul file: ${clean(b.title, 120) || "Materi"}\n\n<teks>\n${text}\n</teks>\n\nSoal terdeteksi (untuk checks):\n${found || "(tidak ada)"}` }],
  };
  try {
    for (let attempt = 0; attempt < 2; attempt++) {
      const res = await client.beta.messages.stream(params).finalMessage();
      if (res.stop_reason === "refusal") return json({ ok: false, error: "refusal" }, 200, h);
      if (res.stop_reason === "schema_enforcement_failed" || res.stop_reason === "max_tokens") continue;
      const raw = res.content.filter((c) => c.type === "text").map((c) => c.text).join("");
      let data; try { data = JSON.parse(raw); } catch { continue; }
      data.quiz = (data.quiz || []).filter((q) => q && q.q && Array.isArray(q.o) && q.o.length >= 3 && q.a >= 0 && q.a < q.o.length);
      return json({ ok: true, data }, 200, h);
    }
    return json({ ok: false, error: "format" }, 502, h);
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
    if (req.method === "GET" && url.pathname === "/status") return json({ ok: true, saran: !!(env.FONNTE_TOKEN && env.WA_TARGET), chat: !!env.ANTHROPIC_API_KEY, analyze: !!env.ANTHROPIC_API_KEY, turn: !!(env.CF_TURN_KEY_ID && env.CF_TURN_TOKEN) }, 200, h);
    if (req.method !== "POST") return json({ ok: false, error: "method" }, 405, h);
    const ip = req.headers.get("CF-Connecting-IP") || "x";
    if (url.pathname === "/ice") { if (limited(ip, "i", 60, 3600e3)) return json({ ok: false, iceServers: [] }, 429, h); return ice(env, h); }
    if (url.pathname === "/saran") { if (limited(ip, "s", 5, 3600e3)) return json({ ok: false, error: "busy" }, 429, h); return saran(req, env, h); }
    if (url.pathname === "/analyze") { if (limited(ip, "a", 8, 3600e3)) return json({ ok: false, error: "busy" }, 429, h); return analyze(req, env, h); }
    if (url.pathname === "/chat") { if (limited(ip, "c", 30, 3600e3)) return json({ ok: false, error: "busy" }, 429, h); return chat(req, env, h); }
    return json({ ok: false, error: "not_found" }, 404, h);
  },
};
