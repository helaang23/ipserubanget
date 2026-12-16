/* =========================================================
   IPSeru! — Game kreatif tambahan
   ⛏️ Tambang Ilmu · 🏙️ Saudagar Nusantara · 🗺️ Rebut Wilayah
   ⚡ Kuis Kilat Live · 🔎 Siapa Aku?
   ========================================================= */
(function () {
  const { drawQ, questionHTML, pyramidHTML, isHostAct, can, waitMsg, hostOK, hostBtn, timer, board, layout, finalPyr, bindClicks, tot } = GK;
  const esc = U.esc;
  const shortDef = (s) => { let t = String(s).split(/[.;]/)[0]; return t.length > 90 ? t.slice(0, 88).replace(/\s\S*$/, "") + "…" : t; };
  const nm = (st, id) => esc(U.pname(st, id));
  const turnBanner = (st, pid, sub) => `<div class="turn-banner">${U.av(U.player(st, pid), 1)}<div><div class="tb-small">Giliran</div><div class="tb-name">${nm(st, pid)}</div>${sub ? `<div class="muted">${sub}</div>` : ""}</div></div>`;
  const addPts = (st, id, n) => (st.totals[id] = (st.totals[id] || 0) + n);
  const nextBtn = (ctx, mine, label = "Lanjut ➜") => (mine || hostOK(ctx) ? `<div class="center"><button class="btn big" data-act="next">${label}</button></div>` : waitMsg("Menunggu…"));
  const termsOf = (ch) => (ch.terms || []).filter((t) => t[0] && t[1]);

  /* =========================================================
     ⛏️ TAMBANG ILMU — gali lapisan bumi, identifikasi spesimen
     ========================================================= */
  const GEN_LAYERS = ["Tanah Atas", "Tanah Liat", "Batuan Sedimen", "Batuan Metamorf", "Batuan Beku", "Inti Pengetahuan"];
  const GEN_ICON = ["🪨", "🧱", "🐚", "💠", "⬛", "🔮"];
  const MW = 6, MD = 6;
  const mLayers = (ch) => (ch.mine ? ch.mine.layers : GEN_LAYERS);
  Games.register({
    id: "tambang", name: "Tambang Ilmu", icon: "⛰️", min: 1, max: 8,
    desc: "Gali petak demi petak menembus lapisan bumi. Setiap galian memunculkan spesimen yang harus kamu identifikasi lewat soal. Makin dalam makin berharga! Waspadai gas metana dan air tanah, burulah mineral langka 💎.",
    options() { return [{ id: "energi", label: "Bahan bakar bor per pemain", def: "6", choices: [["4", "4 galian (cepat)"], ["6", "6 galian"], ["9", "9 galian (panjang)"]] }]; },
    init(players, chId, o) {
      const ch = U.ch(chId), E = +o.energi || 6, cells = [];
      const byL = ch.mine ? mLayers(ch).map((_, l) => U.shuffle(ch.mine.items.map((it, i) => [it, i]).filter(([it]) => it.l === l).map(([, i]) => i))) : null;
      for (let l = 0; l < MD; l++) for (let x = 0; x < MW; x++) cells.push({ l, t: "q", it: byL && byL[l].length ? byL[l][x % byL[l].length] : null, dug: false, by: null, ok: null });
      const spots = U.shuffle(cells.map((c, i) => i).filter((i) => cells[i].l >= 1));
      ["gem", "gem", "gem", "gas", "gas", "air", "air"].forEach((t, k) => (cells[spots[k]].t = t));
      return { players, chId, cells, turn: 0, phase: "pick", energy: Object.fromEntries(players.map((p) => [p.id, E])), lamp: Object.fromEntries(players.map((p) => [p.id, 1])), peek: [], col: Object.fromEntries(players.map((p) => [p.id, []])), totals: {}, used: [], cur: null, log: [] };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const cur = st.players[st.turn].id, me = !from || from === cur, ch = U.ch(st.chId);
      const diggable = (i) => { const c = st.cells[i]; return c && !c.dug && (c.l === 0 || st.cells[i - MW].dug); };
      if (a.type === "peek" && st.phase === "pick" && me && st.lamp[cur] > 0 && diggable(a.i) && !st.peek.includes(a.i)) { st.lamp[cur]--; st.peek.push(a.i); st.log.unshift(`🔦 ${U.pname(st, cur)} menyorot petak ${a.i + 1}`); }
      else if (a.type === "dig" && st.phase === "pick" && me && diggable(a.i)) {
        const c = st.cells[a.i]; c.dug = true; c.by = cur; st.energy[cur]--;
        if (c.t === "air") { c.ok = false; st.cur = { i: a.i, msg: "💧 Bor menembus akuifer (lapisan pembawa air tanah)! Galian tergenang, tidak ada spesimen.", d: 0 }; st.phase = "res"; }
        else {
          let q;
          if (c.it !== null && ch.mine) { const it = ch.mine.items[c.it]; q = { q: it.q, o: it.o, a: it.a, e: it.e, src: `${it.i} Spesimen: ${it.n}`, icon: it.i, name: it.n }; }
          else { const qq = drawQ(st, st.chId, c.l < 2 ? 1 : c.l < 4 ? 2 : 3); q = { ...qq, icon: GEN_ICON[c.l], name: mLayers(ch)[c.l] }; }
          st.cur = { i: a.i, q, choice: null }; st.phase = "q";
        }
      } else if (a.type === "answer" && st.phase === "q" && me) {
        const c = st.cells[st.cur.i], q = st.cur.q, ok = a.i === q.a, base = (c.l + 1) * 2;
        st.cur.choice = a.i; c.ok = ok;
        let d = 0, msg;
        if (ok) { d = c.t === "gem" ? base * 2 : base; msg = c.t === "gem" ? `💎 Mineral langka! Nilai ×2 → +${d}` : `✅ Teridentifikasi! +${d}`; st.col[cur].push(c.t === "gem" ? "💎" : q.icon); }
        else if (c.t === "gas") { d = -(c.l + 2); msg = `⚠️ Kantong gas metana! Salah identifikasi membuatmu harus evakuasi: ${d}`; }
        else msg = "❌ Spesimen rusak saat diangkat. Tidak ada poin.";
        if (d) addPts(st, cur, d);
        st.cur.msg = msg; st.cur.d = d; st.phase = "res";
        st.log.unshift(`${ok ? "✅" : "❌"} ${U.pname(st, cur)}: ${q.name} (${d >= 0 ? "+" : ""}${d})`);
      } else if (a.type === "next" && st.phase === "res" && (me || isHostAct(st, from))) {
        const left = st.cells.some((c, i) => diggable(i));
        const ids = st.players.map((p) => p.id);
        if (!left || ids.every((id) => st.energy[id] <= 0)) { st.phase = "final"; return st; }
        let n = st.turn;
        for (let k = 0; k < ids.length; k++) { n = (n + 1) % ids.length; if (st.energy[ids[n]] > 0) break; }
        st.turn = n; st.phase = "pick"; st.cur = null;
      }
      st.log = st.log.slice(0, 10);
      return st;
    },
    render(root, st, ctx) {
      const ch = U.ch(st.chId), L = mLayers(ch), cur = st.players[st.turn].id, mine = can(ctx, cur);
      const diggable = (i) => { const c = st.cells[i]; return !c.dug && (c.l === 0 || st.cells[i - MW].dug); };
      const TI = { gem: "💎", gas: "⚠️", air: "💧", q: "🪨" };
      let grid = "";
      for (let l = 0; l < MD; l++) {
        grid += `<div class="mn-lay" style="--d:${l}"><span>${esc(L[l])}</span><small>${(l + 1) * 2} poin</small></div>`;
        for (let x = 0; x < MW; x++) {
          const i = l * MW + x, c = st.cells[i], p = c.by && U.player(st, c.by);
          const pick = st.phase === "pick" && mine && diggable(i);
          let inner = "";
          if (c.dug) {
            const it = c.it !== null && ch.mine ? ch.mine.items[c.it] : null;
            inner = c.t === "air" ? "💧" : c.ok ? (c.t === "gem" ? "💎" : it ? it.i : GEN_ICON[l]) : c.t === "gas" ? "💥" : "✖️";
          } else if (st.peek.includes(i)) inner = `<span class="peek">${TI[c.t]}</span>`;
          else inner = diggable(i) ? "⛏️" : "";
          grid += `<button class="mn-cell ${c.dug ? "dug" : ""} ${pick ? "can" : ""}" style="--d:${l};${p ? `--pc:${U.COLORS[p.c % 12]}` : ""}" ${pick ? `data-act="dig" data-i="${i}"` : "disabled"} title="Petak ${i + 1}">${inner}</button>`;
        }
      }
      let panel = "";
      if (st.phase === "final") {
        panel = `<h2 class="center">🏆 Hasil Penambangan</h2>${pyramidHTML([...st.players].sort((a, b) => tot(st, b.id) - tot(st, a.id)).map((p) => ({ p, pts: tot(st, p.id), sub: st.col[p.id].join("") || "—" })))}<div class="card reflect"><h3>🧠 Refleksi</h3><p>Lapisan yang lebih dalam bernilai lebih tinggi, sama seperti di dunia nyata: bahan tambang bernilai tinggi (antrasit, bijih logam) umumnya terbentuk lebih lama dan lebih sulit dijangkau. Spesimen mana yang paling sulit kamu kenali?</p></div>`;
      } else if (st.phase === "pick") {
        panel = turnBanner(st, cur, `⛽ Sisa bor: ${st.energy[cur]} · 🔦 Senter: ${st.lamp[cur]}`) + (mine ? `<p class="center">Ketuk petak bertanda ⛏️ untuk menggali. ${st.lamp[cur] > 0 ? `<button class="btn sm ghost" id="lampBtn">🔦 Pakai senter (intip isi petak)</button>` : ""}</p>` : waitMsg(`${nm(st, cur)} sedang memilih titik galian…`));
      } else if (st.phase === "q") {
        const c = st.cells[st.cur.i];
        panel = `<div class="tag">${c.t === "gem" ? "💎 Kilau mineral langka! Nilai ×2" : c.t === "gas" ? "⚠️ Tercium gas metana! Salah = kehilangan poin" : `⛏️ ${esc(L[c.l])}`}</div>` + questionHTML(st.cur.q, { can: mine, chosen: null, reveal: false });
      } else {
        const c = st.cells[st.cur.i];
        panel = (st.cur.q ? questionHTML(st.cur.q, { can: false, chosen: st.cur.choice, reveal: true }) : "") + `<div class="result ${st.cur.d > 0 ? "good" : "badx"}">${esc(st.cur.msg)}</div>` + (c.t === "air" ? `<div class="fact"><b>💡 Air tanah</b><p>Akuifer adalah lapisan batuan berpori yang menyimpan dan mengalirkan air tanah. Akuifer tertekan berada di antara dua lapisan kedap air.</p></div>` : "") + nextBtn(ctx, mine);
      }
      layout(root, `<div class="mine"><div class="mn-sky">☀️🏔️ Permukaan</div><div class="mn-grid">${grid}</div></div>${panel}`,
        `<h4>🏅 Skor & Koleksi</h4>${board(st, ctx, { cur, tag: (id) => `⛽${st.energy[id]} ${st.col[id].slice(-4).join("")}` })}<div class="legend">💎 mineral langka ×2 · ⚠️ gas metana · 💧 air tanah · Hanya petak yang atasnya sudah tergali yang bisa digali.</div><h4>📜 Catatan</h4><div class="log">${st.log.map((l) => `<div>${esc(l)}</div>`).join("")}</div>`);
      const lb = root.querySelector("#lampBtn");
      let lampMode = false;
      if (lb) lb.onclick = () => { lampMode = !lampMode; lb.classList.toggle("on", lampMode); lb.textContent = lampMode ? "🔦 Ketuk petak yang mau diintip" : "🔦 Pakai senter (intip isi petak)"; };
      bindClicks(root, ctx, (a) => { if (a.type === "dig" && lampMode) { ctx.dispatch({ type: "peek", i: a.i }); return false; } });
    }
  });

  /* =========================================================
     🏙️ SAUDAGAR NUSANTARA — papan properti
     ========================================================= */
  const DEF_EST = [["Aceh", "Sumatra"], ["Sumatra Utara", "Sumatra"], ["Sumatra Barat", "Sumatra"], ["Jawa Barat", "Jawa"], ["Jawa Tengah", "Jawa"], ["Jawa Timur", "Jawa"], ["Kalimantan Barat", "Kalimantan"], ["Kalimantan Timur", "Kalimantan"], ["Kalimantan Selatan", "Kalimantan"], ["Sulawesi Selatan", "Timur"], ["Maluku", "Timur"], ["Papua", "Timur"]];
  const SB = ["start", 0, "quiz", 1, 2, "ev", 3, 4, "tax", 5, "rest", 6, "quiz", 7, 8, "ev", 9, 10, "audit", 11];
  const GCOL = ["#ef4444", "#3b82f6", "#22c55e", "#a855f7"];
  const PRICE = [100, 150, 200, 250];
  const rp = (n) => `💰${Math.round(n)}`;
  function sdProps(ch) { return (ch.estate || DEF_EST).map(([n, g], i) => ({ n, g, gi: Math.floor(i / 3), price: PRICE[Math.floor(i / 3)] })); }
  function sdRent(st, k) {
    const P = st.props[k], o = st.own[k]; if (!o) return 0;
    const full = [0, 1, 2].every((j) => st.own[Math.floor(k / 3) * 3 + j] && st.own[Math.floor(k / 3) * 3 + j].p === o.p);
    return Math.round((P.price / 4) * (1 + o.lv) * (full ? 2 : 1) / 5) * 5;
  }
  const worth = (st, id) => st.cash[id] + st.props.reduce((s, P, k) => s + (st.own[k] && st.own[k].p === id ? P.price + st.own[k].lv * P.price / 2 : 0), 0);
  function sdPay(st, id, n) {
    st.cash[id] -= n;
    if (st.cash[id] >= 0) return "";
    const mine = st.props.map((_, k) => k).filter((k) => st.own[k] && st.own[k].p === id).sort((a, b) => st.props[a].price - st.props[b].price);
    let sold = [];
    while (st.cash[id] < 0 && mine.length) { const k = mine.shift(); st.cash[id] += st.props[k].price / 2; sold.push(st.props[k].n); st.own[k] = null; }
    if (st.cash[id] < 0) { st.broke[id] = true; st.cash[id] = 0; return " 💸 BANGKRUT!"; }
    return ` Terpaksa menjual ${sold.join(", ")}.`;
  }
  Games.register({
    id: "saudagar", name: "Saudagar Nusantara", icon: "🏙️", min: 2, max: 6,
    desc: "Papan properti ala permainan jual-beli: lempar dadu, beli aset dengan menjawab soal, kembangkan usaha, tagih sewa, hadapi kartu kesempatan, pajak, dan audit. Kekayaan bersih terbesar di akhir menjadi saudagar terkaya!",
    options() { return [{ id: "ronde", label: "Jumlah putaran", def: "8", choices: [["5", "5 putaran (±15 menit)"], ["8", "8 putaran"], ["12", "12 putaran"]] }]; },
    init(players, chId, o) {
      const ch = U.ch(chId);
      return { players, chId, props: sdProps(ch), own: Array(12).fill(null), pos: Object.fromEntries(players.map((p) => [p.id, 0])), cash: Object.fromEntries(players.map((p) => [p.id, 1000])), broke: {}, skip: {}, turn: 0, round: 1, R: +o.ronde || 8, phase: "roll", dice: 0, rollN: 0, card: null, used: [], totals: {}, log: [] };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const ids = st.players.map((p) => p.id), cur = ids[st.turn], me = !from || from === cur, ch = U.ch(st.chId), who = U.pname(st, cur);
      const finish = (msg) => { st.card.msg = (st.card.msg || "") + msg; st.phase = "res"; };
      if (a.type === "roll" && st.phase === "roll" && me) {
        const d = 1 + Math.floor(Math.random() * 6), p0 = st.pos[cur], to = (p0 + d) % SB.length;
        st.dice = d; st.rollN++; st.pos[cur] = to;
        let pre = "";
        if (to < p0) { st.cash[cur] += 150; pre = "Melewati START: gaji +150. "; }
        const t = SB[to];
        st.card = { tile: to, msg: pre };
        st.log.unshift(`🎲 ${who} melempar ${d}`);
        if (typeof t === "number") {
          const o = st.own[t], P = st.props[t];
          if (!o) { st.card.kind = "buy"; st.phase = "offer"; }
          else if (o.p === cur) { st.card.kind = "up"; st.phase = o.lv < 3 ? "offer" : "res"; if (o.lv >= 3) st.card.msg += "Asetmu sudah maksimal. Nikmati!"; }
          else { st.card.kind = "rent"; st.card.rent = sdRent(st, t); st.card.q = drawQ(st, st.chId, 2); st.phase = "q"; }
          st.card.P = P;
        } else if (t === "quiz") { st.card.kind = "quiz"; st.card.q = drawQ(st, st.chId, 0); st.phase = "q"; }
        else if (t === "tax") { st.card.kind = "tax"; st.card.q = drawQ(st, st.chId, 2); st.phase = "q"; }
        else if (t === "audit") { st.card.kind = "audit"; st.card.q = drawQ(st, st.chId, 3); st.phase = "q"; }
        else if (t === "ev") { const ev = U.pick(ch.events), m = ev.m * 50; st.card.kind = "ev"; st.card.ev = ev; st.cash[cur] += Math.max(0, m); finish(m >= 0 ? `+${m}` : sdPay(st, cur, -m) + ` ${m}`); }
        else { st.card.kind = to === 0 ? "start" : "rest"; finish(to === 0 ? "Tepat di START!" : "☕ Rehat sejenak di kedai kopi."); }
      } else if (a.type === "buy" && st.phase === "offer" && me) {
        const P = st.card.P;
        if (st.card.kind === "buy" && st.cash[cur] < P.price) return st;
        if (st.card.kind === "up" && st.cash[cur] < P.price / 2) return st;
        st.card.q = drawQ(st, st.chId, st.card.kind === "up" ? 3 : 0); st.phase = "q";
      } else if (a.type === "pass" && st.phase === "offer" && me) { finish("Kamu memilih tidak berinvestasi."); }
      else if (a.type === "answer" && st.phase === "q" && me) {
        const c = st.card, ok = a.i === c.q.a, k = c.tile, t = SB[k];
        c.choice = a.i; c.ok = ok;
        if (c.kind === "buy") { if (ok) { st.cash[cur] -= c.P.price; st.own[t] = { p: cur, lv: 0 }; finish(`✅ Benar! ${c.P.n} kini milikmu (−${c.P.price}).`); st.log.unshift(`🏠 ${who} membeli ${c.P.n}`); } else finish("❌ Kurang tepat. Transaksi batal."); }
        else if (c.kind === "up") { if (ok) { st.cash[cur] -= c.P.price / 2; st.own[t].lv++; finish(`✅ Benar! ${c.P.n} naik ke level ${st.own[t].lv} ⭐ (−${c.P.price / 2}).`); st.log.unshift(`⭐ ${who} mengembangkan ${c.P.n}`); } else finish("❌ Kurang tepat. Pengembangan gagal."); }
        else if (c.kind === "rent") { const own = st.own[t].p, r = ok ? Math.round(c.rent / 2) : c.rent; const real = Math.min(r, st.cash[cur]); const m = sdPay(st, cur, r); st.cash[own] += real; finish(`${ok ? "✅ Negosiasi berhasil! Sewa dipotong setengah." : "❌ Gagal negosiasi."} Bayar sewa ${r} kepada ${U.pname(st, own)}.${m}`); st.log.unshift(`💸 ${who} → ${U.pname(st, own)}: ${r}`); }
        else if (c.kind === "quiz") { if (ok) st.cash[cur] += 100; finish(ok ? "✅ Lulus ujian kilat: bonus +100!" : "❌ Belum lulus, tidak ada bonus."); }
        else if (c.kind === "tax") { const tx = Math.round(st.cash[cur] * (ok ? 0.05 : 0.15)); finish(`${ok ? "✅ Laporan pajakmu rapi: pajak 5%" : "❌ Laporan keliru: pajak 15%"} → −${tx}.${sdPay(st, cur, tx)}`); }
        else if (c.kind === "audit") { if (!ok) st.skip[cur] = true; finish(ok ? "✅ Audit bersih! Lanjut berusaha." : "❌ Temuan audit: kamu kehilangan 1 giliran."); }
      } else if (a.type === "next" && st.phase === "res" && (me || isHostAct(st, from))) {
        const alive = ids.filter((id) => !st.broke[id]);
        let n = st.turn, guard = 0;
        do {
          n = (n + 1) % ids.length; if (n === 0) st.round++;
          if (st.skip[ids[n]] && !st.broke[ids[n]]) { st.skip[ids[n]] = false; st.log.unshift(`⏸️ ${U.pname(st, ids[n])} melewatkan giliran (audit)`); continue; }
          if (!st.broke[ids[n]]) break;
        } while (++guard < 30);
        st.turn = n; st.phase = "roll"; st.card = null;
        if (st.round > st.R || alive.length <= 1) { st.phase = "final"; ids.forEach((id) => (st.totals[id] = Math.round(worth(st, id)))); }
      }
      st.log = st.log.slice(0, 10);
      return st;
    },
    render(root, st, ctx) {
      const ids = st.players.map((p) => p.id), cur = ids[st.turn], mine = can(ctx, cur);
      const pos = (k) => (k <= 5 ? [6, 6 - k] : k <= 9 ? [6 - (k - 5), 1] : k <= 15 ? [1, k - 9] : [k - 14, 6]);
      const TL = { start: ["🏁", "START", "Gaji +150"], quiz: ["📝", "Ujian Kilat", "+100"], ev: ["🎴", "Kesempatan", ""], tax: ["🧾", "Pajak", "5% / 15%"], rest: ["☕", "Rehat", ""], audit: ["🔍", "Audit", "salah = libur"] };
      let tiles = "";
      SB.forEach((t, k) => {
        const [r, c] = pos(k), toks = st.players.filter((p) => !st.broke[p.id] && st.pos[p.id] === k).map((p) => `<span class="tok ${p.id === cur ? "now" : ""}" style="background:${U.COLORS[p.c % 12]}">${esc(p.name[0] || "?").toUpperCase()}</span>`).join("");
        let body;
        if (typeof t === "number") { const P = st.props[t], o = st.own[t]; body = `<i class="sd-band" style="background:${GCOL[P.gi]}"></i><b>${esc(P.n)}</b><small>${o ? `${esc(U.pname(st, o.p))} ${"⭐".repeat(o.lv)} · sewa ${sdRent(st, t)}` : `harga ${P.price}`}</small>${o ? `<i class="sd-own" style="background:${U.COLORS[U.player(st, o.p).c % 12]}"></i>` : ""}`; }
        else body = `<span class="sd-ic">${TL[t][0]}</span><b>${TL[t][1]}</b><small>${TL[t][2]}</small>`;
        tiles += `<div class="sd-tile ${st.card && st.card.tile === k ? "hl" : ""}" style="grid-row:${r};grid-column:${c}">${body}<div class="toks">${toks}</div></div>`;
      });
      let panel = "";
      const c = st.card;
      if (st.phase === "final") panel = `<h3 class="center">🏆 Saudagar Terkaya</h3>${pyramidHTML([...st.players].sort((a, b) => tot(st, b.id) - tot(st, a.id)).map((p) => ({ p, pts: rp(tot(st, p.id)), sub: st.broke[p.id] ? "bangkrut" : "" })))}`;
      else if (st.phase === "roll") panel = `<div class="sd-who">${U.av(U.player(st, cur))} <b>${nm(st, cur)}</b> · ${rp(st.cash[cur])}</div><div class="muted small">Putaran ${st.round}/${st.R}</div>${st.dice ? `<div class="dice" data-r="${st.rollN}">${"⚀⚁⚂⚃⚄⚅"[st.dice - 1]}</div>` : ""}${mine ? `<button class="btn big" data-act="roll">🎲 Lempar Dadu</button>` : waitMsg(`Menunggu ${nm(st, cur)}…`)}`;
      else {
        panel = `<div class="sd-who">${U.av(U.player(st, cur))} <b>${nm(st, cur)}</b> · ${rp(st.cash[cur])} · 🎲${st.dice}</div>`;
        if (st.phase === "offer") panel += c.kind === "buy" ? `<p>🏠 <b>${esc(c.P.n)}</b> (${esc(c.P.g)}) dijual ${c.P.price}. Jawab soal dengan benar untuk membelinya!</p>${mine ? `<div class="gc-btns"><button class="btn" data-act="buy" ${st.cash[cur] < c.P.price ? "disabled" : ""}>Beli (jawab soal)</button><button class="btn ghost" data-act="pass">Lewati</button></div>` : waitMsg("Menunggu keputusan…")}` : `<p>⭐ Kembangkan <b>${esc(c.P.n)}</b> ke level ${st.own[SB[c.tile]].lv + 1} seharga ${c.P.price / 2}? Sewa naik! (soal sulit)</p>${mine ? `<div class="gc-btns"><button class="btn" data-act="buy" ${st.cash[cur] < c.P.price / 2 ? "disabled" : ""}>Kembangkan</button><button class="btn ghost" data-act="pass">Lewati</button></div>` : waitMsg("Menunggu keputusan…")}`;
        else if (st.phase === "q") panel += `<div class="tag">${{ buy: "🏠 Soal pembelian", up: "⭐ Soal pengembangan (sulit)", rent: `💸 Sewa ${c.rent}: jawab benar untuk potongan 50%`, quiz: "📝 Ujian kilat: benar +100", tax: "🧾 Laporan pajak: benar 5%, salah 15%", audit: "🔍 Audit: salah = kehilangan 1 giliran" }[c.kind]}</div>${questionHTML(c.q, { can: mine, chosen: null, reveal: false })}`;
        else panel += (c.q ? questionHTML(c.q, { can: false, chosen: c.choice, reveal: true }) : "") + (c.kind === "ev" ? `<div class="card event ${c.ev.m >= 0 ? "pos" : "neg"}"><div class="ev-h">🎴 Kartu Kesempatan</div><p class="ev-t">${esc(c.ev.t)}</p><p class="ev-l">🧠 ${esc(c.ev.l)}</p></div>` : "") + `<div class="result">${esc(c.msg || "")}</div>` + nextBtn(ctx, mine);
      }
      tiles += `<div class="sd-center">${panel}</div>`;
      root.innerHTML = `<div class="game-cols"><div class="gmain"><div class="sd-board">${tiles}</div></div><aside class="gside"><h4>💼 Kekayaan</h4><div class="mini-board">${[...st.players].sort((a, b) => worth(st, b.id) - worth(st, a.id)).map((p) => `<div class="mb-row ${p.id === cur ? "cur" : ""} ${st.broke[p.id] ? "dead" : ""}">${U.av(p)}<span class="mb-n">${esc(p.name)}${ctx.me === p.id ? " (kamu)" : ""}</span><span class="mb-r">${rp(st.cash[p.id])}</span><b>${Math.round(worth(st, p.id))}</b></div>`).join("")}</div><div class="legend">Kekayaan = kas + harga aset + pengembangan. Punya 3 aset sewarna = sewa ×2. Sewa naik per ⭐.</div><h4>📜 Catatan</h4><div class="log">${st.log.map((l) => `<div>${esc(l)}</div>`).join("")}</div></aside></div>`;
      bindClicks(root, ctx);
    }
  });

  /* =========================================================
     🗺️ REBUT WILAYAH — kuasai peta dengan menjawab soal
     ========================================================= */
  function wlMap(ch) {
    if (ch.map && CONTENT.maps[ch.map]) { const M = CONTENT.maps[ch.map]; return { name: M.name, bg: M.bg, nodes: M.nodes.map(([n, x, y, f]) => ({ n, x, y, f })) }; }
    const T = U.shuffle(termsOf(ch)).slice(0, 16), cols = 4;
    return { name: "Peta Konsep " + ch.title, bg: "#fef3c7", nodes: T.map(([n, f], i) => ({ n, f, x: 80 + (i % cols) * 170 + (Math.floor(i / cols) % 2) * 60, y: 40 + Math.floor(i / cols) * 85, term: true })) };
  }
  function wlEdges(nodes) {
    const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), E = new Set();
    nodes.forEach((a, i) => nodes.map((b, j) => [j, d(a, b)]).filter(([j]) => j !== i).sort((x, y) => x[1] - y[1]).slice(0, 3).forEach(([j]) => E.add(Math.min(i, j) + "-" + Math.max(i, j))));
    const comp = () => { const c = Array(nodes.length).fill(-1); let k = 0; nodes.forEach((_, s) => { if (c[s] >= 0) return; const q = [s]; c[s] = k; while (q.length) { const u = q.pop(); E.forEach((e) => { const [x, y] = e.split("-").map(Number); const v = x === u ? y : y === u ? x : -1; if (v >= 0 && c[v] < 0) { c[v] = k; q.push(v); } }); } k++; }); return c; };
    for (let g = 0; g < 20; g++) { const c = comp(); if (Math.max(...c) === 0) break; let best = null; nodes.forEach((a, i) => nodes.forEach((b, j) => { if (c[i] === 0 && c[j] !== 0) { const v = d(a, b); if (!best || v < best[2]) best = [i, j, v]; } })); E.add(Math.min(best[0], best[1]) + "-" + Math.max(best[0], best[1])); }
    return [...E].map((e) => e.split("-").map(Number));
  }
  function wlQ(st, ch, i, lv) {
    const n = st.map.nodes[i];
    if (n.term) {
      const T = termsOf(ch), others = U.shuffle(T.filter((t) => t[0] !== n.n)).slice(0, 3).map((t) => t[0]), o = U.shuffle([n.n, ...others]);
      return { q: `Istilah yang tepat untuk: “${shortDef(n.f)}”`, o, a: o.indexOf(n.n), e: `${n.n}: ${n.f}`, src: "🗺️ Wilayah " + n.n };
    }
    return drawQ(st, st.chId, lv);
  }
  Games.register({
    id: "wilayah", name: "Rebut Wilayah", icon: "🗺️", min: 2, max: 6,
    desc: "Peta strategi: mulai dari satu wilayah, kuasai wilayah tetangga dengan menjawab soal. Serang wilayah lawan lewat duel jawaban serentak! Setiap wilayah menyimpan fakta sejarah/geografi. Bintang wilayah terbanyak menang.",
    avail: (ch) => !!ch.map || termsOf(ch).length >= 10,
    options() { return [{ id: "ronde", label: "Jumlah giliran per pemain", def: "6", choices: [["4", "4 giliran"], ["6", "6 giliran"], ["9", "9 giliran"]] }]; },
    init(players, chId, o) {
      const ch = U.ch(chId), map = wlMap(ch), N = map.nodes.length;
      map.edges = wlEdges(map.nodes);
      map.nodes.forEach((n) => (n.v = 1 + Math.floor(Math.random() * 3)));
      const own = Array(N).fill(null), homes = [];
      let first = Math.floor(Math.random() * N);
      players.forEach((p, k) => {
        let h = first;
        if (k) { let best = -1; map.nodes.forEach((n, i) => { if (own[i]) return; const m = Math.min(...homes.map((j) => Math.hypot(n.x - map.nodes[j].x, n.y - map.nodes[j].y))); if (m > best) { best = m; h = i; } }); }
        own[h] = p.id; homes.push(h);
      });
      return { players, chId, map, own, homes, turn: 0, R: +o.ronde || 6, done: 0, phase: "pick", act: null, used: [], totals: {}, log: [] };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const ids = st.players.map((p) => p.id), cur = ids[st.turn], me = !from || from === cur, ch = U.ch(st.chId), N = st.map.nodes;
      const adj = (i) => st.map.edges.filter((e) => e.includes(i)).map((e) => (e[0] === i ? e[1] : e[0]));
      const targets = () => N.map((_, i) => i).filter((i) => st.own[i] !== cur && adj(i).some((j) => st.own[j] === cur));
      const score = () => ids.forEach((id) => (st.totals[id] = N.reduce((s, n, i) => s + (st.own[i] === id ? n.v : 0), 0)));
      const end = () => { score(); st.phase = "res"; };
      if (a.type === "atk" && st.phase === "pick" && me && targets().includes(a.i)) {
        const def = st.own[a.i], n = N[a.i];
        st.act = { i: a.i, def, q: wlQ(st, ch, a.i, n.v), ans: {} };
        st.phase = def ? "duel" : "q";
      } else if (a.type === "pass" && st.phase === "pick" && me) { st.act = { msg: "Kamu memperkuat pertahanan (tidak menyerang)." }; end(); }
      else if (a.type === "answer" && st.phase === "q" && me) {
        const A = st.act, ok = a.i === A.q.a; A.ans[cur] = a.i;
        if (ok) { st.own[A.i] = cur; A.msg = `✅ ${N[A.i].n} berhasil dikuasai! (+${N[A.i].v}⭐)`; } else A.msg = `❌ Gagal menguasai ${N[A.i].n}.`;
        st.log.unshift(`${ok ? "🚩" : "❌"} ${U.pname(st, cur)} → ${N[A.i].n}`); end();
      } else if (a.type === "answer" && st.phase === "duel") {
        const A = st.act;
        let who = from;
        if (!from) who = [cur, A.def].find((id) => A.ans[id] === undefined && !(st.bots && st.bots[id]));
        if ((who !== cur && who !== A.def) || A.ans[who] !== undefined) return st;
        A.ans[who] = a.i;
        if (A.ans[cur] !== undefined && A.ans[A.def] !== undefined) {
          const ok1 = A.ans[cur] === A.q.a, ok2 = A.ans[A.def] === A.q.a;
          if (ok1 && !ok2) { st.own[A.i] = cur; A.msg = `⚔️ Serangan berhasil! ${N[A.i].n} direbut dari ${U.pname(st, A.def)}.`; }
          else if (ok1 && ok2) A.msg = `🛡️ Sama-sama benar: ${U.pname(st, A.def)} bertahan.`;
          else if (!ok1 && ok2) A.msg = `🛡️ Pertahanan kokoh! ${U.pname(st, A.def)} mempertahankan ${N[A.i].n}.`;
          else A.msg = "😵 Dua-duanya keliru. Wilayah tetap.";
          st.log.unshift(`⚔️ ${U.pname(st, cur)} vs ${U.pname(st, A.def)} di ${N[A.i].n}`); end();
        }
      } else if (a.type === "next" && st.phase === "res" && (me || isHostAct(st, from))) {
        st.done++; st.turn = (st.turn + 1) % ids.length; st.act = null; st.phase = "pick";
        if (st.done >= st.R * ids.length || st.own.every((o) => o)) { score(); st.phase = "final"; }
      }
      st.log = st.log.slice(0, 10);
      return st;
    },
    render(root, st, ctx) {
      const ids = st.players.map((p) => p.id), cur = ids[st.turn], mine = can(ctx, cur), N = st.map.nodes;
      const adj = (i) => st.map.edges.filter((e) => e.includes(i)).map((e) => (e[0] === i ? e[1] : e[0]));
      const tg = st.phase === "pick" ? N.map((_, i) => i).filter((i) => st.own[i] !== cur && adj(i).some((j) => st.own[j] === cur)) : [];
      const W = Math.max(...N.map((n) => n.x)) + 90, H = Math.max(...N.map((n) => n.y)) + 50;
      const col = (i) => (st.own[i] ? U.COLORS[U.player(st, st.own[i]).c % 12] : "#fff");
      const svg = `<svg class="wl-map" viewBox="-10 -10 ${W} ${H}" style="background:${st.map.bg}">${st.map.edges.map(([a, b]) => `<line x1="${N[a].x}" y1="${N[a].y}" x2="${N[b].x}" y2="${N[b].y}" class="wl-e"/>`).join("")}${N.map((n, i) => {
        const t = mine && tg.includes(i), act = st.act && st.act.i === i;
        return `<g class="wl-n ${t ? "can" : ""} ${act ? "act" : ""}" ${t ? `data-act="atk" data-i="${i}"` : ""} transform="translate(${n.x},${n.y})"><circle r="${st.homes.includes(i) ? 17 : 14}" fill="${col(i)}"/><text class="wl-v" y="4">${st.homes.includes(i) ? "🏰" : n.v + "⭐"}</text><text class="wl-l" y="28">${esc(n.n.length > 18 ? n.n.slice(0, 17) + "…" : n.n)}</text></g>`;
      }).join("")}</svg>`;
      let panel = "";
      const A = st.act;
      if (st.phase === "final") panel = `<h2 class="center">🏆 Penguasa Peta</h2>${finalPyr(st)}`;
      else if (st.phase === "pick") panel = turnBanner(st, cur, `Giliran ke-${Math.floor(st.done / ids.length) + 1}/${st.R}`) + (mine ? `<p class="center">Ketuk wilayah bercahaya yang berbatasan dengan wilayahmu. Wilayah berwarna milik lawan = duel!</p>${tg.length ? "" : `<div class="center"><button class="btn" data-act="pass">Bertahan</button></div>`}` : waitMsg(`${nm(st, cur)} sedang menyusun strategi…`));
      else if (st.phase === "q") panel = `<div class="tag">🚩 Menguasai ${esc(N[A.i].n)} (${N[A.i].v}⭐)</div>` + questionHTML(A.q, { can: mine, chosen: null, reveal: false });
      else if (st.phase === "duel") {
        const nextLocal = [cur, A.def].find((id) => A.ans[id] === undefined && !(ctx.bots && ctx.bots[id]));
        const myTurn = ctx.mode === "local" ? !!nextLocal : ((ctx.me === cur || ctx.me === A.def) && A.ans[ctx.me] === undefined);
        panel = `<div class="tag">⚔️ DUEL: ${nm(st, cur)} menyerang ${nm(st, A.def)} di ${esc(N[A.i].n)}</div>${ctx.mode === "local" && nextLocal ? `<p class="center"><b>${nm(st, nextLocal)}</b>, giliranmu menjawab (yang lain jangan melihat pilihanmu!)</p>` : ""}` + questionHTML(A.q, { can: myTurn, chosen: null, reveal: false }) + (!myTurn ? waitMsg("Menunggu jawaban penyerang & bertahan…") : "");
      } else {
        panel = (A.q ? questionHTML(A.q, { can: false, chosen: A.ans[cur], reveal: true }) : "") + `<div class="result">${esc(A.msg)}</div>` + (A.i !== undefined ? `<div class="fact"><b>📍 ${esc(N[A.i].n)}</b><p>${esc(N[A.i].f)}</p></div>` : "") + nextBtn(ctx, mine);
      }
      layout(root, `<div class="wl-wrap"><div class="muted small">🗺️ ${esc(st.map.name)}</div>${svg}</div>${panel}`, `<h4>⭐ Bintang Wilayah</h4>${board(st, ctx, { cur, tag: (id) => `${st.own.filter((o) => o === id).length} wil.` })}<div class="legend">🏰 ibu kota awal · ⭐ nilai wilayah · Duel: penyerang menang hanya jika ia benar dan bertahan salah.</div><h4>📜 Catatan</h4><div class="log">${st.log.map((l) => `<div>${esc(l)}</div>`).join("")}</div>`);
      bindClicks(root, ctx);
    }
  });

  /* =========================================================
     ⚡ KUIS KILAT LIVE — kuis serentak, poin kecepatan & streak
     ========================================================= */
  function klQs(st, ch, n) {
    const out = [], T = termsOf(ch);
    for (let k = 0; k < n; k++) {
      if (T.length >= 6 && k % 3 === 2) {
        const [a, d] = U.pick(T), truth = Math.random() < 0.5, other = U.pick(T.filter((t) => t[0] !== a));
        out.push({ q: `Benar atau salah? “${a}” adalah ${shortDef(truth ? d : other[1]).replace(/^./, (c) => c.toLowerCase())}`, o: ["Benar", "Salah"], a: truth ? 0 : 1, e: `${a}: ${d}`, src: ch.title + " · Benar/Salah" });
      } else out.push(drawQ(st, st.chId, 0));
    }
    return out;
  }
  Games.register({
    id: "kilat", name: "Kuis Kilat Live", icon: "⚡", min: 1, max: 40,
    desc: "Kuis serentak seperti di kelas: semua menjawab dari perangkat masing-masing. Makin cepat makin besar poin, jawaban beruntun memberi bonus streak, dan sekali per game kamu boleh memakai 2× poin! Grafik jawaban tampil setiap soal.",
    options() { return [{ id: "n", label: "Jumlah soal", def: "10", choices: [["8", "8 soal"], ["10", "10 soal"], ["15", "15 soal"], ["20", "20 soal"]] }, { id: "t", label: "Waktu per soal", def: "20", choices: [["12", "12 detik (kilat)"], ["20", "20 detik"], ["30", "30 detik"]] }]; },
    init(players, chId, o) {
      const st = { players, chId, used: [], i: -1, n: +o.n || 10, T: +o.t || 20, phase: "intro", ans: {}, totals: {}, streak: {}, dblUsed: {}, dbl: {}, gain: {}, prevRank: {}, tk: 0 };
      st.qs = klQs(st, U.ch(chId), st.n);
      return st;
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const H = isHostAct(st, from), ids = st.players.map((p) => p.id);
      const go = () => { st.i++; st.ans = {}; st.dbl = {}; st.gain = {}; st.tk++; st.start = Date.now(); st.ends = Date.now() + st.T * 1000; st.phase = "q"; };
      const reveal = () => {
        const q = st.qs[st.i], rank = [...ids].sort((x, y) => tot(st, y) - tot(st, x)); rank.forEach((id, k) => (st.prevRank[id] = k));
        ids.forEach((id) => {
          const r = st.ans[id], ok = r && r.i === q.a;
          st.streak[id] = ok ? (st.streak[id] || 0) + 1 : 0;
          let g = 0;
          if (ok) { const left = Math.max(0, (st.ends - r.at) / (st.T * 1000)); g = Math.round(500 + 500 * left) + Math.min(st.streak[id] - 1, 5) * 50; if (st.dbl[id]) g *= 2; }
          st.gain[id] = g; st.totals[id] = tot(st, id) + g;
        });
        st.phase = "rev";
      };
      if (a.type === "start" && st.phase === "intro" && H) go();
      else if (a.type === "dbl" && st.phase === "q") { const who = from || a.t; if (who && !st.dblUsed[who] && !st.ans[who]) { st.dblUsed[who] = true; st.dbl[who] = true; } }
      else if (a.type === "answer" && st.phase === "q") {
        const who = from || a.t; if (!who || st.ans[who] || !ids.includes(who)) return st;
        st.ans[who] = { i: a.i, at: Math.min(Date.now(), st.ends) };
        if (ids.every((id) => st.ans[id])) reveal();
      } else if (a.type === "timeup" && st.phase === "q" && a.tk === st.tk) reveal();
      else if (a.type === "reveal" && st.phase === "q" && H) reveal();
      else if (a.type === "next" && st.phase === "rev" && H) { if (st.i + 1 >= st.qs.length) st.phase = "final"; else go(); }
      return st;
    },
    render(root, st, ctx) {
      const ids = st.players.map((p) => p.id), q = st.qs[Math.max(0, st.i)], L = "ABCD", C = ["#ef4444", "#3b82f6", "#f59e0b", "#22c55e"], SH = ["▲", "◆", "●", "■"];
      let body = "";
      if (st.phase === "intro") body = `<div class="card medan-intro" style="--mc:#7c3aed"><div class="mi-icon">⚡</div><h2>Kuis Kilat Live</h2><p class="story">${st.n} soal · ${st.T} detik per soal. Poin = 500 + bonus kecepatan (maks. 500) + bonus streak. Tombol <b>2×</b> bisa dipakai sekali!</p>${ctx.mode === "local" ? `<p class="muted">Mode 1 perangkat: setiap pemain menunjukkan pilihan (A/B/C/D) dengan jari, lalu host mengetuk pilihan tiap pemain secepatnya.</p>` : ""}</div><div class="center">${hostBtn(ctx, "start", "▶️ Mulai!")}</div>`;
      else if (st.phase === "q") {
        ctx.auto(st.ends + 300, { type: "timeup", tk: st.tk });
        const n = Object.keys(st.ans).length, my = ctx.me && st.ans[ctx.me];
        body = `<div class="kl-top"><span>Soal ${st.i + 1}/${st.qs.length}</span>${timer(st.ends, true)}<span>✋ ${n}/${ids.length}</span></div><div class="kl-q">${esc(q.q)}</div>`;
        if (ctx.mode === "local") {
          body += `<div class="kl-opts">${q.o.map((o, i) => `<div class="kl-opt" style="--kc:${C[i]}"><b>${SH[i]} ${L[i]}</b> ${esc(o)}</div>`).join("")}</div><table class="kl-tbl">${st.players.map((p) => `<tr><td>${U.av(p)} ${esc(p.name)}${st.dblUsed[p.id] ? "" : ` <button class="btn sm ghost" data-act="dbl" data-t="${p.id}">2×</button>`}${st.dbl[p.id] ? " 🔥2×" : ""}</td><td>${st.ans[p.id] ? `✔️ ${L[st.ans[p.id].i]}` : ctx.bots && ctx.bots[p.id] ? "🤖 berpikir…" : q.o.map((_, i) => `<button class="kl-mini" style="--kc:${C[i]}" data-act="answer" data-t="${p.id}" data-i="${i}">${L[i]}</button>`).join("")}</td></tr>`).join("")}</table><div class="center">${hostBtn(ctx, "reveal", "Tampilkan jawaban", "")}</div>`;
        } else if (my) body += `<div class="card center"><div class="big-emoji">⏳</div><p>Jawabanmu terkunci: <b>${L[my.i]}</b>${st.dbl[ctx.me] ? " 🔥2×" : ""}</p></div>`;
        else body += `<div class="kl-opts">${q.o.map((o, i) => `<button class="kl-opt big" style="--kc:${C[i]}" data-act="answer" data-i="${i}"><b>${SH[i]}</b> ${esc(o)}</button>`).join("")}</div>${!st.dblUsed[ctx.me] ? `<div class="center"><button class="btn ghost" data-act="dbl">🔥 Pakai 2× poin untuk soal ini</button></div>` : st.dbl[ctx.me] ? `<p class="center">🔥 2× aktif!</p>` : ""}${hostOK(ctx) ? `<div class="center"><button class="btn sm ghost" data-act="reveal">Akhiri soal</button></div>` : ""}`;
      } else if (st.phase === "rev") {
        const cnt = q.o.map((_, i) => ids.filter((id) => st.ans[id] && st.ans[id].i === i).length), mx = Math.max(1, ...cnt);
        const rows = [...st.players].sort((a, b) => tot(st, b.id) - tot(st, a.id));
        body = `<div class="kl-q sm">${esc(q.q)}</div><div class="kl-bars">${q.o.map((o, i) => `<div class="kl-bar ${i === q.a ? "ok" : ""}" style="--kc:${C[i]}"><div class="kl-fill" style="height:${(cnt[i] / mx) * 100}%"></div><b>${cnt[i]}</b><span>${SH[i]} ${esc(o.length > 28 ? o.slice(0, 27) + "…" : o)}${i === q.a ? " ✔️" : ""}</span></div>`).join("")}</div><div class="expl good"><b>Jawaban: ${esc(q.o[q.a])}.</b> ${esc(q.e)}</div>
        <div class="kl-lb">${rows.slice(0, 8).map((p, k) => { const d = (st.prevRank[p.id] ?? k) - k; return `<div class="kl-row">${k + 1}. ${U.av(p)} <b>${esc(p.name)}</b> ${st.streak[p.id] > 1 ? `🔥${st.streak[p.id]}` : ""} <span class="kl-gain">+${st.gain[p.id] || 0}</span> <span class="kl-d ${d > 0 ? "up" : d < 0 ? "dn" : ""}">${d > 0 ? "▲" + d : d < 0 ? "▼" + -d : ""}</span><span class="kl-t">${tot(st, p.id)}</span></div>`; }).join("")}</div><div class="center">${hostBtn(ctx, "next", st.i + 1 >= st.qs.length ? "🏆 Podium" : "Soal berikutnya ➜")}</div>`;
      } else body = `<h2 class="center">🏆 Podium Kuis Kilat</h2>${finalPyr(st)}`;
      layout(root, body, `<h4>📋 Klasemen</h4>${board(st, ctx)}`);
      bindClicks(root, ctx);
    }
  });

  /* =========================================================
     🔎 SIAPA AKU? — tebak dari petunjuk bertahap
     ========================================================= */
  function whoList(ch) {
    if (ch.who && ch.who.length >= 6) return ch.who;
    return termsOf(ch).filter((t) => t[1].split(/\s+/).length >= 6).map(([a, d]) => {
      const w = d.split(/\s+/), k = Math.ceil(w.length / 3);
      return [a, [`…${w.slice(2 * k).join(" ")}`, `${w.slice(0, k).join(" ")}…`, d, `Terdiri dari ${a.split(/\s+/).length} kata dan ${a.replace(/[^A-Za-z]/g, "").length} huruf.`, `Diawali huruf “${a[0].toUpperCase()}”.`]];
    });
  }
  const SA_PTS = [12, 10, 8, 6, 4];
  Games.register({
    id: "siapa", name: "Siapa Aku?", icon: "🔎", min: 1, max: 20,
    desc: "Petunjuk dibuka satu per satu, dari yang tersulit. Kunci tebakanmu secepat mungkin: menebak di petunjuk pertama bernilai 12 poin, di petunjuk terakhir 4 poin. Salah = 0. Berani menebak lebih awal?",
    avail: (ch) => whoList(ch).length >= 6,
    options() { return [{ id: "r", label: "Jumlah ronde", def: "6", choices: [["4", "4 ronde"], ["6", "6 ronde"], ["8", "8 ronde"]] }, { id: "dt", label: "Jeda tiap petunjuk", def: "12", choices: [["8", "8 detik"], ["12", "12 detik"], ["18", "18 detik"]] }]; },
    init(players, chId, o) {
      const L = whoList(U.ch(chId)), order = U.shuffle(L.map((_, i) => i)).slice(0, Math.min(+o.r || 6, L.length));
      return { players, chId, order, r: -1, dt: +o.dt || 12, phase: "intro", k: 0, g: {}, totals: {}, tk: 0 };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const H = isHostAct(st, from), ids = st.players.map((p) => p.id), L = whoList(U.ch(st.chId));
      const start = () => { st.r++; const ans = st.order[st.r]; st.opts = U.shuffle([ans, ...U.shuffle(L.map((_, i) => i).filter((i) => i !== ans)).slice(0, 7)]); st.k = 1; st.g = {}; st.tk++; st.ends = Date.now() + st.dt * 1000; st.phase = "clue"; };
      const reveal = () => { const ans = st.order[st.r]; const right = ids.filter((id) => st.g[id] && st.g[id].i === ans).sort((x, y) => st.g[x].at - st.g[y].at); right.forEach((id, n) => { st.g[id].pts = SA_PTS[st.g[id].k - 1] + (n === 0 ? 2 : 0); st.totals[id] = tot(st, id) + st.g[id].pts; }); st.phase = "rev"; };
      if (a.type === "start" && st.phase === "intro" && H) start();
      else if ((a.type === "more" && H || a.type === "tick" && a.tk === st.tk) && st.phase === "clue") { if (st.k < 5) { st.k++; st.tk++; st.ends = Date.now() + st.dt * 1000; } else reveal(); }
      else if (a.type === "guess" && st.phase === "clue") {
        const who = from || a.t; if (!who || st.g[who] || !ids.includes(who)) return st;
        st.g[who] = { i: st.opts[a.i], k: st.k, at: Date.now() };
        if (ids.every((id) => st.g[id])) reveal();
      } else if (a.type === "reveal" && st.phase === "clue" && H) reveal();
      else if (a.type === "next" && st.phase === "rev" && H) { if (st.r + 1 >= st.order.length) st.phase = "final"; else start(); }
      return st;
    },
    render(root, st, ctx) {
      const L = whoList(U.ch(st.chId)), ids = st.players.map((p) => p.id);
      let body = "";
      if (st.phase === "intro") body = `<div class="card medan-intro" style="--mc:#0f766e"><div class="mi-icon">🔎</div><h2>Siapa Aku?</h2><p class="story">${st.order.length} ronde. Lima petunjuk dibuka bergiliran dari yang paling sulit. Poin: petunjuk 1 = 12, 2 = 10, 3 = 8, 4 = 6, 5 = 4; penebak benar tercepat +2.</p>${ctx.mode === "local" ? `<p class="muted">Mode 1 perangkat: pemain berbisik/menulis tebakannya, lalu host mengetuk tebakan tiap pemain.</p>` : ""}</div><div class="center">${hostBtn(ctx, "start", "▶️ Mulai")}</div>`;
      else if (st.phase === "clue" || st.phase === "rev") {
        const item = L[st.order[st.r]], rev = st.phase === "rev";
        if (!rev) ctx.auto(st.ends, { type: "tick", tk: st.tk });
        const clues = item[1].map((c, k) => k < (rev ? 5 : st.k) ? `<li class="sa-c ${k === st.k - 1 && !rev ? "new" : ""}"><b>${k + 1}</b> ${esc(c)}</li>` : `<li class="sa-c locked"><b>${k + 1}</b> 🔒 ${SA_PTS[k]} poin</li>`).join("");
        body = `<div class="kl-top"><span>Ronde ${st.r + 1}/${st.order.length}</span>${rev ? "" : `<span>Petunjuk ${st.k}/5 · ${timer(st.ends)}</span>`}<span>✋ ${Object.keys(st.g).length}/${ids.length}</span></div><ol class="sa-clues">${clues}</ol>`;
        if (rev) {
          body += `<div class="card win"><div class="tb-small">Jawabannya</div><h2>${esc(item[0])}</h2></div><div class="kl-lb">${st.players.map((p) => { const g = st.g[p.id]; return `<div class="kl-row">${U.av(p)} <b>${esc(p.name)}</b> <span>${g ? `${g.i === st.order[st.r] ? "✅" : "❌"} ${esc(L[g.i][0])} (petunjuk ${g.k})` : "— tidak menebak"}</span><span class="kl-gain">+${g && g.pts ? g.pts : 0}</span></div>`; }).join("")}</div><div class="center">${hostBtn(ctx, "next", st.r + 1 >= st.order.length ? "🏆 Hasil akhir" : "Ronde berikutnya ➜")}</div>`;
        } else if (ctx.mode === "local") {
          body += `<div class="sa-opts">${st.opts.map((o, i) => `<span class="chip">${"ABCDEFGH"[i]}. ${esc(L[o][0])}</span>`).join("")}</div><table class="kl-tbl">${st.players.map((p) => `<tr><td>${U.av(p)} ${esc(p.name)}</td><td>${st.g[p.id] ? `🔒 ${"ABCDEFGH"[st.opts.indexOf(st.g[p.id].i)]} (petunjuk ${st.g[p.id].k})` : ctx.bots && ctx.bots[p.id] ? "🤖 mengamati…" : st.opts.map((_, i) => `<button class="kl-mini" data-act="guess" data-t="${p.id}" data-i="${i}">${"ABCDEFGH"[i]}</button>`).join("")}</td></tr>`).join("")}</table><div class="center gc-btns">${hostOK(ctx) ? `<button class="btn ghost" data-act="more">Petunjuk berikutnya</button><button class="btn" data-act="reveal">Ungkap</button>` : ""}</div>`;
        } else {
          const my = st.g[ctx.me];
          body += my ? `<div class="card center">🔒 Tebakanmu: <b>${esc(L[my.i][0])}</b> (petunjuk ${my.k})</div>` : `<div class="sa-opts">${st.opts.map((o, i) => `<button class="mg-opt" data-act="guess" data-i="${i}">${esc(L[o][0])}</button>`).join("")}</div>`;
          if (hostOK(ctx)) body += `<div class="center gc-btns"><button class="btn sm ghost" data-act="more">Petunjuk berikutnya</button><button class="btn sm ghost" data-act="reveal">Ungkap sekarang</button></div>`;
        }
      } else body = `<h2 class="center">🏆 Detektif Terbaik</h2>${finalPyr(st)}`;
      layout(root, body, `<h4>📋 Klasemen</h4>${board(st, ctx)}`);
      bindClicks(root, ctx);
    }
  });
})();
