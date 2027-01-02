/* IPSeru! — game khas unik tiap bab Sosiologi */
(() => {
  "use strict";
  const { T, def } = GK.BAB;
  const r = (lo, hi) => (lv) => Math.min(hi, lo + lv);

  def("sosfungsi", ["lensa", "Lensa Sosiolog", "🔭", "🎓", "#6366f1", "Kamu peneliti muda yang memakai lensa sosiologi. Kenali sifat sosiologi sebagai ilmu, cocokkan tokoh dengan teorinya, dan tebak tahap berpikir manusia menurut Comte.", "rebut"], [
    [3, T.bins("Sifat sosiologi mana yang tercermin pada tindakan peneliti berikut?", ["Empiris", "Teoretis", "Kumulatif", "Nonetis"], [
      ["Kesimpulan diambil dari observasi lapangan, bukan dugaan", 0, "berdasar pengamatan nyata"], ["Data dikumpulkan lewat wawancara warga", 0, "berdasar pengalaman nyata"],
      ["Hasil observasi diringkas menjadi konsep yang menjelaskan banyak kasus", 1, "menyusun abstraksi/teori"], ["Peneliti merumuskan konsep 'anomie' untuk menjelaskan pola", 1, "abstraksi menjadi teori"],
      ["Teori lama diperbaiki dan diperluas oleh peneliti baru", 2, "teori dibangun di atas teori sebelumnya"], ["Teori fungsional Durkheim dikembangkan lagi oleh Merton", 2, "pengetahuan menumpuk"],
      ["Laporan tidak menilai perilaku warga baik atau buruk", 3, "menjelaskan tanpa menghakimi"], ["Peneliti menjelaskan judi sabung ayam tanpa mencapnya tercela", 3, "bebas nilai"]
    ])],
    [3, T.pairs("Jodohkan tokoh dengan gagasan utamanya.", [
      ["Auguste Comte", "Hukum tiga tahap", "teologis, metafisis, positif"], ["Émile Durkheim", "Fakta sosial & solidaritas"], ["Max Weber", "Tindakan sosial"],
      ["Karl Marx", "Konflik kelas"], ["Herbert Spencer", "Evolusi sosial (masyarakat seperti organisme)"], ["Ibnu Khaldun", "Ashabiyah (solidaritas kelompok)"],
      ["Georg Simmel", "Bentuk-bentuk interaksi (sosiasi)"], ["Selo Soemardjan", "Perubahan sosial di Yogyakarta"]
    ])],
    [2, (lv) => { const S = [["Hujan turun karena dewa langit sedang murka", "Teologis"], ["Gempa dijelaskan sebagai kehendak 'kekuatan alam' yang abstrak", "Metafisis"], ["Gempa dijelaskan dengan pergerakan lempeng yang diukur seismograf", "Positif"], ["Wabah dianggap kutukan roh leluhur", "Teologis"], ["Kemiskinan dijelaskan dengan data dan uji statistik", "Positif"], ["Keadilan dianggap berasal dari 'hukum kodrat' yang abstrak", "Metafisis"]]; const s = S[Math.floor(Math.random() * S.length)]; return T.mc(`Menurut hukum tiga tahap Comte, cara berpikir ini berada pada tahap apa? "${s[0]}"`, s[1], ["Teologis", "Metafisis", "Positif"], "Teologis = kekuatan gaib/dewa; metafisis = kekuatan abstrak; positif = ilmiah, berdasar pengamatan dan data."); }],
    [2, T.cloze("Objek material sosiologi adalah [kehidupan sosial manusia|gejala alam fisik|perilaku individu tunggal], sedangkan objek formalnya adalah [hubungan antarmanusia dalam masyarakat|struktur tubuh manusia|nilai uang dan harga].", "Objek material = bahan kajian secara umum; objek formal = sudut pandang khusus sosiologi.")]
  ]);

  def("nilainorma", ["tangganorma", "Tangga Sanksi Norma", "🪜", "⚖️", "#0ea5e9", "Norma berjenjang dari yang paling lemah sampai paling kuat sanksinya. Tentukan anak tangga norma setiap pelanggaran, golongkan nilai menurut Notonagoro, dan bedakan jenis norma.", "nyawa"], [
    [4, (lv) => { const L = ["Cara (usage)", "Kebiasaan (folkways)", "Tata kelakuan (mores)", "Adat istiadat (custom)", "Hukum (law)"]; const S = [
      ["Bersendawa keras saat makan bersama, lalu ditertawakan", 0, "Sanksinya hanya celaan ringan, jadi termasuk cara."], ["Makan sambil berbunyi kecap, ditegur teman", 0, "Pelanggaran cara: sanksi berupa celaan."],
      ["Tidak menyapa orang tua saat lewat, dianggap tak sopan", 1, "Kebiasaan dilakukan berulang; pelanggarnya dianggap menyimpang dari kebiasaan umum."], ["Tidak mengucapkan terima kasih saat diberi, dianggap aneh", 1, "Kebiasaan: perbuatan berulang yang disukai banyak orang."],
      ["Ketahuan mencuri hasil panen tetangga, dikucilkan warga", 2, "Tata kelakuan berkaitan dengan baik-buruk moral; sanksinya lebih berat (dikucilkan)."], ["Berselingkuh, lalu dijauhi warga kampung", 2, "Tata kelakuan: pelanggaran moral yang dicela keras."],
      ["Menikah sesuku di Minangkabau, lalu dikeluarkan dari adat", 3, "Adat istiadat bersifat kekal dan terintegrasi kuat; sanksinya bisa diusir dari masyarakat adat."], ["Melanggar larangan adat Baduy Dalam memakai alas kaki", 3, "Pelanggaran adat istiadat mendapat sanksi adat yang berat."],
      ["Mengendarai motor tanpa SIM, lalu ditilang polisi", 4, "Hukum tertulis, sanksinya tegas dan dipaksakan oleh negara."], ["Menyebar hoaks fitnah di internet, lalu dipidana", 4, "Hukum: sanksi pidana oleh aparat negara."]]; const s = S[Math.floor(Math.random() * S.length)]; return T.stack(`Pelanggaran ini berada di anak tangga norma yang mana? "${s[0]}"`, L, s[1], s[2]); }],
    [3, T.bins("Golongkan nilai berikut menurut Notonagoro.", ["Nilai material", "Nilai vital", "Nilai kerohanian"], [
      ["Pakaian layak untuk dipakai", 0, "berguna bagi jasmani"], ["Rumah tempat berteduh", 0, "berguna bagi jasmani"], ["Makanan bergizi", 0, "kebutuhan jasmani"],
      ["Laptop untuk bekerja", 1, "berguna untuk melakukan aktivitas"], ["Sepeda untuk berangkat sekolah", 1, "menunjang kegiatan"], ["Cangkul bagi petani", 1, "alat untuk beraktivitas"],
      ["Kejujuran", 2, "nilai moral"], ["Keindahan lukisan", 2, "nilai estetika"], ["Ketaatan beribadah", 2, "nilai religius"], ["Kebenaran ilmiah", 2, "nilai kebenaran"]
    ])],
    [3, T.bins("Jenis norma apa yang dilanggar?", ["Agama", "Kesusilaan", "Kesopanan", "Hukum"], [
      ["Meninggalkan ibadah wajib", 0, "sanksi dari Tuhan"], ["Berbohong kepada sahabat", 1, "sanksi dari hati nurani"], ["Berbicara kasar kepada guru", 2, "sanksi celaan masyarakat"],
      ["Mencuri sepeda", 3, "sanksi pidana"], ["Memakai sandal ke acara resmi", 2, "dianggap tidak sopan"], ["Menyontek saat ujian", 1, "bertentangan dengan hati nurani"],
      ["Tidak membayar pajak kendaraan", 3, "sanksi denda"], ["Berjudi menurut ajaran agama", 0, "dilarang agama"]
    ])],
    [2, T.multi("Pilih semua yang merupakan CIRI nilai sosial.", [
      ["Hasil interaksi sosial", true], ["Dapat ditularkan atau dipelajari", true], ["Berbeda antar masyarakat", true], ["Memengaruhi perkembangan diri", true],
      ["Dibawa sejak lahir secara biologis", false], ["Selalu tertulis dalam undang-undang", false], ["Sama persis di semua kebudayaan", false]
    ])]
  ]);

  def("interaksi", ["rantai", "Rantai Interaksi", "🔗", "🤝", "#14b8a6", "Setiap pertemuan antarmanusia memicu rantai interaksi. Pilah proses asosiatif dan disosiatif, cocokkan bentuk akomodasi, lalu kenali fungsi lembaga sosial.", "race"], [
    [3, T.bins("Termasuk proses sosial apa?", ["Asosiatif", "Disosiatif"], [
      ["Warga bergotong royong membangun masjid", 0, "kerja sama"], ["Dua kelompok berunding hingga sepakat", 0, "akomodasi"], ["Pendatang lama-lama memakai bahasa setempat", 0, "asimilasi"],
      ["Musik dangdut memakai alat musik Barat", 0, "akulturasi"], ["Dua toko bersaing memberi diskon", 1, "persaingan"], ["Menyebar desas-desus agar lawan dibenci", 1, "kontravensi"],
      ["Dua geng tawuran", 1, "pertentangan/konflik"], ["Diam-diam meragukan rencana teman lalu menghasut", 1, "kontravensi"]
    ])],
    [3, T.pairs("Jodohkan bentuk akomodasi dengan contohnya.", [
      ["Koersi", "Penjajah memaksa rakyat kerja rodi"], ["Kompromi", "Buruh dan pengusaha sama-sama menurunkan tuntutan"], ["Arbitrase", "Pihak ketiga yang ditunjuk memutuskan sengketa"],
      ["Mediasi", "Pihak ketiga netral membantu berunding tanpa memutuskan"], ["Konsiliasi", "Keinginan pihak bertikai dipertemukan lewat lembaga (mis. DPR)"], ["Toleransi", "Saling membiarkan perbedaan tanpa perjanjian formal"],
      ["Stalemate", "Dua pihak berhenti berkonflik karena kekuatannya seimbang"], ["Ajudikasi", "Sengketa tanah diselesaikan di pengadilan"]
    ])],
    [2, T.bins("Fungsi ini milik lembaga sosial apa?", ["Keluarga", "Pendidikan", "Ekonomi", "Agama", "Politik"], [
      ["Reproduksi dan pengasuhan anak", 0], ["Sosialisasi pertama bagi anak", 0], ["Mewariskan ilmu pengetahuan", 1], ["Membentuk keterampilan kerja", 1],
      ["Mengatur produksi dan distribusi barang", 2], ["Mengatur pertukaran jasa", 2], ["Pedoman hidup dan ibadah", 3], ["Menjaga ketertiban dan kekuasaan", 4], ["Mengatur hubungan rakyat dengan pemerintah", 4]
    ], "", (lv) => 3 + lv)],
    [2, T.multi("Pilih semua yang merupakan SYARAT terjadinya interaksi sosial.", [["Kontak sosial", true], ["Komunikasi", true], ["Kesamaan agama", false], ["Kesamaan suku", false], ["Tatap muka langsung", false], ["Uang", false]], "Syarat interaksi hanya kontak sosial dan komunikasi; kontak bisa tidak langsung (lewat media).", () => 5)]
  ]);

  def("sosialisasi", ["cermin", "Cermin Diri", "🪞", "🌱", "#ec4899", "Kepribadian terbentuk seperti bayangan di cermin. Susun tahap sosialisasi Mead, cocokkan agen sosialisasi, dan bedakan pola sosialisasi.", "taruhan"], [
    [3, T.order("Urutkan tahap sosialisasi menurut George Herbert Mead.", [["Preparatory stage", "meniru tanpa memahami makna"], ["Play stage", "meniru peran orang lain, mulai paham"], ["Game stage", "mampu memahami peran diri dan orang lain"], ["Generalized other", "menerima norma masyarakat luas"]], "", () => 4)],
    [3, T.pairs("Jodohkan agen sosialisasi dengan contoh perannya.", [
      ["Keluarga", "Ibu mengajarkan doa sebelum makan"], ["Teman sebaya", "Belajar gaya bicara dari geng bermain"], ["Sekolah", "Belajar disiplin lewat upacara bendera"],
      ["Media massa", "Meniru gaya hidup dari tayangan televisi"], ["Lingkungan kerja", "Karyawan baru belajar budaya kantor"], ["Lembaga agama", "Belajar akhlak di pengajian"]
    ])],
    [3, T.bins("Termasuk pola/jenis sosialisasi apa?", ["Represif", "Partisipatif"], [
      ["Anak dihukum saat salah, tanpa diajak bicara", 0, "menekankan hukuman"], ["Komunikasi satu arah dari orang tua", 0, "perintah"], ["Orang tua sebagai pusat", 0],
      ["Anak diberi hadiah saat berperilaku baik", 1, "menekankan imbalan"], ["Diskusi dua arah antara orang tua dan anak", 1], ["Anak sebagai pusat sosialisasi", 1]
    ])],
    [2, T.bins("Sosialisasi primer atau sekunder?", ["Primer", "Sekunder"], [
      ["Balita belajar berbicara dari ibunya", 0], ["Anak diajari makan dengan tangan kanan oleh ayah", 0], ["Siswa baru mengikuti MPLS", 1], ["Pegawai baru mengikuti pelatihan kantor", 1], ["Narapidana mengikuti pembinaan (resosialisasi)", 1], ["Kakak mengajari adik merapikan mainan", 0]
    ])],
    [1, T.cloze("Konsep looking-glass self dikemukakan oleh [Charles H. Cooley|George H. Mead|Émile Durkheim]: diri terbentuk dari [cara kita membayangkan penilaian orang lain|warisan genetik orang tua|hukuman yang diterima].", "Cooley: kita membayangkan penampilan diri, membayangkan penilaian orang lain, lalu muncul perasaan diri.")]
  ]);

  def("penyimpangan", ["detektif", "Detektif Penyimpangan", "🕵️", "🔎", "#dc2626", "Kasus-kasus penyimpangan menunggu dipecahkan. Analisis dengan teori yang tepat, kenali tipe adaptasi Merton, dan pilih cara pengendalian yang sesuai.", "rebut"], [
    [3, T.pairs("Kasus ini paling tepat dijelaskan dengan teori apa?", [
      ["Remaja ikut merokok karena bergaul dengan perokok", "Differential association (Sutherland)"], ["Mantan napi terus dicap 'penjahat' hingga ia kembali mencuri", "Labeling (Lemert)"],
      ["Ingin kaya tetapi tak punya jalan sah, lalu korupsi", "Anomie (Merton)"], ["Siswa bolos karena ikatannya dengan keluarga dan sekolah lemah", "Kontrol sosial (Hirschi)"],
      ["Penyimpangan dianggap akibat ketimpangan kelas dan kekuasaan", "Teori konflik"]
    ])],
    [3, T.bins("Tipe adaptasi Merton manakah?", ["Konformitas", "Inovasi", "Ritualisme", "Retreatisme", "Pemberontakan"], [
      ["Kerja keras dan sekolah demi sukses", 0, "terima tujuan dan cara"], ["Pegawai rajin tanpa ambisi naik jabatan", 2, "tolak tujuan, terima cara"],
      ["Ingin kaya lewat menipu", 1, "terima tujuan, tolak cara"], ["Pecandu narkoba yang menarik diri dari masyarakat", 3, "tolak tujuan dan cara"],
      ["Gerakan yang ingin mengganti sistem dengan sistem baru", 4, "ganti tujuan dan cara"], ["Pejabat korupsi agar cepat kaya", 1], ["Menggelandang dan tak peduli tujuan hidup", 3], ["Guru tetap mengajar rutin meski tak berharap promosi", 2]
    ], "", (lv) => 3 + lv)],
    [2, T.bins("Pengendalian sosial preventif atau represif?", ["Preventif", "Represif"], [
      ["Sosialisasi bahaya narkoba di sekolah", 0, "mencegah"], ["Pemasangan rambu lalu lintas", 0], ["Nasihat orang tua sebelum anak berangkat", 0],
      ["Menilang pengendara yang melanggar", 1, "setelah pelanggaran terjadi"], ["Hukuman penjara bagi pencuri", 1], ["Skors bagi siswa yang berkelahi", 1]
    ])],
    [2, T.bins("Penyimpangan primer atau sekunder?", ["Primer", "Sekunder"], [
      ["Sekali terlambat karena bangun kesiangan", 0, "sementara, masih diterima"], ["Pertama kali mencontek karena panik", 0], ["Mencuri berulang hingga dikenal sebagai pencuri", 1, "berulang dan menjadi identitas"], ["Mabuk-mabukan setiap malam", 1]
    ])]
  ]);

  def("penelitian", ["labriset", "Lab Riset Sosial", "🧪", "📊", "#8b5cf6", "Kamu memimpin tim riset. Susun langkah penelitian, pilih teknik sampling, dan bedakan data kuantitatif-kualitatif agar laporanmu valid.", "race"], [
    [3, T.order("Urutkan langkah penelitian sosial.", ["Menentukan topik/masalah", "Merumuskan masalah", "Kajian pustaka & hipotesis", "Menentukan populasi, sampel, dan metode", "Mengumpulkan data", "Mengolah dan menganalisis data", "Menarik kesimpulan", "Menyusun laporan"], "", (lv) => 3 + lv)],
    [3, T.pairs("Jodohkan teknik sampling dengan contohnya.", [
      ["Random sederhana", "Undian nomor absen seluruh siswa"], ["Stratified random", "Sampel diambil sebanding dari tiap kelas X, XI, XII"], ["Cluster sampling", "Memilih beberapa kecamatan secara acak, lalu semua warganya"],
      ["Purposive", "Memilih tokoh adat karena paling paham masalah"], ["Snowball", "Responden menunjuk kenalan yang mengalami hal sama"], ["Quota", "Mengambil 50 laki-laki dan 50 perempuan yang ditemui"]
    ])],
    [3, T.bins("Data ini kuantitatif atau kualitatif?", ["Kuantitatif", "Kualitatif"], [
      ["Jumlah siswa yang naik sepeda: 132", 0], ["Rata-rata uang saku Rp15.000", 0], ["Persentase warga lulusan SMA 45%", 0],
      ["Cerita warga tentang tradisi sedekah bumi", 1], ["Alasan remaja memilih bekerja di kota", 1], ["Makna simbol dalam upacara adat", 1]
    ])],
    [2, T.bins("Data primer atau sekunder?", ["Primer", "Sekunder"], [["Hasil wawancara langsung dengan petani", 0], ["Kuesioner yang kamu sebar sendiri", 0], ["Observasi langsung di pasar", 0], ["Data BPS tentang penduduk", 1], ["Jurnal penelitian orang lain", 1], ["Arsip kelurahan", 1]])],
    [1, T.cloze("Hipotesis adalah [jawaban sementara atas rumusan masalah|kesimpulan akhir penelitian|daftar pertanyaan wawancara] yang kebenarannya diuji melalui [data penelitian|pendapat pribadi|judul laporan].")]
  ]);

  def("kelompok", ["rakitkelompok", "Rakit Kelompok", "🧩", "👥", "#f59e0b", "Masyarakat tersusun dari berbagai kelompok. Bedakan paguyuban dan patembayan, kelompok primer dan sekunder, serta pilah mana yang benar-benar kelompok sosial.", "taruhan"], [
    [3, T.bins("Gemeinschaft (paguyuban) atau Gesellschaft (patembayan)?", ["Gemeinschaft", "Gesellschaft"], [
      ["Keluarga besar", 0, "ikatan batin, alami"], ["Rukun tetangga di desa", 0], ["Kelompok pengajian", 0], ["Perusahaan swasta", 1, "ikatan lahir, kontrak"], ["Koperasi simpan pinjam", 1], ["Serikat buruh", 1], ["Klan marga Batak", 0], ["Asosiasi profesi dokter", 1]
    ])],
    [3, T.pairs("Jodohkan tipe Gemeinschaft (Tönnies) dengan contohnya.", [["Gemeinschaft by blood", "Keluarga dan kerabat"], ["Gemeinschaft of place", "Warga satu RT yang saling membantu"], ["Gemeinschaft of mind", "Komunitas yang sepaham ideologinya"]], "", () => 3)],
    [2, T.bins("Kelompok primer atau sekunder (Cooley)?", ["Primer", "Sekunder"], [["Keluarga", 0], ["Sahabat dekat", 0], ["Teman sepermainan", 0], ["Partai politik", 1], ["Organisasi buruh", 1], ["Perusahaan", 1]])],
    [2, T.multi("Pilih yang merupakan KELOMPOK SOSIAL (bukan sekadar kerumunan).", [["OSIS sekolah", true], ["Klub sepak bola kampung", true], ["Keluarga", true], ["Karang taruna", true], ["Penonton yang berkerumun melihat kecelakaan", false], ["Penumpang di satu gerbong kereta", false], ["Antrean di loket bioskop", false]], "Kelompok sosial punya kesadaran anggota, interaksi, faktor pengikat, dan aturan.")],
    [1, T.cloze("Kelompok tempat seseorang merasa menjadi bagian disebut [in-group|out-group|reference group], sedangkan kelompok yang dijadikan acuan perilaku disebut [reference group|in-group|membership group].")]
  ]);

  const SUKU = [["Aceh", 95.6, 4.6, "Serambi Mekkah"], ["Batak", 99.0, 2.2, "Sumatera Utara, sistem marga"], ["Minangkabau", 100.4, -0.6, "Sumatera Barat, matrilineal"], ["Melayu Riau", 101.6, 0.4, "Riau"], ["Sunda", 107.4, -7.0, "Jawa Barat"], ["Jawa", 110.5, -7.5, "Jawa Tengah & Timur"], ["Madura", 113.4, -7.05, "Pulau Madura"], ["Bali", 115.2, -8.45, "Pulau Bali"], ["Sasak", 116.35, -8.6, "Lombok"], ["Dayak", 113.8, -0.6, "Kalimantan pedalaman"], ["Banjar", 115.0, -3.1, "Kalimantan Selatan"], ["Bugis", 120.0, -4.2, "Sulawesi Selatan"], ["Toraja", 119.8, -3.0, "Sulawesi Selatan, rumah tongkonan"], ["Minahasa", 124.9, 1.3, "Sulawesi Utara"], ["Ambon", 128.2, -3.5, "Maluku"], ["Asmat", 138.4, -5.6, "Papua Selatan, ukiran kayu"], ["Dani", 138.9, -4.0, "Lembah Baliem, Papua"], ["Sumba", 119.9, -9.7, "Pulau Sumba"]];
  def("diferensiasi", ["mozaik", "Mozaik Bhinneka", "🎨", "🧶", "#a855f7", "Indonesia adalah mozaik perbedaan yang sejajar. Tunjuk asal suku di peta, golongkan jenis diferensiasi, dan bedakan diferensiasi dari stratifikasi.", "race"], [
    [3, T.map("indo", (n, f) => `Tunjuk daerah asal suku ${n}.`, SUKU)],
    [3, T.bins("Termasuk diferensiasi apa?", ["Ras", "Suku/etnis", "Agama", "Klan", "Profesi", "Gender"], [
      ["Mongoloid, Kaukasoid, Negroid", 0], ["Sunda, Bugis, Dayak", 1], ["Islam, Kristen, Hindu, Buddha", 2], ["Marga Siregar, Nasution", 3], ["Dokter, petani, guru", 4], ["Laki-laki dan perempuan", 5], ["Ras Melanesoid di Papua", 0], ["Suku (klan) Chaniago dan Piliang di Minangkabau", 3], ["Pegawai bank dan nelayan", 4]
    ], "", (lv) => 3 + lv)],
    [2, T.bins("Diferensiasi (horizontal) atau stratifikasi (vertikal)?", ["Diferensiasi", "Stratifikasi"], [["Perbedaan suku Jawa dan Bugis", 0, "sejajar"], ["Perbedaan agama", 0], ["Perbedaan profesi dokter dan arsitek", 0], ["Perbedaan kasta Brahmana dan Sudra", 1, "bertingkat"], ["Perbedaan kaya dan miskin", 1], ["Perbedaan bangsawan dan rakyat biasa", 1]])],
    [1, T.cloze("Ciri ras ditentukan oleh ciri [fisik/biologis|bahasa|agama], sedangkan suku bangsa ditentukan terutama oleh [kesamaan budaya dan bahasa|bentuk rambut|warna kulit].")]
  ], { who: 0 });

  def("mobilitas", ["lift", "Lift Sosial", "🛗", "🏢", "#0891b2", "Status sosial bisa naik, turun, atau bergeser. Naiki lift sosial: tentukan arah mobilitas, generasinya, dan saluran yang dipakai.", "nyawa"], [
    [3, T.bins("Arah mobilitas sosial apa?", ["Vertikal naik", "Vertikal turun", "Horizontal"], [
      ["Anak buruh tani menjadi dokter", 0], ["Staf dipromosikan menjadi manajer", 0], ["Pengusaha bangkrut menjadi pedagang kecil", 1], ["Pejabat dicopot karena korupsi", 1],
      ["Guru SD pindah mengajar ke kota lain", 2, "status sama"], ["Petani beralih menjadi nelayan dengan penghasilan setara", 2], ["Pindah agama tanpa perubahan status", 2]
    ])],
    [3, T.bins("Intragenerasi atau antargenerasi?", ["Intragenerasi", "Antargenerasi"], [["Kasir menjadi manajer toko dalam 10 tahun", 0, "dalam satu generasi"], ["Buruh pabrik kemudian membuka usaha sendiri", 0], ["Ayah petani, anaknya menjadi profesor", 1, "antara orang tua dan anak"], ["Kakek nelayan, cucunya pilot", 1]])],
    [3, T.pairs("Jodohkan saluran mobilitas (Sorokin) dengan contohnya.", [["Pendidikan", "Lulus beasiswa lalu jadi peneliti"], ["Angkatan bersenjata", "Prajurit berprestasi naik pangkat"], ["Organisasi politik", "Aktivis partai menjadi anggota DPR"], ["Organisasi ekonomi", "Pedagang sukses menjadi konglomerat"], ["Perkawinan", "Menikah dengan bangsawan"], ["Lembaga keagamaan", "Santri menjadi ulama terpandang"]])],
    [1, T.multi("Pilih dampak POSITIF mobilitas sosial.", [["Mendorong orang berprestasi", true], ["Mempercepat perubahan sosial", true], ["Konflik antarkelas", false], ["Gangguan psikologis karena turun status", false], ["Meningkatkan integrasi jika terjadi kesetaraan", true]])]
  ]);

  def("konflik", ["jalandamai", "Jalan Damai", "🕊️", "🤝", "#16a34a", "Konflik bisa berujung kekerasan atau perdamaian. Lacak tahap konflik, sumbernya, dan pilih cara penyelesaian yang tepat.", "rebut"], [
    [3, T.order("Urutkan tahapan konflik (Fisher dkk.).", [["Prakonflik", "ketidaksesuaian sasaran, belum terbuka"], ["Konfrontasi", "konflik mulai terbuka"], ["Krisis", "puncak konflik, kekerasan"], ["Akibat", "salah satu pihak menyerah/gencatan"], ["Pascakonflik", "situasi diselesaikan, ketegangan berkurang"]], "", () => 5)],
    [3, T.bins("Sumber konflik apa?", ["Perbedaan individu", "Perbedaan kebudayaan", "Perbedaan kepentingan", "Perubahan sosial"], [
      ["Dua siswa berbeda pendapat tentang tema pentas", 0], ["Pendatang dan warga asli berbeda adat pernikahan", 1], ["Pengusaha ingin membuka pabrik, warga ingin menjaga sawah", 2], ["Generasi muda menolak tradisi lama akibat modernisasi", 3], ["Nelayan tradisional vs kapal pukat harimau", 2], ["Masuknya teknologi membuat buruh lama tersingkir", 3]
    ])],
    [3, T.pairs("Jodohkan cara penyelesaian dengan contohnya.", [["Mediasi", "Tokoh agama netral membantu dua kampung berunding"], ["Arbitrase", "Badan arbitrase memutuskan sengketa dagang"], ["Konsiliasi", "DPRD mempertemukan buruh dan pengusaha"], ["Ajudikasi", "Sengketa diselesaikan lewat pengadilan"], ["Gencatan senjata", "Penghentian perang sementara untuk berunding"]])],
    [1, T.multi("Pilih dampak POSITIF konflik.", [["Memperjelas aspek yang belum jelas", true], ["Meningkatkan solidaritas dalam kelompok", true], ["Memunculkan norma baru", true], ["Hancurnya harta benda", false], ["Dominasi kelompok pemenang", false]])]
  ]);

  def("perubahan", ["mesinwaktu", "Mesin Waktu Sosial", "⏳", "🚀", "#7c3aed", "Naiki mesin waktu dan amati bagaimana masyarakat berubah. Tentukan bentuk perubahan, faktor pendorong dan penghambatnya, serta teori yang menjelaskannya.", "taruhan"], [
    [3, T.bins("Faktor pendorong atau penghambat perubahan?", ["Pendorong", "Penghambat"], [
      ["Kontak dengan kebudayaan lain", 0], ["Sistem pendidikan yang maju", 0], ["Sistem stratifikasi terbuka", 0], ["Penduduk heterogen", 0], ["Ketidakpuasan terhadap keadaan", 0],
      ["Sikap tradisional yang kuat", 1], ["Kepentingan yang tertanam kuat (vested interest)", 1], ["Prasangka terhadap hal baru", 1], ["Kurangnya hubungan dengan masyarakat lain", 1], ["Hambatan ideologis", 1]
    ])],
    [3, T.bins("Bentuk perubahan sosial apa?", ["Evolusi", "Revolusi"], [["Perubahan bahasa gaul dari masa ke masa", 0, "lambat"], ["Bergesernya keluarga besar ke keluarga inti", 0], ["Reformasi 1998 menumbangkan Orde Baru", 1, "cepat dan mendasar"], ["Revolusi Industri mengubah pola kerja", 1], ["Revolusi Prancis 1789", 1], ["Pergeseran pola makan dari sagu ke beras", 0]])],
    [2, T.bins("Perubahan direncanakan atau tidak direncanakan?", ["Direncanakan", "Tidak direncanakan"], [["Program Keluarga Berencana", 0], ["Pembangunan jalan tol desa", 0], ["Munculnya kemacetan akibat jalan tol", 1], ["Urbanisasi akibat pabrik baru", 1], ["Program wajib belajar 12 tahun", 0]])],
    [2, T.pairs("Jodohkan teori perubahan sosial dengan pokok gagasannya.", [["Teori evolusi", "Masyarakat berkembang dari sederhana ke kompleks"], ["Teori siklus", "Perubahan berulang seperti roda: lahir, tumbuh, runtuh"], ["Teori fungsional", "Perubahan satu unsur menyesuaikan unsur lain"], ["Teori konflik", "Perubahan bersumber dari pertentangan kelas"]], "", () => 4)]
  ]);

  def("globalisasi", ["saringan", "Saringan Global", "🌐", "🛡️", "#2563eb", "Arus global deras masuk ke kampungmu. Saring dampaknya, kenali glokalisasi dan hibridisasi, dan dukung komunitas lokal mempertahankan identitasnya.", "race"], [
    [3, T.bins("Dampak globalisasi ini positif atau negatif?", ["Positif", "Negatif"], [["Akses ilmu lewat internet", 0], ["Pasar ekspor produk UMKM", 0], ["Transfer teknologi", 0], ["Gaya hidup konsumtif", 1], ["Lunturnya bahasa daerah", 1], ["Ketergantungan pada produk impor", 1], ["Pertukaran pelajar antarnegara", 0], ["Individualisme", 1]])],
    [3, T.pairs("Jodohkan konsep dengan contohnya.", [["Glokalisasi", "Restoran cepat saji global menjual menu nasi rendang"], ["Hibridisasi", "Musik koplo dicampur EDM"], ["Homogenisasi", "Remaja di banyak negara berpakaian serupa"], ["Westernisasi", "Meniru budaya Barat secara berlebihan"], ["Modernisasi", "Petani memakai drone untuk penyemprotan"]])],
    [2, T.multi("Pilih komunitas lokal yang dikenal kuat mempertahankan adatnya.", [["Suku Baduy (Banten)", true], ["Kampung Naga (Tasikmalaya)", true], ["Desa adat Penglipuran (Bali)", true], ["Wae Rebo (Flores)", true], ["Kawasan bisnis SCBD", false], ["Kota satelit modern", false]])],
    [2, T.cloze("Agar tidak tergerus globalisasi, budaya lokal perlu [disaring dan dilestarikan|ditolak seluruhnya|diganti budaya asing], sehingga kita bersikap [selektif|tertutup|meniru tanpa pilih] terhadap budaya luar.")]
  ]);

  def("masalahsos", ["bengkel", "Bengkel Masalah Sosial", "🛠️", "🏘️", "#ea580c", "Bengkel ini memperbaiki masalah sosial di masyarakat. Diagnosis faktor penyebabnya, pasangkan solusi pemberdayaan, dan susun langkah pemberdayaan komunitas.", "nyawa"], [
    [3, T.bins("Masalah ini terutama bersumber dari faktor apa (Soerjono Soekanto)?", ["Ekonomi", "Biologis", "Psikologis", "Kebudayaan"], [["Kemiskinan dan pengangguran", 0], ["Wabah penyakit menular", 1], ["Stunting akibat kurang gizi", 1], ["Depresi dan bunuh diri", 2], ["Disorganisasi jiwa", 2], ["Kenakalan remaja", 3], ["Perceraian", 3], ["Diskriminasi suku", 3]])],
    [3, T.pairs("Jodohkan masalah sosial dengan program pemberdayaan yang cocok.", [["Pengangguran pemuda desa", "Pelatihan keterampilan dan modal usaha BUMDes"], ["Sampah menumpuk di kampung", "Bank sampah warga"], ["Anak putus sekolah", "Rumah belajar dan beasiswa"], ["Petani terjerat tengkulak", "Koperasi tani"], ["Gizi buruk balita", "Posyandu dan pemberian makanan tambahan"]])],
    [3, T.order("Urutkan langkah pemberdayaan komunitas.", ["Identifikasi masalah bersama warga", "Merumuskan rencana secara partisipatif", "Melaksanakan program", "Monitoring dan evaluasi", "Kemandirian dan keberlanjutan"], "", () => 5)],
    [1, T.cloze("Pemberdayaan yang baik menempatkan warga sebagai [subjek yang terlibat aktif|objek penerima bantuan saja|penonton program] agar hasilnya [berkelanjutan|cepat habis|bergantung pada pihak luar].")]
  ]);
})();
