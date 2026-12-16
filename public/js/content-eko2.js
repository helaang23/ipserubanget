/* =========================================================
   IPSeru! — Bab Ekonomi lengkap (kelas X–XII)
   ========================================================= */
CONTENT.add({
  id: "ekodasar", sub: "ekonomi", title: "Konsep Dasar Ilmu Ekonomi", icon: "🧮", khas: "dilema",
  tag: "Kelangkaan memaksa memilih: setiap pilihan punya biaya peluang!",
  c: [
    ["Kelangkaan", "Masalah pokok ekonomi: kebutuhan manusia tidak terbatas, sedangkan alat pemuas (sumber daya) terbatas. Kelangkaan memaksa manusia memilih.", "Uang saku Rp50.000 harus dipilih untuk kuota internet atau buku."],
    ["Kebutuhan & Alat Pemuas", "Kebutuhan menurut intensitas: primer, sekunder, tersier. Menurut waktu: sekarang, masa depan. Barang ekonomi (langka, perlu pengorbanan), barang bebas (melimpah, misalnya udara), dan barang ilegal. Barang substitusi (saling menggantikan) dan komplementer (saling melengkapi).", "Kopi dan gula = komplementer; teh dan kopi = substitusi."],
    ["Biaya Peluang", "Opportunity cost = nilai alternatif terbaik yang dikorbankan saat memilih. Skala prioritas membantu memilih secara rasional.", "Memilih kuliah berarti mengorbankan gaji jika langsung bekerja."],
    ["Prinsip & Motif Ekonomi", "Prinsip ekonomi: dengan pengorbanan tertentu memperoleh hasil maksimal, atau hasil tertentu dengan pengorbanan minimal. Motif: memenuhi kebutuhan, mencari keuntungan, sosial, kekuasaan, dan penghargaan.", "Membandingkan harga beberapa toko sebelum membeli."],
    ["Masalah Pokok Ekonomi", "Klasik: produksi, distribusi, konsumsi. Modern (Samuelson): what (apa yang diproduksi), how (bagaimana memproduksi), for whom (untuk siapa diproduksi). Kurva kemungkinan produksi (PPF) menggambarkan kombinasi produksi maksimal.", "Negara memilih memproduksi beras atau senjata: titik pada PPF."],
    ["Pembagian Ilmu Ekonomi", "Ekonomi deskriptif, teori, dan terapan. Mikroekonomi (perilaku individu, rumah tangga, perusahaan, harga) dan makroekonomi (agregat: inflasi, PDB, pengangguran). Pendekatan positif (apa adanya) vs normatif (seharusnya).", "Harga cabai di pasar = mikro; inflasi nasional = makro."]
  ],
  q: [
    ["Inti masalah ekonomi adalah…", "Kemiskinan|Kelangkaan|Pengangguran|Inflasi", 1, 1, "Kebutuhan tak terbatas, sumber daya terbatas."],
    ["Nilai alternatif terbaik yang dikorbankan disebut…", "Biaya tetap|Biaya peluang|Biaya produksi|Biaya marginal", 1, 1, "Opportunity cost."],
    ["Pensil dan penghapus adalah contoh barang…", "Substitusi|Komplementer|Bebas|Inferior", 1, 1, "Saling melengkapi."],
    ["Masalah 'for whom' berkaitan dengan…", "Jenis barang yang diproduksi|Cara produksi|Distribusi hasil produksi kepada siapa|Jumlah uang beredar", 2, 2, "Untuk siapa barang diproduksi (distribusi)."],
    ["Pernyataan 'Pemerintah seharusnya menaikkan upah minimum' termasuk ekonomi…", "Positif|Normatif|Deskriptif|Mikro murni", 1, 3, "Normatif memuat penilaian 'seharusnya'."],
    ["Kajian tentang laju inflasi nasional termasuk…", "Mikroekonomi|Makroekonomi|Ekonomi deskriptif|Manajemen", 1, 2, "Makro mengkaji agregat."],
    ["Udara yang kita hirup termasuk barang…", "Ekonomi|Bebas|Ilegal|Modal", 1, 1, "Jumlahnya melimpah dan tanpa pengorbanan."],
    ["Titik di dalam kurva PPF menunjukkan…", "Produksi efisien|Sumber daya belum digunakan sepenuhnya|Produksi mustahil|Pertumbuhan ekonomi", 1, 3, "Di dalam kurva = tidak efisien; di luar = belum tercapai."]
  ],
  p: [["Substitusi", "Komplementer", "Substitusi saling menggantikan; komplementer saling melengkapi."], ["Mikroekonomi", "Makroekonomi", "Mikro = unit individu; makro = agregat nasional."], ["Barang ekonomi", "Barang bebas", "Ekonomi langka dan perlu pengorbanan; bebas melimpah."], ["Ekonomi positif", "Ekonomi normatif", "Positif = apa adanya; normatif = bagaimana seharusnya."]],
  so: ["Kebutuhan primer, sekunder, atau tersier?", "Primer|Sekunder|Tersier", ["Makanan pokok@0", "Televisi@1", "Mobil mewah@2", "Pakaian layak@0", "Kulkas@1", "Kapal pesiar@2", "Rumah tinggal@0", "Sepeda motor@1", "Perhiasan berlian@2"]],
  e: [["Kamu membuat skala prioritas sebelum belanja.", 2, "Pilihan rasional."], ["Kamu membeli barang karena gengsi.", -2, "Bukan prinsip ekonomi."], ["Kamu membandingkan harga sebelum membeli.", 1, "Menerapkan prinsip ekonomi."], ["Kamu menghabiskan uang saku di hari pertama.", -2, "Kelangkaan terasa di akhir pekan."], ["Kamu menabung sebagian uang saku.", 2, "Kebutuhan masa depan."]],
  x: { dilemma: { title: "Uang Saku Sebulan", intro: "Kamu siswa SMA dengan uang saku terbatas. Setiap pilihan punya biaya peluang. Jaga keempat meter!", meters: [["💰", "Uang"], ["🎓", "Belajar"], ["😊", "Sosial"], ["❤️", "Kesehatan"]], cards: [
    { who: "📱 Teman", t: "Teman mengajak nonton bioskop dan makan di mal (Rp100.000).", L: { l: "Ikut", fx: [-20, 0, 15, 0], n: "Senang, tetapi biaya peluangnya buku latihan UTBK." }, R: { l: "Tolak dengan sopan", fx: [5, 5, -10, 0], n: "Hemat, tetapi kehilangan momen bersama." } },
    { who: "📚 Guru", t: "Buku latihan soal UTBK (Rp85.000) sangat membantu.", L: { l: "Pinjam dari perpustakaan", fx: [0, 5, 0, 0], n: "Alternatif cerdas tanpa biaya." }, R: { l: "Beli baru", fx: [-15, 15, 0, 0], n: "Investasi pendidikan." } },
    { who: "🍜 Kantin", t: "Lapar. Pilih makan bergizi (Rp15.000) atau camilan murah (Rp5.000)?", L: { l: "Camilan murah", fx: [5, -5, 0, -10], n: "Hemat sekarang, tapi gizi kurang." }, R: { l: "Makan bergizi", fx: [-5, 5, 0, 10], n: "Kesehatan adalah aset." } },
    { who: "🎮 Iklan", t: "Diskon item gim 70% hari ini saja!", L: { l: "Beli", fx: [-15, -5, 5, 0], n: "Iklan memanfaatkan rasa takut ketinggalan (FOMO)." }, R: { l: "Abaikan", fx: [5, 0, 0, 0], n: "Kebutuhan ≠ keinginan." } },
    { who: "🧑‍🤝‍🧑 Kakak", t: "Kakak menawarkan kerja paruh waktu desain poster akhir pekan.", L: { l: "Fokus belajar", fx: [0, 5, 0, 5], n: "Waktu istirahat terjaga." }, R: { l: "Ambil kerjanya", fx: [20, -10, 0, -5], n: "Uang bertambah, waktu belajar berkurang: biaya peluang!" } },
    { who: "🚌 Transport", t: "Naik ojol (Rp20.000) atau bus sekolah gratis tapi berangkat lebih pagi?", L: { l: "Ojol", fx: [-10, 0, 0, 5], n: "Nyaman tetapi mahal." }, R: { l: "Bus gratis", fx: [5, 0, 5, -5], n: "Hemat, sedikit lelah." } },
    { who: "🎂 Sahabat", t: "Sahabat ulang tahun. Hadiah mahal atau hadiah buatan sendiri?", L: { l: "Buatan sendiri", fx: [0, 0, 10, 0], n: "Nilai sosial tak selalu soal harga." }, R: { l: "Beli mahal", fx: [-15, 0, 10, 0], n: "Senang, tapi menguras uang." } },
    { who: "🏦 Ibu", t: "Ibu menawarkan membuka tabungan pelajar.", L: { l: "Nanti saja", fx: [0, 0, 0, 0], n: "Kesempatan membangun kebiasaan menabung terlewat." }, R: { l: "Buka & sisihkan 10%", fx: [10, 5, 0, 0], n: "Menabung untuk kebutuhan masa depan." } }
  ] } },
  t: ["Kelangkaan = Kondisi ketika sumber daya terbatas dibanding kebutuhan yang tidak terbatas", "Kebutuhan = Keinginan manusia terhadap barang atau jasa", "Barang ekonomi = Barang yang langka dan memerlukan pengorbanan untuk memperolehnya", "Barang bebas = Barang yang jumlahnya melimpah dan tanpa pengorbanan", "Barang substitusi = Barang yang dapat saling menggantikan", "Barang komplementer = Barang yang saling melengkapi", "Biaya peluang = Nilai alternatif terbaik yang dikorbankan saat memilih", "Skala prioritas = Daftar kebutuhan berdasarkan tingkat kepentingan", "Prinsip ekonomi = Pengorbanan tertentu untuk hasil maksimal", "Motif ekonomi = Alasan seseorang melakukan kegiatan ekonomi", "Mikroekonomi = Ilmu ekonomi yang mempelajari unit individu", "Makroekonomi = Ilmu ekonomi yang mempelajari perekonomian secara agregat", "PPF = Kurva kemungkinan produksi", "Ekonomi normatif = Analisis ekonomi tentang apa yang seharusnya", "Ekonomi positif = Analisis ekonomi tentang apa yang terjadi"]
});

CONTENT.add({
  id: "sistemeko", sub: "ekonomi", title: "Sistem Ekonomi", icon: "🏛️", khas: "juri",
  tag: "Sidang juri: ciri ini termasuk sistem tradisional, komando, pasar, atau campuran?",
  c: [
    ["Pengertian Sistem Ekonomi", "Cara suatu negara mengatur kegiatan ekonominya untuk menjawab masalah what, how, dan for whom.", "Indonesia memakai sistem ekonomi Pancasila."],
    ["Sistem Tradisional", "Berdasar adat dan kebiasaan, teknologi sederhana, belum ada pembagian kerja jelas, sering barter.", "Masyarakat Baduy Dalam."],
    ["Sistem Komando (Terpusat)", "Seluruh kegiatan ekonomi diatur pemerintah, faktor produksi milik negara, dan tidak ada persaingan. Contoh: Korea Utara.", "Kelebihan: pemerataan terencana; kekurangan: matinya kreativitas."],
    ["Sistem Pasar (Liberal)", "Kegiatan diserahkan pada mekanisme pasar, hak milik swasta, persaingan bebas, dan laissez-faire (Adam Smith, invisible hand).", "Kelebihan: inovasi tinggi; kekurangan: kesenjangan dan monopoli."],
    ["Sistem Campuran & Ekonomi Pancasila", "Campuran: pemerintah dan swasta berperan bersama. Indonesia: demokrasi ekonomi berlandaskan Pancasila dan Pasal 33 UUD 1945. Cabang produksi penting dikuasai negara; bumi, air, dan kekayaan alam untuk kemakmuran rakyat. Pelaku: BUMN, BUMS, dan koperasi.", "PLN dan Pertamina sebagai BUMN mengelola cabang produksi vital."]
  ],
  q: [
    ["Sistem ekonomi dengan prinsip laissez-faire adalah sistem…", "Komando|Pasar (liberal)|Tradisional|Campuran", 1, 1, "Laissez-faire = biarkan pasar bekerja."],
    ["Tokoh yang memperkenalkan konsep invisible hand adalah…", "Karl Marx|Adam Smith|Keynes|Mohammad Hatta", 1, 2, "Wealth of Nations (1776)."],
    ["Landasan konstitusional sistem ekonomi Indonesia adalah…", "Pasal 27 UUD 1945|Pasal 33 UUD 1945|Pasal 1 UUD 1945|Pasal 29 UUD 1945", 1, 1, "Pasal 33: perekonomian disusun sebagai usaha bersama atas asas kekeluargaan."],
    ["Kelemahan sistem ekonomi komando adalah…", "Kesenjangan tinggi|Kreativitas masyarakat terhambat|Monopoli swasta|Persaingan bebas", 1, 2, "Semua diatur negara."],
    ["Ciri free fight liberalism yang dihindari dalam ekonomi Pancasila adalah…", "Koperasi|Persaingan bebas saling mematikan|Peran negara|Gotong royong", 1, 3, "Demokrasi ekonomi menghindari free fight liberalism, etatisme, dan monopoli."],
    ["Masyarakat yang masih melakukan barter dan berpegang pada adat menggunakan sistem…", "Tradisional|Pasar|Komando|Campuran", 0, 1, "Sistem tradisional."],
    ["Ekonomi yang terlalu didominasi negara sehingga mematikan inisiatif rakyat disebut…", "Etatisme|Liberalisme|Kapitalisme|Merkantilisme", 0, 3, "Etatisme juga dihindari dalam ekonomi Pancasila."]
  ],
  p: [["Sistem pasar", "Sistem komando", "Pasar diatur mekanisme pasar; komando diatur pemerintah."], ["Etatisme", "Free fight liberalism", "Etatisme dominasi negara; free fight persaingan bebas saling mematikan."], ["BUMN", "BUMS", "BUMN milik negara; BUMS milik swasta."], ["Tradisional", "Campuran", "Tradisional berdasar adat; campuran memadukan pasar dan pemerintah."]],
  so: ["Ciri sistem ekonomi apa?", "Tradisional|Komando|Pasar|Campuran", ["Barter berdasarkan adat@0", "Semua harga ditentukan negara@1", "Persaingan bebas tanpa campur tangan@2", "Pemerintah dan swasta berperan bersama@3", "Teknologi sangat sederhana@0", "Tidak ada hak milik pribadi atas alat produksi@1", "Harga ditentukan permintaan dan penawaran@2", "BUMN, BUMS, dan koperasi berdampingan@3"]],
  e: [["Pemerintah menjaga harga BBM tetap terjangkau.", 2, "Peran negara dalam ekonomi campuran."], ["Satu perusahaan memonopoli air bersih.", -3, "Bertentangan dengan Pasal 33."], ["Koperasi desamu berkembang.", 2, "Koperasi sebagai sokoguru."], ["Pasar diserahkan sepenuhnya, harga obat melonjak.", -2, "Pasar bebas bisa merugikan rakyat."], ["UMKM mendapat KUR.", 2, "Ekonomi kerakyatan."]],
  t: ["Sistem ekonomi = Cara negara mengatur kegiatan ekonomi", "Sistem ekonomi tradisional = Sistem berdasarkan adat dan kebiasaan", "Sistem ekonomi komando = Sistem ekonomi yang diatur penuh oleh pemerintah", "Sistem ekonomi pasar = Sistem ekonomi yang diserahkan pada mekanisme pasar", "Sistem ekonomi campuran = Perpaduan peran pemerintah dan swasta", "Laissez-faire = Prinsip membiarkan pasar bekerja tanpa campur tangan", "Invisible hand = Konsep Adam Smith tentang tangan tak terlihat yang mengatur pasar", "Demokrasi ekonomi = Sistem ekonomi Indonesia berasas kekeluargaan", "Etatisme = Dominasi negara yang mematikan inisiatif masyarakat", "Free fight liberalism = Persaingan bebas yang saling mematikan", "Monopoli = Penguasaan pasar oleh satu penjual", "BUMN = Badan Usaha Milik Negara", "BUMS = Badan Usaha Milik Swasta", "Barter = Pertukaran barang dengan barang", "Pasal 33 UUD 1945 = Dasar hukum perekonomian Indonesia"]
});

CONTENT.add({
  id: "pelaku", sub: "ekonomi", title: "Pelaku Ekonomi & Circular Flow", icon: "🔁", khas: "tebak",
  tag: "Rumah tangga, perusahaan, pemerintah, luar negeri: peragakan arus ekonominya!",
  c: [
    ["Pelaku Ekonomi", "Rumah tangga konsumen (RTK), rumah tangga produsen (RTP), pemerintah, dan masyarakat luar negeri. Masing-masing berperan sebagai konsumen, produsen, atau distributor.", "Ayahmu bekerja di pabrik: RTK menyediakan tenaga kerja ke RTP."],
    ["Peran Rumah Tangga", "RTK: pemilik faktor produksi (tenaga kerja, modal, tanah, kewirausahaan) dan konsumen. RTP: menghasilkan barang/jasa dan membayar balas jasa (upah, sewa, bunga, laba).", "Uang sewa ruko dari perusahaan ke pemilik tanah."],
    ["Peran Pemerintah", "Regulator (membuat aturan), produsen (BUMN), konsumen (belanja negara), dan distributor. Menarik pajak dan memberi subsidi.", "Subsidi pupuk bagi petani."],
    ["Diagram Interaksi (Circular Flow)", "Dua sektor: RTK–RTP. Tiga sektor: + pemerintah. Empat sektor (perekonomian terbuka): + luar negeri (ekspor-impor). Pasar faktor produksi dan pasar output menghubungkan keduanya.", "Ekspor kopi Indonesia = arus barang ke luar negeri, arus uang masuk."],
    ["Faktor Produksi & Balas Jasa", "Tanah/alam → sewa; tenaga kerja → upah/gaji; modal → bunga; kewirausahaan → laba (profit).", "Pemilik modal yang menyimpan uang di bank menerima bunga."]
  ],
  q: [
    ["Balas jasa atas faktor produksi modal adalah…", "Upah|Sewa|Bunga|Laba", 2, 1, "Modal → bunga."],
    ["Peran pemerintah membuat regulasi upah minimum disebut sebagai…", "Konsumen|Regulator|Produsen|Distributor", 1, 1, "Pemerintah sebagai pengatur."],
    ["Diagram circular flow yang memasukkan ekspor-impor adalah model…", "Dua sektor|Tiga sektor|Empat sektor|Satu sektor", 2, 2, "Perekonomian terbuka."],
    ["Rumah tangga konsumen menyediakan … ke pasar faktor produksi.", "Barang jadi|Faktor produksi|Pajak|Subsidi", 1, 2, "Tenaga kerja, modal, tanah, kewirausahaan."],
    ["Pengusaha mendapat balas jasa berupa…", "Upah|Sewa|Bunga|Laba", 3, 1, "Kewirausahaan → laba."],
    ["Pasar yang mempertemukan permintaan dan penawaran barang jadi disebut pasar…", "Faktor produksi|Output (barang dan jasa)|Modal|Tenaga kerja", 1, 2, "Pasar output."],
    ["Peran masyarakat luar negeri dalam perekonomian Indonesia adalah…", "Membuat UU|Sebagai pembeli ekspor dan pemasok impor|Mencetak rupiah|Menarik pajak", 1, 2, "Ekspor-impor, investasi, dan pinjaman."]
  ],
  p: [["RTK", "RTP", "RTK = konsumen dan pemilik faktor produksi; RTP = produsen."], ["Pasar faktor produksi", "Pasar output", "Faktor = jual beli faktor produksi; output = jual beli barang jadi."], ["Pajak", "Subsidi", "Pajak dari rakyat ke pemerintah; subsidi dari pemerintah ke rakyat."], ["Upah", "Laba", "Upah = balas jasa tenaga kerja; laba = balas jasa kewirausahaan."]],
  so: ["Pasangkan faktor produksi dengan balas jasanya.", "Sewa|Upah|Bunga|Laba", ["Tanah sawah disewakan@0", "Gaji karyawan@1", "Deposito di bank@2", "Keuntungan pemilik usaha@3", "Kontrakan rumah@0", "Honor guru les@1", "Kredit modal usaha@2", "Hasil kerja wirausahawan@3"]],
  e: [["Kamu memulai usaha kecil dan merekrut teman.", 2, "Kamu kini menjadi RTP."], ["Orang tuamu menunggak pajak.", -2, "Pajak membiayai layanan publik."], ["Desamu mengekspor kerajinan.", 3, "Perekonomian terbuka."], ["Kamu membeli produk lokal.", 1, "Konsumsi menggerakkan produsen dalam negeri."], ["Pemerintah memberi subsidi pupuk.", 2, "Pemerintah sebagai pelaku ekonomi."]],
  t: ["Pelaku ekonomi = Pihak yang melakukan kegiatan ekonomi", "Rumah tangga konsumen = Pelaku yang menggunakan barang dan jasa serta pemilik faktor produksi", "Rumah tangga produsen = Pelaku yang menghasilkan barang dan jasa", "Circular flow = Diagram arus melingkar kegiatan ekonomi antarpelaku", "Pasar faktor produksi = Pasar yang memperjualbelikan faktor produksi", "Pasar output = Pasar barang dan jasa hasil produksi", "Faktor produksi = Sumber daya untuk menghasilkan barang, yaitu tanah, tenaga kerja, modal, dan kewirausahaan", "Sewa = Balas jasa atas penggunaan tanah", "Upah = Balas jasa atas tenaga kerja", "Bunga = Balas jasa atas modal", "Laba = Balas jasa atas kewirausahaan", "Subsidi = Bantuan pemerintah untuk menurunkan harga barang", "Perekonomian terbuka = Perekonomian yang melibatkan hubungan dengan luar negeri", "Regulator = Peran pemerintah sebagai pembuat aturan", "Ekspor = Penjualan barang ke luar negeri"]
});

CONTENT.add({
  id: "pasar", sub: "ekonomi", title: "Permintaan, Penawaran & Pasar", icon: "🛒", khas: "hitung",
  tag: "Hitung harga keseimbangan, elastisitas, laba, dan BEP!", calc: "pasar",
  c: [
    ["Hukum Permintaan & Penawaran", "Permintaan: jika harga naik, jumlah yang diminta turun (ceteris paribus). Penawaran: jika harga naik, jumlah yang ditawarkan naik. Faktor permintaan: harga, pendapatan, selera, barang lain, ekspektasi. Faktor penawaran: biaya produksi, teknologi, harga input, pajak.", "Harga cabai naik → pembeli mengurangi pembelian."],
    ["Keseimbangan Pasar", "Terjadi saat Qd = Qs. Kelebihan permintaan (shortage) mendorong harga naik; kelebihan penawaran (surplus) mendorong harga turun. Pergeseran kurva vs pergerakan sepanjang kurva.", "Qd = 100 − 2P dan Qs = 20 + 2P → P = 20, Q = 60."],
    ["Elastisitas", "Koefisien elastisitas: elastis (E>1), inelastis (E<1), uniter (E=1), elastis sempurna (E=∞), inelastis sempurna (E=0). Barang kebutuhan pokok cenderung inelastis.", "Beras inelastis: harga naik, orang tetap membeli."],
    ["Struktur Pasar", "Persaingan sempurna (banyak penjual, barang homogen), monopoli (satu penjual), oligopoli (sedikit penjual), persaingan monopolistik (banyak penjual, produk terdiferensiasi), monopsoni (satu pembeli), oligopsoni.", "Operator seluler = oligopoli; PLN = monopoli; warung makan = persaingan monopolistik."],
    ["Biaya, Penerimaan & Laba", "TC = FC + VC. TR = P × Q. Laba = TR − TC. Break even point (BEP) = FC ÷ (P − VC per unit).", "Usaha kopi kekinian menghitung BEP sebelum buka."]
  ],
  q: [
    ["Menurut hukum permintaan, jika harga naik maka…", "Permintaan naik|Jumlah yang diminta turun|Penawaran turun|Harga turun", 1, 1, "Berlaku ceteris paribus."],
    ["Qd = 120 − 3P dan Qs = −30 + 2P. Harga keseimbangan…", "20|30|40|50", 1, 2, "120 − 3P = −30 + 2P → 5P = 150 → P = 30."],
    ["Pasar dengan sedikit penjual yang saling memengaruhi disebut…", "Monopoli|Oligopoli|Persaingan sempurna|Monopsoni", 1, 1, "Contoh: operator seluler, maskapai."],
    ["Koefisien elastisitas 0,4 berarti permintaan…", "Elastis|Inelastis|Uniter|Elastis sempurna", 1, 2, "E < 1 inelastis."],
    ["Faktor yang menggeser kurva penawaran ke kanan adalah…", "Harga barang itu sendiri naik|Kemajuan teknologi produksi|Pajak naik|Biaya bahan baku naik", 1, 3, "Teknologi menurunkan biaya sehingga penawaran bertambah."],
    ["Pasar dengan satu pembeli dan banyak penjual disebut…", "Monopoli|Monopsoni|Oligopsoni|Oligopoli", 1, 2, "Contoh: pabrik gula tunggal yang membeli tebu petani."],
    ["Penjual kopi: FC Rp3.000.000, harga Rp15.000, VC Rp5.000 per gelas. BEP unit…", "200 gelas|300 gelas|600 gelas|150 gelas", 1, 3, "3.000.000 ÷ (15.000 − 5.000) = 300."],
    ["Lembaga pengawas persaingan usaha di Indonesia adalah…", "OJK|KPPU|BPK|LPS", 1, 2, "Komisi Pengawas Persaingan Usaha."]
  ],
  p: [["Permintaan", "Penawaran", "Permintaan dari pembeli; penawaran dari penjual."], ["Monopoli", "Monopsoni", "Monopoli satu penjual; monopsoni satu pembeli."], ["Elastis", "Inelastis", "Elastis responsif terhadap perubahan harga; inelastis kurang responsif."], ["Biaya tetap", "Biaya variabel", "Tetap tidak bergantung jumlah produksi; variabel berubah sesuai produksi."]],
  so: ["Struktur pasar apa?", "Persaingan sempurna|Monopoli|Oligopoli|Persaingan monopolistik", ["Pedagang sayur di pasar tradisional@0", "PLN menyalurkan listrik@1", "Operator seluler@2", "Restoran dan warung makan@3", "Petani padi@0", "PT KAI untuk kereta api@1", "Industri semen@2", "Produk sampo berbagai merek@3"]],
  e: [["Kamu menghitung BEP sebelum berjualan.", 2, "Perencanaan usaha yang matang."], ["Kamu menimbun barang agar harga naik.", -3, "Penimbunan merugikan konsumen dan melanggar hukum."], ["Kamu memanfaatkan diskon untuk kebutuhan pokok.", 1, "Pembeli rasional."], ["Usahamu rugi karena biaya tidak dicatat.", -2, "Catat biaya tetap dan variabel."], ["Kamu menjual produk unik yang berbeda dari pesaing.", 2, "Diferensiasi produk."]],
  t: ["Permintaan = Jumlah barang yang ingin dan mampu dibeli pada berbagai tingkat harga", "Penawaran = Jumlah barang yang ingin dan mampu dijual pada berbagai tingkat harga", "Ceteris paribus = Faktor lain dianggap tetap", "Harga keseimbangan = Harga saat jumlah permintaan sama dengan penawaran", "Elastisitas = Tingkat kepekaan permintaan atau penawaran terhadap perubahan harga", "Inelastis = Perubahan jumlah lebih kecil daripada perubahan harga", "Persaingan sempurna = Pasar dengan banyak penjual dan pembeli serta barang homogen", "Monopoli = Pasar dengan satu penjual", "Oligopoli = Pasar dengan sedikit penjual", "Monopsoni = Pasar dengan satu pembeli", "Persaingan monopolistik = Pasar dengan banyak penjual dan produk terdiferensiasi", "Biaya tetap = Biaya yang tidak berubah meski jumlah produksi berubah", "Biaya variabel = Biaya yang berubah sesuai jumlah produksi", "BEP = Titik impas saat penerimaan sama dengan biaya total", "KPPU = Komisi Pengawas Persaingan Usaha", "Kartel = Kesepakatan produsen untuk mengatur harga atau produksi"]
});

CONTENT.add({
  id: "lembagakeu", sub: "ekonomi", title: "Lembaga Keuangan & Pasar Modal", icon: "🏦", khas: "galisitus",
  tag: "Pasangkan lembaga keuangan dengan fungsinya, seperti menggali harta karun!",
  c: [
    ["Lembaga Keuangan Bank", "Bank menghimpun dana (tabungan, giro, deposito) dan menyalurkan kredit. Jenis: bank sentral (Bank Indonesia), bank umum, dan BPR. Prinsip: konvensional (bunga) dan syariah (bagi hasil: mudharabah, musyarakah; jual beli: murabahah).", "Murabahah: bank membeli motor lalu menjualnya kepadamu dengan margin."],
    ["Lembaga Keuangan Bukan Bank", "Asuransi, pegadaian, dana pensiun, modal ventura, leasing (sewa guna usaha), anjak piutang (factoring), dan koperasi simpan pinjam.", "Pegadaian: 'Mengatasi masalah tanpa masalah.'"],
    ["Pasar Modal", "Tempat jual beli instrumen keuangan jangka panjang: saham (bukti kepemilikan, keuntungan dividen dan capital gain), obligasi (surat utang, keuntungan kupon), reksa dana, dan sukuk. Bursa Efek Indonesia (BEI). IPO = penawaran saham perdana.", "Membeli saham BUMN mulai dari 1 lot (100 lembar)."],
    ["OJK & LPS", "OJK (Otoritas Jasa Keuangan) mengawasi seluruh sektor jasa keuangan. LPS menjamin simpanan nasabah bank hingga Rp2 miliar per nasabah per bank (dengan syarat bunga wajar).", "Cek legalitas pinjol di situs OJK."],
    ["Fintech & Literasi", "Fintech: dompet digital, pinjaman daring (P2P lending), dan urun dana. Waspadai pinjol ilegal dan investasi bodong: ciri-cirinya imbal hasil tidak wajar, tanpa izin OJK, dan skema ponzi.", "Prinsip 2L: legal dan logis."]
  ],
  q: [
    ["Lembaga yang mengawasi industri jasa keuangan di Indonesia adalah…", "BI|OJK|LPS|BPK", 1, 1, "Otoritas Jasa Keuangan sejak 2011/2013."],
    ["Keuntungan pemegang saham berupa pembagian laba disebut…", "Kupon|Dividen|Bunga|Premi", 1, 1, "Dividen."],
    ["Akad bagi hasil usaha antara bank syariah dan nasabah disebut…", "Murabahah|Mudharabah|Wadiah|Ijarah", 1, 2, "Mudharabah = bagi hasil; murabahah = jual beli."],
    ["Surat pengakuan utang jangka panjang disebut…", "Saham|Obligasi|Reksa dana|Cek", 1, 1, "Obligasi memberi kupon."],
    ["LPS menjamin simpanan nasabah maksimal…", "Rp100 juta|Rp500 juta|Rp2 miliar|Tak terbatas", 2, 2, "Per nasabah per bank."],
    ["Perusahaan yang membeli piutang dagang perusahaan lain disebut…", "Leasing|Anjak piutang (factoring)|Modal ventura|Pegadaian", 1, 3, "Factoring."],
    ["Ciri investasi bodong adalah…", "Terdaftar di OJK|Menjanjikan untung tinggi tanpa risiko|Ada prospektus|Imbal hasil wajar", 1, 1, "Waspada imbal hasil tidak wajar."]
  ],
  p: [["Saham", "Obligasi", "Saham = bukti kepemilikan; obligasi = surat utang."], ["Mudharabah", "Murabahah", "Mudharabah = bagi hasil; murabahah = jual beli dengan margin."], ["OJK", "LPS", "OJK mengawasi; LPS menjamin simpanan."], ["Bank umum", "BPR", "Bank umum memberi jasa lalu lintas pembayaran; BPR tidak."]],
  so: ["Lembaga keuangan bank atau bukan bank?", "Bank|Bukan bank", ["Bank Rakyat Indonesia@0", "Pegadaian@1", "BPR Desa@0", "Asuransi jiwa@1", "Bank syariah@0", "Dana pensiun@1", "Perusahaan leasing@1", "Bank Indonesia@0"]],
  e: [["Kamu mengecek izin OJK sebelum berinvestasi.", 2, "Legal dan logis."], ["Kamu tergiur investasi untung 20% per bulan.", -3, "Investasi bodong."], ["Kamu menabung di bank yang dijamin LPS.", 2, "Simpanan aman."], ["Kamu meminjam di pinjol ilegal.", -3, "Bunga mencekik dan penagihan tidak etis."], ["Kamu belajar reksa dana untuk tujuan kuliah.", 2, "Investasi sesuai tujuan."]],
  t: ["Lembaga keuangan = Badan yang menghimpun dan menyalurkan dana masyarakat", "Bank sentral = Bank yang mengatur kebijakan moneter, yaitu Bank Indonesia", "BPR = Bank Perkreditan Rakyat", "Deposito = Simpanan berjangka yang hanya dapat diambil pada waktu tertentu", "Giro = Simpanan yang dapat ditarik dengan cek atau bilyet giro", "Mudharabah = Akad bagi hasil dalam perbankan syariah", "Murabahah = Akad jual beli dengan margin keuntungan", "Pegadaian = Lembaga pemberi pinjaman dengan jaminan barang bergerak", "Leasing = Sewa guna usaha", "Saham = Bukti kepemilikan atas suatu perusahaan", "Obligasi = Surat utang jangka panjang", "Dividen = Bagian laba yang dibagikan kepada pemegang saham", "IPO = Penawaran saham perdana kepada publik", "OJK = Otoritas Jasa Keuangan", "LPS = Lembaga Penjamin Simpanan", "Reksa dana = Wadah dana investor yang dikelola manajer investasi"]
});

CONTENT.add({
  id: "moneter", sub: "ekonomi", title: "Bank Sentral, Uang & Inflasi", icon: "💵", khas: "hitung",
  tag: "Hitung inflasi, bunga riil, dan penciptaan uang!", calc: "moneter",
  c: [
    ["Uang", "Syarat uang: diterima umum, tahan lama, mudah dibawa, mudah dibagi, nilai stabil. Fungsi asli: alat tukar dan satuan hitung; fungsi turunan: penimbun kekayaan, alat pembayaran utang. Jenis: uang kartal (kertas, logam), uang giral (cek, bilyet giro), dan uang elektronik.", "QRIS memudahkan pembayaran digital."],
    ["Bank Indonesia", "Tujuan tunggal BI: mencapai dan memelihara kestabilan nilai rupiah. Tugas: menetapkan dan melaksanakan kebijakan moneter, mengatur sistem pembayaran, serta menjaga stabilitas sistem keuangan (makroprudensial). BI independen.", "BI mengumumkan BI-Rate setiap bulan."],
    ["Kebijakan Moneter", "Ekspansif (menambah uang beredar saat resesi) dan kontraktif (mengurangi uang beredar saat inflasi). Instrumen: operasi pasar terbuka, suku bunga acuan (BI-Rate), giro wajib minimum, fasilitas diskonto, dan imbauan moral.", "Inflasi tinggi → BI menaikkan BI-Rate."],
    ["Inflasi", "Kenaikan harga umum secara terus-menerus. Penyebab: demand-pull (permintaan meningkat), cost-push (biaya produksi naik), dan bertambahnya uang beredar. Tingkat: ringan (<10%), sedang (10–30%), berat (30–100%), hiperinflasi (>100%). Diukur dengan IHK.", "Kenaikan harga BBM memicu cost-push inflation."],
    ["Dampak & Deflasi", "Inflasi merugikan penerima pendapatan tetap dan penabung, tetapi menguntungkan debitur. Deflasi = penurunan harga umum terus-menerus yang dapat menekan produksi.", "Pensiunan merasa daya belinya turun saat inflasi."]
  ],
  q: [
    ["Tujuan tunggal Bank Indonesia adalah…", "Memaksimalkan laba|Mencapai dan memelihara kestabilan nilai rupiah|Menarik pajak|Mengawasi BUMN", 1, 1, "UU Bank Indonesia."],
    ["Inflasi akibat kenaikan biaya produksi disebut…", "Demand-pull inflation|Cost-push inflation|Hiperinflasi|Deflasi", 1, 1, "Cost-push."],
    ["Untuk menekan inflasi, BI dapat…", "Menurunkan BI-Rate|Menaikkan BI-Rate|Membeli SBN besar-besaran|Menurunkan giro wajib minimum", 1, 2, "Kebijakan kontraktif."],
    ["Cek dan bilyet giro termasuk uang…", "Kartal|Giral|Elektronik|Logam", 1, 1, "Uang giral."],
    ["Inflasi 35% per tahun tergolong…", "Ringan|Sedang|Berat|Hiper", 2, 2, "30–100% = berat."],
    ["Pihak yang dirugikan oleh inflasi adalah…", "Debitur|Penerima pendapatan tetap|Spekulan barang|Produsen dengan stok", 1, 2, "Daya beli gaji tetap menurun."],
    ["IHK naik dari 120 ke 126. Inflasinya…", "4%|5%|6%|10%", 1, 3, "(126 − 120) ÷ 120 × 100% = 5%."],
    ["Instrumen moneter berupa jual beli surat berharga oleh BI disebut…", "Giro wajib minimum|Operasi pasar terbuka|Fasilitas diskonto|Moral suasion", 1, 2, "Open market operation."]
  ],
  p: [["Kebijakan ekspansif", "Kebijakan kontraktif", "Ekspansif menambah uang beredar; kontraktif menguranginya."], ["Inflasi", "Deflasi", "Inflasi = harga naik terus; deflasi = harga turun terus."], ["Uang kartal", "Uang giral", "Kartal = kertas dan logam; giral = cek dan giro."], ["Demand-pull", "Cost-push", "Demand-pull karena permintaan; cost-push karena biaya produksi."]],
  so: ["Kebijakan ini ekspansif atau kontraktif?", "Ekspansif|Kontraktif", ["Menurunkan BI-Rate@0", "Menaikkan giro wajib minimum@1", "BI membeli surat berharga@0", "BI menjual SBI@1", "Melonggarkan syarat kredit@0", "Menaikkan suku bunga acuan@1"]],
  e: [["Kamu membandingkan bunga tabungan dengan inflasi.", 2, "Memahami bunga riil."], ["Kamu menimbun uang tunai di rumah saat inflasi tinggi.", -2, "Nilai uangmu tergerus."], ["Kamu memakai QRIS di warung.", 1, "Sistem pembayaran modern."], ["Harga BBM naik, ongkos melonjak.", -1, "Cost-push inflation."], ["Kamu belajar mengecek BI-Rate.", 1, "Literasi moneter."]],
  t: ["Uang = Alat tukar yang diterima secara umum", "Uang kartal = Uang kertas dan logam", "Uang giral = Uang dalam bentuk simpanan yang dapat ditarik dengan cek atau giro", "Bank Indonesia = Bank sentral Republik Indonesia", "Kebijakan moneter = Kebijakan bank sentral mengatur jumlah uang beredar", "BI-Rate = Suku bunga acuan Bank Indonesia", "Operasi pasar terbuka = Jual beli surat berharga oleh bank sentral", "Giro wajib minimum = Dana minimum yang wajib disimpan bank umum di BI", "Inflasi = Kenaikan harga barang secara umum dan terus-menerus", "Deflasi = Penurunan harga barang secara umum dan terus-menerus", "IHK = Indeks Harga Konsumen, ukuran rata-rata harga barang dan jasa", "Demand-pull inflation = Inflasi akibat kenaikan permintaan", "Cost-push inflation = Inflasi akibat kenaikan biaya produksi", "Hiperinflasi = Inflasi di atas 100% per tahun", "QRIS = Standar kode QR pembayaran nasional", "Bunga riil = Bunga nominal dikurangi inflasi"]
});

CONTENT.add({
  id: "fiskal", sub: "ekonomi", title: "APBN, APBD & Pajak", icon: "🧾", khas: "dilema",
  tag: "Jadi Menteri Keuangan: susun APBN tanpa membuat negara bangkrut!",
  c: [
    ["APBN & APBD", "Anggaran Pendapatan dan Belanja Negara/Daerah, ditetapkan setiap tahun dengan undang-undang (APBN) atau perda (APBD). Fungsi: otorisasi, perencanaan, pengawasan, alokasi, distribusi, dan stabilisasi.", "APBN membiayai sekolah gratis, jalan, dan subsidi."],
    ["Sumber Pendapatan", "Penerimaan perpajakan (sumber terbesar), PNBP (penerimaan negara bukan pajak: SDA, laba BUMN), dan hibah. PAD (pendapatan asli daerah): pajak daerah, retribusi, dan hasil BUMD.", "Pajak menyumbang sekitar 80% pendapatan APBN."],
    ["Belanja Negara", "Belanja pemerintah pusat (pegawai, barang, modal, subsidi, bunga utang, bantuan sosial) dan transfer ke daerah (DAU, DAK, DBH, dana desa).", "Dana desa membangun jalan usaha tani."],
    ["Pajak", "Pungutan wajib yang dapat dipaksakan tanpa imbalan langsung. Fungsi: anggaran (budgetair), mengatur (regulerend), stabilitas, dan redistribusi. Jenis: langsung (PPh, PBB) vs tidak langsung (PPN, cukai); pusat vs daerah. Tarif: proporsional, progresif, regresif, tetap.", "Cukai rokok tinggi untuk mengurangi konsumsi = fungsi mengatur."],
    ["Kebijakan Fiskal", "Pengelolaan pendapatan dan belanja negara untuk memengaruhi ekonomi. Ekspansif (defisit, belanja dinaikkan atau pajak diturunkan saat resesi) dan kontraktif. Defisit APBN dibatasi maksimal 3% dari PDB.", "Stimulus fiskal saat pandemi 2020."]
  ],
  q: [
    ["Sumber penerimaan APBN terbesar adalah…", "Hibah|Pajak|Laba BUMN|Utang", 1, 1, "Penerimaan perpajakan."],
    ["Pajak yang bebannya dapat dialihkan kepada pihak lain disebut pajak…", "Langsung|Tidak langsung|Daerah|Progresif", 1, 2, "Contoh: PPN dibebankan ke konsumen."],
    ["Cukai rokok yang tinggi menjalankan fungsi pajak…", "Budgetair|Regulerend (mengatur)|Redistribusi|Stabilitas", 1, 2, "Mengatur perilaku konsumsi."],
    ["Tarif pajak yang persentasenya naik seiring naiknya penghasilan disebut…", "Proporsional|Progresif|Regresif|Tetap", 1, 2, "Contoh: PPh orang pribadi."],
    ["Retribusi parkir termasuk sumber…", "PNBP pusat|PAD|Hibah|Pajak pusat", 1, 2, "Pendapatan asli daerah."],
    ["Batas maksimal defisit APBN menurut UU Keuangan Negara adalah…", "1% PDB|3% PDB|5% PDB|10% PDB", 1, 3, "3% dari PDB."],
    ["Pajak Bumi dan Bangunan perdesaan-perkotaan (PBB-P2) termasuk pajak…", "Pusat|Daerah|Tidak langsung|Cukai", 1, 3, "PBB-P2 dikelola daerah sejak 2014."]
  ],
  p: [["Pajak", "Retribusi", "Pajak tanpa imbalan langsung; retribusi ada imbalan langsung."], ["Pajak langsung", "Pajak tidak langsung", "Langsung ditanggung sendiri; tidak langsung dapat dialihkan."], ["APBN", "APBD", "APBN untuk negara; APBD untuk daerah."], ["Progresif", "Proporsional", "Progresif persentasenya makin naik; proporsional persentasenya tetap."]],
  so: ["Pajak langsung atau tidak langsung?", "Langsung|Tidak langsung", ["Pajak Penghasilan (PPh)@0", "Pajak Pertambahan Nilai (PPN)@1", "Pajak Bumi dan Bangunan@0", "Cukai rokok@1", "Pajak kendaraan bermotor@0", "Bea meterai@1", "Pajak penjualan barang mewah@1"]],
  e: [["Keluargamu membayar pajak tepat waktu.", 2, "Pajak membangun negeri."], ["Pengusaha menghindari pajak dengan data palsu.", -3, "Penggelapan pajak adalah kejahatan."], ["Desamu memakai dana desa untuk irigasi.", 2, "Transfer daerah tepat sasaran."], ["APBD habis untuk perjalanan dinas.", -2, "Belanja tidak produktif."], ["Kamu ikut lomba esai pajak.", 1, "Kesadaran pajak sejak dini."]],
  x: { dilemma: { title: "Menteri Keuangan", intro: "Kamu menyusun APBN. Jaga pertumbuhan, kesejahteraan, kesehatan fiskal, dan kepercayaan publik!", meters: [["📈", "Pertumbuhan"], ["😊", "Kesejahteraan"], ["💰", "Kesehatan Fiskal"], ["🗳️", "Kepercayaan"]], cards: [
    { who: "⛽ DPR", t: "Harga minyak dunia naik. Subsidi BBM membengkak.", L: { l: "Tambah subsidi", fx: [5, 10, -20, 5], n: "Rakyat senang, APBN tertekan." }, R: { l: "Alihkan ke bansos tepat sasaran", fx: [0, 5, 10, -5], n: "Subsidi BBM banyak dinikmati orang mampu." } },
    { who: "🏥 Menkes", t: "Butuh tambahan anggaran BPJS Kesehatan.", L: { l: "Tolak", fx: [0, -15, 5, -10], n: "Layanan kesehatan menurun." }, R: { l: "Setujui", fx: [5, 15, -10, 10], n: "Kesehatan adalah investasi sumber daya manusia." } },
    { who: "🏭 Pengusaha", t: "Pengusaha meminta potongan pajak agar investasi naik.", L: { l: "Potong pajak", fx: [15, 0, -15, 0], n: "Investasi naik, penerimaan turun." }, R: { l: "Tetap, perbaiki layanan pajak", fx: [5, 0, 10, 5], n: "Kepastian hukum juga menarik investor." } },
    { who: "🌧️ BNPB", t: "Bencana besar. Butuh dana tanggap darurat.", L: { l: "Ambil dari belanja infrastruktur", fx: [-10, 10, 0, 10], n: "Realokasi anggaran." }, R: { l: "Tambah utang", fx: [0, 10, -15, 5], n: "Defisit melebar." } },
    { who: "🚬 Menkes", t: "Usul menaikkan cukai rokok 20%.", L: { l: "Tolak demi petani tembakau", fx: [0, -10, -5, 5], n: "Konsumsi rokok tetap tinggi." }, R: { l: "Naikkan", fx: [0, 10, 15, -5], n: "Fungsi mengatur dan anggaran sekaligus." } },
    { who: "🛣️ Bappenas", t: "Proyek jalan tol di Papua butuh dana besar.", L: { l: "Tunda", fx: [-10, -5, 10, -5], n: "Kesenjangan wilayah tetap." }, R: { l: "Danai bertahap", fx: [15, 5, -10, 5], n: "Belanja modal mendorong pertumbuhan." } },
    { who: "📉 Ekonom", t: "Ekonomi melambat (resesi). Ekonom menyarankan stimulus fiskal.", L: { l: "Hemat anggaran", fx: [-15, -10, 10, -5], n: "Kontraktif saat resesi memperparah perlambatan." }, R: { l: "Beri stimulus", fx: [15, 10, -10, 10], n: "Kebijakan fiskal ekspansif." } },
    { who: "🕵️ KPK", t: "Ditemukan kebocoran anggaran di proyek pengadaan.", L: { l: "Diamkan", fx: [0, -5, -15, -20], n: "Korupsi menggerogoti APBN." }, R: { l: "Audit & e-procurement", fx: [0, 5, 10, 15], n: "Transparansi meningkatkan kepercayaan." } }
  ] } },
  t: ["APBN = Anggaran Pendapatan dan Belanja Negara", "APBD = Anggaran Pendapatan dan Belanja Daerah", "Pajak = Pungutan wajib yang dapat dipaksakan tanpa imbalan langsung", "Retribusi = Pungutan daerah atas jasa atau izin tertentu dengan imbalan langsung", "PNBP = Penerimaan Negara Bukan Pajak", "PAD = Pendapatan Asli Daerah", "Dana desa = Dana APBN yang ditransfer ke desa", "DAU = Dana Alokasi Umum untuk pemerataan kemampuan keuangan daerah", "Pajak langsung = Pajak yang bebannya ditanggung sendiri", "Pajak tidak langsung = Pajak yang bebannya dapat dialihkan", "Tarif progresif = Tarif pajak yang persentasenya naik seiring naiknya dasar pengenaan", "Cukai = Pungutan atas barang tertentu seperti rokok dan minuman beralkohol", "Kebijakan fiskal = Kebijakan pemerintah mengelola pendapatan dan belanja negara", "Defisit anggaran = Belanja lebih besar daripada pendapatan", "NPWP = Nomor Pokok Wajib Pajak"]
});

CONTENT.add({
  id: "perdagangan", sub: "ekonomi", title: "Perdagangan Internasional", icon: "🚢", khas: "papan",
  tag: "Jelajahi papan ekspor-impor: neraca, kurs, dan kebijakan dagang!",
  c: [
    ["Penyebab & Manfaat", "Perbedaan sumber daya, iklim, teknologi, selera, dan biaya produksi. Manfaat: memperoleh barang yang tidak diproduksi sendiri, spesialisasi, perluasan pasar, dan transfer teknologi.", "Indonesia mengekspor batu bara dan sawit, mengimpor gandum."],
    ["Teori Perdagangan", "Keunggulan mutlak (Adam Smith), keunggulan komparatif (David Ricardo: berspesialisasi pada biaya relatif terendah), dan teori Heckscher-Ohlin (perbedaan faktor produksi).", "Negara yang tidak unggul mutlak tetap untung lewat keunggulan komparatif."],
    ["Kebijakan Perdagangan", "Tarif (bea masuk), kuota, larangan impor, subsidi ekspor, dumping (menjual lebih murah di luar negeri), embargo, dan diskriminasi harga. Proteksi vs perdagangan bebas (AFTA, ACFTA, RCEP).", "Larangan ekspor bijih nikel untuk hilirisasi."],
    ["Neraca Pembayaran", "Neraca perdagangan (ekspor-impor barang), neraca transaksi berjalan, dan neraca modal. Surplus bila ekspor > impor; defisit bila sebaliknya. Devisa = alat pembayaran luar negeri.", "Surplus perdagangan menambah cadangan devisa."],
    ["Kurs Valuta Asing", "Kurs = harga mata uang asing. Sistem kurs tetap, mengambang bebas, dan mengambang terkendali. Kurs jual, kurs beli, kurs tengah. Depresiasi rupiah membuat ekspor lebih murah bagi pembeli asing.", "Rupiah melemah → harga barang impor naik."]
  ],
  q: [
    ["Teori keunggulan komparatif dikemukakan oleh…", "Adam Smith|David Ricardo|Heckscher-Ohlin|Keynes", 1, 2, "Comparative advantage."],
    ["Menjual barang di luar negeri lebih murah daripada di dalam negeri disebut…", "Kuota|Dumping|Embargo|Tarif", 1, 1, "Dumping."],
    ["Pembatasan jumlah barang impor disebut…", "Tarif|Kuota|Subsidi|Devisa", 1, 1, "Kuota."],
    ["Jika nilai ekspor lebih besar daripada impor, neraca perdagangan…", "Defisit|Surplus|Seimbang|Negatif", 1, 1, "Surplus."],
    ["Larangan perdagangan dengan negara tertentu disebut…", "Dumping|Embargo|Proteksi|Kuota", 1, 2, "Embargo."],
    ["Kurs yang dipakai bank ketika membeli valuta asing dari nasabah adalah kurs…", "Jual|Beli|Tengah|Tetap", 1, 3, "Kurs beli = bank membeli."],
    ["Dampak depresiasi rupiah terhadap ekspor adalah…", "Ekspor turun|Produk ekspor lebih murah bagi pembeli asing|Impor lebih murah|Tidak berpengaruh", 1, 3, "Daya saing ekspor meningkat."]
  ],
  p: [["Tarif", "Kuota", "Tarif = pajak impor; kuota = batas jumlah."], ["Keunggulan mutlak", "Keunggulan komparatif", "Mutlak = biaya absolut lebih rendah; komparatif = biaya relatif lebih rendah."], ["Apresiasi", "Depresiasi", "Apresiasi = mata uang menguat; depresiasi = melemah."], ["Kurs jual", "Kurs beli", "Kurs jual = bank menjual valas; kurs beli = bank membeli valas."]],
  so: ["Kebijakan proteksi atau perdagangan bebas?", "Proteksi|Perdagangan bebas", ["Bea masuk tinggi@0", "Kesepakatan AFTA@1", "Kuota impor beras@0", "Penghapusan tarif RCEP@1", "Larangan impor pakaian bekas@0", "Subsidi ekspor@0", "Zona perdagangan bebas@1"]],
  e: [["UMKM-mu mendapat pembeli dari luar negeri.", 3, "Perluasan pasar."], ["Kamu membeli pakaian bekas impor ilegal.", -2, "Merugikan industri dalam negeri."], ["Indonesia surplus neraca perdagangan.", 2, "Devisa bertambah."], ["Rupiah melemah, harga gadget impor naik.", -1, "Dampak kurs."], ["Kamu bangga memakai produk lokal.", 2, "Mendukung industri nasional."]],
  t: ["Perdagangan internasional = Jual beli barang dan jasa antarnegara", "Ekspor = Penjualan barang ke luar negeri", "Impor = Pembelian barang dari luar negeri", "Keunggulan komparatif = Keunggulan berdasar biaya relatif terendah", "Tarif = Pajak atas barang impor", "Kuota = Pembatasan jumlah barang impor", "Dumping = Menjual barang di luar negeri lebih murah daripada di dalam negeri", "Embargo = Larangan perdagangan dengan negara tertentu", "Devisa = Alat pembayaran luar negeri", "Neraca perdagangan = Catatan nilai ekspor dan impor barang", "Kurs = Nilai tukar mata uang terhadap mata uang lain", "Apresiasi = Menguatnya nilai mata uang", "Depresiasi = Melemahnya nilai mata uang", "Proteksi = Kebijakan melindungi produk dalam negeri", "AFTA = Kawasan Perdagangan Bebas ASEAN"]
});

CONTENT.add({
  id: "akuntansi", sub: "ekonomi", title: "Akuntansi Dasar", icon: "📒", khas: "hitung",
  tag: "Hitung persamaan dasar akuntansi, laba, modal akhir, dan penyusutan!", calc: "akuntansi",
  c: [
    ["Pengertian & Pemakai", "Akuntansi = proses mencatat, menggolongkan, meringkas, melaporkan, dan menganalisis data keuangan. Pemakai internal (pemilik, manajer) dan eksternal (investor, kreditur, pemerintah). Bidang: keuangan, biaya, pemeriksaan (auditing), perpajakan, dan sektor publik.", "Bank membaca laporan keuangan sebelum memberi kredit."],
    ["Persamaan Dasar Akuntansi", "Aset = Liabilitas (utang) + Ekuitas (modal). Pendapatan menambah modal; beban dan prive mengurangi modal.", "Membeli peralatan secara kredit: aset naik, utang naik."],
    ["Siklus Akuntansi", "Tahap pencatatan: bukti transaksi → jurnal umum → buku besar. Tahap pengikhtisaran: neraca saldo → jurnal penyesuaian → kertas kerja → laporan keuangan → jurnal penutup → neraca saldo setelah penutupan.", "Kuitansi pembelian ATK adalah bukti transaksi."],
    ["Laporan Keuangan", "Laporan laba rugi (pendapatan − beban), laporan perubahan modal (modal awal + laba − prive), laporan posisi keuangan/neraca, dan laporan arus kas.", "Modal akhir dari laporan perubahan modal dipindahkan ke neraca."],
    ["Debit & Kredit", "Aset dan beban bertambah di debit; utang, modal, dan pendapatan bertambah di kredit. Prinsip: setiap transaksi dicatat seimbang (double entry). Kode etik akuntan: integritas, objektivitas, dan kerahasiaan.", "Menerima kas dari pendapatan jasa: kas (D), pendapatan (K)."]
  ],
  q: [
    ["Persamaan dasar akuntansi adalah…", "Aset = Utang − Modal|Aset = Utang + Modal|Modal = Aset + Utang|Utang = Aset + Modal", 1, 1, "A = L + E."],
    ["Pengambilan uang perusahaan untuk keperluan pribadi pemilik disebut…", "Beban|Prive|Utang|Investasi", 1, 1, "Prive mengurangi modal."],
    ["Akun yang bertambah di sisi debit adalah…", "Utang|Pendapatan|Kas|Modal", 2, 2, "Aset bertambah di debit."],
    ["Laporan yang menyajikan pendapatan dan beban adalah…", "Neraca|Laba rugi|Perubahan modal|Arus kas", 1, 1, "Laporan laba rugi."],
    ["Aset Rp80 juta, utang Rp30 juta. Modalnya…", "Rp110 juta|Rp50 juta|Rp30 juta|Rp80 juta", 1, 2, "80 − 30 = 50 juta."],
    ["Tahap setelah jurnal umum dalam siklus akuntansi adalah…", "Neraca saldo|Posting ke buku besar|Jurnal penutup|Laporan keuangan", 1, 2, "Posting ke buku besar."],
    ["Membeli perlengkapan secara kredit memengaruhi persamaan akuntansi dengan cara…", "Aset naik, modal naik|Aset naik, utang naik|Aset turun, utang naik|Modal turun", 1, 3, "Perlengkapan (aset) bertambah, utang usaha bertambah."]
  ],
  p: [["Aset", "Liabilitas", "Aset = kekayaan; liabilitas = kewajiban atau utang."], ["Beban", "Prive", "Beban untuk operasi usaha; prive untuk keperluan pribadi pemilik."], ["Debit", "Kredit", "Debit = sisi kiri; kredit = sisi kanan akun."], ["Jurnal umum", "Buku besar", "Jurnal mencatat kronologis; buku besar mengelompokkan per akun."]],
  so: ["Akun ini termasuk apa?", "Aset|Utang|Modal|Pendapatan|Beban", ["Kas@0", "Utang usaha@1", "Modal pemilik@2", "Pendapatan jasa@3", "Beban gaji@4", "Peralatan@0", "Utang bank@1", "Beban listrik@4", "Piutang usaha@0", "Pendapatan sewa@3"]],
  e: [["Kamu mencatat semua pemasukan dan pengeluaran OSIS.", 2, "Transparansi keuangan."], ["Bendahara kelas tidak menyimpan bukti.", -2, "Bukti transaksi wajib disimpan."], ["Laporan keuangan koperasi sekolah diaudit.", 2, "Akuntabilitas."], ["Kamu mencampur uang pribadi dan usaha.", -1, "Pisahkan entitas bisnis (prive)."], ["Kamu belajar aplikasi pencatatan keuangan.", 1, "Akuntansi digital."]],
  t: ["Akuntansi = Proses mencatat, menggolongkan, meringkas, dan melaporkan data keuangan", "Aset = Sumber daya yang dimiliki dan bernilai ekonomi", "Liabilitas = Kewajiban atau utang kepada pihak lain", "Ekuitas = Hak pemilik atas aset perusahaan, disebut juga modal", "Prive = Pengambilan aset perusahaan untuk keperluan pribadi pemilik", "Pendapatan = Penghasilan dari kegiatan usaha", "Beban = Biaya yang dikeluarkan untuk memperoleh pendapatan", "Jurnal umum = Catatan transaksi secara kronologis", "Buku besar = Kumpulan akun yang mencatat perubahan tiap pos", "Posting = Memindahkan catatan dari jurnal ke buku besar", "Neraca saldo = Daftar saldo semua akun buku besar", "Jurnal penyesuaian = Jurnal untuk menyesuaikan saldo akun di akhir periode", "Jurnal penutup = Jurnal untuk menutup akun sementara", "Debit = Sisi kiri akun", "Kredit = Sisi kanan akun", "Penyusutan = Alokasi harga perolehan aset tetap selama umur ekonomisnya"]
});

CONTENT.add({
  id: "koperasi", sub: "ekonomi", title: "Koperasi, Badan Usaha & Manajemen", icon: "🤲", khas: "arena",
  tag: "Quest aksi: rancang usaha, pitch produk, dan hitung SHU!",
  c: [
    ["Koperasi", "Badan usaha beranggotakan orang atau badan hukum koperasi berlandaskan asas kekeluargaan (UU No. 25 Tahun 1992). Bapak Koperasi Indonesia: Mohammad Hatta. Hari Koperasi: 12 Juli. Prinsip: keanggotaan sukarela dan terbuka, dikelola demokratis, pembagian SHU sebanding jasa, dan kemandirian.", "Koperasi sekolah menjual ATK dengan harga terjangkau."],
    ["Modal & SHU Koperasi", "Modal sendiri: simpanan pokok (sekali saat masuk), simpanan wajib (rutin), dana cadangan, dan hibah. Simpanan sukarela bukan modal sendiri. Rapat anggota adalah kekuasaan tertinggi. SHU dibagi berdasar jasa modal dan jasa usaha (transaksi).", "Anggota yang lebih sering berbelanja mendapat SHU jasa usaha lebih besar."],
    ["Badan Usaha", "BUMN (Perum: melayani publik; Persero: mencari laba), BUMD, BUMS (PT, CV, firma, perseroan perorangan), dan koperasi. PT: tanggung jawab terbatas pada saham. CV: sekutu aktif dan pasif. Firma: semua sekutu bertanggung jawab penuh.", "Perum Bulog; PT Pertamina (Persero)."],
    ["Fungsi Manajemen (POAC)", "Planning (perencanaan), organizing (pengorganisasian), actuating (penggerakan), controlling (pengawasan). Bidang: produksi, pemasaran, keuangan, dan SDM.", "Membuat rencana penjualan bazar = planning."],
    ["Kewirausahaan", "Ciri wirausahawan: percaya diri, berani mengambil risiko, kreatif, berorientasi masa depan. Analisis SWOT (strength, weakness, opportunity, threat) dan bauran pemasaran 4P (product, price, place, promotion).", "Analisis SWOT sebelum membuka usaha minuman."]
  ],
  q: [
    ["Kekuasaan tertinggi dalam koperasi berada di…", "Pengurus|Pengawas|Rapat anggota|Manajer", 2, 1, "Rapat Anggota Tahunan (RAT)."],
    ["Simpanan yang dibayar sekali saat menjadi anggota adalah simpanan…", "Wajib|Pokok|Sukarela|Cadangan", 1, 1, "Simpanan pokok."],
    ["Bapak Koperasi Indonesia adalah…", "Soekarno|Mohammad Hatta|Ki Hajar Dewantara|Sutan Sjahrir", 1, 1, "Mohammad Hatta."],
    ["Badan usaha yang modalnya terbagi atas saham adalah…", "Firma|CV|Perseroan Terbatas (PT)|Koperasi", 2, 1, "PT."],
    ["BUMN yang bertujuan utama melayani kepentingan umum adalah…", "Persero|Perum|PT swasta|Firma", 1, 2, "Perusahaan umum, misalnya Perum Bulog."],
    ["Fungsi manajemen yang membandingkan hasil dengan rencana adalah…", "Planning|Organizing|Actuating|Controlling", 3, 2, "Pengawasan."],
    ["Sekutu yang hanya menanam modal tanpa ikut mengelola dalam CV disebut sekutu…", "Aktif|Pasif (komanditer)|Firma|Direksi", 1, 3, "Sekutu komanditer."]
  ],
  p: [["Simpanan pokok", "Simpanan wajib", "Pokok sekali saat masuk; wajib dibayar rutin."], ["Perum", "Persero", "Perum melayani publik; persero mencari laba."], ["PT", "Firma", "PT tanggung jawab terbatas; firma tanggung jawab penuh."], ["Planning", "Controlling", "Planning merencanakan; controlling mengawasi."]],
  so: ["Fungsi manajemen apa (POAC)?", "Planning|Organizing|Actuating|Controlling", ["Menyusun target penjualan@0", "Membagi tugas panitia@1", "Memotivasi tim@2", "Mengevaluasi hasil bazar@3", "Menetapkan anggaran@0", "Membuat struktur organisasi@1", "Memberi arahan kerja@2", "Memeriksa laporan kas@3"]],
  e: [["Kamu menjadi pengurus koperasi sekolah.", 2, "Belajar manajemen nyata."], ["Pengurus koperasi tidak mengadakan RAT.", -2, "Melanggar prinsip demokrasi koperasi."], ["Kamu membuat analisis SWOT usaha.", 2, "Perencanaan matang."], ["Usahamu bangkrut karena tidak ada pengawasan.", -2, "Fungsi controlling penting."], ["Kamu menerima SHU dari koperasi.", 2, "Manfaat menjadi anggota."]],
  calc: "akuntansi",
  ch: [{ type: "jury", t: "Pitch produk koperasi sekolah impianmu dalam 30 detik (sebut 4P: produk, harga, tempat, promosi)!", dur: 120 }, { type: "list", t: "Sebutkan sebanyak-banyaknya ide usaha yang bisa dijalankan siswa!", dur: 60 }],
  t: ["Koperasi = Badan usaha berlandaskan asas kekeluargaan", "Rapat anggota = Kekuasaan tertinggi dalam koperasi", "Simpanan pokok = Simpanan yang dibayar sekali saat menjadi anggota", "Simpanan wajib = Simpanan yang dibayar secara rutin", "SHU = Sisa Hasil Usaha, keuntungan koperasi yang dibagikan kepada anggota", "BUMN = Badan Usaha Milik Negara", "Perum = BUMN yang bertujuan melayani kepentingan umum", "Persero = BUMN berbentuk perseroan yang bertujuan mencari laba", "Perseroan Terbatas = Badan usaha yang modalnya terbagi atas saham", "CV = Persekutuan dengan sekutu aktif dan sekutu pasif", "Firma = Persekutuan dengan semua sekutu bertanggung jawab penuh", "POAC = Planning, organizing, actuating, controlling", "Analisis SWOT = Analisis kekuatan, kelemahan, peluang, dan ancaman", "Bauran pemasaran = Strategi 4P: product, price, place, promotion", "Wirausaha = Orang yang berani memulai usaha dan mengambil risiko"]
});
