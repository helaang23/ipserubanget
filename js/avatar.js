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
  /* spektrum warna: 14 rona × 4 nada (dihasilkan otomatis) */
  const hsl2hex = (h, s_, l) => { s_ /= 100; l /= 100; const k = (n) => (n + h / 30) % 12, a = s_ * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return "#" + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join(""); };
  const HUES = [["Merah", 0], ["Koral", 14], ["Oranye", 28], ["Emas", 44], ["Kuning", 54], ["Lime", 80], ["Hijau", 130], ["Mint", 158], ["Toska", 176], ["Langit", 198], ["Biru", 220], ["Indigo", 245], ["Ungu", 272], ["Magenta", 300], ["Pink", 330], ["Rose", 348]];
  const spectrum = (tones) => tones.flatMap(([tn, sa, li]) => HUES.map(([hn, h]) => [`${hn}${tn ? " " + tn : ""}`, hsl2hex(h, sa, li)]));
  HAIRC.push(["Cokelat abu", "#6b5a4e"], ["Pirang platinum", "#efe3c4"], ["Hitam kebiruan", "#1e2a44"], ["Merah anggur", "#6d1f3a"], ...spectrum([["", 70, 45], ["pastel", 70, 75], ["neon", 95, 55]]));
  CLOTH.push(["Krem", "#efe2c7"], ["Sage", "#9cb79a"], ["Lavender", "#c9b6f2"], ["Denim", "#4f6d93"], ["Olive", "#6b7a3a"], ["Terakota", "#c0603f"], ...spectrum([["", 75, 50], ["muda", 80, 78], ["tua", 60, 30], ["neon", 100, 55]]));
  PANTS.push(["Krem", "#e6d6b8"], ["Denim muda", "#8fb1d9"], ["Denim gelap", "#273a5c"], ["Sage", "#8aa588"], ...spectrum([["", 60, 45], ["muda", 70, 75], ["tua", 55, 25]]));
  SKIN.splice(8, 0, ["Zaitun", "#c9a26b"], ["Madu", "#e0a96d"], ["Mocha", "#7a4b2a"], ["Pucat merah", "#f8d0c2"]);
  SKIN.push(["Ungu galaksi 🌌", "#c4a7ff"], ["Abu robot 🤖", "#b8c0cc"], ["Pink peri 🧚", "#ffc2dc"]);
  BG.push(["Kelas 🏫", "kls"], ["Pantai 🏖️", "pnt"], ["Kota malam 🌃", "kot"], ["Hutan 🌳", "htn"], ["Galaksi 🌌", "gal"], ["Sawah 🌾", "swh"], ["Gunung ⛰️", "gnn"], ["Pelangi 🌈", "plg"], ["Kotak-kotak", "ktk"], ["Neon 💜", "neo"], ["Perpustakaan 📚", "pps"], ["Lapangan ⚽", "lap"], ...spectrum([["pastel", 80, 82], ["", 70, 60]]));
  const HAIR = ["Botak", "Cepak", "Pendek", "Belah samping", "Jabrik", "Jambul", "Keriting", "Afro", "Bob berponi", "Sebahu", "Panjang", "Kuncir kuda", "Kepang dua", "Cepol", "Mohawk", "Gondrong ombak", "Mullet", "Wolf cut", "Belah tengah (curtain)", "Two-block", "Buzz cut", "Comma hair", "Pixie", "Cepol dua (space buns)", "Gimbal", "Man bun", "French crop", "Hime cut", "Shaggy", "Butterfly cut", "Ikal sebahu", "Kuncir dua", "Undercut sisir", "Poni tirai panjang"];
  const EYES = ["Biasa", "Senang", "Berbinar", "Sipit", "Kedip", "Mengantuk", "Bintang", "Kaget", "Bulu mata lentik", "Anime", "Hati 😍", "Sedih", "Pusing", "Tajam", "Puppy eyes", "Bersinar biru"];
  const BROWS = ["Tanpa", "Biasa", "Tebal", "Terangkat", "Tegas", "Tipis", "Sedih", "Lurus tebal", "Garis potong"];
  const MOUTH = ["Senyum", "Tertawa", "Datar", "Bulat", "Melet", "Senyum miring", "Nyengir", "Kucing", "Sedih", "Kaget", "Gigi kelinci", "Senyum lebar", "Manyun", "Lidah samping", "Behel", "Senyum kecil"];
  const FACE = ["Polos", "Pipi merona", "Bintik", "Kumis", "Jenggot", "Tahi lalat", "Kumis + jenggot", "Plester", "Cat merah putih", "Merona + bintik", "Stiker bintang", "Bekas luka", "Jenggot tipis", "Glitter", "Hati di pipi"];
  const TOP = ["Kaos", "Kaos garis", "Kemeja", "Seragam SMA", "Batik", "Hoodie", "Jaket", "Sweter", "Polo", "Jersey", "Jas", "Baju koko", "Kebaya", "Seragam Pramuka", "Kemeja flanel", "Kaos oversize", "Jaket varsity", "Kardigan", "Jaket kulit", "Tank top", "Kaos tie-dye", "Seragam olahraga", "Jas almamater", "Tunik/gamis", "Jaket denim", "Sweter rajut", "Kaos petir", "Turtleneck", "Hoodie dua warna", "Kemeja Hawaii", "Rompi", "Seragam SMP"];
  const BOTTOM = ["Celana panjang", "Jins", "Celana pendek", "Rok pendek", "Rok panjang", "Sarung", "Celana training", "Celana kargo", "Kulot", "Rok plisket", "Jogger", "Jins sobek", "Cutbray", "Rok jins", "Celana kotak-kotak", "Celana parasut"];
  const SHOES = ["Sneakers", "Pantofel", "Sandal", "Sepatu bot", "Sepatu warna-warni", "Sepatu olahraga", "Kanvas tinggi", "Clog", "Sepatu hak", "Slip-on kotak", "Boots putih", "Sepatu chunky", "Sepatu bola"];
  const HEAD = ["Tanpa", "Topi", "Topi terbalik", "Peci", "Hijab", "Kupluk", "Mahkota", "Bando", "Topi bucket", "Toga", "Caping", "Blangkon", "Ikat kepala", "Beanie", "Bandana", "Topi koboi", "Bando telinga kucing", "Hijab pashmina", "Turban", "Baret", "Pita besar", "Helm sepeda", "Earmuff", "Jepit rambut", "Tanduk iblis lucu", "Halo malaikat", "Topi ulang tahun"];
  const GLASS = ["Tanpa", "Bulat", "Kotak", "Hitam", "Bintang", "Kacamata renang", "Oval tipis", "Y2K mini", "Cat-eye", "Monokel", "Visor futuristik", "Hati", "Bingkai bening"];
  const ACC = ["Tanpa", "Anting", "Kalung", "Syal", "Masker", "Headphone", "Dasi kupu-kupu", "Pin merah putih", "Ransel", "Medali", "Kalung rantai", "Earphone", "Jam tangan", "Tas selempang", "Bunga di telinga", "Kamera", "Name tag OSIS", "Gelang manik", "Balon", "Sayap kupu-kupu", "Kucing di bahu", "Buku", "Mikrofon"];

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
  /* warna bebas: nilai ≥ 1000 = 1000 + 0xRRGGBB (tetap berupa angka, aman dikirim online) */
  const CUSTOM = 1000, MAXC = CUSTOM + 0xffffff;
  const colOf = (list, v) => (v >= CUSTOM ? "#" + (v - CUSTOM).toString(16).padStart(6, "0") : list[v][1]);

  /* ---------- util ---------- */
  const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const shade = (h, a) => { if (h[0] !== "#") return h; const c = hx(h).map((v) => Math.max(0, Math.min(255, Math.round(a < 0 ? v * (1 + a) : v + (255 - v) * a)))); return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join(""); };
  const light = (h) => { const [r, g, b] = hx(h); return r * 0.299 + g * 0.587 + b * 0.114 > 170; };
  const hash = (s) => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = (seed) => { let x = hash(seed) || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };

  function norm(a) {
    if (!a || typeof a !== "object") return null;
    const o = {};
    for (const c of CATS) { const v = Math.floor(+a[c.k]); o[c.k] = Number.isFinite(v) && v >= 0 && (v < size(c) || (c.c && c.k !== "bg" && v >= CUSTOM && v <= MAXC)) ? v : 0; }
    return o;
  }
  function rand(seed) {
    const R = seed == null ? Math.random : rng(seed), pick = (n) => Math.floor(R() * n), o = {};
    for (const c of CATS) o[c.k] = pick(size(c));
    o.s = pick(12); // kulit fantasi hanya kalau dipilih sendiri
    o.tc = R() < 0.6 ? pick(20) : o.tc; o.pc = R() < 0.6 ? pick(16) : o.pc; o.bg = R() < 0.5 ? pick(24) : o.bg;
    if (R() < 0.55) o.h = 0;
    if (R() < 0.6) o.g = 0;
    if (R() < 0.5) o.a = 0;
    if (R() < 0.5) o.f = pick(3);
    if (R() < 0.7) o.rc = pick(5); else if (R() < 0.5) o.rc = pick(16);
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

  /* latar bergambar */
  const SCENE = {};
  const scene = (k, col, svg) => (SCENE[k] = { svg, col });
  function buildScenes() {
    scene("kls", "linear-gradient(#fef3c7,#fde68a)", Rc(0, 0, 200, 290, "#fef3c7") + Rc(20, 30, 160, 86, "#1f5130", 4, 'stroke="#8a5a36" stroke-width="6"') + S("M36 56 L92 56 M36 72 L120 72 M36 88 L76 88", "#e2f3e8", 2.5, 'opacity=".8"') + `<text x="130" y="62" font-size="16" fill="#fff" font-family="Arial">a²+b²</text>` + Rc(0, 230, 200, 60, "#d6b98c") + C(170, 150, 14, "#fff", 'stroke="#334155" stroke-width="3"') + S("M170 150 L170 142 M170 150 L176 153", "#334155", 2));
    scene("pnt", "linear-gradient(#7dd3fc,#fde68a)", Rc(0, 0, 200, 290, "#7dd3fc") + C(158, 52, 22, "#fde047") + Rc(0, 170, 200, 40, "#0ea5e9") + S("M0 178 Q25 172 50 178 T100 178 T150 178 T200 178", "#e0f2fe", 3) + Rc(0, 206, 200, 84, "#fde68a") + S("M24 206 L30 150 M30 150 Q14 146 8 154 M30 150 Q44 140 54 148 M30 150 Q32 136 42 132", "#15803d", 4));
    scene("kot", "linear-gradient(#1e1b4b,#4c1d95)", Rc(0, 0, 200, 290, "#1e1b4b") + C(40, 40, 14, "#fef9c3") + C(46, 36, 12, "#1e1b4b") + [[10, 150, 30, 140], [44, 110, 26, 180], [74, 160, 34, 130], [112, 96, 30, 194], [146, 140, 26, 150], [176, 120, 24, 170]].map(([x, y, w, h]) => Rc(x, y, w, h, "#312e81") + [...Array(Math.floor(h / 18))].map((_, j) => Rc(x + 5, y + 8 + j * 18, 6, 7, j % 3 ? "#fde047" : "#6366f1", 1) + Rc(x + w - 11, y + 8 + j * 18, 6, 7, j % 2 ? "#fde047" : "#6366f1", 1)).join("")).join("") + [[100, 20], [150, 30], [180, 60], [80, 50]].map(([x, y]) => C(x, y, 1.6, "#fff")).join(""));
    scene("htn", "linear-gradient(#bbf7d0,#4ade80)", Rc(0, 0, 200, 290, "#d9f99d") + [[20, 120], [60, 90], [150, 100], [185, 130], [110, 70]].map(([x, y]) => Rc(x - 4, y, 8, 200, "#7c4a26") + C(x, y, 30, "#16a34a") + C(x - 14, y + 14, 20, "#22c55e") + C(x + 14, y + 12, 20, "#15803d")).join("") + Rc(0, 250, 200, 40, "#65a30d"));
    scene("gal", "radial-gradient(circle at 30% 30%,#7c3aed,#0f172a)", Rc(0, 0, 200, 290, "#0f172a") + C(60, 70, 70, "#7c3aed", 'opacity=".35"') + C(150, 200, 60, "#db2777", 'opacity=".25"') + [...Array(40)].map((_, k) => C((k * 53) % 200, (k * 97) % 290, k % 5 ? 1 : 2, "#fff", `opacity="${0.4 + (k % 3) * 0.2}"`)).join("") + C(165, 50, 16, "#f59e0b") + E(165, 50, 28, 6, "none", 'stroke="#fde68a" stroke-width="2"'));
    scene("swh", "linear-gradient(#bae6fd,#86efac)", Rc(0, 0, 200, 290, "#bae6fd") + P("M0 140 L50 90 L90 130 L140 70 L200 130 L200 160 L0 160Z", "#6d9773") + Rc(0, 150, 200, 140, "#84cc16") + [...Array(9)].map((_, k) => S(`M0 ${170 + k * 14} L200 ${168 + k * 14}`, "#65a30d", 2)).join("") + C(40, 50, 16, "#fde047"));
    scene("gnn", "linear-gradient(#93c5fd,#e0f2fe)", Rc(0, 0, 200, 290, "#bfdbfe") + P("M-10 220 L70 80 L120 160 L150 110 L220 220Z", "#64748b") + P("M70 80 L86 108 L74 104 L62 112Z M150 110 L162 130 L152 126 L142 132Z", "#fff") + Rc(0, 210, 200, 80, "#4ade80"));
    scene("plg", "linear-gradient(#e0f2fe,#fff)", Rc(0, 0, 200, 290, "#f0f9ff") + ["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#8b5cf6"].map((c, k) => `<path d="M-20 250 A120 120 0 0 1 220 250" fill="none" stroke="${c}" stroke-width="12" transform="translate(0 ${k * 12})"/>`).join("") + C(30, 250, 22, "#fff") + C(170, 250, 22, "#fff"));
    scene("ktk", "repeating-conic-gradient(#fde68a 0 25%,#fef3c7 0 50%) 0 0/24px 24px", [...Array(13)].map((_, r) => [...Array(9)].map((_, c) => Rc(c * 24, r * 24, 24, 24, (r + c) % 2 ? "#fde68a" : "#fef3c7")).join("")).join(""));
    scene("neo", "linear-gradient(135deg,#a21caf,#1e1b4b)", Rc(0, 0, 200, 290, "#1e1b4b") + C(100, 120, 90, "none", 'stroke="#e879f9" stroke-width="4" opacity=".7"') + C(100, 120, 70, "none", 'stroke="#22d3ee" stroke-width="3" opacity=".6"') + S("M0 240 L200 200 M0 270 L200 230", "#f0abfc", 2, 'opacity=".6"'));
    scene("pps", "linear-gradient(#fde7c8,#e8c39a)", Rc(0, 0, 200, 290, "#fde7c8") + [40, 110, 180].map((y) => Rc(0, y, 200, 8, "#8a5a36") + [...Array(14)].map((_, k) => Rc(4 + k * 14, y - 34 + (k % 3) * 4, 11, 34 - (k % 3) * 4, ["#e23b3b", "#2f6fe0", "#22a55a", "#f5b81c", "#8b5cf6"][k % 5], 1)).join("")).join(""));
    scene("lap", "linear-gradient(#86efac,#22c55e)", Rc(0, 0, 200, 290, "#7dd3fc") + Rc(0, 120, 200, 170, "#22c55e") + S("M0 200 L200 200 M100 120 L100 290", "#f0fdf4", 3) + C(100, 200, 34, "none", 'stroke="#f0fdf4" stroke-width="3"') + Rc(10, 100, 40, 24, "none", 0, 'stroke="#fff" stroke-width="3"'));
  }
  function bgFill(i) {
    const v = BG[i][1], sc = SCENE[v];
    if (sc) return sc;
    if (v === "rp") return { svg: Rc(0, 0, 200, 145, "#e23b3b") + Rc(0, 145, 200, 145, "#f8fafc"), col: "linear-gradient(#e23b3b 50%,#f8fafc 50%)" };
    if (v === "sj") return { svg: Rc(0, 0, 200, 290, "#fb923c") + Rc(0, 0, 200, 150, "#f472b6", 0, 'opacity=".75"') + C(160, 60, 22, "#fde68a"), col: "linear-gradient(#f472b6,#fb923c)" };
    const hi = shade(v, 0.35), lo = shade(v, -0.12);
    return { svg: Rc(0, 0, 200, 290, grad("b", v) || v) + C(30, 40, 26, "#fff", 'opacity=".16"') + C(175, 230, 40, "#fff", 'opacity=".12"') + C(168, 64, 9, "#fff", 'opacity=".18"'), col: `radial-gradient(circle at 50% 38%, ${hi}, ${lo})` };
  }

  buildScenes();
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
      case 16: return [P("M64 70 Q60 24 100 24 Q140 24 136 70 L141 122 Q132 128 125 112 L122 102 L78 102 L75 112 Q68 128 59 122Z", c), P("M65 70 Q60 28 100 25 Q140 28 135 70 Q131 52 120 48 L114 57 L108 47 L100 58 L92 47 L86 57 L80 48 Q69 52 65 70Z", c) + S("M88 32 Q100 28 114 32", hi, 3, 'opacity=".5"')];
      case 17: return [P("M58 118 Q50 24 100 22 Q150 24 142 118 L134 104 L136 122 L124 106 L76 106 L64 122 L66 104Z", c), P("M64 80 Q58 26 100 24 Q142 26 136 80 L131 62 L126 74 Q122 50 104 46 L100 60 L96 46 Q78 50 74 74 L69 62Z", c)];
      case 18: return [P("M64 84 Q60 26 100 24 Q140 26 136 84 Q134 92 128 94 L72 94 Q66 92 64 84Z", c), P("M65 80 Q60 26 100 25 Q140 26 135 80 Q132 56 118 48 Q108 46 101 60 L99 60 Q92 46 82 48 Q68 56 65 80Z", c) + S("M100 28 L100 56", d, 1.4, 'opacity=".6"')];
      case 19: return ["", P("M67 72 Q66 38 100 36 Q134 38 133 72 Q128 54 100 54 Q72 54 67 72Z", c, 'opacity=".35"') + P("M66 58 Q60 20 100 18 Q140 20 134 58 Q124 44 110 50 Q100 43 90 50 Q76 44 66 58Z", c) + S("M84 28 Q100 22 118 28", hi, 3, 'opacity=".5"')];
      case 20: { let t = ""; for (let x = 74; x <= 126; x += 6) for (let y = 38; y <= 58; y += 6) if ((x - 100) ** 2 / 900 + (y - 60) ** 2 / 600 < 1.1) t += C(x, y, 0.9, d, 'opacity=".5"'); return ["", P("M68 68 Q68 33 100 31 Q132 33 132 68 Q120 51 100 51 Q80 51 68 68Z", c, 'opacity=".6"') + t]; }
      case 21: return ["", P("M65 72 Q58 26 100 24 Q140 26 135 72 Q130 46 112 44 Q119 60 103 68 Q108 54 96 48 Q80 48 70 60Z", c) + S("M90 30 Q106 26 120 34", hi, 3, 'opacity=".5"')];
      case 22: return [P("M64 84 Q62 30 100 28 Q138 30 136 84 L132 94 L68 94Z", c), P("M64 76 Q58 24 100 23 Q142 24 136 72 Q128 44 104 44 Q96 57 74 59 Q68 63 64 76Z", c)];
      case 23: return [C(64, 30, 15, c) + C(136, 30, 15, c) + S("M54 26 Q64 18 74 26 M126 26 Q136 18 146 26", hi, 2, 'opacity=".5"'), P("M65 72 Q60 28 100 26 Q140 28 135 72 Q128 46 100 44 Q72 46 65 72Z", c) + S("M100 28 L100 44", d, 1.4)];
      case 24: { let b = ""; for (let x = 58; x <= 142; x += 9) b += S(`M${x} 46 L${x + (x < 100 ? -3 : 3)} ${142 - Math.abs(x - 100) * 0.3}`, c, 7.5) + S(`M${x} 60 l2 4 M${x} 84 l-2 4 M${x} 108 l2 4`, d, 1); return [b, P("M66 66 Q64 26 100 24 Q136 26 134 66 Q120 46 100 46 Q80 46 66 66Z", c) + [74, 86, 114, 126].map((x) => S(`M${x} 44 L${x + (x < 100 ? -2 : 2)} 62`, c, 6)).join("")]; }
      case 25: return [C(100, 17, 12, c) + S("M92 14 Q100 8 108 14", hi, 2, 'opacity=".5"'), P("M66 68 Q64 28 100 26 Q136 28 134 68 Q120 42 100 42 Q80 42 66 68Z", c) + S("M76 46 Q90 30 100 28 M124 46 Q110 30 100 28 M86 50 Q94 36 100 32", d, 1.3, 'opacity=".6"')];
      case 26: return ["", P("M66 64 Q64 30 100 28 Q136 30 134 64 L134 56 L66 56Z", c) + P("M68 44 L132 44 L132 57 Q100 53 68 57Z", c) + S("M74 48 L76 56 M84 47 L85 56 M94 47 L95 56 M104 47 L104 56 M114 47 L113 56 M124 47 L122 56", d, 1.2, 'opacity=".55"')];
      case 27: return [P("M58 172 Q50 22 100 22 Q150 22 142 172Z", c), P("M64 60 Q62 24 100 24 Q138 24 136 60Z", c) + Rc(64, 50, 72, 10, c) + Rc(62, 58, 11, 48, c) + Rc(127, 58, 11, 48, c) + S("M66 106 L72 106 M128 106 L134 106", d, 2)];
      case 28: return [P("M60 122 Q50 22 100 22 Q150 22 140 122 L132 110 L128 126 L118 110 L82 110 L72 126 L68 110Z", c), P("M64 76 Q58 24 100 24 Q142 24 136 76 L130 60 L126 70 L120 54 L112 64 L106 50 L100 62 L94 50 L88 64 L80 54 L74 70 L70 60Z", c)];
      case 29: return [P("M56 160 Q44 22 100 22 Q156 22 144 160 Q134 150 140 136 Q128 144 132 126 Q122 136 126 118 L74 118 Q78 136 68 126 Q72 144 60 136 Q66 150 56 160Z", c), P("M64 84 Q58 24 100 24 Q142 24 136 84 Q134 58 120 50 Q108 46 102 60 L98 60 Q92 46 80 50 Q66 58 64 84Z", c) + S("M76 70 Q70 86 72 100 M124 70 Q130 86 128 100", hi, 2, 'opacity=".45"')];
      case 30: { let f = ""; [[66, 74], [62, 90], [66, 104], [134, 74], [138, 90], [134, 104]].forEach(([x, y]) => (f += C(x, y, 9, c))); return [f, P("M65 72 Q60 26 100 24 Q140 26 135 72 Q130 48 116 44 Q104 54 92 44 Q76 46 65 72Z", c) + C(84, 36, 8, c) + C(112, 34, 8, c)]; }
      case 31: return [P("M58 64 Q40 70 42 110 Q50 92 60 84Z", c) + P("M142 64 Q160 70 158 110 Q150 92 140 84Z", c) + C(60, 66, 5, "#f43f5e") + C(140, 66, 5, "#f43f5e"), P("M65 72 Q60 28 100 26 Q140 28 135 72 Q128 46 100 44 Q72 46 65 72Z", c) + S("M100 28 L100 44", d, 1.4)];
      case 32: return ["", P("M67 72 Q66 40 100 38 Q134 40 133 72 Q128 56 100 56 Q72 56 67 72Z", c, 'opacity=".3"') + P("M68 56 Q66 18 104 16 Q140 20 136 50 Q118 36 96 40 Q80 42 68 56Z", c) + S("M76 36 Q96 22 128 30 M80 44 Q100 30 130 38", hi, 2, 'opacity=".55"')];
      case 33: return [P("M60 120 Q50 24 100 22 Q150 24 140 120 Q120 126 100 118 Q80 126 60 120Z", c), P("M64 70 Q58 26 100 24 Q142 26 136 70 L136 66 L64 66Z", c) + P("M66 50 L134 50 L134 74 Q100 66 66 74Z", c) + S("M78 54 L76 72 M90 54 L89 70 M100 54 L100 70 M110 54 L111 70 M122 54 L124 72", d, 1.2, 'opacity=".5"')];
      case 15: return [P("M58 128 Q50 22 100 22 Q150 22 142 128 Q136 118 140 108 Q130 116 134 100 Q122 112 128 96 L72 96 Q78 112 66 100 Q70 116 60 108 Q64 118 58 128Z", c), P("M65 74 Q60 26 100 24 Q140 26 135 74 Q130 50 116 44 Q106 54 96 44 Q84 52 76 46 Q68 56 65 74Z", c)];
    }
    return ["", ""];
  }

  function eyes(i) {
    const L = 87, Rr = 113, y = 73;
    const dot = (x) => E(x, y, 4, 5, INK) + E(x, y + 0.9, 2.7, 3.2, "#5a3a24") + E(x, y + 1.2, 1.5, 1.9, INK) + C(x + 1.4, y - 1.9, 1.35, "#fff") + C(x - 1.3, y + 2.2, 0.6, "#fff", 'opacity=".8"') + S(`M${x - 4.6} ${y - 3.2} Q${x} ${y - 6.6} ${x + 4.8} ${y - 3}`, INK, 1.5);
    const happy = (x) => S(`M${x - 5} ${y + 1} Q${x} ${y - 6} ${x + 5} ${y + 1}`, INK, 2.6);
    switch (i) {
      case 1: return happy(L) + happy(Rr);
      case 2: return [L, Rr].map((x) => C(x, y, 6.5, "#fff", `stroke="${INK}" stroke-width="1.2"`) + C(x, y + 0.5, 4.3, "#5b3a1e") + C(x, y + 0.5, 2.2, INK) + C(x + 1.8, y - 1.6, 1.6, "#fff") + C(x - 1.5, y + 2, 0.8, "#fff")).join("");
      case 3: return S(`M${L - 5} ${y} L${L + 5} ${y}`, INK, 2.6) + S(`M${Rr - 5} ${y} L${Rr + 5} ${y}`, INK, 2.6);
      case 4: return dot(L) + happy(Rr);
      case 5: return [L, Rr].map((x) => P(`M${x - 5} ${y} Q${x} ${y + 6} ${x + 5} ${y}Z`, INK) + S(`M${x - 6} ${y} L${x + 6} ${y}`, INK, 1.8)).join("");
      case 6: return star(L, y, 6.5, "#facc15") + star(Rr, y, 6.5, "#facc15");
      case 7: return [L, Rr].map((x) => C(x, y, 6, "#fff", `stroke="${INK}" stroke-width="1.3"`) + C(x, y, 2, INK)).join("");
      case 8: return dot(L) + dot(Rr) + S(`M${L - 5} ${y - 3} L${L - 8} ${y - 6} M${L - 3} ${y - 5} L${L - 5} ${y - 8} M${Rr + 5} ${y - 3} L${Rr + 8} ${y - 6} M${Rr + 3} ${y - 5} L${Rr + 5} ${y - 8}`, INK, 1.6);
      case 9: return [L, Rr].map((x) => E(x, y, 6, 7.5, "#fff", `stroke="${INK}" stroke-width="1.4"`) + E(x, y + 1, 4.6, 6, "#7c3aed") + E(x, y + 2, 2.4, 3.2, INK) + C(x + 2, y - 2.5, 2, "#fff") + C(x - 1.6, y + 3.6, 1, "#fff") + S(`M${x - 7} ${y - 6} Q${x} ${y - 10} ${x + 7} ${y - 6}`, INK, 2.2)).join("");
      case 10: return [L, Rr].map((x) => P(`M${x} ${y + 5} L${x - 6} ${y - 1} Q${x - 6} ${y - 6} ${x - 2.5} ${y - 5} Q${x} ${y - 4} ${x} ${y - 2} Q${x} ${y - 4} ${x + 2.5} ${y - 5} Q${x + 6} ${y - 6} ${x + 6} ${y - 1}Z`, "#e11d48")).join("");
      case 11: return dot(L) + dot(Rr) + P(`M${Rr + 4} ${y + 5} Q${Rr + 6} ${y + 10} ${Rr + 4} ${y + 12} Q${Rr + 2} ${y + 10} ${Rr + 4} ${y + 5}Z`, "#60a5fa") + S(`M${L - 5} ${y - 6} L${L + 4} ${y - 4} M${Rr + 5} ${y - 6} L${Rr - 4} ${y - 4}`, INK, 1.6);
      case 12: return [L, Rr].map((x) => S(`M${x} ${y} m-1 0 a1 1 0 1 1 2 0 a2.5 2.5 0 1 1 -5 0 a4 4 0 1 1 8 0`, INK, 1.4)).join("");
      case 13: return [L, Rr].map((x, k) => P(`M${x - 6} ${y + 1} Q${x} ${y - 6} ${x + 6} ${y + (k ? -2 : 1)} Q${x} ${y + 4} ${x - 6} ${y + 1}Z`, "#fff", `stroke="${INK}" stroke-width="1.4"`) + C(x, y, 2.6, INK)).join("");
      case 14: return [L, Rr].map((x) => C(x, y + 1, 6.4, INK) + C(x + 2, y - 1.5, 2.4, "#fff") + C(x - 2, y + 3, 1.3, "#fff")).join("");
      case 15: return [L, Rr].map((x) => C(x, y, 6, "#e0f2fe", `stroke="${INK}" stroke-width="1.2"`) + C(x, y, 4, "#0ea5e9") + C(x, y, 1.8, "#0c4a6e") + C(x + 1.6, y - 1.6, 1.4, "#fff")).join("");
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
      case 5: return S(`M82 ${y} Q87 ${y - 2} 92 ${y}`, c, 1.3) + S(`M108 ${y} Q113 ${y - 2} 118 ${y}`, c, 1.3);
      case 6: return S(`M81 ${y + 1} L93 ${y - 4}`, c, 2.6) + S(`M107 ${y - 4} L119 ${y + 1}`, c, 2.6);
      case 7: return Rc(80, y - 3, 14, 4.5, c, 2) + Rc(106, y - 3, 14, 4.5, c, 2);
      case 8: return S(`M81 ${y} Q87 ${y - 3} 93 ${y}`, c, 3) + S(`M107 ${y} L111 ${y - 2} M114 ${y - 2.5} Q117 ${y - 2} 119 ${y}`, c, 3);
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
      case 8: return S(`M91 ${y + 4} Q100 ${y - 4} 109 ${y + 4}`, INK, 2.4);
      case 9: return E(100, y + 2, 6, 7.5, "#8b1d2c") + E(100, y + 6, 3.5, 2.5, "#f47b8e");
      case 10: return S(`M90 ${y - 2} Q100 ${y + 7} 110 ${y - 2}`, INK, 2.4) + Rc(96.5, y + 0.5, 3.3, 4.5, "#fff", 1, `stroke="${INK}" stroke-width=".6"`) + Rc(100.2, y + 0.5, 3.3, 4.5, "#fff", 1, `stroke="${INK}" stroke-width=".6"`);
      case 11: return P(`M86 ${y - 4} Q100 ${y + 16} 114 ${y - 4}Z`, "#8b1d2c") + P(`M87 ${y - 4} L113 ${y - 4} L111 ${y + 1} L89 ${y + 1}Z`, "#fff") + P(`M93 ${y + 7} Q100 ${y + 3} 107 ${y + 7} Q100 ${y + 11} 93 ${y + 7}Z`, "#f47b8e");
      case 12: return E(100, y + 1, 4.5, 3.5, "#e8798b") + S(`M96 ${y + 1} L104 ${y + 1}`, "#b4485c", 1);
      case 13: return S(`M91 ${y - 2} Q100 ${y + 6} 109 ${y - 2}`, INK, 2.4) + P(`M104 ${y + 1} L110 ${y} Q112 ${y + 6} 107 ${y + 7} Q104 ${y + 5} 104 ${y + 1}Z`, "#f47b8e");
      case 14: return P(`M89 ${y - 3} Q100 ${y + 11} 111 ${y - 3}Z`, "#8b1d2c") + Rc(90, y - 3, 20, 5, "#fff", 1) + S(`M90 ${y - 0.5} L110 ${y - 0.5}`, "#94a3b8", 1.4) + [93, 97, 101, 105].map((x) => Rc(x, y - 1.8, 2.4, 2.4, "#cbd5e1", 0.5)).join("");
      case 15: return S(`M95 ${y} Q100 ${y + 3.5} 105 ${y}`, INK, 2.2);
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
      case 7: return `<g transform="rotate(-25 120 86)">${Rc(110, 82, 20, 8, "#f5d0a9", 3, 'stroke="#d6a77a" stroke-width=".8"') + Rc(117, 83, 6, 6, "#e8bb8e", 1)}</g>`;
      case 8: return Rc(72, 80, 12, 4, "#e23b3b", 1) + Rc(72, 84, 12, 4, "#fff", 1) + Rc(116, 80, 12, 4, "#e23b3b", 1) + Rc(116, 84, 12, 4, "#fff", 1);
      case 9: return blush + [[78, 82], [82, 86], [75, 87], [122, 82], [118, 86], [125, 87]].map(([x, y]) => C(x, y, 1.1, "#a0522d", 'opacity=".7"')).join("");
      case 10: return star(122, 86, 5, "#facc15");
      case 11: return S("M112 56 L118 70 M110 62 L117 60 M112 67 L119 65", "#b45a5a", 1.4, 'opacity=".7"');
      case 12: return [...Array(26)].map((_, k) => C(80 + ((k * 37) % 40), 92 + ((k * 13) % 14), 0.7, hc, 'opacity=".55"')).join("");
      case 13: return [[76, 80], [80, 86], [120, 80], [124, 86], [84, 76], [116, 76]].map(([x, y], k) => star(x, y, 2.2, ["#f0abfc", "#fde68a", "#a5f3fc"][k % 3])).join("");
      case 14: return P("M122 88 L118 84 Q117 81 119.5 80.5 Q121 80.5 122 82 Q123 80.5 124.5 80.5 Q127 81 126 84Z", "#f43f5e");
    }
    return "";
  }

  /* ---------- badan: lengan, atasan, bawahan ----------
     Semua bentuk dibuat untuk sisi kiri lalu dicerminkan (x → 200 − x) agar simetris. */
  const mir = (d) => { let k = 0; return d.replace(/-?\d+(\.\d+)?/g, (n) => (k++ % 2 === 0 ? String(+(200 - +n).toFixed(1)) : n)); };
  const both = (d, f, x = "") => P(d, f, x) + P(mir(d), f, x);
  const ARM = "M68 116 Q57 118 54 131 L50 186 Q50 192 57 192 Q63 192 63 186 L66 141 Z";
  const TORSO = "M66 119 Q69 109 88 106.5 L112 106.5 Q131 109 134 119 L136 200 Q100 205 64 200 Z";
  const SLEEVE_S = "M76 108 Q59 110 54 125 L49 151 Q57 155 65 153 L66 132 Z";
  const SLEEVE_L = "M76 108 Q59 110 54 125 L47.5 184 Q56 188 64.5 186 L66 132 Z";
  const OUT = (c) => `stroke="${shade(c, -0.32)}" stroke-width="1.1" stroke-linejoin="round"`;
  function arms(skin) {
    const sd = shade(skin, -0.14);
    return both(ARM, skin, OUT(skin)) + E(57, 195, 6.8, 7.6, skin, OUT(skin)) + E(143, 195, 6.8, 7.6, skin, OUT(skin)) + S("M58 190 L58 196", sd, 1.2, 'opacity=".6"') + S("M142 190 L142 196", sd, 1.2, 'opacity=".6"');
  }
  /* atasan: badan + lengan baju dalam satu warna, lalu detail */
  function garment(c, sl, cuff) {
    const sv = sl > 0.6 ? SLEEVE_L : SLEEVE_S, ey = sl > 0.6 ? 185 : 152;
    let o = P(TORSO, c, OUT(c)) + both(sv, c, OUT(c));
    o += P("M118 106.5 Q131 109 134 119 L136 200 Q128 202 121 202 Z", "#000", 'opacity=".07"');
    o += both("M66 134 Q67 146 66 158", "none", `stroke="${shade(c, -0.25)}" stroke-width="1" opacity=".5"`);
    if (cuff) o += S(`M${sl > 0.6 ? 48 : 49.5} ${ey - 1} Q57 ${ey + 3} 65 ${ey}`, cuff, 3) + S(`M${200 - (sl > 0.6 ? 48 : 49.5)} ${ey - 1} Q143 ${ey + 3} 135 ${ey}`, cuff, 3);
    return o;
  }

  function top(i, c, skin) {
    const d = shade(c, -0.22), lt = shade(c, 0.35), w = "#f8fafc";
    const crew = P("M88 106.5 Q100 120 112 106.5Z", skin);
    const vneck = P("M88 106.5 L100 126 L112 106.5Z", skin);
    const collar = (f) => P("M86 104 L100 124 L92 131 L79 112Z", f, OUT(f)) + P("M114 104 L100 124 L108 131 L121 112Z", f, OUT(f));
    const btn = (x, y0, n, s = 11, f = d) => [...Array(n)].map((_, k) => C(x, y0 + k * s, 1.6, f)).join("");
    const G = (sl, cuff, col) => garment(col || c, sl, cuff);
    switch (i) {
      case 0: return G(0.3) + crew + S("M88 106.5 Q100 120 112 106.5", d, 2.5);
      case 1: return G(0.3) + [126, 144, 162, 180].map((y) => Rc(64.5, y, 71, 7, light(c) ? "#2f6fe0" : "#fff", 0, 'opacity=".5"')).join("") + both("M52 132 L66 134 L66 140 L51 138Z", light(c) ? "#2f6fe0" : "#fff", 'opacity=".5"') + crew + S("M88 106.5 Q100 120 112 106.5", d, 2.5);
      case 2: return G(0.9, d) + vneck + collar(lt) + S("M100 126 L100 201", d, 1.2) + btn(103, 136, 6) + Rc(112, 138, 14, 14, d, 2, 'opacity=".3"');
      case 3: { const s = "#f8fafc"; return G(0.3, "#e2e8f0", s) + vneck + collar("#eef1f5") + S("M100 126 L100 201", "#cbd5e1", 1.2) + btn(103, 136, 6, 11, "#94a3b8") + Rc(110, 136, 16, 16, "#e2e8f0", 2) + C(118, 144, 4.5, "#c69214") + C(118, 144, 2, "#7a5a08") + Rc(73, 138, 20, 6, "#1f2937", 1) + S("M76 141 L90 141", "#fff", 1, 'opacity=".6"'); }
      case 4: { let pat = ""; for (let y = 122; y < 196; y += 16) for (let x = 68; x < 130; x += 16) pat += P(`M${x + 8} ${y} L${x + 14} ${y + 8} L${x + 8} ${y + 16} L${x + 2} ${y + 8}Z`, "none", `stroke="${lt}" stroke-width="1.5"`) + C(x + 8, y + 8, 2, d); return G(0.34, lt) + pat + both("M53 128 L60 134 L53 140 M56 120 L63 126", "none", `stroke="${lt}" stroke-width="1.5"`) + vneck + collar(d) + btn(100, 134, 6, 11, lt); }
      case 5: return G(0.92, d) + P("M80 106 Q100 132 120 106 Q114 118 100 121 Q86 118 80 106Z", d) + S("M93 116 L92 140 M107 116 L108 140", w, 1.8) + C(92, 141, 1.8, w) + C(108, 141, 1.8, w) + P("M77 166 L123 166 L128 192 L72 192Z", d, 'opacity=".5"') + P("M64 193 L136 193 L136 200 Q100 205 64 200Z", d);
      case 6: return G(0.92, d) + P("M90 107 L110 107 L109 201 L91 201Z", w) + crew + S("M91 109 L91 201 M109 109 L109 201", d, 2.6) + P("M84 103 L94 109 L88 131 L77 116Z", d, OUT(d)) + P("M116 103 L106 109 L112 131 L123 116Z", d, OUT(d)) + Rc(70, 160, 15, 3, d) + Rc(115, 160, 15, 3, d);
      case 7: return G(0.92, d) + crew + S("M88 106.5 Q100 121 112 106.5", d, 4) + P("M64 191 L136 191 L136 200 Q100 205 64 200Z", d) + [72, 82, 92, 100, 108, 118, 128].map((x) => S(`M${x} 193 L${x} 200`, c, 1.4)).join("") + P("M86 148 L100 138 L114 148 L100 158Z", lt, 'opacity=".7"');
      case 8: return G(0.32, d) + P("M90 107 L100 134 L110 107Z", skin) + collar(d) + btn(100, 122, 2, 6, w) + Rc(78, 130, 8, 6, w, 1);
      case 9: return G(0.3, w) + P("M65 128 L71 128 L71 201 L64.3 200Z", w, 'opacity=".85"') + P("M135 128 L129 128 L129 201 L135.7 200Z", w, 'opacity=".85"') + vneck + S("M88 106.5 L100 126 L112 106.5", w, 3) + `<text x="100" y="170" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="${light(c) ? "#1e293b" : "#fff"}">10</text>`;
      case 10: return G(0.92, w) + P("M86 107 L100 150 L114 107Z", w) + P("M97 114 L103 114 L105 144 L100 152 L95 144Z", "#d22f3a") + P("M84 103 L100 152 L88 150 L73 117Z", d, OUT(d)) + P("M116 103 L100 152 L112 150 L127 117Z", d, OUT(d)) + btn(100, 164, 2, 12, d) + Rc(112, 134, 14, 3, w);
      case 11: { const em = shade(c, light(c) ? -0.3 : 0.45); return G(0.92, em) + Rc(88, 103, 24, 8, c, 3, `stroke="${em}" stroke-width="1.5"`) + P("M93 111 L107 111 L107 158 L93 158Z", "none", `stroke="${em}" stroke-width="1.8"`) + S("M100 113 L100 156", em, 1.2, 'stroke-dasharray="2 3"') + btn(100, 118, 4, 10, em) + S("M93 134 Q86 138 93 142 M107 134 Q114 138 107 142", em, 1.4); }
      case 12: return G(0.95, lt) + P("M86 106.5 L100 146 L114 106.5Z", skin) + S("M86 106.5 L100 146 L114 106.5", lt, 4, 'stroke-dasharray="1 3"') + P("M94 146 L100 140 L106 146 L100 152Z", "#f5c542") + S("M90 160 Q100 165 110 160 M90 178 Q100 183 110 178", lt, 2) + P("M64 186 L136 186 L137 200 Q100 205 63 200Z", d);
      case 13: { const k = "#a07b45", kd = "#7a5a30"; return G(0.32, kd, k) + vneck + collar(kd) + P("M86 109 L100 138 L114 109 L110 107 L100 128 L90 107Z", "#c8222b") + C(100, 139, 4, "#f2c94c") + Rc(70, 136, 15, 15, kd, 2) + Rc(115, 136, 15, 15, kd, 2) + C(124, 126, 3, "#e23b3b") + btn(100, 152, 4, 11, kd); }
    }
    if (i >= 14) {
      const tee = crew + S("M88 106.5 Q100 120 112 106.5", d, 2.5);
      switch (i) {
        case 14: { let pl = ""; for (let x = 68; x < 134; x += 12) pl += Rc(x, 110, 4, 92, d, 0, 'opacity=".35"'); for (let y = 116; y < 200; y += 12) pl += Rc(64, y, 72, 3, lt, 0, 'opacity=".55"'); return G(0.9, d) + pl + both("M50 140 L66 140 M49 160 L65 160", "none", `stroke="${d}" stroke-width="3" opacity=".35"`) + vneck + collar(c) + btn(100, 134, 6, 11, w); }
        case 15: return garment(c, 0.5) + P("M64 119 Q58 140 60 160 L66 160 Z", d, 'opacity=".25"') + P("M136 119 Q142 140 140 160 L134 160 Z", d, 'opacity=".25"') + tee + Rc(80, 140, 40, 14, lt, 4, 'opacity=".35"');
        case 16: return garment(c, 0.92, "#f8fafc") + both(SLEEVE_L, "#f8fafc", OUT("#f8fafc")) + S(`M47.5 184 Q56 188 64.5 186 M135.5 186 Q144 188 152.5 184`, d, 4) + crew + S("M86 106.5 Q100 122 114 106.5", d, 5) + P("M64 193 L136 193 L136 200 Q100 205 64 200Z", d) + `<text x="82" y="152" font-family="Georgia,serif" font-weight="900" font-size="22" fill="#f8fafc" stroke="${d}" stroke-width="1">I</text>`;
        case 17: return garment("#f8fafc", 0.3) + G(0.92, d) + P("M92 106.5 L100 160 L108 106.5Z", "#f8fafc") + crew + S("M92 106.5 L100 160 L108 106.5", d, 2.5) + btn(103, 166, 3, 10, lt) + Rc(70, 172, 16, 12, d, 2, 'opacity=".4"');
        case 18: { const k = "#262630"; return garment(k, 0.92, "#18181b") + P("M88 107 L112 107 L110 201 L90 201Z", c) + crew + P("M84 103 L98 112 L90 140 L74 118Z", "#3f3f46", OUT(k)) + P("M116 103 L102 112 L110 140 L126 118Z", "#3f3f46", OUT(k)) + S("M104 116 L96 196", "#a1a1aa", 1.6, 'stroke-dasharray="2 2"') + Rc(70, 150, 14, 3, "#a1a1aa", 1); }
        case 19: return P("M76 110 Q84 108 90 106.5 Q100 122 110 106.5 Q116 108 124 110 L134 200 Q100 205 66 200Z", c, OUT(c)) + S("M90 106.5 Q100 122 110 106.5", d, 2) + S("M80 108 L78 120 M120 108 L122 120", d, 3);
        case 20: { const cs = ["#ec4899", "#8b5cf6", "#22d3ee", "#facc15"]; return G(0.3) + [[82, 140, 22], [118, 170, 24], [96, 186, 16], [120, 128, 14]].map(([x, y, r], k) => C(x, y, r, cs[k], 'opacity=".55"') + C(x, y, r * 0.5, cs[(k + 1) % 4], 'opacity=".55"')).join("") + tee; }
        case 21: return G(0.3, "#f8fafc") + P("M64.5 128 L70 128 L70 201 L64.3 200Z", "#f8fafc") + P("M135.5 128 L130 128 L130 201 L135.7 200Z", "#f8fafc") + tee + C(118, 132, 6, "#f8fafc") + star(118, 132, 4, d);
        case 22: return top(10, c, skin) + C(122, 136, 6, "#fbbf24", 'stroke="#b45309" stroke-width="1.2"') + star(122, 136, 3.2, "#fff7cc");
        case 23: return P("M66 119 Q69 109 88 106.5 L112 106.5 Q131 109 134 119 L144 254 Q100 262 56 254Z", c, OUT(c)) + both(SLEEVE_L, c, OUT(c)) + P("M88 106.5 Q100 120 112 106.5Z", skin) + S("M100 118 L100 170", d, 1.4) + btn(100, 124, 4, 9, lt) + S("M58 246 Q100 254 142 246", lt, 3);
        case 24: { const j = "#4f6d93", jd = "#3b5478"; return garment(j, 0.92, jd) + crew + P("M84 103 L98 110 L92 128 L76 116Z", jd, OUT(j)) + P("M116 103 L102 110 L108 128 L124 116Z", jd, OUT(j)) + S("M100 116 L100 200", jd, 1.4) + Rc(72, 136, 16, 14, "none", 2, `stroke="${jd}" stroke-width="1.4"`) + Rc(112, 136, 16, 14, "none", 2, `stroke="${jd}" stroke-width="1.4"`) + S("M68 120 L132 120", "#f59e0b", 1, 'stroke-dasharray="2 2" opacity=".7"'); }
        case 25: { let k = ""; for (let x = 72; x <= 128; x += 14) for (let y = 122; y < 196; y += 10) k += S(`M${x - 4} ${y} Q${x} ${y + 6} ${x + 4} ${y}`, d, 1.4, 'opacity=".55"'); return G(0.92, d) + k + crew + S("M88 106.5 Q100 121 112 106.5", d, 5) + P("M64 191 L136 191 L136 200 Q100 205 64 200Z", d); }
        case 26: { const k = "#1f1f27"; return garment(k, 0.3) + crew + S("M88 106.5 Q100 120 112 106.5", "#3f3f46", 2.5) + P("M104 128 L88 156 L100 156 L94 182 L114 148 L102 148 L110 128Z", c); }
        case 27: return G(0.92, d) + Rc(86, 92, 28, 18, c, 6, OUT(c)) + S("M88 98 L112 98 M88 104 L112 104", d, 1.2, 'opacity=".5"');
        case 28: return G(0.92, d) + P("M64 150 L136 150 L136 200 Q100 205 64 200Z", lt) + P("M80 106 Q100 132 120 106 Q114 118 100 121 Q86 118 80 106Z", d) + S("M93 116 L92 140 M107 116 L108 140", w, 1.8) + both(`M49 150 L65 151 L64.6 186 L47.5 184Z`, lt);
        case 29: { const fl = (x, y) => [0, 72, 144, 216, 288].map((a) => C(x + 4 * Math.cos((a * Math.PI) / 180), y + 4 * Math.sin((a * Math.PI) / 180), 3, "#fde68a")).join("") + C(x, y, 2, "#f97316"); return G(0.3, d) + [[78, 132], [116, 146], [90, 176], [124, 186], [72, 192]].map(([x, y]) => fl(x, y)).join("") + vneck + collar(lt); }
        case 30: return garment("#f8fafc", 0.3) + crew + P("M66 119 Q69 109 86 107 L96 150 L96 201 L64 200Z", c, OUT(c)) + P("M134 119 Q131 109 114 107 L104 150 L104 201 L136 200Z", c, OUT(c)) + btn(92, 160, 3, 12, d) + Rc(70, 170, 14, 3, d);
        case 31: return top(3, c, skin).replace(/#c69214/g, "#2563eb");
      }
    }
    return G(0.3) + crew;
  }

  function legs(i, c, skin) {
    const d = shade(c, -0.22), lt = shade(c, 0.3), o = OUT(c);
    const skinLegs = Rc(74, 196, 20, 68, skin, 6, OUT(skin)) + Rc(106, 196, 20, 68, skin, 6, OUT(skin));
    const pants = (y2) => P(`M66 194 L134 194 L${y2 > 240 ? 132 : 133} ${y2} L102 ${y2} L100 214 L98 ${y2} L${y2 > 240 ? 68 : 67} ${y2} Z`, c, o) + P(`M118 194 L134 194 L${y2 > 240 ? 132 : 133} ${y2} L122 ${y2}Z`, "#000", 'opacity=".07"') + S("M100 200 L100 214", d, 1.4);
    switch (i) {
      case 1: return pants(262) + S("M84 210 L84 260 M116 210 L116 260", lt, 1, 'stroke-dasharray="3 2"') + S("M71 200 Q78 210 88 203 M129 200 Q122 210 112 203", lt, 1.3) + Rc(66, 194, 68, 6, d, 2);
      case 2: return skinLegs + pants(230) + S("M68 227 L98 227 M102 227 L132 227", d, 3);
      case 3: return skinLegs + P("M67 194 L133 194 L141 238 L59 238Z", c, o) + S("M78 200 L72 236 M90 200 L88 236 M110 200 L112 236 M122 200 L128 236", d, 1.4);
      case 4: return skinLegs + P("M67 194 L133 194 L142 264 L58 264Z", c, o) + S("M84 200 L78 262 M116 200 L122 262", d, 1.2) + Rc(58, 258, 84, 6, d, 2);
      case 5: { let ch = ""; for (let x = 64; x < 138; x += 12) ch += Rc(x, 196, 5, 66, d, 0, 'opacity=".5"'); for (let y = 202; y < 262; y += 12) ch += Rc(62, y, 76, 4, lt, 0, 'opacity=".45"'); return P("M67 194 L133 194 L138 264 L62 264Z", c, o) + ch + Rc(65, 192, 70, 8, d, 2) + P("M100 196 L112 196 L106 230Z", d, 'opacity=".5"'); }
      case 6: return pants(262) + Rc(68, 200, 3.5, 60, "#f8fafc") + Rc(128.5, 200, 3.5, 60, "#f8fafc") + S("M68 256 L98 256 M102 256 L132 256", d, 5);
      case 7: return pants(262) + Rc(64, 220, 11, 17, d, 2) + Rc(125, 220, 11, 17, d, 2) + S("M65 224 L74 224 M126 224 L135 224", lt, 1.2);
    }
    switch (i) {
      case 8: return P("M66 194 L134 194 L144 262 L104 262 L100 216 L96 262 L56 262Z", c, o) + S("M78 200 L66 260 M122 200 L134 260", d, 1.2) + Rc(66, 194, 68, 6, d, 2);
      case 9: { let pl = ""; for (let x = 66; x <= 134; x += 6) pl += S(`M${100 + (x - 100) * 0.8} 198 L${100 + (x - 100) * 1.22} 250`, d, 1, 'opacity=".55"'); return skinLegs + P("M67 194 L133 194 L146 252 L54 252Z", c, o) + pl + Rc(66, 192, 68, 7, d, 2); }
      case 10: return pants(256) + Rc(66, 252, 32, 9, d, 3) + Rc(102, 252, 32, 9, d, 3) + S("M96 198 L94 212 M104 198 L106 212", "#f8fafc", 1.4) + Rc(66, 194, 68, 6, d, 2);
      case 11: return pants(262) + E(84, 230, 7, 4, skin) + E(118, 214, 6, 3, skin) + E(84, 246, 5, 2.5, skin) + S("M77 228 L91 228 M78 232 L90 232 M112 212 L124 212", "#f8fafc", 1, 'opacity=".8"') + Rc(66, 194, 68, 6, d, 2);
      case 12: return P("M66 194 L134 194 L132 236 L140 264 L104 264 L100 214 L96 264 L60 264 L68 236Z", c, o) + Rc(66, 194, 68, 6, d, 2) + S("M100 200 L100 214", d, 1.4);
      case 13: return skinLegs + P("M68 194 L132 194 L136 234 L64 234Z", c, o) + S("M100 196 L100 234 M70 204 Q78 210 86 204 M130 204 Q122 210 114 204", lt, 1.2, 'stroke-dasharray="2 2"') + S("M64 232 L136 232", lt, 2, 'stroke-dasharray="1 2"');
      case 14: { let ch = ""; for (let x = 68; x < 134; x += 10) ch += Rc(x, 196, 3, 66, d, 0, 'opacity=".4"'); for (let y = 200; y < 262; y += 10) ch += Rc(64, y, 72, 2.5, lt, 0, 'opacity=".5"'); return pants(262) + ch + Rc(66, 194, 68, 6, d, 2); }
      case 15: return pants(258) + Rc(66, 254, 32, 8, d, 3) + Rc(102, 254, 32, 8, d, 3) + S("M70 210 Q84 220 96 208 M130 210 Q116 220 104 208", lt, 1.4) + Rc(64, 226, 10, 14, d, 2) + Rc(126, 226, 10, 14, d, 2);
    }
    return pants(262) + Rc(66, 194, 68, 6, d, 2) + C(100, 197, 2, "#d4d4d8");
  }
  function shoes(i, skin) {
    const pair = (f) => f(70, 1) + f(102, -1);
    switch (i) {
      case 1: return pair((x) => P(`M${x} 266 Q${x} 258 ${x + 12} 258 L${x + 22} 258 Q${x + 30} 260 ${x + 30} 268 L${x + 30} 272 L${x} 272Z`, "#1c1917") + S(`M${x + 6} 262 L${x + 16} 262`, "#57534e", 1.5));
      case 2: return pair((x) => E(x + 15, 268, 14, 5, skin) + Rc(x, 270, 30, 4, "#8b5a2b", 2) + S(`M${x + 8} 266 L${x + 22} 266`, "#e23b3b", 3));
      case 3: return pair((x) => Rc(x + 1, 244, 27, 24, "#7c4a26", 5) + Rc(x, 266, 31, 7, "#3f2617", 3) + S(`M${x + 6} 250 L${x + 22} 250`, "#a8703f", 2));
      case 4: return pair((x, s) => Rc(x, 256, 30, 14, s > 0 ? "#ec4f98" : "#2f6fe0", 6) + Rc(x, 268, 30, 5, "#fff", 2) + S(`M${x + 8} 260 L${x + 20} 260 M${x + 8} 264 L${x + 20} 264`, "#fff", 1.5) + C(x + 25, 262, 2.5, "#facc15"));
      case 5: return pair((x) => Rc(x, 258, 30, 12, "#f8fafc", 6, 'stroke="#cbd5e1" stroke-width="1"') + Rc(x, 268, 30, 5, "#ef4444", 2) + P(`M${x + 6} 266 L${x + 18} 258 L${x + 22} 260 L${x + 12} 268Z`, "#2f6fe0"));
      case 6: return pair((x) => Rc(x + 2, 246, 25, 24, "#1e293b", 5) + Rc(x, 266, 31, 7, "#f8fafc", 3) + E(x + 26, 266, 6, 4, "#f8fafc") + S(`M${x + 8} 252 L${x + 20} 252 M${x + 8} 258 L${x + 20} 258`, "#f8fafc", 1.5) + C(x + 6, 260, 2.5, "#f8fafc"));
      case 7: return pair((x) => P(`M${x} 270 Q${x} 256 ${x + 15} 256 Q${x + 31} 256 ${x + 31} 270Z`, "#22c55e", 'stroke="#15803d" stroke-width="1"') + C(x + 10, 262, 1.6, "#15803d") + C(x + 16, 261, 1.6, "#15803d") + C(x + 22, 262, 1.6, "#15803d") + Rc(x, 268, 31, 5, "#16a34a", 2));
      case 8: return pair((x, s) => P(`M${x + 2} 262 Q${x + 14} 256 ${x + 28} 264 L${x + 28} 270 L${x + 2} 270Z`, "#be123c") + Rc(s > 0 ? x + 2 : x + 24, 268, 4, 6, "#881337", 1));
      case 9: { let ck = (x) => [...Array(6)].map((_, k) => Rc(x + 3 + (k % 3) * 8, 259 + Math.floor(k / 3) * 5, 4, 4, "#111827")).join(""); return pair((x) => Rc(x, 258, 30, 12, "#f8fafc", 6, 'stroke="#111827" stroke-width="1"') + ck(x) + Rc(x, 268, 30, 5, "#f8fafc", 2, 'stroke="#d4d4d8" stroke-width="1"')); }
      case 10: return pair((x) => Rc(x + 1, 240, 27, 28, "#f8fafc", 6, 'stroke="#cbd5e1" stroke-width="1"') + Rc(x, 266, 31, 7, "#e2e8f0", 3) + S(`M${x + 6} 246 L${x + 22} 246`, "#cbd5e1", 2));
      case 11: return pair((x) => Rc(x - 1, 254, 32, 14, "#f8fafc", 7, 'stroke="#cbd5e1" stroke-width="1"') + Rc(x - 2, 266, 34, 8, "#a78bfa", 3) + S(`M${x + 6} 260 L${x + 22} 260`, "#8b5cf6", 2));
      case 12: return pair((x) => Rc(x, 258, 30, 12, "#111827", 6) + Rc(x, 268, 30, 5, "#111827", 2) + [4, 12, 20, 26].map((d) => Rc(x + d, 272, 3, 3, "#f8fafc", 0.5)).join("") + P(`M${x + 6} 266 L${x + 22} 258 L${x + 25} 261 L${x + 10} 268Z`, "#facc15"));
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
      case 13: return ["", P("M64 60 Q62 16 100 14 Q138 16 136 60Z", c) + Rc(62, 50, 76, 12, d, 5) + [70, 78, 86, 94, 102, 110, 118, 126].map((x) => S(`M${x} 52 L${x} 60`, lt, 1.2, 'opacity=".6"')).join("") + Rc(112, 52, 14, 8, "#f8fafc", 2), 1];
      case 14: return ["", P("M65 52 Q100 26 135 52 L135 60 Q100 44 65 60Z", c) + P("M132 52 L148 44 L146 56 L152 66 L136 58Z", c) + [80, 92, 104, 116].map((x) => C(x, 46, 1.6, lt)).join(""), 0];
      case 15: return ["", E(100, 50, 56, 9, d) + P("M72 50 Q70 14 100 16 Q130 14 128 50Z", c) + P("M86 18 Q100 30 114 18", "none", `stroke="${d}" stroke-width="3"`) + Rc(72, 42, 56, 6, "#7c2d12"), 1];
      case 16: return ["", S("M66 54 Q100 20 134 54", c, 5) + P("M70 40 L66 18 L86 30Z", c) + P("M130 40 L134 18 L114 30Z", c) + P("M72 36 L70 24 L82 31Z", "#fbcfe8") + P("M128 36 L130 24 L118 31Z", "#fbcfe8"), 0];
      case 17: return [P("M54 150 Q46 16 100 16 Q154 16 146 150 Q100 170 54 150Z", d), P("M58 124 Q50 18 100 18 Q150 18 142 124 Q100 138 58 124Z M71 72 Q71 41 100 41 Q129 41 129 72 Q129 104 100 109 Q71 104 71 72Z", c, 'fill-rule="evenodd"') + P("M62 118 Q100 148 140 112 L156 176 Q120 168 104 186 Q80 164 58 158Z", c) + S("M70 120 Q100 146 136 116 M120 140 Q132 154 150 168", lt, 2, 'opacity=".5"') + C(70, 100, 3, "#fbbf24"), 2];
      case 18: return ["", P("M62 60 Q58 10 100 8 Q142 10 138 60 Q100 50 62 60Z", c) + S("M66 50 Q100 20 134 42 M64 38 Q100 14 132 30 M70 56 Q104 34 136 52", lt, 3, 'opacity=".45"') + C(100, 30, 6, "#e11d48") + C(100, 30, 3, "#fde68a"), 1];
      case 19: return ["", `<g transform="rotate(-12 96 40)">${E(96, 40, 38, 15, c) + C(96, 25, 3.5, d)}</g>`, 0];
      case 20: return ["", P("M112 34 L96 22 L96 46Z", c) + P("M112 34 L128 22 L128 46Z", c) + C(112, 34, 5, d) + S("M99 28 L106 32 M125 28 L118 32", lt, 1.4, 'opacity=".6"'), 0];
      case 21: return ["", P("M62 58 Q60 16 100 14 Q140 16 138 58 Q100 50 62 58Z", c) + [80, 92, 104, 116].map((x) => Rc(x, 22, 6, 22, "#1f2937", 3, 'opacity=".6"')).join("") + Rc(60, 52, 80, 7, d, 3) + S("M70 58 Q66 80 72 94 M130 58 Q134 80 128 94", "#1f2937", 2), 1];
      case 22: return ["", S("M66 64 Q100 10 134 64", "#475569", 4) + C(64, 76, 12, c) + C(136, 76, 12, c) + C(64, 76, 8, lt) + C(136, 76, 8, lt), 0];
      case 23: return ["", P("M118 40 L134 34 L136 40 L120 46Z", c) + C(120, 42, 3, "#fde68a") + P("M80 40 L64 34 L62 40 L78 46Z", lt), 0];
      case 24: return ["", P("M76 40 Q68 22 74 12 Q80 26 88 32Z", "#dc2626") + P("M124 40 Q132 22 126 12 Q120 26 112 32Z", "#dc2626"), 0];
      case 25: return ["", E(100, 12, 30, 7, "none", 'stroke="#facc15" stroke-width="4"') + E(100, 12, 30, 7, "none", 'stroke="#fef9c3" stroke-width="1.5"'), 0];
      case 26: return ["", P("M84 40 L100 2 L116 40Z", c) + S("M88 30 L112 30 M92 20 L108 20", lt, 3) + C(100, 3, 5, "#facc15") + S("M84 40 Q100 46 116 40", d, 2), 0];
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
      case 6: return E(87, y, 9, 7, "#fff", 'fill-opacity=".12" stroke="#b45309" stroke-width="1.3"') + E(113, y, 9, 7, "#fff", 'fill-opacity=".12" stroke="#b45309" stroke-width="1.3"') + S("M96 72 Q100 70 104 72 M78 71 L68 69 M122 71 L132 69", "#b45309", 1.2);
      case 7: return Rc(79, 68, 16, 9, "#f9a8d4", 2, 'opacity=".75" stroke="#831843" stroke-width="1.4"') + Rc(105, 68, 16, 9, "#f9a8d4", 2, 'opacity=".75" stroke="#831843" stroke-width="1.4"') + S("M95 72 L105 72 M79 71 L68 69 M121 71 L132 69", "#831843", 1.4);
      case 8: return P("M76 68 L98 68 L96 78 Q86 82 78 77 L72 64Z", "#111827", 'fill-opacity=".85"') + P("M124 68 L102 68 L104 78 Q114 82 122 77 L128 64Z", "#111827", 'fill-opacity=".85"') + S("M98 70 L102 70", "#111827", 2);
      case 9: return C(113, y, 9, "#fff", 'fill-opacity=".2" stroke="#b45309" stroke-width="2"') + S("M121 76 Q130 100 124 120", "#b45309", 1, 'stroke-dasharray="2 2"');
      case 10: return P("M64 66 Q100 58 136 66 L134 80 Q100 74 66 80Z", "#22d3ee", 'opacity=".75" stroke="#0e7490" stroke-width="2"') + S("M70 70 Q100 64 130 70", "#fff", 1.5, 'opacity=".7"');
      case 11: return [87, 113].map((x) => P(`M${x} ${y + 8} L${x - 10} ${y - 1} Q${x - 10} ${y - 9} ${x - 4} ${y - 8} Q${x} ${y - 7} ${x} ${y - 3} Q${x} ${y - 7} ${x + 4} ${y - 8} Q${x + 10} ${y - 9} ${x + 10} ${y - 1}Z`, "#f472b6", 'fill-opacity=".55" stroke="#be185d" stroke-width="1.6"')).join("") + S("M97 70 L103 70", "#be185d", 2);
      case 12: return Rc(76, 65, 21, 15, "#fff", 5, 'fill-opacity=".1" stroke="#cbd5e1" stroke-width="2.4"') + Rc(103, 65, 21, 15, "#fff", 5, 'fill-opacity=".1" stroke="#cbd5e1" stroke-width="2.4"') + S("M97 71 L103 71", "#cbd5e1", 2);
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
      case 10: return [...Array(9)].map((_, k) => { const t = k / 8, x = 86 + 28 * t, yy = 112 + 22 * Math.sin(Math.PI * t); return E(x, yy, 2.6, 1.8, "#d4d4d8", 'stroke="#71717a" stroke-width=".7"'); }).join("");
      case 11: return hidden ? "" : Rc(63, 78, 5, 9, "#f8fafc", 2, 'stroke="#cbd5e1" stroke-width=".8"') + Rc(132, 78, 5, 9, "#f8fafc", 2, 'stroke="#cbd5e1" stroke-width=".8"');
      case 12: return Rc(50, 178, 15, 8, "#1f2937", 2) + C(57.5, 182, 3.4, "#e2e8f0", 'stroke="#1f2937" stroke-width="1"');
      case 13: return S("M82 108 L130 196", "#7c4a26", 4) + Rc(118, 186, 26, 20, "#a16207", 4, 'stroke="#713f12" stroke-width="1"') + Rc(118, 186, 26, 7, "#854d0e", 3);
      case 14: return hidden ? "" : [0, 72, 144, 216, 288].map((a) => C(134 + 5 * Math.cos((a * Math.PI) / 180), 60 + 5 * Math.sin((a * Math.PI) / 180), 4, "#f472b6")).join("") + C(134, 60, 3, "#fde047");
      case 15: return S("M84 110 L94 150 M116 110 L106 150", "#1f2937", 2) + Rc(86, 146, 28, 20, "#1f2937", 4) + C(100, 156, 6, "#64748b", 'stroke="#e2e8f0" stroke-width="1.5"') + Rc(104, 148, 6, 3, "#e2e8f0", 1);
      case 16: return Rc(108, 132, 22, 13, "#f8fafc", 2, 'stroke="#2563eb" stroke-width="1.2"') + Rc(108, 132, 22, 4, "#2563eb", 1) + S("M112 140 L126 140", "#94a3b8", 1);
      case 17: return [52, 56, 60, 140, 144, 148].map((x, k) => C(x, 184, 2.2, ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#ec4899"][k])).join("");
      case 18: return S("M143 190 Q160 150 166 100", "#94a3b8", 1) + E(170, 80, 18, 22, c, `stroke="${d}" stroke-width="1"`) + E(164, 72, 4, 6, "#fff", 'opacity=".5"') + P("M166 101 L174 101 L170 106Z", d);
      case 19: return E(52, 130, 24, 34, "#a5f3fc", 'opacity=".55" stroke="#0891b2" stroke-width="1.5"') + E(148, 130, 24, 34, "#a5f3fc", 'opacity=".55" stroke="#0891b2" stroke-width="1.5"') + E(54, 170, 14, 18, "#f0abfc", 'opacity=".5"') + E(146, 170, 14, 18, "#f0abfc", 'opacity=".5"');
      case 20: return E(138, 112, 14, 10, "#f59e0b") + C(144, 102, 8, "#f59e0b") + P("M138 96 L140 88 L144 96Z M146 96 L150 88 L151 97Z", "#f59e0b") + C(142, 102, 1.3, INK) + C(147, 102, 1.3, INK) + S("M126 114 Q118 110 120 100", "#f59e0b", 3);
      case 21: return Rc(132, 168, 22, 28, c, 2, `stroke="${d}" stroke-width="1"`) + Rc(134, 170, 4, 24, d) + S("M140 176 L150 176 M140 182 L150 182", "#fff", 1.2, 'opacity=".8"');
      case 22: return S("M58 186 L66 150", "#1f2937", 3) + C(68, 144, 8, "#475569") + C(68, 144, 6, "#94a3b8", 'opacity=".6"');
      case 9: return S("M86 110 L100 140 L114 110", "#2563eb", 4) + S("M86 110 L100 140 L114 110", "#ef4444", 1.5) + C(100, 146, 9, "#fbbf24", 'stroke="#d97706" stroke-width="2"') + star(100, 146, 5, "#fff7cc");
    }
    return "";
  }

  /* ---------- kualitas HD: gradasi lembut bersama (satu <defs> global, selalu ter-render) ---------- */
  const GD = new Set();
  let defsEl = null;
  function grad(kind, c) {
    if (!c || c[0] !== "#") return null;
    const id = "avg-" + kind + "-" + c.slice(1).toLowerCase();
    if (!GD.has(id) && typeof document !== "undefined" && document.body) {
      if (!defsEl) { const w = document.createElementNS("http://www.w3.org/2000/svg", "svg"); w.setAttribute("aria-hidden", "true"); w.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none"); w.innerHTML = "<defs></defs>"; document.body.appendChild(w); defsEl = w.firstChild; }
      let g;
      if (kind === "s") g = `<radialGradient id="${id}" cx=".4" cy=".32" r=".8"><stop offset="0" stop-color="${shade(c, 0.16)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -0.13)}"/></radialGradient>`;
      else if (kind === "h") g = `<linearGradient id="${id}" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="${shade(c, 0.22)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -0.28)}"/></linearGradient>`;
      else if (kind === "b") g = `<radialGradient id="${id}" cx=".5" cy=".36" r=".75"><stop offset="0" stop-color="${shade(c, 0.35)}"/><stop offset="1" stop-color="${shade(c, -0.12)}"/></radialGradient>`;
      else g = `<linearGradient id="${id}" x1="0" y1="0" x2=".55" y2="1"><stop offset="0" stop-color="${shade(c, 0.14)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -0.18)}"/></linearGradient>`;
      defsEl.insertAdjacentHTML("beforeend", g);
      GD.add(id);
    }
    return GD.has(id) ? `url(#${id})` : null;
  }
  const refill = (str, col, kind) => { const u = grad(kind, col); return u ? str.split(`fill="${col}"`).join(`fill="${u}"`) : str; };

  const memo = new Map();
  /* mode: "full" (badan penuh) | "head" (potret kepala) */
  function svg(cfg, mode) {
    const a = norm(cfg) || DEF, key = mode + JSON.stringify(a);
    if (memo.has(key)) return memo.get(key);
    if (memo.size > 400) memo.clear();
    const out = draw(a, mode); memo.set(key, out); return out;
  }
  function draw(a, mode) {
    const skin = colOf(SKIN, a.s), hcol = colOf(HAIRC, a.rc), tcol = colOf(CLOTH, a.tc), pcol = colOf(PANTS, a.pc), hwc = colOf(CLOTH, a.hc);
    const [hb, hf] = hair(a.r, hcol), [wb, wf, hide] = headwear(a.h, hwc);
    const T = { b: top(a.t, tcol, skin), back: a.t === 5 ? P("M68 126 Q58 96 80 96 L120 96 Q142 96 132 126Z", shade(tcol, -0.22)) : "" }, sd = shade(skin, -0.12), full = mode !== "head";
    const bg = bgFill(a.bg);
    const hairBack = hide === 2 ? "" : hide === 1 ? ([9, 10, 11, 12, 15, 16, 17, 24, 27, 28, 29, 30, 31, 33].includes(a.r) ? hb : "") : hb;
    const hairFront = hide ? (hide === 1 && [2, 3, 9, 10, 15, 11, 12, 17, 18, 22, 27, 28, 29, 30, 31, 33].includes(a.r) ? P("M66 74 Q66 58 74 54 L74 74Z", hcol) + P("M134 74 Q134 58 126 54 L126 74Z", hcol) : "") : hf;
    let o = full ? bg.svg + E(100, 273, 46, 5, "#000", 'opacity=".13"') : "";
    const hg = (x) => (x ? `<g stroke="${shade(hcol, -0.4)}" stroke-width="1" stroke-linejoin="round">${x}</g>` : "");
    const wg = (x) => (x ? `<g stroke="${shade(hwc, -0.35)}" stroke-width="1" stroke-linejoin="round">${x}</g>` : "");
    o += (T.back || "") + wg(wb) + hg(hairBack);
    if (full) o += legs(a.p, pcol, skin) + shoes(a.k, skin);
    o += arms(skin);
    o += Rc(91, 94, 18, 18, sd, 6);
    o += T.b;
    if (hide !== 2) o += C(68, 75, 7, skin, OUT(skin)) + C(132, 75, 7, skin, OUT(skin)) + C(68, 75, 3.5, sd) + C(132, 75, 3.5, sd);
    o += E(100, 70, 32, 37, skin, OUT(skin)) + E(100, 104, 14, 3, sd, 'opacity=".35"');
    o += E(90, 52, 13, 8, "#fff", 'opacity=".13"') + E(79, 87, 7, 4, "#ff7a7a", 'opacity=".16"') + E(121, 87, 7, 4, "#ff7a7a", 'opacity=".16"');
    o += face(a.f, hcol) + brows(a.b, a.r === 0 ? shade(skin, -0.5) : hcol) + eyes(a.e) + P("M98 80 Q100 84 102 80", "none", `stroke="${sd}" stroke-width="2" stroke-linecap="round"`) + mouth(a.m);
    o += hg(hairFront);
    if (hide === 2) o += wg(wf);
    o += accessory(a.a, hwc, hide === 2) + glasses(a.g);
    if (hide !== 2) o += wg(wf);
    const vb = full ? "0 0 200 290" : "36 0 128 128";
    const bgPart = full ? bg.svg : "";
    let body = o.slice(bgPart.length);
    body = refill(body, skin, "s"); body = refill(body, hcol, "h");
    [tcol, pcol, hwc].forEach((c) => (body = refill(body, c, "c")));
    return `<svg class="avsvg" xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="avatar" shape-rendering="geometricPrecision">${bgPart}${body}</svg>`;
  }
  const bgCol = (cfg) => bgFill((norm(cfg) || DEF).bg).col;

  window.AV = { CATS, DEF, norm, rand, svg, bgCol, label: (k, v) => { const c = CATS.find((x) => x.k === k); return c ? (c.c ? (v >= CUSTOM ? "Warna bebas " + colOf(c.c, v) : c.c[v][0]) : c.l[v]) : ""; }, colOf: (k, v) => { const c = CATS.find((x) => x.k === k); return c && c.c ? colOf(c.c, v) : ""; }, CUSTOM };
})();
