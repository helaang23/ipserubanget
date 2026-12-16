/* =========================================================
   IPSeru! — ASAH OTAK: mini game penguasaan istilah, logika,
   ingatan, dan ketelitian. Dipakai di:
   - latihan solo (#/otak/:bab)
   - game multipemain "Duel Otak"
   - quest di Arena Tantangan & Piramida Quest
   Setiap ronde multipemain memakai seed yang sama sehingga
   semua pemain mendapat soal identik (adil).
   ========================================================= */
(function () {
  const esc = U.esc;
  function seeded(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const shuf = (r, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const clean = (s) => String(s).toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Z0-9]/g, "");
  const cut = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1) + "…" : String(s));
  const termsOf = (ch) => (ch.terms || []).filter((t) => t[0] && t[1]);
  const STOP = new Set("yang dan atau dengan untuk dari dalam pada oleh adalah sebagai suatu sebuah tidak akan dapat lebih antara karena setiap secara tersebut bahwa yaitu seperti juga hanya kepada terhadap mereka masih sudah telah agar para atas bagi orang hingga sampai menjadi memiliki merupakan dalam tentang ketika serta maupun berupa sendiri banyak tanpa melalui sesuatu dimana kegiatan".split(" "));
  const cwords = (s) => (String(s).match(/[A-Za-zÀ-ÿ]+/g) || []).filter((w) => w.length >= 5 && !STOP.has(w.toLowerCase()));
  const sortCats = (ch) => { const S = ch.sort; if (!S) return []; return S.cats.map((c, i) => ({ c, items: S.items.filter((x) => x[1] === i).map((x) => x[0]) })); };

  const MG = (window.MG = { list: [], get(id) { return this.list.find((g) => g.id === id); }, reg(g) { this.list.push(g); }, for(ch) { return this.list.filter((g) => g.avail(ch)); } });
  MG.CATS = { istilah: "📚 Penguasaan Istilah", logika: "🧩 Logika & Penalaran", ingatan: "🧠 Ingatan", klerikal: "🔎 Ketelitian & Fokus" };

  /* ---------- Bingkai permainan (overlay) ---------- */
  MG.play = function (o) {
    const g = MG.get(o.gid), ch = U.ch(o.chId), r = seeded(o.seed);
    const ov = document.createElement("div"); ov.className = "mg-ov";
    ov.innerHTML = `<div class="mg-box"><div class="mg-top"><span class="mg-t">${g.icon} ${esc(g.name)}${o.who ? ` · ${esc(o.who)}` : ""}</span><span class="mg-tm">⏱️ <b>${o.dur}</b></span><span class="mg-sc">⭐ <b>0</b></span>${o.solo ? `<button class="btn sm ghost mg-x" title="Keluar">✕</button>` : ""}</div><div class="mg-msg"></div><div class="mg-body"></div></div>`;
    document.body.appendChild(ov); document.body.classList.add("mg-open");
    const $ = (s) => ov.querySelector(s), body = $(".mg-body");
    let score = 0, ends = Date.now() + o.dur * 1000, done = false, cleanup = null;
    const flash = (txt, good) => { const m = $(".mg-msg"); m.textContent = txt; m.className = "mg-msg show " + (good ? "good" : "bad"); clearTimeout(m._t); m._t = setTimeout(() => (m.className = "mg-msg"), 1100); };
    const close = () => { ov.remove(); if (!document.querySelector(".mg-ov")) document.body.classList.remove("mg-open"); };
    const api = {
      body, ch, r,
      add(n, msg) { score = Math.max(0, score + n); $(".mg-sc b").textContent = score; if (msg !== null) flash(msg || (n >= 0 ? `+${n}` : `${n}`), n >= 0); },
      bonus(s) { ends += s * 1000; },
      end() { finish(); },
      alive() { return !done; },
      left() { return Math.max(0, (ends - Date.now()) / 1000); }
    };
    const tick = setInterval(() => { const l = Math.ceil((ends - Date.now()) / 1000); $(".mg-tm b").textContent = Math.max(0, l); $(".mg-tm").classList.toggle("urgent", l <= 5); if (l <= 0) finish(); }, 200);
    function finish() {
      if (done) return; done = true; clearInterval(tick);
      if (cleanup) try { cleanup(); } catch (e) {}
      body.onclick = null; body.style.display = "none";
      const endBox = document.createElement("div"); endBox.className = "mg-body"; body.after(endBox);
      endBox.innerHTML = `<div class="mg-end"><div class="big-emoji">🏁</div><h2>Skor: ${score}</h2>${g.tip ? `<p class="muted">💡 ${esc(g.tip)}</p>` : ""}<div class="mg-end-btns"></div></div>`;
      const btns = endBox.querySelector(".mg-end-btns");
      const res = o.onDone ? o.onDone(score) : null;
      if (o.solo) {
        if (res && res.best) btns.insertAdjacentHTML("beforebegin", `<p><b>${res.newBest ? "🏆 Rekor baru!" : `Rekor terbaikmu: ${res.best}`}</b></p>`);
        const again = document.createElement("button"); again.className = "btn big"; again.textContent = "🔁 Main lagi";
        again.onclick = () => { close(); MG.play({ ...o, seed: Math.floor(Math.random() * 1e9) }); };
        btns.appendChild(again);
      } else btns.insertAdjacentHTML("beforebegin", `<p class="good"><b>✔️ Skor terkirim.</b></p>`);
      const cl = document.createElement("button"); cl.className = "btn big ghost"; cl.textContent = "Tutup"; cl.onclick = close; btns.appendChild(cl);
    }
    if (o.solo) $(".mg-x").onclick = () => { done = true; clearInterval(tick); if (cleanup) try { cleanup(); } catch (e) {} close(); };
    cleanup = g.run(api) || null;
  };
  const opt = (txt, attr, cls = "") => `<button class="mg-opt ${cls}" ${attr}>${esc(txt)}</button>`;

  /* =========================================================
     📚 PENGUASAAN ISTILAH
     ========================================================= */
  MG.reg({
    id: "cocok", cat: "istilah", name: "Pencocokan Kilat", icon: "🔗", dur: 60,
    desc: "Pasangkan istilah dengan definisinya secepat mungkin. Pasangan baru terus muncul; combo menambah poin.",
    tip: "Ulangi sampai kamu bisa memasangkan tanpa ragu: itu tanda istilahnya sudah melekat.",
    avail: (ch) => termsOf(ch).length >= 5,
    run(A) {
      const pool = shuf(A.r, termsOf(A.ch)), N = Math.min(4, pool.length);
      let qi = 0, sel = null, combo = 0;
      const nextT = (cur) => { for (let k = 0; k < pool.length; k++) { const t = pool[qi++ % pool.length]; if (!cur.includes(t)) return t; } return pool[0]; };
      const cur = []; for (let i = 0; i < N; i++) cur.push(nextT(cur));
      let ro = shuf(A.r, cur.map((_, i) => i));
      const draw = () => {
        A.body.innerHTML = `<p class="mg-ins">Ketuk istilah, lalu ketuk definisinya.${combo > 1 ? ` 🔥 Combo ${combo}` : ""}</p><div class="cocok"><div>${cur.map((t, i) => `<button class="mg-tile term ${sel === i ? "sel" : ""}" data-l="${i}">${esc(t[0])}</button>`).join("")}</div><div>${ro.map((i) => `<button class="mg-tile def" data-r="${i}">${esc(cut(cur[i][1], 110))}</button>`).join("")}</div></div>`;
      };
      A.body.onclick = (e) => {
        const l = e.target.closest("[data-l]"), rr = e.target.closest("[data-r]");
        if (l) { sel = +l.dataset.l; draw(); return; }
        if (rr && sel !== null) {
          if (+rr.dataset.r === sel) { combo++; A.add(4 + Math.min(combo, 6)); cur[sel] = nextT(cur); ro = shuf(A.r, cur.map((_, i) => i)); }
          else { combo = 0; A.add(-2, "Belum tepat"); }
          sel = null; draw();
        }
      };
      draw();
    }
  });

  MG.reg({
    id: "menara", cat: "istilah", name: "Menara Istilah", icon: "🏗️", dur: 90,
    desc: "Jawab definisi dengan istilah yang tepat untuk mendapat balok, lalu jatuhkan balok setepat mungkin. Hanya bagian yang bertumpuk yang bertahan!",
    tip: "Jawaban salah membuat balok mengecil. Ketelitian pengetahuan = menara yang kokoh.",
    avail: (ch) => termsOf(ch).length >= 4,
    run(A) {
      const T = termsOf(A.ch), pool = shuf(A.r, T);
      let qi = 0, w = 60, blocks = [{ l: 20, w: 60 }], mode = "q", x = 0, dir = 1, raf = null, last = performance.now(), q = null;
      const newQ = () => { const t = pool[qi++ % pool.length]; const others = shuf(A.r, T.filter((x) => x !== t)).slice(0, 3); q = { t, o: shuf(A.r, [t, ...others]) }; };
      const towerHTML = (moving) => { const show = blocks.slice(-8), off = blocks.length - show.length; return `<div class="tower" data-drop="1">${show.map((b, i) => `<i class="blk ${i === 0 && off === 0 ? "base" : ""}" style="left:${b.l}%;width:${b.w}%;bottom:${i * 26}px;background:hsl(${(i + off) * 37},70%,55%)"></i>`).join("")}${moving ? `<i class="blk mov" style="left:${x}%;width:${w}%;bottom:${show.length * 26}px"></i>` : ""}<span class="lvl">Tinggi: ${blocks.length - 1}</span></div>`; };
      const draw = () => {
        if (mode === "q") A.body.innerHTML = towerHTML(false) + `<div class="mg-q">${esc(q.t[1])}</div><div class="mg-opts">${q.o.map((t, i) => opt(t[0], `data-o="${i}"`)).join("")}</div>`;
        else A.body.innerHTML = towerHTML(true) + `<div class="center"><button class="btn big" data-drop="1">⬇️ Jatuhkan!</button></div>`;
      };
      const loop = (now) => {
        const dt = (now - last) / 1000; last = now;
        const sp = 35 + (blocks.length - 1) * 7;
        x += dir * sp * dt; if (x <= 0) { x = 0; dir = 1; } if (x >= 100 - w) { x = 100 - w; dir = -1; }
        const m = A.body.querySelector(".blk.mov"); if (m) m.style.left = x + "%";
        if (mode === "move" && A.alive()) raf = requestAnimationFrame(loop);
      };
      A.body.onclick = (e) => {
        const o = e.target.closest("[data-o]");
        if (o && mode === "q") {
          if (q.o[+o.dataset.o] === q.t) { mode = "move"; x = 0; dir = 1; draw(); last = performance.now(); raf = requestAnimationFrame(loop); A.add(0, "Benar! Jatuhkan baloknya"); }
          else { w = Math.max(6, w * 0.8); A.add(-2, `Salah: "${q.t[0]}". Balok mengecil!`); newQ(); draw(); }
          return;
        }
        if (e.target.closest("[data-drop]") && mode === "move") {
          cancelAnimationFrame(raf);
          const p = blocks[blocks.length - 1], lo = Math.max(x, p.l), hi = Math.min(x + w, p.l + p.w), ow = hi - lo;
          if (ow <= 0.5) { A.add(0, "💥 Menara runtuh!"); mode = "end"; setTimeout(() => A.end(), 900); return; }
          if (Math.abs(x - p.l) < 2.2) { blocks.push({ l: p.l, w: p.w }); A.add(15, "✨ Sempurna! +15"); }
          else { blocks.push({ l: lo, w: ow }); w = ow; A.add(10); }
          mode = "q"; newQ(); draw();
        }
      };
      newQ(); draw();
      return () => cancelAnimationFrame(raf);
    }
  });

  MG.reg({
    id: "rangkai", cat: "istilah", name: "Rangkai Huruf", icon: "🔤", dur: 75,
    desc: "Baca definisinya, lalu eja istilahnya dari ubin huruf. Jawaban benar menambah waktu. Petunjuk boleh dipakai, tetapi poinnya berkurang.",
    tip: "Mengeja melatih ingatan bentuk istilah, bukan sekadar mengenali.",
    avail: (ch) => termsOf(ch).filter((t) => { const c = clean(t[0]); return c.length >= 3 && c.length <= 12; }).length >= 4,
    run(A) {
      const pool = shuf(A.r, termsOf(A.ch).filter((t) => { const c = clean(t[0]); return c.length >= 3 && c.length <= 12; }));
      let qi = 0, it = null;
      const newIt = () => {
        const t = pool[qi++ % pool.length], tg = clean(t[0]);
        const dec = [...Array(Math.min(4, 14 - tg.length > 0 ? 3 : 2))].map(() => String.fromCharCode(65 + int(A.r, 0, 25)));
        it = { t, tg, tiles: shuf(A.r, [...tg, ...dec].map((c, i) => ({ c, i }))), typed: [], hints: 0 };
      };
      const draw = (bad) => {
        const s = it.typed.map((i) => it.tiles.find((x) => x.i === i).c);
        A.body.innerHTML = `<div class="mg-q">${esc(it.t[1])}</div><p class="mg-ins">${it.tg.length} huruf${/\s/.test(it.t[0].trim()) ? " (tanpa spasi)" : ""}</p>
        <div class="slots ${bad ? "shake" : ""}">${[...it.tg].map((_, k) => `<span class="${s[k] ? "f" : ""}">${s[k] || ""}</span>`).join("")}</div>
        <div class="tiles">${it.tiles.map((x) => `<button class="tile" data-t="${x.i}" ${it.typed.includes(x.i) ? "disabled" : ""}>${x.c}</button>`).join("")}</div>
        <div class="center"><button class="btn sm ghost" data-k="del">⌫ Hapus</button> <button class="btn sm ghost" data-k="hint">💡 Petunjuk (−3)</button> <button class="btn sm ghost" data-k="skip">⏭️ Lewati</button></div>`;
      };
      const check = () => {
        const s = it.typed.map((i) => it.tiles.find((x) => x.i === i).c).join("");
        if (s.length < it.tg.length) return draw();
        if (s === it.tg) { A.add(Math.max(2, it.tg.length * 2 - it.hints * 3), `✅ ${it.t[0]}`); A.bonus(4); newIt(); draw(); }
        else { it.typed = []; A.add(-1, "Belum tepat, coba lagi"); draw(true); }
      };
      A.body.onclick = (e) => {
        const t = e.target.closest("[data-t]"), k = e.target.closest("[data-k]");
        if (t) { it.typed.push(+t.dataset.t); return check(); }
        if (!k) return;
        if (k.dataset.k === "del") { it.typed.pop(); draw(); }
        if (k.dataset.k === "hint") {
          const s = it.typed.map((i) => it.tiles.find((x) => x.i === i).c).join("");
          let n = 0; while (n < s.length && s[n] === it.tg[n]) n++;
          it.typed = it.typed.slice(0, n);
          const need = it.tg[n], tl = it.tiles.find((x) => x.c === need && !it.typed.includes(x.i));
          if (tl) { it.typed.push(tl.i); it.hints++; A.add(-3, null); } check();
        }
        if (k.dataset.k === "skip") { A.add(-2, `Jawaban: ${it.t[0]}`); newIt(); draw(); }
      };
      newIt(); draw();
    }
  });

  MG.reg({
    id: "rumpang", cat: "istilah", name: "Lengkapi Definisi", icon: "🧩", dur: 60,
    desc: "Definisi istilah dibuat rumpang. Pilih kata yang tepat dari bank kata. Jawaban benar beruntun melipatgandakan poin hingga 5×.",
    tip: "Kata kunci definisi adalah 'jangkar' pemahaman konsep.",
    avail: (ch) => termsOf(ch).filter((t) => cwords(t[1]).length >= 1).length >= 4,
    run(A) {
      const T = termsOf(A.ch), pool = shuf(A.r, T.filter((t) => cwords(t[1]).length >= 1));
      let qi = 0, it = null, mult = 1;
      const newIt = () => {
        const t = pool[qi++ % pool.length], cw = [...new Set(cwords(t[1]))];
        const blanks = shuf(A.r, cw).slice(0, Math.min(2, cw.length));
        const other = [...new Set(T.filter((x) => x !== t).flatMap((x) => cwords(x[1])))].filter((w) => !cw.some((c) => c.toLowerCase() === w.toLowerCase()));
        const bank = shuf(A.r, [...blanks, ...shuf(A.r, other).slice(0, 6 - blanks.length)]);
        const order = blanks.map((b) => t[1].indexOf(b)).map((p, i) => [p, blanks[i]]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
        it = { t, blanks: order, bank, filled: 0, wrong: [] };
      };
      const draw = () => {
        let txt = esc(it.t[1]);
        it.blanks.forEach((b, k) => { txt = txt.replace(esc(b), k < it.filled ? `<b class="ok">${esc(b)}</b>` : `<span class="gap">${k === it.filled ? "❓" : "____"}</span>`); });
        A.body.innerHTML = `<div class="mg-term">${esc(it.t[0])}</div><div class="mg-q left">${txt}</div><p class="mg-ins">Pengali: <b>${mult}×</b></p><div class="bank">${it.bank.map((w, i) => `<button class="mg-opt ${it.wrong.includes(i) ? "x" : ""}" data-b="${i}" ${it.wrong.includes(i) || (it.blanks.slice(0, it.filled).includes(w) && it.blanks[it.filled] !== w) ? "disabled" : ""}>${esc(w)}</button>`).join("")}</div>`;
      };
      A.body.onclick = (e) => {
        const b = e.target.closest("[data-b]"); if (!b) return;
        if (it.filled >= it.blanks.length) return;
        const i = +b.dataset.b, w = it.bank[i];
        if (w.toLowerCase() === it.blanks[it.filled].toLowerCase()) {
          A.add(3 * mult); mult = Math.min(5, mult + 1); it.filled++;
          if (it.filled >= it.blanks.length) { draw(); setTimeout(() => { if (A.alive()) { newIt(); draw(); } }, 650); return; }
        } else { it.wrong.push(i); mult = 1; A.add(-1, "Bukan itu"); }
        draw();
      };
      newIt(); draw();
    }
  });

  MG.reg({
    id: "detektif", cat: "istilah", name: "Detektif Istilah", icon: "🕵️", dur: 90,
    desc: "Komputer merahasiakan satu istilah dari daftar. Ajukan pertanyaan ya/tidak, coret yang tidak mungkin, lalu tebak. Makin sedikit pertanyaan, makin besar poin!",
    tip: "Pertanyaan terbaik membelah kemungkinan menjadi dua (prinsip pencarian biner).",
    avail: (ch) => termsOf(ch).length >= 8,
    run(A) {
      const T = termsOf(A.ch);
      let P = null;
      const L = (t) => clean(t[0]).length;
      const newP = () => {
        const list = shuf(A.r, T).slice(0, 8), sec = pick(A.r, list);
        P = { list, sec, asked: [], crossed: [], guess: false, qs: [] }; P.qs = genQs();
      };
      const genQs = () => {
        const { list, sec } = P, out = [];
        const firsts = list.map((t) => clean(t[0])[0]).sort(), m = firsts[Math.floor(firsts.length / 2) - 1];
        if (m) out.push([`Apakah istilahnya diawali huruf A–${m}?`, clean(sec[0])[0] <= m]);
        const lens = list.map(L).sort((a, b) => a - b), md = lens[Math.floor(lens.length / 2)];
        out.push([`Apakah istilahnya lebih dari ${md} huruf?`, L(sec) > md]);
        const multi = list.filter((t) => /\s/.test(t[0].trim())).length;
        if (multi > 0 && multi < list.length) out.push(["Apakah istilahnya lebih dari satu kata?", /\s/.test(sec[0].trim())]);
        "AEIOURNSTKLMBDGP".split("").forEach((c) => { const n = list.filter((t) => clean(t[0]).includes(c)).length; if (n >= 2 && n <= 6) out.push([`Apakah istilahnya mengandung huruf "${c}"?`, clean(sec[0]).includes(c)]); });
        list.forEach((t) => cwords(t[1]).slice(0, 3).forEach((w) => { const n = list.filter((x) => x[1].toLowerCase().includes(w.toLowerCase())).length; if (n >= 1 && n <= 5) out.push([`Apakah definisinya memuat kata "${w.toLowerCase()}"?`, sec[1].toLowerCase().includes(w.toLowerCase())]); }));
        const seen = new Set(P.asked.map((a) => a[0]));
        return shuf(A.r, out.filter((q) => !seen.has(q[0]))).filter((q, i, a) => a.findIndex((x) => x[0] === q[0]) === i).slice(0, 3);
      };
      const draw = () => {
        A.body.innerHTML = `<p class="mg-ins">Pertanyaan diajukan: <b>${P.asked.length}</b> · poin jika benar sekarang: <b>${Math.max(2, 12 - 2 * P.asked.length)}</b></p>
        <div class="det-log">${P.asked.map((a) => `<div>❔ ${esc(a[0])} <b class="${a[1] ? "good" : "badx"}">${a[1] ? "YA" : "TIDAK"}</b></div>`).join("") || `<span class="muted">Pilih pertanyaan di bawah…</span>`}</div>
        <div class="mg-opts">${P.qs.map((q, i) => opt(q[0], `data-q="${i}"`, "sm")).join("")}</div>
        <div class="center"><button class="btn ${P.guess ? "" : "ghost"}" data-g="1">${P.guess ? "🎯 Mode TEBAK aktif: ketuk istilah" : "🎯 Aktifkan mode tebak"}</button></div>
        <p class="mg-ins">${P.guess ? "Ketuk istilah yang kamu yakini." : "Ketuk istilah untuk mencoretnya."}</p>
        <div class="det-grid">${P.list.map((t, i) => `<button class="det ${P.crossed.includes(i) ? "x" : ""} ${P.guess ? "g" : ""}" data-i="${i}">${esc(t[0])}</button>`).join("")}</div>`;
      };
      A.body.onclick = (e) => {
        const q = e.target.closest("[data-q]"), g = e.target.closest("[data-g]"), t = e.target.closest("[data-i]");
        if (q) { P.asked.push(P.qs[+q.dataset.q]); P.qs = genQs(); draw(); }
        else if (g) { P.guess = !P.guess; draw(); }
        else if (t) {
          const i = +t.dataset.i;
          if (!P.guess) { P.crossed = P.crossed.includes(i) ? P.crossed.filter((x) => x !== i) : [...P.crossed, i]; draw(); return; }
          if (P.list[i] === P.sec) { A.add(Math.max(2, 12 - 2 * P.asked.length), `🎯 Tepat! ${P.sec[0]}`); newP(); draw(); }
          else { A.add(-3, "Bukan itu!"); P.crossed.push(i); P.guess = false; draw(); }
        }
      };
      newP(); draw();
    }
  });

  MG.reg({
    id: "kilat", cat: "istilah", name: "Benar–Salah Kilat", icon: "⚡", dur: 45,
    desc: "Istilah dan definisi muncul berpasangan. Cocok atau tidak? Jawab secepat kilat, pertahankan streak!",
    tip: "Pengecoh dibuat dari definisi istilah lain di bab yang sama: kenali bedanya.",
    avail: (ch) => termsOf(ch).length >= 4,
    run(A) {
      const T = termsOf(A.ch); let it = null, streak = 0;
      const newIt = () => { const t = pick(A.r, T), ok = A.r() < 0.5, o = pick(A.r, T.filter((x) => x !== t)); it = { t, ok, d: ok ? t[1] : o[1] }; };
      const draw = () => { A.body.innerHTML = `<div class="mg-term big">${esc(it.t[0])}</div><div class="mg-q">${esc(it.d)}</div><div class="tf"><button class="btn big good" data-v="1">✅ Cocok</button><button class="btn big bad" data-v="0">❌ Tidak</button></div><p class="mg-ins">🔥 Streak ${streak}</p>`; };
      A.body.onclick = (e) => {
        const b = e.target.closest("[data-v]"); if (!b) return;
        if ((b.dataset.v === "1") === it.ok) { streak++; A.add(2 + Math.floor(streak / 3)); }
        else { streak = 0; A.add(-2, it.ok ? "Itu cocok!" : `Salah. ${cut(it.t[0] + ": " + it.t[1], 90)}`); }
        newIt(); draw();
      };
      newIt(); draw();
    }
  });

  /* =========================================================
     🧩 LOGIKA & PENALARAN
     ========================================================= */
  MG.reg({
    id: "analogi", cat: "logika", name: "Analogi Konsep", icon: "🔁", dur: 60,
    desc: "Tes analogi verbal ala psikotes: A berhubungan dengan B, maka C berhubungan dengan …? Semua dibuat dari konsep bab.",
    tip: "Cari dulu jenis hubungannya (contoh–kategori), lalu terapkan ke pasangan kedua.",
    avail: (ch) => sortCats(ch).filter((c) => c.items.length >= 2).length >= 2,
    run(A) {
      const C = sortCats(A.ch).filter((c) => c.items.length >= 2); let it = null, wait = false;
      const newIt = () => {
        const [a, b] = shuf(A.r, C).slice(0, 2), a1 = pick(A.r, a.items), b1 = pick(A.r, b.items);
        if (A.r() < 0.5) it = { q: `<b>${esc(a1)}</b> : ${esc(a.c)}  =  <b>${esc(b1)}</b> : ?`, o: shuf(A.r, sortCats(A.ch).map((c) => c.c)).slice(0, 4), a: b.c, e: `${b1} termasuk "${b.c}".` };
        else { const pool = sortCats(A.ch).filter((c) => c !== b).flatMap((c) => c.items).filter((x) => x !== a1); it = { q: `${esc(a.c)} : <b>${esc(a1)}</b>  =  ${esc(b.c)} : ?`, o: shuf(A.r, [b1, ...shuf(A.r, pool).slice(0, 3)]), a: b1, e: `${b1} adalah contoh "${b.c}".` }; }
        if (!it.o.includes(it.a)) it.o[0] = it.a, (it.o = shuf(A.r, it.o));
      };
      const draw = (fb) => { A.body.innerHTML = `<div class="mg-q analog">${it.q}</div><div class="mg-opts">${it.o.map((x, i) => opt(x, `data-o="${i}"`, fb ? (x === it.a ? "ok" : "") : "")).join("")}</div>${fb ? `<p class="mg-ins">${esc(it.e)}</p>` : ""}`; };
      A.body.onclick = (e) => {
        const b = e.target.closest("[data-o]"); if (!b || wait) return;
        const ok = it.o[+b.dataset.o] === it.a; A.add(ok ? 5 : -2, ok ? "+5" : "Belum tepat");
        wait = true; draw(true); setTimeout(() => { wait = false; if (A.alive()) { newIt(); draw(); } }, ok ? 500 : 1300);
      };
      newIt(); draw();
    }
  });

  MG.reg({
    id: "ganjil", cat: "logika", name: "Mana yang Beda?", icon: "🦄", dur: 60,
    desc: "Empat konsep, satu tidak sekelompok. Temukan yang beda dan pahami alasannya (klasifikasi).",
    tip: "Klasifikasi = kemampuan mengelompokkan berdasarkan ciri. Inti dari berpikir konseptual.",
    avail: (ch) => { const c = sortCats(ch); return c.some((x) => x.items.length >= 3) && c.filter((x) => x.items.length).length >= 2; },
    run(A) {
      const C = sortCats(A.ch); let it = null, wait = false;
      const newIt = () => {
        const a = pick(A.r, C.filter((c) => c.items.length >= 3)), b = pick(A.r, C.filter((c) => c !== a && c.items.length));
        const odd = pick(A.r, b.items); it = { o: shuf(A.r, [...shuf(A.r, a.items).slice(0, 3), odd]), a: odd, e: `"${odd}" termasuk ${b.c}; yang lain termasuk ${a.c}.` };
      };
      const draw = (fb) => { A.body.innerHTML = `<p class="mg-ins">Mana yang <b>tidak sekelompok</b>?</p><div class="mg-opts g2">${it.o.map((x, i) => opt(x, `data-o="${i}"`, fb ? (x === it.a ? "ok" : "") : "")).join("")}</div>${fb ? `<p class="mg-ins">${esc(it.e)}</p>` : ""}`; };
      A.body.onclick = (e) => {
        const b = e.target.closest("[data-o]"); if (!b || wait) return;
        const ok = it.o[+b.dataset.o] === it.a; A.add(ok ? 5 : -2, ok ? "+5" : "Bukan itu");
        wait = true; draw(true); setTimeout(() => { wait = false; if (A.alive()) { newIt(); draw(); } }, ok ? 700 : 1600);
      };
      newIt(); draw();
    }
  });

  MG.reg({
    id: "deret", cat: "logika", name: "Deret Angka", icon: "🔢", dur: 60,
    desc: "Tes penalaran numerik ala TPA/psikotes: temukan pola, tentukan angka berikutnya.",
    tip: "Cek selisih antarangka; jika tidak tetap, cek selisih dari selisihnya, rasio, atau dua deret yang berselang-seling.",
    avail: () => true,
    run(A) {
      const r = A.r; let it = null, wait = false;
      const gens = [
        () => { const a = int(r, 1, 30), d = int(r, 2, 12); return [[0, 1, 2, 3, 4, 5].map((i) => a + i * d), `Ditambah ${d} terus.`]; },
        () => { const a = int(r, 1, 4), q = int(r, 2, 3); return [[0, 1, 2, 3, 4, 5].map((i) => a * q ** i), `Dikali ${q} terus.`]; },
        () => { const a = int(r, 1, 10), d = int(r, 1, 4); const s = [a]; for (let i = 0; i < 5; i++) s.push(s[i] + d + i); return [s, `Selisihnya naik 1: +${d}, +${d + 1}, +${d + 2}, …`]; },
        () => { const a = int(r, 1, 9), b = int(r, 20, 40), d1 = int(r, 2, 5), d2 = int(r, 2, 5); const s = []; for (let i = 0; i < 6; i++) s.push(i % 2 ? b - Math.floor(i / 2) * d2 : a + (i / 2) * d1); return [s, `Dua deret berselang-seling: +${d1} dan −${d2}.`]; },
        () => { const n = int(r, 1, 6); return [[0, 1, 2, 3, 4, 5].map((i) => (n + i) ** 2), "Bilangan kuadrat berurutan."]; },
        () => { const s = [int(r, 1, 4), int(r, 2, 6)]; for (let i = 2; i < 6; i++) s.push(s[i - 1] + s[i - 2]); return [s, "Setiap angka = jumlah dua angka sebelumnya."]; },
        () => { const a = int(r, 1, 5); const s = [a]; for (let i = 0; i < 5; i++) s.push(s[i] * 2 + 1); return [s, "Dikali 2 lalu ditambah 1."]; },
        () => { const a = int(r, 60, 120), d = int(r, 3, 9); return [[0, 1, 2, 3, 4, 5].map((i) => a - i * d), `Dikurangi ${d} terus.`]; }
      ];
      const newIt = () => { const [s, e] = pick(r, gens)(); const ans = s[5], d = Math.max(1, Math.abs(s[5] - s[4])); const o = new Set([ans]); [ans + 1, ans - 1, ans + d, ans - d, ans + 2, ans * 2].forEach((x) => { if (o.size < 4 && x !== ans && x >= 0) o.add(x); }); it = { s: s.slice(0, 5), ans, o: shuf(r, [...o]), e }; };
      const draw = (fb) => { A.body.innerHTML = `<div class="deret">${it.s.map((x) => `<span>${x}</span>`).join("")}<span class="q">?</span></div><div class="mg-opts g2">${it.o.map((x, i) => opt(String(x), `data-o="${i}"`, fb ? (x === it.ans ? "ok" : "") : "")).join("")}</div>${fb ? `<p class="mg-ins">${esc(it.e)}</p>` : ""}`; };
      A.body.onclick = (e) => {
        const b = e.target.closest("[data-o]"); if (!b || wait) return;
        const ok = it.o[+b.dataset.o] === it.ans; A.add(ok ? 5 : -2, ok ? "+5" : "Belum tepat");
        wait = true; draw(true); setTimeout(() => { wait = false; if (A.alive()) { newIt(); draw(); } }, ok ? 500 : 1500);
      };
      newIt(); draw();
    }
  });

  MG.reg({
    id: "urut", cat: "logika", name: "Urutkan Kronologi", icon: "🕰️", dur: 60,
    desc: "Empat peristiwa diacak. Ketuk dari yang PALING AWAL hingga paling akhir.",
    tip: "Kronologi membantu memahami sebab-akibat dalam sejarah.",
    avail: (ch) => (ch.timeline || []).length >= 5,
    run(A) {
      const TL = A.ch.timeline; let it = null, wait = false;
      const newIt = () => { const ev = shuf(A.r, TL).slice(0, 4); it = { ev, seq: [], ans: [...ev].sort((a, b) => a.y - b.y) }; };
      const draw = (fb) => {
        A.body.innerHTML = `<p class="mg-ins">Ketuk sesuai urutan waktu (paling awal dulu).</p><div class="mg-opts">${it.ev.map((e, i) => { const k = it.seq.indexOf(i); return `<button class="mg-opt ${k >= 0 ? "sel" : ""} ${fb ? (it.ans.indexOf(e) === k ? "ok" : "x") : ""}" data-o="${i}" ${k >= 0 ? "disabled" : ""}>${k >= 0 ? `<b>${k + 1}.</b> ` : ""}${esc(e.t)}${fb ? ` <small>(${esc(e.l)})</small>` : ""}</button>`; }).join("")}</div>${fb ? `<p class="mg-ins">Urutan benar: ${it.ans.map((e) => esc(e.l)).join(" → ")}</p>` : ""}`;
      };
      A.body.onclick = (e) => {
        const b = e.target.closest("[data-o]"); if (!b || wait) return;
        it.seq.push(+b.dataset.o);
        if (it.seq.length < 4) return draw();
        const right = it.seq.filter((k, pos) => it.ans[pos] === it.ev[k]).length;
        A.add(right * 2 + (right === 4 ? 4 : 0), right === 4 ? "🎯 Sempurna! +12" : `${right}/4 posisi tepat`);
        wait = true; draw(true); setTimeout(() => { wait = false; if (A.alive()) { newIt(); draw(); } }, right === 4 ? 900 : 2200);
      };
      newIt(); draw();
    }
  });

  /* =========================================================
     🧠 INGATAN
     ========================================================= */
  MG.reg({
    id: "ingat", cat: "ingatan", name: "Ingat Urutan", icon: "🎶", dur: 90,
    desc: "Ubin istilah menyala satu per satu. Ulangi urutannya! Urutan makin panjang setiap berhasil. 3 nyawa.",
    tip: "Teknik chunking: kelompokkan urutan panjang menjadi 2–3 potongan.",
    avail: (ch) => termsOf(ch).length >= 9,
    run(A) {
      const items = shuf(A.r, termsOf(A.ch)).slice(0, 9).map((t) => t[0]); let seq = [], inp = [], len = 3, lives = 3, showing = false, tm = [];
      const draw = (hi) => { A.body.innerHTML = `<p class="mg-ins">${showing ? "👀 Perhatikan…" : "Ulangi urutannya!"} · panjang ${len} · ${"❤️".repeat(lives)}</p><div class="simon">${items.map((t, i) => `<button class="sim ${hi === i ? "on" : ""}" data-i="${i}" ${showing ? "disabled" : ""}>${esc(cut(t, 22))}</button>`).join("")}</div>`; };
      const round = () => {
        if (!A.alive()) return;
        seq = [...Array(len)].map(() => int(A.r, 0, 8)); inp = []; showing = true; draw();
        seq.forEach((k, j) => { tm.push(setTimeout(() => draw(k), 400 + j * 750)); tm.push(setTimeout(() => draw(), 400 + j * 750 + 520)); });
        tm.push(setTimeout(() => { showing = false; draw(); }, 400 + seq.length * 750));
      };
      A.body.onclick = (e) => {
        const b = e.target.closest("[data-i]"); if (!b || showing) return;
        if (inp.length >= seq.length) return;
        const k = +b.dataset.i; inp.push(k);
        if (seq[inp.length - 1] !== k) { inp = seq.slice(); lives--; A.add(0, `Salah urutan! Sisa ❤️ ${lives}`); if (lives <= 0) return A.end(); return setTimeout(round, 600); }
        if (inp.length === seq.length) { A.add(len * 2); len++; setTimeout(round, 500); }
      };
      round();
      return () => tm.forEach(clearTimeout);
    }
  });

  MG.reg({
    id: "posisi", cat: "ingatan", name: "Ingat Posisi", icon: "🗂️", dur: 90,
    desc: "Istilah ditampilkan di papan beberapa detik lalu ditutup. Di mana letak istilah yang ditanyakan?",
    tip: "Hubungkan istilah dengan posisi dan cerita: teknik 'istana ingatan'.",
    avail: (ch) => termsOf(ch).length >= 6,
    run(A) {
      const T = termsOf(A.ch); let rnd = 0, cells = [], asks = [], phase = "show", tm = [], rev = null;
      const newR = () => {
        rnd++; const n = Math.min(9, 3 + rnd); cells = Array(9).fill(null);
        const pos = shuf(A.r, [0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, n), ts = shuf(A.r, T).slice(0, n);
        pos.forEach((p, i) => (cells[p] = ts[i][0])); asks = shuf(A.r, pos).slice(0, Math.min(3, n)); phase = "show"; rev = null; draw();
        tm.push(setTimeout(() => { phase = "ask"; draw(); }, 2500 + n * 500));
      };
      const draw = () => {
        const q = asks[0];
        A.body.innerHTML = `<p class="mg-ins">${phase === "show" ? `👀 Hafalkan posisi ${cells.filter(Boolean).length} istilah…` : `Di mana letak: <b>${esc(cells[q])}</b>?`}</p><div class="pos-grid">${cells.map((c, i) => `<button class="pc ${phase === "show" && c ? "open" : ""} ${rev && rev.i === i ? (rev.ok ? "ok" : "bad") : ""} ${rev && rev.a === i ? "ok" : ""}" data-i="${i}" ${phase === "show" ? "disabled" : ""}>${phase === "show" || (rev && (rev.i === i || rev.a === i)) ? esc(cut(c || "", 26)) : "❔"}</button>`).join("")}</div>`;
      };
      A.body.onclick = (e) => {
        const b = e.target.closest("[data-i]"); if (!b || phase !== "ask" || rev) return;
        const i = +b.dataset.i, a = asks[0], ok = i === a;
        A.add(ok ? 4 : -1, ok ? "+4" : "Bukan di situ"); rev = { i, a, ok }; draw();
        tm.push(setTimeout(() => { rev = null; asks.shift(); if (!asks.length) newR(); else draw(); }, 900));
      };
      newR();
      return () => tm.forEach(clearTimeout);
    }
  });

  /* =========================================================
     🔎 KETELITIAN, KLERIKAL & FOKUS
     ========================================================= */
  const SIM = { m: "rn", l: "I", O: "0", o: "0", e: "c", u: "v", i: "l", a: "o", n: "h", S: "5", B: "8", g: "q", h: "b", r: "n", t: "f", "1": "7", "3": "8", "5": "6", "6": "9", "0": "8", "2": "7", "4": "1", "7": "1", "8": "3", "9": "6" };
  MG.reg({
    id: "arsip", cat: "klerikal", name: "Cek Arsip", icon: "🗃️", dur: 60,
    desc: "Tes ketelitian klerikal: bandingkan dua data arsip. Sama persis atau ada beda satu huruf/angka?",
    tip: "Baca per potongan (kata demi kata, angka demi angka), jangan menebak dari bentuk umum.",
    avail: (ch) => termsOf(ch).length >= 3,
    run(A) {
      const T = termsOf(A.ch); let it = null;
      const alter = (s) => {
        const idx = [...s].map((c, i) => i).filter((i) => SIM[s[i]] || /[a-z]/i.test(s[i]));
        for (let k = 0; k < 20; k++) {
          const i = pick(A.r, idx), c = s[i];
          let n = SIM[c] && A.r() < 0.7 ? s.slice(0, i) + SIM[c] + s.slice(i + 1) : i < s.length - 1 && /[a-z]/i.test(s[i + 1]) ? s.slice(0, i) + s[i + 1] + c + s.slice(i + 2) : s.slice(0, i) + (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()) + s.slice(i + 1);
          if (n !== s) return n;
        }
        return s + ".";
      };
      const newIt = () => {
        const t = pick(A.r, T), code = `${int(A.r, 10, 999)}/${pick(A.r, ["KP", "SK", "UU", "PP", "AR", "DS"])}/${int(A.r, 1945, 2025)}`;
        const base = `${t[0]} · No. ${code}`, same = A.r() < 0.45;
        it = { a: base, b: same ? base : alter(base), same };
      };
      const draw = () => { A.body.innerHTML = `<div class="arsip"><div>${esc(it.a)}</div><div>${esc(it.b)}</div></div><div class="tf"><button class="btn big good" data-v="1">= Sama</button><button class="btn big bad" data-v="0">≠ Beda</button></div>`; };
      A.body.onclick = (e) => {
        const b = e.target.closest("[data-v]"); if (!b) return;
        if ((b.dataset.v === "1") === it.same) A.add(2); else A.add(-3, it.same ? "Keduanya sama!" : "Ada beda, teliti lagi!");
        newIt(); draw();
      };
      newIt(); draw();
    }
  });

  MG.reg({
    id: "cari", cat: "klerikal", name: "Cari Istilah", icon: "🔍", dur: 120,
    desc: "Cari istilah tersembunyi di papan huruf (mendatar atau menurun) berdasarkan definisinya. Ketuk huruf pertama lalu huruf terakhir.",
    tip: "Cari huruf yang jarang muncul (Q, X, Z, W) atau huruf awal dari petunjuk.",
    avail: (ch) => termsOf(ch).filter((t) => { const c = clean(t[0]); return c.length >= 4 && c.length <= 10; }).length >= 4,
    run(A) {
      const N = 10, cand = shuf(A.r, termsOf(A.ch).filter((t) => { const c = clean(t[0]); return c.length >= 4 && c.length <= 10; }));
      let G = null, words = [], found = [], start = null, ci = 0;
      const newG = () => {
        G = Array(N * N).fill(""); words = []; found = []; start = null;
        for (let k = 0; k < cand.length && words.length < 6; k++) {
          const t = cand[(ci + k) % cand.length], w = clean(t[0]);
          if (words.some((x) => x.w === w)) continue;
          for (let tr = 0; tr < 60; tr++) {
            const h = A.r() < 0.5, r0 = int(A.r, 0, h ? N - 1 : N - w.length), c0 = int(A.r, 0, h ? N - w.length : N - 1);
            const cells = [...w].map((_, j) => (h ? r0 * N + c0 + j : (r0 + j) * N + c0));
            if (cells.every((p, j) => !G[p] || G[p] === w[j])) { cells.forEach((p, j) => (G[p] = w[j])); words.push({ w, t, cells }); break; }
          }
        }
        ci += words.length;
        G = G.map((c) => c || String.fromCharCode(65 + int(A.r, 0, 25)));
      };
      const draw = () => {
        const fc = new Set(found.flatMap((k) => words[k].cells));
        A.body.innerHTML = `<div class="ws-wrap"><div class="ws" style="grid-template-columns:repeat(${N},1fr)">${G.map((c, i) => `<button class="wc ${fc.has(i) ? "f" : ""} ${start === i ? "s" : ""}" data-i="${i}">${c}</button>`).join("")}</div>
        <ol class="ws-clue">${words.map((x, k) => `<li class="${found.includes(k) ? "done" : ""}">${found.includes(k) ? `<b>${esc(x.t[0])}</b>` : `<b>${x.w[0]}${"_".repeat(x.w.length - 1)}</b> (${x.w.length})`}: ${esc(cut(x.t[1], 80))}</li>`).join("")}</ol></div>`;
      };
      A.body.onclick = (e) => {
        const b = e.target.closest("[data-i]"); if (!b) return;
        const i = +b.dataset.i;
        if (start === null) { start = i; return draw(); }
        const r1 = Math.floor(start / N), c1 = start % N, r2 = Math.floor(i / N), c2 = i % N;
        let cells = null;
        if (r1 === r2) cells = [...Array(Math.abs(c2 - c1) + 1)].map((_, j) => r1 * N + Math.min(c1, c2) + j);
        else if (c1 === c2) cells = [...Array(Math.abs(r2 - r1) + 1)].map((_, j) => (Math.min(r1, r2) + j) * N + c1);
        start = null;
        if (cells) {
          const s = cells.map((p) => G[p]).join(""), k = words.findIndex((x, k2) => !found.includes(k2) && (x.w === s || x.w === [...s].reverse().join("")));
          if (k >= 0) { found.push(k); A.add(words[k].w.length, `✅ ${words[k].t[0]}`); if (found.length === words.length) { A.add(5, "Papan tuntas! +5"); A.bonus(15); newG(); } }
          else A.add(0, "Bukan istilah yang dicari");
        }
        draw();
      };
      newG(); draw();
    }
  });

  MG.reg({
    id: "stroop", cat: "klerikal", name: "Fokus Warna", icon: "🎨", dur: 45,
    desc: "Tes Stroop untuk fokus: kata warna ditulis dengan tinta berbeda. Ikuti perintah: pilih WARNA TINTA atau ARTI KATA.",
    tip: "Otak cenderung membaca kata secara otomatis; melawannya melatih kontrol perhatian.",
    avail: () => true,
    run(A) {
      const C = [["MERAH", "#dc2626"], ["BIRU", "#2563eb"], ["HIJAU", "#16a34a"], ["KUNING", "#ca8a04"], ["UNGU", "#9333ea"]]; let it = null;
      const newIt = () => { const w = int(A.r, 0, 4); let k = int(A.r, 0, 4); if (A.r() < 0.75) while (k === w) k = int(A.r, 0, 4); it = { w, k, mode: A.r() < 0.7 ? "ink" : "word", o: shuf(A.r, [0, 1, 2, 3, 4]) }; };
      const draw = () => { A.body.innerHTML = `<p class="mg-ins big">Pilih <b>${it.mode === "ink" ? "WARNA TINTA" : "ARTI KATA"}</b></p><div class="stroop" style="color:${C[it.k][1]}">${C[it.w][0]}</div><div class="mg-opts g3">${it.o.map((i) => opt(C[i][0], `data-v="${i}"`)).join("")}</div>`; };
      A.body.onclick = (e) => {
        const b = e.target.closest("[data-v]"); if (!b) return;
        const ok = +b.dataset.v === (it.mode === "ink" ? it.k : it.w); A.add(ok ? 2 : -2, ok ? "+2" : "Ups!");
        newIt(); draw();
      };
      newIt(); draw();
    }
  });

  /* =========================================================
     Ronde mini game dalam game multipemain (dipakai Duel Otak,
     Arena Tantangan, Piramida Quest)
     ========================================================= */
  const { isHostAct, waitMsg, award, layout, board, finalPyr, factCard, bindClicks, hostBtn } = GK;
  GK.miniPick = function (st, chId, cat) {
    const ch = U.ch(chId);
    let L = MG.for(ch).filter((g) => !cat || cat === "campur" || g.cat === cat);
    if (!L.length) L = MG.for(ch);
    st.mgUsed = st.mgUsed || [];
    let c = L.filter((g) => !st.mgUsed.includes(g.id)); if (!c.length) { st.mgUsed = []; c = L; }
    const g = U.pick(c); st.mgUsed.push(g.id); return g.id;
  };
  GK.miniStart = function (st, gid, dur, durs) { st.mini = { g: gid, seed: Math.floor(Math.random() * 1e9), dur, durs: durs || null, sc: {}, lt: 0, k: ((st.mini || {}).k || 0) + 1 }; };
  GK.miniReduce = function (st, a, from) {
    const M = st.mini; if (!M) return false;
    if (a.type === "mscore") {
      const who = from || a.t; if (!who || M.sc[who] !== undefined) return false;
      if (!from && (!st.players[M.lt] || st.players[M.lt].id !== who)) return false;
      M.sc[who] = Math.max(0, Math.min(99999, Math.round(+a.n || 0)));
      while (st.players[M.lt] && M.sc[st.players[M.lt].id] !== undefined) M.lt++;
    } else if (a.type === "mskip" && isHostAct(st, from)) st.players.forEach((p) => { if (M.sc[p.id] === undefined) M.sc[p.id] = 0; });
    else return false;
    return st.players.every((p) => M.sc[p.id] !== undefined);
  };
  GK.miniHTML = function (st, ctx) {
    const M = st.mini, g = MG.get(M.g), local = ctx.mode === "local", dOf = (id) => (M.durs && M.durs[id]) || M.dur;
    let h = `<div class="card mini-card"><div class="mc-h">${g.icon} <b>${esc(g.name)}</b> <span class="lbg">${MG.CATS[g.cat]}</span></div><p>${esc(g.desc)}</p>`;
    if (local) {
      const cur = st.players[M.lt];
      h += cur ? `<div class="turn-banner sm">${U.av(cur)}<div>Giliran: <b>${esc(cur.name)}</b> · ${dOf(cur.id)} detik. Pemain lain jangan membantu!</div></div><div class="center"><button class="btn big" data-act="mplay" data-t="${cur.id}">▶️ ${esc(cur.name)}, mulai!</button></div>` : "";
    } else {
      const mine = M.sc[ctx.me];
      h += mine === undefined ? `<div class="center"><button class="btn big" data-act="mplay" data-t="${ctx.me}">▶️ Main sekarang (${dOf(ctx.me)} detik)</button></div><p class="center muted small">Semua pemain mendapat soal yang SAMA.</p>` : `<p class="center">Skormu: <b>${mine}</b></p>` + waitMsg("Menunggu pemain lain…");
    }
    h += `<div class="lobby-pl center">${st.players.map((p) => `<span class="chip ${M.sc[p.id] === undefined ? "off" : ""}">${U.av(p)}${esc(p.name)} ${M.sc[p.id] === undefined ? "…" : "✔️"}</span>`).join("")}</div>`;
    if (ctx.isHost && !local) h += `<div class="center"><button class="btn ghost sm" data-act="mskip">⏭️ Akhiri ronde (yang belum main = 0)</button></div>`;
    return h + `</div>`;
  };
  const opened = new Set();
  GK.miniOpen = function (st, ctx, pid) {
    const M = st.mini, key = `${st.uid}:${M.k}:${pid}`;
    if (opened.has(key) || M.sc[pid] !== undefined) return;
    opened.add(key);
    MG.play({ gid: M.g, chId: st.chId, seed: M.seed, dur: (M.durs && M.durs[pid]) || M.dur, who: U.pname(st, pid), onDone: (n) => { ctx.dispatch({ type: "mscore", t: pid, n }); } });
  };

  /* ---------- Duel Otak (multipemain) ---------- */
  function duNext(st) { st.r++; GK.miniStart(st, GK.miniPick(st, st.chId, st.cat), st.dur); st.phase = "play"; }
  Games.register({
    id: "duel", name: "Duel Otak", icon: "🧠", min: 2, max: 12,
    desc: "Adu mini game penguasaan istilah, logika, ingatan, dan ketelitian: pencocokan, menara istilah, rangkai huruf, detektif istilah, analogi, deret angka, cari kata, tes Stroop, dll. Semua pemain mendapat soal identik; peringkat masuk piramida.",
    options() {
      return [
        { id: "rounds", label: "Jumlah ronde", def: "5", choices: [["3", "3 ronde"], ["5", "5 ronde"], ["7", "7 ronde"]] },
        { id: "cat", label: "Jenis mini game", def: "campur", choices: [["campur", "🎲 Campur"], ["istilah", MG.CATS.istilah], ["logika", MG.CATS.logika], ["ingatan", MG.CATS.ingatan], ["klerikal", MG.CATS.klerikal]] },
        { id: "dur", label: "Durasi tiap mini game", def: "60", choices: [["45", "45 detik"], ["60", "60 detik"], ["90", "90 detik"]] }
      ];
    },
    init(players, chId, o) { return { players, chId, R: +o.rounds || 5, r: 0, cat: o.cat || "campur", dur: +o.dur || 60, totals: {}, phase: "intro" }; },
    isOver: (st) => st.phase === "final",
    reduce(st, a, from) {
      const H = isHostAct(st, from);
      if (a.type === "start" && st.phase === "intro" && H) duNext(st);
      else if (st.phase === "play" && (a.type === "mscore" || a.type === "mskip")) { if (GK.miniReduce(st, a, from)) { st.res = { rows: award(st, st.mini.sc, "high") }; st.phase = "result"; } }
      else if (a.type === "next" && st.phase === "result" && H) { if (st.r < st.R) duNext(st); else st.phase = "final"; }
      return st;
    },
    render(root, st, ctx) {
      let body = "";
      if (st.phase === "intro") {
        const L = MG.for(U.ch(st.chId));
        body = `<div class="card medan-intro" style="--mc:#0891b2"><div class="mi-icon">🧠</div><h2>Duel Otak</h2><p class="story">Setiap ronde, semua pemain memainkan mini game yang SAMA dengan soal identik. ${ctx.mode === "local" ? "Perangkat dioper bergantian." : "Main di perangkat masing-masing secara bersamaan."} Skor tertinggi menduduki puncak piramida.</p><div class="mg-list">${L.map((g) => `<span class="chip">${g.icon} ${esc(g.name)}</span>`).join("")}</div></div><div class="center">${hostBtn(ctx, "start", "▶️ Mulai Ronde 1")}</div>`;
      } else if (st.phase === "play") body = `<div class="medan-bar" style="--mc:#0891b2"><span>🧠 <b>Ronde ${st.r}/${st.R}</b></span></div>` + GK.miniHTML(st, ctx);
      else if (st.phase === "result") body = `<h2 class="center">📊 Hasil Ronde ${st.r}: ${MG.get(st.mini.g).icon} ${esc(MG.get(st.mini.g).name)}</h2>${GK.pyramidHTML(st.res.rows.map((r) => ({ p: U.player(st, r.id), pts: `+${r.pts}`, sub: `${r.val} poin` })), { tierPts: 1 })}${MG.get(st.mini.g).tip ? `<div class="insight">💡 ${esc(MG.get(st.mini.g).tip)}</div>` : ""}${factCard(st, st.r)}<div class="center">${hostBtn(ctx, "next", st.r < st.R ? `▶️ Ronde ${st.r + 1}` : "🏆 Hasil Akhir")}</div>`;
      else body = `<h2 class="center">🏆 Juara Duel Otak</h2>${finalPyr(st)}<div class="card reflect"><h3>🧠 Refleksi</h3><p>Penguasaan materi bukan hanya tahu jawaban, tetapi juga cepat mengingat istilah, memahami definisinya, dan menalar hubungan antarkonsep. Mini game mana yang paling menantang bagimu? Itulah bagian yang perlu dilatih lagi di menu 🧠 Asah Otak.</p></div>`;
      layout(root, body, `<h4>📋 Klasemen</h4>${board(st, ctx)}`);
      bindClicks(root, ctx, (a) => { if (a.type === "mplay") { GK.miniOpen(st, ctx, a.t); return false; } });
    }
  });
})();
