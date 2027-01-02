/* =========================================================
   IPSeru! — Bank soal ≥100 per bab
   Menambah soal pilihan ganda dari generator game khas setiap bab (yang
   disusun dari materi, glosarium, garis waktu, peta & kategori bab itu
   sendiri) dan, untuk Matematika, dari generator soal hitung yang
   kuncinya DIHITUNG (bukan diketik), sehingga kunci selalu konsisten.
   Acak dengan benih tetap per bab → soal sama di setiap perangkat.
   ========================================================= */
(function () {
  if (!window.GK || !GK.BAB || !CONTENT.bankCount) return;
  const TARGET = 110;
  const SUP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "-": "⁻", "−": "⁻", n: "ⁿ", x: "ˣ", "+": "⁺" };
  const SUB = { 0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉", n: "ₙ" };
  const plain = (h) => String(h == null ? "" : h)
    .replace(/<div class="muted[^"]*">[\s\S]*?<\/div>/g, "")
    .replace(/<sup>([^<]{1,6})<\/sup>/g, (m, x) => [...x].every((c) => SUP[c]) ? [...x].map((c) => SUP[c]).join("") : "^" + x)
    .replace(/<sub>([^<]{1,4})<\/sub>/g, (m, x) => [...x].every((c) => SUB[c]) ? [...x].map((c) => SUB[c]).join("") : "_" + x)
    .replace(/<br\s*\/?>|<\/div>|<\/p>|<\/li>/g, " ").replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/\s+/g, " ").trim();
  function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const fmt = (n) => (typeof n === "number" ? (Math.abs(n) >= 1000 ? n.toLocaleString("id-ID") : String(Math.round(n * 1000) / 1000).replace(".", ",")) : String(n));
  const sh = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mk = (q, o, ai, e, d) => { o = o.map(plain); const right = o[ai]; if (!right || new Set(o).size !== o.length || o.length < 3 || o.some((x) => !x || x.length > 170)) return null; const so = sh(o.slice(0, 5).includes(right) ? o.slice(0, 5) : [right, ...o.filter((x) => x !== right).slice(0, 4)]); return { q: plain(q), o: so, a: so.indexOf(right), e: plain(e) || `Jawaban: ${right}`, d: d || 2 }; };
  function toMC(pz, lv) {
    if (!pz || !pz.q) return [];
    const ex = pz.ex, out = [];
    switch (pz.k) {
      case "mc": out.push(mk(pz.q, pz.o, pz.a, ex, lv)); break;
      case "stack": out.push(mk(pz.q, pz.L, pz.a, ex, lv)); break;
      case "map": out.push(mk(pz.q.replace(/^Tunjuk/, "Manakah"), pz.pts.map((p) => p[0]), pz.a, ex, lv)); break;
      case "pairs": pz.L.forEach((l, i) => out.push(mk(`${plain(pz.q).replace(/[.!]$/, "")}: pasangan yang tepat untuk "${plain(l)}" adalah…`, pz.R, pz.a[i], ex, lv))); break;
      case "bins": (pz.it || []).forEach((it, j) => out.push(mk(`"${plain(it)}" → ${plain(pz.q)}`, pz.cats, pz.a[j], ex, lv))); break;
      case "cloze": pz.bl.forEach((opts, j) => { const s = pz.t.map((t, i) => plain(t) + (i < pz.bl.length ? (i === j ? " _____ " : plain(pz.bl[i][pz.a[i]])) : "")).join(""); out.push(mk(`Lengkapi kalimat berikut: "${s.replace(/\s+/g, " ").trim()}"`, opts, pz.a[j], ex, lv)); }); break;
      case "multi": {
        const ok = pz.a.map((i) => pz.it[i]), bad = pz.it.filter((_, i) => !pz.a.includes(i));
        if (bad.length >= 3) ok.slice(0, 3).forEach((r) => out.push(mk(`${plain(pz.q).replace(/^Pilih semua/i, "Pilih").replace(/[.:]$/, "")}. Manakah salah satu yang tepat?`, [r, ...sh(bad).slice(0, 3)], 0, ex, lv)));
        else if (ok.length >= 3 && bad.length >= 1) bad.slice(0, 2).forEach((w) => out.push(mk(`${plain(pz.q).replace(/^Pilih semua pernyataan yang BENAR\.?/i, "Pernyataan berikut benar,").replace(/[.:]$/, "")} KECUALI…`, [w, ...sh(ok).slice(0, 3)], 0, ex, 3)));
        break;
      }
      case "order": {
        const it = pz.it.map(plain); if (it.length < 3 || it.length > 6 || it.some((x) => x.length > 45)) break;
        const right = pz.a.map((i) => it[i]).join(" → "), opts = new Set([right]);
        for (let t = 0; t < 20 && opts.size < 4; t++) { const v = pz.a.slice(), i = Math.floor(Math.random() * (v.length - 1)), j = Math.floor(Math.random() * v.length); [v[i], v[j]] = [v[j], v[i]]; if (Math.random() < 0.5) { const k = Math.floor(Math.random() * (v.length - 1)); [v[k], v[k + 1]] = [v[k + 1], v[k]]; } opts.add(v.map((x) => it[x]).join(" → ")); }
        if (opts.size === 4) out.push(mk(`${plain(pz.q).replace(/\(ketuk[^)]*\)/, "").replace(/[.:]$/, "")}. Urutan yang benar adalah…`, [...opts], 0, ex, lv));
        break;
      }
      case "num": {
        const a = pz.a; if (typeof a !== "number" || !isFinite(a)) break;
        const d = Math.abs(a) >= 50 ? Math.max(1, Math.round(Math.abs(a) * 0.1)) : Number.isInteger(a) ? 1 : 0.5;
        const cand = sh([a + d, a - d, a + 2 * d, a - 2 * d, a * 2, a !== 0 ? -a : a + 3 * d, a + 3 * d]).filter((x) => x !== a && isFinite(x));
        const w = [...new Set(cand.map(fmt))].filter((x) => x !== fmt(a)).slice(0, 3);
        if (w.length === 3) out.push(mk(pz.q.replace(/<div class="mexpr">/g, " ").replace(/…\s*\?$/, "…"), [fmt(a), ...w], 0, ex, lv));
        break;
      }
      case "plot": {
        const P = (p) => `(${fmt(p[0])}, ${fmt(p[1])})`, a = pz.a; if (!Array.isArray(a) || a.length !== 2 || typeof a[0] !== "number") break;
        const o = [...new Set([P(a), P([a[0] + 1, a[1]]), P([a[0], a[1] - 1]), P([a[1], a[0]]), P([-a[0], a[1]]), P([a[0] - 1, a[1] + 1])])].slice(0, 4);
        if (o.length === 4) out.push(mk(plain(pz.q).replace(/^Klik titik/i, "Koordinat titik") + " adalah…", o, 0, ex, lv));
        break;
      }
    }
    return out.filter(Boolean);
  }
  const R0 = Math.random;
  try {
    CONTENT.chapters.forEach((ch) => {
      if (ch.user || CONTENT.bankCount(ch) >= TARGET) return;
      const gens = [];
      GK.BAB.reg.filter((r) => r[0] === ch.id).forEach((r) => gens.push((lv) => r[2](lv, ch)));
      if (GK.MTK && GK.MTK.GEN[ch.khas]) gens.push((lv) => GK.MTK.GEN[ch.khas](lv));
      /* cadangan: soal pasangan istilah dari glosarium bab sendiri */
      const T = (ch.terms || []).filter((t) => t[0] && t[1] && t[1].length > 8 && t[1].length < 150);
      if (T.length >= 5) gens.push(() => {
        const pick = sh(T).slice(0, 4), k = Math.random();
        if (k < 0.5) { const wrong = pick.slice(1).map((t, i) => `${t[0]} — ${pick[(i + 2) % 4 === 0 ? 1 : (i + 2) % 4][1]}`); return { k: "mc", q: `Pasangan istilah dan pengertian berikut yang TEPAT adalah… (bab ${ch.title})`, o: [`${pick[0][0]} — ${pick[0][1]}`, ...wrong], a: 0, ex: `${pick[0][0]}: ${pick[0][1]}` }; }
        const rot = [pick[1][0], pick[0][1]]; return { k: "mc", q: `Pasangan istilah dan pengertian berikut yang TIDAK tepat adalah… (bab ${ch.title})`, o: [`${rot[0]} — ${rot[1]}`, ...pick.slice(2).map((t) => `${t[0]} — ${t[1]}`), `${pick[0][0]} — ${pick[0][1]}`], a: 0, ex: `${pick[1][0]}: ${pick[1][1]}. ${pick[0][0]}: ${pick[0][1]}.` };
      });
      if (!gens.length) return;
      Math.random = seeded(hash(ch.id));
      const seen = new Set(Object.values({ a: ch.quiz, b: ch.tq || [], c: ch.hots || [], d: ch.xq || [] }).flat().map((q) => plain(q.q) + "|" + plain(q.o[q.a])));
      const add = [];
      let tries = 0;
      while (CONTENT.bankCount(ch) + add.length < TARGET && tries++ < 900) {
        const lv = 1 + (tries % 3);
        let pz = null; try { pz = gens[tries % gens.length](lv); } catch { continue; }
        for (const q of toMC(pz, lv)) { const k = q.q + "|" + q.o[q.a]; if (seen.has(k)) continue; seen.add(k); add.push(q); }
      }
      ch.xq = (ch.xq || []).concat(add.slice(0, Math.max(0, TARGET - CONTENT.bankCount(ch))));
    });
  } finally { Math.random = R0; }
})();
