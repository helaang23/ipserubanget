/* =========================================================
   IPSeru! — MATEMATIKA (bagian 3: Kelas XI–XII & Tingkat Lanjut)
   ========================================================= */

/* ---------------- 17. Limit Fungsi ---------------- */
MTK({
  id: "mlimit", title: "Limit Fungsi", icon: "🔭", khas: "mteleskop",
  tagline: "Nilai yang DIDEKATI, bukan yang dicapai: fondasi kalkulus.",
  cards: [
    ["Makna Limit", "lim(x→a) f(x) = L berarti nilai f(x) makin dekat ke L ketika x makin dekat ke a (dari kiri dan kanan). Nilai f(a) sendiri boleh tidak ada.", "f(x) = (x² − 1)/(x − 1) tidak terdefinisi di x = 1, tetapi limitnya 2."],
    ["Limit Kiri & Kanan", "Limit ada jika limit kiri = limit kanan. Fungsi tangga atau fungsi dengan ‘loncatan’ bisa tidak memiliki limit di titik loncatan.", "lim(x→0) |x|/x tidak ada: kiri −1, kanan 1."],
    ["Substitusi Langsung", "Jika f kontinu di a (polinomial, rasional dengan penyebut ≠ 0), limit = f(a).", "lim(x→2) (x² + 3x) = 10."],
    ["Bentuk Tak Tentu 0/0", "Faktorkan lalu coret faktor yang membuat nol, atau kalikan sekawan untuk bentuk akar. Bisa juga dengan aturan L’Hôpital (turunan pembilang/penyebut).", "lim(x→3) (x² − 9)/(x − 3) = lim (x + 3) = 6."],
    ["Limit di Tak Hingga", "Bagi dengan pangkat tertinggi penyebut. Derajat pembilang < penyebut → 0; sama → perbandingan koefisien utama; lebih besar → ±∞.", "lim(x→∞) (3x² + 1)/(2x² − x) = 3/2."],
    ["Limit Trigonometri", "lim(x→0) sin x / x = 1 dan lim(x→0) tan x / x = 1 (x dalam radian). Turunannya: lim sin(ax)/(bx) = a/b.", "lim(x→0) sin 4x / 2x = 2."]
  ],
  quiz: [
    ["lim(x→3) (2x + 5) = …", ["11", "8", "6", "Tidak ada"], 1, "Substitusi: 6 + 5."],
    ["lim(x→2) (x² − 4)/(x − 2) = …", ["4", "0", "2", "Tidak ada"], 1, "(x + 2) → 4."],
    ["lim(x→∞) (5x + 1)/(2x − 3) = …", ["5/2", "0", "∞", "−1/3"], 1, "Derajat sama: 5/2."],
    ["lim(x→1) (x² + 2x − 3)/(x − 1) = …", ["4", "0", "2", "−3"], 2, "(x + 3)(x − 1)/(x − 1) → 4."],
    ["lim(x→∞) (x + 1)/(x² + 5) = …", ["0", "1", "∞", "1/5"], 2, "Derajat pembilang lebih kecil."],
    ["lim(x→0) sin 3x / x = …", ["3", "1", "0", "1/3"], 2, "a/b = 3/1."],
    ["lim(x→4) (√x − 2)/(x − 4) = …", ["1/4", "1/2", "0", "4"], 3, "Sekawan: 1/(√x + 2) → 1/4."],
    ["lim(x→∞) (√(x² + 6x) − x) = …", ["3", "6", "0", "∞"], 3, "b/(2√a) = 6/2 = 3."],
    ["lim(x→0) (1 − cos x)/x² = …", ["1/2", "0", "1", "2"], 3, "1 − cos x = 2 sin²(x/2), sehingga limit = 2 × (1/2)² = 1/2."],
    ["Jika lim(x→2) (x² + ax − 6)/(x − 2) ada, nilai a = …", ["1", "−1", "3", "2"], 3, "Pembilang harus 0 di x = 2: 4 + 2a − 6 = 0 → a = 1."]
  ],
  pairs: [
    ["Limit", "Nilai fungsi", "Limit = nilai yang didekati; nilai fungsi f(a) = nilai tepat di a. Keduanya bisa berbeda atau salah satunya tidak ada."],
    ["0/0", "c/0", "0/0 tak tentu (perlu diolah); c/0 dengan c ≠ 0 menuju tak hingga."],
    ["Limit kiri", "Limit kanan", "Didekati dari nilai lebih kecil vs lebih besar; limit ada jika keduanya sama."],
    ["Faktorisasi", "Kali sekawan", "Faktorisasi untuk bentuk polinomial; kali sekawan untuk bentuk akar."],
    ["Kontinu", "Diskontinu", "Kontinu: limit = nilai fungsi (grafik tanpa putus). Diskontinu: ada lubang atau loncatan."]
  ],
  sort: { prompt: "Hasil limit x → ∞ dari bentuk ini…", cats: ["Nol", "Bilangan tak nol", "Tak hingga"], items: [["(2x + 1)/(x² − 3)", 0], ["(4x² − x)/(2x² + 5)", 1], ["(x³ + 1)/(x² − 2)", 2], ["5/(x + 1)", 0], ["(3x − 2)/(6x + 1)", 1], ["(x² + x)/(x + 7)", 2], ["(1 − x)/(2 + x)", 1], ["x/(x² + 1)", 0], ["√(x² + 1)/x", 1], ["(2x⁴)/(x³ − 1)", 2]] },
  terms: [["Limit", "Nilai yang didekati fungsi saat x mendekati suatu bilangan"], ["Tak tentu", "Bentuk 0/0 atau ∞/∞ yang perlu diolah"], ["Kontinu", "Fungsi tanpa putus: limit sama dengan nilai fungsi"], ["Diskontinu", "Fungsi yang terputus di suatu titik"], ["Sekawan", "Bentuk a − √b untuk a + √b, dipakai merasionalkan"], ["Asimtot", "Garis yang didekati grafik"], ["Limit kiri", "Limit saat x mendekati dari nilai yang lebih kecil"], ["Limit kanan", "Limit saat x mendekati dari nilai yang lebih besar"], ["Tak hingga", "Keadaan nilai yang bertambah tanpa batas"], ["L'Hopital", "Aturan limit 0/0 dengan menurunkan pembilang dan penyebut"], ["Radian", "Satuan sudut yang wajib dipakai pada limit trigonometri"], ["Substitusi", "Mengganti x langsung dengan nilai yang didekati"]],
  hots: [
    ["Tabel: f(1,9) = 3,9; f(1,99) = 3,99; f(2,01) = 4,01; f(2,1) = 4,1, dan f(2) = 7. Pernyataan yang BENAR adalah…", ["lim(x→2) f(x) = 4 tetapi f tidak kontinu di x = 2", "lim(x→2) f(x) = 7", "Limit tidak ada karena f(2) ≠ 4", "f kontinu di x = 2"], "Limit hanya peduli nilai di SEKITAR 2 (kiri dan kanan mendekati 4). Karena f(2) = 7 ≠ 4, fungsi diskontinu (ada ‘lubang yang ditambal’ di tempat lain)."],
    ["lim(x→0) (√(1 + x) − √(1 − x))/x = …", ["1", "0", "2", "1/2"], "Kali sekawan: ((1 + x) − (1 − x))/(x(√(1 + x) + √(1 − x))) = 2/(√(1 + x) + √(1 − x)) → 2/2 = 1."],
    ["Fungsi f(x) = (x² − 4)/(x − 2) untuk x ≠ 2 dan f(2) = k. Agar f kontinu di x = 2, nilai k = …", ["4", "0", "2", "Tidak ada nilai k"], "lim(x→2) f(x) = lim (x + 2) = 4. Kontinu bila f(2) = limit, jadi k = 4."],
    ["Banyak bakteri N(t) = 1000·(5t + 2)/(t + 1) untuk t jam. Dalam jangka sangat panjang, banyak bakteri mendekati…", ["5.000", "2.000", "1.000", "Tak terbatas"], "lim(t→∞) (5t + 2)/(t + 1) = 5, jadi N → 5.000. Populasi mendekati daya dukung lingkungan."],
    ["lim(x→0) (tan 2x − sin 2x)/x³ = …", ["4", "0", "8", "2"], "tan 2x − sin 2x = tan 2x(1 − cos 2x) = tan 2x · 2 sin²x. Limit = (2x)(2x²)/x³ = 4."]
  ]
});

/* ---------------- 18. Turunan ---------------- */
MTK({
  id: "mturunan", title: "Turunan (Diferensial)", icon: "🎢", khas: "mcoaster",
  tagline: "Laju perubahan sesaat: kecepatan, kemiringan lintasan, dan biaya produksi optimum.",
  cards: [
    ["Definisi Turunan", "f′(x) = lim(h→0) (f(x + h) − f(x))/h: kemiringan garis singgung grafik di titik x, atau laju perubahan sesaat.", "Posisi s(t), kecepatan v = s′(t), percepatan a = v′(t)."],
    ["Aturan Dasar", "(c)′ = 0; (xⁿ)′ = nxⁿ⁻¹; (cf)′ = cf′; (f ± g)′ = f′ ± g′. Trigonometri: (sin x)′ = cos x, (cos x)′ = −sin x.", "(3x⁴ − 2x + 7)′ = 12x³ − 2."],
    ["Aturan Perkalian, Pembagian, Rantai", "(uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v²; aturan rantai: (f(g(x)))′ = f′(g(x))·g′(x).", "((2x + 1)⁵)′ = 5(2x + 1)⁴ · 2."],
    ["Garis Singgung", "Gradien di x = a adalah m = f′(a). Persamaan garis singgung: y − f(a) = f′(a)(x − a).", "y = x² di x = 3: m = 6, garis y = 6x − 9."],
    ["Naik, Turun & Stasioner", "f′(x) > 0 fungsi naik, f′(x) < 0 turun, f′(x) = 0 titik stasioner. Uji turunan kedua: f″ < 0 maksimum, f″ > 0 minimum, f″ = 0 kemungkinan titik belok.", "f(x) = x³ − 3x: stasioner di x = ±1."],
    ["Optimasi", "Nyatakan besaran yang dioptimalkan sebagai fungsi satu variabel, turunkan, samakan dengan nol, lalu periksa batas domain.", "Luas maksimum persegi panjang berkeliling tetap adalah persegi."]
  ],
  quiz: [
    ["Turunan f(x) = 4x³ adalah…", ["12x²", "4x²", "12x³", "x⁴"], 1, "3 × 4x²."],
    ["Jika f(x) = x² − 5x + 2, maka f′(3) = …", ["1", "−4", "6", "11"], 1, "f′(x) = 2x − 5 → 1."],
    ["Turunan f(x) = 7 adalah…", ["0", "7", "7x", "1"], 1, "Turunan konstanta nol."],
    ["Gradien garis singgung y = x³ di x = 2 adalah…", ["12", "8", "6", "4"], 2, "3x² = 12."],
    ["Turunan (2x + 3)⁴ adalah…", ["8(2x + 3)³", "4(2x + 3)³", "(2x + 3)³", "8x(2x + 3)³"], 2, "Aturan rantai: 4(2x + 3)³ · 2."],
    ["f(x) = x³ − 12x naik pada interval…", ["x < −2 atau x > 2", "−2 < x < 2", "x > 0", "x < 2"], 2, "f′ = 3x² − 12 > 0 → |x| > 2."],
    ["Nilai maksimum f(x) = −x² + 8x − 10 adalah…", ["6", "4", "10", "−10"], 2, "f′ = 0 di x = 4, f(4) = 6."],
    ["Turunan f(x) = x·sin x adalah…", ["sin x + x cos x", "cos x", "x cos x", "sin x − x cos x"], 3, "Aturan perkalian."],
    ["Posisi benda s(t) = t³ − 6t² + 9t. Benda diam sesaat pada t = …", ["1 dan 3", "0 dan 3", "2", "3 saja"], 3, "v = 3t² − 12t + 9 = 3(t − 1)(t − 3)."],
    ["Persamaan garis singgung y = x² + 1 di titik (1, 2) adalah…", ["y = 2x", "y = 2x + 2", "y = x + 1", "y = 2x − 1"], 3, "m = 2: y − 2 = 2(x − 1)."]
  ],
  pairs: [
    ["f′(x) > 0", "f′(x) < 0", "Turunan positif: fungsi naik; negatif: turun."],
    ["Maksimum lokal", "Minimum lokal", "Maksimum: f′ berubah dari + ke − (f″ < 0). Minimum: dari − ke + (f″ > 0)."],
    ["Kecepatan", "Percepatan", "Kecepatan = turunan posisi; percepatan = turunan kecepatan."],
    ["Aturan rantai", "Aturan perkalian", "Rantai untuk fungsi bersusun f(g(x)); perkalian untuk u(x)·v(x)."],
    ["Titik stasioner", "Titik belok", "Stasioner: f′ = 0. Titik belok: kecekungan berubah (f″ berganti tanda)."]
  ],
  sort: { prompt: "Di x = 1, fungsi ini…", cats: ["Naik", "Turun", "Stasioner"], items: [["f(x) = x²", 0], ["f(x) = −3x + 4", 1], ["f(x) = x² − 2x", 2], ["f(x) = x³", 0], ["f(x) = 5 − x²", 1], ["f(x) = x³ − 3x", 2], ["f(x) = 2x + 1", 0], ["f(x) = 1/x", 1], ["f(x) = (x − 1)²", 2], ["f(x) = √x", 0]] },
  terms: [["Turunan", "Laju perubahan sesaat suatu fungsi"], ["Gradien", "Kemiringan garis singgung"], ["Garis singgung", "Garis yang menyentuh kurva di satu titik dengan kemiringan sama"], ["Stasioner", "Titik dengan turunan pertama nol"], ["Maksimum", "Nilai tertinggi fungsi pada suatu daerah"], ["Minimum", "Nilai terendah fungsi pada suatu daerah"], ["Titik belok", "Titik tempat kecekungan grafik berubah"], ["Aturan rantai", "Cara menurunkan fungsi bersusun"], ["Optimasi", "Mencari nilai terbaik dengan turunan"], ["Kecepatan", "Turunan posisi terhadap waktu"], ["Percepatan", "Turunan kecepatan terhadap waktu"], ["Diferensial", "Nama lain kalkulus turunan"]],
  hots: [
    ["Biaya produksi x unit: B(x) = x² − 40x + 500 (ribu rupiah). Jumlah produksi agar biaya per unit B(x)/x minimum adalah…", ["Sekitar 22 unit", "20 unit", "40 unit", "500 unit"], "Biaya per unit C(x) = x − 40 + 500/x. C′(x) = 1 − 500/x² = 0 → x = √500 ≈ 22,4. Meminimalkan B(x) sendiri (x = 20) bukan yang ditanya."],
    ["Grafik f′(x) memotong sumbu-x di x = −1 (dari positif ke negatif) dan x = 3 (dari negatif ke positif). Pernyataan yang BENAR tentang f adalah…", ["f maksimum lokal di x = −1 dan minimum lokal di x = 3", "f minimum di x = −1 dan maksimum di x = 3", "f naik pada −1 < x < 3", "f memotong sumbu-x di −1 dan 3"], "Yang diberikan grafik TURUNAN. f′ berubah + ke − di −1 → maksimum; − ke + di 3 → minimum. Akar f′ bukan akar f."],
    ["Tangki berbentuk kerucut terbalik diisi air dengan debit tetap. Laju naiknya permukaan air…", ["Makin lambat seiring air makin tinggi", "Konstan", "Makin cepat seiring air makin tinggi", "Nol"], "V = ⅓πr²h dengan r sebanding h, sehingga V ∝ h³ dan dV/dt = k·h²·dh/dt. Dengan dV/dt tetap, dh/dt ∝ 1/h² mengecil."],
    ["Jendela berbentuk persegi panjang dengan setengah lingkaran di atasnya berkeliling tetap. Agar luas kaca maksimum, lebar jendela dibanding tinggi bagian persegi panjangnya…", ["2 : 1", "1 : 1", "1 : 2", "π : 2"], "Misal lebar 2r, tinggi h: keliling 2r + 2h + πr tetap. L = 2rh + ½πr². Optimasi memberi h = r, jadi lebar : tinggi = 2r : r = 2 : 1 (soal klasik ‘jendela Norman’)."],
    ["Jika f(x) = x³ + ax² + bx mencapai titik stasioner di x = 1 dan x = 3, maka nilai a + b = …", ["3", "−6", "9", "15"], "f′(x) = 3x² + 2ax + b = 3(x − 1)(x − 3) = 3x² − 12x + 9 → a = −6, b = 9. a + b = 3."]
  ]
});

/* ---------------- 19. Integral ---------------- */
MTK({
  id: "mintegral", title: "Integral", icon: "🏞️", khas: "mpetak",
  tagline: "Kebalikan turunan: menghitung luas lahan melengkung, volume tangki, dan jarak tempuh.",
  cards: [
    ["Integral Tak Tentu", "Antiturunan: ∫f(x) dx = F(x) + C dengan F′(x) = f(x). ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1). Konstanta C muncul karena turunan konstanta nol.", "∫(6x² + 4) dx = 2x³ + 4x + C."],
    ["Integral Trigonometri & Substitusi", "∫sin x dx = −cos x + C; ∫cos x dx = sin x + C. Substitusi u = g(x) untuk bentuk ∫f(g(x))g′(x) dx.", "∫2x(x² + 1)³ dx = (x² + 1)⁴/4 + C."],
    ["Integral Tentu", "Teorema dasar kalkulus: ∫ₐᵇ f(x) dx = F(b) − F(a). Integral tentu menghasilkan bilangan (luas bertanda).", "∫₀² 3x² dx = 8."],
    ["Luas di Bawah Kurva", "Luas = ∫|f(x)| dx. Bagian di bawah sumbu-x bernilai negatif pada integral, jadi luasnya harus dihitung per bagian dan diambil mutlak.", "∫₀^{2π} sin x dx = 0, padahal luasnya 4."],
    ["Luas Antara Dua Kurva", "L = ∫ₐᵇ (atas − bawah) dx, dengan a, b titik potong kedua kurva.", "y = x dan y = x²: L = ∫₀¹ (x − x²) dx = 1/6."],
    ["Volume Benda Putar", "Diputar mengelilingi sumbu-x: V = π∫ₐᵇ y² dx. Antara dua kurva: V = π∫(y₁² − y₂²) dx.", "y = x, 0 ≤ x ≤ 3 diputar: V = 9π (kerucut)."]
  ],
  quiz: [
    ["∫ 4x³ dx = …", ["x⁴ + C", "12x² + C", "4x⁴ + C", "x⁴"], 1, "4 · x⁴/4."],
    ["∫ (2x + 3) dx = …", ["x² + 3x + C", "2 + C", "x² + 3 + C", "2x² + 3x + C"], 1, "x² + 3x + C."],
    ["∫₁³ 2x dx = …", ["8", "9", "4", "6"], 1, "[x²]₁³ = 9 − 1."],
    ["∫₀² (3x² − 2x) dx = …", ["4", "8", "6", "12"], 2, "[x³ − x²]₀² = 8 − 4."],
    ["Luas daerah antara y = x² dan sumbu-x dari x = 0 sampai x = 3 adalah…", ["9", "27", "3", "6"], 2, "x³/3 di 3 = 9."],
    ["Jika F′(x) = 6x − 2 dan F(1) = 5, maka F(x) = …", ["3x² − 2x + 4", "3x² − 2x + 5", "6x² − 2x + 1", "3x² − 2x"], 2, "3x² − 2x + C, F(1) = 1 + C = 5 → C = 4."],
    ["∫ cos x dx = …", ["sin x + C", "−sin x + C", "cos x + C", "−cos x + C"], 2, "Turunan sin x = cos x."],
    ["Luas daerah antara y = 4 − x² dan sumbu-x adalah…", ["32/3", "16/3", "8", "64/3"], 3, "∫₋₂² (4 − x²) dx = 16 − 16/3 = 32/3."],
    ["∫ 2x(x² + 1)⁴ dx = …", ["(x² + 1)⁵/5 + C", "(x² + 1)⁵ + C", "2(x² + 1)⁵/5 + C", "x²(x² + 1)⁵ + C"], 3, "Substitusi u = x² + 1, du = 2x dx."],
    ["Kecepatan v(t) = 3t² m/s. Jarak tempuh dari t = 0 sampai t = 2 adalah…", ["8 m", "12 m", "6 m", "4 m"], 3, "∫₀² 3t² dt = 8."]
  ],
  pairs: [
    ["Integral tak tentu", "Integral tentu", "Tak tentu menghasilkan fungsi + C; tentu menghasilkan bilangan."],
    ["Turunan", "Integral", "Integral adalah antiturunan; keduanya proses yang saling membalik."],
    ["Luas", "Nilai integral", "Nilai integral bisa negatif/nol (luas bertanda); luas selalu positif."],
    ["Metode cakram", "Luas antara kurva", "Cakram: V = π∫y² dx (volume). Antara kurva: L = ∫(atas − bawah) dx (luas)."],
    ["Konstanta C", "Batas integrasi", "C muncul pada integral tak tentu; batas a dan b dipakai pada integral tentu."]
  ],
  sort: { prompt: "Nilai integral ini…", cats: ["Positif", "Negatif", "Nol"], items: [["∫₀¹ x dx", 0], ["∫₀¹ (−x) dx", 1], ["∫₋₁¹ x dx", 2], ["∫₀² x² dx", 0], ["∫₁² (x − 3) dx", 1], ["∫₋₁¹ x³ dx", 2], ["∫₀^π sin x dx", 0], ["∫₀¹ (x² − 1) dx", 1], ["∫₀^{2π} sin x dx", 2], ["∫₂³ 5 dx", 0]] },
  terms: [["Integral", "Proses kebalikan turunan atau penjumlahan luas"], ["Antiturunan", "Fungsi yang turunannya adalah fungsi semula"], ["Konstanta integrasi", "Bilangan C pada integral tak tentu"], ["Batas atas", "Nilai b pada integral tentu dari a ke b"], ["Batas bawah", "Nilai a pada integral tentu dari a ke b"], ["Integran", "Fungsi yang diintegralkan"], ["Substitusi", "Teknik mengganti variabel u = g(x)"], ["Integral parsial", "Teknik ∫u dv = uv − ∫v du"], ["Luas daerah", "Besar daerah yang dibatasi kurva, selalu positif"], ["Volume putar", "Volume benda hasil memutar daerah mengelilingi sumbu"], ["Riemann", "Jumlah luas persegi panjang yang mendekati integral"], ["Teorema dasar", "Hubungan integral tentu dengan antiturunan: F(b) − F(a)"]],
  hots: [
    ["Siswa menghitung luas daerah antara y = x³ dan sumbu-x dari x = −2 sampai x = 2 sebagai ∫₋₂² x³ dx = 0. Luas yang benar adalah…", ["8", "0", "4", "16"], "Bagian di kiri bernilai negatif dan menghapus bagian kanan. Luas = 2 × ∫₀² x³ dx = 2 × 4 = 8."],
    ["Jika ∫₀³ f(x) dx = 7 dan ∫₀⁵ f(x) dx = 12, maka ∫₃⁵ (2f(x) + 1) dx = …", ["12", "10", "11", "24"], "∫₃⁵ f = 12 − 7 = 5. Maka 2·5 + ∫₃⁵ 1 dx = 10 + 2 = 12."],
    ["Grafik kecepatan mobil: 0–10 s naik linear dari 0 ke 20 m/s, lalu konstan 20 m/s sampai t = 30 s. Jarak tempuh total adalah…", ["500 m", "600 m", "400 m", "300 m"], "Jarak = luas di bawah grafik v–t: segitiga ½ × 10 × 20 = 100, persegi panjang 20 × 20 = 400. Total 500 m."],
    ["Daerah di antara y = √x, sumbu-x, dan x = 4 diputar mengelilingi sumbu-x. Volumenya adalah…", ["8π", "16π/3", "4π", "16π"], "V = π∫₀⁴ (√x)² dx = π∫₀⁴ x dx = π · 8 = 8π."],
    ["Fungsi f memenuhi f′(x) = 2x dan grafiknya melalui (2, 1). Titik potong grafik f dengan sumbu-y adalah…", ["(0, −3)", "(0, 1)", "(0, 4)", "(0, 0)"], "f(x) = x² + C, f(2) = 4 + C = 1 → C = −3. Titik potong sumbu-y: (0, −3)."]
  ]
});

/* ---------------- 20. Logika Matematika ---------------- */
MTK({
  id: "mlogika", title: "Logika Matematika", icon: "🔌", khas: "msaklar",
  tagline: "Menalar dengan benar: dari rangkaian saklar listrik sampai pembuktian dan debat.",
  cards: [
    ["Pernyataan", "Kalimat yang bernilai benar (B) atau salah (S), tidak keduanya. Kalimat tanya, perintah, dan kalimat terbuka (memuat variabel) bukan pernyataan.", "‘7 bilangan prima’ pernyataan; ‘x + 2 = 5’ kalimat terbuka."],
    ["Ingkaran & Konjungsi", "~p membalik nilai p. Konjungsi p ∧ q (‘dan’) benar hanya jika keduanya benar. Disjungsi p ∨ q (‘atau’) salah hanya jika keduanya salah.", "Rangkaian seri ~ ∧; rangkaian paralel ~ ∨."],
    ["Implikasi & Biimplikasi", "p ⇒ q (‘jika p maka q’) salah HANYA saat p benar dan q salah. p ⇔ q (‘jika dan hanya jika’) benar saat nilai p dan q sama.", "‘Jika hujan, aku membawa payung’ tidak dilanggar saat tidak hujan."],
    ["Konvers, Invers, Kontraposisi", "Dari p ⇒ q: konvers q ⇒ p, invers ~p ⇒ ~q, kontraposisi ~q ⇒ ~p. Hanya kontraposisi yang setara (ekuivalen) dengan implikasi semula.", "Ingkaran p ⇒ q adalah p ∧ ~q."],
    ["Kuantor", "Kuantor universal ∀ (‘semua’) dan eksistensial ∃ (‘ada/beberapa’). ~(∀x p(x)) ≡ ∃x ~p(x); ~(∃x p(x)) ≡ ∀x ~p(x).", "Ingkaran ‘semua siswa hadir’ adalah ‘ada siswa yang tidak hadir’."],
    ["Penarikan Kesimpulan", "Modus ponens: p ⇒ q, p ∴ q. Modus tollens: p ⇒ q, ~q ∴ ~p. Silogisme: p ⇒ q, q ⇒ r ∴ p ⇒ r. Kesalahan umum: menegaskan konsekuen (p ⇒ q, q ∴ p) tidak sah.", "Jika lulus, aku kuliah. Aku tidak kuliah. ∴ Aku tidak lulus."]
  ],
  quiz: [
    ["Kalimat yang merupakan pernyataan adalah…", ["Jakarta ibu kota Jepang", "Tutup pintu itu!", "x + 3 = 7", "Apakah kamu lapar?"], 1, "Bernilai salah, tetapi tetap pernyataan."],
    ["Jika p benar dan q salah, nilai p ∧ q adalah…", ["Salah", "Benar", "Tidak dapat ditentukan", "Benar dan salah"], 1, "Konjungsi butuh keduanya benar."],
    ["Implikasi p ⇒ q bernilai salah jika…", ["p benar, q salah", "p salah, q benar", "p salah, q salah", "p benar, q benar"], 1, "Satu-satunya kasus salah."],
    ["Ingkaran dari ‘Semua siswa membawa buku’ adalah…", ["Ada siswa yang tidak membawa buku", "Semua siswa tidak membawa buku", "Tidak ada siswa membawa buku", "Beberapa siswa membawa buku"], 2, "~∀ = ∃~."],
    ["Kontraposisi dari ‘Jika hari hujan, maka jalan basah’ adalah…", ["Jika jalan tidak basah, maka hari tidak hujan", "Jika jalan basah, maka hari hujan", "Jika hari tidak hujan, maka jalan tidak basah", "Hari hujan dan jalan tidak basah"], 2, "~q ⇒ ~p."],
    ["Ingkaran dari ‘Jika saya belajar, maka saya lulus’ adalah…", ["Saya belajar dan saya tidak lulus", "Saya tidak belajar dan saya lulus", "Jika saya tidak belajar, saya tidak lulus", "Saya tidak belajar atau saya lulus"], 2, "~(p ⇒ q) ≡ p ∧ ~q."],
    ["Pernyataan yang setara dengan p ⇒ q adalah…", ["~p ∨ q", "p ∨ ~q", "~p ⇒ ~q", "q ⇒ p"], 3, "p ⇒ q ≡ ~p ∨ q ≡ ~q ⇒ ~p."],
    ["Premis: ‘Jika x genap, maka x² genap’ dan ‘x² tidak genap’. Kesimpulannya…", ["x tidak genap", "x genap", "x² genap", "Tidak dapat disimpulkan"], 3, "Modus tollens."],
    ["Premis: p ⇒ q dan q ⇒ r. Kesimpulan yang sah adalah…", ["p ⇒ r", "r ⇒ p", "q", "p ∧ r"], 2, "Silogisme."],
    ["Nilai kebenaran (p ∨ ~p) adalah…", ["Selalu benar (tautologi)", "Selalu salah", "Bergantung p", "Benar jika p salah saja"], 3, "Salah satu dari p atau ~p pasti benar."]
  ],
  pairs: [
    ["Konjungsi (∧)", "Disjungsi (∨)", "∧ benar jika keduanya benar; ∨ salah jika keduanya salah."],
    ["Konvers", "Kontraposisi", "Konvers q ⇒ p TIDAK setara dengan p ⇒ q; kontraposisi ~q ⇒ ~p setara."],
    ["Modus ponens", "Modus tollens", "Ponens: p ⇒ q dan p, maka q. Tollens: p ⇒ q dan ~q, maka ~p."],
    ["Tautologi", "Kontradiksi", "Tautologi selalu benar; kontradiksi selalu salah."],
    ["Kuantor universal", "Kuantor eksistensial", "‘Semua’ (∀) vs ‘ada/beberapa’ (∃); ingkaran saling bertukar."]
  ],
  sort: { prompt: "Kalimat ini termasuk…", cats: ["Pernyataan", "Bukan pernyataan"], items: [["2 + 3 = 6", 0], ["Kerjakan PR-mu!", 1], ["Semua bilangan prima ganjil", 0], ["x² = 9", 1], ["Monas terletak di Jakarta", 0], ["Berapa umurmu?", 1], ["√2 bilangan irasional", 0], ["Semoga kamu lulus", 1], ["Segitiga punya empat sisi", 0], ["y + 1 > 4", 1]] },
  terms: [["Pernyataan", "Kalimat yang bernilai benar atau salah saja"], ["Ingkaran", "Negasi: kebalikan nilai suatu pernyataan"], ["Konjungsi", "Pernyataan majemuk dengan kata hubung dan"], ["Disjungsi", "Pernyataan majemuk dengan kata hubung atau"], ["Implikasi", "Pernyataan bersyarat jika p maka q"], ["Biimplikasi", "Pernyataan p jika dan hanya jika q"], ["Konvers", "Bentuk q ⇒ p dari p ⇒ q"], ["Kontraposisi", "Bentuk ~q ⇒ ~p yang setara dengan p ⇒ q"], ["Tautologi", "Pernyataan majemuk yang selalu benar"], ["Kontradiksi", "Pernyataan majemuk yang selalu salah"], ["Kuantor", "Kata semua atau ada yang mengikat kalimat terbuka"], ["Silogisme", "Penarikan kesimpulan berantai p ⇒ q, q ⇒ r, maka p ⇒ r"]],
  hots: [
    ["Premis: ‘Jika Ani juara, ia mendapat beasiswa’ dan ‘Ani mendapat beasiswa’. Kesimpulan ‘Ani juara’ adalah…", ["Tidak sah: menegaskan konsekuen", "Sah: modus ponens", "Sah: modus tollens", "Sah: silogisme"], "Beasiswa bisa didapat dengan cara lain. Dari p ⇒ q dan q, tidak bisa disimpulkan p."],
    ["Pernyataan ‘Tidak semua pejabat jujur’ setara dengan…", ["Ada pejabat yang tidak jujur", "Semua pejabat tidak jujur", "Tidak ada pejabat yang jujur", "Beberapa pejabat jujur"], "~∀x J(x) ≡ ∃x ~J(x). ‘Semua pejabat tidak jujur’ terlalu kuat."],
    ["Lampu menyala sesuai rumus (p ∨ q) ∧ ~(p ∧ q). Lampu menyala jika…", ["Tepat satu saklar menyala", "Kedua saklar menyala", "Paling sedikit satu saklar menyala", "Kedua saklar mati"], "Ini adalah ‘atau eksklusif’ (XOR): benar jika salah satu benar tetapi tidak keduanya."],
    ["Guru berkata: ‘Jika nilaimu di atas 90, kamu mendapat hadiah.’ Budi bernilai 85 dan tetap mendapat hadiah. Apakah guru berbohong?", ["Tidak, implikasi tetap benar saat p salah", "Ya, karena Budi tidak di atas 90", "Ya, karena q benar tetapi p salah", "Tidak dapat ditentukan"], "p ⇒ q hanya dilanggar saat p benar dan q salah. Saat p salah, implikasi bernilai benar apa pun q."],
    ["Pernyataan yang setara dengan ‘Jika saya lapar, saya makan’ adalah…", ["Saya tidak lapar atau saya makan", "Jika saya makan, saya lapar", "Saya lapar dan saya makan", "Jika saya tidak lapar, saya tidak makan"], "p ⇒ q ≡ ~p ∨ q. Konvers dan invers tidak setara."]
  ]
});

/* ---------------- 21. Kaidah Pencacahan ---------------- */
MTK({
  id: "mcacah", title: "Kaidah Pencacahan", icon: "🔐", khas: "mgembok",
  tagline: "Menghitung tanpa mendaftar satu per satu: kode PIN, susunan pengurus, dan tim inti.",
  cards: [
    ["Aturan Penjumlahan & Perkalian", "Jika tugas dapat dilakukan dengan cara A ATAU cara B (tidak bersamaan): m + n cara. Jika tugas terdiri atas tahap 1 DAN tahap 2: m × n cara.", "3 baju dan 4 celana → 12 pasangan."],
    ["Faktorial", "n! = n × (n − 1) × … × 2 × 1, dan 0! = 1. Banyak cara menyusun n benda berbeda dalam satu baris = n!.", "5! = 120."],
    ["Permutasi", "Susunan r dari n benda yang memperhatikan URUTAN: P(n, r) = n!/(n − r)!. Contoh: memilih ketua, sekretaris, bendahara.", "P(5, 2) = 20."],
    ["Permutasi Khusus", "Ada unsur sama: n!/(k₁!·k₂!·…). Siklis (melingkar): (n − 1)!. Benda yang harus berdampingan: ikat menjadi satu unsur lalu kalikan susunan internalnya.", "Susunan huruf ‘MAMA’ = 4!/(2!·2!) = 6."],
    ["Kombinasi", "Pemilihan r dari n benda TANPA memperhatikan urutan: C(n, r) = n!/(r!(n − r)!). Sifat: C(n, r) = C(n, n − r).", "Memilih 3 dari 5 siswa: C(5, 3) = 10."],
    ["Binomial Newton", "(a + b)ⁿ = Σ C(n, k)·aⁿ⁻ᵏ·bᵏ. Koefisiennya adalah baris ke-n segitiga Pascal.", "(x + 1)⁴ = x⁴ + 4x³ + 6x² + 4x + 1."]
  ],
  quiz: [
    ["Nilai 5!/3! adalah…", ["20", "2", "40", "60"], 1, "5 × 4 = 20."],
    ["Banyak cara menyusun huruf A, B, C, D dalam satu baris adalah…", ["24", "12", "16", "4"], 1, "4! = 24."],
    ["Dari 6 siswa dipilih ketua dan wakil. Banyak cara…", ["30", "15", "36", "12"], 1, "P(6, 2) = 30."],
    ["Dari 6 siswa dipilih 2 orang perwakilan. Banyak cara…", ["15", "30", "12", "36"], 2, "C(6, 2) = 15."],
    ["Banyak susunan huruf dari kata ‘KAKAK’ adalah…", ["10", "120", "20", "5"], 2, "5!/(3!·2!) = 10."],
    ["5 orang duduk mengelilingi meja bundar. Banyak susunan…", ["24", "120", "60", "5"], 2, "(5 − 1)! = 24."],
    ["Banyak bilangan 3 angka berbeda dari angka 1–5 adalah…", ["60", "125", "10", "15"], 2, "5 × 4 × 3."],
    ["Koefisien x² pada (x + 2)⁴ adalah…", ["24", "6", "16", "12"], 3, "C(4, 2)·2² = 6 × 4 = 24."],
    ["Dari 4 pria dan 3 wanita dipilih 3 orang terdiri atas 2 pria dan 1 wanita. Banyak cara…", ["18", "35", "12", "21"], 3, "C(4, 2) × C(3, 1) = 6 × 3."],
    ["6 orang berfoto berjajar, Ani dan Budi harus berdampingan. Banyak susunan…", ["240", "720", "120", "48"], 3, "5! × 2 = 240."]
  ],
  pairs: [
    ["Permutasi", "Kombinasi", "Permutasi memperhatikan urutan (jabatan berbeda); kombinasi tidak (tim/kelompok)."],
    ["Aturan perkalian", "Aturan penjumlahan", "Perkalian untuk tahapan berurutan (dan); penjumlahan untuk pilihan terpisah (atau)."],
    ["Permutasi siklis", "Permutasi baris", "Melingkar (n − 1)! karena putaran dianggap sama; baris n!."],
    ["C(n, r)", "C(n, n − r)", "Memilih r yang diambil sama banyaknya dengan memilih n − r yang ditinggal."],
    ["Dengan pengulangan", "Tanpa pengulangan", "Kode PIN boleh berulang: nʳ. Tanpa pengulangan: P(n, r)."]
  ],
  sort: { prompt: "Kasus ini termasuk…", cats: ["Permutasi (urutan penting)", "Kombinasi (urutan tidak penting)"], items: [["Memilih ketua, sekretaris, bendahara", 0], ["Memilih 3 anggota tim cerdas cermat", 1], ["Menyusun nomor antrean", 0], ["Memilih 5 soal dari 8 untuk dikerjakan", 1], ["Juara 1, 2, 3 lomba lari", 0], ["Jabat tangan antar 10 orang", 1], ["Menyusun kata sandi", 0], ["Memilih 2 rasa es krim dalam satu cup", 1], ["Urutan tampil peserta pentas", 0], ["Memilih 4 pemain cadangan", 1]] },
  terms: [["Faktorial", "Hasil kali bilangan asli dari 1 sampai n"], ["Permutasi", "Susunan yang memperhatikan urutan"], ["Kombinasi", "Pemilihan yang tidak memperhatikan urutan"], ["Siklis", "Permutasi melingkar, (n − 1)!"], ["Aturan perkalian", "Banyak cara tahapan berurutan dikalikan"], ["Aturan penjumlahan", "Banyak cara pilihan terpisah dijumlahkan"], ["Segitiga Pascal", "Susunan bilangan koefisien binomial"], ["Binomial", "Bentuk (a + b)ⁿ"], ["Ruang sampel", "Semua hasil yang mungkin dari percobaan"], ["Diagram pohon", "Gambar bercabang untuk mendaftar kemungkinan"], ["Tabel silang", "Tabel untuk memasangkan dua pilihan"], ["Pengulangan", "Unsur boleh dipakai lebih dari sekali"]],
  hots: [
    ["Dalam sebuah pesta setiap tamu berjabat tangan tepat sekali dengan tamu lain. Terjadi 45 jabat tangan. Banyak tamu adalah…", ["10", "9", "45", "15"], "C(n, 2) = n(n − 1)/2 = 45 → n = 10."],
    ["Banyak jalan terpendek pada jaringan jalan berpetak dari pojok (0, 0) ke (4, 3) jika hanya boleh bergerak ke kanan atau ke atas adalah…", ["35", "12", "7", "24"], "Total 7 langkah, pilih 3 langkah ‘atas’: C(7, 3) = 35."],
    ["Pelat nomor terdiri atas 2 huruf (dari 26) diikuti 3 angka (0–9), boleh berulang. Banyak pelat yang mungkin adalah…", ["676.000", "6.760", "65.000", "1.757.600"], "26 × 26 × 10 × 10 × 10 = 676.000."],
    ["Dari 5 soal wajib dan 5 soal pilihan, siswa harus mengerjakan 8 soal dengan SEMUA soal wajib dikerjakan. Banyak pilihan soal adalah…", ["10", "45", "56", "120"], "Soal wajib sudah pasti, tinggal pilih 3 dari 5 soal pilihan: C(5, 3) = 10."],
    ["Banyak cara membagi 6 buku berbeda kepada 3 siswa sehingga masing-masing mendapat 2 buku adalah…", ["90", "15", "20", "720"], "C(6, 2) × C(4, 2) × C(2, 2) = 15 × 6 × 1 = 90 (siswanya berbeda, jadi tidak dibagi 3!)."]
  ]
});

/* ---------------- 22. Geometri Ruang (Dimensi Tiga) ---------------- */
MTK({
  id: "mruang", title: "Geometri Ruang (Dimensi Tiga)", icon: "🧊", khas: "mkubus",
  tagline: "Jarak dan sudut dalam kubus, balok, dan limas: dari desain rangka atap sampai drone.",
  cards: [
    ["Unsur Ruang", "Titik, garis, dan bidang. Kubus ABCD.EFGH: ABCD alas, EFGH tutup, E tepat di atas A. Rusuk s, diagonal sisi s√2, diagonal ruang s√3.", "Kubus rusuk 6: diagonal ruang 6√3."],
    ["Jarak Titik ke Titik", "Panjang ruas garis yang menghubungkan kedua titik; hitung dengan Pythagoras (bisa dua kali) atau koordinat.", "Jarak A ke titik tengah CG pada kubus rusuk 4: √(16 + 16 + 4) = 6."],
    ["Jarak Titik ke Garis", "Panjang ruas garis dari titik yang tegak lurus garis. Buat segitiga, lalu jarak = tinggi segitiga = 2 × Luas / alas.", "Jarak A ke garis CE pada kubus s: s√6/3."],
    ["Jarak Titik ke Bidang", "Panjang ruas garis dari titik yang tegak lurus bidang. Pada kubus, bidang diagonal segitiga (misal BDE) tegak lurus diagonal ruang (AG) dan memotongnya di ⅓ panjang.", "Jarak A ke bidang BDE = ⅓ × s√3."],
    ["Sudut Garis dan Bidang", "Sudut antara garis dan proyeksinya pada bidang. Sudut dua bidang: sudut antara dua garis yang masing-masing tegak lurus garis potong kedua bidang.", "Sudut AG terhadap bidang ABCD: tan θ = s/(s√2) = ½√2."],
    ["Strategi Koordinat", "Letakkan A di (0, 0, 0) lalu tuliskan koordinat titik lain. Jarak = √(Δx² + Δy² + Δz²). Vektor dan perkalian silang memudahkan jarak ke garis/bidang.", "Kubus s: G = (s, s, s)."]
  ],
  quiz: [
    ["Panjang diagonal sisi kubus berusuk 5 cm adalah…", ["5√2 cm", "5√3 cm", "10 cm", "25 cm"], 1, "s√2."],
    ["Panjang diagonal ruang kubus berusuk 4 cm adalah…", ["4√3 cm", "4√2 cm", "12 cm", "8 cm"], 1, "s√3."],
    ["Pada kubus ABCD.EFGH, rusuk yang sejajar AB adalah…", ["DC, EF, HG", "AD, BC", "AE, BF", "EH, FG"], 1, "Rusuk mendatar searah AB."],
    ["Pada kubus ABCD.EFGH, garis AE dan BC saling…", ["Bersilangan", "Sejajar", "Berpotongan", "Berimpit"], 2, "Tidak sejajar dan tidak bertemu."],
    ["Balok 3 × 4 × 12 cm. Panjang diagonal ruangnya…", ["13 cm", "19 cm", "5 cm", "15 cm"], 2, "√(9 + 16 + 144) = 13."],
    ["Kubus berusuk 6 cm. Jarak titik A ke titik tengah rusuk EH adalah…", ["3√5 cm", "6√2 cm", "9 cm", "3√3 cm"], 2, "√(6² + 3²) = √45 = 3√5."],
    ["Kubus berusuk 6 cm. Jarak titik A ke bidang BDE adalah…", ["2√3 cm", "3√3 cm", "6√3 cm", "3√2 cm"], 3, "⅓ × 6√3."],
    ["Kubus berusuk 6 cm. Jarak titik C ke garis BD adalah…", ["3√2 cm", "6 cm", "6√2 cm", "3 cm"], 3, "Setengah diagonal sisi: ½ × 6√2."],
    ["Nilai tangen sudut antara AG dan bidang ABCD pada kubus adalah…", ["½√2", "√2", "1", "√3"], 3, "tan = CG/AC = s/(s√2)."],
    ["Bidang ACGE dan bidang BDHF pada kubus saling…", ["Tegak lurus", "Sejajar", "Berimpit", "Membentuk sudut 45°"], 3, "Diagonal alas AC ⟂ BD, keduanya bidang tegak."]
  ],
  pairs: [
    ["Diagonal sisi", "Diagonal ruang", "Diagonal sisi s√2 (pada satu sisi); diagonal ruang s√3 (menembus ruang)."],
    ["Bersilangan", "Sejajar", "Bersilangan: tidak sebidang dan tidak bertemu. Sejajar: sebidang dan tidak bertemu."],
    ["Jarak titik ke garis", "Jarak titik ke bidang", "Keduanya diukur sepanjang ruas yang tegak lurus (ke garis atau ke bidang)."],
    ["Proyeksi", "Bayangan tegak", "Proyeksi titik ke bidang adalah kaki garis tegak lurus dari titik itu."],
    ["Bidang diagonal", "Bidang sisi", "Bidang sisi membentuk permukaan kubus; bidang diagonal memotong kubus melalui dua rusuk berhadapan."]
  ],
  sort: { prompt: "Pada kubus ABCD.EFGH, pasangan garis ini…", cats: ["Sejajar", "Berpotongan", "Bersilangan"], items: [["AB dan HG", 0], ["AB dan BF", 1], ["AB dan CG", 2], ["AE dan CG", 0], ["AC dan BD", 1], ["AE dan BC", 2], ["AD dan FG", 0], ["EG dan FH", 1], ["DH dan AB", 2], ["AG dan CE", 1]] },
  terms: [["Rusuk", "Garis pertemuan dua sisi bangun ruang"], ["Diagonal sisi", "Garis penghubung dua titik sudut berhadapan pada satu sisi"], ["Diagonal ruang", "Garis penghubung dua titik sudut berhadapan menembus ruang"], ["Bidang diagonal", "Bidang yang memuat dua rusuk berhadapan"], ["Bersilangan", "Dua garis yang tidak sebidang dan tidak bertemu"], ["Proyeksi", "Bayangan tegak lurus titik atau garis pada bidang"], ["Kubus", "Bangun ruang dengan enam sisi persegi kongruen"], ["Balok", "Bangun ruang dengan enam sisi persegi panjang"], ["Limas", "Bangun ruang beralas segi-n dengan puncak"], ["Prisma", "Bangun ruang dengan alas dan tutup kongruen sejajar"], ["Jarak", "Panjang ruas garis terpendek antara dua objek"], ["Sudut bidang", "Sudut antara dua bidang yang berpotongan"]],
  hots: [
    ["Semut di titik A kubus berusuk 1 m ingin ke titik G dengan merayap di PERMUKAAN kubus. Jarak terpendeknya adalah…", ["√5 m", "√3 m", "2 m", "1 + √2 m"], "Bentangkan dua sisi menjadi persegi panjang 2 × 1: lintasan lurus = √(2² + 1²) = √5 ≈ 2,24 m. √3 hanya bisa jika menembus kubus."],
    ["Limas T.ABCD beralas persegi rusuk 6 cm, tinggi 4 cm. Jarak titik T ke rusuk AB adalah…", ["5 cm", "4 cm", "√52 cm", "3√2 cm"], "Kaki tegak dari T ke AB adalah titik tengah AB. Jaraknya = √(tinggi² + (½ rusuk)²) = √(16 + 9) = 5 cm (tinggi sisi tegak)."],
    ["Kubus ABCD.EFGH berusuk a. Nilai kosinus sudut antara bidang BDG dan bidang ABCD adalah…", ["⅓√3", "½√2", "½", "⅓√6"], "Ambil O titik tengah BD. Sudut = ∠GOC. OC = ½a√2, CG = a, OG = a√(3/2). cos = OC/OG = (½√2)/(√1,5) = ⅓√3."],
    ["Pada kubus berusuk 4, titik P tengah AE dan Q tengah CG. Bentuk segi empat BPHQ (melalui B, P, H, Q) adalah…", ["Belah ketupat", "Persegi", "Persegi panjang", "Trapesium"], "BP = PH = HQ = QB = √(16 + 4) = 2√5 (semua sama), tetapi diagonal BH = 4√3 dan PQ = 4√2 berbeda, jadi belah ketupat bukan persegi."],
    ["Balok berukuran 2 × 3 × 6. Panjang diagonal ruangnya adalah…", ["7", "11", "√13", "√45"], "√(4 + 9 + 36) = √49 = 7."]
  ]
});

/* ---------------- 23. Matematika Keuangan ---------------- */
MTK({
  id: "muang", title: "Matematika Keuangan", icon: "💸", khas: "mjuragan",
  tagline: "Bunga tabungan, cicilan motor, dan nilai mobil yang menyusut: barisan dan deret dalam dompet.",
  cards: [
    ["Bunga Tunggal", "Bunga dihitung dari modal awal saja: B = M × i × n. Modal akhir Mₙ = M(1 + n·i) membentuk barisan aritmetika.", "Rp1.000.000 bunga 10%/tahun selama 3 tahun: bunga Rp300.000."],
    ["Bunga Majemuk", "Bunga ikut dibungakan (bunga berbunga): Mₙ = M(1 + i)ⁿ, membentuk barisan geometri. Periode bunga bisa bulanan, triwulan, atau tahunan.", "Rp1.000.000, 10%/tahun, 2 tahun: Rp1.210.000."],
    ["Pertumbuhan & Peluruhan", "Pertumbuhan: Pₙ = P(1 + r)ⁿ (penduduk, investasi). Peluruhan/penyusutan: Pₙ = P(1 − r)ⁿ (nilai kendaraan, obat dalam darah).", "Mobil Rp200 juta menyusut 10%/tahun: tahun ke-2 Rp162 juta."],
    ["Anuitas", "Pembayaran tetap per periode yang terdiri atas bunga + angsuran pokok: A = bₖ + aₖ. Bunga menurun, angsuran pokok naik: aₖ = a₁(1 + i)ᵏ⁻¹.", "KPR dan kredit kendaraan memakai anuitas."],
    ["Nilai Tunai & Inflasi", "Nilai tunai = M/(1 + i)ⁿ: uang di masa depan dinilai sekarang. Inflasi menurunkan daya beli, sehingga bunga riil ≈ bunga nominal − inflasi.", "Bunga 6% dengan inflasi 4% → pertumbuhan riil ≈ 2%."],
    ["Bijak Berutang", "Bandingkan bunga efektif, bukan sekadar cicilan kecil. Pinjol ilegal sering memakai bunga harian yang jika disetahunkan sangat besar.", "Bunga 1% per hari ≈ 365% per tahun (bunga tunggal)."]
  ],
  quiz: [
    ["Bunga tunggal Rp2.000.000 dengan suku bunga 6% per tahun selama 2 tahun adalah…", ["Rp240.000", "Rp120.000", "Rp247.200", "Rp2.240.000"], 1, "2.000.000 × 6% × 2."],
    ["Modal Rp1.000.000 dengan bunga majemuk 10% per tahun. Setelah 2 tahun menjadi…", ["Rp1.210.000", "Rp1.200.000", "Rp1.100.000", "Rp1.331.000"], 1, "1,1² × 1.000.000."],
    ["Barisan modal akhir pada bunga tunggal membentuk barisan…", ["Aritmetika", "Geometri", "Fibonacci", "Harmonik"], 1, "Bertambah bunga tetap setiap periode."],
    ["Barisan modal akhir pada bunga majemuk membentuk barisan…", ["Geometri", "Aritmetika", "Konstan", "Acak"], 1, "Dikali (1 + i) setiap periode."],
    ["Tabungan Rp5.000.000 bunga tunggal 8%/tahun. Bunga setelah 9 bulan…", ["Rp300.000", "Rp400.000", "Rp360.000", "Rp3.600.000"], 2, "5.000.000 × 8% × 9/12."],
    ["Motor Rp20.000.000 menyusut 20% per tahun (majemuk). Nilai setelah 2 tahun…", ["Rp12.800.000", "Rp12.000.000", "Rp16.000.000", "Rp14.400.000"], 2, "20 juta × 0,8²."],
    ["Anuitas Rp1.000.000, bunga periode pertama Rp200.000. Angsuran pokok pertama…", ["Rp800.000", "Rp1.200.000", "Rp200.000", "Rp1.000.000"], 2, "A − b₁."],
    ["Angsuran pertama Rp500.000 dengan bunga 10% per periode. Angsuran ke-3 adalah…", ["Rp605.000", "Rp600.000", "Rp550.000", "Rp665.500"], 3, "500.000 × 1,1²."],
    ["Nilai tunai uang Rp1.210.000 yang diterima 2 tahun lagi dengan bunga 10%/tahun adalah…", ["Rp1.000.000", "Rp1.089.000", "Rp1.100.000", "Rp968.000"], 3, "1.210.000/1,21."],
    ["Pinjaman Rp1.000.000 dengan bunga 0,5% per hari (tunggal). Bunga selama 30 hari…", ["Rp150.000", "Rp15.000", "Rp5.000", "Rp1.500.000"], 3, "1.000.000 × 0,5% × 30."]
  ],
  pairs: [
    ["Bunga tunggal", "Bunga majemuk", "Tunggal: bunga dari modal awal (aritmetika). Majemuk: bunga berbunga (geometri)."],
    ["Pertumbuhan", "Penyusutan", "Pertumbuhan dikali (1 + r)ⁿ; penyusutan dikali (1 − r)ⁿ."],
    ["Bunga anuitas", "Angsuran pokok", "Dalam anuitas tetap, bunga menurun tiap periode sedangkan angsuran pokok naik."],
    ["Nilai akhir", "Nilai tunai", "Nilai akhir = nilai uang di masa depan; nilai tunai = nilai sekarang dari uang masa depan."],
    ["Bunga nominal", "Bunga riil", "Bunga riil kira-kira bunga nominal dikurangi inflasi."]
  ],
  sort: { prompt: "Situasi ini dimodelkan dengan…", cats: ["Bunga tunggal (aritmetika)", "Majemuk/eksponensial (geometri)"], items: [["Deposito yang bunganya diambil setiap bulan", 0], ["Tabungan yang bunganya ditambahkan ke saldo", 1], ["Penyusutan mobil 15% dari nilai tahun lalu", 1], ["Sewa naik Rp100.000 setiap tahun", 0], ["Penduduk tumbuh 2% per tahun", 1], ["Pinjaman bunga flat 1% per bulan dari pokok awal", 0], ["Angsuran pokok anuitas", 1], ["Gaji naik Rp200.000 per tahun", 0], ["Obat dalam darah berkurang 30% per jam", 1], ["Bunga koperasi 5% dari simpanan awal per tahun", 0]] },
  terms: [["Bunga", "Imbalan atas uang yang dipinjam atau disimpan"], ["Modal", "Uang awal yang disimpan atau dipinjam"], ["Bunga tunggal", "Bunga yang dihitung dari modal awal saja"], ["Bunga majemuk", "Bunga yang ikut dibungakan pada periode berikutnya"], ["Anuitas", "Pembayaran tetap yang terdiri atas bunga dan angsuran"], ["Angsuran", "Bagian pembayaran untuk melunasi pokok pinjaman"], ["Penyusutan", "Penurunan nilai barang seiring waktu"], ["Inflasi", "Kenaikan harga umum yang menurunkan daya beli"], ["Nilai tunai", "Nilai sekarang dari uang di masa depan"], ["Suku bunga", "Persentase bunga per periode"], ["Periode", "Selang waktu perhitungan bunga"], ["Deposito", "Simpanan berjangka dengan bunga tertentu"]],
  hots: [
    ["Bank A: bunga tunggal 12% per tahun. Bank B: bunga majemuk 10% per tahun. Untuk tabungan 5 tahun, pernyataan yang BENAR adalah…", ["Bank B sedikit lebih untung (±61% vs 60%)", "Bank A lebih untung karena 12% > 10%", "Keduanya memberi hasil sama persis", "Bank A unggul jauh, sekitar 10% lebih banyak"], "A: 5 × 12% = 60%. B: 1,1⁵ − 1 ≈ 61,05%. Bank B sedikit lebih menguntungkan pada tahun ke-5, walaupun suku bunganya lebih kecil."],
    ["Uang menjadi dua kali lipat dengan bunga majemuk 8% per tahun. Perkiraan waktu yang dibutuhkan (aturan 72) adalah…", ["9 tahun", "12,5 tahun", "8 tahun", "16 tahun"], "Aturan 72: 72/8 = 9 tahun (karena 1,08⁹ ≈ 2). Pengecoh 12,5 tahun adalah hasil bunga tunggal (100%/8%)."],
    ["Harga barang naik 10%, lalu turun 10%. Dibanding harga semula, harga akhirnya…", ["Turun 1%", "Sama", "Naik 1%", "Turun 10%"], "1,1 × 0,9 = 0,99: turun 1%. Persentase dihitung dari nilai yang berbeda."],
    ["Pinjol menawarkan bunga ‘hanya 0,8% per hari’. Jika dihitung bunga tunggal setahun (365 hari), besarnya sekitar…", ["292%", "8%", "29,2%", "80%"], "0,8% × 365 = 292% per tahun: jauh di atas bunga kredit bank. Satuan waktu bunga harus selalu dibandingkan."],
    ["Pada pelunasan anuitas, mengapa angsuran pokok semakin besar dari bulan ke bulan?", ["Karena sisa utang turun sehingga bunganya turun, dan anuitas tetap", "Karena bunga naik setiap bulan", "Karena bank menaikkan cicilan", "Karena inflasi"], "A = bunga + angsuran tetap. Sisa pokok berkurang → bunga mengecil → porsi angsuran pokok membesar."]
  ]
});

/* ---------------- 24. Bilangan Kompleks ---------------- */
MTK({
  id: "mkompleks", title: "Bilangan Kompleks", icon: "🌀", khas: "margand",
  tagline: "Ketika √−1 ternyata berguna: arus listrik bolak-balik, sinyal, dan rotasi di bidang.",
  cards: [
    ["Satuan Imajiner", "i = √−1 sehingga i² = −1. Pangkat i berulang setiap 4: i, −1, −i, 1.", "i¹⁰ = i² = −1."],
    ["Bentuk a + bi", "Bilangan kompleks z = a + bi dengan a bagian real (Re) dan b bagian imajiner (Im). Dua bilangan kompleks sama jika bagian real dan imajinernya sama.", "z = 3 − 4i: Re z = 3, Im z = −4."],
    ["Operasi Aljabar", "Penjumlahan per bagian. Perkalian seperti aljabar biasa dengan i² = −1: (a + bi)(c + di) = (ac − bd) + (ad + bc)i.", "(1 + 2i)(3 − i) = 3 − i + 6i − 2i² = 5 + 5i."],
    ["Sekawan & Pembagian", "Sekawan z̄ = a − bi. z·z̄ = a² + b² (bilangan real). Pembagian: kalikan pembilang dan penyebut dengan sekawan penyebut.", "(1 + i)/(1 − i) = (1 + i)²/2 = i."],
    ["Bidang Argand", "z = a + bi digambar sebagai titik (a, b). Modulus |z| = √(a² + b²) = jarak ke O; argumen = sudut terhadap sumbu real.", "|3 + 4i| = 5."],
    ["Bentuk Polar & Rotasi", "z = r(cos θ + i sin θ). Mengalikan dua bilangan: modulus dikali, argumen dijumlah. Mengalikan dengan i = memutar 90° berlawanan jarum jam.", "Akar persamaan x² + 4 = 0 adalah ±2i."]
  ],
  quiz: [
    ["Nilai i² adalah…", ["−1", "1", "i", "−i"], 1, "Definisi."],
    ["(3 + 2i) + (1 − 5i) = …", ["4 − 3i", "4 + 7i", "2 + 7i", "4 − 7i"], 1, "Real 4, imajiner −3."],
    ["Sekawan dari 5 − 2i adalah…", ["5 + 2i", "−5 + 2i", "−5 − 2i", "2 − 5i"], 1, "Tanda bagian imajiner dibalik."],
    ["Modulus dari 6 − 8i adalah…", ["10", "14", "2", "100"], 2, "√(36 + 64)."],
    ["(2 + i)(2 − i) = …", ["5", "3", "4 − i", "5 − 4i"], 2, "4 − i² = 5."],
    ["Nilai i⁷ adalah…", ["−i", "i", "1", "−1"], 2, "7 = 4 + 3 → i³ = −i."],
    ["Akar-akar x² + 9 = 0 adalah…", ["±3i", "±3", "±9i", "3 dan −3i"], 2, "x² = −9."],
    ["(1 + i)² = …", ["2i", "2", "1 + 2i", "0"], 3, "1 + 2i + i² = 2i."],
    ["Hasil (3 + i)/(1 − i) adalah…", ["1 + 2i", "2 + i", "3 + 3i", "1 − 2i"], 3, "(3 + i)(1 + i)/2 = (2 + 4i)/2."],
    ["Mengalikan z dengan i pada bidang Argand berarti…", ["Memutar z sebesar 90° berlawanan jarum jam", "Mencerminkan z terhadap sumbu real", "Menggandakan modulus z", "Menggeser z ke atas 1 satuan"], 3, "Argumen bertambah 90°, modulus tetap."]
  ],
  pairs: [
    ["Bagian real", "Bagian imajiner", "Pada a + bi, a adalah bagian real dan b (tanpa i) bagian imajiner."],
    ["Modulus", "Argumen", "Modulus = jarak ke O; argumen = sudut terhadap sumbu real positif."],
    ["z", "z̄ (sekawan)", "Sekawan adalah pencerminan z terhadap sumbu real."],
    ["Bentuk aljabar", "Bentuk polar", "a + bi vs r(cos θ + i sin θ); polar memudahkan perkalian dan perpangkatan."],
    ["Bilangan real", "Bilangan imajiner murni", "Real: b = 0. Imajiner murni: a = 0, b ≠ 0."]
  ],
  sort: { prompt: "Hasil operasi ini berupa bilangan…", cats: ["Real", "Imajiner murni", "Kompleks (a dan b ≠ 0)"], items: [["i²", 0], ["(1 + i)²", 1], ["(1 + i)(2 + i)", 2], ["(3 + 2i)(3 − 2i)", 0], ["i³", 1], ["(2 + i) + (1 + i)", 2], ["i⁴", 0], ["2i · 3", 1], ["(1 − i)/(1 + i)", 1], ["z + z̄ untuk z = 2 + 5i", 0]] },
  terms: [["Imajiner", "Bilangan kelipatan i = √−1"], ["Kompleks", "Bilangan berbentuk a + bi"], ["Modulus", "Jarak bilangan kompleks ke titik asal"], ["Argumen", "Sudut bilangan kompleks terhadap sumbu real positif"], ["Sekawan", "Bilangan a − bi dari a + bi"], ["Argand", "Bidang koordinat untuk menggambar bilangan kompleks"], ["Bagian real", "Komponen a pada a + bi"], ["Bagian imajiner", "Komponen b pada a + bi"], ["Bentuk polar", "Penulisan r(cos θ + i sin θ)"], ["De Moivre", "Rumus pangkat bilangan kompleks bentuk polar"], ["Akar kompleks", "Akar persamaan yang bukan bilangan real"], ["Euler", "Hubungan e^(iθ) = cos θ + i sin θ"]],
  hots: [
    ["Persamaan kuadrat berkoefisien real memiliki akar 2 + 3i. Persamaannya adalah…", ["x² − 4x + 13 = 0", "x² + 4x + 13 = 0", "x² − 4x + 5 = 0", "x² − 4x − 13 = 0"], "Akar kompleks datang berpasangan dengan sekawannya, 2 − 3i. Jumlah 4, hasil kali 4 + 9 = 13."],
    ["Nilai i + i² + i³ + … + i²⁰²⁵ adalah…", ["i", "0", "−1", "1 + i"], "Setiap 4 suku berurutan berjumlah 0. 2025 = 4 × 506 + 1, sehingga sisa satu suku i²⁰²⁵ = i."],
    ["Titik z pada bidang Argand diputar 90° berlawanan jarum jam lalu dicerminkan terhadap sumbu real. Untuk z = 2 + i, hasilnya…", ["−1 − 2i", "−1 + 2i", "1 − 2i", "2 − i"], "i·z = −1 + 2i, sekawannya −1 − 2i."],
    ["Jika |z| = 5 dan z·z̄ dihitung, hasilnya…", ["25", "5", "10", "Bergantung pada z"], "z·z̄ = a² + b² = |z|² = 25 untuk semua z bermodulus 5."],
    ["Himpunan semua z dengan |z − 1| = |z + 1| pada bidang Argand adalah…", ["Sumbu imajiner", "Sumbu real", "Lingkaran berpusat O berjari-jari 1", "Satu titik z = 0"], "Titik yang jaraknya sama ke 1 dan ke −1 adalah garis sumbu ruas, yaitu sumbu imajiner (Re z = 0)."]
  ]
});
