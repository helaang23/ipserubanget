/* =========================================================
   IPSeru! — 🤖 Kak Seru (tutor terintegrasi) + 📮 Kotak Saran
   - Tutor bawaan (offline): mencari jawaban di kartu materi, glosarium,
     soal + pembahasan semua bab (TF-IDF sederhana), memberi latihan soal,
     dan menghitung ekspresi matematika sederhana.
   - Mode AI (Claude): aktif otomatis bila proxy IPSeru terpasang
     (window.IPSERU_CFG.proxy). Materi yang relevan ikut dikirim sebagai konteks.
   - Kotak saran: dikirim ke WhatsApp admin lewat proxy; bila belum bisa,
     disimpan di perangkat dan dikirim ulang otomatis.
   ========================================================= */
(function () {
  const W = (window.APP_EXT = window.APP_EXT || []);
  W.push(function (A) {
    const { store, route, toast, el: app } = A;
    const esc = (s) => U.esc(s);
    const PX = () => String((window.IPSERU_CFG || {}).proxy || "").replace(/\/$/, "");
    const HIST = "ipseru-tutor", SQ = "ipseru-saran-q";

    /* ---------------- Indeks materi ---------------- */
    const STOP = new Set("yang dan di ke dari ini itu dengan untuk pada adalah dalam tidak atau juga akan oleh sebagai karena bisa ada lebih para agar kita kamu saya aku apa apakah bagaimana mengapa kenapa siapa kapan dimana mana jelaskan tolong dong sih ya kak jadi seperti maksud arti pengertian definisi contoh contohnya sebutkan apa saja the a an of to in is are what how why which who for and or be".split(" "));
    const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s-]/g, " ");
    const stem = (w) => w.length > 5 ? w.replace(/(nya|lah|kah|pun)$/, "").replace(/^(meng|meny|mem|men|me|peng|peny|pem|pen|pe|ber|ter|di|ke|se)(?=[a-z]{4})/, "").replace(/(kan|an|i)$/, (m, x, o, str) => str.length > 6 ? "" : m) : w;
    const toks = (s) => norm(s).split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w)).map(stem);
    let IDX = null;
    function build() {
      const docs = [];
      const sn = (id) => { const s = U.subj(id); return s ? s.name : id; };
      for (const c of CONTENT.chapters) {
        const base = { ch: c.id, chT: c.title, sub: sn(c.subject), icon: c.icon };
        (c.cards || []).forEach((k) => docs.push({ ...base, kind: "materi", title: k.t, text: k.b, ex: k.ex }));
        (c.terms || []).forEach((t) => { const [a, b] = Array.isArray(t) ? t : String(t).split(" = "); if (a && b) docs.push({ ...base, kind: "istilah", title: a, text: b, boost: 1.6 }); });
        (c.quiz || []).concat(c.hots || []).forEach((q) => { if (q && q.q && q.o) docs.push({ ...base, kind: "soal", title: q.q, text: "Jawaban: " + q.o[q.a] + (q.e ? ". " + q.e : ""), boost: 0.7 }); });
      }
      const df = new Map();
      docs.forEach((d) => { d.tk = toks(d.title + " " + d.title + " " + d.text); d.tf = new Map(); d.tk.forEach((w) => d.tf.set(w, (d.tf.get(w) || 0) + 1)); d.tt = new Set(toks(d.title)); new Set(d.tk).forEach((w) => df.set(w, (df.get(w) || 0) + 1)); });
      IDX = { docs, df, N: docs.length };
    }
    function search(q, chId, n = 6) {
      if (!IDX) build();
      const qt = [...new Set(toks(q))]; if (!qt.length) return [];
      const { docs, df, N } = IDX;
      const res = [];
      for (const d of docs) {
        let s = 0, hit = 0;
        for (const w of qt) { const tf = d.tf.get(w); if (tf) { hit++; s += (1 + Math.log(tf)) * Math.log(1 + N / df.get(w)) * (d.tt.has(w) ? 1.8 : 1); } }
        if (!hit) continue;
        s *= (d.boost || 1) * (hit / qt.length) * (chId && d.ch === chId ? 1.5 : 1);
        res.push([s, d]);
      }
      return res.sort((a, b) => b[0] - a[0]).slice(0, n).map((x) => ({ ...x[1], score: x[0] }));
    }

    /* ---------------- Mesin jawaban offline ---------------- */
    const curCh = () => { const m = location.hash.match(/^#\/(?:bab|bank|hots|kuis|main|materi)\/([\w-]+)/); return m && U.ch(m[1]) ? m[1] : null; };
    function calc(q) {
      const e = q.replace(/,/g, ".").replace(/×|x(?=\s*\d)/gi, "*").replace(/÷|:/g, "/").replace(/\^/g, "**").replace(/akar\s*\(?\s*([\d.]+)\s*\)?/gi, "Math.sqrt($1)").replace(/(\d+(?:\.\d+)?)\s*%/g, "($1/100)");
      const body = e.replace(/^(berapa|hitung|hasil)\s*/i, "").replace(/[=?]\s*$/, "").trim();
      if (!/^[\d\s.+\-*/()]*(Math\.sqrt\([\d.]+\)[\d\s.+\-*/()]*)*$/.test(body) || !/\d\s*[-+*/]|sqrt/.test(body)) return null;
      try { const v = Function('"use strict";return (' + body + ")")(); if (typeof v === "number" && isFinite(v)) return `🧮 ${esc(q.replace(/[=?]\s*$/, ""))} = <b>${+v.toFixed(6)}</b>`; } catch {}
      return null;
    }
    let pend = null; // latihan soal yang sedang ditanyakan
    function practice(chId) {
      const c = U.ch(chId) || CONTENT.chapters[Math.floor(Math.random() * CONTENT.chapters.length)];
      const pool = [].concat(c.quiz || [], c.tq || [], c.hots || [], c.xq || []).filter((x) => x && x.q && x.o && x.o.length > 1);
      const q = pool[Math.floor(Math.random() * pool.length)];
      const o = q.o, a = q.a, e = q.e, t = q.q;
      pend = { a, o, e, ch: c.id };
      return `📝 <b>Latihan ${esc(c.title)}</b><br>${esc(t)}<br>${o.map((x, i) => `<b>${"ABCDE"[i]}.</b> ${esc(x)}`).join("<br>")}<br><small>Balas dengan huruf jawabanmu (A/B/C…).</small>`;
    }
    /* ---- jawaban hangat & sesuai maksud pertanyaan ---- */
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    const OPEN = ["Oke, kita bahas pelan-pelan ya 😊", "Siap! Gampangnya begini 👇", "Pertanyaan bagus! 👍", "Sip, aku jelasin step by step ya.", "Yuk, kita urai bareng 🙌"];
    const CLOSE = ["Masih ada yang bikin bingung? Tanya lagi aja, santai 😉", "Mau coba latihan soalnya? Ketik <b>soal</b> ya 💪", "Kalau mau versi lebih detail, ketik <b>jelasin lagi</b>.", "Semangat! Kamu pasti bisa 🔥"];
    const sents = (t) => String(t || "").replace(/\s+/g, " ").replace(/(\S+)([.!?;])\s+(?=[A-Z0-9“"(])/g, (m, w, p) => /^([A-Z]|[A-Z]\.[A-Z]|dr|Dr|Prof|K\.H|H|St|No|hlm|dll|dsb|tsb|Rp)$/.test(w) && p === "." ? m : w + p + "\u0001").split("\u0001").map((x) => x.trim()).filter((x) => x.length > 3);
    let lastTopic = "";
    const QW = /\b(apa(kah)?|itu|yang|dimaksud|dengan|maksudnya|pengertian|definisi|arti(nya)?|jelaskan|jelasin|terangkan|tolong|dong|sih|kak|ya|deh|coba|tentang|mengenai|disebut|adalah|merupakan|tuh|nih)\b/g;
    function topicOf(t) { return norm(t).replace(QW, " ").replace(/\b(beda(nya)?|perbedaan|persamaan|antara|vs|versus|kenapa|mengapa|bagaimana|gimana|cara|langkah|proses|tahap(an)?|contoh(nya)?|misalnya|sebutkan|apa saja|jenis|macam|ciri|faktor|fungsi|tujuan|penyebab|dampak|akibat|manfaat|terjadi|terjadinya|bisa|dapat|harus|bikin|membuat|ada|sebuah|suatu|proses)\b/g, " ").replace(/\s+/g, " ").trim(); }
    function intent(low) {
      if (/\b(beda|perbedaan|bedanya|membedakan|vs|versus|dibanding)\b/.test(low)) return "beda";
      if (/\b(kenapa|mengapa|alasan|penyebab|sebab|faktor penyebab)\b/.test(low)) return "why";
      if (/\b(bagaimana|gimana|cara|langkah|proses|tahap|tahapan|prosedur)\b/.test(low)) return "how";
      if (/\b(contoh|contohnya|misalnya)\b/.test(low)) return "ex";
      if (/\b(sebutkan|apa saja|jenis|macam|ciri|fungsi|tujuan|dampak|akibat|manfaat|unsur|komponen|bentuk)\b/.test(low)) return "list";
      if (/\b(apa itu|apa yang dimaksud|pengertian|definisi|arti|maksud|apaan)\b/.test(low) || /\badalah\b\s*\??$/.test(low)) return "def";
      return "gen";
    }
    const APPHELP = [
      [/\b(online|room|main bareng|kode room|voice|mic)\b/, "🌐 <b>Main bareng teman</b><br>1. Buka menu <b>Online</b> → <b>Buat room</b>.<br>2. Bagikan <b>kode room</b> ke temanmu.<br>3. Teman masukkan kode itu → <b>Gabung</b>.<br>4. Nyalakan 🎙️ untuk voice call (izinkan mikrofon ya).<br>Kalau gagal masuk, cek internet lalu coba lagi; IPSeru otomatis mencoba ulang. <a href='#/online'>Buka Online →</a>"],
      [/\b(unggah|upload|pdf|file materi)\b/, "📤 <b>Ubah PDF jadi game</b><br>1. Buka menu <b>Unggah</b>.<br>2. Pilih file PDF/Word/PPT/TXT.<br>3. Cek hasilnya; isi kunci kalau ada soal tanpa jawaban.<br>4. Tekan <b>Simpan jadi bab</b>, lalu mainkan! <a href='#/unggah'>Buka Unggah →</a>"],
      [/\b(tka|utbk|simulasi ujian|try ?out)\b/, "📝 <b>Simulasi TKA</b><br>1. Buka menu <b>TKA</b>, pilih kampus & prodi impian.<br>2. Pilih mapel pilihan, lalu mulai (ada timer).<br>3. Lihat skor, predikat, dan bab yang perlu diulang. <a href='#/tka'>Buka Simulasi TKA →</a>"],
      [/\b(saran|lapor|bug|error)\b/, "📮 Kirim lewat <a href='#/saran'>Kotak Saran</a> ya, langsung sampai ke tim IPSeru. Makasih banyak udah bantu! 🙏"],
      [/\b(cara (main|bermain)|main game|mulai main|cara pakai|cara menggunakan|tutorial)\b/, "🎮 <b>Cara main di IPSeru</b><br>1. Buka <b>Beranda</b>, pilih mapel & kelas.<br>2. Ketuk satu bab, baca materinya sebentar.<br>3. Tekan <b>▶️ Main</b>, pilih lawan (bot, 1 HP, atau online).<br>4. Ikuti tutorial singkat, atau buka tab <b>Simulasi</b> buat lihat contohnya.<br>Jawab benar = maju & dapat poin! <a href='#/tutorial'>Buka Pusat Tutorial →</a>"],
    ];
    function defsFor(term) {
      const r = defsFor1(term); if (r.length) return r;
      const ws = String(term).split(/\s+/);
      for (let i = 1; i < ws.length; i++) { const x = defsFor1(ws.slice(i).join(" ")); if (x.length) return x; }
      return [];
    }
    function defsFor1(term) {
      const tq = toks(term); if (!tq.length) return [];
      return search(term, curCh(), 12).filter((h) => h.kind === "istilah" && tq.every((w) => h.tt.has(w) || toks(h.title).some((x) => x.startsWith(w) || w.startsWith(x))));
    }
    function sentencesAbout(hits, term, re) {
      const tq = toks(term), out = [], need = tq.length <= 2 ? tq.length : Math.ceil(tq.length * 2 / 3);
      const has = (xt) => tq.filter((w) => xt.some((x) => x === w || (w.length > 4 && x.startsWith(w)))).length >= need;
      const hs = hits.filter((h) => h.kind !== "soal"), ownOf = (h) => tq.length && has(toks(h.title));
      for (const h of hs.filter(ownOf).concat(hs.filter((h) => !ownOf(h)))) {
        const own = ownOf(h);
        for (const x of sents(h.text)) if ((own || !tq.length || has(toks(x))) && (!re || re.test(norm(x)))) out.push([x, h]);
      }
      return out;
    }
    // "Penyebab: a, b, dan c" -> judul + butir
    function expand(x) {
      const m = x.match(/^([^:]{2,40}):\s*(.+)$/); if (!m) return esc(x);
      const items = []; let depth = 0, cur = "";
      for (const ch of m[2].replace(/\.$/, "")) { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "," && !depth) { items.push(cur); cur = ""; } else cur += ch; }
      items.push(cur); for (let i = 0; i < items.length; i++) items[i] = items[i].trim().replace(/^(dan|serta)\s+/, "");
      if (items.length) { const l = items[items.length - 1], mm = l.match(/^(.*\S)\s+dan\s+([^()]*)$/); if (mm && items.length === 1) items.splice(-1, 1, mm[1], mm[2]); }
      return items.length >= 2 ? `<b>${esc(m[1])}</b>:<br>${items.map((y) => "&nbsp;&nbsp;• " + esc(y)).join("<br>")}` : esc(x);
    }
    const steps = (arr) => arr.length === 1 ? expand(arr[0]) : arr.map((x, i) => `${i + 1}. ${expand(x)}`).join("<br>");
    const srcLinks = (hits) => { const chs = [...new Map(hits.slice(0, 6).map((h) => [h.ch, h])).values()].slice(0, 3); return chs.length ? `<div class="tu-src">Pelajari lagi: ${chs.map((h) => `<a href="#/bab/${h.ch}">${h.icon} ${esc(h.chT)}</a>`).join(" ")}</div>` : ""; };
    function offline(q) {
      let t = q.trim(), low = norm(t); const ch = curCh();
      if (pend && /^[a-e]\.?$/i.test(t)) {
        const k = "abcde".indexOf(t[0].toLowerCase()), p = pend; pend = null;
        return { html: (k === p.a ? pick(["✅ <b>Yes, benar!</b> Mantap 🎉 ", "✅ <b>Tepat sekali!</b> Keren 👏 "]) : `❌ Hampir! Jawaban yang tepat <b>${"ABCDE"[p.a]}. ${esc(p.o[p.a])}</b>. Nggak apa-apa, salah itu bagian dari belajar 😊<br>`) + (p.e ? `<br>💡 <b>Kenapa?</b> ${esc(p.e)}` : "") + `<br><small>Ketik <b>soal lagi</b> buat latihan berikutnya.</small>` };
      }
      if (/^(halo|hai|hi|hello|hey|hallo|p|selamat (pagi|siang|sore|malam)|assalam\w*|pagi|siang|malam)\b/.test(low) && low.length < 40) return { html: pick(["Haii! 👋 Aku <b>Kak Seru</b>, teman belajarmu.", "Halo juga! 😊 Kak Seru di sini."]) + " Mau bahas apa hari ini? Kamu bisa tanya <i>apa itu inflasi?</i>, <i>bedanya norma dan nilai</i>, <i>kenapa terjadi gempa?</i>, minta <i>soal latihan</i>, atau hitung <i>12*7+5</i>." };
      if (/(terima kasih|makasih|thanks|thank you|mksh|tq)\b/.test(low)) return { html: pick(["Sama-sama! Semangat terus belajarnya 💪", "Sip, sama-sama ya! Kalau bingung lagi, panggil aku aja 😄"]) };
      if (/\b(kamu siapa|siapa kamu|kak seru itu)\b/.test(low)) return { html: "Aku <b>Kak Seru</b> 🤖, kakak tutor di IPSeru. Aku bisa jelasin materi step by step, kasih latihan soal, dan bantu hitung. Tanya aja, nggak usah malu 😉" };
      if (/\b(soal|latihan|kuis|tes|uji)\b/.test(low) && t.length < 60) return { html: pick(["Oke, kita latihan ya! 💪<br>", "Siap, ini soalnya 👇<br>"]) + practice(ch) };
      for (const [re, h] of APPHELP) if (re.test(low) && /\b(cara|gimana|bagaimana|dimana|mana|bisa|mau|menu|buka|apa)\b/.test(low)) return { html: h };
      const c = calc(t); if (c) return { html: "Hitung bareng ya 🧮<br>" + c + "<br><small>Ingat urutan: kurung → pangkat/akar → kali/bagi → tambah/kurang.</small>" };
      // pertanyaan lanjutan ("jelasin lagi", "contohnya?", "kenapa begitu?")
      if (lastTopic && (/^(jelasin lagi|jelaskan lagi|lagi|lanjut|terus\??|contohnya\??|kenapa( begitu| bisa)?\??|maksudnya\??|gimana caranya\??)$/.test(low) || topicOf(t).length < 3)) { t = t + " " + lastTopic; low = norm(t); }
      const it = intent(low); let term = topicOf(t);
      if (it === "beda") {
        const pr = term.split(/\s+(?:dan|dengan|atau|sama)\s+/).map((x) => x.trim()).filter(Boolean);
        if (pr.length >= 2) {
          const A = pr[0], B = pr.slice(1).join(" "), dA = defsFor(A)[0], dB = defsFor(B)[0];
          if (dA || dB) {
            lastTopic = A + " " + B; const hits = search(A + " " + B, ch, 8);
            return { html: `${pick(OPEN)}<br><br>⚖️ <b>${esc(dA ? dA.title : A)}</b> vs <b>${esc(dB ? dB.title : B)}</b><br>` +
              `1. <b>${esc(dA ? dA.title : A)}</b>: ${esc(dA ? dA.text : "belum ada definisinya di materi IPSeru.")}<br>` +
              `2. <b>${esc(dB ? dB.title : B)}</b>: ${esc(dB ? dB.text : "belum ada definisinya di materi IPSeru.")}<br><br>` +
              `💡 <b>Cara gampang ingatnya:</b> bandingkan inti tiap pengertian di atas; kata kuncinya beda, jadi fokus ke <i>apa</i> yang dijelaskan masing-masing.<br><br>${pick(CLOSE)}` + srcLinks(hits), hits };
          }
        }
      }
      const hits = search(term && term.length > 2 ? term : t, ch, 10);
      if (!hits.length || hits[0].score < 0.6) return { html: "Hmm, aku belum nemu jawabannya di materi IPSeru 🤔<br>Coba deh:<br>1. Pakai kata kunci yang lebih spesifik (misal nama istilahnya).<br>2. Buka bab yang berkaitan, lalu tanya lagi dari situ.<br>3. Atau ketik <b>soal</b> buat latihan dulu.", hits: [] };
      const relevant = sentencesAbout(hits, term, null).length > 0;
      const defs = defsFor(term), dfn = defs[0] || hits.find((h) => h.kind === "istilah" && h.score > hits[0].score * 0.5 && toks(term).every((w) => toks(h.title).some((x) => x.startsWith(w) || w.startsWith(x))));
      if (!dfn && !relevant) return { html: `Hmm, soal <b>${esc(term || t)}</b> belum ada di materi IPSeru yang aku punya 🤔<br>Coba deh:<br>1. Pakai kata kunci lain (misal nama istilahnya).<br>2. Buka bab yang paling dekat, lalu tanya dari sana.${hits.length ? `<br>3. Mungkin ini membantu: ${srcLinks(hits).replace(/<\/?div[^>]*>/g, "").replace("Pelajari lagi: ", "")}` : ""}`, hits: [] };
      if (dfn) lastTopic = dfn.title; else lastTopic = term || lastTopic;
      const topicT = dfn ? dfn.title : term;
      let body = "";
      if (it === "why" || it === "how" || it === "ex" || it === "list") {
        const RE = { why: /\b(karena|sebab|akibat|faktor|penyebab|sehingga|disebabkan|dipengaruhi|agar|supaya|tujuan)\b/, how: /\b(dengan|melalui|cara|langkah|tahap|kemudian|lalu|pertama|kedua|proses|dilakukan)\b/, ex: /\b(contoh|misalnya|misal|seperti|antara lain)\b/, list: /[,;:]|\b(meliputi|terdiri|antara lain|yaitu|yakni|jenis|macam|ciri|fungsi)\b/ }[it];
        let ss = sentencesAbout(hits, topicT, RE); if (!ss.length) ss = sentencesAbout(hits, topicT, null);
        const uniq = [...new Map(ss.map((x) => [x[0], x])).values()].slice(0, 4).map((x) => x[0]);
        const head = { why: `🤔 <b>Kenapa ${esc(topicT)}?</b> Ini alasannya:`, how: `🛠️ <b>Gimana ${esc(topicT)}?</b> Urutannya begini:`, ex: `🌟 <b>Contoh ${esc(topicT)}</b>:`, list: `📋 <b>Poin-poin ${esc(topicT)}</b>:` }[it];
        if (it === "ex") { const exs = hits.filter((h) => h.ex && toks(topicT).every((w) => toks(h.title + " " + h.ex).some((x) => x.startsWith(w)))).map((h) => h.ex); if (exs.length) uniq.unshift(...exs.slice(0, 2)); }
        if (uniq.length) body = `${head}<br>${steps([...new Set(uniq)].slice(0, 4))}`;
        if (dfn && it !== "list") body = `📖 Singkatnya, <b>${esc(dfn.title)}</b> adalah ${esc(String(dfn.text).replace(/^[A-Z]/, (m) => m.toLowerCase()))}<br><br>` + body;
      }
      if (!body) {
        const mat = sentencesAbout(hits, topicT, null).map((x) => x[0]);
        const uniq = [...new Set(mat)].filter((x) => !dfn || x !== dfn.text).slice(0, 3);
        if (dfn) body = `📖 <b>${esc(dfn.title)}</b> itu ${esc(String(dfn.text).replace(/^[A-Z]/, (m) => m.toLowerCase()))}`;
        if (uniq.length) body += (body ? "<br><br>🔎 <b>Biar makin paham, step by step:</b><br>" : "") + steps(uniq);
        const exc = hits.find((h) => h.ex && toks(topicT).every((w) => toks(h.title + " " + h.ex).some((x) => x.startsWith(w))));
        const ex = (exc && exc.ex) || sentencesAbout(hits, topicT, /\b(contoh|misalnya|seperti)\b/).map((x) => x[0]).find((x) => !uniq.includes(x));
        if (ex) body += `<br><br>🌟 <b>Contohnya:</b> ${esc(ex)}`;
        if (!body) { const top = hits.find((h) => h.kind !== "soal") || hits[0]; body = `💡 <b>${esc(top.title)}</b><br>${steps(sents(top.text).slice(0, 4))}`; }
      }
      return { html: `${pick(OPEN)}<br><br>${body}<br><br>${pick(CLOSE)}` + srcLinks(hits), hits };
    }

    /* ---------------- Mode AI lewat proxy ---------------- */
    /* Penyedia AI, dicoba berurutan:
       1) proxy IPSeru (Claude / Workers AI gratis / Gemini) dengan streaming SSE;
       2) AI publik gratis tanpa kunci (Pollinations, OpenAI-compatible) bila IPSERU_CFG.freeAI
          tidak dimatikan — kualitas & ketersediaan tidak dijamin, jadi gagal = kembali ke offline. */
    let aiOK = null, prov = "", freeDown = 0;
    const FREE = () => (window.IPSERU_CFG || {}).freeAI !== false;
    async function aiStatus() {
      if (!navigator.onLine) return false;
      if (aiOK === null && PX()) { try { const r = await fetch(PX() + "/status"); const j = await r.json(); aiOK = !!j.chat; prov = j.chatProvider || "claude"; } catch { aiOK = false; } }
      if (aiOK) return true;
      return FREE() && Date.now() > freeDown;
    }
    const provName = () => (aiOK ? ({ claude: "Claude", "workers-ai": "Llama · Workers AI", gemini: "Gemini" }[prov] || "AI") : "AI gratis");
    async function readSSE(res, onData) {
      const rd = res.body.getReader(), dec = new TextDecoder(); let buf = "";
      for (;;) {
        const { done, value } = await rd.read(); if (done) break;
        buf += dec.decode(value, { stream: true });
        let i; while ((i = buf.indexOf("\n")) >= 0) {
          const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
          if (!line.startsWith("data:")) continue;
          const d = line.slice(5).trim(); if (!d || d === "[DONE]") continue;
          let o; try { o = JSON.parse(d); } catch { continue; } onData(o);
        }
      }
    }
    async function ai(msgs, q, onChunk) {
      const ctx = search(q, curCh(), 6).map((h) => `[${h.sub} · ${h.chT} · ${h.kind}] ${h.title}: ${h.text}`).join("\n");
      const turns = msgs.slice(-12).map((m) => ({ role: m.r === "u" ? "user" : "assistant", content: m.raw || m.t }));
      let acc = "";
      const add = (t) => { acc += t; onChunk(acc); };
      const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 60000);
      try {
        if (aiOK) {
          const r = await fetch(PX() + "/chat", { method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: turns, context: ctx, stream: true }) });
          if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.error || "gagal"); }
          let err = "";
          await readSSE(r, (o) => { if (o.t) add(o.t); if (o.error) err = o.error; });
          if (!acc && err) throw new Error(err);
        } else {
          const sys = "Kamu Kak Seru, tutor IPSeru! untuk siswa SMA Indonesia. Hangat, santai, akrab (pakai kamu/aku), jawab TEPAT yang ditanya, buka dengan satu kalimat inti lalu langkah bernomor yang singkat dan contoh sehari-hari. Utamakan materi yang diberikan; jangan mengarang fakta. Bahasa Indonesia, maksimal ±250 kata.";
          if (ctx) turns[turns.length - 1].content = `Materi IPSeru yang relevan:\n${ctx}\n\nPertanyaan: ${turns[turns.length - 1].content}`;
          const r = await fetch("https://text.pollinations.ai/openai", { method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: "openai", messages: [{ role: "system", content: sys }, ...turns], stream: true, private: true, referrer: "ipseru" }) });
          if (!r.ok || !r.body) throw new Error(r.status === 429 ? "busy" : "gagal");
          if (/json/.test(r.headers.get("content-type") || "")) { const j = await r.json(); add((((j.choices || [])[0] || {}).message || {}).content || ""); }
          else await readSSE(r, (o) => { const d = ((o.choices || [])[0] || {}).delta || {}; if (d.content) add(d.content); });
          if (!acc.trim()) throw new Error("kosong");
        }
      } catch (e) { if (!aiOK) freeDown = Date.now() + 5 * 60e3; throw e; }
      finally { clearTimeout(to); }
      return acc;
    }
    const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, "<code>$1</code>").replace(/^#{1,4}\s*(.+)$/gm, "<b>$1</b>").replace(/^\s*[-*]\s+/gm, "• ").replace(/\n/g, "<br>");

    /* ---------------- UI chat ---------------- */
    let hist = store.get(HIST) || [];
    let open = false, mode = store.get("ipseru-tutor-mode") || "auto";
    const fab = document.createElement("button");
    fab.className = "tu-fab"; fab.title = "Tanya Kak Seru"; fab.setAttribute("aria-label", "Buka tutor Kak Seru"); fab.innerHTML = "🤖<span>Tanya</span>";
    const pan = document.createElement("section"); pan.className = "tu-pan"; pan.hidden = true; pan.setAttribute("aria-label", "Tutor Kak Seru");
    document.body.append(fab, pan);
    fab.onclick = () => toggle(true);
    function toggle(v) { open = v; pan.hidden = !v; fab.hidden = v; if (v) { render(); setTimeout(() => { const i = pan.querySelector("textarea"); i && i.focus(); }, 50); } }
    async function render() {
      const ch = curCh(), c = ch && U.ch(ch), ok = await aiStatus();
      const useAI = ok && mode !== "offline";
      pan.innerHTML = `<header><b>🤖 Kak Seru</b><small>${useAI ? `Mode AI (${provName()}) · real-time + materi IPSeru` : "Tutor bawaan · offline"}</small>
        <div class="tu-hd"><button data-tu="mode" title="Ganti mode">${useAI ? "✨ AI" : "📚 Offline"}</button><button data-tu="clr" title="Hapus percakapan">🗑️</button><button data-tu="x" title="Tutup">✕</button></div></header>
        ${c ? `<div class="tu-ctx">Sedang di bab <b>${c.icon} ${esc(c.title)}</b>: pertanyaan akan diutamakan dari bab ini.</div>` : ""}
        <div class="tu-log" id="tu-log">${hist.length ? hist.map((m) => `<div class="tu-m ${m.r}">${m.r === "u" ? esc(m.t) : m.t}</div>`).join("") : `<div class="tu-m b">Halo! Aku <b>Kak Seru</b> 👋 Tanyakan apa saja tentang materi: <i>"apa itu stratifikasi sosial?"</i>, <i>"bedanya inflasi dan deflasi"</i>, <i>"rumus barisan aritmetika"</i>, atau ketik <i>"soal"</i> untuk latihan.${ok ? "" : "<br><small>Mode AI belum tersedia; Kak Seru menjawab dari materi IPSeru.</small>"}</div>`}</div>
        <div class="tu-chips">${(c ? [`Ringkas bab ${c.title}`, "Soal latihan", "Istilah penting bab ini"] : ["Apa itu inflasi?", "Soal latihan", "Contoh teks eksplanasi"]).map((x) => `<button data-q="${esc(x)}">${esc(x)}</button>`).join("")}</div>
        <form class="tu-in"><textarea rows="1" maxlength="800" placeholder="Ketik pertanyaan…"></textarea><button class="btn" type="submit">➤</button></form>
        <a class="tu-sar" href="#/saran">📮 Kirim saran / laporkan bug</a>`;
      const log = pan.querySelector("#tu-log"); log.scrollTop = log.scrollHeight;
      pan.querySelector('[data-tu="x"]').onclick = () => toggle(false);
      pan.querySelector('[data-tu="clr"]').onclick = () => { hist = []; pend = null; store.set(HIST, hist); render(); };
      pan.querySelector('[data-tu="mode"]').onclick = () => { if (!ok) return toast(navigator.onLine ? "AI sedang tidak bisa dihubungi, coba lagi beberapa menit lagi." : "Mode AI butuh internet."); mode = mode === "offline" ? "auto" : "offline"; store.set("ipseru-tutor-mode", mode); render(); };
      pan.querySelectorAll("[data-q]").forEach((b) => (b.onclick = () => ask(b.dataset.q)));
      pan.querySelector('[href="#/saran"]').onclick = () => toggle(false);
      const ta = pan.querySelector("textarea"), f = pan.querySelector("form");
      ta.onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); f.requestSubmit ? f.requestSubmit() : f.onsubmit(e); } };
      f.onsubmit = (e) => { e.preventDefault(); const v = ta.value.trim(); if (v) ask(v); };
    }
    let busy = false;
    async function ask(q) {
      if (busy) return; busy = true;
      const ch = curCh(), c = ch && U.ch(ch);
      let qq = q;
      if (/^Ringkas bab /.test(q) && c) qq = c.title + " " + (c.cards || []).map((k) => k.t).join(" ");
      if (q === "Istilah penting bab ini" && c) {
        hist.push({ r: "u", t: q }, { r: "b", t: `📖 <b>Istilah penting ${esc(c.title)}</b><br>` + (c.terms || []).slice(0, 10).map((t) => { const [a, b] = Array.isArray(t) ? t : String(t).split(" = "); return `• <b>${esc(a)}</b>: ${esc(b)}`; }).join("<br>") });
        store.set(HIST, hist.slice(-40)); busy = false; return render();
      }
      if (/^Ringkas bab /.test(q) && c) {
        hist.push({ r: "u", t: q }, { r: "b", t: `📚 <b>Ringkasan ${esc(c.title)}</b><br>` + (c.cards || []).map((k) => `• <b>${esc(k.t)}</b>: ${esc(String(k.b).split(/\.\s/)[0].replace(/\.?$/, "."))}`).join("<br>") + `<div class="tu-src"><a href="#/bab/${c.id}">Buka materi lengkap →</a></div>` });
        store.set(HIST, hist.slice(-40)); busy = false; return render();
      }
      hist.push({ r: "u", t: q }); render();
      const log = () => pan.querySelector("#tu-log");
      const typing = document.createElement("div"); typing.className = "tu-m b tu-typing"; typing.textContent = "Kak Seru sedang berpikir…"; log() && log().appendChild(typing); log() && (log().scrollTop = 1e9);
      let out;
      const useAI = (await aiStatus()) && mode !== "offline" && !(pend && /^[a-e]\.?$/i.test(q.trim())) && !/^soal( lagi)?$|^soal latihan$/i.test(q.trim());
      if (useAI) {
        try {
          const txt = await ai(hist.filter((m) => m.r === "u" || m.raw), qq, (acc) => { typing.classList.remove("tu-typing"); typing.innerHTML = md(acc) + '<span class="tu-caret">▍</span>'; const l = log(); if (l && l.scrollHeight - l.scrollTop - l.clientHeight < 140) l.scrollTop = 1e9; });
          out = { t: md(txt), raw: txt };
        }
        catch (e) { const o = offline(qq); out = { t: o.html + `<br><small>(AI sedang tidak bisa dihubungi${e.message === "busy" ? ": terlalu banyak pertanyaan, coba lagi nanti" : ""}; jawaban dari materi IPSeru.)</small>` }; }
      } else out = { t: offline(qq).html };
      hist.push({ r: "b", ...out }); store.set(HIST, hist.slice(-40)); busy = false; render();
    }
    window.addEventListener("hashchange", () => { if (open) toggle(false); document.body.classList.toggle("tu-hide", /^#\/(tka\/ujian|main|play|online\/game)/.test(location.hash)); });
    window.Tutor = { open: (q) => { toggle(true); if (q) ask(q); }, search, offline };

    /* ---------------- 📮 Kotak saran ---------------- */
    const CFG = () => window.IPSERU_CFG || {};
    const saranText = (it) => `📮 Saran IPSeru! (${it.jenis})\nDari: ${it.nama || "Anonim"}${it.kontak ? " · " + it.kontak : ""}\n\n${it.pesan}\n\nHalaman: ${it.hal || "-"} · ${it.ua || ""}`;
    async function viaProxy(item) {
      const r = await fetch(PX() + "/saran", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(item) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "gagal");
    }
    async function viaEmail(item) {
      const r = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(CFG().email), {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: "📮 Saran IPSeru: " + item.jenis + " dari " + (item.nama || "Anonim"), _template: "table", _captcha: "false", Nama: item.nama || "Anonim", Kontak: item.kontak || "-", Jenis: item.jenis, Pesan: item.pesan, Halaman: item.hal || "-", Perangkat: item.ua || "-", Waktu: new Date(item.t || Date.now()).toLocaleString("id-ID") })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) !== "true") throw new Error(/activat/i.test(j.message || "") ? "activate" : "gagal");
    }
    async function sendSaran(item) {
      let err = new Error("not_configured");
      if (PX()) { try { return await viaProxy(item); } catch (e) { err = e; if (e.message === "empty") throw e; } }
      if (CFG().email) { try { return await viaEmail(item); } catch (e) { err = e; } }
      throw err;
    }
    const waUrl = (it) => "https://wa.me/" + String(CFG().wa).replace(/\D/g, "") + "?text=" + encodeURIComponent(saranText(it));
    function openWA(it) { const u = waUrl(it); if (location.protocol === "file:") location.href = u; else { const w = window.open(u, "_blank"); if (w) { try { w.opener = null; } catch (e) {} } else location.href = u; } }
    const RATE = "ipseru-saran-rate";
    function rateOk() { const now = Date.now(), a = (store.get(RATE) || []).filter((x) => now - x < 3600e3); if (a.length >= 5) return false; a.push(now); store.set(RATE, a); return true; }
    async function flush() {
      const q = store.get(SQ) || []; if (!q.length || !(PX() || CFG().email) || !navigator.onLine) return;
      let sent = 0;
      for (const it of q) { try { await sendSaran(it); sent++; } catch { break; } }
      store.set(SQ, q.slice(sent));
      if (sent) toast(`📮 ${sent} saran tersimpan berhasil terkirim. Terima kasih!`);
    }
    setTimeout(flush, 4000); window.addEventListener("online", () => setTimeout(flush, 1500));
    route(/^\/saran$/, () => {
      const nm = (A.Profile && A.Profile.d && A.Profile.d.name) || "";
      const q = store.get(SQ) || [];
      app.innerHTML = `<section class="tka-hero"><small>Kotak saran</small><h1>📮 Kirim Saran ke Tim IPSeru</h1><p>Saran, laporan bug, soal yang keliru, atau ide materi baru: semuanya langsung dikirim ke tim IPSeru. Bisa juga lewat WhatsApp.</p></section>
      <section class="tka-card"><form id="sr-f">
        <div class="tka-2"><label class="tka-f"><span>Nama (opsional)</span><input id="sr-n" maxlength="60" value="${esc(nm)}" placeholder="Anonim"></label>
        <label class="tka-f"><span>Kontak untuk dibalas (opsional)</span><input id="sr-k" maxlength="80" placeholder="No. WA / email"></label></div>
        <div class="tka-f"><span>Jenis</span><div class="seg" id="sr-j">${["Saran", "Bug / error", "Soal keliru", "Materi baru", "Lainnya"].map((x, i) => `<button type="button" data-j="${x}" class="${i ? "" : "on"}">${x}</button>`).join("")}</div></div>
        <label class="tka-f"><span>Pesan</span><textarea id="sr-p" rows="6" maxlength="1500" placeholder="Tulis saranmu. Untuk bug/soal keliru, sebutkan bab, game, dan langkah kejadiannya."></textarea></label>
        <p class="muted small">Pesan dikirim bersama nama halaman dan jenis perangkat (tanpa data pribadi lain). Maksimal 5 pesan per jam.</p>
        <div class="sr-acts"><button class="btn big" id="sr-go" type="submit">📨 Kirim saran</button>
        ${CFG().wa ? `<button class="btn big ghost sr-wa" id="sr-wa" type="button">💬 Kirim lewat WhatsApp</button>` : ""}</div></form>
        ${q.length ? `<p class="tka-note" style="padding:10px;border-radius:12px;margin-top:12px">⏳ ${q.length} saran masih menunggu dikirim dan akan terkirim otomatis.</p>` : ""}</section>`;
      let jenis = "Saran";
      app.querySelectorAll("[data-j]").forEach((b) => (b.onclick = () => { jenis = b.dataset.j; app.querySelectorAll("[data-j]").forEach((x) => x.classList.toggle("on", x === b)); }));
      const form = () => ({ nama: app.querySelector("#sr-n").value.trim(), kontak: app.querySelector("#sr-k").value.trim(), jenis, pesan: app.querySelector("#sr-p").value.trim(), hal: sessionStorage.getItem("ipseru-lasthash") || location.hash, ua: (navigator.userAgent.match(/\(([^)]+)\)/) || [])[1] || "", t: Date.now() });
      const wb = app.querySelector("#sr-wa");
      if (wb) wb.onclick = () => { const it = form(); if (it.pesan.length < 5) return toast("Tulis pesan minimal 5 huruf ya."); openWA(it); };
      app.querySelector("#sr-f").onsubmit = async (e) => {
        e.preventDefault();
        const pesan = app.querySelector("#sr-p").value.trim();
        if (pesan.length < 5) return toast("Tulis pesan minimal 5 huruf ya.");
        const it = { nama: app.querySelector("#sr-n").value.trim(), kontak: app.querySelector("#sr-k").value.trim(), jenis, pesan, hal: (document.referrer ? "" : "") + (sessionStorage.getItem("ipseru-lasthash") || location.hash), ua: (navigator.userAgent.match(/\(([^)]+)\)/) || [])[1] || "", t: Date.now() };
        if (!rateOk()) return toast("⏳ Maksimal 5 saran per jam. Coba lagi nanti, atau kirim lewat WhatsApp.");
        const b = app.querySelector("#sr-go"); b.disabled = true; b.textContent = "Mengirim…";
        try { await sendSaran(it); toast("✅ Terkirim! Terima kasih atas saranmu 🙏"); A.confetti && A.confetti(); app.querySelector("#sr-p").value = ""; }
        catch (er) {
          if (er.message === "empty") toast("Pesan terlalu pendek.");
          else { const qq = store.get(SQ) || []; qq.push(it); store.set(SQ, qq.slice(-30)); toast(er.message === "busy" ? "⏳ Terlalu banyak saran dalam 1 jam. Saranmu disimpan dan dikirim nanti." : "💾 Saran disimpan di perangkat dan dikirim otomatis nanti. Mau sekarang? Tekan 💬 Kirim lewat WhatsApp."); }
        }
        b.disabled = false; b.textContent = "📨 Kirim saran";
      };
    });
    window.addEventListener("hashchange", (e) => { const o = (e.oldURL || "").split("#")[1]; if (o && !/^\/saran/.test(o)) sessionStorage.setItem("ipseru-lasthash", "#" + o); });
  });
})();
