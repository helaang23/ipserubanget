/* Konfigurasi IPSeru!.
   proxy: alamat Cloudflare Worker dari folder proxy/ (lihat proxy/README.md), mis.
   "https://ipseru-proxy.namaanda.workers.dev". Kosong = saran disimpan dulu di perangkat
   dan chatbot memakai Tutor bawaan (offline).
   email: tujuan kotak saran lewat FormSubmit (formsubmit.co). Setelah aktivasi, boleh diganti
   kode acak dari FormSubmit agar alamat email tidak tampil di sini.
   freeAI: true = bila proxy belum ada, chatbot memakai AI publik gratis (Pollinations, tanpa kunci)
   secara real-time; false = langsung tutor bawaan offline.
   firebase: konfigurasi web Firebase untuk fitur Akun (masuk Google/email + sinkron progres).
   null = nonaktif. Isi dengan objek dari Firebase Console → Project settings → Your apps → Web,
   mis. { apiKey: "…", authDomain: "…firebaseapp.com", projectId: "…", appId: "…" }. Lihat README.
   wa: nomor WhatsApp untuk tombol "Kirim lewat WhatsApp" (format 62…, tanpa +). */
window.IPSERU_CFG = { firebase: null, freeAI: true, proxy: "", email: "galangkurniailahi23@gmail.com", wa: "6289529060375" };
