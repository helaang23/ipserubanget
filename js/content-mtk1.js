/* =========================================================
   IPSeru! — MATEMATIKA (bagian 1: Kelas X)
   Penulisan ringkas: MTK({ ... }) membangun objek bab.
   Soal kuis ditulis [soal, [BENAR, pengecoh, pengecoh, pengecoh], tingkat, pembahasan];
   jawaban benar selalu pertama lalu diacak secara tetap agar posisinya merata.
   ========================================================= */
(function () {
  "use strict";
  if (!CONTENT.subjects.some((s) => s.id === "matematika"))
    CONTENT.subjects.push({ id: "matematika", name: "Matematika", icon: "➗", color: "#2563eb", desc: "Matematika SMA kelas X–XII (wajib & tingkat lanjut): dari eksponen sampai integral, dengan 24 mini game yang soalnya tidak pernah habis." });
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const mix = (seed, opts) => { let x = hash(seed) || 1; const ord = opts.map((_, i) => i); for (let i = ord.length - 1; i > 0; i--) { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; const j = x % (i + 1); [ord[i], ord[j]] = [ord[j], ord[i]]; } return { o: ord.map((i) => opts[i]), a: ord.indexOf(0) }; };
  window.MTK = function (c) {
    const ch = {
      id: c.id, subject: "matematika", title: c.title, icon: c.icon, tagline: c.tagline, khas: c.khas,
      cards: c.cards.map(([t, b, ex]) => ({ t, b, ex })),
      quiz: c.quiz.map(([q, o, d, e], k) => ({ q, ...mix(c.id + ":q" + k + q.length, o), d, e })),
      pairs: c.pairs, sort: c.sort, terms: c.terms,
      hots: (c.hots || []).map(([q, o, e], k) => ({ q, ...mix(c.id + ":h" + k + q.length, o), d: 4, h: 1, e })),
      challenges: c.challenges
    };
    const i = CONTENT.chapters.findIndex((x) => x.id === c.id);
    if (i >= 0) CONTENT.chapters[i] = ch; else CONTENT.chapters.push(ch);
  };
})();

/* ---------------- 1. Eksponen & Logaritma ---------------- */
MTK({
  id: "mexpo", title: "Eksponen & Logaritma", icon: "🚀", khas: "mroket",
  tagline: "Dari pertumbuhan bakteri sampai skala gempa Richter: bilangan berpangkat dan kebalikannya.",
  cards: [
    ["Bilangan Berpangkat", "aⁿ berarti a dikalikan dengan dirinya sendiri sebanyak n kali; a disebut basis, n disebut eksponen (pangkat). Sifat utama: aᵐ·aⁿ = aᵐ⁺ⁿ, aᵐ : aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, (ab)ⁿ = aⁿbⁿ.", "2³ · 2⁴ = 2⁷ = 128."],
    ["Pangkat Nol, Negatif, dan Pecahan", "a⁰ = 1 (a ≠ 0), a⁻ⁿ = 1/aⁿ, dan a^(m/n) = ⁿ√(aᵐ). Pangkat pecahan menghubungkan eksponen dengan bentuk akar.", "8^(2/3) = (∛8)² = 4; 5⁻² = 1/25."],
    ["Bentuk Akar & Merasionalkan", "√(ab) = √a·√b. Penyebut berbentuk akar dirasionalkan dengan mengalikan sekawannya: 1/(√a − √b) dikali (√a + √b)/(√a + √b).", "6/√3 = 6√3/3 = 2√3."],
    ["Persamaan Eksponen", "Samakan basis, lalu samakan pangkat: jika aᶠ⁽ˣ⁾ = aᵍ⁽ˣ⁾ (a > 0, a ≠ 1) maka f(x) = g(x). Bila basis berbeda, ubah ke basis prima yang sama.", "4ˣ⁺¹ = 8 → 2²ˣ⁺² = 2³ → x = ½."],
    ["Logaritma", "ᵃlog b = c ⇔ aᶜ = b, dengan a > 0, a ≠ 1, b > 0. a = basis, b = numerus. Logaritma menjawab pertanyaan: ‘a dipangkatkan berapa supaya hasilnya b?’", "²log 32 = 5 karena 2⁵ = 32."],
    ["Sifat-Sifat Logaritma", "ᵃlog(bc) = ᵃlog b + ᵃlog c; ᵃlog(b/c) = ᵃlog b − ᵃlog c; ᵃlog bⁿ = n·ᵃlog b; ᵃlog b = ᵖlog b / ᵖlog a; ᵃlog b · ᵇlog c = ᵃlog c; a^(ᵃlog b) = b.", "Skala pH, desibel, dan magnitudo gempa memakai logaritma basis 10."]
  ],
  quiz: [
    ["Bentuk sederhana dari (2³ × 2⁵) : 2⁴ adalah…", ["2⁴", "2¹²", "2⁶", "2²"], 1, "Pangkat dijumlah saat dikali lalu dikurangi saat dibagi: 3 + 5 − 4 = 4."],
    ["Nilai dari 27^(2/3) adalah…", ["9", "18", "3", "6"], 1, "27 = 3³, jadi 27^(2/3) = 3² = 9."],
    ["Nilai dari 5⁻² adalah…", ["1/25", "−25", "−10", "1/10"], 1, "a⁻ⁿ = 1/aⁿ, jadi 5⁻² = 1/25."],
    ["Hasil merasionalkan 6/√3 adalah…", ["2√3", "6√3", "3√2", "√3/2"], 2, "6/√3 × √3/√3 = 6√3/3 = 2√3."],
    ["Nilai ²log 64 − ²log 8 adalah…", ["3", "56", "8", "2"], 2, "²log(64/8) = ²log 8 = 3."],
    ["Penyelesaian dari 9ˣ⁻¹ = 27 adalah…", ["5/2", "2", "4", "3/2"], 2, "3²⁽ˣ⁻¹⁾ = 3³ → 2x − 2 = 3 → x = 5/2."],
    ["Jika ²log 3 = p, maka ²log 12 = …", ["p + 2", "2p", "4p", "p + 4"], 2, "²log 12 = ²log(4·3) = 2 + p."],
    ["Nilai ³log 5 × ⁵log 81 adalah…", ["4", "3", "5", "81/5"], 2, "Sifat berantai: ³log 81 = 4."],
    ["Bakteri membelah menjadi 2 setiap 20 menit. Dari 100 bakteri, setelah 2 jam jumlahnya…", ["6.400", "1.200", "3.200", "12.800"], 3, "2 jam = 6 kali membelah: 100 × 2⁶ = 6.400."],
    ["Syarat numerus agar ²log(x − 3) terdefinisi adalah…", ["x > 3", "x ≥ 3", "x > 0", "x ≠ 3"], 3, "Numerus harus positif: x − 3 > 0 → x > 3."]
  ],
  pairs: [
    ["Basis", "Numerus", "Pada ᵃlog b, a adalah basis (bilangan pokok) dan b adalah numerus (yang dilogaritmakan)."],
    ["aᵐ·aⁿ = aᵐ⁺ⁿ", "(aᵐ)ⁿ = aᵐⁿ", "Mengalikan basis sama = menjumlah pangkat; memangkatkan pangkat = mengalikan pangkat."],
    ["Pangkat negatif", "Pangkat pecahan", "a⁻ⁿ = 1/aⁿ (kebalikan), sedangkan a^(1/n) = ⁿ√a (akar)."],
    ["Pertumbuhan eksponensial", "Peluruhan eksponensial", "Pertumbuhan: rasio > 1 (bakteri, bunga majemuk); peluruhan: rasio antara 0 dan 1 (zat radioaktif)."],
    ["log(ab)", "log a · log b", "log(ab) = log a + log b. Hasil kali logaritma TIDAK sama dengan logaritma hasil kali."]
  ],
  sort: { prompt: "Bentuk ini bernilai…", cats: ["Lebih dari 1", "Tepat 1", "Antara 0 dan 1"], items: [["2⁵", 0], ["7⁰", 1], ["3⁻²", 2], ["16^(1/2)", 0], ["²log 2", 1], ["(1/2)³", 2], ["²log 16", 0], ["10⁻¹", 2], ["⁵log 5", 1], ["8^(2/3)", 0], ["4^(−1/2)", 2], ["(−5)⁰", 1]] },
  terms: [["Basis", "Bilangan pokok yang dipangkatkan atau bilangan pokok logaritma"], ["Eksponen", "Pangkat: banyaknya faktor yang dikalikan"], ["Numerus", "Bilangan yang dicari logaritmanya, harus positif"], ["Logaritma", "Invers dari perpangkatan: ᵃlog b = c ⇔ aᶜ = b"], ["Akar", "Bentuk pangkat pecahan, misalnya √a = a^(1/2)"], ["Rasionalisasi", "Mengubah penyebut bentuk akar menjadi bilangan rasional"], ["Sekawan", "Pasangan bentuk akar a + √b dan a − √b"], ["Peluruhan", "Penurunan nilai dengan rasio tetap antara 0 dan 1"], ["Pertumbuhan", "Kenaikan nilai dengan rasio tetap lebih dari 1"], ["Waktu paruh", "Waktu yang dibutuhkan zat meluruh menjadi setengahnya"], ["Logaritma alami", "Logaritma berbasis e ≈ 2,718, ditulis ln"], ["Antilog", "Kebalikan logaritma: mencari numerus dari nilai logaritma"]],
  hots: [
    ["Zat radioaktif memiliki waktu paruh 6 jam. Agar massanya tinggal 1/32 massa awal, dibutuhkan waktu…", ["30 jam", "32 jam", "36 jam", "192 jam"], "1/32 = (1/2)⁵, jadi butuh 5 waktu paruh = 5 × 6 = 30 jam. Pengecoh 192 = 32 × 6 muncul jika rasio dikira linear."],
    ["Andi menulis: log(a + b) = log a + log b. Untuk a = b = 2, pernyataan Andi…", ["Kebetulan benar untuk a = b = 2, tetapi bukan sifat logaritma yang berlaku umum", "Salah, karena log 4 tidak sama dengan log 2 + log 2", "Selalu benar untuk semua a dan b positif", "Benar hanya jika basis logaritmanya 2"], "Sifat yang benar adalah log(ab) = log a + log b. Untuk a = b = 2 kebetulan a + b = ab = 4, sehingga persamaan Andi benar untuk kasus ini saja, bukan sebagai sifat umum."],
    ["Jika 2ˣ = 3 dan 3ʸ = 16, maka nilai xy adalah…", ["4", "6", "48", "8"], "x = ²log 3 dan y = ³log 16, jadi xy = ²log 3 · ³log 16 = ²log 16 = 4."],
    ["Gempa A bermagnitudo 7 dan gempa B 5 (skala Richter, logaritma basis 10 dari amplitudo). Amplitudo gempa A dibanding B adalah…", ["100 kali", "2 kali", "1,4 kali", "20 kali"], "Selisih magnitudo 2 berarti amplitudo berbeda 10² = 100 kali. Skala logaritmik tidak linear."],
    ["Himpunan penyelesaian ²log(x − 1) + ²log(x + 1) = 3 adalah…", ["{3}", "{−3, 3}", "{−3}", "{2, 3}"], "²log(x² − 1) = 3 → x² − 1 = 8 → x = ±3. Syarat numerus x − 1 > 0 dan x + 1 > 0 menyingkirkan x = −3, jadi hanya {3}."]
  ]
});

/* ---------------- 2. Barisan & Deret ---------------- */
MTK({
  id: "mbaris", title: "Barisan & Deret", icon: "🧱", khas: "mmenara",
  tagline: "Pola di balik tabungan, kursi gedung bioskop, dan pantulan bola.",
  cards: [
    ["Barisan Aritmetika", "Barisan dengan beda tetap b = Uₙ − Uₙ₋₁. Rumus suku ke-n: Uₙ = a + (n − 1)b, dengan a suku pertama.", "3, 7, 11, 15, …: a = 3, b = 4, U₁₀ = 3 + 9·4 = 39."],
    ["Deret Aritmetika", "Jumlah n suku pertama: Sₙ = n/2 (2a + (n − 1)b) = n/2 (a + Uₙ). Gauss kecil menjumlah 1 sampai 100 dengan memasangkan suku awal dan akhir.", "1 + 2 + … + 100 = 100/2 × 101 = 5.050."],
    ["Barisan Geometri", "Barisan dengan rasio tetap r = Uₙ/Uₙ₋₁. Uₙ = a·rⁿ⁻¹.", "2, 6, 18, 54, …: r = 3, U₆ = 2·3⁵ = 486."],
    ["Deret Geometri", "Sₙ = a(rⁿ − 1)/(r − 1) untuk r > 1, atau a(1 − rⁿ)/(1 − r) untuk r < 1.", "1 + 2 + 4 + … + 2⁹ = 2¹⁰ − 1 = 1.023."],
    ["Deret Geometri Tak Hingga", "Jika −1 < r < 1, deret konvergen dengan S∞ = a/(1 − r). Jika |r| ≥ 1, deret divergen (tidak punya jumlah).", "8 + 4 + 2 + … = 8/(1 − ½) = 16."],
    ["Suku Tengah & Sisipan", "Suku tengah barisan aritmetika ganjil: Uₜ = (a + Uₙ)/2. Jika di antara dua bilangan disisipkan k bilangan, beda baru b′ = b/(k + 1).", "Pantulan bola yang tingginya selalu ¾ tinggi sebelumnya membentuk deret geometri."]
  ],
  quiz: [
    ["Suku ke-20 dari barisan 5, 8, 11, 14, … adalah…", ["62", "65", "60", "68"], 1, "U₂₀ = 5 + 19·3 = 62."],
    ["Rasio barisan geometri 81, 27, 9, … adalah…", ["1/3", "3", "−3", "1/9"], 1, "27/81 = 1/3."],
    ["Jumlah 10 suku pertama deret 2 + 4 + 6 + … adalah…", ["110", "100", "120", "90"], 1, "S₁₀ = 10/2 (4 + 18) = 110."],
    ["Barisan aritmetika dengan U₃ = 10 dan U₇ = 22. Beda barisannya…", ["3", "4", "2", "12"], 2, "4b = 22 − 10 = 12 → b = 3."],
    ["Suku ke-7 barisan 3, 6, 12, … adalah…", ["192", "96", "384", "21"], 2, "U₇ = 3·2⁶ = 192."],
    ["Jumlah tak hingga 12 + 6 + 3 + … adalah…", ["24", "21", "36", "Tak terhingga"], 2, "S∞ = 12/(1 − ½) = 24."],
    ["Di antara 4 dan 28 disisipkan 5 bilangan sehingga membentuk barisan aritmetika. Bedanya…", ["4", "6", "5", "24/5"], 2, "Ada 6 lompatan: (28 − 4)/6 = 4."],
    ["Deret geometri tak hingga 1 + x + x² + … bernilai 4. Nilai x = …", ["3/4", "1/4", "4/3", "−3/4"], 3, "1/(1 − x) = 4 → x = 3/4."],
    ["Kursi gedung: baris pertama 20, tiap baris bertambah 2, ada 15 baris. Total kursi…", ["510", "300", "480", "540"], 3, "S₁₅ = 15/2 (40 + 28) = 510."],
    ["Deret 1 + 2 + 4 + 8 + … termasuk…", ["Divergen karena r = 2", "Konvergen ke 2", "Konvergen ke −1", "Deret aritmetika"], 3, "|r| = 2 ≥ 1 sehingga deret tak hingganya divergen."]
  ],
  pairs: [
    ["Beda (b)", "Rasio (r)", "Barisan aritmetika bertambah dengan beda tetap; barisan geometri dikali dengan rasio tetap."],
    ["Barisan", "Deret", "Barisan adalah urutan suku-suku; deret adalah jumlah suku-suku barisan."],
    ["Konvergen", "Divergen", "Deret geometri tak hingga konvergen bila −1 < r < 1 (punya jumlah), divergen bila |r| ≥ 1."],
    ["Uₙ = a + (n − 1)b", "Uₙ = a·rⁿ⁻¹", "Rumus suku ke-n aritmetika (penjumlahan berulang) vs geometri (perkalian berulang)."],
    ["Suku tengah", "Sisipan", "Suku tengah = rata-rata suku awal dan akhir; sisipan menambah suku sehingga bedanya mengecil menjadi b/(k + 1)."]
  ],
  sort: { prompt: "Termasuk barisan apa?", cats: ["Aritmetika", "Geometri", "Bukan keduanya"], items: [["2, 5, 8, 11", 0], ["3, 6, 12, 24", 1], ["1, 4, 9, 16", 2], ["10, 7, 4, 1", 0], ["81, 27, 9, 3", 1], ["1, 1, 2, 3, 5", 2], ["−4, −1, 2, 5", 0], ["5, −10, 20, −40", 1], ["1, 3, 6, 10", 2], ["0,5; 1; 1,5; 2", 0], ["100, 10, 1, 0,1", 1], ["2, 3, 5, 7, 11", 2]] },
  terms: [["Barisan", "Urutan bilangan yang mengikuti pola tertentu"], ["Deret", "Jumlah suku-suku suatu barisan"], ["Suku", "Setiap bilangan dalam barisan, ditulis Uₙ"], ["Beda", "Selisih tetap dua suku berurutan pada barisan aritmetika"], ["Rasio", "Perbandingan tetap dua suku berurutan pada barisan geometri"], ["Aritmetika", "Barisan dengan beda tetap"], ["Geometri", "Barisan dengan rasio tetap"], ["Konvergen", "Deret tak hingga yang jumlahnya mendekati nilai tertentu"], ["Divergen", "Deret tak hingga yang jumlahnya tidak terbatas"], ["Sisipan", "Bilangan yang ditambahkan di antara dua suku"], ["Suku tengah", "Suku di posisi tengah barisan yang banyak sukunya ganjil"], ["Notasi sigma", "Lambang Σ untuk menuliskan jumlah suku secara ringkas"]],
  hots: [
    ["Bola dijatuhkan dari ketinggian 6 m dan memantul ¾ tinggi sebelumnya terus-menerus. Panjang lintasan total bola sampai berhenti adalah…", ["42 m", "24 m", "48 m", "36 m"], "Turun: 6 + 4,5 + … = 6/(1 − ¾) = 24. Naik: 4,5 + … = 18. Total 42 m. Pengecoh 24 lupa lintasan naik, 48 menghitung lintasan turun dua kali."],
    ["Pada barisan aritmetika, U₅ + U₁₁ = 40. Nilai S₁₅ adalah…", ["300", "600", "280", "Tidak dapat ditentukan"], "U₅ + U₁₁ = 2a + 14d = U₁ + U₁₅. S₁₅ = 15/2 × 40 = 300. Data tampak kurang, padahal pasangan suku simetris sudah cukup."],
    ["Tiga bilangan membentuk barisan aritmetika dengan jumlah 15. Jika suku ketiga ditambah 16, ketiganya menjadi barisan geometri. Suku pertama barisan aritmetika itu adalah…", ["1 atau 25", "1 saja", "25 saja", "5"], "Misal 5 − b, 5, 5 + b. Syarat geometri: 5² = (5 − b)(21 + b) → b² + 16b − 80 = 0 → b = 4 atau b = −20. Diperoleh 1, 5, 9 (→ 1, 5, 25) atau 25, 5, −15 (→ 25, 5, 1). Kedua kemungkinan sah; berhenti di satu jawaban adalah jebakan."],
    ["Uang Rp1.000.000 ditabung dan setiap bulan ditambah Rp100.000 (tanpa bunga). Setelah berapa bulan saldo pertama kali melebihi Rp2.500.000?", ["16", "15", "25", "14"], "Saldo bulan ke-n = 1.000.000 + 100.000n > 2.500.000 → n > 15, jadi bulan ke-16. Pengecoh 15 membuat saldo TEPAT Rp2.500.000, belum melebihi."],
    ["Deret geometri tak hingga memiliki jumlah 18 dan suku pertama 6. Jumlah suku-suku bernomor genap (U₂ + U₄ + …) adalah…", ["36/5", "12", "6", "54/5"], "6/(1 − r) = 18 → r = 2/3. Suku genap: ar + ar³ + … = ar/(1 − r²) = 4/(5/9) = 36/5."]
  ]
});

/* ---------------- 3. Sistem Persamaan Linear ---------------- */
MTK({
  id: "mspl", title: "Sistem Persamaan Linear", icon: "🛒", khas: "mbelanja",
  tagline: "SPLDV dan SPLTV: menebak harga dari struk belanja, campuran larutan, dan tiket konser.",
  cards: [
    ["Persamaan Linear", "Persamaan dengan variabel berpangkat satu. Grafik persamaan linear dua variabel ax + by = c berupa garis lurus.", "2x + 3y = 12 melalui (6, 0) dan (0, 4)."],
    ["SPLDV", "Sistem dua persamaan linear dua variabel. Penyelesaiannya adalah titik potong kedua garis. Bisa satu solusi (garis berpotongan), tak hingga (berimpit), atau tidak ada (sejajar).", "x + y = 5 dan x − y = 1 → (3, 2)."],
    ["Metode Eliminasi", "Samakan koefisien salah satu variabel lalu jumlahkan/kurangkan persamaan sehingga variabel itu hilang.", "2x + y = 7 dan x + y = 4 → dikurangkan: x = 3."],
    ["Metode Substitusi", "Nyatakan satu variabel dari salah satu persamaan, lalu substitusikan ke persamaan lain.", "y = 4 − x disubstitusikan ke 2x + y = 7 → x = 3."],
    ["SPLTV", "Tiga persamaan tiga variabel. Strategi: eliminasi satu variabel dari dua pasang persamaan sehingga menjadi SPLDV, lalu selesaikan.", "x + y + z = 6, x − y = 0, y + z = 5 → (1, 1, 4)."],
    ["Menyusun Model", "Langkah soal cerita: tentukan variabel, terjemahkan kalimat menjadi persamaan, selesaikan, lalu periksa kembali ke soal (apakah masuk akal?).", "Harga 2 buku + 1 pena = 13.000; 1 buku + 1 pena = 8.000 → buku 5.000."]
  ],
  quiz: [
    ["Penyelesaian x + y = 10 dan x − y = 2 adalah…", ["x = 6, y = 4", "x = 4, y = 6", "x = 8, y = 2", "x = 5, y = 5"], 1, "Jumlahkan: 2x = 12 → x = 6, y = 4."],
    ["Jika 2x + y = 9 dan x + y = 5, nilai x adalah…", ["4", "1", "5", "3"], 1, "Kurangkan kedua persamaan: x = 4."],
    ["Sistem 2x + 4y = 8 dan x + 2y = 4 memiliki…", ["Tak hingga banyak solusi", "Tepat satu solusi", "Tidak ada solusi", "Dua solusi"], 2, "Persamaan pertama = 2 × persamaan kedua, kedua garis berimpit."],
    ["Sistem x + y = 3 dan x + y = 5 memiliki…", ["Tidak ada solusi", "Satu solusi", "Tak hingga solusi", "Solusi (4, 1)"], 2, "Ruas kiri sama tetapi ruas kanan beda: garis sejajar."],
    ["Harga 3 pensil dan 2 buku Rp19.000; 2 pensil dan 1 buku Rp11.000. Harga 1 buku…", ["Rp5.000", "Rp3.000", "Rp4.000", "Rp6.000"], 2, "Eliminasi: dari 2p + b = 11.000 → b = 11.000 − 2p; 3p + 22.000 − 4p = 19.000 → p = 3.000, b = 5.000."],
    ["Jika x + y + z = 9, x + y = 5, dan y + z = 7, maka y = …", ["3", "2", "4", "1"], 2, "z = 9 − 5 = 4, x = 9 − 7 = 2, y = 5 − 2 = 3."],
    ["Umur ayah 3 kali umur anak. 10 tahun lagi umur ayah 2 kali umur anak. Umur anak sekarang…", ["10 tahun", "20 tahun", "15 tahun", "5 tahun"], 3, "A = 3n dan A + 10 = 2(n + 10) → 3n + 10 = 2n + 20 → n = 10."],
    ["Agar sistem 2x + ky = 4 dan x + 3y = 2 memiliki tak hingga solusi, k = …", ["6", "3", "2", "−6"], 3, "Persamaan pertama harus 2 × kedua: k = 6 (ruas kanan 4 = 2 × 2 juga cocok)."],
    ["Titik potong garis y = 2x − 1 dan y = −x + 5 adalah…", ["(2, 3)", "(3, 2)", "(1, 1)", "(2, 1)"], 2, "2x − 1 = −x + 5 → x = 2, y = 3."],
    ["Larutan 10% dan 25% dicampur menjadi 30 liter larutan 20%. Banyak larutan 25% yang dipakai…", ["20 liter", "10 liter", "15 liter", "12 liter"], 3, "a + b = 30 dan 0,1a + 0,25b = 6 → 0,15b = 3 → b = 20."]
  ],
  pairs: [
    ["Eliminasi", "Substitusi", "Eliminasi menghilangkan variabel dengan menjumlah/mengurangkan persamaan; substitusi mengganti variabel dengan bentuk dari persamaan lain."],
    ["Garis sejajar", "Garis berimpit", "Sejajar: tidak ada solusi. Berimpit: tak hingga solusi."],
    ["SPLDV", "SPLTV", "SPLDV dua variabel (titik potong dua garis); SPLTV tiga variabel (titik potong tiga bidang)."],
    ["Koefisien", "Konstanta", "Koefisien adalah pengali variabel (2 pada 2x); konstanta adalah suku tanpa variabel."],
    ["Konsisten", "Inkonsisten", "Sistem konsisten punya minimal satu solusi; inkonsisten tidak punya solusi."]
  ],
  sort: { prompt: "Banyak solusi sistem ini…", cats: ["Tepat satu", "Tak hingga", "Tidak ada"], items: [["x + y = 4; x − y = 2", 0], ["x + y = 4; 2x + 2y = 8", 1], ["x + y = 4; x + y = 6", 2], ["y = 2x; y = 3x", 0], ["3x − y = 1; 6x − 2y = 2", 1], ["2x + y = 1; 4x + 2y = 5", 2], ["x = 3; y = −1", 0], ["y = x + 1; −x + y = 1", 1], ["y = 5x + 2; y = 5x − 3", 2], ["x + 2y = 5; 2x − y = 0", 0]] },
  terms: [["Variabel", "Lambang pengganti bilangan yang belum diketahui"], ["Koefisien", "Bilangan pengali variabel"], ["Konstanta", "Suku yang tidak memuat variabel"], ["Eliminasi", "Metode menghilangkan variabel dengan menjumlah atau mengurangkan persamaan"], ["Substitusi", "Metode mengganti variabel dengan bentuk dari persamaan lain"], ["Grafik", "Metode mencari titik potong garis secara gambar"], ["SPLDV", "Sistem persamaan linear dua variabel"], ["SPLTV", "Sistem persamaan linear tiga variabel"], ["Konsisten", "Sistem yang memiliki minimal satu solusi"], ["Inkonsisten", "Sistem yang tidak memiliki solusi"], ["Model", "Persamaan matematika yang mewakili masalah nyata"], ["Himpunan penyelesaian", "Kumpulan semua nilai variabel yang memenuhi sistem"]],
  hots: [
    ["Tiket konser: pelajar Rp30.000, umum Rp50.000. Terjual 200 tiket dengan pendapatan Rp7.800.000. Pernyataan yang BENAR adalah…", ["Tiket pelajar terjual 110 lembar", "Tiket umum terjual 110 lembar", "Tiket pelajar dan umum terjual sama banyak", "Data tidak cukup karena harga berbeda"], "p + u = 200 dan 30p + 50u = 7.800 (ribu) → 30p + 10.000 − 50p = 7.800 → p = 110, u = 90."],
    ["Sistem ax + 2y = 4 dan 3x + 6y = b TIDAK memiliki solusi jika…", ["a = 1 dan b ≠ 12", "a = 1 dan b = 12", "a = 3 dan b = 12", "a ≠ 1 untuk semua b"], "Garis sejajar: a/3 = 2/6 → a = 1, tetapi tidak berimpit: 4/b ≠ 2/6 → b ≠ 12."],
    ["Bilangan dua angka: jumlah angkanya 9. Jika kedua angka ditukar, bilangannya bertambah 27. Bilangan semula adalah…", ["36", "63", "45", "27"], "Bilangan 10a + b dengan a + b = 9 dan (10b + a) − (10a + b) = 27 → b − a = 3 → a = 3, b = 6 → 36."],
    ["Pada SPLTV, setelah eliminasi diperoleh 0x + 0y + 0z = 5. Kesimpulan yang tepat adalah…", ["Sistem tidak memiliki penyelesaian", "Sistem memiliki penyelesaian (0, 0, 0)", "Sistem memiliki tak hingga penyelesaian", "Terjadi kesalahan hitung, sebab SPLTV selalu punya solusi"], "0 = 5 adalah pernyataan yang selalu salah, jadi sistem inkonsisten. Jika hasilnya 0 = 0, barulah solusinya tak hingga."],
    ["Andi, Budi, Cici: jumlah uang A + B = 70 ribu, B + C = 90 ribu, A + C = 80 ribu. Siapa yang uangnya paling banyak dan berapa?", ["Cici, 50 ribu", "Budi, 45 ribu", "Cici, 45 ribu", "Budi, 50 ribu"], "Jumlah semua = (70 + 90 + 80)/2 = 120. A = 120 − 90 = 30, B = 40, C = 50."]
  ]
});

/* ---------------- 4. Pertidaksamaan & Nilai Mutlak ---------------- */
MTK({
  id: "mtidak", title: "Pertidaksamaan & Nilai Mutlak", icon: "📏", khas: "mpatroli",
  tagline: "Batas kecepatan, batas nilai KKM, dan toleransi ukuran: semua soal ‘tidak sama dengan’.",
  cards: [
    ["Pertidaksamaan Linear", "Diselesaikan seperti persamaan, KECUALI jika kedua ruas dikali atau dibagi bilangan negatif: tanda ketidaksamaan harus DIBALIK.", "−2x < 6 → x > −3."],
    ["Pertidaksamaan Kuadrat", "Ubah ke bentuk ax² + bx + c ? 0, cari pembuat nol, lalu uji tanda pada garis bilangan. Untuk a > 0: ‘< 0’ di antara akar, ‘> 0’ di luar akar.", "x² − x − 6 ≤ 0 → (x − 3)(x + 2) ≤ 0 → −2 ≤ x ≤ 3."],
    ["Pertidaksamaan Rasional", "Bentuk f(x)/g(x) ? 0. Pembuat nol pembilang dan penyebut ditandai pada garis bilangan; pembuat nol penyebut tidak pernah termasuk (penyebut ≠ 0). Jangan mengali silang dengan penyebut yang tandanya belum diketahui!", "(x − 1)/(x + 2) ≥ 0 → x < −2 atau x ≥ 1."],
    ["Nilai Mutlak", "|x| adalah jarak x dari 0 pada garis bilangan, sehingga |x| ≥ 0. |x| = x jika x ≥ 0 dan |x| = −x jika x < 0.", "|−7| = 7; |3 − 8| = 5."],
    ["Pertidaksamaan Nilai Mutlak", "|u| < c ⇔ −c < u < c (jarak kurang dari c). |u| > c ⇔ u < −c atau u > c. Untuk |u| < |v| bisa kuadratkan kedua ruas.", "|x − 2| < 3 → −1 < x < 5."],
    ["Pertidaksamaan Bentuk Akar", "Syarat: bagian di bawah akar ≥ 0. Kuadratkan kedua ruas bila keduanya tak negatif, lalu iriskan semua syarat.", "√(x − 1) < 3 → x ≥ 1 dan x − 1 < 9 → 1 ≤ x < 10."]
  ],
  quiz: [
    ["Penyelesaian 3x − 5 > 7 adalah…", ["x > 4", "x < 4", "x > 2/3", "x > 12"], 1, "3x > 12 → x > 4."],
    ["Penyelesaian −2x + 1 ≤ 9 adalah…", ["x ≥ −4", "x ≤ −4", "x ≥ 4", "x ≤ 4"], 1, "−2x ≤ 8 → dibagi −2, tanda dibalik: x ≥ −4."],
    ["Nilai |−5| + |2 − 6| adalah…", ["9", "−1", "1", "3"], 1, "5 + 4 = 9."],
    ["Penyelesaian x² − 9 < 0 adalah…", ["−3 < x < 3", "x < −3 atau x > 3", "x < 3", "x > −3"], 2, "(x − 3)(x + 3) < 0: di antara akar."],
    ["Penyelesaian |x − 1| ≤ 4 adalah…", ["−3 ≤ x ≤ 5", "x ≤ −3 atau x ≥ 5", "−5 ≤ x ≤ 3", "x ≤ 5"], 2, "−4 ≤ x − 1 ≤ 4 → −3 ≤ x ≤ 5."],
    ["Penyelesaian x² − 5x + 6 ≥ 0 adalah…", ["x ≤ 2 atau x ≥ 3", "2 ≤ x ≤ 3", "x ≥ 3", "x ≤ −3 atau x ≥ −2"], 2, "(x − 2)(x − 3) ≥ 0: di luar akar, akar ikut."],
    ["Penyelesaian (x + 3)/(x − 2) < 0 adalah…", ["−3 < x < 2", "x < −3 atau x > 2", "−3 ≤ x < 2", "−2 < x < 3"], 3, "Pembuat nol −3 dan 2; negatif di antaranya; x = 2 dilarang."],
    ["Penyelesaian |2x + 1| > 5 adalah…", ["x < −3 atau x > 2", "−3 < x < 2", "x > 2", "x < −2 atau x > 3"], 3, "2x + 1 < −5 → x < −3, atau 2x + 1 > 5 → x > 2."],
    ["Bilangan bulat yang memenuhi x² < 2x + 8 ada sebanyak…", ["5", "6", "7", "4"], 3, "x² − 2x − 8 < 0 → −2 < x < 4: −1, 0, 1, 2, 3."],
    ["Nilai KKM 75. Nilai x memenuhi |x − 80| ≤ 5 artinya…", ["Nilai antara 75 dan 85, semuanya tuntas", "Nilai paling sedikit 80", "Nilai di bawah 75 atau di atas 85", "Nilai tepat 75 atau 85"], 2, "−5 ≤ x − 80 ≤ 5 → 75 ≤ x ≤ 85."]
  ],
  pairs: [
    ["|u| < c", "|u| > c", "|u| < c → −c < u < c (satu selang); |u| > c → u < −c atau u > c (dua selang)."],
    ["Bulatan penuh ●", "Bulatan kosong ○", "Pada garis bilangan, ● berarti batas ikut (≤, ≥); ○ berarti batas tidak ikut (<, >)."],
    ["Di antara akar", "Di luar akar", "Untuk ax² + bx + c dengan a > 0: bernilai negatif di antara akar dan positif di luar akar."],
    ["Pembuat nol pembilang", "Pembuat nol penyebut", "Pembuat nol pembilang boleh ikut (jika ≤/≥); pembuat nol penyebut tidak pernah ikut."],
    ["Membalik tanda", "Mempertahankan tanda", "Tanda dibalik bila dikali/dibagi bilangan negatif; tetap bila dikali bilangan positif."]
  ],
  sort: { prompt: "Bilangan x = 2 terhadap pertidaksamaan ini…", cats: ["Memenuhi", "Tidak memenuhi"], items: [["3x − 1 > 4", 0], ["x² < 4", 1], ["|x − 3| ≤ 1", 0], ["(x − 2)/(x + 1) < 0", 1], ["−x + 5 ≥ 3", 0], ["x² − 5x + 6 > 0", 1], ["|2x − 5| < 2", 0], ["√(x − 3) ≥ 0", 1], ["x² ≥ 2x", 0], ["2/(x − 2) > 0", 1]] },
  terms: [["Pertidaksamaan", "Kalimat terbuka yang memakai tanda <, ≤, >, atau ≥"], ["Nilai mutlak", "Jarak suatu bilangan dari nol, selalu tidak negatif"], ["Pembuat nol", "Nilai x yang membuat suatu bentuk bernilai nol"], ["Garis bilangan", "Alat bantu untuk menguji tanda tiap selang"], ["Selang", "Himpunan bilangan real di antara dua batas"], ["Interval tertutup", "Selang yang memuat kedua batasnya, ditulis [a, b]"], ["Interval terbuka", "Selang tanpa batasnya, ditulis (a, b)"], ["Irisan", "Nilai yang memenuhi semua syarat sekaligus"], ["Gabungan", "Nilai yang memenuhi salah satu syarat"], ["Uji titik", "Mengambil satu bilangan di tiap selang untuk melihat tandanya"], ["Syarat akar", "Bilangan di bawah tanda akar harus lebih dari atau sama dengan nol"], ["Toleransi", "Batas penyimpangan yang diizinkan, sering ditulis dengan nilai mutlak"]],
  hots: [
    ["Siswa menyelesaikan (x − 1)/(x + 2) ≥ 2 dengan mengali silang: x − 1 ≥ 2x + 4 sehingga x ≤ −5. Penyelesaian yang benar adalah…", ["−5 ≤ x < −2", "x ≤ −5", "x ≥ −5", "x ≤ −5 atau x > −2"], "Tidak boleh mengali silang karena tanda x + 2 belum diketahui. (x − 1)/(x + 2) − 2 ≥ 0 → (−x − 5)/(x + 2) ≥ 0 → (x + 5)/(x + 2) ≤ 0 → −5 ≤ x < −2."],
    ["Mesin memotong pipa 50 cm dengan toleransi 0,2 cm. Pipa yang DITOLAK adalah pipa dengan panjang x yang memenuhi…", ["|x − 50| > 0,2", "|x − 50| ≤ 0,2", "|x − 0,2| > 50", "|x + 50| > 0,2"], "Diterima jika menyimpang paling banyak 0,2: |x − 50| ≤ 0,2. Ditolak adalah kebalikannya: |x − 50| > 0,2."],
    ["Agar x² + 2x + k > 0 berlaku untuk SEMUA bilangan real x, nilai k haruslah…", ["k > 1", "k ≥ 1", "k > 0", "k < 1"], "Definit positif: a > 0 dan D < 0 → 4 − 4k < 0 → k > 1. Jika k = 1, ada x = −1 yang membuat nilainya 0, jadi tidak lagi > 0."],
    ["Penyelesaian |x − 1| < |x + 3| adalah…", ["x > −1", "x < −1", "−3 < x < 1", "Semua bilangan real"], "Jarak x ke 1 lebih kecil dari jarak ke −3, artinya x lebih dekat ke 1 daripada ke −3, yaitu di sebelah kanan titik tengah −1. Kuadratkan: −2x + 1 < 6x + 9 → x > −1."],
    ["Penyelesaian √(x + 3) > x + 1 adalah…", ["−3 ≤ x < 1", "x < 1", "−2 < x < 1", "x > 1"], "Syarat x ≥ −3. Jika x + 1 < 0 (−3 ≤ x < −1) pertidaksamaan otomatis benar. Jika x ≥ −1, kuadratkan: x + 3 > x² + 2x + 1 → −2 < x < 1. Gabungan: −3 ≤ x < 1."]
  ]
});

/* ---------------- 5. Persamaan & Fungsi Kuadrat ---------------- */
MTK({
  id: "mkuadrat", title: "Persamaan & Fungsi Kuadrat", icon: "🏀", khas: "mparabola",
  tagline: "Lintasan bola basket, air mancur, dan jembatan lengkung adalah parabola.",
  cards: [
    ["Persamaan Kuadrat", "Bentuk umum ax² + bx + c = 0 (a ≠ 0). Diselesaikan dengan pemfaktoran, melengkapkan kuadrat sempurna, atau rumus ABC: x = (−b ± √D)/2a.", "x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0."],
    ["Diskriminan", "D = b² − 4ac menentukan jenis akar: D > 0 dua akar real berbeda, D = 0 akar kembar, D < 0 tidak ada akar real (akar imajiner).", "x² + 2x + 5: D = 4 − 20 < 0."],
    ["Jumlah & Hasil Kali Akar", "x₁ + x₂ = −b/a dan x₁·x₂ = c/a. Berguna untuk menyusun persamaan kuadrat baru tanpa mencari akarnya.", "Akar 2 dan 5 → x² − 7x + 10 = 0."],
    ["Grafik Fungsi Kuadrat", "f(x) = ax² + bx + c berbentuk parabola. a > 0 terbuka ke atas (punya minimum), a < 0 ke bawah (punya maksimum). Memotong sumbu-y di (0, c).", "y = −x² + 4 terbuka ke bawah, puncak (0, 4)."],
    ["Titik Puncak", "Sumbu simetri x = −b/2a; nilai ekstrem y = −D/4a. Bentuk puncak: y = a(x − h)² + k dengan puncak (h, k).", "y = x² − 4x + 1 = (x − 2)² − 3 → puncak (2, −3)."],
    ["Menyusun Fungsi Kuadrat", "Diketahui puncak (h, k): y = a(x − h)² + k. Diketahui titik potong sumbu-x x₁, x₂: y = a(x − x₁)(x − x₂). Cari a dari satu titik lain.", "Air mancur setinggi maksimum 4 m dan jatuh 2 m dari pusat: y = −(x)² + 4."]
  ],
  quiz: [
    ["Akar-akar x² − 7x + 12 = 0 adalah…", ["3 dan 4", "−3 dan −4", "2 dan 6", "1 dan 12"], 1, "(x − 3)(x − 4) = 0."],
    ["Diskriminan x² + 4x + 4 = 0 adalah…", ["0", "8", "32", "−8"], 1, "D = 16 − 16 = 0 (akar kembar)."],
    ["Titik puncak y = (x − 3)² + 2 adalah…", ["(3, 2)", "(−3, 2)", "(2, 3)", "(3, −2)"], 1, "Bentuk a(x − h)² + k berpuncak di (h, k)."],
    ["Sumbu simetri y = 2x² − 8x + 1 adalah…", ["x = 2", "x = −2", "x = 4", "x = 8"], 2, "x = −b/2a = 8/4 = 2."],
    ["Jika x₁ dan x₂ akar x² − 6x + 4 = 0, maka x₁² + x₂² = …", ["28", "36", "32", "20"], 2, "(x₁ + x₂)² − 2x₁x₂ = 36 − 8 = 28."],
    ["Persamaan kuadrat yang akarnya −2 dan 5 adalah…", ["x² − 3x − 10 = 0", "x² + 3x − 10 = 0", "x² − 3x + 10 = 0", "x² + 7x + 10 = 0"], 2, "Jumlah akar 3, hasil kali −10."],
    ["Nilai maksimum f(x) = −x² + 6x − 5 adalah…", ["4", "5", "9", "3"], 2, "Puncak di x = 3, f(3) = −9 + 18 − 5 = 4."],
    ["Agar x² + kx + 9 = 0 memiliki akar kembar, k = …", ["±6", "6 saja", "±3", "9"], 3, "D = k² − 36 = 0 → k = ±6."],
    ["Grafik y = x² − 2x + 5 …", ["Tidak memotong sumbu-x", "Memotong sumbu-x di dua titik", "Menyinggung sumbu-x", "Terbuka ke bawah"], 3, "D = 4 − 20 < 0 dan a > 0: seluruh grafik di atas sumbu-x."],
    ["Bola dilempar dengan h(t) = 20t − 5t². Bola kembali ke tanah saat t = …", ["4 detik", "2 detik", "20 detik", "5 detik"], 3, "5t(4 − t) = 0 → t = 4."]
  ],
  pairs: [
    ["a > 0", "a < 0", "a > 0: parabola terbuka ke atas (nilai minimum). a < 0: terbuka ke bawah (nilai maksimum)."],
    ["D > 0", "D < 0", "D > 0: memotong sumbu-x di dua titik. D < 0: tidak memotong sumbu-x."],
    ["Sumbu simetri", "Nilai ekstrem", "Sumbu simetri x = −b/2a (posisi mendatar puncak); nilai ekstrem y = −D/4a (tinggi puncak)."],
    ["x₁ + x₂", "x₁ · x₂", "Jumlah akar −b/a; hasil kali akar c/a."],
    ["Pemfaktoran", "Rumus ABC", "Pemfaktoran cepat bila akarnya rasional sederhana; rumus ABC selalu bisa dipakai."]
  ],
  sort: { prompt: "Grafik fungsi ini terhadap sumbu-x…", cats: ["Memotong di 2 titik", "Menyinggung", "Tidak memotong"], items: [["y = x² − 4", 0], ["y = x² − 6x + 9", 1], ["y = x² + 1", 2], ["y = −x² + 2x + 3", 0], ["y = 4x² + 4x + 1", 1], ["y = −x² − 2", 2], ["y = x² − 5x", 0], ["y = −(x − 1)²", 1], ["y = 2x² + x + 3", 2], ["y = x² + x − 6", 0]] },
  terms: [["Parabola", "Grafik fungsi kuadrat berbentuk lengkung simetris"], ["Diskriminan", "D = b² − 4ac, penentu jenis akar"], ["Akar", "Nilai x yang membuat persamaan bernilai nol"], ["Puncak", "Titik balik parabola, minimum atau maksimum"], ["Sumbu simetri", "Garis tegak x = −b/2a yang membagi parabola sama besar"], ["Akar kembar", "Dua akar yang sama besar, terjadi saat D = 0"], ["Akar imajiner", "Akar tidak real, terjadi saat D < 0"], ["Pemfaktoran", "Menulis bentuk kuadrat sebagai perkalian dua faktor linear"], ["Rumus ABC", "x = (−b ± √D)/2a"], ["Definit positif", "Fungsi kuadrat yang selalu bernilai positif untuk semua x"], ["Definit negatif", "Fungsi kuadrat yang selalu bernilai negatif untuk semua x"], ["Kuadrat sempurna", "Bentuk (x + p)² yang dipakai untuk melengkapkan kuadrat"]],
  hots: [
    ["Kawat 40 m dipakai memagari kebun persegi panjang yang satu sisinya menempel tembok (tidak dipagari). Luas maksimum kebun adalah…", ["200 m²", "100 m²", "400 m²", "160 m²"], "Sisi tegak x dua buah, sisi sejajar tembok 40 − 2x. L = x(40 − 2x), maksimum di x = 10: L = 10 × 20 = 200 m². Pengecoh 100 m² muncul jika keempat sisi dipagari."],
    ["Grafik y = ax² + bx + c terbuka ke bawah, memotong sumbu-y di atas titik asal, dan puncaknya di kanan sumbu-y. Tanda a, b, c berturut-turut…", ["a < 0, b > 0, c > 0", "a < 0, b < 0, c > 0", "a > 0, b > 0, c > 0", "a < 0, b > 0, c < 0"], "Terbuka ke bawah → a < 0. c = titik potong sumbu-y > 0. Puncak di kanan: −b/2a > 0 dengan a < 0 → b > 0."],
    ["Persamaan x² − (m + 2)x + 2m = 0 memiliki dua akar real berbeda untuk…", ["Semua m kecuali m = 2", "Semua bilangan real m", "m > 2 saja", "m < 2 saja"], "D = (m + 2)² − 8m = (m − 2)² ≥ 0, dan bernilai 0 hanya saat m = 2 (akar kembar). Jadi dua akar berbeda untuk m ≠ 2."],
    ["Jika α dan β akar x² − 3x + 1 = 0, persamaan kuadrat baru yang akarnya α² dan β² adalah…", ["x² − 7x + 1 = 0", "x² − 9x + 1 = 0", "x² − 7x − 1 = 0", "x² − 6x + 1 = 0"], "α² + β² = (α + β)² − 2αβ = 9 − 2 = 7 dan α²β² = 1. Jadi x² − 7x + 1 = 0."],
    ["Parabola melalui (0, 3), (1, 0), dan (3, 0). Nilai minimumnya adalah…", ["−1", "−3", "0", "3"], "y = a(x − 1)(x − 3), dari (0, 3): 3a = 3 → a = 1. Puncak di x = 2: y = (1)(−1) = −1."]
  ]
});

/* ---------------- 6. Trigonometri ---------------- */
MTK({
  id: "mtrigo", title: "Trigonometri", icon: "📐", khas: "mpengintai",
  tagline: "Mengukur tinggi menara, lebar sungai, dan jarak kapal tanpa harus memanjat atau menyeberang.",
  cards: [
    ["Perbandingan Trigonometri", "Pada segitiga siku-siku: sin = depan/miring, cos = samping/miring, tan = depan/samping. Kebalikannya: cosec = 1/sin, sec = 1/cos, cot = 1/tan.", "Segitiga 3-4-5: sin A = 3/5, cos A = 4/5, tan A = 3/4."],
    ["Sudut Istimewa", "sin 30° = ½, sin 45° = ½√2, sin 60° = ½√3; cos kebalikan urutannya; tan 30° = ⅓√3, tan 45° = 1, tan 60° = √3. Berasal dari segitiga 30-60-90 (1 : √3 : 2) dan 45-45-90 (1 : 1 : √2).", "Tinggi tiang = jarak × tan sudut elevasi."],
    ["Sudut di Berbagai Kuadran", "Kuadran I semua positif, II hanya sin, III hanya tan, IV hanya cos (‘Sindikat Tangan Cos’). Sudut berelasi: sin(180° − α) = sin α, cos(180° − α) = −cos α, dst.", "cos 120° = −cos 60° = −½."],
    ["Identitas Trigonometri", "sin²α + cos²α = 1; tan α = sin α/cos α; 1 + tan²α = sec²α. Identitas berlaku untuk SEMUA sudut.", "Jika sin α = 3/5 (lancip), cos α = 4/5."],
    ["Aturan Sinus & Kosinus", "Aturan sinus: a/sin A = b/sin B = c/sin C (pakai jika diketahui sisi-sudut berhadapan). Aturan kosinus: a² = b² + c² − 2bc cos A (pakai jika diketahui dua sisi dan sudut apit, atau tiga sisi).", "b = 5, c = 8, A = 60° → a² = 25 + 64 − 40 = 49 → a = 7."],
    ["Luas Segitiga & Grafik", "Luas = ½ab sin C. Grafik y = sin x dan y = cos x berperiode 360° dengan nilai antara −1 dan 1; y = tan x berperiode 180°.", "Gelombang suara dan pasang surut dimodelkan dengan fungsi sinus."]
  ],
  quiz: [
    ["Nilai sin 30° + cos 60° adalah…", ["1", "½", "√3", "½√3"], 1, "½ + ½ = 1."],
    ["Segitiga siku-siku dengan sisi 5, 12, 13. Nilai tan sudut di hadapan sisi 5 adalah…", ["5/12", "12/5", "5/13", "12/13"], 1, "tan = depan/samping = 5/12."],
    ["Nilai cos 150° adalah…", ["−½√3", "½√3", "−½", "½"], 2, "Kuadran II, cos negatif: −cos 30°."],
    ["Nilai tan 225° adalah…", ["1", "−1", "√3", "−√3"], 2, "Kuadran III, tan positif: tan 45° = 1."],
    ["Jika sin α = 4/5 dan α lancip, maka tan α = …", ["4/3", "3/4", "3/5", "5/4"], 2, "cos α = 3/5, tan = (4/5)/(3/5) = 4/3."],
    ["Pengamat 30 m dari menara melihat puncaknya dengan sudut elevasi 60°. Tinggi menara…", ["30√3 m", "10√3 m", "15 m", "60 m"], 2, "30 × tan 60° = 30√3."],
    ["Segitiga ABC: b = 6, c = 10, A = 60°. Panjang a = …", ["2√19", "8", "14", "√76 + 2"], 3, "a² = 36 + 100 − 60 = 76 = 4 × 19 → a = 2√19."],
    ["Luas segitiga dengan sisi 8 cm dan 10 cm yang mengapit sudut 30° adalah…", ["20 cm²", "40 cm²", "20√3 cm²", "80 cm²"], 2, "½ × 8 × 10 × ½ = 20."],
    ["Bentuk sederhana dari (1 − cos²x)/sin x adalah…", ["sin x", "cos x", "1", "tan x"], 3, "1 − cos²x = sin²x, dibagi sin x = sin x."],
    ["Pada segitiga ABC, A = 30°, B = 45°, a = 6. Panjang b = …", ["6√2", "3√2", "12", "6√3"], 3, "Aturan sinus: b = a sin B / sin A = 6 × ½√2 / ½ = 6√2."]
  ],
  pairs: [
    ["Aturan sinus", "Aturan kosinus", "Sinus: pasangan sisi–sudut berhadapan diketahui. Kosinus: dua sisi + sudut apit, atau tiga sisi."],
    ["Sudut elevasi", "Sudut depresi", "Elevasi diukur ke atas dari garis mendatar (melihat puncak); depresi diukur ke bawah (melihat dari atas)."],
    ["sin", "cos", "sin = depan/miring, cos = samping/miring; sin α = cos(90° − α)."],
    ["Derajat", "Radian", "180° = π radian. Radian dipakai di kalkulus."],
    ["Identitas", "Persamaan trigonometri", "Identitas benar untuk semua sudut; persamaan hanya benar untuk sudut tertentu."]
  ],
  sort: { prompt: "Nilai fungsi ini…", cats: ["Positif", "Negatif", "Nol"], items: [["sin 120°", 0], ["cos 120°", 1], ["tan 180°", 2], ["cos 300°", 0], ["sin 210°", 1], ["sin 360°", 2], ["tan 240°", 0], ["tan 135°", 1], ["cos 90°", 2], ["sin 45°", 0], ["cos 200°", 1], ["sin 0°", 2]] },
  terms: [["Sinus", "Perbandingan sisi depan dan sisi miring"], ["Kosinus", "Perbandingan sisi samping dan sisi miring"], ["Tangen", "Perbandingan sisi depan dan sisi samping"], ["Hipotenusa", "Sisi miring segitiga siku-siku"], ["Elevasi", "Sudut pandang ke atas dari garis mendatar"], ["Depresi", "Sudut pandang ke bawah dari garis mendatar"], ["Kuadran", "Empat daerah bidang koordinat yang menentukan tanda fungsi"], ["Radian", "Satuan sudut, π radian = 180°"], ["Identitas", "Kesamaan trigonometri yang berlaku untuk semua sudut"], ["Periode", "Panjang satu putaran pola grafik yang berulang"], ["Amplitudo", "Setengah selisih nilai maksimum dan minimum grafik"], ["Sudut berelasi", "Sudut yang nilai trigonometrinya terkait, misalnya α dan 180° − α"]],
  hots: [
    ["Dari puncak mercusuar setinggi 30 m, sebuah kapal terlihat dengan sudut depresi 30°, lalu beberapa saat kemudian 60° (kapal mendekat). Jarak yang ditempuh kapal adalah…", ["20√3 m", "30√3 m", "10√3 m", "30 m"], "Jarak awal = 30/tan 30° = 30√3; jarak akhir = 30/tan 60° = 10√3. Selisih = 20√3 m."],
    ["Pada segitiga ABC diketahui a = 4, b = 6, dan A = 45°. Banyak segitiga yang memenuhi adalah…", ["Tidak ada", "Tepat satu", "Tepat dua", "Tak hingga"], "sin B = b sin A / a = 6 × ½√2 / 4 ≈ 1,06 > 1, mustahil. Jadi tidak ada segitiga. Aturan sinus harus dicek kelayakannya."],
    ["Jika sin x + cos x = 1,2, maka sin x · cos x = …", ["0,22", "0,44", "0,2", "1,44"], "(sin x + cos x)² = 1 + 2 sin x cos x = 1,44 → sin x cos x = 0,22."],
    ["Pernyataan yang BENAR tentang fungsi y = 3 sin 2x adalah…", ["Nilai maksimum 3 dan periode 180°", "Nilai maksimum 6 dan periode 360°", "Nilai maksimum 3 dan periode 720°", "Nilai maksimum 2 dan periode 180°"], "Amplitudo = 3 (nilai maks 3); periode = 360°/2 = 180°."],
    ["Segitiga dengan sisi 5, 7, dan 8. Besar sudut di hadapan sisi 7 adalah…", ["60°", "45°", "120°", "30°"], "cos θ = (5² + 8² − 7²)/(2·5·8) = 40/80 = ½ → θ = 60°."]
  ]
});

/* ---------------- 7. Vektor ---------------- */
MTK({
  id: "mvektor", title: "Vektor", icon: "🧭", khas: "mnavigasi",
  tagline: "Besaran yang punya arah: kecepatan angin, gaya tarik, dan rute kapal.",
  cards: [
    ["Vektor & Skalar", "Skalar hanya punya besar (massa, suhu). Vektor punya besar dan arah (kecepatan, gaya, perpindahan). Vektor ditulis u, AB, atau dalam komponen (x, y).", "Perpindahan 5 km ke utara adalah vektor; jarak 5 km adalah skalar."],
    ["Komponen & Panjang Vektor", "Vektor AB = B − A. Panjang (besar) vektor u = (x, y) adalah |u| = √(x² + y²); di ruang: √(x² + y² + z²).", "A(1, 2), B(4, 6): AB = (3, 4), |AB| = 5."],
    ["Penjumlahan & Pengurangan", "Dijumlah per komponen. Secara gambar: aturan segitiga (ujung ke pangkal) atau jajargenjang. u − v = u + (−v).", "(2, 1) + (1, 3) = (3, 4)."],
    ["Perkalian Skalar", "k·u mengalikan setiap komponen dengan k. k > 0 searah, k < 0 berlawanan arah, |k| mengubah panjang.", "3(1, −2) = (3, −6)."],
    ["Perkalian Titik (Dot Product)", "u·v = x₁x₂ + y₁y₂ = |u||v| cos θ. Jika u·v = 0 maka kedua vektor tegak lurus.", "(2, 1)·(−1, 2) = 0 → tegak lurus."],
    ["Pembagian Ruas & Proyeksi", "Titik P membagi AB dengan AP : PB = m : n: P = (nA + mB)/(m + n). Proyeksi skalar u pada v = (u·v)/|v|.", "Titik tengah AB = (A + B)/2."]
  ],
  quiz: [
    ["Jika A(2, 3) dan B(5, 7), vektor AB adalah…", ["(3, 4)", "(7, 10)", "(−3, −4)", "(3, 10)"], 1, "B − A = (3, 4)."],
    ["Panjang vektor (6, 8) adalah…", ["10", "14", "48", "100"], 1, "√(36 + 64) = 10."],
    ["Jika u = (1, 2) dan v = (3, −1), maka 2u − v = …", ["(−1, 5)", "(5, 3)", "(−1, 3)", "(1, 5)"], 1, "(2 − 3, 4 + 1) = (−1, 5)."],
    ["Hasil u·v untuk u = (2, −3) dan v = (4, 1) adalah…", ["5", "11", "8", "−3"], 2, "8 − 3 = 5."],
    ["Vektor (k, 2) tegak lurus (3, −6). Nilai k = …", ["4", "−4", "1", "9"], 2, "3k − 12 = 0 → k = 4."],
    ["Titik tengah A(−2, 4) dan B(6, 0) adalah…", ["(2, 2)", "(4, 4)", "(8, −4)", "(2, 4)"], 2, "((−2 + 6)/2, (4 + 0)/2)."],
    ["Vektor satuan dari (3, 4) adalah…", ["(3/5, 4/5)", "(1, 1)", "(3/7, 4/7)", "(4/5, 3/5)"], 2, "Dibagi panjangnya, 5."],
    ["Sudut antara u = (1, 0) dan v = (1, 1) adalah…", ["45°", "30°", "60°", "90°"], 3, "cos θ = 1/(1·√2) → 45°."],
    ["P membagi AB dengan AP : PB = 1 : 2, A(0, 0), B(6, 9). Koordinat P…", ["(2, 3)", "(4, 6)", "(3, 4,5)", "(2, 6)"], 3, "P = (2A + B)/3 = (2, 3)."],
    ["Pesawat bergerak (300, 0) km/jam, angin (0, 40) km/jam. Kecepatan resultan…", ["√91.600 km/jam ≈ 302,7 km/jam", "340 km/jam", "260 km/jam", "300 km/jam"], 3, "√(300² + 40²) = √91.600 ≈ 302,7."]
  ],
  pairs: [
    ["Vektor", "Skalar", "Vektor punya besar dan arah; skalar hanya besar."],
    ["Aturan segitiga", "Aturan jajargenjang", "Segitiga: ujung vektor pertama disambung pangkal vektor kedua. Jajargenjang: kedua vektor berpangkal sama, resultan = diagonal."],
    ["u·v = 0", "u = k·v", "u·v = 0 berarti tegak lurus; u = k·v berarti sejajar (segaris)."],
    ["Vektor posisi", "Vektor satuan", "Vektor posisi berpangkal di O; vektor satuan panjangnya 1."],
    ["Dot product", "Proyeksi", "Dot product menghasilkan skalar u·v; proyeksi adalah ‘bayangan’ u pada arah v."]
  ],
  sort: { prompt: "Termasuk besaran…", cats: ["Vektor", "Skalar"], items: [["Kecepatan 60 km/jam ke timur", 0], ["Massa 50 kg", 1], ["Gaya 10 N ke bawah", 0], ["Suhu 30°C", 1], ["Perpindahan 3 m ke kiri", 0], ["Waktu 5 detik", 1], ["Percepatan gravitasi", 0], ["Volume 2 liter", 1], ["Arus sungai ke selatan", 0], ["Jarak tempuh 12 km", 1]] },
  terms: [["Vektor", "Besaran yang memiliki besar dan arah"], ["Skalar", "Besaran yang hanya memiliki besar"], ["Resultan", "Hasil penjumlahan beberapa vektor"], ["Komponen", "Bagian vektor pada arah sumbu x, y, atau z"], ["Panjang vektor", "Besar vektor, √(x² + y²)"], ["Vektor satuan", "Vektor yang panjangnya satu"], ["Vektor nol", "Vektor yang panjangnya nol tanpa arah tertentu"], ["Dot product", "Perkalian titik dua vektor yang hasilnya skalar"], ["Ortogonal", "Dua vektor yang saling tegak lurus"], ["Kolinear", "Titik-titik yang terletak pada satu garis"], ["Proyeksi", "Bayangan suatu vektor pada arah vektor lain"], ["Vektor posisi", "Vektor dari titik asal O ke suatu titik"]],
  hots: [
    ["Titik A(1, 2), B(3, 6), dan C(k, 10) segaris (kolinear). Nilai k = …", ["5", "4", "6", "7"], "AB = (2, 4) dan AC = (k − 1, 8) harus sejajar: AC = 2·AB → k − 1 = 4 → k = 5."],
    ["Perahu menyeberang sungai dengan kecepatan 4 m/s tegak lurus arus, arus 3 m/s, lebar sungai 40 m. Pernyataan yang BENAR adalah…", ["Perahu tiba 30 m di hilir setelah 10 detik", "Perahu tiba tepat di seberang setelah 8 detik", "Perahu tiba 30 m di hilir setelah 8 detik", "Perahu tiba 40 m di hilir setelah 10 detik"], "Waktu menyeberang hanya ditentukan komponen tegak lurus: 40/4 = 10 s. Hanyut ke hilir 3 × 10 = 30 m. Kecepatan resultan 5 m/s tidak dipakai untuk waktu."],
    ["Jika |u| = 3, |v| = 4, dan |u + v| = 5, maka u·v = …", ["0", "12", "7", "−12"], "|u + v|² = |u|² + |v|² + 2u·v → 25 = 9 + 16 + 2u·v → u·v = 0 (tegak lurus)."],
    ["Pada jajargenjang ABCD, A(1, 1), B(5, 2), D(2, 4). Koordinat C adalah…", ["(6, 5)", "(4, 3)", "(6, 7)", "(3, 5)"], "C = B + AD = (5, 2) + (1, 3) = (6, 5). Pengecoh (4, 3) memakai B − A + D tanpa urutan yang benar."],
    ["Dua gaya F₁ = 6 N dan F₂ = 8 N bekerja pada satu titik. Resultan yang TIDAK mungkin adalah…", ["15 N", "2 N", "10 N", "14 N"], "Resultan berada di antara |8 − 6| = 2 N dan 8 + 6 = 14 N bergantung sudut. 15 N melebihi batas maksimum."]
  ]
});

/* ---------------- 8. Statistika ---------------- */
MTK({
  id: "mstat", title: "Statistika", icon: "📊", khas: "mdetektif",
  tagline: "Membaca cerita di balik data nilai ulangan, survei, dan pemilu.",
  cards: [
    ["Ukuran Pemusatan", "Rata-rata (mean) = jumlah data / banyak data. Median = nilai tengah data terurut. Modus = nilai yang paling sering muncul. Rata-rata peka terhadap pencilan; median tidak.", "Data 2, 3, 3, 4, 13: mean 5, median 3, modus 3."],
    ["Ukuran Letak", "Kuartil membagi data terurut menjadi empat bagian sama: Q₁, Q₂ (= median), Q₃. Desil membagi menjadi 10, persentil menjadi 100.", "Untuk 7 data terurut: Q₁ data ke-2, Q₃ data ke-6."],
    ["Ukuran Penyebaran", "Jangkauan = maks − min. Jangkauan antarkuartil = Q₃ − Q₁. Ragam (varians) = Σ(x − x̄)²/n; simpangan baku = akar ragam.", "Data 4, 6, 8: x̄ = 6, ragam = (4 + 0 + 4)/3 = 8/3."],
    ["Data Berkelompok", "Disajikan dalam tabel frekuensi dengan kelas interval. Rata-rata = Σfᵢxᵢ/Σf (xᵢ titik tengah). Median dan modus memakai rumus tepi kelas: Me = Tb + ((n/2 − F)/f)·p.", "Histogram dan poligon frekuensi menggambarkan data berkelompok."],
    ["Rata-rata Gabungan", "x̄gab = (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂). Rata-rata gabungan TIDAK sama dengan rata-rata dua rata-rata kecuali banyak datanya sama.", "20 siswa rata-rata 70 dan 30 siswa rata-rata 80 → 76."],
    ["Penyajian Data", "Diagram batang, garis, lingkaran, histogram, ogive, dan diagram kotak-garis (box plot). Pilih penyajian sesuai jenis data dan pesan.", "Diagram lingkaran untuk proporsi; diagram garis untuk tren waktu."]
  ],
  quiz: [
    ["Rata-rata dari 5, 7, 8, 6, 9 adalah…", ["7", "6", "8", "35"], 1, "35/5 = 7."],
    ["Median dari 3, 8, 5, 9, 2 adalah…", ["5", "8", "3", "5,4"], 1, "Urutkan: 2, 3, 5, 8, 9 → tengah 5."],
    ["Modus data 4, 6, 6, 7, 7, 7, 8 adalah…", ["7", "6", "8", "6,4"], 1, "7 muncul 3 kali."],
    ["Median dari 10, 12, 15, 20 adalah…", ["13,5", "12", "15", "14,25"], 2, "(12 + 15)/2 = 13,5."],
    ["Jangkauan data 12, 7, 20, 15, 9 adalah…", ["13", "8", "20", "11"], 1, "20 − 7 = 13."],
    ["Rata-rata 4 bilangan 15. Jika ditambah bilangan x, rata-ratanya 16. Nilai x = …", ["20", "16", "19", "21"], 2, "5 × 16 − 4 × 15 = 80 − 60 = 20."],
    ["Ragam data 2, 4, 6, 8 adalah…", ["5", "√5", "20", "4"], 2, "x̄ = 5, Σ(x − 5)² = 9 + 1 + 1 + 9 = 20, ragam = 20/4 = 5."],
    ["Nilai rata-rata 25 siswa putra 70 dan 15 siswa putri 78. Rata-rata seluruh siswa…", ["73", "74", "72", "75"], 3, "(25·70 + 15·78)/40 = (1750 + 1170)/40 = 73."],
    ["Setiap data dikalikan 2 lalu ditambah 3. Simpangan bakunya…", ["Menjadi 2 kali semula", "Bertambah 3", "Menjadi 2 kali lalu ditambah 3", "Tetap"], 3, "Penambahan tidak mengubah sebaran; perkalian dengan 2 menggandakan simpangan baku."],
    ["Ukuran pemusatan yang paling tepat untuk data gaji yang memuat beberapa gaji sangat tinggi adalah…", ["Median", "Rata-rata", "Jangkauan", "Ragam"], 2, "Median tidak terpengaruh pencilan."]
  ],
  pairs: [
    ["Mean", "Median", "Mean = jumlah/banyak data (peka pencilan); median = nilai tengah (tahan pencilan)."],
    ["Ragam", "Simpangan baku", "Simpangan baku adalah akar ragam, satuannya sama dengan data."],
    ["Kuartil", "Desil", "Kuartil membagi data menjadi 4 bagian; desil menjadi 10 bagian."],
    ["Histogram", "Diagram batang", "Histogram untuk data kontinu berkelompok (batang berimpit); diagram batang untuk data kategori (batang terpisah)."],
    ["Populasi", "Sampel", "Populasi = seluruh objek; sampel = sebagian populasi yang diteliti."]
  ],
  sort: { prompt: "Termasuk ukuran…", cats: ["Pemusatan", "Letak", "Penyebaran"], items: [["Rata-rata", 0], ["Kuartil bawah", 1], ["Jangkauan", 2], ["Modus", 0], ["Desil ke-7", 1], ["Ragam", 2], ["Median", 0], ["Persentil ke-90", 1], ["Simpangan baku", 2], ["Jangkauan antarkuartil", 2]] },
  terms: [["Rata-rata", "Jumlah semua data dibagi banyak data"], ["Median", "Nilai tengah data yang sudah diurutkan"], ["Modus", "Nilai yang paling sering muncul"], ["Kuartil", "Nilai yang membagi data terurut menjadi empat bagian sama"], ["Jangkauan", "Selisih data terbesar dan terkecil"], ["Ragam", "Rata-rata kuadrat simpangan data dari rata-ratanya"], ["Simpangan baku", "Akar dari ragam"], ["Pencilan", "Data yang jauh berbeda dari kelompoknya"], ["Frekuensi", "Banyaknya kemunculan suatu nilai"], ["Histogram", "Diagram batang berimpit untuk data berkelompok"], ["Ogive", "Grafik frekuensi kumulatif"], ["Sampel", "Sebagian anggota populasi yang diteliti"]],
  hots: [
    ["Nilai 5 siswa memiliki rata-rata 70 dan median 75. Jika nilai tertinggi dinaikkan 10 poin, maka…", ["Rata-rata menjadi 72 dan median tetap 75", "Rata-rata dan median sama-sama naik 10", "Rata-rata tetap 70 dan median naik", "Rata-rata menjadi 80 dan median tetap"], "Jumlah naik 10 → rata-rata naik 10/5 = 2. Median (data ke-3) tidak berubah karena urutannya tetap."],
    ["Data 6, 7, 8, 9, x memiliki rata-rata sama dengan mediannya. Semua nilai x yang mungkin adalah…", ["5; 7,5; atau 10", "5 atau 10 saja", "10 saja", "7,5 saja"], "Bagi kasus posisi x. x ≤ 7: median 7 → (30 + x)/5 = 7 → x = 5 ✓. 7 < x < 8: median x → (30 + x)/5 = x → x = 7,5 ✓. x ≥ 8: median 8 → x = 10 ✓. Melewatkan satu kasus adalah jebakannya."],
    ["Diagram kotak-garis kelas A: Q₁ = 60, Q₃ = 80; kelas B: Q₁ = 68, Q₃ = 72, median keduanya 70. Kesimpulan yang tepat…", ["Nilai kelas B lebih seragam daripada kelas A", "Kelas A lebih pintar daripada kelas B", "Kedua kelas memiliki sebaran yang sama", "Rata-rata kelas A pasti lebih tinggi"], "Jangkauan antarkuartil A = 20, B = 4: data B lebih mengumpul. Median sama, jadi tidak bisa menyimpulkan siapa lebih pintar."],
    ["Rata-rata tinggi 30 siswa 160 cm. Ternyata satu data tercatat 180 cm padahal seharusnya 150 cm. Rata-rata yang benar adalah…", ["159 cm", "161 cm", "159,5 cm", "160 cm"], "Jumlah berkurang 30 cm → rata-rata turun 30/30 = 1 cm → 159 cm."],
    ["Ragam data x₁, x₂, …, xₙ adalah 4. Ragam data 3x₁ − 2, 3x₂ − 2, …, 3xₙ − 2 adalah…", ["36", "12", "10", "34"], "Pengurangan 2 tidak mengubah sebaran; perkalian 3 mengalikan ragam dengan 3² = 9: 4 × 9 = 36."]
  ]
});
