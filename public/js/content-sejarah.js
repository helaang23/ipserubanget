/* =========================================================
   IPSeru! — Bab Sejarah Indonesia
   timeline: {y: angka urut (YYYYMMDD), l: label tanggal, t: peristiwa, d: penjelasan}
   ========================================================= */
CONTENT.subjects.push({ id: "sejarah", name: "Sejarah", icon: "📜", color: "#b45309", desc: "Menelusuri jejak bangsa: dari manusia purba hingga Reformasi." });
CONTENT.chapters.push(
  {
    id: "praaksara", subject: "sejarah", title: "Zaman Praaksara", icon: "🦴", khas: "galisitus",
    tagline: "Jadi arkeolog: gali situs, temukan fosil dan artefak, pasangkan dengan zamannya!",
    cards: [
      { t: "Apa itu Praaksara?", b: "Masa sebelum manusia mengenal tulisan. Di Indonesia, masa praaksara berakhir sekitar abad ke-4/5 M ketika ditemukan prasasti Yupa dari Kerajaan Kutai.", ex: "Kita mengenal kehidupan praaksara dari fosil, artefak, dan situs, bukan dari tulisan." },
      { t: "Zaman Batu", b: "Paleolitikum (batu tua): kapak perimbas, kapak genggam, alat serpih, alat tulang (kebudayaan Pacitan & Ngandong). Mesolitikum (batu madya): kjokkenmoddinger (sampah dapur kerang), abris sous roche (gua tempat tinggal). Neolitikum (batu muda): kapak persegi dan kapak lonjong, revolusi bercocok tanam.", ex: "Kapak lonjong banyak ditemukan di Papua." },
      { t: "Megalitikum & Zaman Logam", b: "Megalitikum (batu besar): menhir, dolmen, sarkofagus, kubur batu, punden berundak, waruga. Zaman logam (perundagian): nekara, moko, kapak corong, candrasa, bejana perunggu, dibuat dengan teknik bivalve dan a cire perdue.", ex: "Nekara perunggu terbesar, 'Bulan Pejeng', ada di Bali." },
      { t: "Manusia Purba Indonesia", b: "Meganthropus paleojavanicus (Sangiran, ditemukan von Koenigswald), Pithecanthropus erectus (Trinil, ditemukan Eugene Dubois 1891), Homo soloensis dan Homo wajakensis (Ngandong, Wajak), Homo floresiensis (Liang Bua, Flores, 2003).", ex: "Situs Sangiran ditetapkan sebagai Warisan Dunia UNESCO pada 1996." },
      { t: "Pola Kehidupan", b: "Dari berburu dan meramu (nomaden, food gathering) → bercocok tanam dan beternak (menetap, food producing) → perundagian (muncul golongan undagi, ahli membuat alat).", ex: "Revolusi Neolitikum membuat manusia hidup menetap dan membentuk desa." },
      { t: "Kepercayaan & Asal Usul", b: "Animisme (percaya roh), dinamisme (percaya benda berkekuatan gaib), totemisme. Nenek moyang bangsa Indonesia datang dari Yunan dalam dua gelombang: Proto Melayu (±1500 SM, kebudayaan batu muda) dan Deutero Melayu (±500 SM, kebudayaan logam).", ex: "Suku Dayak dan Toraja sering dikaitkan dengan Proto Melayu." }
    ],
    quiz: [
      { q: "Fosil Pithecanthropus erectus pertama kali ditemukan di Trinil oleh…", o: ["von Koenigswald", "Eugene Dubois", "von Heine Geldern", "Teuku Jacob"], a: 1, d: 1, e: "Eugene Dubois menemukannya di Trinil, Ngawi, tahun 1891." },
      { q: "Kjokkenmoddinger adalah ciri zaman…", o: ["Paleolitikum", "Mesolitikum", "Neolitikum", "Megalitikum"], a: 1, d: 2, e: "Tumpukan sampah dapur kulit kerang dan siput dari zaman Mesolitikum." },
      { q: "Bangunan batu besar berbentuk meja untuk sesaji disebut…", o: ["Menhir", "Dolmen", "Sarkofagus", "Waruga"], a: 1, d: 1, e: "Dolmen = meja batu; menhir = tugu batu." },
      { q: "Homo floresiensis ditemukan di situs…", o: ["Sangiran", "Liang Bua", "Trinil", "Ngandong"], a: 1, d: 2, e: "Liang Bua, Flores, NTT, pada tahun 2003." },
      { q: "Revolusi kebudayaan berupa peralihan dari berburu ke bercocok tanam terjadi pada zaman…", o: ["Paleolitikum", "Mesolitikum", "Neolitikum", "Logam"], a: 2, d: 2, e: "Revolusi Neolitikum: dari food gathering ke food producing." },
      { q: "Kepercayaan bahwa benda tertentu memiliki kekuatan gaib disebut…", o: ["Animisme", "Dinamisme", "Totemisme", "Monoteisme"], a: 1, d: 1, e: "Dinamisme = percaya pada kekuatan benda; animisme = percaya pada roh." },
      { q: "Nekara dan moko adalah peninggalan zaman…", o: ["Batu tua", "Batu muda", "Megalitikum", "Logam (perunggu)"], a: 3, d: 1, e: "Benda perunggu dari masa perundagian." },
      { q: "Teknik mencetak logam dengan cetakan lilin disebut…", o: ["Bivalve", "A cire perdue", "Pahat", "Tempa"], a: 1, d: 3, e: "A cire perdue = cetakan lilin yang dilelehkan; bivalve = cetakan setangkup batu." },
      { q: "Situs Sangiran ditetapkan sebagai Warisan Dunia UNESCO pada tahun…", o: ["1986", "1996", "2006", "2016"], a: 1, d: 3, e: "Sangiran Early Man Site masuk Daftar Warisan Dunia UNESCO pada 1996." }
    ],
    pairs: [
      ["Menhir", "Dolmen", "Menhir = tugu batu pemujaan. Dolmen = meja batu sesaji."],
      ["Paleolitikum", "Neolitikum", "Paleolitikum = batu tua, berburu. Neolitikum = batu muda, bercocok tanam."],
      ["Pithecanthropus erectus", "Meganthropus paleojavanicus", "Pithecanthropus = Trinil (Dubois). Meganthropus = Sangiran (von Koenigswald)."],
      ["Proto Melayu", "Deutero Melayu", "Proto Melayu datang lebih dulu (batu muda); Deutero Melayu kemudian (logam)."],
      ["Nekara", "Moko", "Keduanya genderang perunggu; moko lebih kecil dan ramping (Alor)."],
      ["Animisme", "Dinamisme", "Animisme = percaya roh. Dinamisme = percaya kekuatan gaib benda."]
    ],
    sort: {
      prompt: "Dari zaman apa?",
      cats: ["Paleolitikum", "Mesolitikum", "Neolitikum", "Megalitikum", "Logam"],
      items: [["Kapak perimbas", 0], ["Alat serpih", 0], ["Kjokkenmoddinger", 1], ["Abris sous roche", 1], ["Kapak persegi", 2], ["Kapak lonjong", 2], ["Menhir", 3], ["Sarkofagus", 3], ["Nekara", 4], ["Candrasa", 4]]
    },
    events: [
      { t: "Kamu menemukan fosil gigi di tebing sungai!", m: 2, l: "Fosil adalah sumber sejarah praaksara." },
      { t: "Situs purbakala rusak karena penambangan pasir.", m: -2, l: "Situs adalah warisan yang harus dilindungi." },
      { t: "Kelompokmu mulai menanam padi dan menetap.", m: 2, l: "Revolusi Neolitikum." },
      { t: "Musim kering, hewan buruan menghilang.", m: -1, l: "Kehidupan berburu sangat bergantung pada alam." },
      { t: "Undagi desamu berhasil mencetak kapak perunggu.", m: 2, l: "Masa perundagian." }
    ],
    match: [
      ["Pithecanthropus erectus", "Trinil, Ngawi (Dubois)"], ["Meganthropus paleojavanicus", "Sangiran"], ["Homo floresiensis", "Liang Bua, Flores"], ["Homo soloensis", "Ngandong, Bengawan Solo"],
      ["Menhir", "Tugu batu pemujaan roh"], ["Dolmen", "Meja batu sesaji"], ["Sarkofagus", "Peti kubur batu seperti lesung"], ["Nekara", "Genderang perunggu upacara"],
      ["Kjokkenmoddinger", "Bukit sampah kulit kerang"], ["Kapak perimbas", "Alat batu kebudayaan Pacitan"], ["Punden berundak", "Bangunan bertingkat pemujaan"], ["Waruga", "Kubur batu Minahasa"]
    ],
    challenges: [
      { type: "jury", t: "🪨 Buat 'alat batu' dari benda di sekitarmu dan jelaskan fungsinya seperti arkeolog!", dur: 60 },
      { type: "jury", t: "🎨 Gambar lukisan gua (seperti di Leang-Leang, Maros) tentang kehidupanmu hari ini", dur: 60 }
    ]
  },
  {
    id: "kerajaan", subject: "sejarah", title: "Kerajaan Hindu-Buddha & Islam", icon: "👑", khas: "tebak",
    tagline: "Tebak kerajaan, raja, dan candi secepat kilat, lalu susun garis waktunya!",
    cards: [
      { t: "Masuknya Hindu-Buddha", b: "Teori Brahmana (J.C. van Leur), Ksatria (C.C. Berg), Waisya (N.J. Krom), dan Arus Balik (F.D.K. Bosch: orang Indonesia sendiri yang belajar ke India lalu menyebarkannya). Kerajaan tertua: Kutai (Kalimantan Timur, Raja Mulawarman, prasasti Yupa) dan Tarumanegara (Purnawarman, prasasti Ciaruteun).", ex: "Prasasti Yupa ditulis dengan huruf Pallawa dan bahasa Sanskerta." },
      { t: "Sriwijaya", b: "Kerajaan maritim bercorak Buddha yang berpusat di Palembang (abad ke-7). Menguasai Selat Malaka dan menjadi pusat pendidikan agama Buddha, seperti dicatat pendeta I-Tsing. Prasasti Kedukan Bukit berangka tahun 682 M.", ex: "Sriwijaya menjadi bukti bahwa Nusantara sejak dulu adalah kekuatan maritim." },
      { t: "Mataram Kuno & Majapahit", b: "Mataram Kuno diperintah Wangsa Syailendra (Buddha, membangun Borobudur) dan Wangsa Sanjaya (Hindu, membangun Prambanan). Majapahit (berdiri 1293) mencapai puncak di bawah Hayam Wuruk dan Mahapatih Gajah Mada (Sumpah Palapa). Karya sastra: Negarakertagama (Mpu Prapanca) dan Sutasoma (Mpu Tantular).", ex: "Semboyan Bhinneka Tunggal Ika berasal dari Kakawin Sutasoma." },
      { t: "Masuknya Islam", b: "Teori Gujarat, Persia, Mekah/Arab, dan Cina. Saluran penyebaran: perdagangan, perkawinan, pendidikan (pesantren), tasawuf, kesenian (wayang, gamelan), dan politik. Samudera Pasai (Aceh) dianggap kerajaan Islam pertama; nisan Sultan Malik as-Saleh bertarikh 1297.", ex: "Sunan Kalijaga berdakwah lewat wayang kulit." },
      { t: "Kerajaan-kerajaan Islam", b: "Demak (Raden Patah, Masjid Agung Demak), Aceh Darussalam (puncak di masa Sultan Iskandar Muda), Mataram Islam (Sultan Agung menyerang Batavia 1628–1629), Banten (Sultan Ageng Tirtayasa), Gowa-Tallo (Sultan Hasanuddin, 'Ayam Jantan dari Timur'), Ternate dan Tidore (pusat rempah).", ex: "Perjanjian Bongaya (1667) mengakhiri perlawanan Gowa terhadap VOC." },
      { t: "Akulturasi Budaya", b: "Perpaduan budaya lokal, Hindu-Buddha, dan Islam: masjid beratap tumpang (tidak berkubah), Menara Kudus berbentuk mirip candi, wayang dengan cerita Mahabharata dan Ramayana versi Jawa, serta kalender Jawa ciptaan Sultan Agung (perpaduan Saka dan Hijriah).", ex: "Menara Masjid Kudus adalah contoh akulturasi Hindu-Islam." }
    ],
    quiz: [
      { q: "Kerajaan Hindu tertua di Indonesia adalah…", o: ["Tarumanegara", "Kutai", "Sriwijaya", "Majapahit"], a: 1, d: 1, e: "Kutai di Kalimantan Timur (abad ke-4/5 M)." },
      { q: "Candi Borobudur dibangun oleh wangsa…", o: ["Sanjaya", "Syailendra", "Rajasa", "Isyana"], a: 1, d: 1, e: "Wangsa Syailendra yang beragama Buddha." },
      { q: "Mahapatih Majapahit yang terkenal dengan Sumpah Palapa adalah…", o: ["Hayam Wuruk", "Gajah Mada", "Raden Wijaya", "Ken Arok"], a: 1, d: 1, e: "Gajah Mada bersumpah menyatukan Nusantara." },
      { q: "Teori Arus Balik tentang masuknya Hindu-Buddha dikemukakan oleh…", o: ["J.C. van Leur", "N.J. Krom", "F.D.K. Bosch", "C.C. Berg"], a: 2, d: 3, e: "Bosch: orang Indonesia aktif belajar ke India lalu kembali menyebarkan ajaran." },
      { q: "Kerajaan Islam pertama di Indonesia adalah…", o: ["Demak", "Samudera Pasai", "Aceh Darussalam", "Banten"], a: 1, d: 1, e: "Samudera Pasai di Aceh, abad ke-13." },
      { q: "Sultan Gowa yang dijuluki 'Ayam Jantan dari Timur' adalah…", o: ["Sultan Agung", "Sultan Hasanuddin", "Sultan Baabullah", "Sultan Iskandar Muda"], a: 1, d: 1, e: "Sultan Hasanuddin melawan VOC hingga Perjanjian Bongaya (1667)." },
      { q: "Kitab Negarakertagama ditulis oleh…", o: ["Mpu Tantular", "Mpu Prapanca", "Mpu Sedah", "Mpu Kanwa"], a: 1, d: 2, e: "Mpu Prapanca, tahun 1365, menggambarkan kejayaan Majapahit." },
      { q: "Penyebaran Islam melalui wayang dan gamelan termasuk saluran…", o: ["Perdagangan", "Kesenian", "Politik", "Perkawinan"], a: 1, d: 1, e: "Wali Songo seperti Sunan Kalijaga memakai kesenian." },
      { q: "Prasasti Kedukan Bukit berangka tahun 682 M berasal dari kerajaan…", o: ["Sriwijaya", "Tarumanegara", "Mataram Kuno", "Kediri"], a: 0, d: 2, e: "Prasasti tertua Sriwijaya, ditemukan di Palembang." }
    ],
    pairs: [
      ["Sriwijaya", "Majapahit", "Sriwijaya = Buddha, maritim, Palembang (abad ke-7). Majapahit = Hindu, Jawa Timur (1293)."],
      ["Borobudur", "Prambanan", "Borobudur = candi Buddha (Syailendra). Prambanan = candi Hindu (Sanjaya)."],
      ["Samudera Pasai", "Demak", "Pasai = kerajaan Islam pertama (Aceh). Demak = kerajaan Islam pertama di Jawa."],
      ["Negarakertagama", "Sutasoma", "Negarakertagama karya Mpu Prapanca; Sutasoma karya Mpu Tantular (asal semboyan Bhinneka Tunggal Ika)."],
      ["Teori Gujarat", "Teori Mekah", "Gujarat = Islam dibawa pedagang India. Mekah = langsung dari Arab."],
      ["Gajah Mada", "Hayam Wuruk", "Gajah Mada = mahapatih. Hayam Wuruk = raja Majapahit."]
    ],
    sort: {
      prompt: "Bercorak apa?",
      cats: ["Hindu-Buddha", "Islam"],
      items: [["Kutai", 0], ["Tarumanegara", 0], ["Sriwijaya", 0], ["Majapahit", 0], ["Mataram Kuno", 0], ["Samudera Pasai", 1], ["Demak", 1], ["Aceh Darussalam", 1], ["Gowa-Tallo", 1], ["Ternate", 1]]
    },
    events: [
      { t: "Kapal dagangmu tiba di pelabuhan Sriwijaya yang ramai.", m: 2, l: "Sriwijaya menguasai jalur dagang Selat Malaka." },
      { t: "Perang saudara (Paregreg) melemahkan kerajaan.", m: -2, l: "Perebutan takhta melemahkan Majapahit." },
      { t: "Kamu belajar di pesantren dan menjadi juru dakwah.", m: 2, l: "Pendidikan sebagai saluran Islamisasi." },
      { t: "Portugis merebut Malaka (1511).", m: -2, l: "Kedatangan bangsa Eropa mengubah peta perdagangan." },
      { t: "Pertunjukan wayang semalam suntuk menarik warga.", m: 1, l: "Kesenian sebagai saluran akulturasi." }
    ],
    words: [
      ["Sriwijaya", "Kerajaan maritim Buddha di Palembang"], ["Majapahit", "Kerajaan Hindu terbesar, berdiri 1293"], ["Kutai", "Kerajaan Hindu tertua, prasasti Yupa"], ["Tarumanegara", "Raja Purnawarman, prasasti Ciaruteun"],
      ["Borobudur", "Candi Buddha terbesar, Wangsa Syailendra"], ["Prambanan", "Candi Hindu, Wangsa Sanjaya"], ["Gajah Mada", "Mahapatih dengan Sumpah Palapa"], ["Hayam Wuruk", "Raja Majapahit masa kejayaan"],
      ["Samudera Pasai", "Kerajaan Islam pertama di Indonesia"], ["Demak", "Kerajaan Islam pertama di Jawa, Raden Patah"], ["Sultan Agung", "Raja Mataram Islam, menyerang Batavia"], ["Sultan Hasanuddin", "Ayam Jantan dari Timur, Gowa"],
      ["Wali Songo", "Sembilan penyebar Islam di Jawa"], ["Sunan Kalijaga", "Berdakwah lewat wayang"], ["Prasasti Yupa", "Tiang batu bertulis dari Kutai"], ["Sumpah Palapa", "Tekad Gajah Mada menyatukan Nusantara"],
      ["Negarakertagama", "Kitab karya Mpu Prapanca"], ["Sutasoma", "Kitab asal semboyan Bhinneka Tunggal Ika"], ["Ternate", "Kerajaan Islam penghasil cengkih di Maluku"], ["Iskandar Muda", "Sultan Aceh masa kejayaan"],
      ["Ken Arok", "Pendiri Singasari"], ["Raden Wijaya", "Pendiri Majapahit"], ["Menara Kudus", "Menara masjid bergaya candi"], ["Perjanjian Bongaya", "Akhir perlawanan Gowa terhadap VOC, 1667"]
    ],
    timeline: [
      { y: 682, l: "682 M", t: "Prasasti Kedukan Bukit (Sriwijaya)", d: "Prasasti tertua Sriwijaya, menceritakan perjalanan Dapunta Hyang." },
      { y: 825, l: "± 825 M", t: "Candi Borobudur selesai dibangun", d: "Dibangun pada masa Wangsa Syailendra." },
      { y: 856, l: "856 M", t: "Prasasti Siwagrha: peresmian kompleks Prambanan", d: "Candi Hindu masa Rakai Pikatan (Wangsa Sanjaya)." },
      { y: 1222, l: "1222", t: "Ken Arok mendirikan Singasari", d: "Setelah mengalahkan Kediri di Ganter." },
      { y: 1293, l: "1293", t: "Majapahit berdiri", d: "Didirikan Raden Wijaya setelah mengusir pasukan Mongol." },
      { y: 1297, l: "1297", t: "Wafatnya Sultan Malik as-Saleh (Samudera Pasai)", d: "Nisannya menjadi bukti awal kerajaan Islam di Indonesia." },
      { y: 1336, l: "1336", t: "Gajah Mada mengucapkan Sumpah Palapa", d: "Tekad menyatukan Nusantara." },
      { y: 1365, l: "1365", t: "Mpu Prapanca menulis Negarakertagama", d: "Gambaran kejayaan Majapahit masa Hayam Wuruk." },
      { y: 1511, l: "1511", t: "Portugis menaklukkan Malaka", d: "Awal kehadiran bangsa Eropa di jalur dagang Nusantara." },
      { y: 1527, l: "1527", t: "Fatahillah merebut Sunda Kelapa (Jayakarta)", d: "Tanggal 22 Juni 1527 diperingati sebagai hari jadi Jakarta." },
      { y: 1628, l: "1628", t: "Sultan Agung menyerang Batavia", d: "Serangan pertama Mataram Islam terhadap VOC." },
      { y: 1667, l: "1667", t: "Perjanjian Bongaya", d: "Gowa di bawah Sultan Hasanuddin terpaksa tunduk pada VOC." }
    ],
    match: [["Borobudur", "Syailendra (Buddha)"], ["Prambanan", "Sanjaya (Hindu)"], ["Prasasti Yupa", "Kutai"], ["Prasasti Ciaruteun", "Tarumanegara"], ["Kedukan Bukit", "Sriwijaya"], ["Masjid Agung Demak", "Kerajaan Demak"], ["Sumpah Palapa", "Majapahit"], ["Benteng Somba Opu", "Gowa-Tallo"]],
    challenges: [
      { type: "count", t: "🛕 Susun 'candi' dari buku dan alat tulis setinggi mungkin (harus berdiri 5 detik)", dur: 60, unit: "cm", tool: true },
      { type: "list", t: "👑 Sebutkan nama kerajaan di Nusantara sebanyak-banyaknya", dur: 45, unit: "kerajaan" }
    ]
  },
  {
    id: "kolonial", subject: "sejarah", title: "Kolonialisme & Perlawanan", icon: "⚔️", khas: "front",
    tagline: "Lawan VOC dan Hindia Belanda, mula-mula sendiri-sendiri, lalu bersatu. Rasakan bedanya!",
    cards: [
      { t: "Datangnya Bangsa Eropa", b: "Didorong semangat Gold, Glory, Gospel dan jatuhnya Konstantinopel (1453). Portugis menaklukkan Malaka (1511) dan tiba di Maluku (1512). Belanda tiba di Banten pada 1596 dipimpin Cornelis de Houtman.", ex: "Rempah-rempah Maluku bernilai seperti emas di Eropa." },
      { t: "VOC (1602–1799)", b: "Kongsi dagang Belanda dengan hak istimewa (hak oktroi): monopoli dagang, mencetak uang, membentuk tentara, membuat perjanjian. Kebijakannya: pelayaran hongi (patroli monopoli rempah), ekstirpasi (penebangan pohon rempah agar harga tetap tinggi). VOC bubar 31 Desember 1799 karena korupsi dan utang.", ex: "Petani cengkih di Maluku dihukum bila menjual ke pedagang selain VOC." },
      { t: "Kebijakan Hindia Belanda", b: "Daendels (1808–1811): Jalan Raya Pos Anyer–Panarukan dengan kerja rodi. Raffles/Inggris (1811–1816): sistem sewa tanah. Van den Bosch: Tanam Paksa (Cultuurstelsel, 1830), petani wajib menanam tanaman ekspor di sebagian tanahnya. UU Agraria 1870 membuka modal swasta. Politik Etis (1901): irigasi, edukasi, emigrasi.", ex: "Tanam Paksa menyebabkan bencana kelaparan di Cirebon, Demak, dan Grobogan pada 1840-an." },
      { t: "Perlawanan Daerah", b: "Sultan Hasanuddin (Gowa), Pattimura (Maluku, 1817), Tuanku Imam Bonjol (Perang Padri, 1821–1837), Pangeran Diponegoro (Perang Jawa, 1825–1830), Pangeran Antasari (Banjar, 1859), Perang Aceh (1873–1904: Teuku Umar, Cut Nyak Dhien), Sisingamangaraja XII (Batak), I Gusti Ketut Jelantik (Bali).", ex: "Perang Diponegoro menghabiskan biaya besar dan menewaskan ribuan tentara Belanda." },
      { t: "Mengapa Perlawanan Gagal?", b: "Bersifat kedaerahan (tidak bersatu), bergantung pada pemimpin karismatik (bila pemimpin ditangkap, perlawanan surut), persenjataan kalah, dan Belanda menjalankan politik devide et impera (adu domba) serta benteng stelsel (Perang Diponegoro).", ex: "Diponegoro ditangkap lewat tipu daya perundingan di Magelang (1830)." },
      { t: "Dampak Kolonialisme", b: "Penderitaan: kerja paksa, kelaparan, kemiskinan, diskriminasi ras. Di sisi lain, Politik Etis melahirkan kaum terpelajar pribumi yang kemudian memimpin pergerakan nasional modern.", ex: "Sekolah dokter STOVIA melahirkan tokoh-tokoh Budi Utomo." }
    ],
    quiz: [
      { q: "Hak istimewa VOC seperti mencetak uang dan membentuk tentara disebut…", o: ["Hak oktroi", "Hak veto", "Ekstirpasi", "Contingenten"], a: 0, d: 1, e: "Hak oktroi diberikan pemerintah Belanda kepada VOC." },
      { q: "Penebangan pohon rempah untuk menjaga harga tetap tinggi disebut…", o: ["Pelayaran hongi", "Ekstirpasi", "Verplichte leverantie", "Preanger stelsel"], a: 1, d: 2, e: "Ekstirpasi = pemusnahan tanaman rempah berlebih." },
      { q: "Jalan Raya Pos Anyer–Panarukan dibangun pada masa…", o: ["Raffles", "Daendels", "Van den Bosch", "Van Deventer"], a: 1, d: 1, e: "Herman Willem Daendels (1808–1811), dengan kerja rodi." },
      { q: "Sistem Tanam Paksa (Cultuurstelsel) dicetuskan oleh…", o: ["Van den Bosch", "Daendels", "Raffles", "Van Deventer"], a: 0, d: 1, e: "Johannes van den Bosch, mulai 1830." },
      { q: "Perang Jawa (1825–1830) dipimpin oleh…", o: ["Imam Bonjol", "Pangeran Diponegoro", "Pattimura", "Teuku Umar"], a: 1, d: 1, e: "Pangeran Diponegoro dari Yogyakarta." },
      { q: "Salah satu penyebab kegagalan perlawanan sebelum 1908 adalah…", o: ["Perlawanan bersifat nasional", "Perlawanan bersifat kedaerahan", "Senjata pejuang lebih modern", "Belanda tidak menggunakan adu domba"], a: 1, d: 1, e: "Perjuangan belum bersatu sehingga mudah dipatahkan satu per satu." },
      { q: "Trilogi Politik Etis (Van Deventer) meliputi…", o: ["Irigasi, edukasi, emigrasi", "Monopoli, pajak, kerja rodi", "Industri, ekspor, impor", "Agama, budaya, bahasa"], a: 0, d: 2, e: "Politik balas budi tahun 1901." },
      { q: "Strategi Belanda membangun benteng di setiap daerah yang dikuasai dalam Perang Diponegoro disebut…", o: ["Devide et impera", "Benteng stelsel", "Cultuurstelsel", "Hongi"], a: 1, d: 3, e: "Benteng stelsel mempersempit ruang gerak pasukan Diponegoro." },
      { q: "VOC dibubarkan pada tanggal…", o: ["31 Desember 1799", "17 Agustus 1800", "1 Januari 1830", "20 Mei 1908"], a: 0, d: 2, e: "Karena korupsi, utang, dan persaingan dagang." }
    ],
    pairs: [
      ["Tanam Paksa", "Kerja Rodi", "Tanam paksa = wajib menanam tanaman ekspor. Kerja rodi = kerja paksa membangun proyek."],
      ["Daendels", "Raffles", "Daendels = Belanda-Prancis, Jalan Raya Pos. Raffles = Inggris, sistem sewa tanah."],
      ["Devide et Impera", "Benteng Stelsel", "Devide et impera = adu domba. Benteng stelsel = jaringan benteng untuk mengepung."],
      ["Politik Etis", "Tanam Paksa", "Politik Etis (1901) = balas budi. Tanam Paksa (1830) = eksploitasi."],
      ["Diponegoro", "Imam Bonjol", "Diponegoro = Perang Jawa. Imam Bonjol = Perang Padri (Sumatra Barat)."],
      ["Pelayaran Hongi", "Ekstirpasi", "Hongi = patroli monopoli rempah. Ekstirpasi = penebangan pohon rempah."]
    ],
    sort: {
      prompt: "Kebijakan siapa?",
      cats: ["VOC", "Daendels", "Raffles", "Van den Bosch"],
      items: [["Hak oktroi", 0], ["Pelayaran hongi", 0], ["Ekstirpasi", 0], ["Jalan Raya Pos Anyer–Panarukan", 1], ["Kerja rodi membangun jalan", 1], ["Sistem sewa tanah (landrent)", 2], ["Membagi Jawa menjadi karesidenan", 2], ["Tanam Paksa (Cultuurstelsel)", 3], ["Wajib menanam tanaman ekspor", 3]]
    },
    events: [
      { t: "Rakyat dari berbagai suku bersatu melawan penjajah!", m: 3, l: "Persatuan adalah kunci keberhasilan perjuangan." },
      { t: "Belanda mengadu domba dua kerajaan bertetangga.", m: -2, l: "Devide et impera memecah kekuatan pribumi." },
      { t: "Pemimpin perlawanan ditangkap lewat tipu daya perundingan.", m: -2, l: "Perlawanan yang bergantung pada satu tokoh mudah surut." },
      { t: "Kamu bersekolah berkat Politik Etis dan membaca gagasan kebangsaan.", m: 2, l: "Kaum terpelajar menjadi pelopor pergerakan nasional." },
      { t: "Panen gagal karena tanah dipakai untuk tanam paksa.", m: -2, l: "Tanam paksa menyebabkan kelaparan." }
    ],
    front: {
      title: "Front Perlawanan",
      unit: "Wilayah",
      regions: [["Maluku · Pattimura", "🌶️"], ["Minangkabau · Imam Bonjol", "🏔️"], ["Jawa · Diponegoro", "🐎"], ["Gowa · Sultan Hasanuddin", "⛵"], ["Aceh · Cut Nyak Dhien", "🗡️"], ["Banjar · Pangeran Antasari", "🛶"], ["Tanah Batak · Sisingamangaraja XII", "🦁"], ["Bali · I Gusti Ketut Jelantik", "🌋"], ["Banten · Sultan Ageng Tirtayasa", "🏯"], ["Ternate · Sultan Baabullah", "🏝️"]],
      eras: [
        { name: "Era Perlawanan Kedaerahan (sebelum 1908)", mode: "solo", intro: "Setiap wilayah melawan penjajah SENDIRI-SENDIRI. Kekuatanmu hanya melindungi wilayahmu, dan VOC selalu mengadu domba wilayah yang paling lemah." },
        { name: "Era Pergerakan Nasional (sejak 1908)", mode: "united", intro: "Budi Utomo, Sarekat Islam, hingga Sumpah Pemuda: perjuangan kini BERSATU dan berorganisasi. Semua kekuatan dikumpulkan untuk satu tujuan: Indonesia merdeka!" }
      ],
      threats: [
        { t: "Monopoli rempah & Pelayaran Hongi", p: 8, l: "VOC memaksa rakyat menjual rempah hanya kepadanya." },
        { t: "Ekstirpasi: kebun cengkih ditebang", p: 8, l: "Pemusnahan tanaman demi harga tinggi." },
        { t: "Kerja rodi Jalan Raya Pos", p: 9, l: "Ribuan pekerja meninggal saat membangun jalan Anyer–Panarukan." },
        { t: "Tanam Paksa", p: 10, l: "Petani wajib menanam tanaman ekspor; kelaparan melanda." },
        { t: "Benteng Stelsel", p: 10, l: "Jaringan benteng mempersempit ruang gerak pejuang." },
        { t: "Pengasingan tokoh ke Boven Digul", p: 9, l: "Belanda mengasingkan tokoh pergerakan agar perjuangan padam." },
        { t: "Larangan berkumpul & pembredelan pers", p: 9, l: "Kebebasan berorganisasi dibatasi." }
      ],
      reflect: "Di era kedaerahan, penjajah cukup menyerang wilayah terlemah satu per satu (devide et impera). Perlawanan juga sering padam saat pemimpinnya ditangkap. Sejak 1908, perjuangan berubah: terorganisasi, berskala nasional, dan menyatukan kekuatan. Itulah sebabnya pergerakan nasional akhirnya berujung pada Proklamasi 1945."
    },
    timeline: [
      { y: 1511, l: "1511", t: "Portugis menaklukkan Malaka", d: "Awal kolonialisme Eropa di jalur rempah." },
      { y: 1596, l: "1596", t: "Cornelis de Houtman tiba di Banten", d: "Kedatangan pertama Belanda di Nusantara." },
      { y: 1602, l: "1602", t: "VOC didirikan", d: "Kongsi dagang dengan hak oktroi." },
      { y: 1667, l: "1667", t: "Perjanjian Bongaya", d: "Sultan Hasanuddin terpaksa tunduk pada VOC." },
      { y: 1799, l: "1799", t: "VOC dibubarkan", d: "Bangkrut karena korupsi dan utang." },
      { y: 1808, l: "1808", t: "Daendels menjadi Gubernur Jenderal", d: "Membangun Jalan Raya Pos dengan kerja rodi." },
      { y: 1811, l: "1811", t: "Inggris (Raffles) berkuasa di Jawa", d: "Sistem sewa tanah diperkenalkan." },
      { y: 1817, l: "1817", t: "Perlawanan Pattimura di Saparua", d: "Merebut Benteng Duurstede." },
      { y: 1825, l: "1825", t: "Perang Diponegoro dimulai", d: "Perang Jawa, berlangsung hingga 1830." },
      { y: 1830, l: "1830", t: "Tanam Paksa diberlakukan", d: "Kebijakan Van den Bosch." },
      { y: 1873, l: "1873", t: "Perang Aceh dimulai", d: "Salah satu perang terpanjang melawan Belanda." },
      { y: 1901, l: "1901", t: "Politik Etis dicanangkan", d: "Irigasi, edukasi, emigrasi." }
    ],
    challenges: [
      { type: "jury", t: "📯 Buat 'seruan perjuangan' (orasi 15 detik) ala pemimpin perlawanan daerah!", dur: 45 },
      { type: "list", t: "🗡️ Sebutkan tokoh perlawanan terhadap penjajah beserta daerahnya", dur: 60, unit: "tokoh" }
    ]
  },
  {
    id: "pergerakan", subject: "sejarah", title: "Pergerakan Nasional", icon: "📣", khas: "timeline",
    tagline: "Susun garis waktu dari Budi Utomo sampai Proklamasi. Siapa paling jeli urutannya?",
    cards: [
      { t: "Kebangkitan Nasional", b: "Budi Utomo berdiri 20 Mei 1908 atas gagasan dr. Wahidin Sudirohusodo, didirikan dr. Soetomo dan pelajar STOVIA. Tanggal ini diperingati sebagai Hari Kebangkitan Nasional. Cirinya: organisasi modern, tujuan jelas, dan berpikir kebangsaan.", ex: "Perjuangan beralih dari senjata ke organisasi dan pena." },
      { t: "Organisasi Awal", b: "Sarekat Islam (1912, H.O.S. Tjokroaminoto; berawal dari Sarekat Dagang Islam H. Samanhudi). Indische Partij (25 Desember 1912, Tiga Serangkai: Douwes Dekker, Tjipto Mangoenkoesoemo, Ki Hajar Dewantara), partai politik pertama yang terang-terangan menuntut kemerdekaan.", ex: "Ki Hajar Dewantara menulis 'Als ik eens Nederlander was' (Seandainya aku seorang Belanda)." },
      { t: "Organisasi Keagamaan & Pendidikan", b: "Muhammadiyah (18 November 1912, K.H. Ahmad Dahlan), Taman Siswa (3 Juli 1922, Ki Hajar Dewantara), Nahdlatul Ulama (31 Januari 1926, K.H. Hasyim Asy'ari). Mereka mencerdaskan bangsa lewat sekolah dan pesantren.", ex: "Semboyan Taman Siswa: Ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani." },
      { t: "Perhimpunan Indonesia & PNI", b: "Perhimpunan Indonesia (mahasiswa di Belanda, termasuk Mohammad Hatta) memakai nama 'Indonesia' secara politis. PNI didirikan Soekarno pada 4 Juli 1927 dan bersikap nonkooperatif (tidak mau bekerja sama dengan Belanda).", ex: "Pledoi Soekarno 'Indonesia Menggugat' (1930) menggemparkan pengadilan kolonial." },
      { t: "Sumpah Pemuda", b: "Kongres Pemuda II, 28 Oktober 1928: satu tanah air, satu bangsa, dan menjunjung bahasa persatuan, Indonesia. Lagu Indonesia Raya karya W.R. Soepratman pertama kali diperdengarkan. Kongres Perempuan I (22 Desember 1928) kini diperingati sebagai Hari Ibu.", ex: "Pemuda dari Jong Java, Jong Sumatranen Bond, Jong Celebes, dan lainnya bersatu." },
      { t: "Kooperatif & Masa Jepang", b: "Setelah tekanan Belanda menguat, muncul strategi kooperatif: Petisi Soetardjo (1936), GAPI dengan tuntutan 'Indonesia Berparlemen' (1939). Jepang berkuasa sejak Maret 1942; membentuk Putera, PETA (1943), lalu BPUPKI (1945) yang merumuskan dasar negara.", ex: "1 Juni 1945, Soekarno berpidato tentang Pancasila di sidang BPUPKI." }
    ],
    quiz: [
      { q: "Budi Utomo didirikan pada tanggal…", o: ["20 Mei 1908", "28 Oktober 1928", "18 November 1912", "17 Agustus 1945"], a: 0, d: 1, e: "Diperingati sebagai Hari Kebangkitan Nasional." },
      { q: "Tiga Serangkai pendiri Indische Partij adalah…", o: ["Soekarno, Hatta, Sjahrir", "Douwes Dekker, Tjipto Mangoenkoesoemo, Ki Hajar Dewantara", "Wahidin, Soetomo, Gunawan", "Tjokroaminoto, Samanhudi, Agus Salim"], a: 1, d: 1, e: "Indische Partij berdiri 25 Desember 1912." },
      { q: "Pendiri Muhammadiyah adalah…", o: ["K.H. Hasyim Asy'ari", "K.H. Ahmad Dahlan", "H. Samanhudi", "H.O.S. Tjokroaminoto"], a: 1, d: 1, e: "Muhammadiyah berdiri di Yogyakarta, 18 November 1912." },
      { q: "Isi Sumpah Pemuda menjunjung bahasa persatuan, yaitu…", o: ["Bahasa Melayu", "Bahasa Indonesia", "Bahasa Jawa", "Bahasa Belanda"], a: 1, d: 1, e: "'…menjunjung bahasa persatuan, bahasa Indonesia.'" },
      { q: "Organisasi pergerakan yang bersikap nonkooperatif adalah…", o: ["Budi Utomo", "PNI", "Parindra", "GAPI"], a: 1, d: 2, e: "PNI (1927) menolak bekerja sama dengan pemerintah kolonial." },
      { q: "Tuntutan 'Indonesia Berparlemen' diajukan oleh…", o: ["GAPI", "PNI", "Indische Partij", "Perhimpunan Indonesia"], a: 0, d: 3, e: "Gabungan Politik Indonesia (1939)." },
      { q: "Hari Ibu (22 Desember) berasal dari peristiwa…", o: ["Lahirnya Kartini", "Kongres Perempuan Indonesia I 1928", "Berdirinya Aisyiyah", "Sumpah Pemuda"], a: 1, d: 2, e: "Kongres Perempuan I di Yogyakarta, 22–25 Desember 1928." },
      { q: "Lagu Indonesia Raya pertama kali diperdengarkan pada…", o: ["Kongres Pemuda I 1926", "Kongres Pemuda II 1928", "Sidang BPUPKI 1945", "Proklamasi 1945"], a: 1, d: 2, e: "Dimainkan dengan biola oleh W.R. Soepratman." },
      { q: "Ciri utama pergerakan nasional setelah 1908 dibanding perlawanan sebelumnya adalah…", o: ["Bersifat kedaerahan", "Mengandalkan senjata tradisional", "Menggunakan organisasi modern dan bersifat nasional", "Bergantung pada satu pemimpin"], a: 2, d: 2, e: "Perjuangan modern berbasis organisasi dan kesadaran nasional." }
    ],
    pairs: [
      ["Budi Utomo", "Sarekat Islam", "Budi Utomo (1908) = priayi dan pelajar Jawa. Sarekat Islam (1912) = organisasi massa berbasis Islam dan ekonomi."],
      ["Kooperatif", "Nonkooperatif", "Kooperatif = mau bekerja sama dengan Belanda. Nonkooperatif = menolak bekerja sama."],
      ["Muhammadiyah", "Nahdlatul Ulama", "Muhammadiyah (1912, Ahmad Dahlan). NU (1926, Hasyim Asy'ari)."],
      ["Indische Partij", "Perhimpunan Indonesia", "Indische Partij = partai di Hindia (1912). Perhimpunan Indonesia = mahasiswa di Belanda."],
      ["Sumpah Pemuda", "Kongres Perempuan", "Sumpah Pemuda 28 Oktober 1928; Kongres Perempuan I 22 Desember 1928."]
    ],
    sort: {
      prompt: "Sikap terhadap Belanda?",
      cats: ["Kooperatif", "Nonkooperatif"],
      items: [["Budi Utomo", 0], ["Parindra", 0], ["GAPI", 0], ["Petisi Soetardjo", 0], ["PNI", 1], ["Partindo", 1], ["PNI Baru (Hatta-Sjahrir)", 1], ["Perhimpunan Indonesia", 1]]
    },
    events: [
      { t: "Kamu ikut Kongres Pemuda II dan bersumpah setia pada Indonesia!", m: 3, l: "Sumpah Pemuda menyatukan pemuda lintas daerah." },
      { t: "Tokoh organisasimu diasingkan ke Boven Digul.", m: -2, l: "Belanda menekan gerakan nonkooperatif." },
      { t: "Kamu menulis artikel kebangsaan di surat kabar.", m: 2, l: "Pers adalah alat perjuangan." },
      { t: "Rapat organisasi dibubarkan polisi kolonial.", m: -1, l: "Kebebasan berkumpul dibatasi." },
      { t: "Sekolah Taman Siswa dibuka di desamu.", m: 2, l: "Pendidikan sebagai jalan kemerdekaan." }
    ],
    timeline: [
      { y: 19080520, l: "20 Mei 1908", t: "Budi Utomo berdiri", d: "Awal kebangkitan nasional." },
      { y: 19121118, l: "18 Nov 1912", t: "Muhammadiyah berdiri", d: "Didirikan K.H. Ahmad Dahlan di Yogyakarta." },
      { y: 19121225, l: "25 Des 1912", t: "Indische Partij berdiri", d: "Tiga Serangkai menuntut kemerdekaan Hindia." },
      { y: 19220703, l: "3 Juli 1922", t: "Taman Siswa didirikan", d: "Ki Hajar Dewantara membangun pendidikan nasional." },
      { y: 19260131, l: "31 Jan 1926", t: "Nahdlatul Ulama berdiri", d: "Didirikan K.H. Hasyim Asy'ari." },
      { y: 19270704, l: "4 Juli 1927", t: "PNI didirikan Soekarno", d: "Partai nonkooperatif." },
      { y: 19281028, l: "28 Okt 1928", t: "Sumpah Pemuda", d: "Kongres Pemuda II di Batavia." },
      { y: 19281222, l: "22 Des 1928", t: "Kongres Perempuan Indonesia I", d: "Diperingati sebagai Hari Ibu." },
      { y: 19360715, l: "15 Juli 1936", t: "Petisi Soetardjo diajukan", d: "Meminta otonomi bagi Hindia Belanda dalam 10 tahun." },
      { y: 19390521, l: "21 Mei 1939", t: "GAPI dibentuk", d: "Menuntut 'Indonesia Berparlemen'." },
      { y: 19420308, l: "8 Maret 1942", t: "Belanda menyerah kepada Jepang di Kalijati", d: "Awal pendudukan Jepang." },
      { y: 19431003, l: "3 Okt 1943", t: "PETA dibentuk", d: "Tentara sukarela Pembela Tanah Air." },
      { y: 19450601, l: "1 Juni 1945", t: "Pidato Lahirnya Pancasila", d: "Soekarno di sidang BPUPKI." },
      { y: 19450817, l: "17 Agt 1945", t: "Proklamasi Kemerdekaan", d: "Puncak perjuangan pergerakan nasional." }
    ],
    words: [["Budi Utomo", "Organisasi modern pertama, 1908"], ["Sumpah Pemuda", "28 Oktober 1928"], ["Ki Hajar Dewantara", "Bapak Pendidikan, Taman Siswa"], ["Tjokroaminoto", "Pemimpin Sarekat Islam"], ["Douwes Dekker", "Tiga Serangkai, Indische Partij"], ["Ahmad Dahlan", "Pendiri Muhammadiyah"], ["Hasyim Asy'ari", "Pendiri Nahdlatul Ulama"], ["W.R. Soepratman", "Pencipta Indonesia Raya"], ["Kartini", "Pelopor emansipasi perempuan"], ["STOVIA", "Sekolah dokter tempat lahirnya Budi Utomo"], ["Boven Digul", "Tempat pengasingan tokoh pergerakan di Papua"], ["PETA", "Pembela Tanah Air, bentukan Jepang"], ["BPUPKI", "Badan perumus dasar negara"], ["Nonkooperatif", "Menolak bekerja sama dengan Belanda"], ["Mohammad Hatta", "Tokoh Perhimpunan Indonesia"], ["Soekarno", "Pendiri PNI 1927"]],
    challenges: [
      { type: "time", t: "⏱️ Ucapkan isi Sumpah Pemuda secepat mungkin tanpa salah (pakai stopwatch)", dur: 60 },
      { type: "jury", t: "📰 Buat judul surat kabar pergerakan (headline) yang membakar semangat tahun 1928", dur: 45 }
    ]
  },
  {
    id: "proklamasi", subject: "sejarah", title: "Proklamasi & Revolusi Kemerdekaan", icon: "🇮🇩", khas: "misi",
    tagline: "Misi 17 Agustus: pecahkan teka-teki sejarah sebelum waktu habis, dan proklamasikan kemerdekaan!",
    cards: [
      { t: "Kekosongan Kekuasaan", b: "Bom atom menghantam Hiroshima (6 Agustus 1945) dan Nagasaki (9 Agustus 1945). Jepang menyerah kepada Sekutu pada 15 Agustus 1945, sehingga terjadi kekosongan kekuasaan (vacuum of power) di Indonesia. PPKI telah dibentuk pada 7 Agustus 1945.", ex: "Sutan Sjahrir mendengar kabar kekalahan Jepang lewat radio gelap." },
      { t: "Peristiwa Rengasdengklok", b: "Golongan muda (Sukarni, Wikana, Chaerul Saleh, dll.) ingin proklamasi segera tanpa campur tangan Jepang, sedangkan golongan tua ingin menunggu lewat PPKI. Pada 16 Agustus 1945 dini hari, Soekarno dan Hatta dibawa ke Rengasdengklok, Karawang. Ahmad Soebardjo menjemput mereka dengan jaminan proklamasi esok hari.", ex: "Perbedaan pendapat tua-muda diselesaikan lewat musyawarah demi tujuan yang sama." },
      { t: "Perumusan Teks Proklamasi", b: "Malam 16–17 Agustus di rumah Laksamana Tadashi Maeda (Jl. Imam Bonjol No. 1). Perumus: Soekarno, Hatta, Ahmad Soebardjo. Disaksikan Sukarni, Sudiro, dan B.M. Diah. Teks diketik Sayuti Melik dengan beberapa perubahan, dan atas usul Sukarni ditandatangani Soekarno-Hatta atas nama bangsa Indonesia.", ex: "Di teks ketikan tertulis 'tahoen 05' (tahun Jepang 2605)." },
      { t: "Detik-detik Proklamasi", b: "Jumat, 17 Agustus 1945, pukul 10.00 di Jl. Pegangsaan Timur No. 56, Jakarta. Bendera Merah Putih dijahit Fatmawati dan dikibarkan oleh Latief Hendraningrat dan Suhud. Berita disebarkan lewat radio, surat kabar, dan selebaran.", ex: "Kantor berita Domei menjadi salah satu jalur penyebaran berita." },
      { t: "Sidang PPKI", b: "18 Agustus 1945: mengesahkan UUD 1945, memilih Soekarno-Hatta sebagai presiden dan wakil presiden, membentuk KNIP. 19 Agustus: membentuk 8 provinsi dan 12 kementerian.", ex: "Sila pertama diubah menjadi 'Ketuhanan Yang Maha Esa' demi persatuan." },
      { t: "Revolusi Mempertahankan Kemerdekaan", b: "Perjuangan bersenjata: Pertempuran Surabaya (10 November 1945, Hari Pahlawan), Palagan Ambarawa, Bandung Lautan Api (24 Maret 1946), Serangan Umum 1 Maret 1949. Diplomasi: Linggarjati, Renville, Roem-Royen, dan Konferensi Meja Bundar (1949). Belanda mengakui kedaulatan pada 27 Desember 1949.", ex: "Agresi Militer Belanda I (1947) dan II (1948) dikecam dunia internasional." }
    ],
    quiz: [
      { q: "Jepang menyerah kepada Sekutu pada tanggal…", o: ["6 Agustus 1945", "9 Agustus 1945", "15 Agustus 1945", "17 Agustus 1945"], a: 2, d: 1, e: "Kekalahan Jepang memicu kekosongan kekuasaan." },
      { q: "Teks proklamasi dirumuskan di rumah…", o: ["Soekarno", "Laksamana Maeda", "Ahmad Soebardjo", "Fatmawati"], a: 1, d: 1, e: "Jl. Imam Bonjol No. 1, Jakarta." },
      { q: "Pengetik naskah proklamasi adalah…", o: ["Sukarni", "Sayuti Melik", "B.M. Diah", "Sudiro"], a: 1, d: 1, e: "Sayuti Melik mengetik dengan beberapa perubahan dari naskah tulisan tangan." },
      { q: "Tokoh golongan muda yang mengusulkan agar teks ditandatangani Soekarno-Hatta atas nama bangsa Indonesia adalah…", o: ["Wikana", "Sukarni", "Chaerul Saleh", "Sjahrir"], a: 1, d: 2, e: "Usul Sukarni diterima hadirin." },
      { q: "Hasil sidang PPKI 18 Agustus 1945 adalah…", o: ["Membentuk BPUPKI", "Mengesahkan UUD 1945 dan memilih presiden-wapres", "Membentuk TKR", "Menandatangani KMB"], a: 1, d: 1, e: "Juga membentuk KNIP untuk membantu presiden." },
      { q: "Pertempuran 10 November 1945 terjadi di…", o: ["Bandung", "Semarang", "Surabaya", "Ambarawa"], a: 2, d: 1, e: "Diperingati sebagai Hari Pahlawan." },
      { q: "Perjanjian yang menghasilkan pengakuan kedaulatan Indonesia oleh Belanda adalah…", o: ["Linggarjati", "Renville", "Roem-Royen", "Konferensi Meja Bundar"], a: 3, d: 2, e: "KMB (23 Agustus–2 November 1949); pengakuan kedaulatan 27 Desember 1949." },
      { q: "Tulisan 'tahoen 05' pada teks proklamasi mengacu pada…", o: ["Tahun Masehi 2005", "Tahun Jepang 2605", "Tahun Hijriah", "Tahun Saka"], a: 1, d: 3, e: "Tahun Sumera (kalender Jepang) 2605 = 1945 Masehi." },
      { q: "Bandung Lautan Api terjadi pada…", o: ["24 Maret 1946", "10 November 1945", "1 Maret 1949", "21 Juli 1947"], a: 0, d: 2, e: "Pejuang membakar Bandung selatan agar tidak dimanfaatkan Sekutu/NICA." }
    ],
    pairs: [
      ["Golongan Tua", "Golongan Muda", "Tua = ingin proklamasi lewat PPKI. Muda = ingin segera tanpa Jepang."],
      ["Linggarjati", "Renville", "Linggarjati (1946/1947) = RI de facto Jawa, Madura, Sumatra. Renville (1948) = wilayah RI makin sempit."],
      ["Agresi Militer I", "Agresi Militer II", "Agresi I (21 Juli 1947). Agresi II (19 Desember 1948, menduduki Yogyakarta)."],
      ["PPKI", "BPUPKI", "BPUPKI merumuskan dasar negara; PPKI mengesahkan UUD dan memilih presiden."],
      ["Rengasdengklok", "Rumah Maeda", "Rengasdengklok = tempat Soekarno-Hatta diamankan. Rumah Maeda = tempat perumusan teks."]
    ],
    sort: {
      prompt: "Jenis perjuangan?",
      cats: ["Diplomasi", "Bersenjata"],
      items: [["Perjanjian Linggarjati", 0], ["Perjanjian Renville", 0], ["Perjanjian Roem-Royen", 0], ["Konferensi Meja Bundar", 0], ["Pertempuran Surabaya", 1], ["Bandung Lautan Api", 1], ["Serangan Umum 1 Maret 1949", 1], ["Palagan Ambarawa", 1]]
    },
    events: [
      { t: "Kamu menyebarkan berita proklamasi lewat selebaran!", m: 2, l: "Rakyat di daerah perlu tahu kabar kemerdekaan." },
      { t: "Agresi Militer Belanda menduduki kotamu.", m: -2, l: "Belanda ingin kembali berkuasa." },
      { t: "Perundingan di meja diplomasi berhasil menarik dukungan PBB.", m: 2, l: "Diplomasi sama pentingnya dengan senjata." },
      { t: "Wilayah RI menyempit setelah Perjanjian Renville.", m: -1, l: "Diplomasi kadang merugikan dalam jangka pendek." },
      { t: "Serangan Umum 1 Maret membuktikan TNI masih ada.", m: 2, l: "Perjuangan bersenjata memperkuat posisi diplomasi." }
    ],
    mission: {
      title: "Misi 17 Agustus",
      minutes: 10,
      intro: "Jakarta, 14 Agustus 1945. Kalian anggota golongan muda di asrama Menteng 31. Radio gelap menyiarkan kabar besar… Pecahkan setiap teka-teki sejarah untuk membawa bangsa ini sampai ke detik proklamasi. Salah jawab = waktu berkurang 30 detik. Petunjuk = waktu berkurang 60 detik.",
      steps: [
        { story: "📻 Suara radio gelap terputus-putus: \"…Tenno Heika… menerima… Sekutu…\" Kalian harus memastikan kapan Jepang menyerah tanpa syarat.", type: "choice", q: "Tanggal berapa Jepang menyerah kepada Sekutu?", o: ["14 Agustus 1945", "15 Agustus 1945", "16 Agustus 1945", "17 Agustus 1945"], a: 1, hint: "Sehari sebelum peristiwa 'penculikan' Soekarno-Hatta.", win: "Benar! Kekosongan kekuasaan terjadi. Saatnya bergerak!" },
        { story: "🌙 Dini hari 16 Agustus. Golongan muda khawatir Soekarno-Hatta dipengaruhi Jepang. Mereka 'mengamankan' keduanya ke sebuah kota kecil di Karawang.", type: "text", q: "Ketik nama tempat Soekarno-Hatta diamankan.", accept: ["rengasdengklok", "rengas dengklok"], hint: "Diawali 'Rengas…'.", win: "Tepat! Di sana golongan muda mendesak proklamasi segera." },
        { story: "🚗 Ahmad Soebardjo datang dan memberi jaminan: proklamasi paling lambat besok pukul 12.00. Rombongan kembali ke Jakarta. Kalian butuh tempat aman dari tentara Jepang untuk merumuskan teks.", type: "choice", q: "Di rumah siapa teks proklamasi dirumuskan?", o: ["Rumah Laksamana Tadashi Maeda", "Rumah Ahmad Soebardjo", "Gedung Pegangsaan Timur 56", "Asrama Menteng 31"], a: 0, hint: "Seorang perwira angkatan laut Jepang yang bersimpati.", win: "Benar! Jl. Imam Bonjol No. 1 menjadi saksi sejarah." },
        { story: "✍️ Naskah sudah ada. Susun urutan prosesnya hingga siap dibacakan!", type: "order", q: "Ketuk sesuai urutan yang benar:", o: ["Dirumuskan Soekarno, Hatta, Ahmad Soebardjo", "Disetujui hadirin; Sukarni mengusulkan tanda tangan Soekarno-Hatta", "Diketik Sayuti Melik", "Dibacakan di Pegangsaan Timur 56"], hint: "Tulis tangan → setuju → ketik → bacakan.", win: "Urutan sempurna! Naskah otentik siap." },
        { story: "⌨️ Sayuti Melik mengetik: 'Djakarta, hari 17 boelan 8 tahoen ..'. Angka tahunnya memakai kalender Jepang 2605.", type: "text", q: "Angka tahun berapa yang tertulis di teks proklamasi ketikan?", accept: ["05", "5"], hint: "Dua digit terakhir dari 2605.", win: "Benar, 'tahoen 05'!" },
        { story: "🧵 Pagi 17 Agustus. Sang Saka Merah Putih harus siap. Bendera itu dijahit tangan oleh seorang ibu.", type: "choice", q: "Siapa penjahit bendera pusaka?", o: ["Fatmawati", "S.K. Trimurti", "Dewi Sartika", "Rasuna Said"], a: 0, hint: "Istri Soekarno.", win: "Pukul 10.00, Pegangsaan Timur 56: \"Kami bangsa Indonesia dengan ini menyatakan kemerdekaan Indonesia…\" 🇮🇩" },
        { story: "🏛️ 18 Agustus 1945. PPKI bersidang untuk melengkapi negara yang baru lahir.", type: "choice", q: "Apa hasil sidang PPKI 18 Agustus 1945?", o: ["Mengesahkan UUD 1945 & memilih presiden-wakil presiden", "Membentuk BPUPKI", "Menandatangani KMB", "Membubarkan KNIP"], a: 0, hint: "Negara butuh konstitusi dan pemimpin.", win: "Negara Indonesia kini punya UUD dan pemimpin. Misi selesai!" }
      ],
      outro: "Kalian berhasil mengantar bangsa menuju kemerdekaan! Ingat: proklamasi lahir dari perbedaan pendapat golongan tua dan muda yang diselesaikan dengan musyawarah dan tujuan bersama."
    },
    timeline: [
      { y: 19450806, l: "6 Agt 1945", t: "Bom atom Hiroshima", d: "Awal kekalahan Jepang." },
      { y: 19450807, l: "7 Agt 1945", t: "PPKI dibentuk", d: "Panitia Persiapan Kemerdekaan Indonesia." },
      { y: 19450815, l: "15 Agt 1945", t: "Jepang menyerah kepada Sekutu", d: "Kekosongan kekuasaan." },
      { y: 19450816, l: "16 Agt 1945", t: "Peristiwa Rengasdengklok", d: "Golongan muda mendesak proklamasi." },
      { y: 19450817, l: "17 Agt 1945", t: "Proklamasi Kemerdekaan", d: "Pegangsaan Timur 56, pukul 10.00." },
      { y: 19450818, l: "18 Agt 1945", t: "PPKI mengesahkan UUD 1945", d: "Soekarno-Hatta dipilih sebagai presiden & wapres." },
      { y: 19451110, l: "10 Nov 1945", t: "Pertempuran Surabaya", d: "Hari Pahlawan." },
      { y: 19460324, l: "24 Mar 1946", t: "Bandung Lautan Api", d: "Bandung selatan dibakar pejuang." },
      { y: 19470721, l: "21 Juli 1947", t: "Agresi Militer Belanda I", d: "Belanda melanggar Linggarjati." },
      { y: 19480117, l: "17 Jan 1948", t: "Perjanjian Renville ditandatangani", d: "Di atas kapal USS Renville." },
      { y: 19481219, l: "19 Des 1948", t: "Agresi Militer Belanda II", d: "Yogyakarta diduduki; pemimpin RI ditawan." },
      { y: 19490301, l: "1 Maret 1949", t: "Serangan Umum 1 Maret", d: "TNI menguasai Yogyakarta selama 6 jam." },
      { y: 19491227, l: "27 Des 1949", t: "Pengakuan kedaulatan", d: "Hasil Konferensi Meja Bundar." }
    ],
    challenges: [
      { type: "count", t: "🇮🇩 Buat bendera merah putih dari kertas sebanyak-banyaknya (harus rapi!)", dur: 60, unit: "bendera", tool: true },
      { type: "time", t: "⏱️ Bacakan teks proklamasi dengan lantang & benar, secepat mungkin (pakai stopwatch)", dur: 60 }
    ]
  },
  {
    id: "reformasi", subject: "sejarah", title: "Orde Lama, Orde Baru & Reformasi", icon: "🕊️", khas: "timeline",
    tagline: "Dari Dekrit Presiden hingga pemilu langsung: susun garis waktu demokrasi Indonesia!",
    cards: [
      { t: "Demokrasi Parlementer (1950–1959)", b: "Kabinet silih berganti (7 kabinet dalam 9 tahun). Pemilu 1955 adalah pemilu pertama, dikenal demokratis. Konstituante gagal menyusun UUD baru, sehingga Presiden Soekarno mengeluarkan Dekrit Presiden 5 Juli 1959: kembali ke UUD 1945.", ex: "Pemilu 1955 memilih anggota DPR dan Konstituante." },
      { t: "Demokrasi Terpimpin (1959–1965)", b: "Kekuasaan terpusat pada presiden. Konsep Nasakom (nasionalis, agama, komunis), politik konfrontasi dengan Malaysia, dan keluar dari PBB (1965). Inflasi melonjak hingga ratusan persen. Berakhir setelah peristiwa G30S 1965.", ex: "Harga kebutuhan pokok naik berkali lipat pada pertengahan 1960-an." },
      { t: "Orde Baru (1966–1998)", b: "Diawali Supersemar (11 Maret 1966). Presiden Soeharto memprioritaskan stabilitas dan pembangunan: Repelita, Trilogi Pembangunan (stabilitas, pertumbuhan, pemerataan), swasembada beras (1984). Partai difusikan menjadi PPP, Golkar, PDI (1973). Sisi gelap: pemerintahan sentralistis, KKN, pembatasan pers, dwifungsi ABRI.", ex: "Program KB dan Puskesmas berkembang pesat di era ini." },
      { t: "Krisis 1997–1998", b: "Krisis moneter Asia (1997) membuat rupiah anjlok dari sekitar Rp2.400 menjadi lebih dari Rp15.000 per dolar AS. Demonstrasi mahasiswa meluas; empat mahasiswa Trisakti gugur (12 Mei 1998); kerusuhan Mei; mahasiswa menduduki gedung DPR/MPR. Soeharto mundur pada 21 Mei 1998, digantikan B.J. Habibie.", ex: "Harga sembako melonjak, banyak perusahaan bangkrut, PHK massal." },
      { t: "Agenda Reformasi", b: "Tuntutan: amandemen UUD 1945, penghapusan dwifungsi ABRI, supremasi hukum dan HAM, pemberantasan KKN, otonomi daerah, kebebasan pers. Hasilnya: Pemilu 1999 diikuti 48 partai, amandemen UUD 4 kali, MK dan KPK dibentuk, dan pemilu presiden langsung pertama pada 2004.", ex: "Kini siapa pun bisa mengkritik pemerintah lewat media tanpa takut dibredel." },
      { t: "Presiden Era Reformasi", b: "B.J. Habibie (1998–1999), Abdurrahman Wahid (1999–2001), Megawati Soekarnoputri (2001–2004), Susilo Bambang Yudhoyono (2004–2014), Joko Widodo (2014–2024), Prabowo Subianto (2024–sekarang).", ex: "SBY adalah presiden pertama hasil pemilihan langsung." }
    ],
    quiz: [
      { q: "Dekrit Presiden yang menyatakan kembali ke UUD 1945 dikeluarkan pada…", o: ["5 Juli 1959", "11 Maret 1966", "21 Mei 1998", "17 Agustus 1950"], a: 0, d: 1, e: "Karena Konstituante gagal menyusun UUD baru." },
      { q: "Surat yang menjadi awal Orde Baru adalah…", o: ["Dekrit Presiden", "Supersemar", "Tritura", "Petisi 50"], a: 1, d: 1, e: "Surat Perintah Sebelas Maret 1966." },
      { q: "Trilogi Pembangunan Orde Baru terdiri atas…", o: ["Stabilitas, pertumbuhan, pemerataan", "Irigasi, edukasi, emigrasi", "Nasionalis, agama, komunis", "Sandang, pangan, papan"], a: 0, d: 2, e: "Landasan kebijakan pembangunan Orde Baru." },
      { q: "Soeharto mengundurkan diri dari jabatan presiden pada…", o: ["12 Mei 1998", "21 Mei 1998", "7 Juni 1999", "20 Oktober 1999"], a: 1, d: 1, e: "Digantikan B.J. Habibie." },
      { q: "Pemilu presiden secara langsung pertama di Indonesia diadakan pada tahun…", o: ["1999", "2004", "2009", "2014"], a: 1, d: 1, e: "Pilpres langsung pertama 2004, dimenangkan SBY-JK." },
      { q: "Fusi partai politik tahun 1973 menghasilkan…", o: ["PPP, Golkar, PDI", "PNI, Masyumi, NU", "PDI-P, Golkar, PKB", "48 partai"], a: 0, d: 2, e: "Penyederhanaan partai oleh Orde Baru." },
      { q: "Konsep Nasakom digagas pada masa…", o: ["Demokrasi Parlementer", "Demokrasi Terpimpin", "Orde Baru", "Reformasi"], a: 1, d: 2, e: "Nasionalis, Agama, Komunis." },
      { q: "Salah satu tuntutan Reformasi adalah…", o: ["Memperkuat dwifungsi ABRI", "Pemberantasan KKN", "Fusi partai politik", "Kembali ke UUD Sementara"], a: 1, d: 1, e: "Korupsi, kolusi, nepotisme harus diberantas." },
      { q: "Pemilu 1999 diikuti oleh … partai politik.", o: ["3", "10", "24", "48"], a: 3, d: 3, e: "48 partai: tanda kebebasan politik era Reformasi." }
    ],
    pairs: [
      ["Orde Lama", "Orde Baru", "Orde Lama = masa Soekarno. Orde Baru = masa Soeharto (1966–1998)."],
      ["Dekrit Presiden 5 Juli 1959", "Supersemar", "Dekrit = kembali ke UUD 1945. Supersemar = awal Orde Baru."],
      ["Demokrasi Parlementer", "Demokrasi Terpimpin", "Parlementer = kabinet bertanggung jawab ke parlemen. Terpimpin = kekuasaan terpusat di presiden."],
      ["Repelita", "Trilogi Pembangunan", "Repelita = rencana lima tahunan. Trilogi = stabilitas, pertumbuhan, pemerataan."],
      ["Habibie", "Gus Dur", "Habibie = presiden 1998–1999. Gus Dur (Abdurrahman Wahid) = 1999–2001."]
    ],
    sort: {
      prompt: "Terjadi di era apa?",
      cats: ["Orde Lama", "Orde Baru", "Reformasi"],
      items: [["Nasakom", 0], ["Dekrit Presiden 1959", 0], ["Pemilu 1955", 0], ["Repelita", 1], ["Fusi partai 1973", 1], ["Swasembada beras 1984", 1], ["Pemilu presiden langsung", 2], ["KPK dibentuk", 2], ["Amandemen UUD 1945", 2], ["Kebebasan pers luas", 2]]
    },
    events: [
      { t: "Swasembada beras tercapai!", m: 2, l: "Keberhasilan pertanian Orde Baru (1984)." },
      { t: "Krisis moneter: rupiah anjlok, harga melonjak.", m: -3, l: "Krisis 1997–1998 memicu Reformasi." },
      { t: "Kamu ikut pemilu langsung pertama.", m: 2, l: "Rakyat memilih presiden secara langsung sejak 2004." },
      { t: "Koran kritis dibredel.", m: -2, l: "Pembatasan pers pada masa Orde Baru." },
      { t: "KPK menangkap koruptor kelas kakap.", m: 2, l: "Pemberantasan KKN adalah amanat Reformasi." }
    ],
    timeline: [
      { y: 19550929, l: "29 Sep 1955", t: "Pemilu pertama (DPR)", d: "Pemilu yang dikenal demokratis." },
      { y: 19590705, l: "5 Juli 1959", t: "Dekrit Presiden", d: "Kembali ke UUD 1945; awal Demokrasi Terpimpin." },
      { y: 19650930, l: "30 Sep 1965", t: "Peristiwa G30S", d: "Awal berakhirnya Demokrasi Terpimpin." },
      { y: 19660311, l: "11 Mar 1966", t: "Supersemar", d: "Awal Orde Baru." },
      { y: 19730105, l: "Jan 1973", t: "Fusi partai politik", d: "PPP, Golkar, dan PDI." },
      { y: 19840701, l: "1984", t: "Swasembada beras", d: "Diakui FAO." },
      { y: 19970701, l: "Juli 1997", t: "Krisis moneter Asia melanda", d: "Rupiah mulai anjlok." },
      { y: 19980512, l: "12 Mei 1998", t: "Tragedi Trisakti", d: "Empat mahasiswa gugur." },
      { y: 19980521, l: "21 Mei 1998", t: "Soeharto mengundurkan diri", d: "B.J. Habibie menjadi presiden." },
      { y: 19990607, l: "7 Juni 1999", t: "Pemilu 1999", d: "Diikuti 48 partai." },
      { y: 19991019, l: "19 Okt 1999", t: "Amandemen pertama UUD 1945", d: "Membatasi masa jabatan presiden." },
      { y: 20021227, l: "27 Des 2002", t: "UU KPK disahkan", d: "UU No. 30 Tahun 2002." },
      { y: 20040705, l: "5 Juli 2004", t: "Pemilu presiden langsung pertama", d: "Rakyat memilih presiden secara langsung." },
      { y: 20190417, l: "17 Apr 2019", t: "Pemilu serentak pertama", d: "Lima surat suara dalam satu hari." }
    ],
    challenges: [
      { type: "jury", t: "📰 Buat headline koran 22 Mei 1998 yang dramatis!", dur: 45 },
      { type: "list", t: "📋 Sebutkan nama presiden Indonesia secara berurutan", dur: 30, unit: "presiden" }
    ]
  }
);
