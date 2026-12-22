/* =========================================================
   IPSeru! — 📤 "Materiku": bab buatan pengguna dari file yang diunggah
   Dimuat SEBELUM content-glos.js agar bab unggahan ikut diproses sama
   seperti bab bawaan (glosarium, soal istilah, bank soal, game).
   Data disimpan di perangkat (localStorage "ipseru-materiku").
   ========================================================= */
(function () {
  const KEY = "ipseru-materiku";
  const SUB = { id: "materiku", name: "Materiku", icon: "📤", color: "#0ea5e9", desc: "Materi & soal yang kamu unggah sendiri (PDF, Word, PowerPoint, teks), langsung jadi permainan." };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]") || []; } catch { return []; } };
  function ensureSub() { if (!CONTENT.subjects.some((s) => s.id === SUB.id)) CONTENT.subjects.push(SUB); }
  function add(def) {
    if (!def || !/^u[a-z0-9]{3,16}$/.test(def.id) || CONTENT.chapters.some((c) => c.id === def.id)) return null;
    ensureSub();
    CONTENT.add(Object.assign({}, def, { sub: SUB.id, khas: def.khas || "galisitus" }));
    const ch = CONTENT.chapters.find((c) => c.id === def.id);
    if (ch) { ch.user = true; ch.src = def.src || ""; ch.kelas = 0; }
    return ch;
  }
  /* Untuk bab yang ditambahkan setelah halaman dimuat (mis. diterima dari host online) */
  function derive(ch) {
    const short = (s) => { s = String(s); return s.length > 90 ? s.slice(0, 87).replace(/\s+\S*$/, "") + "…" : s; };
    const T = (ch.terms || []).filter((t) => t[0] && t[1]);
    if ((!ch.match || ch.match.length < 6) && T.length >= 6) ch.match = T.slice(0, 10).map(([a, b]) => [a, short(b)]);
    if (!ch.words && T.length >= 10) ch.words = T.map(([a, b]) => [a, short(b)]);
    if (!ch.events || !ch.events.length) ch.events = T.slice(0, 8).map(([a, d], i) => i % 2 === 0 ? { t: `Kamu bisa menjelaskan “${a}” dengan contoh nyata.`, m: 2, l: `${a}: ${d}` } : { t: `Kamu tertukar antara “${a}” dan “${T[(i + 1) % T.length][0]}”.`, m: -1, l: `${a}: ${d}` });
    if (!ch.pairs || !ch.pairs.length) ch.pairs = T.length >= 2 ? [[T[0][0], T[1][0], `${T[0][0]}: ${T[0][1]}. ${T[1][0]}: ${T[1][1]}.`]] : [];
    ch.tq = ch.tq || [];
    try { if (CONTENT.bankOf) ch.xq = CONTENT.bankOf(ch); } catch { ch.xq = []; }
    return ch;
  }
  load().forEach(add);
  window.UserCh = {
    KEY, SUB, load, save: (list) => localStorage.setItem(KEY, JSON.stringify(list)),
    has: (id) => /^u[a-z0-9]{3,16}$/.test(String(id || "")),
    def: (id) => load().find((d) => d.id === id) || null,
    live(def) { const ch = add(def); return ch ? derive(ch) : CONTENT.chapters.find((c) => c.id === def.id); }
  };
})();
