/* IPSeru! — kerangka antarmuka bergaya iOS.
   Bilah navigasi (judul ringkas muncul saat menggulir, tombol kembali), dock tab mengambang
   + tombol cari, bilah "Lanjutkan" (mini), haptik, tema Gelap/Terang/Otomatis, serta halaman
   Main (#/main), Kamu (#/kamu), Cari (#/cari), dan Pengaturan (#/pengaturan). */
(function () {
  "use strict";
  const UIK = "ipseru-ui";
  const ui = () => { try { return Object.assign({ theme: "gelap", motion: true, haptic: true, big: false }, JSON.parse(localStorage.getItem(UIK) || "{}")); } catch { return { theme: "gelap", motion: true, haptic: true, big: false }; } };
  const setUi = (o) => { try { localStorage.setItem(UIK, JSON.stringify(Object.assign(ui(), o))); } catch {} applyUi(); };
  const mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function applyUi() {
    const u = ui(), dark = u.theme === "gelap" || (u.theme === "auto" && mq && mq.matches), R = document.documentElement;
    R.classList.toggle("dark", dark); R.dataset.theme = u.theme;
    R.classList.toggle("calm", !u.motion); R.classList.toggle("bigtext", !!u.big);
    const l = document.getElementById("dark-css"); if (l) l.media = dark ? "all" : "not all";
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = dark ? "#000000" : "#f2f2f7";
  }
  if (mq && mq.addEventListener) mq.addEventListener("change", applyUi);
  applyUi();
  const haptic = (ms) => { if (ui().haptic && navigator.vibrate) try { navigator.vibrate(ms || 8); } catch {} };

  /* ---------- Ikon garis bergaya iOS menggantikan emoji ---------- */
  const SRC = window.IC_SRC || {}, EMAP = window.IC_EMOJI || {};
  const DOTS = { "🔴": "#ff3b30", "🟠": "#ff9500", "🟡": "#ffcc00", "🟢": "#34c759", "🔵": "#007aff", "🟣": "#af52de", "🟤": "#a2845e", "⚫": "#1c1c1e", "⭕": "", "🟥": "#ff3b30", "🟧": "#ff9500", "🟨": "#ffcc00", "🟩": "#34c759", "🟦": "#007aff", "🟪": "#af52de", "🟫": "#a2845e", "⬛": "#1c1c1e", "⬜": "#e5e5ea" };
  const TINT = { flame: "orange", star: "yellow", sparkles: "yellow", trophy: "yellow", medal: "yellow", award: "yellow", crown: "yellow", zap: "yellow", lightbulb: "yellow", "circle-check": "green", check: "green", "square-check": "green", "circle-x": "red", ban: "red", "triangle-alert": "orange", heart: "pink", siren: "red", "party-popper": "pink", gem: "teal", target: "red", flag: "red", bot: "indigo" };
  let sprite = null;
  function sym(n) {
    if (!SRC[n]) return false;
    if (!sprite) { sprite = document.createElementNS("http://www.w3.org/2000/svg", "svg"); sprite.setAttribute("aria-hidden", "true"); sprite.style.cssText = "position:absolute;width:0;height:0;overflow:hidden"; document.body.insertBefore(sprite, document.body.firstChild); }
    if (!sprite.querySelector("#i-" + n)) sprite.insertAdjacentHTML("beforeend", `<symbol id="i-${n}" viewBox="0 0 24 24">${SRC[n]}</symbol>`);
    return true;
  }
  const IC = (n, cls) => sym(n) ? `<svg class="xi ic-${n}${TINT[n] ? " t-" + TINT[n] : ""}${cls ? " " + cls : ""}" aria-hidden="true"><use href="#i-${n}"></use></svg>` : "";
  const SURR = "[\\uD83C-\\uD83E][\\uDC00-\\uDFFF]", BMP = "[\\u2600-\\u2604\\u2607-\\u2712\\u2714\\u2716\\u2718-\\u2793\\u2795-\\u279B\\u279D-\\u27A0\\u27A2-\\u27BF\\u25B6\\u25C0\\u21A9\\u21AA\\u2B1B\\u2B1C\\u2B50\\u2B55\\u231A\\u231B\\u23E9-\\u23FA\\u2139\\u24C2\\u3030\\u303D]";
  const ONE = `(?:\\uD83C[\\uDDE6-\\uDDFF]\\uD83C[\\uDDE6-\\uDDFF]|${SURR}|${BMP})`;
  const ERX = new RegExp(`${ONE}(?:\\uFE0F|\\uD83C[\\uDFFB-\\uDFFF]|\\u200D${ONE})*\\uFE0F?`, "g");
  const keyOf = (e) => e.replace(/\uFE0F|\uD83C[\uDFFB-\uDFFF]/g, "");
  function iconFor(e) { const k = keyOf(e); return EMAP[k] || EMAP[k.split("\u200D")[0]] || null; }
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE|svg|SVG|NOSCRIPT|TITLE)$/;
  const keepRaw = () => /^#\/(play|bot|join)/.test(location.hash);
  function conv(t) {
    const v = t.nodeValue; if (!v || !ERX.test(v)) return; ERX.lastIndex = 0;
    const par = t.parentNode; if (!par || par.closest && par.closest("[data-noicon]")) return;
    if (par.nodeName === "OPTION" || par.nodeName === "SELECT") { t.nodeValue = v.replace(ERX, (e) => (keepRaw() ? e : "")).replace(/^\s+/, ""); return; }
    const keep = keepRaw(); let html = "", last = 0, any = false, m;
    const esc = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    ERX.lastIndex = 0;
    while ((m = ERX.exec(v))) {
      const e = m[0], k = keyOf(e); let rep = null;
      if (k in DOTS) rep = `<i class="x-dot" style="${DOTS[k] ? "background:" + DOTS[k] : "box-shadow:inset 0 0 0 2px currentColor"}"></i>`;
      else { const n = iconFor(e); if (n) rep = IC(n); }
      if (rep == null) { if (keep) continue; rep = ""; }
      html += esc(v.slice(last, m.index)) + rep; last = m.index + e.length; any = true;
    }
    if (!any) return;
    html += esc(v.slice(last));
    if (!html.replace(/<[^>]+>/g, "").trim() && !/<svg|<i /.test(html)) { t.nodeValue = ""; return; }
    const span = document.createElement("span"); span.className = "xit"; span.innerHTML = html.replace(/^(<svg[^>]*><use[^>]*><\/use><\/svg>|<i [^>]*><\/i>)\s+/, "$1 ");
    par.replaceChild(span, t);
    if (span.childNodes.length && !span.textContent.trim()) span.classList.add("x-only");
  }
  function scan(root) {
    if (!root) return;
    if (root.nodeType === 3) return conv(root);
    if (root.nodeType !== 1 || SKIP.test(root.nodeName) || root.classList.contains("xit")) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => { let p = n.parentNode; return p && !SKIP.test(p.nodeName) && !(p.closest && p.closest("svg,textarea,[data-noicon]")) ? 1 : 2; } });
    const L = []; let n; while ((n = w.nextNode())) if (ERX.test(n.nodeValue)) { ERX.lastIndex = 0; L.push(n); } else ERX.lastIndex = 0;
    L.forEach(conv);
  }
  const mo = new MutationObserver((ms) => { for (const m of ms) { if (m.type === "characterData") conv(m.target); else m.addedNodes.forEach(scan); } });
  function startIcons() { scan(document.body); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); }
  if (document.body) startIcons(); else document.addEventListener("DOMContentLoaded", startIcons);
  /* judul tab tanpa emoji */
  const ttl = () => { const t = document.title.replace(ERX, "").replace(/\s{2,}/g, " ").trim(); if (t !== document.title) document.title = t; };
  new MutationObserver(ttl).observe(document.querySelector("title") || document.head, { childList: true, subtree: true, characterData: true }); ttl();
  window.IOS = { ui, setUi, haptic, IC, scan };

  const ROOTS = /^#?\/?(|main|kamu|cari)$/;
  const HR = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"], BL = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const tile = (bg, ic) => `<span class="ic-tile" style="--tc:${bg}">${ic}</span>`;
  const row = (href, bg, ic, t, sub, right, attrs) => `<a href="${href}" ${attrs || ""}>${tile(bg, ic)}<span><b>${t}</b>${sub ? `<small>${sub}</small>` : ""}</span>${right != null ? `<em class="val">${right}</em>` : ""}<i class="x-chev">›</i></a>`;
  const sw = (id, on, t, sub, bg, ic) => `<label class="sw-row">${tile(bg, ic)}<span><b>${t}</b>${sub ? `<small>${sub}</small>` : ""}</span><input type="checkbox" class="ios-sw" id="${id}" ${on ? "checked" : ""}></label>`;

  (window.APP_EXT = window.APP_EXT || []).push(function (A) {
    const { Profile, store, route, toast, el: app, nav } = A;
    const $ = (s, r = document) => r.querySelector(s);
    const esc = (s) => U.esc(s);
    const subj = (id) => CONTENT.subjects.find((s) => s.id === id);
    const lastCh = () => U.ch(store.get("ipseru-lastch")) || CONTENT.chapters[0];
    /* Palet mapel ala warna sistem iOS + ikon bab/game yang belum punya padanan ikon garis */
    const PAL = { sosiologi: "#af52de", geografi: "#30b0c7", ekonomi: "#ff9500", pkn: "#ff3b30", sejarah: "#a2845e", matematika: "#007aff", bindo: "#ff2d55", bing: "#5856d6" };
    CONTENT.subjects.forEach((s) => { if (PAL[s.id]) s.color = PAL[s.id]; });
    const subjIc = {}; CONTENT.subjects.forEach((s) => (subjIc[s.id] = s.icon));
    const known = (e) => !!iconFor(e || "");
    CONTENT.chapters.forEach((c) => { if (!known(c.icon)) c.icon = subjIc[c.subject] || "📖"; });
    (window.Games ? Games.list : []).forEach((g) => { if (!known(g.icon)) g.icon = "🎮"; });

    /* ---------- Bilah navigasi: tombol kembali + judul ringkas saat menggulir ---------- */
    const nb = $("#navbar"), nbT = $("#nb-t"), back = $("#nb-back");
    if (back) back.onclick = () => { haptic(); if (history.length > 1) history.back(); else nav("#/"); };
    let titleEl = null;
    function onScroll() {
      const y = window.scrollY || 0;
      nb.classList.toggle("scrolled", y > 4);
      if (!titleEl) { nb.classList.remove("titled"); return; }
      const r = titleEl.getBoundingClientRect();
      nb.classList.toggle("titled", r.bottom < nb.offsetHeight + 4);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    function refreshTitle() {
      titleEl = app.querySelector(".x-lt h1") || app.querySelector("h1");
      nbT.textContent = titleEl ? titleEl.textContent.replace(/\s+/g, " ").trim().slice(0, 40) : "";
      onScroll();
    }
    new MutationObserver(() => { clearTimeout(refreshTitle.t); refreshTitle.t = setTimeout(refreshTitle, 30); }).observe(app, { childList: true, subtree: false });


    /* ---------- Bilah samping (laptop/PC) ---------- */
    const SIDE = [[null, [["#/", "house", "Beranda", "home"], ["#/main", "gamepad-2", "Main", "main"], ["#/kamu", "user", "Kamu", "kamu"], ["#/cari", "search", "Cari", "cari"]]],
      ["Belajar", [["#/jurnal", "calendar-days", "Jurnal", "jurnal", "#ff9500"], ["#/tka", "target", "Simulasi TKA", "tka", "#ff3b30"], ["#/acak", "shuffle", "Putar Acak", "acak", "#34c759"], ["#/maraton", "footprints", "Maraton", "maraton", "#af52de"], ["#/lcc", "trophy", "Cerdas Cermat", "lcc", "#007aff"], ["#/online", "globe", "Main Online", "online", "#30b0c7"]]],
      ["Lainnya", [["#/tutorial", "graduation-cap", "Tutorial", "tutorial", "#5ac8fa"], ["#/unggah", "upload", "Unggah materi", "unggah", "#5856d6"], ["#/kurikulum", "compass", "Kurikulum", "kurikulum", "#34c759"], ["#/pengaturan", "settings", "Pengaturan", "pengaturan", "#8e8e93"]]]];
    const side = document.createElement("aside"); side.className = "x-side"; side.id = "side"; side.setAttribute("aria-label", "Navigasi");
    function drawSide() {
      const d = Profile.d;
      side.innerHTML = `<a href="#/" class="sd-logo"><span class="sd-mark">${IC("triangle")}</span><b>IPS<em>eru!</em></b></a>
        <a href="#/cari" class="sd-search">${IC("search")}<span>Cari bab, istilah, fitur</span></a>
        ${SIDE.map(([h, L]) => `${h ? `<div class="sd-h">${h}</div>` : ""}<nav class="sd-list">${L.map(([href, ic, t, k, c]) => `<a href="${href}" data-sd="${k}">${c ? `<span class="ic-tile sm" style="--tc:${c}">${IC(ic)}</span>` : IC(ic)}<span>${t}</span></a>`).join("")}</nav>`).join("")}
        <div class="sd-foot"><a class="sd-me" href="#/kamu"><span class="me-av sm">${U.av({ name: d.name || "?", c: 4, av: d.av }, 1)}</span><span><b>${esc(d.name || "Pelajar")}</b><small>Lv ${Profile.level()} · ${d.xp} XP</small></span></a></div>`;
    }
    drawSide(); document.body.appendChild(side);
    function markSide(h) {
      const k = h === "/" ? "home" : (h.split("/")[1] || "home"), map = { profil: "kamu", karakter: "kamu", akun: "kamu", bab: "home", kuis: "home", hots: "home", bank: "home", sortir: "home", setup: "main", arena: "main", play: "main", bot: "main", join: "online" };
      const key = map[k] || k;
      side.querySelectorAll("[data-sd]").forEach((a) => a.classList.toggle("on", a.dataset.sd === key));
    }
    /* ---------- Rute: tombol kembali, dock, mini bar ---------- */
    const DOCK_ON = /^\/(|main|kamu|cari|bab\/\w+(\/\w+)?|jurnal(\/.*)?|akun|profil|pengaturan|tutorial|kurikulum|unggah|saran|pasang|tka|acak|maraton|arena|lcc|online|karakter)$/;
    window.addEventListener("ipseru:route", (e) => {
      const h = e.detail.h, root = ROOTS.test(h);
      document.body.classList.toggle("at-root", root);
      document.body.classList.toggle("no-dock", !DOCK_ON.test(h));
      document.body.dataset.page = (h.split("/")[1] || "home");
      if (/^\/(|kamu|pengaturan|profil|karakter)$/.test(h)) drawSide(); mini(h); markSide(h);
    });
    document.addEventListener("click", (e) => { if (e.target.closest(".tabbar a, .tb-search, .seg button, .x-chips button, .ios-sw, .pill-btn")) haptic(); });

    const miniEl = $("#mini");
    function mini(h) {
      const m = miniEl, c = U.ch(store.get("ipseru-lastch"));
      const wide = window.matchMedia && matchMedia("(min-width: 1100px)").matches, show = c && (wide || /^\/(|main|kamu|cari)$/.test(h)), home = wide ? side.querySelector(".sd-foot") : $("#dock");
      if (home && m.parentNode !== home) home.insertBefore(m, home.firstChild);
      m.hidden = !show; document.body.classList.toggle("has-mini", !!show && !wide);
      if (!show) return;
      const s = subj(c.subject) || { color: "#888", name: "" }, k = c.khas && Games.get(c.khas), P = Profile.c(c.id);
      const pct = Math.round((100 * (P.read.length / Math.max(1, c.cards.length) + P.quiz / 100 + (P.played ? 1 : 0))) / 3);
      m.href = `#/bab/${c.id}`;
      m.innerHTML = `<span class="mi-art" style="--sc:${s.color}">${c.icon}</span><span class="mi-t"><b>${esc(c.title)}</b><small>${esc(s.name)} · ${pct}% dikuasai</small></span>
        <button class="mi-b" data-mi="materi" aria-label="Materi"><svg viewBox="0 0 24 24"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/></svg></button>
        <button class="mi-b x-play" data-mi="main" aria-label="Main"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button><i class="mi-pr" style="width:${pct}%"></i>`;
      m.onclick = (ev) => { const b = ev.target.closest("[data-mi]"); if (!b) return; ev.preventDefault(); haptic(); nav(b.dataset.mi === "materi" ? `#/bab/${c.id}/materi` : k ? `#/setup/${k.id}/${c.id}${k.bot ? "/bot" : ""}` : `#/kuis/${c.id}`); };
    }

    /* ---------- Halaman Main ---------- */
    route(/^\/main$/, () => {
      const c = lastCh(), k = c.khas && Games.get(c.khas), s = subj(c.subject);
      const MODES = [["#/tka", "🎯", "Simulasi TKA", "Skor 200–800 & peluang PTN", "red"], ["#/acak", "🎡", "Putar Acak", "Spin wheel mapel, bab, mode", "green"], ["#/maraton", "🏃", "Maraton", "Banyak bab, satu sesi", "purple"], ["#/lcc", "🏆", "Cerdas Cermat", "Wajib, lemparan, rebutan", "blue"], ["#/arena", "🤖", "Lawan Bot", "Offline, 4 tingkat", "orange"], ["#/online", "🌐", "Main Online", "Room + voice call", "teal"]];
      const G = Games.list.filter((g) => !g.avail);
      app.innerHTML = `<header class="x-lt"><small>Mau main apa hari ini?</small><h1>Main</h1></header>
        ${k ? `<section class="ios-card feat-game" style="--sc:${s.color}"><small>GAME KHAS · ${esc(c.title)}</small><div class="fg-row"><span class="x-art">${k.icon}</span><div><b>${esc(k.name)}</b><span>${esc((k.desc || "").replace(/<[^>]+>/g, "").slice(0, 110))}${(k.desc || "").length > 110 ? "…" : ""}</span></div></div>
          <div class="hc-btns"><a class="pill-btn pri" href="#/setup/${k.id}/${c.id}${k.bot ? "/bot" : ""}">▶ Main</a><a class="pill-btn" href="#/online/${k.id}/${c.id}">🌐 Online</a></div></section>` : ""}
        <h2 class="ios-h">Mode</h2>
        <section class="mode-grid">${MODES.map(([h, ic, t, d, cl]) => `<a class="mode-tile ${cl}" href="${h}"><b>${t}</b><small>${d}</small><i>${ic}</i></a>`).join("")}</section>
        <div class="ios-hrow"><h2 class="ios-h">Game untuk semua bab</h2><span class="ios-sub">${esc(c.title)}</span></div>
        <section class="x-list">${G.map((g) => `<a href="#/setup/${g.id}/${c.id}${g.bot ? "/bot" : ""}" data-gs="${g.id}"><span class="ic-tile big">${g.icon}</span><span><b>${esc(g.name)}</b><small>${g.min}–${g.max} pemain${g.bot ? " · bisa lawan bot" : ""}</small></span><i class="x-chev">›</i></a>`).join("")}</section>
        <p class="ios-foot">Game dimainkan dengan soal dari bab terakhir yang kamu buka. Ganti bab di <a href="#/">Beranda</a>.</p>
        <h2 class="ios-h">Latihan cepat</h2>
        <section class="x-list">${row(`#/kuis/${c.id}`, "#0a84ff", "📝", "Kuis latihan", esc(c.title))}${row(`#/hots/${c.id}`, "#5e5ce6", "🧠", "Tantangan HOTS", "Soal penalaran")}${row(`#/bank/${c.id}`, "#ff9f0a", "📚", "Bank soal", "Pilih jumlah soal")}${row(`#/bab/${c.id}/otak`, "#34c759", "🎯", "Asah otak", "Mini game istilah & logika")}${row("#/tutorial", "#8e8e93", "🎓", "Tutorial game", "Demo animasi cara main")}</section>`;
    });

    /* ---------- Halaman Kamu ---------- */
    function weekBars(J) {
      const L = J.log(), out = [], d0 = new Date(); const dow = (d0.getDay() + 6) % 7; // Senin = 0
      for (let i = 0; i < 7; i++) { const d = new Date(d0); d.setDate(d0.getDate() - dow + i); const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; out.push({ k, xp: (L[k] || {}).xp || 0, min: (L[k] || {}).min || 0, today: i === dow, fut: i > dow }); }
      return out;
    }
    route(/^\/kamu$/, () => {
      const J = window.Jurnal, d = Profile.d, [a, b] = Profile.lvlRange(), lp = Math.round(((d.xp - a) / (b - a)) * 100);
      const st = J.streak(), tg = J.target(), ex = J.day(), pct = Math.min(100, Math.round((100 * ex.xp) / tg.xp)), done = ex.xp >= tg.xp;
      const wk = weekBars(J), wxp = wk.reduce((n, x) => n + x.xp, 0), wmax = Math.max(1, ...wk.map((x) => x.xp));
      const L = J.log(), days = []; for (let i = 27; i >= 0; i--) { const t = new Date(); t.setDate(t.getDate() - i); const k = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`; days.push({ k, xp: (L[k] || {}).xp || 0, dow: t.getDay() }); }
      const dmax = Math.max(1, ...days.map((x) => x.xp)), byDow = [0, 0, 0, 0, 0, 0, 0]; days.forEach((x) => (byDow[x.dow] += x.xp));
      const bestDow = byDow.indexOf(Math.max(...byDow)), totXp = days.reduce((n, x) => n + x.xp, 0);
      const chs = Object.keys(d.ch || {}).map((id) => U.ch(id)).filter(Boolean), mastered = chs.filter((c) => Profile.stars(c.id) >= 3).length;
      const top = chs.map((c) => ({ c, s: Profile.c(c.id).quiz + Profile.c(c.id).played * 10 + Profile.c(c.id).read.length * 3 })).sort((x, y) => y.s - x.s)[0];
      const tka = (d.tka || []).slice(-1)[0], N = J.nilai(), nAvg = N.length ? Math.round(N.reduce((s, x) => s + x.v, 0) / N.length) : null;
      const now = new Date();
      app.innerHTML = `<header class="x-lt"><h1>Kamu</h1><div class="lt-btns"><a class="nb-btn" href="#/tutorial" aria-label="Bantuan">?</a><a class="nb-btn" href="#/pengaturan" aria-label="Pengaturan"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></a></div></header>
        <div class="ios-duo"><div class="duo-c"><h2 class="ios-h only-wide">Profil</h2><section class="ios-card me-card"><a class="me-top" href="#/profil"><span class="me-av">${U.av({ name: d.name || "?", c: 4, av: d.av }, 1)}</span><span class="me-t"><b>${esc(d.name || "Pelajar")}</b><small>Lv ${Profile.level()} · ${d.xp} XP · Lihat profil</small><i class="lvbar"><i style="width:${lp}%"></i></i></span><i class="x-chev">›</i></a>
          <div class="hc-btns"><a class="pill-btn" href="#/karakter">🎨 Karakter</a><a class="pill-btn" href="#/akun">👤 Akun & sinkron</a></div></section></div>
        <div class="duo-c"><div class="ios-hrow"><h2 class="ios-h">Hari ini</h2><span class="ios-sub">${HR[now.getDay()].slice(0, 3)}, ${now.getDate()} ${BL[now.getMonth()].slice(0, 3)}</span></div>
        <a class="ios-card x-today" href="#/jurnal"><div class="td-l"><small>⏱ XP hari ini</small><div class="x-num">${ex.xp}<span>/ ${tg.xp} XP</span></div><p>${done ? "Target harian tercapai 🎉" : `${tg.xp - ex.xp} XP lagi menuju target`}</p><span class="chip-pill">🔥 ${st.cur} hari beruntun</span></div>
          <span class="x-ring big ${done ? "done" : ""}" style="--p:${pct}"><em>${done ? "✓" : pct + "%"}</em></span></a></div></div>
        <div class="ios-hrow"><h2 class="ios-h">Aktivitas</h2><span class="ios-sub">Pekan ini</span></div>
        <section class="act-grid">
          <a class="ios-card x-act" href="#/jurnal/kalender"><small>📅 Pekan ini</small><div class="x-num sm">${wxp}<span>XP</span></div><div class="x-wk">${wk.map((x, i) => `<span class="${x.today ? "on" : ""} ${x.fut ? "fut" : ""}"><i style="height:${x.xp ? Math.max(14, Math.round((100 * x.xp) / wmax)) : 0}%"></i><b>${"SSRKJSM"[i]}</b></span>`).join("")}</div></a>
          <a class="ios-card x-act" href="#/tka"><small>🎯 Simulasi TKA</small><b class="act-t">${tka ? `Skor terakhir ${tka.avg}` : "Uji kesiapanmu ke PTN."}</b>${tka ? `<p class="muted small">${esc(tka.pn || "")}</p>` : ""}<span class="mini-btn">▶ ${tka ? "Ulangi" : "Mulai"}</span></a>
          <a class="ios-card x-act" href="#/online"><small>🌐 Belajar bersama</small><b class="act-t">Main soal yang sama dengan teman, langsung.</b><span class="mini-btn">Buka ruang</span></a>
          <a class="ios-card x-act" href="#/jurnal/nilai"><small>📝 Nilai sekolah</small><div class="x-num sm">${nAvg != null ? nAvg : "–"}<span>rata-rata</span></div><p class="muted small">${N.length ? `${N.length} nilai tercatat` : "Catat formatif, PTS, rapor"}</p><div class="x-eq">${[0, 1, 2, 3, 4].map((i) => `<i style="height:${N.length ? 30 + ((N[N.length - 1 - i] || {}).v || 0) * 0.7 : 30}%"></i>`).join("")}</div></a>
        </section>
        <div class="ios-duo"><div class="duo-c"><div class="ios-hrow"><h2 class="ios-h">Sorotan</h2><span class="ios-sub">28 hari</span></div>
        <section class="x-spot"><small>KILAS BALIK · ${BL[now.getMonth()].toUpperCase()} ${now.getFullYear()}</small><b>${top ? `${top.c.icon} ${esc(top.c.title)}` : "Mulai petualanganmu"}</b><p>${top ? `Bab yang paling sering kamu pelajari. Kamu sudah menguasai penuh ${mastered} bab.` : "Buka satu bab, baca materinya, lalu main game khasnya."}</p>
          <div class="hc-btns"><a class="pill-btn light" href="${top ? `#/bab/${top.c.id}` : "#/"}">▶ ${top ? "Lanjut belajar" : "Pilih bab"}</a><a class="pill-btn glass" href="#/jurnal/analisis">Analisis</a></div></section></div>
        <div class="duo-c"><h2 class="ios-h only-wide">Pola belajar</h2><section class="ios-card x-pattern"><div class="pt-h"><small>📊 Pola belajar</small><a href="#/jurnal/analisis" class="ios-more">28 hari ›</a></div>
          <b class="pt-t">${totXp ? `Kamu paling rajin di hari ${HR[bestDow]}` : "Belum ada catatan belajar"}</b><p class="muted small">${totXp ? `${Math.round((100 * byDow[bestDow]) / totXp)}% dari total ${totXp} XP-mu` : "Setiap XP yang kamu dapat akan tercatat di sini."}</p>
          <div class="x-bars">${days.map((x) => `<i class="${x.dow === bestDow && x.xp ? "hi" : ""}" style="height:${x.xp ? Math.max(6, Math.round((100 * x.xp) / dmax)) : 3}%"></i>`).join("")}</div><div class="x-bars-x"><span>${days[0].k.slice(8)}/${days[0].k.slice(5, 7)}</span><span>Hari ini</span></div></section></div></div>
        <h2 class="ios-h">Lainnya</h2>
        <section class="x-list">${row("#/jurnal", "#ff9f0a", "📅", "Jurnal & kalender", "Streak, jadwal belajar")}${row("#/jurnal/analisis", "#5e5ce6", "📈", "Statistik & analisis", "Bab yang perlu ditingkatkan")}${row("#/jurnal/nilai", "#34c759", "📝", "Nilai sekolah", "Formatif, PTS, rapor")}${row("#/akun", "#0a84ff", "☁️", "Akun & sinkron", "Masuk Google, cadangan")}${row("#/pengaturan", "#8e8e93", "⚙️", "Pengaturan", "Tema, haptik, target")}${row("#/saran", "#ff453a", "📮", "Kirim saran", "")}</section>`;
    });

    /* ---------- Halaman Cari ---------- */
    const RK = "ipseru-recent";
    const PAGES = [["Simulasi TKA", "#/tka", "🎯", "tka utbk ujian ptn skor"], ["Putar Acak", "#/acak", "🎡", "spin wheel roda acak"], ["Maraton", "#/maraton", "🏃", "maraton sesi panjang"], ["Lawan Bot", "#/arena", "🤖", "bot offline"], ["Lomba Cerdas Cermat", "#/lcc", "🏆", "lcc cerdas cermat bel"], ["Main Online", "#/online", "🌐", "online room teman voice"], ["Jurnal", "#/jurnal", "📅", "jurnal kalender streak jadwal"], ["Nilai sekolah", "#/jurnal/nilai", "📝", "nilai rapor formatif pts pas"], ["Analisis", "#/jurnal/analisis", "📈", "analisis statistik grafik"], ["Karakter", "#/karakter", "🎨", "karakter avatar kostum rambut baju"], ["Akun", "#/akun", "👤", "akun google login sinkron"], ["Tutorial", "#/tutorial", "🎓", "tutorial cara main video"], ["Unggah materi", "#/unggah", "📤", "unggah upload pdf word"], ["Peta kurikulum", "#/kurikulum", "🧭", "kurikulum cp"], ["Pengaturan", "#/pengaturan", "⚙️", "pengaturan tema gelap terang"], ["Kirim saran", "#/saran", "📮", "saran bug masukan"]];
    route(/^\/cari$/, () => {
      app.innerHTML = `<header class="x-lt"><h1>Cari</h1></header>
        <label class="ios-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input id="sq" type="search" placeholder="Bab, istilah, game, atau fitur" autocomplete="off"><button id="sx" hidden aria-label="Hapus">✕</button></label>
        <div id="sres"></div>`;
      const q = $("#sq"), res = $("#sres"), x = $("#sx");
      const idle = () => {
        const R = (store.get(RK) || []).slice(0, 6);
        res.innerHTML = `<h2 class="ios-h">Jelajahi</h2><section class="x-explore">
          <a class="x-ex green" href="#/" ><b>Mapel & bab</b><i>📚</i></a><a class="x-ex red" href="#/tka"><b>Simulasi TKA</b><i>🎯</i></a>
          <a class="x-ex purple" href="#/main"><b>Game seru</b><i>🎮</i></a><a class="x-ex blue" href="#/jurnal"><b>Yang sudah kamu pelajari</b><i>🕑</i></a></section>
          <a class="ios-card x-ask" href="#" id="askk"><span class="ic-tile" style="--tc:#ff6b5e">🤖</span><span><b>Tanya Kak Seru</b><small>Tanyakan materi, minta latihan soal, atau cara pakai fitur.</small></span><i class="x-chev">›</i></a>
          <h2 class="ios-h">Mapel</h2><section class="x-list">${CONTENT.subjects.map((s) => `<a href="#/" data-gosub="${s.id}"><span class="ic-tile" style="--tc:${s.color}">${s.icon}</span><span><b>${esc(s.name)}</b><small>${CONTENT.chapters.filter((c) => c.subject === s.id).length} bab</small></span><i class="x-chev">›</i></a>`).join("")}</section>
          ${R.length ? `<div class="ios-hrow"><h2 class="ios-h">Pencarian kamu</h2><button class="ios-more" id="rclr">Hapus semua</button></div><section class="x-recent">${R.map((t) => `<button data-rq="${esc(t)}">${esc(t)}</button>`).join("")}</section>` : ""}`;
        $("#askk").onclick = (e) => { e.preventDefault(); if (window.Tutor) Tutor.open(); };
        res.querySelectorAll("[data-gosub]").forEach((a) => (a.onclick = () => { const hf = store.get("ipseru-hf") || { s: "", k: 0 }; hf.s = a.dataset.gosub; store.set("ipseru-hf", hf); }));
        res.querySelectorAll("[data-rq]").forEach((b) => (b.onclick = () => { q.value = b.dataset.rq; draw(); }));
        const rc = $("#rclr"); if (rc) rc.onclick = () => { store.del(RK); idle(); };
      };
      const remember = () => { const v = q.value.trim(); if (v.length < 2) return; const R = (store.get(RK) || []).filter((t) => t !== v); R.unshift(v); store.set(RK, R.slice(0, 10)); };
      const draw = () => {
        const v = U.norm(q.value.trim()); x.hidden = !v;
        if (!v) return idle();
        const chs = CONTENT.chapters.filter((c) => U.norm(c.title + " " + (c.tagline || "")).includes(v)).slice(0, 25);
        const terms = []; CONTENT.chapters.forEach((c) => (c.terms || []).forEach((t) => { if (t[0] && U.norm(t[0]).includes(v) && terms.length < 25) terms.push([t, c]); }));
        const gm = Games.list.filter((g) => !g.avail && U.norm(g.name).includes(v));
        const pg = PAGES.filter((p) => U.norm(p[0] + " " + p[3]).includes(v));
        const sec = (t, n, h) => n ? `<div class="x-label">${t} · ${n}</div><section class="x-list">${h}</section>` : "";
        res.innerHTML = (chs.length + terms.length + gm.length + pg.length) ? sec("Fitur", pg.length, pg.map((p) => `<a href="${p[1]}" data-rem><span class="ic-tile">${p[2]}</span><span><b>${p[0]}</b></span><i class="x-chev">›</i></a>`).join("")) +
          sec("Bab", chs.length, chs.map((c) => { const s = subj(c.subject); return `<a href="#/bab/${c.id}" data-rem><span class="ic-tile" style="--tc:${s.color}">${c.icon}</span><span><b>${esc(c.title)}</b><small>${esc(s.name)} · ${U.KELAS_N[c.kelas] || ""}</small></span><i class="x-chev">›</i></a>`; }).join("")) +
          sec("Istilah", terms.length, terms.map(([t, c]) => `<a href="#/bab/${c.id}/materi" data-rem><span class="ic-tile">📖</span><span><b>${esc(t[0])}</b><small>${esc(String(t[1]).slice(0, 90))}${String(t[1]).length > 90 ? "…" : ""} · ${esc(c.title)}</small></span><i class="x-chev">›</i></a>`).join("")) +
          sec("Game", gm.length, gm.map((g) => `<a href="#/setup/${g.id}/${lastCh().id}${g.bot ? "/bot" : ""}" data-rem><span class="ic-tile">${g.icon}</span><span><b>${esc(g.name)}</b><small>${g.min}–${g.max} pemain</small></span><i class="x-chev">›</i></a>`).join(""))
          : `<div class="x-empty"><b>Tidak ada hasil untuk “${esc(q.value)}”</b><p>Coba kata lain, atau <a href="#" id="askk2">tanya Kak Seru</a>.</p></div>`;
        res.querySelectorAll("[data-rem]").forEach((a) => a.addEventListener("click", remember));
        const a2 = $("#askk2"); if (a2) a2.onclick = (e) => { e.preventDefault(); if (window.Tutor) Tutor.open(q.value); };
      };
      q.oninput = draw; q.onkeydown = (e) => { if (e.key === "Enter") remember(); };
      x.onclick = () => { q.value = ""; draw(); q.focus(); };
      idle();
      if (!/Mobi|Android/i.test(navigator.userAgent)) q.focus();
    });

    /* ---------- Halaman Pengaturan ---------- */
    route(/^\/pengaturan$/, () => {
      const u = ui(), d = Profile.d, tg = window.Jurnal.target(), tutOff = !!store.get("ipseru-tut-off");
      const fb = !!(window.IPSERU_CFG && IPSERU_CFG.firebase);
      app.innerHTML = `<header class="x-lt"><h1>Pengaturan</h1></header>
        <div class="x-label">Akun IPSeru</div>
        <section class="x-list">
          <a href="#/profil" class="me-row"><span class="me-av sm">${U.av({ name: d.name || "?", c: 4, av: d.av }, 1)}</span><span><b>${esc(d.name || "Pelajar")}</b><small>Lv ${Profile.level()} · ${d.xp} XP</small></span><i class="x-chev">›</i></a>
          ${row("#/akun", "#0a84ff", "☁️", "Akun Google & sinkron", fb ? "Masuk untuk menyimpan progres" : "Belum diaktifkan admin", null)}
          <a href="#" id="st-exp">${tile("#8e8e93", "⬇️")}<span><b>Cadangkan sekarang</b><small>Simpan progres ke file</small></span><i class="x-chev">›</i></a>
          <label class="as-link">${tile("#8e8e93", "♻️")}<span><b>Pulihkan dari file</b><small>Gunakan file cadangan</small></span><i class="x-chev">›</i><input type="file" id="st-imp" accept=".json,application/json" hidden></label>
        </section>
        <div class="x-label">Tampilan</div>
        <section class="x-list">
          <div class="st-theme">${tile("#5e5ce6", "🎨")}<span><b>Tema</b></span><div class="seg ios-seg sm">${[["gelap", "Gelap"], ["terang", "Terang"], ["auto", "Otomatis"]].map(([k, l]) => `<button data-th="${k}" class="${u.theme === k ? "on" : ""}">${l}</button>`).join("")}</div></div>
          ${sw("st-motion", u.motion, "Animasi", "Transisi & efek gerak", "#30b0c7", "✨")}
          ${sw("st-big", u.big, "Teks lebih besar", "Mudah dibaca", "#ff9f0a", "🔠")}
          ${sw("st-hap", u.haptic, "Getar saat mengetuk", "Haptik di HP Android", "#34c759", "📳")}
        </section>
        <div class="x-label">Belajar</div>
        <section class="x-list">
          <div class="st-step">${tile("#ff453a", "🎯")}<span><b>Target harian</b><small>XP per hari untuk streak</small></span><div class="x-stepper"><button data-tg="-10" aria-label="Kurangi">−</button><em id="tgv">${tg.xp}</em><button data-tg="10" aria-label="Tambah">+</button></div></div>
          ${sw("st-tut", !tutOff, "Tutorial sebelum main", "Muncul saat pertama kali memainkan game", "#0a84ff", "🎓")}
          ${row("#/jurnal/jadwal", "#ff9f0a", "⏰", "Jadwal belajar", "Susun atau buat otomatis")}
        </section>
        <div class="x-label">Umum</div>
        <section class="x-list">${row("#/tutorial", "#8e8e93", "🎬", "Tutorial & video", "")}${row("#/kurikulum", "#8e8e93", "🧭", "Peta kurikulum", "")}${row("#/pasang", "#8e8e93", "📲", "Pasang aplikasi", "")}${row("#/saran", "#8e8e93", "📮", "Kirim saran", "")}</section>
        <section class="x-list">${row("#/tutorial", "#8e8e93", "ℹ️", "Info IPSeru", "", "Versi 6.0")}</section>
        <section class="x-list"><a href="#" id="st-reset" class="danger">${tile("#ff453a", "🗑️")}<span><b>Hapus semua data di perangkat ini</b></span></a></section>
        <p class="ios-foot">Data belajar disimpan di perangkat ini. Masuk ke Akun agar tersinkron ke perangkat lain.</p>`;
      app.querySelectorAll("[data-th]").forEach((bt) => (bt.onclick = () => { setUi({ theme: bt.dataset.th }); app.querySelectorAll("[data-th]").forEach((y) => y.classList.toggle("on", y === bt)); }));
      $("#st-motion").onchange = (e) => setUi({ motion: e.target.checked });
      $("#st-big").onchange = (e) => setUi({ big: e.target.checked });
      $("#st-hap").onchange = (e) => { setUi({ haptic: e.target.checked }); haptic(15); };
      $("#st-tut").onchange = (e) => { if (e.target.checked) { store.del("ipseru-tut-off"); store.del("ipseru-tut-seen"); } else store.set("ipseru-tut-off", 1); toast(e.target.checked ? "Tutorial otomatis aktif" : "Tutorial otomatis dimatikan"); };
      app.querySelectorAll("[data-tg]").forEach((bt) => (bt.onclick = () => { const t = Object.assign({ xp: 60, min: 30 }, store.get("ipseru-target") || {}); t.xp = Math.max(10, Math.min(500, t.xp + +bt.dataset.tg)); store.set("ipseru-target", t); $("#tgv").textContent = t.xp; window.dispatchEvent(new CustomEvent("ipseru:data-changed")); }));
      $("#st-exp").onclick = (e) => { e.preventDefault(); window.Jurnal.exportData(); };
      $("#st-imp").onchange = (e) => window.Jurnal.importData(e.target.files[0]);
      $("#st-reset").onclick = (e) => { e.preventDefault(); if (!confirm("Hapus SEMUA progres, jurnal, nilai, dan pengaturan di perangkat ini? Tindakan ini tidak bisa dibatalkan.")) return; try { Object.keys(localStorage).filter((k) => /^ipseru-/.test(k)).forEach((k) => localStorage.removeItem(k)); } catch {} location.hash = "#/"; location.reload(); };
    });
  });
})();
