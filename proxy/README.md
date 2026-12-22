# Proxy IPSeru! (Cloudflare Worker)

Proxy kecil ini menjaga kunci rahasia tetap di server, **bukan** di kode situs/APK yang bisa dibaca siapa pun.

| Rute | Fungsi | Rahasia yang dibutuhkan |
|---|---|---|
| `POST /saran` | Meneruskan kotak saran ke WhatsApp admin lewat [Fonnte](https://fonnte.com) | `FONNTE_TOKEN`, `WA_TARGET` |
| `POST /chat` | Mode AI chatbot "Kak Seru", *streaming* (SSE) kata demi kata, dengan materi IPSeru sebagai konteks. Penyedia: Claude → Workers AI (gratis) → Gemini | tanpa kunci (Workers AI); opsional `ANTHROPIC_API_KEY`, `GEMINI_API_KEY` |
| `POST /analyze` | Telaah materi unggahan: kartu, istilah, 20–40 soal + pembahasan, cek kunci (JSON terstruktur, maks. 8×/jam per IP) | `ANTHROPIC_API_KEY` (opsional) |
| `POST /ice` | Kredensial TURN Cloudflare berumur pendek agar room online & voice call tembus jaringan seluler/NAT ketat | `CF_TURN_KEY_ID`, `CF_TURN_TOKEN` (opsional) |
| `GET /status` | Memberi tahu situs fitur mana yang aktif | - |

Pengaman bawaan: daftar origin yang diizinkan (`ALLOWED_ORIGINS`, plus aplikasi Android), batas per IP (5 saran/jam, 30 pesan chat/jam), batas panjang pesan.

## Pasang (±10 menit, paket gratis Cloudflare cukup)

1. Buat akun Cloudflare, lalu di folder ini:
   ```bash
   npm install
   npx wrangler login
   ```
2. **WhatsApp (Fonnte):** daftar di fonnte.com, hubungkan nomor WhatsApp pengirim (scan QR), salin *token perangkat*. Lalu:
   ```bash
   npx wrangler secret put FONNTE_TOKEN
   npx wrangler secret put WA_TARGET
   ```
   `WA_TARGET` = nomor WhatsApp penerima saran dalam format internasional tanpa `+` (mis. `62812xxxxxxx`). Nomor ini hanya tersimpan sebagai secret di Cloudflare, tidak pernah masuk ke repo.
3. **Chatbot AI gratis:** tidak perlu apa-apa. Binding `[ai]` di `wrangler.toml` memakai Cloudflare Workers AI (model `CF_AI_MODEL`, ±10.000 *neuron*/hari gratis). Opsional: `npx wrangler secret put GEMINI_API_KEY` (kunci gratis dari Google AI Studio) sebagai cadangan.

   **(Opsional) Chatbot Claude (kualitas terbaik, berbayar):** buat API key di Claude Console, lalu `npx wrangler secret put ANTHROPIC_API_KEY`.
   Model bawaan `claude-opus-5-6` (ubah lewat `CLAUDE_MODEL` di `wrangler.toml`); model ini memerlukan retensi data 30 hari di organisasi Anthropic Anda. Setiap pertanyaan memakai kuota berbayar API. *Server-side fallback* aktif: bila model menolak sebuah permintaan, server otomatis mencoba model cadangan.
   Untuk mencoba SDK di komputer sendiri: `ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart`
4. **(Opsional) TURN Cloudflare:** Dashboard → Realtime → TURN → buat key. Simpan *Key ID* & *API token*:
   ```bash
   npx wrangler secret put CF_TURN_KEY_ID
   npx wrangler secret put CF_TURN_TOKEN
   ```
5. Terbitkan:
   ```bash
   npx wrangler deploy
   ```
   Catat alamatnya, mis. `https://ipseru-proxy.namaanda.workers.dev`.
6. Isi alamat itu di `public/js/config.js`:
   ```js
   window.IPSERU_CFG = { proxy: "https://ipseru-proxy.namaanda.workers.dev" };
   ```
   Commit & push: situs dan APK berikutnya langsung memakai proxy. Cek: buka `…/status`, hasilnya `{"saran":true,…}`.

Tanpa proxy pun situs tetap jalan: saran disimpan di perangkat lalu terkirim otomatis begitu proxy aktif, chatbot memakai Tutor bawaan (offline), dan online memakai server STUN/TURN publik.
