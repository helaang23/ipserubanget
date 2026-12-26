/* =========================================================
   IPSeru! — 🎯 Simulasi TKA SMA
   Alur: pilih PTN → fakultas/prodi → 2 mapel pilihan (disarankan
   sesuai mapel pendukung) → nilai rapor → ujian CBT berwaktu
   (PG, PG kompleks, kategori benar/salah; ragu-ragu; navigasi soal)
   → skor 200–800 + predikat per mapel → simulasi kelulusan prodi
   → interpretasi penguasaan bab, level kognitif, dan bentuk soal.
   ========================================================= */
(function () {
  const W = (window.APP_EXT = window.APP_EXT || []);
  W.push(function (A) {
    const T = window.TKA; if (!T) return;
    const { Profile, store, nav, route, toast, confetti, el: app } = A;
    const $ = (s, r = document) => r.querySelector(s);
    const esc = (s) => U.esc(s);
    const rnd = (n) => Math.floor(Math.random() * n);
    const sh = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const sample = (a, n) => sh(a).slice(0, n);
    const RUN = "ipseru-tka-run", LAST = "ipseru-tka-last", PREF = "ipseru-tka-pref";
    const L = "ABCDE";
    const fmtT = (s) => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), d = s % 60; return `${m}:${String(d).padStart(2, "0")}`; };
    const pred = (v) => T.PRED.find((p) => v >= p[0]);
    const univ = (id) => T.UNIV.find((u) => u.id === id);
    const prodi = (id) => T.PRODI.find((p) => p.id === id);
    const mapelN = (k) => (T.MAPEL[k] ? T.MAPEL[k].n : k);
    let timer = null;
    window.addEventListener("hashchange", () => { if (timer) { clearInterval(timer); timer = null; } });

    /* ================= BANK SOAL TKA ================= */
    const lvOf = (d) => (d >= 3 ? 3 : d === 2 ? 2 : 1);
    function chaptersOf(k) {
      const m = T.MAPEL[k];
      if (m && m.sub) return CONTENT.chapters.filter((c) => c.subject === m.sub);
      return (T.POOL[k] || "").split(" ").map(U.ch).filter(Boolean);
    }
    function pgFrom(ch, hard) {
      const H = ch.hots || [], Q = ch.quiz || [], X = hard ? [] : ch.xq || [];
      const r = Math.random(), src = H.length && r < (hard ? 0.55 : 0.35) ? H : X.length && r > 0.8 ? X : Q.length ? Q : H;
      const q = src[rnd(src.length)]; if (!q || !q.o || q.o.length < 2) return null;
      return { f: "pg", q: q.q, o: q.o.slice(), a: q.a, lv: lvOf(q.d || 1), e: q.e || "", bab: ch.id };
    }
    function mcmaFrom(ch) {
      const S = ch.sort; if (!S || S.cats.length < 2 || S.items.length < 5) return null;
      const k = rnd(S.cats.length), yes = sh(S.items.filter((x) => x[1] === k)), no = sh(S.items.filter((x) => x[1] !== k));
      if (!yes.length || no.length < 2) return null;
      const ny = Math.min(yes.length, 1 + rnd(Math.min(3, yes.length))), nn = Math.min(no.length, 5 - ny);
      const it = sh(yes.slice(0, ny).map((x) => [x[0], 1]).concat(no.slice(0, nn).map((x) => [x[0], 0])));
      return { f: "mcma", q: `Pilih SEMUA butir yang termasuk kelompok “${S.cats[k]}”.`, o: it.map((x) => x[0]), a: it.map((x, i) => (x[1] ? i : -1)).filter((i) => i >= 0), lv: 2, e: `Kelompok “${S.cats[k]}”: ${yes.slice(0, ny).map((x) => x[0]).join("; ")}.`, bab: ch.id };
    }
    function bsFrom(ch) {
      const t = (ch.terms || []).filter((x) => x[1] && x[1].length < 150 && x[0].length < 60);
      if (t.length < 5) return null;
      const s = sample(t, 4), tr = s.map(() => Math.random() < 0.5); tr[rnd(4)] = true; tr[(rnd(3) + 1 + tr.indexOf(true)) % 4] = false;
      const others = sh(t.filter((z) => !s.includes(z)));
      const rows = s.map((x, i) => { if (tr[i]) return `${x[0]}: ${x[1]}`; const y = others.pop() || s[(i + 1) % 4]; return `${x[0]}: ${y[1]}`; });
      return { f: "bs", q: "Tentukan Benar atau Salah setiap pernyataan berikut.", o: rows, a: tr, lv: 1, e: s.map((x) => `${x[0]} = ${x[1]}`).join(" • "), bab: ch.id };
    }
    function shuffleOpts(it) {
      if (it.f === "bs") return it;
      const idx = sh(it.o.map((_, i) => i)), o = idx.map((i) => it.o[i]);
      const a = it.f === "pg" ? idx.indexOf(it.a) : it.a.map((x) => idx.indexOf(x)).sort((x, y) => x - y);
      return Object.assign({}, it, { o, a });
    }
    T.build = (k, n) => build(k, n);
    function build(k, n) {
      const wajib = T.MAPEL[k].w, chs = chaptersOf(k), blocks = [], seen = new Set();
      const key = (it) => it.q + "|" + it.o.join("|");
      let cnt = 0;
      const stimKey = T.STIM[k] && T.STIM[k].length ? k : null;
      if (stimKey) {
        const target = Math.round(n * (wajib || /tl$/.test(k) ? 0.7 : 0.5));
        for (const s of sh(T.STIM[stimKey] || []).sort((x, y) => (y.long ? 1 : 0) - (x.long ? 1 : 0))) {
          if (cnt + s.items.length > target && cnt) continue;
          blocks.push(s.items.map((it) => shuffleOpts(Object.assign({ s: s.s, src: s.src || "", bab: s.bab }, it))));
          cnt += s.items.length; s.items.forEach((it) => seen.add(key(it)));
          if (cnt >= target) break;
        }
      }
      const pf = wajib ? [0.75, 0.1] : [0.58, 0.21];
      for (let t = 0; cnt < n && t < n * 40; t++) {
        const ch = chs[rnd(chs.length)]; if (!ch) break;
        const r = Math.random();
        let it = r < pf[0] ? pgFrom(ch, k === "mattl" || k.endsWith("tl")) : r < pf[0] + pf[1] ? mcmaFrom(ch) : bsFrom(ch);
        if (!it) it = pgFrom(ch);
        if (!it || seen.has(key(it))) continue;
        seen.add(key(it)); blocks.push([shuffleOpts(it)]); cnt++;
      }
      return sh(blocks).flat().slice(0, Math.max(n, cnt));
    }

    /* ================= PENILAIAN ================= */
    function grade(it, an) {
      const w = it.lv || 1; let f = 0;
      if (it.f === "pg") f = an === it.a ? 1 : 0;
      else if (it.f === "mcma") { if (Array.isArray(an) && an.length) { const ok = an.filter((x) => it.a.includes(x)).length, bad = an.length - ok; f = Math.max(0, (ok - bad) / it.a.length); } }
      else if (Array.isArray(an)) f = it.a.reduce((s, v, i) => s + (an[i] === v ? 1 : 0), 0) / it.a.length;
      return { w, g: f * w, full: f >= 0.999, f };
    }
    const answered = (it, an) => (it.f === "pg" ? an != null : it.f === "mcma" ? Array.isArray(an) && an.length > 0 : Array.isArray(an) && an.every((x) => x === true || x === false));
    function scoreSec(sec) {
      let w = 0, g = 0, full = 0;
      sec.items.forEach((it, i) => { const r = grade(it, sec.ans[i]); w += r.w; g += r.g; full += r.full ? 1 : 0; });
      return { sc: Math.round(200 + (600 * g) / (w || 1)), full, n: sec.items.length, pct: Math.round((100 * g) / (w || 1)) };
    }
    function verdict(run, scores) {
      const u = univ(run.u), p = prodi(run.p), vals = Object.values(scores);
      const avg = Math.round(vals.reduce((s, x) => s + x, 0) / vals.length);
      const pend = run.pil.filter((x) => p.pend.includes(x));
      const raporMin = Math.min(98.6, +(u.base + p.off).toFixed(2));
      const tkaMin = Math.round(470 + (raporMin - 85) * 20);
      const pendAvg = pend.length ? Math.round(pend.reduce((s, x) => s + scores[x], 0) / pend.length) : null;
      const tN = (v) => (v - 200) / 6;
      let idx, need, margin;
      if (run.rapor) { idx = 0.6 * run.rapor + 0.4 * tN(avg) - (pend.length ? 0 : 1); need = 0.6 * raporMin + 0.4 * tN(tkaMin); }
      else { idx = tN(avg) - (pend.length ? 0 : 1.5); need = tN(tkaMin); }
      margin = +(idx - need).toFixed(2);
      const lulus = margin >= 0;
      const lab = margin >= 2 ? "Peluang tinggi" : margin >= 0 ? "Lulus tipis, tetap bersaing ketat" : margin >= -2 ? "Belum lulus, selisih tipis" : "Belum lulus";
      return { avg, raporMin, tkaMin, pend, pendAvg, idx: +idx.toFixed(2), need: +need.toFixed(2), margin, lulus, lab };
    }

    /* ================= HALAMAN PENGATURAN ================= */
    function setup() {
      const pref = Object.assign({ u: "ui", f: T.PRODI[0].f, p: T.PRODI[0].id, pil: null, rapor: "", mode: "full" }, store.get(PREF) || {});
      const run = store.get(RUN), hist = (Profile.d.tka || []).slice().reverse();
      const UN = T.UNIV.slice().sort((a, b) => a.n.localeCompare(b.n));
      app.innerHTML = `
      <section class="tka-hero"><div><small>Simulasi mandiri ala TKA</small><h1>🎯 Simulasi TKA SMA</h1><p>Latihan Tes Kemampuan Akademik berbasis komputer: 3 mapel wajib + 2 mapel pilihan, berwaktu, dengan skor 200–800, predikat, dan perkiraan kelulusan ke prodi impianmu.</p></div></section>
      ${run && !run.done ? `<div class="tka-resume"><b>⏸️ Ada ujian yang belum selesai</b><span>${esc(mapelN(run.seq[run.cur]))} · ${esc(prodi(run.p).n)}, ${esc(univ(run.u).n)}</span><div class="row-btns"><a class="btn" href="#/tka/ujian">Lanjutkan</a><button class="btn ghost" id="tka-drop">Batalkan</button></div></div>` : ""}
      <section class="tka-card"><h2>1. Kampus & program studi tujuan</h2>
        <label class="tka-f"><span>Perguruan tinggi negeri</span><input id="tu-q" type="search" placeholder="Cari PTN atau kota…"><select id="tu">${UN.map((u) => `<option value="${u.id}" ${u.id === pref.u ? "selected" : ""}>${esc(u.n)} (${esc(u.kota)})</option>`).join("")}</select></label>
        <div class="tka-2"><label class="tka-f"><span>Fakultas</span><select id="tf">${T.FAK.map((f) => `<option ${f === pref.f ? "selected" : ""}>${esc(f)}</option>`).join("")}</select></label>
        <label class="tka-f"><span>Program studi (soshum)</span><select id="tp"></select></label></div>
        <div id="tka-pend"></div>
      </section>
      <section class="tka-card"><h2>2. Dua mapel pilihan</h2><p class="muted small">Pilih tepat 2. Yang ditandai ⭐ adalah mapel pendukung prodi pilihanmu. ${esc(T.NA)}</p><div class="tka-pil" id="tpil"></div></section>
      <section class="tka-card"><h2>3. Nilai rapor & mode</h2>
        <div class="tka-2"><label class="tka-f"><span>Rata-rata nilai rapor semester 1–5 (opsional)</span><input id="tr" type="number" min="50" max="100" step="0.01" inputmode="decimal" placeholder="mis. 88,75" value="${esc(pref.rapor)}"></label>
        <div class="tka-f"><span>Mode ujian</span><div class="seg" id="tmode"><button data-m="full" class="${pref.mode === "full" ? "on" : ""}">Lengkap (sesuai ketentuan)</button><button data-m="quick" class="${pref.mode === "quick" ? "on" : ""}">Cepat (10 soal)</button></div></div></div>
        <div id="tka-jad"></div>
        <button class="btn big" id="tka-go">🚀 Mulai Simulasi</button>
      </section>
      <details class="tka-card tka-info"><summary>ℹ️ Ketentuan & cara penilaian</summary>
        <ul>
          <li><b>Mapel:</b> wajib Bahasa Indonesia, Matematika, Bahasa Inggris; ditambah 2 mapel pilihan sesuai rencana studi.</li>
          <li><b>Bentuk soal:</b> pilihan ganda, pilihan ganda kompleks (pilih lebih dari satu), dan pilihan ganda kompleks kategori (benar/salah).</li>
          <li><b>Level kognitif:</b> pemahaman, penerapan, penalaran. Soal penalaran berbobot paling besar di simulasi ini.</li>
          <li><b>Durasi mode lengkap:</b> B. Indonesia 30 soal/75 menit, Matematika 25 soal/75 menit, B. Inggris 30 soal/75 menit, tiap mapel pilihan 25 soal/60 menit. Pemberitaan 2025–2026 menyebut durasi berbeda-beda, jadi cek jadwal resmi sekolahmu.</li>
          <li><b>Skor:</b> 200–800 per mapel. Predikat <b>Istimewa ≥ 725</b> (resmi). Batas Baik ≥ 660, Memadai ≥ 500, dan Kurang &lt; 500 adalah konversi IPSeru dari batas skala lama 0–100.</li>
          <li><b>Kelulusan:</b> indeks = 60% rapor + 40% TKA (dinormalkan), dibandingkan dengan perkiraan ambang PTN dan prodi. Ini simulasi, bukan prediksi resmi. Setiap PTN menetapkan bobotnya sendiri.</li>
        </ul></details>
      ${hist.length ? `<section class="tka-card"><h2>📈 Riwayat simulasi</h2><div class="tka-hist">${hist.slice(0, 10).map((h) => `<a href="#/tka/hasil/${h.t}"><b>${esc(h.pn)}</b><small>${esc(h.un)} · ${new Date(h.t).toLocaleDateString("id-ID")}</small><span class="tka-pill ${h.lulus ? "ok" : "no"}">${h.lulus ? "LULUS" : "BELUM"}</span><em>${h.avg}</em></a>`).join("")}</div></section>` : ""}`;

      const tu = $("#tu"), tf = $("#tf"), tp = $("#tp");
      let pil = pref.pil, mode = pref.mode;
      const fillP = (keep) => { const L2 = T.PRODI.filter((p) => p.f === tf.value); tp.innerHTML = L2.map((p) => `<option value="${p.id}" ${p.id === keep ? "selected" : ""}>${esc(p.n)}</option>`).join(""); };
      const drawPend = (reset) => {
        const p = prodi(tp.value), u = univ(tu.value);
        if (reset || !pil) pil = p.pend.slice(0, 2).concat(T.PILIHAN.filter((x) => !p.pend.includes(x))).slice(0, 2);
        const rm = Math.min(98.6, u.base + p.off);
        $("#tka-pend").innerHTML = `<div class="tka-pend"><div><small>Mapel pendukung</small><b>${p.pend.map((x) => `${T.MAPEL[x].i} ${esc(mapelN(x))}`).join(" · ")}</b><em>${p.src === "k" ? "Sesuai daftar mapel pendukung Kepmendikdasmen 102/M/2025 (dikutip media)" : "Perkiraan IPSeru berdasarkan rumpun ilmu; cek daftar resmi"}</em></div><div><small>Perkiraan rapor aman</small><b>≥ ${rm.toFixed(1)}</b><em>TKA rata-rata ≥ ${Math.round(470 + (rm - 85) * 20)}</em></div></div>`;
        $("#tpil").innerHTML = T.PILIHAN.map((k) => `<button data-k="${k}" class="${pil.includes(k) ? "on" : ""}">${T.MAPEL[k].i} ${esc(T.MAPEL[k].n)}${p.pend.includes(k) ? " ⭐" : ""}</button>`).join("");
        $("#tpil").querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { const k = b.dataset.k; if (pil.includes(k)) pil = pil.filter((x) => x !== k); else { pil = pil.concat(k); if (pil.length > 2) pil.shift(); } drawPend(); }));
        drawJad();
      };
      const drawJad = () => {
        const seq = ["bi", "mat", "bing"].concat(pil);
        const rows = seq.map((k) => { const [n, m] = mode === "full" ? T.MAPEL[k].full : T.QUICK; return `<tr><td>${T.MAPEL[k].i} ${esc(mapelN(k))}${T.MAPEL[k].w ? "" : " <small>(pilihan)</small>"}</td><td>${n} soal</td><td>${m} menit</td></tr>`; });
        const tot = seq.reduce((s, k) => s + (mode === "full" ? T.MAPEL[k].full[1] : T.QUICK[1]), 0);
        $("#tka-jad").innerHTML = `<table class="tbl tka-jad"><tr><th>Mata uji</th><th>Soal</th><th>Waktu</th></tr>${rows.join("")}<tr><td colspan="2"><b>Total waktu</b></td><td><b>${Math.floor(tot / 60)} j ${tot % 60} m</b></td></tr></table>`;
      };
      $("#tu-q").oninput = (e) => { const q = U.norm(e.target.value); const L2 = UN.filter((u) => U.norm(u.n + u.kota + u.id).includes(q)); tu.innerHTML = L2.map((u) => `<option value="${u.id}">${esc(u.n)} (${esc(u.kota)})</option>`).join(""); if (L2.length) drawPend(); };
      tu.onchange = () => drawPend();
      tf.onchange = () => { fillP(); drawPend(true); };
      tp.onchange = () => drawPend(true);
      $("#tmode").querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => { mode = b.dataset.m; $("#tmode").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); drawJad(); }));
      fillP(pref.p); drawPend(!pref.pil || prodi(tp.value).id !== pref.p);
      const drop = $("#tka-drop"); if (drop) drop.onclick = async () => { if (await U.ask("Batalkan ujian yang belum selesai?", "Batalkan")) { store.del(RUN); setup(); } };
      $("#tka-go").onclick = async () => {
        if (pil.length !== 2) return toast("Pilih tepat 2 mapel pilihan.");
        if (!tu.value) return toast("Pilih PTN tujuan dulu.");
        const rv = parseFloat(String($("#tr").value).replace(",", "."));
        if ($("#tr").value && !(rv >= 50 && rv <= 100)) return toast("Nilai rapor harus 50–100.");
        if (run && !run.done && !(await U.ask("Ujian sebelumnya akan dibatalkan. Lanjut?", "Mulai baru"))) return;
        store.set(PREF, { u: tu.value, f: tf.value, p: tp.value, pil, rapor: $("#tr").value, mode });
        const seq = ["bi", "mat", "bing"].concat(pil), sec = {};
        seq.forEach((k) => { const [n, m] = mode === "full" ? T.MAPEL[k].full : T.QUICK; const items = build(k, n); sec[k] = { items, ans: items.map(() => null), ragu: items.map(() => false), i: 0, dur: m * 60 }; });
        store.set(RUN, { v: 1, t: Date.now(), u: tu.value, p: tp.value, pil, rapor: rv || null, mode, seq, cur: 0, sec, brk: true });
        nav("#/tka/ujian");
      };
    }

    /* ================= RUANG UJIAN (CBT) ================= */
    function exam() {
      const run = store.get(RUN);
      if (!run || run.done) return nav("#/tka");
      const k = run.seq[run.cur], S = run.sec[k], save = () => store.set(RUN, run);
      document.body.classList.add("tka-on");
      if (run.brk) {
        const [n, m] = [S.items.length, Math.round(S.dur / 60)];
        app.innerHTML = `<section class="tka-break"><div class="tka-step">Mata uji ${run.cur + 1} dari ${run.seq.length}</div><div class="tka-big">${T.MAPEL[k].i}</div><h1>${esc(mapelN(k))}</h1><p><b>${n} soal</b> · <b>${m} menit</b></p>
          <ul class="tka-rules"><li>Waktu berjalan terus setelah kamu menekan <b>Mulai</b>, termasuk jika halaman ditutup.</li><li>Tandai <b>Ragu-ragu</b> untuk soal yang ingin kamu periksa lagi.</li><li>Soal kompleks: pilih <b>semua</b> jawaban benar, atau tentukan <b>Benar/Salah</b> di setiap baris.</li><li>Saat waktu habis, jawaban tersimpan otomatis dan ujian lanjut ke mapel berikutnya.</li></ul>
          <div class="row-btns"><button class="btn big" id="tk-start">▶️ Mulai ${esc(mapelN(k))}</button><a class="btn ghost" href="#/tka">Keluar</a></div></section>`;
        $("#tk-start").onclick = () => { run.brk = false; S.end = Date.now() + S.dur * 1000; S.start = Date.now(); save(); exam(); };
        return;
      }
      const finishSec = (auto) => {
        S.done = true; S.used = Math.min(S.dur, Math.round((Date.now() - S.start) / 1000)); if (timer) { clearInterval(timer); timer = null; }
        if (run.cur < run.seq.length - 1) { run.cur++; run.brk = true; save(); if (auto) toast("⏰ Waktu habis! Jawabanmu tersimpan."); exam(); }
        else finishAll(run);
      };
      const draw = () => {
        const i = S.i, it = S.items[i], an = S.ans[i], nA = S.items.filter((x, j) => answered(x, S.ans[j])).length;
        let body;
        if (it.f === "pg") body = `<div class="tk-opts">${it.o.map((o, j) => `<button class="tk-o ${an === j ? "on" : ""}" data-o="${j}"><span>${L[j]}</span><p>${esc(o)}</p></button>`).join("")}</div>`;
        else if (it.f === "mcma") body = `<p class="tk-hint">☑️ Pilih lebih dari satu jawaban.</p><div class="tk-opts">${it.o.map((o, j) => `<button class="tk-o sq ${(an || []).includes(j) ? "on" : ""}" data-m="${j}"><span>${(an || []).includes(j) ? "✓" : ""}</span><p>${esc(o)}</p></button>`).join("")}</div>`;
        else body = `<p class="tk-hint">⚖️ Tentukan Benar atau Salah setiap baris.</p><table class="tk-bs"><tr><th>Pernyataan</th><th>Benar</th><th>Salah</th></tr>${it.o.map((o, j) => `<tr><td>${esc(o)}</td>${[true, false].map((v) => `<td><button data-b="${j}" data-v="${v ? 1 : 0}" class="${an && an[j] === v ? "on" : ""}" aria-label="${v ? "Benar" : "Salah"}">${v ? "B" : "S"}</button></td>`).join("")}</tr>`).join("")}</table>`;
        app.innerHTML = `
        <div class="tk-top"><div><b>${T.MAPEL[k].i} ${esc(mapelN(k))}</b><small>Mapel ${run.cur + 1}/${run.seq.length} · terjawab ${nA}/${S.items.length}</small></div><div class="tk-time" id="tk-time">--:--</div><button class="btn sm ghost" id="tk-grid">🔢 Soal</button></div>
        <div class="tk-nums" id="tk-nums">${S.items.map((x, j) => `<button data-g="${j}" class="${j === i ? "cur " : ""}${S.ragu[j] ? "ragu" : answered(x, S.ans[j]) ? "done" : ""}">${j + 1}</button>`).join("")}</div>
        <section class="tk-q">
          <div class="tk-meta"><b>Soal ${i + 1}</b><span>${esc(T.FORM[it.f])}</span><span class="lv${it.lv}">${esc(T.LV[it.lv])}</span></div>
          ${it.s ? `<div class="tk-stim">${esc(it.s).replace(/\n/g, "<br>")}${it.src ? `<small>${esc(it.src)}</small>` : ""}</div>` : ""}
          <div class="tk-text">${esc(it.q)}</div>${body}
        </section>
        <div class="tk-bar"><button class="btn ghost" id="tk-prev" ${i ? "" : "disabled"}>‹ Sebelumnya</button><button class="btn ragu ${S.ragu[i] ? "on" : ""}" id="tk-ragu">${S.ragu[i] ? "🟨 Ragu-ragu" : "⬜ Ragu-ragu"}</button>${i < S.items.length - 1 ? `<button class="btn" id="tk-next">Berikutnya ›</button>` : `<button class="btn fin" id="tk-fin">Selesai mapel ✓</button>`}</div>`;
        const set = (v) => { S.ans[i] = v; save(); draw(); };
        app.querySelectorAll("[data-o]").forEach((b) => (b.onclick = () => set(+b.dataset.o === an ? null : +b.dataset.o)));
        app.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => { const j = +b.dataset.m, cur = (an || []).slice(), p = cur.indexOf(j); if (p >= 0) cur.splice(p, 1); else cur.push(j); set(cur.sort((x, y) => x - y)); }));
        app.querySelectorAll("[data-b]").forEach((b) => (b.onclick = () => { const cur = (an || it.o.map(() => null)).slice(); const j = +b.dataset.b, v = b.dataset.v === "1"; cur[j] = cur[j] === v ? null : v; set(cur); }));
        app.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => { S.i = +b.dataset.g; save(); draw(); }));
        $("#tk-grid").onclick = () => $("#tk-nums").classList.toggle("open");
        $("#tk-prev").onclick = () => { if (S.i) { S.i--; save(); draw(); } };
        $("#tk-ragu").onclick = () => { S.ragu[i] = !S.ragu[i]; save(); draw(); };
        const nx = $("#tk-next"); if (nx) nx.onclick = () => { S.i++; save(); draw(); };
        const fn = $("#tk-fin"); if (fn) fn.onclick = async () => {
          const kosong = S.items.filter((x, j) => !answered(x, S.ans[j])).length, rg = S.ragu.filter(Boolean).length;
          if (await U.ask(`${kosong ? `${kosong} soal belum dijawab. ` : ""}${rg ? `${rg} soal masih ragu-ragu. ` : ""}Selesaikan ${mapelN(k)}? Kamu tidak bisa kembali ke mapel ini.`, "Selesai")) finishSec(false);
        };
        tick();
        const q = $(".tk-q"); if (q && q.scrollIntoView && window.scrollY > 200) q.scrollIntoView({ block: "start" });
      };
      const tick = () => { const left = (S.end - Date.now()) / 1000, el = $("#tk-time"); if (el) { el.textContent = "⏱️ " + fmtT(left); el.classList.toggle("low", left < 300); } if (left <= 0) finishSec(true); };
      if (Date.now() >= S.end) return finishSec(true);
      draw();
      if (timer) clearInterval(timer);
      timer = setInterval(() => { if (location.hash !== "#/tka/ujian") { clearInterval(timer); timer = null; return; } tick(); }, 1000);
    }

    function finishAll(run) {
      document.body.classList.remove("tka-on");
      const scores = {}, det = {};
      run.seq.forEach((k) => { const r = scoreSec(run.sec[k]); scores[k] = r.sc; det[k] = r; });
      const v = verdict(run, scores), u = univ(run.u), p = prodi(run.p);
      run.done = true; run.scores = scores; run.det = det; run.v = v; run.fin = Date.now();
      store.set(LAST, run); store.del(RUN);
      const H = (Profile.d.tka = Profile.d.tka || []);
      const bab = {}; run.seq.forEach((k) => { const S = run.sec[k]; S.items.forEach((it, i) => { if (!it.bab) return; const r = grade(it, S.ans[i]); const b = (bab[it.bab] = bab[it.bab] || [0, 0, k]); b[0] += r.g; b[1] += r.w; }); });
      H.push({ t: run.fin, un: u.n, pn: p.n, s: scores, avg: v.avg, lulus: v.lulus, bab: Object.fromEntries(Object.entries(bab).map(([id, b]) => [id, [Math.round((100 * b[0]) / (b[1] || 1)), b[2]]])) });
      while (H.length > 12) { const o = H.shift(); store.del("ipseru-tka-r" + o.t); }
      try { store.set("ipseru-tka-r" + run.fin, run); } catch (e) { /* penyimpanan penuh: riwayat detail dilewati */ }
      Profile.addXP(Math.round(v.avg / 8), "Simulasi TKA"); Profile.save();
      if (v.lulus) confetti();
      nav("#/tka/hasil");
    }

    /* ================= HASIL & INTERPRETASI ================= */
    function result(hi) {
      document.body.classList.remove("tka-on");
      const run = hi != null ? store.get("ipseru-tka-r" + hi) : store.get(LAST);
      if (!run || !run.done) { app.innerHTML = `<section class="tka-card"><p>Hasil simulasi tidak ditemukan.</p><a class="btn" href="#/tka">Ke Simulasi TKA</a></section>`; return; }
      const u = univ(run.u), p = prodi(run.p), v = run.v, sc = run.scores;
      const pa = pred(v.avg);
      /* agregasi bab, level, bentuk */
      const bab = {}, lv = { 1: [0, 0], 2: [0, 0], 3: [0, 0] }, fm = { pg: [0, 0], mcma: [0, 0], bs: [0, 0] };
      run.seq.forEach((k) => { const S = run.sec[k]; S.items.forEach((it, i) => { const r = grade(it, S.ans[i]); const b = (bab[it.bab] = bab[it.bab] || { g: 0, w: 0, n: 0, k }); b.g += r.g; b.w += r.w; b.n++; lv[it.lv][0] += r.g; lv[it.lv][1] += r.w; fm[it.f][0] += r.g; fm[it.f][1] += r.w; }); });
      const BL = Object.entries(bab).map(([id, b]) => ({ id, ch: U.ch(id), pct: Math.round((100 * b.g) / b.w), n: b.n, k: b.k })).filter((x) => x.ch).sort((a, b) => b.pct - a.pct);
      const good = BL.filter((x) => x.pct >= 80), mid = BL.filter((x) => x.pct >= 60 && x.pct < 80), weak = BL.filter((x) => x.pct < 60).reverse();
      const pc = (a) => (a[1] ? Math.round((100 * a[0]) / a[1]) : null);
      const bar = (pct, col) => `<span class="tk-barx"><i style="width:${Math.max(2, pct)}%;background:${col || "var(--pri)"}"></i></span>`;
      const babRow = (x, tag) => `<a class="tk-bab" href="#/bab/${x.ch.id}"><span>${x.ch.icon}</span><b>${esc(x.ch.title)}</b><small>${esc(mapelN(x.k))} · ${x.n} soal</small>${bar(x.pct, x.pct >= 80 ? "var(--ok)" : x.pct >= 60 ? "var(--acc)" : "var(--bad)")}<em>${x.pct}%</em>${tag ? `<a class="btn sm ghost" href="#/bank/${x.ch.id}">Latihan</a>` : ""}</a>`;
      const lvTxt = [1, 2, 3].map((l) => ({ l, p: pc(lv[l]) })).filter((x) => x.p != null);
      const lowLv = lvTxt.slice().sort((a, b) => a.p - b.p)[0];
      const tips = [];
      if (weak.length) tips.push(`Prioritaskan ${weak.slice(0, 3).map((x) => `<b>${esc(x.ch.title)}</b>`).join(", ")}: buka materinya, lalu kerjakan Bank Soal bab tersebut sampai di atas 80%.`);
      if (lowLv && lowLv.p < 70) tips.push(`Skor level <b>${T.LV[lowLv.l]}</b> paling rendah (${lowLv.p}%). ${lowLv.l === 3 ? "Perbanyak latihan HOTS dan soal berstimulus: baca teks, cari bukti, baru pilih jawaban." : lowLv.l === 2 ? "Latih penerapan konsep pada kasus nyata lewat game khas tiap bab." : "Perkuat konsep dasar lewat kartu materi dan game hafalan istilah."}`);
      if (pc(fm.mcma) != null && pc(fm.mcma) < 60) tips.push("Soal <b>pilih semua yang benar</b> masih lemah. Periksa setiap pilihan satu per satu karena jawaban salah mengurangi nilai.");
      if (pc(fm.bs) != null && pc(fm.bs) < 60) tips.push("Soal <b>benar/salah</b> perlu ketelitian. Cocokkan setiap baris dengan teks atau konsep, jangan menebak pola.");
      run.seq.forEach((k) => { const S = run.sec[k]; if (S.used && S.used >= S.dur - 5 && S.ans.some((a, i) => !answered(S.items[i], a))) tips.push(`Waktu ${esc(mapelN(k))} habis sebelum semua soal terjawab. Latih kecepatan dengan mode Cepat.`); });
      if (!v.pend.length) tips.push(`Mapel pilihanmu belum sesuai mapel pendukung ${esc(p.n)} (${p.pend.map(mapelN).join(" / ")}). Pertimbangkan menggantinya.`);
      if (!tips.length) tips.push("Hasilmu sudah merata. Pertahankan dengan simulasi lengkap secara berkala dan tantang diri dengan HOTS.");
      const gap = run.rapor ? Math.max(0, Math.ceil(((v.need - 0.6 * run.rapor + (v.pend.length ? 0 : 1)) / 0.4) * 6 + 200)) : v.tkaMin;

      app.innerHTML = `
      <section class="tk-verd ${v.lulus ? "ok" : "no"}"><small>Hasil simulasi · ${new Date(run.fin).toLocaleString("id-ID")}</small><h1>${v.lulus ? "🎉 LULUS" : "📌 BELUM LULUS"}</h1><p><b>${esc(p.n)}</b> · ${esc(u.n)}</p><div class="tk-lab">${esc(v.lab)}</div>
        <div class="tk-kpi"><div><small>Rata-rata TKA</small><b>${v.avg}</b><em style="color:${pa[2]}">${pa[1]}</em></div><div><small>Rapor</small><b>${run.rapor ? run.rapor : "–"}</b><em>perkiraan aman ≥ ${v.raporMin.toFixed(1)}</em></div><div><small>Indeks kamu</small><b>${v.idx}</b><em>ambang ${v.need}</em></div></div>
        ${!v.lulus ? `<p class="small">Untuk lolos dengan rapor yang sama, perkiraan rata-rata TKA yang dibutuhkan sekitar <b>${Math.min(800, gap)}</b>.</p>` : ""}
      </section>
      <section class="tka-card"><h2>📊 Skor per mata uji</h2><table class="tbl tk-sc"><tr><th>Mata uji</th><th>Skor</th><th>Predikat</th><th>Benar penuh</th><th>Waktu</th></tr>${run.seq.map((k) => { const d = run.det[k], pr = pred(sc[k]), S = run.sec[k]; return `<tr><td>${T.MAPEL[k].i} ${esc(mapelN(k))}${v.pend.includes(k) ? " ⭐" : ""}</td><td><b>${sc[k]}</b>${bar(((sc[k] - 200) / 600) * 100, pr[2])}</td><td><span class="tka-pill" style="--pc:${pr[2]}">${pr[1]}</span></td><td>${d.full}/${d.n}</td><td>${fmtT(S.used || S.dur)} / ${Math.round(S.dur / 60)} m</td></tr>`; }).join("")}</table>
        <p class="muted small">Predikat: Istimewa ≥ 725 (ketentuan resmi) · Baik ≥ 660 · Memadai ≥ 500 · Kurang &lt; 500 (konversi IPSeru). ⭐ = mapel pendukung prodi.</p></section>
      <section class="tka-card"><h2>🧭 Interpretasi penguasaan bab</h2>
        ${good.length ? `<h3 class="tk-h ok">✅ Sudah bagus (≥ 80%)</h3>${good.map((x) => babRow(x)).join("")}` : ""}
        ${mid.length ? `<h3 class="tk-h mid">🟡 Cukup, perlu dimantapkan (60–79%)</h3>${mid.map((x) => babRow(x, 1)).join("")}` : ""}
        ${weak.length ? `<h3 class="tk-h bad">🔴 Harus ditingkatkan (&lt; 60%)</h3>${weak.map((x) => babRow(x, 1)).join("")}` : ""}
      </section>
      <section class="tka-card"><h2>🧠 Level kognitif & bentuk soal</h2><div class="tk-grid2">
        <div>${lvTxt.map((x) => `<div class="tk-lv"><b>${T.LV[x.l]}</b>${bar(x.p, x.p >= 80 ? "var(--ok)" : x.p >= 60 ? "var(--acc)" : "var(--bad)")}<em>${x.p}%</em></div>`).join("")}</div>
        <div>${Object.entries(fm).filter(([, a]) => a[1]).map(([f, a]) => `<div class="tk-lv"><b>${esc(T.FORM[f])}</b>${bar(pc(a), "var(--teal)")}<em>${pc(a)}%</em></div>`).join("")}</div></div></section>
      <section class="tka-card"><h2>💡 Saran belajar</h2><ul class="tk-tips">${tips.map((t) => `<li>${t}</li>`).join("")}</ul></section>
      <section class="tka-card"><h2>📝 Pembahasan</h2>${run.seq.map((k) => { const S = run.sec[k]; return `<details class="tk-rev"><summary>${T.MAPEL[k].i} ${esc(mapelN(k))}: ${run.det[k].full}/${run.det[k].n} benar penuh</summary>${S.items.map((it, i) => { const an = S.ans[i], r = grade(it, an); const ua = it.f === "pg" ? (an == null ? "–" : L[an]) : it.f === "mcma" ? ((an || []).map((x) => L[x]).join(", ") || "–") : (an || []).map((x) => (x === true ? "B" : x === false ? "S" : "–")).join(" "); const ka = it.f === "pg" ? L[it.a] : it.f === "mcma" ? it.a.map((x) => L[x]).join(", ") : it.a.map((x) => (x ? "B" : "S")).join(" "); return `<div class="tk-ri ${r.full ? "ok" : r.f > 0 ? "half" : "no"}"><b>${i + 1}.</b> ${it.s ? `<em class="tk-rs">${esc(it.s.slice(0, 140))}${it.s.length > 140 ? "…" : ""}</em>` : ""}${esc(it.q)}<ol type="A">${it.o.map((o) => `<li>${esc(o)}</li>`).join("")}</ol><small>Jawabanmu: <b>${ua}</b> · Kunci: <b>${ka}</b> · ${esc(T.LV[it.lv])}${it.e ? ` · ${esc(it.e)}` : ""}</small></div>`; }).join("")}</details>`; }).join("")}</section>
      <section class="tka-card tka-note"><p><b>Catatan:</b> Kelulusan di sini adalah <b>simulasi</b> yang memakai perkiraan ambang rapor dan TKA, dihitung dari data keketatan tahun-tahun sebelumnya dan pemberitaan media. Seleksi SNBP sesungguhnya bergantung pada kuota, jumlah pendaftar, bobot tiap PTN, prestasi, dan portofolio.</p>
        <div class="row-btns"><a class="btn" href="#/tka">🔁 Simulasi lagi</a><a class="btn ghost" href="#/">🏠 Beranda</a></div></section>`;
    }

    route(/^\/tka$/, setup);
    route(/^\/tka\/ujian$/, exam);
    route(/^\/tka\/hasil$/, () => result());
    route(/^\/tka\/hasil\/(\d+)$/, (i) => result(+i));
    window.addEventListener("hashchange", () => { if (location.hash !== "#/tka/ujian") document.body.classList.remove("tka-on"); });
    TKA._t = { build, grade, scoreSec, verdict };
  });
})();
