/* =========================================================
   IPSeru! — Mesin game multipemain
   Setiap game: init(players, chapterId, opts) -> state
                reduce(state, action, from) -> mengubah state (from = id pemain online, null = lokal)
                render(root, state, ctx)
   State hanya diubah oleh host (atau perangkat lokal), lalu disiarkan ke pemain lain.
   ========================================================= */
(function () {
  const U = (window.U = {
    esc(s) { return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); },
    shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    pick(a) { return a[Math.floor(Math.random() * a.length)]; },
    ch(id) { return CONTENT.chapters.find((c) => c.id === id); },
    subj(id) { return CONTENT.subjects.find((s) => s.id === id); },
    norm(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, ""); },
    COLORS: ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7", "#ec4899", "#14b8a6", "#f97316", "#6366f1", "#84cc16", "#06b6d4", "#e11d48"],
    av(p, big) { if (p.av && !p.bot && window.AV) return `<span class="av avs${big ? " big" : ""}" style="background:${AV.bgCol(p.av)}" title="${U.esc(p.name || "")}">${AV.svg(p.av, "head")}</span>`; return `<span class="av${big ? " big" : ""}" style="background:${U.COLORS[(p.c || 0) % 12]}">${p.bot || /^🤖/.test(p.name || "") ? "🤖" : U.esc([...(p.name || "?").trim()][0] || "?").toUpperCase()}</span>`; },
    pname(st, id) { const p = st.players.find((x) => x.id === id); return p ? p.name : "?"; },
    player(st, id) { return st.players.find((x) => x.id === id); },
    ask(msg, okLabel) {
      return new Promise((res) => {
        const d = document.createElement("div"); d.className = "modal";
        d.innerHTML = `<div class="modal-box"><p>${U.esc(msg)}</p><div class="modal-btns"><button class="btn ghost" data-no>Batal</button><button class="btn" data-yes>${U.esc(okLabel || "Ya")}</button></div></div>`;
        const done = (v) => { d.remove(); res(v); };
        d.querySelector("[data-no]").onclick = () => done(false);
        d.querySelector("[data-yes]").onclick = () => done(true);
        d.onclick = (e) => { if (e.target === d) done(false); };
        document.body.appendChild(d); d.querySelector("[data-yes]").focus();
      });
    },
    chip(st, id, extra) { const p = U.player(st, id); return `<span class="chip">${U.av(p)}<b>${U.esc(p.name)}</b>${extra || ""}</span>`; }
  });

  /* ---------- Bank soal & komponen bersama ---------- */
  function qPool(chId) {
    const ch = U.ch(chId);
    /* Hanya soal bab ini: bank kuis + soal istilah dari glosarium bab ini. */
    return [...ch.quiz.map((q, i) => ({ ...q, key: chId + ":" + i, src: ch.title })), ...(ch.tq || []).map((q, i) => ({ ...q, key: chId + ":t" + i, src: ch.title + " · Istilah" })), ...(ch.hots || []).map((q, i) => ({ ...q, key: chId + ":h" + i, src: ch.title + " · HOTS" })), ...(ch.xq || []).map((q, i) => ({ ...q, key: chId + ":t" + "x" + i, src: ch.title + " · Bank soal" }))];
  }
  function drawQ(st, chId, level) {
    const pool = qPool(chId);
    let cand = pool.filter((q) => !st.used.includes(q.key));
    if (!cand.length) { st.used = []; cand = pool; }
    const own = (q) => !q.key.includes(":t");
    /* Soal HOTS (d:4) hanya keluar di level Sulit/HOTS agar permainan santai tetap ringan. */
    const lv = (q) => (!level ? q.d !== 4 : level >= 3 ? q.d >= 3 : q.d === level);
    const tries = [(q) => own(q) && lv(q), lv, (q) => own(q) && q.d !== 4, () => true];
    for (const f of tries) { const c = cand.filter(f); if (c.length) { const q = U.pick(c); st.used.push(q.key); return q; } }
  }
  function questionHTML(q, { can, chosen, reveal }) {
    return `<div class="qbox"><div class="qsrc">📚 ${U.esc(q.src)}</div><div class="qtext">${U.esc(q.q)}</div><div class="opts">${q.o
      .map((o, i) => {
        let cls = "opt";
        if (reveal) { if (i === q.a) cls += " ok"; else if (i === chosen) cls += " bad"; }
        return `<button class="${cls}" ${can && !reveal ? `data-act="answer" data-i="${i}"` : "disabled"}><span class="optl">${"ABCD"[i]}</span>${U.esc(o)}</button>`;
      })
      .join("")}</div>${reveal ? `<div class="expl ${chosen === q.a ? "good" : "badx"}"><b>${chosen === q.a ? "✅ Benar!" : "❌ Kurang tepat."}</b> ${U.esc(q.e)}</div>` : ""}</div>`;
  }
  const TIER_PTS = [10, 7, 5, 3, 2, 1];
  function tierOf(i) { let t = 0, c = 0; while (c <= i) { t++; c += t; } return t - 1; }
  /* Piramida peringkat: 1 orang di puncak, 2 di tingkat kedua, 3 di tingkat ketiga, dst. */
  function pyramidHTML(rows, opts = {}) {
    let html = `<div class="pyr">`, i = 0, t = 0;
    while (i < rows.length) {
      const slice = rows.slice(i, i + t + 1);
      html += `<div class="pyr-tier tier${Math.min(t, 5)}"><div class="pyr-lbl">Tingkat ${t + 1}${opts.tierPts ? ` · +${TIER_PTS[Math.min(t, 5)]} poin` : ""}</div><div class="pyr-row">${slice
        .map((r) => `<div class="pyr-slot">${t === 0 && r.p.av && !r.p.bot && window.AV ? `<span class="pyr-champ" style="background:${AV.bgCol(r.p.av)}">${AV.svg(r.p.av, "full")}</span>` : U.av(r.p)}<div class="pyr-name">${U.esc(r.p.name)}</div>${r.sub ? `<div class="pyr-sub">${r.sub}</div>` : ""}<div class="pyr-pts">${r.pts}</div></div>`)
        .join("")}</div></div>`;
      i += t + 1; t++;
    }
    return html + `</div>`;
  }
  U.pyramidHTML = pyramidHTML;
  const isHostAct = (st, from) => !from || !st.host || from === st.host;
  const can = (ctx, pid) => !(ctx.bots && ctx.bots[pid]) && (ctx.mode === "local" || ctx.me === pid);
  /* ---------- Bot: tingkat kesulitan & jawaban ---------- */
  const BOT_LV = { mudah: { n: "Mudah", p: 0.4, s: 1.5 }, sedang: { n: "Sedang", p: 0.65, s: 1 }, sulit: { n: "Sulit", p: 0.85, s: 0.7 }, adaptif: { n: "Adaptif", p: 0.62, s: 1 } };
  const botRand = (key) => { let h = 2166136261; for (const ch of String(key)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 2246822507); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  /* Peluang benar bot. Adaptif: bot melambat saat memimpin dan menguat saat tertinggal dari manusia terbaik. */
  function botP(st, pid) {
    const lv = (st.bots || {})[pid] || "sedang";
    if (lv !== "adaptif") return BOT_LV[lv] ? BOT_LV[lv].p : 0.65;
    const sc = (id) => (st.totals && Object.keys(st.totals).length ? st.totals[id] || 0 : st.pos ? st.pos[id] || 0 : 0);
    const hum = st.players.filter((p) => !st.bots[p.id]);
    if (!hum.length) return 0.62;
    const h = Math.max(...hum.map((p) => sc(p.id))), b = sc(pid), gap = (h - b) / Math.max(Math.abs(h), Math.abs(b), 10);
    return Math.max(0.3, Math.min(0.92, 0.62 + gap * 0.3));
  }
  /* Jawaban bot untuk soal pilihan ganda q (benar dengan peluang p; key = pengacak tetap) */
  function botAns(q, p, key) { const n = q.o.length, r = botRand(key + "|a"); if (r < p) return q.a; const w = [...Array(n).keys()].filter((i) => i !== q.a); return w[Math.floor(botRand(key + "|w") * w.length)]; }
  const botSpeed = (st, pid) => (BOT_LV[(st.bots || {})[pid]] || BOT_LV.sedang).s;
  /* ---------- Quest aksi (perahu kertas, sebut kata, pantun, dst.) ---------- */
  function chTerms(ch) {
    const s = new Set();
    (ch.terms || []).forEach((w) => s.add(w[0]));
    (ch.words || []).forEach((w) => s.add(w[0]));
    (ch.match || []).forEach((m) => s.add(m[0]));
    ch.pairs.forEach((p) => { s.add(p[0]); s.add(p[1]); });
    return [...s];
  }
  function fillCh(t, ch) {
    const F = CONTENT.fill || { huruf: ["B", "K", "M", "S"], warna: ["merah"] }, terms = chTerms(ch);
    return t.replace(/\{huruf\}/g, () => U.pick(F.huruf)).replace(/\{warna\}/g, () => U.pick(F.warna)).replace(/\{bab\}/g, ch.title).replace(/\{kata\}/g, () => U.pick(terms));
  }
  function drawChallenge(st, chId, f = {}) {
    const ch = U.ch(chId);
    let pool = [...(ch.challenges || []).map((c, i) => ({ ...c, key: chId + "#" + i, own: true })), ...(CONTENT.challenges || []).map((c, i) => ({ ...c, key: "g#" + i }))];
    if (window.MG) Object.keys(MG.CATS).forEach((cat) => { if (MG.for(ch).some((g) => g.cat === cat)) pool.push({ type: "mini", cat, key: "mini#" + cat, t: "", unit: "poin", own: true }); });
    if (f.types) pool = pool.filter((c) => f.types.includes(c.type));
    if (f.noTool) pool = pool.filter((c) => !c.tool);
    if (f.only === "kata") pool = pool.filter((c) => ["list", "memory", "nearest", "mini"].includes(c.type));
    if (f.only === "aksi") pool = pool.filter((c) => ["count", "time", "jury"].includes(c.type));
    if (!pool.length) pool = (CONTENT.challenges || []).filter((c) => c.type === "list").map((c, i) => ({ ...c, key: "gl#" + i }));
    st.usedCh = st.usedCh || [];
    let cand = pool.filter((c) => !st.usedCh.includes(c.key));
    if (!cand.length) { st.usedCh = []; cand = pool; }
    const own = cand.filter((c) => c.own);
    const c = own.length && Math.random() < 0.45 ? U.pick(own) : U.pick(cand);
    st.usedCh.push(c.key);
    const out = { ...c, t: fillCh(c.t, ch) };
    if (c.type === "mini") { const g = MG.get(window.GK.miniPick(st, chId, c.cat)); out.mg = g.id; out.dur = g.dur; out.t = `Mini game ${g.icon} ${g.name}: ${g.desc}`; }
    if (c.type === "memory") out.words = U.shuffle(chTerms(ch)).slice(0, 10);
    if (/\{bab\}|\{kata\}/.test(c.t)) out.ref = chTerms(ch).slice(0, 18);
    return out;
  }
  const TYPE_LBL = { count: "🔢 Hitung hasil", list: "📝 Sebanyak-banyaknya", time: "⏱️ Stopwatch", jury: "🎭 Tampil & dinilai", nearest: "🎯 Tebak terdekat", memory: "🧠 Daya ingat", mini: "🕹️ Mini game otak" };
  const waitMsg = (txt) => `<div class="wait"><span class="dots"><i></i><i></i><i></i></span> ${txt}</div>`;

  const Games = (window.Games = { list: [], get(id) { return this.list.find((g) => g.id === id); }, register(g) { this.list.push(g); } });

  /* =========================================================
     1. PIRAMIDA QUEST — roleplay stratifikasi 3 medan
     ========================================================= */
  const LV = { 1: { n: "Mudah", pts: 5, i: "🟢" }, 2: { n: "Sedang", pts: 8, i: "🟡" }, 3: { n: "Sulit", pts: 12, i: "🔴" } };
  const CASTES = [
    { n: "Brahmana", i: "📿", d: "pemuka agama" },
    { n: "Ksatria", i: "⚔️", d: "bangsawan & prajurit" },
    { n: "Waisya", i: "⚖️", d: "pedagang & petani" },
    { n: "Sudra", i: "🧺", d: "pekerja kasar" }
  ];
  const CLASSES = { atas: { n: "Kelas Atas", i: "💎", b: 4 }, tengah: { n: "Kelas Menengah", i: "🏠", b: 2 }, bawah: { n: "Kelas Bawah", i: "🛖", b: 0 } };
  const HEIR = 3;
  const MEDAN = {
    tertutup: {
      name: "Masyarakat Kasta", tag: "Stratifikasi Tertutup", icon: "🏯", color: "#b45309",
      story: "Kamu terlahir di sebuah kerajaan kuno. Lapisanmu ditentukan sejak lahir dan TIDAK bisa berubah. Sekeras apa pun usahamu, posisimu di piramida dikunci oleh kasta.",
      rules: ["Kasta dikocok sekali di awal medan dan berlaku sampai medan selesai.", "Piramida diurutkan berdasarkan KASTA lebih dulu; skor quest hanya berpengaruh di dalam kasta yang sama.", "Kasta Sudra hanya boleh mengambil quest Mudah atau Sedang (akses pendidikan dibatasi).", "Tidak ada mobilitas vertikal antarkasta."],
      reflect: "Dalam stratifikasi tertutup, status bersifat ascribed (diperoleh sejak lahir). Contohnya sistem kasta Hindu tradisional di India atau politik apartheid di Afrika Selatan (1948–1994). Susunan masyarakat sangat stabil, tetapi kelompok bawah kehilangan motivasi karena usaha tidak mengubah posisi.",
      discuss: "Bagaimana rasanya menjawab benar tetapi tetap di posisi yang sama? Apakah masih ada praktik 'tertutup' di sekitar kita hari ini (misalnya diskriminasi atau nepotisme)?"
    },
    terbuka: {
      name: "Kota Meritokrasi", tag: "Stratifikasi Terbuka", icon: "🏙️", color: "#0284c7",
      story: "Selamat datang di Kota Meritokrasi. Semua mulai dari garis start yang sama. Posisimu ditentukan oleh prestasi di setiap quest: bisa naik, bisa juga turun!",
      rules: ["Tidak ada kasta, kelas, atau warisan: semua setara di awal.", "Pilih tingkat quest: Mudah (5), Sedang (8), atau Sulit (12). Jawaban salah = 0.", "Piramida disusun murni dari skor quest ronde itu (skor seri diundi).", "Status (atas/menengah/bawah) dihitung ulang setiap ronde sesuai prestasi."],
      reflect: "Dalam stratifikasi terbuka, status diraih lewat usaha (achieved status) sehingga mobilitas vertikal tinggi. Inilah cita-cita masyarakat demokratis modern. Namun di dunia nyata, garis start jarang benar-benar sama. Itu yang akan terasa di medan campuran.",
      discuss: "Apakah sistem yang 100% berdasarkan prestasi pasti adil? Apa yang dibutuhkan agar setiap orang benar-benar punya kesempatan yang sama?"
    },
    campuran: {
      name: "Indonesia Modern", tag: "Stratifikasi Campuran", icon: "🏘️", color: "#7c3aed",
      story: "Inilah masyarakat campuran: siapa pun boleh naik, tetapi latar belakang tetap memberi keuntungan. Kelas sosial dan status pewaris dikocok: ada yang start di depan, ada yang di belakang.",
      rules: ["Kelas sosial dikocok: Atas (+4 tiap quest), Menengah (+2), Bawah (+0). Bonus ini menggambarkan akses les, gizi, dan koneksi.", "Pewaris dikocok terpisah: skill pasif +3 poin tiap ronde (warisan modal, nama besar, jaringan).", "Piramida disusun dari skor quest + bonus.", "Mobilitas: Kelas Bawah yang masuk 3 besar naik ke Menengah; Menengah yang jadi juara naik ke Atas; Kelas Atas yang jatuh ke tingkat terbawah turun ke Menengah."],
      reflect: "Stratifikasi campuran memadukan unsur tertutup (warisan, keturunan) dan terbuka (prestasi). Mobilitas tetap mungkin, tetapi yang lahir dengan privilese punya peluang lebih besar. Karena itu negara membuat program afirmasi seperti KIP Kuliah, beasiswa, dan jaminan sosial untuk menyamakan garis start.",
      discuss: "Siapa yang paling diuntungkan di medan ini? Kebijakan apa yang bisa membuat pemain kelas bawah punya peluang yang sama?"
    }
  };
  function pqMedan(st) { return st.medans[st.mi]; }
  function pqRole(st, pid) {
    const r = st.roles[pid] || {}, m = pqMedan(st);
    if (m === "tertutup") { const c = CASTES[r.caste]; return `<span class="role r-caste${r.caste}">${c.i} ${c.n}</span>`; }
    if (m === "campuran") { const c = CLASSES[r.cls]; return `<span class="role r-${r.cls}">${c.i} ${c.n}</span>${r.heir ? `<span class="role r-heir">👑 Pewaris</span>` : ""}`; }
    const lab = { setara: "🙂 Warga Setara", atas: "💎 Atas", tengah: "🏠 Menengah", bawah: "🛖 Bawah" }[r.status || "setara"];
    return `<span class="role r-${r.status || "setara"}">${lab}</span>`;
  }
  function pqSetupMedan(st) {
    const m = pqMedan(st), ids = U.shuffle(st.players.map((p) => p.id)), n = ids.length;
    st.roles = {}; st.phase = "intro"; st.round = 0; st.prevTier = null; st.results = null; st.mob[st.mi] = 0;
    if (m === "tertutup") ids.forEach((id, i) => (st.roles[id] = { caste: Math.min(tierOf(i), 3) }));
    if (m === "terbuka") ids.forEach((id) => (st.roles[id] = { status: "setara" }));
    if (m === "campuran") {
      const na = Math.max(1, Math.round(n * 0.2)), nb = Math.max(1, Math.round(n * 0.4));
      ids.forEach((id, i) => (st.roles[id] = { cls: i < na ? "atas" : i >= n - nb ? "bawah" : "tengah" }));
      U.shuffle(ids).slice(0, Math.max(1, Math.floor(n / 3))).forEach((id) => (st.roles[id].heir = true));
    }
  }
  function pqStartRound(st) {
    st.round++; st.turn = 0; st.rd = {}; st.phase = "choose";
    const ids = st.players.map((p) => p.id), k = (st.round - 1) % ids.length;
    st.order = ids.slice(k).concat(ids.slice(0, k));
    st.act = null;
    if (st.mix && st.round % 2 === 0) { st.act = drawChallenge(st, st.chId, { types: ["count", "list", "mini"] }); st.actv = {}; st.phase = "action"; }
  }
  /* Waktu quest aksi dibagi tidak merata: cermin akses yang timpang */
  function pqTime(st, pid) {
    const m = pqMedan(st), r = st.roles[pid] || {};
    if (m === "tertutup") return r.caste === 3 ? [0.5, "🖐️ satu tangan saja"] : r.caste === 2 ? [0.75, ""] : [1, ""];
    if (m === "campuran") return r.cls === "bawah" ? [0.5, ""] : r.cls === "tengah" ? [0.75, ""] : [1, ""];
    return [1, ""];
  }
  const ACT_BASE = [12, 10, 8, 6, 5, 4, 3, 2, 1];
  function pqActScore(st, vals) {
    const ids = st.players.map((p) => p.id), v = (id) => Math.max(0, +vals[id] || 0);
    const sorted = [...ids].sort((a, b) => v(b) - v(a));
    ids.forEach((id) => {
      const rank = sorted.findIndex((x) => v(x) === v(id));
      st.rd[id] = { act: true, val: v(id), base: v(id) > 0 ? ACT_BASE[Math.min(rank, 8)] : 0, correct: v(id) > 0 };
    });
  }
  function pqAllowed(st, pid) { return pqMedan(st) === "tertutup" && st.roles[pid].caste === 3 ? [1, 2] : [1, 2, 3]; }
  function pqCompute(st) {
    const m = pqMedan(st), n = st.players.length;
    const rows = st.players.map((p) => {
      const r = st.rd[p.id], base = r.act ? r.base : r.correct ? LV[r.lv].pts : 0, parts = [];
      let bonus = 0;
      if (m === "campuran") {
        const cb = CLASSES[st.roles[p.id].cls].b;
        if (cb) { bonus += cb; parts.push(`+${cb} kelas`); }
        if (st.roles[p.id].heir) { bonus += HEIR; parts.push(`+${HEIR} warisan`); }
      }
      return { id: p.id, base, bonus, parts, score: base + bonus, lv: r.lv, act: r.act, val: r.val, correct: r.correct, rnd: Math.random() };
    });
    rows.sort((a, b) => (m === "tertutup" ? st.roles[a.id].caste - st.roles[b.id].caste : 0) || b.score - a.score || a.rnd - b.rnd);
    const lastTier = tierOf(n - 1), ins = [], name = (id) => `<b>${U.esc(U.pname(st, id))}</b>`;
    rows.forEach((r, i) => {
      r.tier = tierOf(i); r.pts = TIER_PTS[Math.min(r.tier, 5)];
      st.totals[r.id] = (st.totals[r.id] || 0) + r.pts;
      st.medanPts[st.mi][r.id] = (st.medanPts[st.mi][r.id] || 0) + r.pts;
    });
    if (m === "tertutup") {
      let found = null;
      for (const lo of rows) for (const hi of rows) if (!found && st.roles[lo.id].caste > st.roles[hi.id].caste && lo.base > hi.base) found = [lo, hi];
      if (found) {
        const [lo, hi] = found;
        ins.push(`😤 ${name(lo.id)} (${CASTES[st.roles[lo.id].caste].n}) meraih <b>${lo.base}</b> poin quest, lebih tinggi dari ${name(hi.id)} (${CASTES[st.roles[hi.id].caste].n}) yang hanya <b>${hi.base}</b>. Tapi ${name(lo.id)} tetap berada di bawah! Di sistem tertutup, posisi ditentukan kelahiran (<i>ascribed status</i>), bukan prestasi.`);
      } else ins.push(`🔒 Perhatikan: susunan piramida sama persis dengan susunan kasta. Skor quest hanya mengubah urutan di dalam kasta yang sama.`);
      if (st.round > 1) ins.push(`🧱 Ronde ke-${st.round} dan tidak ada satu pun pemain yang berpindah kasta. Inilah ciri utama stratifikasi tertutup: mobilitas vertikal nyaris nol.`);
    }
    if (m === "terbuka") {
      const top = rows[0];
      ins.push(top.score > 0 ? `🏆 ${name(top.id)} memuncaki piramida ${top.act ? `lewat quest aksi (${top.val} ${U.esc(st.act.unit || "")})` : `dengan menjawab benar soal <b>${LV[top.lv].n}</b>`}. Posisi ini diraih lewat usaha: <i>achieved status</i>.` : `🎲 Tidak ada yang menjawab benar. Semua skor seri sehingga posisi diundi. Dalam masyarakat nyata, keberuntungan juga kadang berperan!`);
      if (st.prevTier) {
        let c = 0;
        rows.forEach((r) => {
          const a = st.prevTier[r.id];
          if (a === undefined || c >= 3) return;
          if (r.tier < a) { ins.push(`📈 ${name(r.id)} naik dari tingkat ${a + 1} ke tingkat ${r.tier + 1}: <b>mobilitas vertikal naik</b> (social climbing).`); c++; st.mob[st.mi]++; }
          else if (r.tier > a) { ins.push(`📉 ${name(r.id)} turun dari tingkat ${a + 1} ke tingkat ${r.tier + 1}: <b>mobilitas vertikal turun</b> (social sinking). Di sistem terbuka, posisi tidak dijamin selamanya.`); c++; st.mob[st.mi]++; }
        });
      }
      const risk = rows.find((r) => r.lv === 3 && !r.correct);
      if (risk) ins.push(`⚠️ ${name(risk.id)} berani mengambil quest Sulit tapi gagal. Sistem terbuka memberi peluang besar, sekaligus risiko.`);
      rows.forEach((r) => (st.roles[r.id].status = r.tier === 0 ? "atas" : r.tier === lastTier && lastTier > 0 ? "bawah" : "tengah"));
    }
    if (m === "campuran") {
      let found = null;
      for (const hi of rows) for (const lo of rows) if (!found && hi.score > lo.score && lo.base > hi.base && hi.bonus > lo.bonus) found = [hi, lo];
      if (found) {
        const [hi, lo] = found;
        ins.push(`🎩 ${name(hi.id)} mengungguli ${name(lo.id)} berkat bonus <b>${hi.parts.join(", ")}</b>, padahal skor quest-nya lebih rendah (${hi.base} vs ${lo.base}). Inilah <i>privilese</i>: warisan dan kelas memberi garis start lebih depan.`);
      }
      const heirs = rows.filter((r) => st.roles[r.id].heir && st.roles[r.id].cls === "atas");
      if (heirs.length) ins.push(`👑 ${heirs.map((h) => name(h.id)).join(", ")} adalah kelas atas sekaligus pewaris: keuntungan berlapis. Ketimpangan dalam stratifikasi campuran sering diwariskan antargenerasi.`);
      rows.forEach((r, i) => {
        const role = st.roles[r.id];
        if (role.cls === "bawah" && i < 3 && r.base > 0) { role.cls = "tengah"; st.mob[st.mi]++; ins.push(`📈 ${name(r.id)} naik dari Kelas Bawah ke Kelas Menengah berkat prestasi! Mobilitas tetap mungkin, tapi butuh usaha ekstra karena tidak punya bonus.`); }
        else if (role.cls === "tengah" && i === 0 && r.base > 0) { role.cls = "atas"; st.mob[st.mi]++; ins.push(`📈 ${name(r.id)} naik dari Kelas Menengah ke Kelas Atas!`); }
        else if (role.cls === "atas" && r.tier === lastTier && lastTier > 0) { role.cls = "tengah"; st.mob[st.mi]++; ins.push(`📉 ${name(r.id)} turun dari Kelas Atas ke Menengah. Privilese tidak menjamin posisi jika terus gagal.`); }
      });
    }
    if (st.act && m !== "terbuka") ins.push(`⏳ Di quest aksi ini waktunya tidak sama: ${m === "tertutup" ? "kasta Sudra hanya 50% waktu (dan satu tangan), Waisya 75%" : "Kelas Bawah hanya 50% waktu, Menengah 75%"}. Begitulah ketimpangan akses (les, gawai, internet, gizi) bekerja: bukan soal kemampuan, tetapi kesempatan.`);
    if (st.act && m === "terbuka") ins.push(`⏱️ Semua pemain mendapat waktu yang sama di quest aksi. Inilah kondisi ideal sistem terbuka: kesempatan setara.`);
    st.prevTier = Object.fromEntries(rows.map((r) => [r.id, r.tier]));
    st.results = { rows, ins };
  }
  function pqGap(st, mi) {
    const v = st.players.map((p) => st.medanPts[mi][p.id] || 0);
    return { max: Math.max(...v), min: Math.min(...v) };
  }
  Games.register({
    id: "piramida", name: "Piramida Quest", icon: "🔺", min: 3, max: 10,
    desc: "Roleplay lapisan sosial. Selesaikan quest, rebut posisi di piramida peringkat yang mengerucut ke atas, dan rasakan bedanya masyarakat tertutup, terbuka, dan campuran.",
    options(chId) {
      return [
        { id: "medan", label: "Medan masyarakat", def: chId === "stratifikasi" || chId === "mobilitas" ? "tur" : "terbuka", choices: [["tur", "🗺️ Tur 3 Medan (tertutup → terbuka → campuran)"], ["tertutup", "🏯 Hanya Tertutup (kasta)"], ["terbuka", "🏙️ Hanya Terbuka (meritokrasi)"], ["campuran", "🏘️ Hanya Campuran (Indonesia modern)"]] },
        { id: "rounds", label: "Ronde per medan", def: "2", choices: [["1", "1 ronde"], ["2", "2 ronde"], ["3", "3 ronde"], ["4", "4 ronde"]] },
        { id: "quest", label: "Jenis quest", def: "campur", choices: [["campur", "🎯 Campur: soal + quest aksi (perahu kertas, sebut kata…)"], ["soal", "📝 Hanya soal pilihan ganda"]] }
      ];
    },
    init(players, chId, opts) {
      const medans = opts.medan === "tur" ? ["tertutup", "terbuka", "campuran"] : [opts.medan || "terbuka"];
      const st = { players, chId, medans, rpm: +opts.rounds || 2, mix: opts.quest !== "soal", mi: 0, totals: {}, medanPts: medans.map(() => ({})), mob: medans.map(() => 0), used: [], roles: {}, rd: {} };
      pqSetupMedan(st);
      return st;
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const cur = st.order && st.order[st.turn];
      if (a.type === "start" && st.phase === "intro" && isHostAct(st, from)) pqStartRound(st);
      else if (a.type === "level" && st.phase === "choose" && (!from || from === cur) && pqAllowed(st, cur).includes(a.lv)) {
        st.rd[cur] = { lv: a.lv, q: drawQ(st, st.chId, a.lv) }; st.phase = "question";
      } else if (a.type === "answer" && st.phase === "question" && (!from || from === cur)) {
        const r = st.rd[cur]; r.choice = a.i; r.correct = a.i === r.q.a; st.phase = "feedback";
      } else if (a.type === "next" && st.phase === "feedback" && (!from || from === cur || isHostAct(st, from))) {
        st.turn++;
        if (st.turn < st.order.length) st.phase = "choose"; else { pqCompute(st); st.phase = "results"; }
      } else if (a.type === "actGo" && st.phase === "action" && isHostAct(st, from) && st.act.type === "mini") {
        const durs = {}; st.players.forEach((p) => (durs[p.id] = Math.max(15, Math.round(st.act.dur * pqTime(st, p.id)[0]))));
        window.GK.miniStart(st, st.act.mg, st.act.dur, durs); st.phase = "actmini";
      } else if (st.phase === "actmini" && (a.type === "mscore" || a.type === "mskip")) {
        if (window.GK.miniReduce(st, a, from)) { pqActScore(st, st.mini.sc); pqCompute(st); st.phase = "results"; }
      } else if (a.type === "actGo" && st.phase === "action" && isHostAct(st, from)) {
        st.phase = "actgo"; st.ends = Date.now() + (st.act.dur || 60) * 1000; st.tk = (st.tk || 0) + 1;
      } else if (a.type === "actReroll" && st.phase === "action" && isHostAct(st, from)) {
        st.act = drawChallenge(st, st.chId, { types: ["count", "list", "mini"] });
      } else if (a.type === "actStop" && st.phase === "actgo" && isHostAct(st, from) && (!a.tk || a.tk === st.tk)) {
        st.phase = "actscore";
      } else if (a.type === "actSelf" && st.phase === "actscore" && from) {
        st.actv[from] = Math.max(0, Math.min(9999, +a.n || 0));
      } else if (a.type === "actSave" && st.phase === "actscore" && isHostAct(st, from)) {
        pqActScore(st, { ...st.actv, ...(a.vals || {}) }); pqCompute(st); st.phase = "results";
      } else if (a.type === "continue" && st.phase === "results" && isHostAct(st, from)) {
        if (st.round < st.rpm) pqStartRound(st); else st.phase = "medanEnd";
      } else if (a.type === "nextMedan" && st.phase === "medanEnd" && isHostAct(st, from)) {
        if (st.mi < st.medans.length - 1) { st.mi++; pqSetupMedan(st); } else st.phase = "final";
      }
      return st;
    },
    render(root, st, ctx) {
      const M = MEDAN[pqMedan(st)], cur = st.order && st.order[st.turn], hostBtn = (act, label) => (ctx.isHost || ctx.mode === "local" ? `<button class="btn big" data-act="${act}">${label}</button>` : waitMsg("Menunggu host melanjutkan…"));
      const head = `<div class="medan-bar" style="--mc:${M.color}"><span>${M.icon} <b>Medan ${st.mi + 1}/${st.medans.length}: ${M.name}</b> · ${M.tag}</span>${st.round ? `<span>Ronde ${st.round}/${st.rpm}</span>` : ""}</div>`;
      const board = () => `<div class="mini-board">${[...st.players].sort((a, b) => (st.totals[b.id] || 0) - (st.totals[a.id] || 0)).map((p) => `<div class="mb-row ${p.id === cur ? "cur" : ""}">${U.av(p)}<span class="mb-n">${U.esc(p.name)}${ctx.me === p.id ? " (kamu)" : ""}</span><span class="mb-r">${pqRole(st, p.id)}</span><b>${st.totals[p.id] || 0}</b></div>`).join("")}</div>`;
      const ch = U.ch(st.chId), fact = ch.cards[((st.round || 0) + (st.turn || 0)) % ch.cards.length];
      let body = "";
      if (st.phase === "intro") {
        body = `<div class="card medan-intro" style="--mc:${M.color}"><div class="mi-icon">${M.icon}</div><h2>${M.name}</h2><div class="mi-tag">${M.tag}</div><p class="story">${M.story}</p><ul class="rules">${M.rules.map((r) => `<li>${r}</li>`).join("")}</ul></div>
        <h3 class="sec">🎲 Hasil Kocokan Peran</h3><div class="role-grid">${st.players.map((p, i) => `<div class="role-card" style="animation-delay:${i * 0.12}s">${U.av(p, 1)}<b>${U.esc(p.name)}</b><div>${pqRole(st, p.id)}</div></div>`).join("")}</div>
        <div class="center">${hostBtn("start", `▶️ Mulai Ronde 1`)}</div>`;
      } else if (st.phase === "choose") {
        const allowed = pqAllowed(st, cur), mine = can(ctx, cur);
        body = `<div class="turn-banner">${U.av(U.player(st, cur), 1)}<div><div class="tb-small">Giliran quest</div><div class="tb-name">${U.esc(U.pname(st, cur))}</div><div>${pqRole(st, cur)}</div></div></div>
        ${mine ? `<h3 class="sec center">Pilih tingkat quest</h3><div class="lv-grid">${[1, 2, 3].map((l) => `<button class="lv lv${l}" ${allowed.includes(l) ? `data-act="level" data-lv="${l}"` : "disabled"}><span class="lv-i">${LV[l].i}</span><b>${LV[l].n}</b><span>${LV[l].pts} poin</span>${allowed.includes(l) ? "" : `<small>🔒 Tertutup untuk kastamu</small>`}</button>`).join("")}</div>` : waitMsg(`${U.esc(U.pname(st, cur))} sedang memilih quest…`)}
        <div class="fact"><b>💡 Tahukah kamu? ${U.esc(fact.t)}</b><p>${U.esc(fact.b)}</p></div>`;
      } else if (st.phase === "question" || st.phase === "feedback") {
        const r = st.rd[cur], fb = st.phase === "feedback";
        body = `<div class="turn-banner sm">${U.av(U.player(st, cur))}<div><b>${U.esc(U.pname(st, cur))}</b> · Quest ${LV[r.lv].i} ${LV[r.lv].n} (${LV[r.lv].pts} poin)</div></div>
        ${questionHTML(r.q, { can: can(ctx, cur), chosen: r.choice, reveal: fb })}
        ${fb ? `<div class="center">${can(ctx, cur) || ctx.isHost ? `<button class="btn big" data-act="next">Lanjut ➜</button>` : ""}</div>` : can(ctx, cur) ? "" : waitMsg(`${U.esc(U.pname(st, cur))} sedang menjawab…`)}`;
      } else if (st.phase === "action" || st.phase === "actgo" || st.phase === "actscore" || st.phase === "actmini") {
        const A = st.act, host = ctx.isHost || ctx.mode === "local";
        const groups = {};
        st.players.forEach((p) => { const [f, note] = pqTime(st, p.id), k = f + note; (groups[k] = groups[k] || { f, note, ids: [] }).ids.push(p.id); });
        const G = Object.values(groups).sort((a, b) => b.f - a.f);
        const tl = G.map((g) => `<div class="tgroup"><div>${g.ids.map((id) => pqRole(st, id) + " " + U.esc(U.pname(st, id))).join(" · ")}</div><b>${st.phase === "actgo" ? `<span data-ends="${st.ends - (1 - g.f) * A.dur * 1000}" data-stop="⛔ BERHENTI!">${Math.round(A.dur * g.f)}</span>` : Math.round(A.dur * g.f) + " detik"}</b>${g.note ? `<small>${g.note}</small>` : ""}</div>`).join("");
        body = `<div class="card actcard"><div class="act-type">🎯 QUEST AKSI · ${TYPE_LBL[A.type]}</div><h2>${U.esc(A.t)}</h2><p class="muted">Semua pemain mengerjakan bersamaan. Hasil terbanyak = skor quest tertinggi (12, 10, 8, …).</p><h4>⏳ Jatah waktu tiap lapisan</h4><div class="tgroups">${tl}</div></div>`;
        if (st.phase === "actmini") body += window.GK.miniHTML(st, ctx);
        if (st.phase === "action") body += `<div class="center">${host ? `<button class="btn big" data-act="actGo">${A.type === "mini" ? "🕹️ Buka mini game" : "⏱️ Mulai!"}</button> <button class="btn ghost" data-act="actReroll">🔄 Ganti quest</button>` : waitMsg("Menunggu host memulai…")}</div>`;
        if (st.phase === "actgo") { body += `<div class="center">${host ? `<button class="btn" data-act="actStop">⏹️ Selesai, isi hasil</button>` : ""}</div>`; ctx.auto && ctx.auto(st.ends + 800, { type: "actStop", tk: st.tk }); }
        if (st.phase === "actscore") {
          body += host ? `<div class="card"><h3>📥 Masukkan hasil (${U.esc(A.unit || "angka")})</h3><div class="score-form">${st.players.map((p) => `<label class="sf-row">${U.av(p)}<span>${U.esc(p.name)}</span><input type="number" min="0" inputmode="numeric" data-v="${p.id}" value="${st.actv[p.id] ?? ""}" placeholder="0"></label>`).join("")}</div><div class="center"><button class="btn big" data-act="actSave">📊 Hitung Piramida</button></div></div>`
            : `<div class="card center"><h3>Berapa hasilmu? (${U.esc(A.unit || "angka")})</h3><div class="clue-in"><input id="selfv" type="number" min="0" inputmode="numeric" value="${st.actv[ctx.me] ?? ""}"><button class="btn" data-act="actSelf">Kirim</button></div>${st.actv[ctx.me] !== undefined ? `<p class="muted">Terkirim: ${st.actv[ctx.me]}. Host dapat mengoreksi.</p>` : ""}</div>`;
        }
      } else if (st.phase === "results") {
        const R = st.results;
        body = `<h2 class="center">📊 Hasil Ronde ${st.round}</h2>${pyramidHTML(R.rows.map((r) => ({ p: U.player(st, r.id), pts: `+${r.pts}`, sub: pqRole(st, r.id) })), { tierPts: 1 })}
        <table class="tbl"><tr><th>Pemain</th><th>Quest</th><th>Skor quest</th><th>Bonus</th><th>Total</th><th>Poin piramida</th></tr>${R.rows.map((r) => `<tr><td>${U.chip(st, r.id)}</td><td>${r.act ? `🎯 ${r.val} ${U.esc(st.act.unit || "")}` : `${LV[r.lv].i} ${LV[r.lv].n} ${r.correct ? "✅" : "❌"}`}</td><td>${r.base}</td><td>${r.parts.join(", ") || "-"}</td><td><b>${r.score}</b></td><td><b>+${r.pts}</b></td></tr>`).join("")}</table>
        <div class="insights">${R.ins.map((t) => `<div class="insight">${t}</div>`).join("")}</div>
        <div class="center">${hostBtn("continue", st.round < st.rpm ? `▶️ Ronde ${st.round + 1}` : "🏁 Akhiri Medan")}</div>`;
      } else if (st.phase === "medanEnd") {
        const g = pqGap(st, st.mi), rows = [...st.players].sort((a, b) => (st.medanPts[st.mi][b.id] || 0) - (st.medanPts[st.mi][a.id] || 0));
        body = `<h2 class="center">${M.icon} Medan ${M.name} Selesai</h2>${pyramidHTML(rows.map((p) => ({ p, pts: st.medanPts[st.mi][p.id] || 0, sub: pqRole(st, p.id) })))}
        <div class="stats"><div class="stat"><span>Selisih puncak vs dasar</span><b>${g.max - g.min} poin</b></div><div class="stat"><span>Peristiwa mobilitas</span><b>${st.mob[st.mi]}×</b></div></div>
        <div class="card reflect"><h3>🧠 Refleksi Konsep</h3><p>${M.reflect}</p><h4>💬 Diskusikan bersama</h4><p>${M.discuss}</p></div>
        <div class="center">${hostBtn("nextMedan", st.mi < st.medans.length - 1 ? `➡️ Lanjut ke Medan ${st.mi + 2}: ${MEDAN[st.medans[st.mi + 1]].name}` : "🏆 Lihat Hasil Akhir")}</div>`;
      } else if (st.phase === "final") {
        const rows = [...st.players].sort((a, b) => (st.totals[b.id] || 0) - (st.totals[a.id] || 0));
        body = `<h2 class="center">🏆 Piramida Akhir</h2><p class="center muted">Poin dari semua ronde dan medan diakumulasi.</p>${pyramidHTML(rows.map((p) => ({ p, pts: st.totals[p.id] || 0 })))}
        ${st.medans.length > 1 ? `<h3 class="sec">⚖️ Perbandingan Tiga Medan</h3><table class="tbl"><tr><th>Medan</th><th>Selisih puncak–dasar</th><th>Mobilitas</th><th>Kata kunci</th></tr>${st.medans.map((m, i) => { const g = pqGap(st, i); return `<tr><td>${MEDAN[m].icon} ${MEDAN[m].tag}</td><td>${g.max - g.min}</td><td>${st.mob[i]}×</td><td>${{ tertutup: "Ascribed status, kaku, tanpa mobilitas", terbuka: "Achieved status, mobilitas tinggi", campuran: "Privilese + prestasi, mobilitas terbatas" }[m]}</td></tr>`; }).join("")}</table>
        <div class="card reflect"><h3>🎓 Kesimpulan</h3><p>Di medan <b>tertutup</b>, piramida terkunci oleh kelahiran. Di medan <b>terbuka</b>, piramida bergerak mengikuti prestasi. Di medan <b>campuran</b>, prestasi tetap penting, tetapi bonus kelas dan warisan membuat sebagian pemain mulai dari garis yang lebih depan. Stratifikasi bukan sekadar 'kaya-miskin', melainkan <b>aturan main</b> yang menentukan siapa bisa naik dan siapa tertahan.</p><h4>💬 Pertanyaan diskusi</h4><ol><li>Di medan mana kamu merasa paling termotivasi? Mengapa?</li><li>Masyarakat Indonesia saat ini paling mirip medan yang mana? Berikan contoh nyata.</li><li>Program apa (misalnya KIP Kuliah, beasiswa afirmasi, jaminan sosial) yang berperan seperti 'menghapus bonus kelas'?</li></ol></div>` : `<div class="card reflect"><h3>🧠 Refleksi</h3><p>${M.reflect}</p></div>`}`;
      }
      root.innerHTML = head + `<div class="game-cols"><div class="gmain">${body}</div><aside class="gside"><h4>📋 Klasemen</h4>${board()}<div class="legend"><b>Poin piramida:</b> Tingkat 1 (1 orang) = 10 · Tingkat 2 (2 orang) = 7 · Tingkat 3 (3 orang) = 5 · Tingkat 4 = 3 · Tingkat 5 = 2</div></aside></div>`;
      root.onclick = (e) => {
        const b = e.target.closest("[data-act]"); if (!b) return;
        const d = b.dataset;
        if (d.act === "mplay") return window.GK.miniOpen(st, ctx, d.t);
        if (d.act === "actSave") { const vals = {}; root.querySelectorAll("[data-v]").forEach((x) => { if (x.value !== "") vals[x.dataset.v] = +x.value; }); return ctx.dispatch({ type: "actSave", vals }); }
        if (d.act === "actSelf") return ctx.dispatch({ type: "actSelf", n: +(root.querySelector("#selfv") || {}).value || 0 });
        ctx.dispatch({ type: d.act, lv: d.lv ? +d.lv : undefined, i: d.i !== undefined ? +d.i : undefined });
      };
    }
  });

  /* =========================================================
     2. JELAJAH PAPAN — ular tangga / ludo edukatif
     ========================================================= */
  const BOARD_N = 32;
  const BT = ["start", "i", "q", "L", "e", "q", "i", "q", "", "e", "q", "i", "L", "q", "e", "S", "q", "i", "L", "e", "q", "i", "q", "e", "S", "i", "q", "e", "q", "S", "q", "finish"];
  const LADDER = { 3: 11, 12: 20, 18: 26 };
  const SNAKE = { 15: 6, 24: 13, 29: 21 };
  const TILE_ICON = { start: "🚩", finish: "🏁", q: "❓", e: "⚡", i: "💡", L: "🪜", S: "🕳️", "": "" };
  function bLabels(ch) {
    return ch.board || { ladders: ["Tangga Ilmu", "Tangga Ilmu", "Tangga Ilmu"], snakes: ["Jebakan Miskonsepsi", "Jebakan Miskonsepsi", "Jebakan Miskonsepsi"] };
  }
  function bNext(st) {
    st.turn = (st.turn + 1) % st.players.length; st.phase = "roll"; st.card = null;
  }
  Games.register({
    id: "papan", name: "Jelajah Papan", icon: "🎲", min: 2, max: 8,
    desc: "Lempar dadu, jelajahi 32 petak berisi soal, kartu peristiwa kontekstual, info, tangga, dan jebakan. Jawab benar untuk naik tangga atau selamat dari jebakan!",
    options() { return []; },
    init(players, chId) {
      return { players, chId, pos: Object.fromEntries(players.map((p) => [p.id, 0])), turn: 0, phase: "roll", used: [], log: [], card: null, dice: 0, rollN: 0, stats: Object.fromEntries(players.map((p) => [p.id, { ok: 0, no: 0 }])), winner: null };
    },
    isOver: (st) => st.phase === "end",
    reduce(st, a, from) {
      const cur = st.players[st.turn].id, me = !from || from === cur, ch = U.ch(st.chId), L = bLabels(ch);
      const nm = U.pname(st, cur);
      if (a.type === "roll" && st.phase === "roll" && me) {
        const d = 1 + Math.floor(Math.random() * 6), from0 = st.pos[cur], to = Math.min(BOARD_N - 1, from0 + d);
        st.dice = d; st.rollN++; st.pos[cur] = to;
        st.log.unshift(`🎲 ${nm} melempar ${d} → petak ${to}`);
        const t = BT[to];
        if (to === BOARD_N - 1) { st.winner = cur; st.phase = "end"; return st; }
        if (t === "q" || t === "L" || t === "S") {
          const li = t === "L" ? Object.keys(LADDER).indexOf(String(to)) : Object.keys(SNAKE).indexOf(String(to));
          st.card = { kind: t, q: drawQ(st, st.chId, 0), label: t === "L" ? L.ladders[li] : t === "S" ? L.snakes[li] : "" };
          st.phase = "q";
        } else if (t === "e") {
          const ev = U.pick(ch.events), np = Math.max(0, Math.min(BOARD_N - 2, to + ev.m));
          st.card = { kind: "e", ev, from: to, to: np }; st.pos[cur] = np; st.phase = "card";
          st.log.unshift(`⚡ ${nm}: ${ev.m > 0 ? "maju " + ev.m : ev.m < 0 ? "mundur " + -ev.m : "tetap"}`);
        } else if (t === "i") {
          st.card = { kind: "i", info: U.pick(ch.cards) }; st.phase = "card";
        } else { st.card = { kind: "blank", to }; st.phase = "card"; }
      } else if (a.type === "answer" && st.phase === "q" && me) {
        const c = st.card, ok = a.i === c.q.a, p0 = st.pos[cur];
        c.choice = a.i; c.ok = ok; st.stats[cur][ok ? "ok" : "no"]++;
        if (c.kind === "q") { if (ok) st.pos[cur] = Math.min(BOARD_N - 1, p0 + 2); c.msg = ok ? "Benar! Maju 2 petak." : "Belum tepat. Tetap di petak ini."; }
        if (c.kind === "L") { if (ok) st.pos[cur] = LADDER[p0]; c.msg = ok ? `Benar! Naik ${c.label} ke petak ${LADDER[p0]} 🪜` : `Belum tepat. Gagal naik ${c.label}.`; }
        if (c.kind === "S") { if (!ok) st.pos[cur] = SNAKE[p0]; c.msg = ok ? `Benar! Kamu selamat dari ${c.label} 🛡️` : `Ups! Terjatuh karena ${c.label} ke petak ${SNAKE[p0]} 🕳️`; }
        st.log.unshift(`${ok ? "✅" : "❌"} ${nm}: ${c.msg}`);
        st.phase = "qres";
      } else if (a.type === "next" && (st.phase === "qres" || st.phase === "card") && (me || isHostAct(st, from))) {
        if (st.pos[cur] >= BOARD_N - 1) { st.winner = cur; st.phase = "end"; } else bNext(st);
      }
      st.log = st.log.slice(0, 12);
      return st;
    },
    render(root, st, ctx) {
      const cur = st.players[st.turn].id, mine = can(ctx, cur), ch = U.ch(st.chId);
      let tiles = "";
      for (let i = 0; i < BOARD_N; i++) {
        const row = Math.floor(i / 8), col = row % 2 === 0 ? i % 8 : 7 - (i % 8), t = BT[i];
        const toks = st.players.filter((p) => st.pos[p.id] === i).map((p) => `<span class="tok ${p.id === cur ? "now" : ""}" style="background:${U.COLORS[p.c % 12]}" title="${U.esc(p.name)}">${U.esc(p.name[0] || "?").toUpperCase()}</span>`).join("");
        const extra = t === "L" ? `<small>→${LADDER[i]}</small>` : t === "S" ? `<small>→${SNAKE[i]}</small>` : "";
        tiles += `<div class="tile t-${t || "blank"}" style="grid-row:${4 - row};grid-column:${col + 1}"><span class="tn">${i}</span><span class="ti">${TILE_ICON[t]}</span>${extra}<div class="toks">${toks}</div></div>`;
      }
      let panel = "";
      if (st.phase === "end") {
        const rows = [...st.players].sort((a, b) => st.pos[b.id] - st.pos[a.id]);
        panel = `<div class="card win"><div class="big-emoji">🏁</div><h2>${U.esc(U.pname(st, st.winner))} mencapai garis finis!</h2></div>${pyramidHTML(rows.map((p) => ({ p, pts: `petak ${st.pos[p.id]}`, sub: `✅${st.stats[p.id].ok} ❌${st.stats[p.id].no}` })))}`;
      } else if (st.phase === "roll") {
        panel = `<div class="turn-banner">${U.av(U.player(st, cur), 1)}<div><div class="tb-small">Giliran</div><div class="tb-name">${U.esc(U.pname(st, cur))}</div><div class="muted">Posisi: petak ${st.pos[cur]}</div></div></div>
        ${st.dice ? `<div class="dice" data-r="${st.rollN}">${"⚀⚁⚂⚃⚄⚅"[st.dice - 1]}</div>` : ""}
        ${mine ? `<div class="center"><button class="btn big" data-act="roll">🎲 Lempar Dadu</button></div>` : waitMsg(`Menunggu ${U.esc(U.pname(st, cur))} melempar dadu…`)}`;
      } else {
        const c = st.card, nextBtn = mine || ctx.isHost ? `<div class="center"><button class="btn big" data-act="next">Lanjut ➜</button></div>` : waitMsg("Menunggu…");
        panel = `<div class="dice" data-r="${st.rollN}">${"⚀⚁⚂⚃⚄⚅"[st.dice - 1]}</div><div class="muted center">${U.esc(U.pname(st, cur))} mendarat di petak ${c.kind === "e" ? c.from : st.pos[cur]}</div>`;
        if (c.kind === "q" || c.kind === "L" || c.kind === "S") {
          const head = c.kind === "L" ? `<div class="tag ladder">🪜 ${U.esc(c.label)}: jawab benar untuk naik!</div>` : c.kind === "S" ? `<div class="tag snake">🕳️ ${U.esc(c.label)}: jawab benar agar selamat!</div>` : `<div class="tag">❓ Petak Soal: benar = maju 2</div>`;
          panel += head + questionHTML(c.q, { can: mine, chosen: c.choice, reveal: st.phase === "qres" }) + (st.phase === "qres" ? `<div class="result ${c.ok ? "good" : "badx"}">${U.esc(c.msg)}</div>` + nextBtn : "");
        } else if (c.kind === "e") {
          panel += `<div class="card event ${c.ev.m >= 0 ? "pos" : "neg"}"><div class="ev-h">⚡ Kartu Peristiwa</div><p class="ev-t">${U.esc(c.ev.t)}</p><div class="ev-m">${c.ev.m > 0 ? `Maju ${c.ev.m} petak` : c.ev.m < 0 ? `Mundur ${-c.ev.m} petak` : "Tetap di tempat"}</div><p class="ev-l">🧠 ${U.esc(c.ev.l)}</p></div>${nextBtn}`;
        } else if (c.kind === "i") {
          panel += `<div class="card info"><div class="ev-h">💡 Tahukah Kamu?</div><h3>${U.esc(c.info.t)}</h3><p>${U.esc(c.info.b)}</p><p class="ex">📍 ${U.esc(c.info.ex)}</p></div>${nextBtn}`;
        } else panel += `<div class="card"><p>😌 Petak istirahat. Tarik napas, giliran berikutnya!</p></div>${nextBtn}`;
      }
      root.innerHTML = `<div class="board-wrap"><div class="board">${tiles}</div><div class="board-legend">🚩 Start · ❓ Soal · ⚡ Peristiwa · 💡 Info · 🪜 Tangga (jawab untuk naik) · 🕳️ Jebakan (jawab agar selamat) · 🏁 Finis</div></div>
      <div class="game-cols"><div class="gmain">${panel}</div><aside class="gside"><h4>👥 Posisi</h4><div class="mini-board">${st.players.map((p) => `<div class="mb-row ${p.id === cur ? "cur" : ""}">${U.av(p)}<span class="mb-n">${U.esc(p.name)}${ctx.me === p.id ? " (kamu)" : ""}</span><b>${st.pos[p.id]}</b></div>`).join("")}</div><h4>📜 Catatan</h4><div class="log">${st.log.map((l) => `<div>${U.esc(l)}</div>`).join("")}</div><div class="muted small">Materi: ${U.esc(ch.title)}</div></aside></div>`;
      root.onclick = (e) => {
        const b = e.target.closest("[data-act]"); if (!b) return;
        ctx.dispatch({ type: b.dataset.act, i: b.dataset.i !== undefined ? +b.dataset.i : undefined });
      };
    }
  });

  /* =========================================================
     3. PENYUSUP KONSEP — gaya Undercover
     ========================================================= */
  function ucCheck(st) {
    const alive = st.players.filter((p) => st.alive[p.id]);
    const bad = alive.filter((p) => st.roles[p.id] !== "civ").length, civ = alive.length - bad;
    if (bad === 0) { st.winner = "civ"; st.phase = "end"; return; }
    if (civ <= bad) { st.winner = "spy"; st.phase = "end"; return; }
    st.round++; st.phase = "describe"; st.votes = {}; st.elim = null;
    st.order = U.shuffle(alive.map((p) => p.id)); st.spk = 0;
  }
  function ucEliminate(st, target, note) {
    st.alive[target] = false; st.elim = { id: target, role: st.roles[target], note: note || "" };
    st.phase = st.roles[target] === "blank" ? "guess" : "elim";
  }
  const ROLE_NAME = { civ: "👥 Warga", spy: "🕵️ Penyusup", blank: "❔ Tanpa Kata" };
  Games.register({
    id: "penyusup", name: "Penyusup Konsep", icon: "🕵️", min: 3, max: 12,
    desc: "Semua mendapat kata konsep rahasia, tetapi penyusup mendapat konsep yang MIRIP. Beri petunjuk tanpa menyebut katanya, lalu voting untuk menangkap penyusup. Melatih pemahaman perbedaan konsep secara tajam!",
    options() { return [{ id: "blank", label: "Peran 'Tanpa Kata' (mulai 5 pemain)", def: "0", choices: [["0", "Tidak"], ["1", "Ya, tambahkan"]] }]; },
    init(players, chId, opts) {
      const ch = U.ch(chId), pair = U.pick(ch.pairs), flip = Math.random() < 0.5, n = players.length;
      const nSpy = n >= 7 ? 2 : 1, nBlank = opts.blank === "1" && n >= 5 ? 1 : 0;
      const ids = U.shuffle(players.map((p) => p.id)), roles = {};
      ids.forEach((id, i) => (roles[id] = i < nSpy ? "spy" : i < nSpy + nBlank ? "blank" : "civ"));
      const st = { players, chId, pair, words: { civ: flip ? pair[1] : pair[0], spy: flip ? pair[0] : pair[1] }, roles, alive: Object.fromEntries(players.map((p) => [p.id, true])), phase: "reveal", ri: 0, shown: false, ready: {}, round: 1, clues: [], votes: {}, elim: null, winner: null };
      st.order = U.shuffle(players.map((p) => p.id));
      const bi = st.order.findIndex((id) => roles[id] === "blank");
      if (bi === 0 && st.order.length > 1) st.order.push(st.order.shift());
      st.spk = 0;
      return st;
    },
    isOver: (st) => st.phase === "end",
    reduce(st, a, from) {
      const aliveIds = st.players.filter((p) => st.alive[p.id]).map((p) => p.id);
      if (st.phase === "reveal") {
        if (!from || !st.host) {
          if (a.type === "show") st.shown = true;
          if (a.type === "hide") { st.shown = false; st.ri++; if (st.ri >= st.players.length) st.phase = "describe"; }
        }
        if (a.type === "ready" && from) { st.ready[from] = true; if (st.players.every((p) => st.ready[p.id])) st.phase = "describe"; }
        if (a.type === "forceStart" && isHostAct(st, from)) st.phase = "describe";
      } else if (st.phase === "describe" && a.type === "clue") {
        const spk = st.order[st.spk];
        if (from && from !== spk && !isHostAct(st, from)) return st;
        st.clues.push({ id: spk, r: st.round, t: String(a.text || "").slice(0, 80) || "(petunjuk lisan)" });
        st.spk++;
        if (st.spk >= st.order.length) st.phase = "vote";
      } else if (st.phase === "vote") {
        if (a.type === "elimLocal" && !from && aliveIds.includes(a.target)) ucEliminate(st, a.target);
        if (a.type === "vote" && from && st.alive[from] && aliveIds.includes(a.target)) {
          st.votes[from] = a.target;
          if (aliveIds.every((id) => st.votes[id])) {
            const tally = {};
            Object.values(st.votes).forEach((t) => (tally[t] = (tally[t] || 0) + 1));
            const max = Math.max(...Object.values(tally)), top = Object.keys(tally).filter((k) => tally[k] === max);
            ucEliminate(st, U.pick(top), top.length > 1 ? "Suara seri, hasil diundi." : "");
            st.elim.tally = tally;
          }
        }
      } else if (st.phase === "guess" && a.type === "guess") {
        if (from && from !== st.elim.id && !isHostAct(st, from)) return st;
        st.elim.guess = String(a.text || "");
        if (U.norm(a.text) && U.norm(a.text) === U.norm(st.words.civ)) { st.winner = "blank"; st.phase = "end"; }
        else st.phase = "elim";
      } else if (st.phase === "elim" && a.type === "continue" && isHostAct(st, from)) ucCheck(st);
      return st;
    },
    render(root, st, ctx) {
      const local = ctx.mode === "local", myWord = (id) => (st.roles[id] === "civ" ? st.words.civ : st.roles[id] === "spy" ? st.words.spy : null);
      const alive = st.players.filter((p) => st.alive[p.id]);
      let body = "";
      const wordCard = (id) => myWord(id) ? `<div class="secret"><div class="muted">Kata rahasiamu</div><div class="sw">${U.esc(myWord(id))}</div><small>Kamu tidak tahu apakah kamu warga atau penyusup. Dengarkan petunjuk orang lain!</small></div>` : `<div class="secret blank"><div class="sw">❔ Kamu TANPA KATA</div><small>Dengarkan petunjuk dan berpura-puralah tahu. Jika tertangkap, tebak kata warga untuk menang!</small></div>`;
      if (st.phase === "reveal") {
        if (local) {
          const p = st.players[st.ri];
          body = st.shown ? `<div class="pass">${U.av(p, 1)}<h2>${U.esc(p.name)}</h2>${wordCard(p.id)}<button class="btn big" data-act="hide">🙈 Sembunyikan & oper ke pemain berikutnya</button></div>`
            : `<div class="pass">${U.av(p, 1)}<h2>Oper perangkat ke ${U.esc(p.name)}</h2><p class="muted">Pemain lain jangan mengintip! (${st.ri + 1}/${st.players.length})</p><button class="btn big" data-act="show">👀 Saya ${U.esc(p.name)}, lihat kata</button></div>`;
        } else {
          const me = ctx.me;
          body = `<div class="pass">${wordCard(me)}${st.ready[me] ? waitMsg(`Menunggu pemain lain siap (${Object.keys(st.ready).length}/${st.players.length})`) : `<button class="btn big" data-act="ready">✅ Saya sudah hafal, siap!</button>`}${ctx.isHost ? `<button class="btn ghost" data-act="forceStart">Mulai tanpa menunggu</button>` : ""}</div>`;
        }
      } else if (st.phase === "describe") {
        const spk = st.order[st.spk], mine = can(ctx, spk) || (ctx.isHost && !local && false);
        body = `<h2 class="center">🗣️ Ronde ${st.round}: Beri Petunjuk</h2><p class="center muted">Jelaskan kata rahasiamu dengan SATU kata/kalimat pendek tanpa menyebut katanya. Petunjuk boleh diucapkan langsung lalu ditulis singkat.</p>
        <div class="turn-banner">${U.av(U.player(st, spk), 1)}<div><div class="tb-small">Giliran memberi petunjuk</div><div class="tb-name">${U.esc(U.pname(st, spk))}</div></div></div>
        ${mine ? `<div class="clue-in"><input id="clue" maxlength="80" placeholder="Tulis petunjukmu (opsional)…" autocomplete="off"><button class="btn" data-act="clue">Kirim ➜</button></div>` : waitMsg(`${U.esc(U.pname(st, spk))} sedang memberi petunjuk…`)}`;
      } else if (st.phase === "vote") {
        if (local) body = `<h2 class="center">🗳️ Voting</h2><p class="center muted">Diskusikan bersama siapa yang mencurigakan, lakukan voting (misalnya angkat tangan), lalu pilih pemain yang tereliminasi.</p><div class="vote-grid">${alive.map((p) => `<button class="vote" data-act="elimLocal" data-t="${p.id}">${U.av(p, 1)}<b>${U.esc(p.name)}</b></button>`).join("")}</div>`;
        else {
          const voted = st.votes[ctx.me], amAlive = st.alive[ctx.me];
          body = `<h2 class="center">🗳️ Voting Rahasia</h2><p class="center muted">${Object.keys(st.votes).length}/${alive.length} sudah memilih.</p>${amAlive ? (voted ? waitMsg(`Kamu memilih ${U.esc(U.pname(st, voted))}. Menunggu yang lain…`) : `<div class="vote-grid">${alive.filter((p) => p.id !== ctx.me).map((p) => `<button class="vote" data-act="vote" data-t="${p.id}">${U.av(p, 1)}<b>${U.esc(p.name)}</b></button>`).join("")}</div>`) : waitMsg("Kamu sudah tereliminasi. Saksikan voting…")}`;
        }
      } else if (st.phase === "guess") {
        const e = st.elim, mine = can(ctx, e.id);
        body = `<div class="card reveal-role">${U.av(U.player(st, e.id), 1)}<h2>${U.esc(U.pname(st, e.id))} adalah ${ROLE_NAME.blank}</h2><p>Kesempatan terakhir: tebak kata para warga!</p>${mine ? `<div class="clue-in"><input id="guess" maxlength="60" placeholder="Tebakan kata warga…" autocomplete="off"><button class="btn" data-act="guess">Tebak!</button></div>` : waitMsg("Menunggu tebakan…")}</div>`;
      } else if (st.phase === "elim") {
        const e = st.elim;
        body = `<div class="card reveal-role ${e.role}">${U.av(U.player(st, e.id), 1)}<h2>${U.esc(U.pname(st, e.id))} tereliminasi!</h2><div class="big-role">${ROLE_NAME[e.role]}</div>${e.note ? `<p class="muted">${e.note}</p>` : ""}${e.guess ? `<p>Tebakan "${U.esc(e.guess)}" salah.</p>` : ""}${e.tally ? `<p class="muted">Suara: ${Object.entries(e.tally).map(([k, v]) => `${U.esc(U.pname(st, k))} (${v})`).join(", ")}</p>` : ""}</div><div class="center">${ctx.isHost || local ? `<button class="btn big" data-act="continue">Lanjut ➜</button>` : waitMsg("Menunggu host…")}</div>`;
      } else if (st.phase === "end") {
        const W = { civ: "👥 Warga menang!", spy: "🕵️ Penyusup menang!", blank: "❔ Si Tanpa Kata menang dengan tebakan jitu!" }[st.winner];
        body = `<div class="card win"><div class="big-emoji">${st.winner === "civ" ? "🎉" : "😈"}</div><h2>${W}</h2></div>
        <div class="concept-duel"><div class="cd civ"><small>Kata Warga</small><b>${U.esc(st.words.civ)}</b></div><div class="vs">VS</div><div class="cd spy"><small>Kata Penyusup</small><b>${U.esc(st.words.spy)}</b></div></div>
        <div class="card reflect"><h3>🧠 Apa bedanya?</h3><p>${U.esc(st.pair[2])}</p></div>
        <h3 class="sec">Peran semua pemain</h3><div class="role-grid">${st.players.map((p) => `<div class="role-card">${U.av(p, 1)}<b>${U.esc(p.name)}</b><div>${ROLE_NAME[st.roles[p.id]]}</div></div>`).join("")}</div>`;
      }
      const showWord = !local && st.phase !== "reveal" && st.phase !== "end" && ctx.me && st.roles[ctx.me];
      root.innerHTML = `<div class="game-cols"><div class="gmain">${body}</div><aside class="gside">${showWord ? `<details class="mini-secret"><summary>🔐 Lihat kata rahasiaku</summary>${U.esc(myWord(ctx.me) || "Tanpa kata")}</details>` : ""}<h4>👥 Pemain</h4><div class="mini-board">${st.players.map((p) => `<div class="mb-row ${st.alive[p.id] ? "" : "dead"}">${U.av(p)}<span class="mb-n">${U.esc(p.name)}${ctx.me === p.id ? " (kamu)" : ""}</span>${st.alive[p.id] ? "" : `<small>${ROLE_NAME[st.roles[p.id]]}</small>`}</div>`).join("")}</div><h4>💬 Petunjuk</h4><div class="log">${st.clues.length ? st.clues.map((c) => `<div><b>R${c.r} ${U.esc(U.pname(st, c.id))}:</b> ${U.esc(c.t)}</div>`).join("") : '<span class="muted">Belum ada.</span>'}</div></aside></div>`;
      const inp = root.querySelector("#clue, #guess");
      if (inp) { inp.focus(); inp.onkeydown = (e) => { if (e.key === "Enter") root.querySelector(inp.id === "clue" ? '[data-act="clue"]' : '[data-act="guess"]').click(); }; }
      root.onclick = async (e) => {
        const b = e.target.closest("[data-act]"); if (!b) return;
        const act = b.dataset.act;
        if (act === "clue") return ctx.dispatch({ type: "clue", text: (root.querySelector("#clue") || {}).value });
        if (act === "guess") return ctx.dispatch({ type: "guess", text: (root.querySelector("#guess") || {}).value });
        if (act === "elimLocal" && !(await U.ask(`Eliminasi ${U.pname(st, b.dataset.t)} berdasarkan hasil voting?`, "Eliminasi"))) return;
        ctx.dispatch({ type: act, target: b.dataset.t });
      };
    }
  });

  window.GK = { BOT_LV, botRand, botP, botAns, botSpeed, qPool, drawQ, questionHTML, pyramidHTML, TIER_PTS, tierOf, LV, isHostAct, can, waitMsg, drawChallenge, chTerms, TYPE_LBL };
})();
