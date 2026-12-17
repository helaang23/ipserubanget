/* =========================================================
   IPSeru! — Bank soal per bab (≥ 50 soal tiap bab)
   Soal tambahan dibangkitkan dari isi bab itu sendiri:
   kategori (sortir), perbandingan konsep, fakta kartu materi,
   tokoh (siapa aku), dan garis waktu. Tidak pernah memakai isi bab lain.
   ========================================================= */
(function () {
  "use strict";
  const short = (s, n = 110) => (String(s).length > n ? String(s).slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : String(s));
  const shs = (arr, seed) => { const a = arr.slice(); let x = seed * 13 + 7; for (let i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor((x / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mk = (q, right, wrongs, e, d, seed) => {
    const W = [...new Set(wrongs.filter((w) => w && w !== right))].slice(0, 3);
    if (W.length < 2) return null;
    const o = shs([right, ...W], seed);
    return { q, o, a: o.indexOf(right), e, d };
  };
  const stripLead = (s) => String(s).replace(/^\(?\d+\)?[.)]?\s*/, "");

  CONTENT.bankOf = function (ch) {
    const out = [];
    let seed = 1;
    /* 1. Kategori dari Sortir */
    const S = ch.sort;
    if (S && S.items && S.cats && S.cats.length >= 2) {
      const pr = String(S.prompt || "").replace(/[.…:?]+$/, "");
      S.items.forEach(([t, k]) => {
        const right = S.cats[k];
        const wr = S.cats.filter((c, i) => i !== k);
        if (wr.length < 2) {
          /* dua kategori → ubah jadi soal "manakah yang termasuk …" */
          const same = S.items.filter((x) => x[1] === k && x[0] !== t).map((x) => x[0]);
          const others = S.items.filter((x) => x[1] !== k).map((x) => x[0]);
          if (others.length >= 3) { const q = mk(`Manakah yang termasuk kelompok “${right}”? (${short(pr, 80)})`, t, shs(others, seed++).slice(0, 3), `${t} termasuk ${right}. ${same.length ? "Contoh lain: " + same.slice(0, 2).join(", ") + "." : ""}`, 2, seed++); if (q) out.push(q); }
        } else {
          const q = mk(`${pr}: “${t}”`, right, wr, `${t} → ${right}.`, 2, seed++); if (q) out.push(q);
        }
      });
    }
    /* 2. Perbandingan konsep (pairs) */
    const P = (ch.pairs || []).filter((p) => p && p[2] && p[2].length > 20);
    if (P.length >= 3) P.forEach((p, i) => {
      const q = mk(`Pernyataan yang paling tepat tentang “${p[0]}” dan “${p[1]}” adalah…`, short(p[2], 150), P.filter((x) => x !== p).map((x) => short(x[2], 150)), `${p[0]} vs ${p[1]}: ${p[2]}`, 2, seed++ + i);
      if (q) out.push(q);
    });
    /* 3. Fakta kartu materi */
    const C = (ch.cards || []).filter((c) => c.ex && c.ex.length > 25 && c.ex.length < 220);
    if (C.length >= 3) C.forEach((c, i) => {
      const q = mk(`Fakta yang benar tentang “${c.t}” (${ch.title}) adalah…`, short(stripLead(c.ex), 160), C.filter((x) => x !== c).map((x) => short(stripLead(x.ex), 160)), `${c.t}: ${c.ex}`, 1, seed++ + i);
      if (q) out.push(q);
    });
    /* 4. Tokoh */
    const W = (ch.who || []).filter((w) => w && w[1] && w[1].length >= 2);
    if (W.length >= 4) W.forEach((w, i) => {
      const cl = Array.isArray(w[1]) ? w[1] : String(w[1]).split("|");
      const q = mk(`Tokoh yang dikenal sebagai berikut: “${cl[cl.length - 1]}” adalah…`, w[0], shs(W.filter((x) => x !== w).map((x) => x[0]), i + 3), `${w[0]}: ${cl.join(" ")}`, 2, seed++ + i);
      if (q) out.push(q);
    });
    /* 5. Garis waktu */
    const L = (ch.timeline || []).filter((e) => e.l && e.t);
    if (L.length >= 4) L.forEach((e, i) => {
      const q = mk(`Peristiwa “${short(e.t, 90)}” terjadi pada…`, String(e.l), shs(L.filter((x) => x !== e && String(x.l) !== String(e.l)).map((x) => String(x.l)), i + 5), `${e.l}: ${e.t}. ${e.d || ""}`, 2, seed++ + i);
      if (q) out.push(q);
    });
    /* 6. Pernyataan keliru tentang istilah (mengecoh konsep yang mirip) */
    const T = (ch.terms || []).filter((t) => t[1] && t[1].length > 8 && t[1].length < 120);
    if (T.length >= 5) T.forEach((t, i) => {
      const y = T[(i + 3) % T.length];
      const wrong = `${t[0]}: ${short(y[1], 95)}`;
      const ok = shs(T.filter((x) => x !== t && x !== y), i + 11).slice(0, 3).map((x) => `${x[0]}: ${short(x[1], 95)}`);
      const q = mk(`Pernyataan yang KELIRU tentang istilah dalam bab ${ch.title} adalah…`, wrong, ok, `Keliru: ${t[0]} bukan “${y[1]}”. Yang benar, ${t[0]}: ${t[1]}`, 3, seed++ + i);
      if (q) out.push(q);
    });
    /* buang duplikat */
    const seen = new Set();
    return out.filter((q) => { const k = q && q.q + q.o[q.a]; return q && new Set(q.o).size === q.o.length && !seen.has(k) && seen.add(k); });
  };

  CONTENT.chapters.forEach((ch) => { ch.xq = CONTENT.bankOf(ch); });
  CONTENT.bankCount = (ch) => (ch.quiz || []).length + (ch.tq || []).length + (ch.hots || []).length + (ch.xq || []).length;
})();
