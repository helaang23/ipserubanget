# IPSeru!

Website belajar IPS, PPKn, dan Sejarah dalam bahasa Indonesia. Pilih topik, jawab kuis, dan kumpulkan XP. Materi dan progres kuis tersedia offline setelah halaman dimuat.

## Jalankan lokal

Perlu Node.js 18 atau lebih baru. Tidak perlu menginstal paket:

```sh
node server.js
```

Buka `http://localhost:3000`. Jika hanya ingin mode belajar, `public/index.html` juga dapat dibuka langsung.

## Fitur offline

- Website dapat dipasang sebagai PWA; service worker menyimpan halaman dan aset untuk kunjungan offline berikutnya.
- Progres XP, jumlah kuis, dan topik yang telah dipelajari disimpan di penyimpanan lokal perangkat.
- Aplikasi Android memuat aset web yang sama dari dalam APK, sehingga kuis dapat digunakan tanpa internet.
- Kuis tersedia di lima mata pelajaran; pencarian dan filter topik juga bekerja offline.

Mode room multipemain dari server lama belum tersedia pada versi ini. Konten kuis saat ini adalah versi awal dan dapat ditambah di `public/app.js`.

## Publikasi

Workflow `.github/workflows/publish.yml` menerbitkan website melalui GitHub Pages dan membangun APK debug Android setiap ada perubahan di branch `main`. Untuk pertama kali, pemilik repository perlu membuka **Settings → Pages** lalu memilih **GitHub Actions** pada bagian *Build and deployment*. Token sesi ini tidak memiliki izin untuk mengubah pengaturan Pages tersebut.

- Website: `https://helaang23.github.io/ipserubanget/`
- APK: unduh `IPSeru.apk` dari [rilis terbaru](https://github.com/helaang23/ipserubanget/releases/tag/latest).

APK debug dapat dipasang di Android setelah mengizinkan instalasi dari sumber tersebut. Rilis ini bukan APK Play Store.

Untuk membangun APK secara lokal, gunakan JDK 17, Android SDK (platform 35), dan Gradle 8.9 atau lebih baru:

```sh
gradle -p android assembleDebug
```

Hasil build tersedia di `android/app/build/outputs/apk/debug/app-debug.apk`.
