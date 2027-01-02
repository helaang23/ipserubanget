/* =========================================================
   IPSeru! — 📤 Unggah materi/soal → permainan
   Format: PDF (teks), Word .docx, PowerPoint .pptx, .txt/.md, .json (bagikan IPSeru).
   Semua diproses DI PERANGKAT (tidak dikirim ke server).
   Hasil: kartu materi, glosarium istilah, soal pilihan ganda (dari soal
   bernomor + kunci jawaban di file, ditambah soal yang dibangkitkan dari
   definisi/kalimat), sortir per subbab → bisa dimainkan di semua game.
   ========================================================= */
(function () {
  const W = (window.APP_EXT = window.APP_EXT || []);
  W.push(function (A) {
    const { route, toast, nav, el: app } = A;
    const esc = (s) => U.esc(s);
    const MAXB = 25 * 1024 * 1024;

    /* ---------------- Pemuat pustaka (lazy) ---------------- */
    const loaded = {};
    function script(src) {
      if (loaded[src]) return loaded[src];
      return (loaded[src] = new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => { delete loaded[src]; rej(new Error("Gagal memuat " + src)); }; document.head.appendChild(s); }));
    }
    async function pdfText(buf, onp) {
      await script("vendor/pdfjs/pdf.min.js");
      const L = window.pdfjsLib; L.GlobalWorkerOptions.workerSrc = "vendor/pdfjs/pdf.worker.min.js";
      const doc = await L.getDocument({ data: new Uint8Array(buf), isEvalSupported: false, disableFontFace: true }).promise;
      const out = [], n = Math.min(doc.numPages, 120);
      for (let i = 1; i <= n; i++) {
        const pg = await doc.getPage(i), tc = await pg.getTextContent();
        let lastY = null, line = "";
        for (const it of tc.items) {
          if (!("str" in it)) continue;
          const y = Math.round(it.transform[5]);
          if (lastY !== null && Math.abs(y - lastY) > 2) { out.push(line); line = ""; }
          line += (line && !/\s$/.test(line) && it.str && !/^\s/.test(it.str) ? (it.hasEOL ? "" : " ") : "") + it.str;
          if (it.hasEOL) { out.push(line); line = ""; lastY = null; continue; }
          lastY = y;
        }
        if (line) out.push(line);
        out.push("");
        onp && onp(i / n);
      }
      return out.join("\n");
    }
    async function zipXml(buf, filter) {
      await script("vendor/fflate.min.js");
      const files = fflate.unzipSync(new Uint8Array(buf), { filter: (f) => filter(f.name) });
      return Object.keys(files).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map((k) => fflate.strFromU8(files[k]));
    }
    const xmlText = (x, para) => x.replace(new RegExp(`</${para}>`, "g"), "\n").replace(/<w:tab\/>|<a:tab\/>/g, " ").replace(/<w:br\/>|<a:br\/>/g, "\n").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
    async function docxText(buf) {
      const [x] = await zipXml(buf, (n) => n === "word/document.xml");
      if (!x) throw new Error("File Word tidak valid");
      // nomor otomatis Word tidak tersimpan sebagai teks: tandai paragraf daftar
      return xmlText(x.replace(/<w:p[ >](?:(?!<\/w:p>).)*?<w:numPr>.*?<\/w:numPr>/g, (m) => m + "<w:t>§ </w:t>"), "w:p");
    }
    async function pptxText(buf) {
      const xs = await zipXml(buf, (n) => /^ppt\/slides\/slide\d+\.xml$/.test(n));
      return xs.map((x, i) => `\nSLIDE ${i + 1}\n` + xmlText(x, "a:p")).join("\n");
    }
    async function readFile(f, onp) {
      if (f.size > MAXB) throw new Error("File terlalu besar (maks. 25 MB)");
      const name = f.name.toLowerCase(), buf = await f.arrayBuffer();
      if (/\.pdf$/.test(name) || f.type === "application/pdf") return pdfText(buf, onp);
      if (/\.docx$/.test(name)) return docxText(buf);
      if (/\.pptx$/.test(name)) return pptxText(buf);
      if (/\.(doc|ppt)$/.test(name)) throw new Error("Format lama .doc/.ppt belum didukung. Simpan ulang sebagai .docx/.pptx atau PDF.");
      if (/\.(txt|md|csv|json)$/.test(name) || /^text\//.test(f.type)) return new TextDecoder("utf-8").decode(buf);
      throw new Error("Format belum didukung. Gunakan PDF, DOCX, PPTX, atau TXT.");
    }

    /* ---------------- Pengurai teks → bab ---------------- */
    const clean = (s) => String(s || "").replace(/\s+/g, " ").replace(/\s([,.;:?!])/g, "$1").trim();
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const STOPT = /^(hal|cara|contoh|tujuan|fungsi|ciri|jenis|macam|faktor|dampak|manfaat|bentuk|unsur|syarat|langkah|berikut|ini|itu|dia|mereka|kita|kami|hal ini|yang|sehingga|oleh karena itu)$/i;
    function parse(raw, title) {
      let text = String(raw || "").replace(/\r/g, "").replace(/\u00ad/g, "").replace(/([a-z])-\n([a-z])/g, "$1$2").replace(/[\t\u00a0]+/g, " ").replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
      const lines = text.split("\n").map((l) => l.trim());
      /* --- 1. Kunci jawaban terpisah --- */
      const key = {};
      const ki = lines.findIndex((l) => /^(kunci( jawaban)?|answer key|jawaban( soal)?)\s*[:：]?\s*$/i.test(l) || /^kunci jawaban\b/i.test(l));
      if (ki >= 0) {
        const tail = lines.slice(ki).join(" ");
        const kr = /(\d{1,3})\s*[.):\-=]?\s*\(?([A-Ea-e])\)?(?![a-z])/g; let m;
        while ((m = kr.exec(tail))) key[+m[1]] = "abcde".indexOf(m[2].toLowerCase());
      }
      /* --- 2. Soal pilihan ganda bernomor --- */
      const mcq = [], used = new Set();
      let cur = null;
      const optRe = /^\(?([A-Ea-e])[.)]\s+(.+)$/;
      const pushCur = () => { if (cur && cur.o.length >= 2 && cur.o.length <= 6) mcq.push(cur); cur = null; };
      const body = ki >= 0 ? lines.slice(0, ki) : lines;
      body.forEach((l0, i) => {
        let l = l0.replace(/^§\s*/, "");
        const qm = l.match(/^(?:soal\s*)?(\d{1,3})\s*[.)]\s+(.{6,})$/i);
        if (qm && !(cur && cur.o.length === 0 && cur.q.length < 15)) {
          pushCur(); cur = { n: +qm[1], q: qm[2], o: [], a: -1, e: "", li: [i] }; 
        } else if (cur) {
          // beberapa opsi dalam satu baris: "A. x  B. y  C. z"
          const parts = /^\(?[A-Ea-e][.)]\s/.test(l) ? l.split(/\s+(?=\(?[B-Eb-e][.)]\s)/) : [l];
          let handled = false;
          for (const p of parts) {
            const om = p.match(optRe);
            if (om && "abcde".indexOf(om[1].toLowerCase()) === cur.o.length) {
              let t = om[2].trim();
              if (/\s*(\*|\(benar\)|✓|✔)\s*$/i.test(t)) { t = t.replace(/\s*(\*|\(benar\)|✓|✔)\s*$/i, ""); cur.a = cur.o.length; }
              cur.o.push(t); handled = true;
            }
          }
          if (handled) { cur.li.push(i); return; }
          const am = l.match(/^(?:jawaban|kunci|jawab|answer)\s*[:：]?\s*\(?([A-Ea-e])\)?\b(.*)$/i);
          if (am && cur.o.length) { cur.a = "abcde".indexOf(am[1].toLowerCase()); if (am[2] && am[2].length > 5) cur.e = clean(am[2].replace(/^[\s.,:;\-–]+/, "")); cur.li.push(i); return; }
          const pm = l.match(/^(?:pembahasan|penjelasan|alasan|explanation)\s*[:：]\s*(.+)$/i);
          if (pm && cur.o.length) { cur.e = clean(pm[1]); cur.li.push(i); return; }
          if (!l) { if (cur.o.length >= 2) pushCur(); return; }
          if (cur.o.length === 0 && cur.q.length < 600) { cur.q += " " + l; cur.li.push(i); return; }
          if (cur.o.length && cur.e && cur.e.length < 400 && !/^\d/.test(l)) { cur.e += " " + l; cur.li.push(i); return; }
          if (cur.o.length && cur.o.length < 5 && !/^\d{1,3}[.)]/.test(l) && cur.o[cur.o.length - 1].length < 160) { cur.o[cur.o.length - 1] += " " + l; cur.li.push(i); return; }
          pushCur();
        }
      });
      pushCur();
      mcq.forEach((q) => { q.li.forEach((i) => used.add(i)); if (q.a < 0 && key[q.n] !== undefined && key[q.n] < q.o.length) q.a = key[q.n]; q.q = clean(q.q); q.o = q.o.map(clean); });
      /* --- 3. Teks materi (tanpa baris soal) --- */
      const matLines = body.filter((_, i) => !used.has(i));
      // paragraf + judul
      const blocks = []; let para = [];
      const isHead = (l, nx) => l.length >= 3 && l.length <= 70 && !/[.,;:]$/.test(l) && (/^(bab|bagian|chapter|unit|materi|slide)\b/i.test(l) || (l === l.toUpperCase() && /[A-Z]{3}/.test(l)) || ((/^([IVX]+|\d+(\.\d+)*|[A-H])[.)]?\s+[A-Z]/.test(l) || (/^[A-Z]/.test(l) && l.split(" ").length <= 8)) && nx && nx.length > 50));
      matLines.forEach((l, i) => {
        const c = l.replace(/^§\s*/, "• ");
        if (!c) { if (para.length) { blocks.push({ p: para.join(" ") }); para = []; } return; }
        if (isHead(c, matLines[i + 1])) { if (para.length) { blocks.push({ p: para.join(" ") }); para = []; } blocks.push({ h: c.replace(/^((bab|bagian|slide)\s+[\dIVX]+\s*[:.\-–]?\s*|[IVX]+[.)]\s+|\d+(\.\d+)*[.)]?\s+|[A-H][.)]\s+)/i, "").trim() || c }); return; }
        para.push(c);
        if (/[.!?]"?$/.test(c) && para.join(" ").length > 700) { blocks.push({ p: para.join(" ") }); para = []; }
      });
      if (para.length) blocks.push({ p: para.join(" ") });
      // kartu: kelompokkan paragraf di bawah judul
      const cards = []; let curC = null;
      blocks.forEach((b) => {
        if (b.h) { if (curC && curC.b) cards.push(curC); curC = { t: b.h, b: "" }; return; }
        const p = clean(b.p); if (p.length < 25) return;
        if (!curC) curC = { t: "", b: "" };
        if (curC.b.length > 650) { cards.push(curC); curC = { t: curC.t ? curC.t + " (lanjutan)" : "", b: "" }; }
        curC.b += (curC.b ? " " : "") + p;
      });
      if (curC && curC.b) cards.push(curC);
      cards.forEach((c, i) => { if (!c.t) c.t = cap(c.b.split(/[.:;]/)[0].split(" ").slice(0, 7).join(" ")); if (c.b.length > 900) c.b = c.b.slice(0, 880).replace(/\s+\S*$/, "") + "…"; c.sec = i; });
      /* --- 4. Istilah & definisi --- */
      const terms = new Map();
      const addT = (t, d, sec) => {
        t = clean(t).replace(/^(pengertian|definisi|yang dimaksud dengan|istilah|konsep|arti|makna)\s+/i, "").replace(/^(the|a|an)\s+/i, "").replace(/^["'(]+|["')]+$/g, "").replace(/[,:]$/, "");
        d = clean(d).replace(/^(sebuah|suatu|adalah|merupakan|yaitu)\s+/i, "").replace(/[;,]$/, "");
        if (!t || !d || t.length < 2 || t.length > 60 || t.split(" ").length > 7 || d.length < 10 || d.length > 260 || STOPT.test(t) || /^\d+$/.test(t) || /[.?!]/.test(t)) return;
        if (/^(ia|dia|hal|ini|itu|tersebut|mereka|beliau)\b/i.test(t)) return;
        d = cap(d.replace(/[.]+$/, ""));
        const k = t.toLowerCase(); if (!terms.has(k)) terms.set(k, [cap(t), d, sec || 0]);
      };
      const sents = [];
      cards.forEach((c) => (c.b.match(/[^.!?]+[.!?]+["')]?|[^.!?]+$/g) || []).forEach((s) => sents.push([clean(s), c.sec])));
      matLines.forEach((l) => { const m = l.replace(/^[•§\-*]\s*/, "").match(/^([^:–\-=]{2,60})\s*[:–=]\s+(.{10,260})$/); if (m && !/^(soal|jawaban|kunci|pembahasan|catatan|sumber|nama|kelas|hari|tanggal|waktu)\b/i.test(m[1])) addT(m[1], m[2]); });
      sents.forEach(([s, sec]) => {
        let m = s.match(/^(.{2,60}?)\s+(?:adalah|merupakan|ialah|yaitu|yakni|didefinisikan sebagai|diartikan sebagai|dapat diartikan sebagai)\s+(.{10,260}?)[.!]?$/i);
        if (m) return addT(m[1], m[2], sec);
        m = s.match(/^(.{10,220}?)\s+(?:disebut(?: juga)?|dinamakan|dikenal (?:sebagai|dengan istilah)|diistilahkan)\s+(.{2,50}?)[.!]?$/i);
        if (m && !/\b(tidak|bukan|belum|jangan)(\s+(dapat|bisa|boleh|lagi))?$/i.test(m[1]) && m[2].split(" ").length <= 4) return addT(m[2], m[1], sec);
        m = s.match(/^(.{2,50}?)\s+(?:is|are|refers to|means|is defined as)\s+(?:a |an |the )?(.{10,220}?)[.!]?$/i);
        if (m && /^[A-Z]/.test(m[1])) return addT(m[1], m[2], sec);
      });
      const T = [...terms.values()].slice(0, 60);
      /* --- 5. Soal tambahan dari definisi & kalimat (rumpang) --- */
      const quiz = mcq.filter((q) => q.a >= 0).map((q) => [q.q, q.o.join("|"), q.a, 2, q.e || `Jawaban: ${q.o[q.a]}`]);
      const shuffle = (a) => U.shuffle(a.slice());
      if (T.length >= 4) {
        T.forEach(([t, d]) => {
          const oth = shuffle(T.filter((x) => x[0] !== t)).slice(0, 3);
          const o = shuffle([t, ...oth.map((x) => x[0])]);
          quiz.push([`Istilah untuk "${d}" adalah…`, o.join("|"), o.indexOf(t), 1, `${t}: ${d}.`]);
        });
        // kalimat rumpang: istilah muncul di kalimat lain
        let cz = 0;
        for (const [s] of sents) {
          if (cz >= 30 || s.length < 40 || s.length > 260) continue;
          const hit = T.find(([t]) => t.length > 3 && new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(s) && !s.toLowerCase().startsWith(t.toLowerCase() + " adalah"));
          if (!hit) continue;
          const q = s.replace(new RegExp(`\\b${hit[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i"), "_____");
          const o = shuffle([hit[0], ...shuffle(T.filter((x) => x !== hit)).slice(0, 3).map((x) => x[0])]);
          quiz.push([`Lengkapi kalimat: "${q}"`, o.join("|"), o.indexOf(hit[0]), 2, s]); cz++;
        }
      }
      /* --- 6. Sortir per subbab --- */
      let so = null;
      const secs = {}; T.forEach(([t, , s]) => (secs[s] = secs[s] || []).push(t));
      const good = Object.entries(secs).filter(([s, ts]) => ts.length >= 2 && cards[s] && cards[s].t).slice(0, 4);
      if (good.length >= 2) so = ["Kelompokkan istilah sesuai subbabnya", good.map(([s]) => cards[s].t.slice(0, 40)).join("|"), good.flatMap(([, ts], k) => ts.slice(0, 5).map((t) => `${t}@${k}`))];
      const p = T.length >= 2 ? [[T[0][0], T[1][0], `${T[0][0]}: ${T[0][1]}. ${T[1][0]}: ${T[1][1]}.`]].concat(T.length >= 4 ? [[T[2][0], T[3][0], `${T[2][0]}: ${T[2][1]}. ${T[3][0]}: ${T[3][1]}.`]] : []) : [];
      return {
        title: title, cards: cards.slice(0, 24), terms: T, mcq, quiz, so, p,
        unknown: mcq.filter((q) => q.a < 0)
      };
    }
    function toDef(r, id) {
      const icon = "📄";
      return {
        id, title: r.title.slice(0, 70), icon, tag: `Materi unggahan · ${r.cards.length} kartu · ${r.terms.length} istilah · ${r.quiz.length} soal`, src: r.src || "",
        c: (r.cards.length ? r.cards : [{ t: r.title, b: r.terms.map((t) => `${t[0]}: ${t[1]}.`).join(" ").slice(0, 900) || "Materi dari soal yang kamu unggah." }]).map((c) => [c.t, c.b, c.ex || ""]),
        q: r.quiz, p: r.p, so: r.so, t: r.terms.map(([a, b]) => `${a} = ${b}`), e: []
      };
    }
    window.Unggah = { parse, toDef, readFile };

    /* ---------------- Sinkronisasi online: kirim bab unggahan ke tamu ---------------- */
    const Net = window.Net;
    if (Net && !Net._uch) {
      const os = Net.send.bind(Net); Net._uch = 1;
      Net.send = function (m) { try { if (m && m.t === "state" && m.state && UserCh.has(m.state.chId) && !m.state.uch) m.state.uch = UserCh.def(m.state.chId); } catch {} return os(m); };
    }
    const S = window.Session;
    if (S && !S._uch) {
      const or = S.remote.bind(S); S._uch = 1;
      S.remote = function (st) { try { if (st && st.uch && !U.ch(st.chId)) UserCh.live(st.uch); } catch (e) { console.error(e); } return or(st); };
    }

    /* ---------------- Halaman #/unggah ---------------- */
    let draft = null;
    function listHTML() {
      const L = UserCh.load();
      if (!L.length) return `<p class="muted">Belum ada materi unggahan.</p>`;
      return `<div class="ug-list">${L.map((d) => `<div class="ug-it"><span>${d.icon}</span><div><b>${esc(d.title)}</b><small>${esc(d.tag || "")}</small></div>
        <a class="btn sm" href="#/bab/${d.id}">▶️ Buka</a><button class="btn sm ghost" data-exp="${d.id}" title="Bagikan file .json">📦</button><button class="btn sm ghost" data-del="${d.id}" title="Hapus">🗑️</button></div>`).join("")}</div>`;
    }
    function page() {
      app.innerHTML = `<section class="tka-hero"><small>Materiku</small><h1>📤 Unggah Materi → Jadi Game</h1><p>Unggah file materi atau kumpulan soal (PDF, Word, PowerPoint, teks). IPSeru membacanya <b>di perangkatmu</b> lalu mengubahnya menjadi kartu materi, glosarium, dan soal. Hasilnya bisa dimainkan di semua game: kuis, bank soal, Gali Situs, Kuis Kilat, Penyusup, maraton, online bersama teman, dll.</p></section>
      <section class="tka-card">
        <label class="ug-drop" id="ug-drop"><input type="file" id="ug-f" accept=".pdf,.docx,.pptx,.txt,.md,.csv,.json,application/pdf,text/plain" hidden><div class="ug-ic">📄</div><b>Ketuk untuk memilih file</b><small>atau seret file ke sini · PDF, DOCX, PPTX, TXT, JSON · maks. 25 MB</small></label>
        <details class="ug-paste"><summary>✍️ Atau tempel teks langsung</summary><textarea id="ug-t" rows="7" placeholder="Tempel materi atau soal di sini…"></textarea><button class="btn" id="ug-tb">Proses teks</button></details>
        <div id="ug-st"></div>
        <details class="ug-tips"><summary>💡 Tips agar hasil maksimal</summary><ul>
          <li><b>Soal pilihan ganda:</b> tulis bernomor <code>1. Soal…</code> dengan opsi <code>A. … B. …</code> di baris sendiri. Kunci: baris <code>Jawaban: B</code> di bawah soal, tanda <code>*</code> di akhir opsi benar, atau bagian <b>Kunci Jawaban</b> di akhir (<code>1. B 2. D …</code>). Tambahkan <code>Pembahasan: …</code> bila ada.</li>
          <li><b>Materi:</b> kalimat definisi seperti <i>"Inflasi adalah kenaikan harga…"</i>, <i>"… disebut deflasi"</i>, atau glosarium <i>"Istilah: arti"</i> otomatis menjadi istilah & soal.</li>
          <li>Judul subbab (baris pendek tanpa titik) menjadi kartu materi dan kategori game sortir.</li>
          <li>PDF hasil scan/foto belum bisa dibaca (tidak berisi teks). Gunakan PDF asli atau file Word.</li></ul></details>
      </section>
      <section class="tka-card"><h2>📚 Materi tersimpan</h2><div id="ug-l">${listHTML()}</div><p class="muted small">Tersimpan di perangkat ini. Tombol 📦 menyimpan file .json yang bisa diunggah teman agar mendapat materi yang sama.</p></section>`;
      const f = app.querySelector("#ug-f"), drop = app.querySelector("#ug-drop");
      f.onchange = () => f.files[0] && handle(f.files[0]);
      ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("on"); }));
      ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("on"); }));
      drop.addEventListener("drop", (e) => { const x = e.dataTransfer.files[0]; if (x) handle(x); });
      app.querySelector("#ug-tb").onclick = () => { const t = app.querySelector("#ug-t").value; if (t.trim().length < 40) return toast("Teks terlalu pendek"); build(t, "Materi tempelan", "teks"); };
      wireList();
    }
    function wireList() {
      app.querySelectorAll("[data-del]").forEach((b) => (b.onclick = async () => {
        if (!(await U.ask("Hapus materi ini dari perangkat?", "Hapus"))) return;
        UserCh.save(UserCh.load().filter((d) => d.id !== b.dataset.del)); toast("Materi dihapus"); setTimeout(() => location.reload(), 400);
      }));
      app.querySelectorAll("[data-exp]").forEach((b) => (b.onclick = () => {
        const d = UserCh.def(b.dataset.exp); if (!d) return;
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ ipseru: "materiku", v: 1, def: d })], { type: "application/json" }));
        a.download = d.title.replace(/[^\w\- ]+/g, "").slice(0, 40) + ".ipseru.json"; document.body.appendChild(a); a.click(); a.remove();
      }));
    }
    const st = (h) => { const e = app.querySelector("#ug-st"); if (e) e.innerHTML = h; };
    async function handle(file) {
      st(`<div class="ug-busy">⏳ Membaca <b>${esc(file.name)}</b>… <span id="ug-p"></span></div>`);
      try {
        const text = await readFile(file, (x) => { const p = app.querySelector("#ug-p"); if (p) p.textContent = Math.round(x * 100) + "%"; });
        if (/\.json$/i.test(file.name)) {
          const j = JSON.parse(text); if (!j || j.ipseru !== "materiku" || !j.def) throw new Error("Bukan file materi IPSeru");
          return save(Object.assign({}, j.def, { id: newId() }));
        }
        if (text.replace(/\s/g, "").length < 60) throw new Error(/\.pdf$/i.test(file.name) ? "PDF ini tidak berisi teks (kemungkinan hasil scan/foto). Gunakan PDF asli atau file Word." : "Isi file terlalu sedikit.");
        build(text, file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "), file.name);
      } catch (e) { console.error(e); st(`<div class="ug-err">⚠️ ${esc(e.message || "Gagal membaca file")}</div>`); }
    }
    const newId = () => "u" + Date.now().toString(36).slice(-7) + Math.random().toString(36).slice(2, 5);
    const PX = () => String((window.IPSERU_CFG || {}).proxy || "").replace(/\/$/, "");
    let aiOK = null;
    async function aiReady() {
      if (!PX() || !navigator.onLine) return false; if (aiOK !== null) return aiOK;
      try { const j = await (await fetch(PX() + "/status")).json(); aiOK = !!(j.analyze || j.chat); } catch { aiOK = false; }
      return aiOK;
    }
    // Gabungkan hasil telaah AI ke draf: kartu, istilah, soal baru, dan cek kunci soal yang terdeteksi.
    function mergeAI(r, d) {
      r.ai = { summary: d.summary || "", warn: [] };
      if (Array.isArray(d.cards) && d.cards.length >= 2) r.cards = d.cards.filter((c) => c.t && c.b).map((c) => ({ t: String(c.t).slice(0, 80), b: String(c.b).slice(0, 900), ex: c.ex || "" }));
      const seen = new Set(r.terms.map((t) => t[0].toLowerCase()));
      (d.terms || []).forEach((t) => { if (t.term && t.def && !seen.has(t.term.toLowerCase())) { seen.add(t.term.toLowerCase()); r.terms.push([t.term.slice(0, 60), t.def.slice(0, 220), 0]); } });
      const byN = new Map((d.checks || []).map((c) => [c.n, c]));
      r.mcq.forEach((q) => { const c = byN.get(q.n); if (!c || c.a < 0 || c.a >= q.o.length) return;
        if (q.a < 0) { q.sug = c.a; q.e = q.e || c.e; } else if (c.a !== q.a) r.ai.warn.push(`No. ${q.n}: kunci di file ${"ABCDE"[q.a]}, menurut AI ${"ABCDE"[c.a]}. ${c.e || ""}`); else if (!q.e && c.e) q.e = c.e; });
      const keyed = r.mcq.filter((q) => q.a >= 0).map((q) => [q.q, q.o.join("|"), q.a, 2, q.e || `Jawaban: ${q.o[q.a]}`]);
      const aiq = (d.quiz || []).filter((q) => q.q && q.o && q.o.length >= 3 && q.a >= 0 && q.a < q.o.length).map((q) => [q.q, q.o.join("|"), q.a, Math.min(3, Math.max(1, q.lv || 2)), q.e || ""]);
      if (aiq.length >= 8) r.quiz = keyed.concat(aiq); else r.quiz = keyed.concat(aiq, r.quiz.filter((x) => !keyed.some((k) => k[0] === x[0])));
      const so = (d.sort || []).filter((g) => g.cat && g.items && g.items.length >= 2).slice(0, 4);
      if (so.length >= 2) r.so = ["Kelompokkan sesuai kategorinya", so.map((g) => g.cat.slice(0, 40)).join("|"), so.flatMap((g, k) => g.items.slice(0, 5).map((it) => `${String(it).slice(0, 50)}@${k}`))];
      const T = r.terms; if (T.length >= 4) r.p = [[T[0][0], T[1][0], `${T[0][0]}: ${T[0][1]}. ${T[1][0]}: ${T[1][1]}.`], [T[2][0], T[3][0], `${T[2][0]}: ${T[2][1]}. ${T[3][0]}: ${T[3][1]}.`]];
      r.unknown = r.mcq.filter((q) => q.a < 0);
      return r;
    }
    async function runAI(text, title) {
      const box = app.querySelector("#ug-ai"); if (box) box.innerHTML = `<div class="ug-busy">🧠 AI sedang menelaah materimu: membaca isi, menyusun ringkasan, istilah, dan soal, lalu mengecek kunci jawaban… <small>(biasanya 30–90 detik)</small></div>`;
      try {
        const r = await fetch(PX() + "/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, text: text.slice(0, 90000), mcq: draft.mcq.slice(0, 80).map((q) => ({ n: q.n, q: q.q, o: q.o })) }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.ok) throw new Error(j.error === "busy" ? "Terlalu banyak permintaan. Coba lagi beberapa menit lagi." : j.error === "not_configured" ? "Mode AI belum dipasang." : "AI belum bisa menelaah file ini.");
        mergeAI(draft, j.data); view(draft, title, text, true); toast("🧠 Telaah AI selesai!");
      } catch (e) { const b = app.querySelector("#ug-ai"); if (b) b.innerHTML = `<div class="ug-err">⚠️ ${esc(e.message || "Gagal")} Hasil dari pembaca bawaan tetap bisa disimpan.</div><button class="btn ghost" id="ug-ai-go">🔁 Coba lagi</button>`; const g = app.querySelector("#ug-ai-go"); if (g) g.onclick = () => runAI(text, title); }
    }
    function build(text, title, src) {
      const r = parse(text, title); r.src = src; draft = r;
      const ok = r.quiz.length + r.terms.length;
      if (ok < 4 && r.unknown.length < 2 && text.length < 600) { st(`<div class="ug-err">⚠️ Belum ditemukan cukup soal atau definisi istilah di file ini. Lihat tips di bawah, atau tambahkan kalimat definisi (<i>"X adalah …"</i>) / soal bernomor dengan kunci jawaban.</div>`); return; }
      view(r, title, text, false);
      aiReady().then((on) => {
        const box = app.querySelector("#ug-ai"); if (!box) return;
        if (!on) { box.innerHTML = `<p class="muted small">🧠 <b>Telaah AI</b> aktif bila pengelola memasang mode AI (proxy). Tanpa itu, IPSeru memakai pembaca bawaan di perangkatmu.</p>`; return; }
        const material = r.mcq.length < 5 && text.length > 800;
        box.innerHTML = `<p>🧠 <b>Telaah dengan AI</b>: AI membaca seluruh materi, membuat ringkasan per subbab, istilah, dan 20–40 soal yang lebih akurat, serta mengecek kunci jawaban soal yang ada.</p><button class="btn" id="ug-ai-go">🧠 Telaah dengan AI</button>`;
        app.querySelector("#ug-ai-go").onclick = () => runAI(text, title);
        if (material) runAI(text, title);
      });
    }
    function view(r, title, text, aiDone) {
      if (r.quiz.length + r.terms.length < 4 && r.unknown.length < 2 && !aiDone) {
        st(`<div class="ug-res"><h3>📄 File terbaca, tapi soal/definisi belum cukup</h3><div id="ug-ai"></div><p class="muted small">Tanpa telaah AI, tambahkan kalimat definisi (<i>"X adalah …"</i>) atau soal bernomor dengan kunci jawaban.</p></div>`); return;
      }
      st(`<div class="ug-res"><h3>${aiDone ? "🧠 Selesai ditelaah AI" : "✅ Berhasil dibaca"}</h3>
        ${aiDone && r.ai && r.ai.summary ? `<p class="ug-sum">📝 ${esc(r.ai.summary)}</p>` : ""}
        <div class="ug-stats"><div><b>${r.cards.length}</b><small>kartu materi</small></div><div><b>${r.terms.length}</b><small>istilah</small></div><div><b>${r.mcq.filter((q) => q.a >= 0).length}</b><small>soal PG + kunci</small></div><div><b>${r.quiz.length}</b><small>total soal</small></div></div>
        ${aiDone ? "" : `<div id="ug-ai" class="ug-ai"></div>`}
        ${aiDone && r.ai && r.ai.warn.length ? `<div class="ug-unk"><p>🔎 <b>Cek ulang kunci berikut</b> (AI menemukan perbedaan):</p><ul>${r.ai.warn.slice(0, 15).map((w) => `<li>${esc(w)}</li>`).join("")}</ul></div>` : ""}
        <label class="tka-f"><span>Judul bab</span><input id="ug-ti" maxlength="70" value="${esc(title)}"></label>
        ${r.unknown.length ? `<div class="ug-unk"><p>❓ <b>${r.unknown.length} soal belum punya kunci jawaban.</b> ${r.unknown.some((q) => q.sug >= 0) ? "Saran AI sudah dipilihkan; periksa lalu ubah bila perlu." : "Pilih jawaban yang benar (soal yang dibiarkan kosong tidak dipakai):"}</p>${r.unknown.slice(0, 40).map((q, i) => `<div class="ug-q"><p>${q.n}. ${esc(q.q)}</p>${q.o.map((o, k) => `<label><input type="radio" name="uq${i}" value="${k}"${q.sug === k ? " checked" : ""}> ${"ABCDE"[k]}. ${esc(o)}</label>`).join("")}</div>`).join("")}</div>` : ""}
        <details><summary>👀 Pratinjau istilah & soal</summary><ul class="ug-prev">${r.terms.slice(0, 12).map((t) => `<li><b>${esc(t[0])}</b>: ${esc(t[1])}</li>`).join("")}</ul><ol class="ug-prev">${r.quiz.slice(0, 10).map((q) => `<li>${esc(q[0])} <small>→ ${esc(q[1].split("|")[q[2]])}</small></li>`).join("")}</ol></details>
        <button class="btn big" id="ug-save">💾 Simpan & jadikan game</button></div>`);
      app.querySelector("#ug-save").onclick = () => {
        const r2 = draft; r2.title = app.querySelector("#ug-ti").value.trim() || title;
        r2.unknown.slice(0, 40).forEach((q, i) => { const v = app.querySelector(`input[name="uq${i}"]:checked`); if (v) r2.quiz.unshift([q.q, q.o.join("|"), +v.value, 2, q.e || `Jawaban: ${q.o[+v.value]}`]); });
        if (r2.quiz.length < 3 && r2.terms.length < 4) return toast("Tambahkan kunci jawaban minimal 3 soal");
        save(toDef(r2, newId()));
      };
    }
    function save(def) {
      const L = UserCh.load(); L.unshift(def);
      try { UserCh.save(L.slice(0, 30)); } catch { return toast("Penyimpanan perangkat penuh. Hapus materi lama dulu."); }
      toast("✅ Materi tersimpan! Membuka bab…"); A.confetti && A.confetti();
      setTimeout(() => { location.hash = "#/bab/" + def.id; location.reload(); }, 700);
    }
    route(/^\/unggah$/, page);
  });
})();
