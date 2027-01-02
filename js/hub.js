/* =========================================================
   IPSeru! — 🎡 Putar Acak & 🏃 Maraton
   Putar Acak: roda yang memilih mapel → bab → mode → aturan.
   Maraton: rangkaian ronde, tiap ronde bab & mapel berbeda,
   bisa solo, lawan bot, satu perangkat, atau online.
   ========================================================= */
(function () {
  const W = (window.APP_EXT = window.APP_EXT || []);
  const esc = (s) => U.esc(s);
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rnd(a.length)];
  const shuffle = (a) => U.shuffle(a);
  const TWN = { race: ["🏁", "Balapan"], taruhan: ["🎰", "Taruhan"], nyawa: ["❤️", "Tiga Nyawa"], rebut: ["⚡", "Rebutan"] };
  const WCOL = ["#8b5cf6", "#0ea5a4", "#f59e0b", "#ef4444", "#3b82f6", "#ec4899", "#22c55e", "#f97316", "#6366f1", "#14b8a6", "#e11d48", "#84cc16"];

  /* skor generik dari state game mana pun */
  function scoreOf(st, pid) {
    if (st.totals && Object.keys(st.totals).length) return st.totals[pid] || 0;
    for (const k of ["score", "scores", "pts", "money", "cash", "pos", "gold"]) if (st[k] && typeof st[k] === "object" && pid in st[k]) return +st[k][pid] || 0;
    if (st.teams && st.teamOf) { const t = st.teamOf[pid]; return t != null && st.teams[t] ? st.teams[t].score || 0 : 0; }
    return 0;
  }
  const RANKPTS = [10, 7, 5, 4, 3, 2, 1];
  function rankPts(st) {
    const L = st.players.map((p) => ({ id: p.id, s: scoreOf(st, p.id) })).sort((a, b) => b.s - a.s), out = {};
    L.forEach((x, i) => { const j = L.findIndex((y) => y.s === x.s); out[x.id] = { s: x.s, r: j + 1, p: st.players.length === 1 ? 0 : RANKPTS[j] ?? 1 }; });
    return out;
  }

  W.push(function (A) {
    const { Profile, store, nav, route, Session, toast, el: app } = A;
    const $ = (s, r = document) => r.querySelector(s);
    const getCh = U.ch, subj = U.subj;
    /* preset opsi dari roda hanya berlaku untuk halaman setup berikutnya */
    window.addEventListener("hashchange", () => { if (!/^#\/setup\//.test(location.hash)) store.del("ipseru-preset", 1); });

    /* ================= 🎡 PUTAR ACAK ================= */
    let SP = store.get("ipseru-spin") || { k: 0, s: CONTENT.subjects.map((s) => s.id) };
    const chOk = (c) => SP.s.includes(c.subject) && (!+SP.k || c.kelas === +SP.k);
    function modesFor(c) {
      const k = c.khas && Games.get(c.khas), M = [];
      if (k) { M.push({ id: "khas", ic: k.icon, n: "Game khas vs bot", d: k.name, href: `#/setup/${k.id}/${c.id}/bot`, tw: !!k.math || !!k.bab }); M.push({ id: "khas1", ic: "📱", n: "Game khas bareng", d: `${k.name} · 1 perangkat`, href: `#/setup/${k.id}/${c.id}`, tw: !!k.math || !!k.bab }); }
      M.push({ id: "kuis", ic: "📝", n: "Kuis latihan", d: `${c.quiz.length} soal bertingkat`, href: `#/kuis/${c.id}` });
      if ((c.hots || []).length) M.push({ id: "hots", ic: "🧠", n: "Tantangan HOTS", d: "soal analisis tingkat tinggi", href: `#/hots/${c.id}` });
      if (window.MG) M.push({ id: "otak", ic: "🎯", n: "Asah Otak", d: "mini game istilah & logika", href: `#/bab/${c.id}/otak` });
      if (c.sort) M.push({ id: "sortir", ic: "🧩", n: "Sortir Kilat", d: "60 detik memilah kartu", href: `#/sortir/${c.id}` });
      M.push({ id: "materi", ic: "📖", n: "Baca materi", d: "kartu materi + glosarium", href: `#/bab/${c.id}/materi` });
      const og = Games.list.filter((g) => g.bot && g.id !== c.khas && !g.math && !g.bab && A.avail(g, c) && g.min <= 3);
      if (og.length) { const g = pick(og); M.push({ id: "lain", ic: g.icon, n: g.name, d: "game lain vs bot", href: `#/setup/${g.id}/${c.id}/bot` }); }
      return M;
    }
    function wheelSVG(items, id) {
      const n = items.length, R = 150, cx = 160, cy = 160, a = (2 * Math.PI) / n, small = n > 12;
      let g = "";
      items.forEach((it, i) => {
        const a0 = i * a - Math.PI / 2, a1 = a0 + a, x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
        const mid = a0 + a / 2, deg = (mid * 180) / Math.PI, tx = cx + R * 0.62 * Math.cos(mid), ty = cy + R * 0.62 * Math.sin(mid);
        g += `<path d="M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 ${a > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${it.col || WCOL[i % WCOL.length]}" stroke="#fff" stroke-width="2"/>`;
        g += `<g transform="translate(${tx.toFixed(1)},${ty.toFixed(1)}) rotate(${(deg + (deg > 90 && deg < 270 ? 180 : 0)).toFixed(1)})"><text text-anchor="middle" dominant-baseline="middle" font-size="${small ? 15 : 13}" fill="#fff" font-weight="700">${small ? it.ic : `${it.ic} ${esc(it.short || it.n).slice(0, 14)}`}</text></g>`;
      });
      return `<svg viewBox="0 0 320 320" class="wheel" id="${id}" style="transform:rotate(0deg)">${g}<circle cx="160" cy="160" r="26" fill="#fff" stroke="#1e1b2e" stroke-width="3"/><text x="160" y="161" text-anchor="middle" dominant-baseline="middle" font-size="20">🎡</text></svg>`;
    }
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    async function spinTo(svgEl, n, idx, ms) {
      const seg = 360 / n, cur = +(svgEl.dataset.rot || 0), target = 360 - (idx * seg + seg / 2) + (Math.random() - 0.5) * seg * 0.6;
      const rot = cur - (cur % 360) + 360 * (4 + rnd(2)) + ((target % 360) + 360) % 360;
      svgEl.dataset.rot = rot;
      svgEl.style.transition = `transform ${ms}ms cubic-bezier(.17,.67,.2,1)`;
      svgEl.style.transform = `rotate(${rot}deg)`;
      await sleep(ms + 120);
    }
    function acak() {
      let res = {}, busy = false;
      const stages = [["s", "Mapel"], ["c", "Bab"], ["m", "Cara belajar"], ["t", "Aturan main"]];
      const subjList = () => CONTENT.subjects.filter((s) => CONTENT.chapters.some((c) => c.subject === s.id && chOk(c)));
      const draw = () => {
        const SL = subjList();
        app.innerHTML = `<div class="crumb"><a href="#/">Beranda</a> › 🎡 Putar Acak</div>
        <section class="spin-wrap">
          <div class="spin-l card"><h1>🎡 Putar Acak</h1><p class="muted">Bingung mau belajar apa? Biarkan roda yang memilih <b>mapel</b>, <b>bab</b>, <b>cara belajar</b>, dan <b>aturan main</b>.</p>
            <div class="fld"><span>Kelas</span><div class="seg">${[[0, "Semua"], [10, "10"], [11, "11"], [12, "12"]].map(([k, l]) => `<button data-k="${k}" class="${+SP.k === k ? "on" : ""}">${k ? "Kelas " : ""}${l}</button>`).join("")}</div></div>
            <div class="fld"><span>Mapel yang boleh keluar</span><div class="tg-row">${CONTENT.subjects.map((s) => `<button class="tg ${SP.s.includes(s.id) ? "on" : ""}" data-sj="${s.id}" style="--sc:${s.color}">${s.icon} ${s.name}</button>`).join("")}</div></div>
            <div class="spin-res">${stages.map(([k, l], i) => `<div class="sr ${res[k] ? "on" : ""}" data-st="${k}"><small>${i + 1}. ${l}</small><b>${res[k] ? `${res[k].ic} ${esc(res[k].n)}` : "—"}</b>${res[k] && res[k].d ? `<em>${esc(res[k].d)}</em>` : ""}${res[k] && !busy ? `<button class="rr" data-rr="${k}" title="Putar ulang bagian ini">🔁</button>` : ""}</div>`).join("")}</div>
            ${SL.length ? `<button class="btn big" id="spin" ${busy ? "disabled" : ""}>${Object.keys(res).length ? "🎡 Putar ulang semua" : "🎡 Putar!"}</button>` : `<p class="warn">Pilih minimal satu mapel yang punya bab di kelas ini.</p>`}
            ${res.m && !busy ? `<a class="btn big go" id="go" href="${res.m.href}">🚀 Ayo mulai!</a>` : ""}
          </div>
          <div class="spin-r"><div class="ptr">▼</div><div id="wbox">${wheelSVG(res.c && !busy ? modesFor(res.c.c) : SL.map((s) => ({ ic: s.icon, n: s.name, col: s.color })), "wh")}</div><div class="spin-cap" id="cap">${busy ? "Memutar…" : res.m ? "Siap! Ketuk “Ayo mulai”." : "Ketuk Putar!"}</div></div>
        </section>`;
        app.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { if (busy) return; SP.k = +b.dataset.k; store.set("ipseru-spin", SP); res = {}; draw(); }));
        app.querySelectorAll("[data-sj]").forEach((b) => (b.onclick = () => { if (busy) return; const id = b.dataset.sj; SP.s = SP.s.includes(id) ? SP.s.filter((x) => x !== id) : [...SP.s, id]; store.set("ipseru-spin", SP); res = {}; draw(); }));
        const sb = $("#spin"); if (sb) sb.onclick = () => run(0);
        app.querySelectorAll("[data-rr]").forEach((b) => (b.onclick = () => run(stages.findIndex(([k]) => k === b.dataset.rr))));
        const go = $("#go"); if (go) go.onclick = () => { if (res.t) store.set("ipseru-preset", { tw: res.t.id }, 1); else store.del("ipseru-preset", 1); store.set("ipseru-lastch", res.c.c.id); };
      };
      const setWheel = (items) => { $("#wbox").innerHTML = wheelSVG(items, "wh"); return $("#wh"); };
      const mark = () => { const box = $(".spin-res"); if (!box) return; stages.forEach(([k]) => { const r = box.querySelector(`[data-st="${k}"]`); r.classList.toggle("on", !!res[k]); r.querySelector("b").textContent = res[k] ? `${res[k].ic} ${res[k].n}` : "—"; }); };
      async function run(from) {
        if (busy) return;
        busy = true; stages.slice(from).forEach(([k]) => delete res[k]); draw();
        const cap = (t) => { const c = $("#cap"); if (c) c.textContent = t; };
        try {
          if (from <= 0) {
            const SL = subjList(), i = rnd(SL.length);
            cap("Memilih mapel…"); await sleep(60);
            await spinTo(setWheel(SL.map((s) => ({ ic: s.icon, n: s.name, col: s.color }))), SL.length, i, 2600);
            res.s = { ic: SL[i].icon, n: SL[i].name, id: SL[i].id }; mark();
          }
          if (from <= 1) {
            const CL = CONTENT.chapters.filter((c) => c.subject === res.s.id && chOk(c)), i = rnd(CL.length), col = subj(res.s.id).color;
            cap("Memilih bab…"); await sleep(350);
            await spinTo(setWheel(CL.map((c, j) => ({ ic: c.icon, n: c.title, short: c.title.split(/[ ,:&]/)[0], col: j % 2 ? col : "#1e1b2e" }))), CL.length, i, 2800);
            res.c = { ic: CL[i].icon, n: CL[i].title, d: U.KELAS_N[CL[i].kelas], c: CL[i] }; mark();
          }
          if (from <= 2) {
            const M = modesFor(res.c.c), i = rnd(M.length);
            cap("Memilih cara belajar…"); await sleep(350);
            await spinTo(setWheel(M.map((m) => ({ ic: m.ic, n: m.n, short: m.n.replace("Game khas ", "Khas ") }))), M.length, i, 2400);
            res.m = M[i]; mark();
          }
          if (res.m.tw) {
            const T = Object.entries(TWN), i = rnd(T.length);
            cap("Memilih aturan main…"); await sleep(350);
            await spinTo(setWheel(T.map(([, [ic, n]]) => ({ ic, n }))), T.length, i, 2000);
            res.t = { id: T[i][0], ic: T[i][1][0], n: T[i][1][1] };
          } else res.t = { ic: "✨", n: "Bebas", d: "aturan bawaan" };
        } catch (e) { if (location.hash === "#/acak") console.error(e); }
        busy = false;
        if (location.hash !== "#/acak" || !res.m) return;
        draw();
        if (window.navigator.vibrate) try { navigator.vibrate(60); } catch {}
        toast(`🎯 ${res.s.n} › ${res.c.n} › ${res.m.n}`);
      }
      draw();
    }
    route(/^\/acak$/, acak);

    /* ================= 🏃 MARATON ================= */
    const POOL_ALL = ["kilat", "siapa", "tambang", "lcc", "papan", "wilayah", "saudagar", "duel"];
    let MC = store.get("ipseru-mar") || { who: "bot", nb: 2, lv: "adaptif", nh: 2, s: CONTENT.subjects.map((s) => s.id), k: 0, r: 7, g: "khas", tw: "acak", n: "3", sec: "60" };
    const twOf = () => (MC.tw === "acak" ? pick(Object.keys(TWN)) : MC.tw);
    function gameFor(c, np, hasBot) {
      const okG = (g) => g && A.avail(g, c) && g.min <= np && g.max >= np && (!hasBot || g.bot);
      const k = Games.get(c.khas);
      if (MC.g === "khas") return okG(k) ? k.id : null;
      if (MC.g === "campur") { const L = [k, k, ...POOL_ALL.map((x) => Games.get(x))].filter(okG); return L.length ? pick(L).id : null; }
      return okG(Games.get(MC.g)) ? MC.g : null;
    }
    function makePlan(np, hasBot) {
      const SL = shuffle(CONTENT.subjects.filter((s) => MC.s.includes(s.id))), used = new Set(), plan = [];
      let guard = 0, si = 0, last = null;
      while (plan.length < MC.r && guard++ < 400) {
        if (si % SL.length === 0 && si) SL.splice(0, SL.length, ...shuffle(SL));
        let s = SL[si++ % SL.length]; if (SL.length > 1 && last === s.id) s = SL[si++ % SL.length];
        const CL = shuffle(CONTENT.chapters.filter((c) => c.subject === s.id && (!+MC.k || c.kelas === +MC.k) && !used.has(c.id)));
        for (const c of CL) { const gid = gameFor(c, np, hasBot); if (gid) { plan.push({ g: gid, c: c.id, tw: twOf() }); used.add(c.id); last = s.id; break; } }
      }
      return plan;
    }
    function optsFor(r) {
      const g = Games.get(r.g), o = {};
      (g.options(r.c) || []).forEach((x) => (o[x.id] = x.def));
      if (g.bab || g.math) Object.assign(o, { n: MC.n, sec: MC.sec, tw: r.tw, lv: "naik" });
      return o;
    }
    let plan = null;
    function maraton() {
      const online = !!(window.Net && Net.code), host = online && Net.isHost;
      if (MC.who === "online" && !online) MC.who = "bot";
      const np = MC.who === "solo" ? 1 : MC.who === "bot" ? 1 + MC.nb : MC.who === "lokal" ? MC.nh + MC.nb : (online ? Net.players.length : 1) + MC.nb, hasBot = MC.who === "bot" || MC.nb > 0;
      if (!plan || plan.np !== np || plan.key !== JSON.stringify([MC.s, MC.k, MC.r, MC.g, hasBot])) { plan = makePlan(np, hasBot); plan.np = np; plan.key = JSON.stringify([MC.s, MC.k, MC.r, MC.g, hasBot]); }
      const segB = (key, arr) => `<div class="seg wrap">${arr.map(([v, l]) => `<button data-${key}="${v}" class="${String(MC[key]) === String(v) ? "on" : ""}">${l}</button>`).join("")}</div>`;
      const step = (id, v) => `<div class="stepper"><button class="btn sm" data-st="${id}" data-d="-1">−</button><b>${v}</b><button class="btn sm" data-st="${id}" data-d="1">+</button></div>`;
      const GOPT = [["khas", "⭐ Game khas tiap bab"], ["campur", "🎲 Campuran"], ...POOL_ALL.map((x) => Games.get(x)).filter(Boolean).map((g) => [g.id, `${g.icon} ${g.name}`])];
      app.innerHTML = `<div class="crumb"><a href="#/">Beranda</a> › 🏃 Maraton</div>
      <section class="card mar-head"><div class="big-emoji">🏃</div><div><h1>Maraton Belajar</h1><p>Satu sesi, banyak ronde. <b>Setiap ronde berganti bab dan mapel</b> sampai semua mapel pilihanmu terlewati. Skor tiap ronde diubah menjadi <b>poin maraton</b> (juara ronde 10, kedua 7, ketiga 5, …), lalu juara maraton ditentukan di akhir.</p></div></section>
      <div class="mar-grid">
        <div class="card">
          <h3>1 · Siapa yang main?</h3>${segB("who", [["solo", "🙋 Solo"], ["bot", "🤖 Lawan Bot"], ["lokal", "📱 1 Perangkat"], ["online", "🌐 Online"]])}
          ${MC.who === "bot" ? `<div class="fld"><span>Jumlah bot</span>${step("nb", MC.nb)}</div>` : ""}
          ${MC.who === "lokal" ? `<div class="fld"><span>Pemain manusia</span>${step("nh", MC.nh)}</div><div class="names">${[...Array(MC.nh)].map((_, i) => `<input data-pn="${i}" maxlength="16" value="${esc((store.get("ipseru-names") || [])[i] || (i === 0 && Profile.d.name) || `Pemain ${i + 1}`)}">`).join("")}</div><div class="fld"><span>+ Bot (opsional)</span>${step("nb", MC.nb)}</div>` : ""}
          ${MC.who === "online" ? (online ? `<p>Room <b>${Net.code}</b> · ${Net.players.length} pemain: ${Net.players.map((p) => esc(p.name)).join(", ")}</p>${host ? `<div class="fld"><span>+ Bot (opsional)</span>${step("nb", MC.nb)}</div>` : `<p class="warn">Hanya host room yang bisa memulai maraton.</p>`}` : `<p class="muted">Buat atau gabung room dulu, lalu kembali ke halaman ini sebagai host.</p><a class="btn" href="#/online">🌐 Buka room online</a>`) : ""}
          ${(MC.who === "bot" || MC.nb > 0) && MC.who !== "solo" ? `<label class="fld"><span>Kesulitan bot</span>${A.botLvHTML(MC.lv)}</label>` : ""}
          <h3>2 · Mapel & kelas</h3><div class="tg-row">${CONTENT.subjects.map((s) => `<button class="tg ${MC.s.includes(s.id) ? "on" : ""}" data-sj="${s.id}" style="--sc:${s.color}">${s.icon} ${s.name}</button>`).join("")}</div>
          <div class="tg-row" style="margin-top:6px"><button class="btn sm ghost" id="all">✅ Semua mapel</button></div>
          <div class="fld"><span>Kelas</span>${segB("k", [[0, "Semua"], [10, "Kelas 10"], [11, "Kelas 11"], [12, "Kelas 12"]])}</div>
        </div>
        <div class="card">
          <h3>3 · Format</h3>
          <div class="fld"><span>Jumlah ronde</span>${segB("r", [[MC.s.length || 1, `${MC.s.length || 1} (1 per mapel)`], [7, "7"], [10, "10"], [14, "14"], [21, "21"]].filter((x, i, a) => a.findIndex((y) => y[0] === x[0]) === i))}</div>
          <label class="fld"><span>Game tiap ronde</span><select id="mg">${GOPT.map(([v, l]) => `<option value="${v}" ${MC.g === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
          <div class="fld"><span>Aturan main (game khas)</span>${segB("tw", [["acak", "🎲 Acak/ronde"], ...Object.entries(TWN).map(([k, [i, n]]) => [k, `${i} ${n}`])])}</div>
          <div class="fld"><span>Soal per pemain tiap ronde</span>${segB("n", [["3", "3"], ["5", "5"], ["8", "8"]])}</div>
          <div class="fld"><span>Waktu per soal</span>${segB("sec", [["30", "30 dtk"], ["60", "60 dtk"], ["120", "2 mnt"]])}</div>
        </div>
      </div>
      <div class="card"><div class="hm-bh"><h3>🗺️ Rute maraton (${plan.length} ronde)</h3><button class="btn sm ghost" id="rer">🔀 Acak ulang rute</button></div>
        ${plan.length ? `<ol class="mar-plan">${plan.map((r, i) => { const c = getCh(r.c), g = Games.get(r.g), s = subj(c.subject); return `<li style="--sc:${s.color}"><span class="mp-n">${i + 1}</span><span class="mp-s">${s.icon}</span><span class="mp-t"><b>${c.icon} ${esc(c.title)}</b><small>${g.icon} ${esc(g.name)}${g.bab || g.math ? ` · ${TWN[r.tw].join(" ")}` : ""} · ${U.KELAS_N[c.kelas]}</small></span></li>`; }).join("")}</ol>` : `<p class="warn">Tidak ada bab yang cocok. Tambah mapel, ubah kelas, atau pilih game lain.</p>`}
        ${plan.length && plan.length < MC.r ? `<p class="muted small">Hanya ${plan.length} bab yang cocok dengan pilihanmu.</p>` : ""}
        <button class="btn big" id="mstart" ${!plan.length || (MC.who === "online" && !host) ? "disabled" : ""}>🏁 Mulai Maraton</button></div>`;
      const save = () => store.set("ipseru-mar", MC);
      const rer = () => { plan = null; save(); maraton(); };
      const keepNames = () => { const nm = store.get("ipseru-names") || []; app.querySelectorAll("[data-pn]").forEach((i) => (nm[+i.dataset.pn] = i.value.trim())); store.set("ipseru-names", nm); };
      ["who", "k", "r", "tw", "n", "sec"].forEach((key) => app.querySelectorAll(`[data-${key}]`).forEach((b) => (b.onclick = () => { keepNames(); MC[key] = isNaN(+b.dataset[key]) || key === "n" || key === "sec" ? b.dataset[key] : +b.dataset[key]; if (key === "tw") plan.forEach((r) => (r.tw = twOf())); if (["n", "sec", "tw"].includes(key)) { save(); maraton(); } else rer(); })));
      app.querySelectorAll("[data-sj]").forEach((b) => (b.onclick = () => { keepNames(); const id = b.dataset.sj; MC.s = MC.s.includes(id) ? MC.s.filter((x) => x !== id) : [...MC.s, id]; rer(); }));
      app.querySelectorAll("[data-st]").forEach((b) => (b.onclick = () => { keepNames(); const k = b.dataset.st, d = +b.dataset.d; MC[k] = Math.max(k === "nh" ? 2 : MC.who === "bot" ? 1 : 0, Math.min(k === "nh" ? 8 : 7, MC[k] + d)); rer(); }));
      $("#all").onclick = () => { MC.s = CONTENT.subjects.map((s) => s.id); rer(); };
      $("#mg").onchange = (e) => { MC.g = e.target.value; rer(); };
      $("#rer").onclick = rer;
      const bl = $("#blv"); if (bl) bl.onchange = () => { MC.lv = bl.value; save(); };
      $("#mstart").onclick = () => {
        keepNames(); save();
        const nm = store.get("ipseru-names") || [];
        let players;
        if (MC.who === "online") players = Net.players.map((p, i) => ({ id: p.id, name: p.name, c: i, av: window.AV ? AV.norm(p.av) || undefined : undefined }));
        else if (MC.who === "lokal") players = [...Array(MC.nh)].map((_, i) => ({ id: "p" + i, name: nm[i] || (i === 0 && Profile.d.name) || `Pemain ${i + 1}`, c: i, av: i === 0 ? Profile.d.av : (store.get("ipseru-avs") || [])[i] }));
        else players = [{ id: "p0", name: Profile.d.name || "Kamu", c: 0, av: Profile.d.av }];
        const nb = MC.who === "solo" ? 0 : MC.nb;
        players = players.concat(A.makeBots(nb, MC.lv, players.length));
        const mar = { plan: plan.map((r) => ({ g: r.g, c: r.c, tw: r.tw })), i: 0, pts: {}, raw: {}, hist: [] };
        const r0 = mar.plan[0];
        Session.start(MC.who === "online" ? "online" : "local", r0.g, r0.c, players, { ...optsFor(r0), mar });
      };
    }
    route(/^\/maraton$/, maraton);

    /* bar akhir ronde maraton (dipanggil app.js saat game selesai) */
    const DONE = new Set();
    window.MARATON = {
      scoreOf, rankPts,
      endbar(bar, st) {
        const m = st.opts.mar, R = rankPts(st), last = m.i + 1 >= m.plan.length, ctl = Session.mode === "local" || (window.Net && Net.isHost);
        const cum = {}, raw = {};
        st.players.forEach((p) => { cum[p.id] = (m.pts[p.id] || 0) + R[p.id].p; raw[p.id] = (m.raw[p.id] || 0) + R[p.id].s; });
        const solo = st.players.length === 1, rows = [...st.players].sort((a, b) => (solo ? raw[b.id] - raw[a.id] : cum[b.id] - cum[a.id] || raw[b.id] - raw[a.id]));
        const hist = [...m.hist, { g: st.gid, c: st.chId, r: R }];
        const nx = !last && m.plan[m.i + 1], nc = nx && getCh(nx.c), ng = nx && Games.get(nx.g);
        const table = `<div class="mar-tbl"><table class="tbl"><tr><th>#</th><th>Pemain</th>${hist.map((h, i) => `<th title="${esc(getCh(h.c).title)}">${getCh(h.c).icon}<small>R${i + 1}</small></th>`).join("")}<th>${solo ? "Skor" : "Poin"}</th></tr>${rows.map((p, i) => `<tr><td>${["🥇", "🥈", "🥉"][i] || i + 1}</td><td>${U.av(p)} ${esc(p.name)}</td>${hist.map((h) => `<td>${solo ? h.r[p.id].s : `${h.r[p.id].p}<small>#${h.r[p.id].r}</small>`}</td>`).join("")}<td><b>${solo ? raw[p.id] : cum[p.id]}</b></td></tr>`).join("")}</table></div>`;
        if (last) {
          const w = rows[0];
          if (!DONE.has(st.uid)) { DONE.add(st.uid); const mp = Profile.d; mp.mar = (mp.mar || 0) + 1; Profile.addXP(25 + 5 * m.plan.length, "Maraton selesai"); }
          bar.innerHTML = `<div class="card mar-end"><div class="big-emoji">🏆</div><h2>${solo ? `Maraton selesai! Total skor ${raw[w.id]}` : `${esc(w.name)} juara maraton!`}</h2><p class="muted">${m.plan.length} ronde · ${new Set(hist.map((h) => getCh(h.c).subject)).size} mapel dilewati</p>${table}<div class="hero-cta center"><a class="btn big" href="#/maraton">🏃 Maraton baru</a><button class="btn big ghost" id="mback">🏠 Beranda</button></div></div>`;
          $("#mback").onclick = () => { Session.state = null; nav(Session.mode === "online" ? "#/online" : "#/"); };
          return;
        }
        bar.innerHTML = `<div class="card mar-mid"><h3>🏃 Ronde ${m.i + 1}/${m.plan.length} selesai</h3>${table}<div class="mar-next" style="--sc:${subj(nc.subject).color}"><small>Ronde berikutnya</small><b>${subj(nc.subject).icon} ${esc(subj(nc.subject).name)} › ${nc.icon} ${esc(nc.title)}</b><span>${ng.icon} ${esc(ng.name)}${ng.bab || ng.math ? ` · ${TWN[nx.tw].join(" ")}` : ""}</span></div>
          ${ctl ? `<button class="btn big" id="mnext">▶️ Lanjut ronde ${m.i + 2}</button><button class="btn ghost" id="mstop">Akhiri maraton</button>` : `<div class="wait">Menunggu host melanjutkan…</div>`}</div>`;
        const b = $("#mnext");
        if (b) b.onclick = () => {
          const m2 = { plan: m.plan, i: m.i + 1, pts: cum, raw, hist };
          Session.start(Session.mode, nx.g, nx.c, st.players, { ...optsFor(nx), mar: m2 });
        };
        const s = $("#mstop"); if (s) s.onclick = async () => { if (await U.ask("Akhiri maraton sekarang?", "Akhiri")) Session.exit(); };
      }
    };
  });
})();
