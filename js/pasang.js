/* IPSeru! — 📲 Panduan pasang aplikasi (APK Android, PWA Android/iOS/desktop) + tombol pasang PWA. */
(function () {
  let deferred = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; document.querySelectorAll("[data-pwa]").forEach((b) => (b.hidden = false)); });
  window.addEventListener("appinstalled", () => { deferred = null; document.querySelectorAll("[data-pwa]").forEach((b) => (b.hidden = true)); });
  const W = (window.APP_EXT = window.APP_EXT || []);
  W.push(function (A) {
    const { route, toast, el: app } = A;
    const APK = "https://github.com/helaang23/ipserubanget/releases/download/latest/IPSeru.apk";
    const ua = navigator.userAgent || "";
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);
    const inApp = location.protocol === "file:" || /appassets\.androidplatform\.net/.test(location.host);
    const standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
    const inAppBrowser = /FBAN|FBAV|Instagram|Line\/|TikTok|; wv\)|WhatsApp/i.test(ua) && !inApp;
    route(/^\/pasang$/, () => {
      const dev = inApp ? "Aplikasi Android IPSeru" : standalone ? "Aplikasi terpasang (PWA)" : isIOS ? "iPhone / iPad" : isAndroid ? "HP Android" : "Komputer / laptop";
      app.innerHTML = `
      <section class="tka-hero"><small>Pasang aplikasi</small><h1>📲 Cara memasang IPSeru!</h1><p>Perangkat terdeteksi: <b>${dev}</b>. Pilih cara yang paling cocok. Semua cara gratis, dan materi tetap bisa dibuka tanpa internet setelah dipasang.</p></section>
      ${inApp || standalone ? `<section class="tka-card"><h2>✅ Kamu sudah memakai aplikasi</h2><p>Untuk memperbarui APK, unduh lagi berkas terbaru lalu pasang langsung menimpa versi lama.</p></section>` : ""}
      ${inAppBrowser ? `<section class="tka-card tka-note"><h2>⚠️ Buka di browser biasa dulu</h2><p>Kamu membuka halaman ini dari dalam aplikasi lain (WhatsApp, Instagram, TikTok, dll.). Browser bawaan aplikasi itu sering <b>gagal mengunduh APK</b> dan tidak bisa memasang aplikasi. Ketuk menu ⋮ lalu pilih <b>"Buka di Chrome"</b> atau <b>"Buka di browser"</b>.</p></section>` : ""}
      <section class="tka-card"><h2>Cara 1 · Pasang dari browser (semua HP, paling mudah)</h2>
        <p>Tidak perlu izin "sumber tidak dikenal", ukurannya kecil, dan selalu versi terbaru.</p>
        <button class="btn big" data-pwa hidden id="pwa-go">⬇️ Pasang IPSeru! sekarang</button>
        <ul class="pg-steps">
          <li><b>Android (Chrome, Samsung Internet, Edge):</b> buka situs ini → menu ⋮ → <b>"Instal aplikasi"</b> atau <b>"Tambahkan ke layar utama"</b> → Instal.</li>
          <li><b>iPhone/iPad (Safari):</b> buka situs ini di <b>Safari</b> → tombol <b>Bagikan</b> (kotak dengan panah ↑) → <b>"Tambahkan ke Layar Utama"</b> → Tambah. Di iOS, cara ini satu-satunya; APK tidak bisa dipasang di iPhone.</li>
          <li><b>Laptop/PC (Chrome/Edge):</b> klik ikon instal ⊕ di ujung kanan kolom alamat.</li>
        </ul></section>
      ${isIOS ? "" : `<section class="tka-card"><h2>Cara 2 · APK Android (offline penuh)</h2>
        <p>Untuk Android 5.0 ke atas, semua merek (Samsung, Xiaomi/Redmi/POCO, OPPO, realme, vivo, Infinix, Tecno, itel, Huawei, dll.).</p>
        <a class="btn big" href="${APK}" rel="noopener">📥 Unduh IPSeru.apk</a>
        <ol class="pg-steps">
          <li>Unduh lewat <b>Chrome</b> sampai selesai (± 5 MB). Pastikan memori kosong minimal 50 MB.</li>
          <li>Buka berkas dari notifikasi unduhan atau aplikasi <b>File/Berkas → Unduhan</b>.</li>
          <li>Jika muncul "Untuk keamanan, HP tidak diizinkan memasang aplikasi tak dikenal", ketuk <b>Setelan</b> → aktifkan <b>"Izinkan dari sumber ini"</b> → kembali → <b>Instal</b>.</li>
          <li>Jika <b>Play Protect</b> memberi peringatan, ketuk <b>"Detail lainnya" → "Tetap instal"</b>. Aplikasi ini tidak meminta data pribadi; izin mikrofon hanya untuk voice call online dan bersifat opsional.</li>
        </ol>
        <details class="tka-info"><summary>Muncul "Aplikasi tidak terpasang"? Ini solusinya</summary><ul>
          <li><b>Ada versi lama yang ditandatangani berbeda:</b> hapus dulu IPSeru! lama (tahan ikon → Uninstal), lalu pasang lagi.</li>
          <li><b>Berkas belum terunduh penuh / rusak:</b> hapus berkas IPSeru.apk di folder Unduhan, unduh ulang memakai Chrome dengan koneksi stabil.</li>
          <li><b>Xiaomi/Redmi/POCO (MIUI/HyperOS):</b> izinkan pemasangan dari aplikasi Chrome/File Manager; bila muncul layar "Pemindaian keamanan", tunggu selesai lalu ketuk <b>"Lanjutkan pemasangan"</b>.</li>
          <li><b>OPPO/realme/vivo (ColorOS/Funtouch):</b> jika diminta kata sandi akun saat memasang, isi atau pilih "Instal tanpa verifikasi" di Setelan → Keamanan.</li>
          <li><b>Samsung:</b> matikan sementara <b>Auto Blocker</b> (Setelan → Keamanan dan privasi → Auto Blocker) bila pemasangan ditolak.</li>
          <li><b>HP kantor/sekolah (dikelola):</b> pemasangan APK mungkin dikunci admin; gunakan Cara 1.</li>
          <li><b>Memori penuh:</b> kosongkan ruang penyimpanan lalu coba lagi.</li>
          <li>Masih gagal? Gunakan Cara 1; isinya sama persis.</li>
        </ul></details></section>`}
      <section class="tka-card"><h2>Tips</h2><ul class="pg-steps"><li>Buka aplikasi sekali saat online agar semua materi tersimpan untuk dipakai offline.</li><li>Progres, XP, dan karakter tersimpan di perangkat masing-masing.</li><li>Main online (PeerJS + voice call) tetap membutuhkan internet.</li></ul></section>`;
      const b = document.getElementById("pwa-go");
      if (b) { b.hidden = !deferred; b.onclick = async () => { if (!deferred) return toast("Gunakan menu browser → Instal aplikasi."); deferred.prompt(); try { const r = await deferred.userChoice; if (r && r.outcome === "accepted") toast("Memasang IPSeru!…"); } catch (e) {} deferred = null; b.hidden = true; }; }
    });
  });
})();
