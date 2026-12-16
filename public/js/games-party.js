/* =========================================================
   IPSeru! — Game pesta & game khas (bagian 1)
   Arena Tantangan, Tebak Kata, Garis Waktu, Gali Situs,
   Sidang Juri, Kapten ALKI, Hitung Cepat
   ========================================================= */
(function () {
  const { drawQ, questionHTML, pyramidHTML, TIER_PTS, tierOf, isHostAct, can, waitMsg, drawChallenge, chTerms, TYPE_LBL } = GK;
  const esc = U.esc;
  const hostOK = (ctx) => ctx.isHost || ctx.mode === "local";
  const hostBtn = (ctx, act, label, cls = "big") => (hostOK(ctx) ? `<button class="btn ${cls}" data-act="${act}">${label}</button>` : waitMsg("Menunggu host melanjutkan…"));
  const timer = (ends, big) => `<div class="timer${big ? " big" : ""}">⏱️ <span data-ends="${ends}">${Math.max(0, Math.ceil((ends - Date.now()) / 1000))}</span></div>`;
  const tot = (st, id) => st.totals[id] || 0;
  function board(st, ctx, o = {}) {
    const rows = [...st.players].sort((a, b) => tot(st, b.id) - tot(st, a.id));
    return `<div class="mini-board">${rows.map((p) => `<div class="mb-row ${o.cur === p.id ? "cur" : ""} ${o.dead && o.dead(p.id) ? "dead" : ""}">${U.av(p)}<span class="mb-n">${esc(p.name)}${ctx.me === p.id ? " (kamu)" : ""}</span><span class="mb-r">${o.tag ? o.tag(p.id) : ""}</span><b>${tot(st, p.id)}</b></div>`).join("")}</div>`;
  }
  function layout(root, body, side) { root.innerHTML = `<div class="game-cols"><div class="gmain">${body}</div><aside class="gside">${side}</aside></div>`; }
  /* Urutkan nilai -> poin piramida (nilai sama = poin sama) */
  function award(st, vals, better) {
    const ids = st.players.map((p) => p.id);
    const key = (id) => { const v = vals[id]; if (v === undefined || v === null || Number.isNaN(v)) return better === "low" ? Infinity : -Infinity; return v; };
    const cmp = (a, b) => { const x = key(a), y = key(b); if (x === y) return 0; return better === "low" ? (x < y ? -1 : 1) : (x > y ? -1 : 1); };
    const sorted = U.shuffle(ids).sort(cmp);
    const rows = sorted.map((id, i) => {
      const first = sorted.findIndex((x) => key(x) === key(id));
      const t = tierOf(first), pts = Number.isFinite(key(id)) ? TIER_PTS[Math.min(t, 5)] : 0;
      st.totals[id] = tot(st, id) + pts;
      return { id, val: vals[id], pts, tier: t };
    });
    return rows;
  }
  const finalPyr = (st) => pyramidHTML([...st.players].sort((a, b) => tot(st, b.id) - tot(st, a.id)).map((p) => ({ p, pts: tot(st, p.id) })));
  const factCard = (st, i) => { const ch = U.ch(st.chId), c = ch.cards[(i || 0) % ch.cards.length]; return `<div class="fact"><b>💡 ${esc(c.t)}</b><p>${esc(c.b)}</p></div>`; };
  const sideLegend = `<div class="legend"><b>Poin piramida tiap ronde:</b> peringkat 1 = 10 · peringkat 2–3 = 7 · peringkat 4–6 = 5 · 7–10 = 3</div>`;
  function bindClicks(root, ctx, extra) {
    root.onclick = async (e) => {
      const b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
      const d = b.dataset, a = { type: d.act };
      if (d.i !== undefined) a.i = +d.i;
      if (d.t !== undefined) a.t = d.t;
      if (d.c !== undefined) a.c = +d.c;
      if (extra) { const r = await extra(a, b); if (r === false) return; }
      ctx.dispatch(a);
    };
  }
  function parseNum(s) {
    s = String(s ?? "").toLowerCase().replace(/[^0-9.,-]/g, "");
    if (!s) return NaN;
    if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
    else { const p = s.split("."); if (p.length > 2 || (p.length === 2 && p[1].length === 3)) s = s.replace(/\./g, ""); }
    return parseFloat(s);
  }
  const fmt = (n, d = 2) => (Number.isFinite(n) ? n.toLocaleString("id-ID", { maximumFractionDigits: d }) : "-");
  U.parseNum = parseNum;

  /* =========================================================
     ARENA TANTANGAN — quest aksi: perahu kertas, sebut kata, pantun…
     ========================================================= */
  function arNext(st) {
    st.r++; st.subs = {}; st.votes = {}; st.strike = {}; st.res = null; st.phase = "show";
    st.c = drawChallenge(st, st.chId, st.f);
  }
  function arValues(st, local, over) {
    const c = st.c, v = {}, ids = st.players.map((p) => p.id), extra = {};
    if (c.type === "list" || c.type === "memory") {
      if (local) ids.forEach((id) => (v[id] = over[id]));
      else {
        const cnt = {};
        ids.forEach((id) => [...new Set(((st.subs[id] || {}).items || []).map(U.norm))].filter(Boolean).forEach((k) => (cnt[k] = (cnt[k] || 0) + 1)));
        const words = (c.words || []).map(U.norm);
        ids.forEach((id) => {
          const items = [...new Set(((st.subs[id] || {}).items || []).map(U.norm))].filter((k) => k && !st.strike[id + ":" + k]);
          let s = 0;
          items.forEach((k) => { if (c.type === "memory") { if (words.includes(k)) s++; } else s += cnt[k] > 1 ? 1 : 2; });
          v[id] = over[id] !== undefined ? over[id] : s;
        });
        extra.cnt = cnt;
      }
    } else if (c.type === "jury") {
      ids.forEach((id) => (v[id] = local ? over[id] : Object.values(st.votes).filter((t) => t === id).length));
      if (!local) ids.forEach((id) => { if (over[id] !== undefined) v[id] = over[id]; });
    } else if (c.type === "nearest") {
      ids.forEach((id) => { const n = over[id] !== undefined ? over[id] : (st.subs[id] || {}).n; v[id] = n === undefined || n === "" || Number.isNaN(+n) ? undefined : Math.abs(+n - c.ans); });
    } else {
      ids.forEach((id) => { const n = over[id] !== undefined ? over[id] : (st.subs[id] || {}).n; v[id] = n === undefined || n === "" || Number.isNaN(+n) ? undefined : +n; });
    }
    return { v, extra };
  }
  Games.register({
    id: "arena", name: "Arena Tantangan", icon: "🎯", min: 2, max: 12,
    desc: "Poin bukan cuma dari menjawab soal! Lipat perahu kertas sebanyak-banyaknya, sebut kata berawalan huruf acak, buat pantun, pantomim, tebak angka, hingga uji daya ingat. Peringkat tiap ronde masuk piramida.",
    options() {
      return [
        { id: "rounds", label: "Jumlah ronde", def: "5", choices: [["3", "3 ronde"], ["5", "5 ronde"], ["7", "7 ronde"], ["10", "10 ronde"]] },
        { id: "only", label: "Jenis quest", def: "campur", choices: [["campur", "🎲 Campur semua"], ["kata", "📝 Kata & otak (sebut kata, ingatan, tebak angka)"], ["aksi", "🤸 Aksi & tampil (perahu kertas, pantun, pantomim)"]] },
        { id: "tool", label: "Bahan (kertas, alat tulis)", def: "1", choices: [["1", "✂️ Ada kertas & alat tulis"], ["0", "🙌 Tanpa bahan apa pun"]] }
      ];
    },
    init(players, chId, o) {
      const st = { players, chId, R: +o.rounds || 5, r: 0, totals: {}, phase: "intro", f: { only: o.only === "campur" ? null : o.only, noTool: o.tool === "0" }, tk: 0 };
      return st;
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const H = isHostAct(st, from), c = st.c;
      if (a.type === "start" && st.phase === "intro" && H) arNext(st);
      else if (a.type === "reroll" && st.phase === "show" && H) st.c = drawChallenge(st, st.chId, st.f);
      else if (a.type === "go" && st.phase === "show" && H) {
        st.tk++;
        if (c.type === "mini") { GK.miniStart(st, c.mg, c.dur); st.phase = "mini"; }
        else if (c.type === "memory") { st.phase = "memo"; st.ends = Date.now() + 20000; }
        else if (c.type === "nearest") { st.phase = "score"; }
        else { st.phase = "go"; st.ends = Date.now() + c.dur * 1000; }
      } else if (a.type === "memoEnd" && st.phase === "memo" && H && (!a.tk || a.tk === st.tk)) { st.tk++; st.phase = "go"; st.ends = Date.now() + c.dur * 1000; }
      else if (st.phase === "mini" && (a.type === "mscore" || a.type === "mskip")) { if (GK.miniReduce(st, a, from)) { st.res = { rows: award(st, st.mini.sc, "high"), better: "high" }; st.phase = "result"; } }
      else if (a.type === "stop" && st.phase === "go" && H && (!a.tk || a.tk === st.tk)) st.phase = "score";
      else if (a.type === "sub" && from && (st.phase === "go" || st.phase === "score")) {
        if (a.items) st.subs[from] = { items: a.items.map((x) => String(x).slice(0, 40)).filter((x) => x.trim()).slice(0, 80) };
        else st.subs[from] = { n: Math.max(-1e9, Math.min(1e9, parseNum(a.n))) };
      } else if (a.type === "vote" && from && st.phase === "score" && c.type === "jury" && a.t !== from) st.votes[from] = a.t;
      else if (a.type === "strike" && H && st.phase === "score") { const k = a.t; st.strike[k] = !st.strike[k]; }
      else if (a.type === "save" && st.phase === "score" && H) {
        const local = !st.host, over = a.vals || {};
        const { v, extra } = arValues(st, local, over);
        const better = c.type === "nearest" ? "low" : c.type === "time" ? c.better || "low" : "high";
        st.res = { rows: award(st, v, better), better, cnt: extra.cnt || null };
        st.phase = "result";
      } else if (a.type === "next" && st.phase === "result" && H) { if (st.r < st.R) arNext(st); else st.phase = "final"; }
      return st;
    },
    render(root, st, ctx) {
      const local = ctx.mode === "local", c = st.c, host = hostOK(ctx);
      let body = "";
      const head = c ? `<div class="medan-bar" style="--mc:#e11d48"><span>🎯 <b>Ronde ${st.r}/${st.R}</b> · ${TYPE_LBL[c.type]}</span>${c.unit ? `<span>Satuan: ${esc(c.unit)}</span>` : ""}</div>` : "";
      const qcard = c ? `<div class="card actcard"><div class="act-type">${TYPE_LBL[c.type]}${c.tool ? " · ✂️ butuh bahan" : ""}</div><h2>${esc(c.t)}</h2>${c.dur && c.type !== "nearest" ? `<p class="muted">Waktu: ${c.dur} detik${c.type === "time" ? (c.better === "high" ? " (waktu TERLAMA menang)" : " (waktu TERCEPAT menang)") : ""}</p>` : ""}</div>` : "";
      if (st.phase === "intro") {
        body = `<div class="card medan-intro" style="--mc:#e11d48"><div class="mi-icon">🎯</div><h2>Arena Tantangan</h2><p class="story">Setiap ronde muncul quest acak: bisa melipat perahu kertas, menyebut kata berawalan huruf tertentu, membuat pantun tentang materi, pantomim konsep, menebak angka fakta Indonesia, atau menguji daya ingat istilah. Peringkatmu tiap ronde diubah menjadi poin piramida.</p>
        <ul class="rules"><li>🔢 <b>Hitung</b>: hasil terbanyak menang.</li><li>📝 <b>Sebanyak-banyaknya</b>: di mode online, jawaban UNIK bernilai 2, jawaban yang juga ditulis orang lain bernilai 1. Host bisa mencoret jawaban yang tidak valid.</li><li>🎭 <b>Tampil</b>: semua pemain memberi suara untuk penampil terbaik (tidak boleh memilih diri sendiri).</li><li>🕹️ <b>Mini game otak</b>: semua pemain memainkan mini game yang sama (istilah, logika, ingatan, ketelitian); skor tertinggi menang.</li><li>⏱️ <b>Stopwatch</b>, 🎯 <b>tebak terdekat</b>, 🧠 <b>daya ingat</b>: ikuti petunjuk di layar.</li></ul></div><div class="center">${hostBtn(ctx, "start", "▶️ Mulai Ronde 1")}</div>`;
      } else if (st.phase === "show") {
        body = qcard + `<div class="center">${host ? `<button class="btn big" data-act="go">${c.type === "nearest" ? "🎯 Buka tebakan" : c.type === "mini" ? "🕹️ Buka mini game" : "⏱️ Mulai!"}</button> <button class="btn ghost" data-act="reroll">🔄 Ganti quest</button>` : waitMsg("Bersiap! Host akan memulai…")}</div>`;
      } else if (st.phase === "mini") {
        body = qcard + GK.miniHTML(st, ctx);
      } else if (st.phase === "memo") {
        ctx.auto(st.ends, { type: "memoEnd", tk: st.tk });
        body = `<h2 class="center">🧠 Hafalkan!</h2>${timer(st.ends, 1)}<div class="memo-grid">${c.words.map((w) => `<span>${esc(w)}</span>`).join("")}</div><p class="center muted">Istilah akan disembunyikan saat waktu habis.</p>`;
      } else if (st.phase === "go") {
        ctx.auto(st.ends + 600, { type: "stop", tk: st.tk });
        const listIn = !local && (c.type === "list" || c.type === "memory");
        body = qcard + timer(st.ends, 1) + (listIn ? `<div class="card"><label class="fld"><span>Tulis satu jawaban per baris</span><textarea id="items" data-keep="items" rows="7" placeholder="jawaban 1&#10;jawaban 2&#10;…"></textarea></label><div class="center"><button class="btn" data-act="sub">📤 Kirim jawaban</button> ${st.subs[ctx.me] ? `<span class="muted">✔️ Terkirim (${st.subs[ctx.me].items.length})</span>` : ""}</div></div>` : `<p class="center muted">${local ? "Kerjakan bersamaan! Hasil dicatat setelah waktu habis." : c.type === "list" ? "" : "Kerjakan di dunia nyata! Setelah waktu habis, isi hasilmu."}</p>`) + `<div class="center">${host ? `<button class="btn ghost" data-act="stop">⏹️ Selesai lebih cepat</button>` : ""}</div>`;
      } else if (st.phase === "score") {
        body = qcard;
        if (c.type === "jury") {
          if (local) body += `<div class="card"><h3>🗳️ Voting angkat tangan</h3><p class="muted">Untuk setiap penampil, hitung berapa orang yang memilihnya sebagai terbaik (tidak boleh memilih diri sendiri), lalu isi jumlah suaranya.</p>${numForm(st, "suara")}<div class="center"><button class="btn big" data-act="save">📊 Hitung Peringkat</button></div></div>`;
          else {
            const n = Object.keys(st.votes).length;
            body += `<div class="card"><h3>🗳️ Siapa penampil terbaik?</h3><p class="muted">${n}/${st.players.length} sudah memilih.</p>${st.votes[ctx.me] ? `<p class="center">Kamu memilih <b>${esc(U.pname(st, st.votes[ctx.me]))}</b>. Boleh ganti.</p>` : ""}<div class="vote-grid">${st.players.filter((p) => p.id !== ctx.me).map((p) => `<button class="vote ${st.votes[ctx.me] === p.id ? "on" : ""}" data-act="vote" data-t="${p.id}">${U.av(p, 1)}<b>${esc(p.name)}</b></button>`).join("")}</div>${host ? `<div class="center"><button class="btn big" data-act="save">📊 Tutup voting & hitung</button></div>` : ""}</div>`;
          }
        } else if (local) {
          body += `<div class="card"><h3>📥 Masukkan hasil tiap pemain ${c.unit ? `(${esc(c.unit)})` : ""}</h3>${c.type === "nearest" ? `<p class="muted">Setiap pemain menulis tebakannya di kertas, lalu tunjukkan bersamaan!</p>` : c.type === "list" || c.type === "memory" ? `<p class="muted">Hitung jawaban yang valid (jawaban ganda/tidak sesuai dicoret bersama).</p>` : ""}${numForm(st, c.unit || "")}<div class="center"><button class="btn big" data-act="save">📊 Hitung Peringkat</button></div></div>`;
        } else if (c.type === "list" || c.type === "memory") {
          const subN = Object.keys(st.subs).length;
          body += `${st.subs[ctx.me] ? "" : `<div class="card"><label class="fld"><span>Waktu habis! Kirim jawabanmu sekarang</span><textarea id="items" data-keep="items" rows="5"></textarea></label><div class="center"><button class="btn" data-act="sub">📤 Kirim</button></div></div>`}
          <div class="card"><h3>📋 Jawaban masuk (${subN}/${st.players.length})</h3>${host ? `<p class="muted">Ketuk jawaban yang tidak valid untuk mencoretnya.</p>` : ""}${listReview(st, ctx)}${host ? `<div class="center"><button class="btn big" data-act="save">📊 Hitung Peringkat</button></div>` : waitMsg("Host sedang memeriksa jawaban…")}</div>`;
        } else {
          const mine = (st.subs[ctx.me] || {}).n;
          body += `<div class="card center"><h3>${c.type === "nearest" ? "🎯 Tebakanmu" : "📥 Hasilmu"} ${c.unit ? `(${esc(c.unit)})` : ""}</h3><div class="clue-in"><input id="num" data-keep="num" inputmode="decimal" placeholder="angka"><button class="btn" data-act="sub">Kirim</button></div>${mine !== undefined ? `<p class="muted">Terkirim: <b>${fmt(mine)}</b>. Boleh dikirim ulang sebelum dihitung.</p>` : ""}</div>
          <div class="card"><h3>Status (${Object.keys(st.subs).length}/${st.players.length})</h3><div class="lobby-pl">${st.players.map((p) => `<span class="chip ${st.subs[p.id] ? "" : "off"}">${U.av(p)}<b>${esc(p.name)}</b> ${st.subs[p.id] ? (c.type === "nearest" ? "✔️" : fmt(st.subs[p.id].n)) : "…"}</span>`).join("")}</div>${host ? `${c.type === "nearest" ? "" : `<details><summary>✏️ Koreksi hasil (host)</summary>${numForm(st, c.unit || "", true)}</details>`}<div class="center"><button class="btn big" data-act="save">📊 Hitung Peringkat</button></div>` : ""}</div>`;
        }
      } else if (st.phase === "result") {
        const R = st.res, fmtV = (r) => (r.val === undefined || !Number.isFinite(r.val) ? "–" : c.type === "nearest" ? `selisih ${fmt(r.val)}` : c.type === "jury" ? `${r.val} suara` : c.type === "mini" || (c.type === "list" && !local) ? `${r.val} poin` : `${fmt(r.val)} ${esc(c.unit || "")}`);
        body = `<h2 class="center">📊 Hasil Ronde ${st.r}</h2><div class="card actcard"><div class="act-type">${TYPE_LBL[c.type]}</div><h3>${esc(c.t)}</h3></div>${c.type === "nearest" ? `<div class="big-answer">Jawaban: <b>${fmt(c.ans)} ${esc(c.unit)}</b></div>` : ""}
        ${pyramidHTML(R.rows.map((r) => ({ p: U.player(st, r.id), pts: `+${r.pts}`, sub: fmtV(r) })), { tierPts: 1 })}
        ${c.l ? `<div class="card reflect"><h3>🧠 Tahukah kamu?</h3><p>${esc(c.l)}</p></div>` : ""}
        ${c.type === "memory" ? `<div class="card"><h4>🧠 Istilah yang harus diingat</h4><div class="memo-grid sm">${c.words.map((w) => `<span>${esc(w)}</span>`).join("")}</div></div>` : ""}
        ${c.ref ? `<details class="card"><summary>📚 Contoh istilah dari bab ini</summary><p>${c.ref.map(esc).join(" · ")}</p></details>` : ""}
        ${factCard(st, st.r)}<div class="center">${hostBtn(ctx, "next", st.r < st.R ? `▶️ Ronde ${st.r + 1}` : "🏆 Hasil Akhir")}</div>`;
      } else if (st.phase === "final") {
        body = `<h2 class="center">🏆 Piramida Akhir Arena</h2>${finalPyr(st)}<div class="card reflect"><h3>🎓 Refleksi</h3><p>Setiap orang punya kecerdasan berbeda: ada yang cepat menghafal, ada yang terampil tangan, ada yang pandai tampil. Masyarakat juga butuh beragam keahlian, itulah <b>diferensiasi profesi</b>. Quest mana yang paling cocok denganmu?</p></div>`;
      }
      layout(root, head + body, `<h4>📋 Klasemen</h4>${board(st, ctx)}${sideLegend}`);
      const inp = root.querySelector("#num");
      if (inp) inp.onkeydown = (e) => { if (e.key === "Enter") root.querySelector('[data-act="sub"]').click(); };
      bindClicks(root, ctx, (a) => {
        if (a.type === "mplay") { GK.miniOpen(st, ctx, a.t); return false; }
        if (a.type === "sub") {
          const ta = root.querySelector("#items");
          if (ta) a.items = ta.value.split(/\n|,|;/).map((x) => x.trim()).filter(Boolean);
          else a.n = (root.querySelector("#num") || {}).value;
        }
        if (a.type === "save") { const vals = {}; root.querySelectorAll("[data-v]").forEach((x) => { if (x.value !== "") vals[x.dataset.v] = parseNum(x.value); }); a.vals = vals; }
      });
    }
  });
  function numForm(st, unit, override) {
    return `<div class="score-form">${st.players.map((p) => `<label class="sf-row">${U.av(p)}<span>${esc(p.name)}</span><input inputmode="decimal" data-v="${p.id}" data-keep="v${p.id}" placeholder="${override ? "(otomatis)" : "0"}">${unit ? `<small>${esc(unit)}</small>` : ""}</label>`).join("")}</div>`;
  }
  function listReview(st, ctx) {
    const host = hostOK(ctx), cnt = {}, c = st.c, words = (c.words || []).map(U.norm);
    st.players.forEach((p) => [...new Set(((st.subs[p.id] || {}).items || []).map(U.norm))].forEach((k) => (cnt[k] = (cnt[k] || 0) + 1)));
    return st.players.map((p) => {
      const items = (st.subs[p.id] || {}).items;
      if (!items) return `<div class="lr"><b>${esc(p.name)}</b> <span class="muted">belum mengirim…</span></div>`;
      const seen = new Set();
      return `<div class="lr"><b>${U.av(p)} ${esc(p.name)} (${items.length})</b><div class="lr-items">${items.filter((x) => { const k = U.norm(x); if (!k || seen.has(k)) return false; seen.add(k); return true; }).map((x) => {
        const k = U.norm(x), struck = st.strike[p.id + ":" + k], bad = c.type === "memory" && !words.includes(k);
        return `<button class="it ${struck || bad ? "struck" : ""} ${cnt[k] > 1 ? "dup" : "uniq"}" ${host ? `data-act="strike" data-t="${p.id}:${k}"` : "disabled"}>${esc(x)}${c.type === "list" ? (cnt[k] > 1 ? " ·1" : " ·2⭐") : ""}</button>`;
      }).join("")}</div></div>`;
    }).join("");
  }

  /* =========================================================
     TEBAK KATA — gaya Heads Up / Tabu
     ========================================================= */
  function wordDeck(ch) {
    const m = new Map();
    (ch.words || []).forEach(([w, h]) => m.set(w, h));
    (ch.match || []).forEach(([w, h]) => { if (!m.has(w)) m.set(w, h); });
    ch.pairs.forEach(([a, b, e]) => { if (!m.has(a)) m.set(a, e); if (!m.has(b)) m.set(b, e); });
    return [...m.entries()];
  }
  const STYLES = { jelaskan: ["🗣️ Jelaskan", "Jelaskan dengan kata-kata TANPA menyebut kata itu (dan tanpa kata dasarnya)."], pantomim: ["🤐 Pantomim", "Peragakan TANPA suara sama sekali!"], satukata: ["☝️ Satu Kata", "Hanya boleh mengucapkan SATU kata petunjuk per kartu."] };
  Games.register({
    id: "tebak", name: "Tebak Kata", icon: "🗣️", min: 3, max: 12,
    desc: "Gaya Heads Up dan Tabu: pemandu menjelaskan, memeragakan, atau memberi satu kata petunjuk, penebak berpacu dengan waktu. Semua istilah bab berganti-ganti, lengkap dengan arti di akhir giliran.",
    avail: (ch) => wordDeck(ch).length >= 10,
    options() {
      return [
        { id: "style", label: "Gaya petunjuk", def: "campur", choices: [["campur", "🎲 Bergantian: jelaskan → pantomim → satu kata"], ["jelaskan", "🗣️ Jelaskan saja"], ["pantomim", "🤐 Pantomim saja"]] },
        { id: "dur", label: "Waktu per giliran", def: "60", choices: [["45", "45 detik"], ["60", "60 detik"], ["90", "90 detik"]] },
        { id: "laps", label: "Putaran", def: "1", choices: [["1", "Semua menebak 1×"], ["2", "Semua menebak 2×"]] }
      ];
    },
    init(players, chId, o) {
      return { players, chId, deck: U.shuffle(wordDeck(U.ch(chId))), wi: 0, t: 0, T: players.length * (+o.laps || 1), dur: +o.dur || 60, style: o.style || "campur", totals: {}, phase: "ready", got: [], tk: 0, hist: [] };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const n = st.players.length, g = st.players[st.t % n].id, cl = st.players[(st.t + 1) % n].id, H = isHostAct(st, from);
      if (a.type === "begin" && st.phase === "ready" && (H || from === cl || from === g)) { st.phase = "play"; st.ends = Date.now() + st.dur * 1000; st.got = []; st.tk++; }
      else if ((a.type === "ok" || a.type === "skip") && st.phase === "play" && (!from || from === cl || H)) {
        const w = st.deck[st.wi % st.deck.length];
        st.got.push({ w: w[0], h: w[1], ok: a.type === "ok" });
        if (a.type === "ok") { st.totals[g] = tot(st, g) + 1; st.totals[cl] = tot(st, cl) + 1; }
        st.wi++;
      } else if (a.type === "timeup" && st.phase === "play" && H && (!a.tk || a.tk === st.tk)) {
        st.phase = "recap"; st.hist.push({ g, cl, n: st.got.filter((x) => x.ok).length });
        st.wi++;
      } else if (a.type === "next" && st.phase === "recap" && H) { st.t++; st.phase = st.t >= st.T ? "final" : "ready"; }
      return st;
    },
    render(root, st, ctx) {
      const n = st.players.length, g = st.players[st.t % n].id, cl = st.players[(st.t + 1) % n].id, local = ctx.mode === "local";
      const sk = st.style === "campur" ? ["jelaskan", "pantomim", "satukata"][st.t % 3] : st.style, S = STYLES[sk];
      const w = st.deck[st.wi % st.deck.length];
      let body = `<div class="medan-bar" style="--mc:#0ea5e9"><span>🗣️ <b>Giliran ${Math.min(st.t + 1, st.T)}/${st.T}</b> · ${S[0]}</span><span>Penebak: ${esc(U.pname(st, g))} · Pemandu: ${esc(U.pname(st, cl))}</span></div>`;
      if (st.phase === "ready") {
        body += `<div class="duo">${U.av(U.player(st, cl), 1)}<div><small>Pemandu</small><b>${esc(U.pname(st, cl))}</b></div><span class="arrow">➜</span>${U.av(U.player(st, g), 1)}<div><small>Penebak</small><b>${esc(U.pname(st, g))}</b></div></div>
        <div class="card center"><h3>${S[0]}</h3><p>${S[1]}</p><p class="muted">${local ? `Berikan perangkat kepada <b>${esc(U.pname(st, cl))}</b> (pemandu). ${esc(U.pname(st, g))} jangan melihat layar! Tekan ✅ jika tebakan benar, ⏭️ untuk lewati.` : `Hanya penebak yang tidak bisa melihat kata. Pemandu menekan ✅/⏭️.`} Setiap kata benar: +1 untuk penebak DAN pemandu.</p>${local || ctx.me === cl || ctx.me === g || ctx.isHost ? `<button class="btn big" data-act="begin">⏱️ Mulai ${st.dur} detik</button>` : waitMsg("Menunggu pemandu memulai…")}</div>`;
      } else if (st.phase === "play") {
        ctx.auto(st.ends + 300, { type: "timeup", tk: st.tk });
        const seeWord = local || ctx.me !== g, ctrl = local || ctx.me === cl;
        body += timer(st.ends, 1) + (seeWord ? `<div class="wordcard"><div class="wc-w">${esc(w[0])}</div><div class="wc-h">${esc(w[1])}</div>${local ? `<div class="muted small">🙈 ${esc(U.pname(st, g))} jangan lihat!</div>` : ""}</div>` : `<div class="wordcard hidden"><div class="wc-w">❓</div><div class="wc-h">Dengarkan ${esc(U.pname(st, cl))} dan tebak dengan lantang!</div></div>`)
          + (ctrl ? `<div class="center hu-btns"><button class="btn big bad" data-act="skip">⏭️ Lewati</button><button class="btn big good" data-act="ok">✅ Benar!</button></div>` : "")
          + `<p class="center">Benar: <b>${st.got.filter((x) => x.ok).length}</b></p>`;
      } else if (st.phase === "recap") {
        const h = st.hist[st.hist.length - 1];
        body += `<h2 class="center">⏰ Waktu habis! ${h.n} kata benar</h2><div class="card"><h4>📚 Kata pada giliran ini & artinya</h4><ul class="recap">${st.got.map((x) => `<li class="${x.ok ? "good" : "badx"}">${x.ok ? "✅" : "⏭️"} <b>${esc(x.w)}</b>: ${esc(x.h)}</li>`).join("") || "<li>Tidak ada kata.</li>"}</ul></div><div class="center">${hostBtn(ctx, "next", st.t + 1 < st.T ? "▶️ Giliran berikutnya" : "🏆 Hasil Akhir")}</div>`;
      } else if (st.phase === "final") {
        const best = [...st.hist].sort((a, b) => b.n - a.n)[0];
        body += `<h2 class="center">🏆 Piramida Tebak Kata</h2>${finalPyr(st)}${best ? `<div class="insight">🤝 Duo terbaik: <b>${esc(U.pname(st, best.cl))}</b> ➜ <b>${esc(U.pname(st, best.g))}</b> dengan ${best.n} kata. Menjelaskan konsep dengan kata-kata sendiri adalah cara belajar paling ampuh (teknik Feynman)!</div>` : ""}`;
      }
      layout(root, body, `<h4>📋 Skor</h4>${board(st, ctx, { cur: g })}`);
      bindClicks(root, ctx);
    }
  });

  /* =========================================================
     GARIS WAKTU — susun kartu peristiwa sesuai kronologi
     ========================================================= */
  let tlSel = null;
  function tlEnd(st) {
    st.phase = "final";
    const left = st.players.filter((p) => !st.hands[p.id].length);
    left.forEach((p) => (st.totals[p.id] = tot(st, p.id) + 3));
    st.finishers = left.map((p) => p.id);
  }
  Games.register({
    id: "timeline", name: "Garis Waktu", icon: "🕰️", min: 2, max: 6,
    desc: "Setiap pemain memegang kartu peristiwa sejarah tanpa tanggal. Selipkan kartumu di posisi yang tepat pada garis waktu! Salah tempat = kartu dibuang dan ambil kartu baru. Habiskan kartumu duluan!",
    avail: (ch) => (ch.timeline || []).length >= 8,
    options() { return [{ id: "hand", label: "Kartu per pemain", def: "auto", choices: [["auto", "Otomatis"], ["2", "2 kartu"], ["3", "3 kartu"], ["4", "4 kartu"]] }]; },
    init(players, chId, o) {
      const ev = U.shuffle(U.ch(chId).timeline.map((e, i) => ({ ...e, k: i }))), n = players.length;
      let h = o.hand === "auto" || !o.hand ? (n <= 3 ? 4 : n <= 4 ? 3 : 2) : +o.hand;
      h = Math.max(1, Math.min(h, Math.floor((ev.length - 2) / n)));
      const hands = {};
      players.forEach((p) => (hands[p.id] = ev.splice(0, h)));
      return { players, chId, line: [ev.shift()], deck: ev, hands, turn: 0, rounds: 0, phase: "turn", totals: {}, last: null, stats: {} };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const cur = st.players[st.turn].id;
      if (a.type === "place" && st.phase === "turn" && (!from || from === cur)) {
        const hand = st.hands[cur], ci = hand.findIndex((c) => c.k === a.k); if (ci < 0) return st;
        const c = hand[ci], pos = Math.max(0, Math.min(st.line.length, a.pos | 0));
        const ok = (pos === 0 || st.line[pos - 1].y <= c.y) && (pos === st.line.length || c.y <= st.line[pos].y);
        hand.splice(ci, 1);
        const s = (st.stats[cur] = st.stats[cur] || { ok: 0, no: 0 });
        if (ok) { st.line.splice(pos, 0, c); st.totals[cur] = tot(st, cur) + 2; s.ok++; }
        else { s.no++; const right = st.line.findIndex((x) => x.y > c.y); st.line.splice(right < 0 ? st.line.length : right, 0, { ...c, miss: 1 }); if (st.deck.length) hand.push(st.deck.shift()); }
        st.last = { id: cur, c, ok }; st.phase = "res";
      } else if (a.type === "next" && st.phase === "res" && (!from || from === cur || isHostAct(st, from))) {
        st.turn = (st.turn + 1) % st.players.length;
        if (st.turn === 0) {
          st.rounds++;
          if (st.players.some((p) => !st.hands[p.id].length) || st.rounds >= 8 || st.players.every((p) => !st.hands[p.id].length)) return tlEnd(st), st;
        }
        st.phase = "turn"; tlSel = null;
      }
      return st;
    },
    render(root, st, ctx) {
      const cur = st.players[st.turn].id, mine = can(ctx, cur);
      const lineHTML = (slots) => `<div class="tl">${slots ? `<button class="tl-slot" data-act="slot" data-i="0">＋</button>` : ""}${st.line.map((e, i) => `<div class="tl-card ${e.miss ? "miss" : ""} ${st.last && st.last.c.k === e.k && st.phase === "res" ? "new" : ""}"><div class="tl-y">${esc(e.l)}</div><div class="tl-t">${esc(e.t)}</div></div>${slots ? `<button class="tl-slot" data-act="slot" data-i="${i + 1}">＋</button>` : ""}`).join("")}</div>`;
      let body = "";
      if (st.phase === "turn") {
        const hand = st.hands[cur];
        if (tlSel !== null && !hand.some((c) => c.k === tlSel)) tlSel = null;
        body = `<div class="turn-banner sm">${U.av(U.player(st, cur))}<div>Giliran <b>${esc(U.pname(st, cur))}</b> · sisa ${hand.length} kartu · dek ${st.deck.length}</div></div>
        ${mine ? `<p class="center"><b>1.</b> Pilih kartu dari tanganmu · <b>2.</b> Ketuk ＋ di posisi yang tepat pada garis waktu</p>` : waitMsg(`${esc(U.pname(st, cur))} sedang berpikir…`)}
        <div class="hand">${hand.map((c) => `<button class="hcard ${tlSel === c.k ? "sel" : ""}" ${mine ? `data-act="sel" data-i="${c.k}"` : "disabled"}>${esc(c.t)}<small>📅 ?</small></button>`).join("")}</div>
        <h4>🕰️ Garis waktu (lama ➜ baru)</h4>${lineHTML(mine && tlSel !== null)}`;
      } else if (st.phase === "res") {
        const L = st.last;
        body = `<div class="result ${L.ok ? "good" : "badx"}">${L.ok ? "✅ Tepat! +2 poin" : "❌ Kurang tepat. Kartu dipasang di posisi benarnya (merah) dan pemain mengambil kartu baru."}</div>
        <div class="card info"><div class="ev-h">📅 ${esc(L.c.l)}</div><h3>${esc(L.c.t)}</h3><p>${esc(L.c.d)}</p></div>${lineHTML(false)}
        <div class="center">${mine || ctx.isHost ? `<button class="btn big" data-act="next">Lanjut ➜</button>` : waitMsg("Menunggu…")}</div>`;
      } else {
        body = `<h2 class="center">🏆 Garis Waktu Selesai</h2>${st.finishers.length ? `<div class="insight">🏁 Kartu habis duluan (+3): ${st.finishers.map((id) => `<b>${esc(U.pname(st, id))}</b>`).join(", ")}</div>` : ""}${finalPyr(st)}
        <h3 class="sec">📜 Garis waktu lengkap</h3><div class="tl-full">${[...U.ch(st.chId).timeline].sort((a, b) => a.y - b.y).map((e) => `<div class="tlf"><b>${esc(e.l)}</b><span>${esc(e.t)}</span><small>${esc(e.d)}</small></div>`).join("")}</div>
        <div class="card reflect"><h3>🧠 Kenapa urutan penting?</h3><p>Sejarah adalah rangkaian sebab-akibat. Peristiwa sebelumnya menjadi latar peristiwa berikutnya: memahami <b>kronologi</b> membantu kita memahami <b>kausalitas</b>.</p></div>`;
      }
      layout(root, body, `<h4>📋 Skor</h4>${board(st, ctx, { cur, tag: (id) => `🃏${st.hands[id].length}` })}<div class="legend">Tepat = +2 · Kartu habis duluan = +3</div>`);
      bindClicks(root, ctx, (a) => {
        if (a.type === "sel") { tlSel = tlSel === a.i ? null : a.i; GK.rerender(); return false; }
        if (a.type === "slot") { if (tlSel === null) return false; a.type = "place"; a.k = tlSel; a.pos = a.i; tlSel = null; }
      });
    }
  });

  /* =========================================================
     GALI SITUS — memory match ala arkeolog
     ========================================================= */
  Games.register({
    id: "galisitus", name: "Gali Situs", icon: "⛏️", min: 2, max: 8,
    desc: "Jadi arkeolog! Gali dua petak tanah, temukan pasangan istilah dan maknanya. Cocok = poin dan gali lagi. Gali beruntun = bonus combo.",
    avail: (ch) => (ch.match || []).length >= 6,
    options(chId) { const m = (U.ch(chId).match || []).length; return [{ id: "size", label: "Luas situs", def: String(Math.min(8, m)), choices: [6, 8, 10, 12].filter((x) => x <= m).map((x) => [String(x), `${x} pasang (${x * 2} petak)`]) }]; },
    init(players, chId, o) {
      const ch = U.ch(chId), pairs = U.shuffle(ch.match).slice(0, Math.min(+o.size || 8, ch.match.length));
      const cards = U.shuffle(pairs.flatMap((p, i) => [{ pi: i, s: 0, x: p[0] }, { pi: i, s: 1, x: p[1] }]));
      return { players, chId, pairs, cards, open: [], found: {}, turn: 0, combo: 0, phase: "dig", totals: {}, tk: 0, last: null };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const cur = st.players[st.turn].id;
      if (a.type === "flip" && st.phase === "dig" && (!from || from === cur)) {
        const i = a.i; if (st.found[st.cards[i].pi] !== undefined || st.open.includes(i) || st.open.length >= 2) return st;
        st.open.push(i);
        if (st.open.length === 2) {
          const [x, y] = st.open.map((k) => st.cards[k]);
          st.tk++;
          if (x.pi === y.pi) {
            st.combo++; const pts = 2 + (st.combo > 1 ? 1 : 0);
            st.found[x.pi] = cur; st.totals[cur] = tot(st, cur) + pts; st.last = { ok: true, pi: x.pi, pts }; st.phase = "match";
          } else { st.combo = 0; st.last = { ok: false }; st.phase = "miss"; }
        }
      } else if (a.type === "cont" && (st.phase === "match" || st.phase === "miss") && (!from || from === cur || isHostAct(st, from)) && (!a.tk || a.tk === st.tk)) {
        const miss = st.phase === "miss"; st.open = [];
        if (Object.keys(st.found).length === st.pairs.length) st.phase = "final";
        else { st.phase = "dig"; if (miss) st.turn = (st.turn + 1) % st.players.length; }
      }
      return st;
    },
    render(root, st, ctx) {
      const cur = st.players[st.turn].id, mine = can(ctx, cur);
      let body = "";
      if (st.phase !== "final") {
        if (st.phase === "miss") ctx.auto(Date.now() + 1800, { type: "cont", tk: st.tk });
        body = `<div class="turn-banner sm">${U.av(U.player(st, cur))}<div>Giliran menggali: <b>${esc(U.pname(st, cur))}</b>${st.combo > 0 ? ` · 🔥 combo ${st.combo}` : ""}</div></div>
        <div class="dig-grid">${st.cards.map((c, i) => { const f = st.found[c.pi] !== undefined, o = st.open.includes(i); return `<button class="dig ${f ? "found" : ""} ${o ? "open" : ""} s${c.s}" ${mine && st.phase === "dig" && !f && !o ? `data-act="flip" data-i="${i}"` : "disabled"}>${f || o ? `<span>${esc(c.x)}</span>` : "🪨"}</button>`; }).join("")}</div>`;
        if (st.phase === "match") { const p = st.pairs[st.last.pi]; body += `<div class="result good">🏺 Temuan! <b>${esc(p[0])}</b> ↔ ${esc(p[1])} · +${st.last.pts}${st.last.pts > 2 ? " (combo!)" : ""}</div><div class="center">${mine || ctx.isHost ? `<button class="btn big" data-act="cont">⛏️ Gali lagi</button>` : ""}</div>`; }
        if (st.phase === "miss") body += `<div class="result badx">🪨 Bukan pasangan. Giliran berpindah…</div>`;
      } else {
        body = `<h2 class="center">🏆 Ekspedisi Selesai</h2>${finalPyr(st)}<h3 class="sec">🏺 Katalog temuan</h3><table class="tbl">${st.pairs.map((p, i) => `<tr><td><b>${esc(p[0])}</b></td><td>${esc(p[1])}</td><td>${U.chip(st, st.found[i])}</td></tr>`).join("")}</table>`;
      }
      layout(root, body, `<h4>📋 Skor</h4>${board(st, ctx, { cur })}<div class="legend">Pasangan = +2 · combo beruntun = +1</div>`);
      bindClicks(root, ctx, (a) => { if (a.type === "cont") a.tk = st.tk; });
    }
  });

  /* =========================================================
     SIDANG JURI & KAPTEN ALKI — vote rahasia serentak
     ========================================================= */
  function juriCases(ch, kind) {
    if (kind === "alki") return ch.alki.map((c) => ({ ...c }));
    if (ch.cases) return ch.cases.map((c) => ({ ...c, cats: ch.casesCats }));
    return ch.sort.items.map(([t, a]) => ({ t, a, cats: ch.sort.cats, e: `${t} termasuk "${ch.sort.cats[a]}".` }));
  }
  const MAP_PATHS = [
    "M150,6 C140,40 122,70 116,100 C112,125 104,140 98,152 L92,196",
    "M238,6 C232,40 218,62 216,90 C214,120 208,140 204,158 L200,196",
    "M340,6 C318,40 300,58 298,90 C298,120 296,140 282,164 L276,196"
  ];
  function alkiMap(hi) {
    const isl = `<g class="isl"><ellipse cx="62" cy="80" rx="60" ry="13" transform="rotate(38 62 80)"/><ellipse cx="160" cy="150" rx="46" ry="7" transform="rotate(4 160 150)"/><ellipse cx="172" cy="82" rx="33" ry="32"/><path d="M236,60 l8,0 l-2,30 l14,-12 l4,6 l-14,14 l10,22 l-7,3 l-10,-20 l-3,30 l-6,0 z"/><ellipse cx="216" cy="160" rx="9" ry="4"/><ellipse cx="240" cy="162" rx="12" ry="4"/><ellipse cx="268" cy="163" rx="10" ry="4"/><ellipse cx="290" cy="170" rx="12" ry="6"/><circle cx="300" cy="72" r="6"/><ellipse cx="312" cy="112" rx="14" ry="5"/><circle cx="292" cy="98" r="4"/><ellipse cx="360" cy="112" rx="40" ry="18"/></g>`;
    const names = ["ALKI I", "ALKI II", "ALKI III"];
    return `<svg class="alki-map" viewBox="0 0 400 200">${isl}${MAP_PATHS.map((d, i) => `<path class="lane l${i} ${hi === i ? "on" : hi !== undefined && hi !== null ? "dim" : ""}" d="${d}"/>`).join("")}${names.map((n, i) => `<text x="${[128, 222, 310][i]}" y="${[30, 30, 30][i]}" class="ln ${hi === i ? "on" : ""}">${n}</text>`).join("")}<text x="40" y="190" class="sea">Samudra Hindia</text><text x="330" y="190" class="sea">Laut Arafura</text><text x="300" y="20" class="sea">Pasifik</text></svg>`;
  }
  function juriReveal(st) {
    const c = st.cases[st.i], ids = st.players.map((p) => p.id), votes = st.votes;
    const right = ids.filter((id) => votes[id] === c.a), voted = ids.filter((id) => votes[id] !== undefined);
    const tally = c.cats.map((_, k) => voted.filter((id) => votes[id] === k).length);
    const maj = tally.indexOf(Math.max(...tally)), majWrong = maj !== c.a && voted.length > 1;
    const brave = majWrong ? right : [];
    right.forEach((id) => (st.totals[id] = tot(st, id) + 2 + (brave.includes(id) ? 2 : 0) + (st.first === id ? 1 : 0)));
    if (majWrong) st.majWrong++;
    st.rev = { tally, right, brave, majWrong };
    st.phase = "reveal";
  }
  function juriGame(kind) {
    const ALKI = kind === "alki";
    return {
      id: ALKI ? "alki" : "juri", name: ALKI ? "Kapten ALKI" : "Sidang Juri", icon: ALKI ? "⚓" : "⚖️", min: 2, max: 12,
      desc: ALKI ? "Jadi kapten dan petugas patroli laut! Tentukan jalur ALKI yang tepat untuk kapal asing, dan putuskan apakah aktivitas kapal di jalur itu sah atau pelanggaran. Peta menyala saat jawaban dibuka."
        : "Semua pemain menjadi juri. Kasus dibacakan, lalu SEMUA memberi putusan rahasia secara serentak. Benar = +2, dan berani beda dari mayoritas yang keliru = bonus +2. Rasakan tekanan konformitas!",
      avail: ALKI ? (ch) => !!ch.alki : () => true,
      options(chId) { const n = juriCases(U.ch(chId), kind).length; return [{ id: "n", label: "Jumlah kasus", def: String(Math.min(8, n)), choices: [5, 6, 8, 10, 12, 14].filter((x) => x <= n).map((x) => [String(x), `${x} kasus`]) }]; },
      init(players, chId, o) {
        const cs = U.shuffle(juriCases(U.ch(chId), kind)).slice(0, +o.n || 8);
        return { players, chId, cases: cs, i: 0, phase: "vote", votes: {}, totals: {}, majWrong: 0, first: null, tk: 1, ends: null };
      },
      isOver: (st) => st.phase === "final",
      reduce(st, a, from) {
        const H = isHostAct(st, from);
        if (a.type === "vote" && st.phase === "vote" && from) {
          if (st.votes[from] === undefined && a.c === st.cases[st.i].a && !st.first) st.first = from;
          st.votes[from] = a.c;
          if (st.players.every((p) => st.votes[p.id] !== undefined)) juriReveal(st);
        } else if (a.type === "setv" && st.phase === "vote" && !from) { st.votes[a.t] = a.c; }
        else if (a.type === "reveal" && st.phase === "vote" && H) juriReveal(st);
        else if (a.type === "next" && st.phase === "reveal" && H) {
          st.i++; st.votes = {}; st.first = null; st.rev = null; st.tk++;
          st.phase = st.i >= st.cases.length ? "final" : "vote";
        }
        return st;
      },
      render(root, st, ctx) {
        const local = ctx.mode === "local", ch = U.ch(st.chId);
        let body = "";
        if (st.phase !== "final") {
          const c = st.cases[st.i];
          body = `<div class="medan-bar" style="--mc:${ALKI ? "#0369a1" : "#7c2d12"}"><span>${ALKI ? "⚓" : "⚖️"} <b>${ALKI ? "Laporan" : "Perkara"} ${st.i + 1}/${st.cases.length}</b>${ch.casesTitle && !ALKI ? ` · ${esc(ch.casesTitle)}` : ""}</span><span>${ch.cases || ALKI ? "" : esc(ch.sort.prompt)}</span></div>
          ${ALKI ? alkiMap(st.phase === "reveal" ? c.map : null) : ""}<div class="card case"><div class="case-t">${esc(c.t)}</div></div>`;
          if (st.phase === "vote") {
            if (local) {
              body += `<p class="center muted">🖐️ Hitung "3, 2, 1!" lalu semua pemain menunjukkan jari bersamaan (1 jari = pilihan pertama, dst.). Catat pilihan tiap pemain:</p>
              <div class="vtable">${st.players.map((p) => `<div class="vrow">${U.av(p)}<span>${esc(p.name)}</span><div>${c.cats.map((k, j) => `<button class="vc ${st.votes[p.id] === j ? "on" : ""}" data-act="setv" data-t="${p.id}" data-c="${j}">${j + 1}. ${esc(k)}</button>`).join("")}</div></div>`).join("")}</div>
              <div class="center"><button class="btn big" data-act="reveal">🔨 Ketok palu: buka putusan</button></div>`;
            } else {
              const n = Object.keys(st.votes).length, mv = st.votes[ctx.me];
              body += `<div class="cat-btns">${c.cats.map((k, j) => `<button class="btn cat c${j} ${mv === j ? "on" : ""}" data-act="vote" data-c="${j}">${esc(k)}</button>`).join("")}</div><p class="center muted">${mv !== undefined ? "Putusanmu tersimpan (boleh diganti). " : ""}${n}/${st.players.length} juri sudah memutuskan. Jawaban benar tercepat dapat +1.</p>${ctx.isHost ? `<div class="center"><button class="btn ghost" data-act="reveal">Buka putusan sekarang</button></div>` : ""}`;
            }
          } else {
            const R = st.rev, tot0 = R.tally.reduce((s, x) => s + x, 0) || 1;
            body += `<div class="bars">${c.cats.map((k, j) => `<div class="bar ${j === c.a ? "ok" : ""}"><span>${j === c.a ? "✅ " : ""}${esc(k)}</span><i style="width:${(R.tally[j] / tot0) * 100}%"></i><b>${R.tally[j]}</b><div class="who">${st.players.filter((p) => st.votes[p.id] === j).map((p) => U.av(p)).join("")}</div></div>`).join("")}</div>
            <div class="expl good"><b>Putusan: ${esc(c.cats[c.a])}.</b> ${esc(c.e || "")}</div>
            ${R.majWrong ? `<div class="insight">🐑 Mayoritas juri keliru! ${R.brave.length ? `${R.brave.map((id) => `<b>${esc(U.pname(st, id))}</b>`).join(", ")} berani berbeda dan benar: bonus +2.` : "Tidak ada yang benar."} Inilah <i>konformitas</i>: kecenderungan ikut suara terbanyak.</div>` : ""}
            ${st.first ? `<div class="muted center">⚡ Tercepat benar: ${esc(U.pname(st, st.first))} (+1)</div>` : ""}
            <div class="center">${hostBtn(ctx, "next", st.i + 1 < st.cases.length ? "➡️ Kasus berikutnya" : "🏆 Hasil akhir")}</div>`;
          }
        } else {
          body = `<h2 class="center">🏆 ${ALKI ? "Kapten Terbaik" : "Juri Terbaik"}</h2>${finalPyr(st)}<div class="card reflect"><h3>🧠 Refleksi</h3>${ALKI ? `<p>Indonesia menetapkan 3 ALKI (PP No. 37 Tahun 2002) sebagai konsekuensi negara kepulauan menurut UNCLOS 1982. Kapal asing boleh melintas secara terus-menerus, langsung, dan secepatnya. Sebaliknya, berhenti, menangkap ikan, riset, latihan militer, dan mencemari laut dilarang. Mengawasi ALKI = menjaga kedaulatan sekaligus peluang ekonomi Poros Maritim Dunia.</p>` : `<p>Mayoritas keliru sebanyak <b>${st.majWrong}×</b>. Dalam diskusi kelas, media sosial, bahkan pengadilan, suara terbanyak belum tentu benar. Putuskan berdasarkan <b>dasar hukum dan konsep</b>, bukan ikut-ikutan.</p>`}</div>`;
        }
        layout(root, body, `<h4>📋 Skor</h4>${board(st, ctx)}<div class="legend">Benar = +2 · benar saat mayoritas keliru = +2 bonus · ${local ? "" : "tercepat benar = +1"}</div>`);
        bindClicks(root, ctx);
      }
    };
  }
  Games.register(juriGame("juri"));
  Games.register(juriGame("alki"));

  /* =========================================================
     HITUNG CEPAT — soal hitungan dibuat otomatis, adu cepat
     ========================================================= */
  const R = (a, b, s = 1) => a + s * Math.floor(Math.random() * ((b - a) / s + 1));
  const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
  const n0 = (x) => x.toLocaleString("id-ID");
  const CALC = {
    kependudukan: [
      () => { const L = R(800, 2000, 10), M = R(200, 700, 10), I = R(50, 400, 10), E = R(50, 400, 10), a = L - M + I - E; return { q: `Desa Sukamaju tahun ini mencatat ${n0(L)} kelahiran, ${n0(M)} kematian, ${n0(I)} pendatang (imigrasi), dan ${n0(E)} penduduk pindah keluar (emigrasi). Berapa pertambahan penduduk totalnya?`, a, u: "jiwa", f: "Pertumbuhan total = (L − M) + (I − E)", s: `(${n0(L)} − ${n0(M)}) + (${n0(I)} − ${n0(E)}) = ${n0(a)} jiwa` }; },
      () => { const P = R(100, 900, 5) * 1000, A = R(50, 400, 5), a = round(P / A, 1); return { q: `Kabupaten X berpenduduk ${n0(P)} jiwa dengan luas ${n0(A)} km². Berapa kepadatan penduduk aritmetiknya?`, a, u: "jiwa/km²", f: "Kepadatan = jumlah penduduk ÷ luas wilayah", s: `${n0(P)} ÷ ${n0(A)} = ${fmt(a, 1)} jiwa/km²` }; },
      () => { const Lk = R(40, 60, 1) * 1000, Pr = R(40, 60, 1) * 1000, a = round((Lk / Pr) * 100, 1); return { q: `Penduduk laki-laki suatu kota ${n0(Lk)} jiwa dan perempuan ${n0(Pr)} jiwa. Berapa rasio jenis kelaminnya (sex ratio)?`, a, u: "", f: "Sex ratio = (laki-laki ÷ perempuan) × 100", s: `(${n0(Lk)} ÷ ${n0(Pr)}) × 100 = ${fmt(a, 1)}. Artinya ada ±${Math.round(a)} laki-laki per 100 perempuan.` }; },
      () => { const a1 = R(20, 40) * 1000, a2 = R(50, 70) * 1000, a3 = R(3, 10) * 1000, a = round(((a1 + a3) / a2) * 100, 1); return { q: `Penduduk usia 0–14 tahun = ${n0(a1)}, usia 15–64 tahun = ${n0(a2)}, usia 65+ = ${n0(a3)}. Berapa angka beban ketergantungan (dependency ratio)?`, a, u: "", f: "DR = (usia 0–14 + usia 65+) ÷ usia 15–64 × 100", s: `(${n0(a1)} + ${n0(a3)}) ÷ ${n0(a2)} × 100 = ${fmt(a, 1)}. Setiap 100 penduduk produktif menanggung ±${Math.round(a)} penduduk nonproduktif.` }; },
      () => { const P = R(20, 90) * 10000, B = R(30, 120) * 100, a = round((B / P) * 1000, 1); return { q: `Kota Y berpenduduk ${n0(P)} jiwa. Dalam setahun lahir ${n0(B)} bayi. Berapa angka kelahiran kasar (CBR)?`, a, u: "per 1.000 penduduk", f: "CBR = (jumlah kelahiran ÷ jumlah penduduk) × 1.000", s: `(${n0(B)} ÷ ${n0(P)}) × 1.000 = ${fmt(a, 1)}‰` }; },
      () => { const P0 = R(10, 50) * 10000, r = R(1, 3), t = 2, a = Math.round(P0 * (1 + r / 100) ** t); return { q: `Penduduk kota Z tahun 2024 sebanyak ${n0(P0)} jiwa dengan laju pertumbuhan ${r}% per tahun (geometrik). Berapa perkiraan penduduknya 2 tahun kemudian?`, a, u: "jiwa", f: "Pt = P0 × (1 + r)ᵗ", s: `${n0(P0)} × (1 + ${r / 100})² = ${n0(a)} jiwa`, tol: 0.005 }; }
    ],
    pendapatan: [
      () => { const C = R(500, 900, 10), I = R(100, 300, 10), G = R(100, 250, 10), X = R(100, 300, 10), M = R(80, 280, 10), a = C + I + G + X - M; return { q: `Data perekonomian (triliun rupiah): Konsumsi rumah tangga ${C}, Investasi ${I}, Pengeluaran pemerintah ${G}, Ekspor ${X}, Impor ${M}. Berapa PDB menurut pendekatan pengeluaran?`, a, u: "triliun rupiah", f: "Y = C + I + G + (X − M)", s: `${C} + ${I} + ${G} + (${X} − ${M}) = ${a} triliun` }; },
      () => { const Y = R(200, 900, 10), P = R(20, 90, 5), a = round((Y * 1000) / P, 1); return { q: `Pendapatan nasional negara A sebesar Rp${Y} triliun dengan jumlah penduduk ${P} juta jiwa. Berapa pendapatan per kapitanya (dalam juta rupiah)?`, a, u: "juta rupiah", f: "Pendapatan per kapita = pendapatan nasional ÷ jumlah penduduk", s: `Rp${Y} triliun ÷ ${P} juta = Rp${fmt(a, 1)} juta per orang` }; },
      () => { const Nm = R(400, 900, 10), D = R(105, 140, 5), a = round((Nm / D) * 100, 1); return { q: `PDB nominal suatu negara Rp${Nm} triliun dengan indeks harga (deflator) ${D}. Berapa PDB riilnya?`, a, u: "triliun rupiah", f: "PDB riil = PDB nominal ÷ deflator × 100", s: `${Nm} ÷ ${D} × 100 = ${fmt(a, 1)} triliun` }; },
      () => { const G = R(500, 900, 10), F = R(-60, 60, 10), Dp = R(20, 80, 10), a = G + F - Dp; return { q: `PDB Rp${G} triliun, pendapatan faktor produksi neto dari luar negeri ${F >= 0 ? "Rp" + F : "−Rp" + -F} triliun, dan penyusutan Rp${Dp} triliun. Berapa NNP?`, a, u: "triliun rupiah", f: "GNP = PDB + pendapatan faktor neto; NNP = GNP − penyusutan", s: `GNP = ${G} + (${F}) = ${G + F}; NNP = ${G + F} − ${Dp} = ${a} triliun` }; },
      () => { const NNP = R(400, 800, 10), T = R(20, 80, 5), S = R(5, 30, 5), a = NNP - T + S; return { q: `NNP Rp${NNP} triliun, pajak tidak langsung Rp${T} triliun, dan subsidi Rp${S} triliun. Berapa NNI (pendapatan nasional neto)?`, a, u: "triliun rupiah", f: "NNI = NNP − pajak tidak langsung + subsidi", s: `${NNP} − ${T} + ${S} = ${a} triliun` }; },
      () => { const w = R(200, 400, 10), r = R(50, 150, 10), i = R(30, 100, 10), p = R(60, 200, 10), a = w + r + i + p; return { q: `Pendapatan faktor produksi (triliun rupiah): upah ${w}, sewa ${r}, bunga ${i}, laba ${p}. Berapa pendapatan nasional menurut pendekatan pendapatan?`, a, u: "triliun rupiah", f: "Y = upah + sewa + bunga + laba", s: `${w} + ${r} + ${i} + ${p} = ${a} triliun` }; }
    ],
    tenagakerja: [
      () => { const UK = R(100, 300) * 1000, AK = Math.round(UK * R(60, 75) / 100 / 100) * 100, a = round((AK / UK) * 100, 1); return { q: `Penduduk usia kerja suatu kota ${n0(UK)} jiwa, dan ${n0(AK)} di antaranya termasuk angkatan kerja. Berapa TPAK (Tingkat Partisipasi Angkatan Kerja)?`, a, u: "%", f: "TPAK = angkatan kerja ÷ penduduk usia kerja × 100%", s: `${n0(AK)} ÷ ${n0(UK)} × 100% = ${fmt(a, 1)}%` }; },
      () => { const AK = R(50, 200) * 1000, U0 = Math.round(AK * R(3, 9) / 100 / 10) * 10, a = round((U0 / AK) * 100, 2); return { q: `Angkatan kerja suatu provinsi ${n0(AK)} orang, ${n0(U0)} di antaranya menganggur. Berapa Tingkat Pengangguran Terbuka (TPT)?`, a, u: "%", f: "TPT = pengangguran ÷ angkatan kerja × 100%", s: `${n0(U0)} ÷ ${n0(AK)} × 100% = ${fmt(a, 2)}%` }; },
      () => { const B = R(80, 200) * 1000, U0 = R(3, 15) * 1000, a = B + U0; return { q: `Di suatu kabupaten ada ${n0(B)} orang bekerja dan ${n0(U0)} orang menganggur (mencari kerja). Berapa jumlah angkatan kerjanya?`, a, u: "orang", f: "Angkatan kerja = bekerja + pengangguran", s: `${n0(B)} + ${n0(U0)} = ${n0(a)} orang` }; },
      () => { const P = R(200, 400) * 1000, UK = Math.round(P * 0.7 / 1000) * 1000, BAK = R(40, 90) * 1000, a = UK - BAK; return { q: `Penduduk usia kerja ${n0(UK)} orang. Sebanyak ${n0(BAK)} orang bukan angkatan kerja (sekolah, mengurus rumah tangga, dll.). Berapa angkatan kerjanya?`, a, u: "orang", f: "Angkatan kerja = usia kerja − bukan angkatan kerja", s: `${n0(UK)} − ${n0(BAK)} = ${n0(a)} orang` }; }
    ],
    wilayah: [
      () => { const PA = R(20, 90) * 1000, PB = R(20, 90) * 1000, d = R(10, 60), a = round((PA * PB) / (d * d)); return { q: `Kota A berpenduduk ${n0(PA)} jiwa dan kota B ${n0(PB)} jiwa. Jarak keduanya ${d} km. Berapa kekuatan interaksinya menurut teori gravitasi (k = 1)?`, a, u: "", f: "I = k × (PA × PB) ÷ d²", s: `(${n0(PA)} × ${n0(PB)}) ÷ ${d}² = ${fmt(a)}`, tol: 0.005 }; },
      () => { const PA = R(4, 30) * 10000, PB = R(1, 9) * 10000, d = R(10, 60), a = round(d / (1 + Math.sqrt(PA / PB)), 2); return { q: `Jarak kota A (${n0(PA)} jiwa) dan kota B (${n0(PB)} jiwa) adalah ${d} km. Di mana titik henti (breaking point) diukur dari kota B (yang lebih kecil)?`, a, u: "km dari B", f: "DAB = d ÷ (1 + √(PA ÷ PB))", s: `${d} ÷ (1 + √(${n0(PA)} ÷ ${n0(PB)})) = ${fmt(a)} km dari kota B` }; },
      () => { const A = R(8, 14), B = R(3, 7), C = R(1, 4), L = R(3, 8), a = (A + B + C) / L; return { q: `Pada peta suatu desa terdapat ${A} + ${B} + ${C} = ${A + B + C} jalan yang menghubungkan ${L} simpul. Berapa indeks konektivitas (β)?`, a: round(a), u: "", f: "β = jumlah jaringan jalan ÷ jumlah simpul", s: `${A + B + C} ÷ ${L} = ${fmt(round(a))}` }; },
      () => { const p = R(2, 9) * 10, sk = [25000, 50000, 100000, 250000][R(0, 3)], a = (p * sk) / 100000; return { q: `Jarak dua kota pada peta berskala 1 : ${n0(sk)} adalah ${p} cm. Berapa jarak sebenarnya?`, a, u: "km", f: "Jarak sebenarnya = jarak peta × penyebut skala (cm → km bagi 100.000)", s: `${p} × ${n0(sk)} = ${n0(p * sk)} cm = ${fmt(a)} km` }; },
      () => { const h1 = R(2, 9) * 100, h2 = h1 + R(1, 9) * 100, ci = [12.5, 25, 50][R(0, 2)], a = (h2 - h1) / ci + 1; return { q: `Garis kontur pada peta memiliki interval kontur ${ci} m. Berapa banyak garis kontur antara ketinggian ${h1} m dan ${h2} m (keduanya dihitung)?`, a: round(a, 0), u: "garis", f: "n = (selisih tinggi ÷ interval kontur) + 1", s: `(${h2} − ${h1}) ÷ ${ci} + 1 = ${fmt(round(a, 0))} garis` }; }
    ],
    pasar: [
      () => { const a1 = R(80, 200, 10), b1 = R(1, 4), c1 = R(5, 30, 5), d1 = R(1, 4), P = (a1 - c1) / (b1 + d1); const Pr = round(P, 2), Q = round(a1 - b1 * Pr, 2); return { q: `Fungsi permintaan Qd = ${a1} − ${b1}P dan penawaran Qs = ${c1} + ${d1}P. Berapa harga keseimbangan (P)?`, a: Pr, u: "", f: "Keseimbangan: Qd = Qs", s: `${a1} − ${b1}P = ${c1} + ${d1}P → ${b1 + d1}P = ${a1 - c1} → P = ${fmt(Pr)}; Q = ${fmt(Q)}` }; },
      () => { const P1 = R(5, 20) * 1000, P2 = P1 + R(1, 5) * 1000, Q1 = R(20, 60) * 10, Q2 = Q1 + R(2, 20) * 10, m = (Q2 - Q1) / (P2 - P1), a = round(m * (P1 / Q1), 2); return { q: `Ketika harga naik dari Rp${n0(P1)} ke Rp${n0(P2)}, jumlah barang yang ditawarkan naik dari ${Q1} ke ${Q2} unit. Berapa elastisitas penawarannya (rumus titik, basis awal)?`, a, u: "", f: "Es = (ΔQ ÷ ΔP) × (P1 ÷ Q1)", s: `(${Q2 - Q1} ÷ ${P2 - P1}) × (${P1} ÷ ${Q1}) = ${fmt(a)} → ${a > 1 ? "elastis" : a < 1 ? "inelastis" : "uniter"}` }; },
      () => { const P1 = R(5, 20) * 1000, P2 = P1 + R(1, 5) * 1000, Q1 = R(40, 90) * 10, Q2 = Q1 - R(2, 30) * 10, a = round(Math.abs(((Q2 - Q1) / (P2 - P1)) * (P1 / Q1)), 2); return { q: `Harga naik dari Rp${n0(P1)} menjadi Rp${n0(P2)}, jumlah yang diminta turun dari ${Q1} menjadi ${Q2} unit. Berapa koefisien elastisitas permintaan (nilai mutlak)?`, a, u: "", f: "Ed = |(ΔQ ÷ ΔP) × (P1 ÷ Q1)|", s: `|(${Q2 - Q1} ÷ ${P2 - P1}) × (${P1} ÷ ${Q1})| = ${fmt(a)} → ${a > 1 ? "elastis" : a < 1 ? "inelastis" : "uniter"}` }; },
      () => { const TR = R(50, 200) * 100000, Q = R(20, 100) * 10, FC = R(10, 50) * 100000, VC = R(5, 40) * 1000, a = TR - (FC + VC * Q); return { q: `Usaha keripik menjual ${n0(Q)} bungkus dengan total penerimaan Rp${n0(TR)}. Biaya tetap Rp${n0(FC)} dan biaya variabel Rp${n0(VC)} per bungkus. Berapa laba (atau rugi, tulis negatif)?`, a, u: "rupiah", f: "Laba = TR − TC; TC = FC + VC × Q", s: `${n0(TR)} − (${n0(FC)} + ${n0(VC)} × ${n0(Q)}) = Rp${n0(a)}` }; },
      () => { const FC = R(10, 60) * 100000, P = R(15, 40) * 1000, V = P - R(3, 10) * 1000, a = Math.ceil(FC / (P - V)); return { q: `Biaya tetap usaha Rp${n0(FC)}, harga jual Rp${n0(P)} per unit, biaya variabel Rp${n0(V)} per unit. Berapa unit harus terjual agar BEP (balik modal)? (bulatkan ke atas)`, a, u: "unit", f: "BEP unit = FC ÷ (P − VC)", s: `${n0(FC)} ÷ (${n0(P)} − ${n0(V)}) = ${fmt(FC / (P - V))} → ${n0(a)} unit` }; }
    ],
    moneter: [
      () => { const i0 = R(100, 130), i1 = i0 + R(1, 9), a = round(((i1 - i0) / i0) * 100, 2); return { q: `Indeks Harga Konsumen (IHK) naik dari ${i0} menjadi ${i1}. Berapa laju inflasinya?`, a, u: "%", f: "Inflasi = (IHKₜ − IHKₜ₋₁) ÷ IHKₜ₋₁ × 100%", s: `(${i1} − ${i0}) ÷ ${i0} × 100% = ${fmt(a)}% → ${a < 10 ? "inflasi ringan" : "inflasi sedang"}` }; },
      () => { const n = R(4, 9), i = R(2, 6), a = n - i; return { q: `Suku bunga tabungan ${n}% per tahun, sedangkan inflasi ${i}%. Berapa kira-kira suku bunga riilnya?`, a, u: "%", f: "Bunga riil ≈ bunga nominal − inflasi", s: `${n}% − ${i}% ≈ ${a}%. Jika inflasi lebih tinggi dari bunga, nilai tabungan sebenarnya menyusut.` }; },
      () => { const M = R(100, 400) * 10, r = [5, 10, 20][R(0, 2)], a = round(M * (100 / r)); return { q: `Bank menerima simpanan baru Rp${n0(M)} juta dengan rasio giro wajib minimum ${r}%. Berapa uang giral maksimum yang dapat tercipta (angka pengganda uang sederhana)?`, a, u: "juta rupiah", f: "Penciptaan uang = simpanan × (1 ÷ rasio cadangan)", s: `${n0(M)} × (1 ÷ ${r}%) = Rp${n0(a)} juta` }; },
      () => { const M = R(10, 50) * 100, V = R(3, 8), T = R(100, 500) * 10, a = round((M * V) / T, 2); return { q: `Jumlah uang beredar Rp${n0(M)} miliar dengan kecepatan perputaran ${V} kali. Jumlah barang yang diperdagangkan ${n0(T)} juta unit. Berapa tingkat harga (P) menurut teori kuantitas Irving Fisher (dalam ribu rupiah)?`, a, u: "ribu rupiah", f: "MV = PT → P = MV ÷ T", s: `(${n0(M)} × ${V}) ÷ ${n0(T)} = ${fmt(a)} ribu rupiah` }; },
      () => { const C = R(400, 900) * 1000, k = R(5, 15), a = Math.round(C * k / 100); return { q: `Harga sekeranjang belanja Rp${n0(C)}. Inflasi tahunan ${k}%. Berapa harga keranjang yang sama tahun depan?`, a: C + a, u: "rupiah", f: "Harga baru = harga lama × (1 + inflasi)", s: `${n0(C)} × (1 + ${k}%) = Rp${n0(C + a)}` }; }
    ],
    akuntansi: [
      () => { const H = R(20, 90) * 1000000, M = R(50, 200) * 1000000, a = H + M; return { q: `Persamaan dasar akuntansi: utang perusahaan Rp${n0(H)} dan modal pemilik Rp${n0(M)}. Berapa total aset (harta)?`, a, u: "rupiah", f: "Aset = Utang + Modal", s: `${n0(H)} + ${n0(M)} = Rp${n0(a)}` }; },
      () => { const A = R(100, 300) * 1000000, H = R(20, 80) * 1000000, a = A - H; return { q: `Total aset Toko Maju Rp${n0(A)} dan utangnya Rp${n0(H)}. Berapa modal pemilik?`, a, u: "rupiah", f: "Modal = Aset − Utang", s: `${n0(A)} − ${n0(H)} = Rp${n0(a)}` }; },
      () => { const P = R(30, 90) * 1000000, B = R(10, 40) * 1000000, a = P - B; return { q: `Selama Mei, Jasa Laundry Bersih memperoleh pendapatan Rp${n0(P)} dan beban (gaji, listrik, sabun) Rp${n0(B)}. Berapa laba bersihnya?`, a, u: "rupiah", f: "Laba = Pendapatan − Beban", s: `${n0(P)} − ${n0(B)} = Rp${n0(a)}` }; },
      () => { const M0 = R(50, 150) * 1000000, L = R(5, 30) * 1000000, Pr = R(1, 8) * 1000000, a = M0 + L - Pr; return { q: `Modal awal Rp${n0(M0)}, laba bulan ini Rp${n0(L)}, dan pemilik mengambil prive Rp${n0(Pr)}. Berapa modal akhir?`, a, u: "rupiah", f: "Modal akhir = modal awal + laba − prive", s: `${n0(M0)} + ${n0(L)} − ${n0(Pr)} = Rp${n0(a)}` }; },
      () => { const H = R(5, 20) * 1000000, u = R(3, 10), s = Math.round(H / 1000000 / u) * 1000000 || 1000000, a = Math.round((H - s) / u); return { q: `Peralatan dibeli seharga Rp${n0(H)}, umur ekonomis ${u} tahun, nilai sisa Rp${n0(s)}. Berapa beban penyusutan per tahun (metode garis lurus)?`, a, u: "rupiah", f: "Penyusutan = (harga perolehan − nilai sisa) ÷ umur ekonomis", s: `(${n0(H)} − ${n0(s)}) ÷ ${u} = Rp${n0(a)}` }; },
      () => { const SHU = R(20, 80) * 1000000, pj = R(30, 50), tP = R(100, 400) * 1000000, mP = R(2, 15) * 1000000, a = Math.round((mP / tP) * SHU * (pj / 100)); return { q: `SHU koperasi Rp${n0(SHU)}; ${pj}% dibagikan untuk jasa anggota (berdasarkan pembelian). Total pembelian semua anggota Rp${n0(tP)}; Rina membeli Rp${n0(mP)}. Berapa SHU jasa yang diterima Rina?`, a, u: "rupiah", f: "SHU jasa = (transaksi anggota ÷ total transaksi) × SHU × %jasa", s: `(${n0(mP)} ÷ ${n0(tP)}) × ${n0(SHU)} × ${pj}% = Rp${n0(a)}`, tol: 0.005 }; }
    ],
    pertumbuhan: [
      () => { const p0 = R(800, 1500, 10), g = R(2, 8), p1 = Math.round(p0 * (1 + g / 100)), a = round(((p1 - p0) / p0) * 100, 2); return { q: `PDB riil tahun lalu Rp${n0(p0)} triliun dan tahun ini Rp${n0(p1)} triliun. Berapa laju pertumbuhan ekonominya?`, a, u: "%", f: "g = (PDBₜ − PDBₜ₋₁) ÷ PDBₜ₋₁ × 100%", s: `(${n0(p1)} − ${n0(p0)}) ÷ ${n0(p0)} × 100% = ${fmt(a, 2)}%` }; },
      () => { const y0 = R(40, 70), y1 = y0 + R(1, 6), a = round(((y1 - y0) / y0) * 100, 2); return { q: `Pendapatan per kapita naik dari Rp${y0} juta menjadi Rp${y1} juta. Berapa persen pertumbuhannya?`, a, u: "%", f: "Pertumbuhan = (baru − lama) ÷ lama × 100%", s: `(${y1} − ${y0}) ÷ ${y0} × 100% = ${fmt(a, 2)}%` }; },
      () => { const g = R(3, 7), pop = R(1, 2), a = g - pop; return { q: `Ekonomi tumbuh ${g}% sedangkan penduduk tumbuh ${pop}%. Kira-kira berapa persen pertumbuhan pendapatan per kapitanya?`, a, u: "%", f: "Pertumbuhan per kapita ≈ pertumbuhan ekonomi − pertumbuhan penduduk", s: `${g}% − ${pop}% ≈ ${a}%. Inilah mengapa pertumbuhan penduduk yang tinggi bisa 'memakan' pertumbuhan ekonomi.` }; }
    ]
  };
  function calcCheck(q, v) { const tol = q.tol || 0.01; return Number.isFinite(v) && Math.abs(v - q.a) <= Math.max(Math.abs(q.a) * tol, 0.051); }
  function hcNext(st) {
    st.r++; st.ans = {}; st.order = []; st.tk++;
    const gens = CALC[st.calc]; st.q = gens[(st.r - 1 + st.off) % gens.length]();
    st.ends = Date.now() + st.dur * 1000; st.phase = "q";
  }
  function hcReveal(st) {
    const pts = [5, 4, 3, 2, 2, 1];
    st.order.forEach((id, i) => (st.totals[id] = tot(st, id) + pts[Math.min(i, 5)]));
    st.phase = "rev";
  }
  Games.register({
    id: "hitung", name: "Hitung Cepat", icon: "🧮", min: 2, max: 12,
    desc: "Soal hitungan dibuat otomatis dengan angka acak (kepadatan, sex ratio, PDB, TPAK, dsb.). Hitung secepatnya! Benar tercepat dapat poin terbesar, lalu langkah penyelesaian ditampilkan.",
    avail: (ch) => !!CALC[ch.calc],
    options() {
      return [
        { id: "rounds", label: "Jumlah soal", def: "6", choices: [["4", "4 soal"], ["6", "6 soal"], ["8", "8 soal"]] },
        { id: "dur", label: "Waktu per soal", def: "90", choices: [["60", "60 detik"], ["90", "90 detik"], ["120", "120 detik"]] }
      ];
    },
    init(players, chId, o) {
      const ch = U.ch(chId);
      return { players, chId, calc: ch.calc, R: +o.rounds || 6, dur: +o.dur || 90, r: 0, off: Math.floor(Math.random() * 6), totals: {}, phase: "intro", tk: 0 };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const H = isHostAct(st, from);
      if (a.type === "start" && st.phase === "intro" && H) hcNext(st);
      else if (a.type === "ans" && st.phase === "q" && from && st.ans[from] === undefined) {
        const v = parseNum(a.v), ok = calcCheck(st.q, v);
        st.ans[from] = { v, ok }; if (ok) st.order.push(from);
        if (st.players.every((p) => st.ans[p.id] !== undefined)) hcReveal(st);
      } else if (a.type === "tap" && st.phase === "q" && !from) {
        const i = st.order.indexOf(a.t); if (i >= 0) st.order.splice(i, 1); else st.order.push(a.t);
      } else if ((a.type === "reveal" || (a.type === "timeup" && (!a.tk || a.tk === st.tk))) && st.phase === "q" && H) hcReveal(st);
      else if (a.type === "next" && st.phase === "rev" && H) { if (st.r < st.R) hcNext(st); else st.phase = "final"; }
      return st;
    },
    render(root, st, ctx) {
      const local = ctx.mode === "local";
      let body = "";
      if (st.phase === "intro") {
        body = `<div class="card medan-intro" style="--mc:#0d9488"><div class="mi-icon">🧮</div><h2>Hitung Cepat</h2><p class="story">Siapkan kertas dan alat tulis (kalkulator boleh jika guru mengizinkan). Angka selalu acak, jadi tidak bisa dihafal: kamu harus paham rumusnya!</p><ul class="rules"><li>Benar tercepat +5, berikutnya +4, +3, +2…</li><li>${local ? "Mode 1 perangkat: angkat tangan saat selesai; host mengetuk nama pemain yang jawabannya BENAR sesuai urutan." : "Ketik jawaban (boleh 12,5 atau 1.250). Hanya satu kesempatan!"}</li><li>Setelah waktu habis, langkah penyelesaian ditampilkan.</li></ul></div><div class="center">${hostBtn(ctx, "start", "▶️ Mulai")}</div>`;
      } else if (st.phase === "q" || st.phase === "rev") {
        const q = st.q, rev = st.phase === "rev";
        if (!rev) ctx.auto(st.ends, { type: "timeup", tk: st.tk });
        body = `<div class="medan-bar" style="--mc:#0d9488"><span>🧮 <b>Soal ${st.r}/${st.R}</b></span>${rev ? "" : `<span>⏱️ <b data-ends="${st.ends}">${st.dur}</b> detik</span>`}</div><div class="card case"><div class="case-t">${esc(q.q)}</div>${q.u ? `<div class="muted">Satuan: ${esc(q.u)}</div>` : ""}</div>`;
        if (!rev) {
          if (local) body += `<p class="center muted">Ketuk nama pemain yang menjawab BENAR, sesuai urutan tercepat:</p><div class="vote-grid">${st.players.map((p) => { const i = st.order.indexOf(p.id); return `<button class="vote ${i >= 0 ? "on" : ""}" data-act="tap" data-t="${p.id}">${U.av(p, 1)}<b>${esc(p.name)}</b>${i >= 0 ? `<span class="rk">#${i + 1}</span>` : ""}</button>`; }).join("")}</div><div class="center"><button class="btn big" data-act="reveal">🔍 Ungkap jawaban</button></div>`;
          else {
            const me = st.ans[ctx.me];
            body += me ? waitMsg(`Jawabanmu (${fmt(me.v)}) terkunci. Menunggu yang lain… (${Object.keys(st.ans).length}/${st.players.length})`) : `<div class="clue-in"><input id="hv" data-keep="hv" inputmode="decimal" placeholder="Jawabanmu" autocomplete="off"><button class="btn" data-act="ans">Kunci jawaban 🔒</button></div>`;
            if (ctx.isHost) body += `<div class="center"><button class="btn ghost" data-act="reveal">Ungkap sekarang</button></div>`;
          }
        } else {
          body += `<div class="big-answer">Jawaban: <b>${fmt(q.a)} ${esc(q.u)}</b></div><div class="card reflect"><h4>📐 Rumus</h4><p><b>${esc(q.f)}</b></p><h4>✍️ Penyelesaian</h4><p>${esc(q.s)}</p></div>
          <table class="tbl"><tr><th>Pemain</th>${local ? "" : "<th>Jawaban</th>"}<th>Poin</th></tr>${st.players.map((p) => { const i = st.order.indexOf(p.id), A = st.ans[p.id]; return `<tr><td>${U.chip(st, p.id)}</td>${local ? "" : `<td>${A ? `${fmt(A.v)} ${A.ok ? "✅" : "❌"}` : "–"}</td>`}<td>${i >= 0 ? `+${[5, 4, 3, 2, 2, 1][Math.min(i, 5)]}` : "0"}</td></tr>`; }).join("")}</table>
          <div class="center">${hostBtn(ctx, "next", st.r < st.R ? "➡️ Soal berikutnya" : "🏆 Hasil akhir")}</div>`;
        }
      } else {
        body = `<h2 class="center">🏆 Juara Hitung Cepat</h2>${finalPyr(st)}<div class="card reflect"><h3>🧠 Kenapa berhitung?</h3><p>Angka seperti kepadatan, rasio ketergantungan, PDB, atau tingkat pengangguran adalah dasar pemerintah membuat kebijakan. Memahami cara menghitungnya membuatmu bisa membaca berita ekonomi dan kependudukan secara kritis.</p></div>`;
      }
      layout(root, body, `<h4>📋 Skor</h4>${board(st, ctx)}<div class="legend">Benar tercepat: +5 · +4 · +3 · +2 · +2 · +1</div>`);
      const inp = root.querySelector("#hv");
      if (inp) inp.onkeydown = (e) => { if (e.key === "Enter") root.querySelector('[data-act="ans"]').click(); };
      bindClicks(root, ctx, (a) => { if (a.type === "ans") { a.v = (root.querySelector("#hv") || {}).value; if (!String(a.v || "").trim()) return false; } });
    }
  });

  Object.assign(GK, { hostOK, hostBtn, timer, board, layout, award, finalPyr, factCard, bindClicks, parseNum, fmt, tot });
})();
