/* =========================================================
   IPSeru! — Aplikasi utama: navigasi, profil & XP, mode solo,
   sesi permainan lokal / online.
   ========================================================= */
(function () {
  const { esc, shuffle, ch: getCh, subj } = U;
  const app = document.getElementById("app");
  const $ = (s, r = document) => r.querySelector(s);

  /* ---------------- Penyimpanan aman (bisa diblokir browser) ---------------- */
  const store = {
    get(k, ss) { try { return JSON.parse((ss ? sessionStorage : localStorage).getItem(k) || "null"); } catch { return null; } },
    set(k, v, ss) { try { (ss ? sessionStorage : localStorage).setItem(k, JSON.stringify(v)); } catch {} },
    del(k, ss) { try { (ss ? sessionStorage : localStorage).removeItem(k); } catch {} }
  };

  /* ---------------- Profil, XP, lencana ---------------- */
  const Profile = {
    d: store.get("ipseru-profile") || { name: "", xp: 0, ch: {}, games: 0 },
    save() { store.set("ipseru-profile", this.d); renderHeader(); },
    c(id) { const c = (this.d.ch[id] = this.d.ch[id] || { read: [], quiz: 0, sort: 0, played: 0 }); c.mg = c.mg || {}; c.hots = c.hots || 0; return c; },
    level() { return Math.floor(Math.sqrt(this.d.xp / 40)) + 1; },
    lvlRange() { const l = this.level(); return [40 * (l - 1) ** 2, 40 * l ** 2]; },
    addXP(n, why) { if (!n) return; this.d.xp += n; this.save(); toast(`+${n} XP · ${why}`); },
    stars(id) { const c = this.c(id), chp = getCh(id); return (c.read.length >= chp.cards.length ? 1 : 0) + (c.quiz >= 70 ? 1 : 0) + (c.played > 0 || c.sort >= 80 || Object.keys(c.mg).length >= 3 ? 1 : 0); }
  };
  window.addEventListener("ipseru:solo-game-finished", (event) => {
    const result = event.detail || {};
    if (!Number.isInteger(result.xp) || result.xp < 0) return console.error("Hasil game solo tidak valid.");
    Profile.d.games++;
    Profile.addXP(result.xp, `Menyelesaikan ${result.label || "game solo"}`);
    Profile.save();
  });
  const TITLES = ["Pengamat Pemula", "Penjelajah Sosial", "Analis Muda", "Peneliti Lapangan", "Pakar IPS", "Begawan IPS"];
  window.toast = (m) => toast(m);
  function toast(msg) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.classList.add("show"), 10);
    setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 400); }, 2200);
  }
  function confetti() {
    const box = document.createElement("div"); box.className = "confetti";
    for (let i = 0; i < 60; i++) { const s = document.createElement("i"); s.style.left = Math.random() * 100 + "%"; s.style.background = U.COLORS[i % 12]; s.style.animationDelay = Math.random() * 0.6 + "s"; s.style.transform = `rotate(${Math.random() * 360}deg)`; box.appendChild(s); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3000);
  }
  function renderHeader() {
    const [a, b] = Profile.lvlRange(), pct = Math.round(((Profile.d.xp - a) / (b - a)) * 100);
    $("#hdr-prof").innerHTML = `<a href="#/profil" class="hp">${Profile.d.av ? U.av({ name: Profile.d.name, av: Profile.d.av }) : ""}<span class="hp-lv">Lv ${Profile.level()}</span><span class="hp-bar"><i style="width:${pct}%"></i></span><span class="hp-xp">${Profile.d.xp} XP</span></a>`;
    $("#hdr-online").innerHTML = Net.code ? `<a href="#/online" class="room-pill">🟢 Room ${Net.code}</a>` : "";
  }

  /* ---------------- Penghitung mundur global ---------------- */
  setInterval(() => {
    document.querySelectorAll("[data-ends]").forEach((el) => {
      const left = Math.ceil((+el.dataset.ends - Date.now()) / 1000);
      const txt = left > 0 ? String(left) : el.dataset.stop || "0";
      if (el.textContent !== txt) el.textContent = txt;
      el.classList.toggle("urgent", left > 0 && left <= 5);
      el.classList.toggle("over", left <= 0);
    });
  }, 250);
  const avail = (g, c) => !g.avail || g.avail(c);
  const gamesFor = (c) => Games.list.filter((g) => avail(g, c));

  /* ---------------- Router ---------------- */
  const routes = [];
  const route = (re, fn) => routes.push([re, fn]);
  function go() {
    const h = location.hash.slice(1) || "/";
    window.scrollTo(0, 0);
    const tb = /^\/(cari)/.test(h) ? "cari" : /^\/(kamu|profil|karakter|jurnal|akun|pengaturan)/.test(h) ? "kamu" : /^\/(main|acak|maraton|arena|setup|bot|lcc|online|join|play|tka)/.test(h) ? "main" : /^\/(bab|kuis|hots|sortir|bank|$)/.test(h) || h === "/" ? "home" : "";
    document.querySelectorAll("#dock [data-tb]").forEach((a) => a.classList.toggle("on", a.dataset.tb === tb));
    window.dispatchEvent(new CustomEvent("ipseru:route", { detail: { h, tb } }));
    for (const [re, fn] of routes) { const m = h.match(re); if (m) return fn(...m.slice(1)); }
    home();
  }
  window.addEventListener("hashchange", go);
  document.addEventListener("click", (e) => { const p = e.target.closest(".game-card > p"); if (p) p.classList.toggle("open"); });
  const nav = (h) => (location.hash = h);

  /* ---------------- Kelas (klasifikasi bab) ---------------- */
  const KELAS = {
    10: "sosfungsi nilainorma interaksi sosialisasi penyimpangan penelitian geodasar peta jagatraya litosfer atmosfer hidrosfer bencana ekodasar sistemeko pelaku pasar lembagakeu moneter pancasila uud hakwajib otonomi nkri konsepsejarah praaksara kerajaan nabi khulafaur islamindo kerajaanislam petaideologi nasionalisme pancasilaideologi mexpo mbaris mspl mtidak mkuadrat mtrigo mvektor mstat mpeluang",
    11: "kelompok stratifikasi diferensiasi mobilitas konflik biosfer kependudukan sumberdaya maritim ketahanan fiskal pendapatan pertumbuhan kemiskinan tenagakerja perdagangan lembaga pemilu hukum integrasi hubint umayyah andalusia abbasiyah kolonial pergerakan jepang proklamasi dunia liberalisme konservatisme kapitalisme sosialisme komunisme mfungsi mling mpoli mmatriks mproglin mtrans minduksi mlimit mturunan mlogika",
    12: "perubahan globalisasi masalahsos desakota tataruang digital akuntansi koperasi ham sistempem tigakerajaan pembaruan islammodern reformasi intl fasisme anarkisme feminisme ekologisme ideologiagama republikpopulisme perangdingin mintegral mcacah mruang muang mkompleks"
  };
  Object.entries(KELAS).forEach(([k, ids]) => ids.split(" ").forEach((id) => { const c = getCh(id); if (c) c.kelas = +k; }));
  Object.entries(CONTENT._kelasExtra || {}).forEach(([id, k]) => { const c = getCh(id); if (c && !c.kelas) c.kelas = k; });
  CONTENT.chapters.forEach((c) => { if (!c.kelas) c.kelas = 10; });
  U.KELAS_N = { 10: "Kelas 10", 11: "Kelas 11", 12: "Kelas 12" };

  /* ---------------- Lembar bawah (bottom sheet) ---------------- */
  function sheet(html, onBind) {
    const d = document.createElement("div"); d.className = "sheet-bg";
    d.innerHTML = `<div class="sheet" role="dialog"><button class="sheet-x" aria-label="Tutup">✕</button>${html}</div>`;
    const close = () => { d.classList.remove("show"); setTimeout(() => d.remove(), 200); };
    d.onclick = (e) => { if (e.target === d || e.target.closest(".sheet-x") || e.target.closest("a[href]")) close(); };
    document.body.appendChild(d); requestAnimationFrame(() => d.classList.add("show"));
    if (onBind) onBind(d.querySelector(".sheet"), close);
    return close;
  }
  window.addEventListener("hashchange", () => document.querySelectorAll(".sheet-bg").forEach((x) => x.remove()));
  function gameSheet(g, chId) {
    const c = getCh(chId), khas = c.khas === g.id;
    sheet(`<div class="sh-head"><div class="sh-ic">${g.icon}</div><div><h3>${g.name}</h3><div class="gc-pl">${g.min}–${g.max} pemain${khas ? " · ⭐ game khas bab ini" : ""}</div></div></div><p>${g.desc}</p>
      <div class="sh-btns"><a class="btn" href="#/setup/${g.id}/${chId}">📱 Main di 1 perangkat</a>${g.bot ? `<a class="btn ghost" href="#/setup/${g.id}/${chId}/bot">🤖 Lawan bot</a>` : ""}<a class="btn ghost" href="#/online/${g.id}/${chId}">🌐 Online bersama teman</a></div>`);
  }

  /* ---------------- Beranda ---------------- */
  let hf = store.get("ipseru-hf") || { s: "", k: 0 };
  function home() {
    const name = Profile.d.name, lc = getCh(store.get("ipseru-lastch"));
    if (!hf.s || !subj(hf.s)) hf.s = lc ? lc.subject : CONTENT.subjects[0].id;
    const sp = (s) => { const L = CONTENT.chapters.filter((c) => c.subject === s.id); return [L.length, L.reduce((n, c) => n + Profile.stars(c.id), 0)]; };
    const J = window.Jurnal, st = J ? J.streak() : { cur: 0, best: 0 }, tg = J && J.target ? J.target() : { xp: 60 }, ex = J && J.day ? J.day() : { xp: 0 };
    const pct = Math.min(100, Math.round((100 * ex.xp) / (tg.xp || 60)));
    const now = new Date(), HR = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"], BL = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const hr = now.getHours(), salam = hr < 11 ? "Selamat pagi" : hr < 15 ? "Selamat siang" : hr < 19 ? "Selamat sore" : "Selamat malam";
    const lcP = lc ? Profile.c(lc.id) : null, lcS = lc ? subj(lc.subject) : null, lcK = lc && lc.khas && Games.get(lc.khas);
    const lcPct = lc ? Math.round((100 * (lcP.read.length / Math.max(1, lc.cards.length) + lcP.quiz / 100 + (lcP.played ? 1 : 0))) / 3) : 0;
    const MODES = [["#/tka", "🎯", "Simulasi TKA", "Ujian berwaktu, skor 200–800", "red"], ["#/acak", "🎡", "Putar Acak", "Roda pilihkan mapel & bab", "green"], ["#/maraton", "🏃", "Maraton", "Banyak bab, satu sesi", "purple"], ["#/lcc", "🏆", "Cerdas Cermat", "Babak wajib, lempar, rebutan", "blue"], ["#/arena", "🤖", "Lawan Bot", "Offline, 4 tingkat", "orange"], ["#/online", "🌐", "Main Online", "Room + voice call", "teal"]];
    const tile = (bg, ic) => `<span class="ic-tile" style="--tc:${bg}">${ic}</span>`;
    app.innerHTML = `
    <header class="x-lt"><small>${HR[now.getDay()]}, ${now.getDate()} ${BL[now.getMonth()]}</small><h1>Beranda</h1></header>
    ${name ? "" : `<section class="ios-card hm-name"><b>${salam}! Siapa namamu?</b><div class="namebox"><input id="nm" placeholder="Tulis namamu" maxlength="20"><button class="btn" id="nmok">Simpan</button></div></section>`}
    <div class="ios-duo"><div class="duo-c"><h2 class="ios-h only-wide">Hari ini</h2><a class="ios-card hm-streak" href="#/jurnal">
      <span class="x-flame" aria-hidden="true"><i></i></span>
      <span class="hs-t"><b>${st.cur}</b><span>hari beruntun</span><small>${st.cur ? `Terbaik ${st.best} hari` : "Belajar hari ini untuk mulai streak"}</small></span>
      <span class="x-ring" style="--p:${pct}"><em>${ex.xp}<small>/${tg.xp} XP</small></em></span><span class="x-chev">›</span>
    </a></div>
    ${lc ? `<div class="duo-c"><h2 class="ios-h">Lanjutkan belajar</h2>
    <section class="ios-card hm-cont2">
      <a class="hc-top" href="#/bab/${lc.id}"><span class="x-art" style="--sc:${lcS.color}">${lc.icon}${lcK ? `<b class="x-play">▶</b>` : ""}</span><span class="hc-t"><small>${lcS.icon} ${esc(lcS.name)} · ${U.KELAS_N[lc.kelas] || ""}</small><b>${esc(lc.title)}</b><span>${lcK ? `${lcK.icon} ${esc(lcK.name)}` : esc(lc.tagline || "")}</span></span></a>
      <div class="hc-prog"><i style="width:${lcPct}%"></i></div>
      <div class="hc-btns">${lcK ? `<a class="pill-btn pri" href="#/setup/${lcK.id}/${lc.id}${lcK.bot ? "/bot" : ""}">▶ Main</a>` : `<a class="pill-btn pri" href="#/kuis/${lc.id}">▶ Kuis</a>`}<a class="pill-btn" href="#/bab/${lc.id}/materi">📖 Materi</a></div>
    </section></div>` : ""}</div>
    <div class="ios-hrow"><h2 class="ios-h">Mulai sekarang</h2><a href="#/main" class="ios-more">Semua ›</a></div>
    <section class="hscroll">${MODES.map(([h, ic, t, d, c]) => `<a class="mode-tile ${c}" href="${h}"><b>${t}</b><small>${d}</small><i>${ic}</i></a>`).join("")}</section>
    <section id="materi">
      <div class="ios-hrow"><h2 class="ios-h">Pilih materi</h2><span class="ios-sub">${CONTENT.chapters.length} bab</span></div>
      <div class="x-chips" role="tablist">${CONTENT.subjects.map((s) => { const [n, sx] = sp(s); return `<button role="tab" data-sf="${s.id}" style="--sc:${s.color}" class="${s.id === hf.s ? "on" : ""}" title="${n} bab · ${sx}★"><i>${s.icon}</i>${s.name}</button>`; }).join("")}</div>
      <div class="seg ios-seg" role="radiogroup" aria-label="Kelas">${[[0, "Semua"], [10, "Kelas 10"], [11, "Kelas 11"], [12, "Kelas 12"]].map(([k, l]) => `<button data-kf="${k}" class="${+hf.k === k ? "on" : ""}">${l}</button>`).join("")}</div>
      <div id="chlist"></div>
    </section>
    <h2 class="ios-h">Lainnya</h2>
    <section class="x-list">
      <a href="#/jurnal">${tile("#ff9f0a", "📅")}<span><b>Jurnal belajar</b><small>Kalender, jadwal, nilai & analisis</small></span><i class="x-chev">›</i></a>
      <a href="#/tutorial">${tile("#30b0c7", "🎓")}<span><b>Tutorial & video</b><small>Cara main tiap game</small></span><i class="x-chev">›</i></a>
      <a href="#/unggah">${tile("#5e5ce6", "📤")}<span><b>Unggah materi</b><small>PDF/Word jadi game</small></span><i class="x-chev">›</i></a>
      <a href="#/kurikulum">${tile("#34c759", "🧭")}<span><b>Peta kurikulum</b><small>CP resmi ↔ bab</small></span><i class="x-chev">›</i></a>
      <a href="panduan.pdf" target="_blank" rel="noopener">${tile("#8e8e93", "📘")}<span><b>Panduan PDF</b><small>Bergambar, untuk HP & PC</small></span><i class="x-chev">›</i></a>
      <a href="#/pasang">${tile("#0a84ff", "📲")}<span><b>Pasang aplikasi</b><small>Android, iPhone, PC</small></span><i class="x-chev">›</i></a>
      <a href="#/saran">${tile("#ff453a", "📮")}<span><b>Kirim saran</b><small>Langsung ke admin</small></span><i class="x-chev">›</i></a>
    </section>`;
    const list = $("#chlist");
    const draw = () => {
      let L = CONTENT.chapters.filter((c) => c.subject === hf.s);
      if (+hf.k) L = L.filter((c) => c.kelas === +hf.k);
      app.querySelectorAll("[data-sf]").forEach((x) => x.classList.toggle("on", x.dataset.sf === hf.s));
      if (!L.length) { list.innerHTML = `<p class="muted center">Belum ada bab untuk pilihan ini.</p>`; return; }
      const s = subj(hf.s);
      list.innerHTML = `<p class="ios-foot">${esc(s.desc)}</p>` + [10, 11, 12].map((k) => { const G = L.filter((c) => c.kelas === k); return G.length ? `<div class="x-label">${U.KELAS_N[k]} · ${G.length} bab</div><div class="x-list ch-glist">${G.map(chRow).join("")}</div>` : ""; }).join("");
    };
    app.querySelectorAll("[data-sf]").forEach((x) => (x.onclick = () => { hf.s = x.dataset.sf; store.set("ipseru-hf", hf); draw(); const r = x.parentNode; if (r.scrollTo) r.scrollTo({ left: x.offsetLeft - r.clientWidth / 2 + x.offsetWidth / 2, behavior: "smooth" }); }));
    app.querySelectorAll("[data-kf]").forEach((x) => (x.onclick = () => { hf.k = +x.dataset.kf; store.set("ipseru-hf", hf); app.querySelectorAll("[data-kf]").forEach((y) => y.classList.toggle("on", y === x)); draw(); }));
    draw();
    const on = app.querySelector(".x-chips .on"); if (on) { const r = on.parentNode; r.scrollLeft = on.offsetLeft - r.clientWidth / 2 + on.offsetWidth / 2; }
    const ok = $("#nmok");
    if (ok) ok.onclick = () => { const v = $("#nm").value.trim(); if (v) { Profile.d.name = v; Profile.save(); toast(`Halo, ${v}! 👋`); home(); } };
  }
  function chRow(c) {
    const st = Profile.stars(c.id), k = c.khas && Games.get(c.khas), s = subj(c.subject);
    return `<a class="ch-row" href="#/bab/${c.id}" style="--sc:${s.color}"><span class="cr-ic">${c.icon}</span><span class="cr-t"><b>${esc(c.title)}</b>${k ? `<small>${k.icon} ${esc(k.name)}</small>` : ""}</span><span class="cr-st" title="${st} dari 3 bintang">${"★".repeat(st)}<em>${"★".repeat(3 - st)}</em></span></a>`;
  }
  function chCard(c) { return chRow(c); }

  /* ---------------- Halaman bab ---------------- */
  function chapter(id, tab) {
    const c = getCh(id); if (!c) return home();
    store.set("ipseru-lastch", id);
    const s = subj(c.subject), P = Profile.c(id);
    tab = tab || "main";
    app.innerHTML = `
    <div class="crumb"><a href="#/">Beranda</a> › ${s.icon} ${s.name}</div>
    <section class="ch-head" style="--sc:${s.color}"><div class="ch-big">${c.icon}</div><div><div class="ch-kls">${s.icon} ${s.name} · ${U.KELAS_N[c.kelas] || ""}</div><h1>${esc(c.title)}</h1><p>${esc(c.tagline)}</p><div class="ch-prog">📖 ${P.read.length}/${c.cards.length} kartu · 📝 kuis terbaik ${P.quiz}%${(c.hots || []).length ? ` · 🧠 HOTS ${P.hots}%` : ""}${c.sort ? ` · 🧩 sortir terbaik ${P.sort}%` : ""} · 🎮 ${P.played}× main</div></div></section>
    <div class="tabs"><a class="${tab === "main" ? "on" : ""}" href="#/bab/${id}">🎮 Main</a><a class="${tab === "materi" ? "on" : ""}" href="#/bab/${id}/materi">📖 Materi</a>${window.MG ? `<a class="${tab === "otak" ? "on" : ""}" href="#/bab/${id}/otak">🧠 Asah Otak</a>` : ""}</div>
    <div id="tabc"></div>`;
    const tc = $("#tabc");
    if (tab === "otak") {
      const L = MG.for(c);
      tc.innerHTML = `<p class="muted">Mini game untuk <b>menghafal dan menguasai istilah</b> bab ini, plus latihan <b>logika, penalaran verbal, ingatan, dan ketelitian (klerikal)</b> ala tes psikotes/TPA, semuanya memakai materi bab. Rekor terbaikmu tersimpan. Mini game yang sama juga muncul sebagai quest di <b>Arena Tantangan</b>, <b>Piramida Quest</b>, dan game <b>Duel Otak</b>.</p>` +
        Object.entries(MG.CATS).map(([cat, nm]) => { const gs = L.filter((g) => g.cat === cat); return gs.length ? `<h3 class="sec">${nm}</h3><div class="game-grid">${gs.map((g) => `<div class="game-card"><div class="gc-ic">${g.icon}</div><h3>${esc(g.name)}</h3><div class="gc-pl">1 pemain · ${g.dur} detik${P.mg[g.id] ? ` · 🏆 rekor ${P.mg[g.id]}` : ""}</div><p>${esc(g.desc)}</p><div class="gc-btns"><button class="btn" data-mg="${g.id}">▶️ Mainkan</button></div></div>`).join("")}</div>` : ""; }).join("") +
        `<div class="card"><h3>👥 Mau adu dengan teman?</h3><p>Mainkan <b>🧠 Duel Otak</b>: semua pemain memainkan mini game yang sama dengan soal identik, lalu peringkatnya masuk piramida.</p><div class="gc-btns"><a class="btn" href="#/setup/duel/${id}">📱 1 Perangkat</a><a class="btn ghost" href="#/online/duel/${id}">🌐 Online</a></div></div>`;
      tc.onclick = (e) => { const b = e.target.closest("[data-mg]"); if (b) playMini(id, b.dataset.mg); };
    } else if (tab === "materi") {
      tc.innerHTML = `<p class="muted">Ketuk kartu untuk membalik dan melihat contoh nyata. Tandai “Sudah paham” untuk mendapat XP.</p><div class="flip-grid">${c.cards.map((k, i) => `
        <div class="flip" data-i="${i}"><div class="flip-in"><div class="face front"><div class="fn">${i + 1}</div><h3>${esc(k.t)}</h3><p>${esc(k.b)}</p><span class="hint">Ketuk untuk contoh ↻</span></div><div class="face back"><h4>📍 Contoh Kontekstual</h4><p>${esc(k.ex)}</p><button class="btn sm ${P.read.includes(i) ? "done" : ""}" data-read="${i}">${P.read.includes(i) ? "✅ Sudah paham" : "Tandai sudah paham"}</button></div></div></div>`).join("")}</div>
        ${glossary(c)}
        <div class="center"><a class="btn big" href="#/kuis/${id}">📝 Uji pemahaman: Kuis Latihan</a> ${window.MG ? `<a class="btn big ghost" href="#/bab/${id}/otak">🧠 Hafalkan istilah</a>` : ""}</div>`;
      tc.onclick = (e) => {
        const r = e.target.closest("[data-read]");
        if (r) { e.stopPropagation(); const i = +r.dataset.read; if (!P.read.includes(i)) { P.read.push(i); Profile.addXP(5, "Kartu materi dipahami"); r.textContent = "✅ Sudah paham"; r.classList.add("done"); if (P.read.length === c.cards.length) { confetti(); toast("⭐ Semua materi bab ini selesai!"); } } return; }
        const f = e.target.closest(".flip"); if (f) f.classList.toggle("flipped");
      };
    } else {
      const gs = gamesFor(c), khas = gs.find((g) => g.id === c.khas), others = gs.filter((g) => g !== khas);
      const W = khas && window.DUNIA && DUNIA.of(khas.id);
      const tile = (ic, nm, sub, href, cls) => `<a class="pt ${cls || ""}" href="${href}"><i>${ic}</i><b>${nm}</b><small>${sub}</small></a>`;
      tc.innerHTML = `${khas ? `<div class="khas-hero" style="--sc:${s.color}"><span class="kh-badge">⭐ Game khas bab ini</span><div class="kh-top"><div class="kh-ic">${khas.icon}</div><div><h2>${khas.name}</h2>${W ? `<div class="kh-world">${W.icon} Mekanik: <b>${esc(W.name)}</b></div>` : ""}</div></div><p>${khas.desc}</p>${W ? `<p class="kh-how">🕹️ ${esc(W.how)}</p>` : ""}
        <div class="kh-btns"><a class="btn big" href="#/setup/${khas.id}/${id}${khas.bot ? "/bot" : ""}">▶️ Main${khas.bot ? " (vs bot)" : ""}</a><a class="btn ghost" href="#/setup/${khas.id}/${id}">📱 1 Perangkat</a><a class="btn ghost" href="#/online/${khas.id}/${id}">🌐 Online</a></div></div>` : ""}
        <h3 class="sec">🙋 Latihan Solo</h3><div class="pt-grid">
        ${tile("📝", "Kuis Latihan", `${c.quiz.length} soal · ${P.quiz}%`, `#/kuis/${id}`)}
        ${(c.hots || []).length ? tile("🧠", "Tantangan HOTS", `${c.hots.length} soal sulit`, `#/hots/${id}`, "hot") : ""}
        ${tile("📚", "Bank Soal", `${CONTENT.bankCount ? CONTENT.bankCount(c) : c.quiz.length} soal bab ini`, `#/bank/${id}`, "bank")}
        ${c.sort ? tile("🧩", "Sortir Kilat", "60 detik", `#/sortir/${id}`) : ""}
        ${window.MG ? tile("🎯", "Asah Otak", `${MG.for(c).length} mini game`, `#/bab/${id}/otak`) : ""}
        </div>
        <h3 class="sec">👥 Game Lain untuk Bab Ini <small class="muted">(ketuk untuk detail)</small></h3><div class="gt-grid">${others.map((g) => `<button class="gt" data-g="${g.id}"><i>${g.icon}</i><b>${g.name}</b><small>${g.min}–${g.max} pemain${g.bot ? " · 🤖" : ""}</small></button>`).join("")}</div>`;
      tc.onclick = (e) => { const b = e.target.closest("[data-g]"); if (b) gameSheet(Games.get(b.dataset.g), id); };
    }
  }

  function glossary(c) {
    const T = (c.terms || []).filter((t) => t[0] && t[1]);
    if (!T.length) return "";
    return `<details class="card glos" open><summary><b>📚 Glosarium Istilah (${T.length})</b></summary><input class="glos-q" placeholder="🔎 Cari istilah…"><table class="tbl">${[...T].sort((a, b) => a[0].localeCompare(b[0], "id")).map((t) => `<tr><td><b>${esc(t[0])}</b></td><td>${esc(t[1])}</td></tr>`).join("")}</table></details>`;
  }
  document.addEventListener("input", (e) => {
    if (!e.target.classList.contains("glos-q")) return;
    const q = e.target.value.toLowerCase();
    e.target.parentElement.querySelectorAll("tr").forEach((tr) => (tr.style.display = tr.textContent.toLowerCase().includes(q) ? "" : "none"));
  });
  function playMini(chId, gid) {
    const g = MG.get(gid);
    MG.play({ gid, chId, seed: Math.floor(Math.random() * 1e9), dur: g.dur, solo: true, onDone: (n) => {
      const P = Profile.c(chId), old = P.mg[gid] || 0, nb = n > old;
      if (nb) P.mg[gid] = n;
      Profile.addXP(Math.min(40, Math.round(n / 5)), g.name);
      if (location.hash === `#/bab/${chId}/otak`) chapter(chId, "otak");
      return { best: Math.max(n, old), newBest: nb && n > 0 };
    } });
  }

  /* ---------------- Kuis latihan solo ---------------- */
  function bankPick(id) {
    const c = getCh(id), n = CONTENT.bankCount(c), P = Profile.c(id);
    app.innerHTML = `<div class="crumb"><a href="#/bab/${id}">‹ ${esc(c.title)}</a></div><div class="card center"><div class="big-emoji">📚</div><h2>Bank Soal: ${esc(c.title)}</h2>
      <p>Bab ini punya <b>${n} soal</b>: kuis (${c.quiz.length}), istilah (${(c.tq || []).length}), HOTS (${(c.hots || []).length}), dan soal pengembangan dari kategori, konsep, fakta, tokoh, serta garis waktu (${(c.xq || []).length}).</p>
      ${P.bank ? `<p class="muted small">Skor terbaikmu: ${P.bank}%</p>` : ""}
      <p><b>Berapa soal yang ingin dikerjakan?</b></p><div class="row-btns">${[10, 20, 30, 50].filter((k) => k < n).map((k) => `<a class="btn" href="#/bank/${id}/${k}">${k} soal</a>`).join("")}<a class="btn ghost" href="#/bank/${id}/${n}">Semua (${n})</a></div></div>`;
  }
  function quiz(id, mode, lim) {
    const H = mode === "hots", B = mode === "bank", c = getCh(id);
    const base = H ? c.hots || [] : B ? [...c.quiz, ...(c.tq || []), ...(c.hots || []), ...(c.xq || [])] : c.quiz;
    let qs = shuffle(base.map((q) => ({ ...q, src: c.title })));
    if (B && lim) qs = qs.slice(0, lim);
    const back = H ? "#/hots/" + id : B ? `#/bank/${id}/${lim || qs.length}` : "#/kuis/" + id;
    if (!qs.length) { location.hash = "#/bab/" + id; return; }
    let i = 0, score = 0, streak = 0, chosen = null;
    const draw = () => {
      if (i >= qs.length) {
        const pct = Math.round((score / qs.length) * 100), P = Profile.c(id);
        if (H) { if (pct > P.hots) P.hots = pct; } else if (B) { if (pct > (P.bank || 0)) P.bank = pct; if (qs.length >= 20 && pct > P.quiz) P.quiz = pct; } else if (pct > P.quiz) P.quiz = pct;
        Profile.addXP(score * (H ? 8 : 4) + (pct === 100 ? 20 : 0), H ? "Tantangan HOTS" : B ? "Bank soal" : "Kuis latihan");
        if (pct >= 70) confetti();
        app.innerHTML = `<div class="crumb"><a href="#/bab/${id}">‹ ${esc(c.title)}</a></div><div class="card win"><div class="big-emoji">${pct >= 70 ? "🎉" : "💪"}</div><h2>Skor ${score}/${qs.length} (${pct}%)</h2><p>${pct >= 90 ? "Luar biasa! Kamu menguasai bab ini." : pct >= 70 ? "Bagus! Bintang penguasaan kamu raih." : "Coba baca kartu materi lagi, lalu ulangi kuisnya."}</p><div class="hero-cta center"><a class="btn" href="${back}">Ulangi</a>${!H && (c.hots || []).length ? `<a class="btn ghost" href="#/hots/${id}">🧠 Coba HOTS</a>` : ""}<a class="btn ghost" href="#/bab/${id}/materi">Baca Materi</a></div></div>`;
        return;
      }
      const q = qs[i], rev = chosen !== null;
      app.innerHTML = `<div class="crumb"><a href="#/bab/${id}">‹ ${esc(c.title)}</a></div>
      <div class="quiz-top"><span>Soal ${i + 1}/${qs.length}</span><span>${["", "🟢 Mudah", "🟡 Sedang", "🔴 Sulit", "🧠 HOTS"][q.d]}</span><span>🔥 Combo ${streak}</span><span>⭐ ${score}</span></div>
      <div class="pbar"><i style="width:${(i / qs.length) * 100}%"></i></div>
      <div class="solo-q">${qHTML(q, rev, chosen)}</div>${rev ? `<div class="center"><button class="btn big" id="nx">${i + 1 < qs.length ? "Soal berikutnya ➜" : "Lihat hasil"}</button></div>` : ""}`;
      app.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => { chosen = +b.dataset.i; if (chosen === q.a) { score++; streak++; } else streak = 0; draw(); }));
      const nx = $("#nx"); if (nx) nx.onclick = () => { i++; chosen = null; draw(); };
    };
    draw();
  }
  function qHTML(q, reveal, chosen) {
    return `<div class="qbox"><div class="qtext">${esc(q.q)}</div><div class="opts">${q.o.map((o, i) => `<button class="opt${reveal ? (i === q.a ? " ok" : i === chosen ? " bad" : "") : ""}" ${reveal ? "disabled" : `data-i="${i}"`}><span class="optl">${"ABCD"[i]}</span>${esc(o)}</button>`).join("")}</div>${reveal ? `<div class="expl ${chosen === q.a ? "good" : "badx"}"><b>${chosen === q.a ? "✅ Benar!" : "❌ Kurang tepat."}</b> ${esc(q.e)}</div>` : ""}</div>`;
  }

  /* ---------------- Sortir Kilat solo ---------------- */
  function sortir(id) {
    const c = getCh(id), S = c.sort;
    app.innerHTML = `<div class="crumb"><a href="#/bab/${id}">‹ ${esc(c.title)}</a></div><div class="card center"><div class="big-emoji">🧩</div><h2>Sortir Kilat</h2><p><b>${esc(S.prompt)}</b></p><p class="muted">Ketuk kategori yang tepat untuk setiap kartu. Waktu 60 detik. Jawaban benar beruntun menambah combo.</p><button class="btn big" id="go">Mulai!</button></div>`;
    $("#go").onclick = () => {
      const items = shuffle(S.items);
      let i = 0, pts = 0, ok = 0, combo = 0, t = 60, wrong = [];
      const timer = setInterval(() => { t--; const el = $("#tm"); if (el) el.textContent = t; if (t <= 0) end(); }, 1000);
      const end = () => {
        clearInterval(timer);
        const pct = Math.round((ok / items.length) * 100), P = Profile.c(id);
        if (pct > P.sort) P.sort = pct;
        Profile.addXP(Math.round(pts / 10), "Sortir Kilat");
        if (pct >= 80) confetti();
        app.innerHTML = `<div class="crumb"><a href="#/bab/${id}">‹ ${esc(c.title)}</a></div><div class="card win"><div class="big-emoji">🧩</div><h2>${pts} poin · ${ok}/${items.length} tepat</h2>${wrong.length ? `<h4>Yang perlu dicermati:</h4><ul class="wrong-list">${wrong.map(([it, cat]) => `<li><b>${esc(it)}</b> → ${esc(S.cats[cat])}</li>`).join("")}</ul>` : "<p>Sempurna! Semua kartu tepat.</p>"}<div class="hero-cta center"><a class="btn" href="#/sortir/${id}">Main lagi</a><a class="btn ghost" href="#/bab/${id}">Kembali</a></div></div>`;
      };
      const draw = (fb) => {
        if (i >= items.length) return end();
        const [txt] = items[i];
        app.innerHTML = `<div class="crumb"><a href="#/bab/${id}">‹ ${esc(c.title)}</a></div><div class="quiz-top"><span>⏱️ <b id="tm">${t}</b>s</span><span>Kartu ${i + 1}/${items.length}</span><span>🔥 x${Math.max(1, combo)}</span><span>⭐ ${pts}</span></div>
        <div class="sort-card ${fb || ""}">${esc(txt)}</div><p class="center muted">${esc(S.prompt)}</p>
        <div class="sort-cats">${S.cats.map((k, j) => `<button class="btn cat c${j}" data-c="${j}">${esc(k)}</button>`).join("")}</div>`;
        app.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => {
          const right = +b.dataset.c === items[i][1];
          if (right) { combo++; ok++; pts += 10 * Math.max(1, combo); } else { combo = 0; wrong.push(items[i]); }
          i++; draw(right ? "flash-ok" : "flash-bad");
        }));
      };
      draw();
    };
  }

  /* ---------------- Opsi game (dipakai setup lokal & lobi online) ---------------- */
  function optsHTML(g, chId, vals) {
    return (g.options(chId) || []).map((o) => `<label class="fld"><span>${o.label}</span><select data-opt="${o.id}">${o.choices.map(([v, l]) => `<option value="${v}" ${(vals && vals[o.id] ? vals[o.id] : o.def) === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>`).join("");
  }
  function readOpts(root) { const o = {}; root.querySelectorAll("[data-opt]").forEach((s) => (o[s.dataset.opt] = s.value)); return o; }

  /* ---------------- Arena Bot: pilih bab & game, lawan bot (offline) ---------------- */
  const lastCh = () => (getCh(store.get("ipseru-lastch")) ? store.get("ipseru-lastch") : "pancasila");
  function arena(chId) {
    const c = getCh(chId || lastCh()) || CONTENT.chapters[0];
    const gs = gamesFor(c).filter((g) => g.bot).sort((a, b) => (b.id === c.khas) - (a.id === c.khas) || (b.id === "lcc") - (a.id === "lcc"));
    app.innerHTML = `<div class="crumb"><a href="#/">Beranda</a> › 🤖 Arena Bot</div>
    <section class="card arena-head"><div class="big-emoji">🤖</div><div><h1>Arena Bot</h1><p>Main sendiri kapan saja, bahkan tanpa internet. Pilih materi, pilih game, lalu atur jumlah bot dan tingkat kesulitannya: <b>Mudah</b>, <b>Sedang</b>, <b>Sulit</b>, atau <b>Adaptif</b> (bot menguat saat kamu unggul dan mengendur saat kamu tertinggal). Bot juga bisa ditambahkan di room online.</p>
      <label class="fld"><span>Materi</span><select id="ach">${CONTENT.subjects.map((s) => `<optgroup label="${s.icon} ${esc(s.name)}">${CONTENT.chapters.filter((x) => x.subject === s.id).map((x) => `<option value="${x.id}" ${x.id === c.id ? "selected" : ""}>${x.icon} ${esc(x.title)}</option>`).join("")}</optgroup>`).join("")}</select></label></div></section>
    <div class="game-grid">${gs.map((g) => `<div class="game-card${g.id === c.khas ? " feat" : ""}">${g.id === c.khas ? `<span class="ribbon">⭐ Game Khas</span>` : ""}<div class="gc-ic">${g.icon}</div><h3>${g.name}</h3><p>${g.desc}</p><div class="gc-btns"><a class="btn" href="#/setup/${g.id}/${c.id}/bot">🤖 Lawan Bot</a></div></div>`).join("")}
      <div class="game-card"><div class="gc-ic">⚔️</div><h3>Tanding Cepat 1 vs 1</h3><p>Tujuh soal acak dari semua bab melawan satu bot. Cocok untuk pemanasan singkat.</p><div class="gc-btns"><a class="btn ghost" href="#/bot">Mainkan</a></div></div>
      <div class="game-card"><div class="gc-ic">🎖️</div><h3>LCC Kilat</h3><p>Versi singkat 9 soal melawan dua tim bot (Garuda & Cakra).</p><div class="gc-btns"><a class="btn ghost" href="#/lcc-cepat">Mainkan</a></div></div></div>`;
    $("#ach").onchange = (e) => { store.set("ipseru-lastch", e.target.value); nav(`#/arena/${e.target.value}`); };
  }

  /* ---------------- Bot lawan ---------------- */
  const BOT_NAMES = ["Bima", "Sekar", "Arjuna", "Laras", "Gatot", "Dewi", "Rangga", "Wulan", "Satria", "Kirana"];
  let botPref = store.get("ipseru-bot") || { n: 2, lv: "adaptif" };
  const botLvHTML = (lv) => `<select id="blv">${Object.entries(GK.BOT_LV).map(([k, v]) => `<option value="${k}" ${k === lv ? "selected" : ""}>${{ mudah: "🟢", sedang: "🟡", sulit: "🔴", adaptif: "🧭" }[k]} ${v.n}${k === "adaptif" ? " (menyesuaikan skormu)" : ` (±${Math.round(v.p * 100)}% benar)`}</option>`).join("")}</select>`;
  const makeBots = (nb, lv, start) => [...Array(nb)].map((_, i) => ({ id: "bot" + i, name: "Bot " + BOT_NAMES[i % BOT_NAMES.length], c: start + i, bot: lv }));

  /* ---------------- Setup main 1 perangkat ---------------- */
  function setup(gid, chId, vsBot) {
    const g = Games.get(gid), c = getCh(chId); if (!g || !c) return home();
    if (!avail(g, c)) return nav(`#/bab/${chId}`);
    const hasBot = !!g.bot;
    let nb = hasBot && vsBot ? Math.max(Math.min(botPref.n, g.max - 1), g.min - 1, 1) : 0, lv = botPref.lv;
    let n = vsBot && hasBot ? 1 : Math.max(g.min, Math.min(g.max, 4));
    const saved = store.get("ipseru-names") || [];
    const avs = store.get("ipseru-avs") || [];
    const avOf = (i) => (i === 0 && Profile.d.av) || (avs[i] = avs[i] || AV.rand("lokal" + i + Math.random()));
    const draw = () => {
      const names = [...Array(n)].map((_, i) => saved[i] || (i === 0 && Profile.d.name) || `Pemain ${i + 1}`);
      app.innerHTML = `<div class="crumb"><a href="#/bab/${chId}">‹ ${esc(c.title)}</a></div>
      <div class="card setup"><h2>${g.icon} ${g.name} · 📱 Satu Perangkat</h2><p class="muted">${g.desc}</p>
      <label class="fld"><span>Materi</span><select id="chs">${CONTENT.chapters.filter((x) => avail(g, x)).map((x) => `<option value="${x.id}" ${x.id === chId ? "selected" : ""}>${x.icon} ${esc(x.title)}</option>`).join("")}</select></label>
      ${optsHTML(g, chId, store.get("ipseru-preset", 1))}
      <div class="fld"><span>Pemain manusia (total ${g.min}–${g.max} termasuk bot)</span><div class="stepper"><button class="btn sm" id="minus">−</button><b>${n}</b><button class="btn sm" id="plus">+</button></div></div>
      <p class="muted small">Ketuk avatar untuk mengacak karakter${Profile.d.av ? "" : ", atau <a href=\"#/karakter\">buat karaktermu sendiri</a>"}.</p><div class="names">${names.map((nm, i) => `<label class="name-in"><button type="button" class="av-btn" data-avr="${i}" title="Ganti karakter">${U.av({ name: nm, c: i, av: avOf(i) })}</button><input data-n="${i}" value="${esc(nm)}" maxlength="16"></label>`).join("")}</div>
      ${hasBot ? `<div class="bot-cfg"><div class="fld"><span>🤖 Lawan bot (bisa offline)</span><div class="stepper"><button class="btn sm" id="bminus">−</button><b>${nb}</b><button class="btn sm" id="bplus">+</button></div></div>${nb ? `<label class="fld"><span>Tingkat kesulitan bot</span>${botLvHTML(lv)}</label><div class="names">${makeBots(nb, lv, n).map((b) => `<span class="chip">${U.av(b)}<b>${esc(b.name)}</b></span>`).join("")}</div>` : `<p class="muted small">Main sendirian? Tambahkan bot sebagai lawan. Kesulitan <b>Adaptif</b> menyesuaikan diri dengan skormu.</p>`}</div>` : ""}
      ${n + nb < g.min ? `<p class="warn">Butuh minimal ${g.min} pemain${hasBot ? " (tambahkan bot)" : ""}.</p>` : ""}
      <button class="btn big" id="start" ${n + nb < g.min ? "disabled" : ""}>🚀 Mulai Permainan</button></div>`;
      const keep = () => app.querySelectorAll("[data-n]").forEach((inp) => (saved[+inp.dataset.n] = inp.value.trim()));
      const keepB = () => { const b = $("#blv"); if (b) lv = b.value; };
      app.querySelectorAll("[data-avr]").forEach((b) => (b.onclick = (e) => { e.preventDefault(); const i = +b.dataset.avr; if (i === 0 && Profile.d.av) return nav("#/karakter"); keep(); keepB(); avs[i] = AV.rand(); store.set("ipseru-avs", avs); draw(); }));
      $("#minus").onclick = () => { keep(); keepB(); if (n > (nb ? 1 : g.min)) { n--; draw(); } };
      $("#plus").onclick = () => { keep(); keepB(); if (n + nb < g.max) { n++; draw(); } else if (nb) { nb--; n++; draw(); } };
      if (hasBot) {
        $("#bminus").onclick = () => { keep(); keepB(); if (nb > 0) { nb--; if (n + nb < g.min) n = Math.min(g.max, g.min - nb); draw(); } };
        $("#bplus").onclick = () => { keep(); keepB(); if (n + nb < g.max) nb++; else if (n > 1) { n--; nb++; } draw(); };
        const b = $("#blv"); if (b) b.onchange = keepB;
      }
      $("#chs").onchange = (e) => { keep(); nav(`#/setup/${gid}/${e.target.value}${vsBot ? "/bot" : ""}`); };
      $("#start").onclick = () => {
        keep(); store.set("ipseru-names", saved); store.set("ipseru-avs", avs);
        keepB(); if (nb) { botPref = { n: nb, lv }; store.set("ipseru-bot", botPref); }
        const players = [...app.querySelectorAll("[data-n]")].map((inp, i) => ({ id: "p" + i, name: inp.value.trim() || `Pemain ${i + 1}`, c: i, av: avOf(i) })).concat(makeBots(nb, lv, n));
        Session.start("local", gid, $("#chs").value, players, readOpts(app));
      };
    };
    draw();
  }

  /* ---------------- Sesi permainan ---------------- */
  const Session = (window.Session = {
    mode: null, state: null, awarded: new Set(),
    start(mode, gid, chId, players, opts) {
      const g = Games.get(gid);
      const st = g.init(players, chId, opts);
      st.gid = gid; st.uid = Math.random().toString(36).slice(2); st.v = 1;
      st.host = mode === "online" ? Net.pid : null; st.opts = opts;
      st.bots = Object.fromEntries(players.filter((p) => p.bot).map((p) => [p.id, p.bot]));
      this.mode = mode; this.state = st;
      if (mode === "online") Net.send({ t: "state", state: st });
      if (location.hash !== "#/play") nav("#/play"); else play();
    },
    dispatch(action) {
      if (this.mode === "online" && !Net.isHost) return Net.send({ t: "action", action });
      this.apply(action, this.mode === "online" ? Net.pid : null);
    },
    apply(action, from) {
      if (!this.state) return;
      const g = Games.get(this.state.gid);
      g.reduce(this.state, action, from);
      this.state.v++;
      if (this.mode === "online") Net.send({ t: "state", state: this.state });
      if (location.hash === "#/play") play();
    },
    remote(state) {
      this.mode = "online"; this.state = state;
      if (!state) { if (location.hash === "#/play") nav("#/online"); return; }
      if (location.hash !== "#/play") nav("#/play"); else play();
    },
    exit() {
      if (this.mode === "online") { if (Net.isHost) Net.send({ t: "state", state: null }); this.state = null; nav("#/online"); }
      else { const ch = this.state && this.state.chId; this.state = null; nav(ch ? `#/bab/${ch}` : "#/"); }
    }
  });

  let autoT = null, botT = [];
  /* Bot dijalankan oleh host/perangkat lokal: tiap render menjadwalkan aksi bot berikutnya. */
  function botDrive(st, g, ctx, over) {
    botT.forEach(clearTimeout); botT = [];
    if (over || !ctx.isHost || !g.bot || !st.bots || !Object.keys(st.bots).length) return;
    for (const pid of Object.keys(st.bots)) {
      let r = null;
      try { r = g.bot(st, pid, GK.botP(st, pid)); } catch (e) { console.error("bot", e); }
      if (!r || !r.a) continue;
      const v = st.v, wait = r.at ? r.at - Date.now() : r.d || 1500;
      botT.push(setTimeout(() => { if (Session.state === st && st.v === v) Session.apply(r.a, pid); }, Math.max(250, wait)));
    }
  }
  GK.rerender = () => { if (location.hash === "#/play") play(); };
  function play() {
    const st = Session.state;
    if (!st) return nav(Session.mode === "online" ? "#/online" : "#/");
    const g = Games.get(st.gid), c = getCh(st.chId);
    let root = $("#groot");
    if (!root || root.dataset.uid !== st.uid) {
      app.innerHTML = `<div class="play-top"><div><b>${g.icon} ${g.name}</b> · ${c.icon} ${esc(c.title)} ${Session.mode === "online" ? `<span class="room-pill">🌐 ${Net.code}</span>` : `<span class="room-pill">📱 1 perangkat</span>`}</div><button class="btn sm ghost" id="exit">${Session.mode === "online" && !Net.isHost ? "Ke Lobi" : "Akhiri"}</button></div><div id="groot" data-uid="${st.uid}"></div><div class="center endbar" hidden></div>`;
      $("#exit").onclick = async () => { if (await U.ask("Keluar dari permainan ini?", "Keluar")) Session.exit(); };
      root = $("#groot");
    }
    const ctx = { mode: Session.mode, me: Session.mode === "online" ? Net.pid : null, isHost: Session.mode === "local" || Net.isHost, dispatch: (a) => Session.dispatch(a), bots: st.bots || {} };
    clearTimeout(autoT);
    ctx.auto = (ts, action) => { if (!ctx.isHost) return; clearTimeout(autoT); autoT = setTimeout(() => { if (Session.state === st) Session.dispatch(action); }, Math.max(0, ts - Date.now())); };
    const keepY = window.scrollY, samePhase = root.dataset.phase === st.phase, rk = st.phase + "|" + (st.r ?? st.round ?? "") + "|" + (st.i ?? "") + "|" + (st.turn ?? "") + "|" + (st.pi ?? "") + "|" + (st.bi ?? "");
    const kept = {}, kkey = (el) => el.dataset.keep || el.id;
    let focused = null;
    if (root.dataset.rk === rk) root.querySelectorAll("input,textarea").forEach((el) => {
      const k = kkey(el); if (!k) return;
      kept[k] = el.type === "radio" || el.type === "checkbox" ? el.checked : el.value;
      if (document.activeElement === el) focused = [k, el.selectionStart, el.selectionEnd];
    });
    g.render(root, st, ctx);
    root.querySelectorAll("input,textarea").forEach((el) => {
      const k = kkey(el); if (!k || !(k in kept)) return;
      if (el.type === "radio" || el.type === "checkbox") el.checked = kept[k]; else if (kept[k] !== "") el.value = kept[k];
      if (focused && focused[0] === k) { el.focus(); try { el.setSelectionRange(focused[1], focused[2]); } catch {} }
    });
    root.dataset.rk = rk;
    root.dataset.phase = st.phase;
    window.scrollTo(0, samePhase ? keepY : 0);
    const over = g.isOver(st), bar = $(".endbar");
    botDrive(st, g, ctx, over);
    bar.hidden = !over;
    if (over) {
      if (!Session.awarded.has(st.uid)) {
        Session.awarded.add(st.uid);
        const P = Profile.c(st.chId); P.played++; Profile.d.games++;
        Profile.addXP(30, `Menyelesaikan ${g.name}`); confetti();
      }
      if (st.opts && st.opts.mar && window.MARATON) { MARATON.endbar(bar, st); return; }
      bar.innerHTML = `${Session.mode === "local" || Net.isHost ? `<button class="btn big" id="again">🔁 Main lagi</button>` : ""}<button class="btn big ghost" id="back">${Session.mode === "online" ? "Kembali ke lobi" : "Kembali ke bab"}</button>`;
      const again = $("#again");
      if (again) again.onclick = () => { const s = Session.state; Session.start(Session.mode, s.gid, s.chId, s.players, s.opts || {}); };
      $("#back").onclick = () => Session.exit();
    }
  }

  /* ---------------- Jaringan online ----------------
     Dua jalur dengan antarmuka sama:
     - "server": server.js (SSE) bila tersedia.
     - "p2p"   : WebRTC lewat PeerJS. Perangkat host menjadi "server" room, sehingga
                 situs bisa di-hosting statis (mis. GitHub Pages) dan tetap bisa main online. */
  const qs = new URLSearchParams(location.search);
  // Banyak HP (jaringan seluler/CGNAT, Wi-Fi sekolah) tidak bisa tersambung langsung: siapkan beberapa STUN
  // dan server relay (TURN). Bila proxy IPSeru terpasang, kredensial TURN Cloudflare diambil dari /ice.
  const ICE_BASE = [
    { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302", "stun:stun2.l.google.com:19302"] },
    { urls: "stun:stun.cloudflare.com:3478" },
    { urls: ["turn:eu-0.turn.peerjs.com:3478", "turn:us-0.turn.peerjs.com:3478"], username: "peerjs", credential: "peerjsp" }
  ];
  const PEER_OPTS = (() => { const o = { debug: 0, pingInterval: 4000, config: { iceServers: ICE_BASE.slice(), sdpSemantics: "unified-plan" } }; const x = qs.get("peer"); if (x) { const [h, pt] = x.split(":"); Object.assign(o, { host: h, port: +pt || 9000, path: "/", secure: false }); } return o; })();
  const iceReady = (async () => {
    const px = (window.IPSERU_CFG || {}).proxy; if (!px) return;
    try {
      const c = store.get("ipseru-ice"); let ice = c && c.exp > Date.now() ? c.ice : null;
      if (!ice) { const r = await fetch(px.replace(/\/$/, "") + "/ice", { method: "POST" }); const j = await r.json(); if (j && Array.isArray(j.iceServers) && j.iceServers.length) { ice = j.iceServers; store.set("ipseru-ice", { ice, exp: Date.now() + 6 * 3600e3 }); } }
      if (ice) PEER_OPTS.config.iceServers = ICE_BASE.concat(ice);
    } catch {}
  })();
  const NETERR = /^(network|server-error|socket-error|socket-closed|disconnected)$/;
  const netMsg = (t) => (NETERR.test(t) ? "Tidak bisa menghubungi server penghubung. Periksa internet (matikan VPN/penghemat data) lalu coba lagi." : "Gagal terhubung (" + t + ")");
  const rid = () => Math.random().toString(36).slice(2, 10);
  const newCode = () => Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
  const myAv = () => Profile.d.av || null;
  const cleanName = (n) => String(n || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 16) || "Pemain";
  const Net = (window.Net = {
    code: null, pid: null, token: null, isHost: false, players: [], es: null, available: null, mode: null,
    peer: null, conn: null, conns: {}, room: null, chat: [], unread: 0,
    async post(url, body) {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Gagal terhubung ke server");
      return j;
    },
    async check() {
      if (this.available) return true;
      let srv = false;
      if (/^https?:/.test(location.protocol) && !qs.get("p2p") && !/(\.github\.io|(^|\.)ipseru\.com)$/.test(location.hostname)) { try { const r = await fetch("api/ping", { cache: "no-store" }); srv = r.ok && !!(await r.json()).ok; } catch {} }
      this.mode = srv ? "server" : window.Peer ? "p2p" : null;
      this.available = !!this.mode; return this.available;
    },
    async create(name) {
      if (this.mode === "server") { const j = await this.post("api/create", { name, av: myAv() }); return this.attach({ ...j, mode: "server" }); }
      const code = newCode(), pid = rid();
      await this.p2pHost({ code, pid, token: rid(), name: cleanName(name), players: null, state: null });
    },
    async join(code, name) {
      code = code.toUpperCase().trim();
      if (this.mode === "server") { const j = await this.post("api/join", { code, name, av: myAv() }); return this.attach({ ...j, mode: "server" }); }
      const old = store.get("ipseru-net", 1);
      await this.p2pJoin(code, cleanName(name), old && old.code === code ? old : null);
    },
    attach(j) {
      Object.assign(this, { code: j.code, pid: j.pid, token: j.token, isHost: j.host, mode: j.mode || "server" });
      store.set("ipseru-net", j, 1);
      this.connect(); renderHeader();
    },
    connect() {
      if (this.es) this.es.close();
      this.es = new EventSource(`api/events?code=${this.code}&pid=${this.pid}&token=${this.token}`);
      this.es.onmessage = (e) => this.handle(JSON.parse(e.data));
      this.es.onerror = () => this.status("Koneksi terputus, mencoba ulang…");
      this.es.onopen = () => this.status("");
    },
    status(t) { const s = $("#net-st"); if (s) s.textContent = t; },

    /* ----- P2P: host ----- */
    async p2pHost(saved, tries = 0) {
      await Promise.race([iceReady, new Promise((r) => setTimeout(r, 2500))]);
      return new Promise((ok, bad) => {
        const peer = new Peer("ipseru-" + saved.code, PEER_OPTS);
        let opened = false;
        peer.on("open", () => {
          opened = true; this.peer = peer; this.conns = {};
          this.room = { code: saved.code, host: saved.pid, players: saved.players || [{ id: saved.pid, token: saved.token, name: saved.name, av: myAv() }], state: saved.state || null, voice: {} };
          Object.assign(this, { code: saved.code, pid: saved.pid, token: saved.token, isHost: true, mode: "p2p" });
          this.saveHost(); this.hostLobby(); renderHeader(); ok();
        });
        peer.on("connection", (c) => {
          c.last = Date.now();
          c.on("data", (m) => { c.last = Date.now(); if (m && m.t === "pong") return; this.hostRecv(c, m); });
          c.on("error", () => {});
          c.on("close", () => { for (const [id, x] of Object.entries(this.conns)) if (x === c) { delete this.conns[id]; delete this.room.voice[id]; } this.hostLobby(); });
        });
        peer.on("disconnected", () => { if (this.peer === peer) setTimeout(() => { try { peer.reconnect(); } catch {} }, 1500); });
        peer.on("error", (e) => {
          if (!opened) {
            try { peer.destroy(); } catch {}
            if (e.type === "unavailable-id" && saved.players && tries < 8) return setTimeout(() => this.p2pHost(saved, tries + 1).then(ok, bad), 2500);
            if (e.type === "unavailable-id" && !saved.players) { saved.code = newCode(); return this.p2pHost(saved, tries + 1).then(ok, bad); }
            if (NETERR.test(e.type) && tries < 3) return setTimeout(() => this.p2pHost(saved, tries + 1).then(ok, bad), 2000 * (tries + 1));
            bad(new Error(NETERR.test(e.type) ? netMsg(e.type) : "Gagal membuat room (" + e.type + ")"));
          }
        });
      });
    },
    saveHost() { const R = this.room; store.set("ipseru-net", { mode: "p2p", host: true, code: R.code, pid: this.pid, token: this.token, name: (R.players.find((p) => p.id === this.pid) || {}).name, players: R.players, state: R.state }, 1); },
    hostLobby() {
      const R = this.room; if (!R) return;
      const m = { t: "lobby", host: R.host, players: R.players.map((p) => ({ id: p.id, name: p.name, av: p.av, online: p.id === R.host || !!this.conns[p.id], voice: !!R.voice[p.id] })) };
      this.bcast(m); this.handle(m); this.saveHost();
    },
    bcast(m, except) { for (const [id, c] of Object.entries(this.conns)) if (id !== except && c.open) try { c.send(m); } catch {} },
    hostRecv(c, m) {
      const R = this.room; if (!R || !m) return;
      if (m.t === "hello") {
        let p = m.pid && R.players.find((x) => x.id === m.pid && x.token === m.token);
        if (!p) {
          if (R.players.length >= 12) { c.send({ t: "refused", reason: "Room sudah penuh" }); return setTimeout(() => c.close(), 500); }
          let name = cleanName(m.name); while (R.players.some((x) => x.name.toLowerCase() === name.toLowerCase())) name = name.slice(0, 13) + Math.floor(Math.random() * 90 + 10);
          p = { id: rid(), token: rid(), name }; R.players.push(p);
        }
        p.av = window.AV ? AV.norm(m.av) || undefined : undefined;
        if (this.conns[p.id] && this.conns[p.id] !== c) try { this.conns[p.id].close(); } catch {}
        this.conns[p.id] = c; c.pid = p.id;
        c.send({ t: "welcome", code: R.code, pid: p.id, token: p.token, host: false });
        this.hostLobby();
        if (R.state) c.send({ t: "state", state: R.state });
        return;
      }
      const from = c.pid; if (!from) return;
      this.hostMsg(from, m);
    },
    hostMsg(from, m) {
      const R = this.room, p = R.players.find((x) => x.id === from); if (!p) return;
      if (m.t === "action") { if (from === R.host) return; this.handle({ t: "action", from, action: m.action }); }
      else if (m.t === "state" && from === R.host) { R.state = m.state || null; this.bcast({ t: "state", state: R.state }); this.saveHost(); }
      else if (m.t === "kick" && from === R.host && m.pid !== R.host) { const c = this.conns[m.pid]; if (c) { try { c.send({ t: "closed", reason: "Kamu dikeluarkan dari room oleh host." }); } catch {} setTimeout(() => c.close(), 300); } R.players = R.players.filter((x) => x.id !== m.pid); delete this.conns[m.pid]; delete R.voice[m.pid]; this.hostLobby(); }
      else if (m.t === "leave") { if (from === R.host) { this.bcast({ t: "closed", reason: "Host menutup room." }); return; } R.players = R.players.filter((x) => x.id !== from); const c = this.conns[from]; delete this.conns[from]; delete R.voice[from]; if (c) setTimeout(() => c.close(), 300); this.hostLobby(); }
      else if (m.t === "chat" || m.t === "react") { const out = { t: m.t, from, name: p.name, text: String(m.text || "").slice(0, 200), e: String(m.e || "").slice(0, 8) }; this.bcast(out); this.handle(out); }
      else if (m.t === "voice") { if (m.on) R.voice[from] = 1; else delete R.voice[from]; this.hostLobby(); }
    },

    /* ----- P2P: tamu ----- */
    async p2pJoin(code, name, old, tries = 0) {
      await Promise.race([iceReady, new Promise((r) => setTimeout(r, 2500))]);
      if (this.peer && !this.isHost) { const pr = this.peer; this.peer = null; try { pr.destroy(); } catch {} }
      return new Promise((ok, bad) => {
        const peer = new Peer(PEER_OPTS);
        let done = false, to = null;
        const retry = (why, wait) => { if (done) return; done = true; clearTimeout(to); try { peer.destroy(); } catch {} if (tries < 3) setTimeout(() => this.p2pJoin(code, name, old, tries + 1).then(ok, bad), wait); else bad(new Error(why)); };
        const fail = (msg) => { if (done) return; done = true; clearTimeout(to); try { peer.destroy(); } catch {} bad(new Error(msg)); };
        const go = () => {
          this.status(tries ? "Mencoba lagi (" + (tries + 1) + "/4)…" : "Menghubungi room…");
          const c = peer.connect("ipseru-" + code, { reliable: true });
          to = setTimeout(() => retry("Room tidak merespons. Pastikan kode benar, host masih membuka room, dan kedua perangkat terhubung internet.", 1500), 12000);
          c.on("open", () => c.send({ t: "hello", name, av: myAv(), pid: old && old.pid, token: old && old.token }));
          c.on("error", () => {});
          c.on("data", (m) => {
            this.lastSeen = Date.now();
            if (m && m.t === "ping") { try { c.send({ t: "pong" }); } catch {} return; }
            if (m.t === "welcome") { clearTimeout(to); done = true; this.conn = c; Object.assign(this, { code, pid: m.pid, token: m.token, isHost: false, mode: "p2p" }); store.set("ipseru-net", { mode: "p2p", host: false, code, pid: m.pid, token: m.token, name }, 1); this.status(""); renderHeader(); ok(); }
            else if (m.t === "refused") fail(m.reason);
            else this.handle(m);
          });
          c.on("close", () => { if (this.conn === c && this.code === code) { this.conn = null; this.status("Koneksi ke host terputus, menyambung ulang…"); setTimeout(() => this.reconnect(code, name), 1500); } });
        };
        peer.on("disconnected", () => { if (done && this.peer === peer && !peer.destroyed) setTimeout(() => { try { peer.reconnect(); } catch {} }, 1500); });
        peer.on("error", (e) => {
          if (!done) {
            if (e.type === "peer-unavailable") return tries < 2 ? retry("", 2500) : fail("Kode room tidak ditemukan atau host sedang offline. Minta host membuka layar room lalu coba lagi.");
            if (NETERR.test(e.type)) return retry(netMsg(e.type), 2000 * (tries + 1));
            return fail(netMsg(e.type));
          }
          if (this.code === code && this.peer === peer && (e.type === "peer-unavailable" || NETERR.test(e.type))) setTimeout(() => this.reconnect(code, name), 3000);
        });
        this.peer = peer;
        peer.on("open", go);
      });
    },
    reconnecting: false,
    async reconnect(code, name) {
      if (this.reconnecting || this.code !== code || this.isHost) return;
      this.reconnecting = true;
      for (let i = 0; i < 40 && this.code === code && !this.conn; i++) {
        try { await this.p2pJoin(code, name, { pid: this.pid, token: this.token }); this.status(""); toast("🔌 Tersambung kembali"); break; } catch { await new Promise((r) => setTimeout(r, 3000)); }
      }
      this.reconnecting = false;
    },

    handle(m) {
      if (!m || m.t === "ping" || m.t === "pong") return;
      if (m.t === "lobby") { this.players = m.players; this.isHost = m.host === this.pid; if (location.hash.startsWith("#/online")) lobby(); renderHeader(); Social.sync(); }
      else if (m.t === "state") { if (this.isHost && Session.state && m.state && Session.state.uid === m.state.uid) return; Session.remote(m.state); }
      else if (m.t === "action" && this.isHost) Session.apply(m.action, m.from);
      else if (m.t === "closed") { toast(m.reason || "Room ditutup."); this.leave(true); }
      else if (m.t === "chat") Social.chatIn(m);
      else if (m.t === "react") Social.reactIn(m);
    },
    send(msg) {
      if (this.mode === "p2p") {
        if (this.isHost) return Promise.resolve(this.hostMsg(this.pid, msg));
        if (this.conn && this.conn.open) { try { this.conn.send(msg); } catch (e) { toast("⚠️ Gagal mengirim"); } }
        else toast("⚠️ Belum tersambung ke host");
        return Promise.resolve();
      }
      return this.post("api/send", { code: this.code, pid: this.pid, token: this.token, msg }).catch((e) => toast("⚠️ " + e.message));
    },
    leave(silent) {
      if (!silent && this.code) this.send({ t: "leave" });
      Voice.stop(true);
      if (this.es) this.es.close();
      const pr = this.peer; setTimeout(() => { try { pr && pr.destroy(); } catch {} }, 600);
      Object.assign(this, { code: null, pid: null, token: null, isHost: false, players: [], es: null, peer: null, conn: null, conns: {}, room: null, chat: [], unread: 0 });
      store.del("ipseru-net", 1);
      if (Session.mode === "online") { Session.state = null; Session.mode = null; }
      renderHeader(); Social.sync(); nav("#/online");
    }
  });

  /* ---------------- 🎙️ Voice call (WebRTC mesh) ---------------- */
  const Voice = (window.Voice = {
    on: false, muted: false, stream: null, peer: null, calls: {}, audio: {}, ctx: null, lv: {},
    vid: (pid) => `ipsv-${Net.code}-${pid}`,
    async start() {
      if (this.on || this.starting || !Net.code) return;
      if (!window.Peer) return toast("Voice call tidak tersedia di perangkat ini");
      if (window.isSecureContext === false) return toast("🎙️ Mikrofon hanya bisa dipakai lewat https:// atau aplikasi IPSeru");
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return toast(location.protocol === "file:" ? "🎙️ Perbarui \"Android System WebView\" & Chrome di Play Store agar voice call aktif" : "🎙️ Browser ini tidak mendukung mikrofon. Coba Chrome/Safari terbaru");
      this.starting = true;
      try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false }); }
      catch (e) {
        this.starting = false;
        const n = e && e.name;
        return toast(n === "NotAllowedError" || n === "SecurityError" ? "🎙️ Izin mikrofon ditolak. Buka pengaturan situs/aplikasi → izinkan Mikrofon, lalu coba lagi" : n === "NotFoundError" || n === "OverconstrainedError" ? "🎙️ Mikrofon tidak ditemukan di perangkat ini" : n === "NotReadableError" || n === "AbortError" ? "🎙️ Mikrofon sedang dipakai aplikasi lain (telepon/WA/rekam). Tutup dulu lalu coba lagi" : "🎙️ Mikrofon gagal dibuka (" + (n || "error") + ")");
      }
      this.starting = false;
      this.on = true; this.muted = false;
      try { this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); this.ctx.resume && this.ctx.resume(); } catch {}
      this.meter(Net.pid, this.stream);
      this.openPeer(0);
      Social.sync();
    },
    openPeer(tries) {
      if (!this.on) return;
      const peer = (this.peer = new Peer(this.vid(Net.pid), PEER_OPTS));
      peer.on("open", () => { Net.send({ t: "voice", on: true }); this.connectAll(); });
      peer.on("call", (call) => { if (!this.on) return call.close(); const other = call.peer.split("-").pop(); if (this.calls[other] && this.calls[other].open && Net.pid < other) return call.close(); this.bind(other, call); call.answer(this.stream); });
      peer.on("disconnected", () => { if (this.peer === peer && this.on) setTimeout(() => { try { peer.reconnect(); } catch {} }, 1500); });
      peer.on("error", (e) => {
        if (this.peer !== peer) return;
        if (e.type === "unavailable-id" || (NETERR.test(e.type) && !peer.open)) { try { peer.destroy(); } catch {} if (tries < 6) setTimeout(() => this.openPeer(tries + 1), 2500); else { toast("🎙️ Voice call gagal tersambung. Coba keluar lalu gabung suara lagi"); this.stop(); } }
        else if (e.type !== "peer-unavailable") console.warn("voice", e.type);
      });
    },
    connectAll() {
      if (!this.on || !this.peer || !this.peer.open) return;
      for (const p of Net.players) if (p.id !== Net.pid && p.voice && !this.calls[p.id]) { const call = this.peer.call(this.vid(p.id), this.stream); if (call) this.bind(p.id, call); }
      for (const id of Object.keys(this.calls)) if (!Net.players.some((p) => p.id === id && p.voice)) { try { this.calls[id].close(); } catch {} this.drop(id); }
    },
    bind(id, call) {
      if (this.calls[id] && this.calls[id] !== call) try { this.calls[id].close(); } catch {}
      this.calls[id] = call;
      const watch = () => { const pc = call.peerConnection; if (!pc || pc._ipw) return; pc._ipw = 1; pc.addEventListener("iceconnectionstatechange", () => { if (pc.iceConnectionState === "failed" && this.calls[id] === call) { try { call.close(); } catch {} this.drop(id); if (Net.pid < id) setTimeout(() => this.connectAll(), 2000); } }); };
      watch(); setTimeout(watch, 500);
      call.on("stream", (s) => {
        let a = this.audio[id]; if (!a) { a = this.audio[id] = document.createElement("audio"); a.autoplay = true; a.playsInline = true; document.body.appendChild(a); }
        a.srcObject = s; a.play().catch(() => { this.locked = true; toast("🔈 Ketuk layar sekali untuk mendengar suara teman"); });
        this.meter(id, s); Social.sync();
      });
      call.on("close", () => { if (this.calls[id] === call) this.drop(id); });
      call.on("error", () => { if (this.calls[id] === call) this.drop(id); });
    },
    drop(id) { delete this.calls[id]; if (this.audio[id]) { this.audio[id].srcObject = null; this.audio[id].remove(); delete this.audio[id]; } delete this.lv[id]; Social.sync(); },
    meter(id, s) {
      if (!this.ctx) return;
      try {
        const src = this.ctx.createMediaStreamSource(s), an = this.ctx.createAnalyser(); an.fftSize = 256; src.connect(an);
        const buf = new Uint8Array(an.frequencyBinCount);
        this.lv[id] = () => { an.getByteFrequencyData(buf); let t = 0; for (const v of buf) t += v; return t / buf.length; };
      } catch {}
    },
    toggleMute() { if (!this.stream) return; this.muted = !this.muted; this.stream.getAudioTracks().forEach((t) => (t.enabled = !this.muted)); Social.sync(); },
    stop(silent) {
      if (!this.on) return;
      this.on = false;
      Object.keys(this.calls).forEach((id) => { try { this.calls[id].close(); } catch {} this.drop(id); });
      if (this.stream) this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null; this.lv = {};
      try { this.peer && this.peer.destroy(); } catch {}
      this.peer = null;
      if (!silent && Net.code) Net.send({ t: "voice", on: false });
      Social.sync();
    }
  });
  /* ---- Jaga koneksi online tetap hidup (detak, kembali dari latar belakang, internet pulih) ---- */
  setInterval(() => {
    if (Net.mode !== "p2p" || !Net.code) return;
    if (Net.isHost && Net.room) {
      Net.bcast({ t: "ping" });
      let changed = false;
      for (const [id, c] of Object.entries(Net.conns || {})) if (Date.now() - (c.last || 0) > 35000) { try { c.close(); } catch {} delete Net.conns[id]; delete Net.room.voice[id]; changed = true; }
      if (changed) Net.hostLobby();
      if (Net.peer && Net.peer.disconnected && !Net.peer.destroyed) try { Net.peer.reconnect(); } catch {}
    } else if (Net.conn && Net.lastSeen && Date.now() - Net.lastSeen > 30000) {
      const c = Net.conn; Net.conn = null; try { c.close(); } catch {}
      Net.status("Koneksi ke host lambat, menyambung ulang…"); Net.reconnect(Net.code, (store.get("ipseru-net", 1) || {}).name || "Pemain");
    }
  }, 8000);
  const revive = () => {
    if (Net.mode !== "p2p" || !Net.code) return;
    if (Net.peer && Net.peer.disconnected && !Net.peer.destroyed) try { Net.peer.reconnect(); } catch {}
    if (!Net.isHost && !Net.conn) Net.reconnect(Net.code, (store.get("ipseru-net", 1) || {}).name || "Pemain");
    if (Voice.on && Voice.peer && Voice.peer.disconnected && !Voice.peer.destroyed) try { Voice.peer.reconnect(); } catch {}
    if (Voice.on) Voice.connectAll();
  };
  document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(revive, 400); });
  window.addEventListener("online", () => { toast("🌐 Internet tersambung lagi"); setTimeout(revive, 800); });
  window.addEventListener("offline", () => { if (Net.code) toast("📴 Internet terputus. Permainan online akan tersambung lagi otomatis"); });
  const unlockAudio = () => { if (!Voice.on) return; try { Voice.ctx && Voice.ctx.resume && Voice.ctx.resume(); } catch {} Object.values(Voice.audio).forEach((a) => a.play && a.play().catch(() => {})); Voice.locked = false; };
  ["touchend", "click", "keydown"].forEach((ev) => document.addEventListener(ev, unlockAudio, { passive: true }));
  setInterval(() => {
    if (!Voice.on) return;
    document.querySelectorAll("[data-vp]").forEach((el) => { const f = Voice.lv[el.dataset.vp]; el.classList.toggle("talk", !!f && f() > 18 && !(el.dataset.vp === Net.pid && Voice.muted)); });
  }, 150);

  /* ---------------- 💬 Dok sosial: voice, chat, reaksi ---------------- */
  const REACTS = ["👏", "😂", "🔥", "😮", "❤️", "👍", "🤔", "🎉"];
  const Social = (window.Social = {
    open: false,
    sync() {
      let d = $("#social");
      if (!Net.code) { if (d) d.remove(); return; }
      if (!d) { d = document.createElement("div"); d.id = "social"; document.body.appendChild(d); d.onclick = (e) => this.click(e); }
      if (Voice.on) Voice.connectAll();
      const vp = Net.players.filter((p) => p.voice);
      d.className = "social" + (this.open ? " open" : "");
      d.innerHTML = `<div class="so-panel">${this.open ? `<div class="so-head"><b>💬 Obrolan Room ${esc(Net.code)}</b><button class="so-x" data-so="close">✕</button></div><div class="so-log" id="so-log">${Net.chat.map((m) => `<div class="so-m ${m.from === Net.pid ? "me" : ""}"><b>${esc(m.name)}</b> ${esc(m.text)}</div>`).join("") || `<p class="muted small">Belum ada pesan. Sapa temanmu!</p>`}</div><form class="so-form" id="so-form"><input id="so-in" maxlength="200" placeholder="Tulis pesan…" autocomplete="off"><button class="btn sm">Kirim</button></form>` : ""}</div>
      <div class="so-react">${REACTS.map((e) => `<button data-re="${e}">${e}</button>`).join("")}</div>
      <div class="so-bar">${vp.length ? `<div class="so-voice">${vp.map((p) => `<span class="so-vp" data-vp="${p.id}" title="${esc(p.name)}">${U.av({ name: p.name, c: Net.players.indexOf(p) })}</span>`).join("")}</div>` : ""}
        ${Voice.on ? `<button class="so-b ${Voice.muted ? "off" : "on"}" data-so="mute" title="Bisukan">${Voice.muted ? "🔇" : "🎙️"}</button><button class="so-b end" data-so="hang" title="Keluar dari suara">📞</button>` : `<button class="so-b" data-so="voice" title="Gabung voice call">🎧 <span>Gabung suara</span></button>`}
        <button class="so-b" data-so="chat" title="Obrolan">💬${Net.unread ? `<i class="so-n">${Net.unread}</i>` : ""}</button></div>`;
      const f = $("#so-form");
      if (f) { f.onsubmit = (e) => { e.preventDefault(); const i = $("#so-in"), t = i.value.trim(); if (t) { Net.send({ t: "chat", text: t }); i.value = ""; } i.focus(); }; const lg = $("#so-log"); lg.scrollTop = lg.scrollHeight; }
    },
    click(e) {
      const b = e.target.closest("[data-so],[data-re]"); if (!b) return;
      if (b.dataset.re) return Net.send({ t: "react", e: b.dataset.re });
      const a = b.dataset.so;
      if (a === "voice") Voice.start();
      else if (a === "mute") Voice.toggleMute();
      else if (a === "hang") Voice.stop();
      else if (a === "chat") { this.open = !this.open; Net.unread = 0; this.sync(); if (this.open) setTimeout(() => { const i = $("#so-in"); if (i) i.focus(); }, 50); }
      else if (a === "close") { this.open = false; this.sync(); }
    },
    chatIn(m) {
      Net.chat.push(m); Net.chat = Net.chat.slice(-60);
      if (!this.open && m.from !== Net.pid) { Net.unread++; toast(`💬 ${m.name}: ${m.text}`); }
      const keep = $("#so-in") && $("#so-in").value, foc = document.activeElement && document.activeElement.id === "so-in";
      this.sync(); if (keep) $("#so-in").value = keep; if (foc) $("#so-in").focus();
    },
    reactIn(m) {
      const el = document.createElement("div"); el.className = "float-re";
      el.innerHTML = `<span>${esc(m.e)}</span><small>${esc(m.name)}</small>`;
      el.style.left = 10 + Math.random() * 75 + "vw";
      document.body.appendChild(el); setTimeout(() => el.remove(), 3200);
    }
  });

  /* ---------------- Lobi online ---------------- */
  let pendingJoin = null;
  let lobbyPref = { gid: "piramida", chId: "stratifikasi", opts: {} };
  async function lobby(gid, chId) {
    if (gid) lobbyPref = { gid, chId, opts: {} };
    if (Net.available === null) { app.innerHTML = `<div class="card center">${'<span class="dots"><i></i><i></i><i></i></span>'} Menyiapkan koneksi online…</div>`; await Net.check(); }
    if (!Net.available) {
      app.innerHTML = `<div class="crumb"><a href="#/">Beranda</a></div><div class="card"><h2>🌐 Mode Online tidak tersedia</h2><p>Browser ini tidak mendukung koneksi langsung antarperangkat (WebRTC). Coba buka dengan Chrome, Edge, Firefox, atau Safari versi terbaru. Mode <b>Satu Perangkat</b> dan latihan solo tetap bisa dipakai.</p><a class="btn" href="#/">Kembali</a></div>`;
      return;
    }
    if (!Net.code) {
      const nm = Profile.d.name || "";
      app.innerHTML = `<div class="crumb"><a href="#/">Beranda</a></div><div class="online-grid">
        <div class="card"><h2>🏠 Buat Room</h2><p class="muted">Kamu menjadi host: memilih materi & game, lalu membagikan kode room ke teman.</p><input id="cn" placeholder="Namamu" maxlength="16" value="${esc(nm)}"><button class="btn big" id="cr">Buat Room</button></div>
        <div class="card"><h2>🚪 Gabung Room</h2><p class="muted">Masukkan kode 5 huruf dari host.</p><input id="jc" placeholder="KODE" maxlength="5" class="code-in" value="${esc(pendingJoin || "")}"><input id="jn" placeholder="Namamu" maxlength="16" value="${esc(nm)}"><button class="btn big" id="jb">Gabung</button></div></div>`;
      const busy = (b, on) => { b.disabled = on; b.dataset.l = b.dataset.l || b.textContent; b.textContent = on ? "Menghubungkan…" : b.dataset.l; };
      const saveName = (n) => { if (!Profile.d.name) { Profile.d.name = n; Profile.save(); } };
      $("#cr").onclick = async (e) => { const n = $("#cn").value.trim(); if (!n) return toast("Isi namamu dulu"); busy(e.target, true); try { saveName(n); await Net.create(n); } catch (er) { toast("⚠️ " + er.message); busy(e.target, false); } };
      $("#jb").onclick = async (e) => { const n = $("#jn").value.trim(), c = $("#jc").value.trim(); if (!n || c.length < 5) return toast("Isi kode & nama"); busy(e.target, true); try { saveName(n); await Net.join(c, n); pendingJoin = null; } catch (er) { toast("⚠️ " + er.message); busy(e.target, false); } };
      if (pendingJoin) setTimeout(() => $("#jn").focus(), 50);
      return;
    }
    if (Session.state && Session.mode === "online") return nav("#/play");
    const lch = getCh(lobbyPref.chId) || CONTENT.chapters[0];
    if (!Games.get(lobbyPref.gid) || !avail(Games.get(lobbyPref.gid), lch)) { lobbyPref.gid = (gamesFor(lch).find((x) => x.id === lch.khas) || gamesFor(lch)[0]).id; lobbyPref.opts = {}; }
    const g = Games.get(lobbyPref.gid), nh = Net.players.length, lnb = g.bot ? Math.min(lobbyPref.nb || 0, Math.max(0, g.max - nh)) : 0, n = nh + lnb;
    const url = location.href.split("#")[0], jl = url.split("?")[0] + (qs.get("peer") ? "?peer=" + qs.get("peer") : "") + "#/join/" + Net.code;
    app.innerHTML = `<div class="crumb"><a href="#/">Beranda</a></div>
    <div class="card lobby"><div class="room-code"><small>Kode Room</small><b>${Net.code}</b><span class="muted">Bagikan tautan ini ke teman (bisa dari HP mana pun):</span><div class="share"><input readonly value="${esc(jl)}" id="jl"><button class="btn sm" id="shr">${navigator.share ? "📤 Bagikan" : "📋 Salin"}</button><a class="btn sm ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("Ayo main IPSeru! Masuk room " + Net.code + ": " + jl)}">WhatsApp</a></div></div><div id="net-st" class="muted"></div><p class="muted small">🎧 Ketuk <b>Gabung suara</b> di pojok kanan bawah untuk voice call, 💬 untuk obrolan, dan emoji untuk reaksi.</p>
      <h3>👥 Pemain (${nh}${lnb ? ` + ${lnb} bot` : ""})</h3><div class="lobby-pl">${Net.players.map((p, i) => `<span class="chip ${p.online ? "" : "off"}">${U.av({ name: p.name, c: i, av: p.av })}<b>${esc(p.name)}</b>${p.id === Net.pid ? " (kamu)" : ""}${i === 0 ? " 👑" : ""}${Net.isHost && p.id !== Net.pid ? `<button class="x" data-kick="${p.id}" title="Keluarkan">✕</button>` : ""}</span>`).join("")}</div>
      ${Net.isHost ? `<div class="host-cfg"><label class="fld"><span>Materi</span><select id="lc">${CONTENT.subjects.map((s) => `<optgroup label="${s.icon} ${esc(s.name)}">${CONTENT.chapters.filter((x) => x.subject === s.id).map((x) => `<option value="${x.id}" ${x.id === lobbyPref.chId ? "selected" : ""}>${x.icon} ${esc(x.title)}</option>`).join("")}</optgroup>`).join("")}</select></label>
        <label class="fld"><span>Game</span><select id="lg">${gamesFor(lch).map((x) => `<option value="${x.id}" ${x.id === g.id ? "selected" : ""}>${x.id === lch.khas ? "⭐ " : ""}${x.icon} ${x.name} (${x.min}–${x.max})</option>`).join("")}</select></label><div id="lo">${optsHTML(g, lobbyPref.chId, lobbyPref.opts)}</div>
        ${g.bot ? `<div class="bot-cfg"><div class="fld"><span>🤖 Tambah bot</span><div class="stepper"><button class="btn sm" id="lbm">−</button><b>${lnb}</b><button class="btn sm" id="lbp">+</button></div></div>${lnb ? `<label class="fld"><span>Kesulitan bot</span>${botLvHTML(lobbyPref.lv || "adaptif")}</label>` : ""}</div>` : ""}
        ${n < g.min ? `<p class="warn">Butuh minimal ${g.min} pemain (sekarang ${n}).</p>` : n > g.max ? `<p class="warn">Maksimal ${g.max} pemain.</p>` : ""}
        <button class="btn big" id="ls" ${n < g.min || n > g.max ? "disabled" : ""}>🚀 Mulai untuk semua</button></div>` : `<div class="wait big"><span class="dots"><i></i><i></i><i></i></span> Menunggu host memilih game dan memulai…</div>`}
      <button class="btn ghost sm" id="lv">Keluar room</button></div>`;
    $("#lv").onclick = () => Net.leave();
    $("#shr").onclick = async () => { const t = $("#jl").value; if (navigator.share) { try { await navigator.share({ title: "IPSeru!", text: `Ayo main IPSeru! Kode room ${Net.code}`, url: t }); } catch {} } else { try { await navigator.clipboard.writeText(t); toast("📋 Tautan disalin"); } catch { $("#jl").select(); document.execCommand("copy"); toast("📋 Tautan disalin"); } } };
    app.querySelectorAll("[data-kick]").forEach((b) => (b.onclick = () => Net.send({ t: "kick", pid: b.dataset.kick })));
    if (Net.isHost) {
      const keep = () => (lobbyPref = { gid: $("#lg").value, chId: $("#lc").value, opts: readOpts(app), nb: lnb, lv: $("#blv") ? $("#blv").value : lobbyPref.lv || "adaptif" });
      if ($("#lbm")) { $("#lbm").onclick = () => { keep(); lobbyPref.nb = Math.max(0, lnb - 1); lobby(); }; $("#lbp").onclick = () => { keep(); lobbyPref.nb = Math.min(g.max - nh, lnb + 1); lobby(); }; }
      if ($("#blv")) $("#blv").onchange = keep;
      $("#lg").onchange = () => { keep(); lobbyPref.opts = {}; lobby(); };
      $("#lc").onchange = () => { keep(); const c = getCh(lobbyPref.chId), k = c && Games.get(c.khas); if (k && avail(k, c)) lobbyPref.gid = k.id; lobbyPref.opts = {}; lobby(); };
      app.querySelectorAll("[data-opt]").forEach((el) => (el.onchange = keep));
      $("#ls").onclick = () => {
        keep();
        const players = Net.players.map((p, i) => ({ id: p.id, name: p.name, c: i, av: window.AV ? AV.norm(p.av) || undefined : undefined })).concat(makeBots(lnb, lobbyPref.lv || "adaptif", nh));
        Session.start("online", lobbyPref.gid, lobbyPref.chId, players, lobbyPref.opts);
      };
    }
  }

  /* ---------------- Profil ---------------- */
  function profile() {
    const lv = Profile.level(), d = Profile.d;
    const total = CONTENT.chapters.reduce((s, c) => s + Profile.stars(c.id), 0);
    app.innerHTML = `<div class="crumb"><a href="#/">Beranda</a></div><div class="card prof"><a class="prof-av" href="#/karakter" title="Ubah karakter">${d.av ? `<span class="prof-full" style="background:${AV.bgCol(d.av)}">${AV.svg(d.av, "full")}</span>` : U.av({ name: d.name || "?", c: 4 }, 1)}<span class="btn sm">✏️ ${d.av ? "Ubah" : "Buat"} karakter</span></a><input id="pn" value="${esc(d.name)}" placeholder="Namamu" maxlength="20"><div class="prof-title">Level ${lv} · ${TITLES[Math.min(lv - 1, TITLES.length - 1)]}</div><div class="stats"><div class="stat"><span>Total XP</span><b>${d.xp}</b></div><div class="stat"><span>Bintang</span><b>⭐ ${total}/${CONTENT.chapters.length * 3}</b></div><div class="stat"><span>Game selesai</span><b>${d.games}</b></div></div>
    <h3>Penguasaan Bab</h3><table class="tbl"><tr><th>Bab</th><th>Materi</th><th>Kuis</th><th>HOTS</th><th>Sortir</th><th>Otak</th><th>Main</th><th>Bintang</th></tr>${CONTENT.chapters.map((c) => { const p = Profile.c(c.id); return `<tr><td><a href="#/bab/${c.id}">${c.icon} ${esc(c.title)}</a></td><td>${p.read.length}/${c.cards.length}</td><td>${p.quiz}%</td><td>${p.hots || 0}%</td><td>${p.sort}%</td><td>${Object.keys(p.mg).length}</td><td>${p.played}</td><td>${"★".repeat(Profile.stars(c.id))}${"☆".repeat(3 - Profile.stars(c.id))}</td></tr>`; }).join("")}</table>
    <p class="muted small">⭐ Bintang 1: semua kartu materi dipahami · ⭐ Bintang 2: kuis ≥ 70% · ⭐ Bintang 3: menyelesaikan game multipemain atau sortir ≥ 80%.</p><button class="btn ghost sm" id="reset">Reset progres</button></div>`;
    $("#pn").onchange = (e) => { d.name = e.target.value.trim(); Profile.save(); };
    $("#reset").onclick = async () => { if (await U.ask("Hapus semua XP dan progres di perangkat ini?", "Hapus")) { Profile.d = { name: d.name, av: d.av, xp: 0, ch: {}, games: 0 }; Profile.save(); profile(); } };
  }

  /* ---------------- Kostumisasi karakter ---------------- */
  let karTab = "Badan";
  function karakter() {
    const orig = Profile.d.av ? { ...Profile.d.av } : null;
    let cfg = AV.norm(Profile.d.av) || AV.rand();
    const groups = [...new Set(AV.CATS.map((c) => c.g))];
    const save = () => { Profile.d.av = { ...cfg }; Profile.save(); renderHeader(); };
    const thumbMode = (k) => (["t", "p", "k", "tc", "pc"].includes(k) ? "full" : "head");
    const opt = (c, v) => {
      const on = cfg[c.k] === v, lab = AV.label(c.k, v);
      if (c.c) { const col = c.k === "bg" ? AV.bgCol({ ...cfg, bg: v }) : c.c[v][1]; return `<button class="kar-sw${on ? " on" : ""}" data-k="${c.k}" data-v="${v}" title="${esc(lab)}" style="background:${col}"></button>`; }
      const tm = thumbMode(c.k), t = { ...cfg, [c.k]: v };
      return `<button class="kar-op${on ? " on" : ""} ${tm}" data-k="${c.k}" data-v="${v}" title="${esc(lab)}"><span style="background:${AV.bgCol(t)}">${AV.svg(t, tm)}</span><small>${esc(lab)}</small></button>`;
    };
    const custom = (c) => { const on = cfg[c.k] >= AV.CUSTOM, hex = (AV.colOf(c.k, cfg[c.k]) || "#888888").slice(0, 7); return `<label class="kar-cust${on ? " on" : ""}" title="Warna bebas"><input type="color" data-ck="${c.k}" value="${hex}"><span style="background:${on ? hex : "conic-gradient(#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)"}"></span><small>🎨 Bebas</small></label>`; };
    const draw = () => {
      const keepY = window.scrollY, box = $(".kar-ed"), sx = box ? box.scrollTop : 0;
      app.innerHTML = `<div class="crumb"><a href="#/profil">‹ Profil</a></div>
      <div class="card kar"><div class="kar-prev"><div class="kar-stage" style="background:${AV.bgCol(cfg)}">${AV.svg(cfg, "full")}</div>
        <b class="kar-nm">${esc(Profile.d.name || "Karaktermu")}</b>
        <div class="kar-acts"><button class="btn sm" id="kr">🎲 Acak</button><button class="btn sm ghost" id="ku" ${orig ? "" : "disabled"}>↩️ Batalkan</button><a class="btn sm" href="#/profil">✅ Selesai</a></div>
        <p class="muted small">Tersimpan otomatis dan tampil di semua game, termasuk saat main online.</p></div>
      <div class="kar-side"><div class="kar-tabs">${groups.map((g) => `<button class="${g === karTab ? "on" : ""}" data-tab="${g}">${AV.CATS.find((c) => c.g === g).i} ${g}</button>`).join("")}</div>
      <div class="kar-ed">${AV.CATS.filter((c) => c.g === karTab).map((c) => `<h4>${c.i} ${c.n}: <span>${esc(AV.label(c.k, cfg[c.k]))}</span></h4><div class="kar-opts ${c.c ? "sw" : ""}">${(c.c || c.l).map((_, v) => opt(c, v)).join("")}${c.c && c.k !== "bg" ? custom(c) : ""}</div>`).join("")}</div></div></div>`;
      window.scrollTo(0, keepY); const nb = $(".kar-ed"); if (nb) nb.scrollTop = sx;
      app.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => { karTab = b.dataset.tab; draw(); const e = $(".kar-ed"); if (e) e.scrollTop = 0; }));
      app.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { cfg[b.dataset.k] = +b.dataset.v; save(); draw(); }));
      app.querySelectorAll("[data-ck]").forEach((inp) => (inp.onchange = () => { cfg[inp.dataset.ck] = AV.CUSTOM + parseInt(inp.value.slice(1), 16); cfg = AV.norm(cfg); save(); draw(); }));
      $("#kr").onclick = () => { cfg = AV.rand(); save(); draw(); };
      $("#ku").onclick = () => { if (orig) { cfg = AV.norm(orig); save(); draw(); } };
    };
    if (!Profile.d.av) save();
    draw();
  }
  route(/^\/karakter$/, karakter);

  route(/^\/bab\/(\w+)\/materi$/, (id) => chapter(id, "materi"));
  route(/^\/bab\/(\w+)\/otak$/, (id) => chapter(id, "otak"));
  route(/^\/bab\/(\w+)$/, (id) => chapter(id));
  route(/^\/kuis\/(\w+)$/, (id) => quiz(id));
  route(/^\/hots\/(\w+)$/, (id) => quiz(id, "hots"));
  route(/^\/bank\/(\w+)$/, bankPick);
  route(/^\/bank\/(\w+)\/(\d+)$/, (id, n) => quiz(id, "bank", +n));
  route(/^\/sortir\/(\w+)$/, sortir);
  route(/^\/setup\/(\w+)\/(\w+)$/, (g, c) => setup(g, c));
  route(/^\/setup\/(\w+)\/(\w+)\/bot$/, (g, c) => setup(g, c, true));
  route(/^\/arena$/, () => arena());
  route(/^\/arena\/(\w+)$/, (c) => arena(c));
  route(/^\/online\/(\w+)\/(\w+)$/, (g, c) => lobby(g, c));
  route(/^\/online$/, () => lobby());
  route(/^\/join\/(\w+)$/, (c) => { pendingJoin = c.toUpperCase(); if (Net.code === pendingJoin) pendingJoin = null; nav("#/online"); });
  route(/^\/play$/, play);
  route(/^\/bot$/, () => SoloGames.start("bot"));
  route(/^\/lcc$/, () => nav(`#/setup/lcc/${lastCh()}/bot`));
  route(/^\/lcc-cepat$/, () => SoloGames.start("lcc"));
  route(/^\/profil$/, profile);
  route(/^\/$/, home);

  /* ---------------- Ekstensi (hub.js: Putar Acak & Maraton) ---------------- */
  window.APP = { Profile, store, nav, route, Session, toast, confetti, sheet, avail, gamesFor, makeBots, botLvHTML, optsHTML, readOpts, lastCh, chRow, get botPref() { return botPref; }, set botPref(v) { botPref = v; store.set("ipseru-bot", v); }, el: app };
  (window.APP_EXT || []).forEach((f) => { try { f(window.APP); } catch (e) { console.error(e); } });

  /* ---------------- Mulai ---------------- */
  const savedNet = store.get("ipseru-net", 1);
  renderHeader();
  if (savedNet) {
    Net.check().then(async (ok) => {
      if (!ok) return;
      try {
        if (savedNet.mode === "p2p" && savedNet.host) { await Net.p2pHost(savedNet); if (savedNet.state) Session.remote(savedNet.state); }
        else if (savedNet.mode === "p2p") await Net.p2pJoin(savedNet.code, savedNet.name, savedNet);
        else if (Net.mode === "server") Net.attach(savedNet);
      } catch (e) { store.del("ipseru-net", 1); toast("⚠️ Room sebelumnya tidak dapat dipulihkan"); }
    });
  }
  go();
})();
