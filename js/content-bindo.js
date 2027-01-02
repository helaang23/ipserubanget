/* =========================================================
   IPSeru! — Mata pelajaran BAHASA INDONESIA (23 bab)
   Kelas 10–12 (teks & sastra) + persiapan TKA/UTBK
   (ejaan, kalimat efektif, literasi membaca, makna kata).
   Format ringkas CONTENT.add (lihat content.js).
   ========================================================= */
(function () {
  CONTENT.subjects.push({ id: "bindo", name: "B. Indonesia", icon: "📝", color: "#e11d48", desc: "Bahasa Indonesia SMA: jenis-jenis teks, sastra, kebahasaan, serta persiapan TKA dan UTBK (literasi membaca, ejaan, kalimat efektif, makna kata)." });
  const A = (d) => CONTENT.add(Object.assign({ sub: "bindo" }, d));

  /* ── KELAS 10 ─────────────────────────────────────── */
  A({
    id: "bilho", title: "Teks Laporan Hasil Observasi", icon: "🔬",
    tag: "Melaporkan objek secara umum, objektif, dan sistematis berdasarkan pengamatan.",
    c: [
      ["Pengertian", "Teks laporan hasil observasi (LHO) menyajikan informasi tentang suatu objek, peristiwa, atau fenomena secara umum berdasarkan pengamatan yang sistematis. Objeknya dilaporkan sebagai kelas atau jenis, misalnya 'kucing' sebagai hewan mamalia, bukan 'kucingku si Belang'.", "LHO bersifat universal: menjelaskan objek secara umum, sedangkan teks deskripsi menggambarkan objek yang spesifik."],
      ["Struktur", "(1) Pernyataan umum atau klasifikasi: definisi dan penggolongan objek. (2) Deskripsi bagian: rincian ciri, bagian, atau jenis objek. (3) Deskripsi manfaat: kegunaan objek. (4) Simpulan (opsional): ringkasan isi laporan.", "Pernyataan umum biasanya memakai kata 'adalah' atau 'merupakan' untuk mendefinisikan objek."],
      ["Kaidah Kebahasaan", "Memakai nomina dan istilah teknis; kata kerja relasional (adalah, merupakan, termasuk, terdiri atas); kata kerja material (menghasilkan, berkembang biak, tumbuh); konjungsi penambahan (dan, serta, selain itu); kalimat definisi dan klasifikasi; adjektiva untuk menggambarkan ciri.", "Kata 'terdiri atas' lebih baku daripada 'terdiri dari'."],
      ["Ciri-Ciri", "Faktual (berdasarkan fakta), objektif (tanpa pendapat pribadi), sistematis (urut sesuai struktur), lengkap, dan ilmiah. Bahasa yang dipakai baku dan lugas. Data bisa dilengkapi tabel, gambar, atau grafik.", "Kalimat 'Menurut saya, burung ini sangat lucu' tidak cocok dalam LHO karena subjektif."],
      ["Langkah Menyusun", "Tentukan objek, lakukan pengamatan dan catat data, kelompokkan data, susun kerangka sesuai struktur, kembangkan kerangka menjadi paragraf, lalu sunting bahasa dan ejaannya.", "Observasi bisa dilengkapi wawancara atau studi pustaka agar data lebih akurat."]
    ],
    q: [
      ["Teks laporan hasil observasi bertujuan untuk…", "Menghibur pembaca dengan kisah lucu|Memberikan informasi objektif tentang objek secara umum|Membujuk pembaca membeli produk|Menceritakan pengalaman pribadi", 1, 1, "LHO informatif dan objektif."],
      ["Bagian LHO yang berisi definisi dan penggolongan objek disebut…", "Deskripsi bagian|Deskripsi manfaat|Pernyataan umum|Simpulan", 2, 1, "Pernyataan umum = klasifikasi/definisi."],
      ["Kata kerja relasional terdapat pada kalimat…", "Paus berenang di laut lepas.|Paus merupakan mamalia laut terbesar.|Paus menyemburkan air ke udara.|Paus memakan plankton.", 1, 2, "'Merupakan' menghubungkan subjek dengan pelengkap (relasional)."],
      ["Perbedaan utama LHO dan teks deskripsi adalah…", "LHO menggambarkan objek secara umum, deskripsi menggambarkan objek spesifik|LHO memakai majas, deskripsi tidak|LHO tidak memakai data|Deskripsi selalu ilmiah", 0, 2, "Universal vs spesifik."],
      ["Kalimat yang TIDAK sesuai untuk teks LHO adalah…", "Kelapa termasuk tumbuhan monokotil.|Akar kelapa berupa akar serabut.|Menurut saya, pohon kelapa sangat indah dan menawan.|Batang kelapa dapat mencapai tinggi 30 meter.", 2, 2, "Opini pribadi bertentangan dengan sifat objektif."],
      ["Kata 'fotosintesis', 'klorofil', dan 'stomata' dalam LHO tentang tumbuhan merupakan contoh…", "Kata konotatif|Istilah teknis|Kata seru|Kata sapaan", 1, 1, "LHO banyak memakai istilah teknis."],
      ["Bentuk baku yang tepat adalah…", "Terdiri dari tiga bagian|Terdiri atas tiga bagian|Terdiri daripada tiga bagian|Terdiri pada tiga bagian", 1, 2, "Pasangan baku: terdiri atas, terbuat dari."],
      ["Bagian deskripsi manfaat menjelaskan…", "Asal-usul nama objek|Kegunaan objek bagi manusia atau lingkungan|Pendapat penulis tentang objek|Langkah observasi", 1, 1, "Manfaat = kegunaan."],
      ["Simpulan dalam LHO bersifat…", "Wajib dan paling panjang|Opsional dan berisi ringkasan|Berisi pertanyaan untuk pembaca|Berisi data mentah", 1, 2, "Simpulan boleh ada boleh tidak."],
      ["Konjungsi yang sering digunakan untuk menambahkan informasi dalam LHO adalah…", "Tetapi, namun|Selain itu, serta|Karena, sebab|Jika, apabila", 1, 2, "Konjungsi penambahan (aditif)."]
    ],
    p: [["Teks LHO", "Teks deskripsi", "LHO menggambarkan kelas objek secara umum dan ilmiah; deskripsi menggambarkan objek tertentu secara rinci dan bisa subjektif."], ["Kata kerja relasional", "Kata kerja material", "Relasional menghubungkan subjek dan pelengkap (adalah, merupakan); material menunjukkan perbuatan fisik (berenang, menghasilkan)."], ["Definisi", "Klasifikasi", "Definisi menjelaskan apa itu objek; klasifikasi mengelompokkan objek ke dalam jenis-jenisnya."]],
    so: ["Kalimat berikut paling tepat masuk bagian…", "Pernyataan umum|Deskripsi bagian|Deskripsi manfaat", ["Gajah adalah mamalia darat terbesar.@0", "Batik merupakan kain bergambar yang dibuat dengan malam.@0", "Kelinci termasuk hewan herbivora.@0", "Gajah memiliki belalai panjang dan gading.@1", "Akar bakau berbentuk seperti jangkar.@1", "Batik tulis dibuat dengan canting.@1", "Hutan bakau melindungi pantai dari abrasi.@2", "Daun kelor dapat diolah menjadi sayur bergizi.@2", "Batik menjadi sumber penghasilan perajin.@2"]],
    t: ["Laporan hasil observasi = Teks yang menyajikan informasi objek secara umum berdasarkan pengamatan sistematis", "Observasi = Kegiatan mengamati objek secara langsung dan sistematis", "Pernyataan umum = Bagian LHO berisi definisi dan klasifikasi objek", "Deskripsi bagian = Bagian LHO berisi rincian ciri atau jenis objek", "Deskripsi manfaat = Bagian LHO berisi kegunaan objek", "Klasifikasi = Penggolongan objek berdasarkan kriteria tertentu", "Kata kerja relasional = Verba penghubung subjek dan pelengkap, misalnya adalah dan merupakan", "Kata kerja material = Verba yang menunjukkan perbuatan fisik", "Istilah teknis = Kata khusus dalam bidang ilmu tertentu", "Objektif = Sesuai fakta tanpa dipengaruhi pendapat pribadi", "Faktual = Berdasarkan kenyataan yang dapat dibuktikan", "Sistematis = Tersusun runtut sesuai urutan yang logis", "Konjungsi aditif = Kata hubung penambahan seperti dan, serta, selain itu", "Nomina = Kata benda"]
  });

  A({
    id: "bieksposisi", title: "Teks Eksposisi", icon: "📢",
    tag: "Mengemukakan gagasan dan meyakinkan pembaca dengan argumen dan fakta.",
    c: [
      ["Pengertian", "Teks eksposisi berisi gagasan atau pendapat penulis tentang suatu isu yang didukung argumen berupa fakta, data, dan pendapat ahli. Tujuannya menjelaskan sekaligus meyakinkan pembaca.", "Eksposisi sering muncul sebagai artikel opini, esai, dan editorial."],
      ["Struktur", "(1) Tesis: pernyataan pendapat penulis tentang isu. (2) Argumentasi: alasan-alasan pendukung berupa fakta, data statistik, contoh, dan pendapat ahli. (3) Penegasan ulang: menegaskan kembali tesis, sering disertai saran.", "Penegasan ulang biasanya diawali kata 'dengan demikian', 'oleh karena itu', atau 'jadi'."],
      ["Kaidah Kebahasaan", "Memakai kata teknis/istilah, kata kerja mental (berpendapat, meyakini, memprediksi), konjungsi kausalitas (sebab, karena, akibatnya), konjungsi temporal/perincian (pertama, kedua, selanjutnya), kata rujukan (berdasarkan data, menurut ahli), dan kalimat persuasif yang logis.", "Kata kerja mental menunjukkan aktivitas pikiran dan perasaan."],
      ["Fakta dan Opini", "Fakta adalah informasi yang dapat dibuktikan kebenarannya (ada data, waktu, tempat). Opini adalah pendapat yang belum tentu benar dan sering ditandai kata menurut saya, sebaiknya, mungkin, tampaknya. Eksposisi yang kuat memadukan opini penulis dengan fakta pendukung.", "'BPS mencatat 9,03% penduduk miskin pada Maret 2024' adalah fakta; 'Kemiskinan harus segera diberantas' adalah opini."],
      ["Jenis Pengembangan", "Eksposisi definisi, proses, ilustrasi (contoh), perbandingan, pertentangan, laporan, dan analisis sebab-akibat. Penulis memilih pola sesuai tujuan.", "Eksposisi proses menjelaskan langkah; eksposisi ilustrasi memberi contoh konkret."]
    ],
    q: [
      ["Bagian teks eksposisi yang berisi pendapat penulis tentang isu disebut…", "Argumentasi|Tesis|Penegasan ulang|Orientasi", 1, 1, "Tesis = pernyataan pendapat."],
      ["Fungsi argumentasi dalam teks eksposisi adalah…", "Menceritakan tokoh|Mendukung tesis dengan alasan, fakta, dan data|Menutup teks dengan salam|Menjelaskan langkah membuat sesuatu", 1, 1, "Argumen menguatkan tesis."],
      ["Kalimat berikut yang merupakan fakta adalah…", "Sebaiknya pemerintah menambah taman kota.|Jakarta memiliki luas daratan sekitar 661 km².|Menurut saya, Jakarta kota paling menarik.|Taman kota tampaknya kurang nyaman.", 1, 2, "Dapat dibuktikan dengan data."],
      ["Kata 'berpendapat', 'meyakini', dan 'memprediksi' termasuk…", "Kata kerja material|Kata kerja mental|Kata sifat|Kata keterangan", 1, 2, "Aktivitas pikiran."],
      ["Konjungsi kausalitas terdapat pada…", "Pertama, kedua|Karena, akibatnya|Dan, serta|Tetapi, melainkan", 1, 1, "Kausalitas = sebab-akibat."],
      ["Penegasan ulang dalam eksposisi berfungsi…", "Memperkenalkan isu baru|Menegaskan kembali pendapat yang telah didukung argumen|Menyajikan data mentah|Menceritakan pengalaman", 1, 1, "Reiteration."],
      ["Teks eksposisi bertujuan utama…", "Menghibur|Menjelaskan dan meyakinkan pembaca tentang gagasan|Melaporkan peristiwa lucu|Menggambarkan suasana", 1, 1, "Informatif-persuasif."],
      ["Pendapat ahli dalam argumen berfungsi sebagai…", "Hiasan bahasa|Penguat kredibilitas argumen|Pengganti tesis|Penutup teks", 1, 2, "Rujukan ahli menambah daya yakin."],
      ["Kata yang menandai opini adalah…", "Tercatat|Berdasarkan sensus|Sebaiknya|Pada tahun 2023", 2, 1, "Sebaiknya = saran/pendapat."],
      ["Eksposisi yang menjelaskan sesuatu dengan memberikan contoh konkret disebut eksposisi…", "Proses|Ilustrasi|Definisi|Perbandingan", 1, 2, "Ilustrasi = contoh."]
    ],
    p: [["Fakta", "Opini", "Fakta dapat dibuktikan dengan data; opini adalah pendapat yang kebenarannya relatif."], ["Tesis", "Penegasan ulang", "Tesis mengawali dengan pendapat; penegasan ulang menegaskan kembali pendapat setelah argumen."], ["Eksposisi", "Eksplanasi", "Eksposisi meyakinkan pembaca tentang gagasan; eksplanasi menjelaskan proses terjadinya fenomena."]],
    so: ["Pernyataan berikut termasuk…", "Fakta|Opini", ["Indonesia memiliki lebih dari 17.000 pulau.@0", "UU Perlindungan Anak disahkan tahun 2002.@0", "Menurut data BPS, jumlah penduduk terus bertambah.@0", "Monas berada di Jakarta Pusat.@0", "Sebaiknya siswa tidak membawa gawai ke sekolah.@1", "Membaca adalah kegiatan paling menyenangkan.@1", "Tampaknya hujan akan turun nanti sore.@1", "Menurut saya, kurikulum ini terlalu berat.@1"]],
    t: ["Teks eksposisi = Teks yang mengemukakan gagasan dan meyakinkan pembaca dengan argumen", "Tesis = Pernyataan pendapat penulis tentang suatu isu", "Argumentasi = Alasan pendukung tesis berupa fakta, data, dan pendapat ahli", "Penegasan ulang = Bagian penutup yang menegaskan kembali tesis", "Fakta = Informasi yang dapat dibuktikan kebenarannya", "Opini = Pendapat yang kebenarannya belum pasti", "Kata kerja mental = Verba yang menunjukkan aktivitas pikiran atau perasaan", "Konjungsi kausalitas = Kata hubung sebab-akibat", "Data statistik = Angka hasil pengumpulan dan pengolahan data", "Isu = Masalah yang sedang dibicarakan publik", "Kredibilitas = Tingkat kepercayaan terhadap sumber", "Eksposisi ilustrasi = Eksposisi yang menjelaskan dengan contoh", "Eksposisi proses = Eksposisi yang menjelaskan tahap-tahap", "Persuasif = Bersifat membujuk atau meyakinkan"]
  });

  A({
    id: "bianekdot", title: "Teks Anekdot", icon: "😄",
    tag: "Cerita singkat lucu yang menyindir dan mengkritik.",
    c: [
      ["Pengertian", "Teks anekdot adalah cerita singkat yang lucu atau menggelitik dan mengandung sindiran atau kritik terhadap layanan publik, perilaku tokoh, atau kebijakan. Tokohnya bisa orang terkenal, pejabat, atau tokoh rekaan.", "Anekdot tidak sekadar lelucon: ada pesan kritik di balik humornya."],
      ["Struktur", "(1) Abstraksi: gambaran awal isi cerita. (2) Orientasi: latar waktu, tempat, tokoh. (3) Krisis: masalah atau kejadian yang menarik. (4) Reaksi: tanggapan atau penyelesaian masalah, biasanya bagian lucunya. (5) Koda: penutup berisi simpulan atau pesan (opsional).", "Urutan struktur ini sering diingat dengan singkatan 'AOKRK'."],
      ["Kaidah Kebahasaan", "Memakai kalimat lampau (dahulu, waktu itu), kalimat retoris (pertanyaan yang tidak butuh jawaban), konjungsi temporal (kemudian, lalu, akhirnya), kata kerja aksi, kalimat langsung (dialog dengan tanda petik), dan kalimat perintah atau seruan.", "Contoh kalimat retoris: 'Apakah hukum hanya berlaku bagi orang kecil?'"],
      ["Ciri dan Fungsi", "Bersifat humor, singkat, menyindir, menggelitik, dan sering berdasarkan kejadian nyata atau rekaan. Fungsinya menghibur sekaligus menyampaikan kritik secara halus agar mudah diterima.", "Kisah Abu Nawas dan Nasruddin Hoja adalah contoh anekdot klasik."],
      ["Mengubah Anekdot", "Teks anekdot dapat diubah ke bentuk lain (misalnya naskah drama atau puisi) dengan tetap mempertahankan isi, tokoh, dan pesan kritik. Langkahnya: baca teks, tentukan pokok-pokok isi, lalu susun ulang dalam bentuk baru.", "Perubahan ini disebut alih wahana atau konversi teks."]
    ],
    q: [
      ["Ciri utama teks anekdot adalah…", "Berisi data statistik|Lucu dan mengandung sindiran|Berisi langkah-langkah|Selalu tentang hewan", 1, 1, "Humor + kritik."],
      ["Bagian anekdot yang berisi tanggapan atau penyelesaian yang lucu adalah…", "Abstraksi|Orientasi|Krisis|Reaksi", 3, 2, "Reaksi biasanya puncak kelucuan."],
      ["Struktur anekdot yang bersifat opsional adalah…", "Orientasi|Krisis|Koda|Reaksi", 2, 2, "Koda boleh tidak ada."],
      ["Kalimat 'Apakah keadilan hanya milik orang berduit?' merupakan contoh…", "Kalimat perintah|Kalimat retoris|Kalimat majemuk|Kalimat berita", 1, 1, "Pertanyaan tanpa butuh jawaban."],
      ["Tujuan kritik dalam anekdot disampaikan dengan humor adalah…", "Agar kritik terasa halus dan mudah diterima|Agar tokoh dihina|Agar pembaca bingung|Agar cerita lebih panjang", 0, 2, "Humor melunakkan kritik."],
      ["Bagian yang memperkenalkan tokoh, waktu, dan tempat disebut…", "Orientasi|Koda|Reaksi|Krisis", 0, 1, "Orientasi = pengenalan."],
      ["Konjungsi temporal yang lazim dalam anekdot adalah…", "Karena|Kemudian|Meskipun|Sehingga", 1, 1, "Penanda urutan waktu."],
      ["Tokoh anekdot klasik yang terkenal cerdik dan jenaka adalah…", "Malin Kundang|Abu Nawas|Sangkuriang|Si Pitung", 1, 1, "Abu Nawas dari kisah Seribu Satu Malam."],
      ["Bagian krisis dalam anekdot berisi…", "Pesan moral|Masalah atau kejadian yang tidak biasa|Pengenalan tokoh|Ringkasan cerita", 1, 2, "Komplikasi/kejadian menarik."],
      ["Mengubah anekdot menjadi naskah drama dengan isi yang tetap disebut…", "Parafrasa|Alih wahana/konversi teks|Resensi|Abstraksi", 1, 2, "Konversi bentuk teks."]
    ],
    p: [["Anekdot", "Lelucon biasa", "Anekdot mengandung kritik atau sindiran; lelucon biasa hanya bertujuan menghibur."], ["Abstraksi", "Koda", "Abstraksi membuka gambaran cerita; koda menutup dengan simpulan atau pesan."], ["Krisis", "Reaksi", "Krisis memunculkan masalah; reaksi menanggapi atau menyelesaikannya secara jenaka."]],
    so: ["Bagian ini termasuk struktur anekdot…", "Orientasi|Krisis|Reaksi", ["Suatu hari, seorang pejabat datang ke desa terpencil.@0", "Di ruang sidang, hakim dan terdakwa duduk berhadapan.@0", "Abu Nawas dipanggil Raja Harun ar-Rasyid ke istana.@0", "Raja memerintahkan Abu Nawas memindahkan istana ke atas bukit.@1", "Ternyata jalan desa rusak dan tidak bisa dilewati mobil dinas.@1", "Hakim bertanya mengapa terdakwa mencuri sandal masjid.@1", "Abu Nawas meminta prajurit mengangkat istana ke punggungnya.@2", "Terdakwa menjawab, 'Saya hanya meniru yang lebih besar, Pak.'@2"]],
    t: ["Teks anekdot = Cerita singkat lucu yang mengandung sindiran atau kritik", "Abstraksi = Bagian awal anekdot berisi gambaran isi cerita", "Orientasi = Bagian pengenalan tokoh, waktu, dan tempat", "Krisis = Bagian yang memunculkan masalah atau kejadian tidak biasa", "Reaksi = Tanggapan atau penyelesaian masalah yang biasanya lucu", "Koda = Penutup berisi simpulan atau pesan", "Kalimat retoris = Kalimat tanya yang tidak memerlukan jawaban", "Sindiran = Kritik yang disampaikan tidak secara langsung", "Humor = Hal yang menimbulkan rasa lucu", "Satire = Gaya bahasa sindiran tajam untuk mengkritik", "Konjungsi temporal = Kata hubung penanda urutan waktu", "Kalimat langsung = Kalimat yang menirukan ucapan tokoh dengan tanda petik", "Konversi teks = Pengubahan bentuk teks tanpa mengubah isi", "Layanan publik = Pelayanan yang diberikan instansi kepada masyarakat"]
  });

  A({
    id: "bihikayat", title: "Hikayat & Cerita Rakyat", icon: "🏰",
    tag: "Prosa lama yang penuh keajaiban, kepahlawanan, dan nilai kehidupan.",
    c: [
      ["Pengertian Hikayat", "Hikayat adalah prosa lama Melayu yang menceritakan kehidupan istana, kesaktian, dan kepahlawanan tokoh. Kata hikayat berasal dari bahasa Arab 'hikayah' yang berarti cerita. Contoh: Hikayat Hang Tuah, Hikayat Bayan Budiman, Hikayat Si Miskin.", "Hikayat termasuk cerita rakyat yang awalnya disebarkan secara lisan."],
      ["Ciri-Ciri", "Istanasentris (berpusat di istana), anonim (pengarang tidak diketahui), mustahil/fantastis (penuh keajaiban), kesaktian tokoh, statis (tidak banyak berubah), memakai bahasa Melayu klasik, dan bersifat didaktis (mendidik).", "Kata arkais seperti 'hatta', 'syahdan', 'sebermula', dan 'arkian' sering membuka paragraf hikayat."],
      ["Nilai-Nilai", "Nilai religius (ketuhanan), moral (baik-buruk), sosial (hubungan antarmanusia), budaya (adat), pendidikan, dan estetika (keindahan). Nilai dapat ditemukan dari perilaku tokoh dan akhir cerita.", "Nilai dalam hikayat masih relevan, misalnya kesetiaan dan kerja keras."],
      ["Unsur Intrinsik", "Tema, alur, tokoh dan penokohan, latar, sudut pandang, amanat, dan gaya bahasa. Alur hikayat umumnya maju dan berakhir bahagia.", "Unsur ekstrinsik meliputi latar belakang pengarang, nilai masyarakat, dan kondisi zaman."],
      ["Menyadur Hikayat", "Hikayat dapat diceritakan kembali dalam bentuk cerpen modern dengan mempertahankan isi pokok tetapi mengubah bahasa menjadi bahasa masa kini. Kata arkais diganti kata yang umum.", "Bandingkan hikayat dengan cerpen: hikayat istanasentris dan fantastis, cerpen lebih realistis."]
    ],
    q: [
      ["Kata 'hikayat' berasal dari bahasa Arab yang berarti…", "Raja|Cerita|Pahlawan|Istana", 1, 1, "Hikayah = cerita."],
      ["Ciri hikayat yang menunjukkan pengarangnya tidak diketahui adalah…", "Istanasentris|Anonim|Didaktis|Statis", 1, 1, "Anonim."],
      ["Hikayat bersifat istanasentris artinya…", "Berlatar di desa|Berpusat pada kehidupan istana|Selalu sedih|Ditulis raja", 1, 1, "Tokoh raja, putri, istana."],
      ["Kata 'syahdan' dan 'hatta' dalam hikayat termasuk…", "Kata serapan Inggris|Kata arkais|Kata gaul|Istilah ilmiah", 1, 2, "Kata kuno."],
      ["Peristiwa tokoh dapat terbang dan berubah wujud menunjukkan ciri…", "Kemustahilan|Anonim|Statis|Realistis", 0, 1, "Fantastis/mustahil."],
      ["Nilai yang berkaitan dengan hubungan manusia dengan Tuhan disebut nilai…", "Sosial|Budaya|Religius|Estetika", 2, 1, "Religius."],
      ["Perbedaan hikayat dengan cerpen adalah…", "Hikayat berlatar modern, cerpen berlatar istana|Hikayat fantastis dan istanasentris, cerpen cenderung realistis|Cerpen selalu anonim|Hikayat tidak memiliki tokoh", 1, 2, "Perbandingan teks."],
      ["Contoh hikayat Melayu yang terkenal adalah…", "Laskar Pelangi|Hikayat Hang Tuah|Siti Nurbaya|Ronggeng Dukuh Paruk", 1, 1, "Hang Tuah laksamana Melaka."],
      ["Menceritakan kembali hikayat dengan bahasa masa kini disebut…", "Menyadur|Meresensi|Mengutip|Menyunting", 0, 2, "Saduran."],
      ["Unsur yang berada di luar teks, seperti latar belakang masyarakat, disebut…", "Unsur intrinsik|Unsur ekstrinsik|Amanat|Alur", 1, 2, "Ekstrinsik."]
    ],
    p: [["Hikayat", "Cerpen", "Hikayat prosa lama yang istanasentris dan fantastis; cerpen prosa baru yang lebih realistis."], ["Unsur intrinsik", "Unsur ekstrinsik", "Intrinsik membangun cerita dari dalam (tema, alur, tokoh); ekstrinsik dari luar (nilai, latar pengarang)."], ["Nilai moral", "Nilai sosial", "Nilai moral tentang baik-buruk perilaku; nilai sosial tentang hubungan antarmanusia."]],
    so: ["Ciri ini milik…", "Hikayat|Cerpen modern", ["Berpusat pada kehidupan istana@0", "Pengarang tidak diketahui@0", "Tokoh memiliki kesaktian@0", "Memakai kata hatta dan syahdan@0", "Latar kehidupan sehari-hari masa kini@1", "Nama pengarang tercantum jelas@1", "Konflik realistis dan logis@1", "Bahasa Indonesia modern@1"]],
    t: ["Hikayat = Prosa lama Melayu tentang kehidupan istana dan kesaktian tokoh", "Anonim = Tidak diketahui nama pengarangnya", "Istanasentris = Berpusat pada kehidupan istana", "Kemustahilan = Peristiwa yang tidak masuk akal atau fantastis", "Kata arkais = Kata kuno yang jarang dipakai lagi", "Didaktis = Bersifat mendidik", "Nilai religius = Nilai yang berkaitan dengan ketuhanan", "Nilai estetika = Nilai yang berkaitan dengan keindahan", "Unsur intrinsik = Unsur pembangun cerita dari dalam", "Unsur ekstrinsik = Unsur pembangun cerita dari luar teks", "Amanat = Pesan yang ingin disampaikan pengarang", "Saduran = Cerita yang ditulis ulang dengan bahasa baru tanpa mengubah isi pokok", "Cerita rakyat = Cerita yang diwariskan turun-temurun secara lisan", "Alur maju = Rangkaian peristiwa yang disusun urut dari awal ke akhir"]
  });

  A({
    id: "binegosiasi", title: "Teks Negosiasi", icon: "🤝",
    tag: "Tawar-menawar untuk mencapai kesepakatan yang saling menguntungkan.",
    c: [
      ["Pengertian", "Negosiasi adalah bentuk interaksi antara dua pihak atau lebih yang memiliki kepentingan berbeda untuk mencapai kesepakatan yang saling menguntungkan (win-win solution). Negosiasi terjadi dalam jual beli, kerja sama, hingga diplomasi antarnegara.", "Pihak yang bernegosiasi bisa individu, kelompok, perusahaan, atau negara."],
      ["Struktur", "Orientasi (pembuka, salam) → Permintaan → Pemenuhan → Penawaran → Persetujuan → Pembelian (jika jual beli) → Penutup. Inti negosiasi ada pada pengajuan, penawaran, dan persetujuan.", "Jika tidak tercapai kesepakatan, negosiasi dapat ditunda atau dibatalkan."],
      ["Kaidah Kebahasaan", "Bahasa santun dan persuasif, kalimat langsung (dialog), kalimat bersyarat (jika… maka…), kalimat tanya dan perintah halus, serta pronomina persona (saya, Anda, kami).", "Contoh kalimat bersyarat: 'Jika Bapak membeli sepuluh, saya beri potongan 15%.'"],
      ["Prinsip dan Etika", "Menghargai mitra, tidak memaksakan kehendak, jujur, bertujuan saling menguntungkan, dan menggunakan bahasa santun. Kesepakatan yang dicapai sebaiknya dicatat jika berskala resmi.", "Negosiasi menghindari kekerasan; jika gagal, dapat dilakukan mediasi oleh pihak ketiga."],
      ["Jenis Negosiasi", "Negosiasi jual beli, bisnis, ketenagakerjaan (upah), politik/diplomasi, dan negosiasi sehari-hari (misalnya meminta izin orang tua).", "Diplomasi Indonesia dalam Perjanjian Linggarjati dan Renville adalah negosiasi politik."]
    ],
    q: [
      ["Tujuan negosiasi adalah…", "Memenangkan satu pihak saja|Mencapai kesepakatan yang saling menguntungkan|Memperpanjang konflik|Menghindari komunikasi", 1, 1, "Win-win solution."],
      ["Bagian negosiasi yang berisi kesepakatan kedua pihak disebut…", "Orientasi|Penawaran|Persetujuan|Permintaan", 2, 1, "Persetujuan = deal."],
      ["Kalimat 'Jika Ibu membeli dua lusin, harganya saya turunkan' adalah kalimat…", "Bersyarat|Retoris|Pasif|Majemuk setara", 0, 2, "Jika… maka…"],
      ["Bahasa dalam negosiasi sebaiknya…", "Kasar dan menekan|Santun dan persuasif|Penuh istilah teknis|Puitis", 1, 1, "Kesantunan."],
      ["Bagian pembuka negosiasi yang biasanya berisi salam disebut…", "Penutup|Orientasi|Pemenuhan|Pembelian", 1, 1, "Orientasi."],
      ["Jika negosiasi tidak mencapai kesepakatan, pihak ketiga dapat membantu melalui…", "Mediasi|Demonstrasi|Ancaman|Boikot", 0, 2, "Mediasi."],
      ["Penawaran dalam negosiasi jual beli biasanya dilakukan oleh…", "Hanya penjual|Pembeli yang mengajukan harga lain|Pihak polisi|Penonton", 1, 2, "Tawar-menawar."],
      ["Contoh negosiasi dalam bidang politik adalah…", "Membeli sayur di pasar|Perjanjian Linggarjati|Menulis puisi|Membaca berita", 1, 2, "Diplomasi."],
      ["Pronomina 'Anda' dalam negosiasi menunjukkan sikap…", "Akrab berlebihan|Hormat kepada mitra|Merendahkan|Marah", 1, 2, "Sapaan hormat."],
      ["Prinsip yang TIDAK sesuai dengan negosiasi adalah…", "Jujur|Saling menghargai|Memaksakan kehendak|Mencari solusi bersama", 2, 1, "Tidak boleh memaksa."]
    ],
    p: [["Negosiasi", "Debat", "Negosiasi mencari kesepakatan bersama; debat mempertahankan pendapat untuk meyakinkan juri/penonton."], ["Penawaran", "Pemenuhan", "Penawaran mengajukan alternatif harga/syarat; pemenuhan menanggapi permintaan pihak lain."], ["Mediasi", "Negosiasi", "Negosiasi dilakukan langsung oleh pihak yang berkepentingan; mediasi melibatkan pihak ketiga penengah."]],
    so: ["Ucapan berikut termasuk bagian…", "Orientasi|Penawaran|Persetujuan", ["Selamat pagi, Pak. Boleh saya lihat batiknya?@0", "Permisi, Bu. Saya dari OSIS ingin membicarakan kerja sama.@0", "Bagaimana kalau Rp150.000 saja, Pak?@1", "Kalau saya ambil tiga, bisa kurang lagi?@1", "Sponsor tidak bisa 5 juta, bagaimana jika 3 juta dengan logo besar?@1", "Baiklah, saya setuju dengan harga itu.@2", "Kesepakatan kita tuangkan dalam surat perjanjian.@2", "Deal, Rp175.000 untuk dua potong.@2"]],
    t: ["Negosiasi = Interaksi untuk mencapai kesepakatan antara pihak yang berbeda kepentingan", "Win-win solution = Penyelesaian yang menguntungkan semua pihak", "Orientasi = Bagian pembuka negosiasi", "Permintaan = Bagian ketika satu pihak menyampaikan keinginannya", "Pemenuhan = Tanggapan atas permintaan pihak lain", "Penawaran = Pengajuan alternatif harga atau syarat", "Persetujuan = Tercapainya kesepakatan", "Mediasi = Penyelesaian sengketa dengan bantuan pihak ketiga", "Mediator = Pihak ketiga penengah dalam perundingan", "Kalimat bersyarat = Kalimat yang memuat syarat, misalnya jika… maka…", "Persuasif = Bersifat membujuk", "Diplomasi = Negosiasi antarnegara", "Konsensus = Kesepakatan bersama", "Kompromi = Saling mengalah untuk mencapai kesepakatan"]
  });

  A({
    id: "bidebat", title: "Debat", icon: "🎤",
    tag: "Adu argumen yang tertib antara tim afirmasi, oposisi, dan netral.",
    c: [
      ["Pengertian", "Debat adalah kegiatan adu argumen antara dua pihak atau lebih tentang suatu mosi (topik) secara tertib dan dipandu moderator. Pemenang ditentukan juri berdasarkan kekuatan argumen, bukti, dan cara penyampaian.", "Mosi biasanya diawali kalimat 'Dewan ini meyakini bahwa…'"],
      ["Unsur Debat", "Mosi (topik), tim afirmasi (pendukung/pro), tim oposisi (penentang/kontra), tim netral (kadang ada), moderator (memimpin jalannya debat), penulis/notulen (mencatat), juri (menilai), dan penonton.", "Tim afirmasi juga disebut tim pemerintah; oposisi disebut tim lawan."],
      ["Struktur Argumen", "Argumen yang baik memuat pernyataan (klaim), alasan (reasoning), bukti (fakta, data, contoh), dan tautan kembali ke mosi. Model sederhana: ARE (Assertion, Reasoning, Evidence).", "Sanggahan (rebuttal) menunjukkan kelemahan argumen lawan."],
      ["Kaidah Kebahasaan", "Memakai kalimat persuasif, kata ganti orang (kami, Anda), konjungsi kausalitas dan pertentangan (karena, namun, sebaliknya), kalimat argumentatif, serta ungkapan santun saat menyanggah: 'Kami menghargai pendapat tim oposisi, namun…'", "Hindari serangan pribadi (argumentum ad hominem)."],
      ["Etika Debat", "Santun, menghargai lawan, tidak memotong pembicaraan, berbicara sesuai waktu, fokus pada isu, dan menerima keputusan juri. Debat melatih berpikir kritis dan kemampuan berbicara di depan umum.", "Debat berbeda dari diskusi: debat berusaha memenangkan argumen, diskusi mencari solusi bersama."]
    ],
    q: [
      ["Topik yang diperdebatkan disebut…", "Moderator|Mosi|Notulen|Sanggahan", 1, 1, "Mosi."],
      ["Tim yang mendukung mosi disebut tim…", "Oposisi|Netral|Afirmasi|Juri", 2, 1, "Afirmasi = pro."],
      ["Orang yang memimpin jalannya debat adalah…", "Juri|Moderator|Penulis|Penonton", 1, 1, "Moderator."],
      ["Menyanggah argumen lawan disebut…", "Rebuttal|Mosi|Abstraksi|Koda", 0, 2, "Rebuttal = sanggahan."],
      ["Menyerang pribadi lawan, bukan argumennya, disebut…", "Ad hominem|Generalisasi|Analogi|Silogisme", 0, 2, "Kesalahan logika."],
      ["Unsur argumen yang berupa data atau fakta disebut…", "Klaim|Bukti (evidence)|Mosi|Moderator", 1, 2, "Evidence."],
      ["Perbedaan debat dan diskusi adalah…", "Debat berusaha memenangkan argumen, diskusi mencari solusi bersama|Debat tanpa aturan|Diskusi selalu ada juri|Keduanya sama persis", 0, 2, "Tujuan berbeda."],
      ["Kalimat sanggahan yang santun adalah…", "Pendapat Anda ngawur!|Kami menghargai pendapat tersebut, namun data menunjukkan sebaliknya.|Kalian tidak tahu apa-apa.|Diam saja!", 1, 1, "Santun dan berbasis data."],
      ["Yang bertugas menilai dan menentukan pemenang debat adalah…", "Penonton|Notulen|Juri|Tim netral", 2, 1, "Juri."],
      ["Tim oposisi bertugas…", "Mendukung mosi|Menolak atau menentang mosi|Mencatat jalannya debat|Memimpin debat", 1, 1, "Kontra."]
    ],
    p: [["Tim afirmasi", "Tim oposisi", "Afirmasi mendukung mosi; oposisi menentang mosi."], ["Debat", "Diskusi", "Debat adu argumen untuk menang; diskusi bertukar pendapat untuk mencari solusi bersama."], ["Klaim", "Bukti", "Klaim adalah pernyataan pendapat; bukti adalah fakta atau data yang mendukungnya."]],
    so: ["Pernyataan berikut lebih cocok diucapkan tim…", "Afirmasi|Oposisi", ["Kami setuju sekolah menerapkan lima hari belajar.@0", "Data menunjukkan siswa lebih bugar dengan libur dua hari.@0", "Mosi ini membawa manfaat bagi keluarga siswa.@0", "Kami menolak mosi karena jam belajar menjadi terlalu panjang.@1", "Siswa di daerah terpencil akan pulang terlalu sore.@1", "Kebijakan ini tidak memperhitungkan siswa yang bekerja membantu orang tua.@1"]],
    t: ["Debat = Adu argumen yang tertib tentang suatu mosi", "Mosi = Topik atau pernyataan yang diperdebatkan", "Tim afirmasi = Tim yang mendukung mosi", "Tim oposisi = Tim yang menentang mosi", "Tim netral = Tim yang tidak memihak", "Moderator = Pemimpin jalannya debat", "Juri = Penilai dan penentu pemenang debat", "Notulen = Pencatat jalannya debat", "Argumen = Alasan yang disertai bukti untuk mendukung pendapat", "Rebuttal = Sanggahan terhadap argumen lawan", "Ad hominem = Kesalahan logika berupa serangan pribadi", "Klaim = Pernyataan pendapat", "Bukti = Fakta, data, atau contoh pendukung argumen", "Berpikir kritis = Kemampuan menganalisis dan menilai informasi secara logis"]
  });

  A({
    id: "bibiografi", title: "Teks Biografi", icon: "👤",
    tag: "Riwayat hidup tokoh yang penuh teladan.",
    c: [
      ["Pengertian", "Teks biografi adalah riwayat hidup seseorang yang ditulis oleh orang lain. Jika ditulis sendiri disebut autobiografi. Biografi tidak hanya berisi data, tetapi juga perjuangan, prestasi, dan keteladanan tokoh.", "Contoh: 'Habibie & Ainun' (autobiografi B.J. Habibie), biografi R.A. Kartini, Soekarno."],
      ["Struktur", "(1) Orientasi: pengenalan tokoh (nama, kelahiran, latar keluarga). (2) Rangkaian peristiwa/kejadian penting: perjalanan hidup, perjuangan, masalah, dan prestasi. (3) Reorientasi: penutup berisi pandangan penulis atau penghargaan terhadap tokoh (opsional).", "Peristiwa biasanya disusun kronologis."],
      ["Kaidah Kebahasaan", "Memakai pronomina persona ketiga (ia, dia, beliau), kata kerja material (mendirikan, memimpin), kata kerja mental (merasa, berpikir), kalimat bermakna lampau, konjungsi temporal (sejak, setelah itu, kemudian), serta kata sifat untuk menggambarkan sifat tokoh.", "Biografi memakai kata 'beliau' untuk menghormati tokoh."],
      ["Keteladanan", "Pembaca dapat meneladani sikap tokoh seperti kerja keras, pantang menyerah, jujur, dan peduli sesama. Keteladanan ditemukan dari tindakan tokoh menghadapi masalah.", "Biografi berbeda dengan profil: profil lebih singkat dan berfokus pada kondisi saat ini."],
      ["Fakta dan Data", "Biografi harus faktual. Data diperoleh dari wawancara, dokumen, buku, dan arsip. Penulis perlu memverifikasi sumber agar tidak menyebarkan informasi keliru.", "Autobiografi memakai sudut pandang orang pertama (aku/saya)."]
    ],
    q: [
      ["Riwayat hidup seseorang yang ditulis oleh dirinya sendiri disebut…", "Biografi|Autobiografi|Memoar fiksi|Resensi", 1, 1, "Auto = sendiri."],
      ["Bagian biografi yang mengenalkan tokoh disebut…", "Orientasi|Reorientasi|Komplikasi|Koda", 0, 1, "Orientasi."],
      ["Pronomina yang sering dipakai dalam biografi adalah…", "Aku, kami|Ia, beliau|Kamu, kalian|Kita, engkau", 1, 1, "Persona ketiga."],
      ["Bagian reorientasi dalam biografi bersifat…", "Wajib|Opsional|Tidak pernah ada|Berisi data kelahiran", 1, 2, "Reorientasi opsional."],
      ["Kata 'sejak', 'setelah itu', dan 'kemudian' termasuk konjungsi…", "Kausalitas|Temporal|Pertentangan|Syarat", 1, 1, "Waktu."],
      ["Tujuan membaca biografi tokoh adalah…", "Menemukan teladan dari perjalanan hidupnya|Mencari kesalahan tokoh|Mengetahui harga buku|Menghafal tanggal saja", 0, 1, "Keteladanan."],
      ["Contoh buku autobiografi adalah…", "Habibie & Ainun|Laskar Pelangi|Hikayat Hang Tuah|Siti Nurbaya", 0, 2, "Ditulis B.J. Habibie."],
      ["Peristiwa dalam biografi umumnya disusun secara…", "Acak|Kronologis|Alfabetis|Mundur saja", 1, 1, "Urut waktu."],
      ["Kata kerja 'mendirikan' dan 'memimpin' termasuk…", "Kata kerja mental|Kata kerja material|Kata sifat|Kata keterangan", 1, 2, "Tindakan fisik."],
      ["Sumber data yang tepat untuk menulis biografi adalah…", "Gosip media sosial|Wawancara, dokumen, dan arsip|Imajinasi penulis|Cerita fiksi", 1, 1, "Faktual."]
    ],
    p: [["Biografi", "Autobiografi", "Biografi ditulis orang lain (dia/beliau); autobiografi ditulis tokoh sendiri (aku/saya)."], ["Orientasi", "Reorientasi", "Orientasi mengenalkan tokoh; reorientasi menutup dengan pandangan penulis."], ["Biografi", "Profil", "Biografi menceritakan perjalanan hidup lengkap; profil lebih singkat dan berfokus pada kondisi kini."]],
    so: ["Kalimat ini termasuk bagian biografi…", "Orientasi|Peristiwa penting|Reorientasi", ["R.A. Kartini lahir di Jepara pada 21 April 1879.@0", "B.J. Habibie lahir di Parepare, Sulawesi Selatan.@0", "Ia adalah putra keempat dari delapan bersaudara.@0", "Kartini menulis surat kepada sahabatnya di Belanda.@1", "Habibie menemukan teori keretakan pesawat terbang.@1", "Beliau mendirikan sekolah untuk anak perempuan.@1", "Semangatnya patut diteladani generasi muda.@2", "Perjuangannya membuka jalan bagi emansipasi perempuan Indonesia.@2"]],
    t: ["Biografi = Riwayat hidup seseorang yang ditulis orang lain", "Autobiografi = Riwayat hidup yang ditulis oleh tokohnya sendiri", "Orientasi = Bagian pengenalan tokoh", "Reorientasi = Bagian penutup berisi pandangan penulis tentang tokoh", "Kronologis = Tersusun menurut urutan waktu", "Keteladanan = Sikap baik yang patut ditiru", "Pronomina persona ketiga = Kata ganti dia, ia, beliau, mereka", "Kata kerja material = Verba tindakan fisik", "Kata kerja mental = Verba aktivitas pikiran dan perasaan", "Konjungsi temporal = Kata hubung waktu", "Memoar = Catatan kenangan tentang pengalaman tertentu", "Arsip = Dokumen yang disimpan sebagai bukti", "Verifikasi = Pemeriksaan kebenaran data", "Profil = Gambaran singkat tentang seseorang"]
  });

  A({
    id: "bipuisi", title: "Puisi", icon: "🌸",
    tag: "Bahasa padat dan indah: diksi, rima, majas, dan imaji.",
    c: [
      ["Pengertian & Jenis", "Puisi adalah karya sastra yang bahasanya dipadatkan, dipersingkat, dan diberi irama. Puisi lama (pantun, syair, gurindam, mantra, karmina) terikat aturan; puisi baru/modern lebih bebas bentuknya.", "Pantun bersajak a-b-a-b dengan dua baris sampiran dan dua baris isi; syair bersajak a-a-a-a dan seluruhnya isi."],
      ["Unsur Fisik", "Diksi (pilihan kata), imaji/pengimajian (penglihatan, pendengaran, perabaan), kata konkret, majas (gaya bahasa), rima (persamaan bunyi), ritma (irama), dan tipografi (tata wajah).", "Tipografi puisi 'Tragedi Winka & Sihka' karya Sutardji zig-zag sebagai bagian makna."],
      ["Unsur Batin", "Tema (gagasan pokok), rasa (sikap penyair terhadap pokok persoalan), nada (sikap penyair terhadap pembaca: menggurui, menyindir, sedih), suasana (keadaan jiwa pembaca), dan amanat (pesan).", "Nada dan suasana sering tertukar: nada dari penyair, suasana pada pembaca."],
      ["Majas", "Majas perbandingan: metafora (langsung, 'dia bintang kelas'), simile (memakai seperti/bagai), personifikasi (benda bersifat manusia), hiperbola (berlebihan). Majas sindiran: ironi, sinisme, sarkasme. Majas penegasan: repetisi, pleonasme, klimaks.", "'Angin berbisik di telingaku' adalah personifikasi."],
      ["Penyair Indonesia", "Chairil Anwar (Aku, Krawang-Bekasi; pelopor Angkatan '45), W.S. Rendra (sajak protes), Sapardi Djoko Damono (Hujan Bulan Juni), Taufiq Ismail (Angkatan '66), Sutardji Calzoum Bachri (puisi mantra), Joko Pinurbo, dan Amir Hamzah (Pujangga Baru).", "Hari Puisi Nasional diperingati 28 April, hari wafatnya Chairil Anwar."]
    ],
    q: [
      ["Pilihan kata yang tepat dalam puisi disebut…", "Rima|Diksi|Tipografi|Amanat", 1, 1, "Diksi."],
      ["Pantun bersajak…", "a-a-a-a|a-b-a-b|a-a-b-b|bebas", 1, 1, "Sampiran dan isi."],
      ["'Dia adalah bintang kelas kami' mengandung majas…", "Simile|Metafora|Hiperbola|Ironi", 1, 2, "Perbandingan langsung tanpa 'seperti'."],
      ["'Daun-daun menari diterpa angin' mengandung majas…", "Personifikasi|Litotes|Repetisi|Sarkasme", 0, 1, "Benda bertingkah seperti manusia."],
      ["Sikap penyair terhadap pembaca disebut…", "Suasana|Nada|Tema|Rima", 1, 2, "Nada."],
      ["Puisi 'Aku' ditulis oleh…", "W.S. Rendra|Chairil Anwar|Taufiq Ismail|Sapardi Djoko Damono", 1, 1, "Angkatan '45."],
      ["Syair memiliki ciri…", "Bersajak a-b-a-b dan ada sampiran|Bersajak a-a-a-a dan semua baris isi|Hanya dua baris|Tanpa rima", 1, 2, "Syair."],
      ["Majas yang melebih-lebihkan disebut…", "Hiperbola|Litotes|Metonimia|Eufemisme", 0, 1, "Berlebihan."],
      ["Tata wajah puisi (bentuk penulisan baris) disebut…", "Ritma|Tipografi|Imaji|Diksi", 1, 1, "Tipografi."],
      ["Kata-kata yang membuat pembaca seolah melihat atau mendengar sesuatu disebut…", "Imaji|Rima|Nada|Amanat", 0, 2, "Pengimajian."]
    ],
    p: [["Pantun", "Syair", "Pantun bersajak a-b-a-b dengan sampiran; syair bersajak a-a-a-a dan seluruhnya isi."], ["Nada", "Suasana", "Nada adalah sikap penyair terhadap pembaca; suasana adalah keadaan jiwa pembaca setelah membaca."], ["Metafora", "Simile", "Metafora membandingkan langsung; simile memakai kata seperti, bagai, laksana."]],
    so: ["Kalimat berikut mengandung majas…", "Personifikasi|Hiperbola|Simile", ["Mentari tersenyum menyambut pagi.@0", "Ombak memeluk bibir pantai.@0", "Pena itu menari di atas kertas.@0", "Tangisnya membanjiri seluruh kota.@1", "Suaranya menggelegar membelah angkasa.@1", "Aku sudah menunggumu seribu tahun.@1", "Wajahnya bagai bulan purnama.@2", "Hatinya keras seperti batu.@2", "Larinya laksana kijang.@2"]],
    t: ["Puisi = Karya sastra dengan bahasa padat, indah, dan berirama", "Diksi = Pilihan kata yang tepat", "Rima = Persamaan bunyi dalam puisi", "Ritma = Irama atau tinggi rendah bunyi", "Tipografi = Tata wajah atau bentuk penulisan puisi", "Imaji = Kata yang membangkitkan daya bayang indra", "Majas = Gaya bahasa untuk memperindah dan memperkuat makna", "Metafora = Majas perbandingan langsung tanpa kata pembanding", "Simile = Majas perbandingan dengan kata seperti atau bagai", "Personifikasi = Majas yang memberi sifat manusia pada benda", "Hiperbola = Majas yang melebih-lebihkan", "Nada = Sikap penyair terhadap pembaca", "Pantun = Puisi lama bersajak a-b-a-b dengan sampiran dan isi", "Syair = Puisi lama bersajak a-a-a-a yang seluruhnya berupa isi"]
  });

  /* ── KELAS 11 ─────────────────────────────────────── */
  A({
    id: "bieksplanasi", title: "Teks Eksplanasi", icon: "🌋",
    tag: "Menjelaskan proses terjadinya fenomena alam atau sosial secara sebab-akibat.",
    c: [
      ["Pengertian", "Teks eksplanasi menjelaskan proses terjadinya suatu fenomena alam, sosial, atau budaya (mengapa dan bagaimana) secara logis, biasanya dengan hubungan sebab-akibat (kausalitas) atau urutan waktu (kronologis).", "Contoh topik: proses terjadinya gempa, banjir, pelangi, inflasi, atau tawuran pelajar."],
      ["Struktur", "(1) Identifikasi fenomena: pengenalan fenomena yang dijelaskan. (2) Rangkaian kejadian/penjelas: proses terjadinya fenomena secara kausal atau kronologis. (3) Ulasan/interpretasi: komentar, simpulan, atau penilaian penulis (opsional).", "Bagian penjelas adalah inti teks eksplanasi."],
      ["Kaidah Kebahasaan", "Memakai konjungsi kausalitas (sebab, karena, sehingga, akibatnya) dan kronologis (kemudian, selanjutnya, setelah itu), kata kerja material dan relasional, istilah ilmiah, kalimat pasif, dan kata yang menunjukkan urutan.", "Kalimat pasif banyak dipakai karena fokus pada proses, bukan pelaku."],
      ["Eksplanasi vs Eksposisi", "Eksplanasi menjelaskan proses fenomena secara objektif; eksposisi mengemukakan pendapat penulis disertai argumen untuk meyakinkan. Eksplanasi menjawab 'bagaimana/mengapa terjadi', eksposisi menjawab 'apa pendapatmu'.", "Ulasan pada eksplanasi bersifat menutup, bukan pusat teks."],
      ["Menyusun Eksplanasi", "Tentukan fenomena, kumpulkan informasi dari sumber tepercaya, susun kerangka (identifikasi → rangkaian proses → ulasan), lalu kembangkan menjadi paragraf dengan konjungsi yang tepat. Teks eksplanasi dapat dilengkapi diagram alur.", "Diagram alur membantu pembaca memahami urutan proses."]
    ],
    q: [
      ["Teks eksplanasi bertujuan untuk…", "Menjelaskan proses terjadinya suatu fenomena|Menghibur pembaca|Menawarkan produk|Mengkritik pejabat", 0, 1, "Proses fenomena."],
      ["Bagian inti teks eksplanasi adalah…", "Identifikasi fenomena|Rangkaian kejadian/penjelas|Ulasan|Judul", 1, 1, "Penjelas proses."],
      ["Konjungsi yang menandai hubungan sebab-akibat adalah…", "Kemudian|Sehingga|Selain itu|Tetapi", 1, 1, "Kausalitas."],
      ["Kalimat pasif sering dipakai dalam eksplanasi karena…", "Fokus pada proses, bukan pelaku|Lebih lucu|Agar teks lebih panjang|Wajib di semua teks", 0, 2, "Fokus proses."],
      ["Perbedaan eksplanasi dan eksposisi adalah…", "Eksplanasi menjelaskan proses fenomena, eksposisi meyakinkan dengan pendapat|Eksplanasi selalu fiksi|Eksposisi tanpa argumen|Keduanya sama", 0, 2, "Tujuan berbeda."],
      ["Judul berikut yang cocok untuk teks eksplanasi adalah…", "Proses Terjadinya Tsunami|Sebaiknya Sekolah Lima Hari|Kisah Abu Nawas|Surat Lamaran Kerja", 0, 1, "Fenomena alam."],
      ["Bagian ulasan dalam eksplanasi berisi…", "Data kelahiran|Komentar atau simpulan penulis|Dialog tokoh|Harga barang", 1, 2, "Interpretasi."],
      ["Konjungsi kronologis adalah…", "Karena|Setelah itu|Meskipun|Jika", 1, 1, "Urutan waktu."],
      ["Eksplanasi tentang tawuran pelajar termasuk fenomena…", "Alam|Sosial|Astronomi|Geologi", 1, 1, "Fenomena sosial."],
      ["Alat bantu visual yang sesuai untuk teks eksplanasi adalah…", "Diagram alur|Puisi|Pantun|Karikatur lelucon", 0, 2, "Alur proses."]
    ],
    p: [["Eksplanasi", "Eksposisi", "Eksplanasi menjelaskan proses fenomena; eksposisi mengemukakan pendapat untuk meyakinkan."], ["Konjungsi kausalitas", "Konjungsi kronologis", "Kausalitas menandai sebab-akibat (sehingga, akibatnya); kronologis menandai urutan waktu (kemudian, lalu)."], ["Fenomena alam", "Fenomena sosial", "Fenomena alam terjadi karena proses alam (gempa, hujan); fenomena sosial terjadi dalam masyarakat (urbanisasi, tawuran)."]],
    so: ["Kalimat berikut termasuk bagian…", "Identifikasi fenomena|Rangkaian kejadian|Ulasan", ["Gempa bumi adalah getaran di permukaan bumi akibat pelepasan energi.@0", "Banjir merupakan meluapnya air hingga menggenangi daratan.@0", "Lempeng bumi bergerak dan saling bertumbukan.@1", "Energi yang tertahan kemudian dilepaskan secara tiba-tiba.@1", "Air hujan tidak terserap karena tanah tertutup beton, sehingga mengalir ke sungai.@1", "Oleh karena itu, masyarakat perlu memahami mitigasi bencana.@2", "Dengan demikian, menjaga daerah resapan sangat penting.@2"]],
    t: ["Teks eksplanasi = Teks yang menjelaskan proses terjadinya fenomena", "Fenomena = Peristiwa atau gejala yang dapat diamati", "Identifikasi fenomena = Bagian pengenalan fenomena", "Rangkaian kejadian = Bagian penjelasan proses fenomena", "Ulasan = Bagian penutup berisi komentar atau simpulan", "Kausalitas = Hubungan sebab-akibat", "Kronologis = Urutan waktu", "Konjungsi kausalitas = Kata hubung sebab-akibat seperti sehingga dan akibatnya", "Konjungsi kronologis = Kata hubung urutan waktu seperti kemudian dan setelah itu", "Kalimat pasif = Kalimat yang subjeknya dikenai tindakan", "Istilah ilmiah = Kata khusus dalam bidang ilmu", "Diagram alur = Gambar urutan proses", "Interpretasi = Penafsiran atau tanggapan", "Fenomena sosial = Gejala yang terjadi dalam kehidupan masyarakat"]
  });

  A({
    id: "biceramah", title: "Ceramah", icon: "🎙️",
    tag: "Berbicara di depan umum untuk menyampaikan informasi dan pesan.",
    c: [
      ["Pengertian", "Ceramah adalah kegiatan berbicara di depan umum untuk menyampaikan informasi, pengetahuan, atau pesan tentang suatu topik. Ceramah bisa bertema agama, pendidikan, kesehatan, lingkungan, atau kebangsaan.", "Ceramah berbeda dari pidato: ceramah biasanya diikuti sesi tanya jawab."],
      ["Struktur", "(1) Pembukaan: salam, sapaan kepada hadirin, ungkapan syukur. (2) Isi: pengenalan isu, rangkaian argumen, dan contoh. (3) Penutup: simpulan, pesan/ajakan, permohonan maaf, dan salam penutup.", "Sapaan disusun dari yang paling dihormati, misalnya 'Yang terhormat Bapak Kepala Sekolah'."],
      ["Kaidah Kebahasaan", "Memakai kata sapaan (hadirin, Bapak, Ibu), kata ganti orang pertama (saya, kami) dan kedua (Anda), kata teknis sesuai tema, kalimat ajakan dan seruan, konjungsi kausalitas, serta kata rujukan (menurut, berdasarkan).", "Kalimat ajakan: 'Mari kita jaga kebersihan lingkungan.'"],
      ["Teknik Penyampaian", "Ada empat metode: naskah (membaca teks), menghafal, impromptu (spontan), dan ekstemporan (memakai kerangka/catatan kecil). Penceramah perlu memperhatikan lafal, intonasi, tempo, ekspresi, kontak mata, dan gerak tubuh.", "Metode ekstemporan paling dianjurkan karena luwes tetapi terarah."],
      ["Etika Penceramah", "Menguasai materi, sopan, tidak menyinggung SARA, menghargai waktu, serta menyesuaikan bahasa dengan pendengar. Isi ceramah harus dapat dipertanggungjawabkan kebenarannya.", "Menyimak ceramah juga menuntut sikap: mendengarkan dengan baik dan mencatat poin penting."]
    ],
    q: [
      ["Bagian ceramah yang berisi salam dan sapaan kepada hadirin adalah…", "Isi|Pembukaan|Penutup|Argumen", 1, 1, "Pembukaan."],
      ["Metode ceramah dengan bantuan kerangka/catatan kecil disebut…", "Naskah|Menghafal|Impromptu|Ekstemporan", 3, 2, "Ekstemporan."],
      ["Metode berbicara secara spontan tanpa persiapan disebut…", "Impromptu|Naskah|Ekstemporan|Menghafal", 0, 1, "Impromptu."],
      ["Kalimat 'Mari kita hemat energi mulai hari ini' merupakan kalimat…", "Ajakan|Tanya|Berita|Pasif", 0, 1, "Ajakan."],
      ["Perbedaan ceramah dengan pidato umumnya adalah…", "Ceramah diikuti sesi tanya jawab|Pidato selalu lucu|Ceramah tanpa salam|Pidato tidak memakai bahasa", 0, 2, "Interaksi tanya jawab."],
      ["Sapaan yang tepat untuk membuka ceramah di sekolah adalah…", "Woi teman-teman|Yang terhormat Bapak Kepala Sekolah|Hai bro|Sobat misqueen", 1, 1, "Santun dan berurutan."],
      ["Hal yang harus dihindari penceramah adalah…", "Kontak mata|Menyinggung SARA|Intonasi jelas|Menguasai materi", 1, 1, "Etika."],
      ["Bagian penutup ceramah berisi…", "Pengenalan isu|Simpulan, pesan, dan salam penutup|Daftar pustaka|Biodata", 1, 1, "Penutup."],
      ["Tinggi rendahnya nada saat berbicara disebut…", "Intonasi|Diksi|Tipografi|Rima", 0, 1, "Intonasi."],
      ["Kata 'hadirin' dalam ceramah termasuk…", "Kata sapaan|Kata kerja|Konjungsi|Kata sifat", 0, 1, "Sapaan."]
    ],
    p: [["Ceramah", "Pidato", "Ceramah menyampaikan pengetahuan dan biasanya ada tanya jawab; pidato bersifat satu arah dalam acara resmi."], ["Impromptu", "Ekstemporan", "Impromptu spontan tanpa persiapan; ekstemporan memakai kerangka catatan."], ["Intonasi", "Tempo", "Intonasi adalah tinggi rendah nada; tempo adalah cepat lambat bicara."]],
    so: ["Ungkapan berikut termasuk bagian ceramah…", "Pembukaan|Isi|Penutup", ["Assalamualaikum warahmatullahi wabarakatuh.@0", "Yang saya hormati Bapak dan Ibu guru.@0", "Puji syukur kita panjatkan ke hadirat Tuhan Yang Maha Esa.@0", "Menurut data KLHK, sampah plastik terus meningkat.@1", "Salah satu penyebabnya adalah kebiasaan memakai kantong sekali pakai.@1", "Demikian ceramah yang dapat saya sampaikan.@2", "Mohon maaf apabila ada kata yang kurang berkenan.@2", "Mari kita mulai dari diri sendiri.@2"]],
    t: ["Ceramah = Kegiatan berbicara di depan umum untuk menyampaikan informasi atau pesan", "Pembukaan = Bagian awal ceramah berisi salam dan sapaan", "Isi ceramah = Bagian inti berisi isu, argumen, dan contoh", "Penutup = Bagian akhir berisi simpulan, pesan, dan salam", "Metode naskah = Menyampaikan ceramah dengan membaca teks", "Metode menghafal = Menyampaikan ceramah dengan menghafal teks", "Impromptu = Berbicara spontan tanpa persiapan", "Ekstemporan = Berbicara dengan bantuan kerangka atau catatan", "Intonasi = Tinggi rendah nada bicara", "Tempo = Cepat lambatnya berbicara", "Artikulasi = Kejelasan pengucapan kata", "Kontak mata = Menatap pendengar untuk membangun perhatian", "Kalimat ajakan = Kalimat yang mengajak orang melakukan sesuatu", "Sapaan = Kata untuk menyapa pendengar"]
  });

  A({
    id: "bicerpen", title: "Cerpen", icon: "📖",
    tag: "Kisah fiksi singkat dengan satu konflik yang memikat.",
    c: [
      ["Pengertian", "Cerita pendek (cerpen) adalah prosa fiksi yang relatif singkat, berfokus pada satu konflik utama, dengan jumlah tokoh terbatas, dan dapat dibaca sekali duduk. Edgar Allan Poe menyebutnya cerita yang selesai dibaca dalam setengah sampai dua jam.", "Cerpenis Indonesia: A.A. Navis (Robohnya Surau Kami), Seno Gumira Ajidarma, Putu Wijaya, Hamsad Rangkuti."],
      ["Struktur", "Abstrak (gambaran singkat, opsional) → Orientasi (pengenalan tokoh dan latar) → Komplikasi (munculnya konflik hingga klimaks) → Evaluasi (konflik mengarah ke penyelesaian) → Resolusi (penyelesaian) → Koda (pesan/amanat, opsional).", "Klimaks adalah puncak ketegangan dalam komplikasi."],
      ["Unsur Intrinsik", "Tema, alur (maju, mundur/flashback, campuran), tokoh dan penokohan (protagonis, antagonis, tritagonis), latar (tempat, waktu, suasana), sudut pandang (orang pertama 'aku', orang ketiga 'dia'), gaya bahasa, dan amanat.", "Penokohan bisa langsung (analitik) atau tidak langsung (dramatik: lewat dialog, tindakan, atau pendapat tokoh lain)."],
      ["Kaidah Kebahasaan", "Memakai kalimat bermakna lampau, kata kerja material, kalimat langsung (dialog), kata sifat untuk menggambarkan tokoh dan latar, konjungsi temporal, serta majas.", "Kalimat langsung ditulis dalam tanda petik."],
      ["Nilai dalam Cerpen", "Cerpen mengandung nilai moral, sosial, budaya, religius, dan pendidikan. Pembaca dapat mengkritisi cerpen dengan menilai kelebihan dan kekurangan unsur intrinsiknya.", "Menulis cerpen dimulai dari ide, kerangka alur, pengembangan, lalu penyuntingan."]
    ],
    q: [
      ["Ciri cerpen adalah…", "Memiliki banyak konflik besar|Fokus pada satu konflik utama|Selalu nonfiksi|Lebih panjang dari novel", 1, 1, "Satu konflik."],
      ["Puncak ketegangan dalam cerpen disebut…", "Orientasi|Klimaks|Koda|Abstrak", 1, 1, "Klimaks."],
      ["Alur yang menceritakan masa lalu tokoh disebut alur…", "Maju|Mundur (flashback)|Lurus|Tunggal", 1, 1, "Flashback."],
      ["Tokoh yang menentang tokoh utama disebut…", "Protagonis|Antagonis|Tritagonis|Figuran", 1, 1, "Antagonis."],
      ["Penggambaran watak tokoh melalui dialog dan tindakan disebut teknik…", "Analitik (langsung)|Dramatik (tidak langsung)|Kronologis|Eksposisi", 1, 2, "Dramatik."],
      ["Sudut pandang orang pertama ditandai penggunaan kata…", "Dia, ia|Aku, saya|Mereka|Beliau", 1, 1, "Aku."],
      ["Cerpen 'Robohnya Surau Kami' ditulis oleh…", "A.A. Navis|Chairil Anwar|Pramoedya Ananta Toer|Taufiq Ismail", 0, 2, "Ali Akbar Navis, 1956."],
      ["Bagian cerpen yang berisi penyelesaian masalah adalah…", "Komplikasi|Resolusi|Orientasi|Abstrak", 1, 1, "Resolusi."],
      ["Latar suasana dalam cerpen menggambarkan…", "Tempat kejadian|Waktu kejadian|Keadaan perasaan atau situasi|Nama tokoh", 2, 2, "Suasana."],
      ["Pesan yang ingin disampaikan pengarang disebut…", "Tema|Amanat|Alur|Latar", 1, 1, "Amanat."]
    ],
    p: [["Protagonis", "Antagonis", "Protagonis tokoh utama (biasanya baik); antagonis penentangnya."], ["Penokohan analitik", "Penokohan dramatik", "Analitik: watak dijelaskan langsung oleh pengarang; dramatik: tersirat lewat dialog, tindakan, atau tanggapan tokoh lain."], ["Tema", "Amanat", "Tema gagasan pokok cerita; amanat pesan moral yang ingin disampaikan."]],
    so: ["Kutipan berikut menunjukkan…", "Penokohan langsung|Penokohan tidak langsung", ["Pak Darto adalah lelaki yang sangat dermawan.@0", "Rina gadis yang pemalu dan pendiam.@0", "Ia terkenal pemarah di kampungnya.@0", "Setiap pagi Pak Darto membagikan nasi bungkus kepada pemulung.@1", "'Ah, biar saja, aku tidak peduli,' kata Bayu sambil membanting pintu.@1", "Para tetangga sering memuji kebaikan hati Bu Siti.@1", "Rina menunduk dan wajahnya memerah ketika dipanggil ke depan kelas.@1"]],
    t: ["Cerpen = Prosa fiksi singkat yang berfokus pada satu konflik", "Orientasi = Bagian pengenalan tokoh dan latar", "Komplikasi = Bagian munculnya konflik hingga klimaks", "Klimaks = Puncak ketegangan cerita", "Resolusi = Bagian penyelesaian konflik", "Koda = Bagian akhir berisi pesan atau amanat", "Alur campuran = Alur yang menggabungkan maju dan mundur", "Protagonis = Tokoh utama yang biasanya berwatak baik", "Antagonis = Tokoh penentang tokoh utama", "Tritagonis = Tokoh penengah antara protagonis dan antagonis", "Sudut pandang = Posisi pengarang dalam menceritakan kisah", "Penokohan = Cara pengarang menggambarkan watak tokoh", "Latar = Keterangan tempat, waktu, dan suasana cerita", "Amanat = Pesan moral dalam cerita"]
  });

  A({
    id: "biproposal", title: "Proposal", icon: "📋",
    tag: "Rencana kegiatan atau penelitian yang meyakinkan untuk disetujui.",
    c: [
      ["Pengertian", "Proposal adalah rencana kegiatan yang disusun secara sistematis dan diajukan kepada pihak tertentu untuk mendapatkan persetujuan, izin, atau dukungan dana. Jenisnya: proposal kegiatan, proposal penelitian, dan proposal usaha/bisnis.", "Proposal yang baik bersifat persuasif, logis, dan realistis."],
      ["Struktur Proposal Kegiatan", "Judul/nama kegiatan → latar belakang → tujuan → bentuk/tema kegiatan → sasaran/peserta → waktu dan tempat → susunan panitia → rincian anggaran → penutup → lembar pengesahan dan lampiran.", "Anggaran harus rinci dan masuk akal agar dipercaya pemberi dana."],
      ["Struktur Proposal Penelitian", "Judul → latar belakang masalah → rumusan masalah → tujuan penelitian → manfaat penelitian → landasan teori/kajian pustaka → metode penelitian (populasi, sampel, teknik pengumpulan dan analisis data) → jadwal → daftar pustaka.", "Rumusan masalah ditulis dalam kalimat tanya."],
      ["Kaidah Kebahasaan", "Memakai bahasa baku, istilah teknis, kalimat futuristik (akan dilaksanakan), kata kerja perintah dalam bentuk ajakan halus, konjungsi kausalitas, dan kalimat persuasif. Data disajikan secara jelas.", "Kalimat futuristik menunjukkan rencana di masa depan."],
      ["Ciri Proposal yang Baik", "Tujuan jelas dan terukur, latar belakang meyakinkan, anggaran rinci, jadwal realistis, dan bahasa santun. Proposal ditandatangani ketua panitia dan disahkan pihak berwenang.", "Lembar pengesahan menunjukkan proposal sah dan diketahui pihak terkait."]
    ],
    q: [
      ["Proposal disusun untuk…", "Menghibur pembaca|Mendapatkan persetujuan atau dukungan atas rencana|Menceritakan pengalaman|Mengkritik pemerintah", 1, 1, "Rencana kegiatan."],
      ["Bagian proposal yang berisi alasan kegiatan perlu dilakukan adalah…", "Anggaran|Latar belakang|Susunan panitia|Lampiran", 1, 1, "Latar belakang."],
      ["Rumusan masalah dalam proposal penelitian ditulis dalam bentuk…", "Kalimat perintah|Kalimat tanya|Puisi|Tabel", 1, 2, "Kalimat tanya."],
      ["Kalimat 'Kegiatan ini akan dilaksanakan pada 12 Mei' menunjukkan kalimat…", "Futuristik|Lampau|Retoris|Seru", 0, 1, "Masa depan."],
      ["Bagian yang menjelaskan teknik pengumpulan data adalah…", "Metode penelitian|Latar belakang|Penutup|Judul", 0, 2, "Metode."],
      ["Anggaran dalam proposal sebaiknya…", "Dibulatkan tanpa rincian|Rinci dan realistis|Dirahasiakan|Ditulis sesukanya", 1, 1, "Rinci."],
      ["Bagian yang ditandatangani pihak berwenang sebagai tanda sah adalah…", "Lembar pengesahan|Latar belakang|Lampiran|Tujuan", 0, 2, "Pengesahan."],
      ["Jenis proposal untuk mendapatkan modal usaha disebut proposal…", "Penelitian|Bisnis/usaha|Kegiatan sekolah|Skripsi", 1, 1, "Bisnis."],
      ["Landasan teori dalam proposal penelitian berisi…", "Rincian dana|Teori dan penelitian terdahulu yang relevan|Daftar panitia|Jadwal acara", 1, 2, "Kajian pustaka."],
      ["Ciri bahasa proposal adalah…", "Bahasa gaul|Bahasa baku dan persuasif|Bahasa puitis|Bahasa daerah", 1, 1, "Baku."]
    ],
    p: [["Proposal kegiatan", "Proposal penelitian", "Proposal kegiatan merencanakan acara (ada panitia dan anggaran); proposal penelitian merencanakan riset (ada rumusan masalah dan metode)."], ["Latar belakang", "Tujuan", "Latar belakang menjelaskan alasan; tujuan menyebutkan hasil yang ingin dicapai."], ["Proposal", "Laporan", "Proposal disusun sebelum kegiatan; laporan disusun setelah kegiatan selesai."]],
    so: ["Isi berikut tercantum pada bagian…", "Latar belakang|Anggaran|Waktu dan tempat", ["Minat baca siswa di sekolah kami masih rendah.@0", "Banyak sampah plastik menumpuk di kantin sekolah.@0", "Konsumsi peserta: 100 × Rp15.000 = Rp1.500.000.@1", "Sewa sound system Rp750.000.@1", "Cetak spanduk 2 buah Rp200.000.@1", "Sabtu, 15 Juni 2026, pukul 08.00–12.00 WIB.@2", "Aula SMA Negeri 1 Harapan.@2"]],
    t: ["Proposal = Rencana kegiatan yang diajukan untuk mendapat persetujuan", "Latar belakang = Bagian yang menjelaskan alasan kegiatan atau penelitian", "Rumusan masalah = Pertanyaan yang akan dijawab dalam penelitian", "Tujuan = Hasil yang ingin dicapai", "Manfaat = Kegunaan kegiatan atau penelitian", "Metode penelitian = Cara mengumpulkan dan menganalisis data", "Landasan teori = Kajian teori yang mendasari penelitian", "Anggaran = Rincian biaya kegiatan", "Lembar pengesahan = Halaman tanda tangan pihak berwenang", "Kalimat futuristik = Kalimat yang menyatakan rencana masa depan", "Populasi = Seluruh objek penelitian", "Sampel = Sebagian populasi yang diteliti", "Lampiran = Dokumen pendukung di bagian akhir", "Sasaran = Pihak yang dituju oleh kegiatan"]
  });

  A({
    id: "biilmiah", title: "Karya Ilmiah", icon: "🎓",
    tag: "Menulis hasil penelitian dengan sistematis, objektif, dan jujur.",
    c: [
      ["Pengertian & Jenis", "Karya ilmiah adalah tulisan yang menyajikan fakta dan hasil penelitian dengan metode ilmiah, sistematis, objektif, dan memakai bahasa baku. Jenisnya: makalah, artikel ilmiah, laporan penelitian, skripsi (S1), tesis (S2), dan disertasi (S3).", "Karya ilmiah populer memakai bahasa lebih ringan untuk masyarakat umum."],
      ["Struktur", "Bagian awal: judul, kata pengantar, daftar isi, abstrak. Bagian inti: pendahuluan (latar belakang, rumusan masalah, tujuan, manfaat), kajian teori, metode, hasil dan pembahasan, simpulan dan saran. Bagian akhir: daftar pustaka dan lampiran.", "Abstrak adalah ringkasan seluruh isi penelitian, biasanya 150–250 kata."],
      ["Kaidah Kebahasaan", "Bahasa baku dan lugas, kalimat efektif, istilah ilmiah, kalimat pasif, kata ganti 'penulis/peneliti' (bukan 'saya'), konjungsi yang logis, dan kutipan yang jelas sumbernya.", "Menghindari kata bermakna ganda dan bahasa emosional."],
      ["Kutipan & Daftar Pustaka", "Kutipan langsung menyalin kata-kata sumber persis (dengan tanda petik); kutipan tidak langsung meringkas dengan kata sendiri. Semua sumber dicantumkan di daftar pustaka, disusun alfabetis berdasarkan nama belakang penulis.", "Mengambil karya orang lain tanpa menyebut sumber disebut plagiarisme."],
      ["Langkah Penelitian", "Menentukan masalah → merumuskan hipotesis → mengumpulkan data (observasi, wawancara, angket, studi pustaka) → menganalisis data → menarik simpulan → menulis laporan.", "Hipotesis adalah dugaan sementara yang akan diuji."]
    ],
    q: [
      ["Ringkasan seluruh isi karya ilmiah di bagian awal disebut…", "Kata pengantar|Abstrak|Lampiran|Daftar isi", 1, 1, "Abstrak."],
      ["Karya ilmiah untuk jenjang S1 disebut…", "Tesis|Disertasi|Skripsi|Makalah", 2, 1, "Skripsi."],
      ["Mengambil karya orang lain tanpa menyebut sumber disebut…", "Parafrasa|Plagiarisme|Resensi|Abstraksi", 1, 1, "Plagiat."],
      ["Dugaan sementara dalam penelitian disebut…", "Simpulan|Hipotesis|Abstrak|Teori", 1, 1, "Hipotesis."],
      ["Daftar pustaka disusun berdasarkan…", "Tahun terbit|Abjad nama belakang penulis|Tebal buku|Warna sampul", 1, 2, "Alfabetis."],
      ["Kutipan yang meringkas pendapat sumber dengan kata sendiri disebut kutipan…", "Langsung|Tidak langsung|Panjang|Asli", 1, 2, "Tidak langsung."],
      ["Ciri bahasa karya ilmiah adalah…", "Emosional dan berbunga|Baku, lugas, dan objektif|Penuh singkatan gaul|Puitis", 1, 1, "Baku dan objektif."],
      ["Bagian karya ilmiah yang memuat jawaban atas rumusan masalah adalah…", "Latar belakang|Simpulan|Kata pengantar|Lampiran", 1, 2, "Simpulan."],
      ["Teknik pengumpulan data dengan memberikan daftar pertanyaan tertulis disebut…", "Wawancara|Angket/kuesioner|Observasi|Studi pustaka", 1, 2, "Angket."],
      ["Karya ilmiah untuk jenjang S3 disebut…", "Skripsi|Tesis|Disertasi|Makalah", 2, 1, "Disertasi."]
    ],
    p: [["Kutipan langsung", "Kutipan tidak langsung", "Langsung menyalin persis dengan tanda petik; tidak langsung meringkas dengan kata sendiri."], ["Skripsi", "Tesis", "Skripsi karya ilmiah S1; tesis karya ilmiah S2; disertasi S3."], ["Hipotesis", "Simpulan", "Hipotesis dugaan sementara sebelum diuji; simpulan jawaban akhir setelah data dianalisis."]],
    so: ["Bagian ini termasuk…", "Bagian awal|Bagian inti|Bagian akhir", ["Kata pengantar@0", "Daftar isi@0", "Abstrak@0", "Latar belakang masalah@1", "Hasil dan pembahasan@1", "Metode penelitian@1", "Daftar pustaka@2", "Lampiran angket@2"]],
    t: ["Karya ilmiah = Tulisan hasil penelitian yang disusun dengan metode ilmiah", "Abstrak = Ringkasan seluruh isi karya ilmiah", "Makalah = Karya tulis ilmiah singkat tentang suatu masalah", "Skripsi = Karya ilmiah syarat kelulusan S1", "Tesis = Karya ilmiah syarat kelulusan S2", "Disertasi = Karya ilmiah syarat kelulusan S3", "Hipotesis = Dugaan sementara yang akan diuji", "Plagiarisme = Mengambil karya orang lain tanpa menyebut sumber", "Kutipan langsung = Kutipan yang menyalin persis kata-kata sumber", "Kutipan tidak langsung = Kutipan yang meringkas dengan kata sendiri", "Daftar pustaka = Daftar sumber rujukan yang disusun alfabetis", "Angket = Daftar pertanyaan tertulis untuk responden", "Metode ilmiah = Langkah sistematis untuk memperoleh pengetahuan", "Objektif = Berdasarkan fakta tanpa memihak"]
  });

  A({
    id: "biresensi", title: "Resensi", icon: "📚",
    tag: "Menilai kelebihan dan kekurangan buku atau film secara adil.",
    c: [
      ["Pengertian", "Resensi (ulasan) adalah tulisan yang menilai sebuah karya, seperti buku, film, atau musik, dengan memaparkan identitas, isi, kelebihan, dan kekurangannya. Tujuannya memberi pertimbangan kepada pembaca apakah karya itu layak dinikmati.", "Kata resensi berasal dari bahasa Latin 'revidere/recensere' yang berarti melihat kembali."],
      ["Struktur", "(1) Identitas karya: judul, penulis/sutradara, penerbit, tahun, tebal halaman/durasi, harga. (2) Orientasi/pendahuluan: gambaran umum karya atau pengarang. (3) Sinopsis/ringkasan isi. (4) Analisis/evaluasi: kelebihan dan kekurangan. (5) Rekomendasi/penilaian akhir: layak dibaca siapa.", "Identitas buku juga sering mencantumkan ISBN."],
      ["Kaidah Kebahasaan", "Memakai konjungsi penerang (bahwa, yaitu, yakni), konjungsi temporal dan penyebab, kalimat evaluatif (menilai), kata sifat (menarik, membosankan), serta kalimat saran.", "Kalimat evaluatif: 'Alurnya runtut sehingga mudah diikuti.'"],
      ["Sikap Peresensi", "Objektif dan adil: menilai berdasarkan bukti dari karya, tidak hanya memuji atau menjatuhkan. Peresensi harus membaca/menonton karya secara utuh.", "Resensi berbeda dari sinopsis: sinopsis hanya ringkasan, resensi memuat penilaian."],
      ["Tujuan Resensi", "Memberi informasi tentang karya, membantu pembaca memilih, memberi masukan kepada pengarang, dan mempromosikan karya yang bermutu.", "Resensi dimuat di koran, majalah, blog, dan media sosial."]
    ],
    q: [
      ["Resensi berisi…", "Hanya ringkasan cerita|Identitas, isi, kelebihan, dan kekurangan karya|Biografi pengarang saja|Daftar harga buku", 1, 1, "Penilaian karya."],
      ["Perbedaan resensi dan sinopsis adalah…", "Resensi memuat penilaian, sinopsis hanya ringkasan|Sinopsis lebih panjang|Resensi tanpa isi cerita|Keduanya sama", 0, 2, "Penilaian."],
      ["Bagian resensi yang berisi judul, penulis, dan penerbit disebut…", "Sinopsis|Identitas karya|Evaluasi|Rekomendasi", 1, 1, "Identitas."],
      ["Kalimat 'Buku ini cocok dibaca remaja yang ingin belajar menulis' termasuk bagian…", "Identitas|Rekomendasi|Orientasi|Sinopsis", 1, 2, "Rekomendasi."],
      ["Sikap peresensi yang tepat adalah…", "Hanya memuji|Objektif dan adil|Menjatuhkan karya|Tidak membaca karya utuh", 1, 1, "Objektif."],
      ["Konjungsi penerang adalah…", "Bahwa, yaitu|Karena, sebab|Lalu, kemudian|Tetapi, namun", 0, 2, "Penjelas."],
      ["Kalimat yang berisi penilaian kelebihan karya adalah…", "Buku ini terbit tahun 2020.|Bahasanya lugas sehingga mudah dipahami.|Penulisnya lahir di Medan.|Tebal buku 300 halaman.", 1, 2, "Evaluatif."],
      ["Kode unik internasional untuk buku disebut…", "ISSN|ISBN|NIK|NPWP", 1, 2, "International Standard Book Number."],
      ["Salah satu tujuan resensi adalah…", "Memberi masukan kepada pengarang|Melarang orang membaca|Menyalin isi buku|Menjual buku bajakan", 0, 1, "Masukan."],
      ["Karya yang dapat diresensi meliputi…", "Buku saja|Buku, film, dan musik|Hanya film|Hanya artikel", 1, 1, "Berbagai karya."]
    ],
    p: [["Resensi", "Sinopsis", "Resensi memuat penilaian karya; sinopsis hanya ringkasan isi."], ["Kelebihan", "Kekurangan", "Kelebihan menunjukkan keunggulan karya; kekurangan menunjukkan kelemahannya; keduanya perlu disertai bukti."], ["Identitas karya", "Rekomendasi", "Identitas memuat data karya; rekomendasi memuat saran untuk pembaca."]],
    so: ["Kalimat ini termasuk bagian resensi…", "Identitas|Evaluasi|Rekomendasi", ["Judul: Laskar Pelangi; Penulis: Andrea Hirata.@0", "Penerbit: Bentang Pustaka, 2005, 529 halaman.@0", "Alur ceritanya runtut dan penuh kejutan.@1", "Sayangnya, banyak istilah asing tanpa penjelasan.@1", "Sampulnya menarik, tetapi ukuran hurufnya terlalu kecil.@1", "Buku ini layak dibaca pelajar dan guru.@2", "Film ini direkomendasikan untuk ditonton bersama keluarga.@2"]],
    t: ["Resensi = Tulisan yang menilai kelebihan dan kekurangan suatu karya", "Peresensi = Orang yang menulis resensi", "Identitas karya = Data karya seperti judul, pengarang, dan penerbit", "Sinopsis = Ringkasan isi cerita", "Evaluasi = Penilaian terhadap kelebihan dan kekurangan karya", "Rekomendasi = Saran tentang kelayakan karya bagi pembaca", "Orientasi = Gambaran umum karya di awal resensi", "ISBN = Nomor standar internasional untuk buku", "Konjungsi penerang = Kata hubung penjelas seperti bahwa dan yaitu", "Kalimat evaluatif = Kalimat yang berisi penilaian", "Objektif = Menilai berdasarkan bukti tanpa memihak", "Ulasan = Nama lain resensi", "Kelebihan = Keunggulan karya", "Kekurangan = Kelemahan karya"]
  });

  A({
    id: "bidrama", title: "Drama", icon: "🎭",
    tag: "Karya sastra yang dipentaskan lewat dialog dan laku.",
    c: [
      ["Pengertian", "Drama adalah karya sastra yang menggambarkan kehidupan melalui dialog dan gerak (laku) para tokoh, dan ditulis untuk dipentaskan. Kata drama berasal dari bahasa Yunani 'draomai' yang berarti berbuat atau bertindak.", "Naskah drama disebut juga teks drama; pementasannya disebut teater."],
      ["Struktur", "Prolog (pengantar) → Orientasi (pengenalan tokoh dan latar) → Komplikasi (konflik muncul) → Klimaks (puncak konflik) → Resolusi (penyelesaian) → Epilog (penutup/pesan). Drama dibagi atas babak dan adegan.", "Babak adalah bagian besar drama; adegan adalah bagian babak yang ditandai pergantian tokoh."],
      ["Unsur Naskah", "Dialog (percakapan antartokoh), prolog, epilog, monolog (tokoh berbicara sendiri), dan petunjuk lakuan/teks samping (keterangan gerak, ekspresi, dan suasana, biasanya ditulis dalam kurung dan dicetak miring).", "Kramagung adalah istilah lain untuk petunjuk lakuan."],
      ["Unsur Pementasan", "Naskah, sutradara, pemain (aktor), panggung, tata rias, tata busana, tata cahaya, tata suara/musik, properti, dan penonton. Sutradara memimpin dan menafsirkan naskah.", "Latihan pementasan meliputi olah tubuh, olah vokal, dan penghayatan (olah rasa)."],
      ["Jenis Drama", "Berdasarkan isi: tragedi (sedih), komedi (lucu), tragikomedi (campuran), melodrama (sentimental), dan opera (dinyanyikan). Ada pula drama tradisional Indonesia: ketoprak, lenong, ludruk, wayang orang, dan randai.", "Lenong berasal dari Betawi; ludruk dari Jawa Timur; randai dari Minangkabau."]
    ],
    q: [
      ["Kata drama berasal dari bahasa Yunani 'draomai' yang berarti…", "Bernyanyi|Berbuat atau bertindak|Menari|Menangis", 1, 1, "Berbuat."],
      ["Keterangan gerak dan ekspresi pemain dalam naskah disebut…", "Dialog|Petunjuk lakuan|Prolog|Epilog", 1, 1, "Teks samping/kramagung."],
      ["Drama yang berakhir sedih disebut…", "Komedi|Tragedi|Opera|Lenong", 1, 1, "Tragedi."],
      ["Tokoh berbicara seorang diri dalam drama disebut…", "Dialog|Monolog|Prolog|Epilog", 1, 1, "Monolog."],
      ["Orang yang memimpin dan menafsirkan naskah dalam pementasan adalah…", "Penulis naskah|Sutradara|Penonton|Penata rias", 1, 1, "Sutradara."],
      ["Drama tradisional dari Betawi adalah…", "Ludruk|Lenong|Randai|Ketoprak", 1, 2, "Betawi."],
      ["Bagian pembuka drama berupa pengantar disebut…", "Epilog|Prolog|Klimaks|Resolusi", 1, 1, "Prolog."],
      ["Drama yang menggabungkan unsur sedih dan lucu disebut…", "Tragikomedi|Melodrama|Opera|Tragedi", 0, 2, "Campuran."],
      ["Latihan pengaturan suara dalam pementasan disebut olah…", "Tubuh|Vokal|Rasa|Panggung", 1, 1, "Vokal."],
      ["Bagian drama yang ditandai pergantian tokoh di panggung disebut…", "Babak|Adegan|Prolog|Naskah", 1, 2, "Adegan."]
    ],
    p: [["Prolog", "Epilog", "Prolog pengantar di awal drama; epilog penutup berisi pesan di akhir."], ["Dialog", "Monolog", "Dialog percakapan antartokoh; monolog tokoh berbicara sendiri."], ["Babak", "Adegan", "Babak bagian besar drama (ditandai perubahan latar); adegan bagian babak (ditandai pergantian tokoh)."]],
    so: ["Jenis drama berdasarkan isi…", "Tragedi|Komedi|Drama tradisional", ["Kisah cinta yang berakhir dengan kematian tokoh utama@0", "Romeo dan Juliet karya Shakespeare@0", "Lakon penuh salah paham yang mengundang tawa@1", "Tokoh licik yang selalu gagal dengan cara lucu@1", "Lenong Betawi@2", "Ludruk Jawa Timur@2", "Randai Minangkabau@2"]],
    t: ["Drama = Karya sastra yang menggambarkan kehidupan melalui dialog dan laku untuk dipentaskan", "Dialog = Percakapan antartokoh", "Monolog = Tokoh berbicara seorang diri", "Prolog = Pengantar di awal drama", "Epilog = Penutup di akhir drama", "Petunjuk lakuan = Keterangan gerak dan ekspresi dalam naskah", "Babak = Bagian besar dalam drama", "Adegan = Bagian babak yang ditandai pergantian tokoh", "Sutradara = Pemimpin pementasan drama", "Tragedi = Drama yang berakhir sedih", "Komedi = Drama lucu", "Tragikomedi = Drama campuran sedih dan lucu", "Properti = Perlengkapan yang dipakai di panggung", "Lenong = Drama tradisional Betawi"]
  });

  /* ── KELAS 12 ─────────────────────────────────────── */
  A({
    id: "bisurat", title: "Surat Lamaran Pekerjaan", icon: "✉️",
    tag: "Menulis surat resmi untuk melamar pekerjaan dengan meyakinkan.",
    c: [
      ["Pengertian", "Surat lamaran pekerjaan adalah surat resmi yang ditulis pencari kerja untuk mengajukan permohonan bekerja di sebuah instansi atau perusahaan. Surat ini menjadi kesan pertama pelamar bagi pemberi kerja.", "Surat lamaran biasanya dilengkapi daftar riwayat hidup (CV)."],
      ["Struktur", "(1) Tempat dan tanggal surat. (2) Lampiran dan perihal. (3) Alamat tujuan. (4) Salam pembuka. (5) Pembuka (sumber informasi lowongan). (6) Isi: identitas pelamar, posisi yang dilamar, kualifikasi. (7) Daftar lampiran. (8) Penutup dan harapan. (9) Salam penutup dan tanda tangan/nama jelas.", "Salam pembuka baku: 'Dengan hormat,' (huruf awal kapital, diikuti koma)."],
      ["Kaidah Kebahasaan", "Bahasa baku, santun, lugas, dan meyakinkan; memakai kata sapaan resmi (Bapak/Ibu), kalimat persuasif tentang kemampuan diri, dan ejaan yang benar. Hindari singkatan tidak baku dan bahasa berlebihan.", "Penulisan tanggal: 'Jakarta, 12 Juni 2026' (tanpa titik di akhir)."],
      ["Lampiran", "Lampiran umum: daftar riwayat hidup, fotokopi ijazah dan transkrip, fotokopi KTP, pasfoto, sertifikat keahlian, dan surat keterangan sehat atau SKCK sesuai syarat.", "Jumlah lampiran ditulis di bagian lampiran surat, misalnya 'Lampiran: 5 berkas'."],
      ["Daftar Riwayat Hidup", "CV memuat data pribadi, riwayat pendidikan, pengalaman organisasi dan kerja, keahlian, prestasi, dan kontak. CV yang baik singkat (1–2 halaman), jujur, dan rapi.", "Kini banyak lamaran dikirim melalui surel; tetap gunakan bahasa resmi."]
    ],
    q: [
      ["Salam pembuka yang baku dalam surat lamaran adalah…", "Hai Bapak,|Dengan hormat,|Halo HRD|Salam kenal", 1, 1, "Dengan hormat,"],
      ["Penulisan tanggal surat yang benar adalah…", "Jakarta, 12 Juni 2026|Jakarta 12-06-2026.|jakarta, 12 juni 2026|Jakarta, Tgl 12 Juni 2026.", 0, 2, "Kota, tanggal bulan tahun."],
      ["Dokumen yang memuat data pribadi, pendidikan, dan pengalaman pelamar disebut…", "Surat kuasa|Daftar riwayat hidup|Proposal|Notulen", 1, 1, "CV."],
      ["Bagian surat yang menunjukkan pokok isi surat disebut…", "Lampiran|Perihal|Salam penutup|Alamat", 1, 1, "Perihal."],
      ["Bahasa surat lamaran sebaiknya…", "Gaul dan santai|Baku, santun, dan meyakinkan|Penuh singkatan|Puitis", 1, 1, "Baku."],
      ["Bagian pembuka surat lamaran biasanya berisi…", "Sumber informasi lowongan|Daftar gaji|Biodata orang tua|Jadwal kerja", 0, 2, "Informasi lowongan."],
      ["Kalimat yang meyakinkan dalam surat lamaran adalah…", "Saya terpaksa melamar karena menganggur.|Saya mampu mengoperasikan Microsoft Office dan berpengalaman sebagai sekretaris OSIS.|Gaji saya harus tinggi.|Terserah Bapak saja.", 1, 2, "Kualifikasi."],
      ["Penulisan salam penutup yang tepat adalah…", "Hormat saya,|hormat saya.|HORMAT SAYA|Hormat Saya:", 0, 2, "Hormat saya,"],
      ["Lampiran yang menunjukkan riwayat pendidikan adalah…", "Fotokopi ijazah|Pasfoto|KTP|SKCK", 0, 1, "Ijazah."],
      ["Isi surat lamaran yang menyebutkan kemampuan pelamar disebut…", "Kualifikasi|Perihal|Alamat|Tanggal", 0, 1, "Kualifikasi."]
    ],
    p: [["Surat lamaran", "Daftar riwayat hidup", "Surat lamaran memohon pekerjaan; daftar riwayat hidup merinci data diri dan pengalaman."], ["Perihal", "Lampiran", "Perihal menyebut pokok surat; lampiran menyebut jumlah dokumen yang disertakan."], ["Surat resmi", "Surat pribadi", "Surat resmi memakai bahasa baku dan format tetap; surat pribadi lebih bebas dan akrab."]],
    so: ["Unsur berikut termasuk…", "Bagian awal surat|Isi surat|Bagian akhir surat", ["Bandung, 3 Maret 2026@0", "Perihal: Lamaran Pekerjaan@0", "Yth. Manajer HRD PT Maju Jaya@0", "Saya bermaksud melamar posisi staf administrasi.@1", "Saya lulusan SMA dan menguasai aplikasi perkantoran.@1", "Atas perhatian Bapak, saya ucapkan terima kasih.@2", "Hormat saya,@2"]],
    t: ["Surat lamaran pekerjaan = Surat resmi untuk mengajukan permohonan bekerja", "Daftar riwayat hidup = Dokumen berisi data diri, pendidikan, dan pengalaman", "Perihal = Pokok isi surat", "Lampiran = Dokumen yang disertakan bersama surat", "Salam pembuka = Ucapan pembuka surat seperti dengan hormat", "Salam penutup = Ucapan penutup surat seperti hormat saya", "Kualifikasi = Kemampuan dan syarat yang dimiliki pelamar", "Instansi = Lembaga atau badan pemerintah maupun swasta", "HRD = Bagian pengelolaan sumber daya manusia di perusahaan", "Surat resmi = Surat dengan format dan bahasa baku", "Bahasa baku = Bahasa yang sesuai kaidah", "Lowongan = Posisi pekerjaan yang tersedia", "Portofolio = Kumpulan bukti karya dan pengalaman", "Pasfoto = Foto resmi untuk dokumen"]
  });

  A({
    id: "bisejarah", title: "Teks Cerita Sejarah", icon: "🏛️",
    tag: "Mengisahkan peristiwa masa lalu berdasarkan fakta sejarah.",
    c: [
      ["Pengertian", "Teks cerita sejarah menceritakan peristiwa masa lalu secara kronologis berdasarkan fakta. Bentuknya bisa nonfiksi (laporan sejarah, biografi tokoh) atau fiksi sejarah (novel sejarah) yang memadukan fakta dengan imajinasi.", "Contoh novel sejarah: 'Bumi Manusia' karya Pramoedya Ananta Toer, 'Gajah Mada' karya Langit Kresna Hariadi."],
      ["Struktur", "(1) Orientasi: pengenalan latar, tokoh, dan peristiwa awal. (2) Rangkaian peristiwa/pengungkapan: urutan kejadian secara kronologis. (3) Reorientasi: penutup berisi simpulan atau pandangan penulis (opsional).", "Pada novel sejarah, strukturnya mirip cerpen: orientasi, komplikasi, resolusi, koda."],
      ["Kaidah Kebahasaan", "Kalimat bermakna lampau, konjungsi temporal (sejak, setelah itu, pada akhirnya), kata kerja material, kata ganti orang ketiga, istilah sejarah, keterangan waktu dan tempat yang jelas, serta kalimat langsung pada novel sejarah.", "Keterangan waktu: 'Pada 10 November 1945, di Surabaya…'"],
      ["Fakta dan Fiksi", "Cerita sejarah nonfiksi harus sesuai fakta dan sumber (arsip, saksi, dokumen). Novel sejarah boleh menambahkan tokoh dan dialog rekaan, tetapi peristiwa pokok sejarahnya tetap faktual.", "Pembaca perlu membedakan unsur fakta dan unsur imajinasi."],
      ["Nilai", "Cerita sejarah menanamkan nilai nasionalisme, kepahlawanan, rela berkorban, persatuan, dan pelajaran dari kesalahan masa lalu.", "Ungkapan Bung Karno: 'Jas Merah' (jangan sekali-kali melupakan sejarah)."]
    ],
    q: [
      ["Teks cerita sejarah disusun secara…", "Acak|Kronologis|Alfabetis|Berdasarkan tokoh terpopuler", 1, 1, "Urut waktu."],
      ["Novel 'Bumi Manusia' ditulis oleh…", "Pramoedya Ananta Toer|Andrea Hirata|Chairil Anwar|A.A. Navis", 0, 1, "Tetralogi Buru."],
      ["Ciri novel sejarah adalah…", "Seluruhnya rekaan|Memadukan fakta sejarah dengan imajinasi|Tidak memiliki tokoh|Berisi data statistik", 1, 2, "Fakta + fiksi."],
      ["Bagian penutup teks cerita sejarah yang bersifat opsional disebut…", "Orientasi|Reorientasi|Komplikasi|Klimaks", 1, 1, "Reorientasi."],
      ["Kata 'sejak', 'setelah itu', dan 'pada akhirnya' termasuk…", "Konjungsi temporal|Konjungsi kausal|Kata sifat|Kata seru", 0, 1, "Waktu."],
      ["Ungkapan 'Jas Merah' dari Bung Karno bermakna…", "Jangan lupa memakai jas merah|Jangan sekali-kali melupakan sejarah|Jadilah pahlawan|Bela negara", 1, 1, "Pidato 1966."],
      ["Sumber yang paling tepat untuk menulis cerita sejarah nonfiksi adalah…", "Mimpi penulis|Arsip, dokumen, dan kesaksian pelaku|Cerita sinetron|Komentar media sosial", 1, 1, "Sumber sejarah."],
      ["Nilai yang dapat diambil dari cerita Pertempuran 10 November adalah…", "Kepahlawanan dan rela berkorban|Kesombongan|Individualisme|Konsumerisme", 0, 1, "Hari Pahlawan."],
      ["Bagian teks yang berisi urutan peristiwa disebut…", "Rangkaian peristiwa|Abstrak|Koda|Penegasan ulang", 0, 1, "Inti teks."],
      ["Dalam novel sejarah, unsur yang boleh direka adalah…", "Tahun peristiwa besar|Dialog dan tokoh pendamping|Nama presiden pertama|Tempat proklamasi", 1, 2, "Imajinasi pendukung."]
    ],
    p: [["Cerita sejarah nonfiksi", "Novel sejarah", "Nonfiksi sepenuhnya faktual; novel sejarah memadukan fakta dengan tokoh dan dialog rekaan."], ["Orientasi", "Reorientasi", "Orientasi mengenalkan latar peristiwa; reorientasi menutup dengan simpulan."], ["Fakta sejarah", "Imajinasi pengarang", "Fakta dapat dibuktikan dengan sumber; imajinasi adalah tambahan rekaan untuk menghidupkan cerita."]],
    so: ["Unsur ini termasuk fakta sejarah atau rekaan pengarang (dalam novel sejarah)?", "Fakta sejarah|Rekaan", ["Proklamasi dibacakan di Jalan Pegangsaan Timur 56.@0", "Pertempuran Surabaya terjadi 10 November 1945.@0", "Sumpah Pemuda diikrarkan 28 Oktober 1928.@0", "Percakapan pribadi seorang prajurit dengan ibunya sebelum perang.@1", "Tokoh gadis penjual kue yang menyelundupkan surat.@1", "Mimpi sang tokoh tentang kemerdekaan.@1"]],
    t: ["Teks cerita sejarah = Teks yang menceritakan peristiwa masa lalu berdasarkan fakta", "Novel sejarah = Novel yang memadukan fakta sejarah dengan imajinasi", "Kronologis = Tersusun menurut urutan waktu", "Orientasi = Bagian pengenalan latar dan tokoh", "Reorientasi = Bagian penutup berisi simpulan", "Fakta sejarah = Peristiwa masa lalu yang dapat dibuktikan", "Sumber primer = Sumber sejarah dari pelaku atau saksi langsung", "Sumber sekunder = Sumber sejarah dari pihak yang tidak mengalami langsung", "Arsip = Dokumen yang disimpan sebagai bukti sejarah", "Konjungsi temporal = Kata hubung waktu", "Nasionalisme = Rasa cinta dan setia kepada bangsa", "Kepahlawanan = Sikap berani berkorban demi kebenaran", "Historiografi = Penulisan sejarah", "Anakronisme = Kesalahan penempatan waktu dalam cerita"]
  });

  A({
    id: "bieditorial", title: "Editorial", icon: "🗞️",
    tag: "Opini resmi redaksi tentang isu aktual.",
    c: [
      ["Pengertian", "Editorial (tajuk rencana) adalah artikel opini yang mencerminkan sikap resmi redaksi surat kabar atau media terhadap isu aktual, kontroversial, dan menyangkut kepentingan umum. Editorial tidak mencantumkan nama penulis karena mewakili lembaga.", "Berbeda dari artikel opini yang ditulis dan ditandatangani individu."],
      ["Struktur", "(1) Pernyataan pendapat (tesis): sikap redaksi terhadap isu. (2) Argumentasi: alasan, fakta, data, dan pendapat ahli. (3) Penegasan ulang: penguatan pendapat, sering berupa saran atau rekomendasi kepada pemerintah atau masyarakat.", "Strukturnya sama dengan teks eksposisi."],
      ["Ciri", "Aktual, kontroversial (memunculkan pro-kontra), menyangkut kepentingan publik, bersifat kritis, logis, dan mengandung saran atau solusi. Bahasanya lugas dan persuasif.", "Editorial adalah 'suara' koran."],
      ["Kaidah Kebahasaan", "Memakai adverbia frekuentatif (sering, jarang, kadang-kadang), konjungsi kausalitas (karena, sehingga), kata kerja mental (memprediksi, menyimpulkan), kata rujukan (berdasarkan, menurut), dan kalimat persuasif atau saran (hendaknya, sebaiknya, perlu).", "Adverbia frekuentatif menunjukkan seberapa sering sesuatu terjadi."],
      ["Fakta dan Opini", "Editorial memadukan fakta (data peristiwa) dan opini (sikap redaksi). Pembaca kritis perlu memilah keduanya dan menilai apakah argumen didukung bukti yang kuat.", "Pembaca dapat menanggapi editorial lewat surat pembaca."]
    ],
    q: [
      ["Editorial mencerminkan…", "Pendapat pribadi wartawan|Sikap resmi redaksi media|Iklan sponsor|Cerita fiksi", 1, 1, "Suara lembaga."],
      ["Nama lain editorial adalah…", "Tajuk rencana|Feature|Berita langsung|Resensi", 0, 1, "Tajuk rencana."],
      ["Editorial tidak mencantumkan nama penulis karena…", "Penulisnya malu|Mewakili sikap lembaga|Ditulis mesin|Bersifat fiksi", 1, 2, "Mewakili redaksi."],
      ["Struktur editorial sama dengan teks…", "Eksposisi|Anekdot|Hikayat|Prosedur", 0, 2, "Tesis-argumen-penegasan."],
      ["Kata 'sering' dan 'jarang' termasuk…", "Adverbia frekuentatif|Kata kerja mental|Konjungsi temporal|Kata benda", 0, 2, "Frekuensi."],
      ["Ciri isu yang diangkat editorial adalah…", "Basi dan pribadi|Aktual dan menyangkut kepentingan umum|Hanya hiburan|Dongeng", 1, 1, "Aktual."],
      ["Bagian editorial yang berisi saran kepada pemerintah biasanya terdapat pada…", "Pernyataan pendapat|Argumentasi|Penegasan ulang|Judul", 2, 2, "Penutup."],
      ["Kalimat bermakna saran adalah…", "Harga beras naik 10%.|Pemerintah hendaknya segera menstabilkan harga.|Banjir terjadi semalam.|Data BPS dirilis Senin.", 1, 1, "Hendaknya."],
      ["Isu kontroversial berarti isu yang…", "Tidak penting|Memunculkan pro dan kontra|Disetujui semua orang|Sudah selesai", 1, 1, "Pro-kontra."],
      ["Perbedaan editorial dan artikel opini adalah…", "Editorial mewakili redaksi, artikel opini ditulis individu dengan namanya|Artikel opini tanpa pendapat|Editorial selalu fiksi|Tidak ada perbedaan", 0, 2, "Penulis."]
    ],
    p: [["Editorial", "Artikel opini", "Editorial suara resmi redaksi tanpa nama penulis; artikel opini pendapat pribadi penulis yang namanya dicantumkan."], ["Fakta", "Opini redaksi", "Fakta adalah data peristiwa; opini redaksi adalah sikap media terhadap peristiwa itu."], ["Editorial", "Berita", "Berita melaporkan peristiwa secara objektif; editorial menilai peristiwa dan memberi saran."]],
    so: ["Kalimat dari editorial ini termasuk…", "Fakta|Opini", ["Harga cabai naik 40% dalam sepekan.@0", "BMKG mencatat curah hujan tertinggi sejak 2020.@0", "Sebanyak 120 rumah terendam banjir di Bekasi.@0", "Pemerintah seharusnya bertindak lebih cepat.@1", "Kebijakan ini terkesan tergesa-gesa.@1", "Sudah saatnya masyarakat lebih peduli lingkungan.@1"]],
    t: ["Editorial = Artikel opini yang mencerminkan sikap resmi redaksi", "Tajuk rencana = Nama lain editorial", "Redaksi = Bagian media yang mengelola isi pemberitaan", "Isu aktual = Masalah yang sedang hangat dibicarakan", "Kontroversial = Menimbulkan pro dan kontra", "Pernyataan pendapat = Bagian editorial berisi sikap redaksi", "Argumentasi = Alasan dan bukti pendukung pendapat", "Penegasan ulang = Penguatan pendapat di akhir editorial", "Adverbia frekuentatif = Kata keterangan yang menyatakan kekerapan", "Artikel opini = Tulisan berisi pendapat pribadi penulis", "Surat pembaca = Tanggapan pembaca yang dimuat di media", "Opini = Pendapat", "Fakta = Data yang dapat dibuktikan", "Kepentingan umum = Hal yang menyangkut orang banyak"]
  });

  A({
    id: "binovel", title: "Novel", icon: "📕",
    tag: "Prosa fiksi panjang dengan konflik dan perubahan nasib tokoh.",
    c: [
      ["Pengertian", "Novel adalah prosa fiksi panjang yang menceritakan kehidupan tokoh dengan konflik yang kompleks hingga mengubah nasib tokohnya. Novel memiliki lebih banyak tokoh, latar, dan subkonflik dibanding cerpen.", "Kata novel berasal dari bahasa Italia 'novella' yang berarti sebuah kisah atau berita baru."],
      ["Unsur Intrinsik", "Tema, alur, tokoh dan penokohan, latar, sudut pandang, gaya bahasa, dan amanat. Dalam novel, alur bisa lebih rumit dengan alur utama dan alur bawahan (subplot).", "Novel sering terdiri atas banyak bab."],
      ["Unsur Ekstrinsik", "Latar belakang pengarang (biografi, keyakinan), nilai-nilai dalam masyarakat (sosial, budaya, agama, moral, politik), serta kondisi sosial zaman saat novel ditulis.", "Novel 'Siti Nurbaya' (Marah Rusli, 1922) mengkritik kawin paksa di Minangkabau."],
      ["Angkatan Sastra", "Balai Pustaka (1920-an: Siti Nurbaya, Salah Asuhan), Pujangga Baru (1930-an: Layar Terkembang), Angkatan '45 (Atheis), Angkatan '66, hingga sastra kontemporer (Laskar Pelangi, Cantik Itu Luka, Pulang).", "Novel Indonesia juga diterjemahkan ke berbagai bahasa, misalnya karya Pramoedya dan Eka Kurniawan."],
      ["Kaidah Kebahasaan", "Kalimat bermakna lampau, konjungsi temporal, kata kerja yang menggambarkan tindakan, kata kerja mental, kalimat langsung (dialog), dan kata sifat untuk menggambarkan tokoh dan latar. Gaya bahasa pengarang menjadi ciri khasnya.", "Membandingkan dua novel dapat dilakukan dengan melihat unsur intrinsik dan nilai yang dikandungnya."]
    ],
    q: [
      ["Perbedaan novel dengan cerpen adalah…", "Novel lebih panjang dengan konflik yang lebih kompleks|Cerpen lebih banyak tokoh|Novel selalu nonfiksi|Cerpen memiliki banyak bab", 0, 1, "Panjang dan kompleks."],
      ["Novel 'Siti Nurbaya' karya Marah Rusli mengkritik…", "Penjajahan Jepang|Kawin paksa|Korupsi modern|Pendidikan digital", 1, 2, "Adat Minangkabau."],
      ["Latar belakang pengarang termasuk unsur…", "Intrinsik|Ekstrinsik|Alur|Penokohan", 1, 1, "Dari luar teks."],
      ["Novel 'Laskar Pelangi' ditulis oleh…", "Andrea Hirata|Tere Liye|Pramoedya Ananta Toer|Habiburrahman El Shirazy", 0, 1, "2005."],
      ["Alur bawahan dalam novel disebut…", "Subplot|Klimaks|Prolog|Epilog", 0, 2, "Subplot."],
      ["Novel angkatan Balai Pustaka adalah…", "Laskar Pelangi|Salah Asuhan|Cantik Itu Luka|Pulang", 1, 2, "Abdoel Moeis, 1928."],
      ["Kata 'novella' berasal dari bahasa…", "Latin Kuno|Italia|Belanda|Arab", 1, 2, "Italia."],
      ["Nilai budaya dalam novel berkaitan dengan…", "Adat dan kebiasaan masyarakat|Hubungan dengan Tuhan|Keindahan bahasa|Harga buku", 0, 1, "Budaya."],
      ["Penggambaran watak tokoh disebut…", "Penokohan|Latar|Tema|Alur", 0, 1, "Penokohan."],
      ["'Layar Terkembang' karya Sutan Takdir Alisjahbana termasuk angkatan…", "Balai Pustaka|Pujangga Baru|Angkatan '66|Reformasi", 1, 2, "1936."]
    ],
    p: [["Novel", "Cerpen", "Novel panjang dengan banyak konflik dan perubahan nasib tokoh; cerpen singkat dengan satu konflik."], ["Unsur intrinsik", "Unsur ekstrinsik", "Intrinsik membangun dari dalam (tema, alur, tokoh); ekstrinsik dari luar (latar pengarang, nilai masyarakat)."], ["Alur utama", "Subplot", "Alur utama jalan cerita pokok; subplot alur bawahan yang mendukung."]],
    so: ["Novel berikut termasuk…", "Balai Pustaka|Pujangga Baru|Sastra kontemporer", ["Siti Nurbaya (Marah Rusli)@0", "Salah Asuhan (Abdoel Moeis)@0", "Azab dan Sengsara (Merari Siregar)@0", "Layar Terkembang (S. Takdir Alisjahbana)@1", "Belenggu (Armijn Pane)@1", "Laskar Pelangi (Andrea Hirata)@2", "Cantik Itu Luka (Eka Kurniawan)@2", "Pulang (Leila S. Chudori)@2"]],
    t: ["Novel = Prosa fiksi panjang dengan konflik kompleks yang mengubah nasib tokoh", "Novella = Kisah pendek dalam bahasa Italia, asal kata novel", "Subplot = Alur bawahan dalam novel", "Unsur intrinsik = Unsur pembangun cerita dari dalam", "Unsur ekstrinsik = Unsur pembangun cerita dari luar", "Penokohan = Penggambaran watak tokoh", "Latar = Tempat, waktu, dan suasana cerita", "Sudut pandang = Posisi pengarang dalam bercerita", "Amanat = Pesan moral cerita", "Balai Pustaka = Angkatan sastra 1920-an", "Pujangga Baru = Angkatan sastra 1930-an", "Gaya bahasa = Cara khas pengarang menggunakan bahasa", "Konflik batin = Pertentangan dalam diri tokoh", "Nilai budaya = Nilai yang berkaitan dengan adat dan kebiasaan"]
  });

  /* ── PERSIAPAN TKA & UTBK ─────────────────────────── */
  A({
    id: "biejaan", title: "Ejaan (EYD V) & Kata Baku", icon: "🔤",
    tag: "Huruf kapital, tanda baca, kata depan, dan kata baku: wajib untuk TKA/UTBK.",
    c: [
      ["EYD Edisi V", "Pedoman Umum Ejaan Bahasa Indonesia yang Disempurnakan edisi V (EYD V) ditetapkan Badan Pengembangan dan Pembinaan Bahasa pada 2022. EYD mengatur pemakaian huruf, penulisan kata, tanda baca, dan penulisan unsur serapan.", "Sebelumnya berlaku PUEBI (2015). Rujukan kata baku: KBBI."],
      ["Huruf Kapital", "Dipakai pada awal kalimat, nama orang, nama agama dan kitab suci, nama gelar yang diikuti nama orang, nama bangsa/suku/bahasa, nama tahun/bulan/hari/hari raya, nama geografi yang diikuti nama diri, nama lembaga, dan judul karya (kecuali kata tugas seperti di, ke, dari, dan, yang).", "Benar: 'pergi ke barat' tetapi 'Jawa Barat'; 'suku Sunda', 'bahasa Indonesia'."],
      ["Kata Depan vs Awalan", "Kata depan di, ke, dari ditulis terpisah dan diikuti tempat/arah: 'di rumah', 'ke sekolah'. Awalan di- dirangkai dengan kata kerja: 'dibaca', 'ditulis'. Uji: jika bisa diganti 'ke/dari' berarti kata depan.", "Salah: 'dirumah', 'di tulis'. Benar: 'di rumah', 'ditulis'."],
      ["Tanda Baca", "Titik untuk akhir kalimat dan singkatan nama (A.S. Kramawijaya); koma sebelum 'tetapi', 'melainkan', 'sedangkan', dan setelah anak kalimat yang mendahului induk kalimat; titik dua sebelum rincian; tanda hubung pada kata ulang (anak-anak) dan antara se- dengan kata berhuruf kapital (se-Jawa).", "Tidak ada koma sebelum 'bahwa' dan 'karena' bila anak kalimat mengikuti induk kalimat."],
      ["Kata Baku & Serapan", "Kata baku sesuai kaidah dan KBBI. Contoh: aktif, analisis, apotek, atlet, cabai, efektif, hakikat, izin, jadwal, kualitas, nasihat, objek, praktik, risiko, sistem, standardisasi, teknik, zaman. Tidak baku: aktip, analisa, apotik, atlit, cabe, efektip, hakekat, ijin, jadual, kwalitas, nasehat, obyek, praktek, resiko, sistim, standarisasi, tehnik, jaman.", "Gabungan kata: 'tanggung jawab' (terpisah), 'bertanggung jawab', tetapi 'pertanggungjawaban' (serangkai)."]
    ],
    q: [
      ["Penulisan kata depan yang benar terdapat pada kalimat…", "Buku itu diletakkan dimeja.|Adik pergi ke pasar bersama ibu.|Surat itu di tulis kemarin.|Ia tinggal disana.", 1, 2, "Kata depan dipisah, awalan dirangkai."],
      ["Kata baku yang benar adalah…", "Analisa|Apotik|Risiko|Nasehat", 2, 1, "Risiko, analisis, apotek, nasihat."],
      ["Penulisan huruf kapital yang benar adalah…", "Kami tinggal di jawa barat.|Ia fasih berbahasa Inggris.|Hari ini hari senin.|Ayah pergi ke Barat.", 1, 2, "Nama bahasa kapital, 'bahasa' tidak."],
      ["Bentuk gabungan kata yang benar adalah…", "Pertanggung jawaban|Pertanggungjawaban|Pertanggung-jawaban|Per tanggung jawaban", 1, 2, "Diapit konfiks → serangkai."],
      ["Penggunaan koma yang tepat terdapat pada…", "Saya ingin datang, tetapi hari ini hujan.|Saya tahu, bahwa ia jujur.|Ia tidak datang, karena sakit.|Adik membeli, buku.", 0, 2, "Koma sebelum tetapi."],
      ["Penulisan 'se-' yang benar adalah…", "Se Jawa Timur|Se-Jawa Timur|SeJawa Timur|se jawa timur", 1, 2, "Tanda hubung sebelum huruf kapital."],
      ["Kata tidak baku dalam kalimat 'Atlit itu berlatih sesuai jadwal di stadion' adalah…", "Jadwal|Atlit|Stadion|Berlatih", 1, 1, "Baku: atlet."],
      ["Penulisan judul yang benar adalah…", "Kisah Dari Negeri Seberang|Kisah dari Negeri Seberang|kisah dari negeri seberang|Kisah Dari negeri Seberang", 1, 2, "Kata depan tidak kapital."],
      ["Pedoman ejaan bahasa Indonesia yang berlaku sejak 2022 adalah…", "EYD Edisi V|Ejaan Van Ophuijsen|Ejaan Soewandi|PUEBI 2015", 0, 1, "EYD V."],
      ["Bentuk baku yang tepat adalah…", "Standarisasi|Standardisasi|Standarlisasi|Standarnisasi", 1, 2, "Dari standard + -isasi."]
    ],
    p: [["Kata depan di", "Awalan di-", "Kata depan di ditulis terpisah dan diikuti tempat (di rumah); awalan di- dirangkai dengan kata kerja (dibaca)."], ["Tanggung jawab", "Pertanggungjawaban", "Gabungan kata ditulis terpisah; jika mendapat awalan dan akhiran sekaligus ditulis serangkai."], ["Barat (arah)", "Jawa Barat (nama diri)", "Nama arah tidak kapital; kapital jika menjadi bagian nama geografi."]],
    so: ["Kata berikut termasuk…", "Baku|Tidak baku", ["Aktivitas@0", "Hakikat@0", "Izin@0", "Kualitas@0", "Teknik@0", "Zaman@0", "Aktifitas@1", "Hakekat@1", "Ijin@1", "Kwalitas@1", "Tehnik@1", "Jaman@1"]],
    t: ["EYD = Ejaan Bahasa Indonesia yang Disempurnakan", "KBBI = Kamus Besar Bahasa Indonesia, rujukan kata baku", "Kata baku = Kata yang sesuai dengan kaidah bahasa", "Kata depan = Kata yang menunjukkan tempat atau arah seperti di, ke, dari", "Awalan = Imbuhan di depan kata dasar", "Huruf kapital = Huruf besar", "Gabungan kata = Kata majemuk yang ditulis terpisah", "Tanda hubung = Tanda (-) untuk menyambung kata ulang atau unsur kata", "Kata serapan = Kata yang diambil dari bahasa asing atau daerah", "Kata tugas = Kata yang hanya bermakna gramatikal seperti dan, yang, di", "Singkatan = Bentuk pendek kata yang ditulis dengan huruf", "Akronim = Singkatan yang dapat dilafalkan sebagai kata", "Konfiks = Imbuhan yang mengapit kata dasar", "Partikel = Kata tugas seperti -lah, -kah, pun"]
  });

  A({
    id: "bikalimat", title: "Kalimat Efektif", icon: "✏️",
    tag: "Kalimat yang hemat, logis, padu, dan tidak rancu.",
    c: [
      ["Pengertian", "Kalimat efektif adalah kalimat yang mampu menyampaikan gagasan penulis secara tepat sehingga dipahami pembaca sesuai maksud penulis. Kalimat efektif memiliki struktur lengkap (minimal subjek dan predikat).", "Soal kalimat efektif selalu muncul di TKA dan UTBK (Pengetahuan dan Pemahaman Umum/PBM)."],
      ["Ciri Kalimat Efektif", "Kesepadanan (struktur jelas, ada S-P), kehematan (tidak ada kata mubazir), kesejajaran/paralelisme (bentuk kata setara), kelogisan (masuk akal), kepaduan (tidak bertele-tele, tidak ada kata 'daripada' yang salah), kecermatan (tidak ambigu), dan ketepatan ejaan/diksi.", "Contoh kesejajaran: 'membaca, menulis, dan menghitung', bukan 'membaca, menulis, dan perhitungan'."],
      ["Pleonasme (Tidak Hemat)", "Pemakaian kata berlebihan yang maknanya sama: 'naik ke atas', 'mundur ke belakang', 'sejak dari', 'agar supaya', 'demi untuk', 'para hadirin', 'banyak siswa-siswa', 'adalah merupakan'.", "Benar: 'para hadir' tidak ada; yang benar 'hadirin' atau 'para tamu'."],
      ["Kesalahan Struktur", "Subjek hilang karena didahului kata depan: 'Di dalam rapat itu membahas anggaran' (salah) → 'Rapat itu membahas anggaran' atau 'Di dalam rapat itu dibahas anggaran'. Kontaminasi (rancu): 'diperlebar' + 'dilebarkan' menjadi 'diperlebarkan' (salah).", "Kata 'bagi', 'untuk', 'di', 'dalam' di awal kalimat sering menghilangkan subjek."],
      ["Ambiguitas & Logika", "Kalimat ambigu bermakna ganda: 'Istri pejabat yang nakal itu…' (siapa yang nakal?). Kalimat tidak logis: 'Waktu dan tempat kami persilakan' (seharusnya 'Bapak kami persilakan'), 'Untuk mempersingkat waktu…' (waktu tidak bisa dipersingkat).", "Perbaiki dengan menata ulang urutan kata atau menambah tanda baca."]
    ],
    q: [
      ["Kalimat efektif adalah…", "Para hadirin dimohon berdiri.|Hadirin dimohon berdiri.|Para hadirin-hadirin dimohon berdiri.|Para hadirin sekalian dimohon berdiri.", 1, 2, "Hadirin sudah jamak."],
      ["Kalimat yang mengandung pleonasme adalah…", "Ia naik ke lantai dua.|Mereka mundur ke belakang.|Ayah membaca koran.|Adik tidur siang.", 1, 1, "Mundur pasti ke belakang."],
      ["Kalimat tidak efektif karena tidak bersubjek adalah…", "Rapat itu membahas anggaran.|Di dalam rapat itu membahas anggaran.|Anggaran dibahas dalam rapat itu.|Peserta rapat membahas anggaran.", 1, 2, "Subjek tertutup kata depan."],
      ["Kalimat yang memenuhi kesejajaran adalah…", "Kegiatannya meliputi membaca, menulis, dan perhitungan.|Kegiatannya meliputi membaca, menulis, dan menghitung.|Kegiatannya meliputi baca, menulis, dan hitungan.|Kegiatannya meliputi pembacaan, menulis, dan hitung.", 1, 2, "Bentuk paralel."],
      ["Kalimat tidak logis adalah…", "Kepada Bapak Kepala Sekolah, kami persilakan.|Waktu dan tempat kami persilakan.|Bapak Kepala Sekolah kami persilakan memberi sambutan.|Kami persilakan Bapak memberikan sambutan.", 1, 2, "Waktu dan tempat tidak bisa dipersilakan."],
      ["Bentuk kontaminasi (rancu) adalah…", "Diperlebar|Dilebarkan|Diperlebarkan|Melebarkan", 2, 2, "Gabungan dua bentuk."],
      ["Ungkapan yang hemat adalah…", "Agar supaya|Demi untuk|Sejak dari|Agar", 3, 1, "Satu kata cukup."],
      ["Kalimat 'Ia membeli buku sejarah yang baru' berpotensi…", "Ambigu (yang baru buku atau sejarahnya?)|Pleonasme|Tidak bersubjek|Kontaminasi", 0, 3, "Bermakna ganda."],
      ["Perbaikan kalimat 'Bagi siswa yang terlambat harus melapor ke guru piket' adalah…", "Bagi siswa yang terlambat harus melapor.|Siswa yang terlambat harus melapor ke guru piket.|Bagi siswa terlambat harus lapor.|Bagi siswa yang terlambat diharuskan melapor diri.", 1, 2, "Hilangkan 'bagi'."],
      ["Kata 'adalah merupakan' dalam satu kalimat termasuk kesalahan…", "Pleonasme|Ambiguitas|Ejaan|Kesejajaran", 0, 1, "Berlebihan."]
    ],
    p: [["Pleonasme", "Kontaminasi", "Pleonasme berlebihan kata (naik ke atas); kontaminasi gabungan dua bentuk yang rancu (diperlebarkan)."], ["Kesepadanan", "Kesejajaran", "Kesepadanan menuntut struktur S-P yang jelas; kesejajaran menuntut bentuk kata dalam rincian setara."], ["Ambigu", "Tidak logis", "Ambigu bermakna ganda; tidak logis maknanya tidak masuk akal."]],
    so: ["Kalimat berikut…", "Efektif|Tidak efektif", ["Hadirin dimohon tenang.@0", "Rapat itu membahas anggaran sekolah.@0", "Mereka naik ke lantai tiga.@0", "Siswa yang terlambat harus melapor.@0", "Para hadirin dimohon tenang.@1", "Di dalam rapat itu membahas anggaran sekolah.@1", "Mereka naik ke atas panggung untuk menari.@1", "Bagi siswa yang terlambat harus melapor.@1", "Waktu dan tempat kami persilakan.@1"]],
    t: ["Kalimat efektif = Kalimat yang menyampaikan gagasan secara tepat dan mudah dipahami", "Kesepadanan = Kesesuaian struktur kalimat, minimal ada subjek dan predikat", "Kehematan = Tidak ada kata yang berlebihan", "Kesejajaran = Bentuk kata dalam rincian setara", "Kelogisan = Makna kalimat masuk akal", "Kepaduan = Informasi dalam kalimat padu dan tidak bertele-tele", "Kecermatan = Kalimat tidak bermakna ganda", "Pleonasme = Pemakaian kata yang berlebihan dan bermakna sama", "Kontaminasi = Kerancuan akibat menggabungkan dua bentuk", "Ambigu = Bermakna ganda", "Subjek = Bagian kalimat yang menjadi pokok pembicaraan", "Predikat = Bagian kalimat yang menerangkan subjek", "Paralelisme = Kesejajaran bentuk kata atau frasa", "Diksi = Pilihan kata yang tepat"]
  });

  A({
    id: "biliterasi", title: "Literasi Membaca (TKA/UTBK)", icon: "🔎",
    tag: "Ide pokok, simpulan, inferensi, dan evaluasi teks.",
    c: [
      ["Ide Pokok", "Ide pokok (gagasan utama) adalah inti paragraf, biasanya terdapat dalam kalimat utama. Paragraf deduktif: kalimat utama di awal. Induktif: di akhir. Campuran (deduktif-induktif): di awal dan akhir. Ineratif: di tengah. Deskriptif/naratif: tersebar (ide pokok disimpulkan).", "Kalimat utama bersifat umum; kalimat penjelas berisi rincian, contoh, atau data."],
      ["Simpulan & Inferensi", "Simpulan merangkum isi teks tanpa menambah informasi baru. Inferensi adalah menarik makna tersirat berdasarkan bukti dalam teks. Jawaban inferensi harus didukung teks, bukan pengetahuan pribadi semata.", "Soal TKA: 'Berdasarkan teks, dapat disimpulkan bahwa…' atau 'Pernyataan yang sesuai dengan isi teks…'"],
      ["Penalaran Teks", "Penalaran deduktif: dari umum ke khusus (silogisme: semua A adalah B; C adalah A; jadi C adalah B). Induktif: dari khusus ke umum (generalisasi, analogi, sebab-akibat). Hati-hati dengan generalisasi berlebihan dan sebab-akibat palsu.", "Silogisme kategoris: premis mayor, premis minor, simpulan."],
      ["Mengevaluasi Teks", "Menilai keakuratan informasi, kecukupan bukti, konsistensi antarparagraf, sudut pandang penulis, dan tujuan teks. Pertanyaan evaluasi: apakah data mendukung klaim? adakah informasi yang bertentangan?", "Soal 'informasi yang tidak relevan' meminta kalimat yang tidak mendukung ide pokok."],
      ["Strategi Mengerjakan", "Baca pertanyaan terlebih dahulu, pindai (scanning) kata kunci, baca cepat (skimming) untuk ide besar, tandai kata hubung penting (namun, oleh karena itu, misalnya), dan eliminasi pilihan yang terlalu luas, terlalu sempit, atau tidak ada di teks.", "Pilihan yang memakai kata mutlak (selalu, pasti, semua) sering keliru."]
    ],
    q: [
      ["Paragraf yang kalimat utamanya terletak di akhir disebut paragraf…", "Deduktif|Induktif|Ineratif|Campuran", 1, 1, "Induktif."],
      ["Gagasan utama paragraf biasanya terdapat dalam…", "Kalimat penjelas|Kalimat utama|Judul saja|Daftar pustaka", 1, 1, "Kalimat utama."],
      ["Premis mayor: Semua siswa wajib berseragam. Premis minor: Rani seorang siswa. Simpulan yang tepat…", "Rani mungkin berseragam.|Rani wajib berseragam.|Semua yang berseragam adalah Rani.|Rani tidak wajib berseragam.", 1, 2, "Silogisme."],
      ["Menarik makna tersirat berdasarkan bukti dalam teks disebut…", "Inferensi|Parafrasa|Abstraksi|Generalisasi", 0, 2, "Inferensi."],
      ["Teknik membaca cepat untuk mencari informasi tertentu disebut…", "Skimming|Scanning|Membaca intensif|Membaca estetis", 1, 2, "Scanning."],
      ["Pilihan jawaban yang memuat kata 'selalu' dan 'pasti' sering keliru karena…", "Terlalu mutlak dan jarang didukung teks|Terlalu pendek|Selalu benar|Tidak baku", 0, 2, "Kata absolut."],
      ["Penalaran dari hal-hal khusus menuju kesimpulan umum disebut…", "Deduktif|Induktif|Silogisme|Entimem", 1, 1, "Induktif."],
      ["Simpulan teks yang baik…", "Menambah informasi baru|Merangkum isi tanpa informasi baru|Hanya menyalin kalimat pertama|Berisi pendapat pribadi pembaca", 1, 2, "Rangkuman."],
      ["Kalimat yang tidak mendukung ide pokok paragraf disebut…", "Kalimat sumbang/tidak relevan|Kalimat utama|Kalimat penjelas|Kalimat simpulan", 0, 2, "Tidak padu."],
      ["Paragraf yang kalimat utamanya di awal dan akhir disebut…", "Deduktif|Induktif|Campuran|Ineratif", 2, 1, "Deduktif-induktif."]
    ],
    p: [["Deduktif", "Induktif", "Deduktif dari umum ke khusus (kalimat utama di awal); induktif dari khusus ke umum (kalimat utama di akhir)."], ["Skimming", "Scanning", "Skimming membaca cepat untuk gagasan umum; scanning mencari informasi tertentu."], ["Simpulan", "Inferensi", "Simpulan merangkum isi tersurat; inferensi menarik makna tersirat berdasarkan bukti."]],
    so: ["Kalimat dalam paragraf tentang 'manfaat membaca' ini adalah…", "Kalimat utama|Kalimat penjelas|Kalimat tidak relevan", ["Membaca memberikan banyak manfaat bagi pelajar.@0", "Kebiasaan membaca membuka wawasan generasi muda.@0", "Membaca menambah kosakata.@1", "Riset menunjukkan membaca 20 menit sehari meningkatkan konsentrasi.@1", "Pembaca aktif lebih mudah memahami pelajaran.@1", "Harga kertas di pasaran naik bulan lalu.@2", "Perpustakaan kota dibangun dengan arsitektur kolonial.@2"]],
    t: ["Ide pokok = Gagasan utama paragraf", "Kalimat utama = Kalimat yang memuat ide pokok", "Kalimat penjelas = Kalimat yang merinci ide pokok", "Paragraf deduktif = Paragraf dengan kalimat utama di awal", "Paragraf induktif = Paragraf dengan kalimat utama di akhir", "Paragraf ineratif = Paragraf dengan kalimat utama di tengah", "Inferensi = Penarikan makna tersirat berdasarkan bukti teks", "Silogisme = Penalaran deduktif dari dua premis menuju simpulan", "Generalisasi = Penalaran induktif dari contoh khusus ke kesimpulan umum", "Analogi = Penalaran dengan membandingkan dua hal yang mirip", "Skimming = Membaca cepat untuk mengetahui gagasan umum", "Scanning = Membaca cepat untuk mencari informasi tertentu", "Premis = Pernyataan dasar penarikan simpulan", "Koherensi = Keterpaduan makna antarkalimat"]
  });

  A({
    id: "bimakna", title: "Makna Kata & Kosakata", icon: "💬",
    tag: "Sinonim, antonim, denotasi, konotasi, homonim, dan perubahan makna.",
    c: [
      ["Relasi Makna", "Sinonim (makna sama/mirip: cerdas–pandai), antonim (berlawanan: maju–mundur), homonim (ejaan dan lafal sama, makna beda: bisa ular–bisa datang), homofon (lafal sama, ejaan beda: bank–bang), homograf (ejaan sama, lafal beda: apel buah–apel upacara), hiponim–hipernim (mawar hiponim dari bunga), dan polisemi (satu kata, makna berkaitan: kepala sekolah, kepala surat).", "Hipernim = kata umum; hiponim = kata khusus."],
      ["Denotasi & Konotasi", "Denotasi adalah makna sebenarnya (lugas). Konotasi adalah makna tambahan yang mengandung nilai rasa: positif (wafat, wanita karier) atau negatif (mampus, bini). 'Kursi' dalam 'memperebutkan kursi DPR' bermakna konotatif (jabatan).", "Kata 'bunga' dalam 'bunga bank' adalah makna kias."],
      ["Perubahan Makna", "Meluas (generalisasi: saudara), menyempit (spesialisasi: sarjana dulu cendekiawan, kini lulusan perguruan tinggi), ameliorasi (lebih halus/positif: wanita → perempuan dianggap bermartabat; tunanetra), peyorasi (lebih kasar/negatif: bini, kawan), sinestesia (pertukaran indra: suaranya manis), dan asosiasi (amplop = suap).", "Eufemisme (penghalusan) berkaitan dengan ameliorasi."],
      ["Idiom & Ungkapan", "Idiom adalah gabungan kata yang maknanya tidak bisa ditebak dari unsur-unsurnya: 'buah tangan' (oleh-oleh), 'kambing hitam' (pihak yang disalahkan), 'tangan besi' (kekuasaan keras), 'panjang tangan' (suka mencuri), 'meja hijau' (pengadilan).", "Peribahasa: 'Bagai air di daun talas' (tidak tetap pendirian)."],
      ["Makna Kontekstual", "Dalam soal TKA/UTBK, makna kata ditentukan konteks kalimat. Langkah: baca kalimat utuh, coba ganti kata dengan pilihan jawaban, lalu pilih yang maknanya tetap sesuai.", "Contoh: 'Harga beras merangkak naik' → 'naik perlahan'."]
    ],
    q: [
      ["Kata 'bisa' pada 'bisa ular' dan 'saya bisa datang' merupakan…", "Sinonim|Homonim|Antonim|Hiponim", 1, 1, "Ejaan & lafal sama, makna beda."],
      ["Kata 'mawar', 'melati', dan 'anggrek' adalah hiponim dari…", "Tanaman|Bunga|Taman|Daun", 1, 1, "Hipernim: bunga."],
      ["Kalimat yang mengandung makna konotasi adalah…", "Ayah membeli kursi kayu.|Partai itu meraih banyak kursi di DPR.|Kursi itu patah.|Adik duduk di kursi.", 1, 2, "Kursi = jabatan."],
      ["Perubahan makna 'sarjana' dari 'cendekiawan' menjadi 'lulusan perguruan tinggi' disebut…", "Meluas|Menyempit|Ameliorasi|Peyorasi", 1, 2, "Spesialisasi."],
      ["'Suaranya manis sekali' merupakan contoh perubahan makna…", "Sinestesia|Asosiasi|Peyorasi|Generalisasi", 0, 2, "Pertukaran indra."],
      ["Idiom 'kambing hitam' bermakna…", "Hewan kurban|Orang yang dijadikan sasaran kesalahan|Pemimpin|Orang kaya", 1, 1, "Disalahkan."],
      ["Kata 'bank' dan 'bang' merupakan…", "Homofon|Homograf|Sinonim|Polisemi", 0, 2, "Lafal sama."],
      ["Penggunaan 'tunanetra' untuk menggantikan 'buta' adalah…", "Peyorasi|Ameliorasi/eufemisme|Sinestesia|Asosiasi", 1, 2, "Penghalusan."],
      ["Makna 'merangkak' dalam 'Harga beras merangkak naik' adalah…", "Berjalan dengan tangan|Naik perlahan|Turun drastis|Tetap", 1, 2, "Kontekstual."],
      ["Antonim kata 'optimis' adalah…", "Realistis|Pesimis|Agresif|Apatis", 1, 1, "Berlawanan."]
    ],
    p: [["Denotasi", "Konotasi", "Denotasi makna sebenarnya; konotasi makna tambahan dengan nilai rasa."], ["Homonim", "Polisemi", "Homonim: kata sama dengan makna tak berhubungan (bisa ular/bisa datang); polisemi: makna-makna berkaitan (kepala orang/kepala sekolah)."], ["Ameliorasi", "Peyorasi", "Ameliorasi makna menjadi lebih halus/positif; peyorasi menjadi lebih kasar/negatif."]],
    so: ["Contoh ini termasuk perubahan makna…", "Ameliorasi|Peyorasi|Sinestesia", ["Wafat (lebih halus dari mati)@0", "Tunawisma@0", "Pramusaji@0", "Bini (dulu netral, kini terasa kasar)@1", "Kawan dalam 'gerombolan kawanan'@1", "Kata-katanya pedas.@2", "Wajahnya terlihat dingin.@2", "Ceritanya manis.@2"]],
    t: ["Sinonim = Kata yang maknanya sama atau mirip", "Antonim = Kata yang maknanya berlawanan", "Homonim = Kata yang ejaan dan lafalnya sama tetapi maknanya berbeda", "Homofon = Kata yang lafalnya sama tetapi ejaan dan maknanya berbeda", "Homograf = Kata yang ejaannya sama tetapi lafal dan maknanya berbeda", "Hipernim = Kata yang maknanya mencakup kata lain", "Hiponim = Kata yang maknanya tercakup dalam kata lain", "Polisemi = Satu kata dengan beberapa makna yang berkaitan", "Denotasi = Makna sebenarnya", "Konotasi = Makna tambahan yang mengandung nilai rasa", "Ameliorasi = Perubahan makna menjadi lebih halus", "Peyorasi = Perubahan makna menjadi lebih kasar", "Sinestesia = Perubahan makna akibat pertukaran tanggapan indra", "Idiom = Gabungan kata dengan makna khusus yang tidak dapat ditebak dari unsurnya"]
  });

  /* kelompok kelas & penanda TKA */
  const K = { 11: "bieksplanasi biceramah bicerpen biproposal biilmiah biresensi bidrama", 12: "bisurat bisejarah bieditorial binovel biejaan bikalimat biliterasi bimakna" };
  CONTENT._kelasExtra = Object.assign(CONTENT._kelasExtra || {}, Object.fromEntries(Object.entries(K).flatMap(([k, s]) => s.split(" ").map((id) => [id, +k]))));
  ["biejaan", "bikalimat", "biliterasi", "bimakna"].forEach((id) => { const c = CONTENT.chapters.find((x) => x.id === id); if (c) c.grp = "Persiapan TKA & UTBK"; });
})();
