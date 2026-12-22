# 🔺 IPSeru! — Belajar IPS, PPKn, Sejarah, Matematika, B. Indonesia & B. Inggris SMA Lewat Game

**▶️ Main sekarang: https://helaang23.github.io/ipserubanget/**

> 🌐 Domain kustom **ipseru.com** sudah disiapkan. Begitu DNS domain diarahkan ke GitHub Pages (lihat [Domain ipseru.com](#domain-ipserucom)), situs otomatis pindah ke https://ipseru.com.

## 🆕 AI real-time gratis, Jurnal & Kalender, Akun Google, demo tutorial, soal lebih menantang

- **⚡ Kak Seru AI real-time**: jawaban muncul kata demi kata (*streaming*). Urutan penyedia: Claude (bila ada `ANTHROPIC_API_KEY`) → **Cloudflare Workers AI** (gratis, tanpa kunci, aktif begitu proxy di-*deploy*) → Gemini (opsional `GEMINI_API_KEY`, kuota gratis AI Studio). Tanpa proxy, situs mencoba layanan publik gratis Pollinations (tanpa jaminan ketersediaan), lalu kembali ke Tutor offline.
- **📅 Jurnal Belajar** (`#/jurnal`): kalender aktivitas + **streak**, target XP harian, **jadwal belajar** (berulang mingguan, atau *Buat rencana 7 hari* otomatis dari bab terlemah), **input nilai** (formatif, ulangan harian, sumatif, PTS, PAS/PAT, rapor, tryout, tugas; KKM per nilai), grafik XP & nilai per mapel, dan **analisis**: skor gabungan (nilai sekolah 45% + kuis IPSeru 25% + Simulasi TKA 30%), mapel prioritas, dan bab yang perlu diulang (dengan tombol jadwalkan).
- **👤 Akun** (`#/akun`): masuk dengan **Google** atau email agar progres, jurnal, nilai, dan riwayat TKA tersinkron antarperangkat (Firebase). Selama belum diaktifkan, tersedia **Ekspor/Impor progres** ke file. Cara mengaktifkan: lihat [Mengaktifkan Akun Google](#mengaktifkan-akun-google-firebase).
- **🎞️ Demo animasi di tiap tutorial**: panel *Cara main* kini punya panggung animasi (papan, piramida, kartu, memori, peta, voting, dilema, tambang, kuis…) dengan jari penunjuk, skor melayang, dan teks langkah yang ikut menyala; memakai soal asli bab itu.
- **🎬 Video tutorial v2** (`#/tutorial`): ±3 menit, menjelaskan juga Spin Wheel, Maraton, LCC, Online, Karakter, AI, Unggah, TKA, Jurnal, dan Akun.
- **🧩 Soal lebih menantang**: 291 soal diperbaiki agar jawaban benar tidak lagi "mencolok" (paling panjang/satu-satunya yang positif); pengecoh dibuat sama panjang dan sama meyakinkan. **Simulasi TKA** kini punya **wacana panjang** (5–6 paragraf bernomor, gaya UTBK/TKA) dengan 3–5 soal per wacana untuk semua mapel.

### Mengaktifkan Akun Google (Firebase)
1. Buat proyek gratis di [console.firebase.google.com](https://console.firebase.google.com), tambahkan aplikasi **Web**.
2. *Authentication* → *Sign-in method*: aktifkan **Google** dan **Email/Password**. Di *Settings → Authorized domains* tambahkan `helaang23.github.io` (dan `ipseru.com` bila dipakai).
3. *Firestore Database* → buat database, lalu pasang aturan:
   ```
   rules_version = '2';
   service cloud.firestore { match /databases/{db}/documents {
     match /users/{uid} { allow read, write: if request.auth != null && request.auth.uid == uid; }
   } }
   ```
4. Salin objek konfigurasi web (apiKey, authDomain, projectId, appId…) ke `public/js/config.js` pada kunci `firebase`. Kunci web Firebase memang publik; keamanan dijaga oleh aturan di atas.

## Kak Seru (chatbot), Kotak Saran → WhatsApp, Tutorial, Unggah materi, Peta kurikulum

- **🤖 Kak Seru**: tombol *Tanya* di setiap halaman. Kak Seru menjawab dari materi bab tanpa internet, dengan gaya santai dan bertahap: mengenali maksud pertanyaan (apa itu, bedanya, kenapa, bagaimana, contoh, sebutkan), mengingat topik untuk pertanyaan lanjutan ("contohnya?"), memberi latihan soal A–E dan kalkulator, lalu menautkan bab sumbernya. Bila proxy dipasang dengan `ANTHROPIC_API_KEY`, ia beralih ke **mode AI** (Claude) dengan konteks dari materi IPSeru.
- **💬 Kotak Saran** (`#/saran`): saran otomatis terkirim ke Gmail pengelola lewat [FormSubmit](https://formsubmit.co) (perlu klik *Activate* sekali di email pertama), plus tombol **Kirim lewat WhatsApp** (wa.me). Bila proxy `proxy/` dipasang, saran juga bisa diteruskan otomatis ke WhatsApp lewat Fonnte. Atur di `public/js/config.js`. Saat offline, saran diantrekan lalu dikirim otomatis.
- **🎓 Tutorial & simulasi** (`#/tutorial`): setiap game punya panduan cara main dan simulasi otomatis dengan soal sungguhan. Tutorial muncul sebelum pertama kali bermain, dan tombol *❓ Cara main* selalu tersedia.
- **📤 Unggah materi** (`#/unggah`): PDF, DOCX, PPTX, TXT/MD/CSV/JSON diubah menjadi bab baru (mapel *Materiku*). Soal pilihan ganda dan kuncinya, subbab, dan definisi dikenali otomatis, lalu bab itu bisa dimainkan di semua game, termasuk online. Bila proxy punya `ANTHROPIC_API_KEY`, tombol **🧠 Telaah dengan AI** (otomatis untuk file materi) mengirim teks ke endpoint `/analyze`: Claude menelaah isinya lalu menyusun kartu ringkasan, istilah, 20–40 soal berpembahasan, dan memeriksa kunci soal yang sudah ada.
- **🎬 Video tutorial** (`#/tutorial`): animasi ±3 menit dengan narasi suara ElevenLabs (berkas `public/video/`, tidak dibundel ke APK; APK memutarnya dari situs).
- **🧭 Peta kurikulum** (`#/kurikulum`): pemetaan bab ke lingkup CP Fase E/F (Keputusan Kepala BSKAP No. 046/H/KR/2025). Setiap bab kini punya **≥110 soal**.
- **📝 TKA lebih sulit**: semua mapel TKA punya soal berstimulus (teks panjang, tabel data, kasus) dengan bentuk PG, PG kompleks, dan benar/salah.
- **🌐 Online lebih stabil**: room join dicoba ulang, heartbeat dan sambung ulang otomatis, TURN opsional lewat proxy, dan pesan error mikrofon yang jelas.

### Menyalakan proxy (Saran WA, AI, TURN)
Lihat `proxy/README.md`: `npx wrangler deploy`, isi *secret* `FONNTE_TOKEN`, `WA_TARGET`, (opsional) `ANTHROPIC_API_KEY`, `CF_TURN_KEY_ID`, `CF_TURN_TOKEN`, lalu isi URL Worker di `public/js/config.js`.

## 🆕 Navigasi baru, Putar Acak, Maraton & 13 dunia game

- **Beranda rapi**: menu cepat 6 ubin, pilih mapel lalu **Kelas 10 / 11 / 12**, bab dikelompokkan per kelas, plus pencarian lintas mapel. Halaman bab menampilkan game khas di bagian atas, diikuti Latihan Solo dan Game Lain.
- **🎡 Putar Acak**: roda memilih mapel → bab → cara belajar → aturan main. Bisa dibatasi per kelas/mapel, dan setiap tahap bisa diputar ulang.
- **🏃 Maraton**: banyak ronde, dan tiap ronde berganti bab serta mapel sampai semua mapel kebagian. Mode solo, lawan bot, 1 perangkat, atau online. Mapel, kelas, jumlah ronde (sebanyak mapel/7/10/14/21), game (khas/campur/satu game), aturan, jumlah soal, dan waktu bisa diatur. Poin per ronde 10/7/5/4/3/2/1.
- **13 dunia permainan** untuk 104 game khas: Panjat Lantai, Jalur Ekspedisi, Rakit Koleksi, Pertahanan Benteng, Pasar Bergerak, Kebun Tumbuh, Rebut Petak, Meja Detektif, Neraca Seimbang, Lawan Bos, Roda Siklus, Rebut Dukungan, dan Situs Galian. Jawaban benar memberi aksi di dunia itu, bukan sekadar poin balapan.
- **Kostum diperbanyak**: 34 model rambut (mullet, wolf cut, curtain, two-block, butterfly, dll.), 32 atasan, 27 penutup kepala, 23 aksesoris, 56 latar, palet hingga 84 warna, dan pemilih **🎨 warna bebas**.
- **📘 Buku panduan PDF** bergambar (tampilan HP & laptop): [`public/panduan.pdf`](public/panduan.pdf).

## 🧠 Soal HOTS (450 soal)

Setiap bab (114 bab) punya **5 soal HOTS** (level C4–C6: analisis, evaluasi, penalaran) di samping kuis biasa. Buka bab, lalu pilih **🧠 Tantangan HOTS** (`#/hots/<id-bab>`).
- Soal berupa studi kasus, data, sebab-akibat, dan perbandingan konsep. Pengecoh dibuat sama masuk akalnya.
- Posisi jawaban benar diacak merata (A/B/C/D). Panjang pilihan diseimbangkan: jawaban benar hanya menjadi pilihan terpanjang di sekitar 18% soal, jadi trik "pilih yang paling panjang" tidak berlaku.
- Setiap soal disertai pembahasan. Skor HOTS terbaik tercatat di kepala bab dan di tabel Profil.
- Soal HOTS juga muncul di game multipemain pada level **Sulit** dan di LCC.

## 🆕 Bahasa Indonesia, Bahasa Inggris, Bank Soal & Simulasi TKA

- **📝 Bahasa Indonesia (23 bab)** dan **🔤 Bahasa Inggris (20 bab)**: semua jenis teks SMA kelas 10–12 plus bab persiapan **TKA & UTBK** (ejaan EYD V, kalimat efektif, literasi membaca, makna kata; reading, vocabulary in context, grammar). Setiap bab punya game khas sendiri (43 game baru, mis. Polisi Ejaan, Podium Debat, Mesin Waktu Tense, Pabrik Pasif).
- **Ideologi kini bab PPKn** (grup "Ideologi"), bukan mapel terpisah. Total **157 bab, 8 mapel**.
- **🏦 Bank Soal**: setiap bab berisi **lebih dari 50 soal** (kuis + HOTS + sortir + istilah + soal turunan), dibuka dari halaman bab (`#/bank/<id-bab>`).
- **🎯 Simulasi TKA SMA** (`#/tka`): pilih PTN (47 PTN), fakultas, dan prodi soshum (42 prodi) → 2 mapel pilihan (⭐ = mapel pendukung) → rapor (opsional) → ujian CBT berwaktu (BI 30 soal/75 menit, Matematika 25/75, B. Inggris 30/75, pilihan 25/60; mode cepat 10 soal/15 menit) dengan PG, PG kompleks, dan kategori Benar/Salah. Hasil: skor 200–800 per mapel, predikat (Istimewa ≥ 725 resmi; Baik/Memadai/Kurang konversi IPSeru), perkiraan lulus/belum lulus untuk prodi & PTN pilihan, interpretasi penguasaan bab, level kognitif, bentuk soal, saran, dan pembahasan. Ambang kelulusan adalah perkiraan, bukan data resmi.
- **📲 Pasang App** (`#/pasang`): panduan APK Android per merek HP, PWA Android/iPhone/PC dengan tombol pasang, ikon PNG untuk iOS/Android.

IPSeru! adalah website pembelajaran berbasis permainan untuk siswa SMA. Materinya meliputi IPS, PPKn, Sejarah, Ideologi, dan **Matematika**; tersedia **mode melawan bot** (Mudah, Sedang, Sulit, Adaptif) di semua game khas dan 8 game umum dan **🏆 LCC (Lomba Cerdas Cermat)** dengan bel, semuanya bisa offline. **Setiap bab punya game khas sendiri, berbeda dari bab lain,** yang mekanismenya meniru konsep bab itu, ditambah game umum, **quest aksi** (lipat perahu kertas, sebut kata berawalan huruf acak, pantun, pantomim…), dan **15 mini game Asah Otak**. Semua bisa dimainkan **di satu perangkat** atau **online dari HP/laptop mana pun lewat tautan**, lengkap dengan **🎧 voice call, 💬 obrolan, dan reaksi emoji**.

## Isi: 114 bab, 7 kategori

| Mapel | Jumlah | Bab → game khas (setiap bab punya game sendiri) |
|---|---|---|
| 🤝 Sosiologi | 14 | Sosiologi sebagai Ilmu → 🔭 Lensa Sosiolog · Nilai & Norma Sosial → 🪜 Tangga Sanksi Norma · Interaksi Sosial & Lembaga Sosial → 🔗 Rantai Interaksi · Sosialisasi & Pembentukan Kepribadian → 🪞 Cermin Diri · Penyimpangan & Pengendalian Sosial → 🕵️ Detektif Penyimpangan · Metode Penelitian Sosial → 🧪 Lab Riset Sosial · Kelompok Sosial → 🧩 Rakit Kelompok · Stratifikasi Sosial → 🔺 Piramida Quest · Diferensiasi Sosial → 🎨 Mozaik Bhinneka · Mobilitas Sosial → 🛗 Lift Sosial · Konflik, Kekerasan & Perdamaian → 🕊️ Jalan Damai · Perubahan Sosial → ⏳ Mesin Waktu Sosial · Globalisasi & Komunitas Lokal → 🌐 Saringan Global · Permasalahan Sosial & Pemberdayaan Komunitas → 🛠️ Bengkel Masalah Sosial |
| 🌏 Geografi | 14 | Pengetahuan Dasar Geografi → 🧭 Kompas Geografer · Peta, Penginderaan Jauh & SIG → 🛰️ Satelit SIG · Jagat Raya & Tata Surya → 🪐 Orbit Tata Surya · Dinamika Litosfer → ⛰️ Tambang Ilmu · Dinamika Atmosfer → 🌦️ Lift Atmosfer · Dinamika Hidrosfer → 💧 Siklus Air · Biosfer & Pedosfer → 🦜 Ekspedisi Wallace · Dinamika Kependudukan → 👨‍👩‍👧 Sensus Kilat · Mitigasi & Adaptasi Bencana → 🚨 Siaga Bencana · Sumber Daya Alam → 💎 Peta Harta Nusantara · Poros Maritim Dunia → ⚓ Kapten ALKI · Interaksi Desa–Kota → 🚌 Jalur Desa–Kota · Perwilayahan & Pusat Pertumbuhan → 🏗️ Arsitek Wilayah · Ketahanan Pangan, Industri & Energi → 🔋 Neraca Ketahanan |
| 💰 Ekonomi | 15 | Konsep Dasar Ilmu Ekonomi → 🎒 Ransel Kelangkaan · Sistem Ekonomi → 🏟️ Arena Sistem Ekonomi · Pelaku Ekonomi & Circular Flow → 🔄 Arus Melingkar · Permintaan, Penawaran & Pasar → ⚖️ Timbangan Harga · Lembaga Keuangan & Pasar Modal → 🏦 Loket Keuangan · Bank Sentral, Uang & Inflasi → 🖨️ Mesin Uang BI · APBN, APBD & Pajak → 🧾 Neraca APBN · Pendapatan Nasional → 🧮 Kalkulator PDB · Pertumbuhan & Pembangunan Ekonomi → 🌱 Grafik Pembangunan · Kemiskinan → 📶 Tangga Kesejahteraan · Ketenagakerjaan → 👷 Bursa Kerja · Ekonomi Digital → 📱 Startup Digital · Perdagangan Internasional → 🏙️ Saudagar Nusantara · Akuntansi Dasar → 📒 Buku Besar Ajaib · Koperasi, Badan Usaha & Manajemen → 🤝 Rapat Koperasi |
| 🏛️ PPKn | 12 | Pancasila: Perumusan & Pengamalan → 🦅 Perisai Garuda · UUD 1945, Amandemen & Hierarki Hukum → 📜 Tangga Hukum · Bentuk Negara & Sistem Pemerintahan Dunia → 🌎 Kompas Pemerintahan · Lembaga Negara & Sistem Pemerintahan → 🏛️ Rebutan Wewenang · Pemilu & Demokrasi → 🗳️ Pemilu Mini · Hak & Kewajiban Warga Negara → 🎟️ Loket Hak & Kewajiban · Hak Asasi Manusia → 🕯️ Perisai HAM · Sistem Hukum & Peradilan → 🔨 Ruang Sidang · Otonomi Daerah → 🗝️ Kunci Otonomi · Wawasan Nusantara & Bela Negara → 🏝️ Penjaga Nusantara · Integrasi Nasional & Ancaman → 🛡️ Front Persatuan · Hubungan & Organisasi Internasional → 💼 Meja Diplomasi |
| 📜 Sejarah | 20 | Konsep Dasar Ilmu Sejarah → 🔍 Lab Sumber Sejarah · Zaman Praaksara → ⛏️ Gali Situs · Kerajaan Hindu-Buddha & Islam → 🏯 Jejak Prasasti · Dakwah Nabi Muhammad SAW: Makkah & Madinah → 🌙 Jejak Hijrah · Khulafaur Rasyidin → 🗺️ Rebut Wilayah 2.0 · Dinasti Umayyah (Damaskus) → 🐎 Ekspansi Damaskus · Islam di Andalusia (Spanyol) → ⛲ Taman Cordoba · Dinasti Abbasiyah: Zaman Keemasan → 📚 Baitul Hikmah · Tiga Kerajaan Besar: Usmani, Safawi, Mughal → ⚔️ Tiga Mahkota · Kemunduran & Pembaruan Islam → 💡 Lentera Pembaruan · Masuknya Islam ke Nusantara & Wali Songo → ⛵ Kapal Dakwah · Kerajaan-Kerajaan Islam di Nusantara → 🕌 Peta Kesultanan · Kolonialisme & Perlawanan → 🗡️ Peta Perlawanan · Pergerakan Nasional → 📰 Redaksi Pergerakan · Perkembangan Islam di Indonesia Modern → 🏫 Pesantren Zaman Now · Pendudukan Jepang di Indonesia → 🎌 Propaganda Dai Nippon · Revolusi Dunia & Perang Dunia → 🌍 Revolusi & Perang Dunia · Proklamasi & Revolusi Kemerdekaan → 🔐 Misi Escape Room · Orde Lama, Orde Baru & Reformasi → 🚪 Lorong Tiga Orde · Indonesia dalam Perdamaian Dunia → 🪖 Misi Perdamaian Dunia |
| 💡 Ideologi | 15 | Pengertian, Fungsi & Peta Ideologi → 🎚️ Spektrum Politik · Liberalisme → 🗽 Piagam Kebebasan · Konservatisme → 🏰 Benteng Tradisi · Kapitalisme & Neoliberalisme → 📈 Bursa Kapital · Sosialisme & Sosial Demokrasi → 🌹 Mawar Sosial Demokrat · Marxisme & Komunisme → ⚒️ Dialektika Merah · Nasionalisme → 🏳️ Panji Bangsa · Fasisme, Nazisme & Totalitarianisme → ⛓️ Alarm Totaliter · Anarkisme & Libertarianisme → 🏴 Komune Bebas · Feminisme & Kesetaraan Gender → ♀️ Gelombang Kesetaraan · Ekologisme & Politik Hijau → 🌳 Hutan Hijau · Agama dalam Ideologi Politik → 🛐 Lintas Iman Politik · Republikanisme, Monarkisme & Populisme → 👑 Takhta vs Rakyat · Perang Dingin: Pertarungan Ideologi Dunia → 🧊 Tirai Besi · Pancasila sebagai Ideologi Terbuka → 🌟 Bintang Lima Terbuka |

### 🎮 114 game khas: satu bab, satu game

Setiap bab (114 bab) punya **game khas sendiri yang tidak dipakai bab lain**. Untuk 80 bab IPS, PPKn, Sejarah, dan Ideologi, game dibangun dengan mesin teka-teki yang sama dengan Matematika, tetapi dengan data, aturan main, dan cerita khas bab itu. Jenis tantangannya:

- 🗺️ **Tunjuk peta**: ketuk titik di peta Nusantara, dunia, Timur Tengah, atau Semenanjung Iberia (habitat satwa, suku bangsa, kerajaan, lokasi perlawanan, markas organisasi internasional).
- 🪜 **Pilih lapisan**: tangga norma, lapisan atmosfer, zona laut, zona iklim Junghuhn, cincin Von Thünen, hierarki peraturan perundang-undangan, zona laut UNCLOS.
- 🧺 **Kelompokkan**, 🔗 **jodohkan**, ✍️ **lengkapi kalimat** (misalnya Pasal 33 UUD dan Sumpah Pemuda), 📏 **geser penggaris** (lintang-bujur kota, tahun peristiwa), 🔢 **isian angka** (skala peta, sex ratio, harga keseimbangan, inflasi, PDB, SHU), dan ✅ **pilih semua yang benar**.
- Soal diambil dari bank khas setiap game dan dari isi bab (kuis, glosarium, garis waktu, tokoh), naik dari 🟢 mudah ke 🔴 sulit, dan setiap soal disertai pembahasan. Jawaban yang sebagian benar mendapat poin sebagian.
- Empat **mode permainan**: 🏁 Balapan, 🎰 Taruhan (×1/×2/×3), ❤️ Tiga Nyawa, ⚡ Rebutan (pemain berikutnya boleh merebut soal yang gagal). Setiap pemain punya kartu 💡 Petunjuk dan ⏳ +30 detik.

### ➗ Matematika: 24 bab, 24 mini game khas

Semua bab Matematika SMA kelas X–XII (wajib dan tingkat lanjut). Setiap bab punya game khas sendiri. Soal game **dibangkitkan acak** sehingga tidak pernah habis. Tingkatnya naik dari 🟢 mudah ke 🟡 sedang lalu 🔴 sulit, dan setiap soal disertai pembahasan. Jawaban diisi lewat keypad, dengan mengetuk titik di grafik, memilih chip, menyusun langkah, atau mengisi sel matriks. Game bisa dimainkan sendiri, melawan bot, di satu perangkat, atau online.

| Bab | Game khas |
|---|---|
| Eksponen & Logaritma | 🚀 Roket Pangkat |
| Barisan & Deret | 🧱 Menara Pola |
| Sistem Persamaan Linear | 🛒 Belanja Rahasia |
| Pertidaksamaan & Nilai Mutlak | 🚓 Patroli Garis Bilangan |
| Persamaan & Fungsi Kuadrat | 🏀 Tembak Parabola |
| Trigonometri | 📐 Menara Pengintai |
| Vektor | 🧭 Navigasi Kapal |
| Statistika | 📊 Detektif Data |
| Peluang | 🎲 Kasino Kelas |
| Fungsi, Komposisi & Invers | ⚙️ Mesin Fungsi |
| Persamaan Lingkaran | ⭕ Radar Lingkaran |
| Polinomial (Suku Banyak) | 🧮 Pemburu Akar |
| Matriks | 🔲 Kode Matriks |
| Program Linear | 🏭 Pabrik Untung |
| Transformasi Geometri | 🪞 Cermin Ajaib |
| Induksi Matematika | 🧩 Domino Induksi |
| Limit Fungsi | 🔭 Teleskop Limit |
| Turunan (Diferensial) | 🎢 Roller Coaster Gradien |
| Integral | 🏞️ Petak Luas |
| Logika Matematika | 🔌 Saklar Logika |
| Kaidah Pencacahan | 🔐 Pembobol Gembok |
| Geometri Ruang (Dimensi Tiga) | 🧊 Laba-laba Kubus |
| Matematika Keuangan | 💸 Juragan Tabungan |
| Bilangan Kompleks | 🌀 Peta Bilangan Kompleks |

Bab sejarah Islam mencakup dakwah Nabi, Khulafaur Rasyidin, Umayyah, Andalusia, Abbasiyah, Usmani–Safawi–Mughal, pembaruan Islam, Wali Songo, kerajaan Islam Nusantara, hingga Islam di Indonesia modern. Bab Ideologi membahas latar belakang, konsep, ragam aliran, dan tokoh setiap ideologi (liberalisme, konservatisme, kapitalisme/neoliberalisme, sosialisme, komunisme, nasionalisme, fasisme/totalitarianisme, anarkisme/libertarianisme, feminisme, ekologisme, ideologi berbasis agama, republikanisme/monarkisme/populisme), Perang Dingin, dan Pancasila sebagai ideologi terbuka. Bab PPKn mencakup **Bentuk Negara & Sistem Pemerintahan Dunia** (monarki absolut/konstitusional, presidensial, parlementer, semi-presidensial, kolegial Swiss, teokrasi, satu partai, beserta contoh negaranya).

Setiap bab berisi kartu materi, glosarium istilah, kuis bertingkat dengan pembahasan, pasangan konsep, kartu sortir, dan kartu peristiwa. **Semua soal dalam game diambil dari bab yang sedang dimainkan** (bank kuis bab + soal yang dibangkitkan dari glosarium bab itu), sehingga tidak ada soal yang nyasar ke bab lain.

## Game multipemain

| Game | Inti mekanisme |
|---|---|
| ⛰️ **Tambang Ilmu** | Gali papan lapisan bumi petak demi petak. Tiap galian memunculkan spesimen (jenis batuan, horizon tanah, peringkat batubara gambut→lignit→sub-bituminus→bituminus→antrasit, bahan tambang & daerahnya) yang harus diidentifikasi. Makin dalam makin bernilai; ada 💎 mineral langka, ⚠️ gas metana, 💧 air tanah, dan 🔦 senter untuk mengintip. |
| 🏙️ **Saudagar Nusantara** | Papan properti: beli aset dengan menjawab soal, kembangkan (⭐) untuk menaikkan sewa, sewa ×2 bila memiliki satu warna lengkap, kartu kesempatan dari peristiwa bab, pajak, audit, dan bangkrut. Aset tematik per bab (tambang & energi, pelabuhan & ekspor, koperasi/UMKM/BUMN, perbankan & pasar modal, struktur pasar). |
| 🗺️ **Rebut Wilayah 2.0** | Peta strategi (Dunia Islam klasik, Nusantara, Dunia, atau peta konsep). Setiap giliran: **tempatkan pasukan** (pendapatan dari jumlah wilayah + bonus region + kartu peristiwa), **serang** wilayah tetangga lewat **duel jawaban serentak** (jawaban benar memberi +1 kekuatan serangan, pertahanan benar +2, ibu kota 🏰 +1), lalu **pindahkan pasukan**. Kuasai seluruh **region** untuk bonus, rebut ibu kota lawan, dan selesaikan **misi publik**. Skor akhir dirinci per sumber poin. |
| ⚡ **Kuis Kilat Live** | Kuis serentak hingga 40 pemain: poin kecepatan, bonus streak, power-up 2×, grafik sebaran jawaban, dan papan peringkat yang bergerak. |
| 🔎 **Siapa Aku?** | Lima petunjuk dibuka dari yang tersulit; tebak lebih awal = poin lebih besar. Data tokoh sosiologi, planet, Khulafaur Rasyidin, ilmuwan Abbasiyah, Wali Songo, dan negara beserta sistem pemerintahannya. |
| 🔺 Piramida Quest | Roleplay stratifikasi: kasta/kelas/pewaris dikocok; leaderboard piramida 1-2-3-… |
| 🎲 Jelajah Papan | Ular tangga: petak soal, peristiwa, tangga, jebakan. |
| 🕵️ Penyusup Konsep | Gaya Undercover: konsep mirip, petunjuk, voting. |
| 🎯 Arena Tantangan | Quest aksi & mini game: perahu kertas, sebut kata, pantun, pantomim, tebak angka. |
| 🗣️ Tebak Kata · 🕰️ Garis Waktu · ⛏️ Gali Situs | Tebak istilah, susun kronologi, memory match istilah–makna. |
| ⚖️ Sidang Juri · ⚓ Kapten ALKI | Putusan rahasia serentak; berani beda saat mayoritas keliru dapat bonus. |
| 🧮 Hitung Cepat · 🃏 Dilema Kebijakan | Soal hitungan acak bertahap; kartu kebijakan dengan 4 indikator. |
| 🛡️ Front Persatuan · 🔐 Misi Escape Room · 🏛️ Rebutan Wewenang · 🗳️ Pemilu Mini | Game khas PPKn & Sejarah. |
| 🧠 Duel Otak | Semua memainkan mini game Asah Otak yang sama dengan soal identik. |

## 🤖 Mode melawan bot & 🏆 LCC

- **Arena Bot** (`#/arena`, tombol **🤖 Lawan Bot**): pilih bab, pilih game, atur jumlah bot dan tingkat kesulitan. Bot tersedia di semua game khas bab (114 game), juga di ⛰️ Tambang Ilmu, 🏙️ Saudagar Nusantara, 🗺️ Rebut Wilayah, ⚡ Kuis Kilat Live, 🔎 Siapa Aku?, 🎲 Jelajah Papan, 🧠 Duel Otak, dan 🏆 LCC.
- **Tingkat kesulitan**: 🟢 Mudah (±40% benar), 🟡 Sedang (±65%), 🔴 Sulit (±85%, juga lebih cepat), 🧭 **Adaptif**: bot menguat saat tertinggal dari pemain manusia terbaik dan mengendur saat memimpin, sehingga pertandingan selalu ketat.
- Bot bisa dicampur dengan pemain manusia di **satu perangkat** maupun di **room online** (host menambahkan bot di lobi). Bot dijalankan perangkat host, jadi mode sendirian berjalan **sepenuhnya offline**.
- **🏆 LCC: Lomba Cerdas Cermat** (`#/lcc`): Babak I Wajib (tiap regu mendapat soal sendiri, benar +100; salah → soal dilempar, regu lain menekan bel: +50/−25), Babak II Rebutan dengan bel 🔔 (+100/−50, regu lain boleh merebut ulang). Cakupan soal: satu bab atau seluruh bab dalam satu mapel. Di satu perangkat, tiap regu mendapat tombol bel sendiri.
- Tetap tersedia versi singkat: **⚔️ Tanding Cepat 1 vs 1** (`#/bot`) dan **🎖️ LCC Kilat** (`#/lcc-cepat`).

## 🧑‍🎨 Kostumisasi karakter

- Halaman **`#/karakter`** (Profil → ✏️ Ubah karakter, atau kartu "Buat karaktermu!" di beranda): avatar SVG badan penuh dengan pratinjau langsung.
- Pilihan: 10 warna kulit (termasuk 2 fantasi), 16 gaya rambut × 12 warna, 8 mata, 5 alis, 8 mulut, 7 detail wajah (pipi merona, bintik, kumis, jenggot…), 14 atasan (kaos, kemeja, seragam SMA, batik, hoodie, jaket, jas, baju koko, kebaya, Pramuka…) × 14 warna, 8 bawahan (celana, jins, rok, sarung, training…) × 12 warna, 6 sepatu, 13 penutup kepala (topi, peci, hijab, caping, blangkon, toga, mahkota…), 6 kacamata, 10 aksesoris, dan 12 latar. Ada tombol 🎲 Acak.
- Karakter tersimpan di perangkat dan tampil di semua game, papan skor, dan piramida (juara tampil badan penuh). Saat main online, karakter dikirim ke pemain lain. Di mode satu perangkat, avatar pemain lain bisa diacak dengan mengetuknya.

## 🧠 Asah Otak: 15 mini game

📚 Istilah: Pencocokan Kilat, Menara Istilah, Rangkai Huruf, Lengkapi Definisi, Detektif Istilah, Benar–Salah Kilat · 🧩 Logika: Analogi Konsep, Mana yang Beda?, Deret Angka, Urutkan Kronologi · 🧠 Ingatan: Ingat Urutan, Ingat Posisi · 🔎 Ketelitian: Cek Arsip, Cari Istilah, Fokus Warna.

## 🌐 Main online + voice call

1. Buka situsnya → **Main Online** → **Buat Room**.
2. Bagikan tautan room (tombol 📤 Bagikan / WhatsApp). Teman cukup membuka tautan, mengisi nama, lalu **Gabung**.
3. Ketuk **🎧 Gabung suara** di pojok kanan bawah untuk voice call (izinkan mikrofon), **💬** untuk obrolan, dan emoji untuk reaksi yang melayang di layar semua pemain.

Cara kerjanya: perangkat **host** menjalankan logika permainan, sedangkan pemain lain terhubung langsung ke host lewat **WebRTC** (pustaka PeerJS, dengan server penghubung publik PeerJS untuk saling menemukan dan relai TURN bila jaringan memblokir koneksi langsung). Jadi situs cukup di-hosting statis, tanpa server game sendiri. Jika host memuat ulang halaman, room dan permainan dipulihkan dan pemain lain tersambung ulang otomatis. Voice call memakai jaringan mesh (cocok hingga ±8 orang bersuara bersamaan).

## Menjalankan sendiri

- **Tanpa instalasi**: buka `public/index.html` di browser untuk mode satu perangkat dan solo, atau sajikan folder ini lewat hosting statis apa pun (GitHub Pages, Netlify, dll.) untuk mode online P2P.
- **Dengan server sendiri (opsional, jaringan sekolah)**: `node server.js` (Node.js 18+, tanpa dependensi), buka `http://localhost:3000`. Bila server ini terdeteksi, room online memakai relai server (Server-Sent Events) alih-alih P2P; voice call tetap via WebRTC.

## 📱 Aplikasi Android & offline

- Website bisa **dipasang sebagai aplikasi (PWA)** dari menu browser; materi, kuis, mini game, dan mode satu perangkat tetap jalan tanpa internet setelah pernah dibuka.
- APK Android (WebView berisi aset yang sama) dibangun otomatis oleh workflow: unduh [`IPSeru.apk`](https://github.com/helaang23/ipserubanget/releases/download/latest/IPSeru.apk) dari [rilis terbaru](https://github.com/helaang23/ipserubanget/releases/tag/latest). Semua materi dan game berjalan **tanpa internet**; main online dan voice call membutuhkan internet dan izin mikrofon.
- **Nomor versi otomatis**: `versionCode = 100 + nomor build CI`, sehingga setiap APK baru selalu dianggap pembaruan.
- **Kompatibilitas**: Android 5.0 (API 21) sampai Android 15, satu APK universal untuk semua arsitektur. JavaScript ditranspilasi ke target Chrome 55 (`android/prepare-assets.sh`) dan dilengkapi polyfill, font disimpan lokal, tampilan menyesuaikan status bar/keyboard (termasuk mode edge-to-edge Android 15).
- APK ditandatangani dengan **kunci tetap** sehingga pembaruan bisa langsung menimpa versi lama. Kunci tidak disimpan di repo: workflow memakai secret `ANDROID_KEYSTORE_B64` (keystore dalam base64) + `ANDROID_KEYSTORE_PASS` bila ada (alias `ipseru`), dan bila belum ada, membuat kunci sekali lalu menyimpannya di cache GitHub Actions. Job harian `keep-signing-key` membaca cache itu agar tidak terhapus (cache dihapus bila 7 hari tidak dipakai), tetapi untuk jangka panjang tetap simpan kunci sebagai secret (Settings → Secrets and variables → Actions). Versi lama (v2 ke bawah) memakai kunci debug yang berubah tiap build: bila muncul "Aplikasi tidak terpasang", hapus versi lama sekali lalu pasang v3.
- Membangun APK lokal: Node.js 18+, JDK 17, Android SDK (platform 35), Gradle 8.9+ → `bash android/prepare-assets.sh && gradle -p android assembleRelease`.

## Publikasi

Workflow `.github/workflows/publish.yml` berjalan setiap ada perubahan di `main`: menerbitkan folder `public/` ke branch **`gh-pages`** dan membangun APK. Jika situs belum tampil, pemilik repo cukup sekali membuka **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `gh-pages` / (root) → Save**.

## Menambah konten
- `public/js/content*.js`: materi per bab. Bab baru bisa ditulis dalam format ringkas `CONTENT.add({...})` (lihat `public/js/content-seru.js`).
- Data opsional yang mengaktifkan game: `mine` (Tambang), `estate` (Saudagar), `map`/`CONTENT.maps` (Rebut Wilayah), `who` (Siapa Aku?), `timeline`, `match`, `words`, `cases`, `dilemma`, `calc`, `challenges`, `terms`, `khas`.

## Struktur
```
public/                  situs (disajikan GitHub Pages, juga aset APK)
  index.html, css/style.css, css/fonts.css, fonts/, manifest.webmanifest, sw.js, icon.svg
  js/polyfill.js         polyfill untuk WebView/peramban lama
  js/avatar.js           kostumisasi karakter (avatar SVG)
  js/content*.js         materi, soal, glosarium, data game khas
  js/games.js            Piramida Quest, Jelajah Papan, Penyusup + helper soal
  js/games-party.js      Arena, Tebak Kata, Garis Waktu, Gali Situs, Sidang Juri, Kapten ALKI, Hitung Cepat
  js/games-khas.js       Dilema, Front, Misi, Rebutan Wewenang, Pemilu Mini
  js/games-otak.js       15 mini game Asah Otak + Duel Otak
  js/games-seru.js       Tambang Ilmu, Saudagar Nusantara, Rebut Wilayah, Kuis Kilat Live, Siapa Aku?
  js/games-bot.js        kecerdasan bot tiap game + LCC (Lomba Cerdas Cermat)
  js/games-solo.js       Tanding Cepat 1 vs 1 dan LCC Kilat
  js/games-mtk.js        mesin teka-teki + 24 game khas Matematika
  js/games-bab.js        peta, template teka-teki, dan generator soal dari isi bab
  js/games-bab-*.js      80 game khas bab Sosiologi, Geografi, Ekonomi, PPKn, Ideologi, Sejarah
  js/app.js              navigasi, profil/XP, mode solo, sesi lokal & online (P2P/server), voice call, obrolan
  js/vendor/peerjs.min.js  PeerJS 1.5.5 (MIT)
android/                 aplikasi Android (WebView)
server.js                server opsional tanpa dependensi
```

*Data faktual merujuk pada BPS, UUD 1945 hasil amandemen, peraturan perundang-undangan terkait, UNCLOS 1982, dan sumber sejarah standar kurikulum. Perbarui angka sesuai rilis terbaru bila diperlukan.*


## Domain ipseru.com

Workflow `publish.yml` memeriksa DNS **ipseru.com** setiap kali deploy dan setiap hari. Bila semua record A sudah mengarah ke GitHub Pages, file `CNAME` dipasang otomatis dan situs pindah ke https://ipseru.com. Selama DNS belum siap, situs tetap di github.io, jadi tidak ada tautan rusak.

Yang perlu dilakukan pemilik domain (sekali saja):
0. **Settings → Pages → Build and deployment**: pilih *Deploy from a branch* → **gh-pages** / **(root)**. Workflow menerbitkan aplikasi ke branch itu. Bila sumbernya `main`, halaman `index.html` di root hanya meneruskan ke `public/`.
1. Pastikan domain **ipseru.com** sudah dibeli/terdaftar atas nama Anda (registrar mana pun: Niagahoster, Rumahweb, Namecheap, Cloudflare, dll.).
2. Di panel DNS registrar, buat record berikut (hapus record A/AAAA lama untuk `@` dan `www`):

| Tipe | Nama | Nilai |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | helaang23.github.io |

   Bila memakai Cloudflare, set proxy ke **DNS only** (awan abu-abu).
3. Tunggu propagasi DNS (biasanya 10 menit sampai 24 jam). Lalu jalankan ulang workflow (**Actions → Publish website and Android app → Run workflow**) atau tunggu cek harian.
4. Di **Settings → Pages**, pastikan Custom domain berisi `ipseru.com` dan centang **Enforce HTTPS** setelah sertifikat terbit (sekitar 15 menit sampai beberapa jam).
5. (Disarankan) **Settings → Pages → Verify a domain**: verifikasi domain lewat record TXT agar domain tidak bisa diklaim akun lain.
