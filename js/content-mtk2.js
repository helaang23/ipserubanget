/* =========================================================
   IPSeru! — MATEMATIKA (bagian 2: Kelas XI)
   ========================================================= */

/* ---------------- 9. Peluang ---------------- */
MTK({
  id: "mpeluang", title: "Peluang", icon: "🎲", khas: "mkasino",
  tagline: "Seberapa mungkin? Dari lempar dadu, prakiraan cuaca, sampai asuransi.",
  cards: [
    ["Ruang Sampel & Kejadian", "Ruang sampel S = himpunan semua hasil yang mungkin. Kejadian A = himpunan bagian dari S. Peluang P(A) = n(A)/n(S) bila setiap hasil sama mungkin.", "Dua koin: S = {AA, AG, GA, GG}, n(S) = 4."],
    ["Kisaran Peluang", "0 ≤ P(A) ≤ 1. P = 0 mustahil, P = 1 pasti. Komplemen: P(A′) = 1 − P(A).", "P(tidak muncul 6) = 1 − 1/6 = 5/6."],
    ["Frekuensi Harapan", "Fₕ = P(A) × n, yaitu banyak kejadian yang DIHARAPKAN dari n percobaan. Frekuensi relatif = hasil percobaan nyata / n.", "Koin dilempar 100 kali: Fₕ(angka) = 50."],
    ["Kejadian Saling Lepas", "A dan B tidak dapat terjadi bersamaan (A ∩ B = ∅): P(A ∪ B) = P(A) + P(B). Umum: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).", "Satu dadu: P(2 atau 5) = 2/6."],
    ["Kejadian Saling Bebas", "Terjadinya A tidak memengaruhi B: P(A ∩ B) = P(A)·P(B). Pengambilan dengan pengembalian bersifat bebas.", "Dua dadu: P(6 dan 6) = 1/36."],
    ["Peluang Bersyarat", "P(B | A) = P(A ∩ B)/P(A): peluang B jika A sudah terjadi. Pengambilan tanpa pengembalian mengubah peluang tahap berikutnya.", "Dari 5 merah 3 putih, dua kali tanpa pengembalian: P(MM) = 5/8 × 4/7."]
  ],
  quiz: [
    ["Peluang muncul mata dadu genap pada sekali lempar adalah…", ["1/2", "1/3", "1/6", "2/3"], 1, "{2, 4, 6}: 3/6."],
    ["Dua koin dilempar. Peluang muncul tepat satu angka adalah…", ["1/2", "1/4", "3/4", "1/3"], 1, "{AG, GA}: 2/4."],
    ["Peluang terambil kartu As dari 52 kartu adalah…", ["1/13", "1/52", "4/13", "1/4"], 1, "4/52 = 1/13."],
    ["Dua dadu dilempar. Peluang jumlah mata 7 adalah…", ["1/6", "7/36", "1/12", "5/36"], 2, "Ada 6 pasangan: 6/36."],
    ["Peluang hujan 0,3. Peluang tidak hujan adalah…", ["0,7", "0,3", "1,3", "0,03"], 1, "1 − 0,3."],
    ["Dadu dilempar 300 kali. Frekuensi harapan muncul mata kurang dari 3 adalah…", ["100", "50", "150", "200"], 2, "P = 2/6 = 1/3 → 100."],
    ["Kotak berisi 4 merah dan 6 biru. Diambil 2 sekaligus, peluang keduanya biru…", ["1/3", "9/25", "3/5", "2/5"], 3, "C(6, 2)/C(10, 2) = 15/45 = 1/3."],
    ["Peluang A lulus 0,8 dan B lulus 0,6 (bebas). Peluang keduanya lulus…", ["0,48", "1,4", "0,2", "0,6"], 2, "0,8 × 0,6."],
    ["Satu kartu diambil. Peluang terambil kartu merah atau King adalah…", ["7/13", "15/26", "1/2", "8/13"], 3, "26/52 + 4/52 − 2/52 = 28/52 = 7/13 (King merah dihitung sekali)."],
    ["Dari 5 merah dan 3 putih diambil dua kali tanpa pengembalian. P(merah lalu putih)…", ["15/56", "15/64", "3/8", "5/14"], 3, "5/8 × 3/7 = 15/56."]
  ],
  pairs: [
    ["Saling lepas", "Saling bebas", "Saling lepas: tidak bisa terjadi bersamaan (jumlahkan peluang). Saling bebas: tidak saling memengaruhi (kalikan peluang)."],
    ["Dengan pengembalian", "Tanpa pengembalian", "Dengan pengembalian, isi kotak tetap (bebas). Tanpa pengembalian, peluang tahap kedua berubah (bersyarat)."],
    ["Frekuensi harapan", "Frekuensi relatif", "Harapan = P × n (teoretis); relatif = hasil nyata percobaan / n."],
    ["Ruang sampel", "Titik sampel", "Ruang sampel = semua hasil; titik sampel = satu anggota ruang sampel."],
    ["Komplemen", "Irisan", "Komplemen A′ = bukan A; irisan A ∩ B = A dan B terjadi bersamaan."]
  ],
  sort: { prompt: "Peluang kejadian ini…", cats: ["Mustahil (0)", "Antara 0 dan 1", "Pasti (1)"], items: [["Dadu biasa muncul mata 7", 0], ["Koin muncul angka", 1], ["Dadu muncul mata kurang dari 7", 2], ["Matahari terbit dari barat besok", 0], ["Kartu yang diambil berwarna merah", 1], ["Bilangan genap yang ganjil", 0], ["Dadu muncul mata prima", 1], ["Koin muncul angka atau gambar", 2], ["Terambil bola hijau dari kotak berisi bola merah saja", 0], ["Bulan Februari punya kurang dari 32 hari", 2]] },
  terms: [["Peluang", "Ukuran kemungkinan terjadinya suatu kejadian, antara 0 dan 1"], ["Ruang sampel", "Himpunan semua hasil yang mungkin"], ["Titik sampel", "Setiap anggota ruang sampel"], ["Kejadian", "Himpunan bagian dari ruang sampel"], ["Komplemen", "Kejadian bukan A, P(A′) = 1 − P(A)"], ["Saling lepas", "Dua kejadian yang tidak dapat terjadi bersamaan"], ["Saling bebas", "Dua kejadian yang tidak saling memengaruhi"], ["Bersyarat", "Peluang suatu kejadian jika kejadian lain sudah terjadi"], ["Frekuensi harapan", "Banyak kejadian yang diharapkan dari n percobaan"], ["Frekuensi relatif", "Perbandingan hasil percobaan nyata dengan banyak percobaan"], ["Percobaan", "Kegiatan yang hasilnya tidak pasti, misalnya lempar dadu"], ["Diagram pohon", "Gambar cabang untuk mendaftar hasil percobaan bertahap"]],
  hots: [
    ["Keluarga memiliki 3 anak. Diketahui paling sedikit satu anak laki-laki. Peluang ketiganya laki-laki adalah…", ["1/7", "1/8", "1/3", "1/2"], "Ruang sampel tanpa PPP ada 7 hasil yang sama mungkin, LLL hanya 1. Jadi 1/7. Pengecoh 1/8 mengabaikan informasi syarat."],
    ["Pada permainan ‘Monty’, ada 3 pintu, 1 berisi hadiah. Kamu memilih pintu 1, pembawa acara (yang tahu letak hadiah) membuka pintu kosong lain. Jika kamu PINDAH pintu, peluang menang menjadi…", ["2/3", "1/2", "1/3", "1"], "Pilihan awal benar dengan peluang 1/3; jika awal salah (2/3), pindah pasti menang. Jadi pindah menang 2/3. Intuisi ‘tinggal 2 pintu = 1/2’ keliru karena pembawa acara tidak membuka pintu secara acak."],
    ["Tes penyakit akurat 90% (positif bila sakit, negatif bila sehat). Penyakit diderita 1% penduduk. Jika hasil tes seseorang positif, peluang ia benar-benar sakit kira-kira…", ["8%", "90%", "50%", "1%"], "Dari 1.000 orang: 10 sakit → 9 positif; 990 sehat → 99 positif palsu. P(sakit | positif) = 9/108 ≈ 8%. Penyakit langka membuat positif palsu mendominasi."],
    ["Dua dadu dilempar. Peluang hasil kali mata dadu bilangan genap adalah…", ["3/4", "1/2", "1/4", "2/3"], "Hasil kali ganjil hanya bila keduanya ganjil: (1/2)(1/2) = 1/4. Komplemennya 3/4."],
    ["Andi menembak sasaran dengan peluang kena 0,4 setiap tembakan (bebas). Peluang paling sedikit satu tembakan kena dalam 3 tembakan adalah…", ["0,784", "1,2", "0,064", "0,4"], "Komplemen: 1 − (0,6)³ = 1 − 0,216 = 0,784. Menjumlah 0,4 × 3 = 1,2 melampaui 1, jelas mustahil."]
  ]
});

/* ---------------- 10. Fungsi, Komposisi & Invers ---------------- */
MTK({
  id: "mfungsi", title: "Fungsi, Komposisi & Invers", icon: "⚙️", khas: "mmesin",
  tagline: "Mesin input-output: konversi suhu, kurs mata uang, dan rantai produksi.",
  cards: [
    ["Relasi & Fungsi", "Fungsi memasangkan SETIAP anggota domain dengan TEPAT SATU anggota kodomain. Himpunan hasilnya disebut range (daerah hasil).", "f(x) = 2x + 1 dengan domain {1, 2, 3} → range {3, 5, 7}."],
    ["Domain Alami", "Domain fungsi real: penyebut ≠ 0, bilangan di bawah akar genap ≥ 0, numerus logaritma > 0.", "f(x) = √(x − 2) berdomain x ≥ 2."],
    ["Fungsi Komposisi", "(g ∘ f)(x) = g(f(x)): x diproses f dahulu, hasilnya diproses g. Umumnya g ∘ f ≠ f ∘ g (tidak komutatif), tetapi bersifat asosiatif.", "f(x) = x + 1, g(x) = 2x: (g ∘ f)(x) = 2x + 2, (f ∘ g)(x) = 2x + 1."],
    ["Fungsi Invers", "f⁻¹ membalik kerja f: jika f(a) = b maka f⁻¹(b) = a. Hanya fungsi bijektif (satu-satu & onto) yang punya invers fungsi. Cara: tulis y = f(x), nyatakan x dalam y, tukar variabel.", "f(x) = 3x − 6 → f⁻¹(x) = (x + 6)/3."],
    ["Rumus Cepat Invers", "f(x) = (ax + b)/(cx + d) → f⁻¹(x) = (−dx + b)/(cx − a). Grafik f dan f⁻¹ simetris terhadap garis y = x.", "f(x) = (2x + 1)/(x − 3) → f⁻¹(x) = (3x + 1)/(x − 2)."],
    ["Invers Komposisi", "(g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹: urutannya dibalik, seperti melepas kaus kaki lalu sepatu dibalik urutan memakainya.", "Konversi suhu C → F: F = 9/5 C + 32; inversnya C = 5/9 (F − 32)."]
  ],
  quiz: [
    ["Jika f(x) = 3x − 2, maka f(4) = …", ["10", "12", "14", "2"], 1, "12 − 2 = 10."],
    ["Domain f(x) = 1/(x − 5) adalah…", ["x ≠ 5", "x > 5", "x ≥ 5", "Semua real"], 1, "Penyebut tidak boleh nol."],
    ["f(x) = x + 2 dan g(x) = x². Nilai (g ∘ f)(3) = …", ["25", "11", "9", "13"], 1, "f(3) = 5, g(5) = 25."],
    ["f(x) = x + 2 dan g(x) = x². Nilai (f ∘ g)(3) = …", ["11", "25", "9", "13"], 2, "g(3) = 9, f(9) = 11."],
    ["Invers dari f(x) = 2x + 6 adalah…", ["(x − 6)/2", "(x + 6)/2", "2x − 6", "x/2 + 6"], 2, "y = 2x + 6 → x = (y − 6)/2."],
    ["Domain f(x) = √(4 − x) adalah…", ["x ≤ 4", "x ≥ 4", "x < 4", "x ≠ 4"], 2, "4 − x ≥ 0."],
    ["Jika f(x) = 2x − 1 dan (f ∘ g)(x) = 6x + 5, maka g(x) = …", ["3x + 3", "3x + 2", "6x + 6", "3x − 3"], 3, "2g(x) − 1 = 6x + 5 → g(x) = 3x + 3."],
    ["f(x) = (x + 1)/(x − 2). Nilai f⁻¹(3) = …", ["7/2", "4", "2/3", "−4"], 3, "3 = (x + 1)/(x − 2) → 3x − 6 = x + 1 → x = 7/2."],
    ["Jika f(x) = 5x dan g(x) = x − 3, maka (g ∘ f)⁻¹(x) = …", ["(x + 3)/5", "(x − 3)/5", "5x + 3", "x/5 + 3"], 3, "(g ∘ f)(x) = 5x − 3, inversnya (x + 3)/5."],
    ["Fungsi f(x) = x² dengan domain semua bilangan real TIDAK memiliki invers fungsi karena…", ["Tidak satu-satu: f(2) = f(−2)", "Rangenya negatif", "Domainnya terbatas", "Grafiknya garis lurus"], 2, "Dua input berbeda punya output sama, sehingga inversnya tidak tunggal."]
  ],
  pairs: [
    ["Domain", "Range", "Domain = semua input yang diizinkan; range = semua output yang dihasilkan."],
    ["g ∘ f", "f ∘ g", "g ∘ f: f dulu lalu g. f ∘ g: g dulu lalu f. Hasilnya umumnya berbeda."],
    ["Injektif", "Surjektif", "Injektif = satu-satu (input beda → output beda); surjektif = onto (semua anggota kodomain terpakai)."],
    ["Fungsi", "Relasi", "Setiap fungsi adalah relasi, tetapi relasi disebut fungsi hanya jika tiap input punya tepat satu output."],
    ["Invers", "Kebalikan 1/f", "f⁻¹ membalik proses f, BUKAN 1/f(x)."]
  ],
  sort: { prompt: "Relasi ini termasuk…", cats: ["Fungsi", "Bukan fungsi"], items: [["Setiap siswa ↦ NISN-nya", 0], ["Setiap ibu ↦ anak-anaknya", 1], ["x ↦ x²", 0], ["x² + y² = 25 (y dari x)", 1], ["Setiap negara ↦ ibu kotanya", 0], ["{(1, 2), (1, 3), (2, 4)}", 1], ["{(1, 5), (2, 5), (3, 5)}", 0], ["x ↦ ±√x", 1], ["Suhu °C ↦ suhu °F", 0], ["Setiap bilangan ↦ faktor-faktornya", 1]] },
  terms: [["Fungsi", "Relasi yang memasangkan setiap input dengan tepat satu output"], ["Domain", "Himpunan asal atau semua input fungsi"], ["Kodomain", "Himpunan kawan tempat output berada"], ["Range", "Daerah hasil: output yang benar-benar dicapai"], ["Komposisi", "Penggabungan dua fungsi berurutan"], ["Invers", "Fungsi yang membalik kerja fungsi semula"], ["Injektif", "Fungsi satu-satu"], ["Surjektif", "Fungsi onto: semua kodomain menjadi hasil"], ["Bijektif", "Fungsi injektif sekaligus surjektif"], ["Identitas", "Fungsi I(x) = x yang tidak mengubah input"], ["Asosiatif", "Sifat (h ∘ g) ∘ f = h ∘ (g ∘ f)"], ["Asimtot", "Garis yang didekati grafik tetapi tidak disentuh"]],
  hots: [
    ["Toko memberi diskon 20% (fungsi d) dan menambah biaya layanan Rp10.000 (fungsi p). Untuk barang Rp100.000, pernyataan yang BENAR adalah…", ["Biaya layanan dulu lalu diskon lebih murah Rp2.000", "Diskon dulu lalu biaya layanan lebih murah Rp2.000", "Kedua urutan menghasilkan harga yang sama", "Diskon dulu lalu biaya layanan lebih murah Rp10.000"], "(p ∘ d)(100.000) = 80.000 + 10.000 = 90.000, sedangkan (d ∘ p)(100.000) = 0,8 × 110.000 = 88.000. Jika biaya layanan ditambahkan dulu, biaya itu ikut terdiskon. Komposisi fungsi tidak komutatif."],
    ["Jika f(x) = 2x + 3 dan (g ∘ f)(x) = 4x² + 12x + 10, maka g(x) = …", ["x² + 1", "x² + 3", "(x − 3)² + 1", "4x² + 1"], "Misal u = 2x + 3 → x = (u − 3)/2. 4x² + 12x + 10 = (2x + 3)² + 1 = u² + 1, jadi g(x) = x² + 1."],
    ["f(x) = (3x − 1)/(x + 2). Nilai x yang TIDAK termasuk range f adalah…", ["3", "−2", "1/3", "0"], "Range adalah domain f⁻¹(x) = (−2x − 1)/(x − 3), yang tidak terdefinisi di x = 3 (asimtot datar y = 3). Jadi 3 tidak pernah dicapai."],
    ["Jika f(f(x)) = x untuk f(x) = (ax + 1)/(x − 2), nilai a = …", ["2", "−2", "1", "−1"], "f = f⁻¹. f⁻¹(x) = (2x + 1)/(x − a). Agar sama dengan (ax + 1)/(x − 2), haruslah a = 2."],
    ["Fungsi f: R → R, f(x) = x² + 1 dibatasi domainnya agar punya invers. Batasan yang TEPAT adalah…", ["x ≥ 0", "x ≥ 1", "−1 ≤ x ≤ 1", "x ≠ 0"], "Parabola simetris terhadap x = 0. Mengambil satu sisi (x ≥ 0) membuat fungsi satu-satu. Batasan −1 ≤ x ≤ 1 masih memuat f(−1) = f(1)."]
  ]
});

/* ---------------- 11. Lingkaran ---------------- */
MTK({
  id: "mling", title: "Persamaan Lingkaran", icon: "⭕", khas: "mradar",
  tagline: "Jangkauan sinyal BTS, radius gempa, dan lingkar roda dalam bahasa koordinat.",
  cards: [
    ["Definisi Lingkaran", "Himpunan titik yang berjarak sama (jari-jari r) dari satu titik tetap (pusat). Persamaan berpusat O: x² + y² = r².", "x² + y² = 25: pusat O, r = 5."],
    ["Pusat (a, b)", "(x − a)² + (y − b)² = r². Tanda di dalam kurung BERLAWANAN dengan koordinat pusat.", "(x + 2)² + (y − 3)² = 16: pusat (−2, 3), r = 4."],
    ["Bentuk Umum", "x² + y² + Ax + By + C = 0 → pusat (−A/2, −B/2), r = √(A²/4 + B²/4 − C). Jika nilai di bawah akar negatif, bukan lingkaran nyata.", "x² + y² − 4x + 6y − 3 = 0: pusat (2, −3), r = 4."],
    ["Posisi Titik", "Substitusikan titik ke ruas kiri bentuk (x − a)² + (y − b)²: < r² di dalam, = r² pada lingkaran, > r² di luar.", "(1, 1) terhadap x² + y² = 4: 2 < 4 → di dalam."],
    ["Posisi Garis", "Substitusikan garis ke persamaan lingkaran sehingga menjadi persamaan kuadrat: D > 0 memotong dua titik, D = 0 menyinggung, D < 0 tidak memotong. Bisa juga membandingkan jarak pusat ke garis dengan r.", "Jarak titik (p, q) ke garis ax + by + c = 0: |ap + bq + c|/√(a² + b²)."],
    ["Garis Singgung", "Garis singgung di titik (x₁, y₁) pada x² + y² = r²: x₁x + y₁y = r². Garis singgung tegak lurus jari-jari di titik singgung.", "Di (3, 4) pada x² + y² = 25: 3x + 4y = 25."]
  ],
  quiz: [
    ["Pusat dan jari-jari (x − 1)² + (y + 4)² = 9 adalah…", ["(1, −4) dan 3", "(−1, 4) dan 3", "(1, −4) dan 9", "(1, 4) dan 3"], 1, "Tanda dibalik: pusat (1, −4); r = √9."],
    ["Persamaan lingkaran berpusat O dengan jari-jari 6 adalah…", ["x² + y² = 36", "x² + y² = 6", "(x − 6)² + y² = 0", "x² + y² = 12"], 1, "r² = 36."],
    ["Pusat x² + y² − 6x + 8y = 0 adalah…", ["(3, −4)", "(−3, 4)", "(6, −8)", "(−6, 8)"], 2, "(−A/2, −B/2) = (3, −4)."],
    ["Jari-jari x² + y² − 6x + 8y = 0 adalah…", ["5", "25", "10", "7"], 2, "√(9 + 16 − 0) = 5."],
    ["Titik (4, 3) terhadap lingkaran x² + y² = 16 terletak…", ["Di luar lingkaran", "Di dalam lingkaran", "Pada lingkaran", "Di pusat"], 2, "16 + 9 = 25 > 16."],
    ["Lingkaran berpusat (2, 1) melalui titik (5, 5). Jari-jarinya…", ["5", "7", "25", "√7"], 2, "√(9 + 16) = 5."],
    ["Garis singgung x² + y² = 10 di titik (1, 3) adalah…", ["x + 3y = 10", "3x + y = 10", "x − 3y = 10", "x + 3y = 100"], 3, "x₁x + y₁y = r²."],
    ["Lingkaran berpusat (3, 4) dan menyinggung sumbu-x memiliki jari-jari…", ["4", "3", "5", "7"], 3, "Jarak pusat ke sumbu-x = |y| = 4."],
    ["Agar x² + y² + 4x − 2y + k = 0 merupakan lingkaran nyata, syaratnya…", ["k < 5", "k > 5", "k < −5", "k ≤ 0"], 3, "r² = 4 + 1 − k > 0 → k < 5."],
    ["Garis y = x + c menyinggung x² + y² = 8. Nilai c = …", ["±4", "±2√2", "±8", "±2"], 3, "Jarak O ke x − y + c = 0 = |c|/√2 = √8 → |c| = 4."]
  ],
  pairs: [
    ["Pusat", "Jari-jari", "Pusat = titik tetap; jari-jari = jarak tetap dari pusat ke setiap titik lingkaran."],
    ["Bentuk baku", "Bentuk umum", "Baku: (x − a)² + (y − b)² = r² (pusat langsung terbaca). Umum: x² + y² + Ax + By + C = 0."],
    ["Menyinggung", "Memotong", "Menyinggung: satu titik persekutuan (D = 0). Memotong: dua titik (D > 0)."],
    ["Garis singgung", "Jari-jari", "Garis singgung tegak lurus jari-jari di titik singgung."],
    ["Tali busur", "Diameter", "Tali busur menghubungkan dua titik lingkaran; diameter adalah tali busur terpanjang yang melalui pusat."]
  ],
  sort: { prompt: "Terhadap lingkaran x² + y² = 25, titik ini terletak…", cats: ["Di dalam", "Pada lingkaran", "Di luar"], items: [["(1, 2)", 0], ["(3, 4)", 1], ["(5, 1)", 2], ["(0, −5)", 1], ["(−2, −2)", 0], ["(4, 4)", 2], ["(−4, 3)", 1], ["(0, 0)", 0], ["(6, 0)", 2], ["(−5, 0)", 1]] },
  terms: [["Lingkaran", "Himpunan titik yang berjarak sama dari satu titik tetap"], ["Pusat", "Titik tetap di tengah lingkaran"], ["Jari-jari", "Jarak pusat ke titik pada lingkaran"], ["Diameter", "Tali busur yang melalui pusat, dua kali jari-jari"], ["Tali busur", "Ruas garis yang menghubungkan dua titik pada lingkaran"], ["Busur", "Bagian lengkung lingkaran"], ["Garis singgung", "Garis yang menyentuh lingkaran di tepat satu titik"], ["Juring", "Daerah yang dibatasi dua jari-jari dan busur"], ["Tembereng", "Daerah yang dibatasi tali busur dan busur"], ["Kuasa titik", "Nilai substitusi titik ke persamaan lingkaran"], ["Konsentris", "Lingkaran-lingkaran yang pusatnya sama"], ["Diskriminan", "Penentu banyak titik potong garis dan lingkaran"]],
  hots: [
    ["Dua BTS: A berpusat (0, 0) jangkauan 5 km dan B berpusat (8, 0) jangkauan 5 km. Titik yang terjangkau KEDUA BTS adalah…", ["(4, 2)", "(4, 4)", "(0, 4)", "(8, 4)"], "Syarat: jarak ke A ≤ 5 dan ke B ≤ 5. (4, 2): √20 ≈ 4,47 ke keduanya ✓. (4, 4): √32 ≈ 5,66 > 5. (0, 4) berjarak √80 ke B."],
    ["Lingkaran melalui (0, 0), (6, 0), dan (0, 8). Jari-jarinya adalah…", ["5", "10", "7", "√50"], "Segitiga siku-siku di O, sehingga sisi miring (dari (6, 0) ke (0, 8), panjang 10) adalah diameter. r = 5."],
    ["Panjang garis singgung dari titik P(7, 1) ke lingkaran x² + y² = 25 adalah…", ["5", "√50", "7", "√24"], "PO² = 49 + 1 = 50. Panjang singgung = √(PO² − r²) = √(50 − 25) = 5."],
    ["Dua lingkaran x² + y² = 4 dan (x − 5)² + y² = 9. Kedudukan keduanya…", ["Bersinggungan di luar", "Berpotongan di dua titik", "Saling lepas", "Bersinggungan di dalam"], "Jarak pusat = 5 = r₁ + r₂ = 2 + 3, jadi bersinggungan di luar."],
    ["Sebuah tali busur lingkaran x² + y² = 25 berjarak 3 dari pusat. Panjang tali busur tersebut adalah…", ["8", "4", "10", "6"], "Setengah tali busur = √(25 − 9) = 4, jadi panjangnya 8."]
  ]
});

/* ---------------- 12. Polinomial ---------------- */
MTK({
  id: "mpoli", title: "Polinomial (Suku Banyak)", icon: "🧮", khas: "mpemburu",
  tagline: "Kurva naik-turun lintasan roller coaster dan volume kotak: semuanya suku banyak.",
  cards: [
    ["Bentuk Polinomial", "P(x) = aₙxⁿ + … + a₁x + a₀ dengan n bilangan cacah. n = derajat, aₙ = koefisien utama, a₀ = suku tetap.", "2x³ − x + 5 berderajat 3."],
    ["Nilai & Operasi", "Nilai P(k) diperoleh dengan substitusi atau skema Horner. Derajat hasil kali = jumlah derajat.", "P(x) = x² + 1 → P(2) = 5."],
    ["Pembagian Polinomial", "P(x) = H(x)·Q(x) + S(x), dengan derajat sisa < derajat pembagi. Bisa dengan pembagian bersusun atau Horner.", "x³ − 1 dibagi x − 1 → hasil x² + x + 1, sisa 0."],
    ["Teorema Sisa", "Sisa pembagian P(x) oleh (x − k) adalah P(k). Oleh (ax − b): sisa P(b/a).", "x³ + 2x − 5 dibagi x − 2: sisa 8 + 4 − 5 = 7."],
    ["Teorema Faktor", "(x − k) faktor P(x) ⇔ P(k) = 0, sehingga k adalah akar. Akar bulat dicari di antara pembagi suku tetap.", "x³ − 6x² + 11x − 6 = (x − 1)(x − 2)(x − 3)."],
    ["Teorema Vieta", "Untuk ax³ + bx² + cx + d = 0: x₁ + x₂ + x₃ = −b/a, x₁x₂ + x₁x₃ + x₂x₃ = c/a, x₁x₂x₃ = −d/a.", "Akar x³ − 6x² + 11x − 6: jumlah 6, hasil kali 6."]
  ],
  quiz: [
    ["Derajat polinomial 4x⁵ − 3x² + 7 adalah…", ["5", "4", "7", "2"], 1, "Pangkat tertinggi 5."],
    ["Jika P(x) = x³ − 2x + 1, maka P(2) = …", ["5", "3", "1", "9"], 1, "8 − 4 + 1 = 5."],
    ["Sisa pembagian x³ + x² − 4 oleh (x − 1) adalah…", ["−2", "2", "−4", "0"], 1, "P(1) = 1 + 1 − 4 = −2."],
    ["Faktor dari x² − 5x + 6 adalah…", ["(x − 2)(x − 3)", "(x + 2)(x + 3)", "(x − 1)(x − 6)", "(x + 1)(x − 6)"], 1, "−2 × −3 = 6, −2 + −3 = −5."],
    ["(x + 1) adalah faktor x³ + kx² + 2. Nilai k = …", ["−1", "1", "3", "−3"], 2, "P(−1) = −1 + k + 2 = 0 → k = −1."],
    ["Sisa pembagian P(x) = 2x³ − x + 3 oleh (2x − 1) adalah…", ["11/4", "3", "5/2", "2"], 2, "Teorema sisa untuk pembagi (ax − b): sisa = P(b/a) = P(½) = 2·⅛ − ½ + 3 = 11/4."],
    ["Jumlah akar-akar x³ − 4x² + x + 6 = 0 adalah…", ["4", "−4", "6", "1"], 2, "−b/a = 4."],
    ["Hasil kali akar-akar 2x³ − 5x² + x − 8 = 0 adalah…", ["4", "−4", "8", "5/2"], 3, "−d/a = 8/2 = 4."],
    ["P(x) dibagi (x − 1) sisa 3, dibagi (x − 2) sisa 5. Sisa jika dibagi (x − 1)(x − 2) adalah…", ["2x + 1", "x + 2", "3x + 5", "2x − 1"], 3, "S(x) = ax + b: a + b = 3, 2a + b = 5 → a = 2, b = 1."],
    ["Akar-akar bulat x³ − 7x + 6 = 0 adalah…", ["1, 2, −3", "1, −2, 3", "−1, 2, 3", "1, 2, 3"], 3, "P(1) = 0, lalu x² + x − 6 = (x + 3)(x − 2)."]
  ],
  pairs: [
    ["Teorema sisa", "Teorema faktor", "Sisa: P(k) adalah sisa bagi (x − k). Faktor: jika P(k) = 0, maka (x − k) adalah faktor."],
    ["Derajat", "Koefisien utama", "Derajat = pangkat tertinggi; koefisien utama = koefisien suku berpangkat tertinggi."],
    ["Horner", "Bersusun", "Horner cepat untuk pembagi linear; bersusun berlaku untuk pembagi derajat berapa pun."],
    ["Akar", "Faktor", "k akar P(x) = 0 setara dengan (x − k) faktor P(x)."],
    ["Hasil bagi", "Sisa", "P(x) = pembagi × hasil bagi + sisa, derajat sisa lebih kecil dari pembagi."]
  ],
  sort: { prompt: "Bentuk ini termasuk polinomial?", cats: ["Polinomial", "Bukan polinomial"], items: [["3x⁴ − x + 2", 0], ["2/x + 1", 1], ["√x + 3", 1], ["x³ − √2 x", 0], ["7", 0], ["x⁻² + x", 1], ["(x − 1)(x + 4)", 0], ["2ˣ + 1", 1], ["½x² + πx", 0], ["|x| − 1", 1]] },
  terms: [["Polinomial", "Suku banyak dengan pangkat bilangan cacah"], ["Derajat", "Pangkat tertinggi variabel"], ["Koefisien", "Bilangan pengali tiap suku"], ["Suku tetap", "Suku tanpa variabel"], ["Horner", "Skema cepat menghitung nilai dan membagi polinomial"], ["Sisa", "Bagian yang tersisa dari pembagian polinomial"], ["Faktor", "Pembagi yang memberikan sisa nol"], ["Akar", "Nilai x yang membuat polinomial bernilai nol"], ["Vieta", "Hubungan akar dengan koefisien"], ["Hasil bagi", "Polinomial hasil pembagian"], ["Akar rasional", "Akar berbentuk p/q dari pembagi suku tetap dan koefisien utama"], ["Kubik", "Polinomial berderajat tiga"]],
  hots: [
    ["Kotak tanpa tutup dibuat dari karton 12 × 12 cm dengan memotong persegi x cm di tiap pojok. Volumenya V(x) = x(12 − 2x)². Domain x yang masuk akal adalah…", ["0 < x < 6", "0 < x < 12", "x > 0", "0 ≤ x ≤ 6"], "x harus positif dan 12 − 2x > 0 agar alas ada. Pada x = 0 atau 6 volume 0 (bukan kotak)."],
    ["P(x) berderajat 3 memiliki akar 1, 2, dan −3, serta P(0) = 12. Koefisien x³ dari P(x) adalah…", ["2", "−2", "1", "6"], "P(x) = a(x − 1)(x − 2)(x + 3). P(0) = a(−1)(−2)(3) = 6a = 12 → a = 2."],
    ["P(x) dibagi (x² − 1) bersisa 2x + 3. Sisa P(x) dibagi (x + 1) adalah…", ["1", "5", "−1", "3"], "P(x) = (x² − 1)H(x) + 2x + 3. P(−1) = 0 + (−2 + 3) = 1."],
    ["Persamaan x³ + px² + qx − 8 = 0 memiliki tiga akar yang membentuk barisan geometri dengan rasio 2. Akar tengahnya adalah…", ["2", "4", "1", "8"], "Hasil kali akar = 8 = (a/r)·a·(ar) = a³ → a = 2. Akar-akarnya 1, 2, 4."],
    ["Jika x³ − 3x + k habis dibagi (x − 1)², nilai k = …", ["2", "−2", "3", "0"], "Akar kembar di x = 1: P(1) = 1 − 3 + k = 0 → k = 2. Cek: x³ − 3x + 2 = (x − 1)²(x + 2) ✓."]
  ]
});

/* ---------------- 13. Matriks ---------------- */
MTK({
  id: "mmatriks", title: "Matriks", icon: "🔲", khas: "mkodemat",
  tagline: "Tabel angka yang bisa dihitung: dari sandi rahasia, grafika komputer, sampai sistem persamaan.",
  cards: [
    ["Pengertian & Ordo", "Matriks adalah susunan bilangan dalam baris dan kolom. Ordo m × n berarti m baris, n kolom. Jenis: persegi, identitas (I), nol, diagonal, segitiga.", "[[1, 2, 3], [4, 5, 6]] berordo 2 × 3."],
    ["Kesamaan & Transpos", "Dua matriks sama jika ordo dan elemen seletak sama. Transpos Aᵀ menukar baris menjadi kolom.", "Jika [[x, 2], [3, y]] = [[5, 2], [3, −1]] maka x = 5, y = −1."],
    ["Penjumlahan & Perkalian Skalar", "Dijumlahkan elemen seletak (ordo harus sama). kA mengalikan setiap elemen dengan k.", "2·[[1, −1], [0, 3]] = [[2, −2], [0, 6]]."],
    ["Perkalian Matriks", "A(m × n) × B(n × p) = C(m × p): elemen cᵢⱼ = baris i A dikali kolom j B. Syarat: kolom A = baris B. Umumnya AB ≠ BA.", "[[1, 2], [3, 4]] × [[0, 1], [1, 0]] = [[2, 1], [4, 3]]."],
    ["Determinan", "Untuk A = [[a, b], [c, d]]: det A = ad − bc. Ordo 3 × 3 memakai aturan Sarrus atau ekspansi kofaktor. det(AB) = det A · det B.", "det [[3, 1], [4, 2]] = 6 − 4 = 2."],
    ["Invers & Persamaan Matriks", "A⁻¹ = (1/det A)·[[d, −b], [−c, a]], ada jika det A ≠ 0 (matriks nonsingular). AX = B → X = A⁻¹B; XA = B → X = BA⁻¹.", "SPLDV dapat ditulis sebagai AX = B lalu diselesaikan dengan invers."]
  ],
  quiz: [
    ["Ordo matriks [[1, 0, 2], [3, 4, 5]] adalah…", ["2 × 3", "3 × 2", "2 × 2", "6"], 1, "2 baris, 3 kolom."],
    ["[[2, 1], [0, 3]] + [[1, −1], [4, 2]] = …", ["[[3, 0], [4, 5]]", "[[2, −1], [0, 6]]", "[[3, 2], [4, 5]]", "[[1, 2], [−4, 1]]"], 1, "Jumlahkan elemen seletak."],
    ["Determinan [[5, 2], [3, 4]] adalah…", ["14", "26", "20", "−14"], 1, "20 − 6 = 14."],
    ["Transpos dari [[1, 2], [3, 4]] adalah…", ["[[1, 3], [2, 4]]", "[[4, 3], [2, 1]]", "[[1, 2], [3, 4]]", "[[4, −2], [−3, 1]]"], 1, "Baris menjadi kolom."],
    ["[[1, 2], [0, 1]] × [[3], [4]] = …", ["[[11], [4]]", "[[3], [4]]", "[[7], [4]]", "[[11], [8]]"], 2, "Baris 1: 3 + 8 = 11; baris 2: 0 + 4 = 4."],
    ["Invers dari [[2, 1], [5, 3]] adalah…", ["[[3, −1], [−5, 2]]", "[[−3, 1], [5, −2]]", "[[2, −1], [−5, 3]]", "[[3, 1], [5, 2]]"], 2, "det = 6 − 5 = 1, tukar a dan d, negasikan b dan c."],
    ["Matriks [[k, 4], [2, 2]] singular jika k = …", ["4", "2", "8", "−4"], 2, "2k − 8 = 0 → k = 4."],
    ["Jika det A = 3 dan det B = −2 (ordo 2 × 2), maka det(AB) = …", ["−6", "1", "6", "−1"], 3, "det(AB) = det A · det B."],
    ["Jika A ordo 2 × 2 dan det A = 5, maka det(2A) = …", ["20", "10", "25", "40"], 3, "det(kA) = kⁿ det A = 4 × 5 = 20."],
    ["Agar perkalian A × B terdefinisi dengan A berordo 3 × 2, ordo B yang mungkin adalah…", ["2 × 4", "3 × 2", "3 × 3", "4 × 2"], 2, "Kolom A (2) harus sama dengan baris B."]
  ],
  pairs: [
    ["AB", "BA", "Perkalian matriks umumnya tidak komutatif: AB ≠ BA."],
    ["Singular", "Nonsingular", "Singular: det = 0, tidak punya invers. Nonsingular: det ≠ 0, punya invers."],
    ["Matriks identitas", "Matriks nol", "AI = IA = A; A + O = A."],
    ["AX = B", "XA = B", "AX = B → X = A⁻¹B; XA = B → X = BA⁻¹ (urutan perkalian penting)."],
    ["Baris", "Kolom", "Baris berjajar mendatar; kolom berjajar tegak."]
  ],
  sort: { prompt: "Perkalian ini (A berordo 2 × 3)…", cats: ["Terdefinisi", "Tidak terdefinisi"], items: [["A × B, B ordo 3 × 1", 0], ["A × B, B ordo 2 × 3", 1], ["A × Aᵀ", 0], ["A × A", 1], ["B × A, B ordo 4 × 2", 0], ["B × A, B ordo 3 × 3", 1], ["Aᵀ × A", 0], ["A × B, B ordo 2 × 2", 1], ["I₂ × A", 0], ["A × I₂", 1]] },
  terms: [["Matriks", "Susunan bilangan dalam baris dan kolom"], ["Ordo", "Ukuran matriks: banyak baris × banyak kolom"], ["Elemen", "Setiap bilangan di dalam matriks"], ["Transpos", "Matriks hasil menukar baris menjadi kolom"], ["Determinan", "Nilai skalar ad − bc untuk matriks 2 × 2"], ["Invers", "Matriks A⁻¹ dengan A·A⁻¹ = I"], ["Identitas", "Matriks persegi berdiagonal 1, lainnya 0"], ["Singular", "Matriks berdeterminan nol, tanpa invers"], ["Diagonal", "Matriks yang elemen di luar diagonal utamanya nol"], ["Kofaktor", "Minor yang diberi tanda plus atau minus"], ["Sarrus", "Aturan menghitung determinan ordo 3"], ["Adjoin", "Transpos matriks kofaktor, dipakai mencari invers"]],
  hots: [
    ["Sandi: setiap pasangan huruf (bernilai angka) dikalikan matriks A = [[2, 1], [1, 1]]. Pesan tersandi [[5], [3]]. Pesan aslinya adalah…", ["[[2], [1]]", "[[1], [2]]", "[[7], [8]]", "[[3], [2]]"], "AX = [[5], [3]] → X = A⁻¹·[[5], [3]], A⁻¹ = [[1, −1], [−1, 2]] → X = [[2], [1]]. Cek: 2·2 + 1 = 5, 2 + 1 = 3 ✓."],
    ["Untuk matriks persegi A dan B, pernyataan yang SELALU benar adalah…", ["(AB)ᵀ = BᵀAᵀ", "(A + B)² = A² + 2AB + B²", "AB = BA", "(AB)⁻¹ = A⁻¹B⁻¹"], "Transpos hasil kali membalik urutan. (A + B)² = A² + AB + BA + B², sama dengan opsi kedua hanya jika AB = BA. Invers hasil kali juga membalik urutan: B⁻¹A⁻¹."],
    ["Jika A² = A dan A memiliki invers, maka A = …", ["I (identitas)", "O (nol)", "−I", "Tidak dapat ditentukan"], "Kalikan A² = A dengan A⁻¹: A = I. A = O tidak punya invers."],
    ["SPLDV 2x + y = 5 dan 4x + 2y = 7 ditulis AX = B. Kesimpulan yang tepat adalah…", ["det A = 0, sistem tidak punya solusi tunggal (garis sejajar)", "det A = 0, solusinya x = 0, y = 0", "det A ≠ 0, solusi tunggal", "det A = 0, sistem punya tepat dua solusi"], "det [[2, 1], [4, 2]] = 0 sehingga invers tidak ada. Karena 7 ≠ 2 × 5, kedua garis sejajar dan tidak ada solusi."],
    ["Matriks rotasi R = [[0, −1], [1, 0]] memutar titik 90°. Matriks R⁴ adalah…", ["I", "R", "−I", "O"], "Empat kali rotasi 90° = 360°, kembali ke posisi semula: R⁴ = I. R² = −I (rotasi 180°)."]
  ]
});

/* ---------------- 14. Program Linear ---------------- */
MTK({
  id: "mproglin", title: "Program Linear", icon: "🏭", khas: "mpabrik",
  tagline: "Memaksimalkan untung dan meminimalkan biaya dengan sumber daya terbatas.",
  cards: [
    ["Pertidaksamaan Linear Dua Variabel", "ax + by ≤ c digambar dengan garis ax + by = c, lalu uji titik (misal (0, 0)) untuk menentukan daerah yang memenuhi.", "x + y ≤ 4: (0, 0) memenuhi, daerah di bawah garis."],
    ["Model Matematika", "Terjemahkan soal: variabel keputusan (x, y), kendala (pertidaksamaan dari batasan bahan, waktu, tempat), dan fungsi tujuan f(x, y) = px + qy.", "Roti A butuh 2 kg tepung, roti B 1 kg; tepung 40 kg → 2x + y ≤ 40."],
    ["Daerah Penyelesaian", "Irisan semua daerah kendala, termasuk syarat x ≥ 0, y ≥ 0 (tidak mungkin memproduksi negatif). Biasanya berbentuk poligon.", "Daerah berbentuk segi empat dengan 4 titik pojok."],
    ["Metode Titik Pojok", "Nilai optimum fungsi linear pada daerah poligon selalu dicapai di titik pojok. Hitung f di setiap titik pojok, pilih yang terbesar/terkecil.", "Titik pojok (0, 0), (20, 0), (10, 20), (0, 30)."],
    ["Metode Garis Selidik", "Gambar garis px + qy = k lalu geser sejajar. Titik terakhir yang disentuh saat bergeser menjauhi O memberi maksimum.", "Cepat bila gambar akurat."],
    ["Solusi Bulat & Tak Tunggal", "Jika variabel harus bulat (jumlah barang), periksa titik bulat terdekat. Jika garis selidik sejajar sisi daerah, optimum terjadi di sepanjang sisi itu (tak tunggal).", "Jumlah kursi tidak mungkin 12,5."]
  ],
  quiz: [
    ["Titik yang memenuhi 2x + y ≤ 6 adalah…", ["(1, 3)", "(3, 1)", "(2, 3)", "(4, 0)"], 1, "2 + 3 = 5 ≤ 6."],
    ["Nilai maksimum f = 3x + 2y pada titik pojok (0, 0), (4, 0), (2, 3), (0, 4) adalah…", ["12", "8", "13", "14"], 2, "f: 0, 12, 12, 8 → maksimum 12."],
    ["Daerah x ≥ 0, y ≥ 0, x + y ≤ 5 berbentuk…", ["Segitiga", "Persegi", "Lingkaran", "Trapesium"], 1, "Dibatasi tiga garis."],
    ["Pertidaksamaan untuk daerah di bawah garis melalui (4, 0) dan (0, 2) adalah…", ["x + 2y ≤ 4", "2x + y ≤ 4", "x + 2y ≥ 4", "x + y ≤ 4"], 2, "Garis x/4 + y/2 = 1 → x + 2y = 4; (0, 0) di bawah."],
    ["Titik potong x + y = 6 dan 2x + y = 8 adalah…", ["(2, 4)", "(4, 2)", "(3, 3)", "(6, 0)"], 2, "Kurangkan: x = 2, y = 4."],
    ["Pedagang punya modal Rp600.000 untuk membeli tas A (Rp30.000) dan B (Rp20.000). Kendala modal…", ["3x + 2y ≤ 60", "2x + 3y ≤ 60", "30x + 20y ≥ 600", "x + y ≤ 600"], 2, "30.000x + 20.000y ≤ 600.000, dibagi 10.000."],
    ["Nilai minimum f = 2x + 5y pada daerah dengan pojok (0, 4), (2, 1), (5, 0) adalah…", ["9", "10", "20", "20 dan 10"], 3, "f: 20, 9, 10 → minimum 9."],
    ["Jika fungsi tujuan f = 2x + 2y dan salah satu sisi daerah terletak pada garis x + y = 5, maka…", ["Nilai optimum bisa dicapai di banyak titik", "Tidak ada nilai maksimum", "Maksimum selalu di (0, 0)", "Maksimum selalu di sumbu-x"], 3, "Garis selidik sejajar sisi itu, sehingga semua titik di sisi tersebut bisa optimal."],
    ["Kendala ‘paling sedikit 10 unit’ ditulis…", ["x ≥ 10", "x ≤ 10", "x > 10", "x < 10"], 1, "Paling sedikit = minimal = ≥."],
    ["Mengapa syarat x ≥ 0 dan y ≥ 0 hampir selalu ada?", ["Banyak barang tidak mungkin negatif", "Agar grafik di kuadran III", "Agar nilai maksimum nol", "Agar daerahnya tak terbatas"], 1, "Variabel keputusan berupa jumlah nyata."]
  ],
  pairs: [
    ["Kendala", "Fungsi tujuan", "Kendala = batasan (pertidaksamaan); fungsi tujuan = yang dimaksimalkan/diminimalkan."],
    ["Titik pojok", "Garis selidik", "Dua metode mencari optimum: menguji semua pojok atau menggeser garis sejajar fungsi tujuan."],
    ["Maksimum", "Minimum", "Maksimum untuk untung/pendapatan; minimum untuk biaya/waktu."],
    ["Daerah layak", "Daerah tak layak", "Daerah layak memenuhi semua kendala; selain itu tak layak."],
    ["≤", "≥", "≤ untuk ‘paling banyak/tidak melebihi’; ≥ untuk ‘paling sedikit/minimal’."]
  ],
  sort: { prompt: "Frasa ini diterjemahkan menjadi…", cats: ["≤", "≥"], items: [["Paling banyak 50 unit", 0], ["Minimal 20 orang", 1], ["Tidak melebihi Rp1 juta", 0], ["Sekurang-kurangnya 8 jam", 1], ["Kapasitas gudang 300 karung", 0], ["Paling sedikit 3 kali", 1], ["Maksimal 40 penumpang", 0], ["Tidak kurang dari 100 kg", 1], ["Modal tersedia Rp500.000", 0], ["Kebutuhan gizi harian minimal 2.000 kalori", 1]] },
  terms: [["Program linear", "Metode mencari nilai optimum fungsi linear dengan kendala linear"], ["Kendala", "Batasan berupa pertidaksamaan linear"], ["Fungsi tujuan", "Fungsi yang ingin dimaksimalkan atau diminimalkan"], ["Titik pojok", "Titik sudut daerah penyelesaian"], ["Garis selidik", "Garis sejajar fungsi tujuan untuk mencari optimum"], ["Daerah layak", "Daerah yang memenuhi semua kendala"], ["Optimum", "Nilai terbaik: maksimum atau minimum"], ["Model", "Rumusan matematika dari masalah nyata"], ["Variabel keputusan", "Besaran yang dicari, misalnya banyak produk"], ["Uji titik", "Cara menentukan sisi garis yang memenuhi pertidaksamaan"], ["Maksimum", "Nilai terbesar fungsi tujuan"], ["Minimum", "Nilai terkecil fungsi tujuan"]],
  hots: [
    ["Daerah layak dibatasi x + y ≤ 10, x ≤ 6, x ≥ 0, y ≥ 0. Fungsi f = ax + y mencapai maksimum di titik (6, 4) saja jika…", ["a > 1", "a < 1", "a = 1", "a > 0"], "Pojok: (0, 0), (6, 0), (6, 4), (0, 10). f(6, 4) = 6a + 4 harus > f(0, 10) = 10 → a > 1, dan > f(6, 0) = 6a (selalu). Jika a = 1, (6, 4) dan (0, 10) sama-sama maksimum."],
    ["Perusahaan memaksimalkan untung f = 5x + 4y. Hasil titik pojok terbaik adalah (12,5; 7,5) padahal x dan y harus bulat. Sikap yang tepat…", ["Uji titik bulat di dekatnya yang masih memenuhi kendala", "Bulatkan ke atas menjadi (13, 8)", "Bulatkan ke bawah lalu pasti optimal", "Abaikan, jawab (12,5; 7,5)"], "Pembulatan ke atas bisa melanggar kendala; pembulatan ke bawah belum tentu optimal. Titik-titik bulat layak di sekitarnya harus diuji."],
    ["Pada program linear, nilai MAKSIMUM f = x + y TIDAK ada jika…", ["Daerah layak tidak terbatas ke kanan atas", "Daerah layak berbentuk segitiga", "Titik (0, 0) termasuk daerah layak", "Fungsi tujuan memiliki koefisien positif"], "Bila daerah tak terbatas ke arah kenaikan x + y, nilai f bisa terus bertambah tanpa batas."],
    ["Anak butuh minimal 8 unit vitamin A dan 12 unit vitamin B. Tablet I (2A, 2B) Rp500, tablet II (1A, 3B) Rp400. Biaya minimum adalah…", ["Rp2.300", "Rp1.600", "Rp3.000", "Rp2.000"], "Kendala 2x + y ≥ 8 dan 2x + 3y ≥ 12. Daerah layak tak terbatas ke atas, pojoknya (0, 8) → Rp3.200, (3, 2) → Rp1.500 + Rp800 = Rp2.300, (6, 0) → Rp3.000. Minimum Rp2.300 di titik potong kedua kendala."],
    ["Kendala 2x + 3y ≤ 12 dan x + y ≥ 6 dengan x, y ≥ 0. Daerah layaknya…", ["Hanya satu titik, yaitu (6, 0)", "Segitiga dengan pojok (0, 0), (6, 0), (0, 4)", "Kosong sama sekali", "Daerah tak terbatas"], "Jika x + y = 6 + t (t ≥ 0), maka 2x + 3y = 2(x + y) + y = 12 + 2t + y ≤ 12 memaksa t = 0 dan y = 0. Satu-satunya titik layak adalah (6, 0); gambar kedua garis bersinggungan di sana."],
  ]
});

/* ---------------- 15. Transformasi Geometri ---------------- */
MTK({
  id: "mtrans", title: "Transformasi Geometri", icon: "🪞", khas: "mcermin",
  tagline: "Geser, cerminkan, putar, perbesar: rahasia di balik animasi, batik, dan logo.",
  cards: [
    ["Translasi (Pergeseran)", "T = (a, b) menggeser setiap titik: (x, y) → (x + a, y + b). Bentuk dan ukuran tetap (isometri).", "A(2, 3) ditranslasi (−1, 4) → A′(1, 7)."],
    ["Refleksi (Pencerminan)", "Sumbu-x: (x, −y); sumbu-y: (−x, y); garis y = x: (y, x); y = −x: (−y, −x); garis x = h: (2h − x, y); garis y = k: (x, 2k − y); titik asal: (−x, −y).", "Pantulan di cermin datar: jarak benda = jarak bayangan."],
    ["Rotasi (Perputaran)", "Pusat O sebesar θ (berlawanan jarum jam positif): (x cos θ − y sin θ, x sin θ + y cos θ). Khusus 90°: (−y, x); 180°: (−x, −y); −90°: (y, −x).", "(3, 1) diputar 90° → (−1, 3)."],
    ["Dilatasi (Perkalian)", "[O, k]: (x, y) → (kx, ky). |k| > 1 diperbesar, |k| < 1 diperkecil, k < 0 terbalik. Luas bayangan = k² × luas semula.", "Segitiga luas 6 didilatasi k = 3 → luas 54."],
    ["Matriks Transformasi", "Transformasi linear dapat ditulis sebagai matriks M: bayangan = M × titik. Luas bayangan = |det M| × luas semula.", "Refleksi sumbu-x: M = [[1, 0], [0, −1]]."],
    ["Komposisi Transformasi", "Dua transformasi berturutan: matriks dikalikan dengan urutan terbalik (yang dikerjakan dulu di kanan). Dua refleksi pada garis sejajar = translasi; pada garis berpotongan = rotasi.", "Refleksi sumbu-x lalu sumbu-y = rotasi 180°."]
  ],
  quiz: [
    ["Bayangan A(3, −2) oleh translasi (4, 5) adalah…", ["(7, 3)", "(−1, −7)", "(7, −7)", "(12, −10)"], 1, "(3 + 4, −2 + 5)."],
    ["Bayangan (5, 2) oleh refleksi sumbu-y adalah…", ["(−5, 2)", "(5, −2)", "(−5, −2)", "(2, 5)"], 1, "(−x, y)."],
    ["Bayangan (2, 7) oleh refleksi garis y = x adalah…", ["(7, 2)", "(−7, −2)", "(−2, 7)", "(2, −7)"], 1, "(y, x)."],
    ["Bayangan (4, 1) oleh rotasi 90° berlawanan jarum jam pusat O adalah…", ["(−1, 4)", "(1, −4)", "(−4, −1)", "(1, 4)"], 2, "(−y, x)."],
    ["Bayangan (−3, 2) oleh dilatasi [O, −2] adalah…", ["(6, −4)", "(−6, 4)", "(−1, 0)", "(6, 4)"], 2, "(−2)(−3) = 6, (−2)(2) = −4."],
    ["Bayangan (1, 5) oleh refleksi garis x = 3 adalah…", ["(5, 5)", "(1, 1)", "(−5, 5)", "(4, 5)"], 2, "(2·3 − 1, 5)."],
    ["Persegi luas 9 didilatasi dengan k = 2. Luas bayangannya…", ["36", "18", "81", "11"], 2, "k² × 9 = 36."],
    ["Refleksi sumbu-x dilanjutkan refleksi sumbu-y setara dengan…", ["Rotasi 180° pusat O", "Translasi", "Rotasi 90°", "Refleksi y = x"], 3, "(x, y) → (x, −y) → (−x, −y)."],
    ["Bayangan garis y = 2x + 1 oleh translasi (0, 3) adalah…", ["y = 2x + 4", "y = 2x − 2", "y = 5x + 1", "y = 2x + 1"], 3, "Ganti y dengan y − 3: y − 3 = 2x + 1."],
    ["Matriks yang memetakan (x, y) ke (y, x) adalah…", ["[[0, 1], [1, 0]]", "[[1, 0], [0, 1]]", "[[0, −1], [1, 0]]", "[[−1, 0], [0, 1]]"], 3, "Baris 1 menghasilkan y, baris 2 menghasilkan x."]
  ],
  pairs: [
    ["Isometri", "Dilatasi", "Isometri (translasi, refleksi, rotasi) mempertahankan ukuran; dilatasi mengubah ukuran."],
    ["Refleksi y = x", "Refleksi y = −x", "y = x: (x, y) → (y, x). y = −x: (x, y) → (−y, −x)."],
    ["Rotasi 90°", "Rotasi −90°", "+90° (berlawanan jarum jam): (−y, x). −90° (searah jarum jam): (y, −x)."],
    ["k > 1", "0 < k < 1", "Faktor dilatasi lebih dari 1 memperbesar, antara 0 dan 1 memperkecil."],
    ["Refleksi dua garis sejajar", "Refleksi dua garis berpotongan", "Sejajar setara translasi (2 × jarak garis); berpotongan setara rotasi (2 × sudut antar garis)."]
  ],
  sort: { prompt: "Transformasi ini mempertahankan ukuran bangun?", cats: ["Ya (isometri)", "Tidak"], items: [["Translasi (3, −2)", 0], ["Dilatasi [O, 2]", 1], ["Refleksi sumbu-x", 0], ["Dilatasi [O, ½]", 1], ["Rotasi 45°", 0], ["Matriks [[2, 0], [0, 1]]", 1], ["Refleksi y = −x", 0], ["Dilatasi [O, 3]", 1], ["Rotasi 180°", 0], ["Dilatasi [O, −1]", 0]] },
  terms: [["Translasi", "Pergeseran setiap titik dengan arah dan jarak sama"], ["Refleksi", "Pencerminan terhadap garis atau titik"], ["Rotasi", "Perputaran terhadap titik pusat dengan sudut tertentu"], ["Dilatasi", "Perbesaran atau pengecilan dari titik pusat"], ["Bayangan", "Hasil transformasi suatu titik atau bangun"], ["Isometri", "Transformasi yang mempertahankan jarak"], ["Faktor skala", "Bilangan k pada dilatasi"], ["Komposisi", "Dua transformasi atau lebih yang dilakukan berurutan"], ["Pusat rotasi", "Titik tetap yang menjadi poros perputaran"], ["Sumbu cermin", "Garis tempat pencerminan dilakukan"], ["Simetri lipat", "Garis yang membagi bangun menjadi dua bagian kongruen"], ["Kongruen", "Bangun yang bentuk dan ukurannya sama"]],
  hots: [
    ["Titik A dicerminkan terhadap garis x = 1, lalu terhadap garis x = 4. Hasilnya setara dengan…", ["Translasi (6, 0)", "Translasi (3, 0)", "Translasi (5, 0)", "Rotasi 180°"], "Dua refleksi pada garis sejajar = translasi sejauh 2 × jarak garis = 2 × 3 = 6 ke arah garis kedua."],
    ["Segitiga luas 5 ditransformasi oleh matriks [[2, 1], [1, 3]]. Luas bayangannya…", ["25", "10", "30", "35"], "|det M| = 6 − 1 = 5. Luas = 5 × 5 = 25."],
    ["Titik P diputar 90° terhadap pusat (1, 1) dan menghasilkan (1, 4). Koordinat P adalah…", ["(4, 1)", "(−2, 1)", "(1, −2)", "(4, 4)"], "Rotasi 90°: P − pusat = (a, b) → (−b, a). Bayangan − pusat = (0, 3) = (−b, a) → a = 3, b = 0, jadi P = (4, 1)."],
    ["Garis 2x − y = 4 dirotasi 180° terhadap O. Bayangannya adalah…", ["2x − y = −4", "2x + y = 4", "−2x − y = 4", "2x − y = 4"], "(x, y) → (−x, −y): 2(−x) − (−y) = 4 → −2x + y = 4 → 2x − y = −4."],
    ["Transformasi ‘dilatasi [O, 2] lalu translasi (1, 0)’ dan ‘translasi (1, 0) lalu dilatasi [O, 2]’ untuk titik (3, 0) menghasilkan…", ["(7, 0) dan (8, 0): berbeda", "(8, 0) dan (7, 0): berbeda", "Keduanya (7, 0)", "Keduanya (8, 0)"], "Dilatasi dulu: (6, 0) + (1, 0) = (7, 0). Translasi dulu: (4, 0) × 2 = (8, 0). Urutan komposisi penting."]
  ]
});

/* ---------------- 16. Induksi Matematika ---------------- */
MTK({
  id: "minduksi", title: "Induksi Matematika", icon: "🧩", khas: "mdomino",
  tagline: "Membuktikan pernyataan untuk tak hingga banyak bilangan asli, seperti domino yang berjatuhan.",
  cards: [
    ["Mengapa Perlu Bukti?", "Mencoba beberapa nilai n tidak cukup. Contoh: n² + n + 41 prima untuk n = 0 sampai 39, tetapi gagal di n = 40. Induksi memberi bukti untuk SEMUA n.", "40² + 40 + 41 = 41²: bukan prima."],
    ["Prinsip Induksi", "Untuk membuktikan P(n) benar bagi semua n asli: (1) langkah dasar, buktikan P(1) benar; (2) langkah induktif, buktikan jika P(k) benar maka P(k + 1) benar.", "Seperti domino: yang pertama jatuh, dan setiap domino menjatuhkan berikutnya."],
    ["Hipotesis Induksi", "Asumsi bahwa P(k) benar. Kunci langkah induktif adalah MEMAKAI hipotesis ini untuk menunjukkan P(k + 1).", "Pada 1 + 2 + … + (k + 1), ganti 1 + … + k dengan k(k + 1)/2."],
    ["Induksi pada Deret", "Tulis P(k + 1) lengkap, pisahkan suku terakhir, gunakan hipotesis, lalu sederhanakan sampai sama dengan ruas kanan P(k + 1).", "1 + 3 + … + (2k + 1) = k² + 2k + 1 = (k + 1)²."],
    ["Induksi pada Keterbagian", "Untuk ‘habis dibagi m’: tulis P(k) sebagai bentuk = m·t, lalu nyatakan bentuk k + 1 sebagai kombinasi bentuk k dan kelipatan m.", "6ᵏ⁺¹ − 1 = 6(6ᵏ − 1) + 5."],
    ["Induksi pada Ketaksamaan", "Gunakan hipotesis lalu tunjukkan ruas yang bertambah tetap memenuhi ketaksamaan. Langkah dasar bisa dimulai dari n selain 1.", "2ⁿ > n² berlaku untuk n ≥ 5."]
  ],
  quiz: [
    ["Langkah pertama induksi matematika adalah…", ["Membuktikan P(1) benar", "Mengasumsikan P(k) benar", "Membuktikan P(k + 1)", "Menulis kesimpulan"], 1, "Langkah dasar."],
    ["Pada langkah induktif, kita mengasumsikan…", ["P(k) benar", "P(k + 1) benar", "P(1) salah", "P(n) benar untuk semua n"], 1, "Hipotesis induksi: P(k) benar."],
    ["Untuk P(n): 2 + 4 + … + 2n = n(n + 1), ruas kanan P(k + 1) adalah…", ["(k + 1)(k + 2)", "k(k + 1) + 2", "(k + 1)k", "(k + 2)(k + 3)"], 2, "Ganti n dengan k + 1."],
    ["Jika 1 + 2 + … + k = k(k + 1)/2, maka 1 + 2 + … + k + (k + 1) = …", ["(k + 1)(k + 2)/2", "k(k + 1)/2", "(k + 1)²/2", "k(k + 2)/2"], 2, "k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2."],
    ["Nilai 1 + 3 + 5 + … + 19 adalah…", ["100", "81", "121", "190"], 1, "10 suku ganjil: 10² = 100."],
    ["Pernyataan 4ⁿ − 1 habis dibagi…", ["3", "5", "4", "2 saja"], 2, "4 − 1 = 3, 16 − 1 = 15, 64 − 1 = 63: semuanya kelipatan 3."],
    ["Pada bukti 6ⁿ − 1 habis dibagi 5, bentuk 6ᵏ⁺¹ − 1 dapat ditulis…", ["6(6ᵏ − 1) + 5", "6ᵏ − 1 + 6", "5(6ᵏ) + 1", "6ᵏ⁺¹ − 6"], 3, "6·6ᵏ − 6 + 5."],
    ["Jika langkah dasar dilewati, maka bukti induksi…", ["Tidak sah", "Tetap sah", "Sah jika langkah induktif benar", "Sah untuk n genap"], 2, "Tanpa domino pertama jatuh, tidak ada yang jatuh."],
    ["Ketaksamaan 2ⁿ > n² benar untuk n ≥ …", ["5", "1", "3", "4"], 3, "n = 4: 16 = 16 belum ‘>’; n = 5: 32 > 25."],
    ["Banyak diagonal segi-n adalah n(n − 3)/2. Untuk n = 8, banyak diagonal…", ["20", "28", "24", "16"], 2, "8 × 5/2 = 20."]
  ],
  pairs: [
    ["Langkah dasar", "Langkah induktif", "Dasar: buktikan P(1). Induktif: buktikan P(k) ⇒ P(k + 1)."],
    ["Hipotesis induksi", "Kesimpulan", "Hipotesis: anggapan P(k) benar. Kesimpulan: P(n) benar untuk semua n asli."],
    ["Contoh", "Bukti", "Contoh hanya menunjukkan kasus tertentu; bukti berlaku untuk semua kasus."],
    ["Induksi deret", "Induksi keterbagian", "Deret: tambahkan suku berikutnya. Keterbagian: tulis bentuk k + 1 sebagai kelipatan pembagi."],
    ["P(k)", "P(k + 1)", "P(k) diasumsikan; P(k + 1) yang harus dibuktikan."]
  ],
  sort: { prompt: "Pada bukti induksi, ini termasuk…", cats: ["Langkah dasar", "Langkah induktif"], items: [["Menghitung kedua ruas saat n = 1", 0], ["Mengandaikan P(k) benar", 1], ["Menunjukkan 1 = 1(2)/2", 0], ["Menulis ruas kiri P(k + 1)", 1], ["Memeriksa 6¹ − 1 = 5", 0], ["Mengganti jumlah k suku dengan rumus hipotesis", 1], ["Memeriksa 2⁵ > 5²", 0], ["Memfaktorkan (k + 1) dari hasil penjumlahan", 1]] },
  terms: [["Induksi", "Metode bukti untuk semua bilangan asli"], ["Langkah dasar", "Bukti bahwa P(1) atau P(n₀) benar"], ["Langkah induktif", "Bukti bahwa P(k) benar mengakibatkan P(k + 1) benar"], ["Hipotesis", "Asumsi bahwa P(k) benar"], ["Bilangan asli", "Bilangan 1, 2, 3, dan seterusnya"], ["Keterbagian", "Sifat habis dibagi suatu bilangan"], ["Ketaksamaan", "Pernyataan dengan tanda < atau >"], ["Deret", "Jumlah suku-suku barisan"], ["Kontraposisi", "Bentuk ~q ⇒ ~p yang setara dengan p ⇒ q"], ["Domino", "Analogi induksi: satu jatuh menjatuhkan berikutnya"], ["Rekursif", "Definisi suku berdasarkan suku sebelumnya"], ["Kesimpulan", "Pernyataan akhir bahwa P(n) benar untuk semua n"]],
  hots: [
    ["Seorang siswa ‘membuktikan’ bahwa semua kuda berwarna sama dengan induksi pada banyak kuda n. Langkah induktif gagal di…", ["Peralihan dari n = 1 ke n = 2", "Langkah dasar n = 1", "Semua langkah, karena kuda tidak bisa dihitung", "Peralihan dari n = 99 ke n = 100"], "Argumen ‘dua kelompok yang beririsan’ membutuhkan irisan tak kosong. Untuk n + 1 = 2, kelompok {kuda 1} dan {kuda 2} tidak beririsan, sehingga rantai domino putus di langkah pertama."],
    ["P(n): 1 + 2 + … + n = (n² + n + 2)/2. Langkah induktif ternyata BERHASIL. Kesimpulan yang tepat…", ["P(n) salah, karena langkah dasar P(1) gagal: 1 ≠ 2", "P(n) benar untuk semua n karena langkah induktif berhasil", "P(n) benar mulai n = 2", "P(n) benar untuk n genap"], "P(1): ruas kanan (1 + 1 + 2)/2 = 2 ≠ 1. Langkah induktif berhasil tidak cukup tanpa langkah dasar; faktanya rumus selalu meleset 1."],
    ["Untuk membuktikan 3ⁿ > 2n + 1 bagi n ≥ 2, langkah induktif yang tepat dari 3ᵏ > 2k + 1 adalah…", ["3ᵏ⁺¹ = 3·3ᵏ > 6k + 3 > 2k + 3", "3ᵏ⁺¹ = 3ᵏ + 1 > 2k + 2", "3ᵏ⁺¹ > 2k + 1 + 3", "3ᵏ⁺¹ = 3ᵏ⁺¹, jadi benar"], "Kalikan hipotesis dengan 3: 3ᵏ⁺¹ > 6k + 3, dan 6k + 3 > 2(k + 1) + 1 = 2k + 3 untuk k ≥ 1."],
    ["Barisan a₁ = 1, aₙ₊₁ = 2aₙ + 1. Rumus eksplisit yang dapat dibuktikan dengan induksi adalah…", ["aₙ = 2ⁿ − 1", "aₙ = 2n − 1", "aₙ = 2ⁿ + 1", "aₙ = n²"], "Suku-suku: 1, 3, 7, 15 = 2ⁿ − 1. Induksi: aₖ₊₁ = 2(2ᵏ − 1) + 1 = 2ᵏ⁺¹ − 1 ✓. Rumus 2n − 1 cocok untuk dua suku pertama saja."],
    ["Pada bukti ‘n³ − n habis dibagi 6’, fakta yang paling membantu di langkah induktif adalah…", ["(k + 1)³ − (k + 1) = (k³ − k) + 3k(k + 1), dan k(k + 1) selalu genap", "(k + 1)³ = k³ + 1", "6 = 2 × 3 sehingga cukup cek genap", "k³ − k selalu ganjil"], "Selisihnya 3k(k + 1); karena k(k + 1) hasil kali dua bilangan berurutan (genap), 3k(k + 1) kelipatan 6."]
  ]
});
