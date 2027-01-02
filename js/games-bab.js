/* IPSeru! — inti game khas per bab (non-matematika).
   Memakai mesin teka-teki games-mtk.js (GK.MTK.makeGame) + template + peta sederhana.
   Setiap bab memanggil GK.BAB.def(...) di games-bab-*.js dengan data khasnya sendiri. */
(() => {
  "use strict";
  const M = GK.MTK, { ri, pick, esc } = M.h;
  const sh = (a) => U.shuffle(a.slice());
  const sample = (a, n) => sh(a).slice(0, Math.max(0, Math.min(n, a.length)));

  /* ---------- PETA (poligon kasar, proyeksi ekuirektangular) ---------- */
  const IND = [
    [[95.3, 5.6], [97.5, 5.2], [98.7, 3.8], [100.4, 2.2], [101.5, 1.7], [103.4, 0.5], [104.5, -1.0], [106.0, -3.0], [105.8, -5.8], [104.5, -5.9], [102.3, -4.0], [100.35, -0.95], [98.8, 1.7], [97.0, 3.5], [95.2, 5.0]],
    [[105.2, -6.8], [106.0, -5.9], [108.3, -6.2], [110.4, -6.9], [112.6, -6.9], [114.4, -7.7], [114.4, -8.7], [112.0, -8.3], [110.0, -8.1], [108.0, -7.8], [106.4, -7.4], [105.4, -6.9]],
    [[109.0, 1.6], [109.7, 2.0], [111.0, 1.6], [113.0, 3.1], [115.4, 4.9], [117.0, 7.0], [119.2, 5.4], [118.2, 4.3], [117.6, 3.5], [118.0, 1.0], [116.6, -1.5], [116.4, -3.5], [114.6, -4.1], [113.0, -3.2], [110.2, -2.9], [110.0, -1.2], [109.0, 0.0]],
    [[119.3, -5.5], [120.4, -5.6], [120.4, -3.0], [121.2, -2.9], [122.8, -4.6], [123.2, -4.0], [121.6, -1.9], [123.4, -1.0], [121.6, -0.9], [120.6, -0.9], [120.4, 0.5], [124.8, 1.6], [125.2, 1.4], [123.0, 0.4], [120.1, 0.6], [119.8, -1.0], [118.8, -2.6], [119.6, -3.5]],
    [[131.0, -1.0], [132.5, -0.4], [134.1, -0.9], [135.4, -3.3], [137.8, -1.5], [141.0, -2.6], [141.5, -2.7], [141.5, -9.1], [139.5, -8.1], [138.0, -8.4], [137.6, -7.3], [138.7, -6.8], [136.0, -4.7], [133.5, -3.9], [132.0, -2.8], [133.0, -2.4], [131.8, -1.6]],
    [[114.5, -8.1], [115.7, -8.4], [115.2, -8.8]], [[116.0, -8.3], [116.7, -8.3], [116.4, -8.9]], [[116.8, -8.5], [119.0, -8.3], [118.8, -8.8], [117.0, -9.0]],
    [[119.8, -8.5], [123.0, -8.3], [122.8, -8.8], [120.0, -8.8]], [[119.0, -9.4], [120.8, -9.7], [120.2, -10.2]], [[123.5, -10.3], [125.2, -9.0], [127.3, -8.4], [124.0, -10.2]],
    [[127.5, 1.8], [128.0, 2.0], [128.6, 0.5], [127.6, 0.3], [128.0, -0.8], [127.4, -0.4]], [[128.0, -3.0], [130.8, -3.2], [130.5, -3.6], [128.3, -3.5]], [[126.0, -3.2], [127.2, -3.1], [127.0, -3.8], [126.1, -3.7]],
    [[105.2, -1.6], [106.0, -1.8], [106.8, -3.0], [105.7, -2.4]], [[107.6, -2.6], [108.3, -2.7], [108.1, -3.2], [107.6, -3.1]],
    [[100.2, 6.5], [101.2, 6.8], [102.3, 6.0], [103.4, 4.0], [104.2, 1.4], [103.4, 1.3], [101.2, 2.8], [100.4, 4.5]]
  ];
  const WORLD = [
    [[-168, 66], [-156, 71], [-125, 70], [-95, 72], [-80, 73], [-62, 60], [-55, 52], [-66, 45], [-75, 35], [-81, 25], [-97, 26], [-97, 19], [-87, 21], [-84, 10], [-78, 8], [-80, 9], [-92, 15], [-105, 20], [-112, 31], [-117, 32], [-124, 40], [-124, 48], [-135, 58], [-152, 59], [-165, 61]],
    [[-78, 8], [-72, 12], [-60, 10], [-50, 0], [-35, -6], [-39, -14], [-48, -26], [-58, -35], [-65, -42], [-68, -52], [-74, -52], [-73, -40], [-71, -18], [-81, -5], [-80, 1]],
    [[-10, 36], [-9, 43], [-2, 47], [-5, 48], [2, 51], [8, 54], [10, 57], [5, 61], [15, 69], [28, 71], [40, 67], [60, 69], [80, 73], [105, 78], [140, 72], [180, 69], [180, 64], [160, 60], [140, 54], [141, 46], [130, 42], [127, 38], [121, 40], [122, 31], [118, 24], [110, 21], [108, 16], [109, 12], [105, 9], [100, 13], [100, 6], [103.5, 1.3], [98, 8], [98, 16], [92, 21], [87, 21], [80, 15], [77, 8], [73, 20], [67, 25], [57, 25], [56, 27], [50, 30], [48, 29], [50, 25], [56, 24], [59, 22], [52, 16], [43, 13], [39, 21], [35, 28], [34, 31], [36, 36], [27, 37], [26, 40], [23, 38], [22, 37], [20, 40], [16, 38], [12, 44], [8, 44], [3, 43], [-1, 37]],
    [[-17, 21], [-16, 28], [-10, 30], [-6, 36], [10, 37], [11, 33], [20, 31], [32, 31], [34, 28], [39, 21], [43, 12], [51, 12], [51, 10], [40, -3], [40, -15], [35, -25], [32, -29], [20, -35], [18, -32], [12, -17], [13, -5], [9, 4], [5, 6], [-8, 4], [-13, 8], [-17, 15]],
    [[114, -22], [122, -18], [130, -12], [137, -12], [136, -15], [141, -11], [146, -19], [153, -26], [150, -37], [141, -38], [135, -35], [129, -32], [116, -35], [114, -26]],
    [[-55, 60], [-43, 60], [-22, 70], [-20, 82], [-60, 82], [-70, 77], [-55, 70]],
    [[-5, 50], [1, 51], [2, 53], [-2, 56], [-3, 58.6], [-6, 58], [-5, 55], [-3, 54], [-5, 52]],
    [[-24, 64], [-14, 65], [-16, 66.5], [-22, 66.5]],
    [[130, 31], [132, 34], [135, 34], [140, 35], [142, 40], [141, 45], [140, 41], [136, 37], [132, 35]],
    [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
    [[172, -34], [178, -38], [174, -41], [171, -45], [167, -46], [172, -41]],
    [[120, 18], [122, 18], [124, 13], [126, 7], [122, 7], [120, 12]],
    [[95, 5.5], [98.5, 4], [104, -1], [106, -6], [104, -6], [100, -1], [95.5, 4]],
    [[109, 1], [111, 2], [117, 7], [119, 5], [116, -4], [110, -3]],
    [[105, -6], [114, -7], [114, -8.5], [106, -7.5]],
    [[119, -5.5], [121, -1], [125, 1.5], [121, 0.5], [120, -1], [123, -4]],
    [[131, -1], [141, -2.5], [147, -6], [150, -10], [141, -9], [138, -8], [132, -3]],
    [[80, 9.5], [82, 7.5], [81, 6], [80, 7]]
  ];
  const WATER = [
    [[27.5, 41.5], [28, 44], [31, 46.5], [36, 45.5], [41, 41.5], [36, 41.5], [31, 41]],
    [[47, 45], [50, 47], [54, 45], [53, 41], [54, 37], [49, 37.5], [49.5, 40.5]]
  ];
  Object.assign(M.MAPS, {
    indo: { box: [94.5, 141.8, -11.5, 7.5], land: IND, bg: "#dbeafe", sea: [["Samudra Hindia", 100, -9.5], ["Laut Jawa", 108, -5], ["Samudra Pasifik", 130, 5.5], ["Laut Banda", 126, -5.5]] },
    dunia: { box: [-170, 180, -56, 82], land: WORLD, water: WATER, bg: "#dbeafe", sea: [["Pasifik", -150, 0], ["Atlantik", -38, 25], ["Hindia", 75, -20]] },
    timteng: { box: [-12, 80, 8, 50], land: WORLD, water: WATER, bg: "#dbeafe", sea: [["Laut Tengah", 10, 35.5], ["Laut Arab", 62, 15]] },
    eropa: { box: [-12, 45, 34, 66], land: WORLD, water: WATER, bg: "#dbeafe", sea: [["Atlantik", -10, 47], ["Laut Tengah", 12, 36]] }
  });

  /* ---------- TEMPLATE TEKA-TEKI: masing-masing mengembalikan (lv) => teka-teki ---------- */
  const why = (rows) => rows.filter((r) => r && r[2]).map((r) => `<b>${esc(r[0])}</b>: ${esc(r[2])}`).join("<br>");
  const T = {
    /* kelompokkan: items [[teks, indeksKategori, alasan?]] */
    bins: (q, cats, items, ex, nf) => (lv) => {
      const n = nf ? nf(lv) : Math.min(items.length, 3 + lv);
      let s = sample(items, n);
      for (let t = 0; t < 6 && new Set(s.map((x) => x[1])).size < Math.min(2, cats.length); t++) s = sample(items, n);
      return { k: "bins", q: esc(q), cats, it: s.map((x) => x[0]), a: s.map((x) => x[1]), ex: (ex ? esc(ex) + "<br>" : "") + why(s) };
    },
    /* jodohkan: list [[kiri, kanan, alasan?]] (kanan harus unik) */
    pairs: (q, list, ex, nf) => (lv) => {
      const seen = new Set(), pool = sh(list).filter((x) => !seen.has(x[1]) && seen.add(x[1]));
      const s = pool.slice(0, nf ? nf(lv) : Math.min(pool.length, 2 + lv)), R = sh(s.map((x) => x[1]));
      return { k: "pairs", q: esc(q), L: s.map((x) => x[0]), R, a: s.map((x) => R.indexOf(x[1])), ex: (ex ? esc(ex) + "<br>" : "") + why(s) };
    },
    /* susun urutan: list sudah urut benar; [teks] atau [teks, alasan] */
    order: (q, list, ex, nf) => (lv) => {
      const n = Math.min(list.length, nf ? nf(lv) : 3 + lv), idx = sample(list.map((_, i) => i), n).sort((a, b) => a - b);
      const it = sh(idx), txt = (i) => (Array.isArray(list[i]) ? list[i][0] : list[i]);
      return { k: "order", q: esc(q), it: it.map(txt), a: idx.map((i) => it.indexOf(i)), ex: (ex ? esc(ex) + "<br>" : "") + idx.map((i, j) => `${j + 1}. ${esc(txt(i))}${Array.isArray(list[i]) && list[i][1] ? ` — ${esc(list[i][1])}` : ""}`).join("<br>") };
    },
    /* pilihan ganda */
    mc: (q, right, wrongs, ex) => M.h.mc(esc(q), right, wrongs, esc(ex || "")),
    /* pilih semua yang benar: items [[teks, benar?]] */
    multi: (q, items, ex, nf) => (lv) => {
      const n = Math.min(items.length, nf ? nf(lv) : 4 + lv);
      let s = sample(items, n);
      for (let t = 0; t < 8 && (!s.some((x) => x[1]) || s.every((x) => x[1])); t++) s = sample(items, n);
      return { k: "multi", q: esc(q), it: s.map((x) => x[0]), a: s.map((x, i) => (x[1] ? i : -1)).filter((i) => i >= 0), ex: (ex ? esc(ex) + "<br>" : "") + s.filter((x) => x[1]).map((x) => "✔ " + esc(x[0])).join("<br>") };
    },
    /* geser penggaris */
    scale: (q, a, o, ex) => ({ k: "scale", q: esc(q), a, min: o.min, max: o.max, step: o.step || 1, tol: o.tol ?? 0, unit: o.unit || "", fmt: o.fmt || "", ex: esc(ex || "") }),
    /* isian angka */
    num: (q, a, ex, o) => ({ k: "num", q: esc(q), a, ex: ex || "", ...(o || {}) }), /* ex = HTML */
    /* lapisan/tingkatan: pilih satu lapisan yang benar */
    stack: (q, L, a, ex, o) => ({ k: "stack", q: esc(q), L, a, ex: esc(ex || ""), ...(o || {}) }),
    /* lengkapi kalimat: "teks [benar|salah|salah] teks" */
    cloze: (text, ex) => {
      const t = [], bl = [], a = []; let rest = text, m;
      const re = /\[([^\]]+)\]/;
      while ((m = rest.match(re))) {
        t.push(rest.slice(0, m.index)); const ops = m[1].split("|"), o = sh(ops);
        bl.push(o); a.push(o.indexOf(ops[0])); rest = rest.slice(m.index + m[0].length);
      }
      t.push(rest);
      return { k: "cloze", q: "Lengkapi kalimat berikut dengan pilihan yang tepat.", t, bl, a, ex: esc(ex || "") };
    },
    /* tunjuk peta: pts [[nama, lon, lat, fakta?]] ; qf(nama, fakta) → pertanyaan */
    map: (m, qf, pts, nf) => (lv) => {
      const Mp = M.MAPS[m], [lo0, lo1] = Mp.box, kx = 360 / (lo1 - lo0), far = (p, q) => Math.hypot((p[1] - q[1]) * kx, (p[2] - q[2]) * kx) > 26;
      const tg = pick(pts), n = nf ? nf(lv) : 3 + lv, ch = [tg];
      for (const p of sh(pts)) { if (ch.length >= n) break; if (ch.every((c) => far(c, p))) ch.push(p); }
      const o = sh(ch);
      return { k: "map", m, q: esc(qf(tg[0], tg[3])), pts: o.map((p) => [p[0], p[1], p[2]]), a: o.indexOf(tg), ex: `<b>${esc(tg[0])}</b>${tg[3] ? ": " + esc(tg[3]) : ""}` };
    },
    /* butir yang berbeda sendiri */
    odd: (q, groups, ex) => (lv) => {
      const [gA, gB] = sample(groups, 2), k = Math.min(gA[1].length, 2 + lv), same = sample(gA[1], k), odd = pick(gB[1]);
      return M.h.mc(esc(q), odd, same, `${esc(odd)} termasuk <b>${esc(gB[0])}</b>; yang lain termasuk <b>${esc(gA[0])}</b>.${ex ? " " + esc(ex) : ""}`);
    }
  };

  /* ---------- generator dari isi bab ---------- */
  const yr = (y) => (Math.abs(y) > 99999 ? Math.floor(y / 10000) : y);
  const CG = {
    quiz(ch, lv) {
      const all = (ch.quiz || []).concat(lv >= 3 ? ch.hots || [] : []);
      const pool = all.filter((q) => !q.d || Math.abs(q.d - lv) <= 1);
      const q = pick(pool.length ? pool : all); if (!q) return null;
      const o = sh(q.o.map((t, i) => [t, i]));
      return { k: "mc", q: esc(q.q), o: o.map((x) => x[0]), a: o.findIndex((x) => x[1] === q.a), ex: esc(q.e || "") };
    },
    terms(ch, lv) {
      const t = (ch.terms || []).filter((x) => x[1] && x[1].length < 120);
      if (t.length < 3) return null;
      return T.pairs("Jodohkan setiap pengertian dengan istilahnya.", t.map((x) => [x[1], x[0]]), "", () => Math.min(t.length, 2 + lv))(lv);
    },
    tf(ch, lv) {
      const t = (ch.terms || []).filter((x) => x[1] && x[1].length < 110);
      if (t.length < 5) return null;
      const s = sample(t, Math.min(t.length, 4 + lv)), it = [], a = [];
      const tr = s.map(() => Math.random() < 0.5), i1 = ri(0, s.length - 1); tr[i1] = true; tr[(i1 + 1 + ri(0, s.length - 2)) % s.length] = false;
      s.forEach((x, i) => {
        if (tr[i] || s.length < 2) { a.push(i); it.push(`${x[0]}: ${x[1]}`); }
        else { const y = s[(i + 1) % s.length]; it.push(`${x[0]}: ${y[1]}`); }
      });
      return { k: "multi", q: "Pilih semua pernyataan yang <b>BENAR</b>.", it, a, ex: s.map((x) => `<b>${esc(x[0])}</b>: ${esc(x[1])}`).join("<br>") };
    },
    sort(ch, lv) {
      const S = ch.sort; if (!S || !S.items || S.items.length < 4) return null;
      return T.bins(S.prompt || "Kelompokkan.", S.cats, S.items, "")(lv);
    },
    tl(ch, lv) {
      const L = (ch.timeline || []).slice().sort((a, b) => a.y - b.y); if (L.length < 4) return null;
      const yearOnly = L.every((e) => Math.abs(e.y) < 99999);
      if (yearOnly && lv >= 2 && Math.random() < 0.5) {
        const e = pick(L), lo = yr(L[0].y), hi = yr(L[L.length - 1].y), span = Math.max(20, hi - lo);
        const step = span > 600 ? 10 : span > 150 ? 5 : 1, tol = Math.max(step, Math.round(span / (lv === 3 ? 40 : 25) / step) * step);
        const mn = Math.floor((lo - span * 0.08) / step) * step, mx = Math.ceil((hi + span * 0.08) / step) * step;
        return { k: "scale", q: `Geser ke tahun peristiwa ini: <b>${esc(e.t)}</b>`, a: e.y, min: mn, max: mx, step, tol, fmt: "th", ex: `${esc(e.l || String(e.y))}: ${esc(e.t)}. ${esc(e.d || "")}` };
      }
      return T.order("Urutkan peristiwa dari yang paling awal.", L.map((e) => [e.t, e.l]), "", () => Math.min(L.length, 3 + lv))(lv);
    },
    who(ch, lv) {
      const W = ch.who; if (!W || W.length < 3) return null;
      const w = pick(W), cl = w[1].slice(0, Math.max(2, w[1].length - (lv - 1)));
      return M.h.mc(`🕵️ Siapa aku?<br>${cl.map((c) => "• " + esc(c)).join("<br>")}`, w[0], sample(W.filter((x) => x !== w), 3).map((x) => x[0]), `Jawaban: <b>${esc(w[0])}</b>.`);
    }
  };

  /* ---------- pendaftaran game khas bab ---------- */
  const reg = [];
  function def(chId, d, sig, cw) {
    const recent = [];
    const gen = (lv, ch) => {
      const cs = Object.entries(Object.assign({ quiz: 3, terms: 1, tf: 1, sort: 1, tl: 1, who: 1 }, cw || {})).filter(([, w]) => w > 0);
      for (let t = 0; t < 6; t++) {
        let pz = null;
        if (Math.random() < 0.68) { const tot = sig.reduce((s, x) => s + x[0], 0); let r = Math.random() * tot; const f = sig.find((x) => (r -= x[0]) < 0) || sig[0]; pz = typeof f[1] === "function" ? f[1](lv, ch) : f[1]; }
        else { const tot = cs.reduce((s, x) => s + x[1], 0); let r = Math.random() * tot; const f = cs.find((x) => (r -= x[1]) < 0) || cs[0]; pz = CG[f[0]](ch, lv); }
        if (!pz) continue;
        const key = pz.q + JSON.stringify(pz.it || pz.L || pz.t || pz.o || pz.pts || "");
        if (recent.includes(key) && t < 5) continue;
        recent.push(key); if (recent.length > 14) recent.shift();
        return pz;
      }
      return CG.quiz(ch, lv);
    };
    M.makeGame(d, gen, {});
    reg.push([chId, d[0], gen]);
    const c = U.ch(chId); if (c) c.khas = d[0];
  }
  /* game khas lama yang dipertahankan untuk satu bab saja */
  const KEEP = { stratifikasi: "piramida", maritim: "alki", lembaga: "wewenang", pemilu: "pemilu", proklamasi: "misi", litosfer: "tambang", perdagangan: "saudagar", khulafaur: "wilayah", integrasi: "front", praaksara: "galisitus" };
  Object.entries(KEEP).forEach(([c, g]) => { const x = U.ch(c); if (x) x.khas = g; });
  GK.BAB = { T, CG, def, reg, KEEP, sample, sh };
})();
