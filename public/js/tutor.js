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
        (c.cards || []).forEach((k) => docs.push({ ...base, kind: "materi", title: k.t, text: k.b }));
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
    function offline(q) {
      const t = q.trim(), low = norm(t), ch = curCh();
      if (pend && /^[a-e]\.?$/i.test(t)) {
        const k = "abcde".indexOf(t[0].toLowerCase()), p = pend; pend = null;
        return { html: (k === p.a ? "✅ <b>Benar!</b> " : `❌ Belum tepat. Jawaban: <b>${"ABCDE"[p.a]}. ${esc(p.o[p.a])}</b>. `) + (p.e ? esc(p.e) : "") + `<br><small>Ketik <b>soal lagi</b> untuk latihan berikutnya.</small>` };
      }
      if (/^(halo|hai|hi|hello|hey|selamat (pagi|siang|sore|malam)|assalam)\b/.test(low) && low.length < 40) return { html: "Halo! 👋 Aku <b>Kak Seru</b>. Tanyakan istilah atau konsep (mis. <i>apa itu inflasi?</i>), minta <i>soal latihan</i>, atau hitung <i>12*7+5</i>." };
      if (/(terima kasih|makasih|thanks)/.test(low)) return { html: "Sama-sama! Semangat belajarnya 💪" };
      if (/\b(soal|latihan|kuis|tes|uji)\b/.test(low) && t.length < 60) return { html: practice(ch) };
      const c = calc(t); if (c) return { html: c };
      const hits = search(t, ch, 8);
      if (!hits.length || hits[0].score < 0.6) return { html: "Hmm, Kak Seru belum menemukan jawabannya di materi IPSeru. Coba pakai kata kunci lain (mis. nama istilah), buka bab terkait, atau aktifkan <b>Mode AI</b> bila tersedia.", hits: [] };
      const top = hits[0], defn = hits.find((h) => h.kind === "istilah" && h.score > top.score * 0.5);
      const mat = hits.filter((h) => h.kind === "materi").slice(0, 2);
      const parts = [];
      if (defn) parts.push(`📖 <b>${esc(defn.title)}</b>: ${esc(defn.text)}`);
      mat.forEach((m) => parts.push(`📚 <b>${esc(m.title)}</b> <small>(${esc(m.sub)} · ${esc(m.chT)})</small><br>${esc(m.text)}`));
      if (!parts.length) parts.push(`💡 ${esc(top.title)}<br>${esc(top.text)}`);
      const chs = [...new Map(hits.slice(0, 5).map((h) => [h.ch, h])).values()].slice(0, 3);
      return { html: parts.join("<br><br>") + `<div class="tu-src">Buka: ${chs.map((h) => `<a href="#/bab/${h.ch}">${h.icon} ${esc(h.chT)}</a>`).join(" ")}</div>`, hits };
    }

    /* ---------------- Mode AI lewat proxy ---------------- */
    let aiOK = null;
    async function aiStatus() {
      if (!PX() || !navigator.onLine) return (aiOK = false);
      if (aiOK !== null) return aiOK;
      try { const r = await fetch(PX() + "/status"); const j = await r.json(); aiOK = !!j.chat; } catch { aiOK = false; }
      return aiOK;
    }
    async function ai(msgs, q) {
      const ctx = search(q, curCh(), 6).map((h) => `[${h.sub} · ${h.chT} · ${h.kind}] ${h.title}: ${h.text}`).join("\n");
      const r = await fetch(PX() + "/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: msgs.slice(-12).map((m) => ({ role: m.r === "u" ? "user" : "assistant", content: m.raw || m.t })), context: ctx }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "gagal");
      return j.text;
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
      pan.innerHTML = `<header><b>🤖 Kak Seru</b><small>${useAI ? "Mode AI (Claude) + materi IPSeru" : "Tutor bawaan · offline"}</small>
        <div class="tu-hd"><button data-tu="mode" title="Ganti mode">${useAI ? "✨ AI" : "📚 Offline"}</button><button data-tu="clr" title="Hapus percakapan">🗑️</button><button data-tu="x" title="Tutup">✕</button></div></header>
        ${c ? `<div class="tu-ctx">Sedang di bab <b>${c.icon} ${esc(c.title)}</b>: pertanyaan akan diutamakan dari bab ini.</div>` : ""}
        <div class="tu-log" id="tu-log">${hist.length ? hist.map((m) => `<div class="tu-m ${m.r}">${m.r === "u" ? esc(m.t) : m.t}</div>`).join("") : `<div class="tu-m b">Halo! Aku <b>Kak Seru</b> 👋 Tanyakan apa saja tentang materi: <i>"apa itu stratifikasi sosial?"</i>, <i>"bedanya inflasi dan deflasi"</i>, <i>"rumus barisan aritmetika"</i>, atau ketik <i>"soal"</i> untuk latihan.${ok ? "" : "<br><small>Mode AI belum tersedia; Kak Seru menjawab dari materi IPSeru.</small>"}</div>`}</div>
        <div class="tu-chips">${(c ? [`Ringkas bab ${c.title}`, "Soal latihan", "Istilah penting bab ini"] : ["Apa itu inflasi?", "Soal latihan", "Contoh teks eksplanasi"]).map((x) => `<button data-q="${esc(x)}">${esc(x)}</button>`).join("")}</div>
        <form class="tu-in"><textarea rows="1" maxlength="800" placeholder="Ketik pertanyaan…"></textarea><button class="btn" type="submit">➤</button></form>
        <a class="tu-sar" href="#/saran">📮 Kirim saran / laporkan bug</a>`;
      const log = pan.querySelector("#tu-log"); log.scrollTop = log.scrollHeight;
      pan.querySelector('[data-tu="x"]').onclick = () => toggle(false);
      pan.querySelector('[data-tu="clr"]').onclick = () => { hist = []; pend = null; store.set(HIST, hist); render(); };
      pan.querySelector('[data-tu="mode"]').onclick = () => { if (!ok) return toast("Mode AI aktif setelah admin memasang proxy IPSeru (lihat panduan)."); mode = mode === "offline" ? "auto" : "offline"; store.set("ipseru-tutor-mode", mode); render(); };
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
        try { const txt = await ai(hist.filter((m) => m.r === "u" || m.raw), qq); out = { t: md(txt), raw: txt }; }
        catch (e) { const o = offline(qq); out = { t: o.html + `<br><small>(Mode AI sedang tidak bisa dihubungi${e.message === "busy" ? ": terlalu banyak pertanyaan, coba lagi nanti" : ""}; jawaban dari materi IPSeru.)</small>` }; }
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
