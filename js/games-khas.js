/* =========================================================
   IPSeru! — Game khas (bagian 2)
   Dilema Kebijakan, Front Persatuan, Misi Escape Room,
   Rebutan Wewenang, Pemilu Mini
   ========================================================= */
(function () {
  const { drawQ, questionHTML, pyramidHTML, LV, isHostAct, can, waitMsg, drawChallenge, TYPE_LBL, hostOK, hostBtn, timer, board, layout, finalPyr, factCard, bindClicks, parseNum, fmt, tot } = GK;
  const esc = U.esc;

  /* =========================================================
     DILEMA KEBIJAKAN — gaya Reigns: geser kiri/kanan, jaga 4 indikator
     ========================================================= */
  const meterBar = (D, m, delta) => `<div class="meters">${D.meters.map(([ic, nm], k) => `<div class="meter ${m[k] <= 20 ? "low" : ""}" title="${esc(nm)}"><span>${ic}</span><div class="mt"><i style="height:${Math.max(0, m[k])}%"></i></div><small>${Math.max(0, m[k])}${delta ? `<em class="${delta[k] > 0 ? "up" : delta[k] < 0 ? "down" : ""}">${delta[k] > 0 ? "+" : ""}${delta[k] || ""}</em>` : ""}</small></div>`).join("")}</div>`;
  const dlScore = (st, id) => (st.out[id] ? st.out[id].r * 10 : st.m[id].reduce((s, x) => s + x, 0) + 50);
  Games.register({
    id: "dilema", name: "Dilema Kebijakan", icon: "🃏", min: 2, max: 10,
    desc: "Gaya Reigns: setiap ronde muncul kartu masalah nyata, pilih kebijakan KIRI atau KANAN. Setiap pilihan menggeser 4 indikator. Satu indikator jatuh ke nol = lengser! Bandingkan pilihanmu dengan teman.",
    avail: (ch) => !!ch.dilemma,
    options(chId) { const n = U.ch(chId).dilemma.cards.length; return [{ id: "n", label: "Jumlah kartu", def: String(Math.min(10, n)), choices: [6, 8, 10, 12].filter((x) => x <= n).map((x) => [String(x), `${x} kartu`]) }]; },
    init(players, chId, o) {
      const D = U.ch(chId).dilemma;
      return { players, chId, deck: U.shuffle(D.cards.map((_, i) => i)).slice(0, +o.n || 10), i: 0, phase: "intro", m: Object.fromEntries(players.map((p) => [p.id, [50, 50, 50, 50]])), out: {}, pick: {}, ci: 0, totals: Object.fromEntries(players.map((p) => [p.id, 250])), hist: [] };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const H = isHostAct(st, from), D = U.ch(st.chId).dilemma, alive = st.players.filter((p) => !st.out[p.id]).map((p) => p.id);
      if (a.type === "start" && st.phase === "intro" && H) { st.phase = "choose"; st.pick = {}; st.ci = 0; }
      else if (a.type === "pick" && st.phase === "choose" && (a.t === "L" || a.t === "R")) {
        const who = from || alive[st.ci]; if (!who || st.out[who] || (from && st.pick[from])) return st;
        st.pick[who] = a.t; if (!from) st.ci++;
        if (alive.every((id) => st.pick[id])) {
          const c = D.cards[st.deck[st.i]], dl = {};
          alive.forEach((id) => {
            const fx = c[st.pick[id]].fx; dl[id] = fx;
            st.m[id] = st.m[id].map((v, k) => Math.max(0, Math.min(100, v + fx[k])));
            const z = st.m[id].findIndex((v) => v <= 0);
            if (z >= 0) st.out[id] = { r: st.i + 1, k: z };
          });
          st.hist.push({ card: st.deck[st.i], pick: { ...st.pick } });
          st.dl = dl; st.phase = "reveal";
          st.players.forEach((p) => (st.totals[p.id] = dlScore(st, p.id)));
        }
      } else if (a.type === "next" && st.phase === "reveal" && H) {
        st.i++; st.pick = {}; st.ci = 0;
        const still = st.players.filter((p) => !st.out[p.id]).length;
        st.phase = st.i >= st.deck.length || !still ? "final" : "choose";
      }
      return st;
    },
    render(root, st, ctx) {
      const D = U.ch(st.chId).dilemma, local = ctx.mode === "local", alive = st.players.filter((p) => !st.out[p.id]).map((p) => p.id);
      let body = "";
      if (st.phase === "intro") {
        body = `<div class="card medan-intro" style="--mc:#9333ea"><div class="mi-icon">🃏</div><h2>${esc(D.title)}</h2><p class="story">${esc(D.intro)}</p><ul class="rules"><li>Semua pemain menghadapi kartu yang SAMA, tetapi memutuskan sendiri-sendiri.</li><li>Indikator dimulai dari 50 (maks 100). Satu indikator mencapai 0 = lengser.</li><li>Skor akhir = jumlah keempat indikator + 50 bonus bertahan.</li></ul>${meterBar(D, [50, 50, 50, 50])}</div><div class="center">${hostBtn(ctx, "start", "▶️ Mulai menjabat")}</div>`;
      } else if (st.phase === "choose" || st.phase === "reveal") {
        const c = D.cards[st.deck[st.i]];
        body = `<div class="medan-bar" style="--mc:#9333ea"><span>🃏 <b>Kartu ${st.i + 1}/${st.deck.length}</b> · ${esc(D.title)}</span><span>${alive.length} masih menjabat</span></div>
        <div class="dcard"><div class="dc-who">${esc(c.who)}</div><div class="dc-t">${esc(c.t)}</div></div>`;
        if (st.phase === "choose") {
          const who = local ? alive[st.ci] : ctx.me, canPick = local ? !!who : !st.out[ctx.me] && !st.pick[ctx.me];
          body += local ? `<div class="turn-banner sm">${U.av(U.player(st, who))}<div>Giliran memutuskan: <b>${esc(U.pname(st, who))}</b> (pilihan dirahasiakan sampai semua memilih)</div></div>${meterBar(D, st.m[who])}` : !st.out[ctx.me] ? meterBar(D, st.m[ctx.me]) : "";
          body += canPick ? `<div class="swipe"><button class="sw-l" data-act="pick" data-t="L">⬅️ ${esc(c.L.l)}</button><button class="sw-r" data-act="pick" data-t="R">${esc(c.R.l)} ➡️</button></div>` : waitMsg(st.out[ctx.me] ? "Kamu sudah lengser. Saksikan pemain lain…" : `Pilihanmu terkunci. Menunggu (${Object.keys(st.pick).length}/${alive.length})…`);
          body += `<div class="lobby-pl center">${alive.map((id) => `<span class="chip ${st.pick[id] ? "" : "off"}">${U.av(U.player(st, id))}${esc(U.pname(st, id))} ${st.pick[id] ? "✔️" : "…"}</span>`).join("")}</div>`;
        } else {
          const nL = Object.values(st.hist[st.hist.length - 1].pick).filter((x) => x === "L").length, nR = Object.values(st.hist[st.hist.length - 1].pick).length - nL;
          body += `<div class="opt-res"><div class="or ${nL >= nR ? "maj" : ""}"><b>⬅️ ${esc(c.L.l)}</b><span>${nL} pemain</span><p>${esc(c.L.n)}</p><small>${D.meters.map(([ic], k) => `${ic}${c.L.fx[k] > 0 ? "+" : ""}${c.L.fx[k]}`).join(" ")}</small></div><div class="or ${nR > nL ? "maj" : ""}"><b>${esc(c.R.l)} ➡️</b><span>${nR} pemain</span><p>${esc(c.R.n)}</p><small>${D.meters.map(([ic], k) => `${ic}${c.R.fx[k] > 0 ? "+" : ""}${c.R.fx[k]}`).join(" ")}</small></div></div>
          <div class="dl-grid">${st.players.map((p) => { const pk = st.hist[st.hist.length - 1].pick[p.id], o = st.out[p.id]; return `<div class="dl-p ${o ? "dead" : ""}">${U.av(p)} <b>${esc(p.name)}</b> ${pk ? (pk === "L" ? "⬅️" : "➡️") : ""}${o ? `<div class="lengser">💀 Lengser di kartu ${o.r}: ${D.meters[o.k][0]} ${esc(D.meters[o.k][1])} habis</div>` : ""}${meterBar(D, st.m[p.id], pk ? st.dl[p.id] : null)}</div>`; }).join("")}</div>
          <div class="center">${hostBtn(ctx, "next", st.i + 1 < st.deck.length ? "➡️ Kartu berikutnya" : "🏁 Akhir masa jabatan")}</div>`;
        }
      } else {
        const rows = [...st.players].sort((a, b) => dlScore(st, b.id) - dlScore(st, a.id));
        body = `<h2 class="center">🏛️ Akhir Masa Jabatan</h2>${pyramidHTML(rows.map((p) => ({ p, pts: dlScore(st, p.id), sub: st.out[p.id] ? "💀 lengser" : "✅ bertahan" })))}
        <h3 class="sec">📜 Rekap keputusan</h3><table class="tbl"><tr><th>Kartu</th><th>⬅️</th><th>➡️</th></tr>${st.hist.map((h) => { const c = D.cards[h.card], v = Object.entries(h.pick); return `<tr><td>${esc(c.t)}</td><td><b>${esc(c.L.l)}</b><br><small>${v.filter(([, x]) => x === "L").map(([id]) => esc(U.pname(st, id))).join(", ") || "-"}</small></td><td><b>${esc(c.R.l)}</b><br><small>${v.filter(([, x]) => x === "R").map(([id]) => esc(U.pname(st, id))).join(", ") || "-"}</small></td></tr>`; }).join("")}</table>
        <div class="card reflect"><h3>🧠 Refleksi</h3><p>Hampir tidak ada kebijakan yang menguntungkan semua indikator sekaligus. Itulah <b>trade-off</b> (biaya peluang): memilih satu hal berarti mengorbankan hal lain. Pemimpin yang baik menimbang dampak jangka pendek dan jangka panjang, serta patuh pada aturan.</p><h4>💬 Diskusikan</h4><p>Keputusan mana yang paling sulit? Apakah keputusan yang populer selalu yang terbaik?</p></div>`;
      }
      layout(root, body, `<h4>📋 Skor sementara</h4>${board(st, ctx, { dead: (id) => !!st.out[id] })}<div class="legend">Skor = total 4 indikator + 50 (bertahan) · Lengser = 10 × kartu yang dilalui</div>`);
      bindClicks(root, ctx);
    }
  });

  /* =========================================================
     FRONT PERSATUAN — kooperatif: berjuang sendiri vs bersatu
     ========================================================= */
  const STR = { 1: 2, 2: 3, 3: 5 };
  const ACT_STR = [5, 4, 4, 3, 3, 3, 2, 2, 2, 2, 1, 1];
  function frWave(st) {
    const F = U.ch(st.chId).front;
    st.wave++; st.str = {}; st.rd = {}; st.turn = 0; st.clash = null;
    st.threat = F.threats[st.th[(st.ti++) % st.th.length]];
    st.order = st.players.map((p) => p.id).filter((id) => st.era === 1 || st.hp[id] > 0);
    st.aksi = st.mix && st.wave % 2 === 0;
    if (st.aksi) { st.act = drawChallenge(st, st.chId, { types: ["count", "list"] }); st.actv = {}; }
    st.phase = "wave";
  }
  function frClash(st) {
    const n = st.players.length, th = st.threat, ids = st.order;
    if (st.era === 0) {
      const minS = Math.min(...ids.map((id) => st.str[id] || 0)), weak = U.pick(ids.filter((id) => (st.str[id] || 0) === minS));
      const rows = ids.map((id) => {
        const atk = Math.ceil(th.p / 2) + (id === weak ? 4 : 0), dmg = Math.max(0, atk - (st.str[id] || 0));
        st.hp[id] = Math.max(0, st.hp[id] - dmg);
        return { id, atk, dmg, fell: st.hp[id] <= 0 };
      });
      st.clash = { rows, weak };
    } else {
      const power = Math.round(th.p * n * 0.5), raw = ids.reduce((s, id) => s + (st.str[id] || 0), 0), pooled = Math.round(raw * 1.5), dmg = Math.max(0, power - pooled);
      st.shp = Math.max(0, st.shp - dmg);
      st.clash = { power, raw, pooled, dmg };
    }
    ids.forEach((id) => (st.totals[id] = tot(st, id) + (st.str[id] || 0)));
    st.phase = "clash";
  }
  Games.register({
    id: "front", name: "Front Persatuan", icon: "🛡️", min: 3, max: 10,
    desc: "Kooperatif! Babak 1: setiap wilayah bertahan SENDIRI-SENDIRI dari ancaman (dan musuh mengadu domba yang terlemah). Babak 2: semua BERSATU menjaga satu benteng. Kumpulkan kekuatan lewat soal dan quest aksi, lalu bandingkan hasilnya.",
    avail: (ch) => !!ch.front,
    options() {
      return [
        { id: "waves", label: "Gelombang ancaman per babak", def: "3", choices: [["2", "2 gelombang"], ["3", "3 gelombang"], ["4", "4 gelombang"]] },
        { id: "quest", label: "Cara mengumpulkan kekuatan", def: "campur", choices: [["campur", "🎯 Campur: soal + quest aksi"], ["soal", "📝 Hanya soal"]] }
      ];
    },
    init(players, chId, o) {
      const F = U.ch(chId).front, regs = U.shuffle(F.regions);
      const st = { players, chId, th: U.shuffle(F.threats.map((_, i) => i)), W: +o.waves || 3, mix: o.quest !== "soal", era: 0, wave: 0, ti: 0, used: [], totals: {}, reg: {}, hp: {}, shp: 10 * players.length, phase: "eraIntro", fallen: [0, 0], log: [] };
      players.forEach((p, i) => { st.reg[p.id] = regs[i % regs.length]; st.hp[p.id] = 10; });
      return st;
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const H = isHostAct(st, from), cur = st.order && st.order[st.turn];
      if (a.type === "go" && st.phase === "eraIntro" && H) frWave(st);
      else if (a.type === "begin" && st.phase === "wave" && H) { st.phase = st.aksi ? "act" : "choose"; }
      else if (a.type === "level" && st.phase === "choose" && (!from || from === cur)) { st.rd[cur] = { lv: a.lv, q: drawQ(st, st.chId, a.lv) }; st.phase = "question"; }
      else if (a.type === "answer" && st.phase === "question" && (!from || from === cur)) { const r = st.rd[cur]; r.choice = a.i; r.ok = a.i === r.q.a; st.str[cur] = r.ok ? STR[r.lv] : 0; st.phase = "feedback"; }
      else if (a.type === "next" && st.phase === "feedback" && (!from || from === cur || H)) { st.turn++; if (st.turn >= st.order.length) frClash(st); else st.phase = "choose"; }
      else if (a.type === "actGo" && st.phase === "act" && H) { st.phase = "actgo"; st.ends = Date.now() + st.act.dur * 1000; st.tk = (st.tk || 0) + 1; }
      else if (a.type === "actReroll" && st.phase === "act" && H) st.act = drawChallenge(st, st.chId, { types: ["count", "list"] });
      else if (a.type === "actStop" && st.phase === "actgo" && H && (!a.tk || a.tk === st.tk)) st.phase = "actscore";
      else if (a.type === "actSelf" && st.phase === "actscore" && from) st.actv[from] = Math.max(0, +a.n || 0);
      else if (a.type === "actSave" && st.phase === "actscore" && H) {
        const v = { ...st.actv, ...(a.vals || {}) }, ids = st.order, sorted = [...ids].sort((x, y) => (+v[y] || 0) - (+v[x] || 0));
        ids.forEach((id) => { const rk = sorted.findIndex((x) => (+v[x] || 0) === (+v[id] || 0)); st.str[id] = (+v[id] || 0) > 0 ? ACT_STR[Math.min(rk, 11)] : 0; st.rd[id] = { act: +v[id] || 0 }; });
        frClash(st);
      } else if (a.type === "next" && st.phase === "clash" && H) {
        if (st.era === 0 && st.order.length && st.players.every((p) => st.hp[p.id] <= 0)) st.wave = st.W;
        if (st.wave < st.W) frWave(st);
        else {
          if (st.era === 0) st.fallen[0] = st.players.filter((p) => st.hp[p.id] <= 0).length;
          st.phase = "eraEnd";
        }
      } else if (a.type === "go" && st.phase === "eraEnd" && H) {
        if (st.era === 0) { st.era = 1; st.wave = 0; st.phase = "eraIntro"; } else st.phase = "final";
      }
      return st;
    },
    render(root, st, ctx) {
      const F = U.ch(st.chId).front, E = F.eras[st.era], cur = st.order && st.order[st.turn], host = hostOK(ctx), n = st.players.length;
      const regTag = (id) => `${st.reg[id][1]} ${esc(st.reg[id][0])}`;
      const hpBar = (v, max) => `<div class="hp"><i style="width:${(v / max) * 100}%"></i><span>${v}/${max}</span></div>`;
      const headBar = `<div class="medan-bar" style="--mc:${st.era ? "#16a34a" : "#b91c1c"}"><span>${st.era ? "🤝" : "🏝️"} <b>Babak ${st.era + 1}: ${esc(E.name)}</b></span>${st.wave ? `<span>Gelombang ${st.wave}/${st.W}</span>` : ""}</div>`;
      const status = st.era === 0 ? `<div class="regions">${st.players.map((p) => `<div class="region ${st.hp[p.id] <= 0 ? "fell" : ""}">${U.av(p)}<div><b>${regTag(p.id)}</b><small>${esc(p.name)}</small>${hpBar(st.hp[p.id], 10)}</div></div>`).join("")}</div>`
        : `<div class="fortress"><div class="fz-t">🏰 ${esc(F.title)} (milik bersama)</div>${hpBar(st.shp, 10 * n)}<div class="fz-r">${st.players.map((p) => `<span title="${esc(p.name)}">${st.reg[p.id][1]}</span>`).join("")}</div></div>`;
      let body = "";
      if (st.phase === "eraIntro") {
        body = `<div class="card medan-intro" style="--mc:${st.era ? "#16a34a" : "#b91c1c"}"><div class="mi-icon">${st.era ? "🤝" : "🏝️"}</div><h2>${esc(E.name)}</h2><p class="story">${esc(E.intro)}</p><ul class="rules">${st.era === 0 ? `<li>Setiap pemain membela satu ${esc(F.unit.toLowerCase())} dengan nyawa 10.</li><li>Tiap ancaman menyerang semua ${esc(F.unit.toLowerCase())} sebesar ½ kekuatannya.</li><li>😈 <b>Adu domba</b>: ${esc(F.unit.toLowerCase())} dengan kekuatan terlemah mendapat serangan tambahan +4.</li><li>Nyawa habis = jatuh dan tidak bisa ikut babak ini lagi.</li>` : `<li>Semua kekuatan dijumlahkan untuk menjaga SATU benteng bersama (nyawa ${10 * n}).</li><li>🤝 Gotong royong: total kekuatan dikalikan 1,5.</li><li>Ancaman jauh lebih besar, tetapi kalian menghadapinya bersama.</li><li>${esc(F.unit)} yang jatuh di babak 1 bangkit lagi karena persatuan.</li>`}<li>Kekuatan: soal Mudah 2 · Sedang 3 · Sulit 5 · salah 0${st.mix ? " · quest aksi: peringkat 1 = 5, dst." : ""}</li></ul></div>${status}<div class="center">${hostBtn(ctx, "go", "⚔️ Hadapi ancaman")}</div>`;
      } else if (st.phase === "wave") {
        const th = st.threat;
        body = `${headBar}<div class="card threat"><div class="th-h">⚠️ ANCAMAN ${st.wave}</div><h2>${esc(th.t)}</h2><div class="th-p">Kekuatan ancaman: ${st.era ? Math.round(th.p * n * 0.5) + " (bersama)" : Math.ceil(th.p / 2) + " per " + esc(F.unit.toLowerCase()) + " (+4 adu domba)"}</div><p>🧠 ${esc(th.l)}</p><p class="muted">${st.aksi ? "Gelombang ini dihadapi dengan QUEST AKSI bersama!" : "Setiap pemain menjawab satu soal untuk mengumpulkan kekuatan."}</p></div>${status}<div class="center">${hostBtn(ctx, "begin", "🛡️ Kumpulkan kekuatan")}</div>`;
      } else if (st.phase === "choose") {
        const mine = can(ctx, cur);
        body = `${headBar}<div class="turn-banner">${U.av(U.player(st, cur), 1)}<div><div class="tb-small">Mengumpulkan kekuatan untuk</div><div class="tb-name">${regTag(cur)}</div><div>${esc(U.pname(st, cur))}</div></div></div>${mine ? `<div class="lv-grid">${[1, 2, 3].map((l) => `<button class="lv lv${l}" data-act="level" data-lv="${l}"><span class="lv-i">${LV[l].i}</span><b>${LV[l].n}</b><span>+${STR[l]} kekuatan</span></button>`).join("")}</div>` : waitMsg(`${esc(U.pname(st, cur))} memilih soal…`)}${status}`;
      } else if (st.phase === "question" || st.phase === "feedback") {
        const r = st.rd[cur], fb = st.phase === "feedback";
        body = `${headBar}<div class="turn-banner sm">${U.av(U.player(st, cur))}<div><b>${esc(U.pname(st, cur))}</b> · ${regTag(cur)} · ${LV[r.lv].i} +${STR[r.lv]}</div></div>${questionHTML(r.q, { can: can(ctx, cur), chosen: r.choice, reveal: fb })}${fb ? `<div class="center">${can(ctx, cur) || ctx.isHost ? `<button class="btn big" data-act="next">Lanjut ➜</button>` : ""}</div>` : ""}`;
      } else if (st.phase === "act" || st.phase === "actgo" || st.phase === "actscore") {
        const A = st.act;
        body = `${headBar}<div class="card actcard"><div class="act-type">🎯 QUEST AKSI · ${TYPE_LBL[A.type]}</div><h2>${esc(A.t)}</h2><p class="muted">${A.dur} detik. Peringkat 1 = +5 kekuatan, 2–3 = +4, 4–6 = +3, dst.</p></div>`;
        if (st.phase === "act") body += `<div class="center">${host ? `<button class="btn big" data-act="actGo">⏱️ Mulai!</button> <button class="btn ghost" data-act="actReroll">🔄 Ganti</button>` : waitMsg("Menunggu host…")}</div>`;
        if (st.phase === "actgo") { ctx.auto(st.ends + 600, { type: "actStop", tk: st.tk }); body += timer(st.ends, 1) + `<div class="center">${host ? `<button class="btn ghost" data-act="actStop">⏹️ Selesai</button>` : ""}</div>`; }
        if (st.phase === "actscore") body += host ? `<div class="card"><h3>📥 Hasil (${esc(A.unit || "angka")})</h3><div class="score-form">${st.order.map((id) => `<label class="sf-row">${U.av(U.player(st, id))}<span>${esc(U.pname(st, id))}</span><input inputmode="numeric" data-v="${id}" data-keep="v${id}" placeholder="${st.actv[id] ?? 0}"></label>`).join("")}</div><div class="center"><button class="btn big" data-act="actSave">⚔️ Hadapi ancaman!</button></div></div>`
          : `<div class="card center"><h3>Hasilmu?</h3><div class="clue-in"><input id="selfv" data-keep="selfv" inputmode="numeric"><button class="btn" data-act="actSelf">Kirim</button></div>${st.actv[ctx.me] !== undefined ? `<p class="muted">Terkirim: ${st.actv[ctx.me]}</p>` : ""}</div>`;
      } else if (st.phase === "clash") {
        const C = st.clash;
        body = `${headBar}<h2 class="center">💥 Benturan: ${esc(st.threat.t)}</h2>`;
        if (st.era === 0) body += `<table class="tbl"><tr><th>${esc(F.unit)}</th><th>Kekuatan</th><th>Serangan</th><th>Kerusakan</th></tr>${C.rows.map((r) => `<tr class="${r.fell ? "fellrow" : ""}"><td>${regTag(r.id)}<br><small>${esc(U.pname(st, r.id))}</small></td><td>${st.str[r.id] || 0}</td><td>${r.atk}${r.id === C.weak ? " 😈" : ""}</td><td>${r.dmg ? "−" + r.dmg : "🛡️ 0"}${r.fell ? " · JATUH" : ""}</td></tr>`).join("")}</table><div class="insight">😈 <b>${regTag(C.weak)}</b> menjadi sasaran adu domba karena paling lemah di gelombang ini. Saat berjuang sendiri, musuh cukup mencari titik terlemah.</div>`;
        else body += `<div class="stats"><div class="stat"><span>Kekuatan ancaman</span><b>${C.power}</b></div><div class="stat"><span>Kekuatan gabungan</span><b>${C.raw} × 1,5 = ${C.pooled}</b></div><div class="stat"><span>Kerusakan benteng</span><b>${C.dmg ? "−" + C.dmg : "🛡️ 0"}</b></div></div><div class="insight">🤝 ${C.dmg ? "Benteng tergores, tetapi tetap berdiri karena kekuatan saling menutupi." : "Benteng utuh! Kekuatan yang disatukan menutupi pemain yang sedang lemah."}</div>`;
        body += status + `<div class="center">${hostBtn(ctx, "next", st.wave < st.W ? "➡️ Gelombang berikutnya" : "🏁 Akhir babak")}</div>`;
      } else if (st.phase === "eraEnd") {
        body = `${headBar}<h2 class="center">🏁 Babak ${st.era + 1} selesai</h2>${status}<div class="stats">${st.era === 0 ? `<div class="stat"><span>${esc(F.unit)} jatuh</span><b>${st.fallen[0]} dari ${n}</b></div>` : `<div class="stat"><span>Nyawa benteng tersisa</span><b>${Math.round((st.shp / (10 * n)) * 100)}%</b></div>`}</div><div class="center">${hostBtn(ctx, "go", st.era === 0 ? "🤝 Lanjut ke babak persatuan" : "🏆 Hasil akhir")}</div>`;
      } else {
        const pct = Math.round((st.shp / (10 * n)) * 100);
        body = `<h2 class="center">🏆 Pahlawan ${esc(F.title)}</h2><p class="center muted">Peringkat berdasarkan total kekuatan yang disumbangkan.</p>${finalPyr(st)}
        <table class="tbl"><tr><th>Babak</th><th>Hasil</th></tr><tr><td>🏝️ ${esc(F.eras[0].name)}</td><td>${st.fallen[0]} dari ${n} ${esc(F.unit.toLowerCase())} jatuh</td></tr><tr><td>🤝 ${esc(F.eras[1].name)}</td><td>Benteng bertahan dengan ${pct}% nyawa ${st.shp > 0 ? "✅" : "❌"}</td></tr></table>
        <div class="card reflect"><h3>🧠 Refleksi</h3><p>${esc(F.reflect)}</p></div>`;
      }
      layout(root, body, `<h4>🛡️ Kekuatan disumbangkan</h4>${board(st, ctx, { cur, tag: (id) => st.reg[id][1] })}`);
      bindClicks(root, ctx, (a, b) => {
        if (b.dataset.lv) a.lv = +b.dataset.lv;
        if (a.type === "actSave") { const vals = {}; root.querySelectorAll("[data-v]").forEach((x) => { if (x.value !== "") vals[x.dataset.v] = parseNum(x.value); }); a.vals = vals; }
        if (a.type === "actSelf") a.n = parseNum((root.querySelector("#selfv") || {}).value) || 0;
      });
    }
  });

  /* =========================================================
     MISI — escape room sejarah, kooperatif melawan waktu
     ========================================================= */
  let misiSeq = [];
  Games.register({
    id: "misi", name: "Misi Escape Room", icon: "🔐", min: 1, max: 12,
    desc: "Kooperatif melawan waktu! Pecahkan rangkaian teka-teki sejarah: pilihan ganda, ketik jawaban, dan susun urutan. Salah = waktu berkurang 30 detik, minta petunjuk = berkurang 60 detik.",
    avail: (ch) => !!ch.mission,
    options() { return [{ id: "min", label: "Waktu misi", def: "def", choices: [["def", "Standar"], ["6", "6 menit (sulit)"], ["15", "15 menit (santai)"]] }]; },
    init(players, chId, o) {
      const M = U.ch(chId).mission;
      return { players, chId, min: o.min === "def" || !o.min ? M.minutes : +o.min, i: 0, phase: "intro", hint: {}, wrong: 0, hints: 0, fb: null, totals: {}, shuf: M.steps.map((s) => (s.type === "order" ? U.shuffle(s.o.map((_, k) => k)) : null)), solvers: [] };
    },
    isOver: (st) => st.phase === "done" || st.phase === "fail",
    reduce(st, a, from) {
      const M = U.ch(st.chId).mission, s = M.steps[st.i], H = isHostAct(st, from);
      if (a.type === "start" && st.phase === "intro" && H) { st.phase = "play"; st.ends = Date.now() + st.min * 60000; st.t0 = Date.now(); }
      else if (a.type === "answer" && st.phase === "play") {
        if (Date.now() > st.ends) { st.phase = "fail"; return st; }
        let ok = false;
        if (s.type === "choice") ok = a.i === s.a;
        if (s.type === "text") ok = s.accept.map(U.norm).includes(U.norm(a.text));
        if (s.type === "order") ok = Array.isArray(a.seq) && a.seq.length === s.o.length && a.seq.every((v, k) => v === k);
        if (ok) { st.phase = "solved"; st.fb = null; st.solvers.push(from || "tim"); if (from) st.totals[from] = tot(st, from) + 3; }
        else { st.ends -= 30000; st.wrong++; st.fb = `❌ Belum tepat${a.text ? ` ("${String(a.text).slice(0, 30)}")` : ""}. Waktu −30 detik!`; if (Date.now() > st.ends) st.phase = "fail"; }
      } else if (a.type === "hint" && st.phase === "play" && !st.hint[st.i]) { st.hint[st.i] = true; st.hints++; st.ends -= 60000; if (Date.now() > st.ends) st.phase = "fail"; }
      else if (a.type === "next" && st.phase === "solved") {
        st.i++;
        if (st.i >= M.steps.length) { st.phase = "done"; st.left = Math.max(0, Math.round((st.ends - Date.now()) / 1000)); st.players.forEach((p) => (st.totals[p.id] = tot(st, p.id) + Math.round(st.left / 30))); }
        else st.phase = "play";
      } else if (a.type === "timeout" && st.phase === "play" && Date.now() >= st.ends - 1000) st.phase = "fail";
      return st;
    },
    render(root, st, ctx) {
      const M = U.ch(st.chId).mission, local = ctx.mode === "local", s = M.steps[st.i];
      const prog = `<div class="misi-prog">${M.steps.map((_, k) => `<i class="${k < st.i || (k === st.i && st.phase === "solved") || st.phase === "done" ? "ok" : k === st.i ? "now" : ""}">${k + 1}</i>`).join("")}</div>`;
      let body = "";
      if (st.phase === "intro") {
        body = `<div class="card medan-intro misi" style="--mc:#b91c1c"><div class="mi-icon">🔐</div><h2>${esc(M.title)}</h2><p class="story">${esc(M.intro)}</p><ul class="rules"><li>⏳ Waktu tim: ${st.min} menit.</li><li>${local ? "Diskusikan bersama, satu orang mengetuk jawaban." : "Siapa pun boleh menjawab di perangkatnya. Penjawab benar mendapat +3."}</li><li>❌ Salah: −30 detik · 💡 Petunjuk: −60 detik.</li></ul></div><div class="center">${hostBtn(ctx, "start", "🚀 Mulai Misi")}</div>`;
      } else if (st.phase === "play" || st.phase === "solved") {
        if (st.phase === "play") ctx.auto(st.ends, { type: "timeout" });
        body = `<div class="misi-top">${prog}${st.phase === "play" ? timer(st.ends, 1) : ""}</div><div class="card story-card"><div class="sc-n">Teka-teki ${st.i + 1}/${M.steps.length}</div><p>${esc(s.story)}</p></div>`;
        if (st.phase === "play") {
          body += `<div class="card"><h3>${esc(s.q)}</h3>`;
          if (s.type === "choice") body += `<div class="opts">${s.o.map((o, k) => `<button class="opt" data-act="answer" data-i="${k}"><span class="optl">${"ABCD"[k]}</span>${esc(o)}</button>`).join("")}</div>`;
          if (s.type === "text") body += `<div class="clue-in"><input id="mt" data-keep="mt${st.i}" placeholder="Ketik jawaban…" autocomplete="off"><button class="btn" data-act="answer">🔓 Buka</button></div>`;
          if (s.type === "order") {
            misiSeq = misiSeq.filter((k) => k < s.o.length);
            body += `<div class="seq">${misiSeq.map((k, j) => `<span class="sq">${j + 1}. ${esc(s.o[k])}</span>`).join("") || `<span class="muted">Ketuk kartu di bawah sesuai urutan…</span>`}</div><div class="hand">${st.shuf[st.i].map((k) => `<button class="hcard ${misiSeq.includes(k) ? "sel" : ""}" data-act="pickseq" data-i="${k}" ${misiSeq.includes(k) ? "disabled" : ""}>${esc(s.o[k])}</button>`).join("")}</div><div class="center"><button class="btn ghost" data-act="resetseq">↺ Ulang</button> <button class="btn" data-act="answer" ${misiSeq.length < s.o.length ? "disabled" : ""}>🔓 Kunci urutan</button></div>`;
          }
          body += `${st.fb ? `<div class="result badx">${esc(st.fb)}</div>` : ""}<div class="center">${st.hint[st.i] ? `<div class="hintbox">💡 ${esc(s.hint)}</div>` : `<button class="btn ghost sm" data-act="hint">💡 Minta petunjuk (−60 detik)</button>`}</div></div>`;
        } else {
          body += `<div class="result good">✅ ${esc(s.win)}</div><div class="center"><button class="btn big" data-act="next">${st.i + 1 < M.steps.length ? "➡️ Teka-teki berikutnya" : "🏁 Selesaikan misi"}</button></div>`;
        }
      } else {
        const win = st.phase === "done", ch = U.ch(st.chId);
        body = `<div class="card win"><div class="big-emoji">${win ? "🇮🇩" : "⌛"}</div><h2>${win ? "MISI BERHASIL!" : "Waktu habis…"}</h2>${win ? `<p>Sisa waktu <b>${Math.floor(st.left / 60)}:${String(st.left % 60).padStart(2, "0")}</b> · salah ${st.wrong}× · petunjuk ${st.hints}×</p>` : `<p>Tim berhasil memecahkan ${st.i} dari ${M.steps.length} teka-teki.</p>`}</div>
        <div class="card reflect"><h3>🧠 ${win ? "Pesan Sejarah" : "Jangan menyerah!"}</h3><p>${esc(M.outro)}</p></div>
        ${!local && win ? finalPyr(st) : ""}
        <h3 class="sec">📜 Kunci jawaban</h3><ol class="recap">${M.steps.map((x) => `<li><b>${esc(x.q)}</b> ${x.type === "choice" ? esc(x.o[x.a]) : x.type === "text" ? esc(x.accept[0]) : x.o.map(esc).join(" → ")}</li>`).join("")}</ol>
        ${ch.timeline ? `<details class="card"><summary>🕰️ Kronologi lengkap</summary><div class="tl-full">${ch.timeline.map((e) => `<div class="tlf"><b>${esc(e.l)}</b><span>${esc(e.t)}</span><small>${esc(e.d)}</small></div>`).join("")}</div></details>` : ""}`;
      }
      layout(root, body, `<h4>🔐 Tim</h4>${board(st, ctx)}<div class="legend">Penjawab benar +3 · misi sukses: semua mendapat bonus sisa waktu</div>`);
      const inp = root.querySelector("#mt");
      if (inp) inp.onkeydown = (e) => { if (e.key === "Enter") root.querySelector('[data-act="answer"]').click(); };
      bindClicks(root, ctx, (a) => {
        if (a.type === "pickseq") { if (!misiSeq.includes(a.i)) misiSeq.push(a.i); GK.rerender(); return false; }
        if (a.type === "resetseq") { misiSeq = []; GK.rerender(); return false; }
        if (a.type === "answer") {
          if (s && s.type === "text") { a.text = (root.querySelector("#mt") || {}).value || ""; if (!a.text.trim()) return false; }
          if (s && s.type === "order") { a.seq = [...misiSeq]; misiSeq = []; }
        }
        if (a.type === "next") misiSeq = [];
      });
    }
  });

  /* =========================================================
     REBUTAN WEWENANG — setiap pemain memegang kartu lembaga negara
     ========================================================= */
  function wwDeck(ch, held, n) {
    const cs = U.shuffle(ch.rcases.map((c, i) => ({ ...c, k: i })));
    const mine = cs.filter((c) => held.includes(c.r)), other = cs.filter((c) => !held.includes(c.r));
    const nm = Math.min(mine.length, Math.round(n * 0.75));
    return U.shuffle([...mine.slice(0, nm), ...other.slice(0, n - nm), ...mine.slice(nm)].slice(0, n));
  }
  Games.register({
    id: "wewenang", name: "Rebutan Wewenang", icon: "🏛️", min: 3, max: 8,
    desc: "Setiap pemain memegang kartu lembaga negara (Presiden, DPR, MK, BPK…). Kasus muncul: siapa yang berwenang? Klaim kasus milik lembagamu, jangan melampaui wewenang, dan jangan lalai!",
    avail: (ch) => !!(ch.roles && ch.rcases),
    options(chId) { const n = U.ch(chId).rcases.length; return [{ id: "n", label: "Jumlah kasus", def: String(Math.min(10, n)), choices: [8, 10, 12, 16, 20].filter((x) => x <= n).map((x) => [String(x), `${x} kasus`]) }]; },
    init(players, chId, o) {
      const ch = U.ch(chId), roles = U.shuffle(ch.roles.map((_, i) => i)), role = {};
      players.forEach((p, i) => (role[p.id] = roles[i % roles.length]));
      return { players, chId, role, cases: wwDeck(ch, Object.values(role), +o.n || 10), i: 0, phase: "intro", pick: {}, claim: {}, totals: {}, stat: {} };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const H = isHostAct(st, from), ch = U.ch(st.chId);
      const reveal = () => {
        const c = st.cases[st.i], local = !from && !st.host, res = {};
        st.players.forEach((p) => {
          const mine = st.role[p.id] === c.r, s = (st.stat[p.id] = st.stat[p.id] || { ok: 0, over: 0, miss: 0 });
          let d = 0, tag = "";
          if (local) {
            const cl = !!st.claim[p.id];
            if (mine && cl) { d = 3; tag = "✅ klaim tepat"; s.ok++; } else if (mine && !cl) { d = -1; tag = "😴 lalai"; s.miss++; } else if (cl) { d = -1; tag = "🚫 melampaui wewenang"; s.over++; }
          } else {
            const pk = st.pick[p.id];
            if (pk === c.r) { d = mine ? 3 : 1; tag = mine ? "✅ klaim tepat" : "✅ tebak benar"; if (mine) s.ok++; }
            else if (mine) { d = -1; tag = "😴 lalai"; s.miss++; }
            else if (pk === st.role[p.id]) { d = -1; tag = "🚫 melampaui wewenang"; s.over++; }
          }
          st.totals[p.id] = tot(st, p.id) + d; res[p.id] = { d, tag };
        });
        st.res = res; st.phase = "reveal";
      };
      if (a.type === "start" && st.phase === "intro" && H) st.phase = "case";
      else if (a.type === "pick" && st.phase === "case" && from) { st.pick[from] = a.c; if (st.players.every((p) => st.pick[p.id] !== undefined)) reveal(); }
      else if (a.type === "claim" && st.phase === "case" && !from) st.claim[a.t] = !st.claim[a.t];
      else if (a.type === "reveal" && st.phase === "case" && H) reveal();
      else if (a.type === "next" && st.phase === "reveal" && H) { st.i++; st.pick = {}; st.claim = {}; st.phase = st.i >= st.cases.length ? "final" : "case"; }
      return st;
    },
    render(root, st, ctx) {
      const ch = U.ch(st.chId), RL = ch.roles, local = ctx.mode === "local";
      const rc = (k) => `<span class="lbg">${RL[k].i} ${esc(RL[k].n)}</span>`;
      let body = "";
      if (st.phase === "intro") {
        body = `<div class="card medan-intro" style="--mc:#1d4ed8"><div class="mi-icon">🏛️</div><h2>Rebutan Wewenang</h2><p class="story">Kalian kini memimpin lembaga negara. Hafalkan wewenang lembagamu! Ketika kasus muncul, ${local ? "pemegang lembaga yang berwenang harus MENGANGKAT TANGAN (klaim)." : "semua menebak lembaga mana yang berwenang."}</p><ul class="rules"><li>${local ? "Klaim tepat +3" : "Tebakan tepat +1, dan pemegang lembaganya +3"}.</li><li>Mengklaim kasus yang bukan wewenangmu (melampaui wewenang) −1.</li><li>Tidak mengklaim kasus milik lembagamu (lalai) −1.</li></ul></div>
        <div class="role-grid">${st.players.map((p) => `<div class="role-card wide">${U.av(p, 1)}<b>${esc(p.name)}</b>${rc(st.role[p.id])}<small>${esc(RL[st.role[p.id]].p)}</small></div>`).join("")}</div><div class="center">${hostBtn(ctx, "start", "▶️ Mulai sidang kasus")}</div>`;
      } else if (st.phase === "case" || st.phase === "reveal") {
        const c = st.cases[st.i];
        body = `<div class="medan-bar" style="--mc:#1d4ed8"><span>🏛️ <b>Kasus ${st.i + 1}/${st.cases.length}</b></span>${!local && ctx.me ? `<span>Lembagamu: ${rc(st.role[ctx.me])}</span>` : ""}</div><div class="card case"><div class="case-t">${esc(c.t)}</div></div>`;
        if (st.phase === "case") {
          if (local) body += `<p class="center muted">🙋 Hitung "3, 2, 1!" lalu yang merasa lembaganya berwenang mengangkat tangan. Ketuk pemain yang mengangkat tangan:</p><div class="vote-grid">${st.players.map((p) => `<button class="vote ${st.claim[p.id] ? "on" : ""}" data-act="claim" data-t="${p.id}">${U.av(p, 1)}<b>${esc(p.name)}</b>${rc(st.role[p.id])}</button>`).join("")}</div><div class="center"><button class="btn big" data-act="reveal">🔨 Buka jawaban</button></div>`;
          else body += `<p class="center muted">Lembaga mana yang berwenang? (${Object.keys(st.pick).length}/${st.players.length} sudah memilih)</p><div class="lembaga-grid">${RL.map((r, k) => `<button class="lb ${st.pick[ctx.me] === k ? "on" : ""} ${st.role[ctx.me] === k ? "mine" : ""}" data-act="pick" data-c="${k}">${r.i}<b>${esc(r.n)}</b>${st.role[ctx.me] === k ? "<small>lembagamu</small>" : ""}</button>`).join("")}</div>${ctx.isHost ? `<div class="center"><button class="btn ghost" data-act="reveal">Buka sekarang</button></div>` : ""}`;
        } else {
          const holders = st.players.filter((p) => st.role[p.id] === c.r);
          body += `<div class="expl good"><b>Berwenang: ${RL[c.r].i} ${esc(RL[c.r].n)}</b>${holders.length ? ` (dipegang ${holders.map((p) => esc(p.name)).join(", ")})` : " (tidak dipegang siapa pun)"}. ${esc(c.e)}</div>
          <div class="dl-grid">${st.players.map((p) => `<div class="dl-p">${U.av(p)} <b>${esc(p.name)}</b> ${rc(st.role[p.id])}${!local && st.pick[p.id] !== undefined ? `<div class="muted small">memilih ${RL[st.pick[p.id]].i} ${esc(RL[st.pick[p.id]].n)}</div>` : ""}<div class="${st.res[p.id].d > 0 ? "good" : st.res[p.id].d < 0 ? "badx" : "muted"}">${st.res[p.id].tag || "–"} ${st.res[p.id].d ? (st.res[p.id].d > 0 ? "+" : "") + st.res[p.id].d : ""}</div></div>`).join("")}</div>
          <div class="center">${hostBtn(ctx, "next", st.i + 1 < st.cases.length ? "➡️ Kasus berikutnya" : "🏆 Hasil akhir")}</div>`;
        }
      } else {
        body = `<h2 class="center">🏆 Lembaga Paling Kompeten</h2>${finalPyr(st)}<table class="tbl"><tr><th>Pemain</th><th>Lembaga</th><th>✅ Tepat</th><th>🚫 Melampaui</th><th>😴 Lalai</th></tr>${st.players.map((p) => { const s = st.stat[p.id] || { ok: 0, over: 0, miss: 0 }; return `<tr><td>${U.chip(st, p.id)}</td><td>${rc(st.role[p.id])}</td><td>${s.ok}</td><td>${s.over}</td><td>${s.miss}</td></tr>`; }).join("")}</table>
        <div class="card reflect"><h3>🧠 Mengapa wewenang dibagi?</h3><p>UUD 1945 hasil amandemen membagi kekuasaan dan menerapkan <b>checks and balances</b>: setiap lembaga punya wewenang jelas dan saling mengawasi. Lembaga yang <b>melampaui wewenang</b> bisa menjadi sewenang-wenang, sedangkan yang <b>lalai</b> membuat urusan negara terbengkalai.</p></div>
        <h3 class="sec">📜 Kartu wewenang</h3><div class="role-grid">${RL.map((r) => `<div class="role-card wide">${r.i}<b>${esc(r.n)}</b><small>${esc(r.p)}</small></div>`).join("")}</div>`;
      }
      const side = `<h4>📋 Skor</h4>${board(st, ctx, { tag: (id) => RL[st.role[id]].i })}${!local && ctx.me && st.role[ctx.me] !== undefined ? `<details class="mini-secret" open><summary>${rc(st.role[ctx.me])}</summary>${esc(RL[st.role[ctx.me]].p)}</details>` : ""}`;
      layout(root, body, side);
      bindClicks(root, ctx);
    }
  });

  /* =========================================================
     PEMILU MINI — partai, platform, kampanye, coblos, Sainte-Laguë
     ========================================================= */
  function saintLague(votes, seats) {
    const out = Object.fromEntries(Object.keys(votes).map((k) => [k, 0]));
    if (!Object.keys(votes).length) return out;
    for (let s = 0; s < seats; s++) {
      let best = null, bv = -1;
      for (const k in votes) { const q = votes[k] / (2 * out[k] + 1); if (q > bv) { bv = q; best = k; } }
      out[best]++;
    }
    return out;
  }
  function hare(votes, seats) {
    const out = {}, tot0 = Object.values(votes).reduce((s, x) => s + x, 0);
    if (!tot0) return out;
    const q = tot0 / seats, rem = [];
    let used = 0;
    for (const k in votes) { out[k] = Math.floor(votes[k] / q); used += out[k]; rem.push([k, votes[k] / q - out[k]]); }
    rem.sort((a, b) => b[1] - a[1]).slice(0, seats - used).forEach(([k]) => out[k]++);
    return out;
  }
  function plCount(st) {
    const E = U.ch(st.chId).election, ids = st.players.map((p) => p.id), v = Object.fromEntries(ids.map((id) => [id, 0]));
    let golput = 0; const gp = [];
    E.issues.forEach((iss, ii) => iss.o.forEach((op, oi) => {
      const voters = Math.round((200 * op.pop) / 100), who = ids.filter((id) => st.plat[id][ii] === oi);
      if (!who.length) { golput += voters; gp.push(`${iss.t}: "${op.t}" (${voters} pemilih)`); }
      else who.forEach((id) => (v[id] += voters / who.length));
    }));
    const virt = { ...v };
    Object.values(st.ballot).forEach((t) => (v[t] += 100));
    Object.keys(v).forEach((k) => (v[k] = Math.round(v[k])));
    const valid = Object.values(v).reduce((s, x) => s + x, 0), pass = {};
    ids.forEach((id) => (pass[id] = (v[id] / valid) * 100 >= E.threshold));
    const elig = Object.fromEntries(ids.filter((id) => pass[id]).map((id) => [id, v[id]]));
    const sl = saintLague(elig, E.seats), hr = hare(elig, E.seats);
    ids.forEach((id) => (st.totals[id] = (sl[id] || 0) * 10 + Math.round(v[id] / 50)));
    st.count = { v, virt, golput, gp, valid, pass, sl, hr };
  }
  Games.register({
    id: "pemilu", name: "Pemilu Mini", icon: "🗳️", min: 3, max: 10,
    desc: "Setiap pemain mendirikan partai: pilih platform di 5 isu, berkampanye 30 detik, lalu coblos rahasia. 1.000 pemilih virtual memilih berdasarkan platform. Kursi dibagi dengan ambang batas dan metode Sainte-Laguë, lalu dibandingkan dengan Kuota Hare.",
    avail: (ch) => !!ch.election,
    options() { return [{ id: "speech", label: "Durasi kampanye", def: "30", choices: [["20", "20 detik"], ["30", "30 detik"], ["45", "45 detik"]] }]; },
    init(players, chId, o) {
      return { players, chId, phase: "intro", plat: {}, pname: {}, pi: 0, si: 0, ballot: {}, bi: 0, dur: +o.speech || 30, totals: {}, tk: 0, show: false };
    },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const H = isHostAct(st, from), E = U.ch(st.chId).election, ids = st.players.map((p) => p.id);
      if (a.type === "start" && st.phase === "intro" && H) st.phase = "platform";
      else if (a.type === "plat" && st.phase === "platform") {
        const who = from || ids[st.pi]; if (!who || st.plat[who]) return st;
        if (!Array.isArray(a.ch) || a.ch.length !== E.issues.length || a.ch.some((x, i) => !(x >= 0 && x < E.issues[i].o.length))) return st;
        st.plat[who] = a.ch.map(Number); st.pname[who] = String(a.name || "").trim().slice(0, 22) || `Partai ${U.pname(st, who)}`;
        if (!from) { st.pi++; st.show = false; }
        if (ids.every((id) => st.plat[id])) { st.phase = "kampanye"; st.si = 0; st.ends = null; }
      } else if (a.type === "show" && !from) st.show = true;
      else if (a.type === "speak" && st.phase === "kampanye" && (H || from === ids[st.si])) { st.ends = Date.now() + st.dur * 1000; st.tk++; }
      else if (a.type === "nextSpk" && st.phase === "kampanye" && (H || from === ids[st.si]) && (!a.tk || a.tk === st.tk)) { st.si++; st.ends = null; if (st.si >= ids.length) { st.phase = "vote"; st.bi = 0; st.show = false; } }
      else if (a.type === "ballot" && st.phase === "vote") {
        const who = from || ids[st.bi]; if (!who || st.ballot[who] || a.t === who || !ids.includes(a.t)) return st;
        st.ballot[who] = a.t; if (!from) { st.bi++; st.show = false; }
        if (ids.every((id) => st.ballot[id])) { plCount(st); st.phase = "final"; }
      } else if (a.type === "closeVote" && st.phase === "vote" && H) { plCount(st); st.phase = "final"; }
      return st;
    },
    render(root, st, ctx) {
      const E = U.ch(st.chId).election, local = ctx.mode === "local", ids = st.players.map((p) => p.id);
      const pn = (id) => esc(st.pname[id] || `Partai ${U.pname(st, id)}`);
      const platTbl = (mark) => `<table class="tbl plat"><tr><th>Isu</th>${ids.map((id) => `<th>${U.av(U.player(st, id))}<br>${pn(id)}</th>`).join("")}</tr>${E.issues.map((iss, ii) => `<tr><td>${esc(iss.t)}</td>${ids.map((id) => `<td>${esc(iss.o[st.plat[id][ii]].t)}${mark ? `<br><small class="muted">${iss.o[st.plat[id][ii]].pop}% pemilih</small>` : ""}</td>`).join("")}</tr>`).join("")}</table>`;
      let body = "";
      if (st.phase === "intro") {
        body = `<div class="card medan-intro" style="--mc:#dc2626"><div class="mi-icon">🗳️</div><h2>Pemilu Mini</h2><p class="story">Setiap pemain adalah ketua partai yang memperebutkan ${E.seats} kursi DPR Mini. Ada 1.000 pemilih virtual yang menilai platform kalian di 5 isu, ditambah suara kalian sendiri (1 suara = 100 pemilih).</p><ul class="rules"><li>1️⃣ Susun platform (rahasia sampai semua selesai).</li><li>2️⃣ Kampanye ${st.dur} detik per partai: yakinkan teman-temanmu!</li><li>3️⃣ Coblos rahasia (tidak boleh memilih partai sendiri).</li><li>4️⃣ Ambang batas parlemen ${E.threshold}%, lalu kursi dibagi metode <b>Sainte-Laguë</b> (pembagi 1, 3, 5, …) seperti Pemilu 2019 & 2024.</li><li>⚠️ Pemilih yang aspirasinya tidak diwakili partai mana pun akan GOLPUT!</li></ul></div><div class="center">${hostBtn(ctx, "start", "🏁 Dirikan partai")}</div>`;
      } else if (st.phase === "platform") {
        const who = local ? ids[st.pi] : ctx.me, done = !who || st.plat[who];
        if (done) body = waitMsg(`Menunggu partai lain menyusun platform (${Object.keys(st.plat).length}/${ids.length})…`);
        else if (local && !st.show) body = `<div class="pass">${U.av(U.player(st, who), 1)}<h2>Oper perangkat ke ${esc(U.pname(st, who))}</h2><p class="muted">Platform dirahasiakan dari partai lain.</p><button class="btn big" data-act="show">👀 Saya ${esc(U.pname(st, who))}</button></div>`;
        else body = `<h2 class="center">📜 Platform ${esc(U.pname(st, who))}</h2><label class="fld"><span>Nama partai</span><input id="pnm" data-keep="pnm" maxlength="22" placeholder="Partai ${esc(U.pname(st, who))}"></label>${E.issues.map((iss, ii) => `<div class="card issue"><h4>${esc(iss.t)}</h4><div class="iss-o">${iss.o.map((o, oi) => `<label class="io"><input type="radio" name="is${ii}" value="${oi}" data-keep="is${ii}_${oi}"><span>${esc(o.t)}</span></label>`).join("")}</div></div>`).join("")}<div class="center"><button class="btn big" data-act="plat">✅ Umumkan platform</button></div>`;
      } else if (st.phase === "kampanye") {
        const sp = ids[st.si], canCtl = local || ctx.isHost || ctx.me === sp;
        if (st.ends) ctx.auto(st.ends + 500, { type: "nextSpk", tk: st.tk });
        body = `<h2 class="center">📣 Kampanye</h2><div class="turn-banner">${U.av(U.player(st, sp), 1)}<div><div class="tb-small">Giliran berorasi (${st.si + 1}/${ids.length})</div><div class="tb-name">${pn(sp)}</div><div>${esc(U.pname(st, sp))}</div></div></div>
        ${st.ends ? timer(st.ends, 1) : ""}<div class="center">${canCtl ? (st.ends ? `<button class="btn" data-act="nextSpk">⏭️ Selesai</button>` : `<button class="btn big" data-act="speak">🎤 Mulai orasi ${st.dur} detik</button>`) : waitMsg("Dengarkan orasinya!")}</div>
        <h3 class="sec">📜 Platform semua partai</h3>${platTbl(false)}`;
      } else if (st.phase === "vote") {
        const who = local ? ids[st.bi] : ctx.me, done = !who || st.ballot[who];
        if (done) body = waitMsg(`Bilik suara: ${Object.keys(st.ballot).length}/${ids.length} sudah mencoblos…`) + (ctx.isHost ? `<div class="center"><button class="btn ghost" data-act="closeVote">Tutup TPS sekarang</button></div>` : "");
        else if (local && !st.show) body = `<div class="pass">${U.av(U.player(st, who), 1)}<h2>Bilik suara: ${esc(U.pname(st, who))}</h2><p class="muted">Pemilu bersifat LUBER JURDIL: langsung, umum, bebas, rahasia. Yang lain jangan mengintip!</p><button class="btn big" data-act="show">🗳️ Masuk bilik suara</button></div>`;
        else body = `<h2 class="center">🗳️ Coblos satu partai (bukan partaimu)</h2><div class="vote-grid">${ids.filter((id) => id !== who).map((id) => `<button class="vote" data-act="ballot" data-t="${id}">${U.av(U.player(st, id), 1)}<b>${pn(id)}</b></button>`).join("")}</div>`;
      } else {
        const C = st.count, rows = [...ids].sort((a, b) => (C.sl[b] || 0) - (C.sl[a] || 0) || C.v[b] - C.v[a]);
        const all = C.valid + C.golput;
        body = `<h2 class="center">📊 Hasil Pemilu Mini</h2>${pyramidHTML(rows.map((id) => ({ p: U.player(st, id), pts: `${C.sl[id] || 0} kursi`, sub: pn(id) })))}
        <table class="tbl"><tr><th>Partai</th><th>Suara virtual</th><th>Suara pemain</th><th>Total</th><th>%</th><th>Lolos ${E.threshold}%?</th><th>Kursi Sainte-Laguë</th><th>Kursi Kuota Hare</th></tr>${rows.map((id) => { const b = Object.values(st.ballot).filter((t) => t === id).length; return `<tr><td>${U.av(U.player(st, id))} ${pn(id)}</td><td>${Math.round(C.virt[id])}</td><td>${b} × 100</td><td><b>${C.v[id]}</b></td><td>${fmt((C.v[id] / C.valid) * 100, 1)}%</td><td>${C.pass[id] ? "✅" : "❌"}</td><td><b>${C.sl[id] || 0}</b></td><td>${C.hr[id] || 0}</td></tr>`; }).join("")}</table>
        <div class="stats"><div class="stat"><span>Golput (tak terwakili)</span><b>${C.golput} (${fmt((C.golput / all) * 100, 1)}%)</b></div><div class="stat"><span>Suara sah</span><b>${C.valid}</b></div><div class="stat"><span>Kursi</span><b>${E.seats}</b></div></div>
        ${C.gp.length ? `<div class="insight">🙅 Pemilih berikut tidak punya pilihan sehingga golput: ${C.gp.map(esc).join("; ")}. Partai yang semuanya memilih opsi sama harus berbagi pemilih!</div>` : `<div class="insight">🙌 Semua aspirasi pemilih terwakili, tidak ada golput.</div>`}
        ${ids.some((id) => !C.pass[id]) ? `<div class="insight">🚧 Partai yang tidak lolos ambang batas tidak mendapat kursi meski punya suara. Ambang batas menyederhanakan parlemen, tetapi suara pemilihnya "hangus".</div>` : ""}
        <div class="card reflect"><h3>🧠 Cara kerja pembagian kursi</h3><p><b>Sainte-Laguë</b>: suara tiap partai dibagi 1, 3, 5, 7, …; kursi diberikan berurutan ke hasil bagi terbesar. Metode ini dipakai sejak Pemilu 2019. <b>Kuota Hare</b> (dipakai sebelumnya): suara dibagi BPP (total suara ÷ kursi), sisa kursi untuk sisa suara terbesar. Bandingkan kolomnya: apakah hasilnya sama?</p><h4>📜 Konsekuensi platform</h4><ul>${E.issues.map((iss, ii) => `<li><b>${esc(iss.t)}</b>: ${[...new Set(ids.map((id) => st.plat[id][ii]))].map((oi) => `"${esc(iss.o[oi].t)}": ${esc(iss.o[oi].e)}`).join(" · ")}</li>`).join("")}</ul></div>`;
      }
      layout(root, body, `<h4>🏛️ Partai</h4><div class="mini-board">${ids.map((id) => `<div class="mb-row">${U.av(U.player(st, id))}<span class="mb-n">${pn(id)}${ctx.me === id ? " (kamu)" : ""}</span><b>${st.phase === "final" ? (st.count.sl[id] || 0) + "🪑" : st.plat[id] ? "✔️" : "…"}</b></div>`).join("")}</div>`);
      bindClicks(root, ctx, (a) => {
        if (a.type === "plat") {
          const chs = E.issues.map((_, ii) => { const r = root.querySelector(`input[name="is${ii}"]:checked`); return r ? +r.value : -1; });
          if (chs.includes(-1)) { const t = document.createElement("div"); t.className = "toast show"; t.textContent = "Pilih satu opsi di setiap isu dulu!"; document.body.appendChild(t); setTimeout(() => t.remove(), 1800); return false; }
          a.ch = chs; a.name = (root.querySelector("#pnm") || {}).value || "";
        }
        if (a.type === "nextSpk") a.tk = st.tk;
      });
    }
  });
})();
