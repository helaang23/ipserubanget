/* =========================================================
   IPSeru! — Soal HOTS (Higher Order Thinking Skills)
   Format penulisan: [stem, "jawaban benar|pengecoh|pengecoh|pengecoh", pembahasan]
   Jawaban benar SELALU ditulis pertama; urutan opsi diacak secara tetap (deterministik)
   oleh HOTS(), sehingga posisi kunci tersebar merata. Pengecoh sengaja dibuat sama
   meyakinkannya dan umumnya sepanjang (atau lebih panjang dari) jawaban benar: siswa harus
   menganalisis konsep, bukan menebak opsi terpanjang.
   ========================================================= */
(function () {
  "use strict";
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  window.HOTS = function (id, list) {
    const c = CONTENT.chapters.find((x) => x.id === id);
    if (!c) { if (window.console) console.warn("HOTS: bab tidak ditemukan", id); return; }
    c.hots = (c.hots || []).concat(list.map(([q, o, e], k) => {
      const opts = o.split("|");
      let x = hash(id + ":" + k + ":" + q.length) || 1;
      const ord = opts.map((_, i) => i);
      for (let i = ord.length - 1; i > 0; i--) { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; const j = x % (i + 1); [ord[i], ord[j]] = [ord[j], ord[i]]; }
      return { q, o: ord.map((i) => opts[i]), a: ord.indexOf(0), d: 4, h: 1, e };
    }));
  };
})();

/* ======================= SOSIOLOGI ======================= */
HOTS("sosfungsi", [
  ["Seorang peneliti mencatat bahwa angka pernikahan dini di sebuah desa tinggi, lalu menyimpulkan: \"Pernikahan dini itu buruk dan harus dilarang adat.\" Mengapa kesimpulan ini belum memenuhi sifat sosiologi sebagai ilmu?",
    "Sosiologi bersifat nonetis: menjelaskan sebab-akibat, bukan menilai baik-buruk|Sosiologi bersifat empiris, jadi data angka dari satu desa belum boleh dipakai|Sosiologi bersifat teoretis, jadi peneliti tidak semestinya turun ke desa|Sosiologi bersifat kumulatif, jadi harus menunggu teori dari peneliti lain",
    "Data empiris sudah ada; masalahnya ada pada penilaian moral. Sosiologi bersifat nonetis: ia menjelaskan mengapa pernikahan dini terjadi dan apa dampaknya, bukan menghakimi."],
  ["Hasil studi tentang tawuran pelajar dipakai dinas pendidikan untuk merancang program mentor sebaya. Fungsi sosiologi yang paling tepat menggambarkan pemanfaatan ini adalah…",
    "Perencanaan sosial berbasis temuan penelitian|Pemberdayaan komunitas yang digerakkan warga|Penelitian murni untuk mengembangkan teori remaja|Kritik sosial terhadap kebijakan pendidikan",
    "Temuan penelitian dipakai pemerintah untuk menyusun program: itu fungsi perencanaan (sosiologi terapan), bukan penelitian murni atau kritik."],
  ["Durkheim menyebut fakta sosial bersifat eksternal dan memaksa. Situasi mana yang PALING kuat membuktikan sifat \"memaksa\" itu?",
    "Siswa yang sebenarnya enggan tetap berseragam karena takut dikucilkan|Siswa memilih warna tas sesuai seleranya sendiri|Siswa makan siang lebih awal karena benar-benar lapar setelah jam olahraga|Siswa rutin membaca novel favorit di perpustakaan karena merasa tenang di sana",
    "Fakta sosial menekan individu dari luar dirinya: walau secara pribadi enggan, ia tetap patuh karena ada sanksi sosial. Opsi lain adalah pilihan atau kebutuhan pribadi."],
  ["Max Weber menekankan verstehen (pemahaman makna). Pendekatan penelitian yang paling sesuai dengan gagasan itu untuk meneliti alasan anak muda memilih kerja di aplikasi ojek daring adalah…",
    "Wawancara mendalam tentang makna kerja bagi pengemudi|Menghitung jumlah pengemudi aktif per kecamatan|Membandingkan pendapatan pengemudi dengan UMR daerah|Memetakan titik jemput terpadat dengan citra satelit",
    "Verstehen menuntut peneliti memahami makna subjektif tindakan dari sudut pandang pelaku, sehingga wawancara mendalam paling tepat. Opsi lain bersifat kuantitatif/spasial."],
  ["Gejala sosial \"orang menjual barang bekas di media sosial\" dikaji sosiolog. Pertanyaan penelitian yang paling mencerminkan cara pandang sosiologis (bukan ekonomi murni) adalah…",
    "Bagaimana rasa percaya antarorang asing terbentuk?|Berapa harga keseimbangan barang bekas di pasar daring?|Berapa nilai transaksi barang bekas nasional per tahun?|Apakah ongkos kirim memengaruhi jumlah permintaan?",
    "Sosiologi menyoroti hubungan, nilai, dan interaksi sosial (misalnya kepercayaan). Harga, volume transaksi, dan permintaan adalah fokus ilmu ekonomi."],
]);

HOTS("nilainorma", [
  ["Di sebuah sekolah, aturan tertulis membolehkan siswa membawa ponsel, tetapi siswa yang memakainya saat guru menjelaskan dicibir teman-temannya. Analisis yang paling tepat adalah…",
    "Norma kelompok mengatur perilaku di luar aturan formal|Aturan sekolah gugur karena bertentangan dengan kebiasaan|Cibiran teman tergolong sanksi hukum karena dilakukan bersama|Pemakaian ponsel di kelas melanggar norma agama",
    "Norma sosial tidak selalu tertulis. Cibiran adalah sanksi informal yang menunjukkan kuatnya norma kebiasaan kelompok, di luar aturan formal."],
  ["Pelanggaran mana yang menunjukkan norma telah naik tingkat dari usage menjadi mores?",
    "Mencontek saat ujian membuat pelakunya dicap tidak jujur dan dijauhi|Bersendawa keras saat makan dianggap kurang sopan|Memakai sandal jepit ke mal membuat beberapa orang menoleh dan berbisik-bisik|Terlambat datang arisan dibicarakan anggota lain sambil bercanda dan tertawa",
    "Mores (tata kelakuan) berkaitan dengan nilai moral dan sanksinya keras; mencontek dinilai sebagai ketidakjujuran. Opsi lain masih tingkat usage/folkways dengan sanksi ringan."],
  ["Menurut Notonegoro, seorang petani yang tetap menjaga sawah warisan keluarga walau ditawar mahal oleh pengembang, terutama karena sawah itu \"bagian dari jati diri keluarga\", sedang mempertahankan nilai…",
    "Kerohanian, karena makna batin sawah lebih penting daripada uang|Material, karena sawah adalah alat produksi utama|Vital, karena sawah menopang kebutuhan makan keluarga sehari-hari dan masa depan|Material, karena harga tanah di sekitar sawahnya terus naik dan akan lebih mahal nanti",
    "Alasan utamanya bukan manfaat fisik atau harga, melainkan makna batin (jati diri, kenangan, penghormatan leluhur), sehingga termasuk nilai kerohanian."],
  ["Sebuah desa adat melarang penebangan pohon di hutan larangan dengan sanksi denda adat. Lima tahun kemudian sumber air desa tetap terjaga. Fungsi nilai dan norma yang paling tampak adalah…",
    "Mengarahkan perilaku warga demi tujuan bersama|Menciptakan lapisan baru antara warga kaya dan miskin|Menjadi sarana pemerintah pusat menarik pajak|Menggantikan peran hukum negara di desa itu",
    "Norma adat mengarahkan dan membatasi perilaku (pengendalian) sehingga tujuan bersama, kelestarian air, tercapai."],
  ["Remaja A menganggap \"ngonten\" di tempat ibadah wajar, sementara orang tuanya menganggapnya tidak pantas. Konsep yang paling tepat menjelaskan perbedaan ini adalah…",
    "Nilai bersifat relatif dan dapat bergeser antargenerasi|Norma hukum tertulis berbeda di tiap tempat ibadah|Nilai bersifat mutlak, jadi salah satunya menyimpang|Norma agama belum mengikat remaja yang belum menikah",
    "Ukuran pantas-tidak pantas berbeda antarkelompok dan dapat berubah antargenerasi; inilah sifat relatif nilai yang memicu perbedaan pandangan."],
]);

HOTS("interaksi", [
  ["Dua kelompok suporter sepak bola menandatangani kesepakatan damai yang dimediasi kepolisian, tetapi tetap saling mengejek di media sosial. Bentuk akomodasi yang terjadi dan kelemahannya adalah…",
    "Mediasi; konflik mereda tetapi prasangka belum hilang|Asimilasi; kedua kelompok melebur menjadi identitas baru|Koersi; damai terjadi karena dipaksa pihak terkuat|Toleransi; tidak ada pihak ketiga yang dilibatkan",
    "Ada pihak ketiga netral (polisi) yang menengahi, maka mediasi. Akomodasi meredakan konflik, tetapi belum tentu menghapus prasangka; ejekan menunjukkan hal itu."],
  ["Masyarakat Betawi tetap memakai ondel-ondel, tetapi kini diiringi musik elektronik dan tampil di pusat perbelanjaan. Proses ini lebih tepat disebut akulturasi daripada asimilasi karena…",
    "Ciri budaya asal tetap tampak di samping unsur baru|Kedua budaya lenyap dan lahir budaya yang benar-benar baru|Budaya luar ditolak oleh masyarakat Betawi|Ada paksaan agar budaya lokal ditinggalkan",
    "Akulturasi: unsur budaya asing diterima tanpa menghilangkan ciri budaya asli. Asimilasi melebur identitas budaya asal menjadi budaya baru."],
  ["Seorang siswa pindahan meniru gaya bicara ketua OSIS yang ia kagumi agar diterima di kelas barunya. Faktor pendorong interaksi yang dominan adalah…",
    "Imitasi yang didorong identifikasi diri dengan tokoh|Simpati karena ikut merasakan perasaan ketua OSIS|Sugesti karena menerima pandangan tanpa menimbang|Empati karena ikut merasakan kesulitan teman baru",
    "Meniru perilaku tokoh adalah imitasi; dorongan ingin menjadi seperti tokoh yang dikagumi menunjukkan identifikasi. Simpati dan empati berkaitan dengan perasaan, bukan peniruan."],
  ["Mana yang BUKAN interaksi sosial menurut syarat kontak dan komunikasi?",
    "Penonton membaca papan reklame di jalan|Dua siswa saling membalas komentar di forum kelas|Penjual dan pembeli menawar lewat pesan singkat|Guru memberi isyarat dan siswa merapikan barisan",
    "Interaksi menuntut adanya tanggapan (komunikasi timbal balik). Membaca reklame tanpa respons balik adalah kontak satu arah, belum interaksi."],
  ["Koperasi petani kopi berhasil karena anggotanya saling membantu, tetapi dua tahun kemudian pengurus berebut jabatan dan saling menjatuhkan secara diam-diam. Urutan proses sosial yang paling tepat adalah…",
    "Kerja sama, lalu persaingan, lalu kontravensi|Kontravensi, lalu akomodasi, lalu asimilasi|Asimilasi, lalu kerja sama, lalu akulturasi|Persaingan, lalu koersi, lalu kerja sama",
    "Awalnya asosiatif (kerja sama). Berebut jabatan adalah persaingan, lalu saling menjatuhkan secara tersembunyi menunjukkan kontravensi (antara persaingan dan konflik)."],
]);

HOTS("sosialisasi", [
  ["Anak usia 3 tahun bermain \"dokter-dokteran\" tetapi belum memahami aturan permainan bersama. Menurut G.H. Mead, ia berada pada tahap…",
    "Play stage: memerankan tokoh tanpa memahami aturan bersama|Game stage: memahami perannya dan peran orang lain|Generalized other: menginternalisasi norma masyarakat|Preparatory stage: meniru tanpa memerankan tokoh apa pun",
    "Pada play stage anak memerankan tokoh tertentu (dokter) tetapi belum memahami aturan dan peran orang lain secara utuh seperti pada game stage."],
  ["Seorang remaja yang dibesarkan dengan disiplin ketat justru belajar nilai kerja keras dari pelatih klub basket. Kesimpulan yang tepat mengenai agen sosialisasi adalah…",
    "Agen sekunder dapat menambah atau menggeser nilai dari keluarga|Keluarga tetap penentu utama karena nilai pertama kali ditanamkan di rumah sejak kecil|Nilai keluarga tidak bisa dipengaruhi agen sekunder|Klub olahraga tergolong agen primer karena interaksinya rutin dan akrab setiap minggu",
    "Kepribadian terbentuk dari banyak agen. Klub olahraga adalah agen sekunder yang dapat menambah atau menggeser nilai dari keluarga."],
  ["Mahasiswa baru di asrama militer harus meninggalkan kebiasaan lama secara total dan menggantinya dengan aturan baru yang ketat. Proses ini disebut…",
    "Desosialisasi lalu resosialisasi|Sosialisasi primer di keluarga baru|Sosialisasi partisipatif yang setara|Enkulturasi budaya daerah asal",
    "Pencabutan kebiasaan lama (desosialisasi) diikuti penanaman nilai baru (resosialisasi), khas institusi total seperti asrama militer."],
  ["Konsep looking-glass self (Cooley) paling tepat menjelaskan kasus…",
    "Siswa minder karena membayangkan teman menilainya lamban|Siswa rajin belajar karena takut nilai rapornya turun|Siswa meniru gaya berpakaian artis idolanya|Siswa taat tata tertib karena takut poin pelanggaran",
    "Cermin diri: individu membayangkan penilaian orang lain lalu membentuk perasaan tentang dirinya (minder). Opsi lain tentang motivasi, imitasi, dan sanksi."],
  ["Orang tua A selalu menghukum anak yang salah tanpa berdiskusi; orang tua B mengajak anak berdialog tentang alasan aturan. Dampak jangka panjang yang paling mungkin menurut pola sosialisasi adalah…",
    "Anak A cenderung patuh karena takut; anak B lebih terlatih bernalar|Anak A pasti memberontak; anak B pasti menjadi pemimpin|Keduanya berkepribadian sama karena sama-sama diberi aturan|Anak B cenderung tidak disiplin karena jarang dihukum",
    "Sosialisasi represif menekankan hukuman dan kepatuhan; sosialisasi partisipatif menekankan komunikasi dua arah sehingga anak terbiasa bernalar. Kata \"pasti\" terlalu deterministik."],
]);

HOTS("penyimpangan", [
  ["Remaja yang sekali tertangkap mencuri lalu terus dipanggil \"maling\" oleh warga akhirnya benar-benar bergabung dengan komplotan pencuri. Teori yang paling menjelaskan kasus ini adalah…",
    "Labeling: cap sosial mendorong penyimpangan sekunder|Anomi: tujuan budaya dan sarana sah tidak seimbang|Asosiasi diferensial: ia belajar mencuri sejak kecil|Kontrol sosial: ikatan keluarganya terlalu mengekang",
    "Edwin Lemert: penyimpangan primer (sekali mencuri) menjadi sekunder setelah pelaku menerima label dan menyesuaikan identitasnya."],
  ["Merton menyebut tipe adaptasi \"inovasi\". Contoh yang paling tepat adalah…",
    "Pegawai yang ingin cepat kaya lalu menggelapkan dana|Pegawai yang tetap rajin walau tak berharap naik jabatan|Pegawai yang berhenti bekerja lalu hidup menggelandang|Pegawai yang mengajak rekannya menolak sistem gaji",
    "Inovasi: menerima tujuan budaya (kaya) tetapi memakai cara yang tidak sah. Opsi lain: ritualisme, retreatisme, dan rebellion."],
  ["Sekolah memasang CCTV dan menerapkan poin pelanggaran, tetapi kasus perundungan justru pindah ke grup chat. Evaluasi yang paling tepat adalah…",
    "Pengawasan represif perlu dilengkapi upaya preventif|CCTV cukup; kasus di grup chat di luar tanggung jawab sekolah|Pengendalian perlu diganti dengan hukuman yang lebih keras|Perundungan daring bukan penyimpangan karena tak bertatap muka",
    "Pengawasan represif hanya memindahkan lokasi penyimpangan. Diperlukan pengendalian preventif (edukasi, literasi digital, konseling) dan persuasif."],
  ["Mana yang menunjukkan bahwa penyimpangan bersifat relatif?",
    "Tato dianggap seni di satu komunitas, tetapi dicurigai di komunitas lain|Mencuri dilarang di hampir semua masyarakat|Pembunuhan berencana diancam hukuman berat oleh undang-undang di banyak negara berbeda|Menyontek dianggap curang oleh guru dan siswa di hampir setiap jenjang sekolah",
    "Relativitas penyimpangan: perilaku yang sama dinilai berbeda tergantung nilai kelompok, ruang, dan waktu. Opsi lain cenderung dianggap menyimpang secara universal."],
  ["Warga yang menegur tetangga karena membuang sampah ke sungai, dibandingkan Satpol PP yang menyita gerobak pedagang liar, menunjukkan perbedaan pengendalian…",
    "Informal oleh warga dan formal oleh lembaga resmi|Preventif oleh warga dan kuratif oleh lembaga adat|Kelompok terhadap kelompok dan terhadap individu|Persuasif yang sama-sama dilakukan oleh aparat",
    "Teguran warga tidak berdasarkan wewenang resmi (informal); Satpol PP adalah lembaga resmi dengan aturan tertulis (formal) yang bertindak koersif."],
]);

HOTS("penelitian", [
  ["Peneliti ingin mengetahui pengaruh durasi bermain gim terhadap nilai rapor 300 siswa. Rancangan yang paling tepat adalah…",
    "Kuantitatif dengan angket dan uji korelasi antarvariabel|Kualitatif dengan studi kasus satu siswa|Kualitatif dengan observasi partisipatif satu semester|Kuantitatif tanpa merumuskan variabel di awal",
    "Pertanyaan tentang pengaruh dua variabel terukur pada jumlah besar menuntut pendekatan kuantitatif (angket, statistik). Variabel wajib dirumuskan."],
  ["Seorang peneliti hanya mewawancarai siswa yang kebetulan berada di kantin untuk menyimpulkan kebiasaan makan seluruh siswa sekolah. Kelemahan utamanya adalah…",
    "Sampel tidak representatif sehingga sulit digeneralisasi|Wawancara tidak lazim dipakai dalam penelitian sekolah|Jumlah sampelnya terlalu besar sehingga datanya bias|Penelitian semestinya mencakup semua siswa di kota",
    "Accidental sampling di kantin mewakili siswa yang suka ke kantin saja, sehingga hasil bias dan sulit digeneralisasi ke populasi sekolah."],
  ["Hipotesis \"Semakin tinggi pendidikan orang tua, semakin tinggi minat baca anak\" diuji dan hasilnya tidak terbukti. Sikap ilmiah yang tepat adalah…",
    "Melaporkan apa adanya lalu mengkaji faktor lain yang berpengaruh|Mengganti sebagian data agar hipotesis tetap terbukti|Menghapus hipotesis dari laporan agar tidak membingungkan|Menyimpulkan pendidikan orang tua tidak berpengaruh",
    "Hipotesis adalah jawaban sementara; ditolak pun bernilai ilmiah. Manipulasi atau penyembunyian data melanggar etika penelitian. Hasil satu penelitian juga belum cukup untuk menyimpulkan \"tidak berpengaruh\" secara umum."],
  ["Dalam penelitian tentang pekerja anak, identitas narasumber dicantumkan lengkap beserta foto wajah di laporan publik. Prinsip etika yang dilanggar adalah…",
    "Kerahasiaan dan perlindungan narasumber|Objektivitas, karena peneliti memihak pekerja anak|Validitas, karena data diambil langsung di lapangan|Reliabilitas, karena data tidak diambil ulang",
    "Narasumber rentan (anak) harus dilindungi identitasnya (anonimitas, kerahasiaan, persetujuan). Masalahnya bukan validitas atau reliabilitas."],
  ["Peneliti tinggal tiga bulan di kampung nelayan, ikut melaut, dan mencatat keseharian warga. Keunggulan teknik ini dibanding angket adalah…",
    "Menangkap makna dan konteks yang tidak tergambar oleh angka|Datanya lebih mudah diolah dengan statistik|Menjangkau lebih banyak responden dalam waktu singkat|Menghilangkan subjektivitas peneliti dari hasil",
    "Observasi partisipatif unggul dalam kedalaman makna dan konteks, bukan dalam jumlah responden atau kemudahan statistik; subjektivitas tetap perlu dikelola."],
]);

HOTS("kelompok", [
  ["Grup alumni SMA awalnya akrab seperti keluarga, tetapi kini hanya aktif untuk urusan bisnis dan promosi produk. Perubahan yang terjadi adalah…",
    "Dari gemeinschaft menuju gesellschaft|Dari kelompok sekunder menuju primer|Dari out-group menuju in-group tertutup|Dari kelompok formal menuju kerumunan",
    "Ikatan berbasis perasaan (paguyuban) bergeser menjadi hubungan berbasis kepentingan rasional (patembayan) menurut Tönnies."],
  ["Seorang siswa bukan anggota klub debat, tetapi meniru cara berbicara dan berpakaian anggota klub itu. Bagi siswa tersebut, klub debat adalah…",
    "Kelompok acuan (reference group)|Kelompok keanggotaan (membership group)|Kelompok primer karena hubungannya akrab|Out-group yang ia hindari",
    "Reference group adalah kelompok yang menjadi acuan sikap meski individu bukan anggotanya; membership group mensyaratkan keanggotaan."],
  ["Penumpang KRL yang berdesakan tanpa saling mengenal lalu bersama-sama menolong penumpang pingsan termasuk…",
    "Kelompok semu (kerumunan) yang bersifat sementara|Kelompok primer karena saling menolong|Kelompok formal karena punya tujuan bersama|Paguyuban karena rasa senasib",
    "Kerumunan bersifat sementara, tanpa struktur dan ikatan; tindakan menolong tidak mengubahnya menjadi kelompok primer."],
  ["Kelompok belajar yang terlalu solid menolak semua ide dari luar dan merasa selalu benar. Risiko dinamika kelompok yang paling tepat adalah…",
    "In-group feeling berlebihan memicu sikap etnosentris|Out-group feeling membuat anggota satu per satu keluar|Kohesi yang rendah membuat kelompok cepat bubar|Struktur formal kaku membuat anggota saling asing",
    "Solidaritas berlebihan dapat memunculkan sikap menganggap kelompok sendiri paling benar dan memandang rendah kelompok luar (etnosentrisme kelompok, groupthink)."],
  ["Mana yang paling tepat sebagai kelompok sekunder formal?",
    "Serikat pekerja dengan AD/ART, pengurus, dan iuran anggota|Keluarga besar yang mengadakan arisan rutin setiap bulan dengan pengurus|Teman sepermainan sejak kecil|Penonton konser di stadion",
    "Kelompok sekunder formal memiliki aturan tertulis, struktur, dan hubungan yang impersonal, seperti serikat pekerja."],
]);

HOTS("stratifikasi", [
  ["Di sebuah negara, anak buruh dapat menjadi dokter melalui beasiswa, tetapi gelar bangsawan tetap diwariskan dan memberi kursi di dewan adat. Sistem stratifikasi yang berlaku adalah…",
    "Campuran: sebagian lapisan terbuka, sebagian tertutup|Tertutup, karena gelar bangsawan diwariskan|Terbuka, karena anak buruh tetap dapat naik menjadi dokter melalui jalur beasiswa|Kasta, karena ada kursi khusus di dewan adat yang diwariskan kepada golongan tertentu",
    "Ada lapisan yang bisa ditembus (pendidikan, ekonomi) dan lapisan yang tertutup (gelar adat), sehingga campuran."],
  ["Teori fungsional Davis–Moore akan menjelaskan gaji dokter spesialis yang tinggi dengan alasan…",
    "Posisi penting dan langka butuh imbalan tinggi agar terisi|Dokter menguasai alat produksi dan menindas pekerja|Gaji tinggi adalah warisan budaya masa kolonial|Imbalan tinggi membuktikan sistemnya tidak adil",
    "Fungsionalisme: stratifikasi menjadi mekanisme menempatkan orang terbaik di posisi penting. Penindasan kelas adalah sudut pandang konflik (Marx)."],
  ["Seorang ketua RT dipilih warga karena dikenal jujur, walaupun ekonominya biasa saja. Dasar pelapisan yang paling menonjol adalah…",
    "Kehormatan|Kekayaan|Kekuasaan|Keturunan",
    "Penghargaan warga atas kejujuran menunjukkan dasar kehormatan, bukan kekayaan atau keturunan."],
  ["Gelar akademik dokter diperoleh dengan usaha, sedangkan jabatan kepala sekolah diberikan oleh dinas. Status masing-masing adalah…",
    "Achieved dan assigned status|Ascribed dan achieved status|Assigned dan ascribed status|Achieved dan ascribed status",
    "Gelar hasil usaha sendiri = achieved; jabatan yang diberikan pihak lain karena jasa/penunjukan = assigned. Ascribed diperoleh sejak lahir."],
  ["Data menunjukkan anak dari 20% keluarga terkaya lima kali lebih mungkin kuliah daripada anak 20% termiskin. Kesimpulan yang paling kuat adalah…",
    "Sistem terbuka belum menjamin peluang yang setara|Sistem pendidikan Indonesia tergolong sistem kasta|Anak keluarga miskin kurang berminat untuk kuliah|Perbedaan itu muncul karena perbedaan bakat bawaan",
    "Secara formal semua boleh kuliah (terbuka), tetapi akses modal ekonomi dan budaya membuat kesempatan tidak setara. Menyimpulkan minat atau bakat tidak didukung data."],
]);

HOTS("diferensiasi", [
  ["Mengapa perbedaan suku, agama, dan profesi disebut diferensiasi sosial dan bukan stratifikasi?",
    "Perbedaannya horizontal, tidak bertingkat|Perbedaannya cenderung memicu konflik|Perbedaannya khas masyarakat perkotaan|Perbedaannya diukur dari kekayaan",
    "Diferensiasi mengelompokkan secara horizontal (sejajar), sedangkan stratifikasi bersifat vertikal (bertingkat)."],
  ["Seorang siswa berkata, \"Makanan daerahku paling enak; makanan daerah lain aneh dan tidak layak dicoba.\" Sikap ini adalah…",
    "Etnosentrisme|Primordialisme positif|Multikulturalisme|Relativisme budaya",
    "Menilai budaya lain dengan ukuran budaya sendiri dan menganggapnya lebih rendah adalah etnosentrisme."],
  ["Kebijakan mana yang paling mencerminkan multikulturalisme di sekolah?",
    "Festival budaya yang menampilkan tiap suku secara setara|Mewajibkan bahasa daerah kelompok mayoritas di sekolah|Memisahkan kelas berdasarkan agama siswa|Meniadakan kegiatan budaya daerah agar netral",
    "Multikulturalisme mengakui dan menghargai keberagaman secara setara, bukan menyeragamkan atau memisahkan."],
  ["Primordialisme dapat berdampak positif apabila…",
    "Mendorong pelestarian budaya tanpa merendahkan kelompok lain|Dipakai untuk menggalang dukungan agar calon dari suku sendiri menang pemilihan|Membatasi pergaulan anak dengan sesama suku|Menjadi alasan untuk menolak pemimpin yang berasal dari daerah atau suku lain",
    "Ikatan primordial positif bila menumbuhkan kecintaan dan pelestarian budaya; menjadi negatif bila memicu diskriminasi dan sikap eksklusif."],
  ["Perbedaan peran laki-laki dan perempuan dalam diferensiasi gender berbeda dengan perbedaan jenis kelamin karena…",
    "Gender dibentuk sosial-budaya dan dapat berubah|Gender ditentukan biologis sejak lahir|Gender berlaku di lingkup keluarga inti saja|Gender tidak berkaitan dengan pembagian kerja",
    "Jenis kelamin bersifat biologis; gender adalah konstruksi sosial tentang peran dan dapat berbeda antarbudaya serta berubah seiring waktu."],
]);

HOTS("mobilitas", [
  ["Ayah seorang petani penggarap; anaknya kini manajer bank. Sang anak awalnya teller lalu naik menjadi manajer. Analisis yang paling lengkap adalah…",
    "Vertikal naik, baik antargenerasi maupun intragenerasi|Horizontal antargenerasi karena sama-sama bekerja|Vertikal turun intragenerasi karena pindah ke kota|Geografis karena hanya berpindah tempat tinggal",
    "Dibanding ayahnya: naik antargenerasi. Dalam kariernya sendiri (teller → manajer): naik intragenerasi."],
  ["Guru SMA pindah menjadi guru SMA di kota lain dengan gaji dan status yang setara. Ini termasuk mobilitas…",
    "Horizontal dan geografis|Vertikal naik karena pindah kota|Vertikal turun karena mulai dari awal|Antargenerasi terhadap orang tuanya",
    "Status tidak berubah (horizontal), tetapi berpindah wilayah (geografis)."],
  ["Menurut Sorokin, saluran mobilitas yang paling berperan pada kasus atlet desa yang menjadi bintang nasional lalu terpilih menjadi anggota DPR adalah…",
    "Organisasi olahraga, lalu partai politik|Lembaga keagamaan, lalu lembaga ekonomi|Perkawinan, lalu lembaga pendidikan|Angkatan bersenjata, lalu organisasi profesi",
    "Prestasi olahraga membuka jalan naik, lalu partai politik menjadi saluran menuju kekuasaan."],
  ["Pengusaha bangkrut akibat pandemi lalu menjadi pengemudi ojek daring. Dampak sosial yang paling mungkin dialaminya adalah…",
    "Kecemasan dan konflik peran akibat menyesuaikan diri dengan status baru|Prestisenya naik di lingkungan pergaulan lama karena dianggap tetap gigih bekerja|Putusnya hubungan dengan keluarga besarnya|Status sosialnya naik karena kini bekerja di sektor ekonomi digital yang modern dan bergengsi",
    "Mobilitas turun sering memicu kegoncangan psikologis dan konflik peran karena harus menyesuaikan diri dengan status baru."],
  ["Kebijakan mana yang paling efektif membuka mobilitas vertikal naik bagi anak keluarga miskin?",
    "Beasiswa disertai pendampingan dan akses kerja|Bantuan tunai sekali setahun tanpa program lain|Larangan bagi anak miskin bekerja paruh waktu|Merelokasi keluarga miskin ke kawasan khusus",
    "Pendidikan adalah saluran mobilitas utama; pendampingan dan jejaring kerja membantu mengubah ijazah menjadi peluang nyata."],
]);

HOTS("konflik", [
  ["Konflik lahan antara warga dan perusahaan sawit tidak tuntas dengan perjanjian, lalu diputuskan pengadilan yang putusannya wajib dipatuhi. Bentuk penyelesaian akhirnya adalah…",
    "Ajudikasi melalui pengadilan|Mediasi oleh pihak ketiga netral|Konsiliasi melalui lembaga perwakilan|Arbitrase oleh tokoh adat",
    "Penyelesaian lewat pengadilan dengan putusan mengikat disebut ajudikasi. Mediasi dan konsiliasi tidak menghasilkan putusan yang memaksa."],
  ["Menurut Lewis Coser, konflik dapat bersifat fungsional. Contoh yang paling tepat adalah…",
    "Protes siswa yang mendorong aturan tidak adil direvisi|Tawuran pelajar yang menimbulkan korban luka berat|Perusakan fasilitas umum saat unjuk rasa|Konflik antarsuku yang memaksa warga mengungsi",
    "Konflik fungsional memperkuat sistem: mendorong perubahan dan perbaikan aturan tanpa kehancuran."],
  ["Johan Galtung membedakan kekerasan langsung, struktural, dan kultural. Kasus anak dari daerah terpencil tidak bisa sekolah karena tidak ada sekolah dan jalan termasuk kekerasan…",
    "Struktural, akibat timpangnya akses tanpa pelaku langsung|Langsung, karena anak-anak itu dirugikan secara nyata dan dapat dilihat dampaknya|Kultural, karena berakar pada pandangan adat masyarakat daerah terpencil tentang sekolah|Personal, karena dilakukan oleh aparat desa",
    "Kerugian yang timbul akibat struktur sosial yang timpang (tidak ada akses) tanpa pelaku langsung disebut kekerasan struktural."],
  ["Dua kampung yang lama bertikai kini rutin membuat festival bersama yang dirancang warga sendiri. Bentuk integrasi yang terjadi adalah…",
    "Integrasi normatif dan fungsional|Integrasi koersif oleh aparat keamanan|Segregasi karena warga tetap terpisah|Kompromi sementara selama festival",
    "Kegiatan bersama yang diprakarsai warga menunjukkan kesepakatan nilai (normatif) dan saling ketergantungan peran (fungsional), bukan paksaan."],
  ["Mengapa \"kompromi\" tidak selalu menjadi pilihan terbaik dalam menyelesaikan konflik?",
    "Akar masalah bisa belum tuntas walau kedua pihak mengalah|Kompromi memerlukan putusan pengadilan yang mengikat|Kompromi hanya sah bila dilakukan oleh pemerintah|Kompromi membuat salah satu pihak menang mutlak",
    "Kompromi menurunkan tuntutan masing-masing; jika akar penyebab tidak ditangani, konflik bisa muncul kembali."],
]);

HOTS("perubahan", [
  ["Kehadiran pasar daring membuat pedagang pasar tradisional sepi, lalu sebagian pedagang belajar berjualan lewat siaran langsung. Ini contoh…",
    "Perubahan cepat yang direncanakan sebagai adaptasi|Evolusi lambat yang tidak disadari para pedagang|Perubahan kecil tanpa pengaruh pada struktur|Revolusi politik yang mengganti sistem pemerintahan",
    "Perubahan terjadi relatif cepat; pedagang secara sadar beradaptasi (direncanakan). Tidak ada pergantian sistem politik."],
  ["Konsep cultural lag (Ogburn) paling tepat menjelaskan…",
    "Teknologi deepfake berkembang lebih cepat daripada aturannya|Warga desa adat menolak masuknya jaringan listrik karena dianggap mengganggu tradisi|Budaya asing diterima masyarakat tanpa menghapus unsur budaya lokal yang sudah ada|Warga kota kembali ke pola hidup tradisional",
    "Ketertinggalan budaya: unsur material (teknologi) berubah lebih cepat daripada unsur nonmaterial (norma, hukum)."],
  ["Faktor penghambat perubahan yang paling tepat pada masyarakat adat yang menolak sekolah formal karena khawatir anak meninggalkan tradisi adalah…",
    "Kekhawatiran akan goyahnya nilai dan integrasi tradisional|Kontak dengan kebudayaan lain yang terlalu intensif dan terbuka|Sistem pendidikan formal yang sudah maju dan mudah diakses semua warga|Sikap menghargai karya dan ingin maju",
    "Kekhawatiran kehilangan nilai tradisi dan integrasi kelompok menjadi penghambat; opsi lain justru pendorong perubahan."],
  ["Teori siklus (Spengler/Sorokin) dan teori linier berbeda dalam memandang perubahan. Pernyataan yang paling tepat adalah…",
    "Siklus: perubahan berulang; linier: menuju tahap lebih maju|Siklus: selalu maju; linier: perubahan berulang|Keduanya memandang perubahan bersumber dari konflik kelas|Keduanya menolak perubahan dalam jangka panjang",
    "Siklus: masyarakat lahir, tumbuh, runtuh, berulang. Linier/evolusi: perubahan menuju tahap yang lebih kompleks atau maju."],
  ["Dampak negatif perubahan sosial yang paling sulit diatasi hanya dengan teknologi adalah…",
    "Disorganisasi nilai dan melemahnya solidaritas|Lambatnya koneksi internet di pedesaan|Kurangnya komputer di sekolah negeri|Terbatasnya aplikasi layanan publik daerah",
    "Masalah nilai dan solidaritas memerlukan reorganisasi sosial (pendidikan nilai, partisipasi), bukan hanya perangkat teknologi."],
]);

HOTS("globalisasi", [
  ["Gerai makanan cepat saji internasional di Indonesia menjual menu nasi dan sambal. Fenomena ini disebut…",
    "Glokalisasi|Westernisasi|Homogenisasi|Deglobalisasi",
    "Produk global menyesuaikan diri dengan selera lokal: glokalisasi."],
  ["Mana yang merupakan dampak globalisasi pada dimensi ekonomi sekaligus berisiko bagi komunitas lokal?",
    "Produk impor murah menekan usaha perajin lokal|Program pertukaran pelajar antarnegara bertambah|Musik populer luar negeri menyebar ke daerah|Forum diskusi internasional diikuti anak muda",
    "Persaingan dengan produk impor adalah dimensi ekonomi dan dapat mematikan usaha lokal yang belum siap."],
  ["Desa wisata yang mempromosikan tenun lewat media sosial global dan tetap memakai pewarna alam warisan leluhur menunjukkan sikap…",
    "Selektif dan adaptif terhadap globalisasi|Menolak globalisasi demi menjaga budaya|Menerima budaya global tanpa penyaringan|Konsumtif terhadap produk luar negeri",
    "Menggunakan sarana global (media sosial) dan tetap menjaga nilai lokal adalah sikap selektif dan adaptif."],
  ["Arjun Appadurai menyebut \"mediascape\". Contoh yang paling tepat adalah…",
    "Tarian viral menyebar ke banyak negara lewat platform video|Perusahaan multinasional membuka pabrik baru di negara-negara berkembang|Pekerja migran berpindah ke negara lain|Aliran modal investor asing masuk ke bursa saham negara berkembang",
    "Mediascape: arus gambar dan informasi lewat media. Opsi lain: technoscape/financescape/ethnoscape."],
  ["Mengapa globalisasi tidak dapat disamakan dengan westernisasi?",
    "Arus budaya global bergerak dari banyak arah, bukan dari Barat saja|Globalisasi hanya mencakup bidang ekonomi|Westernisasi sudah terjadi berabad-abad sebelum internet dan media sosial ditemukan|Globalisasi menolak pengaruh budaya Barat",
    "Globalisasi adalah keterhubungan dunia yang multiarah, misalnya gelombang budaya Korea, Jepang, dan India; westernisasi hanya peniruan budaya Barat."],
]);

HOTS("masalahsos", [
  ["Program bantuan sembako rutin di sebuah desa membuat warga menunggu bantuan dan berhenti berusaha. Kritik pemberdayaan yang paling tepat adalah…",
    "Bantuan karitatif memicu ketergantungan; perlu penguatan kapasitas|Bantuan sembako perlu dihentikan dan diganti uang tunai agar warga bebas memilih kebutuhannya|Warga desa itu memang tidak dapat diberdayakan|Kemiskinan sebaiknya diatasi dengan menambah jumlah dan frekuensi bantuan sembako",
    "Pemberdayaan menekankan kemandirian (pelatihan, akses modal, partisipasi); bantuan murni karitatif berisiko menimbulkan ketergantungan."],
  ["Tahap pemberdayaan yang harus dilakukan PERTAMA sebelum merancang program bank sampah di sebuah RW adalah…",
    "Memetakan masalah dan potensi bersama warga|Mengevaluasi hasil setelah program berjalan|Menetapkan target laba bulanan pengurus|Mengumumkan program yang disusun kelurahan",
    "Pemberdayaan dimulai dari pemetaan masalah dan potensi secara partisipatif agar program sesuai kebutuhan warga."],
  ["Ketimpangan sosial yang berakar pada struktur (bukan individu) paling tepat ditunjukkan oleh…",
    "Siswa di daerah tanpa sinyal tertinggal saat sekolah daring|Siswa yang malas belajar sehingga nilainya terus turun dari semester ke semester|Karyawan boros sehingga gajinya selalu habis sebelum akhir bulan tiba|Pedagang lupa mencatat transaksi hariannya",
    "Ketimpangan struktural muncul dari distribusi akses dan sarana yang tidak merata, bukan dari pilihan pribadi."],
  ["Aksi sosial siswa menggalang dana untuk korban banjir akan lebih berdampak berkelanjutan jika…",
    "Dilanjutkan dengan program pengurangan risiko banjir|Dilakukan sebanyak mungkin tanpa koordinasi|Berupa unggahan media sosial agar cepat viral|Disalurkan ke satu keluarga agar hasil terlihat",
    "Dampak berkelanjutan muncul bila aksi tanggap darurat dilanjutkan dengan upaya mengatasi akar risiko."],
  ["Kesetaraan dalam pemberdayaan komunitas berarti…",
    "Kelompok rentan didukung agar ikut menentukan program|Setiap warga menerima bantuan dalam jumlah sama|Tokoh masyarakat yang menentukan program desa|Kelompok rentan cukup menjadi penerima manfaat",
    "Kesetaraan (equity) menuntut afirmasi bagi kelompok rentan supaya mereka bisa ikut menentukan, bukan sekadar menerima."],
]);

/* ======================= GEOGRAFI ======================= */
HOTS("geodasar", [
  ["Banjir di Jakarta sering dipengaruhi hujan di Bogor dan kondisi pasang laut. Konsep esensial geografi yang paling tepat untuk menganalisisnya adalah…",
    "Interaksi dan interdependensi antarwilayah|Jarak relatif antara dua kota|Morfologi dataran tinggi di selatan Jakarta yang curam|Diferensiasi areal antarbenua",
    "Banjir Jakarta merupakan hasil hubungan antarwilayah (hulu-hilir) dan faktor laut, sehingga dianalisis dengan konsep interaksi-interdependensi."],
  ["Peneliti membandingkan pola permukiman di lereng gunung dan di pesisir untuk menjelaskan mengapa keduanya berbeda. Pendekatan yang digunakan adalah…",
    "Keruangan|Kronologis|Biologis|Ekonomi makro",
    "Pendekatan keruangan menganalisis perbedaan pola dan sebaran fenomena di ruang, termasuk alasan perbedaannya."],
  ["Prinsip korologi dalam geografi menuntut peneliti untuk…",
    "Memadukan sebaran, keterkaitan, dan deskripsi fenomena dalam ruang|Mendeskripsikan lokasi absolut suatu fenomena berdasarkan koordinat lintang dan bujur|Mengkaji fenomena secara mendalam pada satu titik tanpa membandingkannya dengan wilayah lain|Menelusuri sejarah tempat secara kronologis",
    "Korologi memadukan prinsip persebaran, interelasi, dan deskripsi dalam ruang secara terpadu."],
  ["Kampung yang berjarak 20 km dari kota tetapi terhubung jalan tol terasa lebih \"dekat\" dibanding kampung berjarak 10 km dengan jalan rusak. Konsep yang menjelaskan hal ini adalah…",
    "Jarak relatif|Lokasi absolut|Morfologi|Nilai kegunaan",
    "Jarak relatif diukur dengan waktu, biaya, atau kemudahan tempuh, bukan sekadar kilometer."],
  ["Pendekatan ekologi paling tepat dipakai untuk menganalisis…",
    "Kaitan alih fungsi hutan dengan turunnya debit mata air|Perbandingan jumlah toko di sepanjang jalan protokol antara pusat kota dan pinggiran|Urutan pembangunan gedung di kota lama|Pembagian wilayah administrasi kecamatan berdasarkan jumlah penduduk dan luasnya",
    "Pendekatan ekologi melihat hubungan timbal balik manusia dan lingkungannya, misalnya deforestasi dan sumber air."],
]);

HOTS("peta", [
  ["Jarak dua kota pada peta 1 : 250.000 adalah 8 cm. Peta itu diperbesar dua kali secara fotokopi tanpa mengubah keterangan skala. Masalah dan jarak sebenarnya adalah…",
    "Skala angka jadi salah; jarak sebenarnya tetap 20 km|Skala tetap benar; jarak sebenarnya jadi 40 km|Skala tetap benar; jarak sebenarnya jadi 10 km|Skala angka jadi salah; jarak sebenarnya 80 km",
    "8 cm × 250.000 = 2.000.000 cm = 20 km. Pembesaran mengubah ukuran peta tetapi keterangan skala angka tidak ikut berubah, sehingga menyesatkan (skala garis lebih aman)."],
  ["Mengapa peta proyeksi Mercator membuat Greenland tampak sebesar Afrika?",
    "Proyeksi silinder memperbesar luas di lintang tinggi|Proyeksi azimutal memperkecil daerah khatulistiwa|Proyeksi kerucut menghapus daerah kutub|Mercator memakai skala berbeda per benua",
    "Mercator (silinder, konform) mempertahankan bentuk tetapi distorsi luasnya membesar ke arah kutub."],
  ["Pada citra satelit tampak objek berbentuk persegi panjang teratur, rona cerah, dan berjajar di tepi jalan. Interpretasi paling tepat adalah…",
    "Permukiman|Hutan lebat|Sungai|Danau",
    "Gabungan bentuk teratur, rona cerah, pola berjajar, dan asosiasi dengan jalan mengarah ke permukiman."],
  ["Pemda ingin menentukan lokasi TPS (tempat pembuangan sampah) yang jauh dari sungai, permukiman, dan lereng curam. Teknik SIG yang paling tepat adalah…",
    "Overlay beberapa layer dan buffer|Digitasi peta lama tanpa analisis|Menghitung penduduk per desa manual|Interpretasi satu citra tanpa data lain",
    "Kesesuaian lokasi dianalisis dengan tumpang susun (overlay) beberapa peta dan buffer (zona penyangga)."],
  ["Kelebihan citra radar dibanding citra optik untuk memantau banjir di Kalimantan pada musim hujan adalah…",
    "Gelombang mikronya menembus awan, siang maupun malam|Menampilkan warna alami seperti foto biasa dengan resolusi yang lebih tinggi|Lebih murah karena perekamannya tidak memerlukan satelit sama sekali|Tidak memerlukan interpretasi analis",
    "Radar adalah sistem aktif dengan gelombang mikro yang mampu menembus awan, cocok untuk daerah tropis yang sering berawan."],
]);

HOTS("jagatraya", [
  ["Jika sumbu rotasi Bumi tegak lurus bidang orbit (tidak miring 23,5°), dampak yang paling mungkin adalah…",
    "Tidak ada pergantian musim seperti sekarang|Bumi berhenti berotasi dan siang-malam hilang|Gerhana matahari terjadi setiap hari|Revolusi Bumi menjadi dua kali lebih cepat",
    "Pergantian musim dan variasi panjang siang terjadi karena kemiringan sumbu Bumi saat berevolusi."],
  ["Pengamatan bahwa cahaya galaksi jauh bergeser ke merah (redshift) mendukung teori…",
    "Big Bang, karena galaksi saling menjauh|Keadaan tetap, karena galaksi diam|Nebula, karena Matahari melepaskan gas|Planetesimal, karena bintang bertabrakan",
    "Pergeseran merah (Hubble) menunjukkan galaksi saling menjauh; alam semesta mengembang dan mendukung Big Bang."],
  ["Mengapa Venus lebih panas daripada Merkurius walaupun lebih jauh dari Matahari?",
    "Atmosfer tebal CO₂ memerangkap panas|Inti Venus lebih panas karena lebih besar|Venus berotasi jauh lebih cepat|Permukaan Merkurius berwarna putih",
    "Atmosfer Venus yang sangat tebal dan kaya CO₂ menimbulkan efek rumah kaca ekstrem; Merkurius hampir tanpa atmosfer."],
  ["Pada 21 Juni, belahan Bumi utara mengalami…",
    "Musim panas dengan siang terpanjang|Musim dingin dengan malam terpanjang|Siang dan malam sama panjang|Musim gugur, matahari di khatulistiwa",
    "Pada 21 Juni matahari tepat di atas Garis Balik Utara: belahan utara musim panas dengan siang terpanjang."],
  ["Kota A di 105° BT dan kota B di 135° BT. Saat di A pukul 08.00 waktu matahari, pukul berapa waktu matahari di B?",
    "10.00|06.00|09.00|11.00",
    "Selisih 30° × 4 menit = 120 menit = 2 jam; B di timur sehingga lebih awal mengalami siang: 08.00 + 2 jam = 10.00."],
]);

HOTS("litosfer", [
  ["Di sebuah daerah ditemukan rangkaian gunung api, palung laut dalam di lepas pantai, dan gempa dengan hiposentrum makin dalam ke arah daratan. Kondisi tektonik yang paling tepat adalah…",
    "Subduksi lempeng samudra ke bawah lempeng benua|Divergensi dua lempeng di punggungan tengah samudra|Sesar transform yang bergeser mendatar|Bagian tengah lempeng benua yang stabil",
    "Palung, busur gunung api, dan zona Wadati–Benioff (gempa makin dalam ke darat) adalah ciri subduksi."],
  ["Batuan yang terbentuk dari batu gamping yang terkena tekanan dan panas tinggi sehingga mengkristal ulang adalah…",
    "Marmer|Granit|Batu pasir|Basalt",
    "Metamorfosis batu gamping menghasilkan marmer (batuan metamorf)."],
  ["Di lereng terjal dengan tanah tebal di atas batuan kedap air, hujan deras berhari-hari paling berisiko memicu…",
    "Longsor di atas bidang gelincir yang licin|Erupsi freatik karena air hujan meresap jauh hingga ke dapur magma|Abrasi karena hempasan gelombang laut|Deflasi karena angin mengangkut pasir",
    "Air meresap hingga lapisan kedap, membentuk bidang licin; tanah jenuh air dan berat sehingga longsor."],
  ["Pegunungan Himalaya terus bertambah tinggi karena…",
    "Tumbukan lempeng India dan Eurasia|Penumpukan sedimen sungai-sungai besar|Erupsi gunung api aktif setiap tahun|Pengikisan gletser yang terus-menerus",
    "Himalaya terbentuk dari konvergensi benua–benua; kedua lempeng tidak menyusup sehingga kerak terlipat dan terangkat."],
  ["Mengapa tanah di sekitar gunung api di Jawa umumnya subur?",
    "Material vulkanik melapuk menjadi tanah kaya mineral|Tanahnya terbentuk dari endapan laut dangkal yang kaya garam mineral|Curah hujannya rendah sehingga unsur hara tidak banyak tercuci ke lapisan bawah|Batu kapur larut menjadi humus tebal",
    "Abu dan batuan vulkanik yang melapuk menghasilkan tanah andosol/regosol yang kaya mineral."],
]);

HOTS("atmosfer", [
  ["Kota di dataran tinggi 1.500 m memiliki suhu 15°C. Dengan gradien 0,6°C/100 m, perkiraan suhu di pantai (0 m) pada saat yang sama adalah…",
    "24°C|21°C|30°C|9°C",
    "Selisih tinggi 1.500 m × 0,6°C/100 m = 9°C; makin rendah makin panas: 15 + 9 = 24°C."],
  ["Angin fohn (misalnya angin Gending di Probolinggo) bersifat kering dan panas karena…",
    "Uap air sudah jatuh sebagai hujan di lereng hulu, lalu udara memanas saat turun|Udara bertiup dari laut membawa uap air dan garam|Udara yang turun berasal dari tekanan rendah sehingga menjadi panas|Udara dingin dari pegunungan bergerak turun ke lembah tanpa mengalami perubahan suhu",
    "Hujan orografis terjadi di lereng hulu; udara yang turun di lereng bawah angin mengalami pemanasan adiabatik sehingga kering dan panas."],
  ["Pada bulan Desember–Februari sebagian besar wilayah Indonesia musim hujan karena…",
    "Muson barat dari Asia membawa uap air dari samudra|Muson timur bertiup dari Australia melewati banyak perairan sebelum tiba|Angin pasat bertiup dari Kutub Selatan|Tekanan udara di daratan Asia lebih rendah daripada di daratan Australia",
    "Desember: Asia bertekanan tinggi (musim dingin), angin bertiup ke Australia melewati samudra dan membawa uap air."],
  ["Penebangan hutan besar-besaran di suatu pulau dapat menaikkan suhu lokal karena…",
    "Penguapan vegetasi dan serapan CO₂ berkurang|Albedo naik sehingga lebih banyak panas diserap|Awan rendah bertambah dan menahan sinar|Kelembapan udara siang hari meningkat",
    "Vegetasi mendinginkan lewat penguapan dan menyerap CO₂; deforestasi mengurangi keduanya. Albedo yang naik justru memantulkan lebih banyak panas."],
  ["Klasifikasi iklim Schmidt–Ferguson menggunakan perbandingan jumlah rata-rata bulan kering dan bulan basah. Daerah dengan nilai Q = 12% tergolong…",
    "Tipe A (sangat basah)|Tipe D (sedang)|Tipe F (kering)|Tipe H (luar biasa kering)",
    "Q < 14,3% termasuk tipe A, iklim sangat basah."],
]);

HOTS("hidrosfer", [
  ["Sumur warga di pesisir utara Jakarta mulai asin. Penyebab yang paling mungkin dan solusinya adalah…",
    "Intrusi air laut; batasi penyedotan air tanah|Banjir rob; tinggikan bibir sumur|Rembesan limbah rumah tangga; tambahkan kaporit dan saring airnya|Hujan asam dari polusi kota; tutup permukaan sumur dengan atap",
    "Pengambilan air tanah berlebih menurunkan muka air tanah sehingga air laut merembes ke akuifer (intrusi)."],
  ["Danau yang terbentuk dari kawah gunung api yang terisi air hujan, seperti Kelimutu, termasuk danau…",
    "Vulkanik|Tektonik|Karst|Bendungan alam",
    "Danau di kawah gunung api disebut danau vulkanik; Toba adalah vulkano-tektonik dan Singkarak tektonik."],
  ["Pola aliran sungai yang menyebar dari puncak ke segala arah, seperti di Gunung Merapi, disebut…",
    "Radial sentrifugal|Dendritik (bercabang)|Trellis (teralis)|Rektangular",
    "Pola radial sentrifugal terbentuk di kerucut gunung api; dendritik terbentuk di batuan homogen."],
  ["Pada saat Bulan dan Matahari membentuk sudut 90° terhadap Bumi, terjadi…",
    "Pasang perbani (pasang naik terendah)|Pasang purnama, karena gaya tarik keduanya saling menguatkan|Gelombang tsunami di pantai|Arus termohalin di laut dalam",
    "Gaya tarik Bulan dan Matahari saling melemahkan pada kuartal pertama/ketiga sehingga terjadi pasang perbani (pasang rendah)."],
  ["Kebijakan konservasi air yang paling efektif di kawasan kota dengan banyak beton adalah…",
    "Membuat sumur resapan dan lubang biopori|Melebarkan saluran agar air cepat ke laut|Menambah sumur bor dalam di tiap rumah|Menutup tanah kosong dengan paving kedap",
    "Masalah kota adalah air hujan langsung menjadi limpasan; resapan mengembalikan air ke akuifer."],
]);

HOTS("biosfer", [
  ["Fauna Sulawesi seperti anoa dan babirusa tidak mirip fauna Asia maupun Australia karena…",
    "Sulawesi terisolasi di zona peralihan Wallacea|Sulawesi dulu menyatu dengan Paparan Sunda lalu terpisah karena naiknya laut|Sulawesi dulu menyatu dengan Paparan Sahul sehingga faunanya bercorak Australis|Faunanya dibawa pedagang dari Eropa",
    "Wilayah Wallacea (antara garis Wallace dan Weber) tidak pernah menyatu dengan kedua paparan, sehingga muncul banyak spesies endemik."],
  ["Kelompok hewan yang menunjukkan bahwa Kalimantan pernah menyatu dengan Asia adalah…",
    "Orangutan, gajah, harimau|Kanguru pohon, kasuari, kuskus|Anoa, babirusa, maleo|Komodo, tarsius, cendrawasih",
    "Fauna oriental (Asiatis) seperti orangutan, gajah, dan harimau terdapat di Paparan Sunda."],
  ["Tanah laterit di daerah tropis basah umumnya kurang subur untuk pertanian intensif karena…",
    "Hara tercuci hujan, tersisa oksida besi-aluminium|Bahan organiknya menumpuk berlebihan sehingga tanah menjadi sangat asam|Butirannya kasar seperti pasir pantai|Lahannya tergenang air sepanjang tahun sehingga akar tanaman membusuk",
    "Pencucian intensif (leaching) di iklim tropis basah menyisakan oksida Fe/Al; tanah berwarna merah dan miskin hara."],
  ["Faktor yang paling menentukan perbedaan vegetasi di lereng bawah dan puncak Gunung Rinjani adalah…",
    "Suhu yang turun seiring ketinggian|Jenis tanah yang sama di semua lereng|Aktivitas manusia yang merata|Garis lintang kaki dan puncak gunung",
    "Ketinggian mengubah suhu dan kelembapan, sehingga membentuk zonasi vegetasi."],
  ["Mengapa pembuatan terasering efektif mengurangi erosi di lahan miring?",
    "Aliran permukaan melambat dan air sempat meresap|Air hujan dialirkan lebih cepat dari lereng menuju saluran di bawah|Air lebih cepat mengalir ke sungai|Tanaman penutup tanah tidak diperlukan",
    "Teras memotong panjang lereng; aliran permukaan melambat, sehingga daya kikis turun dan infiltrasi meningkat."],
]);

HOTS("kependudukan", [
  ["Sebuah kabupaten memiliki 40.000 penduduk usia 0–14 tahun, 100.000 usia 15–64 tahun, dan 10.000 usia 65+. Rasio ketergantungan dan maknanya adalah…",
    "50: tiap 100 penduduk produktif menanggung 50 orang|40: tiap 100 penduduk produktif menanggung 40 penduduk usia anak|150: total penduduk kabupaten 150 ribu jiwa|10: artinya tiap satu penduduk lansia ditanggung oleh 10 penduduk produktif",
    "(40.000 + 10.000) / 100.000 × 100 = 50."],
  ["Piramida penduduk berbentuk sarang tawon (alas dan puncak hampir sama) menunjukkan…",
    "Kelahiran dan kematian rendah; pertumbuhan hampir nol|Kelahiran dan kematian sama-sama tinggi sehingga pertumbuhan lambat|Penduduk usia muda mendominasi sehingga jumlah penduduk tumbuh cepat|Penduduk tua bermigrasi besar-besaran",
    "Bentuk stasioner/konstriktif seperti di negara maju (Jepang, Jerman) menandakan fertilitas rendah dan harapan hidup tinggi."],
  ["Bonus demografi hanya menjadi \"jendela peluang\" jika…",
    "Penduduk usia produktif terserap kerja dan berkualitas|Jumlah anak-anak terus bertambah|Penduduk usia produktif lebih banyak daripada anak dan lansia|Angka harapan hidup menurun cepat",
    "Banyaknya penduduk usia kerja menjadi bonus bila produktif (pendidikan, kesehatan, pekerjaan); bila menganggur menjadi beban."],
  ["Pertumbuhan penduduk sebuah kota tinggi walaupun angka kelahirannya rendah. Penjelasan yang paling tepat adalah…",
    "Migrasi masuk jauh melebihi migrasi keluar|Angka kematian di kota itu menurun karena layanan kesehatan membaik|Banyak warga kota ikut transmigrasi|Harapan hidup warga kota terus menurun",
    "Pertumbuhan total = (lahir − mati) + (migrasi masuk − migrasi keluar). Kota dengan banyak pendatang tetap tumbuh."],
  ["Teori push-pull Everett Lee paling tepat menjelaskan perpindahan pemuda desa ke kota karena…",
    "Lahan desa sempit, sedangkan kota menawarkan kerja|Ada program transmigrasi resmi|Bencana memaksa warga mengungsi|Pemekaran wilayah membuat desa itu berubah status menjadi kelurahan",
    "Faktor pendorong (lahan sempit, upah rendah) dan penarik (kerja, fasilitas) menjelaskan migrasi sukarela desa–kota."],
]);

HOTS("bencana", [
  ["Gempa M7 di laut terjadi pukul 10.00 dan air laut tiba-tiba surut jauh. Tindakan yang paling tepat bagi warga pesisir adalah…",
    "Segera menuju tempat tinggi tanpa menunggu peringatan resmi|Mendekat ke pantai untuk memastikan seberapa jauh air laut sudah surut|Menunggu pengumuman resmi di televisi|Berlindung di bawah meja yang kokoh lalu keluar setelah gempa susulan berhenti",
    "Surutnya air laut setelah gempa kuat adalah tanda alami tsunami; evakuasi mandiri harus segera dilakukan."],
  ["Pembangunan tanggul laut dan rumah tahan gempa termasuk mitigasi…",
    "Struktural|Nonstruktural|Tanggap darurat|Rehabilitasi",
    "Mitigasi struktural berupa bangunan fisik; nonstruktural berupa kebijakan, edukasi, dan tata ruang."],
  ["Risiko bencana dirumuskan Risiko = (Ancaman × Kerentanan) / Kapasitas. Desa A dan B sama-sama di zona gempa, tetapi desa A rutin latihan evakuasi. Maka…",
    "Risiko desa A lebih rendah karena kapasitasnya lebih besar|Risiko keduanya sama karena berada di zona ancaman gempa yang sama besarnya|Risiko kedua desa sama, sebab latihan evakuasi tidak mengubah besarnya ancaman gempa|Risiko keduanya tidak dapat dibandingkan",
    "Kapasitas sebagai pembagi: makin tinggi kapasitas, makin rendah risiko meskipun ancamannya sama."],
  ["Smong di Simeulue pada 2004 menyelamatkan banyak warga karena…",
    "Syair lokal mewariskan tanda dan respons tsunami|Sirene peringatan dini sudah terpasang dan berbunyi di semua pantai pulau|Pulau Simeulue terlindung oleh terumbu karang sehingga tidak diterjang gelombang tsunami|Warga dievakuasi seminggu sebelum gempa",
    "Smong adalah tradisi lisan yang mengajarkan lari ke bukit bila laut surut setelah gempa."],
  ["Mengapa pembangunan permukiman di bantaran sungai meningkatkan risiko bencana walaupun curah hujan tidak berubah?",
    "Kerentanan dan keterpaparan bertambah|Ancaman banjir hilang karena sungai menyempit|Kapasitas warga naik karena dekat sungai|Banjir ditentukan oleh curah hujan saja",
    "Ancaman tetap, tetapi keterpaparan dan kerentanan bertambah; penyempitan sungai juga dapat memperbesar ancaman."],
]);

HOTS("sumberdaya", [
  ["Indonesia melarang ekspor bijih nikel mentah dan mendorong pembangunan smelter. Tujuan utama kebijakan ini adalah…",
    "Meningkatkan nilai tambah dan lapangan kerja di dalam negeri|Mengurangi produksi tambang nikel nasional demi menjaga cadangan untuk masa depan|Menurunkan harga nikel di pasar dunia|Menjaga harga nikel dunia tetap tinggi dengan membatasi pasokan dari Indonesia",
    "Hilirisasi mengolah bahan mentah menjadi produk bernilai lebih tinggi (feronikel, bahan baterai) dan menciptakan industri turunan."],
  ["Batubara jenis antrasit bernilai kalor paling tinggi karena…",
    "Pembatubaraannya paling lanjut, kadar karbonnya tinggi|Usia pembentukannya paling muda sehingga kandungan zat terbangnya masih tinggi|Terbentuk dari tumbuhan laut yang kaya garam|Ditambang dari lapisan paling dekat permukaan sehingga lebih kering dan mudah terbakar",
    "Urutan pembatubaraan: gambut → lignit → subbituminus → bituminus → antrasit; kadar karbon naik dan kadar air turun."],
  ["Mana yang paling tepat sebagai prinsip pembangunan berkelanjutan dalam pengelolaan tambang?",
    "Reklamasi lahan dan manfaat bagi generasi mendatang|Menambang secepatnya saat harga komoditas tinggi|Menyerahkan pemulihan lahan bekas tambang kepada warga sekitar dengan ganti rugi|Menambang di hutan lindung agar biaya rendah",
    "Berkelanjutan berarti memenuhi kebutuhan kini tanpa mengorbankan generasi mendatang: reklamasi, efisiensi, dan pemerataan manfaat."],
  ["Mengapa energi panas bumi berpotensi besar di Indonesia?",
    "Indonesia berada di jalur gunung api|Indonesia punya gurun pasir yang luas|Indonesia beriklim subtropis yang dingin|Indonesia kaya cadangan batubara",
    "Busur vulkanik di zona subduksi menyimpan reservoir panas bumi."],
  ["Hutan termasuk SDA yang dapat diperbarui, tetapi bisa menjadi tidak terbarukan apabila…",
    "Laju penebangan melampaui kemampuan regenerasi hutan|Hutan ditanami kembali dengan pohon cepat tumbuh dari jenis yang sama|Pemanfaatannya dibatasi dengan sistem tebang pilih dan tebang tanam|Masyarakat adat ikut menjaga hutan",
    "Sumber daya terbarukan bisa habis jika eksploitasi lebih cepat daripada pemulihannya."],
]);

HOTS("maritim", [
  ["Kapal ikan asing tertangkap mencuri ikan pada jarak 150 mil dari garis pangkal Indonesia. Dasar hukum Indonesia untuk menindaknya adalah…",
    "Hak berdaulat atas sumber daya di ZEE|Kedaulatan penuh atas laut teritorial|Hak lintas damai di perairan kepulauan|Hak atas landas kontinen di dasar laut",
    "150 mil berada di ZEE (200 mil): Indonesia punya hak berdaulat atas sumber daya hayati, meski bukan kedaulatan penuh."],
  ["Deklarasi Djuanda 1957 mengubah cara pandang laut Indonesia dari pemisah menjadi…",
    "Pemersatu wilayah negara kepulauan|Perairan internasional yang bebas dilayari|Kawasan khusus untuk pertahanan|Batas alam antarpulau besar",
    "Laut di antara pulau menjadi bagian wilayah RI; laut mempersatukan, diakui UNCLOS 1982."],
  ["Kapal tanker asing melintas di ALKI I. Hak dan kewajibannya adalah…",
    "Melintas langsung dan terus-menerus tanpa membahayakan keamanan|Wajib meminta izin tertulis terlebih dahulu setiap kali hendak melintas|Boleh berhenti dan berlabuh di mana saja di sepanjang alur laut kepulauan|Dilarang melintas karena khusus kapal RI",
    "Hak lintas alur laut kepulauan: lintas secara langsung, terus-menerus, dan tidak terhalang, tanpa kegiatan yang membahayakan."],
  ["Posisi Indonesia di antara Samudra Hindia dan Pasifik paling menguntungkan karena…",
    "Dilalui jalur perdagangan dunia|Memiliki empat musim sepanjang tahun|Terbebas dari ancaman bencana laut|Jauh dari pusat ekonomi dunia",
    "Letak silang menjadikan Indonesia jalur strategis perdagangan, misalnya Selat Malaka."],
  ["Tantangan terbesar poros maritim dari sisi ekonomi adalah…",
    "Logistik antarpulau mahal dan pelabuhan belum merata|Jumlah pulau terlalu banyak sehingga laut tidak dapat dijaga dan dimanfaatkan|Laut Indonesia minim potensi perikanan|Perairan Indonesia terlalu dangkal sehingga jarang dilalui kapal-kapal besar asing",
    "Konektivitas laut (tol laut, pelabuhan) masih timpang sehingga harga barang di timur tinggi."],
]);

HOTS("desakota", [
  ["Menurut teori Ullman, interaksi dua wilayah dipengaruhi komplementaritas, kesempatan berintervensi, dan kemudahan transfer. Kasus mana yang paling menunjukkan kesempatan berintervensi?",
    "Desa A beralih ke pasar kota C yang lebih dekat daripada kota B|Desa A membeli beras dari desa B karena desa A sendiri tidak memiliki lahan sawah|Jalan tol baru mempercepat distribusi barang|Kota menyediakan lapangan pekerjaan yang tidak tersedia di desa A maupun desa B",
    "Intervening opportunity: muncul wilayah lain yang dapat memenuhi kebutuhan sehingga interaksi awal melemah. Opsi lain: komplementaritas dan kemudahan transfer."],
  ["Kota P (100.000 jiwa) dan Q (400.000 jiwa) berjarak 30 km. Menurut model gravitasi, jika jarak dipersingkat menjadi 15 km, kekuatan interaksi menjadi…",
    "Empat kali semula|Dua kali semula|Setengah semula|Tetap",
    "I = k(P1 × P2)/d²; jarak setengahnya membuat d² menjadi seperempat, sehingga interaksi 4×."],
  ["Teori konsentris Burgess paling cocok diterapkan pada kota yang…",
    "Datar dengan satu pusat bisnis dominan|Berada di lereng gunung dengan banyak pusat kegiatan|Memanjang mengikuti garis pantai|Tumbuh dari beberapa inti sekaligus",
    "Model zona konsentris mengasumsikan topografi seragam dan satu CBD."],
  ["Dampak negatif interaksi desa–kota bagi desa yang paling tepat adalah…",
    "Berkurangnya tenaga muda di sektor pertanian|Masuknya teknologi pertanian modern yang mengubah cara bertani|Bertambahnya kiriman uang dari para perantau yang bekerja di kota besar|Terbukanya akses pasar hasil panen",
    "Urbanisasi menyedot tenaga kerja muda dari desa; opsi lain adalah dampak positif."],
  ["Wilayah rural-urban fringe ditandai oleh…",
    "Lahan campuran desa-kota dan cepatnya alih fungsi sawah|Kawasan pusat bisnis bergedung tinggi dengan harga lahan termahal|Desa terpencil tanpa akses jalan|Hutan lindung yang dilarang dihuni",
    "Daerah pinggiran kota (desakota) bercirikan percampuran lahan dan perubahan fungsi lahan yang cepat."],
]);

HOTS("tataruang", [
  ["Pembangunan kawasan industri di sebuah kabupaten membuat desa sekitarnya tumbuh, tetapi desa yang jauh justru ditinggalkan penduduknya. Menurut Myrdal, gejala di desa jauh disebut…",
    "Backwash effect|Spread effect|Trickle down effect|Ekonomi aglomerasi",
    "Backwash effect: pusat pertumbuhan menyedot tenaga, modal, dan sumber daya dari wilayah sekitarnya yang tertinggal."],
  ["Menurut teori tempat sentral Christaller, prinsip K=3 (pemasaran) berarti satu pusat melayani…",
    "Wilayahnya sendiri ditambah 1/3 dari enam wilayah tetangga|Tiga kota di sekitarnya yang terhubung oleh tiga ruas jalan utama secara langsung|Tiga pusat bisnis dalam satu kota|Tiga zona konsentris yang mengelilingi pusat pasar secara berlapis-lapis",
    "K=3: satu pasar pusat + 6 × 1/3 = 3 satuan wilayah pelayanan, untuk efisiensi pemasaran."],
  ["Indikator yang paling menunjukkan sebuah wilayah sudah maju menurut ukuran pembangunan manusia adalah…",
    "Harapan hidup, lama sekolah, dan daya beli|Banyaknya gedung pencakar langit dan pusat perbelanjaan|Luas wilayah yang besar|Jumlah penduduk yang terbanyak",
    "IPM mengukur kesehatan, pendidikan, dan standar hidup, bukan bangunan atau luas wilayah."],
  ["Mengapa RTRW perlu menetapkan kawasan lindung di hulu DAS?",
    "Menjaga resapan air dan mengurangi banjir di hilir|Menyediakan lahan bagi perumahan dan wisata baru di hulu yang sejuk|Meningkatkan penerimaan pajak daerah|Mempercepat konversi hutan ke kebun",
    "Kawasan lindung hulu menjaga tata air bagi seluruh DAS."],
  ["Teori kutub pertumbuhan (Perroux) menekankan bahwa pertumbuhan…",
    "Muncul di titik yang memiliki industri pendorong|Terjadi merata di semua wilayah serentak|Ditentukan oleh luas lahan pertanian|Menyebar merata dari kota besar ke desa-desa sekitarnya secara alami",
    "Growth pole: industri unggulan menciptakan keterkaitan dan menarik kegiatan lain di sekitarnya."],
]);

HOTS("ketahanan", [
  ["Produksi beras nasional tinggi, tetapi harga beras di Papua dua kali lipat harga di Jawa. Aspek ketahanan pangan yang paling bermasalah adalah…",
    "Keterjangkauan dan distribusi|Ketersediaan produksi nasional|Pemanfaatan gizi oleh tubuh|Stabilitas iklim sentra padi",
    "Pangan tersedia secara nasional, tetapi akses fisik dan ekonomi di daerah tertentu lemah."],
  ["Diversifikasi pangan berbasis sagu, jagung, dan umbi penting bagi ketahanan pangan karena…",
    "Mengurangi ketergantungan pada satu komoditas pokok|Mewajibkan setiap daerah menanam padi agar swasembada beras tercapai merata|Menurunkan konsumsi beras secara bertahap agar harga beras turun|Menghapus kebutuhan impor gandum",
    "Diversifikasi menyebar risiko dan sesuai dengan kearifan pangan daerah."],
  ["Industri tekstil sebaiknya didirikan dekat pasar/tenaga kerja, sedangkan industri semen dekat bahan baku. Alasan lokasi semen dekat bahan baku adalah…",
    "Bahan bakunya berat dan bobotnya menyusut saat diolah|Produk semen cepat rusak sehingga harus segera dijual|Industri semen menyerap banyak tenaga ahli yang tinggal di dekat tambang kapur|Sebagian besar konsumen semen berada di sekitar lokasi pabrik dan tambang",
    "Weber: industri yang bahan bakunya berat dan berkurang bobotnya (weight losing) lebih efisien dekat bahan baku."],
  ["Bauran energi Indonesia masih didominasi fosil. Langkah ketahanan energi yang paling strategis adalah…",
    "Diversifikasi ke energi terbarukan disertai efisiensi|Menambah produksi minyak dan batubara agar pasokan energi dalam negeri tetap aman|Menutup pembangkit fosil seketika dan menggantinya dengan impor listrik dari negara tetangga|Mengimpor seluruh kebutuhan energi",
    "Ketahanan energi menuntut ketersediaan, akses, keterjangkauan, dan keberlanjutan; diversifikasi dan efisiensi menjawab keempatnya."],
  ["Program food estate di lahan gambut dikritik karena…",
    "Gambut rapuh dan kurang sesuai untuk sawah|Gambut terlalu subur sehingga panen berlebih|Gambut berada di dataran tinggi yang dingin|Gambut tidak dapat dilalui alat transportasi",
    "Gambut rapuh, asam, dan mudah terbakar bila dikeringkan; kesesuaian lahan dan dampak lingkungan menjadi persoalan utama."],
]);
