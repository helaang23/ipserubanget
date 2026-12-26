/* =========================================================
   IPSeru! — 👤 Akun & sinkron progres
   Masuk/daftar dengan Google atau email + kata sandi (Firebase Authentication),
   progres disimpan ke Cloud Firestore (dokumen users/{uid}) dan digabung dengan
   data di perangkat. Aktif bila IPSERU_CFG.firebase diisi (lihat README → Akun).
   Tanpa konfigurasi, halaman ini menawarkan cadangan file (ekspor/impor).
   ========================================================= */
(function () {
  const W = (window.APP_EXT = window.APP_EXT || []);
  const FBV = "10.14.1";
  W.push(function (A) {
    const { Profile, store, route, toast, el: app } = A;
    const $ = (s, r = document) => r.querySelector(s);
    const esc = (s) => U.esc(s);
    const CFG = () => (window.IPSERU_CFG || {}).firebase || null;
    const ready = () => { const c = CFG(); return !!(c && c.apiKey && c.projectId); };
    const KEYS = () => [...new Set(["ipseru-profile", "ipseru-avs", "ipseru-tka-last", ...(window.IPSERU_SYNC_KEYS || [])])];
    const META = "ipseru-sync";
    let fb = null, user = null, dirty = false, timer = null, state = "";

    /* ---------- Memuat Firebase (compat) hanya bila dipakai ---------- */
    const loadJS = (src) => new Promise((ok, no) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Error("load")); document.head.appendChild(s); });
    async function init() {
      if (fb || !ready()) return fb;
      const base = `https://www.gstatic.com/firebasejs/${FBV}/`;
      if (!window.firebase) { await loadJS(base + "firebase-app-compat.js"); await Promise.all([loadJS(base + "firebase-auth-compat.js"), loadJS(base + "firebase-firestore-compat.js")]); }
      const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(CFG());
      fb = { auth: app.auth(), db: app.firestore() };
      fb.auth.languageCode = "id";
      try { await fb.auth.getRedirectResult(); } catch (e) { console.warn(e); }
      fb.auth.onAuthStateChanged(async (u) => { user = u; if (u) { await pull(); } else state = ""; renderHeader(); if (/^#\/akun/.test(location.hash)) page(); });
      return fb;
    }

    /* ---------- Gabung data lokal & awan ---------- */
    const byId = (a, b) => { const m = {}; [...(a || []), ...(b || [])].forEach((x) => { if (x && x.id) m[x.id] = Object.assign(m[x.id] || {}, x); }); return Object.values(m); };
    function merge(k, loc, rem) {
      if (loc == null) return rem; if (rem == null) return loc;
      if (k === "ipseru-log") { const o = { ...rem }; Object.entries(loc).forEach(([d, e]) => { const r = o[d]; o[d] = r ? { xp: Math.max(r.xp, e.xp), n: Math.max(r.n, e.n), min: Math.max(r.min, e.min) } : e; }); return o; }
      if (k === "ipseru-jadwal" || k === "ipseru-nilai") return byId(rem, loc);
      if (k === "ipseru-profile") {
        const big = (loc.xp || 0) >= (rem.xp || 0) ? loc : rem, sm = big === loc ? rem : loc;
        const ch = { ...(sm.ch || {}) }; Object.entries(big.ch || {}).forEach(([id, c]) => { const o = ch[id]; ch[id] = !o ? c : { ...o, ...c, read: [...new Set([...(o.read || []), ...(c.read || [])])], quiz: Math.max(o.quiz || 0, c.quiz || 0), hots: Math.max(o.hots || 0, c.hots || 0), sort: Math.max(o.sort || 0, c.sort || 0), played: Math.max(o.played || 0, c.played || 0), mg: { ...(o.mg || {}), ...(c.mg || {}) } }; });
        const tka = [...(sm.tka || []), ...(big.tka || [])].filter((x, i, a) => a.findIndex((y) => y.t === x.t) === i).sort((a, b) => a.t - b.t).slice(-12);
        return { ...sm, ...big, ch, tka, name: big.name || sm.name, av: big.av || sm.av };
      }
      return loc;
    }
    const docRef = () => fb.db.collection("users").doc(user.uid);
    async function pull() {
      state = "⏳ Menyinkronkan…"; renderHeader();
      try {
        const snap = await docRef().get(), rem = snap.exists ? snap.data() : null;
        const data = rem && rem.data ? JSON.parse(rem.data) : {};
        let changed = false;
        KEYS().forEach((k) => { const loc = store.get(k), m = merge(k, loc, data[k]); if (m != null && JSON.stringify(m) !== JSON.stringify(loc)) { store.set(k, m); changed = true; } });
        if (changed) { Profile.d = store.get("ipseru-profile") || Profile.d; Profile.save(); }
        await push(true);
        if (changed) toast("☁️ Progres dari akunmu sudah digabung");
      } catch (e) { console.warn(e); state = "⚠️ Gagal sinkron (cek internet / aturan Firestore)"; renderHeader(); }
    }
    async function push(force) {
      if (!user || !fb || (!dirty && !force)) return;
      const data = {}; KEYS().forEach((k) => { const v = store.get(k); if (v != null) data[k] = v; });
      const json = JSON.stringify(data);
      if (json.length > 900000) { state = "⚠️ Data terlalu besar untuk disinkron"; return; }
      try {
        await docRef().set({ data: json, name: Profile.d.name || "", xp: Profile.d.xp || 0, updated: firebase.firestore.FieldValue.serverTimestamp() });
        dirty = false; store.set(META, { t: Date.now(), uid: user.uid }); state = "✅ Tersinkron " + new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
      } catch (e) { console.warn(e); state = "⚠️ Belum tersinkron, dicoba lagi nanti"; }
      renderHeader(); if (/^#\/akun/.test(location.hash)) { const s = $("#ak-state"); if (s) s.textContent = state; }
    }
    const mark = () => { dirty = true; clearTimeout(timer); timer = setTimeout(() => push(), 5000); };
    window.addEventListener("ipseru:data-changed", mark);
    const oSave = Profile.save.bind(Profile); Profile.save = function () { oSave(); mark(); };
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") push(); });

    /* ---------- Masuk / daftar ---------- */
    const inApp = () => location.protocol === "file:" || /; wv\)|IPSeruApp/i.test(navigator.userAgent);
    async function google() {
      await init(); const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" });
      try { await fb.auth.signInWithPopup(p); }
      catch (e) { if (/popup-blocked|operation-not-supported|cancelled-popup/.test(e.code || "")) return fb.auth.signInWithRedirect(p); throw e; }
    }
    const ERR = { "auth/invalid-email": "Format email salah.", "auth/user-not-found": "Akun belum terdaftar. Pilih Daftar.", "auth/wrong-password": "Kata sandi salah.", "auth/invalid-credential": "Email atau kata sandi salah.", "auth/email-already-in-use": "Email sudah terdaftar. Pilih Masuk.", "auth/weak-password": "Kata sandi minimal 6 karakter.", "auth/popup-closed-by-user": "Jendela masuk ditutup.", "auth/network-request-failed": "Tidak ada internet.", "auth/unauthorized-domain": "Domain ini belum diizinkan di Firebase (Authentication → Settings → Authorized domains).", "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi nanti." };
    const errMsg = (e) => ERR[e && e.code] || "Gagal: " + ((e && e.message) || e);

    function renderHeader() {
      const h = $("#hdr-prof"); if (!h) return;
      let b = $(".ak-badge"); if (!user) { b && b.remove(); return; }
      if (!b) { b = document.createElement("a"); b.className = "ak-badge"; b.href = "#/akun"; h.parentNode.insertBefore(b, h); }
      b.title = state || "Akun tersambung"; b.innerHTML = user.photoURL ? `<img src="${esc(user.photoURL)}" alt="" referrerpolicy="no-referrer">` : "☁️";
    }

    route(/^\/akun$/, () => page());
    async function page() {
      const meta = store.get(META);
      if (!ready()) {
        app.innerHTML = `<div class="crumb"><a href="#/">‹ Beranda</a></div><section class="ak-card"><h1>👤 Akun IPSeru</h1>
          <p>Fitur masuk dengan <b>Google</b> atau <b>email</b> untuk menyimpan progres di semua perangkat <b>belum diaktifkan</b> oleh admin situs ini.</p>
          <p class="jr-note">Untuk admin: buat proyek Firebase gratis, aktifkan Authentication (Google + Email/Password) dan Firestore, lalu isi <code>firebase</code> di <code>js/config.js</code>. Langkahnya ada di README bagian “Akun Google”.</p>
          <h3>Sementara itu: cadangan file</h3><p>Progres (XP, bab, jurnal, nilai, jadwal, TKA) bisa disimpan ke file lalu dipulihkan di perangkat lain.</p>
          <div class="jr-row"><button class="btn" id="ak-exp">⬇️ Ekspor progres</button><a class="btn ghost" href="#/jurnal">📅 Buka Jurnal</a></div></section>`;
        $("#ak-exp").onclick = () => window.Jurnal && Jurnal.exportData();
        return;
      }
      app.innerHTML = `<div class="crumb"><a href="#/">‹ Beranda</a></div><section class="ak-card"><h1>👤 Akun IPSeru</h1><p class="jr-note">⏳ Menyiapkan…</p></section>`;
      try { await init(); } catch { app.querySelector(".ak-card").innerHTML = `<h1>👤 Akun IPSeru</h1><p>Tidak bisa memuat layanan akun. Periksa koneksi internet, lalu muat ulang.</p>`; return; }
      if (user) {
        app.innerHTML = `<div class="crumb"><a href="#/">‹ Beranda</a></div><section class="ak-card">
          <div class="ak-me">${user.photoURL ? `<img src="${esc(user.photoURL)}" alt="" referrerpolicy="no-referrer">` : `<span>👤</span>`}<div><h2>${esc(user.displayName || Profile.d.name || "Pelajar IPSeru")}</h2><small>${esc(user.email || "")}</small></div></div>
          <p id="ak-state">${esc(state || (meta ? "Terakhir sinkron " + new Date(meta.t).toLocaleString("id-ID") : ""))}</p>
          <ul class="ak-what"><li>⭐ XP, level & bintang tiap bab</li><li>📅 Jurnal: streak, kalender, jadwal</li><li>📝 Nilai sekolah & analisis</li><li>🎯 Riwayat Simulasi TKA</li><li>🎨 Karakter</li></ul>
          <div class="jr-row"><button class="btn" id="ak-sync">🔄 Sinkronkan sekarang</button><a class="btn ghost" href="#/jurnal">📅 Jurnal</a><button class="btn ghost" id="ak-out">Keluar</button></div>
          <p class="jr-note">Progres juga tetap tersimpan di perangkat ini. Keluar tidak menghapus data lokal.</p></section>`;
        $("#ak-sync").onclick = async () => { $("#ak-state").textContent = "⏳ Menyinkronkan…"; await pull(); $("#ak-state").textContent = state; };
        $("#ak-out").onclick = async () => { await push(true); await fb.auth.signOut(); toast("Kamu sudah keluar"); page(); };
        return;
      }
      app.innerHTML = `<div class="crumb"><a href="#/">‹ Beranda</a></div><section class="ak-card"><h1>👤 Masuk / Daftar</h1>
        <p>Simpan progres, jurnal, dan nilaimu ke akun agar aman dan bisa dibuka di HP maupun laptop.</p>
        <button class="ak-g" id="ak-g"><svg viewBox="0 0 48 48" width="20" height="20"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg> Lanjutkan dengan Google</button>
        ${inApp() ? `<p class="jr-note">Di aplikasi Android, Google kadang menolak masuk dari dalam aplikasi. Bila gagal, pakai email di bawah, atau masuk lewat browser di helaang23.github.io/ipserubanget.</p>` : ""}
        <div class="ak-or"><span>atau dengan email</span></div>
        <form class="jr-form ak-form" id="ak-f"><label class="wide">Email<input type="email" name="e" required autocomplete="email"></label><label class="wide">Kata sandi<input type="password" name="p" required minlength="6" autocomplete="current-password"></label>
          <button class="btn" name="act" value="in">Masuk</button><button class="btn ghost" name="act" value="up">Daftar akun baru</button></form>
        <button class="ak-link" id="ak-reset">Lupa kata sandi?</button><p class="ak-err" id="ak-err" role="alert"></p>
        <p class="jr-note">Kami hanya menyimpan progres belajarmu (XP, jurnal, nilai). Progres di perangkat ini akan digabung ke akun saat kamu masuk.</p></section>`;
      const err = (m) => ($("#ak-err").textContent = m || "");
      $("#ak-g").onclick = async () => { err(""); try { await google(); } catch (e) { err(errMsg(e)); } };
      let act = "in"; app.querySelectorAll('[name="act"]').forEach((b) => (b.onclick = () => (act = b.value)));
      $("#ak-f").onsubmit = async (e) => {
        e.preventDefault(); err(""); const f = new FormData(e.target), em = String(f.get("e")).trim(), pw = String(f.get("p"));
        try { if (act === "up") { const c = await fb.auth.createUserWithEmailAndPassword(em, pw); if (Profile.d.name) await c.user.updateProfile({ displayName: Profile.d.name }); toast("Akun dibuat 🎉"); } else await fb.auth.signInWithEmailAndPassword(em, pw); }
        catch (x) { err(errMsg(x)); }
      };
      $("#ak-reset").onclick = async () => { const em = app.querySelector('[name="e"]').value.trim(); if (!em) return err("Tulis email dulu, lalu ketuk lagi."); try { await fb.auth.sendPasswordResetEmail(em); err("Tautan atur ulang kata sandi sudah dikirim ke email."); } catch (x) { err(errMsg(x)); } };
    }
    /* Sambung otomatis bila sebelumnya pernah masuk. */
    if (ready() && store.get(META)) setTimeout(() => init().catch(() => {}), 1500);
    window.Akun = { push, pull, get user() { return user; } };
  });
})();
