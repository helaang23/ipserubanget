/* =========================================================
   IPSeru! — 📅 Jurnal Belajar
   - Catatan aktivitas harian otomatis (XP, jumlah aktivitas, menit belajar)
   - Streak, target harian, kalender bulanan (heatmap) + grafik 7/30 hari
   - Jadwal belajar / ujian / tugas (tampil di kalender & beranda)
   - Input nilai sekolah (formatif, sumatif, PTS, PAS, rapor, tryout)
   - Analisis gabungan: nilai sekolah + kuis IPSeru + Simulasi TKA
     → mapel & bab yang perlu ditingkatkan, tren, dan rencana belajar
   Semua data tersimpan di perangkat (localStorage) dan ikut sinkron
   bila akun Google tersambung (lihat akun.js).
   ========================================================= */
(function () {
  const W = (window.APP_EXT = window.APP_EXT || []);
  const K = { log: "ipseru-log", jad: "ipseru-jadwal", nil: "ipseru-nilai", tgt: "ipseru-target" };
  window.IPSERU_SYNC_KEYS = (window.IPSERU_SYNC_KEYS || []).concat(Object.values(K));

  W.push(function (A) {
    const { Profile, store, route, toast, confetti, sheet, el: app } = A;
    const $ = (s, r = document) => r.querySelector(s);
    const esc = (s) => U.esc(s);
    const pad = (n) => String(n).padStart(2, "0");
    const ds = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const today = () => ds(new Date());
    const addDays = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return ds(d); };
    const HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
    const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const fmtD = (s) => { const d = new Date(s + "T12:00:00"); return `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`; };
    const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const subjects = () => CONTENT.subjects.filter((s) => s.id !== "materiku");
    const sbj = (id) => CONTENT.subjects.find((s) => s.id === id) || { id, name: id || "Lainnya", icon: "📘", color: "#6d28d9" };
    const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);
    const r0 = (x) => (x == null ? "–" : Math.round(x));

    /* ---------------- Data ---------------- */
    const D = {
      log: () => store.get(K.log) || {},
      jad: () => store.get(K.jad) || [],
      nil: () => store.get(K.nil) || [],
      tgt: () => Object.assign({ xp: 60, min: 30 }, store.get(K.tgt) || {}),
    };
    function bump(fn) {
      const L = D.log(), t = today(), e = (L[t] = L[t] || { xp: 0, n: 0, min: 0 });
      fn(e);
      const keys = Object.keys(L).sort(); while (keys.length > 420) delete L[keys.shift()];
      store.set(K.log, L);
      window.dispatchEvent(new CustomEvent("ipseru:data-changed", { detail: K.log }));
      return e;
    }
    /* Setiap XP yang didapat dicatat ke hari ini. */
    const origXP = Profile.addXP.bind(Profile);
    Profile.addXP = function (n, why) {
      origXP(n, why);
      if (!n) return;
      const before = streak().cur;
      const e = bump((e) => { e.xp += n; e.n++; });
      const tg = D.tgt();
      if (e.xp >= tg.xp && e.xp - n < tg.xp) setTimeout(() => { toast(`🎯 Target harian ${tg.xp} XP tercapai!`); confetti(); }, 900);
      const after = streak().cur;
      if (after > before && after > 1) setTimeout(() => toast(`🔥 Streak ${after} hari! Pertahankan ya`), 1800);
    };
    /* Menit belajar: dihitung tiap menit saat aplikasi terlihat & dipakai (ada interaksi ≤2 menit terakhir). */
    let lastAct = Date.now();
    ["pointerdown", "keydown", "touchstart", "scroll"].forEach((ev) => window.addEventListener(ev, () => (lastAct = Date.now()), { passive: true }));
    setInterval(() => { if (document.visibilityState === "visible" && Date.now() - lastAct < 120e3) bump((e) => e.min++); }, 60e3);

    const active = (e) => !!e && (e.xp > 0 || e.min >= 5);
    function streak() {
      const L = D.log(); let cur = 0, d = today();
      if (!active(L[d])) d = addDays(d, -1);
      while (active(L[d])) { cur++; d = addDays(d, -1); }
      let best = 0, run = 0, prev = null;
      Object.keys(L).sort().forEach((k) => { if (!active(L[k])) return; run = prev && addDays(prev, 1) === k ? run + 1 : 1; prev = k; best = Math.max(best, run); });
      return { cur, best: Math.max(best, cur), days: Object.keys(L).filter((k) => active(L[k])).length };
    }

    /* ---------------- Grafik SVG ringan ---------------- */
    function bars(items, { h = 110, color = "var(--pri)", target = null, unit = "" } = {}) {
      const VW = 300, max = Math.max(1, target || 0, ...items.map((i) => i.v)), w = VW / items.length, many = items.length > 10;
      const ty = target ? h - (target / max) * (h - 14) : null;
      return `<svg class="jr-chart" viewBox="0 0 ${VW} ${h + 16}" role="img">
        ${items.map((it, i) => { const bh = (it.v / max) * (h - 14); return `<g><title>${esc(it.l)}: ${it.v}${unit}</title><rect x="${i * w + w * 0.18}" y="${h - bh}" width="${w * 0.64}" height="${Math.max(bh, 1)}" rx="${many ? 1.5 : 4}" fill="${it.c || color}" opacity="${it.dim ? 0.35 : 1}"/>${!many && it.v ? `<text x="${i * w + w / 2}" y="${h - bh - 3}" font-size="9" text-anchor="middle" fill="#6a6781">${it.v}</text>` : ""}</g>`; }).join("")}
        ${ty != null ? `<line x1="0" x2="${VW}" y1="${ty}" y2="${ty}" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="5 4"/>` : ""}
        ${items.map((it, i) => (!many || i % 5 === 4 || i === items.length - 1) ? `<text x="${i * w + w / 2}" y="${h + 12}" font-size="${many ? 8.5 : 10}" text-anchor="middle" fill="#6a6781">${esc(it.s)}</text>` : "").join("")}
      </svg>`;
    }
    function lines(series, { h = 150, min = 0, max = 100 } = {}) {
      const VW = 300, n = Math.max(2, ...series.map((s) => s.pts.length));
      const X = (i) => 26 + (i * (VW - 34)) / (n - 1), Y = (v) => h - 10 - ((v - min) / (max - min || 1)) * (h - 22);
      const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => { const v = min + f * (max - min); return `<line x1="26" x2="${VW - 6}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e8e4f0" stroke-width="1"/><text x="20" y="${Y(v) + 3}" font-size="9" text-anchor="end" fill="#6a6781">${Math.round(v)}</text>`; }).join("");
      return `<svg class="jr-chart" viewBox="0 0 ${VW} ${h}" role="img">${grid}
        ${series.map((s) => s.pts.length ? `<polyline fill="none" stroke="${s.c}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" points="${s.pts.map((p, i) => `${X(i)},${Y(p.v)}`).join(" ")}"/>${s.pts.map((p, i) => `<circle cx="${X(i)}" cy="${Y(p.v)}" r="3.2" fill="#fff" stroke="${s.c}" stroke-width="2"><title>${esc(s.n)} · ${esc(p.l)}: ${p.v}</title></circle>`).join("")}` : "").join("")}</svg>`;
    }
    const legend = (series) => `<div class="jr-leg">${series.map((s) => `<span><i style="background:${s.c}"></i>${esc(s.n)}</span>`).join("")}</div>`;

    /* ---------------- Analisis gabungan ---------------- */
    const TKAMAP = { bi: "bindo", bindotl: "bindo", mat: "matematika", mattl: "matematika", bing: "bing", bingtl: "bing", eko: "ekonomi", sos: "sosiologi", geo: "geografi", sej: "sejarah", pkn: "pkn" };
    function analyze() {
      const N = D.nil(), tka = Profile.d.tka || [], last = tka[tka.length - 1];
      const rows = subjects().map((s) => {
        const ns = N.filter((n) => n.s === s.id).sort((a, b) => (a.d < b.d ? -1 : 1));
        const sek = avg(ns.map((n) => +n.v));
        const half = Math.floor(ns.length / 2);
        const tren = ns.length >= 4 ? avg(ns.slice(half).map((n) => +n.v)) - avg(ns.slice(0, half).map((n) => +n.v)) : null;
        const chs = CONTENT.chapters.filter((c) => c.subject === s.id);
        const qz = chs.map((c) => (Profile.d.ch[c.id] || {}).quiz || 0).filter((x) => x > 0);
        const app = avg(qz);
        let tk = null;
        if (last) { const ks = Object.keys(last.s).filter((k) => TKAMAP[k] === s.id); if (ks.length) tk = avg(ks.map((k) => (last.s[k] - 200) / 6)); }
        const parts = [[sek, 0.45], [app, 0.25], [tk, 0.3]].filter((p) => p[0] != null);
        const skor = parts.length ? parts.reduce((t, p) => t + p[0] * p[1], 0) / parts.reduce((t, p) => t + p[1], 0) : null;
        const kkm = avg(ns.map((n) => +n.kkm || 75)) || 75;
        return { s, n: ns.length, sek, tren, app, qn: qz.length, tot: chs.length, tk, skor, kkm };
      });
      /* Bab lemah: kuis IPSeru <70, TKA per bab <60 (percobaan terakhir yang memuatnya), nilai sekolah per bab < KKM. */
      const weak = {};
      const add = (id, v, why) => { const c = U.ch(id); if (!c || c.subject === "materiku") return; const w = (weak[id] = weak[id] || { c, v: [], why: [] }); w.v.push(v); w.why.push(why); };
      Object.entries(Profile.d.ch || {}).forEach(([id, c]) => { if (c.quiz > 0 && c.quiz < 70) add(id, c.quiz, `Kuis ${c.quiz}%`); });
      const seen = {};
      tka.slice().reverse().forEach((r) => Object.entries(r.bab || {}).forEach(([id, [p]]) => { if (seen[id]) return; seen[id] = 1; if (p < 60) add(id, p, `TKA ${p}%`); }));
      N.forEach((n) => { if (n.bab && +n.v < (+n.kkm || 75)) add(n.bab, +n.v, `${n.j} ${n.v}`); });
      const weakList = Object.values(weak).map((w) => ({ ...w, m: Math.min(...w.v) })).sort((a, b) => a.m - b.m);
      /* Bab yang belum pernah dikuis tapi mapelnya lemah → saran mulai. */
      return { rows, weakList, tka };
    }

    /* ---------------- Halaman ---------------- */
    const TABS = [["ringkas", "📊 Ringkasan"], ["kalender", "🗓️ Kalender"], ["jadwal", "⏰ Jadwal"], ["nilai", "📝 Nilai"], ["analisis", "🔍 Analisis"]];
    route(/^\/jurnal\/?(\w*)\/?([\d-]*)$/, (tab, arg) => page(tab || "ringkas", arg));
    function page(tab, arg) {
      app.innerHTML = `<div class="crumb"><a href="#/">‹ Beranda</a></div>
        <section class="jr-hero"><div><h1>📅 Jurnal Belajar</h1><p>Streak, kalender, jadwal, nilai sekolah, dan analisis kemajuanmu dalam satu tempat.</p></div>${heroStats()}</section>
        <nav class="jr-tabs" role="tablist">${TABS.map(([k, l]) => `<a role="tab" href="#/jurnal/${k}" class="${k === tab ? "on" : ""}">${l}</a>`).join("")}</nav>
        <div id="jr-body"></div>`;
      const body = $("#jr-body");
      ({ ringkas, kalender, jadwal, nilai, analisis }[tab] || ringkas)(body, arg);
    }
    function heroStats() {
      const st = streak(), e = D.log()[today()] || { xp: 0, min: 0 }, tg = D.tgt();
      const pct = Math.min(100, Math.round((100 * e.xp) / tg.xp));
      return `<div class="jr-stats">
        <div class="jr-st fire"><b>🔥 ${st.cur}</b><small>hari streak</small></div>
        <div class="jr-st"><b>🏅 ${st.best}</b><small>streak terbaik</small></div>
        <div class="jr-st"><b>${e.xp}<span>/${tg.xp}</span></b><small>XP hari ini</small><i class="jr-pb"><i style="width:${pct}%"></i></i></div>
        <div class="jr-st"><b>${e.min}<span>/${tg.min}</span></b><small>menit belajar</small></div></div>`;
    }

    function ringkas(b) {
      const L = D.log(), tg = D.tgt();
      const d7 = [...Array(7)].map((_, i) => addDays(today(), i - 6)), d30 = [...Array(30)].map((_, i) => addDays(today(), i - 29));
      const up = D.jad().filter((j) => !j.done && j.d >= today()).sort((a, b) => (a.d + a.t < b.d + b.t ? -1 : 1)).slice(0, 4);
      const tot30 = d30.reduce((s, d) => s + ((L[d] || {}).xp || 0), 0), min30 = d30.reduce((s, d) => s + ((L[d] || {}).min || 0), 0), act30 = d30.filter((d) => active(L[d])).length;
      const an = analyze(), w = an.weakList.slice(0, 3);
      b.innerHTML = `
        <div class="jr-grid">
          <section class="jr-card"><h3>XP 7 hari terakhir</h3>${bars(d7.map((d) => ({ v: (L[d] || {}).xp || 0, s: HARI[new Date(d + "T12:00").getDay()], l: fmtD(d), dim: d !== today() && !active(L[d]) })), { target: tg.xp, unit: " XP" })}<p class="jr-note">Garis kuning = target harian (${tg.xp} XP).</p></section>
          <section class="jr-card"><h3>Menit belajar 30 hari</h3>${bars(d30.map((d) => ({ v: (L[d] || {}).min || 0, s: String(+d.slice(8)), l: fmtD(d), c: "var(--teal)" })), { target: tg.min, unit: " menit" })}
            <div class="jr-kpi"><span><b>${tot30}</b> XP</span><span><b>${min30}</b> menit</span><span><b>${act30}</b>/30 hari aktif</span></div></section>
          <section class="jr-card"><h3>⏰ Jadwal terdekat</h3>${up.length ? `<ul class="jr-list">${up.map(jadItem).join("")}</ul>` : `<p class="jr-empty">Belum ada jadwal. <a href="#/jurnal/jadwal">Susun jadwal →</a></p>`}</section>
          <section class="jr-card"><h3>🎯 Perlu ditingkatkan</h3>${w.length ? `<ul class="jr-list">${w.map((x) => `<li><a href="#/bab/${x.c.id}">${x.c.icon} ${esc(x.c.title)}</a><small>${esc(x.why.join(" · "))}</small></li>`).join("")}</ul><a class="btn sm ghost" href="#/jurnal/analisis">Lihat analisis lengkap</a>` : `<p class="jr-empty">Belum cukup data. Kerjakan kuis bab, Simulasi TKA, atau masukkan nilai sekolahmu.</p>`}</section>
          <section class="jr-card"><h3>⚙️ Target harian</h3><form class="jr-form" id="tgf"><label>XP per hari<input type="number" name="xp" min="10" max="2000" value="${tg.xp}"></label><label>Menit per hari<input type="number" name="min" min="5" max="600" value="${tg.min}"></label><button class="btn sm">Simpan target</button></form>
            <p class="jr-note">Streak bertambah bila hari itu kamu mendapat XP atau belajar ≥5 menit.</p></section>
          <section class="jr-card"><h3>💾 Cadangan data</h3><p class="jr-note">Simpan progres ke file, atau sambungkan <a href="#/akun">akun Google</a> agar tersinkron di semua perangkat.</p>
            <div class="jr-row"><button class="btn sm" id="exp">⬇️ Ekspor</button><label class="btn sm ghost">⬆️ Impor<input type="file" id="imp" accept=".json,application/json" hidden></label></div></section>
        </div>`;
      $("#tgf").onsubmit = (e) => { e.preventDefault(); const f = new FormData(e.target); store.set(K.tgt, { xp: Math.max(10, +f.get("xp") || 60), min: Math.max(5, +f.get("min") || 30) }); sync(); toast("Target disimpan"); page("ringkas"); };
      $("#exp").onclick = exportData; $("#imp").onchange = (e) => importData(e.target.files[0]);
      bindJad(b);
    }
    function jadItem(j) {
      const s = sbj(j.s), c = j.bab && U.ch(j.bab), late = j.d < today() && !j.done;
      return `<li class="jr-jad ${j.done ? "done" : ""} ${late ? "late" : ""}" style="--sc:${s.color}"><button class="jr-chk" data-done="${j.id}" aria-label="Tandai selesai">${j.done ? "✅" : "⬜"}</button>
        <div><b>${JENIS_J[j.j] || "📘"} ${esc(j.title || (c ? c.title : s.name))}</b><small>${fmtD(j.d)}${j.t ? " · " + j.t : ""} · ${s.icon} ${esc(s.name)}${j.note ? " · " + esc(j.note) : ""}</small></div>
        ${c ? `<a class="btn sm ghost" href="#/bab/${c.id}">Buka</a>` : ""}<button class="jr-del" data-jdel="${j.id}" aria-label="Hapus">🗑️</button></li>`;
    }
    const JENIS_J = { belajar: "📖", ujian: "📝", tugas: "📌", tka: "🎯", ulang: "🔁" };
    function bindJad(b) {
      b.querySelectorAll("[data-done]").forEach((x) => (x.onclick = () => { const J = D.jad(), j = J.find((y) => y.id === x.dataset.done); if (!j) return; j.done = !j.done; store.set(K.jad, J); sync(); if (j.done) Profile.addXP(10, "Jadwal belajar selesai"); rerender(); }));
      b.querySelectorAll("[data-jdel]").forEach((x) => (x.onclick = () => { if (!confirm("Hapus jadwal ini?")) return; store.set(K.jad, D.jad().filter((y) => y.id !== x.dataset.jdel)); sync(); rerender(); }));
    }
    const rerender = () => { const m = location.hash.match(/^#\/jurnal\/?(\w*)\/?([\d-]*)/); if (m) page(m[1] || "ringkas", m[2]); };

    function kalender(b, ym) {
      const now = new Date(), [Y, M] = /^\d{4}-\d{2}$/.test(ym || "") ? ym.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
      const first = new Date(Y, M - 1, 1), days = new Date(Y, M, 0).getDate(), off = first.getDay();
      const L = D.log(), J = D.jad(), N = D.nil(), tg = D.tgt();
      const prev = M === 1 ? `${Y - 1}-12` : `${Y}-${pad(M - 1)}`, next = M === 12 ? `${Y + 1}-01` : `${Y}-${pad(M + 1)}`;
      const cells = [];
      for (let i = 0; i < off; i++) cells.push(`<div class="jr-day pad"></div>`);
      for (let d = 1; d <= days; d++) {
        const k = `${Y}-${pad(M)}-${pad(d)}`, e = L[k], lv = !e || !e.xp ? 0 : e.xp >= tg.xp ? 4 : e.xp >= tg.xp * 0.6 ? 3 : e.xp >= tg.xp * 0.3 ? 2 : 1;
        const js = J.filter((j) => j.d === k), ns = N.filter((n) => n.d === k);
        cells.push(`<button class="jr-day lv${lv} ${k === today() ? "today" : ""}" data-day="${k}"><b>${d}</b>${e && e.xp ? `<small>${e.xp}</small>` : ""}<span class="jr-dots">${js.map((j) => `<i class="${j.done ? "ok" : j.j === "ujian" || j.j === "tka" ? "ex" : ""}"></i>`).join("")}${ns.map(() => `<i class="nl"></i>`).join("")}</span></button>`);
      }
      const mXP = Object.keys(L).filter((k) => k.startsWith(`${Y}-${pad(M)}`)).reduce((s, k) => s + (L[k].xp || 0), 0);
      const mAct = Object.keys(L).filter((k) => k.startsWith(`${Y}-${pad(M)}`) && active(L[k])).length;
      b.innerHTML = `<section class="jr-card jr-cal"><div class="jr-calh"><a class="btn sm ghost" href="#/jurnal/kalender/${prev}">‹</a><h3>${BULAN[M - 1]} ${Y}</h3><a class="btn sm ghost" href="#/jurnal/kalender/${next}">›</a></div>
        <div class="jr-week">${HARI.map((h) => `<span>${h}</span>`).join("")}</div><div class="jr-month">${cells.join("")}</div>
        <div class="jr-legend"><span><i class="lv0"></i>0</span><span><i class="lv1"></i>sedikit</span><span><i class="lv2"></i></span><span><i class="lv3"></i></span><span><i class="lv4"></i>target ✓</span><span><i class="dot"></i>jadwal</span><span><i class="dot ex"></i>ujian</span><span><i class="dot nl"></i>nilai</span></div>
        <div class="jr-kpi"><span><b>${mXP}</b> XP bulan ini</span><span><b>${mAct}</b> hari aktif</span></div></section>
        <p class="jr-note">Ketuk tanggal untuk melihat aktivitas, menambah jadwal, atau mencatat nilai.</p>`;
      b.querySelectorAll("[data-day]").forEach((x) => (x.onclick = () => daySheet(x.dataset.day)));
    }
    function daySheet(k) {
      const e = D.log()[k], js = D.jad().filter((j) => j.d === k), ns = D.nil().filter((n) => n.d === k);
      sheet(`<h3>🗓️ ${fmtD(k)}</h3>
        <p>${e ? `⭐ <b>${e.xp}</b> XP · ${e.n} aktivitas · ⏱️ ${e.min} menit` : "Belum ada aktivitas tercatat."}</p>
        ${js.length ? `<h4>Jadwal</h4><ul class="jr-list">${js.map(jadItem).join("")}</ul>` : ""}
        ${ns.length ? `<h4>Nilai</h4><ul class="jr-list">${ns.map((n) => `<li><b>${sbj(n.s).icon} ${esc(sbj(n.s).name)} · ${esc(n.j)}</b><small>Nilai ${n.v}${n.bab && U.ch(n.bab) ? " · " + esc(U.ch(n.bab).title) : ""}</small></li>`).join("")}</ul>` : ""}
        <div class="sh-btns"><a class="btn" href="#/jurnal/jadwal/${k}">➕ Tambah jadwal</a><a class="btn ghost" href="#/jurnal/nilai/${k}">📝 Catat nilai</a></div>`, (s) => bindJad(s));
    }

    function chapterOpts(sid, sel) {
      return `<option value="">— Semua bab / umum —</option>` + CONTENT.chapters.filter((c) => c.subject === sid).map((c) => `<option value="${c.id}" ${c.id === sel ? "selected" : ""}>${esc(c.title)}</option>`).join("");
    }
    const sbjOpts = (sel) => subjects().map((s) => `<option value="${s.id}" ${s.id === sel ? "selected" : ""}>${s.icon} ${esc(s.name)}</option>`).join("");

    function jadwal(b, day) {
      const J = D.jad().sort((a, b) => (a.d + a.t < b.d + b.t ? -1 : 1));
      const up = J.filter((j) => j.d >= today() || !j.done), past = J.filter((j) => j.d < today() && j.done).reverse().slice(0, 15);
      const s0 = subjects()[0].id;
      b.innerHTML = `<div class="jr-grid">
        <section class="jr-card"><h3>➕ Tambah jadwal</h3><form class="jr-form" id="jf">
          <label>Tanggal<input type="date" name="d" required value="${/^\d{4}-\d{2}-\d{2}$/.test(day || "") ? day : today()}"></label>
          <label>Jam<input type="time" name="t" value="19:00"></label>
          <label>Jenis<select name="j"><option value="belajar">📖 Belajar</option><option value="ulang">🔁 Mengulang bab lemah</option><option value="tugas">📌 Tugas</option><option value="ujian">📝 Ujian / ulangan</option><option value="tka">🎯 Simulasi TKA</option></select></label>
          <label>Mapel<select name="s" id="jfs">${sbjOpts(s0)}</select></label>
          <label class="wide">Bab<select name="bab" id="jfb">${chapterOpts(s0)}</select></label>
          <label class="wide">Catatan<input name="note" maxlength="80" placeholder="mis. kerjakan 20 soal HOTS"></label>
          <label class="wide jr-inline"><input type="checkbox" name="rep"> Ulangi tiap minggu (4 minggu)</label>
          <button class="btn">Simpan jadwal</button></form></section>
        <section class="jr-card"><h3>⚡ Susun otomatis</h3><p class="jr-note">Buat rencana 7 hari dari bab yang paling perlu ditingkatkan (hasil analisis nilai, kuis, dan TKA).</p>
          <form class="jr-form" id="af"><label>Mulai<input type="date" name="d" value="${today()}"></label><label>Jam<input type="time" name="t" value="19:00"></label><button class="btn sm">🪄 Buat rencana 7 hari</button></form></section>
        <section class="jr-card wide"><h3>📋 Jadwal mendatang (${up.length})</h3>${up.length ? `<ul class="jr-list">${up.map(jadItem).join("")}</ul>` : `<p class="jr-empty">Belum ada jadwal.</p>`}
          ${past.length ? `<details><summary>Riwayat selesai (${past.length})</summary><ul class="jr-list">${past.map(jadItem).join("")}</ul></details>` : ""}</section></div>`;
      $("#jfs").onchange = (e) => ($("#jfb").innerHTML = chapterOpts(e.target.value));
      $("#jf").onsubmit = (e) => {
        e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); const J = D.jad();
        const n = f.rep ? 4 : 1;
        for (let i = 0; i < n; i++) J.push({ id: uid(), d: addDays(f.d, 7 * i), t: f.t, j: f.j, s: f.s, bab: f.bab, note: f.note.trim(), done: false });
        store.set(K.jad, J); sync(); toast(n > 1 ? "4 jadwal mingguan dibuat" : "Jadwal disimpan"); page("jadwal");
      };
      $("#af").onsubmit = (e) => {
        e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); const an = analyze();
        let list = an.weakList.map((w) => w.c);
        if (list.length < 7) { const weakS = an.rows.filter((r) => r.skor != null).sort((a, b) => a.skor - b.skor).map((r) => r.s.id); const pool = CONTENT.chapters.filter((c) => (weakS.length ? weakS.includes(c.subject) : c.subject !== "materiku") && !(Profile.d.ch[c.id] || {}).quiz && !list.includes(c)); while (list.length < 7 && pool.length) list.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]); }
        const J = D.jad();
        list.slice(0, 7).forEach((c, i) => J.push({ id: uid(), d: addDays(f.d, i), t: f.t, j: an.weakList.some((w) => w.c === c) ? "ulang" : "belajar", s: c.subject, bab: c.id, note: i === 6 ? "Kuis campuran + HOTS" : "Baca materi + kuis bab", done: false }));
        store.set(K.jad, J); sync(); toast("Rencana 7 hari dibuat 🪄"); page("jadwal");
      };
      bindJad(b);
    }

    const JENIS_N = ["Formatif", "Ulangan Harian", "Sumatif", "PTS", "PAS / PAT", "Rapor", "Tryout", "Tugas"];
    function nilai(b, day) {
      const N = D.nil().sort((a, b) => (a.d < b.d ? 1 : -1)), s0 = (N[0] && N[0].s) || subjects()[0].id;
      const ss = [...new Set(N.map((n) => n.s))];
      const series = ss.map((sid) => ({ n: sbj(sid).name, c: sbj(sid).color, pts: N.filter((n) => n.s === sid).sort((a, b) => (a.d < b.d ? -1 : 1)).map((n) => ({ v: +n.v, l: `${n.j} ${fmtD(n.d)}` })) }));
      const per = ss.map((sid) => ({ s: sbj(sid), a: avg(N.filter((n) => n.s === sid).map((n) => +n.v)), kkm: avg(N.filter((n) => n.s === sid).map((n) => +n.kkm || 75)) })).sort((a, b) => b.a - a.a);
      const rap = N.filter((n) => n.j === "Rapor");
      b.innerHTML = `<div class="jr-grid">
        <section class="jr-card"><h3>➕ Catat nilai</h3><form class="jr-form" id="nf">
          <label>Mapel<select name="s" id="nfs">${sbjOpts(s0)}</select></label>
          <label>Jenis<select name="j">${JENIS_N.map((j) => `<option>${j}</option>`).join("")}</select></label>
          <label>Nilai (0–100)<input type="number" name="v" min="0" max="100" step="0.1" required></label>
          <label>KKM / KKTP<input type="number" name="kkm" min="0" max="100" value="75"></label>
          <label>Tanggal<input type="date" name="d" value="${/^\d{4}-\d{2}-\d{2}$/.test(day || "") ? day : today()}"></label>
          <label>Semester<select name="sem">${["Kelas 10 · 1", "Kelas 10 · 2", "Kelas 11 · 1", "Kelas 11 · 2", "Kelas 12 · 1", "Kelas 12 · 2"].map((x) => `<option>${x}</option>`).join("")}</select></label>
          <label class="wide">Bab (opsional, untuk analisis per bab)<select name="bab" id="nfb">${chapterOpts(s0)}</select></label>
          <button class="btn">Simpan nilai</button></form></section>
        <section class="jr-card"><h3>📈 Rata-rata per mapel</h3>${per.length ? `<div class="jr-hbars">${per.map((p) => `<div class="jr-hb"><span>${p.s.icon} ${esc(p.s.name)}</span><i><b style="width:${p.a}%;background:${p.a < p.kkm ? "var(--bad)" : p.s.color}"></b><em style="left:${p.kkm}%"></em></i><strong>${p.a.toFixed(1)}</strong></div>`).join("")}</div><p class="jr-note">Garis tipis = rata-rata KKM. Merah = di bawah KKM.</p>` : `<p class="jr-empty">Belum ada nilai.</p>`}
          ${rap.length ? `<p class="jr-note">Rata-rata rapor tercatat: <b>${avg(rap.map((n) => +n.v)).toFixed(2)}</b> (dipakai juga di Simulasi TKA).</p>` : ""}</section>
        <section class="jr-card wide"><h3>📉 Perkembangan nilai</h3>${N.length ? lines(series) + legend(series) : `<p class="jr-empty">Grafik muncul setelah kamu memasukkan nilai.</p>`}</section>
        <section class="jr-card wide"><h3>📋 Tabel nilai (${N.length})</h3>${N.length ? `<div class="jr-tw"><table class="jr-tbl"><thead><tr><th>Tanggal</th><th>Mapel</th><th>Jenis</th><th>Bab</th><th>Nilai</th><th></th></tr></thead><tbody>${N.map((n) => `<tr class="${+n.v < (+n.kkm || 75) ? "low" : ""}"><td>${n.d}</td><td>${sbj(n.s).icon} ${esc(sbj(n.s).name)}</td><td>${esc(n.j)}<br><small>${esc(n.sem || "")}</small></td><td>${n.bab && U.ch(n.bab) ? esc(U.ch(n.bab).title) : "–"}</td><td><b>${n.v}</b><small>/${n.kkm || 75}</small></td><td><button class="jr-del" data-ndel="${n.id}" aria-label="Hapus">🗑️</button></td></tr>`).join("")}</tbody></table></div>
          <button class="btn sm ghost" id="csv">⬇️ Unduh CSV</button>` : `<p class="jr-empty">Masukkan nilai formatif, ulangan, PTS/PAS, atau rapor untuk dianalisis.</p>`}</section></div>`;
      $("#nfs").onchange = (e) => ($("#nfb").innerHTML = chapterOpts(e.target.value));
      $("#nf").onsubmit = (e) => {
        e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); const v = +f.v;
        if (!(v >= 0 && v <= 100)) return toast("Nilai harus 0–100");
        const N2 = D.nil(); N2.push({ id: uid(), s: f.s, j: f.j, v, kkm: +f.kkm || 75, d: f.d || today(), sem: f.sem, bab: f.bab });
        store.set(K.nil, N2); sync(); Profile.addXP(3, "Mencatat nilai"); page("nilai");
      };
      b.querySelectorAll("[data-ndel]").forEach((x) => (x.onclick = () => { if (!confirm("Hapus nilai ini?")) return; store.set(K.nil, D.nil().filter((n) => n.id !== x.dataset.ndel)); sync(); page("nilai"); }));
      const c = $("#csv"); if (c) c.onclick = () => {
        const rows = [["Tanggal", "Mapel", "Jenis", "Semester", "Bab", "Nilai", "KKM"], ...N.map((n) => [n.d, sbj(n.s).name, n.j, n.sem || "", n.bab && U.ch(n.bab) ? U.ch(n.bab).title : "", n.v, n.kkm || 75])];
        download("nilai-ipseru.csv", rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(",")).join("\n"), "text/csv");
      };
    }

    function analisis(b) {
      const an = analyze(), rows = an.rows.filter((r) => r.skor != null || r.n || r.qn).sort((a, b) => (a.skor ?? 999) - (b.skor ?? 999));
      const lab = (x, k = 75) => (x == null ? "" : x >= k + 10 ? "ok" : x >= k ? "mid" : "bad");
      const tka = an.tka, tkaS = [...new Set(tka.flatMap((r) => Object.keys(r.s)))];
      const tSeries = [{ n: "Rata-rata", c: "#6d28d9", pts: tka.map((r) => ({ v: r.avg, l: new Date(r.t).toLocaleDateString("id-ID") })) }, ...tkaS.slice(0, 4).map((k, i) => ({ n: (window.TKA && TKA.MAPEL[k] ? TKA.MAPEL[k].n : k), c: ["#0ea5a4", "#f59e0b", "#dc2626", "#16a34a"][i], pts: tka.filter((r) => r.s[k] != null).map((r) => ({ v: r.s[k], l: new Date(r.t).toLocaleDateString("id-ID") })) }))];
      const weakest = rows.find((r) => r.skor != null);
      const tips = [];
      if (weakest) tips.push(`Fokuskan <b>${weakest.s.icon} ${esc(weakest.s.name)}</b> dulu: skor gabungannya paling rendah (${r0(weakest.skor)}).`);
      rows.filter((r) => r.tren != null && r.tren <= -5).forEach((r) => tips.push(`Nilai <b>${esc(r.s.name)}</b> sedang turun ${Math.abs(r.tren).toFixed(1)} poin dibanding sebelumnya. Ulangi bab terakhir yang diujikan.`));
      rows.filter((r) => r.sek != null && r.app == null).slice(0, 2).forEach((r) => tips.push(`Belum ada kuis IPSeru untuk <b>${esc(r.s.name)}</b>. Coba kuis 1–2 bab agar analisis lebih akurat.`));
      if (!tka.length) tips.push(`Belum ada Simulasi TKA. <a href="#/tka">Coba sekali</a> untuk melihat kesiapanmu dan bab yang lemah.`);
      else { const l = tka[tka.length - 1]; tips.push(`TKA terakhir: rata-rata <b>${l.avg}</b> (${esc(l.pn)} – ${esc(l.un)}) → ${l.lulus ? "✅ diprediksi lolos" : "❌ belum lolos; naikkan skor mapel terendah"}.`); }
      b.innerHTML = `<div class="jr-grid">
        <section class="jr-card wide"><h3>🧭 Kesimpulan</h3>${tips.length ? `<ul class="jr-tips">${tips.map((t) => `<li>${t}</li>`).join("")}</ul>` : `<p class="jr-empty">Masukkan nilai dan kerjakan kuis/TKA untuk mendapat analisis.</p>`}</section>
        <section class="jr-card wide"><h3>📊 Skor gabungan per mapel</h3><p class="jr-note">Gabungan = nilai sekolah (45%) + kuis IPSeru (25%) + Simulasi TKA terakhir dikonversi ke 0–100 (30%), dari sumber yang tersedia.</p>
          ${rows.length ? `<div class="jr-tw"><table class="jr-tbl"><thead><tr><th>Mapel</th><th>Nilai sekolah</th><th>Tren</th><th>Kuis IPSeru</th><th>TKA</th><th>Gabungan</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r.s.icon} ${esc(r.s.name)}</td><td class="${lab(r.sek, r.kkm)}">${r0(r.sek)}${r.n ? `<small> (${r.n})</small>` : ""}</td><td>${r.tren == null ? "–" : r.tren >= 2 ? `📈 +${r.tren.toFixed(1)}` : r.tren <= -2 ? `📉 ${r.tren.toFixed(1)}` : "➖ stabil"}</td><td class="${lab(r.app, 70)}">${r0(r.app)}${r.qn ? `<small> (${r.qn}/${r.tot} bab)</small>` : ""}</td><td class="${lab(r.tk, 60)}">${r0(r.tk)}</td><td class="${lab(r.skor)}"><b>${r0(r.skor)}</b></td></tr>`).join("")}</tbody></table></div>` : `<p class="jr-empty">Belum ada data.</p>`}</section>
        <section class="jr-card wide"><h3>🎯 Bab yang harus ditingkatkan</h3>${an.weakList.length ? `<ul class="jr-list">${an.weakList.slice(0, 12).map((w) => `<li class="jr-weak"><div><a href="#/bab/${w.c.id}"><b>${w.c.icon} ${esc(w.c.title)}</b></a><small>${esc(sbj(w.c.subject).name)} · ${esc(w.why.join(" · "))}</small></div><span class="jr-pill ${lab(w.m, 70)}">${w.m}</span><div class="jr-row"><a class="btn sm" href="#/kuis/${w.c.id}">Kuis</a><a class="btn sm ghost" href="#/hots/${w.c.id}">HOTS</a><button class="btn sm ghost" data-plan="${w.c.id}">+ Jadwal</button></div></li>`).join("")}</ul>` : `<p class="jr-empty">Belum ada bab lemah terdeteksi. Bagus! Atau belum ada data kuis/TKA/nilai per bab.</p>`}</section>
        <section class="jr-card wide"><h3>🎯 Riwayat Simulasi TKA</h3>${tka.length ? lines(tSeries, { min: 200, max: 800 }) + legend(tSeries) + `<div class="jr-tw"><table class="jr-tbl"><thead><tr><th>Tanggal</th><th>Tujuan</th><th>Rata-rata</th><th>Hasil</th></tr></thead><tbody>${tka.slice().reverse().map((r) => `<tr><td>${new Date(r.t).toLocaleDateString("id-ID")}</td><td>${esc(r.pn)}<br><small>${esc(r.un)}</small></td><td><b>${r.avg}</b></td><td>${r.lulus ? "✅" : "❌"}</td></tr>`).join("")}</tbody></table></div>` : `<p class="jr-empty">Belum ada. <a href="#/tka">Mulai Simulasi TKA →</a></p>`}</section></div>`;
      b.querySelectorAll("[data-plan]").forEach((x) => (x.onclick = () => { const c = U.ch(x.dataset.plan), J = D.jad(); J.push({ id: uid(), d: addDays(today(), 1), t: "19:00", j: "ulang", s: c.subject, bab: c.id, note: "Ulang materi + kuis", done: false }); store.set(K.jad, J); sync(); toast(`Dijadwalkan besok: ${c.title}`); }));
    }

    /* ---------------- Ekspor / impor ---------------- */
    function download(name, text, type) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
    const syncKeys = () => ["ipseru-profile", ...(window.IPSERU_SYNC_KEYS || [])];
    function exportData() { const o = { app: "ipseru", v: 1, t: Date.now(), data: {} }; [...new Set(syncKeys())].forEach((k) => { const v = store.get(k); if (v != null) o.data[k] = v; }); download(`ipseru-progres-${today()}.json`, JSON.stringify(o), "application/json"); }
    function importData(file) {
      if (!file) return; const r = new FileReader();
      r.onload = () => { try { const o = JSON.parse(r.result); if (o.app !== "ipseru" || !o.data) throw 0; if (!confirm("Ganti progres di perangkat ini dengan isi file cadangan?")) return; Object.entries(o.data).forEach(([k, v]) => { if (/^ipseru-/.test(k)) store.set(k, v); }); toast("Progres dipulihkan"); setTimeout(() => location.reload(), 600); } catch { toast("File cadangan tidak valid"); } };
      r.readAsText(file);
    }
    const sync = () => window.dispatchEvent(new CustomEvent("ipseru:data-changed"));

    /* ---------------- Widget beranda ---------------- */
    function widget() {
      if (location.hash && location.hash !== "#/" && location.hash !== "#") return;
      const q = $(".hm-quick"); if (!q || $(".jr-home")) return;
      const st = streak(), e = D.log()[today()] || { xp: 0, min: 0 }, tg = D.tgt(), pct = Math.min(100, Math.round((100 * e.xp) / tg.xp));
      const nx = D.jad().filter((j) => !j.done && j.d >= today()).sort((a, b) => (a.d + a.t < b.d + b.t ? -1 : 1))[0];
      const w = document.createElement("a"); w.className = "jr-home"; w.href = "#/jurnal";
      w.innerHTML = `<div class="jr-hf">🔥<b>${st.cur}</b><small>hari</small></div><div class="jr-hm"><b>Jurnal Belajar</b><small>${nx ? `Berikutnya: ${JENIS_J[nx.j]} ${esc(nx.bab && U.ch(nx.bab) ? U.ch(nx.bab).title : sbj(nx.s).name)} · ${nx.d === today() ? "hari ini" : fmtD(nx.d)}${nx.t ? " " + nx.t : ""}` : "Kalender, jadwal, nilai & analisis"}</small><i class="jr-pb"><i style="width:${pct}%"></i></i></div><span class="jr-hx">${e.xp}/${tg.xp} XP</span>`;
      q.parentNode.insertBefore(w, q);
    }
    new MutationObserver(() => widget()).observe(app, { childList: true });
    window.Jurnal = { streak, analyze, today, exportData, importData, target: () => D.tgt(), day: (k) => D.log()[k || today()] || { xp: 0, n: 0, min: 0 }, log: () => D.log(), nilai: () => D.nil(), jadwal: () => D.jad() };
  });
})();
