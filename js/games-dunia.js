/* =========================================================
   IPSeru! — 🌍 DUNIA: mekanik permainan khas tiap bab
   Jawaban benar tidak sekadar menambah poin: ia memberi
   "langkah" yang harus dipakai secara strategis di dunia game
   bab itu (memanjat gedung, menjelajah jalur, merawat kebun,
   menyeimbangkan neraca, merebut petak, memecahkan kasus, dst.).
   Dipakai oleh mesin game khas (games-mtk.js makeGame).
   ========================================================= */
(function () {
  const esc = (s) => U.esc(s);
  const col = (p) => U.COLORS[(p.c || 0) % 12];
  const R = Math.random, rnd = (n) => Math.floor(R() * n), pick = (a) => a[rnd(a.length)];
  const add = (st, pid, n) => { st.totals[pid] = Math.max(0, (st.totals[pid] || 0) + n); return n; };
  const pl = (st, pid) => st.players.find((p) => p.id === pid);
  const nm = (st, pid) => (pl(st, pid) || {}).name || "?";
  const dot = (p, sm) => `<span class="wdot${sm ? " sm" : ""}" style="--pc:${col(p)}" title="${esc(p.name)}">${U.av(p)}</span>`;
  const clean = (t) => String(t).replace(/\s*\(.*?\)\s*/g, " ").replace(/[?!:].*$/, "").trim();
  function labels(ch, n) {
    const L = [], seen = new Set();
    for (const t of [...(ch.cards || []).map((c) => c.t), ...(ch.terms || []).map((t) => t[0])]) { const s = clean(t); if (s && s.length <= 26 && !seen.has(s)) { seen.add(s); L.push(s); } if (L.length >= n) break; }
    while (L.length < n) L.push("Pos " + (L.length + 1));
    return L;
  }
  const lab = (th, ch, n) => (th.lab && th.lab.length ? th.lab.slice(0, Math.max(n, th.lab.length)) : labels(ch, n));
  const ICO = ["🟣", "🟢", "🟡", "🔵", "🟠", "🔴"];

  const WORLDS = {
    /* ---------------- 1. TANGGA: memanjat lantai ---------------- */
    tangga: {
      name: "Panjat Lantai", icon: "🛗",
      how: "Jawaban benar memberimu tenaga untuk naik: pilih naik 1 lantai yang aman, atau lompat 2–3 lantai dengan risiko gagal. Salah = turun 1 lantai. Sampai puncak = +20 lalu mulai lagi dari bawah.",
      init(st, ch, th) { const F = lab(th, ch, 7); return { F, pos: {}, tops: {} }; },
      grant(st, w, pid, ok, lv) {
        if (!ok) { if ((w.pos[pid] || 0) > 0) { w.pos[pid]--; return { note: `⬇️ ${nm(st, pid)} turun ke ${w.F[w.pos[pid]]}` }; } return null; }
        const c = [{ i: 1, l: "⬆️ Naik 1 lantai", s: "pasti berhasil" }, { i: 2, l: "⏫ Lompat 2 lantai", s: "peluang 65%" }];
        if (lv >= 3) c.push({ i: 3, l: "🚀 Lompat 3 lantai", s: "peluang 45%" });
        return { ask: "Ke mana kamu naik?", c };
      },
      apply(st, w, pid, i) {
        const ok = R() < [0, 1, 0.65, 0.45][i];
        if (!ok) return `💨 ${nm(st, pid)} gagal melompat dan tetap di ${w.F[w.pos[pid] || 0]}`;
        w.pos[pid] = (w.pos[pid] || 0) + i; add(st, pid, 4 * i);
        if (w.pos[pid] >= w.F.length - 1) { w.pos[pid] = 0; w.tops[pid] = (w.tops[pid] || 0) + 1; add(st, pid, 20); return `🏆 ${nm(st, pid)} mencapai puncak (${w.F[w.F.length - 1]})! +20`; }
        return `⬆️ ${nm(st, pid)} naik ke ${w.F[w.pos[pid]]} (+${4 * i})`;
      },
      bot: (st, w, pid, p) => (R() < p * 0.6 ? 2 : 1),
      view(st, w) {
        return `<div class="wt-tower">${[...w.F].map((f, i) => ({ f, i })).reverse().map(({ f, i }) => `<div class="wt-fl ${i === w.F.length - 1 ? "top" : ""}"><span class="wt-n">${i + 1}</span><span class="wt-l">${esc(f)}</span><span class="wt-p">${st.players.filter((p) => (w.pos[p.id] || 0) === i).map((p) => dot(p, 1)).join("")}</span></div>`).join("")}</div>${Object.keys(w.tops).length ? `<div class="small muted">🏆 Puncak: ${st.players.filter((p) => w.tops[p.id]).map((p) => `${esc(p.name)} ×${w.tops[p.id]}`).join(" · ")}</div>` : ""}`;
      }
    },

    /* ---------------- 2. JELAJAH: jalur petualangan ---------------- */
    jelajah: {
      name: "Jalur Ekspedisi", icon: "🧭",
      how: "Jawaban benar = langkah. Tingkat soal makin sulit, makin jauh kamu boleh melangkah, dan kamu sendiri yang memilih jumlah langkah supaya mendarat di petak terbaik: 💎 harta +6, ⭐ landmark +8 (pertama), 🎁 kartu bantuan, ⚠️ jebakan −3. Sampai 🏁 = +20.",
      init(st, ch, th) {
        const LM = lab(th, ch, 4), T = [];
        for (let i = 0; i < 18; i++) T.push(i === 0 ? { t: "start" } : i === 17 ? { t: "fin" } : i % 4 === 0 ? { t: "lm", n: LM[(i / 4 - 1) % LM.length] } : { t: pick(["gem", "gem", "trap", "gift", "info", "info"]) });
        return { T, pos: {}, seen: {}, laps: {} };
      },
      grant(st, w, pid, ok, lv) {
        if (!ok) return null;
        const p0 = w.pos[pid] || 0, c = [];
        for (let s = 1; s <= lv + 1; s++) { const j = Math.min(17, p0 + s), t = w.T[j]; c.push({ i: s, l: `👣 Maju ${s}`, s: `→ ${this.tl(t)}` }); }
        return { ask: "Berapa langkah?", c };
      },
      tl: (t) => ({ start: "🚩 start", fin: "🏁 finis", lm: `⭐ ${t.n}`, gem: "💎 harta", trap: "⚠️ jebakan", gift: "🎁 kartu", info: "📜 catatan" })[t.t],
      apply(st, w, pid, i) {
        const j = Math.min(17, (w.pos[pid] || 0) + i), t = w.T[j]; w.pos[pid] = j;
        const who = nm(st, pid);
        if (t.t === "fin") { w.pos[pid] = 0; w.laps[pid] = (w.laps[pid] || 0) + 1; add(st, pid, 20); return `🏁 ${who} menuntaskan ekspedisi! +20`; }
        if (t.t === "gem") { add(st, pid, 6); return `💎 ${who} menemukan harta +6`; }
        if (t.t === "trap") { add(st, pid, -3); w.pos[pid] = Math.max(0, j - 1); return `⚠️ ${who} terjebak −3 dan mundur 1`; }
        if (t.t === "gift") { const h = st.help[pid] || (st.help[pid] = { hint: 1, time: 1 }); h.hint++; return `🎁 ${who} mendapat kartu 💡 Petunjuk`; }
        if (t.t === "lm") { const k = j + ":" + pid; if (!w.seen[j]) { w.seen[j] = pid; add(st, pid, 8); return `⭐ ${who} tiba pertama di ${t.n} +8`; } add(st, pid, 2); return `⭐ ${who} singgah di ${t.n} +2`; }
        add(st, pid, 3); return `📜 ${who} mencatat temuan +3`;
      },
      bot(st, w, pid, p, ch) { const p0 = w.pos[pid] || 0, sc = { fin: 9, lm: 7, gem: 6, gift: 4, info: 3, trap: -3, start: 0 }; let b = 1, bv = -9; for (let s = 1; s <= ch.c.length; s++) { const t = w.T[Math.min(17, p0 + s)]; if (!t) break; const v = sc[t.t] - (t.t === "lm" && w.seen[p0 + s] ? 5 : 0); if (v > bv) { bv = v; b = s; } } return b; },
      view(st, w) {
        const ic = { start: "🚩", fin: "🏁", lm: "⭐", gem: "💎", trap: "⚠️", gift: "🎁", info: "📜" };
        return `<div class="wj-path">${w.T.map((t, i) => `<div class="wj-t t-${t.t}" title="${esc(t.n || "")}"><span>${ic[t.t]}</span>${t.t === "lm" ? `<small>${esc(t.n)}</small>` : ""}<em>${st.players.filter((p) => (w.pos[p.id] || 0) === i).map((p) => dot(p, 1)).join("")}</em></div>`).join("")}</div>`;
      }
    },

    /* ---------------- 3. KOLEKSI: rakit set ---------------- */
    koleksi: {
      name: "Rakit Koleksi", icon: "🧩",
      how: "Jawaban benar membuka 2–3 kepingan; pilih satu untuk koleksimu. Lengkapi satu set berisi semua jenis kepingan = +12. Di akhir, pengumpul terbanyak tiap jenis mendapat +5.",
      init(st, ch, th) { return { K: lab(th, ch, 4).slice(0, 5), inv: {}, sets: {} }; },
      grant(st, w, pid, ok, lv) {
        if (!ok) return null;
        const idx = U.shuffle(w.K.map((_, i) => i)).slice(0, lv >= 3 ? 3 : 2);
        return { ask: "Ambil kepingan mana?", c: idx.map((i) => ({ i, l: `${ICO[i]} ${w.K[i]}`, s: `punya ${((w.inv[pid] || [])[i]) || 0}` })) };
      },
      apply(st, w, pid, i) {
        const inv = (w.inv[pid] = w.inv[pid] || w.K.map(() => 0)); inv[i]++; add(st, pid, 2);
        const full = Math.min(...inv), done = w.sets[pid] || 0;
        if (full > done) { w.sets[pid] = full; add(st, pid, 12); return `🎉 ${nm(st, pid)} melengkapi set ke-${full}! +12`; }
        return `${ICO[i]} ${nm(st, pid)} mengambil ${w.K[i]} +2`;
      },
      final(st, w) { const out = []; w.K.forEach((k, i) => { const mx = Math.max(0, ...st.players.map((p) => (w.inv[p.id] || [])[i] || 0)); if (mx) st.players.filter((p) => ((w.inv[p.id] || [])[i] || 0) === mx).forEach((p) => { add(st, p.id, 5); out.push(`${esc(p.name)} (${esc(k)})`); }); }); return out.length ? `👑 Pengumpul terbanyak +5: ${out.join(", ")}` : ""; },
      bot(st, w, pid, p, ch) { const inv = w.inv[pid] || w.K.map(() => 0); return ch.c.slice().sort((a, b) => inv[a.i] - inv[b.i])[0].i; },
      view(st, w) {
        return `<div class="wk"><div class="wk-h"><span></span>${w.K.map((k, i) => `<b title="${esc(k)}">${ICO[i]}<small>${esc(k)}</small></b>`).join("")}<b>Set</b></div>${st.players.map((p) => `<div class="wk-r">${dot(p, 1)}${w.K.map((_, i) => `<span>${((w.inv[p.id] || [])[i]) || 0}</span>`).join("")}<span class="wk-s">${w.sets[p.id] || 0}</span></div>`).join("")}</div>`;
      }
    },

    /* ---------------- 4. BENTENG: pertahanan ---------------- */
    benteng: {
      name: "Pertahanan Benteng", icon: "🏰",
      how: "Ancaman datang tiap ronde dan menyerang semua benteng. Jawaban benar memberimu satu aksi: ⚔️ serang ancaman, 🛡️ pasang perisai, atau 💚 perbaiki benteng. Salah = benteng retak −1. Yang menumbangkan ancaman mendapat +10.",
      init(st, ch, th) { const T = lab(th, ch, 4); return { T, ti: 0, th: { n: T[0], hp: 6 + st.players.length * 2, mx: 6 + st.players.length * 2, dmg: 2 }, hp: {}, sh: {}, kills: {} }; },
      grant(st, w, pid, ok, lv) {
        if (w.hp[pid] == null) w.hp[pid] = 10;
        if (!ok) { w.hp[pid] = Math.max(0, w.hp[pid] - 1); return { note: `🧱 Benteng ${nm(st, pid)} retak (−1)` }; }
        return { ask: "Aksi pertahananmu?", c: [{ i: 0, l: `⚔️ Serang ${w.th.n}`, s: `${1 + lv * 2} kerusakan` }, { i: 1, l: "🛡️ Pasang perisai", s: `tahan ${lv + 1} serangan` }, { i: 2, l: "💚 Perbaiki benteng", s: `+${lv + 1} HP` }] };
      },
      apply(st, w, pid, i, lv) {
        if (w.hp[pid] == null) w.hp[pid] = 10;
        if (i === 1) { w.sh[pid] = (w.sh[pid] || 0) + lv + 1; add(st, pid, 1); return `🛡️ ${nm(st, pid)} memasang perisai`; }
        if (i === 2) { w.hp[pid] = Math.min(10, w.hp[pid] + lv + 1); add(st, pid, 1); return `💚 ${nm(st, pid)} memperbaiki benteng`; }
        const d = 1 + lv * 2; w.th.hp -= d; add(st, pid, d);
        if (w.th.hp <= 0) { w.kills[pid] = (w.kills[pid] || 0) + 1; add(st, pid, 10); const old = w.th.n; w.ti++; const mx = Math.round(w.th.mx * 1.35); w.th = { n: w.T[w.ti % w.T.length], hp: mx, mx, dmg: w.th.dmg + 1 }; return `💥 ${nm(st, pid)} menumbangkan ${old}! +10. Ancaman baru: ${w.th.n}`; }
        return `⚔️ ${nm(st, pid)} menyerang ${w.th.n} (−${d})`;
      },
      round(st, w) {
        const hit = [];
        st.players.forEach((p) => { if (w.hp[p.id] == null) w.hp[p.id] = 10; const blk = Math.min(w.sh[p.id] || 0, w.th.dmg), d = w.th.dmg - blk; w.sh[p.id] = Math.max(0, (w.sh[p.id] || 0) - w.th.dmg); w.hp[p.id] -= d; if (w.hp[p.id] <= 0) { w.hp[p.id] = 5; add(st, p.id, -5); hit.push(`${p.name} runtuh −5`); } });
        return `🌩️ ${w.th.n} menyerang semua benteng (${w.th.dmg})${hit.length ? ": " + hit.join(", ") : ""}`;
      },
      final(st, w) { st.players.forEach((p) => add(st, p.id, Math.max(0, w.hp[p.id] ?? 10))); return "🏰 Sisa HP benteng ditambahkan ke skor."; },
      bot(st, w, pid) { const hp = w.hp[pid] ?? 10; return hp <= 4 ? 2 : (w.sh[pid] || 0) < w.th.dmg && R() < 0.3 ? 1 : 0; },
      view(st, w) {
        return `<div class="wb"><div class="wb-th"><span class="wb-ti">👾</span><div><b>${esc(w.th.n)}</b><div class="hpb"><i style="width:${Math.max(0, (w.th.hp / w.th.mx) * 100)}%"></i></div><small>HP ${Math.max(0, w.th.hp)}/${w.th.mx} · serangan ${w.th.dmg}/ronde</small></div></div><div class="wb-cs">${st.players.map((p) => `<div class="wb-c">${dot(p, 1)}<div class="hpb g"><i style="width:${((w.hp[p.id] ?? 10) / 10) * 100}%"></i></div><small>🏰 ${w.hp[p.id] ?? 10}${w.sh[p.id] ? ` · 🛡️${w.sh[p.id]}` : ""}</small></div>`).join("")}</div></div>`;
      }
    },

    /* ---------------- 5. PASAR: dagang & harga ---------------- */
    pasar: {
      name: "Pasar Bergerak", icon: "📈",
      how: "Jawaban benar menghasilkan modal (makin sulit soalnya, makin besar). Belanjakan untuk membeli barang saat murah, jual saat mahal. Harga berubah tiap ronde. Kekayaan akhir (uang + nilai barang) dijadikan skor.",
      init(st, ch, th) { const G = lab(th, ch, 3).slice(0, 3); return { G, pr: G.map(() => 5 + rnd(5)), hist: [], cash: {}, hold: {}, news: "" }; },
      grant(st, w, pid, ok, lv) {
        if (!ok) return null;
        const earn = 3 + lv * 2; w.cash[pid] = (w.cash[pid] || 0) + earn;
        const h = w.hold[pid] || [], c = [];
        w.G.forEach((g, i) => { if (w.cash[pid] >= w.pr[i]) c.push({ i, l: `🛒 Beli ${g}`, s: `@${w.pr[i]}` }); if (h[i]) c.push({ i: 10 + i, l: `💰 Jual ${g} ×${h[i]}`, s: `= ${h[i] * w.pr[i]}` }); });
        c.push({ i: 99, l: "🏦 Simpan uang", s: `kas ${w.cash[pid]}` });
        return { ask: `Modal +${earn}. Mau apa?`, c };
      },
      apply(st, w, pid, i) {
        const h = (w.hold[pid] = w.hold[pid] || w.G.map(() => 0)), who = nm(st, pid);
        if (i === 99) return `🏦 ${who} menyimpan uang`;
        if (i >= 10) { const g = i - 10, v = h[g] * w.pr[g]; w.cash[pid] += v; h[g] = 0; return `💰 ${who} menjual ${w.G[g]} senilai ${v}`; }
        let n = 0; while (w.cash[pid] >= w.pr[i] && n < 3) { w.cash[pid] -= w.pr[i]; h[i]++; n++; }
        return `🛒 ${who} membeli ${n} ${w.G[i]} @${w.pr[i]}`;
      },
      round(st, w) {
        const ev = rnd(w.G.length), up = R() < 0.5;
        w.pr = w.pr.map((p, i) => Math.max(2, Math.min(18, p + (i === ev ? (up ? 3 : -3) : rnd(5) - 2))));
        w.hist.push(w.pr.slice()); if (w.hist.length > 8) w.hist.shift();
        w.news = `📰 ${w.G[ev]} ${up ? "melonjak" : "anjlok"}!`;
        return w.news;
      },
      worth(w, pid) { return (w.cash[pid] || 0) + (w.hold[pid] || []).reduce((s, n, i) => s + n * w.pr[i], 0); },
      final(st, w) { st.players.forEach((p) => add(st, p.id, this.worth(w, p.id))); return "💼 Kekayaan akhir (kas + nilai barang) ditambahkan ke skor."; },
      bot(st, w, pid, p, ch) { const h = w.hold[pid] || []; const sell = ch.c.find((c) => c.i >= 10 && w.pr[c.i - 10] >= 11); if (sell) return sell.i; const buy = ch.c.filter((c) => c.i < 10).sort((a, b) => w.pr[a.i] - w.pr[b.i])[0]; return buy && w.pr[buy.i] <= 8 ? buy.i : 99; },
      view(st, w) {
        return `<div class="wp"><div class="wp-pr">${w.G.map((g, i) => { const prev = w.hist.length > 1 ? w.hist[w.hist.length - 2][i] : w.pr[i], d = w.pr[i] - prev; return `<div class="wp-g"><b>${ICO[i]} ${esc(g)}</b><span class="wp-v ${d > 0 ? "up" : d < 0 ? "dn" : ""}">${w.pr[i]} ${d > 0 ? "▲" : d < 0 ? "▼" : "•"}</span><span class="spark">${(w.hist.length ? w.hist : [w.pr]).map((h) => `<i style="height:${h[i] * 5}%"></i>`).join("")}</span></div>`; }).join("")}</div>${w.news ? `<div class="small">${esc(w.news)}</div>` : ""}<div class="wp-pl">${st.players.map((p) => `<span>${dot(p, 1)} 💵${w.cash[p.id] || 0} ${w.G.map((_, i) => ((w.hold[p.id] || [])[i] ? ICO[i] + "×" + w.hold[p.id][i] : "")).join(" ")} <b>= ${this.worth(w, p.id)}</b></span>`).join("")}</div></div>`;
      }
    },

    /* ---------------- 6. KEBUN: tanam, rawat, panen ---------------- */
    kebun: {
      name: "Kebun Tumbuh", icon: "🌱",
      how: "Setiap pemain punya 4 petak. Jawaban benar: 🌱 tanam bibit, 💧 rawat tanaman (tumbuh 1 tahap), atau 🧺 panen tanaman dewasa (+8). Jawaban salah membuat satu tanamanmu layu. Tanaman dewasa di akhir +4.",
      init(st, ch, th) { return { S: lab(th, ch, 4).slice(0, 4), g: {} }; },
      plots(w, pid) { return (w.g[pid] = w.g[pid] || [null, null, null, null]); },
      grant(st, w, pid, ok, lv) {
        const P = this.plots(w, pid);
        if (!ok) { const k = P.map((x, i) => (x ? i : -1)).filter((i) => i >= 0); if (!k.length) return null; const i = pick(k); P[i].s--; const nmx = w.S[P[i].k]; if (P[i].s <= 0) P[i] = null; return { note: `🥀 Tanaman ${nmx} milik ${nm(st, pid)} layu` }; }
        const c = [];
        P.forEach((x, i) => { if (x && x.s >= 3) c.push({ i: 100 + i, l: `🧺 Panen ${w.S[x.k]}`, s: "+8" }); else if (x) c.push({ i: 50 + i, l: `💧 Rawat ${w.S[x.k]}`, s: `tahap ${x.s}→${Math.min(3, x.s + (lv >= 3 ? 2 : 1))}` }); });
        const e = P.indexOf(null); if (e >= 0) w.S.forEach((s, k) => c.push({ i: k, l: `🌱 Tanam ${s}`, s: "+1" }));
        return c.length ? { ask: "Kerjakan apa di kebun?", c, lv } : null;
      },
      apply(st, w, pid, i, lv) {
        const P = this.plots(w, pid), who = nm(st, pid);
        if (i >= 100) { const x = P[i - 100]; P[i - 100] = null; add(st, pid, 8); return `🧺 ${who} memanen ${w.S[x.k]} +8`; }
        if (i >= 50) { const x = P[i - 50]; x.s = Math.min(3, x.s + (lv >= 3 ? 2 : 1)); add(st, pid, 2); return `💧 ${who} merawat ${w.S[x.k]} (tahap ${x.s})`; }
        const e = P.indexOf(null); if (e < 0) return ""; P[e] = { k: i, s: 1 }; add(st, pid, 1); return `🌱 ${who} menanam ${w.S[i]}`;
      },
      final(st, w) { st.players.forEach((p) => add(st, p.id, 4 * this.plots(w, p.id).filter((x) => x && x.s >= 3).length)); return "🌳 Tanaman dewasa +4 per pohon."; },
      bot(st, w, pid, p, ch) { return (ch.c.find((c) => c.i >= 100) || ch.c.filter((c) => c.i >= 50 && c.i < 100).pop() || ch.c[0]).i; },
      view(st, w) {
        const st3 = ["", "🌱", "🌿", "🌳"];
        return `<div class="wg">${st.players.map((p) => `<div class="wg-r">${dot(p, 1)}${this.plots(w, p.id).map((x) => `<span class="wg-p s${x ? x.s : 0}" title="${x ? esc(w.S[x.k]) : "kosong"}">${x ? st3[x.s] : "▫️"}${x ? `<small>${esc(w.S[x.k]).slice(0, 10)}</small>` : ""}</span>`).join("")}</div>`).join("")}</div>`;
      }
    },

    /* ---------------- 7. PETAK: rebut wilayah grid ---------------- */
    petak: {
      name: "Rebut Petak", icon: "🟩",
      how: "Papan 6×6. Jawaban benar = rebut satu petak yang bersebelahan dengan wilayahmu (pilih sendiri di papan). Soal 🟡/🔴 memberi petak bonus; soal 🔴 bahkan boleh merebut petak lawan. Akhir permainan: tiap petak +2 dan wilayah terhubung terbesar +10.",
      init(st, ch, th) {
        const N = 6, own = Array(N * N).fill(null), starts = [0, N * N - 1, N - 1, N * (N - 1), 2, N * N - 3, N * 3, N * 3 - 1];
        st.players.forEach((p, i) => { if (starts[i] != null) own[starts[i]] = p.id; });
        return { N, own, L: lab(th, ch, 1)[0] };
      },
      nb(w, i) { const N = w.N, r = Math.floor(i / N), c = i % N, o = []; if (r) o.push(i - N); if (r < N - 1) o.push(i + N); if (c) o.push(i - 1); if (c < N - 1) o.push(i + 1); return o; },
      front(w, pid, steal) { const S = new Set(); w.own.forEach((o, i) => { if (o === pid) this.nb(w, i).forEach((j) => { if (!w.own[j] || (steal && w.own[j] !== pid)) S.add(j); }); }); if (!S.size) w.own.forEach((o, i) => { if (!o) S.add(i); }); return [...S]; },
      grant(st, w, pid, ok, lv) { if (!ok) return null; const F = this.front(w, pid, lv >= 3); return F.length ? { ask: "Ketuk petak yang ingin kamu rebut di papan.", c: F.map((i) => ({ i, l: `Petak ${i + 1}` })), board: 1 } : null; },
      apply(st, w, pid, i, lv) {
        const prev = w.own[i]; w.own[i] = pid; add(st, pid, 2); let msg = `🚩 ${nm(st, pid)} merebut petak${prev ? ` milik ${nm(st, prev)}` : ""}`;
        if (prev) add(st, prev, -2);
        if (lv >= 2) { const free = this.nb(w, i).filter((j) => !w.own[j]); if (free.length) { w.own[pick(free)] = pid; add(st, pid, 2); msg += " + petak bonus"; } }
        return msg;
      },
      big(w, pid) { let best = 0; const seen = new Set(); w.own.forEach((o, i) => { if (o !== pid || seen.has(i)) return; let n = 0; const q = [i]; seen.add(i); while (q.length) { const x = q.pop(); n++; this.nb(w, x).forEach((j) => { if (w.own[j] === pid && !seen.has(j)) { seen.add(j); q.push(j); } }); } best = Math.max(best, n); }); return best; },
      final(st, w) { const B = st.players.map((p) => [p, this.big(w, p.id)]), mx = Math.max(...B.map((x) => x[1])); B.filter((x) => x[1] === mx && mx).forEach(([p]) => add(st, p.id, 10)); return `🗺️ Wilayah terhubung terbesar (+10): ${B.filter((x) => x[1] === mx && mx).map(([p]) => esc(p.name)).join(", ")}`; },
      bot(st, w, pid, p, ch) { let b = ch.c[0].i, bv = -1; ch.c.forEach(({ i }) => { const v = this.nb(w, i).filter((j) => !w.own[j]).length + (w.own[i] ? 2 : 0) + R(); if (v > bv) { bv = v; b = i; } }); return b; },
      view(st, w, ctx, pend) {
        const pick_ = pend && pend.board ? new Set(pend.c.map((c) => c.i)) : null, cnt = (pid) => w.own.filter((o) => o === pid).length;
        return `<div class="wq" style="--n:${w.N}">${w.own.map((o, i) => { const p = o && pl(st, o); return `<${pick_ && pick_.has(i) && pend.mine ? `button data-act="wact" data-i="${i}"` : "span"} class="wq-c ${p ? "own" : ""} ${pick_ && pick_.has(i) ? "can" : ""}" style="${p ? `--pc:${col(p)}` : ""}">${p ? esc([...p.name][0] || "?") : ""}</${pick_ && pick_.has(i) && pend.mine ? "button" : "span"}>`; }).join("")}</div><div class="wq-l">${st.players.map((p) => `<span>${dot(p, 1)} ${cnt(p.id)} petak</span>`).join("")}</div>`;
      }
    },

    /* ---------------- 8. DETEKTIF: pecahkan kasus ---------------- */
    detektif: {
      name: "Meja Detektif", icon: "🕵️",
      how: "Ada satu istilah rahasia di antara 6 tersangka. Jawaban benar memberimu pilihan: 🔍 ambil petunjuk (potongan definisinya muncul dan satu tersangka gugur) atau ☝️ langsung menuduh. Menuduh lebih awal = poin lebih besar; salah tuduh −4.",
      init(st, ch, th) { const T = (ch.terms || []).filter((t) => t[0] && t[1] && t[1].length > 20); return this.newCase({ T, solved: {}, n: 0 }); },
      newCase(w) {
        const pool = w.T.length >= 6 ? U.shuffle(w.T).slice(0, 6) : U.shuffle([...w.T, ...w.T]).slice(0, Math.max(2, w.T.length));
        w.S = pool.map((t) => t[0]); w.cu = rnd(w.S.length); const words = pool[w.cu][1].split(/\s+/), k = Math.ceil(words.length / 3);
        w.D = [words.slice(0, k).join(" "), words.slice(k, 2 * k).join(" "), words.slice(2 * k).join(" ")]; w.rev = 0; w.out = []; w.n++;
        return w;
      },
      grant(st, w, pid, ok) {
        if (!ok || !w.S) return null;
        const c = [];
        if (w.rev < 3) c.push({ i: -1, l: "🔍 Ambil petunjuk", s: "+1, satu tersangka gugur" });
        w.S.forEach((s, i) => { if (!w.out.includes(i)) c.push({ i, l: `☝️ Tuduh: ${s}`, s: `+${Math.max(6, 24 - 6 * w.rev)}` }); });
        return { ask: "Kasus " + w.n + ": apa langkahmu?", c };
      },
      apply(st, w, pid, i) {
        const who = nm(st, pid);
        if (i === -1) { w.rev++; const can = w.S.map((_, j) => j).filter((j) => j !== w.cu && !w.out.includes(j)); if (can.length) w.out.push(pick(can)); add(st, pid, 1); return `🔍 ${who} menemukan petunjuk baru`; }
        if (i === w.cu) { const v = Math.max(6, 24 - 6 * w.rev); add(st, pid, v); w.solved[pid] = (w.solved[pid] || 0) + 1; const s = w.S[i]; this.newCase(w); return `🎯 ${who} memecahkan kasus: «${s}»! +${v}`; }
        w.out.push(i); add(st, pid, -4); return `❌ ${who} salah menuduh «${w.S[i]}» (−4)`;
      },
      bot(st, w, pid, p) { const left = w.S.map((_, j) => j).filter((j) => !w.out.includes(j)); if (w.rev >= 2 || left.length <= 2) return R() < p ? w.cu : pick(left); return -1; },
      view(st, w) {
        if (!w.S) return "";
        return `<div class="wd"><div class="wd-clue"><small>Ciri-ciri istilah rahasia:</small> ${w.D.map((d, i) => (i < w.rev ? `<b>${esc(d)}</b>` : `<span class="wd-x">${"▒".repeat(Math.min(14, d.length))}</span>`)).join(" ")}</div><div class="wd-s">${w.S.map((s, i) => `<span class="${w.out.includes(i) ? "out" : ""}">🕴️ ${esc(s)}</span>`).join("")}</div><div class="small muted">Kasus ke-${w.n}${Object.keys(w.solved).length ? " · terpecahkan: " + st.players.filter((p) => w.solved[p.id]).map((p) => `${esc(p.name)} ×${w.solved[p.id]}`).join(", ") : ""}</div></div>`;
      }
    },

    /* ---------------- 9. TIMBANG: jaga keseimbangan ---------------- */
    timbang: {
      name: "Neraca Seimbang", icon: "⚖️",
      how: "Ada target posisi neraca (🎯). Jawaban benar memberimu beban: taruh di sisi kiri atau kanan agar jarum mendekati target. Makin dekat = poin; tepat di target = +8 dan target baru muncul. Jawaban salah membuat neraca goyah acak.",
      init(st, ch, th) { const L = lab(th, ch, 2); return { L: [L[0], L[1]], v: 0, t: this.nt(0), hits: {} }; },
      nt(v) { let t; do t = rnd(13) - 6; while (Math.abs(t - v) < 3); return t; },
      grant(st, w, pid, ok, lv) {
        if (!ok) { const d = R() < 0.5 ? -1 : 1; w.v = Math.max(-10, Math.min(10, w.v + d)); return { note: `🌬️ Neraca goyah ke ${d < 0 ? w.L[0] : w.L[1]}` }; }
        const c = []; for (let k = 1; k <= lv; k++) { c.push({ i: -k, l: `⬅️ +${k} ${w.L[0]}`, s: `jarum → ${Math.max(-10, w.v - k)}` }); c.push({ i: k, l: `+${k} ${w.L[1]} ➡️`, s: `jarum → ${Math.min(10, w.v + k)}` }); }
        return { ask: `Target 🎯 ${w.t}. Jarum sekarang ${w.v}.`, c };
      },
      apply(st, w, pid, i) {
        const before = Math.abs(w.v - w.t); w.v = Math.max(-10, Math.min(10, w.v + i)); const after = Math.abs(w.v - w.t), who = nm(st, pid);
        if (after === 0) { add(st, pid, 8); w.hits[pid] = (w.hits[pid] || 0) + 1; w.t = this.nt(w.v); return `🎯 ${who} tepat menyeimbangkan! +8 (target baru ${w.t})`; }
        const g = Math.max(0, before - after) * 2; add(st, pid, g); return `⚖️ ${who} menggeser jarum ke ${w.v}${g ? ` (+${g})` : ""}`;
      },
      bot(st, w, pid, p, ch) { return ch.c.slice().sort((a, b) => Math.abs(w.v + a.i - w.t) - Math.abs(w.v + b.i - w.t))[0].i; },
      view(st, w) {
        const ang = w.v * 2.4, tx = 50 + w.t * 4;
        return `<div class="wn"><svg viewBox="0 0 200 92"><polygon points="100,88 88,60 112,60" fill="#1e1b2e"/><g transform="rotate(${ang} 100 56)"><rect x="14" y="52" width="172" height="8" rx="4" fill="#6d28d9"/><text x="24" y="44" font-size="10" font-weight="700">${esc(w.L[0]).slice(0, 18)}</text><text x="176" y="44" font-size="10" font-weight="700" text-anchor="end">${esc(w.L[1]).slice(0, 18)}</text></g></svg><div class="wn-sc"><span class="wn-t" style="left:${tx}%">🎯</span><span class="wn-v" style="left:${50 + w.v * 4}%">▲</span>${[-10, -5, 0, 5, 10].map((x) => `<small style="left:${50 + x * 4}%">${x}</small>`).join("")}</div>${Object.keys(w.hits).length ? `<div class="small muted">🎯 Tepat: ${st.players.filter((p) => w.hits[p.id]).map((p) => `${esc(p.name)} ×${w.hits[p.id]}`).join(", ")}</div>` : ""}</div>`;
      }
    },

    /* ---------------- 10. RAID: lawan bos bersama ---------------- */
    raid: {
      name: "Lawan Bos", icon: "🐉",
      how: "Semua pemain melawan bos yang sama. Jawaban benar = pilih jurus: ⚔️ serangan biasa, 🔥 jurus combo (makin kuat jika kamu sedang beruntun), atau 💫 kritikal berisiko. Jawaban salah membuat bos pulih. Pukulan terakhir +15, damage = poin.",
      init(st, ch, th) { const B = lab(th, ch, 3); return { B, bi: 0, hp: 12 + 6 * st.players.length, mx: 12 + 6 * st.players.length, dmg: {}, kills: {} }; },
      grant(st, w, pid, ok, lv) {
        if (!ok) { w.hp = Math.min(w.mx, w.hp + 2); return { note: `💚 ${w.B[w.bi % w.B.length]} pulih +2` }; }
        const sk = st.streak[pid] || 1;
        return { ask: "Pilih jurusmu!", c: [{ i: 0, l: "⚔️ Serang", s: `${2 + lv * 2} damage` }, { i: 1, l: "🔥 Jurus combo", s: `${1 + sk * 2} damage (beruntun ${sk})` }, { i: 2, l: "💫 Kritikal", s: `50%: ${4 + lv * 4} damage` }] };
      },
      apply(st, w, pid, i, lv) {
        const sk = st.streak[pid] || 1, d = i === 0 ? 2 + lv * 2 : i === 1 ? 1 + sk * 2 : R() < 0.5 ? 4 + lv * 4 : 0, bn = w.B[w.bi % w.B.length], who = nm(st, pid);
        if (!d) return `💨 Kritikal ${who} meleset!`;
        w.hp -= d; w.dmg[pid] = (w.dmg[pid] || 0) + d; add(st, pid, d);
        if (w.hp <= 0) { add(st, pid, 15); w.kills[pid] = (w.kills[pid] || 0) + 1; w.bi++; w.mx = Math.round(w.mx * 1.4); w.hp = w.mx; return `🏆 ${who} mengalahkan ${bn}! +15. Muncul ${w.B[w.bi % w.B.length]}!`; }
        return `${["⚔️", "🔥", "💫"][i]} ${who} memberi ${d} damage ke ${bn}`;
      },
      bot: (st, w, pid) => ((st.streak[pid] || 0) >= 3 ? 1 : 0),
      view(st, w) {
        const bn = w.B[w.bi % w.B.length], top = [...st.players].sort((a, b) => (w.dmg[b.id] || 0) - (w.dmg[a.id] || 0));
        return `<div class="wr"><div class="wr-b"><span class="wr-e">${["👹", "🐉", "🦂", "👾", "🌋"][w.bi % 5]}</span><div><b>${esc(bn)}</b>${w.bi ? ` <small>· gelombang ${w.bi + 1}</small>` : ""}<div class="hpb"><i style="width:${Math.max(0, (w.hp / w.mx) * 100)}%"></i></div><small>HP ${Math.max(0, w.hp)}/${w.mx}</small></div></div><div class="wr-d">${top.map((p) => `<span>${dot(p, 1)} ${w.dmg[p.id] || 0}${w.kills[p.id] ? ` 🏆${w.kills[p.id]}` : ""}</span>`).join("")}</div></div>`;
      }
    },

    /* ---------------- 11. SIKLUS: putaran tahap ---------------- */
    siklus: {
      name: "Roda Siklus", icon: "🔄",
      how: "Bidakmu berputar mengelilingi tahap-tahap siklus. Jawaban benar = maju 1–4 tahap (pilih sendiri). Mendarat di tahap yang ditempati lawan = dorong mereka mundur dan +3. Satu putaran penuh = +12.",
      init(st, ch, th) { return { S: lab(th, ch, 6).slice(0, 8), pos: {}, laps: {} }; },
      grant(st, w, pid, ok, lv) {
        if (!ok) return null;
        const n = w.S.length, p0 = w.pos[pid] || 0, c = [];
        for (let s = 1; s <= lv + 1; s++) { const j = (p0 + s) % n, occ = st.players.some((p) => p.id !== pid && (w.pos[p.id] || 0) === j); c.push({ i: s, l: `🔄 Maju ${s}`, s: `→ ${w.S[j]}${p0 + s >= n ? " · putaran +12" : ""}${occ ? " · dorong lawan!" : ""}` }); }
        return { ask: "Berapa tahap?", c };
      },
      apply(st, w, pid, i) {
        const n = w.S.length, p0 = w.pos[pid] || 0, j = (p0 + i) % n, who = nm(st, pid); let msg = `🔄 ${who} tiba di ${w.S[j]}`;
        w.pos[pid] = j; add(st, pid, i);
        if (p0 + i >= n) { w.laps[pid] = (w.laps[pid] || 0) + 1; add(st, pid, 12); msg += ` dan menuntaskan satu siklus! +12`; }
        st.players.filter((p) => p.id !== pid && (w.pos[p.id] || 0) === j).forEach((p) => { w.pos[p.id] = (j - 1 + n) % n; add(st, pid, 3); msg += ` · mendorong ${p.name} mundur (+3)`; });
        return msg;
      },
      bot(st, w, pid, p, ch) { const n = w.S.length, p0 = w.pos[pid] || 0; return ch.c.slice().sort((a, b) => ((p0 + b.i >= n) * 12 + /dorong/.test(b.s) * 3 + b.i) - ((p0 + a.i >= n) * 12 + /dorong/.test(a.s) * 3 + a.i))[0].i; },
      view(st, w) {
        const n = w.S.length;
        return `<div class="wc">${w.S.map((s, i) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return `<div class="wc-s" style="left:${50 + 40 * Math.cos(a)}%;top:${50 + 40 * Math.sin(a)}%"><b>${esc(s)}</b><em>${st.players.filter((p) => (w.pos[p.id] || 0) === i).map((p) => dot(p, 1)).join("")}</em></div>`; }).join("")}<div class="wc-mid">🔄<small>${st.players.map((p) => `${esc(p.name).slice(0, 8)} ${w.laps[p.id] || 0}×`).join("<br>")}</small></div></div>`;
      }
    },

    /* ---------------- 12. KAMPANYE: mayoritas wilayah ---------------- */
    kampanye: {
      name: "Rebut Dukungan", icon: "📣",
      how: "Ada beberapa wilayah/kubu dengan nilai kursi berbeda. Jawaban benar = sebar dukungan (1–3 token, sesuai tingkat soal) ke satu wilayah pilihanmu. Di akhir, pemilik token terbanyak di tiap wilayah merebut kursinya (×3 poin); peringkat kedua mendapat separuh.",
      init(st, ch, th) { const Rg = lab(th, ch, 4).slice(0, 5); return { Rg, seat: Rg.map(() => 3 + rnd(5)), tok: Rg.map(() => ({})) }; },
      lead(w, r) { const e = Object.entries(w.tok[r]).sort((a, b) => b[1] - a[1]); return e.length && (e.length < 2 || e[0][1] > e[1][1]) ? e[0][0] : null; },
      grant(st, w, pid, ok, lv) { if (!ok) return null; return { ask: `Sebar ${lv} token dukungan ke…`, c: w.Rg.map((r, i) => ({ i, l: `📣 ${r}`, s: `${w.seat[i]} kursi · kamu ${w.tok[i][pid] || 0}, pemimpin ${this.lead(w, i) ? nm(st, this.lead(w, i)) : "—"}` })), lv }; },
      apply(st, w, pid, i, lv) { w.tok[i][pid] = (w.tok[i][pid] || 0) + lv; add(st, pid, 1); return `📣 ${nm(st, pid)} menambah ${lv} dukungan di ${w.Rg[i]}`; },
      final(st, w) {
        const out = [];
        w.Rg.forEach((r, i) => { const e = Object.entries(w.tok[i]).sort((a, b) => b[1] - a[1]); if (!e.length) return; const top = e.filter((x) => x[1] === e[0][1]); top.forEach(([pid]) => add(st, pid, Math.round((w.seat[i] * 3) / top.length))); out.push(`${esc(r)}: ${top.map(([pid]) => esc(nm(st, pid))).join(" & ")}`); const sec = e.find((x) => x[1] < e[0][1]); if (sec) add(st, sec[0], Math.round((w.seat[i] * 3) / 2 / 1)); });
        return out.length ? `🏛️ Pemenang wilayah: ${out.join(" · ")}` : "";
      },
      bot(st, w, pid, p, ch) { let b = 0, bv = -99; w.Rg.forEach((_, i) => { const e = Object.entries(w.tok[i]), mx = Math.max(0, ...e.filter(([k]) => k !== pid).map(([, v]) => v)), me = w.tok[i][pid] || 0, v = w.seat[i] - Math.max(0, mx - me) * 1.5 + R(); if (v > bv) { bv = v; b = i; } }); return b; },
      view(st, w) {
        return `<div class="wv">${w.Rg.map((r, i) => { const T = Object.entries(w.tok[i]).sort((a, b) => b[1] - a[1]), tot = T.reduce((s, x) => s + x[1], 0) || 1, ld = this.lead(w, i); return `<div class="wv-r"><div class="wv-h"><b>${esc(r)}</b><small>🪑 ${w.seat[i]}</small></div><div class="wv-bar">${T.map(([pid, v]) => `<i style="width:${(v / tot) * 100}%;background:${col(pl(st, pid))}" title="${esc(nm(st, pid))}: ${v}"></i>`).join("")}</div><small class="muted">${ld ? `memimpin: ${esc(nm(st, ld))}` : T.length ? "seri" : "belum ada dukungan"}</small></div>`; }).join("")}</div>`;
      }
    },

    /* ---------------- 13. GALI: ekskavasi grid ---------------- */
    gali: {
      name: "Situs Galian", icon: "⛏️",
      how: "Grid 5×5 menyembunyikan temuan berharga dan jebakan. Jawaban benar = gali satu kotak pilihanmu. Kotak kosong menunjukkan jumlah temuan di sekitarnya (seperti radar), jadi pakai logikamu. Temuan +4 s.d. +10, jebakan −4.",
      init(st, ch, th) { return this.nw({ A: lab(th, ch, 6), round: 0, got: {} }); },
      nw(w) {
        const g = Array(25).fill(0).map(() => ({ t: "e", d: 0 })), ix = U.shuffle([...Array(25).keys()]);
        ix.slice(0, 7).forEach((i, k) => (g[i] = { t: "a", n: w.A[k % w.A.length], v: 4 + rnd(7), d: 0 }));
        ix.slice(7, 10).forEach((i) => (g[i] = { t: "x", d: 0 }));
        w.g = g; w.round++; return w;
      },
      nb(i) { const r = Math.floor(i / 5), c = i % 5, o = []; for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { if (!dr && !dc) continue; const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < 5 && cc >= 0 && cc < 5) o.push(rr * 5 + cc); } return o; },
      grant(st, w, pid, ok, lv) { if (!ok) return null; const F = w.g.map((x, i) => (x.d ? -1 : i)).filter((i) => i >= 0); return { ask: "Ketuk kotak yang ingin kamu gali di papan.", c: F.map((i) => ({ i, l: `Kotak ${i + 1}` })), board: 1 }; },
      apply(st, w, pid, i) {
        const x = w.g[i], who = nm(st, pid); x.d = pid; let msg;
        if (x.t === "a") { add(st, pid, x.v); w.got[pid] = (w.got[pid] || 0) + 1; msg = `🏺 ${who} menemukan ${x.n} (+${x.v})`; }
        else if (x.t === "x") { add(st, pid, -4); msg = `💥 ${who} terkena jebakan (−4)`; }
        else { x.h = this.nb(i).filter((j) => w.g[j].t === "a").length; add(st, pid, 1); msg = `🪨 Kosong. Ada ${x.h} temuan di sekitarnya`; }
        if (!w.g.some((y) => y.t === "a" && !y.d)) { this.nw(w); msg += ". Situs baru dibuka!"; }
        return msg;
      },
      bot(st, w, pid, p, ch) { const sc = (i) => this.nb(i).reduce((s, j) => s + (w.g[j].d && w.g[j].t === "e" ? w.g[j].h || -0.5 : 0), 0) + R() * (2 - p); return ch.c.slice().sort((a, b) => sc(b.i) - sc(a.i))[0].i; },
      view(st, w, ctx, pend) {
        const can = pend && pend.board && pend.mine;
        return `<div class="wq gali" style="--n:5">${w.g.map((x, i) => { const p = x.d && pl(st, x.d), inner = !x.d ? "" : x.t === "a" ? "🏺" : x.t === "x" ? "💥" : x.h || ""; return can && !x.d ? `<button data-act="wact" data-i="${i}" class="wq-c can">?</button>` : `<span class="wq-c ${x.d ? "dug" : ""}" style="${p ? `--pc:${col(p)}` : ""}" title="${x.d && x.t === "a" ? esc(x.n) : ""}">${inner}</span>`; }).join("")}</div><div class="wq-l"><span class="small muted">Situs ke-${w.round}</span>${st.players.map((p) => `<span>${dot(p, 1)} 🏺${w.got[p.id] || 0}</span>`).join("")}</div>`;
      }
    }
  };

  /* ---------------- tema setiap game khas ---------------- */
  const TH = {
    lensa: "koleksi|Album Lensa Sosiolog|Objek kajian|Metode|Tokoh|Fungsi",
    tangganorma: "tangga|Tangga Sanksi|Cara (usage)|Kebiasaan|Tata kelakuan|Adat istiadat|Hukum|Sanksi tegas",
    rantai: "siklus|Rantai Interaksi|Kontak|Komunikasi|Kerja sama|Akomodasi|Asimilasi|Persaingan|Kontravensi|Konflik",
    cermin: "jelajah|Perjalanan Hidup|Keluarga|Teman sebaya|Sekolah|Media massa",
    detektif: "detektif|Kasus Penyimpangan",
    labriset: "koleksi|Lab Riset|Rumusan masalah|Hipotesis|Data|Analisis",
    rakitkelompok: "kampanye|Rekrut Anggota|Paguyuban|Patembayan|In-group|Out-group|Kelompok formal",
    mozaik: "petak|Mozaik Bhinneka",
    lift: "tangga|Gedung Status|Buruh harian|Pekerja kontrak|Pegawai tetap|Penyelia|Manajer|Direktur|Pengusaha",
    jalandamai: "raid|Redam Konflik|Bara Konflik|Provokasi|Kekerasan Massa",
    mesinwaktu: "jelajah|Lintas Zaman|Masyarakat tradisional|Transisi|Modernisasi|Era digital",
    saringan: "benteng|Saringan Budaya|Hoaks viral|Konsumerisme|Budaya instan|Westernisasi",
    bengkel: "raid|Bengkel Masalah|Pengangguran|Kenakalan remaja|Kemiskinan kota",
    kompas: "jelajah|Ekspedisi Koordinat|Sabang|Miangas|Pulau Rote|Merauke",
    satelit: "petak|Pemetaan Satelit",
    orbit: "siklus|Orbit Planet|Merkurius|Venus|Bumi|Mars|Jupiter|Saturnus|Uranus|Neptunus",
    liftatmos: "tangga|Balon Atmosfer|Troposfer|Tropopause|Stratosfer|Lapisan ozon|Mesosfer|Termosfer|Eksosfer",
    siklusair: "siklus|Siklus Air|Evaporasi|Transpirasi|Kondensasi|Adveksi|Presipitasi|Infiltrasi|Limpasan",
    ekspedisi: "kebun|Kebun Wallacea|Rafflesia|Anggrek bulan|Cendana|Edelweis",
    sensus: "kampanye|Sensus Wilayah|Jawa|Sumatra|Kalimantan|Sulawesi|Papua",
    siaga: "benteng|Siaga Bencana|Gempa bumi|Banjir|Tsunami|Erupsi|Longsor",
    hartanusa: "gali|Harta Nusantara|Nikel|Batu bara|Emas|Timah|Bauksit|Gas alam",
    jalurdk: "jelajah|Jalur Desa–Kota|Desa|Kota kecamatan|Kota sedang|Metropolitan",
    arsitek: "koleksi|Arsitek Wilayah|Permukiman|Industri|Pertanian|Ruang terbuka hijau",
    neraca: "timbang|Neraca Ketahanan|Produksi|Konsumsi",
    ransel: "pasar|Ransel Kelangkaan|Beras|Buku|Pulsa",
    arenasistem: "kampanye|Arena Sistem|Tradisional|Komando|Pasar|Campuran",
    arusmelingkar: "siklus|Arus Melingkar|Rumah tangga|Pasar faktor|Perusahaan|Pasar barang|Pemerintah|Luar negeri",
    timbangan: "timbang|Timbangan Harga|Permintaan|Penawaran",
    loket: "pasar|Loket Investasi|Saham|Obligasi|Reksa dana",
    mesinuang: "timbang|Kendali Inflasi|Uang beredar|Suku bunga",
    neracaapbn: "timbang|Neraca APBN|Belanja negara|Pendapatan negara",
    kalkulatorpdb: "koleksi|Rakit PDB|Konsumsi|Investasi|Belanja pemerintah|Ekspor neto",
    grafikbangun: "kebun|Kebun Pembangunan|Infrastruktur|Pendidikan|Kesehatan|Industri",
    tangga: "tangga|Tangga Kesejahteraan|Sangat miskin|Miskin|Hampir miskin|Rentan|Menengah bawah|Menengah|Sejahtera",
    bursakerja: "kampanye|Bursa Kerja|Pertanian|Industri|Jasa|Ekonomi digital",
    startup: "pasar|Bursa Startup|E-commerce|Fintech|Edutech",
    bukubesar: "timbang|Buku Besar Seimbang|Debit|Kredit",
    rapatkop: "kampanye|Rapat Anggota|Simpan pinjam|Konsumen|Produsen|Jasa",
    perisai: "benteng|Perisai Garuda|Intoleransi|Korupsi|Separatisme|Radikalisme|Hoaks",
    tanggahukum: "tangga|Tangga Hierarki|Perda Kab/Kota|Perda Provinsi|Perpres|PP|UU/Perppu|TAP MPR|UUD 1945",
    kompaspem: "petak|Peta Pemerintahan Dunia",
    lokethak: "timbang|Neraca Hak & Kewajiban|Hak|Kewajiban",
    perisaiham: "raid|Lawan Pelanggaran HAM|Raksasa Diskriminasi|Penyiksaan|Persekusi",
    ruangsidang: "detektif|Ruang Sidang",
    kunciotonomi: "kampanye|Kunci Otonomi|Pendidikan|Kesehatan|Pekerjaan umum|Perumahan|Ketertiban",
    penjaga: "benteng|Penjaga Pulau Terluar|Kapal pencuri ikan|Penyelundup|Klaim asing|Perompak",
    mejadiplomasi: "kampanye|Meja Diplomasi|ASEAN|PBB|OKI|G20|APEC",
    spektrum: "timbang|Spektrum Kiri–Kanan|Kiri|Kanan",
    piagambebas: "koleksi|Piagam Kebebasan|Kebebasan sipil|Pasar bebas|Hak milik|Pemerintahan terbatas",
    bentengtradisi: "benteng|Benteng Tradisi|Revolusi mendadak|Rekayasa sosial|Utopia",
    bursakapital: "pasar|Bursa Kapital|Pabrik|Saham|Tanah",
    mawar: "kebun|Taman Mawar|Jaminan sosial|Serikat buruh|Sekolah gratis|Pajak progresif",
    dialektika: "siklus|Roda Dialektika|Tesis|Antitesis|Sintesis|Basis|Suprastruktur|Revolusi",
    panjibangsa: "petak|Panji Bangsa",
    alarmtotaliter: "detektif|Deteksi Totaliter",
    komunebebas: "kampanye|Dewan Komune|Pabrik|Ladang|Bengkel|Sekolah",
    gelombang: "tangga|Gelombang Kesetaraan|Hak pilih|Hak bekerja|Upah setara|Anti-kekerasan|Keterwakilan|Interseksionalitas",
    hutanhijau: "kebun|Hutan Hijau|Mangrove|Meranti|Bambu|Gambut",
    lintasiman: "kampanye|Peta Lintas Iman|Demokrasi Kristen|Islamisme|Hindutva|Sekularisme",
    takhta: "raid|Takhta vs Rakyat|Tiran Absolut|Oligarki|Demagog",
    tiraibesi: "petak|Blok Tirai Besi",
    bintanglima: "koleksi|Bintang Lima|Ketuhanan|Kemanusiaan|Persatuan|Kerakyatan|Keadilan",
    labsumber: "detektif|Uji Sumber",
    jejakprasasti: "gali|Jejak Prasasti|Prasasti Yupa|Candi|Arca|Koin kuno|Kitab|Stupa",
    jejakhijrah: "jelajah|Jejak Hijrah|Makkah|Gua Tsur|Quba|Madinah",
    ekspansi: "petak|Ekspansi Damaskus",
    tamancordoba: "kebun|Taman Cordoba|Jeruk|Mawar|Zaitun|Delima",
    baitulhikmah: "koleksi|Rak Baitul Hikmah|Kedokteran|Astronomi|Matematika|Filsafat",
    tigamahkota: "kampanye|Tiga Mahkota|Usmani|Safawi|Mughal|Jalur Sutra",
    lentera: "raid|Lentera Pembaruan|Kabut Kejumudan|Taklid Buta|Penjajahan",
    kapaldakwah: "jelajah|Pelayaran Dakwah|Gujarat|Malaka|Samudra Pasai|Gresik",
    petakesultanan: "petak|Peta Kesultanan",
    petaperlawanan: "benteng|Benteng Perlawanan|Monopoli VOC|Tanam Paksa|Devide et impera|Ekspedisi militer",
    redaksi: "pasar|Oplah Pergerakan|Koran|Pamflet|Majalah",
    pesantren: "kebun|Pesantren Tumbuh|Santri|Madrasah|Ormas|Kitab",
    propaganda: "detektif|Bongkar Propaganda",
    revolusiperang: "kampanye|Front Perang Dunia|Eropa Barat|Eropa Timur|Pasifik|Afrika Utara",
    tigaorde: "jelajah|Lorong Tiga Orde|Orde Lama|Demokrasi Terpimpin|Orde Baru|Reformasi",
    misidamai: "raid|Misi Garuda|Konflik Bersenjata|Krisis Kemanusiaan|Ranjau",
    mroket: "tangga|Roket Pangkat|10⁰|10¹|10²|10³|10⁴|10⁵|10⁶|10⁷",
    mmenara: "tangga|Menara Pola|U₁|U₂|U₃|U₄|U₅|U₆|U₇|Uₙ",
    mbelanja: "pasar|Belanja Rahasia|Pensil|Buku|Penggaris",
    mpatroli: "benteng|Patroli Garis Bilangan|Penyusup negatif|Nilai mutlak liar|Batas palsu",
    mparabola: "raid|Tembak Parabola|Benteng Parabola|Menara Puncak|Titik Balik",
    mpengintai: "gali|Pengintai Trigono|sin|cos|tan|sec|cosec|cot",
    mnavigasi: "jelajah|Navigasi Vektor|Pelabuhan A|Mercusuar|Pulau Karang|Pelabuhan B",
    mdetektif: "detektif|Detektif Data",
    mkasino: "pasar|Bursa Peluang|Dadu|Koin|Kartu",
    mmesin: "siklus|Mesin Fungsi|x|f(x)|g(f(x))|f⁻¹(x)|Domain|Range",
    mradar: "petak|Radar Lingkaran",
    mpemburu: "gali|Pemburu Akar|x = 1|x = −1|x = 2|x = −2|x = 3|x = ½",
    mkodemat: "detektif|Kode Matriks",
    mpabrik: "pasar|Pabrik Untung|Meja|Kursi|Lemari",
    mcermin: "petak|Cermin Ajaib",
    mdomino: "tangga|Domino Induksi|n = 1|n = 2|n = 3|n = k|n = k + 1|Semua n",
    mteleskop: "jelajah|Teleskop Limit|x → 0|x → 1|x → ∞|Bentuk 0/0",
    mcoaster: "siklus|Lintasan Coaster|Naik|Puncak|Turun|Lembah|Titik belok|Stasioner",
    mpetak: "kebun|Petak Luas|Persegi|Segitiga|Trapesium|Daerah kurva",
    msaklar: "detektif|Saklar Logika",
    mgembok: "gali|Pembobol Gembok|Permutasi|Kombinasi|Faktorial|Aturan perkalian",
    mkubus: "raid|Laba-laba Kubus|Laba-laba Kubus|Rusuk Kusut|Diagonal Ruang",
    mjuragan: "pasar|Juragan Tabungan|Deposito|Emas|Obligasi",
    margand: "petak|Bidang Argand",
    /* Bahasa Indonesia */
    labobservasi: "koleksi|Koleksi Spesimen|Definisi|Klasifikasi|Ciri bagian|Manfaat",
    arenaargumen: "raid|Arena Argumen|Hoaks Tanpa Data|Opini Kosong|Generalisasi Liar",
    panggunglawak: "kampanye|Tur Panggung Lawak|Kantor kelurahan|Ruang sidang|Rumah sakit|Gedung dewan",
    istanahikayat: "gali|Harta Istana Melayu|Keris Taming Sari|Mahkota emas|Naskah Jawi|Cincin sakti|Payung kebesaran|Gong istana",
    pasartawar: "pasar|Pasar Tawar|Batik tulis|Sepatu|Sayur segar",
    podiumdebat: "benteng|Benteng Argumen|Ad hominem|Generalisasi|Data palsu|Sanggahan emosional",
    galeritokoh: "jelajah|Galeri Pahlawan|Ruang Kartini|Ruang Habibie|Ruang Ki Hajar|Ruang Hatta",
    tamanmajas: "kebun|Taman Majas|Personifikasi|Metafora|Simile|Hiperbola",
    mesinfenomena: "siklus|Mesin Fenomena|Identifikasi|Sebab|Proses|Akibat|Ulasan",
    mimbarceramah: "tangga|Tangga Mimbar|Salam|Sapaan|Syukur|Isu|Argumen|Ajakan|Penutup",
    bengkelcerpen: "siklus|Rakit Alur Cerpen|Abstrak|Orientasi|Komplikasi|Klimaks|Resolusi|Koda",
    kantorproposal: "tangga|Meja Persetujuan|Judul|Latar belakang|Tujuan|Panitia|Anggaran|Pengesahan|Disetujui",
    jurnalmuda: "tangga|Jalan Publikasi|Masalah|Hipotesis|Data|Analisis|Simpulan|Laporan|Terbit",
    kritikusbuku: "timbang|Timbangan Kritikus|Kelebihan|Kekurangan",
    panggungteater: "siklus|Babak Teater|Prolog|Orientasi|Komplikasi|Klimaks|Resolusi|Epilog",
    mejahrd: "tangga|Seleksi Kerja|Berkas masuk|Lolos administrasi|Tes tertulis|Wawancara|Psikotes|Diterima",
    lorongwaktu: "jelajah|Lorong Waktu|Sumpah Pemuda 1928|Rengasdengklok|Pegangsaan 56|Surabaya 1945",
    ruangredaksi: "kampanye|Liputan Redaksi|Pasar|Gedung DPR|Sekolah|Kampung banjir",
    perpusangkatan: "koleksi|Rak Angkatan|Balai Pustaka|Pujangga Baru|Angkatan 45|Kontemporer",
    polisiejaan: "benteng|Pos Ejaan|Kata tak baku|Kapital salah|Kata depan nyasar|Koma liar",
    dietkata: "raid|Diet Kata|Pleonasme Gendut|Subjek Hilang|Kalimat Rancu",
    detektifteks: "detektif|Kasus Teks Misterius",
    kamuskata: "koleksi|Album Makna|Sinonim|Antonim|Homonim|Idiom|Polisemi",
    /* Bahasa Inggris */
    potretkata: "koleksi|Portrait Gallery|Opinion|Size|Colour|Material",
    jurnalliburan: "jelajah|Holiday Trip|Bromo|Lake Toba|Raja Ampat|Bali",
    hutandongeng: "kebun|Fairy-Tale Forest|Fable tree|Legend tree|Myth tree|Fairy flower",
    papanpengumuman: "petak|Notice Board Town",
    mesinwaktutense: "tangga|Time Tower|Past perfect|Simple past|Past continuous|Present|Present perfect|Future|Future perfect",
    kafeobrolan: "pasar|Chat Café|Opinion latte|Suggestion tea|Offer cake",
    benteargumen: "benteng|Argument Fortress|Weak claim|Fake fact|Off-topic|Contradiction",
    dapurresep: "siklus|Recipe Line|Prepare|Chop|Mix|Cook|Season|Serve",
    siklusalam: "siklus|Water Cycle|Evaporation|Condensation|Precipitation|Collection|Infiltration|Transpiration",
    pabrikpasif: "tangga|Passive Assembly|Object first|Be form|Past participle|By-agent|Checked|Shipped",
    simpanganif: "kampanye|If-Road Trip|Type 0 Town|Type 1 City|Type 2 Valley|Type 3 Ruins",
    kotaksurat: "pasar|Post Office|Stamps|Envelopes|Parcels",
    kabarberantai: "siklus|Whisper Chain|Direct|Backshift|Pronoun|Time word|Reported",
    kampanyeaksi: "raid|Action Campaign|Plastic Monster|Smog Giant|Junk-Food Ogre",
    timbangopini: "timbang|Opinion Scale|Pros|Cons",
    mejaberita: "kampanye|Breaking News Tour|Jakarta|Lombok|Bekasi|Papua",
    karpetmerah: "gali|Film Vault|Golden reel|Director chair|Clapperboard|Oscar statue|Script|Ticket",
    pemindaiteks: "detektif|Passage Case Files",
    bankkosakata: "gali|Word Vault|Synonym gem|Antonym gem|Prefix key|Suffix key|Idiom coin|Phrasal coin",
    bengkelgrammar: "raid|Grammar Garage|Agreement Bug|Double Comparative|Wrong Pronoun"
  };
  const THEME = {};
  Object.entries(TH).forEach(([id, s]) => { const [w, name, ...lab] = s.split("|"); THEME[id] = { w, name, lab }; });

  window.DUNIA = {
    WORLDS, THEME,
    of(gid) { const t = THEME[gid]; if (!t || !WORLDS[t.w]) return null; const W = WORLDS[t.w]; return { id: t.w, icon: W.icon, name: `${t.name} · ${W.name}`, how: W.how, W, t }; }
  };
})();
