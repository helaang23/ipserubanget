/* =========================================================
   IPSeru! — Data game khas untuk bab IPS + bank quest aksi global
   Quest aksi: {type, t, dur, unit, tool, better, l}
     type: count (hitung hasil), list (sebut/tulis sebanyak-banyaknya),
           time (stopwatch; better:'low' = tercepat menang, 'high' = terlama menang),
           jury (tampil, dinilai lewat voting), nearest (tebak angka terdekat; ans),
           memory (hafalkan istilah bab lalu tulis ulang)
     Placeholder: {huruf} {bab} {kata} {warna}
   ========================================================= */
CONTENT.challenges = [
  { type: "count", t: "🚣 Lipat PERAHU KERTAS sebanyak-banyaknya! Hanya perahu yang bisa berdiri yang dihitung.", dur: 90, unit: "perahu", tool: true },
  { type: "count", t: "✈️ Lipat pesawat kertas lalu terbangkan. Hitung jarak jatuhnya dalam langkah kaki.", dur: 60, unit: "langkah", tool: true },
  { type: "count", t: "🗼 Bangun menara dari alat tulis setinggi mungkin. Harus berdiri sendiri 5 detik. Ukur dengan jengkal.", dur: 60, unit: "jengkal", tool: true },
  { type: "count", t: "🦢 Sobek kertas membentuk peta pulau Indonesia sebanyak mungkin yang bisa dikenali teman.", dur: 60, unit: "pulau", tool: true },
  { type: "count", t: "⭐ Gambar bintang lima tanpa mengangkat pensil sebanyak-banyaknya.", dur: 30, unit: "bintang", tool: true },
  { type: "list", t: "🔤 Sebutkan KATA KERJA berawalan huruf \"{huruf}\" sebanyak-banyaknya!", dur: 45, unit: "kata" },
  { type: "list", t: "🔤 Sebutkan KATA BENDA berawalan huruf \"{huruf}\" sebanyak-banyaknya!", dur: 45, unit: "kata" },
  { type: "list", t: "🔤 Sebutkan KATA SIFAT berawalan huruf \"{huruf}\" sebanyak-banyaknya!", dur: 45, unit: "kata" },
  { type: "list", t: "🏙️ Sebutkan nama kota atau kabupaten di Indonesia berawalan \"{huruf}\"", dur: 45, unit: "kota" },
  { type: "list", t: "🗺️ Sebutkan nama provinsi di Indonesia sebanyak-banyaknya (ada 38!)", dur: 60, unit: "provinsi" },
  { type: "list", t: "🍛 Sebutkan makanan khas daerah beserta asalnya", dur: 45, unit: "makanan" },
  { type: "list", t: "💃 Sebutkan tarian daerah Indonesia", dur: 45, unit: "tarian" },
  { type: "list", t: "🦅 Sebutkan nama pahlawan nasional", dur: 45, unit: "pahlawan" },
  { type: "list", t: "🐒 Sebutkan hewan endemik Indonesia", dur: 45, unit: "hewan" },
  { type: "list", t: "📚 Sebutkan istilah atau konsep dari bab \"{bab}\" sebanyak-banyaknya", dur: 60, unit: "istilah" },
  { type: "list", t: "🎨 Sebutkan benda di sekitarmu yang berwarna {warna}", dur: 30, unit: "benda" },
  { type: "list", t: "🎶 Sebutkan judul lagu daerah atau lagu nasional", dur: 45, unit: "lagu" },
  { type: "list", t: "🔁 Sebutkan kata berakhiran \"-an\" yang berhubungan dengan bab \"{bab}\"", dur: 45, unit: "kata" },
  { type: "time", t: "⏱️ Sebutkan huruf A sampai Z secara MUNDUR (Z, Y, X, …) tanpa salah. Catat waktumu!", dur: 60, better: "low", unit: "detik" },
  { type: "time", t: "⏱️ Ucapkan kelima sila Pancasila dengan benar secepat mungkin.", dur: 60, better: "low", unit: "detik" },
  { type: "time", t: "🦩 Berdiri satu kaki dengan mata tertutup selama mungkin (aman, dekat dinding).", dur: 90, better: "high", unit: "detik" },
  { type: "time", t: "✏️ Seimbangkan pensil berdiri di ujung jari selama mungkin.", dur: 60, better: "high", unit: "detik", tool: true },
  { type: "jury", t: "🎤 Buat PANTUN 4 baris tentang \"{kata}\" lalu bacakan!", dur: 60 },
  { type: "jury", t: "🎭 Pantomimkan istilah \"{kata}\" tanpa suara. Yang paling mudah ditebak menang!", dur: 45 },
  { type: "jury", t: "📺 Jadilah reporter TV: laporkan \"{kata}\" seolah-olah berita terkini selama 20 detik.", dur: 45 },
  { type: "jury", t: "🖍️ Gambar \"{kata}\" tanpa tulisan apa pun. Gambar paling jelas menang!", dur: 60, tool: true },
  { type: "jury", t: "📣 Buat JARGON/yel-yel 1 kalimat tentang bab \"{bab}\" dan teriakkan!", dur: 45 },
  { type: "jury", t: "🛍️ Iklan 15 detik: jual produk lokal daerahmu ke pembeli luar negeri.", dur: 45 },
  { type: "jury", t: "🗿 Pose PATUNG yang menggambarkan \"{kata}\". Tahan 5 detik!", dur: 30 },
  { type: "memory", t: "🧠 Hafalkan istilah yang muncul selama 20 detik, lalu tulis ulang sebanyak mungkin!", dur: 45, unit: "istilah" },
  { type: "nearest", t: "🏝️ Tebak: berapa jumlah pulau di Indonesia yang sudah bernama dan dibakukan?", ans: 17380, unit: "pulau", l: "Kemendagri dan Badan Informasi Geospasial membakukan 17.380 pulau (2024). Masih banyak pulau tanpa nama." },
  { type: "nearest", t: "🗣️ Tebak: berapa jumlah bahasa daerah di Indonesia yang sudah dipetakan Badan Bahasa?", ans: 718, unit: "bahasa", l: "Badan Bahasa memetakan 718 bahasa daerah. Banyak yang terancam punah karena penuturnya sedikit." },
  { type: "nearest", t: "🏔️ Tebak: berapa meter tinggi Puncak Jaya (Carstensz), titik tertinggi Indonesia?", ans: 4884, unit: "meter", l: "Puncak Jaya di Papua setinggi ±4.884 m dan memiliki salju abadi yang kian menyusut." },
  { type: "nearest", t: "🧑‍🤝‍🧑 Tebak: berapa jumlah suku bangsa di Indonesia menurut sensus BPS 2010?", ans: 1340, unit: "suku", l: "Sensus Penduduk 2010 mencatat 1.340 suku bangsa: bukti keberagaman (diferensiasi) yang luar biasa." },
  { type: "nearest", t: "🏛️ Tebak: berapa jumlah anggota DPR RI periode 2024–2029?", ans: 580, unit: "orang", l: "DPR periode 2024–2029 beranggotakan 580 orang, dipilih dari 84 daerah pemilihan." }
];
CONTENT.fill = {
  huruf: ["B", "K", "M", "P", "S", "T", "D", "L", "R", "N", "J", "G"],
  warna: ["merah", "biru", "hijau", "kuning", "putih", "hitam", "cokelat"]
};

(function () {
  const C = (id) => CONTENT.chapters.find((c) => c.id === id);
  const add = (id, data) => Object.assign(C(id), data);

  add("kelompok", {
    khas: "penyusup",
    match: [["Paguyuban", "Hubungan akrab, alami, kekal"], ["Patembayan", "Hubungan formal & kontraktual"], ["In-group", "Kelompok 'kita'"], ["Out-group", "Kelompok 'mereka'"], ["Kelompok primer", "Keluarga, sahabat dekat"], ["Kelompok sekunder", "Perusahaan, partai, sekolah"], ["Kelompok referensi", "Acuan sikap & perilaku"], ["Kerumunan", "Kelompok tidak teratur & sementara"]],
    challenges: [
      { type: "count", t: "🤝 Kumpulkan tanda tangan teman (di kertas) yang punya hobi SAMA denganmu: kelompokmu!", dur: 60, unit: "tanda tangan", tool: true },
      { type: "list", t: "👥 Sebutkan kelompok sosial yang kamu ikuti (keluarga, kelas, ekskul…)", dur: 30, unit: "kelompok" }
    ]
  });
  add("stratifikasi", {
    khas: "piramida",
    challenges: [{ type: "list", t: "💎 Sebutkan simbol status (barang/gaya hidup) yang menunjukkan lapisan sosial", dur: 45, unit: "simbol" }]
  });
  add("diferensiasi", {
    khas: "tebak",
    words: [["Ras Mongoloid", "Ciri fisik: kulit kuning-sawo matang, mata sipit"], ["Ras Melanesoid", "Dominan di Papua & NTT"], ["Suku Minangkabau", "Matrilineal, rumah gadang"], ["Suku Batak", "Patrilineal, marga, ulos"], ["Suku Dayak", "Rumah panjang di Kalimantan"], ["Suku Bugis", "Pelaut ulung, kapal pinisi"], ["Suku Toraja", "Upacara Rambu Solo"], ["Suku Asmat", "Ukiran kayu terkenal dunia"], ["Ngaben", "Upacara pembakaran jenazah di Bali"], ["Klen", "Kesatuan keturunan dari satu nenek moyang"], ["Matrilineal", "Garis keturunan ibu"], ["Patrilineal", "Garis keturunan ayah"], ["Profesi", "Pekerjaan yang butuh keahlian khusus"], ["Gender", "Perbedaan peran sosial laki-laki & perempuan"], ["Agama", "Ada 6 yang dilayani negara"], ["Bhinneka Tunggal Ika", "Berbeda-beda tetapi tetap satu"], ["Primordialisme", "Fanatik pada ikatan asal"], ["Etnosentrisme", "Menganggap budaya sendiri paling baik"], ["Multikultural", "Masyarakat dengan banyak budaya"], ["Diferensiasi", "Perbedaan horizontal, tidak bertingkat"], ["Pakaian adat", "Contoh: kebaya, ulos, baju bodo"], ["Rumah adat", "Contoh: joglo, honai, tongkonan"], ["Bahasa daerah", "718 jenis di Indonesia"], ["Toleransi", "Menghargai perbedaan"]],
    challenges: [
      { type: "list", t: "🏠 Sebutkan rumah adat beserta daerahnya", dur: 45, unit: "rumah adat" },
      { type: "list", t: "👘 Sebutkan pakaian adat beserta daerahnya", dur: 45, unit: "pakaian" }
    ]
  });
  add("mobilitas", {
    khas: "papan",
    challenges: [{ type: "list", t: "🪜 Sebutkan saluran mobilitas sosial (sekolah, militer, organisasi…) beserta contohnya", dur: 45, unit: "saluran" }]
  });
  add("kependudukan", {
    khas: "hitung", calc: "kependudukan",
    challenges: [
      { type: "nearest", t: "👨‍👩‍👧 Tebak: berapa juta jumlah penduduk Indonesia pertengahan 2024 (BPS)?", ans: 281.6, unit: "juta", l: "BPS memproyeksikan penduduk Indonesia ±281,6 juta jiwa pada pertengahan 2024: terbanyak ke-4 di dunia." },
      { type: "count", t: "🧮 Tanyakan tahun lahir teman sebanyak-banyaknya lalu kelompokkan: siapa yang termasuk usia produktif?", dur: 60, unit: "data" }
    ]
  });
  add("maritim", {
    khas: "alki",
    match: [["ALKI I", "Selat Sunda – Selat Karimata – Laut Natuna"], ["ALKI II", "Selat Lombok – Selat Makassar – Laut Sulawesi"], ["ALKI III", "Laut Sawu – Laut Banda – Laut Maluku"], ["Laut teritorial", "12 mil dari garis pangkal"], ["ZEE", "200 mil, hak atas kekayaan laut"], ["Deklarasi Djuanda", "13 Desember 1957"], ["UNCLOS", "Konvensi Hukum Laut PBB 1982"], ["Tol Laut", "Jalur kapal rutin untuk pemerataan harga"]],
    alki: [
      { t: "🚢 Kapal kontainer dari Tiongkok selatan menuju Samudra Hindia lewat Laut Natuna, Selat Karimata, lalu Selat Sunda.", cats: ["ALKI I", "ALKI II", "ALKI III"], a: 0, map: 0, e: "ALKI I: Laut Cina Selatan – Laut Natuna – Selat Karimata – Laut Jawa – Selat Sunda." },
      { t: "🛢️ Tanker raksasa dari Jepang menuju Perth (Australia barat) lewat Laut Sulawesi, Selat Makassar, lalu selat yang sangat dalam di timur Bali.", cats: ["ALKI I", "ALKI II", "ALKI III"], a: 1, map: 1, e: "ALKI II melewati Selat Lombok yang dalam, cocok untuk kapal tanker besar yang tak bisa lewat Selat Malaka." },
      { t: "⛴️ Kapal dari Samudra Pasifik menuju Darwin (Australia utara) lewat Laut Maluku dan Laut Banda.", cats: ["ALKI I", "ALKI II", "ALKI III"], a: 2, map: 2, e: "ALKI III: Samudra Pasifik – Laut Maluku – Laut Seram – Laut Banda – Laut Sawu/Arafura." },
      { t: "🚢 Kapal kargo dari Singapura menuju pelabuhan Afrika Selatan memotong lewat Selat Sunda.", cats: ["ALKI I", "ALKI II", "ALKI III"], a: 0, map: 0, e: "Selat Sunda adalah ujung selatan ALKI I yang menghubungkan Laut Jawa dengan Samudra Hindia." },
      { t: "⛵ Kapal pesiar dari Filipina menuju Bali–Nusa Tenggara lewat Selat Makassar.", cats: ["ALKI I", "ALKI II", "ALKI III"], a: 1, map: 1, e: "Selat Makassar adalah poros ALKI II." },
      { t: "🛳️ Kapal dari Guam (Pasifik) menuju Laut Timor melewati Laut Seram dan Selat Ombai.", cats: ["ALKI I", "ALKI II", "ALKI III"], a: 2, map: 2, e: "Selat Ombai dan Laut Sawu termasuk cabang ALKI III." },
      { t: "🚢 Kapal kargo asing melintas di Selat Lombok secara terus-menerus, langsung, dan cepat tanpa berhenti.", cats: ["✅ Boleh (hak lintas ALKI)", "🚨 Pelanggaran!"], a: 0, map: 1, e: "Hak lintas alur laut kepulauan: kapal asing boleh lewat secara terus-menerus, langsung, dan secepatnya." },
      { t: "🎣 Kapal ikan asing berhenti dan menebar jaring di Laut Natuna Utara.", cats: ["✅ Boleh (hak lintas ALKI)", "🚨 Pelanggaran!"], a: 1, map: 0, e: "Illegal fishing di ZEE Indonesia. Kapal yang melintas dilarang menangkap ikan." },
      { t: "💥 Kapal perang asing menggelar latihan menembak di Selat Makassar.", cats: ["✅ Boleh (hak lintas ALKI)", "🚨 Pelanggaran!"], a: 1, map: 1, e: "Latihan militer dan penggunaan senjata dilarang saat melintasi ALKI." },
      { t: "✈️ Pesawat sipil asing terbang di atas jalur ALKI II mengikuti rute normal.", cats: ["✅ Boleh (hak lintas ALKI)", "🚨 Pelanggaran!"], a: 0, map: 1, e: "Hak lintas ALKI juga berlaku bagi pesawat udara di atas alur tersebut (PP No. 37/2002)." },
      { t: "🛢️ Tanker membuang limbah minyak ke laut saat melintas di Selat Sunda.", cats: ["✅ Boleh (hak lintas ALKI)", "🚨 Pelanggaran!"], a: 1, map: 0, e: "Pencemaran laut dilarang dan bisa dituntut ganti rugi." },
      { t: "🔬 Kapal riset asing memetakan dasar laut di Laut Banda tanpa izin Indonesia.", cats: ["✅ Boleh (hak lintas ALKI)", "🚨 Pelanggaran!"], a: 1, map: 2, e: "Riset dan survei hidrografi tanpa izin dilarang selama melintas." },
      { t: "🔄 Dua kapal asing berhenti di tengah ALKI untuk memindahkan muatan (transshipment) di laut.", cats: ["✅ Boleh (hak lintas ALKI)", "🚨 Pelanggaran!"], a: 1, map: 1, e: "Kapal tidak boleh berhenti atau bongkar muat di tengah alur, kecuali keadaan darurat." },
      { t: "🌊 Kapal asing mengalami kerusakan mesin dan berhenti di ALKI menunggu bantuan.", cats: ["✅ Boleh (hak lintas ALKI)", "🚨 Pelanggaran!"], a: 0, map: 2, e: "Berhenti karena force majeure atau keadaan darurat dibolehkan." }
    ],
    challenges: [{ type: "count", t: "⛵ Lipat perahu kertas lalu 'layarkan' di meja dengan tiupan. Jarak terjauh (jengkal) menang!", dur: 60, unit: "jengkal", tool: true }]
  });
  add("sumberdaya", {
    khas: "dilema",
    dilemma: {
      title: "Gubernur Hijau",
      intro: "Kalian adalah gubernur provinsi kaya sumber daya. Ekonomi harus tumbuh, tetapi alam dan cadangan SDA juga harus dijaga untuk generasi berikutnya. Jangan sampai satu indikator jatuh ke nol!",
      meters: [["💰", "Ekonomi"], ["😊", "Kesejahteraan Warga"], ["🌳", "Lingkungan"], ["⏳", "Cadangan SDA"]],
      cards: [
        { who: "Investor Sawit 🌴", t: "Ingin membuka 50.000 ha hutan gambut untuk perkebunan sawit.", L: { l: "Izinkan semua", fx: [20, 5, -25, -15], n: "Gambut yang dibuka rawan terbakar dan melepas emisi besar." }, R: { l: "Hanya lahan terdegradasi", fx: [8, 5, 5, 0], n: "Memakai lahan kritis menjaga hutan alam tetap utuh." } },
        { who: "Perusahaan Tambang ⛏️", t: "Bijih nikel melimpah. Ekspor mentah langsung atau bangun smelter dulu?", L: { l: "Ekspor bahan mentah", fx: [10, -5, -5, -15], n: "Nilai tambah rendah, cadangan cepat habis." }, R: { l: "Hilirisasi: bangun smelter", fx: [5, 10, -5, -5], n: "Hilirisasi meningkatkan nilai tambah dan lapangan kerja." } },
        { who: "Nelayan Pesisir 🎣", t: "Ikan makin sedikit karena bom ikan dan pukat harimau.", L: { l: "Larang & awasi ketat", fx: [-5, 5, 15, 15], n: "Penangkapan ramah lingkungan menjaga SDA terbarukan tetap lestari." }, R: { l: "Biarkan, demi tangkapan", fx: [5, -5, -20, -20], n: "Terumbu karang rusak: ikan tak bisa berkembang biak." } },
        { who: "PLN 🔌", t: "Kebutuhan listrik naik. Bangun PLTU batu bara atau PLTS & panas bumi?", L: { l: "PLTU batu bara", fx: [10, 5, -20, -15], n: "Murah sekarang, tetapi batu bara tidak terbarukan dan berpolusi." }, R: { l: "PLTS & panas bumi", fx: [-10, 5, 15, 10], n: "Indonesia punya potensi panas bumi terbesar ke-2 di dunia." } },
        { who: "Kepala Desa 🏡", t: "Warga ingin menebang hutan desa untuk dijual kayunya.", L: { l: "Hutan desa & ekowisata", fx: [5, 10, 10, 5], n: "Perhutanan sosial memberi warga hak kelola hutan secara lestari." }, R: { l: "Tebang habis", fx: [15, 5, -20, -15], n: "Untung sekali, setelah itu longsor dan banjir." } },
        { who: "Aktivis Lingkungan 🌱", t: "Sungai tercemar limbah pabrik tekstil.", L: { l: "Wajibkan IPAL & denda", fx: [-5, 10, 15, 5], n: "Instalasi pengolahan air limbah adalah kewajiban industri." }, R: { l: "Abaikan, takut investor pergi", fx: [5, -15, -20, -5], n: "Air tercemar merugikan kesehatan warga." } },
        { who: "Penambang Rakyat 🪨", t: "Ribuan penambang emas ilegal memakai merkuri di sungai.", L: { l: "Legalkan & bina tanpa merkuri", fx: [5, 10, 10, 0], n: "Pembinaan mengubah tambang ilegal menjadi pertambangan rakyat yang aman." }, R: { l: "Biarkan saja", fx: [5, -10, -20, -10], n: "Merkuri meracuni ikan dan manusia." } },
        { who: "Dinas Pertanian 🌾", t: "Petani memakai pupuk kimia berlebihan, tanah mulai rusak.", L: { l: "Program pupuk organik", fx: [-5, 5, 10, 10], n: "Tanah sehat = SDA terbarukan yang berkelanjutan." }, R: { l: "Subsidi pupuk kimia lagi", fx: [5, 5, -10, -10], n: "Hasil naik sementara, kesuburan jangka panjang turun." } },
        { who: "Pengembang Pariwisata 🏖️", t: "Rencana resor di pulau kecil dengan terumbu karang.", L: { l: "Ekowisata terbatas", fx: [5, 5, 5, 5], n: "Kuota pengunjung menjaga daya dukung lingkungan." }, R: { l: "Resor besar & reklamasi", fx: [15, 0, -20, -10], n: "Reklamasi merusak ekosistem pesisir." } },
        { who: "Kementerian ESDM 📜", t: "Cadangan minyak di provinsimu tinggal 10 tahun.", L: { l: "Siapkan transisi energi", fx: [-5, 5, 5, 10], n: "SDA tak terbarukan harus dihemat dan dicari penggantinya." }, R: { l: "Sedot habis secepatnya", fx: [20, 0, -5, -25], n: "Generasi mendatang kehilangan haknya atas SDA." } }
      ]
    },
    challenges: [{ type: "list", t: "♻️ Sebutkan barang di sekitarmu yang bisa didaur ulang dan jadi apa", dur: 45, unit: "barang" }]
  });
  add("kemiskinan", {
    khas: "dilema",
    dilemma: {
      title: "Bertahan Sebulan",
      intro: "Kalian adalah kepala keluarga berpenghasilan rendah dengan dua anak. Setiap keputusan kecil berdampak besar. Bertahanlah sebulan tanpa satu indikator pun jatuh ke nol, dan rasakan mengapa kemiskinan sulit diputus.",
      meters: [["💰", "Uang"], ["🍚", "Gizi & Kesehatan"], ["🎓", "Pendidikan Anak"], ["😊", "Ketenangan Keluarga"]],
      cards: [
        { who: "Anak Sulung 🧒", t: "Sekolah meminta uang buku dan seragam baru.", L: { l: "Daftar KIP", fx: [5, 0, 15, 5], n: "Program Indonesia Pintar membantu biaya sekolah keluarga miskin." }, R: { l: "Anak bolos dulu bekerja", fx: [10, 0, -20, -10], n: "Putus sekolah = lingkaran setan kemiskinan berlanjut ke generasi berikutnya." } },
        { who: "Tetangga 🧑", t: "\"Pinjol cair 5 menit, tanpa jaminan! Bunga kecil kok.\"", L: { l: "Ambil pinjol", fx: [15, 0, 0, -25], n: "Pinjol ilegal mengenakan bunga & denda mencekik dan teror penagihan." }, R: { l: "Ikut koperasi/arisan", fx: [5, 0, 0, 5], n: "Lembaga keuangan resmi dan koperasi lebih aman." } },
        { who: "Bidan Posyandu 🩺", t: "Si bungsu berat badannya kurang. Perlu makanan bergizi.", L: { l: "Ikut PMT posyandu", fx: [0, 15, 0, 5], n: "Pemberian makanan tambahan mencegah stunting." }, R: { l: "Mi instan saja, hemat", fx: [5, -15, 0, 0], n: "Gizi buruk masa balita memengaruhi kecerdasan seumur hidup." } },
        { who: "Ketua RT 📋", t: "Ada pendaftaran data DTKS untuk bantuan sosial.", L: { l: "Daftar dengan jujur", fx: [10, 5, 0, 5], n: "Data Terpadu Kesejahteraan Sosial menentukan siapa menerima bansos." }, R: { l: "Malas, ribet", fx: [-5, 0, 0, -5], n: "Banyak keluarga miskin tak mendapat bantuan karena tidak terdata (exclusion error)." } },
        { who: "Ayah 🧔", t: "Ayah sakit demam tinggi, harus berobat.", L: { l: "Pakai BPJS PBI", fx: [0, 15, 0, 5], n: "Penerima Bantuan Iuran BPJS Kesehatan ditanggung negara." }, R: { l: "Tahan saja, tetap kerja", fx: [5, -20, 0, -10], n: "Penyakit yang dibiarkan bisa menghilangkan pendapatan lebih lama." } },
        { who: "Ibu 👩", t: "Ada pelatihan menjahit gratis dari Balai Latihan Kerja.", L: { l: "Ikut pelatihan", fx: [-5, 0, 0, 5], n: "Meningkatkan keterampilan = investasi modal manusia." }, R: { l: "Tidak sempat", fx: [0, 0, 0, 0], n: "Tanpa keterampilan baru, pendapatan sulit naik." } },
        { who: "Penjual Rokok 🚬", t: "Ayah ingin membeli rokok seperti biasa.", L: { l: "Berhenti, uang untuk telur", fx: [10, 10, 0, 0], n: "Menurut BPS, rokok adalah penyumbang garis kemiskinan terbesar kedua setelah beras." }, R: { l: "Tetap beli", fx: [-10, -5, 0, 5], n: "Uang rokok sebulan setara puluhan butir telur bergizi." } },
        { who: "Bos Pabrik 🏭", t: "Ada lowongan kerja malam dengan upah lembur.", L: { l: "Ambil lembur", fx: [15, -10, 0, -5], n: "Penghasilan naik, tetapi kesehatan dan waktu keluarga berkurang." }, R: { l: "Tolak, jaga kesehatan", fx: [-5, 5, 0, 5], n: "Keseimbangan kerja juga penting." } },
        { who: "Pendamping PKH 🤝", t: "Syarat PKH: anak rutin sekolah dan balita rutin ke posyandu.", L: { l: "Patuhi syarat", fx: [10, 5, 10, 5], n: "Program Keluarga Harapan adalah bantuan tunai bersyarat untuk memutus kemiskinan antargenerasi." }, R: { l: "Ambil uangnya saja", fx: [5, -5, -5, 0], n: "Bila syarat dilanggar, bantuan bisa dihentikan." } },
        { who: "Rentenir 💸", t: "\"Butuh uang buat hajatan? Pinjam saja, bayar dua kali lipat bulan depan.\"", L: { l: "Hajatan sederhana", fx: [5, 0, 0, 5], n: "Kemiskinan kultural: gengsi pesta besar bisa menjerat utang." }, R: { l: "Pinjam rentenir", fx: [10, 0, 0, -20], n: "Utang berbunga tinggi memperdalam kemiskinan." } }
      ]
    },
    challenges: [
      { type: "count", t: "🧾 Susun menu makan bergizi 1 hari untuk 4 orang dengan anggaran Rp50.000. Hitung berapa jenis bahan berbeda!", dur: 90, unit: "bahan", tool: true },
      { type: "nearest", t: "📉 Tebak: berapa persen penduduk miskin Indonesia per Maret 2024 (BPS)?", ans: 9.03, unit: "%", l: "BPS mencatat 9,03% (±25,22 juta jiwa) penduduk miskin pada Maret 2024." }
    ]
  });
  add("pendapatan", {
    khas: "hitung", calc: "pendapatan",
    challenges: [{ type: "list", t: "🧾 Sebutkan contoh pengeluaran KONSUMSI, INVESTASI, PEMERINTAH, dan EKSPOR sebanyak-banyaknya", dur: 60, unit: "contoh" }]
  });
  add("pertumbuhan", {
    khas: "dilema", calc: "pertumbuhan",
    dilemma: {
      title: "Menteri Pembangunan",
      intro: "Kalian adalah menteri perencanaan pembangunan. Pertumbuhan ekonomi tinggi itu bagus, tetapi apakah merata dan berkelanjutan? Jaga keempat indikator tetap di atas nol!",
      meters: [["📈", "Pertumbuhan"], ["⚖️", "Pemerataan"], ["🌳", "Lingkungan"], ["💰", "Kas Negara"]],
      cards: [
        { who: "Investor Asing 🏭", t: "Ingin membangun kawasan industri besar di Pulau Jawa.", L: { l: "Arahkan ke luar Jawa", fx: [5, 15, 0, -5], n: "Pemerataan pembangunan mengurangi ketimpangan Jawa–luar Jawa." }, R: { l: "Setujui di Jawa saja", fx: [15, -10, -5, 5], n: "Pertumbuhan tinggi, tetapi ketimpangan antarwilayah melebar." } },
        { who: "Dirjen Anggaran 📊", t: "Subsidi BBM menyedot ratusan triliun rupiah.", L: { l: "Alihkan ke subsidi tepat sasaran", fx: [0, 10, 5, 10], n: "Subsidi BBM banyak dinikmati kelompok mampu yang punya kendaraan." }, R: { l: "Pertahankan subsidi", fx: [5, -5, -5, -15], n: "Populer, tetapi membebani APBN." } },
        { who: "Bappenas 🗺️", t: "Daerah tertinggal belum punya jalan dan listrik.", L: { l: "Bangun infrastruktur dasar", fx: [5, 15, -5, -15], n: "Infrastruktur membuka akses pasar daerah 3T." }, R: { l: "Fokus kota besar", fx: [10, -15, 0, 5], n: "Daerah tertinggal makin tertinggal." } },
        { who: "Kementerian Pendidikan 🎓", t: "Kualitas SDM rendah menghambat pembangunan.", L: { l: "Investasi pendidikan vokasi", fx: [5, 10, 0, -10], n: "Modal manusia adalah syarat pembangunan jangka panjang." }, R: { l: "Tunda, utamakan proyek fisik", fx: [5, -5, 0, 5], n: "Pertumbuhan tanpa SDM berkualitas sulit berkelanjutan." } },
        { who: "Pengusaha Batu Bara ⛏️", t: "Minta izin ekspor batu bara besar-besaran.", L: { l: "Batasi & dorong energi bersih", fx: [-5, 0, 15, -5], n: "Pembangunan berkelanjutan memenuhi kebutuhan kini tanpa mengorbankan generasi mendatang." }, R: { l: "Ekspor sebanyaknya", fx: [15, 0, -20, 10], n: "PDB naik, tetapi lingkungan rusak dan SDA cepat habis." } },
        { who: "UMKM 🛍️", t: "Pelaku UMKM kesulitan modal usaha.", L: { l: "Perluas KUR bunga rendah", fx: [10, 10, 0, -5], n: "UMKM menyerap ±97% tenaga kerja Indonesia." }, R: { l: "Biarkan pasar", fx: [0, -10, 0, 0], n: "Tanpa akses modal, usaha kecil sulit naik kelas." } },
        { who: "Ekonom 🧑‍🏫", t: "Pertumbuhan 5%, tetapi rasio gini naik.", L: { l: "Pajak progresif & bansos", fx: [-5, 15, 0, 5], n: "Rasio gini mengukur ketimpangan pendapatan (0 = merata, 1 = timpang)." }, R: { l: "Kejar pertumbuhan 7%", fx: [10, -10, -5, 0], n: "Pertumbuhan ≠ pembangunan bila tidak dinikmati semua." } },
        { who: "Kepala Daerah 🏙️", t: "Kota macet parah, kerugian ekonomi triliunan.", L: { l: "Bangun MRT & transportasi publik", fx: [5, 5, 10, -15], n: "Transportasi publik efisien & ramah lingkungan." }, R: { l: "Tambah jalan layang", fx: [5, 0, -10, -10], n: "Jalan baru sering memicu kendaraan pribadi bertambah." } },
        { who: "Kementerian Kesehatan 🩺", t: "Angka stunting masih tinggi.", L: { l: "Program gizi nasional", fx: [0, 10, 0, -10], n: "IPM dihitung dari kesehatan, pendidikan, dan standar hidup layak." }, R: { l: "Fokus PDB dulu", fx: [5, -10, 0, 5], n: "Stunting menurunkan produktivitas generasi mendatang." } },
        { who: "Bank Dunia 🌐", t: "Menawarkan pinjaman besar untuk proyek mercusuar.", L: { l: "Pinjam untuk proyek produktif saja", fx: [5, 5, 0, -5], n: "Utang boleh bila dipakai untuk kegiatan produktif yang menghasilkan." }, R: { l: "Pinjam sebanyaknya", fx: [10, 0, -5, -20], n: "Beban bunga utang menggerus APBN masa depan." } }
      ]
    },
    challenges: [{ type: "list", t: "🏗️ Sebutkan proyek pembangunan di daerahmu yang kamu tahu", dur: 45, unit: "proyek" }]
  });
  add("digital", {
    khas: "juri",
    casesTitle: "Asli atau Tipu?",
    casesCats: ["✅ Aman", "🚨 Penipuan/Berbahaya"],
    cases: [
      { t: "SMS: \"Selamat! Nomor Anda menang Rp100 juta. Transfer biaya admin Rp500 ribu untuk pencairan.\"", a: 1, e: "Hadiah sungguhan tidak pernah meminta biaya di muka." },
      { t: "Pesan WA berisi file \"Undangan_Pernikahan.apk\" dari nomor tak dikenal.", a: 1, e: "File .apk bisa memasang malware pencuri data & m-banking." },
      { t: "Aplikasi m-banking resmi meminta verifikasi sidik jari saat login di HP-mu sendiri.", a: 0, e: "Autentikasi biometrik di aplikasi resmi adalah fitur keamanan." },
      { t: "\"CS bank\" menelepon meminta kode OTP agar rekeningmu tidak diblokir.", a: 1, e: "OTP tidak boleh diberikan kepada siapa pun, termasuk yang mengaku petugas bank." },
      { t: "Toko di marketplace punya ribuan ulasan asli dan kamu membayar lewat sistem marketplace.", a: 0, e: "Pembayaran lewat rekening bersama (escrow) marketplace melindungi pembeli." },
      { t: "Penjual minta transfer langsung ke rekening pribadi dengan alasan \"diskon 50% kalau di luar aplikasi\".", a: 1, e: "Transaksi di luar platform menghilangkan perlindungan pembeli." },
      { t: "Lowongan kerja: \"Gaji Rp15 juta, kerja dari rumah, cukup like video. Deposit dulu Rp200 ribu.\"", a: 1, e: "Modus task scam: pekerjaan yang meminta deposit adalah penipuan." },
      { t: "Pinjaman dari platform yang terdaftar & diawasi OJK, bunga dan biaya dijelaskan di awal.", a: 0, e: "Cek legalitas pinjol di situs OJK. Yang legal wajib transparan." },
      { t: "Investasi kripto \"pasti untung 30% per bulan, ajak teman dapat bonus\".", a: 1, e: "Keuntungan pasti & tinggi + skema rekrut = ciri skema Ponzi." },
      { t: "Link \"bri-promo-hadiah.xyz\" meminta nomor kartu dan PIN.", a: 1, e: "Phishing: domain palsu meniru bank. Bank resmi tidak meminta PIN lewat link." },
      { t: "Pembayaran QRIS di kantin sekolah, nama merchant sesuai nama kantin.", a: 0, e: "QRIS adalah standar pembayaran QR Bank Indonesia. Cek nama merchant sebelum bayar." },
      { t: "Akun Instagram centang biru resmi brand mengumumkan giveaway dan pemenang diumumkan di akun itu.", a: 0, e: "Giveaway resmi tidak meminta transfer. Tetap cek akun asli, bukan akun tiruan." }
    ],
    match: [["E-commerce", "Jual beli lewat internet"], ["Fintech", "Teknologi layanan keuangan"], ["Gig economy", "Kerja lepas berbasis aplikasi"], ["QRIS", "Standar pembayaran QR Bank Indonesia"], ["Phishing", "Penipuan memancing data pribadi"], ["OJK", "Pengawas lembaga jasa keuangan"], ["Startup unicorn", "Valuasi di atas US$1 miliar"], ["Big data", "Kumpulan data besar untuk analisis"]],
    challenges: [{ type: "jury", t: "📱 Buat ide startup 1 kalimat untuk masalah di sekolahmu dan pitch selama 20 detik!", dur: 60 }]
  });
  add("tenagakerja", {
    khas: "arena", calc: "tenagakerja",
    challenges: [
      { type: "list", t: "👷 Sebutkan jenis pekerjaan/profesi yang ada di Indonesia sebanyak-banyaknya", dur: 45, unit: "profesi" },
      { type: "list", t: "🤖 Sebutkan profesi baru yang muncul karena teknologi digital", dur: 45, unit: "profesi" },
      { type: "jury", t: "💼 Simulasi wawancara kerja: perkenalkan dirimu dalam 20 detik ke HRD!", dur: 60 },
      { type: "jury", t: "📄 Buat iklan lowongan kerja yang menarik (posisi, syarat, gaji) dalam 45 detik", dur: 60, tool: true },
      { type: "count", t: "🧱 Simulasi pabrik: lipat bintang/kapal kertas secara 'jalur produksi'. Hasil terbanyak menang!", dur: 90, unit: "produk", tool: true },
      { type: "time", t: "⏱️ Sebutkan 5 jenis pengangguran (friksional, struktural, musiman, siklis, teknologi) secepatnya", dur: 60, better: "low", unit: "detik" }
    ]
  });
})();
