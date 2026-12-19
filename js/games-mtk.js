/* =========================================================
   IPSeru! — Matematika: 24 mini game khas (satu per bab)
   Soal dibangkitkan acak sehingga tidak pernah habis, dan makin
   sulit tiap ronde (🟢 → 🟡 → 🔴). Semua game bisa dimainkan
   sendiri, bergiliran di 1 perangkat, online, atau melawan bot.
   Jenis interaksi: ketik angka (keypad), pilihan ganda, klik titik
   pada bidang koordinat, pilih semua yang benar, susun urutan,
   dan isi matriks.
   ========================================================= */
(function () {
  const { isHostAct, can, waitMsg, botRand, botSpeed, hostOK, timer, board, layout, finalPyr, bindClicks, parseNum, tot } = GK;
  const esc = U.esc;

  /* ---------- utilitas acak & format ---------- */
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const nz = (a, b) => { let v; do v = ri(a, b); while (!v); return v; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const MN = "−";
  const fmtN = (n) => (Number.isInteger(n) ? n.toLocaleString("id-ID") : String(+n.toFixed(4)).replace(".", ","));
  const n2 = (n) => { n += 0; return n < 0 ? MN + fmtN(-n) : fmtN(n); };
  /* bentuk linear banyak variabel: linE([2, -1], ["x", "y"]) → "2x − y" */
  const linE = (cs, vs) => { let s = ""; cs.forEach((c, i) => { if (!c) return; const a = Math.abs(c); s += s ? (c < 0 ? ` ${MN} ` : " + ") : c < 0 ? MN : ""; s += (a === 1 ? "" : fmtN(a)) + vs[i]; }); return s || "0"; };
  const fr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; return d === 1 ? n2(n) : `${n < 0 ? MN : ""}${Math.abs(n)}/${d}`; };
  const sg = (n) => (n < 0 ? ` ${MN} ${fmtN(-n)}` : ` + ${fmtN(n)}`);
  const P = (b, e) => `${b}<sup>${e}</sup>`;
  const sub = (s) => `<sub>${s}</sub>`;
  const fracH = (a, b) => `<span class="mfr"><span>${a}</span><span>${b}</span></span>`;
  const rp = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");
  const pt = (p) => `(${n2(p[0])}, ${n2(p[1])})`;
  function poly(cs, v = "x") {
    const deg = cs.length - 1; let s = "";
    cs.forEach((c, i) => {
      if (!c) return;
      const p = deg - i, a = Math.abs(c), co = a === 1 && p > 0 ? "" : fmtN(a), vv = p === 0 ? "" : p === 1 ? v : `${v}<sup>${p}</sup>`;
      s += s ? (c < 0 ? ` ${MN} ` : " + ") : c < 0 ? MN : ""; s += co + vv;
    });
    return s || "0";
  }
  const pv = (cs, x) => cs.reduce((s, c) => s * x + c, 0);
  const pmul = (p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => (r[i + j] += a * b))); return r; };
  const der = (cs) => cs.slice(0, -1).map((c, i) => c * (cs.length - 1 - i));
  const xm = (h, v = "x") => (h === 0 ? v : h > 0 ? `(${v} ${MN} ${h})` : `(${v} + ${-h})`);
  function sq(N) { let k = 1, m = N; for (let f = 2; f * f <= m; f++) while (m % (f * f) === 0) { m /= f * f; k *= f; } return [k, m]; }
  /* (p/q)·√N disederhanakan → teks */
  function rootStr(p, q, N, unit = "") {
    if (N === 0 || p === 0) return "0" + unit;
    const [k, m] = sq(N); p *= k; const g = gcd(p, q); p /= g; q /= g;
    if (m === 1) return fr(p, q) + unit;
    const co = q === 1 ? (p === 1 ? "" : String(p)) : `${p}/${q} `;
    return `${co}√${m}${unit}`;
  }
  function mc(q, right, wrongs, ex, extra) {
    right = String(right);
    const w = U.shuffle([...new Set(wrongs.map(String))].filter((x) => x !== right)).slice(0, 3);
    const o = U.shuffle([right, ...w]);
    return { k: "mc", q, o, a: o.indexOf(right), ex, ...(extra || {}) };
  }
  const num = (q, a, ex, extra) => ({ k: "num", q, a, ex, ...(extra || {}) });
  const plot = (q, a, g, draw, after, ex, extra) => ({ k: "plot", q, a, g, draw, after, ex, ...(extra || {}) });
  const C = (n, r) => { if (r < 0 || r > n) return 0; let s = 1; for (let i = 1; i <= r; i++) s = (s * (n - r + i)) / i; return Math.round(s); };
  const F = (n) => (n <= 1 ? 1 : n * F(n - 1));
  const Pm = (n, r) => F(n) / F(n - r);

  /* =========================================================
     GENERATOR SOAL PER GAME  — gen(lv) → teka-teki (JSON murni)
     ========================================================= */
  const GEN = {};

  /* 🚀 Roket Pangkat — eksponen & logaritma */
  GEN.mroket = (lv) => {
    const t = ri(0, 2);
    if (lv === 1) {
      if (t === 0) { const a = pick([2, 3, 5, 7]), m = ri(2, 7), n = ri(2, 6), k = ri(1, 5); return num(`${P(a, m)} × ${P(a, n)} ÷ ${P(a, k)} = ${P(a, "?")}`, m + n - k, `Sifat pangkat: a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup> dan a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup>. Pangkatnya ${m} + ${n} − ${k} = <b>${m + n - k}</b>.`); }
      if (t === 1) { const a = pick([2, 3]), m = ri(2, 3), n = ri(2, 3), r = m * n - ri(1, 2); return num(`Nilai dari ${P(`(${P(a, m)})`, n)} ÷ ${P(a, r)} adalah…`, a ** (m * n - r), `(a<sup>m</sup>)<sup>n</sup> = a<sup>m·n</sup> = ${P(a, m * n)}. Dibagi ${P(a, r)} menjadi ${P(a, m * n - r)} = <b>${a ** (m * n - r)}</b>.`); }
      const a = pick([2, 3, 4, 5, 10]), k = ri(1, 3); return num(`Nilai dari ${P(a, `${MN}${k}`)} adalah… (boleh ditulis pecahan, mis. 1/8)`, 1 / a ** k, `Pangkat negatif: a<sup>−n</sup> = 1/a<sup>n</sup>, jadi ${P(a, MN + k)} = <b>1/${a ** k}</b>.`, { at: `1/${a ** k}` });
    }
    if (lv === 2) {
      if (t === 0) {
        const B = pick([2, 3, 4, 5]), x0 = ri(1, 4), q = ri(-1, 2), e = x0 + q;
        if (e < 1 || B ** e > 5000) return GEN.mroket(2);
        return num(`Tentukan x jika ${P(B, `x ${q < 0 ? MN : "+"} ${Math.abs(q)}`)} = ${fmtN(B ** e)}`, x0, `${fmtN(B ** e)} = ${P(B, e)}, sehingga x ${q < 0 ? MN : "+"} ${Math.abs(q)} = ${e} → x = <b>${x0}</b>.`);
      }
      if (t === 1) { const b = pick([2, 3, 5]), k = ri(2, 6), neg = Math.random() < 0.3, N = neg ? `1/${b ** k}` : fmtN(b ** k); return num(`Nilai ${P("", b)}log ${N} = …`, neg ? -k : k, `${N} = ${P(b, neg ? MN + k : k)}, dan <sup>a</sup>log a<sup>n</sup> = n. Jadi hasilnya <b>${neg ? MN : ""}${k}</b>.`); }
      const b = pick([2, 3]), k = ri(2, 4), r = pick(b === 2 ? [3, 5, 7] : [2, 5, 7]);
      return num(`${P("", b)}log ${b ** k * r} ${MN} ${P("", b)}log ${r} = …`, k, `<sup>a</sup>log x − <sup>a</sup>log y = <sup>a</sup>log (x/y) = ${P("", b)}log ${b ** k} = <b>${k}</b>.`);
    }
    if (t === 0) {
      for (let g = 0; g < 50; g++) {
        const b = pick([2, 3]), s1 = ri(1, 3), s2 = ri(1, 3), p = ri(-2, 3), q = ri(-2, 3);
        if (s1 === s2) continue; const xn = s2 * q - s1 * p, xd = s1 - s2; if (xn % xd) continue; const x = xn / xd;
        const B1 = b ** s1, B2 = b ** s2;
        return num(`Tentukan x jika ${P(B1, `x ${p < 0 ? MN : "+"} ${Math.abs(p)}`)} = ${P(B2, `x ${q < 0 ? MN : "+"} ${Math.abs(q)}`)}`, x, `Samakan basis: ${B1} = ${P(b, s1)}, ${B2} = ${P(b, s2)}. Maka ${s1}(x ${p < 0 ? MN : "+"} ${Math.abs(p)}) = ${s2}(x ${q < 0 ? MN : "+"} ${Math.abs(q)}) → ${s1 - s2}x = ${xn} → x = <b>${n2(x)}</b>.`);
      }
    }
    if (t === 1) { const b = pick([2, 3, 5]), n = pick([2, 3]), m = ri(1, 3), neg = Math.random() < 0.3, base = b ** n; if (base ** (m / n) > 200) return GEN.mroket(3); return num(`Nilai dari ${P(base, `${neg ? MN : ""}${m}/${n}`)} adalah…`, neg ? 1 / b ** m : b ** m, `${base} = ${P(b, n)}, jadi ${P(base, `${neg ? MN : ""}${m}/${n}`)} = ${P(b, `${neg ? MN : ""}${m}`)} = <b>${neg ? "1/" + b ** m : b ** m}</b>.`, { at: neg ? `1/${b ** m}` : String(b ** m) }); }
    const a = pick([2, 3]), b = pick([5, 7, 6]), k = ri(2, 5);
    return num(`${P("", a)}log ${b} × ${P("", b)}log ${fmtN(a ** k)} = …`, k, `Sifat berantai: <sup>a</sup>log b × <sup>b</sup>log c = <sup>a</sup>log c. Jadi ${P("", a)}log ${fmtN(a ** k)} = <b>${k}</b>.`);
  };

  /* 🧱 Menara Pola — barisan & deret */
  GEN.mmenara = (lv) => {
    const t = ri(0, 1);
    if (lv === 1) {
      if (t === 0) { const a = ri(-5, 20), b = nz(-6, 9), h = ri(1, 4), s = [0, 1, 2, 3, 4].map((i) => a + i * b); return num(`Lengkapi barisan: ${s.map((v, i) => (i === h ? "☐" : n2(v))).join(", ")}`, s[h], `Barisan aritmetika dengan beda b = ${n2(b)}. Suku yang hilang = <b>${n2(s[h])}</b>.`); }
      const a = ri(1, 5), r = pick([2, 3, -2]), h = ri(2, 4), s = [0, 1, 2, 3, 4].map((i) => a * r ** i);
      return num(`Lengkapi barisan: ${s.map((v, i) => (i === h ? "☐" : n2(v))).join(", ")}`, s[h], `Barisan geometri dengan rasio r = ${n2(r)} (setiap suku dikali ${n2(r)}). Suku yang hilang = <b>${n2(s[h])}</b>.`);
    }
    if (lv === 2) {
      const k = ri(0, 2);
      if (k === 0) { const b = nz(-5, 7), a = ri(-10, 15), p = ri(2, 5), q = p + ri(2, 5), n = ri(12, 30), up = a + (p - 1) * b, uq = a + (q - 1) * b; return num(`Barisan aritmetika: U${sub(p)} = ${n2(up)} dan U${sub(q)} = ${n2(uq)}. Tentukan U${sub(n)}.`, a + (n - 1) * b, `b = (U${sub(q)} − U${sub(p)})/(${q} − ${p}) = ${n2(b)}; a = U${sub(p)} − ${p - 1}b = ${n2(a)}. U${sub(n)} = a + ${n - 1}b = <b>${n2(a + (n - 1) * b)}</b>.`); }
      if (k === 1) { const a = ri(1, 9), b = ri(2, 6), n = pick([10, 12, 15, 20, 25]), S = (n * (2 * a + (n - 1) * b)) / 2; return num(`Jumlah ${n} suku pertama deret ${a} + ${a + b} + ${a + 2 * b} + … adalah…`, S, `S${sub("n")} = n/2 (2a + (n−1)b) = ${n}/2 × (${2 * a} + ${(n - 1) * b}) = <b>${fmtN(S)}</b>.`); }
      const a = ri(1, 5), r = pick([2, 3]), n = r === 2 ? ri(6, 10) : ri(4, 7);
      return num(`Barisan geometri ${a}, ${a * r}, ${a * r * r}, … Suku ke-${n} adalah…`, a * r ** (n - 1), `U${sub("n")} = a·r<sup>n−1</sup> = ${a} × ${P(r, n - 1)} = <b>${fmtN(a * r ** (n - 1))}</b>.`);
    }
    const k = ri(0, 2);
    if (k === 0) { const [p, q] = pick([[1, 2], [1, 3], [2, 3], [-1, 2], [1, 4], [3, 4]]), a = q * q * ri(1, 4); return num(`Jumlah tak hingga deret ${n2(a)} + ${n2((a * p) / q)} + ${n2((a * p * p) / (q * q))} + … adalah…`, (a * q) / (q - p), `Rasio r = ${fr(p, q)} (|r| < 1, deret konvergen). S∞ = a/(1 − r) = ${a}/(1 − ${fr(p, q)}) = <b>${fr(a * q, q - p)}</b>.`, { at: fr(a * q, q - p) }); }
    if (k === 1) { const b = ri(2, 7), m = ri(3, 9), s = ri(1, 20), e = s + (m + 1) * b; return num(`Di antara ${s} dan ${e} disisipkan ${m} bilangan sehingga terbentuk barisan aritmetika. Beda barisan baru adalah…`, b, `Setelah disisipi ${m} bilangan, ada ${m + 1} "lompatan" dari ${s} ke ${e}. b′ = (${e} − ${s})/(${m} + 1) = <b>${b}</b>.`); }
    const m = pick([3, 4, 6, 7, 9]), L = ri(10, 30), H = ri(80, 150), a = Math.ceil(L / m) * m, z = Math.floor(H / m) * m, n = (z - a) / m + 1;
    return num(`Jumlah semua bilangan kelipatan ${m} antara ${L} dan ${H} adalah…`, (n * (a + z)) / 2, `Suku pertama ${a}, suku terakhir ${z}, banyak suku n = (${z} − ${a})/${m} + 1 = ${n}. S = n/2 (a + U${sub("n")}) = ${n}/2 × ${a + z} = <b>${fmtN((n * (a + z)) / 2)}</b>.`);
  };

  /* 🛒 Belanja Rahasia — sistem persamaan linear */
  const ITEMS = [["🍎", "apel"], ["🥛", "susu"], ["🍞", "roti"], ["🧃", "jus"], ["🍫", "cokelat"], ["🥚", "telur"], ["🍌", "pisang"]];
  GEN.mbelanja = (lv) => {
    if (lv === 1) {
      for (;;) {
        const [I, J] = U.shuffle(ITEMS), x = ri(2, 15), y = ri(2, 15), a1 = ri(1, 3), b1 = ri(1, 3), a2 = ri(1, 3), b2 = ri(1, 3);
        if (a1 * b2 - a2 * b1 === 0 || x === y) continue;
        const ask = Math.random() < 0.5, it = ask ? I : J, v = (ask ? x : y) * 1000;
        const row = (a, b) => `${a > 1 ? a + " " : ""}${I[0]} + ${b > 1 ? b + " " : ""}${J[0]} = ${rp((a * x + b * y) * 1000)}`;
        return num(`Di kantin: <div class="mlist">${row(a1, b1)}<br>${row(a2, b2)}</div>Berapa harga 1 ${it[0]} ${it[1]}? (ketik angka rupiah)`, v, `Eliminasi salah satu barang: harga ${I[0]} = ${rp(x * 1000)} dan ${J[0]} = ${rp(y * 1000)}. Jawaban: <b>${rp(v)}</b>.`, { at: rp(v) });
      }
    }
    if (lv === 2) {
      for (;;) {
        const x = ri(-5, 8), y = ri(-5, 8), a1 = nz(-4, 5), b1 = nz(-4, 5), a2 = nz(-4, 5), b2 = nz(-4, 5);
        if (a1 * b2 - a2 * b1 === 0) continue;
        const ask = pick([["x", x], ["y", y], ["x + y", x + y], ["2x − y", 2 * x - y], ["x · y", x * y]]);
        return num(`<div class="mlist">${linE([a1, b1], ["x", "y"])} = ${n2(a1 * x + b1 * y)}<br>${linE([a2, b2], ["x", "y"])} = ${n2(a2 * x + b2 * y)}</div>Nilai ${ask[0]} = …`, ask[1], `Penyelesaian sistem: x = ${n2(x)}, y = ${n2(y)} (eliminasi/substitusi). Maka ${ask[0]} = <b>${n2(ask[1])}</b>.`);
      }
    }
    if (Math.random() < 0.5) {
      const [I, J, K] = U.shuffle(ITEMS), x = ri(2, 12), y = ri(2, 12), z = ri(2, 12);
      return num(`Tiga paket belanja: <div class="mlist">${I[0]} + ${J[0]} = ${rp((x + y) * 1000)}<br>${J[0]} + ${K[0]} = ${rp((y + z) * 1000)}<br>${I[0]} + ${K[0]} = ${rp((x + z) * 1000)}</div>Berapa harga ${I[0]} + ${J[0]} + ${K[0]} sekaligus?`, (x + y + z) * 1000, `Jumlahkan ketiga persamaan: 2(${I[0]} + ${J[0]} + ${K[0]}) = ${rp(2 * (x + y + z) * 1000)}, jadi totalnya <b>${rp((x + y + z) * 1000)}</b>.`, { at: rp((x + y + z) * 1000) });
    }
    for (;;) {
      const s = [ri(-3, 5), ri(-3, 5), ri(-3, 5)], A = [0, 1, 2].map(() => [nz(-3, 3), nz(-3, 3), nz(-3, 3)]);
      const det = A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
      if (!det) continue;
      const eq = (r) => `${linE(r, ["x", "y", "z"])} = ${n2(r[0] * s[0] + r[1] * s[1] + r[2] * s[2])}`;
      const ask = pick([["x", 0], ["y", 1], ["z", 2]]);
      return num(`<div class="mlist">${A.map(eq).join("<br>")}</div>Nilai ${ask[0]} = …`, s[ask[1]], `Dengan eliminasi bertahap diperoleh x = ${n2(s[0])}, y = ${n2(s[1])}, z = ${n2(s[2])}. Jadi ${ask[0]} = <b>${n2(s[ask[1]])}</b>.`);
    }
  };

  /* 📏 Patroli Garis Bilangan — pertidaksamaan & nilai mutlak (pilih semua bilangan bulat penyelesaian) */
  GEN.mpatroli = (lv) => {
    const xs = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];
    const OPS = [["<", (a, b) => a < b], ["≤", (a, b) => a <= b], [">", (a, b) => a > b], ["≥", (a, b) => a >= b]];
    const mk = (q, f, ex) => { const ans = xs.map((x, i) => (f(x) ? i : -1)).filter((i) => i >= 0); if (!ans.length || ans.length === xs.length) return null; return { k: "multi", q: q + `<div class="muted small">Pilih SEMUA bilangan bulat dari −6 sampai 6 yang memenuhi.</div>`, it: xs.map(n2), a: ans, ex }; };
    for (;;) {
      let r = null;
      if (lv === 1) {
        const a = nz(-4, 4), b = ri(-8, 8), c = ri(-8, 8), [o, f] = pick(OPS);
        const flip = a < 0, o2 = flip ? { "<": ">", "≤": "≥", ">": "<", "≥": "≤" }[o] : o;
        r = mk(`${poly([a, b])} ${o} ${n2(c)}`, (x) => f(a * x + b, c), `${poly([a, 0])} ${o} ${n2(c - b)} → x ${o2} ${fr(c - b, a)}${flip ? " (tanda dibalik karena dibagi bilangan negatif)" : ""}.`);
      } else if (lv === 2) {
        const r1 = ri(-5, 4), r2 = ri(r1 + 1, 5), [o, f] = pick(OPS), cs = [1, -(r1 + r2), r1 * r2];
        const inside = o === "<" || o === "≤";
        r = mk(`${poly(cs)} ${o} 0`, (x) => f(pv(cs, x), 0), `Faktorkan: ${xm(r1)}${xm(r2)} ${o} 0, pembuat nol x = ${n2(r1)} dan x = ${n2(r2)}. Karena ${inside ? "≤/< 0, daerahnya di ANTARA" : "≥/> 0, daerahnya di LUAR"} kedua akar: ${inside ? `${n2(r1)} ${o === "<" ? "<" : "≤"} x ${o === "<" ? "<" : "≤"} ${n2(r2)}` : `x ${o === ">" ? "<" : "≤"} ${n2(r1)} atau x ${o === ">" ? ">" : "≥"} ${n2(r2)}`}.`);
      } else if (Math.random() < 0.6) {
        const a = pick([1, 2]), b = ri(-4, 4), c = ri(1, 7), [o, f] = pick(OPS), inside = o === "<" || o === "≤";
        r = mk(`|${poly([a, b])}| ${o} ${c}`, (x) => f(Math.abs(a * x + b), c), `|u| ${inside ? "<" : ">"} c berarti ${inside ? `−c ${o === "<" ? "<" : "≤"} u ${o === "<" ? "<" : "≤"} c` : `u ${o === ">" ? "<" : "≤"} −c atau u ${o === ">" ? ">" : "≥"} c`}. Di sini u = ${poly([a, b])} dan c = ${c}.`);
      } else {
        const p = ri(-5, 5), q = ri(-5, 5), [o, f] = pick(OPS);
        if (p === q) continue;
        r = mk(`${fracH(xm(p).replace(/^\(|\)$/g, ""), xm(q).replace(/^\(|\)$/g, ""))} ${o} 0`, (x) => x !== q && f((x - p) / (x - q), 0), `Pembuat nol pembilang x = ${n2(p)}, penyebut x = ${n2(q)}. Uji tanda tiap daerah; x = ${n2(q)} TIDAK pernah ikut karena penyebut tidak boleh nol.`);
      }
      if (r) return r;
    }
  };

  /* 🏀 Tembak Parabola — persamaan & fungsi kuadrat */
  GEN.mparabola = (lv) => {
    const g = [-6, 6, -8, 8];
    for (;;) {
      if (lv === 1) {
        const h = ri(-4, 4), k = ri(-6, 6), s = pick([1, -1]), cs = [s, -2 * s * h, s * h * h + k];
        return plot(`Klik titik PUNCAK parabola<div class="mexpr">y = ${s < 0 ? MN : ""}${h ? xm(h) : "x"}<sup>2</sup>${k ? sg(k) : ""}</div>`, [h, k], g, [], [{ t: "fn", c: cs }], `Bentuk y = a(x − h)² + k punya puncak (h, k) = <b>${pt([h, k])}</b>. ${s < 0 ? "a < 0 → terbuka ke bawah (puncak = titik maksimum)." : "a > 0 → terbuka ke atas (puncak = titik minimum)."}`);
      }
      if (lv === 2) {
        if (Math.random() < 0.5) { const h = ri(-4, 4), k = ri(-7, 3), cs = [1, -2 * h, h * h + k]; return plot(`Klik titik PUNCAK grafik<div class="mexpr">y = ${poly(cs)}</div>`, [h, k], g, [], [{ t: "fn", c: cs }], `x<sub>p</sub> = −b/2a = ${n2(-cs[1])}/2 = ${n2(h)}; y<sub>p</sub> = f(${n2(h)}) = ${n2(k)}. Puncak <b>${pt([h, k])}</b>.`); }
        const r1 = ri(-5, 4), r2 = ri(r1 + 1, 5), right = Math.random() < 0.5, cs = [1, -(r1 + r2), r1 * r2], ans = [right ? r2 : r1, 0];
        if (Math.abs(r1 * r2) > 8) continue;
        return plot(`Klik titik potong grafik dengan sumbu-x yang paling ${right ? "KANAN" : "KIRI"}<div class="mexpr">y = ${poly(cs)}</div>`, ans, g, [], [{ t: "fn", c: cs }], `Faktorkan: y = ${xm(r1)}${xm(r2)}. Titik potong sumbu-x: x = ${n2(r1)} dan x = ${n2(r2)}. Jawaban <b>${pt(ans)}</b>.`);
      }
      const a = pick([2, -2, -1, 3]), h = ri(-3, 3), k = ri(-7, 7), cs = [a, -2 * a * h, a * h * h + k];
      if (Math.abs(cs[2]) > 30) continue;
      if (Math.random() < 0.5) return plot(`Klik titik PUNCAK grafik<div class="mexpr">f(x) = ${poly(cs)}</div>`, [h, k], g, [], [{ t: "fn", c: cs }], `x<sub>p</sub> = −b/2a = ${n2(-cs[1])}/${n2(2 * a)} = ${n2(h)}; y<sub>p</sub> = f(${n2(h)}) = ${n2(k)} (atau −D/4a). Puncak <b>${pt([h, k])}</b>; nilai ${a > 0 ? "minimum" : "maksimum"} fungsi = ${n2(k)}.`);
      const D = cs[1] ** 2 - 4 * cs[0] * cs[2];
      return mc(`Fungsi <span class="mexpr">f(x) = ${poly(cs)}</span>. Pernyataan yang BENAR adalah…`, D > 0 ? "Memotong sumbu-x di dua titik" : D === 0 ? "Menyinggung sumbu-x" : "Tidak memotong sumbu-x", ["Memotong sumbu-x di dua titik", "Menyinggung sumbu-x", "Tidak memotong sumbu-x", a > 0 ? "Memiliki nilai maksimum" : "Memiliki nilai minimum"], `Diskriminan D = b² − 4ac = ${n2(cs[1] ** 2)} − ${n2(4 * cs[0] * cs[2])} = ${n2(D)}. D ${D > 0 ? "> 0 → dua titik potong" : D === 0 ? "= 0 → menyinggung" : "< 0 → tidak memotong"}. Selain itu a ${a > 0 ? "> 0 → punya nilai MINIMUM" : "< 0 → punya nilai MAKSIMUM"}.`);
    }
  };

  /* 📐 Menara Pengintai — trigonometri */
  const TV = [["0", 0], ["½", 0.5], ["½√2", Math.SQRT1_2], ["½√3", Math.sqrt(3) / 2], ["1", 1], ["√3", Math.sqrt(3)], ["⅓√3", Math.sqrt(3) / 3], ["2", 2]];
  const exact = (v) => { if (!Number.isFinite(v) || Math.abs(v) > 1e6) return "tak terdefinisi"; const f = TV.find(([, x]) => Math.abs(Math.abs(v) - x) < 1e-9); return f ? (v < -1e-12 ? MN : "") + f[0] : String(+v.toFixed(3)); };
  const TPOOL = ["0", "½", "½√2", "½√3", "1", "√3", "⅓√3", "−½", "−½√2", "−½√3", "−1", "−√3", "−⅓√3"];
  GEN.mpengintai = (lv) => {
    const fn = pick([["sin", Math.sin], ["cos", Math.cos], ["tan", Math.tan]]);
    if (lv === 1) {
      if (Math.random() < 0.6) { const d = pick([0, 30, 45, 60, 90]); if (fn[0] === "tan" && d === 90) return GEN.mpengintai(1); const v = exact(fn[1]((d * Math.PI) / 180)); return mc(`Nilai ${fn[0]} ${d}° adalah…`, v, TPOOL.slice(0, 7), `Sudut istimewa: ${fn[0]} ${d}° = <b>${v}</b>. Ingat segitiga siku-siku 30-60-90 (sisi 1 : √3 : 2) dan 45-45-90 (sisi 1 : 1 : √2).`); }
      const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10]]), w = pick([["sin", a, c, "depan/miring"], ["cos", b, c, "samping/miring"], ["tan", a, b, "depan/samping"]]);
      return mc(`Segitiga ABC siku-siku di C dengan BC = ${a}, AC = ${b}, AB = ${c}. Nilai ${w[0]} A = …`, fr(w[1], w[2]), [fr(a, c), fr(b, c), fr(a, b), fr(b, a), fr(c, a)], `Dari sudut A: sisi depan = BC = ${a}, samping = AC = ${b}, miring = AB = ${c}. ${w[0]} A = ${w[3]} = <b>${fr(w[1], w[2])}</b>.`);
    }
    if (lv === 2) {
      const base = pick([30, 45, 60]), d = pick([90 + base, 180 - base, 180 + base, 360 - base, 270 - base].filter((x) => x % 90)), v = exact(fn[1]((d * Math.PI) / 180));
      const q = d < 90 ? 1 : d < 180 ? 2 : d < 270 ? 3 : 4;
      return mc(`Nilai ${fn[0]} ${d}° adalah…`, v, TPOOL, `${d}° ada di kuadran ${["", "I", "II", "III", "IV"][q]} (yang positif: ${["", "semua", "sin", "tan", "cos"][q]}). Sudut acuannya ${Math.min(...[d % 180, 180 - (d % 180)])}°, jadi ${fn[0]} ${d}° = <b>${v}</b>.`);
    }
    const k = ri(0, 2);
    if (k === 0) {
      const th = pick([30, 45, 60]), d = 3 * ri(4, 20), ans = th === 45 ? `${d} m` : th === 60 ? `${d}√3 m` : `${d / 3}√3 m`;
      return mc(`Dari titik berjarak ${d} m dari kaki menara, puncak menara terlihat dengan sudut elevasi ${th}°. Tinggi menara adalah…`, ans, [`${d} m`, `${d}√3 m`, `${d / 3}√3 m`, `${d}√2 m`, `${d / 2} m`, `${d / 2}√3 m`, `${2 * d} m`], `tan ${th}° = tinggi/jarak → tinggi = ${d} × tan ${th}° = ${d} × ${exact(Math.tan((th * Math.PI) / 180))} = <b>${ans}</b>.`);
    }
    if (k === 1) {
      const [a, b, c, C0] = pick([[3, 8, 7, 60], [5, 8, 7, 60], [7, 15, 13, 60], [5, 21, 19, 60], [3, 5, 7, 120], [7, 8, 13, 120], [6, 10, 14, 120], [5, 16, 19, 120]]);
      return mc(`Pada segitiga ABC, BC = ${a} cm, AC = ${b} cm, dan ∠C = ${C0}°. Panjang AB = …`, `${c} cm`, [`${c + 1} cm`, `${c - 1} cm`, `${c + 2} cm`, `√${a * a + b * b} cm`, `${a + b - c} cm`], `Aturan kosinus: AB² = ${a}² + ${b}² − 2·${a}·${b}·cos ${C0}° = ${a * a + b * b} ${C0 === 60 ? MN : "+"} ${a * b} = ${c * c}, jadi AB = <b>${c} cm</b>.`);
    }
    const a = ri(4, 12), b = 2 * ri(2, 8), C0 = pick([30, 150, 90]), L = (a * b) / (C0 === 90 ? 2 : 4);
    return num(`Segitiga dengan dua sisi ${a} cm dan ${b} cm yang mengapit sudut ${C0}°. Luasnya (cm²) = …`, L, `L = ½ · a · b · sin C = ½ × ${a} × ${b} × ${C0 === 90 ? "1" : "½"} = <b>${fmtN(L)}</b> cm².`);
  };

  /* 🧭 Navigasi Kapal — vektor */
  GEN.mnavigasi = (lv) => {
    const g = [-6, 6, -6, 6], inR = (p) => Math.abs(p[0]) <= 6 && Math.abs(p[1]) <= 6;
    for (;;) {
      const u = [nz(-4, 4), ri(-4, 4)], v = [ri(-4, 4), nz(-4, 4)];
      if (lv <= 2) {
        const [k1, k2, nm] = lv === 1 ? pick([[1, 1, "u + v"], [1, -1, "u − v"]]) : pick([[2, 1, "2u + v"], [2, -1, "2u − v"], [1, -2, "u − 2v"], [-1, 2, "−u + 2v"]]);
        const r = [k1 * u[0] + k2 * v[0], k1 * u[1] + k2 * v[1]];
        if (!inR(r) || (r[0] === 0 && r[1] === 0)) continue;
        return plot(`Kapal berangkat dari pelabuhan O(0, 0) mengikuti vektor <b>${nm}</b>. Klik titik tujuannya.<div class="mexpr">u = ${pt(u)}, v = ${pt(v)}</div>`, r, g, [{ t: "vec", a: [0, 0], b: u, l: "u", c: "#2563eb" }, { t: "vec", a: [0, 0], b: v, l: "v", c: "#d97706" }], [{ t: "vec", a: [0, 0], b: r, l: nm, c: "#16a34a" }], `${nm} = (${k1}·${n2(u[0])} ${k2 < 0 ? MN : "+"} ${Math.abs(k2)}·${n2(v[0])}, ${k1}·${n2(u[1])} ${k2 < 0 ? MN : "+"} ${Math.abs(k2)}·${n2(v[1])}) = <b>${pt(r)}</b>. Komponen vektor dijumlahkan per sumbu.`);
      }
      const A = [ri(-6, 6), ri(-6, 6)], [m, n] = pick([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1]]), B = [A[0] + (m + n) * ri(-2, 2), A[1] + (m + n) * ri(-2, 2)];
      if (!inR(B) || (A[0] === B[0] && A[1] === B[1])) continue;
      const Pp = [(n * A[0] + m * B[0]) / (m + n), (n * A[1] + m * B[1]) / (m + n)];
      return plot(`Titik P terletak pada ruas AB dengan AP : PB = ${m} : ${n}. Klik titik P.`, Pp, g, [{ t: "pt", p: A, l: "A", c: "#2563eb" }, { t: "pt", p: B, l: "B", c: "#d97706" }], [{ t: "seg", a: A, b: B, c: "#94a3b8" }], `Rumus perbandingan: P = (${n}·A + ${m}·B)/(${m} + ${n}) = (${n}·${pt(A)} + ${m}·${pt(B)})/${m + n} = <b>${pt(Pp)}</b>.`);
    }
  };

  /* 📊 Detektif Data — statistika */
  GEN.mdetektif = (lv) => {
    const srt = (d) => d.slice().sort((a, b) => a - b), sum = (d) => d.reduce((s, x) => s + x, 0);
    if (lv === 1) {
      const k = ri(0, 3), n = pick([5, 6, 7]);
      let d = Array.from({ length: n }, () => ri(2, 10));
      if (k === 0) { const r = sum(d) % n; d[n - 1] += r ? n - r : 0; if (d[n - 1] > 12) return GEN.mdetektif(1); return num(`Data: ${U.shuffle(d).join(", ")}. Rata-ratanya adalah…`, sum(d) / n, `Rata-rata = jumlah/banyak data = ${sum(d)}/${n} = <b>${sum(d) / n}</b>.`); }
      if (k === 1) { const mo = ri(2, 10); d = d.filter((x) => x !== mo).slice(0, n - 3).concat([mo, mo, mo]); const c = {}; d.forEach((x) => (c[x] = (c[x] || 0) + 1)); if (Object.values(c).filter((v) => v >= 3).length > 1) return GEN.mdetektif(1); return num(`Data: ${U.shuffle(d).join(", ")}. Modusnya adalah…`, mo, `Modus = nilai yang paling sering muncul: ${mo} muncul ${c[mo]} kali. Jawaban <b>${mo}</b>.`); }
      if (k === 2) return num(`Data: ${d.join(", ")}. Jangkauannya adalah…`, Math.max(...d) - Math.min(...d), `Jangkauan = data terbesar − data terkecil = ${Math.max(...d)} − ${Math.min(...d)} = <b>${Math.max(...d) - Math.min(...d)}</b>.`);
      if (n % 2 === 0) d.push(ri(2, 10));
      const s = srt(d); return num(`Data: ${d.join(", ")}. Mediannya adalah…`, s[(s.length - 1) / 2], `Urutkan dulu: ${s.join(", ")}. Data tengah (ke-${(s.length + 1) / 2}) = <b>${s[(s.length - 1) / 2]}</b>.`);
    }
    if (lv === 2) {
      const k = ri(0, 2);
      if (k === 0) { const d = Array.from({ length: pick([6, 8]) }, () => ri(50, 95)), s = srt(d), m = (s[s.length / 2 - 1] + s[s.length / 2]) / 2; return num(`Nilai ulangan: ${d.join(", ")}. Mediannya adalah…`, m, `Urutkan: ${s.join(", ")}. Banyak data genap, median = rata-rata dua data tengah = (${s[s.length / 2 - 1]} + ${s[s.length / 2]})/2 = <b>${fmtN(m)}</b>.`); }
      if (k === 1) { const n = pick([7, 11]), d = Array.from({ length: n }, () => ri(10, 60)), s = srt(d), up = Math.random() < 0.5, i = up ? (3 * (n + 1)) / 4 - 1 : (n + 1) / 4 - 1; return num(`Data: ${d.join(", ")}. Kuartil ${up ? "atas (Q₃)" : "bawah (Q₁)"} adalah…`, s[i], `Urutkan: ${s.join(", ")}. Q${up ? "₃" : "₁"} ada di data ke-${up ? "3" : ""}(n + 1)/4 = ${i + 1} → <b>${s[i]}</b>.`); }
      const n = ri(4, 9), m = ri(60, 80), m2 = m + ri(1, 4) * (Math.random() < 0.7 ? 1 : -1), x = (n + 1) * m2 - n * m;
      if (x > 100 || x < 0) return GEN.mdetektif(2);
      return num(`Rata-rata nilai ${n} siswa adalah ${m}. Setelah nilai Rina ditambahkan, rata-ratanya menjadi ${m2}. Nilai Rina adalah…`, x, `Jumlah baru − jumlah lama = ${n + 1} × ${m2} − ${n} × ${m} = ${(n + 1) * m2} − ${n * m} = <b>${x}</b>.`);
    }
    const k = ri(0, 2);
    if (k === 0) { const n1 = ri(10, 30), n2_ = ri(10, 30), m1 = ri(60, 85), M = ri(60, 85), tot_ = (n1 + n2_) * M - n1 * m1; if (tot_ % n2_) return GEN.mdetektif(3); const m2 = tot_ / n2_; if (m2 < 40 || m2 > 100) return GEN.mdetektif(3); return num(`Kelas A (${n1} siswa) rata-rata ${m1}, kelas B (${n2_} siswa) rata-rata m. Rata-rata gabungan ${M}. Nilai m = …`, m2, `Rata-rata gabungan = (n₁·x̄₁ + n₂·x̄₂)/(n₁ + n₂) → ${n1 + n2_} × ${M} = ${n1} × ${m1} + ${n2_} × m → m = (${(n1 + n2_) * M} − ${n1 * m1})/${n2_} = <b>${m2}</b>.`); }
    if (k === 1) { const n = 5, mu = ri(4, 9), dev = pick([[-2, -1, 0, 1, 2], [-3, -1, 0, 1, 3], [-2, -2, 0, 2, 2], [-4, 0, 0, 1, 3], [-3, -2, 1, 2, 2]]), d = U.shuffle(dev.map((e) => mu + e)), v = sum(dev.map((e) => e * e)) / n; return num(`Data: ${d.join(", ")}. Ragam (varians) data tersebut adalah…`, v, `Rata-rata = ${mu}. Ragam = Σ(x − x̄)²/n = (${dev.map((e) => e * e).join(" + ")})/${n} = <b>${fr(sum(dev.map((e) => e * e)), n)}</b>.`, { at: fr(sum(dev.map((e) => e * e)), n) }); }
    const xs = [4, 5, 6, 7, 8], f = xs.map(() => ri(1, 8)), N = sum(f), S = sum(xs.map((x, i) => x * f[i]));
    if (S % N) return GEN.mdetektif(3);
    return num(`Tabel frekuensi nilai:<table class="mtab"><tr><th>Nilai</th>${xs.map((x) => `<td>${x}</td>`).join("")}</tr><tr><th>f</th>${f.map((x) => `<td>${x}</td>`).join("")}</tr></table>Rata-ratanya adalah…`, S / N, `x̄ = Σf·x / Σf = ${S}/${N} = <b>${S / N}</b>.`);
  };

  /* 🎲 Kasino Kelas — peluang */
  GEN.mkasino = (lv) => {
    const die = [1, 2, 3, 4, 5, 6];
    if (lv === 1) {
      if (Math.random() < 0.5) {
        const ev = pick([["bilangan prima", (x) => [2, 3, 5].includes(x)], ["bilangan genap", (x) => x % 2 === 0], ["faktor dari 6", (x) => 6 % x === 0], ["lebih dari 4", (x) => x > 4], ["kurang dari 3", (x) => x < 3], ["kelipatan 3", (x) => x % 3 === 0]]), n = die.filter(ev[1]).length;
        return num(`Sebuah dadu dilempar sekali. Peluang muncul mata dadu ${ev[0]} adalah… (tulis pecahan, mis. 1/2)`, n / 6, `Ruang sampel {1,…,6}, n(S) = 6. Kejadian: {${die.filter(ev[1]).join(", ")}}, n(A) = ${n}. P = ${n}/6 = <b>${fr(n, 6)}</b>.`, { at: fr(n, 6) });
      }
      const r = ri(2, 8), b = ri(2, 8), h = ri(1, 6), c = pick([["merah", r], ["biru", b], ["hijau", h]]);
      return num(`Kantong berisi ${r} kelereng merah, ${b} biru, dan ${h} hijau. Diambil 1 kelereng acak. Peluang terambil kelereng ${c[0]} adalah…`, c[1] / (r + b + h), `P = ${c[1]}/${r + b + h} = <b>${fr(c[1], r + b + h)}</b>.`, { at: fr(c[1], r + b + h) });
    }
    if (lv === 2) {
      const k = ri(0, 2);
      if (k === 0) { const s = ri(3, 11), ge = Math.random() < 0.4; let n = 0; die.forEach((a) => die.forEach((b) => (n += ge ? a + b >= s : a + b === s))); return num(`Dua dadu dilempar bersamaan. Peluang jumlah mata dadu ${ge ? "paling sedikit" : "sama dengan"} ${s} adalah…`, n / 36, `n(S) = 6 × 6 = 36. Pasangan yang memenuhi ada ${n}. P = ${n}/36 = <b>${fr(n, 36)}</b>.`, { at: fr(n, 36) }); }
      if (k === 1) { const c = pick([["kartu As", 4], ["kartu hati", 13], ["kartu merah", 26], ["kartu bergambar (J, Q, K)", 12], ["kartu King merah", 2]]); return num(`Diambil 1 kartu dari 52 kartu bridge. Peluang terambil ${c[0]} adalah…`, c[1] / 52, `Ada ${c[1]} ${c[0]} dari 52 kartu. P = ${c[1]}/52 = <b>${fr(c[1], 52)}</b>.`, { at: fr(c[1], 52) }); }
      const ev = pick([["bilangan prima", 3], ["angka genap", 3], ["angka 6", 1], ["angka lebih dari 2", 4]]), N = 6 * ri(5, 30);
      return num(`Sebuah dadu dilempar ${N} kali. Frekuensi harapan muncul ${ev[0]} adalah…`, (N * ev[1]) / 6, `F<sub>h</sub> = P(A) × n = ${fr(ev[1], 6)} × ${N} = <b>${(N * ev[1]) / 6}</b>.`);
    }
    const r = ri(3, 7), b = ri(2, 6), n = r + b, k = ri(0, 2);
    if (k === 0) return num(`Kotak berisi ${r} bola merah dan ${b} bola putih. Diambil 2 bola satu per satu TANPA pengembalian. Peluang keduanya merah adalah…`, (r * (r - 1)) / (n * (n - 1)), `P = ${r}/${n} × ${r - 1}/${n - 1} = <b>${fr(r * (r - 1), n * (n - 1))}</b> (bola pertama tidak dikembalikan, jadi isi kotak berkurang).`, { at: fr(r * (r - 1), n * (n - 1)) });
    if (k === 1) return num(`Kotak berisi ${r} bola merah dan ${b} bola putih. Diambil 2 bola sekaligus. Peluang terambil PALING SEDIKIT 1 bola putih adalah…`, 1 - C(r, 2) / C(n, 2), `Gunakan komplemen: P(≥ 1 putih) = 1 − P(keduanya merah) = 1 − C(${r},2)/C(${n},2) = 1 − ${C(r, 2)}/${C(n, 2)} = <b>${fr(C(n, 2) - C(r, 2), C(n, 2))}</b>.`, { at: fr(C(n, 2) - C(r, 2), C(n, 2)) });
    { const p1 = pick([[1, 4], [1, 3], [2, 5], [1, 2]]), p2 = pick([[1, 3], [2, 3], [1, 2], [3, 4]]); return num(`Peluang Andi lulus ${fr(...p1)} dan peluang Budi lulus ${fr(...p2)} (saling bebas). Peluang TEPAT SATU dari mereka lulus adalah…`, (p1[0] / p1[1]) * (1 - p2[0] / p2[1]) + (1 - p1[0] / p1[1]) * (p2[0] / p2[1]), `P = P(A)·P(B′) + P(A′)·P(B) = ${fr(...p1)}·${fr(p2[1] - p2[0], p2[1])} + ${fr(p1[1] - p1[0], p1[1])}·${fr(...p2)} = <b>${fr(p1[0] * (p2[1] - p2[0]) + (p1[1] - p1[0]) * p2[0], p1[1] * p2[1])}</b>.`, { at: fr(p1[0] * (p2[1] - p2[0]) + (p1[1] - p1[0]) * p2[0], p1[1] * p2[1]) }); }
  };

  /* ⚙️ Mesin Fungsi — komposisi & invers */
  GEN.mmesin = (lv) => {
    if (lv === 1) {
      const a = nz(-4, 5), b = ri(-6, 6), c = nz(-3, 4), d = ri(-6, 6), k = ri(-3, 4), gf = Math.random() < 0.5;
      const f = (x) => a * x + b, gg = (x) => c * x + d, r = gf ? gg(f(k)) : f(gg(k));
      return num(`f(x) = ${poly([a, b])}, g(x) = ${poly([c, d])}. Nilai (${gf ? "g ∘ f" : "f ∘ g"})(${n2(k)}) = …`, r, `Kerjakan dari dalam: ${gf ? `f(${n2(k)}) = ${n2(f(k))}, lalu g(${n2(f(k))})` : `g(${n2(k)}) = ${n2(gg(k))}, lalu f(${n2(gg(k))})`} = <b>${n2(r)}</b>.`);
    }
    if (lv === 2) {
      if (Math.random() < 0.5) { const a = nz(-4, 5), b = ri(-8, 8), k = ri(-10, 12); return num(`f(x) = ${poly([a, b])}. Nilai f<sup>−1</sup>(${n2(k)}) = …`, (k - b) / a, `y = ${poly([a, b])} → x = (y ${b < 0 ? "+" : MN} ${Math.abs(b)})/${n2(a)}. f<sup>−1</sup>(${n2(k)}) = (${n2(k)} ${b < 0 ? "+" : MN} ${Math.abs(b)})/${n2(a)} = <b>${fr(k - b, a)}</b>.`, { at: fr(k - b, a) }); }
      const p = ri(-5, 5), a = nz(-3, 3), b = ri(-4, 4), k = ri(-3, 3), fg = Math.random() < 0.5;
      const f = (x) => x * x + p, gg = (x) => a * x + b, r = fg ? f(gg(k)) : gg(f(k));
      return num(`f(x) = x<sup>2</sup>${p ? sg(p) : ""}, g(x) = ${poly([a, b])}. Nilai (${fg ? "f ∘ g" : "g ∘ f"})(${n2(k)}) = …`, r, `${fg ? `g(${n2(k)}) = ${n2(gg(k))}, lalu f(${n2(gg(k))}) = ${n2(gg(k))}² ${p < 0 ? MN : "+"} ${Math.abs(p)}` : `f(${n2(k)}) = ${n2(f(k))}, lalu g(${n2(f(k))})`} = <b>${n2(r)}</b>.`);
    }
    if (Math.random() < 0.5) {
      const a = pick([2, 3, -2]), b = ri(-5, 5), p = nz(-3, 4), q = ri(-5, 5), k = ri(-3, 4);
      return num(`g(x) = ${poly([a, b])} dan (g ∘ f)(x) = ${poly([a * p, a * q + b])}. Nilai f(${n2(k)}) = …`, p * k + q, `g(f(x)) = ${n2(a)}·f(x) ${b < 0 ? MN : "+"} ${Math.abs(b)} = ${poly([a * p, a * q + b])} → f(x) = ${poly([p, q])}. Jadi f(${n2(k)}) = <b>${n2(p * k + q)}</b>.`);
    }
    for (;;) {
      const a = nz(-3, 4), b = ri(-5, 5), c = 1, d = ri(-4, 4), k = ri(-4, 5);
      if (a * d - b * c === 0 || a - c * k === 0) continue;
      return num(`f(x) = ${fracH(poly([a, b]), poly([c, d]))}, x ≠ ${n2(-d)}. Nilai f<sup>−1</sup>(${n2(k)}) = …`, (d * k - b) / (a - c * k), `y(x ${d < 0 ? MN : "+"} ${Math.abs(d)}) = ${poly([a, b])} → x(y − ${n2(a)}) = ${n2(b)} ${d < 0 ? "+" : MN} ${Math.abs(d)}y → f<sup>−1</sup>(y) = (${poly([d, -b], "y")})/(${poly([-c, a], "y")}). Untuk y = ${n2(k)}: <b>${fr(d * k - b, a - c * k)}</b>.`, { at: fr(d * k - b, a - c * k) });
    }
  };

  /* ⭕ Radar Lingkaran — persamaan lingkaran */
  GEN.mradar = (lv) => {
    const g = [-6, 6, -6, 6];
    for (;;) {
      const a = ri(-4, 4), b = ri(-4, 4), r = ri(1, 5);
      if (lv === 1) return plot(`Klik PUSAT lingkaran<div class="mexpr">${xm(a)}<sup>2</sup> + ${xm(b, "y")}<sup>2</sup> = ${r * r}</div>`, [a, b], g, [], [{ t: "circ", c: [a, b], r }], `Bentuk (x − a)² + (y − b)² = r² berpusat di (a, b) = <b>${pt([a, b])}</b> dengan jari-jari ${r}.`);
      const A = -2 * a, B = -2 * b, Cc = a * a + b * b - r * r, eq = `x<sup>2</sup> + y<sup>2</sup>${A ? sg(A) + "x" : ""}${B ? sg(B) + "y" : ""}${Cc ? sg(Cc) : ""} = 0`.replace(/([+−]) 1([xy])/g, "$1 $2");
      if (lv === 2) return plot(`Klik PUSAT lingkaran<div class="mexpr">${eq}</div>`, [a, b], g, [], [{ t: "circ", c: [a, b], r }], `Pusat = (−A/2, −B/2) = (${n2(-A)}/2, ${n2(-B)}/2) = <b>${pt([a, b])}</b>. Jari-jari = √(a² + b² − C) = √${a * a + b * b - Cc} = ${r}.`);
      const dir = pick([["PALING ATAS", [a, b + r]], ["PALING BAWAH", [a, b - r]], ["PALING KANAN", [a + r, b]], ["PALING KIRI", [a - r, b]]]);
      if (Math.abs(dir[1][0]) > 6 || Math.abs(dir[1][1]) > 6) continue;
      return plot(`Klik titik pada lingkaran yang ${dir[0]}<div class="mexpr">${eq}</div>`, dir[1], g, [], [{ t: "circ", c: [a, b], r }], `Pusat (${n2(a)}, ${n2(b)}), jari-jari r = √(${a * a} + ${b * b} ${Cc < 0 ? "+" : MN} ${Math.abs(Cc)}) = ${r}. Titik ${dir[0].toLowerCase()} = <b>${pt(dir[1])}</b>.`);
    }
  };

  /* 🧮 Pemburu Akar — polinomial */
  GEN.mpemburu = (lv) => {
    const xs = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
    if (lv <= 2) {
      const rs = U.shuffle(xs.slice(1, -1)).slice(0, lv + 1), cs = rs.reduce((p, r) => pmul(p, [1, -r]), [1]);
      if (Math.abs(cs[cs.length - 1]) > 40) return GEN.mpemburu(lv);
      return { k: "multi", q: `Pilih SEMUA akar real dari<div class="mexpr">${poly(cs)} = 0</div>`, it: xs.map(n2), a: rs.map((r) => xs.indexOf(r)), ex: `Faktorkan (uji pembagi suku tetap ${n2(cs[cs.length - 1])} dengan Horner): ${rs.map((r) => xm(r)).join("")} = 0. Akar-akarnya: <b>${rs.slice().sort((a, b) => a - b).map(n2).join(", ")}</b>.` };
    }
    if (Math.random() < 0.5) {
      const cs = [nz(-2, 3), ri(-4, 4), ri(-5, 5), ri(-6, 6)], k = nz(-3, 3);
      return num(`Sisa pembagian P(x) = ${poly(cs)} oleh ${poly([1, -k])} adalah…`, pv(cs, k), `Teorema sisa: sisa = P(${n2(k)}) = <b>${n2(pv(cs, k))}</b> (bisa juga dengan Horner).`);
    }
    for (;;) {
      const k = nz(-3, 3), b = ri(-5, 5), c = ri(-6, 6), m = ri(-6, 6), d = -(k ** 3 + m * k * k + b * k);
      if (d % 1 || Math.abs(d) > 60) continue;
      return num(`Jika ${poly([1, -k])} adalah faktor dari P(x) = x<sup>3</sup> + mx<sup>2</sup>${b ? sg(b) + "x" : ""}${d ? sg(d) : ""}, nilai m = …`.replace(/([+−]) 1x/g, "$1 x"), m, `Faktor ⇒ P(${n2(k)}) = 0: ${n2(k ** 3)} + ${n2(k * k)}m ${b * k < 0 ? MN : "+"} ${Math.abs(b * k)} ${d < 0 ? MN : "+"} ${Math.abs(d)} = 0 → m = <b>${n2(m)}</b>.`);
    }
  };

  /* 🔲 Kode Matriks — matriks */
  const matH = (M) => `<span class="mmat"><span class="mmb">${M.map((r) => r.map((x) => `<i>${typeof x === "number" ? n2(x) : x}</i>`).join("")).join("")}</span></span>`;
  const mmul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
  const rnd2 = (a = -4, b = 5) => [[ri(a, b), ri(a, b)], [ri(a, b), ri(a, b)]];
  GEN.mkodemat = (lv) => {
    const A = rnd2(), B = rnd2();
    if (lv === 1) {
      const [k1, k2, nm] = pick([[1, 1, "A + B"], [1, -1, "A − B"], [2, -1, "2A − B"], [3, 0, "3A"]]);
      const R = A.map((r, i) => r.map((x, j) => k1 * x + k2 * B[i][j]));
      return { k: "mat", q: `A = ${matH(A)} ${k2 ? `B = ${matH(B)}` : ""}<br>Isi hasil <b>${nm}</b>:`, a: R, ex: `Operasi dilakukan elemen demi elemen. ${nm} = ${matH(R)}.` };
    }
    if (lv === 2) {
      const k = ri(0, 2);
      if (k === 0) { const R = mmul(A, B); return { k: "mat", q: `A = ${matH(A)} B = ${matH(B)}<br>Isi hasil <b>A × B</b>:`, a: R, ex: `Baris × kolom: elemen (1,1) = ${n2(A[0][0])}·${n2(B[0][0])} + ${n2(A[0][1])}·${n2(B[1][0])} = ${n2(R[0][0])}, dan seterusnya. A × B = ${matH(R)}.` }; }
      if (k === 1) { const d = A[0][0] * A[1][1] - A[0][1] * A[1][0]; return num(`Determinan matriks ${matH(A)} adalah…`, d, `det = ad − bc = ${n2(A[0][0])}·${n2(A[1][1])} − ${n2(A[0][1])}·${n2(A[1][0])} = <b>${n2(d)}</b>.`); }
      const x = ri(-5, 6), d = x * A[1][1] - A[0][1] * A[1][0];
      if (!A[1][1]) return GEN.mkodemat(2);
      return num(`Determinan matriks ${matH([["x", A[0][1]], [A[1][0], A[1][1]]])} sama dengan ${n2(d)}. Nilai x = …`, x, `det = ${n2(A[1][1])}x − (${n2(A[0][1])})(${n2(A[1][0])}) = ${n2(d)} → x = <b>${n2(x)}</b>.`);
    }
    for (;;) {
      const M = rnd2(-4, 4), d = M[0][0] * M[1][1] - M[0][1] * M[1][0];
      if (Math.abs(d) !== 1) continue;
      const inv = [[M[1][1] / d, -M[0][1] / d], [-M[1][0] / d, M[0][0] / d]].map((r) => r.map((x) => x + 0));
      if (Math.random() < 0.5) return { k: "mat", q: `Isi invers dari A = ${matH(M)}`, a: inv, ex: `A<sup>−1</sup> = (1/det)·[[d, −b], [−c, a]], det = ${n2(d)}. A<sup>−1</sup> = ${matH(inv)}.` };
      const X = rnd2(-3, 3), R = mmul(M, X);
      return { k: "mat", q: `A = ${matH(M)} dan A·X = ${matH(R)}. Isi matriks <b>X</b>:`, a: X, ex: `X = A<sup>−1</sup>·(AX). det A = ${n2(d)}, A<sup>−1</sup> = ${matH(inv)}, sehingga X = ${matH(X)}.` };
    }
  };

  /* 🏭 Pabrik Untung — program linear */
  GEN.mpabrik = (lv) => {
    for (let t = 0; t < 400; t++) {
      const a = ri(2, 10), b = ri(2, 10), c = ri(2, 10), d = ri(2, 10);
      if (!((a < c && b > d) || (a > c && b < d))) continue;
      const det = b * c - a * d; if (!det) continue;
      const X = (a * c * (b - d)) / det, Y = (b * d * (c - a)) / det;
      if (!Number.isInteger(X) || !Number.isInteger(Y) || X <= 0 || Y <= 0) continue;
      const V = [[0, 0], [Math.min(a, c), 0], [X, Y], [0, Math.min(b, d)]];
      const p = ri(1, 9), q = ri(1, 9), z = V.map(([x, y]) => p * x + q * y), mx = Math.max(...z);
      if (z.filter((v) => v === mx).length > 1) continue;
      const best = V[z.indexOf(mx)], c1 = gcd(b, a) , c2 = gcd(d, c);
      const L1 = `${b / c1 === 1 ? "" : b / c1}x + ${a / c1 === 1 ? "" : a / c1}y ≤ ${(a * b) / c1}`, L2 = `${d / c2 === 1 ? "" : d / c2}x + ${c / c2 === 1 ? "" : c / c2}y ≤ ${(c * d) / c2}`;
      const draw = [{ t: "poly", ps: V, c: "#16a34a" }, ...V.map((v) => ({ t: "pt", p: v, c: "#0f172a" }))];
      const ex = `Uji titik pojok ke f(x, y) = ${p}x + ${q}y: ${V.map((v, i) => `${pt(v)} → ${z[i]}`).join("; ")}. Maksimum ${mx} di <b>${pt(best)}</b>.`;
      const q0 = `Daerah hijau = himpunan penyelesaian <div class="mexpr">${L1}; ${L2}; x ≥ 0; y ≥ 0</div>`;
      if (lv === 3) return num(`${q0}Nilai MAKSIMUM f(x, y) = ${p}x + ${q}y adalah…`, mx, ex, { g: [0, 10, 0, 10], draw, kind2: "plotview" });
      return plot(`${q0}${lv === 2 ? `Pabrik mendapat untung f(x, y) = ${p}x + ${q}y (ribu rupiah). Klik titik pojok yang memberi untung MAKSIMUM.` : `Klik titik pojok yang membuat f(x, y) = ${p}x + ${q}y MAKSIMUM.`}`, best, [0, 10, 0, 10], draw, [], ex);
    }
    return GEN.mpabrik(lv);
  };

  /* 🪞 Cermin Ajaib — transformasi geometri */
  const TR = {
    tr: (p, a, b) => [p[0] + a, p[1] + b], rx: (p) => [p[0], -p[1]], ry: (p) => [-p[0], p[1]], yx: (p) => [p[1], p[0]], ymx: (p) => [-p[1], -p[0]],
    r90: (p) => [-p[1], p[0]], r270: (p) => [p[1], -p[0]], r180: (p) => [-p[0], -p[1]], xh: (p, h) => [2 * h - p[0], p[1]], yk: (p, k) => [p[0], 2 * k - p[1]], dil: (p, k) => [k * p[0], k * p[1]]
  };
  function trPick(lv) {
    if (lv === 1) { const a = nz(-4, 4), b = ri(-4, 4); return pick([[`translasi T = (${n2(a)}, ${n2(b)})`, (p) => TR.tr(p, a, b), `(x + ${n2(a)}, y + ${n2(b)})`], ["pencerminan terhadap sumbu-x", TR.rx, "(x, −y)"], ["pencerminan terhadap sumbu-y", TR.ry, "(−x, y)"]]); }
    const h = nz(-3, 3), k = pick([2, -1, -2]);
    return pick([["pencerminan terhadap garis y = x", TR.yx, "(y, x)"], ["pencerminan terhadap garis y = −x", TR.ymx, "(−y, −x)"], ["rotasi 90° berlawanan arah jarum jam terhadap O", TR.r90, "(−y, x)"], ["rotasi 90° searah jarum jam terhadap O", TR.r270, "(y, −x)"], ["rotasi 180° terhadap O", TR.r180, "(−x, −y)"], [`pencerminan terhadap garis x = ${n2(h)}`, (p) => TR.xh(p, h), `(2·${n2(h)} − x, y)`], [`pencerminan terhadap garis y = ${n2(h)}`, (p) => TR.yk(p, h), `(x, 2·${n2(h)} − y)`], [`dilatasi [O, ${n2(k)}]`, (p) => TR.dil(p, k), `(${n2(k)}x, ${n2(k)}y)`]]);
  }
  GEN.mcermin = (lv) => {
    const g = [-6, 6, -6, 6], inR = (p) => Math.abs(p[0]) <= 6 && Math.abs(p[1]) <= 6;
    for (;;) {
      const A = [ri(-5, 5), ri(-5, 5)];
      if (lv < 3) { const [nm, f, rule] = trPick(lv), B = f(A); if (!inR(B) || (B[0] === A[0] && B[1] === A[1])) continue; return plot(`Titik A${pt(A)} dikenai <b>${nm}</b>. Klik bayangannya A′.`, B, g, [{ t: "pt", p: A, l: "A", c: "#2563eb" }], [{ t: "seg", a: A, b: B, c: "#cbd5e1" }], `Aturan ${nm}: (x, y) → ${rule}. A′ = <b>${pt(B)}</b>.`); }
      const [n1, f1, r1] = trPick(pick([1, 2])), [n2_, f2, r2] = trPick(2), M = f1(A), B = f2(M);
      if (!inR(M) || !inR(B) || (B[0] === A[0] && B[1] === A[1])) continue;
      return plot(`Titik A${pt(A)} dikenai <b>${n1}</b>, dilanjutkan <b>${n2_}</b>. Klik bayangan akhirnya.`, B, g, [{ t: "pt", p: A, l: "A", c: "#2563eb" }], [{ t: "pt", p: M, l: "A′", c: "#94a3b8" }, { t: "seg", a: A, b: M, c: "#cbd5e1" }, { t: "seg", a: M, b: B, c: "#cbd5e1" }], `Langkah 1: ${r1} → A′ = ${pt(M)}. Langkah 2: ${r2} → A″ = <b>${pt(B)}</b>. Urutan transformasi penting!`);
    }
  };

  /* 🧩 Domino Induksi — induksi matematika */
  const IND = [
    { s: "1 + 2 + 3 + … + n = n(n + 1)/2", f: (n) => (n * (n + 1)) / 2, lhs: "1 + 2 + … + n", base: "ruas kiri = 1, ruas kanan = 1(2)/2 = 1", hyp: "1 + 2 + … + k = k(k + 1)/2", goal: "1 + 2 + … + k + (k + 1) = (k + 1)(k + 2)/2", use: "k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2", wrong: ["1 + 2 + … + k + (k + 1) = k(k + 1)/2 + 1", "1 + 2 + … + (k + 1) = (k + 1)(k + 1)/2", "k + 1 = (k + 1)(k + 2)/2"] },
    { s: "1 + 3 + 5 + … + (2n − 1) = n²", f: (n) => n * n, lhs: "1 + 3 + … + (2n − 1)", base: "ruas kiri = 1, ruas kanan = 1² = 1", hyp: "1 + 3 + … + (2k − 1) = k²", goal: "1 + 3 + … + (2k − 1) + (2k + 1) = (k + 1)²", use: "k² + (2k + 1) = (k + 1)²", wrong: ["1 + 3 + … + (2k − 1) + 2k = (k + 1)²", "1 + 3 + … + (2k + 1) = k² + 1", "1 + 3 + … + (2k − 1) = (k + 1)²"] },
    { s: "2 + 4 + 6 + … + 2n = n(n + 1)", f: (n) => n * (n + 1), lhs: "2 + 4 + … + 2n", base: "ruas kiri = 2, ruas kanan = 1·2 = 2", hyp: "2 + 4 + … + 2k = k(k + 1)", goal: "2 + 4 + … + 2k + 2(k + 1) = (k + 1)(k + 2)", use: "k(k + 1) + 2(k + 1) = (k + 1)(k + 2)", wrong: ["2 + 4 + … + 2k + (k + 1) = (k + 1)(k + 2)", "2 + 4 + … + 2(k + 1) = k(k + 1) + 2", "2(k + 1) = (k + 1)(k + 2)"] },
    { s: "1² + 2² + … + n² = n(n + 1)(2n + 1)/6", f: (n) => (n * (n + 1) * (2 * n + 1)) / 6, lhs: "1² + 2² + … + n²", base: "ruas kiri = 1, ruas kanan = 1·2·3/6 = 1", hyp: "1² + … + k² = k(k + 1)(2k + 1)/6", goal: "1² + … + k² + (k + 1)² = (k + 1)(k + 2)(2k + 3)/6", use: "k(k + 1)(2k + 1)/6 + (k + 1)² = (k + 1)(2k² + 7k + 6)/6 = (k + 1)(k + 2)(2k + 3)/6", wrong: ["1² + … + k² + (k + 1) = (k + 1)(k + 2)(2k + 3)/6", "1² + … + (k + 1)² = k(k + 1)(2k + 1)/6 + 1", "1² + … + k² + (k + 1)² = (k + 1)(k + 2)(2k + 1)/6"] },
    { s: "6ⁿ − 1 habis dibagi 5", f: (n) => 6 ** n - 1, lhs: "6ⁿ − 1", base: "6¹ − 1 = 5, habis dibagi 5", hyp: "6ᵏ − 1 = 5m untuk suatu bilangan bulat m", goal: "6ᵏ⁺¹ − 1 habis dibagi 5", use: "6ᵏ⁺¹ − 1 = 6·6ᵏ − 1 = 6(5m + 1) − 1 = 30m + 5 = 5(6m + 1)", wrong: ["6ᵏ − 1 + 1 habis dibagi 5", "6ᵏ⁺¹ − 1 habis dibagi 6", "6(k + 1) − 1 habis dibagi 5"] },
    { s: "n³ + 2n habis dibagi 3", f: (n) => n ** 3 + 2 * n, lhs: "n³ + 2n", base: "1 + 2 = 3, habis dibagi 3", hyp: "k³ + 2k = 3m untuk suatu bilangan bulat m", goal: "(k + 1)³ + 2(k + 1) habis dibagi 3", use: "(k + 1)³ + 2(k + 1) = (k³ + 2k) + 3k² + 3k + 3 = 3(m + k² + k + 1)", wrong: ["k³ + 1 + 2k + 2 habis dibagi 3", "(k + 1)³ + 2k habis dibagi 3", "(k³ + 2k) + 1 habis dibagi 3"] }
  ];
  GEN.mdomino = (lv) => {
    const T = pick(IND);
    if (lv === 1) { const n = ri(3, 6); return num(`Pernyataan: <b>${T.s}</b>. Untuk n = ${n}, nilai ${T.lhs} = …`, T.f(n), `Hitung langsung untuk n = ${n}: hasilnya <b>${fmtN(T.f(n))}</b>. Mengecek beberapa n memberi keyakinan, tetapi BUKAN bukti; bukti butuh induksi.`); }
    if (lv === 2) {
      const steps = [`Langkah dasar: untuk n = 1, ${T.base}. Jadi P(1) benar.`, `Hipotesis induksi: andaikan P(k) benar, yaitu ${T.hyp}.`, `Akan dibuktikan P(k + 1) benar: ${T.goal}.`, `Gunakan hipotesis: ${T.use}.`, `Kesimpulan: P(1) benar dan P(k) ⇒ P(k + 1), maka P(n) benar untuk semua n asli.`];
      const ord = U.shuffle([0, 1, 2, 3, 4]);
      return { k: "order", q: `Susun langkah bukti induksi untuk <b>${T.s}</b> (ketuk sesuai urutan):`, it: ord.map((i) => steps[i]), a: [0, 1, 2, 3, 4].map((i) => ord.indexOf(i)), ex: `Urutan benar: dasar → hipotesis P(k) → target P(k + 1) → gunakan hipotesis → kesimpulan. Seperti domino: yang pertama jatuh, dan setiap domino menjatuhkan berikutnya.` };
    }
    return mc(`Bukti induksi: <b>${T.s}</b>. Pada langkah induktif, yang HARUS dibuktikan adalah…`, T.goal, T.wrong, `P(k + 1) diperoleh dengan mengganti n menjadi k + 1 di SELURUH pernyataan: <b>${T.goal}</b>. Lalu gunakan hipotesis: ${T.use}.`);
  };

  /* 🔭 Teleskop Limit — limit fungsi */
  GEN.mteleskop = (lv) => {
    if (lv === 1) {
      if (Math.random() < 0.5) { const cs = [ri(-3, 3), ri(-5, 5), ri(-6, 6)], a = ri(-3, 4); return num(`lim${sub(`x→${n2(a)}`)} (${poly(cs)}) = …`, pv(cs, a), `Fungsi polinomial kontinu, cukup substitusi x = ${n2(a)}: hasil <b>${n2(pv(cs, a))}</b>.`); }
      const a = nz(-3, 4), b = ri(-5, 5), c = 1, d = ri(-4, 4), k = ri(-3, 4); if (c * k + d === 0) return GEN.mteleskop(1);
      return num(`lim${sub(`x→${n2(k)}`)} ${fracH(poly([a, b]), poly([c, d]))} = …`, (a * k + b) / (c * k + d), `Penyebut tidak nol di x = ${n2(k)}, substitusi langsung: (${n2(a * k + b)})/(${n2(c * k + d)}) = <b>${fr(a * k + b, c * k + d)}</b>.`, { at: fr(a * k + b, c * k + d) });
    }
    if (lv === 2) {
      const r = nz(-5, 5), s = ri(-5, 5); if (r === s) return GEN.mteleskop(2);
      if (Math.random() < 0.6) return num(`lim${sub(`x→${n2(r)}`)} ${fracH(poly([1, -(r + s), r * s]), poly([1, -r]))} = …`, r - s, `Substitusi langsung menghasilkan 0/0. Faktorkan: ${xm(r)}${xm(s)} / ${xm(r)} = ${poly([1, -s])}. Limit = ${n2(r)} ${s < 0 ? "+" : MN} ${Math.abs(s)} = <b>${n2(r - s)}</b>.`);
      return num(`lim${sub(`x→${n2(r)}`)} ${fracH(poly([1, 0, 0, -(r ** 3)]), poly([1, -r]))} = …`, 3 * r * r, `x³ − a³ = (x − a)(x² + ax + a²). Setelah dicoret: lim (x² + ${n2(r)}x + ${r * r}) = 3·${n2(r)}² = <b>${3 * r * r}</b>.`);
    }
    const k = ri(0, 2);
    if (k === 0) { const a = nz(-6, 6), d = nz(1, 6), deg = pick([2, 2, 3]); const num_ = deg === 2 ? [a, ri(-5, 5), ri(-5, 5)] : [a, 0, ri(-5, 5), 1], den = deg === 2 ? [d, ri(-5, 5), ri(-5, 5)] : [d, ri(-4, 4), 0, 1]; return num(`lim${sub("x→∞")} ${fracH(poly(num_), poly(den))} = …`, a / d, `Pangkat tertinggi pembilang dan penyebut sama (${deg}), maka limit = perbandingan koefisiennya: ${n2(a)}/${d} = <b>${fr(a, d)}</b>.`, { at: fr(a, d) }); }
    if (k === 1) { const m = ri(2, 5), c = ri(-3, 3), a = m * m - c; if (a === 0) return GEN.mteleskop(3); return num(`lim${sub(`x→${n2(a)}`)} ${fracH(`√(x${c ? sg(c) : ""}) ${MN} ${m}`, poly([1, -a]))} = …`, 1 / (2 * m), `Kalikan sekawan: (√(x${c ? sg(c) : ""}) − ${m})(√(x${c ? sg(c) : ""}) + ${m}) = x − ${a}. Sisa 1/(√(x${c ? sg(c) : ""}) + ${m}) → 1/(${m} + ${m}) = <b>1/${2 * m}</b>.`, { at: `1/${2 * m}` }); }
    const b = nz(-8, 8), c = ri(-5, 5);
    return num(`lim${sub("x→∞")} (√(x<sup>2</sup>${sg(b)}x${c ? sg(c) : ""}) ${MN} x) = …`.replace(/([+−]) 1x/g, "$1 x"), b / 2, `Bentuk √(ax² + bx + c) − √(px² + qx + r) dengan a = p memberi limit (b − q)/(2√a) = ${n2(b)}/2 = <b>${fr(b, 2)}</b>.`, { at: fr(b, 2) });
  };

  /* 🎢 Roller Coaster Gradien — turunan */
  GEN.mcoaster = (lv) => {
    if (lv === 1) { const cs = [ri(-2, 3), ri(-4, 4), ri(-6, 6), ri(-5, 5)], k = ri(-3, 3), d = der(cs); return num(`f(x) = ${poly(cs)}. Nilai f′(${n2(k)}) = …`, pv(d, k), `f′(x) = ${poly(d)} (aturan: turunan axⁿ = n·axⁿ⁻¹). f′(${n2(k)}) = <b>${n2(pv(d, k))}</b>.`); }
    if (lv === 2) {
      if (Math.random() < 0.5) {
        const p = ri(-4, 3), q = p + 2 * ri(1, 3), cs = [1, (-3 * (p + q)) / 2, 3 * p * q, ri(-5, 5)];
        const mx = Math.random() < 0.5;
        return num(`f(x) = ${poly(cs)}. Fungsi mencapai ${mx ? "MAKSIMUM" : "MINIMUM"} lokal saat x = …`, mx ? p : q, `f′(x) = ${poly(der(cs))} = 3${xm(p)}${xm(q)} = 0 → x = ${n2(p)} atau ${n2(q)}. Koefisien x³ positif: grafik naik-turun-naik, sehingga maksimum di x = ${n2(p)} dan minimum di x = ${n2(q)}. Jawaban <b>${n2(mx ? p : q)}</b>.`);
      }
      const cs = [nz(-3, 3), ri(-6, 6), ri(-6, 6)], k = ri(-3, 3), m = pv(der(cs), k), y0 = pv(cs, k), c0 = y0 - m * k;
      return num(`Garis singgung kurva y = ${poly(cs)} di titik berabsis x = ${n2(k)} memotong sumbu-y di y = …`, c0, `Gradien m = y′(${n2(k)}) = ${n2(m)}; titik singgung (${n2(k)}, ${n2(y0)}). Garis: y − ${n2(y0)} = ${n2(m)}(x − ${n2(k)}) → saat x = 0, y = ${n2(y0)} − ${n2(m * k)} = <b>${n2(c0)}</b>.`);
    }
    const k = ri(0, 2);
    if (k === 0) { const K = 4 * ri(5, 25); return num(`Seutas kawat ${K} cm dibentuk persegi panjang. Luas MAKSIMUM yang mungkin (cm²) = …`, (K / 4) ** 2, `Keliling 2(p + l) = ${K} → l = ${K / 2} − p. L(p) = p(${K / 2} − p), L′ = ${K / 2} − 2p = 0 → p = ${K / 4} = l. Luas maks = ${K / 4}² = <b>${fmtN((K / 4) ** 2)}</b>.`); }
    if (k === 1) { const v = 10 * ri(2, 8); return num(`Bola dilempar ke atas, tingginya h(t) = ${v}t ${MN} 5t<sup>2</sup> meter. Tinggi MAKSIMUM bola = … m`, (v * v) / 20, `h′(t) = ${v} − 10t = 0 → t = ${v / 10} s. h(${v / 10}) = ${v}·${v / 10} − 5·${(v / 10) ** 2} = <b>${(v * v) / 20}</b> m.`); }
    const s = 6 * ri(2, 6);
    return num(`Karton persegi bersisi ${s} cm, keempat pojoknya dipotong persegi kecil bersisi x cm lalu dilipat menjadi kotak tanpa tutup. Volume maksimum saat x = … cm`, s / 6, `V(x) = x(${s} − 2x)². V′(x) = (${s} − 2x)(${s} − 6x) = 0 → x = ${s / 6} (x = ${s / 2} membuat volume 0). Jawaban <b>${s / 6}</b>.`);
  };

  /* 🏞️ Petak Luas — integral */
  GEN.mpetak = (lv) => {
    if (lv === 1) {
      const p = ri(-2, 2), q = ri(-3, 3), r = ri(-4, 5), a = ri(-1, 1), b = a + ri(1, 3), F_ = (x) => p * x ** 3 + q * x * x + r * x, cs = [3 * p, 2 * q, r];
      return num(`∫${sub(n2(a))}<sup>${n2(b)}</sup> (${poly(cs)}) dx = …`, F_(b) - F_(a), `Antiturunan F(x) = ${poly([p, q, r, 0])}. Hasil = F(${n2(b)}) − F(${n2(a)}) = ${n2(F_(b))} − ${n2(F_(a))} = <b>${n2(F_(b) - F_(a))}</b>.`);
    }
    if (lv === 2) {
      if (Math.random() < 0.5) { const c = ri(1, 4); return num(`Luas daerah yang dibatasi kurva y = ${c * c} ${MN} x<sup>2</sup> dan sumbu-x adalah… (satuan luas, boleh pecahan)`, (4 * c ** 3) / 3, `Titik potong x = ±${c}. L = ∫${sub(MN + c)}<sup>${c}</sup> (${c * c} − x²) dx = 2(${c ** 3} − ${c ** 3}/3) = <b>${fr(4 * c ** 3, 3)}</b>.`, { at: fr(4 * c ** 3, 3) }); }
      const b = ri(1, 4), k = pick([1, 2, 3]); return num(`Luas daerah di bawah kurva y = ${k === 1 ? "" : k}x<sup>2</sup> dari x = 0 sampai x = ${b} adalah…`, (k * b ** 3) / 3, `L = ∫₀<sup>${b}</sup> ${k === 1 ? "" : k}x² dx = ${k === 1 ? "" : k}·${b}³/3 = <b>${fr(k * b ** 3, 3)}</b>.`, { at: fr(k * b ** 3, 3) });
    }
    const t = ri(0, 2);
    if (t === 0) { const m = ri(1, 6); return num(`Luas daerah yang dibatasi y = x<sup>2</sup> dan y = ${m === 1 ? "" : m}x adalah…`, m ** 3 / 6, `Titik potong x = 0 dan x = ${m}. L = ∫₀<sup>${m}</sup> (${m === 1 ? "" : m}x − x²) dx = ${m}³/2 − ${m}³/3 = ${m}³/6 = <b>${fr(m ** 3, 6)}</b>.`, { at: fr(m ** 3, 6) }); }
    if (t === 1) { const h = ri(1, 6); return num(`Daerah di bawah garis y = x untuk 0 ≤ x ≤ ${h} diputar 360° mengelilingi sumbu-x. Volumenya = kπ. Nilai k = …`, h ** 3 / 3, `V = π∫₀<sup>${h}</sup> x² dx = π·${h}³/3 → k = <b>${fr(h ** 3, 3)}</b> (benda putarnya kerucut: ⅓πr²t).`, { at: fr(h ** 3, 3) }); }
    const k = ri(1, 4), a = ri(1, 3);
    return num(`Diketahui ∫${sub("0")}<sup>${a}</sup> (2x + p) dx = ${a * a + k * a}. Nilai p = …`, k, `∫₀<sup>${a}</sup> (2x + p) dx = [x² + px]₀<sup>${a}</sup> = ${a * a} + ${a}p = ${a * a + k * a} → p = <b>${k}</b>.`);
  };

  /* 🔌 Saklar Logika — logika matematika */
  const ROWS = [[1, 1], [1, 0], [0, 1], [0, 0]], RL = ["p B, q B", "p B, q S", "p S, q B", "p S, q S"];
  const LF = [
    ["p ∧ q", (p, q) => p && q, 1], ["p ∨ q", (p, q) => p || q, 1], ["p ⇒ q", (p, q) => !p || q, 1], ["p ⇔ q", (p, q) => p === q, 1],
    ["~p ∨ q", (p, q) => !p || q, 2], ["~(p ∧ q)", (p, q) => !(p && q), 2], ["p ∧ ~q", (p, q) => p && !q, 2], ["(p ∨ q) ⇒ q", (p, q) => !(p || q) || q, 2], ["~p ⇔ q", (p, q) => !p === !!q, 2], ["(p ⇒ q) ∧ p", (p, q) => (!p || q) && p, 2], ["~q ⇒ ~p", (p, q) => q || !p, 2], ["(p ∧ q) ⇒ ~p", (p, q) => !(p && q) || !p, 2]
  ];
  const SEN = [["hari hujan", "jalan basah", "hari tidak hujan", "jalan tidak basah"], ["Rina rajin belajar", "Rina lulus ujian", "Rina tidak rajin belajar", "Rina tidak lulus ujian"], ["harga BBM naik", "ongkos angkut naik", "harga BBM tidak naik", "ongkos angkut tidak naik"], ["segitiga itu sama sisi", "ketiga sudutnya 60°", "segitiga itu tidak sama sisi", "tidak semua sudutnya 60°"], ["n bilangan genap", "n² bilangan genap", "n bukan bilangan genap", "n² bukan bilangan genap"]];
  GEN.msaklar = (lv) => {
    if (lv < 3) {
      const [s, f] = pick(LF.filter((x) => x[2] === lv)), ans = ROWS.map(([p, q], i) => (f(!!p, !!q) ? i : -1)).filter((i) => i >= 0);
      return { k: "multi", q: `Pilih SEMUA kombinasi saklar (B = benar, S = salah) yang membuat lampu <b>${s}</b> MENYALA (bernilai benar).`, it: RL, a: ans, ex: `Tabel kebenaran ${s}: ${ROWS.map(([p, q], i) => `${RL[i]} → ${f(!!p, !!q) ? "B" : "S"}`).join("; ")}. Ingat: p ⇒ q hanya salah saat p benar dan q salah; p ⇔ q benar saat nilainya sama.` };
    }
    const [p, q, np, nq] = pick(SEN), cap = (s) => s[0].toUpperCase() + s.slice(1);
    const forms = { ingkaran: `${cap(p)} dan ${nq}.`, kontraposisi: `Jika ${nq}, maka ${np}.`, konvers: `Jika ${q}, maka ${p}.`, invers: `Jika ${np}, maka ${nq}.` };
    if (Math.random() < 0.7) { const w = pick(Object.keys(forms)); return mc(`Pernyataan: “Jika ${p}, maka ${q}.” ${cap(w)}nya adalah…`, forms[w], Object.values(forms), `Untuk p ⇒ q: ingkaran = p ∧ ~q; kontraposisi = ~q ⇒ ~p (setara dengan pernyataan awal); konvers = q ⇒ p; invers = ~p ⇒ ~q. Jawaban: <b>${forms[w]}</b>`); }
    return mc(`Premis 1: Jika ${p}, maka ${q}.<br>Premis 2: ${cap(nq)}.<br>Kesimpulan yang sah adalah…`, `${cap(np)}.`, [`${cap(p)}.`, `${cap(q)}.`, `${cap(nq)} dan ${p}.`, `Tidak dapat disimpulkan.`], `Modus tollens: p ⇒ q dan ~q, maka ~p. Kesimpulan: <b>${cap(np)}.</b>`);
  };

  /* 🔐 Pembobol Gembok — kaidah pencacahan */
  const anagram = (w) => { const c = {}; [...w].forEach((x) => (c[x] = (c[x] || 0) + 1)); return F(w.length) / Object.values(c).reduce((s, v) => s * F(v), 1); };
  GEN.mgembok = (lv) => {
    if (lv === 1) {
      const k = ri(0, 2);
      if (k === 0) { const a = ri(2, 6), b = ri(2, 5), c = ri(2, 4); return num(`Dina punya ${a} kaos, ${b} celana, dan ${c} pasang sepatu. Banyak cara berpakaian berbeda = …`, a * b * c, `Aturan perkalian: ${a} × ${b} × ${c} = <b>${a * b * c}</b>.`); }
      const n = ri(4, 7), d = 3, rep = k === 1;
      return num(`Kode gembok ${d} digit disusun dari angka 1 sampai ${n}${rep ? " dan angka BOLEH berulang" : " TANPA pengulangan"}. Banyak kode = …`, rep ? n ** d : Pm(n, d), rep ? `Tiap digit punya ${n} pilihan: ${n} × ${n} × ${n} = <b>${n ** 3}</b>.` : `Pilihan berkurang: ${n} × ${n - 1} × ${n - 2} = <b>${Pm(n, 3)}</b>.`);
    }
    if (lv === 2) {
      const k = ri(0, 3);
      if (k === 0) { const n = ri(6, 10); return num(`Dari ${n} anggota OSIS akan dipilih ketua, sekretaris, dan bendahara. Banyak susunan = …`, Pm(n, 3), `Jabatan berbeda → urutan penting → permutasi P(${n}, 3) = ${n}·${n - 1}·${n - 2} = <b>${Pm(n, 3)}</b>.`); }
      if (k === 1) { const n = ri(6, 12), r = ri(2, 4); return num(`Dari ${n} siswa akan dipilih ${r} siswa untuk ikut lomba (tanpa jabatan). Banyak cara = …`, C(n, r), `Urutan tidak penting → kombinasi C(${n}, ${r}) = ${n}!/(${r}!·${n - r}!) = <b>${C(n, r)}</b>.`); }
      if (k === 2) { const w = pick(["KAKAK", "MAMA", "BOBO", "ATAP", "SUSUT", "KUKUH", "PAPAYA", "TATAP", "KELELAWAR", "MATEMATIKA"]); return num(`Banyak susunan huruf berbeda dari kata “${w}” = …`, anagram(w), `Permutasi dengan unsur sama: ${w.length}! dibagi faktorial banyak huruf yang berulang = <b>${fmtN(anagram(w))}</b>.`); }
      const n = ri(4, 8); return num(`${n} orang duduk mengelilingi meja bundar. Banyak susunan duduk = …`, F(n - 1), `Permutasi siklis: (n − 1)! = ${n - 1}! = <b>${fmtN(F(n - 1))}</b>.`);
    }
    const k = ri(0, 2);
    if (k === 0) { const L = ri(3, 6), M = ri(3, 6), r = ri(2, 4); return num(`Dari ${L} laki-laki dan ${M} perempuan dipilih ${r} orang. Banyak cara jika PALING SEDIKIT 1 perempuan terpilih = …`, C(L + M, r) - C(L, r), `Komplemen: semua cara − cara tanpa perempuan = C(${L + M}, ${r}) − C(${L}, ${r}) = ${C(L + M, r)} − ${C(L, r)} = <b>${C(L + M, r) - C(L, r)}</b>.`); }
    if (k === 1) { const n = ri(4, 7); return num(`${n} siswa berfoto berjajar. Banyak susunan jika Ani dan Budi HARUS berdampingan = …`, 2 * F(n - 1), `Ikat Ani–Budi jadi satu: ${n - 1} unsur → ${n - 1}!; Ani–Budi bisa bertukar → ×2. Total = 2 × ${n - 1}! = <b>${fmtN(2 * F(n - 1))}</b>.`); }
    const ds = U.shuffle([1, 2, 3, 4, 5, 6, 7]).slice(0, ri(4, 6)).sort(), cond = pick([["genap", (x) => x % 2 === 0], ["ganjil", (x) => x % 2 === 1], ["lebih dari 400", (x) => x > 400], ["kurang dari 500", (x) => x < 500]]);
    let cnt = 0; for (const a of ds) for (const b of ds) for (const c of ds) if (a !== b && b !== c && a !== c && cond[1](100 * a + 10 * b + c)) cnt++;
    if (!cnt) return GEN.mgembok(3);
    return num(`Dari angka ${ds.join(", ")} disusun bilangan 3 angka BERBEDA yang ${cond[0]}. Banyak bilangan = …`, cnt, `Isi dulu posisi yang bersyarat (${cond[0].startsWith("ge") || cond[0].startsWith("ga") ? "satuan" : "ratusan"}), lalu posisi lain dengan aturan perkalian tanpa pengulangan. Hasilnya <b>${cnt}</b>.`);
  };

  /* 🧊 Laba-laba Kubus — dimensi tiga (kubus ABCD.EFGH, koordinat dalam satuan setengah rusuk) */
  const CV = { A: [0, 0, 0], B: [2, 0, 0], C: [2, 2, 0], D: [0, 2, 0], E: [0, 0, 2], F: [2, 0, 2], G: [2, 2, 2], H: [0, 2, 2] };
  const vsub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const MIDS = { "tengah AB": ["A", "B"], "tengah BC": ["B", "C"], "tengah CG": ["C", "G"], "tengah EH": ["E", "H"], "tengah FG": ["F", "G"], "tengah DH": ["D", "H"], "tengah AE": ["A", "E"], "tengah GH": ["G", "H"] };
  GEN.mkubus = (lv) => {
    const s = 2 * ri(2, 6), u = s / 2, L = Object.keys(CV), cm = " cm";
    const dPP = (p, q) => { const v = vsub(p, q); return rootStr(u, 1, dot(v, v), cm); };
    const decoys = [rootStr(s, 1, 1, cm), rootStr(s, 1, 2, cm), rootStr(s, 1, 3, cm), rootStr(u, 1, 5, cm), rootStr(u, 1, 6, cm), rootStr(s, 3, 3, cm), rootStr(s, 2, 2, cm), rootStr(s, 2, 6, cm), rootStr(u, 1, 3, cm), rootStr(s, 2, 3, cm), rootStr(s, 3, 6, cm)];
    if (lv === 1) { const [p, q] = U.shuffle(L).slice(0, 2), ans = dPP(CV[p], CV[q]); return mc(`Kubus ABCD.EFGH dengan rusuk ${s} cm. Jarak titik ${p} ke titik ${q} = …`, ans, decoys, `${p}${q} adalah ${ans === rootStr(s, 1, 1, cm) ? "rusuk" : ans === rootStr(s, 1, 2, cm) ? "diagonal sisi (s√2)" : "diagonal ruang (s√3)"}: <b>${ans}</b>.`, { cube: { s, hl: [p, q] } }); }
    if (lv === 2) {
      const [mn, [m1, m2]] = pick(Object.entries(MIDS)), M = CV[m1].map((x, i) => (x + CV[m2][i]) / 2), p = pick(L.filter((x) => x !== m1 && x !== m2)), ans = dPP(CV[p], M), v = vsub(CV[p], M);
      return mc(`Kubus ABCD.EFGH dengan rusuk ${s} cm. P adalah titik ${mn}. Jarak titik ${p} ke P = …`, ans, decoys, `Dengan Pythagoras (atau koordinat): selisih koordinat (${v.map((x) => fr(x * u, 1)).join(", ")}) → jarak = √(${v.map((x) => `${fr(Math.abs(x * u), 1)}²`).join(" + ")}) = <b>${ans}</b>.`, { cube: { s, hl: [p], mid: [m1, m2] } });
    }
    if (Math.random() < 0.5) {
      const tri = pick([["A", "C", "F"], ["B", "D", "G"], ["A", "C", "H"], ["B", "D", "E"], ["E", "G", "B"], ["F", "H", "C"]]), p = pick(L.filter((x) => !tri.includes(x) && (() => { const n = cross(vsub(CV[tri[1]], CV[tri[0]]), vsub(CV[tri[2]], CV[tri[0]])); return dot(n, vsub(CV[x], CV[tri[0]])) !== 0; })()));
      const n = cross(vsub(CV[tri[1]], CV[tri[0]]), vsub(CV[tri[2]], CV[tri[0]])), nn = dot(n, n), k = Math.abs(dot(n, vsub(CV[p], CV[tri[0]]))), ans = rootStr(u * k, nn, nn, cm);
      return mc(`Kubus ABCD.EFGH dengan rusuk ${s} cm. Jarak titik ${p} ke bidang ${tri.join("")} = …`, ans, decoys, `Bidang ${tri.join("")} tegak lurus diagonal ruang yang melalui ${p}. Jarak titik sudut ke bidang diagonal segitiga ini = ⅓ atau ⅔ diagonal ruang (s√3): <b>${ans}</b>.`, { cube: { s, hl: [p, ...tri], plane: tri } });
    }
    const ln = pick([["A", "G"], ["B", "H"], ["C", "E"], ["D", "F"], ["A", "C"], ["B", "D"], ["E", "G"], ["F", "H"]]), p = pick(L.filter((x) => !ln.includes(x) && cross(vsub(CV[x], CV[ln[0]]), vsub(CV[ln[1]], CV[ln[0]])).some((v) => v)));
    const d = vsub(CV[ln[1]], CV[ln[0]]), cr = cross(vsub(CV[p], CV[ln[0]]), d), dd = dot(d, d), ans = rootStr(u, dd, dot(cr, cr) * dd, cm);
    return mc(`Kubus ABCD.EFGH dengan rusuk ${s} cm. Jarak titik ${p} ke garis ${ln.join("")} = …`, ans, decoys, `Buat segitiga ${p}${ln.join("")}, lalu jarak = tinggi segitiga dari ${p} = 2·Luas/${ln.join("")}. Hasil: <b>${ans}</b>.`, { cube: { s, hl: [p, ...ln], line: ln } });
  };
  function cubeSVG(o) {
    const k = 62, Pj = ([x, y, z]) => [40 + x * k + y * k * 0.5, 205 - z * k - y * k * 0.42], E = [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["E", "F"], ["F", "G"], ["G", "H"], ["H", "E"], ["A", "E"], ["B", "F"], ["C", "G"], ["D", "H"]], hid = (a, b) => a === "D" || b === "D";
    let s = `<svg class="mcube" viewBox="0 0 330 230">`;
    if (o.plane) s += `<polygon points="${o.plane.map((v) => Pj(CV[v]).join(",")).join(" ")}" fill="rgba(124,58,237,.18)" stroke="#7c3aed"/>`;
    E.forEach(([a, b]) => { const [x1, y1] = Pj(CV[a]), [x2, y2] = Pj(CV[b]); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#334155" stroke-width="2" ${hid(a, b) ? 'stroke-dasharray="5 4" opacity=".6"' : ""}/>`; });
    if (o.line) { const [x1, y1] = Pj(CV[o.line[0]]), [x2, y2] = Pj(CV[o.line[1]]); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e11d48" stroke-width="3"/>`; }
    if (o.mid) { const M = CV[o.mid[0]].map((x, i) => (x + CV[o.mid[1]][i]) / 2), [x, y] = Pj(M); s += `<circle cx="${x}" cy="${y}" r="5" fill="#e11d48"/><text x="${x + 7}" y="${y - 6}" class="mcl" fill="#e11d48">P</text>`; }
    Object.entries(CV).forEach(([n, c]) => { const [x, y] = Pj(c), h = (o.hl || []).includes(n); s += `<circle cx="${x}" cy="${y}" r="${h ? 5 : 3}" fill="${h ? "#e11d48" : "#334155"}"/><text x="${x + (c[0] ? 7 : -16)}" y="${y + (c[2] ? -6 : 16)}" class="mcl" ${h ? 'fill="#e11d48"' : ""}>${n}</text>`; });
    return s + `</svg>`;
  }

  /* 💸 Juragan Tabungan — matematika keuangan */
  GEN.mjuragan = (lv) => {
    if (lv === 1) {
      const M = 500000 * ri(2, 20), i = pick([6, 8, 9, 10, 12]), n = pick([6, 8, 9, 12, 18, 24]), B = (M * i * n) / 1200, asks = Math.random() < 0.5;
      if (!Number.isInteger(B)) return GEN.mjuragan(1);
      return num(`Tabungan ${rp(M)} dengan bunga TUNGGAL ${i}% per tahun. ${asks ? "Besar bunga" : "Saldo"} setelah ${n} bulan = …`, asks ? B : M + B, `Bunga = M × i × n/12 = ${rp(M)} × ${i}% × ${n}/12 = ${rp(B)}.${asks ? "" : ` Saldo = ${rp(M)} + ${rp(B)}.`} Jawaban <b>${rp(asks ? B : M + B)}</b>.`, { at: rp(asks ? B : M + B) });
    }
    if (lv === 2) {
      const M = 1000000 * ri(1, 10), i = pick([5, 10, 20]), n = pick([2, 3]), A = M * (1 + i / 100) ** n, Ar = Math.round(A);
      return num(`Modal ${rp(M)} dibungakan secara MAJEMUK ${i}% per tahun. Nilai akhir setelah ${n} tahun = …`, Ar, `M<sub>n</sub> = M(1 + i)<sup>n</sup> = ${rp(M)} × ${(1 + i / 100).toString().replace(".", ",")}<sup>${n}</sup> = <b>${rp(Ar)}</b>. Bunga majemuk = bunga berbunga.`, { at: rp(Ar), tol: 1 });
    }
    const k = ri(0, 2);
    if (k === 0) { const H = 10000000 * ri(2, 9), p = pick([10, 20]), n = 2, A = H * (1 - p / 100) ** n; return num(`Mesin seharga ${rp(H)} menyusut ${p}% per tahun dari nilai tahun sebelumnya. Nilai mesin setelah ${n} tahun = …`, Math.round(A), `Penyusutan majemuk: H(1 − p)<sup>n</sup> = ${rp(H)} × ${(1 - p / 100).toString().replace(".", ",")}² = <b>${rp(A)}</b>.`, { at: rp(A), tol: 1 }); }
    if (k === 1) { const An = 100000 * ri(5, 30), b1 = 10000 * ri(5, 40); if (b1 >= An) return GEN.mjuragan(3); return num(`Pinjaman dilunasi dengan anuitas ${rp(An)} per bulan. Bunga bulan pertama ${rp(b1)}. Besar angsuran pertama = …`, An - b1, `Anuitas = angsuran + bunga → angsuran pertama = ${rp(An)} − ${rp(b1)} = <b>${rp(An - b1)}</b>.`, { at: rp(An - b1) }); }
    const a1 = 100000 * ri(2, 20), i = 10, n = 3, an = a1 * 1.1 ** (n - 1);
    return num(`Angsuran pertama sebuah anuitas ${rp(a1)} dengan suku bunga ${i}% per periode. Besar angsuran ke-${n} = …`, Math.round(an), `Angsuran membentuk barisan geometri: a<sub>n</sub> = a<sub>1</sub>(1 + i)<sup>n−1</sup> = ${rp(a1)} × 1,1² = <b>${rp(an)}</b>.`, { at: rp(an), tol: 1 });
  };

  /* 🌀 Peta Bilangan Kompleks — bidang Argand */
  const zs = (z) => { const [a, b] = z; if (!b) return n2(a); const bi = `${Math.abs(b) === 1 ? "" : Math.abs(b)}i`; return a ? `${n2(a)} ${b < 0 ? MN : "+"} ${bi}` : `${b < 0 ? MN : ""}${bi}`; };
  GEN.margand = (lv) => {
    const g = [-6, 6, -6, 6], inR = (p) => Math.abs(p[0]) <= 6 && Math.abs(p[1]) <= 6;
    for (;;) {
      const z1 = [ri(-4, 4), nz(-4, 4)], z2 = [nz(-3, 3), ri(-3, 3)];
      const ops = lv === 1 ? [["z₁ + z₂", [z1[0] + z2[0], z1[1] + z2[1]], "jumlahkan bagian real dan imajiner"], ["z̄₁ (sekawan z₁)", [z1[0], -z1[1]], "sekawan: tanda bagian imajiner dibalik"], ["−z₁", [-z1[0], -z1[1]], "negatif: kedua bagian dibalik tandanya"]]
        : lv === 2 ? [["z₁ − z₂", [z1[0] - z2[0], z1[1] - z2[1]], "kurangkan per bagian"], ["i·z₁", [-z1[1], z1[0]], "dikali i = diputar 90° berlawanan jarum jam: (a + bi)i = −b + ai"], ["2z₁ − z₂", [2 * z1[0] - z2[0], 2 * z1[1] - z2[1]], "kalikan skalar lalu kurangkan"]]
        : [["z₁ · z₂", [z1[0] * z2[0] - z1[1] * z2[1], z1[0] * z2[1] + z1[1] * z2[0]], "(a + bi)(c + di) = (ac − bd) + (ad + bc)i, karena i² = −1"], ["z₁²", [z1[0] ** 2 - z1[1] ** 2, 2 * z1[0] * z1[1]], "(a + bi)² = (a² − b²) + 2abi"], ["z₁ / i", [z1[1], -z1[0]], "dibagi i = dikali −i: diputar 90° searah jarum jam"]];
      const [nm, r, why] = pick(ops);
      if (!inR(r) || !inR(z1)) continue;
      const draw = [{ t: "pt", p: z1, l: "z₁", c: "#2563eb" }].concat(nm.includes("z₂") ? [{ t: "pt", p: z2, l: "z₂", c: "#d97706" }] : []);
      return plot(`z₁ = ${zs(z1)}${nm.includes("z₂") ? `, z₂ = ${zs(z2)}` : ""}. Klik letak <b>${nm}</b> pada bidang kompleks.`, r, g, draw, [{ t: "pt", p: r, l: "", c: "#16a34a" }], `Aturan: ${why}. Hasil ${nm} = ${zs(r)} → titik <b>${pt(r)}</b> (Re, Im).`, { ax: ["Re", "Im"] });
    }
  };

  /* =========================================================
     DATA GAME (tema, lintasan balapan, cerita)
     ========================================================= */
  const DEF = [
    ["mroket", "Roket Pangkat", "🚀", "🪐", "#4f46e5", "Isi bahan bakar roket dengan menjawab soal pangkat, akar, dan logaritma. Setiap jawaban benar mendorong roketmu menuju planet! Pangkat negatif, pecahan, dan persamaan eksponen menanti di orbit tinggi."],
    ["mmenara", "Menara Pola", "🧱", "🏰", "#b45309", "Bangun menara bata dengan menemukan pola barisan: suku hilang, suku ke-n, jumlah deret, sampai deret tak hingga. Pola benar = bata baru!"],
    ["mbelanja", "Belanja Rahasia", "🛒", "🏪", "#059669", "Kasir kantin lupa harga! Pecahkan sistem persamaan dari struk belanja (SPLDV & SPLTV) untuk menebak harga setiap barang."],
    ["mpatroli", "Patroli Garis Bilangan", "🚓", "🏁", "#0284c7", "Jadi polisi garis bilangan: tandai SEMUA bilangan bulat yang memenuhi pertidaksamaan linear, kuadrat, rasional, dan nilai mutlak. Satu salah tandai = patroli gagal!"],
    ["mparabola", "Tembak Parabola", "🏀", "🥅", "#ea580c", "Bola basket melayang membentuk parabola. Tembak tepat ke titik puncak atau titik potong grafik hanya dari persamaannya, tanpa melihat gambar!"],
    ["mpengintai", "Menara Pengintai", "📐", "🗼", "#0f766e", "Penjaga menara memakai trigonometri: sudut istimewa, kuadran, sudut elevasi, aturan kosinus, dan luas segitiga."],
    ["mnavigasi", "Navigasi Kapal", "🧭", "⚓", "#1d4ed8", "Nakhoda harus menjumlahkan vektor arah angin dan arus. Klik pelabuhan tujuan di peta koordinat, termasuk titik pembagi ruas."],
    ["mdetektif", "Detektif Data", "📊", "🔍", "#7c3aed", "Ungkap rahasia data: rata-rata, median, modus, kuartil, ragam, dan rata-rata gabungan. Satu angka bisa membongkar kasus!"],
    ["mkasino", "Kasino Kelas", "🎲", "💎", "#be123c", "Dadu, kartu, dan kelereng: hitung peluang dengan tepat, termasuk kejadian majemuk dan frekuensi harapan. Bukan judi, ini matematika!"],
    ["mmesin", "Mesin Fungsi", "⚙️", "🏭", "#475569", "Masukkan angka ke mesin f dan g yang dirangkai. Hitung keluaran fungsi komposisi, lalu putar balik mesinnya dengan fungsi invers."],
    ["mradar", "Radar Lingkaran", "⭕", "📡", "#0891b2", "Radar menangkap sinyal berbentuk persamaan lingkaran. Klik pusat dan titik ekstremnya pada layar radar."],
    ["mpemburu", "Pemburu Akar", "🧮", "🎯", "#65a30d", "Buru semua akar polinomial yang bersembunyi! Gunakan faktor, Horner, dan teorema sisa/faktor."],
    ["mkodemat", "Kode Matriks", "🔲", "🔓", "#9333ea", "Pesan rahasia disandikan dengan matriks. Jumlahkan, kalikan, cari determinan, dan pecahkan invers untuk membuka brankas."],
    ["mpabrik", "Pabrik Untung", "🏭", "💰", "#16a34a", "Atur produksi pabrik dengan program linear. Temukan titik pojok daerah penyelesaian yang memberi untung maksimum."],
    ["mcermin", "Cermin Ajaib", "🪞", "✨", "#db2777", "Titik masuk ke ruang cermin: ditranslasi, dicerminkan, dirotasi, dan didilatasi. Klik di mana bayangannya muncul!"],
    ["mdomino", "Domino Induksi", "🧩", "🏆", "#c2410c", "Bukti induksi seperti domino: susun langkah bukti dengan urutan yang benar dan kenali P(k + 1) yang tepat."],
    ["mteleskop", "Teleskop Limit", "🔭", "🌌", "#1e3a8a", "Arahkan teleskop ke nilai yang DIDEKATI fungsi: substitusi, faktorisasi bentuk 0/0, kali sekawan, sampai limit tak hingga."],
    ["mcoaster", "Roller Coaster Gradien", "🎢", "🎡", "#dc2626", "Rancang lintasan roller coaster dengan turunan: gradien, garis singgung, titik puncak-lembah, dan optimasi."],
    ["mpetak", "Petak Luas", "🏞️", "🌳", "#15803d", "Bagikan petak tanah melengkung dengan integral: integral tentu, luas di bawah kurva, luas antara dua kurva, dan volume benda putar."],
    ["msaklar", "Saklar Logika", "🔌", "💡", "#ca8a04", "Nyalakan lampu dengan mengatur saklar p dan q! Kuasai tabel kebenaran, ingkaran, kontraposisi, dan penarikan kesimpulan."],
    ["mgembok", "Pembobol Gembok", "🔐", "🗝️", "#57534e", "Hitung berapa banyak kemungkinan kode, susunan, dan pilihan dengan aturan perkalian, permutasi, dan kombinasi."],
    ["mkubus", "Laba-laba Kubus", "🧊", "🕸️", "#0e7490", "Laba-laba merayap di kubus ABCD.EFGH. Hitung jarak titik ke titik, ke garis, dan ke bidang dengan Pythagoras dan vektor."],
    ["mjuragan", "Juragan Tabungan", "💸", "🏦", "#047857", "Kelola tabungan dan pinjaman: bunga tunggal, bunga majemuk, penyusutan, dan anuitas. Juragan cerdas paham bunga!"],
    ["margand", "Peta Bilangan Kompleks", "🌀", "🧿", "#6d28d9", "Bilangan kompleks hidup di bidang Argand. Jumlahkan, kalikan, dan putar bilangan dengan i, lalu klik letaknya."]
  ];
  const LVN = ["", "🟢 Mudah", "🟡 Sedang", "🔴 Sulit"], BASE = [0, 10, 15, 20];

  /* ---------- pemeriksa jawaban ---------- */
  function pAns(v) {
    if (typeof v === "number") return v;
    const s = String(v ?? "").replace(/−/g, "-").replace(/\s/g, "");
    const m = s.match(/^(-?[\d.,]+)\/(-?[\d.,]+)$/);
    if (m) { const a = parseNum(m[1]), b = parseNum(m[2]); return b ? a / b : NaN; }
    return parseNum(s);
  }
  const part = (a, b) => (b ? a / b : 0);
  /* nilai 0..1 (jawaban sebagian benar mendapat poin sebagian untuk tipe berisi banyak butir) */
  function grade(pz, v) {
    if (v === null || v === undefined) return 0;
    switch (pz.k) {
      case "num": { const x = pAns(v); return Number.isFinite(x) && Math.abs(x - pz.a) <= (pz.tol ?? (Number.isInteger(pz.a) ? 1e-9 : 0.006)) ? 1 : 0; }
      case "mc": case "stack": case "map": return v === pz.a ? 1 : 0;
      case "plot": return Array.isArray(v) && v[0] === pz.a[0] && v[1] === pz.a[1] ? 1 : 0;
      case "multi": { if (!Array.isArray(v)) return 0; const tp = v.filter((i) => pz.a.includes(i)).length, fp = v.length - tp; return tp === pz.a.length && !fp ? 1 : Math.max(0, (tp - fp) / Math.max(1, pz.a.length)) * 0.99; }
      case "order": return Array.isArray(v) ? part(v.filter((x, i) => x === pz.a[i]).length, pz.a.length) : 0;
      case "mat": return Array.isArray(v) ? part(pz.a.flat().filter((x, i) => Math.abs(pAns(v[i]) - x) < 1e-9).length, 4) : 0;
      case "bins": case "pairs": case "cloze": return Array.isArray(v) ? part(pz.a.filter((x, i) => v[i] === x).length, pz.a.length) : 0;
      case "scale": { const d = Math.abs(+v - pz.a); return !Number.isFinite(d) ? 0 : d <= pz.tol ? 1 : d <= pz.tol * 2.5 ? 0.5 : 0; }
    }
    return 0;
  }
  const check = (pz, v) => grade(pz, v) >= 0.999;
  const sFmt = (pz, v) => (pz.fmt === "th" ? (v < 0 ? `${-v} SM` : String(v)) : fmtN(+(+v).toFixed(4))) + (pz.unit ? " " + pz.unit : "");
  const clampS = (pz, v) => Math.min(pz.max, Math.max(pz.min, v));
  const clozeHTML = (pz, v, show) => pz.t.map((s, i) => esc(s) + (i < pz.bl.length ? (show ? (v && v[i] === pz.a[i] ? `<b class="cz ok">${esc(pz.bl[i][pz.a[i]])}</b>` : `${v && v[i] != null ? `<s class="cz bad">${esc(pz.bl[i][v[i]])}</s> ` : ""}<b class="cz ok">${esc(pz.bl[i][pz.a[i]])}</b>`) : `<b>${esc(pz.bl[i][pz.a[i]])}</b>`) : "")).join("");
  function ansText(pz) {
    switch (pz.k) {
      case "num": return pz.at || n2(pz.a);
      case "mc": return pz.o[pz.a];
      case "plot": return pt(pz.a);
      case "multi": return pz.a.length ? [...pz.a].sort((a, b) => a - b).map((i) => pz.it[i]).join(" · ") : "(tidak ada)";
      case "order": return pz.a.map((i, j) => `${j + 1}. ${pz.it[i]}`).join("<br>");
      case "mat": return matH(pz.a);
      case "bins": return pz.it.map((t, i) => `${esc(t)} → ${esc(pz.cats[pz.a[i]])}`).join("<br>");
      case "pairs": return pz.L.map((l, i) => `${esc(l)} → ${esc(pz.R[pz.a[i]])}`).join("<br>");
      case "cloze": return clozeHTML(pz, null, false);
      case "scale": return sFmt(pz, pz.a);
      case "map": return esc(pz.pts[pz.a][0]);
      case "stack": return esc(pz.L[pz.a]);
    }
    return "";
  }
  const corr = (pz) => (pz.k === "mat" ? pz.a.flat() : pz.a);
  function wrongOf(pz) {
    const other = (n) => pick([...Array(n).keys()].filter((i) => i !== pz.a));
    switch (pz.k) {
      case "num": { const d = pick([1, -1, 2, -2]) * (Math.abs(pz.a) >= 50 ? Math.max(1, Math.round(Math.abs(pz.a) * 0.1)) : 1); return pz.a + d; }
      case "mc": return other(pz.o.length);
      case "stack": return other(pz.L.length);
      case "map": return other(pz.pts.length);
      case "plot": { const [x0, x1] = pz.g, d = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); const p = [pz.a[0] + d[0], pz.a[1] + d[1]]; return p[0] < x0 || p[0] > x1 ? [pz.a[0] - d[0], pz.a[1] - d[1]] : p; }
      case "multi": { const i = ri(0, pz.it.length - 1); return pz.a.includes(i) ? pz.a.filter((x) => x !== i) : [...pz.a, i]; }
      case "order": { const v = pz.a.slice(), i = ri(0, v.length - 2); [v[i], v[i + 1]] = [v[i + 1], v[i]]; return v; }
      case "mat": { const v = pz.a.flat(); v[ri(0, 3)] += pick([1, -1]); return v; }
      case "bins": { const v = pz.a.slice(), i = ri(0, v.length - 1); v[i] = (v[i] + 1 + ri(0, pz.cats.length - 2)) % pz.cats.length; return v; }
      case "pairs": { const v = pz.a.slice(), i = ri(0, v.length - 2); [v[i], v[i + 1]] = [v[i + 1], v[i]]; return v; }
      case "cloze": { const v = pz.a.slice(), i = ri(0, v.length - 1); v[i] = (v[i] + 1) % pz.bl[i].length; return v; }
      case "scale": { const d = pz.tol * (3 + Math.random() * 2), up = pz.a + d <= pz.max, v = up ? pz.a + d : pz.a - d; return Math.round(v / pz.step) * pz.step; }
    }
  }
  /* kartu bantuan 💡: petunjuk sesuai tipe soal */
  function makeHint(pz) {
    const wr = (n) => U.shuffle([...Array(n).keys()].filter((i) => i !== pz.a));
    const rnd = (x) => (Math.abs(x) >= 100 ? Math.round(x / 10) * 10 : Math.abs(x) >= 10 ? Math.round(x) : Math.round(x * 10) / 10);
    switch (pz.k) {
      case "mc": return { hide: wr(pz.o.length).slice(0, Math.max(1, pz.o.length - 2)), txt: "Pilihan yang keliru dikurangi." };
      case "stack": return { hide: wr(pz.L.length).slice(0, Math.ceil((pz.L.length - 1) / 2)), txt: "Sebagian pilihan yang keliru disembunyikan." };
      case "map": return { hide: wr(pz.pts.length).slice(0, Math.ceil((pz.pts.length - 1) / 2)), txt: "Separuh titik yang keliru disembunyikan." };
      case "bins": case "pairs": case "cloze": return { fix: ri(0, pz.a.length - 1), txt: "Satu jawaban sudah diisikan dengan benar." };
      case "multi": return pz.a.length ? { fix: pick(pz.a), txt: "Satu pilihan yang benar sudah ditandai." } : { txt: "Perhatikan: bisa jadi tidak ada yang memenuhi." };
      case "order": return { fix: 0, txt: "Urutan pertama sudah dipasang." };
      case "scale": { const w = pz.tol * 4, lo = clampS(pz, Math.floor((pz.a - w * (0.2 + 0.6 * Math.random())) / pz.step) * pz.step); return { txt: `Jawaban ada di antara ${sFmt(pz, lo)} dan ${sFmt(pz, clampS(pz, Math.ceil((lo + w) / pz.step) * pz.step))}.` }; }
      case "num": { const a = pz.a; let lo, hi; if (Number.isInteger(a) && Math.abs(a) < 20) { lo = a - ri(1, 3); hi = a + ri(1, 3); } else { lo = rnd(a * (0.72 + 0.2 * Math.random())); hi = rnd(a * (1.08 + 0.2 * Math.random())); if (lo > hi) [lo, hi] = [hi, lo]; } return { txt: `Jawaban ada di antara ${n2(lo)} dan ${n2(hi)}.` }; }
      case "plot": return { txt: `Koordinat x jawabannya adalah ${n2(pz.a[0])}.` };
      case "mat": return { txt: `Elemen kiri atas = ${n2(pz.a[0][0])}.` };
    }
    return { txt: "Baca kembali soal dengan teliti." };
  }

  /* ---------- tampilan bidang koordinat ---------- */
  function plotSVG(pz, o) {
    const [x0, x1, y0, y1] = pz.g, W = 340, s = W / (x1 - x0 + 1), H = s * (y1 - y0 + 1);
    const X = (x) => +((x - x0 + 0.5) * s).toFixed(1), Y = (y) => +((y1 - y + 0.5) * s).toFixed(1);
    let g = "";
    for (let x = x0; x <= x1; x++) g += `<line x1="${X(x)}" y1="${Y(y1)}" x2="${X(x)}" y2="${Y(y0)}" class="${x === 0 ? "ax" : "gl"}"/>`;
    for (let y = y0; y <= y1; y++) g += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" class="${y === 0 ? "ax" : "gl"}"/>`;
    const oy = Math.min(Math.max(0, y0), y1), ox = Math.min(Math.max(0, x0), x1);
    for (let x = x0; x <= x1; x++) if (x && x % 2 === 0) g += `<text x="${X(x)}" y="${Y(oy) + s * 0.75}" class="tk">${n2(x)}</text>`;
    for (let y = y0; y <= y1; y++) if (y && y % 2 === 0) g += `<text x="${X(ox) - s * 0.35}" y="${Y(y) + 4}" class="tk" text-anchor="end">${n2(y)}</text>`;
    const ax = pz.ax || ["x", "y"];
    g += `<text x="${X(x1) + s * 0.1}" y="${Y(oy) - 5}" class="axl" text-anchor="end">${ax[0]}</text><text x="${X(ox) + 6}" y="${Y(y1) + 4}" class="axl">${ax[1]}</text>`;
    const els = (pz.draw || []).concat(o.after ? pz.after || [] : []);
    for (const e of els) {
      if (e.t === "fn") { let d = "", pen = false; for (let x = x0 - 0.5; x <= x1 + 0.5; x += 0.05) { const y = pv(e.c, x); if (y < y0 - 0.5 || y > y1 + 0.5) { pen = false; continue; } d += `${pen ? "L" : "M"}${X(x)} ${Y(y)} `; pen = true; } g += `<path d="${d}" class="fnl"/>`; }
      if (e.t === "circ") g += `<circle cx="${X(e.c[0])}" cy="${Y(e.c[1])}" r="${e.r * s}" class="fnl" fill="none"/><circle cx="${X(e.c[0])}" cy="${Y(e.c[1])}" r="3" fill="#7c3aed"/>`;
      if (e.t === "poly") g += `<polygon points="${e.ps.map((p) => X(p[0]) + "," + Y(p[1])).join(" ")}" fill="${e.c}" fill-opacity=".22" stroke="${e.c}" stroke-width="2"/>`;
      if (e.t === "seg") g += `<line x1="${X(e.a[0])}" y1="${Y(e.a[1])}" x2="${X(e.b[0])}" y2="${Y(e.b[1])}" stroke="${e.c}" stroke-width="2.5" stroke-dasharray="6 4"/>`;
      if (e.t === "vec") g += `<line x1="${X(e.a[0])}" y1="${Y(e.a[1])}" x2="${X(e.b[0])}" y2="${Y(e.b[1])}" stroke="${e.c}" stroke-width="3" marker-end="url(#mar${e.c.slice(1)})"/><defs><marker id="mar${e.c.slice(1)}" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="${e.c}"/></marker></defs><text x="${(X(e.a[0]) + X(e.b[0])) / 2 + 6}" y="${(Y(e.a[1]) + Y(e.b[1])) / 2 - 6}" class="vl" fill="${e.c}">${e.l}</text>`;
      if (e.t === "pt") g += `<circle cx="${X(e.p[0])}" cy="${Y(e.p[1])}" r="5" fill="${e.c}"/>${e.l ? `<text x="${X(e.p[0]) + 7}" y="${Y(e.p[1]) - 7}" class="vl" fill="${e.c}">${e.l}</text>` : ""}`;
    }
    if (o.sel && Array.isArray(o.sel)) g += `<circle cx="${X(o.sel[0])}" cy="${Y(o.sel[1])}" r="${s * 0.42}" class="${o.after ? (o.ok ? "selok" : "selbad") : "sel"}"/>`;
    if (o.after && pz.k === "plot") g += `<circle cx="${X(pz.a[0])}" cy="${Y(pz.a[1])}" r="${s * 0.34}" class="ansr"/>`;
    if (o.hit) for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) g += `<circle cx="${X(x)}" cy="${Y(y)}" r="${s * 0.5}" class="hit" data-act="sel" data-t="${x},${y}"/>`;
    return `<svg class="mplot" viewBox="${-4} ${-4} ${W + 8} ${H + 8}">${g}</svg>`;
  }

  /* ---------- peta (Indonesia / dunia) untuk soal tipe "map" ---------- */
  function mapSVG(pz, o) {
    const M = (GK.MTK.MAPS || {})[pz.m]; if (!M) return "";
    const [lo0, lo1, la0, la1] = M.box, W = 360, kx = W / (lo1 - lo0), H = +((la1 - la0) * kx).toFixed(1);
    const X = (v) => +((v - lo0) * kx).toFixed(1), Y = (v) => +((la1 - v) * kx).toFixed(1), hide = o.hide || [];
    let g = M.land.map((p) => `<polygon points="${p.map(([a, b]) => X(a) + "," + Y(b)).join(" ")}" class="bland"/>`).join("");
    if (M.water) g += M.water.map((p) => `<polygon points="${p.map(([a, b]) => X(a) + "," + Y(b)).join(" ")}" fill="${M.bg || "#e0f2fe"}"/>`).join("");
    if (M.sea) g += M.sea.map(([t, a, b]) => `<text x="${X(a)}" y="${Y(b)}" class="bsea">${t}</text>`).join("");
    pz.pts.forEach(([n, lo, la], i) => {
      if (hide.includes(i)) return;
      const x = X(lo), y = Y(la), cls = o.after ? (i === pz.a ? "ok" : i === o.sel ? "bad" : "") : o.sel === i ? "sel" : "";
      g += `<g class="bdot ${cls}"><circle cx="${x}" cy="${y}" r="6.5" class="bdc"/>${o.after ? `<text x="${x}" y="${y - 10}" class="bdl">${esc(n)}</text>` : `<text x="${x + 9}" y="${y + 4}" class="bdn">${i + 1}</text>`}${o.pick ? `<circle cx="${x}" cy="${y}" r="15" class="bhit" data-act="msel" data-i="${i}"/>` : ""}</g>`;
    });
    return `<svg class="bmap" viewBox="-6 -6 ${W + 12} ${H + 12}" style="background:${M.bg || "#e0f2fe"}">${g}</svg>`;
  }
  const stackHTML = (pz, o) => `<div class="bstack">${pz.L.map((l, i) => { const gone = (o.hide || []).includes(i), cls = o.after ? (i === pz.a ? "ok" : i === o.sel ? "bad" : "") : ""; return `<button class="bst ${cls} ${gone ? "gone" : ""}" style="--k:${i};--n:${pz.L.length}" ${o.pick && !gone ? `data-act="answer" data-i="${i}"` : "disabled"}><span>${pz.num === false ? "" : i + 1}</span>${esc(l)}</button>`; }).join("")}</div>`;

  /* ---------- status UI lokal (jawaban sementara, tidak dikirim sampai dikunci) ---------- */
  let ui = { key: null };
  const uiFor = (st) => { const key = st.uid + ":" + st.k + ":" + (st.stealer || ""); if (ui.key !== key) ui = { key, f: ["", "", "", ""], af: 0, sel: null, m: [], seq: [], b: [], p: [], sc: null }; return ui; };
  function applyFix(pz, U_, H) {
    if (!H || H.fix === undefined) return;
    if (pz.k === "bins") U_.b[H.fix] = pz.a[H.fix];
    if (pz.k === "pairs" || pz.k === "cloze") U_.p[H.fix] = pz.a[H.fix];
    if (pz.k === "multi" && !U_.m.includes(H.fix)) U_.m.push(H.fix);
    if (pz.k === "order" && U_.seq[0] !== pz.a[0]) U_.seq = [pz.a[0], ...U_.seq.filter((x) => x !== pz.a[0])];
  }

  function keypad() {
    const K = [["7", "8", "9", "⌫"], ["4", "5", "6", "/"], ["1", "2", "3", "−"], ["0", ",", "C", "✓"]];
    return `<div class="mkp">${K.flat().map((k) => `<button class="mk ${k === "✓" ? "ok" : /[⌫C]/.test(k) ? "fn" : ""}" data-act="${k === "✓" ? "submit" : "key"}" data-t="${k}">${k === "✓" ? "Kunci" : k}</button>`).join("")}</div>`;
  }
  const selOpts = (arr, cur) => `<option value="">— pilih —</option>` + arr.map((r, j) => `<option value="${j}" ${cur === j ? "selected" : ""}>${esc(r)}</option>`).join("");

  function puzzleUI(pz, st, mine, U_) {
    const H = st.hint || {}, hide = H.hide || [], fx = H.fix;
    applyFix(pz, U_, H);
    const vis = pz.cube ? cubeSVG(pz.cube) : pz.kind2 === "plotview" ? plotSVG(pz, {}) : "";
    let h = `<div class="mq">${pz.q}</div>${vis}${mine && H.txt ? `<div class="bhint">💡 ${H.txt}</div>` : ""}`;
    if (pz.k === "map") h += mapSVG(pz, { pick: mine, sel: U_.sel, hide });
    if (pz.k === "stack") h += stackHTML(pz, { pick: mine, hide });
    if (!mine) return h;
    if (pz.k === "num") h += `<div class="mans"><input class="min" id="mi0" inputmode="none" autocomplete="off" value="${esc(U_.f[0])}" placeholder="Jawabanmu"></div>${keypad()}`;
    if (pz.k === "mat") h += `<div class="mmat big"><span class="mmb">${[0, 1, 2, 3].map((i) => `<input class="min mcell ${U_.af === i ? "on" : ""}" id="mi${i}" data-c="${i}" inputmode="none" autocomplete="off" value="${esc(U_.f[i])}">`).join("")}</span></div>${keypad()}`;
    if (pz.k === "mc") h += `<div class="opts">${pz.o.map((o, i) => `<button class="opt ${hide.includes(i) ? "gone" : ""}" ${hide.includes(i) ? "disabled" : `data-act="answer" data-i="${i}"`}><span class="optl">${"ABCDEF"[i]}</span>${esc(o)}</button>`).join("")}</div>`;
    if (pz.k === "plot") h += `${plotSVG(pz, { hit: 1, sel: U_.sel })}<div class="center mplot-bar"><span class="pill">${U_.sel ? "Pilihan: " + pt(U_.sel) : "Ketuk titik pada grid"}</span><button class="btn" data-act="submit" ${U_.sel ? "" : "disabled"}>🎯 Kunci</button></div>`;
    if (pz.k === "map") h += `<div class="center mplot-bar"><span class="pill">${U_.sel !== null ? `Pilihan: titik ${U_.sel + 1}` : "Ketuk salah satu titik di peta"}</span><button class="btn" data-act="submit" ${U_.sel !== null ? "" : "disabled"}>📍 Kunci</button></div>`;
    if (pz.k === "multi") h += `<div class="mchips">${pz.it.map((t, i) => `<button class="mchip ${U_.m.includes(i) ? "on" : ""}" ${i === fx ? "disabled" : `data-act="tog" data-i="${i}"`}>${esc(t)}</button>`).join("")}</div><div class="center"><button class="btn big" data-act="submit">✅ Kunci jawaban (${U_.m.length} dipilih)</button></div>`;
    if (pz.k === "order") h += `<ol class="mseq">${U_.seq.map((i) => `<li>${esc(pz.it[i])}</li>`).join("") || `<li class="muted">Ketuk pilihan di bawah sesuai urutan…</li>`}</ol><div class="mord">${pz.it.map((t, i) => `<button class="hcard ${U_.seq.includes(i) ? "sel" : ""}" data-act="ord" data-i="${i}" ${U_.seq.includes(i) ? "disabled" : ""}>${esc(t)}</button>`).join("")}</div><div class="center"><button class="btn ghost" data-act="ordreset">↺ Ulang</button> <button class="btn" data-act="submit" ${U_.seq.length === pz.it.length ? "" : "disabled"}>✅ Kunci urutan</button></div>`;
    if (pz.k === "bins") {
      const n = pz.it.filter((_, i) => U_.b[i] != null).length;
      h += `<div class="bbins">${pz.it.map((t, i) => `<div class="bbrow ${i === fx ? "fixed" : ""}"><div class="bbt">${esc(t)}</div><div class="bbc">${pz.cats.map((c, j) => `<button class="bbk ${U_.b[i] === j ? "on" : ""}" style="--k:${j}" ${i === fx ? "disabled" : `data-act="bin" data-i="${i}" data-c="${j}"`}>${esc(c)}</button>`).join("")}</div></div>`).join("")}</div><div class="center"><button class="btn big" data-act="submit">✅ Kunci (${n}/${pz.it.length} terisi)</button></div>`;
    }
    if (pz.k === "pairs") h += `<div class="bpairs">${pz.L.map((l, i) => `<label class="bprow"><span>${esc(l)}</span><select data-p="${i}" ${i === fx ? "disabled" : ""}>${selOpts(pz.R, U_.p[i])}</select></label>`).join("")}</div><div class="center"><button class="btn big" data-act="submit">✅ Kunci pasangan</button></div>`;
    if (pz.k === "cloze") h += `<div class="bcloze">${pz.t.map((s, i) => esc(s) + (i < pz.bl.length ? `<select data-p="${i}" ${i === fx ? "disabled" : ""}>${selOpts(pz.bl[i], U_.p[i])}</select>` : "")).join("")}</div><div class="center"><button class="btn big" data-act="submit">✅ Kunci jawaban</button></div>`;
    if (pz.k === "scale") {
      if (U_.sc === null) U_.sc = clampS(pz, Math.round((pz.min + pz.max) / 2 / pz.step) * pz.step);
      h += `<div class="bscale"><div class="bsv"><b id="bsv">${sFmt(pz, U_.sc)}</b></div><input type="range" id="bsr" min="${pz.min}" max="${pz.max}" step="${pz.step}" value="${U_.sc}"><div class="bsm"><span>${sFmt(pz, pz.min)}</span><span>${sFmt(pz, pz.max)}</span></div><div class="bsn">${[-10, -1, 1, 10].map((d) => `<button class="mk fn" data-act="nudge" data-i="${d}">${d > 0 ? "+" : "−"}${fmtN(+(Math.abs(d) * pz.step).toFixed(4))}</button>`).join("")}</div></div><div class="center"><button class="btn big" data-act="submit">🎯 Kunci</button></div>`;
    }
    return h;
  }
  function reviewUI(pz, v) {
    const row = (ok, a, b, c) => `<div class="${ok ? "ok" : "bad"}">${ok ? "✅" : "❌"} ${a} → <b>${b}</b>${!ok && c ? ` <s>${c}</s>` : ""}</div>`;
    if (pz.k === "bins") return `<div class="brev">${pz.it.map((t, i) => row(v && v[i] === pz.a[i], esc(t), esc(pz.cats[pz.a[i]]), v && v[i] != null ? esc(pz.cats[v[i]]) : "")).join("")}</div>`;
    if (pz.k === "pairs") return `<div class="brev">${pz.L.map((t, i) => row(v && v[i] === pz.a[i], esc(t), esc(pz.R[pz.a[i]]), v && v[i] != null ? esc(pz.R[v[i]]) : "")).join("")}</div>`;
    if (pz.k === "cloze") return `<div class="brev bcloze">${clozeHTML(pz, v, true)}</div>`;
    if (pz.k === "scale") return `<div class="brev"><div>Jawabanmu: <b>${v == null ? "-" : sFmt(pz, v)}</b> · Kunci: <b>${sFmt(pz, pz.a)}</b> <span class="muted">(toleransi ±${sFmt({ ...pz, fmt: "" }, pz.tol)})</span></div></div>`;
    if (pz.k === "order" && Array.isArray(v)) return `<div class="brev">${pz.a.map((x, j) => `<div class="${v[j] === x ? "ok" : "bad"}">${v[j] === x ? "✅" : "❌"} ${j + 1}. <b>${esc(pz.it[x])}</b></div>`).join("")}</div>`;
    return "";
  }
  function resultUI(pz, res) {
    const R = res.steal || res, v = R.v;
    let mine = "";
    if (R.timeout && v == null) mine = "⏰ Waktu habis";
    else if (pz.k === "mc") mine = esc(pz.o[v] ?? "-");
    else if (pz.k === "num") mine = esc(String(v));
    else if (pz.k === "plot") mine = pt(v);
    else if (pz.k === "multi") mine = v && v.length ? [...v].sort((a, b) => a - b).map((i) => esc(pz.it[i])).join(" · ") : "(kosong)";
    else if (pz.k === "mat") mine = matH([[v[0], v[1]], [v[2], v[3]]].map((r) => r.map((x) => esc(String(x)) || "?")));
    else if (pz.k === "map") mine = v == null ? "-" : esc(pz.pts[v][0]);
    else if (pz.k === "stack") mine = v == null ? "-" : esc(pz.L[v]);
    const vis = pz.cube ? cubeSVG(pz.cube) : pz.k === "plot" || pz.kind2 === "plotview" ? plotSVG(pz, { after: 1, sel: pz.k === "plot" && !R.timeout ? v : null, ok: R.ok }) : pz.k === "map" ? mapSVG(pz, { after: 1, sel: v }) : pz.k === "stack" ? stackHTML(pz, { after: 1, sel: v }) : "";
    const rev = reviewUI(pz, v), simple = !rev;
    const head = (r, nmx) => `${nmx ? `${esc(nmx)}: ` : ""}${r.ok ? `✅ Benar! +${r.pts} poin` : r.frac >= 0.5 ? `🟡 Sebagian benar (${Math.round(r.frac * 100)}%)${r.pts ? ` ${r.pts > 0 ? "+" : ""}${r.pts} poin` : ""}` : `❌ Belum tepat${r.pts < 0 ? ` (${r.pts} poin)` : ""}`}`;
    const lines = res.steal ? `<div>${head(res, res.wn)}</div><div>⚡ ${head(res.steal, res.steal.wn)}</div>` : `<b>${head(res)}</b>`;
    return `<div class="mq">${pz.q}</div>${vis}<div class="result ${R.ok ? "good" : "badx"}">${lines}${res.bet > 1 ? `<div class="small">🎰 Taruhan ×${res.bet}</div>` : ""}${res.life !== undefined ? `<div class="small">❤️ Sisa nyawa: ${Math.max(0, res.life)}</div>` : ""}${simple && pz.k !== "map" && pz.k !== "stack" ? `<div class="small">Jawaban: ${mine}</div>` : ""}${simple && !R.ok ? `<div class="small">Kunci: <b>${ansText(pz)}</b></div>` : ""}</div>${rev}<div class="mex">💡 <b>Pembahasan.</b> ${pz.ex}</div>`;
  }

  /* ---------- mesin game ---------- */
  const TW = {
    race: ["🏁 Balapan", "Kumpulkan poin terbanyak; jawab cepat dan beruntun untuk bonus."],
    taruhan: ["🎰 Taruhan", "Sebelum soal muncul, pasang taruhan ×1, ×2, atau ×3. Benar: poin dikali taruhan. Salah: kehilangan 5 × (taruhan − 1) poin."],
    nyawa: ["❤️ Tiga Nyawa", "Setiap pemain punya 3 nyawa. Salah atau kehabisan waktu = −1 nyawa; nyawa habis = tersingkir. Yang bertahan sampai akhir mendapat +15 poin."],
    rebut: ["⚡ Rebutan", "Jika pemain salah atau kehabisan waktu, pemain berikutnya boleh merebut soal yang sama untuk setengah poin."]
  };
  const KIND = { num: "isian angka", mc: "pilihan ganda", plot: "klik grafik", multi: "pilih semua yang benar", order: "susun urutan", mat: "isi matriks", bins: "kelompokkan", pairs: "jodohkan", cloze: "lengkapi kalimat", scale: "geser penggaris", map: "tunjuk peta", stack: "pilih lapisan" };
  const SLOW = ["order", "mat", "bins", "pairs", "cloze"];
  const turnOf = (st) => st.players[st.k % st.players.length];
  const lvOf = (st) => (st.lv === "naik" ? 1 + Math.min(2, Math.floor((Math.floor(st.k / st.players.length) * 3) / st.n)) : +st.lv);
  function newTurn(st, gen) {
    const lv = lvOf(st), ch = U.ch(st.chId);
    let pz = null;
    for (let t = 0; t < 20 && !pz; t++) {
      try { pz = gen(lv, ch); } catch (e) { console.error(e); }
      if (pz && pz.k === "mc" && (pz.o.length < 2 || pz.a < 0)) pz = null;
    }
    if (!pz) { const q = GK.drawQ(st, st.chId, lv); pz = { k: "mc", q: esc(q.q), o: q.o, a: q.a, ex: esc(q.e) }; }
    st.pz = pz; st.plv = lv; st.res = null; st.hint = null; st.stealer = null; st.bet = 1; st.phase = "play";
    st.dur = st.sec * 1000 * (SLOW.includes(pz.k) ? 1.5 : 1); st.t0 = Date.now(); st.ends = st.t0 + st.dur;
  }
  function makeGame(def, gen, cfg = {}) {
    const [id, name, icon, goal, col, story, tw0 = "race"] = def;
    const alive = (st, p) => st.tw !== "nyawa" || (st.lives[p.id] ?? 3) > 0;
    const WD = () => (window.DUNIA && DUNIA.of(id)) || null;
    const wlog = (st, m) => { if (!m) return; st.wlast = m; st.log.unshift(m); st.log = st.log.slice(0, 6); };
    function wApply(st, i) {
      const D = WD(), P = st.wp; if (!D || !P) return;
      if (!P.c.some((c) => c.i === i)) i = P.c[0].i;
      st.wp = null;
      try { wlog(st, D.W.apply(st, st.w, P.pid, i, P.lv)); } catch (e) { console.error(e); }
    }
    function advance(st) {
      const D = WD();
      st.k++;
      if (D && D.W.round && st.k % st.players.length === 0 && st.k < st.n * st.players.length) { try { wlog(st, D.W.round(st, st.w)); } catch (e) { console.error(e); } }
      if (st.k >= st.n * st.players.length) finish(st); else nextTurn(st);
    }
    const who = (st) => (st.phase === "steal" ? st.players.find((p) => p.id === st.stealer) : turnOf(st));
    const last = (st) => st.k + 1 >= st.n * st.players.length;
    function finish(st) {
      if (st.tw === "nyawa") st.players.forEach((p) => { if ((st.lives[p.id] ?? 3) > 0) st.totals[p.id] = tot(st, p.id) + 15; });
      const D = WD(); if (D && st.w && D.W.final && !st.wfin) { try { st.wfin = D.W.final(st, st.w) || " "; } catch (e) { console.error(e); } }
      st.phase = "final";
    }
    function nextTurn(st) {
      if (st.tw === "nyawa" && !st.players.some((p) => alive(st, p))) return finish(st);
      while (!alive(st, turnOf(st))) { st.k++; if (st.k >= st.n * st.players.length) return finish(st); }
      newTurn(st, gen);
      if (st.tw === "taruhan") st.phase = "bet";
    }
    function settle(st, w, v, fr, late) {
      const ok = fr >= 0.999, base = BASE[st.plv];
      if (st.phase === "steal") {
        const pts = ok ? Math.round(base / 2) + 2 : 0;
        st.totals[w.id] = tot(st, w.id) + pts; if (ok) st.right[w.id] = (st.right[w.id] || 0) + 1;
        st.res.steal = { who: w.id, wn: w.name, ok, v, pts, frac: fr, timeout: late };
        st.phase = "res"; st.log.unshift(`${ok ? "⚡" : "❌"} ${w.name} ${ok ? `merebut +${pts}` : "gagal merebut"}`); st.log = st.log.slice(0, 6);
        return;
      }
      const sk = ok ? (st.streak[w.id] || 0) + 1 : 0;
      let pts = ok ? base + Math.max(0, Math.round((5 * (st.ends - Date.now())) / Math.max(1, st.ends - st.t0))) + Math.min(8, 2 * (sk - 1)) : fr >= 0.5 ? Math.round(base * fr * 0.5) : 0;
      if (st.tw === "taruhan") pts = ok ? pts * st.bet : pts - 5 * (st.bet - 1);
      st.streak[w.id] = sk; st.totals[w.id] = Math.max(0, tot(st, w.id) + pts); if (ok) st.right[w.id] = (st.right[w.id] || 0) + 1;
      st.res = { ok, frac: fr, v, pts, who: w.id, wn: w.name, timeout: late, bet: st.tw === "taruhan" ? st.bet : 0 };
      if (!ok && st.tw === "nyawa") { st.lives[w.id] = (st.lives[w.id] ?? 3) - 1; st.res.life = st.lives[w.id]; }
      const D = WD();
      if (D && st.w) { try { const g = D.W.grant(st, st.w, w.id, ok, st.plv); if (g && g.c && g.c.length) st.wp = { pid: w.id, ask: g.ask, c: g.c, board: g.board, lv: g.lv || st.plv }; else if (g && g.note) wlog(st, g.note); } catch (e) { console.error(e); } }
      st.log.unshift(`${ok ? "✅" : late ? "⏰" : fr >= 0.5 ? "🟡" : "❌"} ${w.name} ${pts ? (pts > 0 ? "+" : "") + pts : ""} (${LVN[st.plv]})`); st.log = st.log.slice(0, 6);
      if (!ok && st.tw === "rebut" && st.players.length > 1) {
        const i0 = st.players.indexOf(w), nx = st.players[(i0 + 1) % st.players.length];
        st.stealer = nx.id; st.phase = "steal"; st.hint = null; st.t0 = Date.now(); st.ends = st.t0 + Math.max(20000, st.dur * 0.6);
        return;
      }
      st.phase = "res";
    }
    const lane = (st, ctx) => { const top = Math.max(st.n * 26, ...st.players.map((p) => tot(st, p.id)), 1); return `<div class="mlanes" style="--mc:${col}">${st.players.map((p) => `<div class="mlane ${turnOf(st).id === p.id && st.phase !== "final" ? "cur" : ""} ${alive(st, p) ? "" : "out"}"><span class="mln">${U.av(p)}<b>${esc(p.name)}${ctx.me === p.id ? " (kamu)" : ""}</b></span><div class="mlt"><i style="left:${Math.min(92, (tot(st, p.id) / top) * 92)}%">${alive(st, p) ? icon : "☠️"}</i><span class="mlg">${goal}</span>${st.tw === "nyawa" ? `<span class="mlh">${"❤️".repeat(Math.max(0, st.lives[p.id] ?? 3))}</span>` : ""}</div><b class="mls">${tot(st, p.id)}</b></div>`).join("")}</div>`; };
    Games.register({
      id, name, icon, min: 1, max: 8, math: !!cfg.math, bab: !cfg.math,
      desc: story,
      avail: cfg.avail || ((ch) => ch.khas === id),
      options() { return [
        { id: "n", label: "Ronde per pemain", def: "5", choices: [["3", "3 ronde (cepat)"], ["5", "5 ronde"], ["8", "8 ronde"], ["12", "12 ronde (maraton)"]] },
        { id: "sec", label: "Waktu per soal", def: cfg.math ? "75" : "60", choices: [["30", "30 detik (kilat)"], ["45", "45 detik"], ["60", "60 detik"], ["75", "75 detik"], ["120", "2 menit"], ["240", "4 menit (santai)"]] },
        { id: "lv", label: "Tingkat soal", def: "naik", choices: [["naik", "Makin sulit tiap ronde"], ["1", "🟢 Mudah saja"], ["2", "🟡 Sedang saja"], ["3", "🔴 Sulit saja"]] },
        { id: "tw", label: "Mode permainan", def: tw0, choices: Object.entries(TW).map(([k, v]) => [k, v[0] + (k === tw0 ? " (khas)" : "")]) }
      ]; },
      init(players, chId, o) {
        const st = { players, chId, n: +o.n || 5, sec: +o.sec || (cfg.math ? 75 : 60), lv: o.lv || "naik", tw: TW[o.tw] ? o.tw : tw0, k: 0, phase: "intro", totals: {}, streak: {}, right: {}, lives: {}, help: {}, used: [], pz: null, res: null, log: [], w: null, wp: null };
        const D = WD(); if (D) { try { st.w = D.W.init(st, U.ch(chId), D.t); } catch (e) { console.error(e); st.w = null; } }
        return st;
      },
      isOver: (st) => st.phase === "final",
      reduce(st, a, from) {
        const H = isHostAct(st, from), cur = turnOf(st), w = who(st);
        const isW = !from || (w && from === w.id), live = st.phase === "play" || st.phase === "steal";
        if (a.type === "start" && st.phase === "intro" && H) nextTurn(st);
        else if (a.type === "bet" && st.phase === "bet" && (!from || from === cur.id)) { st.bet = Math.max(1, Math.min(3, +a.i || 1)); st.phase = "play"; st.t0 = Date.now(); st.ends = st.t0 + st.dur; }
        else if (a.type === "help" && live && isW) {
          const hp = st.help[w.id] || (st.help[w.id] = { hint: 1, time: 1 });
          if (a.t === "time" && hp.time > 0) { hp.time--; st.ends += 30000; }
          if (a.t === "hint" && hp.hint > 0 && !st.hint) { hp.hint--; st.hint = makeHint(st.pz); }
        } else if (a.type === "answer" && live && isW) { const late = Date.now() > st.ends + 1500; settle(st, w, a.v, late ? 0 : grade(st.pz, a.v), late); }
        else if (a.type === "timeout" && live && Date.now() >= st.ends - 1000) settle(st, w, null, 0, true);
        else if (a.type === "wact" && st.phase === "res" && st.wp && (!from || from === st.wp.pid || (H && (st.bots || {})[st.wp.pid]))) { wApply(st, +a.i); advance(st); }
        else if (a.type === "next" && st.phase === "res" && (H || from === cur.id || (st.res && st.res.steal && from === st.res.steal.who))) { if (st.wp) { const D = WD(); let bi = st.wp.c[0].i; try { bi = D.W.bot(st, st.w, st.wp.pid, 0.6, st.wp); } catch (e) {} wApply(st, bi); } advance(st); }
        return st;
      },
      render(root, st, ctx) {
        const cur = turnOf(st), w = who(st), mine = !!w && can(ctx, w.id) && (st.phase === "play" || st.phase === "steal"), U_ = uiFor(st);
        let body = "";
        if (st.phase === "intro") {
          body = `<div class="card medan-intro mintro" style="--mc:${col}"><div class="mi-icon">${icon}</div><h2>${name}</h2><p class="story">${story}</p>
            <ul class="rules">${WD() ? `<li>${WD().icon} <b>Dunia ${esc(WD().t.name)}:</b> ${esc(WD().how)}</li>` : ""}<li>🎮 Mode: <b>${TW[st.tw][0]}</b>. ${TW[st.tw][1]}</li><li>🔁 Bergiliran: tiap pemain ${st.n} soal. ${st.lv === "naik" ? "Ronde awal 🟢 mudah, lalu 🟡 sedang, dan akhirnya 🔴 sulit." : `Tingkat: ${LVN[+st.lv]}.`}</li><li>⭐ Poin: 🟢 10 · 🟡 15 · 🔴 20, + bonus kecepatan & beruntun. Jawaban sebagian benar tetap dapat poin sebagian.</li><li>🃏 Tiap pemain punya kartu bantuan: 💡 Petunjuk ×1 dan ⏳ +30 detik ×1.</li><li>♾️ Soal diacak dari bank khas bab ini, dan setiap soal disertai pembahasan.</li>${cfg.math ? "<li>✍️ Siapkan kertas coretan. Jawaban pecahan boleh ditulis 3/4 atau 0,75.</li>" : ""}</ul>
            ${hostOK(ctx) ? `<button class="btn big" data-act="start">${icon} Mulai!</button>` : waitMsg("Menunggu host memulai…")}</div>`;
        } else if (st.phase === "final") {
          const best = [...st.players].sort((a, b) => tot(st, b.id) - tot(st, a.id))[0];
          body = `<div class="card win"><div class="big-emoji">${goal}</div><h2>${esc(best.name)} juara ${name}!</h2>${st.wfin && st.wfin.trim() ? `<p class="wfin">${st.wfin}</p>` : ""}<p>${st.players.map((p) => `${esc(p.name)}: ${st.right[p.id] || 0} benar${st.tw === "nyawa" ? ` · ${(st.lives[p.id] ?? 3) > 0 ? "bertahan ❤️ +15" : "tersingkir"}` : ""}`).join(" · ")}</p></div>${st.players.length > 1 ? finalPyr(st) : ""}`;
        } else {
          const r = Math.floor(st.k / st.players.length) + 1, steal = st.phase === "steal";
          body = `<div class="turn-banner mtb" style="--mc:${col}">${U.av(steal ? w : cur, 1)}<div><div class="tb-small">${steal ? "⚡ REBUTAN" : `Ronde ${r}/${st.n}`} · ${LVN[st.plv]} · ${KIND[st.pz.k] || ""}${(st.streak[cur.id] || 0) >= 2 && !steal ? ` · 🔥 ${st.streak[cur.id]}` : ""}${st.bet > 1 && !steal ? ` · 🎰 ×${st.bet}` : ""}</div><div class="tb-name">${esc((steal ? w : cur).name)}${ctx.me === (steal ? w : cur).id ? " (kamu)" : ""}</div></div>${st.phase === "play" || steal ? timer(st.ends, 1) : ""}</div>`;
          if (st.phase === "bet") {
            body += `<div class="card mcard center"><h3>🎰 Pasang taruhan</h3><p>Soal berikutnya: <b>${KIND[st.pz.k]}</b> · ${LVN[st.plv]}. Seberapa yakin kamu?</p>${can(ctx, cur.id) ? `<div class="bbet">${[1, 2, 3].map((b) => `<button class="btn ${b === 1 ? "ghost" : ""}" data-act="bet" data-i="${b}">×${b}<small>${b === 1 ? "aman" : `salah −${5 * (b - 1)}`}</small></button>`).join("")}</div>` : waitMsg(`${esc(cur.name)} sedang memasang taruhan…`)}</div>`;
          } else if (st.phase === "play" || steal) {
            ctx.auto(st.ends, { type: "timeout" });
            const hp = st.help[w.id] || { hint: 1, time: 1 };
            const helps = mine ? `<div class="bhelp"><button class="btn sm ghost" data-act="help" data-t="hint" ${hp.hint > 0 && !st.hint ? "" : "disabled"}>💡 Petunjuk (${hp.hint})</button><button class="btn sm ghost" data-act="help" data-t="time" ${hp.time > 0 ? "" : "disabled"}>⏳ +30 detik (${hp.time})</button></div>` : "";
            body += `${steal ? `<div class="tag">⚡ ${esc(cur.name)} belum tepat. ${esc(w.name)} boleh merebut untuk setengah poin!</div>` : ""}<div class="card mcard">${puzzleUI(st.pz, st, mine, U_)}${helps}${!mine ? waitMsg(`${esc(w.name)} sedang berpikir… ikut pikirkan jawabannya!`) : ""}</div>`;
          } else {
            const ctl = hostOK(ctx) || ctx.me === cur.id || (st.res && st.res.steal && ctx.me === st.res.steal.who);
            const P = st.wp, pm = P && can(ctx, P.pid);
            const wpanel = P ? `<div class="card wact" style="--mc:${col}"><h4>🕹️ ${esc(P.pid === cur.id ? cur.name : "")}: ${esc(P.ask)}</h4>${pm ? (P.board ? `<p class="small muted">👆 Pilih langsung di papan dunia di atas.</p>` : `<div class="wact-b">${P.c.map((c) => `<button class="btn ghost" data-act="wact" data-i="${c.i}"><b>${esc(c.l)}</b>${c.s ? `<small>${esc(c.s)}</small>` : ""}</button>`).join("")}</div>`) : waitMsg(`${esc(U.pname(st, P.pid))} sedang memilih langkah di dunia game…`)}</div>` : "";
            body += `${P ? wpanel : ""}<div class="card mcard">${resultUI(st.pz, st.res)}</div><div class="center">${P ? (ctl && !pm ? `<button class="btn ghost sm" data-act="next">Lewati pilihan ➜</button>` : "") : ctl ? `<button class="btn big" data-act="next">${last(st) ? "🏁 Lihat hasil" : "Soal berikutnya ➜"}</button>` : waitMsg("Menunggu lanjut…")}</div>`;
          }
        }
        const D = WD();
        const wview = D && st.w ? `<div class="wbox${["play", "steal", "bet"].includes(st.phase) ? " mini" : ""}" style="--mc:${col}"><div class="wbox-h"><span>${D.icon}</span><b>${esc(D.t.name)}</b><small>${esc(D.W.name)}</small><details class="wbox-i"><summary>Cara main</summary><p>${esc(D.how)}</p></details></div><div class="wbox-body">${D.W.view(st, st.w, ctx, st.wp ? { ...st.wp, mine: can(ctx, st.wp.pid) && st.phase === "res" } : null)}</div>${st.wlast && st.phase !== "intro" ? `<div class="wlast">${esc(st.wlast)}</div>` : ""}</div>` : "";
        layout(root, `${wview || lane(st, ctx)}${body}`, `<h4>${icon} Skor</h4>${board(st, ctx, { cur: st.phase === "final" ? null : cur.id })}${st.log.length ? `<div class="log small">${st.log.map((l) => `<div>${esc(l)}</div>`).join("")}</div>` : ""}<div class="legend">${TW[st.tw][0]} · Poin: 🟢 10 · 🟡 15 · 🔴 20 + bonus</div>`);
        /* input keypad / keyboard */
        const ins = root.querySelectorAll(".min");
        ins.forEach((inp) => {
          const i = +(inp.dataset.c || 0);
          inp.oninput = () => (U_.f[i] = inp.value);
          inp.onfocus = () => { U_.af = i; root.querySelectorAll(".mcell").forEach((x) => x.classList.toggle("on", +x.dataset.c === i)); };
          inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); root.querySelector('[data-act="submit"]').click(); } };
        });
        if (mine && ins.length && matchMedia("(pointer:fine)").matches) { const el = root.querySelector(`#mi${U_.af}`); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }
        root.querySelectorAll("select[data-p]").forEach((s) => (s.onchange = () => { U_.p[+s.dataset.p] = s.value === "" ? null : +s.value; }));
        const rg = root.querySelector("#bsr");
        if (rg) rg.oninput = () => { U_.sc = +rg.value; const o = root.querySelector("#bsv"); if (o) o.textContent = sFmt(st.pz, U_.sc); };
        bindClicks(root, ctx, (a, b) => {
          const pz = st.pz;
          if (a.type === "key") {
            const k = a.t, i = pz && pz.k === "mat" ? U_.af : 0;
            if (k === "⌫") U_.f[i] = U_.f[i].slice(0, -1); else if (k === "C") U_.f[i] = ""; else U_.f[i] += k === "−" ? "-" : k;
            const el = root.querySelector(`#mi${i}`); if (el) el.value = U_.f[i];
            return false;
          }
          if (a.type === "sel") { const [x, y] = b.dataset.t.split(",").map(Number); U_.sel = [x, y]; GK.rerender(); return false; }
          if (a.type === "msel") { U_.sel = a.i; GK.rerender(); return false; }
          if (a.type === "bin") { U_.b[a.i] = a.c; GK.rerender(); return false; }
          if (a.type === "nudge") { U_.sc = clampS(pz, Math.round(((U_.sc ?? pz.min) + a.i * pz.step) / pz.step) * pz.step); if (rg) rg.value = U_.sc; const o = root.querySelector("#bsv"); if (o) o.textContent = sFmt(pz, U_.sc); return false; }
          if (a.type === "tog") { U_.m = U_.m.includes(a.i) ? U_.m.filter((x) => x !== a.i) : [...U_.m, a.i]; GK.rerender(); return false; }
          if (a.type === "ord") { if (!U_.seq.includes(a.i)) U_.seq.push(a.i); GK.rerender(); return false; }
          if (a.type === "ordreset") { U_.seq = []; GK.rerender(); return false; }
          if (a.type === "answer") { a.v = a.i; delete a.i; return; }
          if (a.type === "submit") {
            a.type = "answer";
            const need = (arr, n, msg) => { if (pz.a.some((_, i) => arr[i] == null)) { toastMsg(msg); return false; } return true; };
            if (pz.k === "num") { if (!U_.f[0].trim()) return false; a.v = U_.f[0]; }
            else if (pz.k === "mat") { if (U_.f.some((x) => !String(x).trim())) { toastMsg("Isi keempat sel matriks dulu."); return false; } a.v = U_.f.slice(); }
            else if (pz.k === "plot") { if (!U_.sel) return false; a.v = U_.sel; }
            else if (pz.k === "map") { if (U_.sel === null) return false; a.v = U_.sel; }
            else if (pz.k === "multi") a.v = U_.m.slice();
            else if (pz.k === "order") { if (U_.seq.length !== pz.it.length) return false; a.v = U_.seq.slice(); }
            else if (pz.k === "bins") { if (!need(U_.b, 0, "Kelompokkan semua butir dulu.")) return false; a.v = pz.a.map((_, i) => U_.b[i]); }
            else if (pz.k === "pairs" || pz.k === "cloze") { if (!need(U_.p, 0, "Lengkapi semua pilihan dulu.")) return false; a.v = pz.a.map((_, i) => U_.p[i]); }
            else if (pz.k === "scale") a.v = U_.sc ?? pz.min;
          }
        });
      },
      bot(st, pid, p) {
        const cur = turnOf(st);
        if (st.phase === "res" && st.wp && st.wp.pid === pid) { const D = WD(); let i = st.wp.c[0].i; try { i = D.W.bot(st, st.w, pid, p, st.wp); } catch (e) { console.error(e); } return { a: { type: "wact", i }, d: 1700 }; }
        if (st.phase === "res" && st.wp) return null;
        if (st.phase === "bet" && cur.id === pid) return { a: { type: "bet", i: p > 0.8 ? 3 : p > 0.55 ? 2 : 1 }, d: 1400 };
        if ((st.phase === "play" && cur.id === pid) || (st.phase === "steal" && st.stealer === pid)) {
          const key = pid + ":" + st.k + ":" + st.uid + st.phase, pp = Math.max(0.2, p - (st.plv - 1) * 0.07), knows = botRand(key) < pp;
          const span = st.ends - st.t0, d = Math.min(span * 0.85, (3000 + st.plv * 2500 + botRand(key + "t") * 4500) * botSpeed(st, pid));
          return { a: { type: "answer", v: knows ? corr(st.pz) : wrongOf(st.pz) }, at: st.t0 + d };
        }
        const bot = (id) => !!(st.bots || {})[id];
        if (st.phase === "res" && bot(cur.id) && (!st.res || !st.res.steal || bot(st.res.steal.who) || true)) return { a: { type: "next" }, d: 4200 };
        return null;
      }
    });
  }
  const toastMsg = (t) => { if (window.toast) window.toast(t); };
  DEF.forEach((d) => makeGame(d, GEN[d[0]], { math: 1 }));
  /* dipakai game khas bab lain (games-bab*.js) & pengujian */
  GK.MTK = { GEN, check, grade, wrongOf, ansText, corr, makeHint, DEF, makeGame, MAPS: {}, h: { ri, pick, esc, fmtN, n2, rp, mc, num } };
})();
