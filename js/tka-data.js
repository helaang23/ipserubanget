/* =========================================================
   IPSeru! — Data Simulasi TKA SMA
   Ketentuan TKA yang dipakai (dirangkum dari pedoman & pemberitaan 2025–2026):
   • Mapel wajib: Bahasa Indonesia, Matematika, Bahasa Inggris; ditambah 2 mapel pilihan.
   • Bentuk soal: pilihan ganda, pilihan ganda kompleks (MCMA), dan
     pilihan ganda kompleks kategori (benar/salah).
   • Level kognitif: pemahaman, penerapan (aplikasi), penalaran.
   • Skala nilai 200–800 per mata uji; predikat Istimewa ≥ 725.
     Batas Baik/Memadai/Kurang di skala 200–800 belum dirilis; di sini
     dikonversi dari batas lama 0–100 (Kurang < 50, Memadai 50–<76,67, Baik ≥ 76,67).
   Data PTN, prodi, dan batas rapor adalah PERKIRAAN untuk simulasi,
   bukan data resmi SNPMB/PTN.
   ========================================================= */
(function () {
  const TKA = (window.TKA = {});

  /* ── Mata uji & durasi ── */
  TKA.MAPEL = {
    bi: { n: "Bahasa Indonesia", i: "📝", w: true, full: [30, 75] },
    mat: { n: "Matematika", i: "➗", w: true, full: [25, 75] },
    bing: { n: "Bahasa Inggris", i: "🔤", w: true, full: [30, 75] },
    eko: { n: "Ekonomi", i: "💰", full: [25, 60], sub: "ekonomi" },
    sos: { n: "Sosiologi", i: "👥", full: [25, 60], sub: "sosiologi" },
    geo: { n: "Geografi", i: "🌏", full: [25, 60], sub: "geografi" },
    sej: { n: "Sejarah", i: "🏛️", full: [25, 60], sub: "sejarah" },
    pkn: { n: "PPKn", i: "⚖️", full: [25, 60], sub: "pkn" },
    mattl: { n: "Matematika Tingkat Lanjut", i: "📐", full: [25, 60] },
    bindotl: { n: "Bahasa Indonesia Tingkat Lanjut", i: "📚", full: [25, 60] },
    bingtl: { n: "Bahasa Inggris Tingkat Lanjut", i: "🌐", full: [25, 60] }
  };
  TKA.PILIHAN = ["eko", "sos", "geo", "sej", "pkn", "mattl", "bindotl", "bingtl"];
  TKA.QUICK = [10, 15]; /* mode cepat: 10 soal, 15 menit per mapel */
  TKA.NA = "Antropologi, Seni Budaya, dan bahasa asing selain Inggris belum tersedia di IPSeru, jadi pilih alternatif terdekat.";

  /* bab sumber soal setiap mata uji */
  TKA.POOL = {
    bi: "biliterasi bikalimat biejaan bimakna bieksposisi bieksplanasi bieditorial bilho binegosiasi biresensi bicerpen bihikayat bianekdot bibiografi bipuisi bidrama binovel bisejarah biproposal biilmiah biceramah bisurat bidebat",
    bing: "bgreading bgvocab bggrammar bgdesc bgrecount bgnarrative bgnotice bgtenses bgexpress bganalytical bgprocedure bgexplanation bgpassive bgcond bgletter bgreported bghortatory bgdiscussion bgnews bgreview",
    mat: "mexpo mbaris mspl mtidak mkuadrat mtrigo mstat mpeluang mfungsi mling mlogika mruang mcacah mtrans",
    mattl: "mvektor mpoli mmatriks mlimit mturunan mintegral mkompleks minduksi mproglin mfungsi",
    bindotl: "bihikayat bipuisi bicerpen bidrama binovel bisejarah biresensi bianekdot bieditorial bimakna bikalimat bieksposisi bibiografi",
    bingtl: "bgreading bgvocab bggrammar bganalytical bghortatory bgdiscussion bgnews bgreview bgcond bgpassive bgreported bgnarrative"
  };

  /* ── PTN (perkiraan rata-rata rapor minimal rumpun soshum jalur prestasi) ── */
  TKA.UNIV = [
    ["ui", "Universitas Indonesia", "Depok", 92.6], ["ugm", "Universitas Gadjah Mada", "Yogyakarta", 92.3], ["itb", "Institut Teknologi Bandung (SBM)", "Bandung", 92.4],
    ["unair", "Universitas Airlangga", "Surabaya", 91.6], ["unpad", "Universitas Padjadjaran", "Bandung", 91.4], ["undip", "Universitas Diponegoro", "Semarang", 91.0],
    ["its", "Institut Teknologi Sepuluh Nopember", "Surabaya", 90.6], ["ipb", "IPB University", "Bogor", 90.2], ["ub", "Universitas Brawijaya", "Malang", 90.4],
    ["uns", "Universitas Sebelas Maret", "Surakarta", 89.8], ["upnvj", "UPN Veteran Jakarta", "Jakarta", 88.6], ["uinjkt", "UIN Syarif Hidayatullah", "Jakarta", 88.2],
    ["unj", "Universitas Negeri Jakarta", "Jakarta", 88.4], ["upi", "Universitas Pendidikan Indonesia", "Bandung", 88.6], ["uny", "Universitas Negeri Yogyakarta", "Yogyakarta", 88.8],
    ["unesa", "Universitas Negeri Surabaya", "Surabaya", 88.6], ["um", "Universitas Negeri Malang", "Malang", 88.4], ["unnes", "Universitas Negeri Semarang", "Semarang", 87.9],
    ["unhas", "Universitas Hasanuddin", "Makassar", 88.8], ["unud", "Universitas Udayana", "Bali", 88.3], ["usu", "Universitas Sumatera Utara", "Medan", 88.2],
    ["unand", "Universitas Andalas", "Padang", 88.0], ["unsri", "Universitas Sriwijaya", "Palembang", 87.6], ["upnyk", "UPN Veteran Yogyakarta", "Yogyakarta", 87.6],
    ["uinsuka", "UIN Sunan Kalijaga", "Yogyakarta", 87.2], ["unsoed", "Universitas Jenderal Soedirman", "Purwokerto", 87.2], ["unej", "Universitas Jember", "Jember", 87.0],
    ["usk", "Universitas Syiah Kuala", "Banda Aceh", 86.8], ["unila", "Universitas Lampung", "Bandar Lampung", 86.7], ["untirta", "Universitas Sultan Ageng Tirtayasa", "Serang", 86.4],
    ["unri", "Universitas Riau", "Pekanbaru", 86.3], ["ulm", "Universitas Lambung Mangkurat", "Banjarmasin", 86.0], ["unimed", "Universitas Negeri Medan", "Medan", 86.0],
    ["unm", "Universitas Negeri Makassar", "Makassar", 86.0], ["unp", "Universitas Negeri Padang", "Padang", 86.2], ["untan", "Universitas Tanjungpura", "Pontianak", 85.6],
    ["unmul", "Universitas Mulawarman", "Samarinda", 85.6], ["unsrat", "Universitas Sam Ratulangi", "Manado", 85.4], ["unja", "Universitas Jambi", "Jambi", 85.4],
    ["unib", "Universitas Bengkulu", "Bengkulu", 85.3], ["unram", "Universitas Mataram", "Mataram", 85.4], ["untad", "Universitas Tadulako", "Palu", 85.0],
    ["uho", "Universitas Halu Oleo", "Kendari", 84.6], ["ung", "Universitas Negeri Gorontalo", "Gorontalo", 84.6], ["undana", "Universitas Nusa Cendana", "Kupang", 84.4],
    ["unpatti", "Universitas Pattimura", "Ambon", 84.2], ["uncen", "Universitas Cenderawasih", "Jayapura", 84.0]
  ].map(([id, n, kota, base]) => ({ id, n, kota, base }));

  /* ── Prodi soshum: [fakultas, prodi, selisih thd basis PTN, mapel pendukung, sumber]
     sumber "k" = dilaporkan media dari Kepmendikdasmen 102/M/2025; "p" = perkiraan rumpun ilmu ── */
  const P = [
    ["Ekonomi dan Bisnis", "Manajemen", 1.3, "eko mattl", "k"], ["Ekonomi dan Bisnis", "Akuntansi", 1.3, "eko mattl", "k"],
    ["Ekonomi dan Bisnis", "Ilmu Ekonomi / Ekonomi Pembangunan", 0.6, "eko mattl", "k"], ["Ekonomi dan Bisnis", "Ekonomi Islam", 0.0, "eko mattl", "k"],
    ["Ekonomi dan Bisnis", "Bisnis Digital", 0.6, "eko mattl", "k"], ["Ekonomi dan Bisnis", "Kewirausahaan", 0.1, "eko mattl", "k"],
    ["Hukum", "Ilmu Hukum", 1.2, "sos pkn", "k"], ["Hukum", "Hukum Ekonomi Syariah", -0.6, "pkn eko", "p"],
    ["Ilmu Sosial dan Ilmu Politik", "Hubungan Internasional", 1.4, "sos bingtl", "p"], ["Ilmu Sosial dan Ilmu Politik", "Ilmu Komunikasi", 1.2, "sos bindotl", "k"],
    ["Ilmu Sosial dan Ilmu Politik", "Ilmu Politik", 0.3, "pkn sos", "p"], ["Ilmu Sosial dan Ilmu Politik", "Ilmu Pemerintahan", 0.3, "pkn sos", "p"],
    ["Ilmu Sosial dan Ilmu Politik", "Administrasi Publik", 0.5, "pkn sos", "p"], ["Ilmu Sosial dan Ilmu Politik", "Administrasi Bisnis", 0.8, "eko mattl", "k"],
    ["Ilmu Sosial dan Ilmu Politik", "Sosiologi", -0.2, "sos", "p"], ["Ilmu Sosial dan Ilmu Politik", "Antropologi Sosial", -0.8, "sos sej", "p"],
    ["Ilmu Sosial dan Ilmu Politik", "Kriminologi", 0.8, "sos pkn", "p"], ["Ilmu Sosial dan Ilmu Politik", "Kesejahteraan Sosial", -0.6, "sos", "p"],
    ["Psikologi", "Psikologi", 1.4, "sos mattl", "k"],
    ["Ilmu Budaya", "Sastra Indonesia", -0.6, "bindotl", "k"], ["Ilmu Budaya", "Sastra Inggris", 0.2, "bingtl", "k"],
    ["Ilmu Budaya", "Sastra Jepang", 0.0, "bingtl bindotl", "p"], ["Ilmu Budaya", "Sastra Arab", -0.8, "bindotl", "p"],
    ["Ilmu Budaya", "Linguistik", -0.5, "bindotl bingtl", "k"], ["Ilmu Budaya", "Ilmu Sejarah", -1.2, "sej", "p"],
    ["Ilmu Budaya", "Arkeologi", -1.2, "sej geo", "p"], ["Ilmu Budaya", "Ilmu Perpustakaan dan Informasi", -0.8, "bindotl sos", "p"],
    ["Ilmu Budaya", "Pariwisata", 0.3, "eko bingtl", "k"],
    ["Filsafat", "Filsafat", -1.2, "sos sej", "k"],
    ["Geografi", "Geografi / Pembangunan Wilayah", -0.6, "geo", "p"],
    ["Pertanian", "Agribisnis", -0.4, "eko", "p"],
    ["Keguruan dan Ilmu Pendidikan", "Pendidikan Ekonomi", -1.2, "eko", "p"], ["Keguruan dan Ilmu Pendidikan", "Pendidikan Sejarah", -1.6, "sej", "p"],
    ["Keguruan dan Ilmu Pendidikan", "Pendidikan Geografi", -1.6, "geo", "p"], ["Keguruan dan Ilmu Pendidikan", "Pendidikan Sosiologi", -1.4, "sos", "p"],
    ["Keguruan dan Ilmu Pendidikan", "Pendidikan Pancasila dan Kewarganegaraan", -1.4, "pkn", "p"],
    ["Keguruan dan Ilmu Pendidikan", "Pendidikan Bahasa dan Sastra Indonesia", -1.0, "bindotl", "p"], ["Keguruan dan Ilmu Pendidikan", "Pendidikan Bahasa Inggris", -0.6, "bingtl", "p"],
    ["Keguruan dan Ilmu Pendidikan", "Bimbingan dan Konseling", -0.6, "sos", "p"], ["Keguruan dan Ilmu Pendidikan", "PGSD", -0.8, "bindotl mattl", "p"],
    ["Keguruan dan Ilmu Pendidikan", "PG-PAUD", -1.2, "sos bindotl", "p"]
  ];
  TKA.PRODI = P.map(([f, n, off, pend, src], i) => ({ id: "p" + i, f, n, off, pend: pend.split(" "), src }));
  TKA.FAK = [...new Set(TKA.PRODI.map((p) => p.f))];

  /* ── Predikat & konversi ── */
  TKA.PRED = [[725, "Istimewa", "#7c3aed"], [660, "Baik", "#16a34a"], [500, "Memadai", "#d97706"], [0, "Kurang", "#dc2626"]];
  TKA.LV = { 1: "Pemahaman", 2: "Penerapan", 3: "Penalaran" };
  TKA.FORM = { pg: "Pilihan ganda", mcma: "PG kompleks (pilih semua)", bs: "PG kompleks kategori (benar/salah)" };

  /* ── Soal berbasis stimulus (gaya TKA). f: pg|mcma|bs; a: indeks | [indeks] | [bool] ── */
  const S = (bab, s, items, src) => ({ bab, s, src, items });
  TKA.STIM = {
    bi: [
      S("biliterasi", "Kajian Bappenas (2021) memperkirakan Indonesia membuang 23–48 juta ton makanan per tahun pada periode 2000–2019. Sebagian besar terbuang pada tahap konsumsi, misalnya makanan sisa di piring dan bahan yang kedaluwarsa di lemari pendingin. Padahal, sampah makanan yang menumpuk di tempat pembuangan akhir menghasilkan gas metana yang memperparah pemanasan global. Karena itu, kebiasaan kecil seperti mengambil makanan secukupnya dan merencanakan belanja dapat memberi dampak besar.", [
        { f: "pg", lv: 1, q: "Gagasan utama teks tersebut adalah…", o: ["Sampah makanan di Indonesia sangat besar dan berdampak, sehingga perlu dicegah lewat kebiasaan sehari-hari", "Lemari pendingin menyebabkan makanan cepat kedaluwarsa", "Gas metana hanya dihasilkan oleh sampah makanan", "Bappenas melarang masyarakat berbelanja berlebihan"], a: 0, e: "Ide pokok mencakup seluruh paragraf: masalah, dampak, dan solusi." },
        { f: "pg", lv: 3, q: "Simpulan yang PALING didukung teks adalah…", o: ["Mengurangi sisa makanan di rumah tangga dapat membantu menekan emisi gas rumah kaca", "Pemanasan global akan berhenti jika semua orang berhenti makan di luar", "Semua sampah makanan berasal dari restoran", "Merencanakan belanja tidak berpengaruh pada sampah makanan"], a: 0, e: "Inferensi didukung hubungan sampah makanan → metana → pemanasan global." },
        { f: "bs", lv: 2, q: "Tentukan benar atau salah setiap pernyataan berdasarkan teks.", o: ["Sampah makanan paling banyak terbuang pada tahap konsumsi.", "Metana dari sampah makanan membantu mendinginkan bumi.", "Data dalam teks bersumber dari kajian Bappenas.", "Penulis menyarankan masyarakat berhenti makan di luar rumah."], a: [true, false, true, false], e: "Cocokkan setiap pernyataan dengan isi teks." },
        { f: "pg", lv: 1, q: "Kata baku yang digunakan dalam teks adalah…", o: ["kedaluwarsa", "kadaluarsa", "kadaluwarsa", "kedaluarsa"], a: 0, e: "Bentuk baku menurut KBBI: kedaluwarsa." }
      ]),
      S("bikalimat", "(1) Para siswa-siswa SMA Harapan mengikuti kegiatan bakti sosial di desa binaan. (2) Mereka membagikan paket sembako kepada warga lanjut usia. (3) Di dalam kegiatan itu membahas pentingnya gotong royong. (4) Kegiatan ditutup dengan doa bersama.", [
        { f: "pg", lv: 1, q: "Kalimat yang tidak efektif karena mengandung pleonasme adalah kalimat…", o: ["(1)", "(2)", "(3)", "(4)"], a: 0, e: "'Para' sudah menyatakan jamak, sehingga 'siswa-siswa' berlebihan." },
        { f: "pg", lv: 2, q: "Perbaikan kalimat (3) yang tepat adalah…", o: ["Kegiatan itu membahas pentingnya gotong royong.", "Di dalam kegiatan itu sedang membahas pentingnya gotong royong.", "Di kegiatan itu membahas tentang pentingnya gotong royong.", "Dalam kegiatan itu, membahas pentingnya gotong royong."], a: 0, e: "Hilangkan kata depan agar subjek muncul." },
        { f: "mcma", lv: 2, q: "Pilih SEMUA kalimat yang sudah efektif.", o: ["Kalimat (1)", "Kalimat (2)", "Kalimat (3)", "Kalimat (4)"], a: [1, 3], e: "(2) dan (4) bersubjek jelas dan hemat." }
      ]),
      S("bieksposisi", "Pembatasan gawai di sekolah sering dianggap mengekang. Namun, survei di sebuah sekolah terhadap 600 siswa menunjukkan 68% siswa merasa lebih fokus ketika gawai dikumpulkan saat pelajaran. Guru juga melaporkan berkurangnya kecurangan saat ulangan. Meski demikian, gawai tetap diperlukan untuk tugas tertentu, misalnya mencari referensi. Oleh sebab itu, aturan yang paling masuk akal adalah pembatasan berjadwal, bukan larangan total.", [
        { f: "pg", lv: 2, q: "Pendapat penulis dalam teks tersebut adalah…", o: ["Gawai sebaiknya dibatasi secara terjadwal, bukan dilarang total", "Gawai harus dilarang sepenuhnya di sekolah", "Gawai tidak berpengaruh pada fokus belajar", "Siswa bebas memakai gawai kapan saja"], a: 0, e: "Tesis/penegasan ada di kalimat terakhir." },
        { f: "pg", lv: 2, q: "Fungsi kalimat kedua dalam teks adalah…", o: ["Menyajikan data untuk mendukung argumen", "Menyatakan pendapat yang bertentangan dengan penulis", "Menutup teks dengan saran", "Mendefinisikan istilah gawai"], a: 0, e: "Data survei menjadi bukti argumen." },
        { f: "bs", lv: 3, q: "Tentukan benar atau salah pernyataan berikut.", o: ["Penulis menolak semua penggunaan gawai.", "Penulis mengakui manfaat gawai untuk tugas tertentu.", "Ungkapan 'meski demikian' menandai pertentangan.", "Teks ini termasuk teks eksposisi."], a: [false, true, true, true], e: "Penulis bersikap seimbang dan menawarkan jalan tengah." }
      ], "Teks rekaan untuk latihan."),
      S("bicerpen", "Bu Darmi menghitung ulang uang receh di kaleng biskuit. Dua puluh tiga ribu. Ia menatap seragam putih abu-abu yang tergantung di paku; kerahnya mulai menguning. \"Besok kita ke pasar, Nak,\" katanya pelan, lalu menyelipkan kaleng itu kembali ke bawah tumpukan kain, tempat yang tak pernah disentuh siapa pun.", [
        { f: "pg", lv: 2, q: "Watak Bu Darmi yang tergambar dalam kutipan adalah…", o: ["Hemat dan rela berkorban untuk anaknya", "Boros dan suka berbelanja", "Pemarah dan tidak peduli", "Sombong dan tertutup"], a: 0, e: "Menyimpan uang receh untuk keperluan anak." },
        { f: "pg", lv: 3, q: "Makna tersirat 'kerahnya mulai menguning' adalah…", o: ["Seragam anaknya sudah lama dipakai dan perlu diganti", "Seragam itu sengaja diwarnai kuning", "Bu Darmi tidak bisa mencuci", "Anaknya tidak lagi bersekolah"], a: 0, e: "Inferensi dari detail benda." },
        { f: "pg", lv: 1, q: "Teknik penokohan pada kutipan adalah…", o: ["Tidak langsung (dramatik) melalui tindakan dan ucapan", "Langsung (analitik) oleh pengarang", "Melalui nama tokoh saja", "Melalui pendapat tokoh lain"], a: 0, e: "Watak tersirat dari perbuatan." }
      ], "Kutipan rekaan untuk latihan."),
      S("bimakna", "Setelah video promosi desa itu viral, kunjungan wisatawan meroket. Warga yang semula pesimis kini optimis bahwa ekonomi desa akan bangkit, meski sebagian khawatir sampah ikut meningkat.", [
        { f: "pg", lv: 1, q: "Makna kata 'meroket' dalam teks adalah…", o: ["Naik dengan cepat dan tajam", "Turun drastis", "Terbang seperti roket", "Bertahan tetap"], a: 0, e: "Makna kias/kontekstual." },
        { f: "bs", lv: 2, q: "Tentukan benar atau salah pernyataan berikut.", o: ["'Meroket' dalam teks bermakna denotatif.", "'Bangkit' dalam teks bermakna kias.", "'Pesimis' dan 'optimis' berantonim.", "Teks hanya menyampaikan dampak positif."], a: [false, true, true, false], e: "Teks menyebut kekhawatiran sampah." }
      ], "Teks rekaan untuk latihan."),
      S("bieditorial", "(1) Sepanjang Januari, harga cabai rawit di sejumlah pasar naik hingga dua kali lipat. (2) Kenaikan ini dipicu curah hujan tinggi yang mengganggu panen. (3) Sudah sepatutnya pemerintah daerah menyiapkan cadangan pangan sejak jauh hari. (4) Tanpa langkah itu, pedagang kecil dan konsumen akan terus menjadi korban.", [
        { f: "mcma", lv: 2, q: "Pilih SEMUA kalimat yang berupa opini.", o: ["Kalimat (1)", "Kalimat (2)", "Kalimat (3)", "Kalimat (4)"], a: [2, 3], e: "(3) berisi saran, (4) berisi prediksi/penilaian." },
        { f: "pg", lv: 2, q: "Kalimat (3) berfungsi sebagai…", o: ["Saran redaksi kepada pemerintah", "Fakta tentang harga", "Penyebab kenaikan harga", "Identitas penulis"], a: 0, e: "'Sudah sepatutnya' menandai saran." }
      ], "Teks rekaan untuk latihan."),
      S("biliterasi", "Semua peserta lomba debat wajib mengikuti pembekalan. Sebagian peserta lomba debat adalah anggota OSIS. Raka tidak mengikuti pembekalan.", [
        { f: "pg", lv: 3, q: "Simpulan yang PASTI benar adalah…", o: ["Raka bukan peserta lomba debat", "Raka anggota OSIS", "Raka bukan anggota OSIS", "Semua anggota OSIS mengikuti pembekalan"], a: 0, e: "Modus tollens: tidak ikut pembekalan → bukan peserta." },
        { f: "bs", lv: 3, q: "Pernyataan berikut PASTI benar (Benar) atau tidak pasti/salah (Salah)?", o: ["Ada anggota OSIS yang wajib mengikuti pembekalan.", "Semua anggota OSIS wajib mengikuti pembekalan.", "Raka bukan anggota OSIS.", "Setiap peserta lomba debat ikut pembekalan."], a: [true, false, false, true], e: "Hanya sebagian anggota OSIS yang menjadi peserta." }
      ]),
      S("bihikayat", "Hatta maka Hang Tuah pun bermohon kepada Bendahara hendak berlayar ke Majapahit. Maka titah Baginda, \"Hai Tuah, jagalah dirimu baik-baik; adapun negeri orang itu tiada sama dengan negeri kita.\"", [
        { f: "pg", lv: 1, q: "Makna kata 'titah' dalam kutipan adalah…", o: ["Perintah atau ucapan raja", "Surat rahasia", "Hadiah kerajaan", "Pesan rakyat"], a: 0, e: "Titah = sabda raja." },
        { f: "mcma", lv: 2, q: "Pilih SEMUA ciri hikayat yang tampak dalam kutipan.", o: ["Memakai kata arkais seperti 'hatta'", "Berpusat pada kehidupan istana", "Memakai bahasa gaul masa kini", "Tokoh memakai telepon genggam"], a: [0, 1], e: "Istanasentris dan bahasa Melayu klasik." }
      ])
    ],
    bing: [
      S("bgreading", "The Sumatran orangutan is one of the most endangered great apes in the world. It lives only in the northern part of Sumatra, mostly in the Leuser Ecosystem. Unlike orangutans in Borneo, it rarely comes down to the ground, partly because tigers live in the same forest. Its biggest threat, however, is not tigers but the loss of forest to plantations and roads.", [
        { f: "pg", lv: 1, q: "What is the text mainly about?", o: ["The Sumatran orangutan is endangered, mainly because its forest is being lost", "Tigers are the most dangerous animals in Sumatra", "Orangutans in Borneo live on the ground", "Roads in Sumatra are being built quickly"], a: 0, e: "Main idea covers the whole text." },
        { f: "pg", lv: 2, q: "Why does the Sumatran orangutan rarely come down to the ground?", o: ["Tigers live in the same forest", "The ground is too hot", "It cannot walk", "Plantations cover the ground"], a: 0, e: "Stated in sentence 3." },
        { f: "pg", lv: 1, q: "The word 'It' in the second sentence refers to…", o: ["the Sumatran orangutan", "the world", "the Leuser Ecosystem", "Sumatra"], a: 0, e: "Reference question." },
        { f: "bs", lv: 2, q: "Decide whether each statement is True (Benar) or False (Salah).", o: ["It lives all over Sumatra.", "The Leuser Ecosystem is one of its homes.", "Tigers are its biggest threat.", "Plantations contribute to forest loss."], a: [false, true, false, true], e: "Check each detail in the text." }
      ]),
      S("bgprocedure", "How to Make a Simple Water Filter. You need a plastic bottle, cotton, sand, gravel, and charcoal. First, cut off the bottom of the bottle and turn it upside down. Next, put a layer of cotton in the neck. Then, add charcoal, sand, and finally gravel. Pour dirty water slowly into the top and collect the filtered water below. Note: this water is cleaner, but it must still be boiled before drinking.", [
        { f: "pg", lv: 1, q: "What should be put right after the cotton?", o: ["Charcoal", "Gravel", "Sand", "Dirty water"], a: 0, e: "Then, add charcoal…" },
        { f: "pg", lv: 3, q: "What is the purpose of the note at the end?", o: ["To warn readers that the water is not yet safe to drink", "To list the materials", "To explain how to cut the bottle", "To show the water is ready to drink"], a: 0, e: "Inference about purpose." },
        { f: "mcma", lv: 1, q: "Choose ALL the materials needed.", o: ["Cotton", "Sand", "Soap", "Charcoal", "A glass jar"], a: [0, 1, 3], e: "Soap and a glass jar are not mentioned." }
      ]),
      S("bgnarrative", "Long ago, a greedy farmer owned a goose that laid one golden egg every morning. He became rich, but he wanted more. \"If I cut the goose open, I will get all the gold at once,\" he thought. He did so, but he found nothing inside. From that day on, he had no more golden eggs.", [
        { f: "pg", lv: 2, q: "What is the moral value of the story?", o: ["Greed can make us lose what we already have", "Geese are valuable animals", "Farmers should sell eggs", "Gold is hidden inside animals"], a: 0, e: "Moral value." },
        { f: "pg", lv: 1, q: "'He did so' means the farmer…", o: ["cut the goose open", "sold the goose", "bought another goose", "waited for more eggs"], a: 0, e: "Reference to the previous action." },
        { f: "bs", lv: 2, q: "Decide True (Benar) or False (Salah).", o: ["The goose laid many golden eggs every morning.", "The farmer became rich before killing the goose.", "He found gold inside the goose.", "The farmer was satisfied with one egg a day."], a: [false, true, false, false], e: "One egg a day; he wanted more." }
      ], "A retold fable."),
      S("bghortatory", "Many students stay up late scrolling social media. Research suggests that teenagers need eight to ten hours of sleep each night. Lack of sleep reduces concentration and weakens memory. Therefore, schools and parents should encourage a 'no screens after 10 p.m.' habit.", [
        { f: "pg", lv: 2, q: "What type of text is it?", o: ["Hortatory exposition", "Recount", "Narrative", "Procedure"], a: 0, e: "Ends with a recommendation (should)." },
        { f: "pg", lv: 1, q: "What does the writer suggest?", o: ["Having no screens after 10 p.m.", "Sleeping only five hours", "Using social media more", "Studying all night"], a: 0, e: "Recommendation." },
        { f: "pg", lv: 2, q: "The word 'weakens' is closest in meaning to…", o: ["makes less strong", "makes faster", "makes bigger", "makes clearer"], a: 0, e: "Vocabulary in context." }
      ]),
      S("bgnotice", "ATTENTION ALL GRADE 12 STUDENTS. The TKA practice test will be held on Saturday at 7.30 a.m. in the computer lab. Bring your student card and a pencil. Mobile phones must be left in your bag. Students who are more than 15 minutes late will not be allowed to enter.", [
        { f: "pg", lv: 1, q: "What should students bring?", o: ["A student card and a pencil", "A mobile phone", "A laptop", "A dictionary"], a: 0, e: "Detail." },
        { f: "bs", lv: 3, q: "Decide True (Benar) or False (Salah).", o: ["Phones may be used during the test.", "The test takes place in the computer lab.", "A student arriving at 7.50 a.m. can still enter.", "The announcement is for grade 12 students."], a: [false, true, false, true], e: "7.30 + 15 minutes = 7.45, so 7.50 is too late." }
      ]),
      S("bgletter", "Dear Ms. Rina,\nI am writing to ask whether I could join the English Club. I have been interested in debate since I was in junior high school. I would be grateful if you could tell me when the next meeting is.\nYours sincerely,\nDimas", [
        { f: "pg", lv: 1, q: "What is the purpose of the email?", o: ["To ask to join the English Club and learn the meeting schedule", "To complain about the English Club", "To invite Ms. Rina to a debate", "To apologise for missing a meeting"], a: 0, e: "Purpose in the first lines." },
        { f: "pg", lv: 2, q: "'I have been interested in debate since…' uses the…", o: ["present perfect tense", "simple past tense", "simple future tense", "past perfect tense"], a: 0, e: "since → present perfect." },
        { f: "pg", lv: 2, q: "Why does Dimas close with 'Yours sincerely'?", o: ["He knows the recipient's name", "He does not know the recipient's name", "It is an informal letter", "He is writing to a friend"], a: 0, e: "Dear Ms. Rina → Yours sincerely." }
      ]),
      S("bgvocab", "Despite the heavy rain, volunteers kept distributing food to the flood victims. Their persistence impressed the local residents, who had expected the aid to be postponed.", [
        { f: "pg", lv: 2, q: "The word 'persistence' is closest in meaning to…", o: ["determination to continue", "laziness", "fear", "anger"], a: 0, e: "Context clue: kept distributing despite rain." },
        { f: "pg", lv: 1, q: "The word 'postponed' means…", o: ["delayed", "cancelled forever", "doubled", "praised"], a: 0, e: "Vocabulary." },
        { f: "pg", lv: 2, q: "'Despite the heavy rain' can be replaced with…", o: ["Although it rained heavily", "Because it rained heavily", "So it rained heavily", "Unless it rained heavily"], a: 0, e: "Concession." }
      ])
    ],
    mat: [
      S("mstat", "Nilai ulangan 10 siswa: 60, 70, 70, 75, 80, 80, 80, 85, 90, 100.", [
        { f: "pg", lv: 1, q: "Rata-rata nilai tersebut adalah…", o: ["79", "80", "78", "81"], a: 0, e: "Jumlah 790 ÷ 10 = 79." },
        { f: "bs", lv: 2, q: "Tentukan benar atau salah.", o: ["Median data adalah 80.", "Modus data adalah 70.", "Jangkauan data adalah 40.", "Rata-rata lebih besar daripada median."], a: [true, false, true, false], e: "Median (80+80)/2 = 80; modus 80; jangkauan 100 − 60 = 40; 79 < 80." },
        { f: "mcma", lv: 3, q: "Nilai 100 ternyata salah catat dan seharusnya 60. Pilih SEMUA pernyataan yang benar setelah diperbaiki.", o: ["Rata-rata menjadi 75", "Median tetap 80", "Modus tetap 80", "Jangkauan menjadi 30"], a: [0, 2, 3], e: "Jumlah 750 → 75; data urut 60,60,70,70,75,80,80,80,85,90 → median 77,5; modus 80; jangkauan 90 − 60 = 30." }
      ]),
      S("mpeluang", "Sebuah kotak berisi 5 bola merah, 3 bola biru, dan 2 bola hijau. Diambil 2 bola sekaligus secara acak.", [
        { f: "pg", lv: 2, q: "Peluang terambil keduanya merah adalah…", o: ["2/9", "1/4", "1/2", "5/9"], a: 0, e: "C(5,2)/C(10,2) = 10/45 = 2/9." },
        { f: "bs", lv: 3, q: "Tentukan benar atau salah.", o: ["Banyak cara mengambil 2 bola adalah 45.", "Peluang terambil 1 merah dan 1 biru adalah 1/3.", "Peluang keduanya hijau adalah 1/45.", "Peluang tidak terambil bola hijau adalah 4/5."], a: [true, true, true, false], e: "15/45 = 1/3; C(2,2) = 1; tanpa hijau C(8,2)/45 = 28/45." }
      ]),
      S("mbaris", "Rina menabung Rp50.000 pada bulan pertama. Setiap bulan berikutnya, tabungannya Rp10.000 lebih banyak daripada bulan sebelumnya.", [
        { f: "pg", lv: 1, q: "Besar tabungan Rina pada bulan ke-12 adalah…", o: ["Rp160.000", "Rp170.000", "Rp150.000", "Rp120.000"], a: 0, e: "U12 = 50.000 + 11 × 10.000." },
        { f: "pg", lv: 2, q: "Jumlah tabungan Rina selama 12 bulan adalah…", o: ["Rp1.260.000", "Rp1.200.000", "Rp1.320.000", "Rp960.000"], a: 0, e: "S12 = 12/2 × (50.000 + 160.000)." },
        { f: "mcma", lv: 2, q: "Pilih SEMUA pernyataan yang benar.", o: ["Pola tabungan membentuk barisan aritmetika dengan beda Rp10.000", "Pada bulan ke-6 Rina menabung Rp100.000", "Jumlah tabungan 6 bulan pertama Rp450.000", "Pada bulan ke-10 Rina menabung Rp150.000"], a: [0, 1, 2], e: "U10 = 140.000." }
      ]),
      S("mexpo", "Suatu bakteri membelah menjadi dua setiap 20 menit. Mula-mula terdapat 100 bakteri.", [
        { f: "pg", lv: 2, q: "Banyak bakteri setelah 2 jam adalah…", o: ["6.400", "3.200", "1.200", "12.800"], a: 0, e: "2 jam = 6 kali membelah: 100 × 2⁶." },
        { f: "pg", lv: 3, q: "Waktu yang diperlukan hingga bakteri berjumlah 3.200 adalah…", o: ["100 menit", "80 menit", "120 menit", "160 menit"], a: 0, e: "3.200/100 = 32 = 2⁵ → 5 × 20 menit." }
      ]),
      S("mspl", "Harga 2 buku dan 3 pensil adalah Rp21.000, sedangkan harga 1 buku dan 2 pensil adalah Rp12.000.", [
        { f: "pg", lv: 2, q: "Harga 1 buku adalah…", o: ["Rp6.000", "Rp3.000", "Rp7.500", "Rp4.500"], a: 0, e: "Eliminasi: pensil Rp3.000, buku Rp6.000." },
        { f: "bs", lv: 3, q: "Tentukan benar atau salah.", o: ["Harga 1 pensil Rp3.000.", "Harga 3 buku dan 1 pensil Rp21.000.", "Harga buku dua kali harga pensil.", "Harga 5 pensil lebih mahal daripada 3 buku."], a: [true, true, true, false], e: "5 pensil = 15.000 < 18.000." }
      ]),
      S("mtrigo", "Seorang siswa berdiri 30 m dari tiang bendera dan melihat puncaknya dengan sudut elevasi 30°. Tinggi mata siswa dari tanah 1,5 m.", [
        { f: "pg", lv: 2, q: "Tinggi tiang bendera adalah…", o: ["(10√3 + 1,5) m", "(15 + 1,5) m", "(30√3 + 1,5) m", "(10 + 1,5) m"], a: 0, e: "30 × tan 30° = 30 × √3/3 = 10√3, ditambah tinggi mata." },
        { f: "pg", lv: 3, q: "Jika sudut elevasinya 45° dari posisi yang sama, tinggi tiang adalah…", o: ["31,5 m", "30 m", "15 m", "45 m"], a: 0, e: "tan 45° = 1 → 30 + 1,5." }
      ]),
      S("mkuadrat", "Ketinggian bola yang dilempar ke atas dinyatakan h(t) = −5t² + 20t (meter), dengan t dalam detik.", [
        { f: "pg", lv: 2, q: "Tinggi maksimum bola adalah…", o: ["20 m", "15 m", "40 m", "25 m"], a: 0, e: "Puncak di t = −b/2a = 2; h(2) = −20 + 40 = 20." },
        { f: "mcma", lv: 3, q: "Pilih SEMUA pernyataan yang benar.", o: ["Bola mencapai puncak saat t = 2 detik", "Bola kembali menyentuh tanah saat t = 4 detik", "h(1) = 15 m", "h(3) = 20 m"], a: [0, 1, 2], e: "h(3) = −45 + 60 = 15." }
      ])
    ]
  };
})();
