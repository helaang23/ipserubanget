/* =========================================================
   IPSeru! — Bot lawan + 🏆 LCC (Lomba Cerdas Cermat)
   Setiap game yang punya fungsi bot(st, pid, p) bisa diisi
   pemain bot. Bot dijalankan oleh perangkat host (atau
   perangkat lokal), jadi bisa dimainkan sepenuhnya offline.
   bot() mengembalikan { a: aksi, d: jeda ms } atau { a, at: waktu absolut }.
   ========================================================= */
(function () {
  const { botRand, botAns, botSpeed, qPool, questionHTML, pyramidHTML, isHostAct, can, waitMsg } = GK;
  const esc = U.esc;
  const tot = (st, id) => (st.totals && st.totals[id]) || 0;
  const G = (id) => Games.get(id);
  const isBot = (st, id) => !!(st.bots && st.bots[id]);
  const hum = (st) => st.players.filter((p) => !isBot(st, p.id));
  const think = (st, pid, base) => Math.round(base * botSpeed(st, pid) * (0.8 + Math.random() * 0.5));
  const pickW = (arr, w) => { const s = arr.reduce((t, x) => t + Math.max(0.01, w(x)), 0); let r = Math.random() * s; for (const x of arr) { r -= Math.max(0.01, w(x)); if (r <= 0) return x; } return arr[arr.length - 1]; };

  /* ---------- ⛰️ Tambang Ilmu ---------- */
  G("tambang").bot = function (st, pid, p) {
    if (st.players[st.turn].id !== pid) return null;
    if (st.phase === "pick") {
      const ok = st.cells.map((c, i) => i).filter((i) => { const c = st.cells[i]; return !c.dug && (c.l === 0 || st.cells[i - 6].dug); });
      if (!ok.length) return null;
      /* bot pintar menggali lebih dalam dan menghindari bahaya yang sudah disorot */
      const i = pickW(ok, (i) => { const c = st.cells[i]; let w = 1 + c.l * p * 2; if (st.peek.includes(i)) w *= c.t === "gem" ? 4 : c.t === "q" ? 1 : 0.1; return w; });
      return { a: { type: "dig", i }, d: think(st, pid, 1400) };
    }
    if (st.phase === "q") return { a: { type: "answer", i: botAns(st.cur.q, p, pid + ":" + st.cur.i) }, d: think(st, pid, 2600) };
    if (st.phase === "res") return { a: { type: "next" }, d: 3800 };
    return null;
  };

  /* ---------- 🏙️ Saudagar Nusantara ---------- */
  G("saudagar").bot = function (st, pid, p) {
    if (st.players[st.turn].id !== pid) return null;
    if (st.phase === "roll") return { a: { type: "roll" }, d: think(st, pid, 1300) };
    if (st.phase === "offer") {
      const c = st.card, cost = c.kind === "buy" ? c.P.price : c.P.price / 2;
      const want = st.cash[pid] >= cost + 80 * (1.2 - p) && botRand(pid + st.rollN + "buy") < 0.35 + p * 0.6;
      return { a: { type: want ? "buy" : "pass" }, d: think(st, pid, 1600) };
    }
    if (st.phase === "q") return { a: { type: "answer", i: botAns(st.card.q, p, pid + ":" + st.rollN) }, d: think(st, pid, 2600) };
    if (st.phase === "res") return { a: { type: "next" }, d: 3800 };
    return null;
  };

  /* ---------- 🗺️ Rebut Wilayah ---------- */
  G("wilayah").bot = function (st, pid, p) {
    const W = GK.WL, ids = W.ids(st), cur = ids[st.turn], A = st.act, N = st.map.nodes;
    const ans = (q, k) => ({ a: { type: "answer", i: botAns(q, p, pid + ":" + k) }, d: think(st, pid, 2800) });
    if (st.phase === "duel" && A && (pid === cur || pid === A.def) && A.ans[pid] === undefined) return ans(A.q, "d" + st.rnd + A.i + st.atks);
    if (cur !== pid) return null;
    if (st.phase === "draft") return st.logi || Math.random() > 0.35 + p * 0.5 ? { a: { type: "autoPlace" }, d: think(st, pid, 1500) } : { a: { type: "logi" }, d: think(st, pid, 1200) };
    if (st.phase === "lq") return ans(A.q, "l" + st.rnd);
    if (st.phase === "q") return ans(A.q, "q" + st.rnd + A.i + st.atks);
    if (st.phase === "res") return { a: { type: "next" }, d: 3600 };
    if (st.phase === "attack") {
      let best = null;
      N.forEach((_, f) => { if (!W.canFrom(st, pid, f)) return; W.adj(st, f).forEach((t) => {
        if (st.own[t] === pid) return;
        const Ap = st.tr[f], Dp = W.defPow(st, t, !!st.own[t] && Math.random() < 0.6);
        const reg = st.map.regs[N[t].reg], regGain = reg && reg.ids.every((i) => i === t || st.own[i] === pid) ? 3 : 0;
        const sc = (Ap - Dp) * (0.6 + p) + N[t].v + regGain + (st.own[t] && st.cap[st.own[t]] === t ? 4 : 0) + (st.own[t] ? 0.5 : 0);
        if (Ap > Dp - (p < 0.5 ? 1 : 0) && (!best || sc > best[2])) best = [f, t, sc];
      }); });
      if (!best || st.atks >= st.maxAtk) return { a: { type: "endAtk" }, d: think(st, pid, 1200) };
      if (st.sel !== best[0]) return { a: { type: "from", i: best[0] }, d: think(st, pid, 1100) };
      return { a: { type: "atk", i: best[1] }, d: think(st, pid, 1300) };
    }
    if (st.phase === "move") {
      const front = (i) => W.adj(st, i).some((j) => st.own[j] !== pid);
      let mv = null;
      N.forEach((_, f) => { if (!W.canMove(st, pid, f) || front(f)) return; const t = W.adj(st, f).find((j) => st.own[j] === pid && front(j)); if (t !== undefined && (!mv || st.tr[f] > st.tr[mv[0]])) mv = [f, t]; });
      if (!mv) return { a: { type: "endTurn" }, d: think(st, pid, 1200) };
      if (st.sel !== mv[0]) return { a: { type: "mfrom", i: mv[0] }, d: think(st, pid, 1000) };
      return { a: { type: "mto", i: mv[1] }, d: think(st, pid, 1000) };
    }
    return null;
  };

  /* ---------- ⚡ Kuis Kilat Live (jawab serentak) ---------- */
  G("kilat").bot = function (st, pid, p) {
    if (st.phase !== "q" || st.ans[pid]) return null;
    const q = st.qs[st.i], key = pid + ":" + st.tk, span = st.ends - st.start;
    const at = st.start + span * Math.min(0.92, (0.18 + 0.55 * botRand(key + "t")) * botSpeed(st, pid));
    return { a: { type: "answer", i: botAns(q, p, key) }, at };
  };

  /* ---------- 🔎 Siapa Aku? ---------- */
  G("siapa").bot = function (st, pid, p) {
    if (st.phase !== "clue" || st.g[pid]) return null;
    const key = pid + ":" + st.r, ans = st.opts.indexOf(st.order[st.r]);
    const knows = botRand(key + ":" + st.k) < p * (0.12 + 0.2 * st.k);
    const at = st.ends - st.dt * 1000 * (0.35 + 0.4 * botRand(key + "t" + st.k));
    if (knows) return { a: { type: "guess", i: ans }, at };
    if (st.k >= 5) { const w = st.opts.map((_, i) => i).filter((i) => i !== ans); return { a: { type: "guess", i: w[Math.floor(botRand(key + "w") * w.length)] }, at }; }
    return null;
  };

  /* ---------- 🎲 Jelajah Papan ---------- */
  G("papan").bot = function (st, pid, p) {
    if (st.players[st.turn].id !== pid) return null;
    if (st.phase === "roll") return { a: { type: "roll" }, d: think(st, pid, 1300) };
    if (st.phase === "q") return { a: { type: "answer", i: botAns(st.card.q, p, pid + ":" + st.rollN) }, d: think(st, pid, 2600) };
    if (st.phase === "qres" || st.phase === "card") return { a: { type: "next" }, d: 3500 };
    return null;
  };

  /* ---------- 🧠 Duel Otak: bot menyetor skor setelah semua manusia bermain ---------- */
  G("duel").bot = function (st, pid, p) {
    const M = st.mini;
    if (st.phase !== "play" || !M || M.sc[pid] !== undefined) return null;
    const hs = hum(st).map((x) => M.sc[x.id]);
    if (hs.some((v) => v === undefined)) return null;
    const best = Math.max(0, ...hs), f = 0.45 + p * 0.75 + (botRand(pid + M.k) - 0.5) * 0.3;
    return { a: { type: "mscore", n: Math.max(0, Math.round(best ? best * f : 3 + p * 8 * botRand(pid + M.k + "z"))) }, d: think(st, pid, 1500) };
  };

  /* =========================================================
     🏆 LCC — Lomba Cerdas Cermat
     Babak I Wajib (+100, salah → soal dilempar: +50/−25)
     Babak II Rebutan dengan bel (+100/−50)
     ========================================================= */
  const LCC_T = { w: 20, open: 10, ans: 10 };
  function lccPool(chId, scope) {
    if (scope !== "mapel") return qPool(chId);
    const sub = U.ch(chId).subject;
    return CONTENT.chapters.filter((c) => c.subject === sub).flatMap((c) => qPool(c.id).filter((q) => !q.key.includes(":t")));
  }
  function lccQs(chId, scope, n) {
    const pool = lccPool(chId, scope), own = U.shuffle(pool.filter((q) => !q.key.includes(":t"))), rest = U.shuffle(pool.filter((q) => q.key.includes(":t")));
    const all = [...own, ...rest].slice(0, n);
    while (all.length < n && pool.length) all.push(U.pick(pool));
    return all;
  }
  Games.register({
    id: "lcc", name: "LCC: Lomba Cerdas Cermat", icon: "🏆", min: 1, max: 8,
    desc: "Lomba Cerdas Cermat ala sekolah! Babak Wajib: tiap regu menjawab soalnya sendiri (+100); jawaban salah dilempar ke regu lain (+50/−25). Babak Rebutan: tekan bel tercepat (+100, salah −50). Bisa dengan teman, melawan bot, atau campuran.",
    options() {
      return [
        { id: "w", label: "Soal wajib per regu", def: "2", choices: [["1", "1 soal"], ["2", "2 soal"], ["3", "3 soal"]] },
        { id: "r", label: "Soal rebutan", def: "8", choices: [["5", "5 soal"], ["8", "8 soal"], ["12", "12 soal"]] },
        { id: "scope", label: "Cakupan soal", def: "bab", choices: [["bab", "📘 Bab ini saja"], ["mapel", "📚 Seluruh bab mata pelajaran ini"]] }
      ];
    },
    init(players, chId, o) {
      const W = +o.w || 2, R = +o.r || 8, n = players.length;
      const qs = lccQs(chId, o.scope, W * n + R);
      return { players, chId, W, R, qs, i: -1, stage: "wajib", phase: "intro", who: null, owner: null, out: [], res: null, totals: {}, tk: 0, ends: 0, log: [] };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const ids = st.players.map((p) => p.id), H = isHostAct(st, from), nW = st.W * ids.length;
      const q = st.qs[st.i];
      const add = (id, n) => (st.totals[id] = tot(st, id) + n);
      const arm = (sec) => { st.tk++; st.t0 = Date.now(); st.ends = st.t0 + sec * 1000; };
      const go = () => {
        st.i++; st.out = []; st.res = null; st.who = null; st.chosen = null;
        if (st.i >= st.qs.length) { st.phase = "final"; return; }
        st.stage = st.i < nW ? "wajib" : "rebutan";
        if (st.stage === "wajib") { st.owner = ids[st.i % ids.length]; st.who = st.owner; st.phase = "wq"; arm(LCC_T.w); }
        else { st.owner = null; st.phase = "open"; arm(LCC_T.open + 5); }
      };
      const done = (msg) => { st.res = { msg }; st.phase = "rev"; st.log.unshift(msg); st.log = st.log.slice(0, 8); };
      const canBuzz = (id) => ids.includes(id) && !st.out.includes(id);
      const reopen = (msg) => {
        if (ids.some(canBuzz)) { st.note = msg; st.who = null; st.phase = st.stage === "wajib" ? "throw" : "open"; arm(LCC_T.open); }
        else done(msg + " Tidak ada regu lain yang tersisa.");
      };
      const judge = (id, i) => {
        const ok = i === q.a; st.chosen = i;
        if (st.phase === "wq") {
          st.out.push(id);
          if (ok) { add(id, 100); return done(`✅ ${U.pname(st, id)} menjawab benar soal wajib (+100).`); }
          return reopen(`❌ ${U.pname(st, id)} keliru${i === null ? " (waktu habis)" : ""}. Soal DILEMPAR!`);
        }
        const pts = st.stage === "wajib" ? [50, -25] : [100, -50];
        st.out.push(id);
        if (ok) { add(id, pts[0]); return done(`🔔 ${U.pname(st, id)} benar! (+${pts[0]})`); }
        add(id, pts[1]);
        reopen(`❌ ${U.pname(st, id)} keliru (${pts[1]}).`);
      };
      if (a.type === "start" && st.phase === "intro" && H) go();
      else if (a.type === "answer" && (st.phase === "wq" || st.phase === "ans")) {
        const who = from || (st.phase === "wq" ? st.owner : st.who);
        if (who !== st.who) return st;
        judge(who, a.i);
      } else if (a.type === "buzz" && (st.phase === "open" || st.phase === "throw")) {
        const who = from || a.t; if (!who || !canBuzz(who)) return st;
        st.who = who; st.bz = st.phase; st.phase = "ans"; st.note = null; arm(LCC_T.ans);
        st.log.unshift(`🔔 ${U.pname(st, who)} menekan bel`);
      } else if (a.type === "timeup" && a.tk === st.tk) {
        if (st.phase === "wq" || st.phase === "ans") judge(st.who, null);
        else if (st.phase === "open" || st.phase === "throw") done("⌛ Waktu habis, tidak ada yang menekan bel.");
      } else if (a.type === "skip" && (st.phase === "open" || st.phase === "throw") && H) done("⏭️ Soal dilewati.");
      else if (a.type === "next" && st.phase === "rev" && H) go();
      return st;
    },
    render(root, st, ctx) {
      const ids = st.players.map((p) => p.id), q = st.qs[st.i], nW = st.W * ids.length;
      const sb = `<div class="lcc-board">${st.players.map((p) => `<div class="lcc-team ${p.id === st.who ? "on" : ""} ${st.out.includes(p.id) && st.phase !== "rev" ? "out" : ""}">${U.av(p)}<span>${esc(p.name)}${ctx.me === p.id ? " (kamu)" : ""}</span><b>${tot(st, p.id)}</b></div>`).join("")}</div>`;
      const stageBar = st.phase === "intro" || st.phase === "final" ? "" : `<div class="lcc-stage"><span class="pill">${st.stage === "wajib" ? "BABAK I · WAJIB" : "BABAK II · REBUTAN"}</span><span class="muted small">Soal ${st.i + 1}/${st.qs.length}</span>${st.phase !== "rev" ? `<div class="timer"><span data-ends="${st.ends}">${Math.max(0, Math.ceil((st.ends - Date.now()) / 1000))}</span>s</div>` : ""}</div>`;
      let body = "";
      if (st.phase !== "intro" && st.phase !== "final" && st.phase !== "rev") ctx.auto(st.ends + 200, { type: "timeup", tk: st.tk });
      const host = ctx.isHost || ctx.mode === "local";
      if (st.phase === "intro") {
        body = `<div class="card medan-intro" style="--mc:#b45309"><div class="mi-icon">🏆</div><h2>Lomba Cerdas Cermat</h2>
          <p class="story"><b>Babak I · Wajib</b> (${nW} soal): setiap regu mendapat ${st.W} soal sendiri. Benar <b>+100</b>. Salah atau waktu habis → soal <b>dilempar</b>: regu lain boleh menekan bel, benar +50, salah −25.</p>
          <p class="story"><b>Babak II · Rebutan</b> (${st.R} soal): semua regu berebut bel 🔔. Benar <b>+100</b>, salah <b>−50</b> dan regu lain boleh merebut lagi.</p>
          ${ctx.mode === "local" ? `<p class="muted">Satu perangkat: tiap regu punya tombol bel sendiri di layar. Letakkan HP di tengah meja!</p>` : ""}</div><div class="center">${host ? `<button class="btn big" data-act="start">🔔 Mulai lomba</button>` : waitMsg("Menunggu host…")}</div>`;
      } else if (st.phase === "final") {
        body = `<h2 class="center">🏆 Juara LCC</h2>${pyramidHTML([...st.players].sort((a, b) => tot(st, b.id) - tot(st, a.id)).map((p) => ({ p, pts: tot(st, p.id) })))}<div class="card reflect"><h3>🧠 Refleksi</h3><p>Di LCC, kecepatan tanpa ketelitian justru mengurangi poin. Soal mana yang membuat regumu ragu? Buka lagi kartu materinya sebelum lomba berikutnya.</p></div>`;
      } else {
        const ans = st.phase === "wq" || st.phase === "ans";
        const mineAns = ans && can(ctx, st.who);
        let head = "";
        if (st.phase === "wq") head = `<div class="turn-banner">${U.av(U.player(st, st.owner), 1)}<div><div class="tb-small">Soal wajib untuk</div><div class="tb-name">${esc(U.pname(st, st.owner))}</div></div></div>`;
        else if (st.phase === "ans") head = `<div class="turn-banner">🔔<div><div class="tb-small">Menjawab</div><div class="tb-name">${esc(U.pname(st, st.who))}</div></div></div>`;
        else if (st.phase === "throw" || st.phase === "open") head = `<div class="insight">${st.note ? esc(st.note) + " " : ""}${st.phase === "throw" ? "Soal dilempar! Regu lain tekan bel (benar +50 / salah −25)." : "Rebutan! Tekan bel tercepat (benar +100 / salah −50)."}</div>`;
        else head = `<div class="result ${st.chosen === q.a ? "good" : "badx"}">${esc(st.res.msg)}</div>`;
        body = head + questionHTML(q, { can: mineAns, chosen: st.chosen, reveal: st.phase === "rev" });
        if (st.phase === "open" || st.phase === "throw") {
          const bz = st.players.filter((p) => !st.out.includes(p.id));
          if (ctx.mode === "local") body += `<div class="lcc-bells">${bz.map((p) => isBot(st, p.id) ? `<span class="lcc-bell bot">${U.av(p)} 🤖</span>` : `<button class="lcc-bell" data-act="buzz" data-t="${p.id}">${U.av(p)} 🔔 ${esc(p.name)}</button>`).join("")}</div>`;
          else body += bz.some((p) => p.id === ctx.me) ? `<div class="center"><button class="lcc-bell big" data-act="buzz">🔔 BEL!</button></div>` : waitMsg("Regu lain sedang berebut bel…");
          if (host) body += `<div class="center"><button class="btn sm ghost" data-act="skip">Lewati soal</button></div>`;
        } else if (ans && !mineAns) body += waitMsg(`${esc(U.pname(st, st.who))} sedang menjawab…`);
        else if (st.phase === "rev") body += host ? `<div class="center"><button class="btn big" data-act="next">${st.i + 1 >= st.qs.length ? "Lihat juara 🏆" : st.i + 1 === nW ? "Masuk Babak Rebutan ➜" : "Soal berikutnya ➜"}</button></div>` : waitMsg("Menunggu host…");
      }
      root.innerHTML = `<div class="lcc">${sb}${stageBar}${body}${st.log.length && st.phase !== "intro" && st.phase !== "final" ? `<div class="log small">${st.log.slice(0, 4).map((l) => `<div>${esc(l)}</div>`).join("")}</div>` : ""}</div>`;
      GK.bindClicks(root, ctx);
    },
    bot(st, pid, p) {
      const q = st.qs[st.i]; if (!q) return null;
      const key = pid + ":" + st.i, knows = botRand(key) < p;
      if ((st.phase === "wq" || st.phase === "ans") && st.who === pid) {
        const span = st.ends - st.t0;
        return { a: { type: "answer", i: knows ? q.a : botAns(q, 0, key) }, at: st.t0 + Math.min(span * 0.8, think(st, pid, 3200)) };
      }
      if ((st.phase === "open" || st.phase === "throw") && !st.out.includes(pid)) {
        if (!knows && botRand(key + "g") > 0.15) return null;
        const span = st.ends - st.t0, r = botRand(key + st.tk);
        return { a: { type: "buzz" }, at: st.t0 + Math.min(span * 0.85, (knows ? 1500 + 2500 * r : 4000 + 4000 * r) * botSpeed(st, pid)) };
      }
      return null;
    }
  });
})();
