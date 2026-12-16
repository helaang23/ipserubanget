/* =========================================================
   IPSeru! — Kostumisasi karakter (avatar SVG)
   Konfigurasi avatar = objek angka kecil (aman dikirim online):
   s kulit, r gaya rambut, rc warna rambut, e mata, b alis, m mulut, f wajah,
   t atasan, tc warna atasan, p bawahan, pc warna bawahan, k sepatu,
   h penutup kepala, hc warnanya, g kacamata, a aksesoris, bg latar.
   ========================================================= */
(function () {
  "use strict";
  const SKIN = [["Porselen", "#ffe3cc"], ["Kuning langsat", "#f6d2ad"], ["Sawo muda", "#e8b88b"], ["Sawo matang", "#d29a68"], ["Cokelat", "#b97a4b"], ["Cokelat tua", "#8f5a34"], ["Gelap", "#6b4226"], ["Eboni", "#4a2c18"], ["Alien hijau 👽", "#9be3a1"], ["Biru fantasi 🧞", "#9cc8ff"]];
  const HAIRC = [["Hitam", "#1c1917"], ["Cokelat tua", "#3f2a1d"], ["Cokelat", "#7b4a2a"], ["Karamel", "#b0753d"], ["Pirang", "#e7c26a"], ["Merah", "#b3341f"], ["Oranye", "#e8762b"], ["Uban", "#d6d3d1"], ["Biru", "#2f6fe0"], ["Pink", "#ec6fae"], ["Ungu", "#7c4ddb"], ["Toska", "#14b8a6"]];
  const CLOTH = [["Merah", "#e23b3b"], ["Biru", "#2f6fe0"], ["Hijau", "#22a55a"], ["Kuning", "#f5b81c"], ["Ungu", "#8b5cf6"], ["Pink", "#ec4f98"], ["Oranye", "#f27a1a"], ["Toska", "#0fb5a5"], ["Putih", "#f4f6fa"], ["Hitam", "#262630"], ["Abu-abu", "#8a8f98"], ["Biru dongker", "#1e2f5c"], ["Cokelat", "#8a5a36"], ["Marun", "#7d1f35"]];
  const PANTS = [["Abu-abu SMA", "#7b818c"], ["Biru dongker", "#1f2d55"], ["Jins", "#3d6ea8"], ["Hitam", "#24242c"], ["Khaki", "#c2a46a"], ["Cokelat", "#7a4f30"], ["Putih", "#eef0f4"], ["Merah", "#c5363a"], ["Hijau army", "#56653a"], ["Marun", "#74203a"], ["Pink", "#e77fb0"], ["Ungu", "#6d4bc2"]];
  const BG = [["Langit", "#7cc4f7"], ["Ungu", "#a78bfa"], ["Mint", "#6ee7b7"], ["Kuning", "#fcd34d"], ["Salem", "#fca5a5"], ["Pink", "#f9a8d4"], ["Oranye", "#fdba74"], ["Toska", "#5eead4"], ["Biru tua", "#3b4c9b"], ["Abu", "#cbd5e1"], ["Merah putih 🇮🇩", "rp"], ["Senja 🌅", "sj"]];
  const HAIR = ["Botak", "Cepak", "Pendek", "Belah samping", "Jabrik", "Jambul", "Keriting", "Afro", "Bob berponi", "Sebahu", "Panjang", "Kuncir kuda", "Kepang dua", "Cepol", "Mohawk", "Gondrong ombak"];
  const EYES = ["Biasa", "Senang", "Berbinar", "Sipit", "Kedip", "Mengantuk", "Bintang", "Kaget"];
  const BROWS = ["Tanpa", "Biasa", "Tebal", "Terangkat", "Tegas"];
  const MOUTH = ["Senyum", "Tertawa", "Datar", "Bulat", "Melet", "Senyum miring", "Nyengir", "Kucing"];
  const FACE = ["Polos", "Pipi merona", "Bintik", "Kumis", "Jenggot", "Tahi lalat", "Kumis + jenggot"];
  const TOP = ["Kaos", "Kaos garis", "Kemeja", "Seragam SMA", "Batik", "Hoodie", "Jaket", "Sweter", "Polo", "Jersey", "Jas", "Baju koko", "Kebaya", "Seragam Pramuka"];
  const BOTTOM = ["Celana panjang", "Jins", "Celana pendek", "Rok pendek", "Rok panjang", "Sarung", "Celana training", "Celana kargo"];
  const SHOES = ["Sneakers", "Pantofel", "Sandal", "Sepatu bot", "Sepatu warna-warni", "Sepatu olahraga"];
  const HEAD = ["Tanpa", "Topi", "Topi terbalik", "Peci", "Hijab", "Kupluk", "Mahkota", "Bando", "Topi bucket", "Toga", "Caping", "Blangkon", "Ikat kepala"];
  const GLASS = ["Tanpa", "Bulat", "Kotak", "Hitam", "Bintang", "Kacamata renang"];
  const ACC = ["Tanpa", "Anting", "Kalung", "Syal", "Masker", "Headphone", "Dasi kupu-kupu", "Pin merah putih", "Ransel", "Medali"];

  const CATS = [
    { k: "s", n: "Kulit", i: "🎨", c: SKIN, g: "Badan" },
    { k: "r", n: "Rambut", i: "💇", l: HAIR, g: "Rambut" },
    { k: "rc", n: "Warna rambut", i: "🖌️", c: HAIRC, g: "Rambut" },
    { k: "e", n: "Mata", i: "👀", l: EYES, g: "Wajah" },
    { k: "b", n: "Alis", i: "🤨", l: BROWS, g: "Wajah" },
    { k: "m", n: "Mulut", i: "👄", l: MOUTH, g: "Wajah" },
    { k: "f", n: "Detail wajah", i: "✨", l: FACE, g: "Wajah" },
    { k: "t", n: "Atasan", i: "👕", l: TOP, g: "Baju" },
    { k: "tc", n: "Warna atasan", i: "🖌️", c: CLOTH, g: "Baju" },
    { k: "p", n: "Bawahan", i: "👖", l: BOTTOM, g: "Baju" },
    { k: "pc", n: "Warna bawahan", i: "🖌️", c: PANTS, g: "Baju" },
    { k: "k", n: "Sepatu", i: "👟", l: SHOES, g: "Baju" },
    { k: "h", n: "Penutup kepala", i: "🧢", l: HEAD, g: "Aksesoris" },
    { k: "hc", n: "Warna topi/hijab", i: "🖌️", c: CLOTH, g: "Aksesoris" },
    { k: "g", n: "Kacamata", i: "👓", l: GLASS, g: "Aksesoris" },
    { k: "a", n: "Aksesoris", i: "📿", l: ACC, g: "Aksesoris" },
    { k: "bg", n: "Latar", i: "🖼️", c: BG, g: "Latar" },
  ];
  const size = (c) => (c.c || c.l).length;

  /* ---------- util ---------- */
  const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const shade = (h, a) => { if (h[0] !== "#") return h; const c = hx(h).map((v) => Math.max(0, Math.min(255, Math.round(a < 0 ? v * (1 + a) : v + (255 - v) * a)))); return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join(""); };
  const light = (h) => { const [r, g, b] = hx(h); return r * 0.299 + g * 0.587 + b * 0.114 > 170; };
  const hash = (s) => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = (seed) => { let x = hash(seed) || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };

  function norm(a) {
    if (!a || typeof a !== "object") return null;
    const o = {};
    for (const c of CATS) { const v = Math.floor(+a[c.k]); o[c.k] = Number.isFinite(v) && v >= 0 && v < size(c) ? v : 0; }
    return o;
  }
  function rand(seed) {
    const R = seed == null ? Math.random : rng(seed), pick = (n) => Math.floor(R() * n), o = {};
    for (const c of CATS) o[c.k] = pick(size(c));
    o.s = pick(8); // kulit fantasi hanya kalau dipilih sendiri
    if (R() < 0.55) o.h = 0;
    if (R() < 0.6) o.g = 0;
    if (R() < 0.5) o.a = 0;
    if (R() < 0.5) o.f = pick(3);
    if (R() < 0.7) o.rc = pick(5);
    if (o.h === 4 && R() < 0.5) o.h = 0;
    return o;
  }
  const DEF = { s: 2, r: 3, rc: 0, e: 0, b: 1, m: 0, f: 0, t: 3, tc: 8, p: 0, pc: 0, k: 0, h: 0, hc: 11, g: 0, a: 0, bg: 0 };

  /* ---------- gambar ---------- */
  const P = (d, f, x = "") => `<path d="${d}" fill="${f}"${x ? " " + x : ""}/>`;
  const S = (d, s, w, x = "") => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x ? " " + x : ""}/>`;
  const C = (cx, cy, r, f, x = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"${x ? " " + x : ""}/>`;
  const E = (cx, cy, rx, ry, f, x = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"${x ? " " + x : ""}/>`;
  const Rc = (x, y, w, h, f, r = 0, z = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${z ? " " + z : ""}/>`;
  const star = (cx, cy, r, f) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1); } return P(d + "Z", f); };
  const INK = "#2a1d17";

  function bgFill(i) {
    const v = BG[i][1];
    if (v === "rp") return { svg: Rc(0, 0, 200, 145, "#e23b3b") + Rc(0, 145, 200, 145, "#f8fafc"), col: "linear-gradient(#e23b3b 50%,#f8fafc 50%)" };
    if (v === "sj") return { svg: Rc(0, 0, 200, 290, "#fb923c") + Rc(0, 0, 200, 150, "#f472b6", 0, 'opacity=".75"') + C(160, 60, 22, "#fde68a"), col: "linear-gradient(#f472b6,#fb923c)" };
    return { svg: Rc(0, 0, 200, 290, v) + C(30, 40, 26, "#fff", 'opacity=".18"') + C(175, 230, 40, "#fff", 'opacity=".14"'), col: v };
  }

  /* rambut: [belakang, depan] */
  function hair(i, c) {
    const d = shade(c, -0.25), hi = shade(c, 0.25);
    switch (i) {
      case 0: return ["", ""];
      case 1: return ["", P("M68 64 Q68 33 100 31 Q132 33 132 64 Q122 46 100 45 Q78 46 68 64Z", c, 'opacity=".9"')];
      case 2: return ["", P("M65 72 Q60 30 100 27 Q140 30 135 72 Q131 52 119 47 Q104 56 84 49 Q71 54 65 72Z", c) + S("M86 36 Q96 32 108 34", hi, 3, 'opacity=".6"')];
      case 3: return ["", P("M65 76 Q58 27 100 25 Q142 27 135 76 Q133 50 124 43 Q101 50 91 36 Q80 50 65 76Z", c) + S("M92 30 Q112 28 124 38", hi, 3, 'opacity=".6"')];
      case 4: return ["", P("M65 68 L60 44 L73 47 L70 26 L85 37 L91 16 L102 34 L113 16 L117 37 L131 26 L128 46 L140 44 L135 68 Q122 49 100 48 Q78 49 65 68Z", c)];
      case 5: return ["", P("M65 68 Q58 36 78 24 Q100 6 126 18 Q143 30 135 68 Q130 47 100 45 Q78 47 65 68Z", c) + S("M84 24 Q104 12 124 22", hi, 4, 'opacity=".55"')];
      case 6: { let f = ""; [[70, 58], [74, 44], [84, 35], [96, 30], [108, 31], [119, 36], [127, 45], [131, 58]].forEach(([x, y]) => (f += C(x, y, 10, c))); return [C(68, 78, 9, c) + C(132, 78, 9, c), f + C(100, 40, 14, c)]; }
      case 7: return [C(100, 56, 50, c) + C(58, 80, 18, c) + C(142, 80, 18, c), P("M68 64 Q74 42 100 42 Q126 42 132 64 Q118 52 100 52 Q82 52 68 64Z", c) + C(80, 30, 8, hi, 'opacity=".25"')];
      case 8: return [P("M60 106 Q53 22 100 22 Q147 22 140 106 Q100 112 60 106Z", c), P("M66 64 Q65 29 100 28 Q135 29 134 64 Q117 55 100 57 Q83 55 66 64Z", c) + S("M80 40 L80 56 M100 36 L100 56 M120 40 L120 56", d, 1.5, 'opacity=".5"')];
      case 9: return [P("M58 122 Q50 22 100 22 Q150 22 142 122 Q120 128 100 120 Q80 128 58 122Z", c), P("M65 76 Q58 27 100 25 Q142 27 135 76 Q133 50 124 43 Q101 50 91 36 Q80 50 65 76Z", c)];
      case 10: return [P("M56 172 Q44 22 100 22 Q156 22 144 172 Q100 184 56 172Z", c) + S("M70 120 Q66 150 70 168 M130 120 Q134 150 130 168", d, 2, 'opacity=".5"'), P("M66 74 Q61 28 100 26 Q139 28 134 74 Q127 43 100 39 Q73 43 66 74Z", c)];
      case 11: return [P("M122 38 Q164 38 160 92 Q157 128 140 148 Q150 104 128 70Z", c) + C(130, 42, 6, "#f43f5e"), P("M65 72 Q60 30 100 27 Q140 30 135 72 Q128 46 100 44 Q72 46 65 72Z", c)];
      case 12: { let b = ""; for (let y = 82; y <= 150; y += 11) b += C(60, y, 7.5, c) + C(140, y, 7.5, c) + S(`M55 ${y + 2} Q60 ${y - 3} 65 ${y + 2} M135 ${y + 2} Q140 ${y - 3} 145 ${y + 2}`, d, 1.2); return [b + C(60, 158, 4, "#f43f5e") + C(140, 158, 4, "#f43f5e"), P("M66 74 Q61 28 100 26 Q139 28 134 74 Q127 43 100 39 Q73 43 66 74Z", c)]; }
      case 13: return [C(100, 22, 17, c) + S("M88 18 Q100 10 112 18", hi, 3, 'opacity=".5"'), P("M66 68 Q64 30 100 28 Q136 30 134 68 Q122 45 100 44 Q78 45 66 68Z", c)];
      case 14: return ["", P("M68 64 Q68 33 100 31 Q132 33 132 64 Q122 46 100 45 Q78 46 68 64Z", c, 'opacity=".35"') + P("M89 50 Q86 14 100 4 Q114 14 111 50Z", c) + S("M100 10 L100 44", hi, 2, 'opacity=".5"')];
      case 15: return [P("M58 128 Q50 22 100 22 Q150 22 142 128 Q136 118 140 108 Q130 116 134 100 Q122 112 128 96 L72 96 Q78 112 66 100 Q70 116 60 108 Q64 118 58 128Z", c), P("M65 74 Q60 26 100 24 Q140 26 135 74 Q130 50 116 44 Q106 54 96 44 Q84 52 76 46 Q68 56 65 74Z", c)];
    }
    return ["", ""];
  }

  function eyes(i) {
    const L = 87, Rr = 113, y = 73;
    const dot = (x) => E(x, y, 3.6, 4.6, INK) + C(x + 1.2, y - 1.6, 1.3, "#fff");
    const happy = (x) => S(`M${x - 5} ${y + 1} Q${x} ${y - 6} ${x + 5} ${y + 1}`, INK, 2.6);
    switch (i) {
      case 1: return happy(L) + happy(Rr);
      case 2: return [L, Rr].map((x) => C(x, y, 6.5, "#fff", `stroke="${INK}" stroke-width="1.2"`) + C(x, y + 0.5, 4.3, "#5b3a1e") + C(x, y + 0.5, 2.2, INK) + C(x + 1.8, y - 1.6, 1.6, "#fff") + C(x - 1.5, y + 2, 0.8, "#fff")).join("");
      case 3: return S(`M${L - 5} ${y} L${L + 5} ${y}`, INK, 2.6) + S(`M${Rr - 5} ${y} L${Rr + 5} ${y}`, INK, 2.6);
      case 4: return dot(L) + happy(Rr);
      case 5: return [L, Rr].map((x) => P(`M${x - 5} ${y} Q${x} ${y + 6} ${x + 5} ${y}Z`, INK) + S(`M${x - 6} ${y} L${x + 6} ${y}`, INK, 1.8)).join("");
      case 6: return star(L, y, 6.5, "#facc15") + star(Rr, y, 6.5, "#facc15");
      case 7: return [L, Rr].map((x) => C(x, y, 6, "#fff", `stroke="${INK}" stroke-width="1.3"`) + C(x, y, 2, INK)).join("");
    }
    return dot(L) + dot(Rr);
  }
  function brows(i, c) {
    const y = 62;
    switch (i) {
      case 1: return S(`M81 ${y} Q87 ${y - 3} 93 ${y}`, c, 2.4) + S(`M107 ${y} Q113 ${y - 3} 119 ${y}`, c, 2.4);
      case 2: return S(`M80 ${y} Q87 ${y - 4} 94 ${y - 1}`, c, 4.5) + S(`M106 ${y - 1} Q113 ${y - 4} 120 ${y}`, c, 4.5);
      case 3: return S(`M81 ${y - 4} Q87 ${y - 9} 93 ${y - 5}`, c, 2.4) + S(`M107 ${y - 5} Q113 ${y - 9} 119 ${y - 4}`, c, 2.4);
      case 4: return S(`M80 ${y - 4} L94 ${y + 1}`, c, 3.2) + S(`M106 ${y + 1} L120 ${y - 4}`, c, 3.2);
    }
    return "";
  }
  function mouth(i) {
    const y = 92;
    switch (i) {
      case 1: return P(`M89 ${y - 3} Q100 ${y + 13} 111 ${y - 3}Z`, "#8b1d2c") + P(`M94 ${y + 4} Q100 ${y + 1} 106 ${y + 4} Q100 ${y + 9} 94 ${y + 4}Z`, "#f47b8e") + P(`M90 ${y - 3} L110 ${y - 3} L109 ${y} L91 ${y}Z`, "#fff");
      case 2: return S(`M93 ${y} L107 ${y}`, INK, 2.4);
      case 3: return E(100, y + 1, 4, 5, "#8b1d2c");
      case 4: return S(`M91 ${y - 2} Q100 ${y + 5} 109 ${y - 2}`, INK, 2.4) + P(`M96 ${y + 1} L104 ${y + 1} L104 ${y + 6} Q100 ${y + 11} 96 ${y + 6}Z`, "#f47b8e");
      case 5: return S(`M92 ${y + 1} Q103 ${y + 4} 109 ${y - 4}`, INK, 2.4);
      case 6: return Rc(89, y - 4, 22, 9, "#fff", 4.5, `stroke="${INK}" stroke-width="1.6"`) + S(`M89 ${y + 0.5} L111 ${y + 0.5} M96 ${y - 4} L96 ${y + 5} M104 ${y - 4} L104 ${y + 5}`, INK, 1);
      case 7: return S(`M91 ${y - 2} Q95.5 ${y + 4} 100 ${y - 2} Q104.5 ${y + 4} 109 ${y - 2}`, INK, 2.2);
    }
    return S(`M91 ${y - 2} Q100 ${y + 6} 109 ${y - 2}`, INK, 2.6);
  }
  function face(i, hc) {
    const blush = E(78, 85, 6, 3.5, "#f87171", 'opacity=".45"') + E(122, 85, 6, 3.5, "#f87171", 'opacity=".45"');
    const mus = P("M86 86 Q93 80 100 84 Q107 80 114 86 Q107 88 100 86 Q93 88 86 86Z", hc);
    const beard = P("M68 80 Q70 106 100 110 Q130 106 132 80 Q130 96 118 100 Q108 94 100 95 Q92 94 82 100 Q70 96 68 80Z", hc);
    switch (i) {
      case 1: return blush;
      case 2: return [[78, 82], [82, 86], [75, 87], [122, 82], [118, 86], [125, 87], [100, 80]].map(([x, y]) => C(x, y, 1.2, "#a0522d", 'opacity=".7"')).join("");
      case 3: return mus;
      case 4: return beard;
      case 5: return C(116, 90, 1.6, INK);
      case 6: return beard + mus;
    }
    return "";
  }

  /* lengan: kiri bahu (68,122) → tangan (55,190) */
  function arms(skin, sl, col, cuff) {
    const A = [[68, 122, 55, 190], [132, 122, 145, 190]];
    let o = "";
    for (const [a, b, c, d] of A) {
      o += S(`M${a} ${b} L${c} ${d}`, skin, 15);
      if (sl > 0) { const ex = a + (c - a) * sl, ey = b + (d - b) * sl; o += S(`M${a} ${b} L${ex} ${ey}`, col, 18); if (cuff) o += S(`M${ex - 7} ${ey - 1} L${ex + 7} ${ey + 1}`, cuff, 3); }
      o += C(c, d + 2, 8, skin);
    }
    return o;
  }
  const TORSO = "M62 132 Q62 113 85 110 L115 110 Q138 113 138 132 L140 204 L60 204Z";

  function top(i, c, skin, pc) {
    const d = shade(c, -0.22), lt = shade(c, 0.35), w = "#f8fafc";
    const crew = P("M88 110 Q100 123 112 110Z", skin);
    const vneck = P("M88 110 L100 128 L112 110Z", skin);
    const btn = (x, y0, n, s = 11, f = d) => [...Array(n)].map((_, k) => C(x, y0 + k * s, 1.6, f)).join("");
    switch (i) {
      case 0: return { sl: 0.32, b: P(TORSO, c) + crew + S("M88 110 Q100 123 112 110", d, 2.5) };
      case 1: return { sl: 0.32, b: P(TORSO, c) + [128, 146, 164, 182].map((y) => Rc(61, y, 78, 7, light(c) ? "#2f6fe0" : "#fff", 0, 'opacity=".55"')).join("") + crew + S("M88 110 Q100 123 112 110", d, 2.5) };
      case 2: return { sl: 0.9, cuff: d, b: P(TORSO, c) + vneck + P("M86 108 L100 126 L92 132 L80 114Z", lt) + P("M114 108 L100 126 L108 132 L120 114Z", lt) + S("M100 128 L100 204", d, 1.2) + btn(103, 136, 6) + Rc(112, 140, 14, 14, d, 2, 'opacity=".35"') };
      case 3: { const s = "#f8fafc"; return { sl: 0.34, b: P(TORSO, s) + vneck + P("M86 108 L100 126 L92 132 L80 114Z", "#e5e7eb") + P("M114 108 L100 126 L108 132 L120 114Z", "#e5e7eb") + S("M100 128 L100 204", "#cbd5e1", 1.2) + btn(103, 136, 6, 11, "#94a3b8") + Rc(110, 138, 16, 16, "#e2e8f0", 2) + C(118, 146, 4.5, "#c69214") + C(118, 146, 2, "#7a5a08") + Rc(74, 140, 20, 6, "#1f2937", 1), col: s }; }
      case 4: { let pat = ""; for (let y = 124; y < 204; y += 16) for (let x = 66; x < 138; x += 16) pat += P(`M${x + 8} ${y} L${x + 14} ${y + 8} L${x + 8} ${y + 16} L${x + 2} ${y + 8}Z`, "none", `stroke="${lt}" stroke-width="1.6"`) + C(x + 8, y + 8, 2, d); return { sl: 0.36, cuff: lt, b: P(TORSO, c) + pat + vneck + P("M86 108 L100 124 L94 128 L82 113Z", d) + P("M114 108 L100 124 L106 128 L118 113Z", d) + btn(100, 134, 6, 11, lt) }; }
      case 5: return { sl: 0.92, cuff: d, back: P("M68 128 Q58 98 80 98 L120 98 Q142 98 132 128Z", d), b: P(TORSO, c) + P("M80 110 Q100 132 120 110 Q114 120 100 122 Q86 120 80 110Z", d) + S("M93 118 L92 140 M107 118 L108 140", w, 1.8) + P("M76 168 L124 168 L130 196 L70 196Z", d, 'opacity=".55"') + Rc(60, 196, 80, 8, d) };
      case 6: return { sl: 0.92, cuff: d, b: P(TORSO, c) + P("M90 110 L110 110 L108 204 L92 204Z", w) + crew + S("M100 112 L100 204", d, 0) + S("M92 112 L92 204 M108 112 L108 204", d, 2.4) + P("M84 106 L94 112 L88 132 L78 118Z", d) + P("M116 106 L106 112 L112 132 L122 118Z", d) + Rc(68, 160, 16, 3, d) + Rc(116, 160, 16, 3, d) };
      case 7: return { sl: 0.92, cuff: d, b: P(TORSO, c) + crew + S("M88 110 Q100 124 112 110", d, 4) + Rc(60, 194, 80, 10, d) + [70, 80, 90, 100, 110, 120, 130].map((x) => S(`M${x} 196 L${x} 202`, c, 1.4)).join("") + P("M86 150 L100 140 L114 150 L100 160Z", lt, 'opacity=".7"') };
      case 8: return { sl: 0.34, cuff: d, b: P(TORSO, c) + P("M90 110 L100 136 L110 110Z", skin) + P("M86 108 L100 118 L94 130 L80 114Z", d) + P("M114 108 L100 118 L106 130 L120 114Z", d) + btn(100, 124, 2, 6, w) + Rc(78, 130, 8, 6, w, 1) };
      case 9: return { sl: 0.32, cuff: w, b: P(TORSO, c) + Rc(60, 130, 8, 74, w, 0, 'opacity=".85"') + Rc(132, 130, 8, 74, w, 0, 'opacity=".85"') + vneck + S("M88 110 L100 128 L112 110", w, 3) + `<text x="100" y="170" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="30" fill="${light(c) ? "#1e293b" : "#fff"}">10</text>` };
      case 10: return { sl: 0.92, cuff: w, b: P(TORSO, c) + P("M86 110 L100 150 L114 110Z", w) + P("M97 116 L103 116 L105 146 L100 154 L95 146Z", "#d22f3a") + P("M84 106 L100 152 L88 150 L74 118Z", d) + P("M116 106 L100 152 L112 150 L126 118Z", d) + btn(100, 166, 2, 12, d) + Rc(112, 136, 14, 3, w) };
      case 11: { const em = shade(c, light(c) ? -0.3 : 0.45); return { sl: 0.92, cuff: em, b: P(TORSO, c) + Rc(88, 106, 24, 8, c, 3, `stroke="${em}" stroke-width="1.5"`) + P("M93 114 L107 114 L107 160 L93 160Z", "none", `stroke="${em}" stroke-width="1.8"`) + S("M100 116 L100 158", em, 1.2, 'stroke-dasharray="2 3"') + btn(100, 120, 4, 10, em) + S("M93 136 Q86 140 93 144 M107 136 Q114 140 107 144", em, 1.4) }; }
      case 12: return { sl: 0.95, cuff: lt, b: P("M64 132 Q64 113 85 110 L115 110 Q136 113 136 132 L132 204 L68 204Z", c) + P("M86 110 L100 146 L114 110Z", skin) + S("M86 110 L100 146 L114 110", lt, 4, 'stroke-dasharray="1 3"') + P("M94 146 L100 140 L106 146 L100 152Z", "#f5c542") + S("M92 158 Q100 162 108 158 M92 176 Q100 180 108 176", lt, 2) + Rc(68, 190, 64, 14, d) };
      case 13: { const k = "#a07b45", kd = "#7a5a30"; return { sl: 0.34, cuff: kd, col: k, b: P(TORSO, k) + vneck + P("M86 108 L100 126 L92 132 L80 114Z", kd) + P("M114 108 L100 126 L108 132 L120 114Z", kd) + P("M86 112 L100 140 L114 112 L110 110 L100 130 L90 110Z", "#c8222b") + C(100, 141, 4, "#f2c94c") + Rc(68, 138, 15, 15, kd, 2) + Rc(117, 138, 15, 15, kd, 2) + C(124, 128, 3, "#e23b3b") + btn(100, 152, 4, 12, kd) }; }
    }
    return { sl: 0.32, b: P(TORSO, c) + crew };
  }

  function legs(i, c, skin) {
    const d = shade(c, -0.22), lt = shade(c, 0.3);
    const skinLegs = Rc(78, 196, 18, 70, skin, 6) + Rc(104, 196, 18, 70, skin, 6);
    const pants = (y2) => Rc(72, 194, 56, 22, c, 4) + Rc(73, 196, 26, y2 - 196, c, 5) + Rc(101, 196, 26, y2 - 196, c, 5) + S("M100 206 L100 " + Math.min(y2, 220), d, 1.6);
    switch (i) {
      case 1: return pants(264) + S("M86 206 L86 262 M114 206 L114 262", lt, 1, 'stroke-dasharray="3 2"') + S("M76 202 Q82 210 90 204 M124 202 Q118 210 110 204", lt, 1.3) + Rc(72, 194, 56, 6, d, 2);
      case 2: return skinLegs + pants(232) + Rc(73, 228, 26, 4, d, 1) + Rc(101, 228, 26, 4, d, 1);
      case 3: return skinLegs + P("M72 194 L128 194 L136 238 L64 238Z", c) + S("M80 200 L74 236 M92 200 L90 236 M108 200 L110 236 M120 200 L126 236", d, 1.4);
      case 4: return skinLegs + P("M72 194 L128 194 L138 264 L62 264Z", c) + S("M86 200 L80 262 M114 200 L120 262", d, 1.2) + Rc(62, 258, 76, 6, d, 2);
      case 5: { let ch = ""; for (let x = 66; x < 136; x += 12) ch += Rc(x, 194, 5, 70, d, 0, 'opacity=".55"'); for (let y = 200; y < 262; y += 12) ch += Rc(64, y, 72, 4, lt, 0, 'opacity=".5"'); return P("M72 194 L128 194 L134 264 L66 264Z", c) + ch + Rc(70, 192, 60, 8, d, 2); }
      case 6: return pants(264) + Rc(74, 200, 4, 62, "#f8fafc") + Rc(122, 200, 4, 62, "#f8fafc") + Rc(73, 256, 26, 8, d, 3) + Rc(101, 256, 26, 8, d, 3);
      case 7: return pants(264) + Rc(68, 222, 10, 16, d, 2) + Rc(122, 222, 10, 16, d, 2) + S("M69 226 L77 226 M123 226 L131 226", lt, 1.2);
    }
    return pants(264) + Rc(72, 194, 56, 6, d, 2) + C(100, 197, 2, "#d4d4d8");
  }
  function shoes(i, skin) {
    const pair = (f) => f(70, 1) + f(102, -1);
    switch (i) {
      case 1: return pair((x) => P(`M${x} 266 Q${x} 258 ${x + 12} 258 L${x + 22} 258 Q${x + 30} 260 ${x + 30} 268 L${x + 30} 272 L${x} 272Z`, "#1c1917") + S(`M${x + 6} 262 L${x + 16} 262`, "#57534e", 1.5));
      case 2: return pair((x) => E(x + 15, 268, 14, 5, skin) + Rc(x, 270, 30, 4, "#8b5a2b", 2) + S(`M${x + 8} 266 L${x + 22} 266`, "#e23b3b", 3));
      case 3: return pair((x) => Rc(x + 1, 244, 27, 24, "#7c4a26", 5) + Rc(x, 266, 31, 7, "#3f2617", 3) + S(`M${x + 6} 250 L${x + 22} 250`, "#a8703f", 2));
      case 4: return pair((x, s) => Rc(x, 256, 30, 14, s > 0 ? "#ec4f98" : "#2f6fe0", 6) + Rc(x, 268, 30, 5, "#fff", 2) + S(`M${x + 8} 260 L${x + 20} 260 M${x + 8} 264 L${x + 20} 264`, "#fff", 1.5) + C(x + 25, 262, 2.5, "#facc15"));
      case 5: return pair((x) => Rc(x, 258, 30, 12, "#f8fafc", 6, 'stroke="#cbd5e1" stroke-width="1"') + Rc(x, 268, 30, 5, "#ef4444", 2) + P(`M${x + 6} 266 L${x + 18} 258 L${x + 22} 260 L${x + 12} 268Z`, "#2f6fe0"));
    }
    return pair((x) => Rc(x, 258, 30, 12, "#f8fafc", 6, 'stroke="#d4d4d8" stroke-width="1"') + Rc(x, 268, 30, 5, "#64748b", 2) + S(`M${x + 9} 262 L${x + 19} 262`, "#94a3b8", 1.5));
  }

  /* penutup kepala: [belakang, depan, sembunyikanRambut] */
  function headwear(i, c) {
    const d = shade(c, -0.25), lt = shade(c, 0.35);
    switch (i) {
      case 1: return ["", P("M66 56 Q66 24 100 22 Q134 24 134 56Z", c) + P("M64 56 Q104 46 152 56 Q152 64 140 63 Q104 56 64 61Z", d) + C(100, 23, 3.5, d) + S("M100 24 L100 54", d, 1.2), 0];
      case 2: return ["", P("M66 56 Q66 24 100 22 Q134 24 134 56Z", c) + P("M70 54 Q52 50 44 58 Q58 62 72 60Z", d) + C(100, 23, 3.5, d) + Rc(88, 48, 24, 8, d, 3) + C(100, 52, 2.5, lt), 0];
      case 3: return ["", P("M68 52 L70 24 Q100 18 130 24 L132 52 Q100 46 68 52Z", c === "#f4f6fa" ? "#262630" : c) + S("M70 28 Q100 22 130 28", "#fff", 1, 'opacity=".25"'), 1];
      case 4: return [P("M54 146 Q48 16 100 16 Q152 16 146 146 Q100 166 54 146Z", d), P("M58 122 Q50 18 100 18 Q150 18 142 122 Q100 136 58 122Z M71 72 Q71 41 100 41 Q129 41 129 72 Q129 104 100 109 Q71 104 71 72Z", c, 'fill-rule="evenodd"') + P("M62 118 Q100 150 138 118 L142 156 Q100 176 58 156Z", c) + S("M72 46 Q100 32 128 46", lt, 2, 'opacity=".6"') + C(130, 100, 2.5, "#f5c542"), 2];
      case 5: return ["", P("M64 60 Q62 18 100 16 Q138 18 136 60Z", c) + Rc(62, 50, 76, 12, d, 5) + [70, 80, 90, 100, 110, 120, 130].map((x) => S(`M${x} 52 L${x} 60`, c, 1.5)).join("") + C(100, 14, 9, lt), 1];
      case 6: return ["", P("M70 42 L73 14 L86 30 L100 8 L114 30 L127 14 L130 42Z", "#fbbf24") + Rc(70, 38, 60, 6, "#f59e0b") + C(100, 22, 3.5, "#e11d48") + C(84, 33, 2.5, "#2563eb") + C(116, 33, 2.5, "#16a34a"), 0];
      case 7: return ["", S("M66 54 Q100 18 134 54", c, 6) + P("M118 30 L130 22 L132 36Z", c) + P("M118 30 L124 18 L134 26Z", d) + C(124, 29, 3, lt), 0];
      case 8: return ["", P("M70 50 Q72 22 100 22 Q128 22 130 50Z", c) + P("M56 52 Q100 40 144 52 L148 60 Q100 50 52 60Z", d) + Rc(70, 44, 60, 6, lt, 0, 'opacity=".5"'), 1];
      case 9: return ["", P("M74 36 L74 50 Q100 58 126 50 L126 36Z", "#1c1917") + P("M54 30 L100 14 L146 30 L100 46Z", "#262630") + C(100, 30, 3, c) + S("M100 30 L136 36 L138 56", c, 2.5) + C(138, 58, 3.5, c), 0];
      case 10: return ["", P("M36 54 L100 4 L164 54 Q100 64 36 54Z", "#d6b26e") + S("M52 48 L100 10 L148 48 M68 52 L100 10 L132 52", "#a8823d", 1.4) + S("M72 56 Q74 88 82 104 M128 56 Q126 88 118 104", "#7a5a30", 1.2), 1];
      case 11: return [E(136, 54, 9, 7, d), P("M64 58 Q62 22 100 20 Q138 22 136 58 Q100 50 64 58Z", c) + [[78, 36], [92, 28], [108, 28], [122, 36], [86, 46], [100, 40], [114, 46]].map(([x, y]) => C(x, y, 3, lt, 'opacity=".9"') + C(x, y, 1.2, d)).join("") + S("M66 56 Q100 46 134 56", d, 2.5), 1];
      case 12: return ["", Rc(64, 44, 72, 10, c, 4) + P("M132 46 L150 40 L146 52 L152 62 L134 52Z", c) + S("M70 49 L130 49", lt, 1.2, 'stroke-dasharray="3 3"'), 0];
    }
    return ["", "", 0];
  }
  function glasses(i) {
    const y = 73;
    switch (i) {
      case 1: return C(87, y, 9, "#fff", 'fill-opacity=".15" stroke="#1f2937" stroke-width="2.2"') + C(113, y, 9, "#fff", 'fill-opacity=".15" stroke="#1f2937" stroke-width="2.2"') + S("M96 72 Q100 69 104 72 M78 71 L68 69 M122 71 L132 69", "#1f2937", 2);
      case 2: return Rc(76, 65, 21, 15, "#fff", 3, 'fill-opacity=".15" stroke="#111827" stroke-width="2.6"') + Rc(103, 65, 21, 15, "#fff", 3, 'fill-opacity=".15" stroke="#111827" stroke-width="2.6"') + S("M97 71 L103 71 M76 70 L67 68 M124 70 L133 68", "#111827", 2.4);
      case 3: return P("M75 66 L98 66 L96 78 Q86 84 77 78Z", "#111827") + P("M102 66 L125 66 L123 78 Q114 84 104 78Z", "#111827") + S("M97 68 L103 68 M75 68 L67 67 M125 68 L133 67", "#111827", 2.4) + S("M80 69 L86 69", "#fff", 1.5, 'opacity=".5"');
      case 4: return star(87, y, 12, "#ec4899") + star(113, y, 12, "#ec4899") + star(87, y, 7, "#fde68a") + star(113, y, 7, "#fde68a") + S("M97 71 L103 71", "#ec4899", 2.5);
      case 5: return S("M64 70 Q100 62 136 70", "#0ea5e9", 4) + E(87, y, 10, 8, "#7dd3fc", 'opacity=".55" stroke="#0369a1" stroke-width="2.4"') + E(113, y, 10, 8, "#7dd3fc", 'opacity=".55" stroke="#0369a1" stroke-width="2.4"');
    }
    return "";
  }
  function accessory(i, c, hidden) {
    const d = shade(c, -0.25);
    switch (i) {
      case 1: return hidden ? "" : C(68, 86, 3, "#fbbf24") + C(132, 86, 3, "#fbbf24");
      case 2: return S("M86 112 Q100 134 114 112", "#fbbf24", 2) + C(100, 128, 4, "#38bdf8", 'stroke="#fbbf24" stroke-width="1.5"');
      case 3: return P("M80 106 Q100 122 120 106 L124 118 Q100 134 76 118Z", c) + Rc(108, 118, 12, 34, c, 4) + S("M110 140 L118 140 M110 146 L118 146", d, 1.5) + S("M84 112 Q100 124 116 112", d, 2);
      case 4: return P("M74 82 Q100 78 126 82 L124 98 Q100 112 76 98Z", "#bfe3f8") + S("M78 88 Q100 85 122 88 M79 94 Q100 92 121 94", "#8ec5e8", 1.2) + S("M74 83 L67 76 M126 83 L133 76", "#e2e8f0", 1.5);
      case 5: return S("M64 72 Q62 24 100 22 Q138 24 136 72", "#334155", 5) + Rc(57, 62, 13, 22, "#ef4444", 5) + Rc(130, 62, 13, 22, "#ef4444", 5) + Rc(60, 66, 6, 14, "#1e293b", 3) + Rc(134, 66, 6, 14, "#1e293b", 3);
      case 6: return P("M100 116 L86 108 L86 124Z", "#dc2626") + P("M100 116 L114 108 L114 124Z", "#dc2626") + C(100, 116, 3.5, "#991b1b");
      case 7: return Rc(116, 132, 12, 4, "#e23b3b", 1) + Rc(116, 136, 12, 4, "#fff", 1, 'stroke="#cbd5e1" stroke-width=".5"') + S("M116 132 L116 141", "#94a3b8", 1);
      case 8: return S("M80 114 L76 200 M120 114 L124 200", "#5b3a1e", 7) + S("M80 114 L76 200 M120 114 L124 200", "#7c5230", 4) + Rc(73, 160, 10, 8, "#94a3b8", 2) + Rc(117, 160, 10, 8, "#94a3b8", 2);
      case 9: return S("M86 110 L100 140 L114 110", "#2563eb", 4) + S("M86 110 L100 140 L114 110", "#ef4444", 1.5) + C(100, 146, 9, "#fbbf24", 'stroke="#d97706" stroke-width="2"') + star(100, 146, 5, "#fff7cc");
    }
    return "";
  }

  const memo = new Map();
  /* mode: "full" (badan penuh) | "head" (potret kepala) */
  function svg(cfg, mode) {
    const a = norm(cfg) || DEF, key = mode + JSON.stringify(a);
    if (memo.has(key)) return memo.get(key);
    if (memo.size > 400) memo.clear();
    const out = draw(a, mode); memo.set(key, out); return out;
  }
  function draw(a, mode) {
    const skin = SKIN[a.s][1], hcol = HAIRC[a.rc][1], tcol = CLOTH[a.tc][1], pcol = PANTS[a.pc][1], hwc = CLOTH[a.hc][1];
    const [hb, hf] = hair(a.r, hcol), [wb, wf, hide] = headwear(a.h, hwc);
    const T = top(a.t, tcol, skin, pcol), sd = shade(skin, -0.12), full = mode !== "head";
    const bg = bgFill(a.bg);
    const hairBack = hide === 2 ? "" : hide === 1 ? (a.r >= 9 && a.r !== 13 ? hb : "") : hb;
    const hairFront = hide ? (hide === 1 && [2, 3, 9, 10, 15, 11, 12].includes(a.r) ? P("M66 74 Q66 58 74 54 L74 74Z", hcol) + P("M134 74 Q134 58 126 54 L126 74Z", hcol) : "") : hf;
    let o = full ? bg.svg : "";
    o += (T.back || "") + wb + hairBack;
    if (full) o += legs(a.p, pcol, skin) + shoes(a.k, skin);
    o += arms(skin, T.sl, T.col || tcol, T.cuff);
    o += Rc(90, 96, 20, 22, sd, 6);
    o += T.b;
    if (hide !== 2) o += C(68, 75, 7, skin) + C(132, 75, 7, skin) + C(68, 75, 3.5, sd) + C(132, 75, 3.5, sd);
    o += E(100, 70, 32, 37, skin) + E(100, 104, 14, 3, sd, 'opacity=".35"');
    o += face(a.f, hcol) + brows(a.b, a.r === 0 ? shade(skin, -0.5) : hcol) + eyes(a.e) + P("M98 80 Q100 84 102 80", "none", `stroke="${sd}" stroke-width="2" stroke-linecap="round"`) + mouth(a.m);
    o += hairFront;
    if (hide === 2) o += wf;
    o += accessory(a.a, hwc, hide === 2) + glasses(a.g);
    if (hide !== 2) o += wf;
    const vb = full ? "0 0 200 290" : "36 0 128 128";
    return `<svg class="avsvg" xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="avatar">${o}</svg>`;
  }
  const bgCol = (cfg) => bgFill((norm(cfg) || DEF).bg).col;

  window.AV = { CATS, DEF, norm, rand, svg, bgCol, label: (k, v) => { const c = CATS.find((x) => x.k === k); return c ? (c.c ? c.c[v][0] : c.l[v]) : ""; } };
})();
