/* =========================================================
   IPSeru! — Bab PKn (Pendidikan Pancasila dan Kewarganegaraan)
   ========================================================= */
CONTENT.subjects.push({ id: "pkn", name: "PPKn", icon: "🏛️", color: "#dc2626", desc: "Pendidikan Pancasila dan Kewarganegaraan: Pancasila, konstitusi, lembaga negara, hukum, HAM, pemilu, otonomi, wawasan nusantara, hubungan internasional, serta ideologi-ideologi dunia (liberalisme sampai Pancasila sebagai ideologi terbuka)." });
CONTENT.chapters.push(
  {
    id: "lembaga", subject: "pkn", title: "Lembaga Negara & Sistem Pemerintahan", icon: "🏛️", khas: "wewenang",
    tagline: "Siapa membuat UU, siapa menguji, siapa memeriksa uang negara? Rebut wewenangmu!",
    cards: [
      { t: "Sistem Presidensial", b: "Indonesia menganut sistem presidensial: presiden adalah kepala negara sekaligus kepala pemerintahan, dipilih langsung oleh rakyat (sejak 2004), menjabat 5 tahun dan maksimal 2 periode. Presiden tidak dapat membekukan atau membubarkan DPR (Pasal 7C UUD 1945). Menteri diangkat dan bertanggung jawab kepada presiden.", ex: "Saat kabinet baru dibentuk, presiden memilih menteri tanpa perlu persetujuan DPR." },
      { t: "Trias Politika & Checks and Balances", b: "Montesquieu membagi kekuasaan menjadi legislatif (membuat UU), eksekutif (menjalankan UU), dan yudikatif (mengadili). Indonesia menerapkan pembagian kekuasaan dengan prinsip saling mengawasi dan mengimbangi (checks and balances), ditambah kekuasaan eksaminatif oleh BPK.", ex: "UU dibuat DPR bersama presiden, tetapi bisa dibatalkan MK jika bertentangan dengan UUD 1945." },
      { t: "Lembaga Legislatif: MPR, DPR, DPD", b: "MPR (anggota DPR + DPD) mengubah dan menetapkan UUD serta melantik presiden-wapres. DPR punya fungsi legislasi, anggaran, dan pengawasan. DPD mewakili daerah (4 orang per provinsi) dan dapat mengajukan serta ikut membahas RUU terkait otonomi daerah.", ex: "Hasil Pemilu 2024 menetapkan 580 kursi DPR." },
      { t: "Lembaga Yudikatif: MA, MK, KY", b: "MA mengadili pada tingkat kasasi dan menguji peraturan di bawah UU terhadap UU. MK menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, pembubaran partai politik, dan perselisihan hasil pemilu. KY mengusulkan pengangkatan hakim agung dan menjaga kehormatan hakim.", ex: "Gugatan hasil pemilihan presiden diajukan ke MK, bukan ke MA." },
      { t: "BPK & Eksekutif", b: "BPK memeriksa pengelolaan dan tanggung jawab keuangan negara, lalu memberi opini (misalnya WTP: Wajar Tanpa Pengecualian). Eksekutif terdiri atas presiden, wakil presiden, dan para menteri yang memimpin kementerian.", ex: "Laporan keuangan kementerian setiap tahun diperiksa BPK." },
      { t: "Amandemen UUD 1945", b: "UUD 1945 diamandemen empat kali (1999–2002). Setelah amandemen, MPR bukan lagi lembaga tertinggi negara; lembaga negara utama berkedudukan sederajat dan saling mengawasi. Lembaga baru lahir, seperti MK, KY, dan DPD.", ex: "Dulu presiden dipilih MPR; sekarang dipilih langsung oleh rakyat." }
    ],
    quiz: [
      { q: "Lembaga yang berwenang menguji undang-undang terhadap UUD 1945 adalah…", o: ["Mahkamah Agung", "Mahkamah Konstitusi", "Komisi Yudisial", "DPR"], a: 1, d: 1, e: "Judicial review UU terhadap UUD adalah wewenang MK." },
      { q: "Tiga fungsi DPR adalah…", o: ["Legislasi, anggaran, pengawasan", "Eksekutif, yudikatif, legislatif", "Mengadili, menguji, memeriksa", "Melantik, memilih, memberhentikan"], a: 0, d: 1, e: "DPR membentuk UU, menyetujui APBN, dan mengawasi pemerintah." },
      { q: "Jumlah anggota DPD dari setiap provinsi adalah…", o: ["2 orang", "3 orang", "4 orang", "5 orang"], a: 2, d: 2, e: "Setiap provinsi diwakili 4 anggota DPD." },
      { q: "Ciri sistem presidensial di Indonesia adalah…", o: ["Presiden dapat membubarkan DPR", "Menteri bertanggung jawab kepada DPR", "Presiden tidak dapat membubarkan DPR", "Kepala pemerintahan dijabat perdana menteri"], a: 2, d: 2, e: "Pasal 7C UUD 1945: presiden tidak dapat membekukan/membubarkan DPR." },
      { q: "Lembaga yang mengusulkan pengangkatan hakim agung adalah…", o: ["Komisi Yudisial", "Mahkamah Konstitusi", "BPK", "DPD"], a: 0, d: 2, e: "KY mengusulkan calon hakim agung kepada DPR untuk disetujui." },
      { q: "UUD 1945 diamandemen sebanyak … kali.", o: ["2", "3", "4", "5"], a: 2, d: 1, e: "Empat kali amandemen pada 1999, 2000, 2001, dan 2002." },
      { q: "Anggota MPR terdiri atas…", o: ["Anggota DPR dan DPD", "Anggota DPR dan DPRD", "Presiden dan menteri", "Hakim MA dan MK"], a: 0, d: 1, e: "MPR = seluruh anggota DPR + seluruh anggota DPD." },
      { q: "Memeriksa pengelolaan dan tanggung jawab keuangan negara merupakan tugas…", o: ["KPK", "BPK", "OJK", "Bank Indonesia"], a: 1, d: 1, e: "BPK menjalankan fungsi eksaminatif atas keuangan negara." },
      { q: "Perselisihan hasil pemilu diputus oleh…", o: ["MA", "MK", "KPU", "Bawaslu"], a: 1, d: 2, e: "MK memutus perselisihan hasil pemilu." },
      { q: "Konsep trias politika diperkenalkan oleh…", o: ["John Locke", "Montesquieu", "Rousseau", "Thomas Hobbes"], a: 1, d: 3, e: "Montesquieu dalam L'Esprit des Lois (1748). John Locke lebih dulu membagi kekuasaan menjadi legislatif, eksekutif, federatif." }
    ],
    pairs: [
      ["Mahkamah Agung", "Mahkamah Konstitusi", "MA = kasasi & menguji peraturan di bawah UU. MK = menguji UU terhadap UUD & sengketa pemilu."],
      ["DPR", "DPD", "DPR = wakil rakyat lewat partai. DPD = wakil daerah, perseorangan, 4 per provinsi."],
      ["Presidensial", "Parlementer", "Presidensial = presiden kepala pemerintahan. Parlementer = perdana menteri bertanggung jawab ke parlemen."],
      ["Legislatif", "Eksekutif", "Legislatif membuat UU; eksekutif menjalankan UU."],
      ["MPR", "DPR", "MPR mengubah UUD & melantik presiden; DPR membuat UU, anggaran, pengawasan."],
      ["Komisi Yudisial", "Mahkamah Agung", "KY mengawasi perilaku hakim; MA mengadili perkara."]
    ],
    sort: {
      prompt: "Masuk cabang kekuasaan apa?",
      cats: ["Legislatif", "Eksekutif", "Yudikatif", "Eksaminatif"],
      items: [["MPR", 0], ["DPR", 0], ["DPD", 0], ["Presiden", 1], ["Wakil Presiden", 1], ["Kementerian", 1], ["Mahkamah Agung", 2], ["Mahkamah Konstitusi", 2], ["Komisi Yudisial", 2], ["BPK", 3]]
    },
    events: [
      { t: "MK membatalkan pasal UU yang melanggar UUD 1945.", m: 2, l: "Checks and balances bekerja." },
      { t: "Anggaran negara bocor karena tidak diawasi.", m: -2, l: "Fungsi pengawasan DPR dan pemeriksaan BPK penting." },
      { t: "Opini WTP dari BPK untuk laporan keuangan daerahmu!", m: 2, l: "Akuntabilitas keuangan negara." },
      { t: "Hakim terbukti melanggar kode etik.", m: -1, l: "KY menjaga kehormatan dan perilaku hakim." },
      { t: "DPD memperjuangkan RUU tentang daerahmu.", m: 1, l: "DPD menyuarakan kepentingan daerah." }
    ],
    match: [["MK", "Menguji UU terhadap UUD"], ["MA", "Mengadili tingkat kasasi"], ["KY", "Mengusulkan hakim agung"], ["BPK", "Memeriksa keuangan negara"], ["MPR", "Mengubah & menetapkan UUD"], ["DPR", "Fungsi legislasi, anggaran, pengawasan"], ["DPD", "Mewakili kepentingan daerah"], ["Presiden", "Kepala negara & kepala pemerintahan"]],
    roles: [
      { n: "Presiden", i: "🧑‍💼", p: "Menjalankan pemerintahan, mengangkat menteri, menetapkan Perppu, memberi grasi, menyatakan perang (dengan persetujuan DPR)." },
      { n: "DPR", i: "🏛️", p: "Membentuk UU bersama presiden, menyetujui APBN, mengawasi pemerintah, menyetujui calon pejabat tertentu." },
      { n: "DPD", i: "🗺️", p: "Mengajukan & ikut membahas RUU terkait otonomi daerah, pemekaran, SDA, perimbangan keuangan; memberi pertimbangan RUU APBN." },
      { n: "MPR", i: "📜", p: "Mengubah & menetapkan UUD, melantik presiden-wapres, memberhentikan presiden atas usul DPR." },
      { n: "MA", i: "⚖️", p: "Mengadili tingkat kasasi, menguji peraturan di bawah UU terhadap UU." },
      { n: "MK", i: "🔨", p: "Menguji UU terhadap UUD, sengketa kewenangan lembaga, pembubaran parpol, perselisihan hasil pemilu." },
      { n: "KY", i: "🔍", p: "Mengusulkan pengangkatan hakim agung, menjaga kehormatan & perilaku hakim." },
      { n: "BPK", i: "💰", p: "Memeriksa pengelolaan & tanggung jawab keuangan negara." }
    ],
    rcases: [
      { t: "Sekelompok buruh menggugat UU Ketenagakerjaan karena dianggap bertentangan dengan UUD 1945.", r: 5, e: "Pengujian UU terhadap UUD = wewenang MK." },
      { t: "Calon presiden yang kalah menggugat hasil penghitungan suara pemilu.", r: 5, e: "Perselisihan hasil pemilu diputus MK." },
      { t: "Pemerintah mengajukan permohonan pembubaran partai politik yang ideologinya bertentangan dengan Pancasila.", r: 5, e: "Pembubaran partai politik diputus MK." },
      { t: "Dua lembaga negara berselisih soal siapa yang berwenang mengangkat pejabat tertentu.", r: 5, e: "Sengketa kewenangan lembaga negara yang kewenangannya diberikan UUD diputus MK." },
      { t: "Terdakwa korupsi tidak puas dengan putusan pengadilan tinggi dan mengajukan kasasi.", r: 4, e: "Kasasi = wewenang Mahkamah Agung." },
      { t: "Sebuah Peraturan Pemerintah diduga bertentangan dengan undang-undang.", r: 4, e: "MA menguji peraturan di bawah UU terhadap UU." },
      { t: "Kursi hakim agung kosong; perlu calon untuk diajukan ke DPR.", r: 6, e: "KY mengusulkan calon hakim agung." },
      { t: "Seorang hakim diduga menerima suap dan melanggar kode etik.", r: 6, e: "KY menjaga kehormatan, keluhuran martabat, dan perilaku hakim." },
      { t: "Laporan keuangan sebuah kementerian perlu diperiksa dan diberi opini.", r: 7, e: "BPK memeriksa keuangan negara dan memberi opini (WTP, WDP, dll.)." },
      { t: "Ada dugaan kerugian negara pada proyek BUMN; perlu audit keuangan negara.", r: 7, e: "BPK berwenang memeriksa keuangan negara, termasuk BUMN." },
      { t: "Rakyat menginginkan perubahan pasal dalam UUD 1945.", r: 3, e: "Mengubah dan menetapkan UUD adalah wewenang MPR." },
      { t: "Presiden dan wakil presiden terpilih harus dilantik.", r: 3, e: "MPR melantik presiden dan wakil presiden." },
      { t: "RUU Perlindungan Data Pribadi harus dibahas dan disetujui bersama pemerintah.", r: 1, e: "DPR memegang kekuasaan membentuk UU bersama presiden." },
      { t: "RAPBN tahun depan diajukan pemerintah dan perlu persetujuan.", r: 1, e: "Fungsi anggaran DPR: menyetujui RAPBN menjadi APBN." },
      { t: "Presiden mengusulkan calon Kapolri baru; perlu persetujuan.", r: 1, e: "Pengangkatan Kapolri dan Panglima TNI memerlukan persetujuan DPR." },
      { t: "Sebuah kabupaten ingin dimekarkan menjadi dua; perlu RUU pemekaran diajukan.", r: 2, e: "DPD dapat mengajukan RUU terkait pembentukan, pemekaran, dan penggabungan daerah." },
      { t: "RUU tentang pengelolaan sumber daya alam di daerah perlu pertimbangan wakil daerah.", r: 2, e: "DPD ikut membahas RUU terkait SDA dan otonomi daerah." },
      { t: "Kementerian membutuhkan menteri baru karena menteri lama mundur.", r: 0, e: "Presiden mengangkat dan memberhentikan menteri (hak prerogatif)." },
      { t: "Terjadi kegentingan memaksa; perlu aturan setingkat UU secepatnya.", r: 0, e: "Presiden menetapkan Perppu dalam kegentingan yang memaksa." },
      { t: "Seorang terpidana memohon pengampunan hukuman.", r: 0, e: "Presiden memberi grasi dengan memperhatikan pertimbangan MA." }
    ],
    challenges: [
      { type: "list", t: "🏢 Sebutkan nama kementerian di Indonesia sebanyak-banyaknya", dur: 60, unit: "kementerian" },
      { type: "jury", t: "🎙️ Peragakan sidang MK selama 30 detik: ada hakim, pemohon, dan putusan!", dur: 60 }
    ]
  },
  {
    id: "pemilu", subject: "pkn", title: "Pemilu & Demokrasi", icon: "🗳️", khas: "pemilu",
    tagline: "Bentuk partaimu, kampanyekan program, lalu lihat bagaimana suara berubah menjadi kursi.",
    cards: [
      { t: "Apa itu Demokrasi?", b: "Abraham Lincoln: pemerintahan dari rakyat, oleh rakyat, untuk rakyat. Indonesia menganut demokrasi Pancasila. Prinsipnya: kedaulatan rakyat, kebebasan dan persamaan, pemilu berkala, supremasi hukum, serta perlindungan hak minoritas.", ex: "Pemilihan ketua OSIS secara langsung adalah latihan demokrasi di sekolah." },
      { t: "Asas Pemilu: LUBER JURDIL", b: "Langsung, Umum, Bebas, Rahasia, Jujur, Adil (Pasal 22E UUD 1945). Pemilu diadakan 5 tahun sekali untuk memilih DPR, DPD, presiden-wakil presiden, dan DPRD.", ex: "Memfoto surat suara lalu mengirimkannya ke tim sukses melanggar asas rahasia." },
      { t: "Penyelenggara & Pengawas", b: "KPU menyelenggarakan pemilu, Bawaslu mengawasi dan menangani pelanggaran, DKPP menegakkan kode etik penyelenggara. Perselisihan hasil pemilu diputus Mahkamah Konstitusi.", ex: "Laporan politik uang disampaikan ke Bawaslu." },
      { t: "Dari Suara ke Kursi", b: "Pemilu DPR memakai sistem proporsional terbuka (memilih partai atau caleg). Sejak 2019, suara dikonversi menjadi kursi dengan metode Sainte-Laguë murni: suara partai dibagi 1, 3, 5, 7, dst., lalu kursi diberikan kepada hasil bagi terbesar. Ambang batas parlemen 4%. Sebelumnya (2004–2014) dipakai metode kuota Hare (BPP).", ex: "Partai dengan suara di bawah 4% nasional tidak mendapat kursi DPR." },
      { t: "Pemilih & Partisipasi", b: "Pemilih adalah WNI berusia 17 tahun atau lebih, atau sudah/pernah kawin. Pemilu 2019 dan 2024 dilaksanakan serentak (lima surat suara). Tidak memilih (golput) adalah hak, tetapi partisipasi menentukan kualitas wakil rakyat.", ex: "Siswa kelas XII yang sudah berusia 17 tahun dapat menjadi pemilih pemula." },
      { t: "Tantangan Demokrasi", b: "Politik uang, hoaks dan disinformasi, politik identitas yang memecah belah, ketidaknetralan ASN, serta rendahnya literasi politik. Pemilih cerdas menilai program, rekam jejak, dan integritas calon.", ex: "Cek fakta sebelum membagikan kabar tentang calon di media sosial." }
    ],
    quiz: [
      { q: "Asas pemilu di Indonesia disingkat…", o: ["LUBER JURDIL", "JUJUR ADIL", "BERSIH", "LANGSUNG UMUM"], a: 0, d: 1, e: "Langsung, umum, bebas, rahasia, jujur, adil." },
      { q: "Usia minimal pemilih dalam pemilu Indonesia (jika belum kawin) adalah…", o: ["15 tahun", "17 tahun", "18 tahun", "21 tahun"], a: 1, d: 1, e: "WNI berusia 17 tahun atau sudah/pernah kawin." },
      { q: "Lembaga yang mengawasi pemilu dan menangani pelanggaran adalah…", o: ["KPU", "Bawaslu", "DKPP", "MK"], a: 1, d: 1, e: "Bawaslu = Badan Pengawas Pemilu." },
      { q: "Metode Sainte-Laguë murni membagi perolehan suara partai dengan bilangan…", o: ["1, 2, 3, 4", "1, 3, 5, 7", "2, 4, 6, 8", "1, 1,4, 3, 5"], a: 1, d: 2, e: "Pembagi bilangan ganjil 1, 3, 5, 7, … sejak Pemilu 2019." },
      { q: "Ambang batas parlemen (parliamentary threshold) pada Pemilu 2019 dan 2024 adalah…", o: ["2,5%", "3,5%", "4%", "5%"], a: 2, d: 2, e: "Partai harus memperoleh minimal 4% suara sah nasional untuk ikut pembagian kursi DPR." },
      { q: "Partai A memperoleh 30.000 suara dan Partai B 18.000 suara untuk 3 kursi. Dengan Sainte-Laguë, pembagian kursinya…", o: ["A 3, B 0", "A 2, B 1", "A 1, B 2", "A 1, B 1, sisa 1"], a: 1, d: 3, e: "Hasil bagi: A 30.000; 10.000; 6.000 — B 18.000; 6.000. Tiga terbesar: A 30.000, B 18.000, A 10.000 → A 2 kursi, B 1 kursi." },
      { q: "Lembaga yang menegakkan kode etik penyelenggara pemilu adalah…", o: ["DKPP", "KPU", "Bawaslu", "KY"], a: 0, d: 2, e: "Dewan Kehormatan Penyelenggara Pemilu (DKPP)." },
      { q: "Definisi demokrasi 'dari rakyat, oleh rakyat, untuk rakyat' dikemukakan oleh…", o: ["Abraham Lincoln", "Montesquieu", "Soekarno", "Aristoteles"], a: 0, d: 1, e: "Dalam Pidato Gettysburg, 1863." },
      { q: "Memberi uang kepada pemilih agar memilih calon tertentu disebut…", o: ["Kampanye", "Politik uang", "Sosialisasi", "Debat publik"], a: 1, d: 1, e: "Politik uang (money politics) adalah tindak pidana pemilu." }
    ],
    pairs: [
      ["KPU", "Bawaslu", "KPU menyelenggarakan pemilu; Bawaslu mengawasi dan menangani pelanggaran."],
      ["Proporsional Terbuka", "Proporsional Tertutup", "Terbuka = memilih caleg langsung. Tertutup = memilih partai, partai menentukan caleg."],
      ["Pemilu", "Pilkada", "Pemilu = DPR, DPD, presiden, DPRD. Pilkada = gubernur, bupati, wali kota."],
      ["Sainte-Laguë", "Kuota Hare", "Sainte-Laguë = pembagi 1,3,5,…; Kuota Hare = total suara dibagi jumlah kursi."],
      ["Golput", "Politik Uang", "Golput = tidak menggunakan hak pilih. Politik uang = membeli suara (pidana)."]
    ],
    sort: {
      prompt: "Sesuai asas atau pelanggaran?",
      cats: ["Sesuai LUBER JURDIL", "Pelanggaran Pemilu"],
      items: [["Mencoblos sendiri di bilik suara", 0], ["Pemilih disabilitas dibantu pendamping yang menjaga rahasia", 0], ["KPU memutakhirkan daftar pemilih", 0], ["Saksi partai mengawasi penghitungan di TPS", 0], ["Memberi amplop agar memilih caleg", 1], ["Memfoto surat suara untuk tim sukses", 1], ["ASN berkampanye untuk calon", 1], ["Menyebar hoaks tentang calon lawan", 1], ["Kampanye di tempat ibadah", 1]]
    },
    events: [
      { t: "Kamu terdaftar sebagai pemilih pemula dan datang ke TPS!", m: 2, l: "Partisipasi adalah inti demokrasi." },
      { t: "Ada serangan fajar di kampungmu.", m: -2, l: "Politik uang merusak kualitas demokrasi." },
      { t: "Kamu mengecek fakta sebelum membagikan berita calon.", m: 1, l: "Literasi politik melawan hoaks." },
      { t: "Debat kandidat membahas program secara jelas.", m: 1, l: "Pemilih cerdas menilai program, bukan identitas." },
      { t: "Kampanye politik identitas memecah warga.", m: -2, l: "Politik identitas berlebihan mengancam persatuan." }
    ],
    election: {
      seats: 10, threshold: 10,
      issues: [
        { t: "🎓 Biaya pendidikan", o: [{ t: "Sekolah gratis sampai SMA", pop: 40, e: "Akses merata, tetapi butuh anggaran besar." }, { t: "Beasiswa berbasis prestasi", pop: 25, e: "Mendorong prestasi, tetapi bisa meninggalkan siswa miskin yang kurang beruntung." }, { t: "Subsidi kuota & laptop belajar", pop: 35, e: "Mendukung belajar digital, tetapi tidak menyentuh daerah tanpa sinyal." }] },
        { t: "🚌 Transportasi kota", o: [{ t: "Bangun jalan tol baru", pop: 30, e: "Lancar sementara, tetapi memicu lebih banyak kendaraan pribadi." }, { t: "Perbanyak bus & kereta murah", pop: 45, e: "Mengurangi macet dan emisi, butuh subsidi operasional." }, { t: "Jalur sepeda & trotoar lebar", pop: 25, e: "Sehat dan murah, tetapi belum cocok untuk jarak jauh." }] },
        { t: "🌳 Lingkungan", o: [{ t: "Larang plastik sekali pakai", pop: 35, e: "Mengurangi sampah, tetapi pedagang kecil perlu beradaptasi." }, { t: "Bank sampah di setiap RW", pop: 40, e: "Memberdayakan warga, butuh pendampingan." }, { t: "Bangun insinerator besar", pop: 25, e: "Cepat mengurangi sampah, tetapi mahal dan berisiko polusi." }] },
        { t: "💼 Lapangan kerja", o: [{ t: "Kredit usaha untuk anak muda", pop: 35, e: "Mendorong wirausaha, risiko kredit macet." }, { t: "Undang pabrik besar", pop: 35, e: "Menyerap banyak tenaga kerja, perlu pengawasan lingkungan." }, { t: "Pelatihan digital gratis", pop: 30, e: "Menyiapkan kerja masa depan, hasilnya jangka menengah." }] },
        { t: "🏥 Kesehatan", o: [{ t: "Puskesmas buka 24 jam", pop: 40, e: "Layanan dekat warga, butuh tambahan tenaga kesehatan." }, { t: "Rumah sakit besar di pusat kota", pop: 25, e: "Fasilitas lengkap, tetapi jauh dari desa." }, { t: "Program gizi & cegah stunting", pop: 35, e: "Investasi jangka panjang SDM." }] }
      ]
    },
    challenges: [
      { type: "jury", t: "📢 Buat jargon kampanye 1 kalimat untuk partaimu dan teriakkan dengan semangat!", dur: 45 },
      { type: "jury", t: "🎤 Orasi 20 detik: kenapa anak muda harus memilih?", dur: 60 }
    ]
  },
  {
    id: "ham", subject: "pkn", title: "Hak Asasi Manusia", icon: "⚖️", khas: "juri",
    tagline: "Jadilah hakim di Sidang HAM: pelanggaran berat, pelanggaran biasa, atau bukan pelanggaran HAM?",
    cards: [
      { t: "Apa itu HAM?", b: "Seperangkat hak yang melekat pada hakikat manusia sebagai makhluk Tuhan, wajib dihormati, dijunjung tinggi, dan dilindungi negara, hukum, pemerintah, dan setiap orang (UU No. 39 Tahun 1999). Sifatnya universal, tidak dapat dicabut, dan tidak dapat dibagi.", ex: "Hak hidup, hak beragama, dan hak tidak disiksa dimiliki setiap orang sejak lahir." },
      { t: "Sejarah HAM Dunia", b: "Magna Charta (Inggris, 1215), Bill of Rights (1689), Declaration of Independence AS (1776), Deklarasi Hak Manusia dan Warga Negara Prancis (1789), hingga Deklarasi Universal HAM (DUHAM) PBB pada 10 Desember 1948, yang diperingati sebagai Hari HAM sedunia.", ex: "Setiap 10 Desember diperingati sebagai Hari HAM." },
      { t: "HAM dalam UUD 1945", b: "Diatur dalam Pasal 28A–28J (hasil amandemen kedua, tahun 2000). Pasal 28J menegaskan kewajiban menghormati HAM orang lain dan bahwa pelaksanaan hak dapat dibatasi undang-undang demi hak orang lain, moral, keamanan, dan ketertiban.", ex: "Kebebasan berpendapat tetap dibatasi larangan menyebar fitnah." },
      { t: "Pelanggaran HAM Berat", b: "Menurut UU No. 26 Tahun 2000: genosida (memusnahkan kelompok bangsa, ras, etnis, agama) dan kejahatan terhadap kemanusiaan (serangan meluas atau sistematis terhadap penduduk sipil, seperti pembunuhan, penyiksaan, pemindahan paksa, penghilangan orang). Diadili Pengadilan HAM.", ex: "Pelanggaran HAM berat tidak mengenal kedaluwarsa." },
      { t: "Pelanggaran HAM vs Pidana Biasa", b: "Pelanggaran HAM terjadi ketika hak seseorang dilanggar, dikurangi, atau dicabut secara melawan hukum, terutama oleh aparat negara atau karena negara membiarkannya. Tindakan aparat yang sah sesuai prosedur bukan pelanggaran HAM. Perkelahian antarwarga umumnya diproses sebagai tindak pidana biasa.", ex: "Penangkapan sesuai prosedur dengan surat perintah bukan pelanggaran HAM." },
      { t: "Lembaga Penegak HAM", b: "Komnas HAM (penyelidikan pelanggaran HAM berat), Pengadilan HAM, Komnas Perempuan, KPAI (perlindungan anak), LPSK (perlindungan saksi dan korban), dan Ombudsman (maladministrasi pelayanan publik).", ex: "Kasus perundungan anak dapat diadukan ke KPAI." }
    ],
    quiz: [
      { q: "UU yang mengatur tentang HAM di Indonesia adalah…", o: ["UU No. 39 Tahun 1999", "UU No. 23 Tahun 2014", "UU No. 7 Tahun 2017", "UU No. 20 Tahun 2003"], a: 0, d: 2, e: "UU No. 39 Tahun 1999 tentang Hak Asasi Manusia." },
      { q: "DUHAM diproklamasikan PBB pada tanggal…", o: ["10 Desember 1948", "24 Oktober 1945", "17 Agustus 1945", "1 Juni 1945"], a: 0, d: 1, e: "10 Desember 1948, diperingati sebagai Hari HAM." },
      { q: "Menurut UU No. 26 Tahun 2000, yang termasuk pelanggaran HAM berat adalah…", o: ["Pencurian dan perampokan", "Genosida dan kejahatan terhadap kemanusiaan", "Korupsi dan suap", "Pencemaran nama baik"], a: 1, d: 2, e: "Dua jenis pelanggaran HAM berat: genosida dan kejahatan terhadap kemanusiaan." },
      { q: "Pasal UUD 1945 yang menegaskan kewajiban menghormati HAM orang lain dan pembatasan hak oleh UU adalah…", o: ["Pasal 28A", "Pasal 28E", "Pasal 28I", "Pasal 28J"], a: 3, d: 3, e: "Pasal 28J mengatur kewajiban asasi dan pembatasan hak." },
      { q: "Lembaga yang melindungi saksi dan korban tindak pidana adalah…", o: ["KPAI", "LPSK", "Ombudsman", "Komnas Perempuan"], a: 1, d: 2, e: "Lembaga Perlindungan Saksi dan Korban (LPSK)." },
      { q: "Salah satu sifat HAM adalah…", o: ["Dapat dicabut negara kapan saja", "Hanya berlaku bagi warga negara", "Universal", "Diberikan oleh pemerintah"], a: 2, d: 1, e: "HAM bersifat universal, melekat, dan tidak dapat dicabut." },
      { q: "Piagam yang membatasi kekuasaan Raja John di Inggris tahun 1215 adalah…", o: ["Bill of Rights", "Magna Charta", "Declaration of Independence", "DUHAM"], a: 1, d: 2, e: "Magna Charta (1215) adalah tonggak awal pembatasan kekuasaan raja." },
      { q: "Polisi menangkap tersangka pencurian sesuai prosedur dan dengan surat perintah. Tindakan ini…", o: ["Pelanggaran HAM berat", "Pelanggaran HAM ringan", "Bukan pelanggaran HAM", "Genosida"], a: 2, d: 2, e: "Tindakan aparat yang sah dan sesuai prosedur hukum bukan pelanggaran HAM." }
    ],
    pairs: [
      ["Komnas HAM", "KPAI", "Komnas HAM menangani HAM secara umum; KPAI khusus perlindungan anak."],
      ["Genosida", "Kejahatan terhadap Kemanusiaan", "Genosida = memusnahkan kelompok tertentu. Kejahatan kemanusiaan = serangan meluas/sistematis terhadap penduduk sipil."],
      ["Hak", "Kewajiban", "Hak = sesuatu yang layak diterima. Kewajiban = sesuatu yang harus dilakukan."],
      ["DUHAM", "Magna Charta", "DUHAM = deklarasi PBB 1948. Magna Charta = piagam Inggris 1215."],
      ["LPSK", "Ombudsman", "LPSK melindungi saksi & korban; Ombudsman mengawasi pelayanan publik."]
    ],
    sort: {
      prompt: "Hak atau kewajiban?",
      cats: ["Hak", "Kewajiban"],
      items: [["Mendapat perlindungan hukum", 0], ["Berpendapat di muka umum", 0], ["Memperoleh layanan kesehatan", 0], ["Memilih dalam pemilu", 0], ["Beribadah sesuai keyakinan", 0], ["Menaati hukum", 1], ["Membayar pajak", 1], ["Menghargai keyakinan orang lain", 1], ["Menjaga ketertiban saat berdemonstrasi", 1]]
    },
    casesCats: ["Pelanggaran HAM Berat", "Pelanggaran HAM", "Bukan Pelanggaran HAM"],
    cases: [
      { t: "Pembunuhan massal yang bertujuan memusnahkan seluruh anggota suatu kelompok etnis.", a: 0, e: "Genosida = pelanggaran HAM berat (UU No. 26/2000)." },
      { t: "Serangan meluas dan sistematis terhadap penduduk sipil berupa penyiksaan dan penghilangan paksa.", a: 0, e: "Kejahatan terhadap kemanusiaan = pelanggaran HAM berat." },
      { t: "Pemindahan paksa penduduk secara sistematis dari tanah kelahirannya oleh penguasa.", a: 0, e: "Pengusiran atau pemindahan paksa yang sistematis termasuk kejahatan terhadap kemanusiaan." },
      { t: "Aparat melarang warga beribadah di rumahnya tanpa dasar hukum.", a: 1, e: "Melanggar hak kebebasan beragama (Pasal 28E). Tidak meluas/sistematis, jadi bukan kategori berat." },
      { t: "Sekolah negeri menolak calon siswa karena agamanya.", a: 1, e: "Diskriminasi dalam hak atas pendidikan." },
      { t: "Petugas menyiksa seorang tahanan agar mengaku.", a: 1, e: "Penyiksaan melanggar hak untuk tidak disiksa (Pasal 28I). Bila meluas dan sistematis, bisa menjadi pelanggaran HAM berat." },
      { t: "Perusahaan mempekerjakan anak usia 12 tahun di tambang, dibiarkan oleh pengawas.", a: 1, e: "Melanggar hak anak; negara wajib melindungi anak dari pekerjaan berbahaya." },
      { t: "Pihak sekolah membiarkan perundungan berulang hingga korban berhenti sekolah.", a: 1, e: "Pembiaran oleh pihak yang bertanggung jawab melanggar hak rasa aman dan hak pendidikan." },
      { t: "Polisi menangkap tersangka pencurian dengan surat perintah sesuai prosedur.", a: 2, e: "Tindakan sah aparat menurut hukum bukan pelanggaran HAM." },
      { t: "Jalan ditutup sementara untuk perbaikan, dengan pemberitahuan dan jalur alternatif.", a: 2, e: "Pembatasan yang sah dan proporsional untuk kepentingan umum." },
      { t: "UU melarang penyebaran fitnah di media sosial.", a: 2, e: "Pembatasan hak berpendapat oleh UU demi hak orang lain dibolehkan Pasal 28J." },
      { t: "Dua tetangga bertengkar soal batas tanah lalu saling lapor polisi.", a: 2, e: "Sengketa perdata/pidana biasa antarwarga, diselesaikan lewat jalur hukum biasa." }
    ],
    challenges: [
      { type: "list", t: "📝 Tulis sebanyak-banyaknya hak yang kamu nikmati hari ini (sejak bangun tidur)", dur: 60, unit: "hak" },
      { type: "jury", t: "🎭 Peragakan situasi di sekolah ketika hak dan kewajiban seimbang", dur: 60 }
    ]
  },
  {
    id: "otonomi", subject: "pkn", title: "Otonomi Daerah", icon: "🗺️", khas: "dilema",
    tagline: "Jadi Bupati Sehari: putuskan kebijakan, jaga kas, warga, lingkungan, dan jangan langgar kewenangan!",
    cards: [
      { t: "Apa itu Otonomi Daerah?", b: "Hak, wewenang, dan kewajiban daerah otonom untuk mengatur dan mengurus sendiri urusan pemerintahan dan kepentingan masyarakat setempat dalam sistem NKRI (UU No. 23 Tahun 2014). Asasnya: desentralisasi, dekonsentrasi, dan tugas pembantuan.", ex: "Kabupaten boleh membuat Perda tentang retribusi pasar." },
      { t: "Urusan Absolut", b: "Urusan yang sepenuhnya menjadi kewenangan pemerintah pusat: politik luar negeri, pertahanan, keamanan, yustisi (peradilan), moneter dan fiskal nasional, serta agama.", ex: "Pemerintah daerah tidak boleh mencetak uang atau menjalin perjanjian pertahanan dengan negara lain." },
      { t: "Urusan Konkuren", b: "Urusan yang dibagi antara pusat, provinsi, dan kabupaten/kota. Ada urusan wajib pelayanan dasar (pendidikan, kesehatan, pekerjaan umum, perumahan, ketertiban, sosial), wajib non-pelayanan dasar, dan pilihan (kelautan, pariwisata, pertanian). Contoh pembagian: SMA/SMK dikelola provinsi, SD dan SMP dikelola kabupaten/kota.", ex: "Perbaikan jalan kabupaten menjadi tanggung jawab pemerintah kabupaten." },
      { t: "Pemerintahan Daerah", b: "Terdiri atas kepala daerah dan DPRD. Perda dibentuk kepala daerah bersama DPRD. Kepala daerah dipilih langsung lewat pilkada. Perda tidak boleh bertentangan dengan peraturan yang lebih tinggi.", ex: "Pilkada serentak nasional digelar 27 November 2024." },
      { t: "Keuangan Daerah", b: "Pendapatan Asli Daerah (PAD: pajak daerah, retribusi, hasil BUMD), dana transfer dari pusat (DAU, DAK, DBH), serta Dana Desa. Daerah dengan PAD kecil sangat bergantung pada transfer pusat.", ex: "Pajak hotel dan restoran adalah sumber PAD daerah wisata." },
      { t: "Dampak & Tantangan", b: "Positif: pelayanan lebih dekat, inovasi daerah, partisipasi warga. Tantangan: korupsi kepala daerah, ketimpangan kemampuan fiskal, perda bermasalah, ego kedaerahan. Beberapa daerah memiliki status khusus/istimewa, seperti Aceh, DI Yogyakarta, dan Papua.", ex: "Inovasi layanan perizinan online di beberapa kabupaten memangkas waktu urus izin." }
    ],
    quiz: [
      { q: "UU tentang Pemerintahan Daerah yang berlaku saat ini adalah…", o: ["UU No. 22 Tahun 1999", "UU No. 32 Tahun 2004", "UU No. 23 Tahun 2014", "UU No. 6 Tahun 2014"], a: 2, d: 2, e: "UU No. 23 Tahun 2014 (beserta perubahannya)." },
      { q: "Berikut yang termasuk urusan absolut pemerintah pusat adalah…", o: ["Pendidikan", "Pariwisata", "Politik luar negeri", "Pasar tradisional"], a: 2, d: 1, e: "Politik luar negeri, pertahanan, keamanan, yustisi, moneter-fiskal nasional, dan agama = absolut." },
      { q: "Penyerahan wewenang pemerintahan oleh pusat kepada daerah otonom disebut…", o: ["Desentralisasi", "Dekonsentrasi", "Tugas pembantuan", "Sentralisasi"], a: 0, d: 1, e: "Dekonsentrasi = pelimpahan sebagian urusan ke gubernur sebagai wakil pusat." },
      { q: "Pengelolaan SMA/SMK negeri menurut UU No. 23 Tahun 2014 menjadi kewenangan…", o: ["Pemerintah pusat", "Provinsi", "Kabupaten/kota", "Desa"], a: 1, d: 3, e: "Pendidikan menengah (SMA/SMK) = provinsi; pendidikan dasar = kabupaten/kota." },
      { q: "Pajak daerah dan retribusi daerah termasuk…", o: ["Dana Alokasi Umum", "Pendapatan Asli Daerah", "Dana Bagi Hasil", "Dana Desa"], a: 1, d: 1, e: "PAD = pajak daerah, retribusi, hasil BUMD, dan lain-lain PAD yang sah." },
      { q: "Perda dibentuk oleh…", o: ["Kepala daerah bersama DPRD", "DPR bersama presiden", "Gubernur sendiri", "Mendagri"], a: 0, d: 1, e: "Perda adalah produk bersama kepala daerah dan DPRD." },
      { q: "Pelimpahan sebagian urusan pemerintahan pusat kepada gubernur sebagai wakil pemerintah pusat disebut…", o: ["Desentralisasi", "Dekonsentrasi", "Otonomi khusus", "Pemekaran"], a: 1, d: 2, e: "Dekonsentrasi = pelimpahan kepada gubernur sebagai wakil pusat atau instansi vertikal." },
      { q: "Salah satu tantangan otonomi daerah adalah…", o: ["Pelayanan publik makin dekat", "Munculnya inovasi daerah", "Korupsi kepala daerah", "Partisipasi warga meningkat"], a: 2, d: 1, e: "Kewenangan besar tanpa pengawasan berisiko disalahgunakan." }
    ],
    pairs: [
      ["Desentralisasi", "Dekonsentrasi", "Desentralisasi = penyerahan urusan ke daerah otonom. Dekonsentrasi = pelimpahan ke gubernur sebagai wakil pusat."],
      ["Urusan Absolut", "Urusan Konkuren", "Absolut = hanya pusat. Konkuren = dibagi pusat dan daerah."],
      ["PAD", "DAU", "PAD = pendapatan dari daerah sendiri. DAU = transfer dari pusat untuk pemerataan."],
      ["Perda", "Undang-Undang", "Perda dibuat kepala daerah + DPRD; UU dibuat DPR + presiden."],
      ["Provinsi", "Kabupaten", "Provinsi mengelola SMA/SMK; kabupaten/kota mengelola SD/SMP."]
    ],
    sort: {
      prompt: "Urusan siapa?",
      cats: ["Absolut (Pusat)", "Konkuren (Bisa Daerah)"],
      items: [["Politik luar negeri", 0], ["Pertahanan", 0], ["Mencetak uang (moneter)", 0], ["Peradilan (yustisi)", 0], ["Agama", 0], ["Pendidikan", 1], ["Kesehatan", 1], ["Pariwisata", 1], ["Pasar tradisional", 1], ["Pengelolaan sampah", 1]]
    },
    events: [
      { t: "Kabupatenmu meluncurkan layanan izin usaha online.", m: 2, l: "Inovasi daerah memperbaiki pelayanan publik." },
      { t: "Kepala daerah tertangkap korupsi.", m: -3, l: "Otonomi tanpa integritas merugikan rakyat." },
      { t: "Dana Desa membangun embung untuk irigasi.", m: 2, l: "Dana Desa memperkuat pembangunan dari pinggiran." },
      { t: "Perda dibatalkan karena bertentangan dengan UU.", m: -1, l: "Perda harus selaras dengan peraturan lebih tinggi." },
      { t: "Pajak hotel naik karena wisata ramai.", m: 1, l: "Pariwisata menambah PAD." }
    ],
    dilemma: {
      title: "Bupati Sehari",
      intro: "Kalian adalah bupati di kabupaten yang berbeda, menghadapi masalah yang sama. Jaga keempat indikator tetap di atas nol. Hati-hati: kebijakan di luar kewenangan daerah membuat Kepatuhan Hukum anjlok!",
      meters: [["💰", "Kas Daerah"], ["😊", "Kepuasan Warga"], ["🌳", "Lingkungan"], ["⚖️", "Kepatuhan Hukum"]],
      cards: [
        { who: "Kepala Dinas Pariwisata 🏖️", t: "Investor ingin membangun resor di hutan mangrove pesisir. PAD bisa naik besar.", L: { l: "Tolak, lindungi mangrove", fx: [-5, -5, 15, 5], n: "Mangrove menahan abrasi & menjadi tempat ikan bertelur." }, R: { l: "Setujui tanpa kajian", fx: [20, 5, -20, -10], n: "Proyek tanpa AMDAL melanggar aturan lingkungan hidup." } },
        { who: "Warga Desa 👨‍🌾", t: "Jalan kabupaten rusak parah, hasil panen sulit dijual.", L: { l: "Perbaiki dengan APBD", fx: [-15, 15, 0, 5], n: "Jalan kabupaten = urusan konkuren kabupaten. Tepat!" }, R: { l: "Tunggu bantuan pusat", fx: [0, -15, 0, -5], n: "Ini kewenanganmu; menunggu pusat berarti lalai." } },
        { who: "Staf Ahli 🕴️", t: "Ada usulan kerja sama pertahanan langsung antara kabupaten dan negara tetangga.", L: { l: "Teken kerja sama", fx: [5, 5, 0, -35], n: "Pertahanan & politik luar negeri = urusan ABSOLUT pusat. Pelanggaran kewenangan!" }, R: { l: "Tolak, itu urusan pusat", fx: [0, 0, 0, 10], n: "Benar: daerah tidak berwenang atas pertahanan." } },
        { who: "Kepala Dinas Pendidikan 👩‍🏫", t: "Banyak SD kekurangan guru.", L: { l: "Rekrut guru PPPK", fx: [-15, 15, 0, 5], n: "SD = kewenangan kabupaten/kota." }, R: { l: "Gabungkan kelas", fx: [5, -10, 0, 0], n: "Hemat, tetapi mutu belajar turun." } },
        { who: "Pengusaha Tambang 💼", t: "\"Saya beri uang terima kasih kalau izin tambang dipercepat, Pak/Bu.\"", L: { l: "Terima saja", fx: [10, -10, -15, -40], n: "Gratifikasi = korupsi. Banyak kepala daerah berurusan dengan KPK karena ini." }, R: { l: "Tolak & laporkan", fx: [0, 10, 5, 15], n: "Integritas menjaga kepercayaan publik." } },
        { who: "Dinas Kesehatan 🩺", t: "Angka stunting di kabupatenmu tinggi.", L: { l: "Program gizi di posyandu", fx: [-15, 15, 0, 5], n: "Investasi SDM jangka panjang." }, R: { l: "Bangun gedung RS megah", fx: [-20, 5, -5, 0], n: "Gedung tanpa program gizi tak menyelesaikan stunting." } },
        { who: "Warga Kota 🏙️", t: "Sampah menumpuk, TPA hampir penuh.", L: { l: "Bank sampah & daur ulang", fx: [-5, 10, 15, 5], n: "Pengelolaan sampah adalah urusan konkuren daerah." }, R: { l: "Buang ke sungai pinggir kota", fx: [5, -5, -25, -15], n: "Mencemari sungai melanggar UU lingkungan hidup." } },
        { who: "Kemendagri 📜", t: "Perda pajak di daerahmu dinilai bertentangan dengan UU di atasnya.", L: { l: "Revisi Perda", fx: [-5, 0, 0, 15], n: "Perda wajib selaras dengan peraturan lebih tinggi." }, R: { l: "Abaikan teguran", fx: [5, 0, 0, -25], n: "Perda yang bertentangan bisa dibatalkan." } },
        { who: "Ketua DPRD 🏛️", t: "DPRD mengusulkan pajak hiburan dinaikkan dua kali lipat.", L: { l: "Setuju", fx: [15, -10, 0, 0], n: "Pajak daerah sumber PAD, tetapi bisa membebani usaha." }, R: { l: "Naikkan bertahap", fx: [5, 0, 0, 5], n: "Kebijakan bertahap memberi waktu adaptasi." } },
        { who: "Kepala Desa 🏡", t: "Dana Desa mau dipakai untuk BUMDes wisata air.", L: { l: "Dukung BUMDes", fx: [10, 10, -5, 5], n: "BUMDes menambah pendapatan desa." }, R: { l: "Bangun gapura megah saja", fx: [-5, -5, 0, -5], n: "Belanja tidak produktif." } },
        { who: "Gubernur 🏢", t: "Atap sebuah SMA negeri bocor. Kamu ingin langsung memperbaikinya dengan APBD kabupaten.", L: { l: "Perbaiki sendiri", fx: [-10, 10, 0, -10], n: "SMA/SMK kewenangan PROVINSI. Seharusnya koordinasi dengan pemprov." }, R: { l: "Koordinasikan dengan provinsi", fx: [0, 5, 0, 10], n: "Tepat: hormati pembagian urusan konkuren." } },
        { who: "Petani 🌾", t: "Harga pupuk mahal, panen terancam.", L: { l: "Subsidi pupuk daerah", fx: [-15, 15, 0, 0], n: "Membantu cepat, tetapi menguras kas." }, R: { l: "Pelatihan pupuk organik", fx: [-5, 5, 10, 0], n: "Solusi berkelanjutan dan murah." } }
      ]
    },
    challenges: [
      { type: "list", t: "🗺️ Sebutkan nama kabupaten/kota di provinsimu sebanyak-banyaknya", dur: 60, unit: "nama" },
      { type: "jury", t: "🏛️ Pidato 20 detik sebagai bupati baru: apa programmu?", dur: 60 }
    ]
  },
  {
    id: "integrasi", subject: "pkn", title: "Integrasi Nasional & Ancaman", icon: "🛡️", khas: "front",
    tagline: "Jaga Benteng Persatuan dari hoaks, separatisme, dan narkoba, sendiri-sendiri atau bersatu?",
    cards: [
      { t: "Integrasi Nasional", b: "Proses penyatuan berbagai kelompok sosial budaya ke dalam satu kesatuan wilayah dan identitas nasional. Integrasi vertikal menyatukan pemerintah dan rakyat; integrasi horizontal menyatukan kelompok-kelompok masyarakat.", ex: "Program pertukaran pelajar antarprovinsi memperkuat integrasi horizontal." },
      { t: "Pendorong & Penghambat", b: "Pendorong: Pancasila, semboyan Bhinneka Tunggal Ika (dari Kakawin Sutasoma karya Mpu Tantular), bahasa Indonesia, sejarah perjuangan bersama, Sumpah Pemuda. Penghambat: primordialisme, kesenjangan ekonomi antarwilayah, kondisi geografis kepulauan.", ex: "Bahasa Indonesia membuat warga Aceh dan Papua bisa saling memahami." },
      { t: "Ancaman Militer", b: "Ancaman yang menggunakan kekuatan bersenjata: agresi negara lain, pelanggaran wilayah, pemberontakan bersenjata, separatisme bersenjata, sabotase, spionase, terorisme bersenjata.", ex: "Pesawat asing memasuki wilayah udara tanpa izin." },
      { t: "Ancaman Nonmiliter", b: "Ancaman tanpa senjata di bidang ideologi, politik, ekonomi, sosial budaya, teknologi informasi, dan keselamatan umum: hoaks SARA, radikalisme di media sosial, narkoba, serangan siber, ketergantungan impor.", ex: "Hoaks yang mengadu domba suku dapat memicu konflik nyata." },
      { t: "Ancaman dalam Sejarah", b: "Pemberontakan PKI Madiun (1948), DI/TII (Kartosoewirjo dan lainnya), PRRI/Permesta (1958), G30S (1965). Semuanya dapat diatasi karena persatuan rakyat dan TNI.", ex: "Pelajaran sejarah: perpecahan selalu dimanfaatkan pihak yang ingin menguasai." },
      { t: "Strategi & Peran Pelajar", b: "Indonesia menganut Sishankamrata (sistem pertahanan dan keamanan rakyat semesta). Bela negara adalah hak dan kewajiban warga (Pasal 27 ayat 3 dan Pasal 30 UUD 1945). Peran pelajar: literasi digital, toleransi, menjauhi narkoba, mencintai produk dalam negeri.", ex: "Mengecek fakta sebelum membagikan pesan berantai adalah bela negara versi digital." }
    ],
    quiz: [
      { q: "Semboyan Bhinneka Tunggal Ika berasal dari kitab…", o: ["Negarakertagama", "Sutasoma", "Pararaton", "Arjunawiwaha"], a: 1, d: 1, e: "Kakawin Sutasoma karya Mpu Tantular (era Majapahit)." },
      { q: "Penyebaran hoaks SARA di media sosial termasuk ancaman…", o: ["Militer", "Nonmiliter", "Hibrida bersenjata", "Agresi"], a: 1, d: 1, e: "Ancaman nonmiliter di bidang sosial budaya dan teknologi informasi." },
      { q: "Sistem pertahanan negara Indonesia disebut…", o: ["Sishankamrata", "Dwifungsi", "Wajib militer", "Trias politika"], a: 0, d: 2, e: "Sistem Pertahanan dan Keamanan Rakyat Semesta." },
      { q: "Penyatuan antara pemerintah dan rakyat disebut integrasi…", o: ["Horizontal", "Vertikal", "Sosial", "Kultural"], a: 1, d: 2, e: "Integrasi vertikal menjembatani elite dan massa." },
      { q: "Pasal UUD 1945 yang menyatakan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara adalah…", o: ["Pasal 27 ayat (3)", "Pasal 28E", "Pasal 33", "Pasal 1 ayat (3)"], a: 0, d: 3, e: "Pasal 27 ayat (3), dipertegas Pasal 30 ayat (1)." },
      { q: "Pemberontakan PKI Madiun terjadi pada tahun…", o: ["1945", "1948", "1958", "1965"], a: 1, d: 2, e: "PKI Madiun 1948, dipimpin Musso." },
      { q: "Ketergantungan berlebihan pada impor pangan termasuk ancaman di bidang…", o: ["Ideologi", "Politik", "Ekonomi", "Militer"], a: 2, d: 2, e: "Ancaman nonmiliter bidang ekonomi." },
      { q: "Faktor geografis yang dapat menghambat integrasi nasional adalah…", o: ["Bahasa persatuan", "Wilayah kepulauan yang luas", "Pancasila", "Sumpah Pemuda"], a: 1, d: 1, e: "Jarak dan keterisolasian wilayah dapat memperlemah ikatan bila tidak ada pemerataan." }
    ],
    pairs: [
      ["Ancaman Militer", "Ancaman Nonmiliter", "Militer = bersenjata. Nonmiliter = ideologi, ekonomi, sosbud, siber, dsb."],
      ["Integrasi Vertikal", "Integrasi Horizontal", "Vertikal = pemerintah-rakyat. Horizontal = antarkelompok masyarakat."],
      ["Separatisme", "Terorisme", "Separatisme = ingin memisahkan diri dari negara. Terorisme = kekerasan untuk menebar ketakutan demi tujuan politik/ideologis."],
      ["DI/TII", "PRRI/Permesta", "DI/TII ingin mendirikan negara Islam; PRRI/Permesta lahir dari ketidakpuasan daerah terhadap pusat."],
      ["Bela Negara", "Wawasan Nusantara", "Bela negara = sikap dan tindakan membela negara. Wawasan nusantara = cara pandang bangsa tentang diri dan lingkungannya."]
    ],
    sort: {
      prompt: "Ancaman militer atau nonmiliter?",
      cats: ["Militer", "Nonmiliter"],
      items: [["Agresi negara lain", 0], ["Pemberontakan bersenjata", 0], ["Pesawat asing melanggar wilayah udara", 0], ["Spionase militer", 0], ["Hoaks SARA", 1], ["Peredaran narkoba", 1], ["Serangan siber pada data negara", 1], ["Paham radikal di media sosial", 1], ["Ketergantungan impor pangan", 1]]
    },
    events: [
      { t: "Kelasmu membuat kampanye anti-hoaks di media sosial.", m: 2, l: "Literasi digital memperkuat persatuan." },
      { t: "Pesan berantai provokatif menyebar di grup keluarga.", m: -2, l: "Hoaks adalah ancaman nonmiliter." },
      { t: "Pertukaran pelajar antarprovinsi!", m: 2, l: "Mengenal saudara sebangsa memperkuat integrasi." },
      { t: "Peredaran narkoba di sekitar sekolah.", m: -2, l: "Narkoba merusak generasi penerus bangsa." },
      { t: "Kamu memilih produk UMKM lokal.", m: 1, l: "Cinta produk dalam negeri memperkuat ketahanan ekonomi." }
    ],
    front: {
      title: "Benteng Persatuan",
      unit: "Pulau",
      regions: [["Sumatra", "🌴"], ["Jawa", "🏯"], ["Kalimantan", "🌳"], ["Sulawesi", "⚓"], ["Bali & Nusa Tenggara", "🌋"], ["Maluku", "🌶️"], ["Papua", "🦜"], ["Kepulauan Riau", "🏝️"], ["Bangka Belitung", "⛏️"], ["Nusa Tenggara Timur", "🦎"]],
      eras: [
        { name: "Era Sendiri-sendiri", mode: "solo", intro: "Setiap pulau menghadapi ancaman SENDIRI. Kekuatanmu hanya melindungi pulaumu. Pulau yang lemah mudah dipecah-belah!" },
        { name: "Era Bhinneka Tunggal Ika", mode: "united", intro: "Kini semua pulau BERSATU. Seluruh kekuatan dikumpulkan untuk menjaga satu Benteng Persatuan bersama." }
      ],
      threats: [
        { t: "Hoaks SARA viral", p: 8, l: "Hoaks memecah belah warga berdasarkan suku dan agama." },
        { t: "Jaringan narkoba masuk lewat pelabuhan kecil", p: 9, l: "Narkoba merusak generasi muda." },
        { t: "Provokasi separatis di media sosial", p: 9, l: "Separatisme memanfaatkan ketidakpuasan dan kesenjangan." },
        { t: "Serangan siber ke data kependudukan", p: 10, l: "Kedaulatan digital juga harus dijaga." },
        { t: "Paham radikal menyusup ke kelompok pelajar", p: 9, l: "Radikalisme menolak keberagaman dan Pancasila." },
        { t: "Kesenjangan ekonomi memicu kecemburuan antardaerah", p: 8, l: "Pemerataan pembangunan memperkuat integrasi." },
        { t: "Kapal asing mencuri ikan dan melanggar wilayah", p: 10, l: "Ancaman militer/nonmiliter di laut perbatasan." }
      ],
      reflect: "Saat setiap pulau berjuang sendiri, ancaman cukup menyerang yang paling lemah satu per satu. Ketika bersatu, kekuatan saling menutupi kelemahan. Itulah makna Bhinneka Tunggal Ika: berbeda-beda tetapi tetap satu, dan itulah mengapa integrasi nasional adalah kunci pertahanan semesta."
    },
    challenges: [
      { type: "count", t: "🤝 Bentuk lingkaran bergandengan tangan dan ucapkan 'Bhinneka Tunggal Ika' dalam bahasa daerah berbeda sebanyak mungkin (hitung bahasa)", dur: 60, unit: "bahasa" },
      { type: "list", t: "🗣️ Tulis kata 'terima kasih' dalam bahasa daerah sebanyak-banyaknya", dur: 60, unit: "bahasa" }
    ]
  }
);
