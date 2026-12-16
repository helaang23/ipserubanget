/* =========================================================
   IPSeru! — Bank materi, soal, pasangan konsep, dan kartu peristiwa
   Tambah bab baru cukup dengan menambah objek di CONTENT.chapters.
   Format soal: {q, o:[4 opsi], a:indeks benar, d:1 mudah|2 sedang|3 sulit, e:penjelasan}
   Format pasangan (Penyusup Konsep): [kata A, kata B, penjelasan perbedaannya]
   Format peristiwa papan: {t:teks, m:langkah (+maju / -mundur), l:pelajaran}
   ========================================================= */
window.CONTENT = {
  subjects: [
    { id: "sosiologi", name: "Sosiologi", icon: "🤝", color: "#8b5cf6", desc: "Membaca pola hubungan antarmanusia: kelompok, lapisan, perbedaan, dan perpindahan status." },
    { id: "geografi", name: "Geografi", icon: "🌏", color: "#0ea5a4", desc: "Memahami penduduk, laut, dan kekayaan alam Indonesia di panggung dunia." },
    { id: "ekonomi", name: "Ekonomi", icon: "💰", color: "#f59e0b", desc: "Mengurai kesejahteraan: kemiskinan, pendapatan, pembangunan, dunia digital, dan kerja." }
  ],
  chapters: [
    /* ===================== SOSIOLOGI ===================== */
    {
      id: "kelompok", subject: "sosiologi", title: "Kelompok Sosial", icon: "👥",
      tagline: "Dari grup WA kelas sampai suporter bola: kenapa manusia selalu berkelompok?",
      cards: [
        { t: "Apa itu Kelompok Sosial?", b: "Himpunan manusia yang hidup bersama dan saling berinteraksi. Menurut Soerjono Soekanto, syaratnya: ada kesadaran sebagai anggota, ada hubungan timbal balik, ada faktor pengikat (nasib, kepentingan, tujuan, ideologi), serta memiliki struktur, kaidah, dan pola perilaku.", ex: "OSIS adalah kelompok sosial. Orang-orang yang kebetulan antre di halte TransJakarta bukan kelompok sosial, karena tidak ada kesadaran keanggotaan dan struktur." },
        { t: "Paguyuban vs Patembayan", b: "Ferdinand Tönnies membedakan Gemeinschaft (paguyuban): ikatan batin yang murni, alami, dan kekal; dengan Gesellschaft (patembayan): ikatan lahir yang bersifat kontrak dan jangka pendek. Paguyuban ada tiga jenis: karena darah (genealogis), karena tempat, dan karena jiwa-pikiran (ideologi).", ex: "Keluarga dan warga desa adat = paguyuban. Karyawan perusahaan dan anggota koperasi = patembayan." },
        { t: "Kelompok Primer & Sekunder", b: "Charles H. Cooley: kelompok primer ditandai hubungan tatap muka, akrab, dan personal. Kelompok sekunder bersifat formal, impersonal, dan berdasarkan kepentingan tertentu.", ex: "Keluarga dan sahabat dekat = primer. Partai politik dan serikat pekerja = sekunder." },
        { t: "In-group & Out-group", b: "W.G. Sumner: in-group adalah kelompok 'kita' tempat seseorang merasa memiliki; out-group adalah 'mereka'. Sikap in-group yang berlebihan dapat melahirkan etnosentrisme (menganggap kelompok sendiri paling unggul).", ex: "Suporter klub bola yang menganggap suporter lain sebagai musuh menunjukkan in-group feeling yang berlebihan dan bisa memicu bentrok." },
        { t: "Membership & Reference Group", b: "Robert K. Merton: membership group adalah kelompok tempat seseorang tercatat sebagai anggota. Reference group (kelompok acuan) adalah kelompok yang dijadikan patokan sikap dan perilaku, walaupun ia bukan anggotanya.", ex: "Siswa SMA yang meniru gaya belajar mahasiswa kedokteran karena bercita-cita jadi dokter menjadikan mahasiswa kedokteran sebagai kelompok acuan." },
        { t: "Kelompok Semu & Dinamika Kelompok", b: "Kerumunan (crowd) dan publik termasuk kelompok tidak teratur: berkumpul sementara tanpa struktur. Kelompok juga dinamis: struktur dan pola interaksinya bisa berubah karena konflik, pergantian anggota, atau situasi baru.", ex: "Penonton konser yang bubar setelah acara adalah kerumunan. Pergantian ketua kelas yang mengubah sistem piket adalah dinamika kelompok." }
      ],
      quiz: [
        { q: "Keluarga dan sahabat karib termasuk kelompok sosial jenis apa menurut Charles H. Cooley?", o: ["Kelompok sekunder", "Kelompok primer", "Kelompok formal", "Out-group"], a: 1, d: 1, e: "Kelompok primer ditandai hubungan tatap muka yang akrab dan personal, seperti keluarga dan sahabat." },
        { q: "Hubungan antara karyawan pabrik dan perusahaan yang didasarkan kontrak kerja merupakan contoh…", o: ["Paguyuban", "Patembayan", "Kelompok primer", "Kerumunan"], a: 1, d: 1, e: "Patembayan (Gesellschaft) adalah ikatan lahir yang bersifat kontrak dan jangka pendek." },
        { q: "Warga sebuah kampung yang rukun karena sudah tinggal berdampingan turun-temurun membentuk…", o: ["Paguyuban karena darah", "Paguyuban karena tempat", "Paguyuban karena jiwa-pikiran", "Patembayan"], a: 1, d: 2, e: "Paguyuban karena tempat (Gemeinschaft of place) terbentuk dari kedekatan tempat tinggal." },
        { q: "Sinta bukan anggota grup musik idolanya, tetapi meniru cara berpakaian dan berbicara mereka. Grup musik itu bagi Sinta adalah…", o: ["Membership group", "In-group", "Reference group", "Kelompok primer"], a: 2, d: 2, e: "Reference group (Merton) adalah kelompok acuan perilaku walaupun seseorang bukan anggotanya." },
        { q: "Penonton konser yang langsung bubar setelah acara selesai TIDAK termasuk kelompok sosial karena…", o: ["Jumlahnya terlalu banyak", "Tidak ada kesadaran keanggotaan dan struktur", "Mereka tidak saling mengenal nama", "Acara berlangsung di malam hari"], a: 1, d: 2, e: "Kerumunan bersifat sementara, tanpa struktur, kaidah, maupun kesadaran keanggotaan." },
        { q: "Sikap 'sekolah kami paling hebat, sekolah lain lawan' mencerminkan konsep…", o: ["In-group dan out-group", "Patembayan", "Kelompok sekunder", "Reference group"], a: 0, d: 1, e: "In-group adalah 'kita', out-group adalah 'mereka'. Bila berlebihan, sikap ini memicu etnosentrisme." },
        { q: "Tokoh yang memperkenalkan konsep in-group dan out-group adalah…", o: ["Ferdinand Tönnies", "Charles H. Cooley", "W.G. Sumner", "Robert K. Merton"], a: 2, d: 2, e: "William Graham Sumner memperkenalkan in-group dan out-group dalam buku Folkways." },
        { q: "Pergantian ketua OSIS yang membuat cara kerja dan pembagian tugas anggota berubah merupakan contoh…", o: ["Disorganisasi", "Dinamika kelompok", "Etnosentrisme", "Kerumunan"], a: 1, d: 2, e: "Dinamika kelompok adalah perubahan struktur dan pola interaksi dalam kelompok." },
        { q: "Berikut yang BUKAN syarat kelompok sosial menurut Soerjono Soekanto adalah…", o: ["Ada kesadaran sebagai bagian kelompok", "Ada hubungan timbal balik", "Seluruh anggota memiliki hubungan darah", "Ada struktur dan kaidah"], a: 2, d: 3, e: "Hubungan darah bukan syarat. Banyak kelompok terbentuk karena tujuan atau kepentingan bersama." },
        { q: "Pesantren dengan ikatan batin kuat antara kiai dan santri karena kesamaan keyakinan termasuk paguyuban…", o: ["Karena darah", "Karena tempat", "Karena jiwa-pikiran", "Karena kontrak"], a: 2, d: 3, e: "Paguyuban karena jiwa-pikiran (ideologi) terbentuk dari kesamaan cita-cita dan keyakinan, meski tidak sedarah atau setempat." }
      ],
      pairs: [
        ["Paguyuban", "Patembayan", "Paguyuban = ikatan batin alami dan kekal (keluarga). Patembayan = ikatan kontrak jangka pendek (perusahaan)."],
        ["Kelompok Primer", "Kelompok Sekunder", "Primer = akrab, tatap muka, personal. Sekunder = formal dan impersonal."],
        ["In-group", "Out-group", "In-group = kelompok 'kita'. Out-group = kelompok 'mereka'."],
        ["Kerumunan", "Publik", "Kerumunan = berkumpul fisik di satu tempat. Publik = kumpulan orang yang tidak harus bertemu fisik, disatukan oleh media/isu yang sama."],
        ["Arisan RT", "Koperasi Sekolah", "Arisan RT dekat dengan paguyuban (rasa kekeluargaan). Koperasi = patembayan berbasis aturan dan kepentingan ekonomi."],
        ["Reference Group", "Membership Group", "Membership = kelompok tempat kita resmi menjadi anggota. Reference = kelompok acuan perilaku, belum tentu kita anggotanya."]
      ],
      sort: {
        prompt: "Paguyuban atau Patembayan?",
        cats: ["Paguyuban", "Patembayan"],
        items: [["Keluarga inti", 0], ["Perkumpulan marga Batak", 0], ["Warga desa adat Baduy", 0], ["Kelompok gotong royong kampung", 0], ["Pesantren dengan ikatan kiai-santri", 0], ["Serikat buruh pabrik", 1], ["Perseroan terbatas (PT)", 1], ["Koperasi simpan pinjam", 1], ["Karyawan minimarket", 1], ["Ikatan profesi dokter", 1]]
      },
      events: [
        { t: "Kerja bakti RT diikuti semua warga. Solidaritas paguyuban menguat!", m: 2, l: "Paguyuban ditandai ikatan batin dan gotong royong." },
        { t: "Grup WA kelas ribut gara-gara hoaks. Kelompok sempat kacau.", m: -1, l: "Dinamika kelompok bisa dipicu konflik informasi." },
        { t: "Kamu bergabung ekskul robotik dan menemukan kelompok acuan untuk cita-citamu.", m: 2, l: "Reference group memotivasi perilaku positif." },
        { t: "Tawuran antarsekolah pecah karena fanatisme almamater.", m: -2, l: "In-group feeling berlebihan memicu etnosentrisme dan konflik." },
        { t: "Ketua kelas baru membuat pembagian tugas piket yang jelas.", m: 1, l: "Struktur dan kaidah membuat kelompok berfungsi baik." },
        { t: "Kamu hanya ikut-ikutan kerumunan demo tanpa tahu isinya.", m: -1, l: "Kerumunan mudah terbawa emosi massa; berpikir kritis itu penting." }
      ]
    },
    {
      id: "stratifikasi", subject: "sosiologi", title: "Stratifikasi Sosial", icon: "🔺",
      tagline: "Kenapa ada yang di puncak dan ada yang di dasar? Rasakan sendiri di tiga medan masyarakat.",
      featured: true,
      cards: [
        { t: "Apa itu Stratifikasi Sosial?", b: "Pitirim A. Sorokin: stratifikasi sosial adalah pembedaan penduduk ke dalam kelas-kelas secara bertingkat (hierarkis). Kata stratum berarti lapisan. Dasarnya bisa kekayaan, kekuasaan, kehormatan, dan ilmu pengetahuan.", ex: "Di desa, tuan tanah, petani penggarap, dan buruh tani menempati lapisan yang berbeda." },
        { t: "Stratifikasi Tertutup", b: "Perpindahan antarlapisan hampir mustahil, kecuali lewat kelahiran. Status bersifat ascribed (diperoleh sejak lahir).", ex: "Sistem kasta Hindu tradisional di India (Brahmana, Ksatria, Waisya, Sudra) dan politik apartheid di Afrika Selatan (1948–1994)." },
        { t: "Stratifikasi Terbuka", b: "Setiap orang berpeluang naik atau turun lapisan berdasarkan usaha dan kemampuan. Status bersifat achieved (diraih).", ex: "Anak petani dari desa menjadi dokter berkat beasiswa; pengusaha bisa bangkrut dan turun lapisan." },
        { t: "Stratifikasi Campuran", b: "Gabungan tertutup dan terbuka: keturunan/warisan masih memberi keuntungan, tetapi prestasi juga menentukan. Banyak masyarakat Indonesia modern bersifat campuran.", ex: "Bangsawan Bali yang merantau ke Jakarta tetap dihormati di kampung asalnya, tetapi di kantor ia dinilai dari kinerja." },
        { t: "Ascribed, Achieved, Assigned", b: "Ralph Linton: ascribed status diperoleh sejak lahir (jenis kelamin, gelar bangsawan); achieved status diraih lewat usaha (gelar sarjana, juara); assigned status diberikan pihak lain sebagai penghargaan (gelar pahlawan nasional).", ex: "Gelar 'Raden' = ascribed. Gelar S.T. = achieved. Kalpataru dari pemerintah = assigned." },
        { t: "Teori-teori Stratifikasi", b: "Karl Marx: kelas ditentukan kepemilikan alat produksi (borjuis vs proletar). Max Weber: tiga dimensi — kelas (ekonomi), status (kehormatan), partai (kekuasaan). Davis & Moore (fungsionalis): stratifikasi memotivasi orang berkemampuan mengisi posisi penting.", ex: "Simbol status seperti rumah mewah, kendaraan, dan gaya hidup memperlihatkan posisi seseorang dalam lapisan." }
      ],
      quiz: [
        { q: "Sistem kasta pada masyarakat Hindu tradisional di India merupakan contoh stratifikasi…", o: ["Terbuka", "Tertutup", "Campuran", "Horizontal"], a: 1, d: 1, e: "Dalam sistem kasta, status diperoleh sejak lahir dan hampir tidak bisa berpindah." },
        { q: "Anak buruh tani menjadi dokter berkat beasiswa. Ini menunjukkan stratifikasi…", o: ["Tertutup dan ascribed status", "Terbuka dan achieved status", "Tertutup dan assigned status", "Campuran dan ascribed status"], a: 1, d: 1, e: "Stratifikasi terbuka memungkinkan status diraih (achieved) melalui usaha seperti pendidikan." },
        { q: "Gelar 'Raden' yang dimiliki seseorang sejak lahir termasuk…", o: ["Achieved status", "Assigned status", "Ascribed status", "Simbol status"], a: 2, d: 1, e: "Ascribed status diperoleh otomatis sejak lahir, tanpa usaha." },
        { q: "Gelar Pahlawan Nasional yang diberikan negara kepada tokoh berjasa termasuk…", o: ["Ascribed status", "Achieved status", "Assigned status", "Kasta"], a: 2, d: 2, e: "Assigned status adalah status yang diberikan pihak lain sebagai penghargaan." },
        { q: "Tokoh yang mendefinisikan stratifikasi sebagai 'pembedaan penduduk ke dalam kelas-kelas secara bertingkat' adalah…", o: ["Pitirim A. Sorokin", "Karl Marx", "Ralph Linton", "Ferdinand Tönnies"], a: 0, d: 2, e: "Definisi klasik ini berasal dari Pitirim A. Sorokin." },
        { q: "Menurut Karl Marx, kelas sosial ditentukan oleh…", o: ["Tingkat pendidikan", "Kepemilikan alat produksi", "Keturunan bangsawan", "Kehormatan di masyarakat"], a: 1, d: 2, e: "Marx membagi masyarakat menjadi borjuis (pemilik alat produksi) dan proletar (pekerja)." },
        { q: "Max Weber membagi dimensi stratifikasi menjadi…", o: ["Kasta, wangsa, warna", "Kelas, status, partai", "Borjuis, proletar, petani", "Primer, sekunder, tersier"], a: 1, d: 3, e: "Weber: kelas (ekonomi), status (kehormatan/gaya hidup), partai (kekuasaan)." },
        { q: "Teori Davis-Moore memandang stratifikasi sebagai…", o: ["Sumber penindasan kelas pekerja", "Hal fungsional agar posisi penting diisi orang yang mampu", "Warisan budaya feodal yang harus dihapus", "Akibat langsung kolonialisme"], a: 1, d: 3, e: "Kaum fungsionalis melihat imbalan tinggi memotivasi orang berkemampuan mengisi posisi penting." },
        { q: "Masyarakat yang masih menghormati keturunan bangsawan, tetapi jabatan kantor diraih lewat pendidikan, menganut stratifikasi…", o: ["Tertutup", "Terbuka", "Campuran", "Kasta"], a: 2, d: 2, e: "Unsur keturunan (tertutup) dan prestasi (terbuka) berjalan bersamaan: campuran." },
        { q: "Memamerkan jam tangan mewah di media sosial untuk menunjukkan posisi sosial disebut…", o: ["Simbol status", "Mobilitas sosial", "Diferensiasi sosial", "Status assigned"], a: 0, d: 1, e: "Simbol status adalah tanda-tanda yang memperlihatkan kedudukan seseorang dalam lapisan sosial." }
      ],
      pairs: [
        ["Stratifikasi Tertutup", "Stratifikasi Terbuka", "Tertutup = tidak bisa pindah lapisan (kasta). Terbuka = bisa naik-turun lewat usaha."],
        ["Ascribed Status", "Achieved Status", "Ascribed = sejak lahir. Achieved = diraih lewat usaha."],
        ["Achieved Status", "Assigned Status", "Achieved = hasil usaha sendiri. Assigned = diberikan pihak lain sebagai penghargaan."],
        ["Borjuis", "Proletar", "Konsep Marx: borjuis memiliki alat produksi, proletar menjual tenaga kerja."],
        ["Kasta", "Kelas Sosial", "Kasta bersifat tertutup dan turun-temurun. Kelas sosial lebih terbuka, berbasis ekonomi."],
        ["Kelas Atas", "Kelas Menengah", "Keduanya lapisan dalam stratifikasi ekonomi; berbeda dalam kekayaan, gaya hidup, dan akses."]
      ],
      sort: {
        prompt: "Termasuk status apa?",
        cats: ["Ascribed", "Achieved", "Assigned"],
        items: [["Gelar bangsawan sejak lahir", 0], ["Jenis kelamin", 0], ["Kasta Brahmana", 0], ["Putra mahkota pewaris takhta", 0], ["Juara olimpiade sains", 1], ["Gelar sarjana teknik", 1], ["Jabatan manajer hasil kerja keras", 1], ["Gelar Pahlawan Nasional", 2], ["Penghargaan Kalpataru", 2], ["Gelar Doktor Honoris Causa", 2]]
      },
      events: [
        { t: "Beasiswa KIP Kuliah membuka jalan anak petani ke universitas.", m: 3, l: "Pendidikan adalah saluran utama stratifikasi terbuka." },
        { t: "Biaya les privat mahal, kamu kalah start dari teman.", m: -1, l: "Privilese kelas atas memberi akses lebih besar." },
        { t: "Nepotisme! Jabatan diberikan pada kerabat pejabat.", m: -2, l: "Nepotisme menutup peluang achieved status bagi yang lain." },
        { t: "Kamu memenangkan lomba debat nasional.", m: 2, l: "Prestasi menghasilkan achieved status." },
        { t: "Kamu mendapat penghargaan siswa teladan dari dinas pendidikan.", m: 1, l: "Penghargaan dari pihak lain = assigned status." },
        { t: "Kamu diejek karena tidak punya HP terbaru.", m: -1, l: "Simbol status bisa memicu diskriminasi; nilai diri tidak ditentukan barang." }
      ]
    },
    {
      id: "diferensiasi", subject: "sosiologi", title: "Diferensiasi Sosial", icon: "🌈",
      tagline: "Berbeda tapi sejajar: 1.340 suku, banyak agama, satu Indonesia.",
      cards: [
        { t: "Apa itu Diferensiasi Sosial?", b: "Pembedaan anggota masyarakat secara horizontal (sejajar), tidak bertingkat. Tidak ada kelompok yang lebih tinggi atau rendah.", ex: "Suku Jawa tidak lebih tinggi dari suku Bugis; profesi guru tidak 'di atas' nelayan dalam diferensiasi profesi." },
        { t: "Ciri Fisik (Ras)", b: "A.L. Kroeber mengelompokkan ras: Mongoloid, Kaukasoid, Negroid, dan ras khusus. Mayoritas penduduk Indonesia bagian barat termasuk Mongoloid-Melayu, sedangkan sebagian besar penduduk Papua termasuk Melanesoid.", ex: "Perbedaan warna kulit dan bentuk rambut antarwarga Indonesia adalah diferensiasi ras." },
        { t: "Suku Bangsa", b: "Kelompok yang diikat kesadaran kesatuan budaya, bahasa, dan asal-usul. Sensus Penduduk 2010 mencatat 1.340 suku bangsa di Indonesia; suku Jawa adalah yang terbesar.", ex: "Minangkabau, Dayak, Bugis, Sasak, Asmat — semuanya sejajar." },
        { t: "Agama, Klan, Profesi, Gender", b: "Diferensiasi juga berdasarkan agama, klan (marga/fam), profesi, dan jenis kelamin/gender. Sejak putusan MK tahun 2017, penghayat kepercayaan dapat dicantumkan di kolom KTP.", ex: "Marga Siregar dan Nasution (Batak), fam Pattinama (Maluku); profesi petani, programmer, dan perawat." },
        { t: "Primordialisme & Etnosentrisme", b: "Primordialisme: sikap mempertahankan ikatan asal (suku, daerah, agama) secara berlebihan. Etnosentrisme: menilai budaya lain dengan ukuran budaya sendiri dan menganggapnya paling baik.", ex: "Hanya mau memilih ketua kelas dari daerah asal sendiri adalah bentuk primordialisme." },
        { t: "Multikulturalisme", b: "Sikap menerima dan menghargai keragaman budaya secara setara. Diferensiasi ≠ stratifikasi: perbedaan bukan alasan untuk merendahkan.", ex: "Festival budaya sekolah yang menampilkan tarian dari berbagai daerah melatih sikap multikultural." }
      ],
      quiz: [
        { q: "Diferensiasi sosial membedakan masyarakat secara…", o: ["Vertikal", "Horizontal", "Diagonal", "Hierarkis"], a: 1, d: 1, e: "Diferensiasi bersifat horizontal atau sejajar, tidak bertingkat." },
        { q: "Pengelompokan berdasarkan marga pada masyarakat Batak termasuk diferensiasi…", o: ["Ras", "Profesi", "Klan", "Agama"], a: 2, d: 1, e: "Klan adalah kesatuan kekerabatan berdasarkan garis keturunan, seperti marga." },
        { q: "Sikap mempertahankan ikatan asal (suku, daerah) secara berlebihan disebut…", o: ["Primordialisme", "Multikulturalisme", "Asimilasi", "Akulturasi"], a: 0, d: 2, e: "Primordialisme dapat mengancam persatuan bila berlebihan." },
        { q: "Sebagian besar penduduk asli Papua termasuk ras…", o: ["Mongoloid", "Kaukasoid", "Melanesoid", "Negrito"], a: 2, d: 2, e: "Penduduk Papua umumnya termasuk ras Melanesoid." },
        { q: "Berikut yang BUKAN contoh diferensiasi sosial adalah…", o: ["Perbedaan suku Jawa dan Sunda", "Perbedaan agama Islam dan Kristen", "Pembagian kelas atas dan bawah berdasarkan kekayaan", "Perbedaan profesi petani dan nelayan"], a: 2, d: 2, e: "Pembagian kelas berdasarkan kekayaan bersifat vertikal = stratifikasi." },
        { q: "Sikap menerima dan menghargai keragaman budaya secara setara disebut…", o: ["Etnosentrisme", "Multikulturalisme", "Primordialisme", "Chauvinisme"], a: 1, d: 1, e: "Multikulturalisme menempatkan semua budaya sederajat." },
        { q: "Sejak putusan MK tahun 2017, kelompok yang dapat dicantumkan di kolom agama KTP selain enam agama adalah…", o: ["Pendatang asing", "Penghayat kepercayaan", "Ateis", "Pemeluk agama ganda"], a: 1, d: 3, e: "Putusan MK 2017 mengakui penghayat kepercayaan dalam dokumen kependudukan." },
        { q: "Menurut Sensus Penduduk 2010, jumlah suku bangsa di Indonesia sekitar…", o: ["340", "740", "1.340", "3.400"], a: 2, d: 3, e: "BPS mencatat 1.340 suku bangsa pada SP2010." },
        { q: "Menilai makanan daerah lain 'aneh dan tidak enak' karena berbeda dengan makanan daerah sendiri mencerminkan…", o: ["Etnosentrisme", "Toleransi", "Mobilitas", "Diferensiasi profesi"], a: 0, d: 2, e: "Etnosentrisme memakai ukuran budaya sendiri untuk menilai budaya lain." }
      ],
      pairs: [
        ["Diferensiasi Sosial", "Stratifikasi Sosial", "Diferensiasi = horizontal/sejajar. Stratifikasi = vertikal/bertingkat."],
        ["Ras", "Suku Bangsa", "Ras = ciri fisik biologis. Suku bangsa = kesamaan budaya, bahasa, asal-usul."],
        ["Primordialisme", "Etnosentrisme", "Primordialisme = memegang ikatan asal berlebihan. Etnosentrisme = menilai budaya lain dengan ukuran budaya sendiri."],
        ["Klan", "Suku", "Klan = kekerabatan sedarah (marga). Suku = kesatuan budaya yang lebih luas."],
        ["Gender", "Jenis Kelamin", "Jenis kelamin = biologis. Gender = peran dan sifat yang dikonstruksi masyarakat."],
        ["Multikulturalisme", "Toleransi", "Toleransi = membiarkan dan menghormati perbedaan. Multikulturalisme = memandang semua budaya setara dan merayakannya."]
      ],
      sort: {
        prompt: "Diferensiasi berdasarkan apa?",
        cats: ["Ras", "Suku Bangsa", "Klan", "Profesi"],
        items: [["Melanesoid", 0], ["Mongoloid", 0], ["Kaukasoid", 0], ["Minangkabau", 1], ["Dayak", 1], ["Bugis", 1], ["Marga Siregar", 2], ["Marga Nasution", 2], ["Nelayan", 3], ["Programmer", 3], ["Perawat", 3]]
      },
      events: [
        { t: "Festival budaya sekolah menampilkan tarian dari 10 daerah.", m: 2, l: "Multikulturalisme memperkuat persatuan." },
        { t: "Kampanye politik memainkan isu SARA.", m: -2, l: "Politisasi perbedaan memicu konflik." },
        { t: "Kamu belajar bahasa daerah dari teman sebangku.", m: 1, l: "Interaksi lintas budaya mengurangi prasangka." },
        { t: "Stereotip negatif terhadap suku tertentu beredar di grup chat.", m: -1, l: "Stereotip adalah bibit diskriminasi." },
        { t: "Kelompok belajarmu beranggotakan beragam suku dan agama, hasilnya kreatif!", m: 2, l: "Keragaman memperkaya sudut pandang." }
      ]
    },
    {
      id: "mobilitas", subject: "sosiologi", title: "Mobilitas Sosial", icon: "🪜",
      tagline: "Naik, turun, atau geser? Peta jalan perpindahan status sosial.",
      cards: [
        { t: "Apa itu Mobilitas Sosial?", b: "Perpindahan individu atau kelompok dari satu status sosial ke status lainnya (Horton & Hunt). Bisa naik, turun, atau setara.", ex: "Karyawan yang naik jabatan, pengusaha yang bangkrut, atau guru yang pindah sekolah." },
        { t: "Vertikal Naik & Turun", b: "Vertikal naik (social climbing): masuk ke kedudukan lebih tinggi atau membentuk kelompok baru yang lebih tinggi. Vertikal turun (social sinking): turun kedudukan atau turunnya derajat kelompok.", ex: "Prajurit naik pangkat = naik. Pejabat dipecat karena korupsi = turun." },
        { t: "Mobilitas Horizontal & Geografis", b: "Horizontal: perpindahan ke kedudukan yang setara. Mobilitas geografis: perpindahan tempat (urbanisasi, transmigrasi, migrasi internasional).", ex: "Guru SD dipindahtugaskan ke SD lain dengan golongan sama." },
        { t: "Intragenerasi & Antargenerasi", b: "Intragenerasi: perubahan status dalam satu generasi (sepanjang hidup seseorang). Antargenerasi: perbedaan status antara orang tua dan anak.", ex: "Staf yang menjadi direktur = intragenerasi. Anak nelayan menjadi menteri = antargenerasi." },
        { t: "Saluran Mobilitas (Sorokin)", b: "Pitirim Sorokin menyebut saluran: angkatan bersenjata, lembaga pendidikan, lembaga keagamaan, organisasi politik, organisasi ekonomi, organisasi keahlian, dan perkawinan.", ex: "Masuk Akmil, kuliah dengan beasiswa, terpilih sebagai anggota DPRD, atau menikah dengan keluarga terpandang." },
        { t: "Faktor & Dampak", b: "Pendorong: pendidikan, ekonomi, kesempatan, motivasi. Penghambat: kemiskinan, diskriminasi (gender, ras), sistem tertutup. Dampak positif: motivasi berprestasi, kemajuan. Dampak negatif: konflik antarkelas dan antargenerasi.", ex: "Kesempatan digital membuat kreator konten dari desa bisa naik status ekonomi." }
      ],
      quiz: [
        { q: "Pegawai bank pindah ke cabang lain dengan jabatan dan gaji yang sama. Ini mobilitas…", o: ["Vertikal naik", "Vertikal turun", "Horizontal", "Antargenerasi"], a: 2, d: 1, e: "Perpindahan ke kedudukan yang setara adalah mobilitas horizontal." },
        { q: "Pejabat yang terjerat korupsi lalu diberhentikan mengalami…", o: ["Social climbing", "Social sinking", "Mobilitas horizontal", "Mobilitas geografis"], a: 1, d: 1, e: "Social sinking adalah mobilitas vertikal turun." },
        { q: "Ayah seorang buruh, anaknya menjadi menteri. Ini contoh mobilitas…", o: ["Intragenerasi naik", "Antargenerasi naik", "Horizontal", "Antargenerasi turun"], a: 1, d: 2, e: "Perbandingan status antara orang tua dan anak = antargenerasi." },
        { q: "Seorang karyawan memulai karier sebagai staf, lalu menjadi manajer 10 tahun kemudian. Ini mobilitas…", o: ["Antargenerasi", "Intragenerasi", "Horizontal", "Geografis"], a: 1, d: 2, e: "Perubahan status dalam rentang hidup seseorang = intragenerasi." },
        { q: "Berikut yang BUKAN saluran mobilitas menurut Sorokin adalah…", o: ["Angkatan bersenjata", "Lembaga pendidikan", "Perkawinan", "Kerumunan"], a: 3, d: 2, e: "Kerumunan bersifat sementara dan tidak menjadi saluran mobilitas." },
        { q: "Membentuk kelompok baru yang derajatnya lebih tinggi dari kelompok asal termasuk…", o: ["Social sinking", "Social climbing", "Mobilitas horizontal", "Diferensiasi"], a: 1, d: 3, e: "Social climbing mencakup naik ke posisi yang sudah ada maupun membentuk kelompok baru yang lebih tinggi." },
        { q: "Faktor yang menghambat mobilitas sosial adalah…", o: ["Beasiswa pendidikan", "Diskriminasi gender", "Akses internet", "Pelatihan kerja"], a: 1, d: 1, e: "Diskriminasi menutup peluang seseorang untuk naik lapisan." },
        { q: "Salah satu dampak negatif mobilitas sosial adalah…", o: ["Meningkatnya motivasi belajar", "Konflik antargenerasi", "Pembangunan berjalan cepat", "Munculnya inovasi"], a: 1, d: 2, e: "Perbedaan nilai antara generasi yang naik status dan orang tuanya bisa memicu konflik." }
      ],
      pairs: [
        ["Mobilitas Vertikal", "Mobilitas Horizontal", "Vertikal = naik/turun lapisan. Horizontal = pindah ke posisi setara."],
        ["Social Climbing", "Social Sinking", "Climbing = naik status. Sinking = turun status."],
        ["Intragenerasi", "Antargenerasi", "Intra = dalam satu masa hidup. Antar = dibandingkan dengan generasi orang tua."],
        ["Urbanisasi", "Transmigrasi", "Urbanisasi = desa ke kota. Transmigrasi = pulau padat ke pulau jarang (program pemerintah)."],
        ["Saluran Pendidikan", "Saluran Perkawinan", "Dua saluran mobilitas: lewat sekolah/kuliah vs lewat pernikahan dengan keluarga berstatus tinggi."]
      ],
      sort: {
        prompt: "Jenis mobilitas apa?",
        cats: ["Vertikal Naik", "Vertikal Turun", "Horizontal"],
        items: [["Lulusan SMK diterima jadi supervisor", 0], ["Atlet desa juara SEA Games diangkat jadi PNS", 0], ["Prajurit naik pangkat", 0], ["Pengusaha bangkrut akibat pandemi", 1], ["Kepala desa diberhentikan karena korupsi", 1], ["Artis kehilangan popularitas dan pekerjaan", 1], ["Guru pindah tugas ke sekolah lain", 2], ["Karyawan pindah divisi dengan gaji sama", 2], ["Dokter puskesmas dimutasi ke puskesmas lain", 2]]
      },
      board: { ladders: ["Saluran Pendidikan", "Saluran Karier", "Saluran Perkawinan"], snakes: ["PHK Massal", "Terjerat Korupsi", "Usaha Bangkrut"] },
      events: [
        { t: "Kamu lolos SNBP berkat nilai rapor yang konsisten!", m: 3, l: "Pendidikan = saluran mobilitas vertikal naik." },
        { t: "PHK massal akibat otomatisasi pabrik.", m: -3, l: "Social sinking bisa terjadi karena perubahan teknologi." },
        { t: "Kamu terpilih menjadi ketua organisasi pemuda tingkat provinsi.", m: 2, l: "Organisasi politik/kemasyarakatan adalah saluran mobilitas." },
        { t: "Pindah sekolah ke kota lain di kelas yang sama.", m: 0, l: "Itu mobilitas horizontal + geografis: posisi setara." },
        { t: "Usaha keluarga gulung tikar karena kalah bersaing.", m: -2, l: "Mobilitas turun antargenerasi bisa terjadi." },
        { t: "Kamu mendapat beasiswa kursus coding dan diterima kerja remote.", m: 2, l: "Ekonomi digital membuka saluran mobilitas baru." }
      ]
    },

    /* ===================== GEOGRAFI ===================== */
    {
      id: "kependudukan", subject: "geografi", title: "Dinamika Kependudukan", icon: "👨‍👩‍👧‍👦",
      tagline: "270 juta jiwa: bonus atau beban? Kamu yang menentukan.",
      cards: [
        { t: "Komponen Dinamika Penduduk", b: "Jumlah penduduk berubah karena kelahiran (fertilitas), kematian (mortalitas), dan migrasi. Rumus pertumbuhan total: P = (L − M) + (I − E). L = lahir, M = mati, I = imigrasi (masuk), E = emigrasi (keluar).", ex: "Jika di sebuah kota L = 500, M = 200, I = 100, E = 150, maka pertumbuhan = 250 jiwa." },
        { t: "Potret Penduduk Indonesia", b: "Sensus Penduduk 2020 mencatat 270,2 juta jiwa dengan laju pertumbuhan 1,25% per tahun (2010–2020). Lebih dari separuh penduduk tinggal di Pulau Jawa yang luasnya hanya sekitar 7% daratan Indonesia.", ex: "Kepadatan tinggi di Jawa memicu masalah perumahan, kemacetan, dan alih fungsi lahan." },
        { t: "Piramida Penduduk", b: "Ekspansif (muda): alas lebar, kelahiran tinggi. Stasioner: kelahiran dan kematian relatif seimbang. Konstruktif (tua): alas menyempit, banyak lansia. Indonesia sedang bertransisi dari ekspansif ke stasioner.", ex: "Jepang memiliki piramida konstruktif karena angka kelahiran sangat rendah." },
        { t: "Rasio Ketergantungan & Bonus Demografi", b: "Dependency Ratio (DR) = (penduduk 0–14 + 65+) / penduduk 15–64 × 100. Bonus demografi terjadi saat penduduk usia produktif jauh lebih banyak, sehingga DR rendah. Indonesia diperkirakan menikmatinya hingga sekitar 2035–2045.", ex: "Bonus demografi hanya menjadi berkah jika usia produktif terdidik dan punya pekerjaan." },
        { t: "Migrasi", b: "Urbanisasi (desa → kota), transmigrasi (pulau padat → jarang, program pemerintah), ruralisasi (kota → desa), serta migrasi internasional (imigrasi, emigrasi). Everett S. Lee: ada faktor pendorong di daerah asal dan faktor penarik di daerah tujuan.", ex: "Lapangan kerja di Jakarta = faktor penarik; lahan pertanian menyempit di desa = faktor pendorong." },
        { t: "Ukuran Fertilitas & Mortalitas", b: "Angka kelahiran kasar (CBR) = jumlah kelahiran per 1.000 penduduk dalam setahun. Angka kematian kasar (CDR) = jumlah kematian per 1.000 penduduk. Program KB menekan fertilitas; gizi dan layanan kesehatan menekan mortalitas.", ex: "Jika lahir 3.000 bayi di daerah berpenduduk 150.000 jiwa, CBR = 20 per 1.000 penduduk." }
      ],
      quiz: [
        { q: "Rumus pertumbuhan penduduk total adalah…", o: ["P = L − M", "P = (L − M) + (I − E)", "P = (L + M) − (I + E)", "P = I − E"], a: 1, d: 1, e: "Pertumbuhan total memperhitungkan pertumbuhan alami (L − M) dan migrasi neto (I − E)." },
        { q: "Piramida penduduk dengan alas lebar dan puncak runcing menunjukkan…", o: ["Penduduk tua", "Penduduk muda (ekspansif)", "Penduduk stasioner", "Penduduk menurun"], a: 1, d: 1, e: "Alas lebar = banyak penduduk usia muda karena kelahiran tinggi." },
        { q: "Bonus demografi terjadi ketika…", o: ["Jumlah lansia sangat besar", "Penduduk usia produktif jauh lebih banyak dari usia nonproduktif", "Angka kelahiran sangat tinggi", "Banyak penduduk beremigrasi"], a: 1, d: 1, e: "Saat proporsi usia produktif besar, rasio ketergantungan rendah." },
        { q: "Penduduk usia 0–14 = 30 juta, 65+ = 10 juta, 15–64 = 80 juta. Rasio ketergantungannya adalah…", o: ["40", "50", "60", "80"], a: 1, d: 2, e: "DR = (30 + 10) / 80 × 100 = 50. Artinya 100 orang produktif menanggung 50 orang nonproduktif." },
        { q: "Di suatu kota: lahir 500, mati 200, datang 100, pindah keluar 150. Pertumbuhan penduduknya…", o: ["150 jiwa", "250 jiwa", "350 jiwa", "450 jiwa"], a: 1, d: 2, e: "(500 − 200) + (100 − 150) = 300 − 50 = 250 jiwa." },
        { q: "Perpindahan penduduk dari pulau padat ke pulau jarang yang diatur pemerintah disebut…", o: ["Urbanisasi", "Ruralisasi", "Transmigrasi", "Emigrasi"], a: 2, d: 1, e: "Transmigrasi adalah program pemerataan penduduk." },
        { q: "Tersedianya banyak lapangan kerja di kota termasuk faktor… bagi migran.", o: ["Pendorong", "Penarik", "Penghambat", "Netral"], a: 1, d: 1, e: "Faktor penarik (pull factor) berada di daerah tujuan." },
        { q: "Di daerah berpenduduk 150.000 jiwa lahir 3.000 bayi dalam setahun. CBR-nya adalah…", o: ["2 per 1.000", "20 per 1.000", "50 per 1.000", "200 per 1.000"], a: 1, d: 3, e: "CBR = 3.000 / 150.000 × 1.000 = 20 kelahiran per 1.000 penduduk." },
        { q: "Jika bonus demografi tidak diimbangi lapangan kerja dan pendidikan, akibatnya…", o: ["Pengangguran meningkat", "Angka kelahiran turun", "Kualitas SDM pasti naik", "Piramida menjadi konstruktif"], a: 0, d: 2, e: "Usia produktif tanpa pekerjaan berubah menjadi beban (demographic burden)." },
        { q: "Hasil Sensus Penduduk 2020 menunjukkan jumlah penduduk Indonesia sekitar…", o: ["237,6 juta", "255,5 juta", "270,2 juta", "300,1 juta"], a: 2, d: 2, e: "SP2020 mencatat 270,20 juta jiwa." }
      ],
      pairs: [
        ["Urbanisasi", "Transmigrasi", "Urbanisasi = desa ke kota. Transmigrasi = pulau padat ke pulau jarang lewat program pemerintah."],
        ["Fertilitas", "Mortalitas", "Fertilitas = kelahiran. Mortalitas = kematian."],
        ["Piramida Ekspansif", "Piramida Konstruktif", "Ekspansif = penduduk muda. Konstruktif = penduduk tua."],
        ["Imigrasi", "Emigrasi", "Imigrasi = masuk ke suatu negara. Emigrasi = keluar dari suatu negara."],
        ["Bonus Demografi", "Rasio Ketergantungan", "Bonus demografi terjadi ketika rasio ketergantungan rendah."],
        ["Faktor Pendorong", "Faktor Penarik", "Pendorong ada di daerah asal, penarik ada di daerah tujuan."]
      ],
      sort: {
        prompt: "Faktor migrasi desa ke kota:",
        cats: ["Pendorong (di desa)", "Penarik (di kota)"],
        items: [["Lahan pertanian makin sempit", 0], ["Minim lapangan kerja", 0], ["Gagal panen akibat kekeringan", 0], ["Bencana alam berulang", 0], ["Upah kerja lebih tinggi", 1], ["Fasilitas pendidikan lengkap", 1], ["Rumah sakit modern", 1], ["Hiburan dan gaya hidup modern", 1]]
      },
      events: [
        { t: "Program KB berhasil menekan angka kelahiran.", m: 2, l: "Pengendalian fertilitas membantu kualitas penduduk." },
        { t: "Gelombang urbanisasi membuat permukiman kumuh bertambah.", m: -2, l: "Urbanisasi tanpa perencanaan menimbulkan masalah kota." },
        { t: "Pelatihan vokasi untuk pemuda: bonus demografi dimanfaatkan!", m: 3, l: "Bonus demografi butuh SDM terampil." },
        { t: "Angka stunting tinggi di daerahmu.", m: -2, l: "Stunting menurunkan kualitas SDM masa depan." },
        { t: "Pembangunan merata di luar Jawa mengurangi kepadatan.", m: 2, l: "Pemerataan pembangunan menekan arus migrasi ke Jawa." }
      ]
    },
    {
      id: "maritim", subject: "geografi", title: "Poros Maritim Dunia", icon: "⚓",
      tagline: "Laut bukan pemisah, melainkan pemersatu. Kenali ALKI, ZEE, dan tol laut!",
      cards: [
        { t: "Visi Poros Maritim Dunia", b: "Dicanangkan Presiden Joko Widodo pada KTT Asia Timur di Naypyidaw, Myanmar, 13 November 2014. Lima pilarnya: budaya maritim, pengelolaan sumber daya laut, infrastruktur dan konektivitas maritim, diplomasi maritim, serta pertahanan maritim.", ex: "Program tol laut dan pembangunan pelabuhan adalah wujud pilar konektivitas." },
        { t: "Posisi Strategis Indonesia", b: "Indonesia terletak di antara dua benua (Asia dan Australia) dan dua samudra (Hindia dan Pasifik). Sebagai negara kepulauan dengan lebih dari 17.000 pulau, Indonesia memiliki salah satu garis pantai terpanjang di dunia.", ex: "Jalur pelayaran dunia dari Timur Tengah ke Asia Timur melewati perairan Indonesia." },
        { t: "Deklarasi Djuanda & UNCLOS", b: "Deklarasi Djuanda (13 Desember 1957) menyatakan laut di antara pulau-pulau Indonesia adalah wilayah NKRI. Konsep negara kepulauan ini diakui dalam UNCLOS 1982 dan diratifikasi lewat UU No. 17 Tahun 1985. Tanggal 13 Desember diperingati sebagai Hari Nusantara.", ex: "Sebelum Djuanda, laut teritorial hanya 3 mil dari pantai, sehingga ada 'laut bebas' di tengah Nusantara." },
        { t: "Zona-zona Laut", b: "Laut teritorial: 12 mil laut dari garis pangkal (kedaulatan penuh). Zona tambahan: 24 mil. Zona Ekonomi Eksklusif (ZEE): 200 mil, Indonesia berhak mengelola sumber daya alamnya. Landas kontinen: kelanjutan alamiah daratan di bawah laut.", ex: "Kapal asing yang menangkap ikan di ZEE Indonesia tanpa izin melanggar hak berdaulat Indonesia." },
        { t: "ALKI: Alur Laut Kepulauan Indonesia", b: "Ditetapkan lewat PP No. 37 Tahun 2002 sebagai alur lintas damai kapal asing. ALKI I: Selat Sunda – Selat Karimata – Laut Natuna – Laut Cina Selatan. ALKI II: Selat Lombok – Selat Makassar – Laut Sulawesi. ALKI III: Laut Sawu/Selat Ombai – Laut Banda – Laut Maluku – Samudra Pasifik (dengan cabang IIIA–IIIE).", ex: "Kapal tanker dari Australia ke Jepang dapat melintasi ALKI II lewat Selat Lombok." },
        { t: "Potensi & Tantangan", b: "Potensi: perikanan, energi laut, wisata bahari, pelabuhan hub (Kuala Tanjung, Bitung), ekonomi biru. Tantangan: pencurian ikan (IUU fishing), sengketa di perairan Natuna Utara, sampah plastik laut, dan kesenjangan konektivitas antarpulau.", ex: "Harga semen di Papua dulu berkali-kali lipat dari di Jawa; tol laut bertujuan menekan disparitas harga ini." }
      ],
      quiz: [
        { q: "Deklarasi Djuanda yang memperjuangkan konsep negara kepulauan dicetuskan pada tahun…", o: ["1945", "1957", "1982", "2002"], a: 1, d: 1, e: "Deklarasi Djuanda dicetuskan 13 Desember 1957." },
        { q: "Lebar Zona Ekonomi Eksklusif (ZEE) adalah…", o: ["12 mil laut", "24 mil laut", "100 mil laut", "200 mil laut"], a: 3, d: 1, e: "ZEE diukur 200 mil laut dari garis pangkal." },
        { q: "Lebar laut teritorial Indonesia adalah…", o: ["3 mil laut", "12 mil laut", "24 mil laut", "200 mil laut"], a: 1, d: 1, e: "Laut teritorial 12 mil laut; di sini Indonesia berdaulat penuh." },
        { q: "Jumlah Alur Laut Kepulauan Indonesia (ALKI) utama adalah…", o: ["2", "3", "4", "5"], a: 1, d: 1, e: "Ada tiga ALKI utama: I, II, dan III (ALKI III memiliki cabang)." },
        { q: "ALKI II melewati…", o: ["Selat Sunda dan Selat Karimata", "Selat Lombok dan Selat Makassar", "Laut Banda dan Laut Maluku", "Selat Malaka dan Laut Jawa"], a: 1, d: 2, e: "ALKI II: Selat Lombok – Selat Makassar – Laut Sulawesi." },
        { q: "ALKI I menghubungkan Samudra Hindia dengan Laut Cina Selatan melalui…", o: ["Selat Sunda", "Selat Lombok", "Selat Ombai", "Selat Malaka"], a: 0, d: 2, e: "ALKI I: Selat Sunda – Selat Karimata – Laut Natuna – Laut Cina Selatan." },
        { q: "Konsep negara kepulauan Indonesia diakui secara internasional dalam…", o: ["Konferensi Asia Afrika 1955", "UNCLOS 1982", "Deklarasi Bangkok 1967", "Konferensi Meja Bundar 1949"], a: 1, d: 2, e: "UNCLOS 1982 mengakui konsep archipelagic state; Indonesia meratifikasinya lewat UU No. 17/1985." },
        { q: "Tujuan utama program tol laut adalah…", o: ["Membangun jalan tol di atas laut", "Meningkatkan konektivitas dan menekan disparitas harga antarwilayah", "Menambah jumlah pulau", "Memperluas ZEE"], a: 1, d: 2, e: "Tol laut = jalur kapal barang terjadwal untuk menurunkan biaya logistik ke wilayah timur dan terpencil." },
        { q: "Gagasan Indonesia sebagai Poros Maritim Dunia disampaikan di forum internasional…", o: ["KTT G20 Bali 2022", "KTT Asia Timur Naypyidaw 2014", "Sidang Umum PBB 2015", "KTT APEC 2013"], a: 1, d: 3, e: "Disampaikan Presiden Jokowi di KTT Asia Timur, Myanmar, 13 November 2014." },
        { q: "Penetapan ALKI diatur dalam…", o: ["UU No. 17 Tahun 1985", "PP No. 37 Tahun 2002", "UU No. 6 Tahun 1996", "Perpres No. 16 Tahun 2017"], a: 1, d: 3, e: "PP No. 37 Tahun 2002 mengatur hak dan kewajiban kapal asing dalam melintasi ALKI." }
      ],
      pairs: [
        ["ALKI I", "ALKI II", "ALKI I lewat Selat Sunda–Karimata. ALKI II lewat Selat Lombok–Makassar."],
        ["Laut Teritorial", "Zona Ekonomi Eksklusif", "Teritorial 12 mil = kedaulatan penuh. ZEE 200 mil = hak mengelola sumber daya."],
        ["Deklarasi Djuanda", "UNCLOS 1982", "Djuanda = klaim Indonesia (1957). UNCLOS = pengakuan hukum laut internasional (1982)."],
        ["Selat Sunda", "Selat Lombok", "Selat Sunda bagian ALKI I; Selat Lombok bagian ALKI II."],
        ["Tol Laut", "Pelabuhan Hub", "Tol laut = rute kapal terjadwal. Pelabuhan hub = simpul pengumpul dan penyebar barang."],
        ["Laut Natuna", "Laut Banda", "Laut Natuna dilalui ALKI I; Laut Banda dilalui ALKI III."]
      ],
      sort: {
        prompt: "Termasuk jalur ALKI berapa?",
        cats: ["ALKI I", "ALKI II", "ALKI III"],
        items: [["Selat Sunda", 0], ["Selat Karimata", 0], ["Laut Natuna", 0], ["Selat Lombok", 1], ["Selat Makassar", 1], ["Laut Sulawesi", 1], ["Laut Sawu", 2], ["Selat Ombai", 2], ["Laut Banda", 2], ["Laut Maluku", 2]]
      },
      events: [
        { t: "Kapal tol laut tiba, harga semen di pedalaman Papua turun.", m: 2, l: "Konektivitas laut menekan disparitas harga." },
        { t: "Kapal asing mencuri ikan di perairan Natuna!", m: -2, l: "Pertahanan maritim melindungi kedaulatan dan ZEE." },
        { t: "Gerakan bersih pantai mengurangi sampah plastik.", m: 1, l: "Budaya maritim termasuk menjaga laut tetap sehat." },
        { t: "Antrean bongkar muat di pelabuhan, biaya logistik naik.", m: -1, l: "Infrastruktur pelabuhan yang efisien itu penting." },
        { t: "Diplomasi maritim berhasil menyelesaikan batas laut dengan negara tetangga.", m: 2, l: "Diplomasi maritim adalah salah satu pilar Poros Maritim." },
        { t: "Nelayan desamu mendapat kapal dan alat tangkap ramah lingkungan.", m: 2, l: "Pengelolaan sumber daya laut berkelanjutan menyejahterakan nelayan." }
      ]
    },
    {
      id: "sumberdaya", subject: "geografi", title: "Sumber Daya Alam", icon: "⛏️",
      tagline: "Kaya nikel, batu bara, dan hutan. Tapi bagaimana mengelolanya dengan adil dan lestari?",
      cards: [
        { t: "Klasifikasi Sumber Daya Alam", b: "Berdasarkan sifat: dapat diperbarui (hutan, air, ikan, energi surya, angin) dan tidak dapat diperbarui (minyak bumi, batu bara, gas alam, nikel, emas). Berdasarkan asal: hayati dan nonhayati.", ex: "Ikan bisa berkembang biak lagi, tetapi batu bara butuh jutaan tahun untuk terbentuk." },
        { t: "Persebaran Tambang Indonesia", b: "Batu bara: Kalimantan Timur dan Sumatra Selatan. Nikel: Sulawesi (Sorowako, Morowali) dan Maluku Utara. Emas-tembaga: Grasberg, Papua. Timah: Bangka Belitung. Bauksit: Kalimantan Barat dan Kepulauan Riau. Gas alam: Natuna, Tangguh (Papua Barat), Arun (Aceh).", ex: "Bangka Belitung dikenal sebagai 'Negeri Timah'." },
        { t: "Hilirisasi", b: "Mengolah bahan mentah di dalam negeri menjadi produk bernilai tambah lebih tinggi. Indonesia melarang ekspor bijih nikel mulai 1 Januari 2020 agar nikel diolah di smelter dalam negeri, antara lain untuk bahan baku baterai kendaraan listrik.", ex: "Menjual bijih nikel mentah vs menjual baterai: nilai tambah dan lapangan kerjanya sangat berbeda." },
        { t: "Pembangunan Berkelanjutan", b: "Laporan Brundtland (1987): memenuhi kebutuhan generasi sekarang tanpa mengorbankan kemampuan generasi mendatang memenuhi kebutuhannya. Upayanya: reklamasi bekas tambang, AMDAL, prinsip 3R (reduce, reuse, recycle).", ex: "Lubang bekas tambang yang tidak direklamasi bisa membahayakan warga sekitar." },
        { t: "Energi Terbarukan", b: "Indonesia memiliki salah satu potensi panas bumi terbesar di dunia karena berada di jalur cincin api. Potensi lain: tenaga surya, air, angin, bioenergi, dan arus laut.", ex: "PLTP Kamojang dan PLTP Dieng memanfaatkan panas bumi." },
        { t: "Kearifan Lokal", b: "Masyarakat adat punya cara menjaga alam: sasi di Maluku dan Papua (larangan mengambil hasil alam tertentu pada waktu tertentu), subak di Bali (sistem irigasi berbasis pura dan musyawarah), dan hutan larangan adat.", ex: "Saat sasi laut berlaku, warga tidak boleh menangkap teripang agar populasinya pulih." }
      ],
      quiz: [
        { q: "Berikut yang termasuk sumber daya alam tidak dapat diperbarui adalah…", o: ["Hutan", "Air", "Batu bara", "Ikan"], a: 2, d: 1, e: "Batu bara terbentuk dalam jutaan tahun sehingga tidak dapat diperbarui dalam skala waktu manusia." },
        { q: "Provinsi yang dikenal sebagai penghasil timah terbesar di Indonesia adalah…", o: ["Kalimantan Timur", "Bangka Belitung", "Papua", "Riau"], a: 1, d: 1, e: "Bangka Belitung adalah pusat tambang timah Indonesia." },
        { q: "Tambang emas dan tembaga Grasberg terletak di…", o: ["Sulawesi", "Kalimantan", "Papua", "Sumatra"], a: 2, d: 1, e: "Grasberg berada di Kabupaten Mimika, Papua Tengah." },
        { q: "Pusat tambang nikel terbesar Indonesia terutama berada di…", o: ["Sulawesi dan Maluku Utara", "Jawa dan Bali", "Sumatra Utara", "Nusa Tenggara Timur"], a: 0, d: 2, e: "Sorowako, Morowali (Sulawesi), dan Weda Bay (Maluku Utara) adalah sentra nikel." },
        { q: "Hilirisasi sumber daya alam bertujuan…", o: ["Mengekspor bahan mentah sebanyak-banyaknya", "Meningkatkan nilai tambah dengan mengolah di dalam negeri", "Mengurangi produksi tambang", "Menghentikan semua ekspor"], a: 1, d: 2, e: "Hilirisasi = mengolah bahan mentah menjadi produk jadi/setengah jadi sehingga nilai tambah dan lapangan kerja naik." },
        { q: "Tradisi sasi di Maluku adalah…", o: ["Upacara panen padi", "Larangan mengambil hasil alam tertentu dalam waktu tertentu", "Sistem irigasi sawah", "Teknik menambang emas"], a: 1, d: 2, e: "Sasi memberi waktu alam untuk pulih, contoh kearifan lokal konservasi." },
        { q: "Pembangunan berkelanjutan menurut Laporan Brundtland adalah…", o: ["Pembangunan secepat-cepatnya", "Memenuhi kebutuhan kini tanpa mengorbankan generasi mendatang", "Menghentikan eksploitasi alam sepenuhnya", "Pembangunan khusus perkotaan"], a: 1, d: 2, e: "Kuncinya: keseimbangan ekonomi, sosial, dan lingkungan lintas generasi." },
        { q: "Indonesia melarang ekspor bijih nikel mentah mulai tahun…", o: ["2014", "2017", "2020", "2023"], a: 2, d: 3, e: "Larangan berlaku mulai 1 Januari 2020 untuk mendorong pembangunan smelter." },
        { q: "Subak di Bali merupakan…", o: ["Sistem irigasi tradisional", "Upacara adat pernikahan", "Teknik menangkap ikan", "Hutan larangan"], a: 0, d: 1, e: "Subak adalah sistem pengelolaan air sawah yang diakui UNESCO sebagai Warisan Budaya Dunia (2012)." }
      ],
      pairs: [
        ["Nikel", "Batu Bara", "Nikel = logam bahan baja tahan karat & baterai (Sulawesi). Batu bara = bahan bakar fosil (Kalimantan)."],
        ["Panas Bumi", "Tenaga Surya", "Dua energi terbarukan: panas dari perut bumi vs cahaya matahari."],
        ["Hilirisasi", "Ekspor Bahan Mentah", "Hilirisasi menambah nilai di dalam negeri; ekspor mentah menjual tanpa diolah."],
        ["Sasi", "Subak", "Sasi = larangan adat panen hasil alam (Maluku). Subak = sistem irigasi (Bali)."],
        ["Timah", "Bauksit", "Timah dari Bangka Belitung; bauksit (bahan aluminium) dari Kalimantan Barat & Kepri."],
        ["Reklamasi Tambang", "AMDAL", "AMDAL = kajian dampak sebelum proyek. Reklamasi = pemulihan lahan setelah tambang."]
      ],
      sort: {
        prompt: "Dapat diperbarui atau tidak?",
        cats: ["Dapat Diperbarui", "Tidak Dapat Diperbarui"],
        items: [["Hutan", 0], ["Air", 0], ["Ikan", 0], ["Sinar matahari", 0], ["Angin", 0], ["Minyak bumi", 1], ["Batu bara", 1], ["Nikel", 1], ["Emas", 1], ["Gas alam", 1]]
      },
      events: [
        { t: "Smelter nikel dibangun di daerahmu, nilai tambah naik.", m: 2, l: "Hilirisasi menciptakan lapangan kerja dan nilai tambah." },
        { t: "Lubang bekas tambang dibiarkan tanpa reklamasi.", m: -2, l: "Tanggung jawab lingkungan wajib setelah menambang." },
        { t: "Desa adat menerapkan sasi, hasil laut melimpah lagi.", m: 2, l: "Kearifan lokal menjaga keberlanjutan." },
        { t: "Kebakaran hutan dan lahan, kabut asap menyebar.", m: -3, l: "Deforestasi merusak SDA terbarukan dan kesehatan." },
        { t: "Sekolahmu memasang panel surya di atap.", m: 1, l: "Energi terbarukan mengurangi ketergantungan fosil." }
      ]
    },

    /* ===================== EKONOMI ===================== */
    {
      id: "kemiskinan", subject: "ekonomi", title: "Kemiskinan", icon: "🏚️",
      tagline: "Bukan sekadar kurang uang: memahami akar, ukuran, dan jalan keluar kemiskinan.",
      cards: [
        { t: "Apa itu Kemiskinan?", b: "Ketidakmampuan memenuhi kebutuhan dasar makanan dan bukan makanan. BPS mengukurnya dengan garis kemiskinan: penduduk dengan pengeluaran per kapita per bulan di bawah garis itu dikategorikan miskin.", ex: "Data BPS September 2024: penduduk miskin Indonesia 8,57% (sekitar 24 juta jiwa)." },
        { t: "Jenis-jenis Kemiskinan", b: "Absolut: di bawah garis kemiskinan. Relatif: miskin jika dibandingkan dengan rata-rata masyarakat sekitar. Kultural: berasal dari sikap/budaya (pasrah, konsumtif). Struktural: akibat struktur atau kebijakan yang tidak adil. Alamiah: karena kondisi alam yang terbatas.", ex: "Desa terisolasi karena jalan tidak pernah dibangun = kemiskinan struktural." },
        { t: "Mengukur Ketimpangan", b: "Indeks P0 = persentase penduduk miskin, P1 = indeks kedalaman (seberapa jauh dari garis kemiskinan), P2 = indeks keparahan. Rasio Gini mengukur ketimpangan pendapatan: 0 = merata sempurna, 1 = timpang sempurna. Gini Indonesia sekitar 0,38.", ex: "Dua daerah bisa punya P0 sama, tetapi P1 berbeda: di satu daerah orang miskinnya 'jauh lebih miskin'." },
        { t: "Lingkaran Setan Kemiskinan", b: "Ragnar Nurkse: produktivitas rendah → pendapatan rendah → tabungan rendah → investasi rendah → modal kurang → produktivitas rendah lagi. Lingkaran ini harus diputus, misalnya lewat pendidikan dan akses modal.", ex: "Anak dari keluarga miskin putus sekolah → kerja berupah rendah → anaknya juga sulit sekolah." },
        { t: "Dampak Kemiskinan", b: "Putus sekolah, stunting dan gizi buruk, kesehatan rendah, kriminalitas, pekerja anak, dan kesenjangan sosial yang memicu konflik.", ex: "Anak yang kekurangan gizi di 1.000 hari pertama kehidupan berisiko stunting seumur hidup." },
        { t: "Kebijakan Pengentasan", b: "Perlindungan sosial: Program Keluarga Harapan (PKH, bantuan bersyarat), Kartu Sembako/BPNT, KIP, BPJS Kesehatan PBI. Pemberdayaan: Kredit Usaha Rakyat (KUR), Dana Desa, pelatihan kerja. Bantuan membantu bertahan; pemberdayaan membantu keluar dari kemiskinan.", ex: "PKH mensyaratkan anak bersekolah dan ibu hamil memeriksakan kandungan." }
      ],
      quiz: [
        { q: "Teori 'lingkaran setan kemiskinan' dikemukakan oleh…", o: ["Adam Smith", "Ragnar Nurkse", "W.W. Rostow", "Karl Marx"], a: 1, d: 2, e: "Ragnar Nurkse menjelaskan siklus produktivitas rendah → pendapatan rendah → tabungan & investasi rendah." },
        { q: "Kemiskinan akibat sikap pasrah dan budaya konsumtif disebut kemiskinan…", o: ["Struktural", "Kultural", "Alamiah", "Absolut"], a: 1, d: 1, e: "Kemiskinan kultural bersumber dari nilai dan kebiasaan." },
        { q: "Kemiskinan yang disebabkan kebijakan yang tidak adil atau akses yang tertutup disebut kemiskinan…", o: ["Struktural", "Kultural", "Relatif", "Alamiah"], a: 0, d: 1, e: "Kemiskinan struktural lahir dari struktur sosial, ekonomi, atau kebijakan." },
        { q: "Rasio Gini bernilai 0 berarti…", o: ["Ketimpangan sempurna", "Pemerataan sempurna", "Tidak ada penduduk miskin", "Pertumbuhan ekonomi nol"], a: 1, d: 1, e: "Gini 0 = pendapatan terbagi merata sempurna; 1 = timpang sempurna." },
        { q: "Keluarga Budi berpenghasilan di atas garis kemiskinan, tetapi jauh di bawah rata-rata tetangganya di kompleks elite. Keluarga Budi mengalami kemiskinan…", o: ["Absolut", "Relatif", "Struktural", "Alamiah"], a: 1, d: 2, e: "Kemiskinan relatif diukur dengan membandingkan pada lingkungan sekitar." },
        { q: "Program Keluarga Harapan (PKH) adalah…", o: ["Pinjaman modal usaha berbunga rendah", "Bantuan sosial bersyarat bagi keluarga miskin", "Asuransi kendaraan", "Program transmigrasi"], a: 1, d: 2, e: "PKH memberi bantuan dengan syarat seperti anak bersekolah dan pemeriksaan kesehatan." },
        { q: "Indeks P1 dalam ukuran kemiskinan BPS menunjukkan…", o: ["Persentase penduduk miskin", "Rata-rata kesenjangan pengeluaran penduduk miskin terhadap garis kemiskinan", "Ketimpangan antarpenduduk miskin", "Jumlah penduduk miskin di kota"], a: 1, d: 3, e: "P1 = indeks kedalaman kemiskinan. P2 = indeks keparahan (ketimpangan di antara penduduk miskin)." },
        { q: "Penduduk yang pengeluarannya di bawah garis kemiskinan mengalami kemiskinan…", o: ["Absolut", "Relatif", "Kultural", "Struktural"], a: 0, d: 1, e: "Kemiskinan absolut diukur dengan standar tetap: garis kemiskinan." },
        { q: "Kebijakan yang paling tepat untuk memutus lingkaran setan kemiskinan dalam jangka panjang adalah…", o: ["Bantuan tunai selamanya tanpa syarat", "Investasi pendidikan dan akses modal produktif", "Menaikkan harga bahan pokok", "Membatasi jumlah sekolah"], a: 1, d: 2, e: "Pendidikan meningkatkan produktivitas; akses modal memungkinkan investasi. Keduanya memutus lingkaran." }
      ],
      pairs: [
        ["Kemiskinan Absolut", "Kemiskinan Relatif", "Absolut = di bawah garis kemiskinan. Relatif = dibandingkan lingkungan sekitar."],
        ["Kemiskinan Struktural", "Kemiskinan Kultural", "Struktural = akibat sistem/kebijakan. Kultural = akibat sikap/budaya."],
        ["PKH", "KIP", "PKH = bantuan bersyarat untuk keluarga. KIP = bantuan biaya pendidikan untuk siswa."],
        ["Garis Kemiskinan", "Rasio Gini", "Garis kemiskinan mengukur siapa yang miskin. Gini mengukur ketimpangan distribusi pendapatan."],
        ["Bantuan Langsung Tunai", "Kredit Usaha Rakyat", "BLT = bantuan konsumsi. KUR = pinjaman modal usaha (pemberdayaan)."]
      ],
      sort: {
        prompt: "Jenis kemiskinan apa?",
        cats: ["Struktural", "Kultural", "Alamiah"],
        items: [["Jalan ke desa tidak pernah dibangun", 0], ["Lahan dikuasai segelintir orang", 0], ["Upah buruh ditekan sangat rendah", 0], ["Gaya hidup berutang demi pesta", 1], ["Sikap pasrah, enggan belajar keterampilan", 1], ["Enggan merantau meski kampung kekurangan kerja", 1], ["Tanah tandus dan kering", 2], ["Daerah rawan bencana", 2], ["Pulau kecil terpencil tanpa sumber air", 2]]
      },
      events: [
        { t: "Kamu mendapat KIP dan bisa melanjutkan sekolah.", m: 2, l: "Bantuan pendidikan memutus lingkaran kemiskinan." },
        { t: "Harga beras naik tajam karena inflasi pangan.", m: -2, l: "Inflasi paling memukul keluarga miskin." },
        { t: "Usaha keripik ibumu mendapat KUR dan berkembang.", m: 2, l: "Akses modal = pemberdayaan ekonomi." },
        { t: "Anggota keluarga sakit, belum terdaftar BPJS.", m: -2, l: "Tanpa jaminan sosial, sakit bisa menjatuhkan keluarga ke jurang kemiskinan." },
        { t: "Dana Desa membangun jalan; hasil panen lebih mudah dijual.", m: 2, l: "Infrastruktur mengatasi kemiskinan struktural." }
      ]
    },
    {
      id: "pendapatan", subject: "ekonomi", title: "Pendapatan Nasional", icon: "📊",
      tagline: "PDB, PNB, C + I + G + (X − M): menghitung 'rapor ekonomi' sebuah negara.",
      cards: [
        { t: "PDB vs PNB", b: "PDB (Produk Domestik Bruto): nilai barang dan jasa akhir yang diproduksi di wilayah suatu negara, termasuk oleh warga asing. PNB (Produk Nasional Bruto): nilai yang diproduksi warga negara, baik di dalam maupun luar negeri. PNB = PDB + pendapatan faktor neto dari luar negeri.", ex: "Gaji pekerja Indonesia di Jepang masuk PNB Indonesia, bukan PDB Indonesia." },
        { t: "Pendekatan Produksi", b: "Menjumlahkan nilai tambah (output) seluruh sektor ekonomi: Y = (P1×Q1) + (P2×Q2) + … BPS membagi ekonomi menjadi 17 lapangan usaha, misalnya pertanian, industri pengolahan, perdagangan.", ex: "Industri pengolahan adalah penyumbang terbesar PDB Indonesia." },
        { t: "Pendekatan Pendapatan", b: "Menjumlahkan balas jasa faktor produksi: Y = r + w + i + p (sewa + upah + bunga + laba).", ex: "Sewa lahan pabrik, gaji karyawan, bunga pinjaman modal, dan laba pemilik usaha." },
        { t: "Pendekatan Pengeluaran", b: "Y = C + I + G + (X − M): konsumsi rumah tangga, investasi, belanja pemerintah, dan ekspor neto. Konsumsi rumah tangga menyumbang lebih dari separuh PDB Indonesia.", ex: "Saat Lebaran konsumsi rumah tangga melonjak sehingga mendorong PDB." },
        { t: "Turunan Pendapatan Nasional", b: "NNP = PNB − penyusutan. NNI = NNP − pajak tidak langsung (+ subsidi). PI (Personal Income) = NNI − laba ditahan − iuran jaminan sosial − pajak perseroan + transfer payment. DI (Disposable Income) = PI − pajak langsung; DI dipakai untuk konsumsi dan tabungan.", ex: "Uang saku yang benar-benar bisa kamu belanjakan setelah 'dipotong' itulah analogi disposable income." },
        { t: "Nominal, Riil, dan Per Kapita", b: "PDB nominal memakai harga berlaku; PDB riil memakai harga konstan tahun dasar (BPS: 2010) agar inflasi tidak menipu. Pendapatan per kapita = PDB / jumlah penduduk. Tahun 2024, PDB per kapita Indonesia sekitar Rp78,6 juta.", ex: "Kelemahan PDB: tidak mencatat kerja rumah tangga, ekonomi informal, dan kerusakan lingkungan." }
      ],
      quiz: [
        { q: "Rumus pendapatan nasional dengan pendekatan pengeluaran adalah…", o: ["Y = r + w + i + p", "Y = C + I + G + (X − M)", "Y = P × Q", "Y = C + S"], a: 1, d: 1, e: "Pendekatan pengeluaran menjumlahkan C, I, G, dan ekspor neto." },
        { q: "Pendekatan pendapatan menjumlahkan…", o: ["Konsumsi, investasi, pemerintah, ekspor neto", "Sewa, upah, bunga, laba", "Nilai output tiap sektor", "Pajak dan subsidi"], a: 1, d: 1, e: "Y = r (rent) + w (wage) + i (interest) + p (profit)." },
        { q: "Nilai barang dan jasa yang diproduksi di wilayah suatu negara, termasuk oleh warga asing, disebut…", o: ["PNB", "PDB", "NNP", "NNI"], a: 1, d: 1, e: "PDB berbasis wilayah; PNB berbasis kewarganegaraan." },
        { q: "C = 500, I = 200, G = 150, X = 100, M = 80. Besar pendapatan nasional adalah…", o: ["850", "870", "930", "1.030"], a: 1, d: 2, e: "500 + 200 + 150 + (100 − 80) = 870." },
        { q: "PDB = 1.000; pendapatan WNI di luar negeri = 80; pendapatan WNA di dalam negeri = 120. Besar PNB adalah…", o: ["920", "960", "1.040", "1.200"], a: 1, d: 2, e: "PNB = PDB + (80 − 120) = 1.000 − 40 = 960." },
        { q: "Disposable income adalah…", o: ["PI dikurangi pajak langsung", "PNB dikurangi penyusutan", "NNP dikurangi pajak tidak langsung", "PDB dibagi jumlah penduduk"], a: 0, d: 2, e: "Disposable income = pendapatan yang siap dibelanjakan atau ditabung." },
        { q: "PDB riil dihitung menggunakan…", o: ["Harga berlaku tahun berjalan", "Harga konstan tahun dasar", "Kurs dolar AS", "Harga di pasar gelap"], a: 1, d: 2, e: "Harga konstan menghilangkan pengaruh inflasi sehingga pertumbuhan riil terlihat." },
        { q: "PDB sebuah negara Rp2.000 triliun dan penduduknya 100 juta jiwa. Pendapatan per kapitanya…", o: ["Rp2 juta", "Rp20 juta", "Rp200 juta", "Rp2 miliar"], a: 1, d: 3, e: "Rp2.000.000.000.000.000 / 100.000.000 = Rp20.000.000." },
        { q: "Salah satu kelemahan PDB sebagai ukuran kesejahteraan adalah…", o: ["Tidak menghitung ekspor", "Tidak mencatat pekerjaan rumah tangga yang tidak dibayar", "Menghitung investasi dua kali", "Tidak memasukkan sektor industri"], a: 1, d: 2, e: "Kerja domestik, ekonomi informal, dan kerusakan lingkungan tidak tercermin dalam PDB." }
      ],
      pairs: [
        ["PDB", "PNB", "PDB = berbasis wilayah. PNB = berbasis kewarganegaraan."],
        ["PDB Nominal", "PDB Riil", "Nominal = harga berlaku. Riil = harga konstan tahun dasar."],
        ["Personal Income", "Disposable Income", "PI = pendapatan diterima rumah tangga. DI = PI setelah pajak langsung."],
        ["Pendekatan Produksi", "Pendekatan Pengeluaran", "Produksi = jumlah nilai output sektor. Pengeluaran = C + I + G + (X − M)."],
        ["Ekspor", "Impor", "Ekspor menambah, impor mengurangi PDB dalam pendekatan pengeluaran."],
        ["Sewa", "Bunga", "Dua balas jasa faktor produksi: sewa untuk tanah, bunga untuk modal."]
      ],
      sort: {
        prompt: "Masuk komponen apa dalam Y = C + I + G + (X − M)?",
        cats: ["Konsumsi (C)", "Investasi (I)", "Pemerintah (G)", "Ekspor Neto (X−M)"],
        items: [["Keluarga membeli beras", 0], ["Ongkos ojek online harian", 0], ["Langganan internet rumah", 0], ["Pabrik membeli mesin baru", 1], ["Perusahaan membangun gudang", 1], ["Gaji ASN", 2], ["Pembelian alutsista oleh negara", 2], ["Penjualan batu bara ke luar negeri", 3], ["Kopi Gayo dijual ke Eropa", 3]]
      },
      events: [
        { t: "Ekspor CPO naik, neraca perdagangan surplus.", m: 2, l: "Ekspor neto positif menambah PDB." },
        { t: "Impor melonjak, rupiah melemah.", m: -1, l: "Impor mengurangi komponen (X − M)." },
        { t: "Konsumsi rumah tangga kuat saat Lebaran.", m: 1, l: "C adalah komponen terbesar PDB Indonesia." },
        { t: "Pabrik baru berdiri di kawasan industri.", m: 2, l: "Investasi (I) mendorong pendapatan nasional." },
        { t: "Banyak usaha informal tidak tercatat statistik.", m: -1, l: "Ekonomi informal membuat PDB kurang menggambarkan kenyataan." }
      ]
    },
    {
      id: "pertumbuhan", subject: "ekonomi", title: "Pertumbuhan & Pembangunan Ekonomi", icon: "📈",
      tagline: "Ekonomi tumbuh 5%, tapi apakah semua ikut sejahtera?",
      cards: [
        { t: "Pertumbuhan Ekonomi", b: "Kenaikan PDB riil dari tahun ke tahun (ukuran kuantitatif). Rumus: g = (PDB riil t − PDB riil t−1) / PDB riil t−1 × 100%. Pertumbuhan ekonomi Indonesia tahun 2024 sebesar 5,03%.", ex: "PDB riil naik dari 1.000 menjadi 1.050 → tumbuh 5%." },
        { t: "Pembangunan Ekonomi", b: "Proses multidimensi meningkatkan kesejahteraan: pendapatan per kapita naik, kemiskinan dan ketimpangan turun, struktur ekonomi dan kelembagaan membaik (kualitatif). Pertumbuhan adalah syarat perlu, tetapi tidak cukup.", ex: "Kota yang PDB-nya naik tapi warganya tetap kesulitan air bersih belum mengalami pembangunan seutuhnya." },
        { t: "Indeks Pembangunan Manusia (IPM)", b: "Dikembangkan UNDP dengan tiga dimensi: umur panjang dan hidup sehat, pengetahuan, serta standar hidup layak. IPM Indonesia 2024 sebesar 75,02 (kategori tinggi).", ex: "Daerah dengan sekolah dan puskesmas baru biasanya IPM-nya meningkat." },
        { t: "Teori-teori Pertumbuhan", b: "Adam Smith (klasik): pertumbuhan output dan penduduk, spesialisasi. W.W. Rostow: 5 tahap — masyarakat tradisional, prasyarat tinggal landas, tinggal landas, menuju kedewasaan, konsumsi massa tinggi. Harrod-Domar: investasi (dari tabungan) mendorong pertumbuhan. Schumpeter: inovasi dan wirausaha.", ex: "Startup teknologi yang menciptakan cara baru berbelanja adalah contoh 'destruksi kreatif' Schumpeter." },
        { t: "Faktor Pertumbuhan", b: "Faktor ekonomi: sumber daya alam, SDM, modal, teknologi, kewirausahaan. Faktor nonekonomi: kondisi sosial budaya, stabilitas politik, kelembagaan dan kepastian hukum.", ex: "Investor enggan masuk ke negara yang kondisi politik dan hukumnya tidak pasti." },
        { t: "Masalah & Arah Pembangunan", b: "Masalah: ketimpangan antarwilayah (Jawa vs luar Jawa), kemiskinan, pengangguran, kerusakan lingkungan, dan risiko middle income trap (terjebak di pendapatan menengah). Arah: SDGs (17 tujuan pembangunan berkelanjutan, target 2030) dan visi Indonesia Emas 2045.", ex: "Pembangunan jalan tol dan bandara di luar Jawa bertujuan mengurangi ketimpangan wilayah." }
      ],
      quiz: [
        { q: "Perbedaan utama pertumbuhan dan pembangunan ekonomi adalah…", o: ["Pertumbuhan bersifat kualitatif, pembangunan kuantitatif", "Pertumbuhan kuantitatif (PDB), pembangunan lebih luas dan kualitatif", "Keduanya sama persis", "Pembangunan hanya diukur dengan PDB"], a: 1, d: 1, e: "Pembangunan mencakup kesejahteraan, pemerataan, dan perubahan struktur." },
        { q: "PDB riil 2023 = 1.000, PDB riil 2024 = 1.050. Pertumbuhan ekonominya…", o: ["0,5%", "5%", "50%", "105%"], a: 1, d: 2, e: "(1.050 − 1.000) / 1.000 × 100% = 5%." },
        { q: "Tiga dimensi IPM adalah…", o: ["Ekspor, impor, investasi", "Umur panjang & sehat, pengetahuan, standar hidup layak", "Pertanian, industri, jasa", "Inflasi, pengangguran, kemiskinan"], a: 1, d: 1, e: "IPM (UNDP) mengukur kualitas hidup manusia secara komprehensif." },
        { q: "Menurut Rostow, tahap ketika pertumbuhan ekonomi mulai berlangsung terus-menerus dengan industri sebagai penggerak disebut…", o: ["Masyarakat tradisional", "Tinggal landas", "Konsumsi massa tinggi", "Prasyarat tinggal landas"], a: 1, d: 2, e: "Tahap tinggal landas (take-off) ditandai pertumbuhan berkelanjutan yang dimotori sektor pemimpin." },
        { q: "Joseph Schumpeter menekankan peran … dalam pertumbuhan ekonomi.", o: ["Jumlah penduduk", "Inovasi dan wirausaha", "Sumber daya alam", "Bantuan luar negeri"], a: 1, d: 2, e: "Schumpeter: inovasi wirausaha memicu 'destruksi kreatif' yang mendorong pertumbuhan." },
        { q: "Teori Harrod-Domar menekankan bahwa pertumbuhan ekonomi ditentukan oleh…", o: ["Investasi yang bersumber dari tabungan", "Kebudayaan masyarakat", "Luas wilayah", "Jumlah ekspor saja"], a: 0, d: 3, e: "Harrod-Domar: tingkat tabungan dan rasio modal-output menentukan pertumbuhan." },
        { q: "Kondisi ketika negara sulit naik dari pendapatan menengah ke pendapatan tinggi disebut…", o: ["Resesi", "Middle income trap", "Stagflasi", "Deflasi"], a: 1, d: 3, e: "Middle income trap biasanya terjadi karena produktivitas dan inovasi tidak meningkat cukup cepat." },
        { q: "Jumlah tujuan dalam Sustainable Development Goals (SDGs) adalah…", o: ["8", "12", "17", "20"], a: 2, d: 1, e: "SDGs memiliki 17 tujuan dengan target tahun 2030." },
        { q: "Berikut yang termasuk faktor nonekonomi pertumbuhan adalah…", o: ["Modal", "Sumber daya alam", "Stabilitas politik", "Teknologi"], a: 2, d: 2, e: "Stabilitas politik, sosial budaya, dan kelembagaan adalah faktor nonekonomi." }
      ],
      pairs: [
        ["Pertumbuhan Ekonomi", "Pembangunan Ekonomi", "Pertumbuhan = kenaikan PDB riil. Pembangunan = peningkatan kesejahteraan menyeluruh."],
        ["IPM", "PDB per Kapita", "IPM = kesehatan, pendidikan, standar hidup. PDB per kapita = hanya pendapatan rata-rata."],
        ["Rostow", "Schumpeter", "Rostow = 5 tahap pertumbuhan. Schumpeter = inovasi & wirausaha."],
        ["Tinggal Landas", "Konsumsi Massa Tinggi", "Dua tahap Rostow: awal pertumbuhan berkelanjutan vs tahap akhir masyarakat makmur."],
        ["SDGs", "Indonesia Emas 2045", "SDGs = agenda global hingga 2030. Indonesia Emas 2045 = visi nasional 100 tahun merdeka."]
      ],
      sort: {
        prompt: "Faktor ekonomi atau nonekonomi?",
        cats: ["Faktor Ekonomi", "Faktor Nonekonomi"],
        items: [["Sumber daya alam", 0], ["Modal", 0], ["Teknologi", 0], ["Kewirausahaan", 0], ["Tenaga kerja terampil", 0], ["Stabilitas politik", 1], ["Budaya kerja masyarakat", 1], ["Kepastian hukum", 1], ["Sistem sosial", 1]]
      },
      events: [
        { t: "Investasi asing masuk ke kawasan industri.", m: 2, l: "Investasi menambah modal dan lapangan kerja." },
        { t: "Jalan tol baru memangkas waktu distribusi barang.", m: 2, l: "Infrastruktur mempercepat pertumbuhan." },
        { t: "Ketimpangan Jawa–luar Jawa melebar.", m: -2, l: "Pertumbuhan tanpa pemerataan bukan pembangunan sejati." },
        { t: "Sekolah dan puskesmas baru membuat IPM daerahmu naik.", m: 1, l: "Pembangunan manusia adalah inti pembangunan." },
        { t: "Krisis politik membuat investor menahan modal.", m: -2, l: "Stabilitas politik = faktor nonekonomi penting." }
      ]
    },
    {
      id: "digital", subject: "ekonomi", title: "Ekonomi Digital", icon: "📱",
      tagline: "Dari QRIS sampai gig economy: peluang besar, jebakan juga besar.",
      cards: [
        { t: "Apa itu Ekonomi Digital?", b: "Aktivitas ekonomi yang memanfaatkan teknologi digital dan internet: e-commerce, fintech, transportasi daring, media digital, dan ekonomi kreatif. Ekonomi digital Indonesia adalah yang terbesar di Asia Tenggara.", ex: "Membeli buku lewat marketplace, membayar dengan dompet digital, lalu mengulasnya di media sosial." },
        { t: "Model Bisnis Digital", b: "Marketplace (mempertemukan penjual dan pembeli), social commerce (jualan lewat media sosial), sharing economy (memanfaatkan aset menganggur lewat platform), gig economy (kerja lepas berbasis tugas), serta langganan (subscription) dan freemium.", ex: "Pengemudi ojek online adalah pekerja gig; menyewakan kamar lewat aplikasi adalah sharing economy." },
        { t: "Fintech & QRIS", b: "Fintech mencakup dompet digital, pembayaran, dan pinjaman P2P lending. QRIS (Quick Response Code Indonesian Standard) diluncurkan Bank Indonesia pada 2019 agar satu kode QR bisa dibaca semua aplikasi pembayaran. Pinjaman online legal diawasi dan terdaftar di OJK.", ex: "Pedagang bakso cukup punya satu stiker QRIS untuk menerima pembayaran dari berbagai aplikasi." },
        { t: "Peluang", b: "UMKM bisa menjangkau pasar nasional bahkan global, biaya pemasaran lebih murah, transaksi lebih efisien, dan muncul profesi baru: content creator, data analyst, UI/UX designer, digital marketer.", ex: "Perajin tenun NTT menjual kain ke luar negeri lewat media sosial." },
        { t: "Tantangan", b: "Kesenjangan digital (daerah 3T dengan sinyal lemah), kebocoran data pribadi, penipuan online (phishing), pinjol ilegal, judi online, disrupsi pekerjaan, serta perlindungan bagi pekerja gig. Perlindungan data diatur dalam UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.", ex: "Ciri pinjol ilegal: tidak terdaftar OJK, bunga tidak jelas, meminta akses seluruh kontak HP." },
        { t: "Literasi Digital", b: "Kemampuan menggunakan teknologi secara cakap, aman, beretika, dan kritis: mengenali hoaks, menjaga jejak digital, mengamankan kata sandi dan OTP, serta memahami cara kerja algoritma dan AI.", ex: "Jangan pernah membagikan kode OTP kepada siapa pun, termasuk yang mengaku petugas bank." }
      ],
      quiz: [
        { q: "QRIS sebagai standar kode QR pembayaran nasional diluncurkan oleh…", o: ["OJK", "Bank Indonesia", "Kementerian Keuangan", "BPS"], a: 1, d: 1, e: "Bank Indonesia meluncurkan QRIS pada 2019 dan berlaku nasional mulai 2020." },
        { q: "Lembaga yang mengawasi fintech P2P lending (pinjaman online) di Indonesia adalah…", o: ["Bank Indonesia", "OJK", "Bappenas", "BPK"], a: 1, d: 1, e: "Pinjol legal wajib berizin dan diawasi Otoritas Jasa Keuangan (OJK)." },
        { q: "Pengemudi ojek online yang bekerja berdasarkan pesanan tanpa ikatan kerja tetap termasuk dalam…", o: ["Gig economy", "Ekonomi tradisional", "Sektor publik", "Ekonomi barter"], a: 0, d: 2, e: "Gig economy = kerja lepas berbasis tugas/proyek lewat platform." },
        { q: "Undang-undang yang mengatur pelindungan data pribadi di Indonesia adalah…", o: ["UU No. 11 Tahun 2008", "UU No. 27 Tahun 2022", "UU No. 13 Tahun 2003", "UU No. 7 Tahun 2014"], a: 1, d: 3, e: "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)." },
        { q: "Kesenjangan akses teknologi antara kota besar dan daerah terpencil disebut…", o: ["Digital divide", "Disrupsi", "Gig economy", "E-commerce"], a: 0, d: 1, e: "Digital divide = kesenjangan akses dan kemampuan memanfaatkan teknologi." },
        { q: "Model bisnis yang memanfaatkan aset menganggur (kamar, kendaraan) melalui platform disebut…", o: ["Sharing economy", "Monopoli", "Ekonomi subsisten", "Freemium"], a: 0, d: 2, e: "Sharing economy mempertemukan pemilik aset menganggur dengan yang membutuhkan." },
        { q: "Berikut ciri pinjaman online ilegal, KECUALI…", o: ["Tidak terdaftar di OJK", "Meminta akses seluruh kontak di HP", "Bunga dan denda tidak jelas", "Memiliki izin resmi dan alamat kantor jelas"], a: 3, d: 1, e: "Pinjol legal punya izin OJK dan identitas jelas." },
        { q: "Toko kaset dan rental video tutup karena layanan streaming merupakan contoh…", o: ["Disrupsi", "Inflasi", "Hilirisasi", "Urbanisasi"], a: 0, d: 2, e: "Disrupsi adalah perubahan mendasar akibat inovasi yang menggantikan cara lama." }
      ],
      pairs: [
        ["E-commerce", "Social Commerce", "E-commerce = belanja di marketplace/website. Social commerce = jualan lewat media sosial."],
        ["Fintech", "Bank Konvensional", "Fintech = layanan keuangan berbasis aplikasi. Bank konvensional = lembaga keuangan dengan kantor fisik."],
        ["Gig Economy", "Sharing Economy", "Gig = kerja lepas per tugas. Sharing = berbagi pemakaian aset."],
        ["QRIS", "Dompet Digital", "QRIS = standar kode QR. Dompet digital = aplikasi penyimpan saldo."],
        ["Pinjol Legal", "Pinjol Ilegal", "Legal = terdaftar OJK. Ilegal = tidak terdaftar, sering menagih dengan intimidasi."],
        ["Phishing", "Hoaks", "Phishing = menipu untuk mencuri data. Hoaks = menyebarkan informasi palsu."]
      ],
      sort: {
        prompt: "Peluang atau tantangan ekonomi digital?",
        cats: ["Peluang", "Tantangan"],
        items: [["UMKM menjangkau pembeli luar negeri", 0], ["Bayar cepat pakai QRIS", 0], ["Profesi content creator", 0], ["Biaya promosi lebih murah", 0], ["Data pribadi bocor", 1], ["Penipuan phishing", 1], ["Sinyal lemah di daerah 3T", 1], ["Jeratan pinjol ilegal", 1], ["Kecanduan judi online", 1]]
      },
      events: [
        { t: "Warung tetanggamu mulai jualan online, omzet naik.", m: 2, l: "Digitalisasi UMKM membuka pasar baru." },
        { t: "Kamu mengklik tautan phishing!", m: -2, l: "Literasi digital melindungi data dan uangmu." },
        { t: "Desa terpencil mendapat akses internet.", m: 2, l: "Mengurangi kesenjangan digital." },
        { t: "Temanmu terjerat pinjol ilegal.", m: -3, l: "Selalu cek izin OJK sebelum meminjam." },
        { t: "Kamu ikut kelas coding gratis dan membuat aplikasi kasir untuk koperasi sekolah.", m: 2, l: "Keterampilan digital = modal masa depan." }
      ]
    },
    {
      id: "tenagakerja", subject: "ekonomi", title: "Ketenagakerjaan", icon: "👷",
      tagline: "Angkatan kerja, TPAK, TPT, dan jenis-jenis pengangguran: siapkan dirimu!",
      cards: [
        { t: "Penduduk Usia Kerja", b: "BPS: penduduk usia kerja adalah yang berusia 15 tahun ke atas. Mereka terbagi menjadi angkatan kerja (bekerja + pengangguran) dan bukan angkatan kerja (bersekolah, mengurus rumah tangga, lainnya).", ex: "Siswa SMA berusia 17 tahun yang hanya bersekolah termasuk bukan angkatan kerja." },
        { t: "TPAK & TPT", b: "TPAK (Tingkat Partisipasi Angkatan Kerja) = angkatan kerja / penduduk usia kerja × 100%. TPT (Tingkat Pengangguran Terbuka) = pengangguran / angkatan kerja × 100%. TPT Indonesia Agustus 2024: 4,91%.", ex: "Angkatan kerja 200 orang, pengangguran 10 orang → TPT = 5%." },
        { t: "Jenis Pengangguran (Penyebab)", b: "Friksional: sedang pindah/mencari kerja yang cocok. Struktural: perubahan struktur ekonomi atau keterampilan tidak sesuai. Siklikal (konjungtur): akibat resesi. Musiman: tergantung musim. Teknologi: tergantikan mesin/otomatisasi.", ex: "Petani yang menganggur setelah panen mengalami pengangguran musiman." },
        { t: "Bentuk Pengangguran", b: "Terbuka: sama sekali tidak bekerja. Terselubung (disguised): bekerja tetapi tidak optimal, misalnya lima orang mengerjakan tugas yang cukup dikerjakan dua orang. Setengah menganggur: bekerja di bawah jam normal (kurang dari 35 jam/minggu) dan masih mencari kerja.", ex: "Sawah kecil keluarga digarap semua anggota keluarga padahal cukup 2 orang = pengangguran terselubung." },
        { t: "Upah & Hubungan Industrial", b: "Upah minimum ditetapkan gubernur (UMP) dan bupati/wali kota (UMK). Hubungan industrial melibatkan pengusaha, pekerja/serikat pekerja, dan pemerintah. Sektor informal (pedagang kaki lima, pekerja lepas) menyerap sebagian besar pekerja Indonesia.", ex: "Serikat pekerja berunding dengan perusahaan tentang kenaikan upah." },
        { t: "Mengatasi Pengangguran", b: "Pendidikan vokasi dan link & match dengan industri, pelatihan kerja (misalnya Kartu Prakerja), mendorong kewirausahaan, investasi padat karya, dan sistem informasi pasar kerja.", ex: "SMK yang bekerja sama dengan industri untuk magang membuat lulusannya lebih cepat terserap." }
      ],
      quiz: [
        { q: "Angkatan kerja terdiri atas…", o: ["Penduduk yang bersekolah dan bekerja", "Penduduk yang bekerja dan pengangguran", "Seluruh penduduk usia 15–64", "Ibu rumah tangga dan pelajar"], a: 1, d: 1, e: "Angkatan kerja = bekerja + menganggur (aktif mencari kerja)." },
        { q: "Siswa SMA berusia 17 tahun yang hanya fokus bersekolah termasuk…", o: ["Angkatan kerja", "Bukan angkatan kerja", "Pengangguran terbuka", "Setengah menganggur"], a: 1, d: 1, e: "Bersekolah termasuk kategori bukan angkatan kerja." },
        { q: "Kasir yang kehilangan pekerjaan karena digantikan mesin self-checkout mengalami pengangguran…", o: ["Musiman", "Friksional", "Teknologi/struktural", "Siklikal"], a: 2, d: 2, e: "Pengangguran akibat otomatisasi = pengangguran teknologi (bagian dari struktural)." },
        { q: "Petani yang menganggur menunggu musim tanam berikutnya mengalami pengangguran…", o: ["Musiman", "Siklikal", "Struktural", "Friksional"], a: 0, d: 1, e: "Pengangguran musiman terjadi karena pergantian musim." },
        { q: "Lulusan baru yang sedang mencari pekerjaan yang sesuai minatnya mengalami pengangguran…", o: ["Friksional", "Struktural", "Siklikal", "Terselubung"], a: 0, d: 2, e: "Pengangguran friksional terjadi karena proses mencari atau berpindah kerja." },
        { q: "Angkatan kerja = 200 orang, pengangguran = 10 orang. Besar TPT adalah…", o: ["2%", "5%", "10%", "20%"], a: 1, d: 2, e: "TPT = 10 / 200 × 100% = 5%." },
        { q: "Penduduk usia kerja = 1.000 orang dan angkatan kerja = 680 orang. Besar TPAK adalah…", o: ["32%", "68%", "6,8%", "147%"], a: 1, d: 2, e: "TPAK = 680 / 1.000 × 100% = 68%." },
        { q: "Lima orang menggarap sawah yang sebenarnya cukup dikerjakan dua orang. Ini contoh pengangguran…", o: ["Terbuka", "Terselubung", "Siklikal", "Friksional"], a: 1, d: 3, e: "Pengangguran terselubung (disguised): bekerja tetapi produktivitasnya tidak optimal." },
        { q: "PHK massal saat ekonomi mengalami resesi menyebabkan pengangguran…", o: ["Musiman", "Siklikal", "Friksional", "Teknologi"], a: 1, d: 2, e: "Pengangguran siklikal/konjungtur mengikuti naik-turunnya siklus ekonomi." }
      ],
      pairs: [
        ["Pengangguran Friksional", "Pengangguran Struktural", "Friksional = sedang transisi mencari kerja. Struktural = keterampilan tidak cocok dengan kebutuhan ekonomi."],
        ["Pengangguran Musiman", "Pengangguran Siklikal", "Musiman = karena musim. Siklikal = karena resesi/siklus ekonomi."],
        ["Angkatan Kerja", "Bukan Angkatan Kerja", "Angkatan kerja = bekerja/mencari kerja. Bukan angkatan kerja = sekolah, mengurus rumah tangga."],
        ["Sektor Formal", "Sektor Informal", "Formal = ada kontrak & perlindungan. Informal = usaha mandiri/kerja tanpa kontrak resmi."],
        ["UMP", "UMK", "UMP ditetapkan gubernur untuk provinsi; UMK untuk kabupaten/kota."],
        ["TPAK", "TPT", "TPAK = partisipasi angkatan kerja. TPT = persentase pengangguran dalam angkatan kerja."]
      ],
      sort: {
        prompt: "Jenis pengangguran apa?",
        cats: ["Friksional", "Struktural", "Musiman", "Siklikal"],
        items: [["Lulusan baru mencari kerja yang cocok", 0], ["Resign untuk cari kantor lebih dekat rumah", 0], ["Kasir tergantikan mesin self-checkout", 1], ["Keterampilan tidak sesuai kebutuhan industri", 1], ["Petani menganggur setelah panen", 2], ["Pedagang parsel yang hanya ramai saat Lebaran", 2], ["PHK massal saat resesi", 3], ["Pabrik mengurangi karyawan karena permintaan anjlok", 3]]
      },
      events: [
        { t: "Kamu ikut pelatihan Kartu Prakerja dan dapat sertifikat.", m: 2, l: "Pelatihan meningkatkan daya saing tenaga kerja." },
        { t: "Pabrik tempat ayahmu bekerja tutup karena resesi.", m: -2, l: "Pengangguran siklikal mengikuti kondisi ekonomi." },
        { t: "Magang di industri sesuai jurusan (link & match).", m: 2, l: "Link & match mengurangi pengangguran struktural." },
        { t: "Otomatisasi gudang menghapus posisi kerjamu.", m: -2, l: "Pengangguran teknologi menuntut kita terus belajar." },
        { t: "Kamu memulai usaha kecil dan merekrut dua teman.", m: 2, l: "Kewirausahaan menciptakan lapangan kerja." }
      ]
    }
  ]
};

/* ---------------------------------------------------------
   Format ringkas untuk menambah bab (dipakai content-*2.js):
   CONTENT.add({ id, sub, title, icon, tag, khas,
     c:  [[judul, isi, contoh]]                       kartu materi
     q:  [[soal, "A|B|C|D", indeksBenar, level1-3, pembahasan]]
     p:  [[konsepA, konsepB, beda]]                   pasangan (Penyusup)
     so: [perintah, "KatA|KatB", ["item@0", "item@1"]]  sortir
     e:  [[peristiwa, langkah, pelajaran]]            papan
     t:  ["Istilah = definisi"]                       glosarium (semua game hafalan)
     tl: [[tahunUrut, label, peristiwa, penjelasan]]  garis waktu
     m, w, calc, ch, x:{...properti lain} })
   --------------------------------------------------------- */
CONTENT.add = function (d) {
  const sp = (x) => String(x).split("|").map((s) => s.trim());
  const ch = {
    id: d.id, subject: d.sub, title: d.title, icon: d.icon, tagline: d.tag, khas: d.khas,
    cards: (d.c || []).map(([t, b, ex]) => ({ t, b, ex: ex || "" })),
    quiz: (d.q || []).map(([q, o, a, lv, e]) => ({ q, o: sp(o), a, d: lv || 1, e: e || "" })),
    pairs: d.p || [],
    sort: d.so ? { prompt: d.so[0], cats: sp(d.so[1]), items: d.so[2].map((x) => { const i = x.lastIndexOf("@"); return [x.slice(0, i).trim(), +x.slice(i + 1)]; }) } : null,
    events: (d.e || []).map(([t, m, l]) => ({ t, m, l })),
    terms: (d.t || []).map((x) => { const i = x.indexOf("="); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; })
  };
  if (d.tl) ch.timeline = d.tl.map(([y, l, t, dd]) => ({ y, l, t, d: dd || "" }));
  if (d.m) ch.match = d.m;
  if (d.w) ch.words = d.w;
  if (d.calc) ch.calc = d.calc;
  if (d.ch) ch.challenges = d.ch;
  Object.assign(ch, d.x || {});
  CONTENT.chapters.push(ch);
  return ch;
};
