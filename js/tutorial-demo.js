/* =========================================================
   IPSeru! — Demo visual animasi untuk tutorial tiap game
   Panggung mini dengan jari 👆 yang bergerak, sorotan, skor melayang,
   dan keterangan per langkah. Setiap game dipetakan ke salah satu jenis
   panggung (papan, piramida, kartu, peta, memori, voting, dilema, tambang,
   kuis). Langkah di daftar "Cara main" ikut menyala sesuai demo.
   ========================================================= */
(function () {
  const W = (window.APP_EXT = window.APP_EXT || []);
  W.push(function (A) {
    const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const strip = (h) => String(h || "").replace(/<[^>]*>/g, "");
    const cut = (s, n) => { s = strip(s); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
    const PL = [["🦊", "Kamu", "#7c3aed"], ["🐼", "Bot Rara", "#0ea5e9"], ["🐯", "Bot Bima", "#f59e0b"]];

    const KIND = {
      papan: "board", saudagar: "board", piramida: "pyramid", arena: "pyramid", duel: "pyramid",
      timeline: "cards", galisitus: "memory", wilayah: "map", alki: "map", front: "map",
      penyusup: "vote", juri: "vote", wewenang: "vote", pemilu: "vote", dilema: "dilema",
      tambang: "mine", tebak: "tebak", lcc: "quiz", kilat: "quiz", siapa: "siapa", hitung: "quiz", misi: "quiz",
    };
    const kindOf = (gid) => KIND[gid] || "quiz";

    /* contoh soal nyata dari bank */
    function sampleQ(gid) {
      try {
        const t = window.Tutorial && Tutorial.info(gid);
        if (t && t.gen) for (let i = 0; i < 5; i++) { const p = t.gen(1); if (p && p.k === "mc" && p.o && p.o.length >= 3) return { q: p.q, o: p.o.slice(0, 4), a: Math.min(p.a, 3) }; }
      } catch {}
      const cs = CONTENT.chapters.filter((c) => c.quiz && c.quiz.length);
      const c = cs[Math.floor(Math.random() * cs.length)], q = c.quiz[Math.floor(Math.random() * c.quiz.length)];
      return { q: q.q, o: q.o.slice(0, 4), a: Math.min(q.a, 3) };
    }

    /* ---------- elemen bantu ---------- */
    function finger(stage) { let f = stage.querySelector(".dm-f"); if (!f) { f = document.createElement("div"); f.className = "dm-f"; f.textContent = "👆"; stage.appendChild(f); } return f; }
    function point(stage, el, tap = true) {
      if (!el) return; const f = finger(stage), r = el.getBoundingClientRect(), s = stage.getBoundingClientRect();
      f.style.opacity = 1; f.style.transform = `translate(${r.left - s.left + r.width / 2 - 10}px, ${r.top - s.top + r.height / 2 - 4}px)`;
      if (tap) setTimeout(() => { f.classList.add("tap"); el.classList.add("dm-hit"); setTimeout(() => { f.classList.remove("tap"); el.classList.remove("dm-hit"); }, 380); }, 520);
    }
    function pop(stage, el, txt, cls = "") {
      if (!el) return; const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect(), p = document.createElement("div");
      p.className = "dm-pop " + cls; p.textContent = txt; p.style.left = r.left - s.left + r.width / 2 + "px"; p.style.top = r.top - s.top + "px";
      stage.appendChild(p); setTimeout(() => p.remove(), 1300);
    }
    const $ = (st, q) => st.querySelector(q), $$ = (st, q) => [...st.querySelectorAll(q)];
    const score = (n = 3) => `<div class="dm-sc">${PL.slice(0, n).map((p, i) => `<div data-p="${i}"><span>${p[0]}</span><b>${p[1]}</b><i>0</i></div>`).join("")}</div>`;
    function addPts(st, i, v) { const el = $(st, `.dm-sc [data-p="${i}"] i`); if (!el) return; el.textContent = +el.textContent + v; pop(st, el, (v > 0 ? "+" : "") + v, v < 0 ? "bad" : ""); }
    function quizCard(q, cls = "") { return `<div class="dm-q ${cls}"><p>${esc(cut(q.q, 120))}</p><ol>${q.o.map((o, i) => `<li data-i="${i}">${esc(cut(o, 58))}</li>`).join("")}</ol></div>`; }
    function answer(st, q, ok = true) {
      const li = $$(st, ".dm-q li"), pick = ok ? q.a : (q.a + 1) % q.o.length;
      point(st, li[pick]);
      setTimeout(() => { li[pick].classList.add(ok ? "ok" : "no"); if (!ok) li[q.a].classList.add("ok"); }, 650);
    }

    /* ---------- skenario per jenis panggung ---------- */
    const SC = {
      quiz(st, q, gid) {
        const lcc = gid === "lcc", kil = gid === "kilat";
        st.innerHTML = score(3) + `<div class="dm-timer"><i></i></div>` + quizCard(q) + (lcc ? `<button class="dm-bell">🔔</button>` : "");
        return [
          ["Soal muncul dan waktu mulai berjalan.", () => $(st, ".dm-timer").classList.add("run")],
          [lcc ? "Babak rebutan: tekan bel paling cepat!" : kil ? "Semua pemain menjawab serentak dari HP masing-masing." : "Pilih jawaban yang menurutmu benar.", () => lcc ? point(st, $(st, ".dm-bell")) : answer(st, q, true)],
          [lcc ? "Bel tercepat menjawab." : "Jawaban benar menyala hijau, poin masuk.", () => { if (lcc) answer(st, q, true); setTimeout(() => addPts(st, 0, lcc ? 100 : 10), lcc ? 800 : 0); }],
          ["Bot menjawab salah: tidak dapat poin (mode tertentu: nyawa berkurang).", () => { $$(st, ".dm-q li").forEach((l) => l.classList.remove("ok", "no")); pop(st, $(st, '.dm-sc [data-p="1"]'), "✗", "bad"); }],
          ["Jawab beruntun dan cepat untuk bonus combo 🔥.", () => { addPts(st, 0, 5); pop(st, $(st, ".dm-q"), "🔥 Combo ×2"); }],
          ["Selesai: skor disusun jadi piramida juara.", () => $(st, ".dm-sc").classList.add("win")],
        ];
      },
      siapa(st, q) {
        const clues = ["Petunjuk 1 (paling sulit)", "Petunjuk 2", "Petunjuk 3", "Petunjuk 4 (paling mudah)"];
        st.innerHTML = score(2) + `<div class="dm-clues">${clues.map((c, i) => `<div data-c="${i}"><b>${12 - i * 2 - (i > 1 ? 2 : 0)} poin</b> ${c}</div>`).join("")}</div><button class="dm-lock">🔒 Kunci tebakan</button>`;
        return [
          ["Petunjuk dibuka satu per satu, mulai dari yang tersulit.", () => $(st, '[data-c="0"]').classList.add("on")],
          ["Makin banyak petunjuk dibuka, makin kecil poinnya.", () => $(st, '[data-c="1"]').classList.add("on")],
          ["Yakin? Tekan Kunci kapan saja.", () => point(st, $(st, ".dm-lock"))],
          ["Tebakan benar di petunjuk ke-2: +10 poin. Salah = 0.", () => addPts(st, 0, 10)],
        ];
      },
      board(st, q, gid) {
        const cells = Array.from({ length: 12 }, (_, i) => i === 0 ? "🚩" : i === 11 ? "🏁" : ["❓", "🪜", "⚠️", "📜", "🏠", "❓"][i % 6]);
        st.innerHTML = score(2) + `<div class="dm-board">${cells.map((c, i) => `<div data-i="${i}">${c}</div>`).join("")}<span class="dm-tok" style="--c:#7c3aed">🦊</span></div><button class="dm-dice">🎲</button><div class="dm-mini"></div>`;
        const tok = $(st, ".dm-tok"), go = (i) => { const c = $(st, `.dm-board [data-i="${i}"]`); tok.style.left = c.offsetLeft + "px"; tok.style.top = c.offsetTop + "px"; };
        setTimeout(() => go(0), 30);
        return [
          ["Giliranmu: ketuk dadu.", () => point(st, $(st, ".dm-dice"))],
          ["Dadu keluar 4, bidak maju otomatis.", () => { $(st, ".dm-dice").textContent = "4️⃣"; [1, 2, 3, 4].forEach((k) => setTimeout(() => go(k), k * 230)); }],
          [gid === "saudagar" ? "Mendarat di properti: jawab soal untuk membeli." : "Mendarat di petak ❓/🪜: jawab soal.", () => { $(st, ".dm-mini").innerHTML = quizCard(q, "sm"); }],
          ["Benar! Poin masuk (atau naik tangga / beli aset).", () => { answer(st, q, true); setTimeout(() => addPts(st, 0, gid === "saudagar" ? 200 : 10), 700); }],
          ["Giliran pindah ke pemain berikutnya; yang pertama ke 🏁 mengakhiri permainan.", () => { $(st, ".dm-mini").innerHTML = ""; $(st, ".dm-dice").textContent = "🎲"; }],
        ];
      },
      pyramid(st, q, gid) {
        st.innerHTML = `<div class="dm-quest">${["🟢 Mudah 5", "🟡 Sedang 8", "🔴 Sulit 12"].map((x, i) => `<button data-l="${i}">${x}</button>`).join("")}</div><div class="dm-mini"></div><div class="dm-pyr">${PL.map((p, i) => `<div data-p="${i}" style="--c:${p[2]}"><span>${p[0]}</span><i></i></div>`).join("")}</div>`;
        const bar = (i, h) => ($(st, `.dm-pyr [data-p="${i}"] i`).style.height = h + "%");
        return [
          [gid === "arena" ? "Tantangan aksi muncul: kerjakan sebelum waktu habis." : gid === "duel" ? "Semua pemain mendapat mini game yang sama." : "Pilih tingkat quest: makin sulit, makin besar poinnya.", () => point(st, $(st, '[data-l="2"]'))],
          ["Kerjakan tantangannya.", () => { $(st, ".dm-mini").innerHTML = quizCard(q, "sm"); }],
          ["Benar: +12 poin!", () => { answer(st, q, true); setTimeout(() => bar(0, 80), 700); }],
          ["Pemain lain juga mengumpulkan poin.", () => { bar(1, 55); bar(2, 35); $(st, ".dm-mini").innerHTML = ""; }],
          ["Skor menyusun piramida: tertinggi di puncak.", () => $(st, ".dm-pyr").classList.add("win")],
        ];
      },
      cards(st) {
        st.innerHTML = `<div class="dm-line"><div class="c">1945<br><small>Proklamasi</small></div><div class="gap" data-g="0">＋</div><div class="c">1998<br><small>Reformasi</small></div><div class="gap" data-g="1">＋</div></div><div class="dm-hand"><div class="c pick">Dekrit Presiden<br><small>tahun ?</small></div><div class="c">Krisis moneter</div></div>`;
        const card = $(st, ".dm-hand .pick");
        return [
          ["Kamu memegang kartu peristiwa tanpa tahun.", () => point(st, card)],
          ["Pilih celah di garis waktu tempat kartu itu berada.", () => point(st, $(st, '[data-g="0"]'))],
          ["Benar (1959)! Kartu tetap di garis waktu.", () => { const g = $(st, '[data-g="0"]'); g.className = "c ok"; g.innerHTML = "1959<br><small>Dekrit Presiden</small>"; card.remove(); }],
          ["Salah tempat = kartu dibuang dan kamu ambil kartu baru. Habiskan kartu lebih dulu!", () => pop(st, $(st, ".dm-hand"), "🃏 kartu habis = menang")],
        ];
      },
      memory(st, q) {
        const pairs = [[cut(q.o[q.a], 22), cut(q.q, 26)], ["Inflasi", "Harga naik terus"], ["Norma", "Aturan berperilaku"]];
        const tiles = U.shuffle([...pairs.map((p, i) => [p[0], i]), ...pairs.map((p, i) => [p[1], i])]);
        st.innerHTML = score(2) + `<div class="dm-mem">${tiles.map((t, i) => `<div data-i="${i}" data-k="${t[1]}"><b>⛏️</b><span>${esc(t[0])}</span></div>`).join("")}</div>`;
        const t = $$(st, ".dm-mem div"), a = t.findIndex((x) => x.dataset.k === "1"), b = t.findIndex((x, i) => i !== a && x.dataset.k === "1");
        const c = t.findIndex((x) => x.dataset.k === "2");
        return [
          ["Gali (buka) satu petak.", () => { point(st, t[c]); setTimeout(() => t[c].classList.add("open"), 600); }],
          ["Buka petak kedua: tidak cocok, petak tertutup lagi. Ingat posisinya!", () => { const d = t.findIndex((x) => x.dataset.k === "0"); point(st, t[d]); setTimeout(() => t[d].classList.add("open"), 600); setTimeout(() => { t[d].classList.remove("open"); t[c].classList.remove("open"); }, 1500); }],
          ["Istilah dan maknanya cocok: poin!", () => { point(st, t[a]); t[a].classList.add("open"); setTimeout(() => { t[b].classList.add("open", "ok"); t[a].classList.add("ok"); addPts(st, 0, 10); }, 700); }],
          ["Gali beruntun memberi bonus combo.", () => pop(st, $(st, ".dm-mem"), "🔥 combo")],
        ];
      },
      map(st, q, gid) {
        const R = [["A", 12, 18, "#7c3aed"], ["B", 46, 12, "#0ea5e9"], ["C", 78, 20, "#0ea5e9"], ["D", 20, 60, "#7c3aed"], ["E", 52, 55, "#94a3b8"], ["F", 82, 62, "#f59e0b"]];
        st.innerHTML = `<div class="dm-map">${R.map((r) => `<div data-r="${r[0]}" style="left:${r[1]}%;top:${r[2]}%;--c:${r[3]}">${r[0] === "F" ? "🏰" : "🛡️"}<small>${gid === "alki" ? "Jalur " : ""}${r[0]}</small></div>`).join("")}<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path id="dm-arr" d="M28 66 L56 58" /></svg></div><div class="dm-mini"></div>`;
        return [
          [gid === "alki" ? "Kapal asing muncul: pilih jalur ALKI yang tepat." : gid === "front" ? "Babak 1: tiap wilayah bertahan sendiri." : "Awal giliran: pasukan baru direkrut.", () => point(st, $(st, '[data-r="D"]'))],
          [gid === "alki" ? "Lalu putuskan: sah atau pelanggaran?" : "Pilih wilayah sasaran yang bertetangga.", () => { point(st, $(st, '[data-r="E"]')); $(st, "svg").classList.add("on"); }],
          ["Jawab soal untuk memenangkan pertempuran.", () => { $(st, ".dm-mini").innerHTML = quizCard(q, "sm"); }],
          ["Benar! Wilayah E berubah jadi milikmu.", () => { answer(st, q, true); setTimeout(() => { const e = $(st, '[data-r="E"]'); e.style.setProperty("--c", "#7c3aed"); pop(st, e, "🚩 direbut"); }, 700); }],
          [gid === "front" ? "Babak 2: semua bersatu menjaga satu benteng." : "Kuasai satu region penuh untuk bonus, rebut 🏰 ibu kota lawan!", () => { $(st, ".dm-mini").innerHTML = ""; point(st, $(st, '[data-r="F"]'), false); }],
        ];
      },
      vote(st, q, gid) {
        const title = { penyusup: "Siapa penyusupnya?", juri: "Putusan kasus", wewenang: "Wewenang siapa?", pemilu: "Coblos partai" }[gid] || "Voting";
        st.innerHTML = `<div class="dm-vt"><b>${title}</b></div><div class="dm-avs">${PL.map((p, i) => `<div data-p="${i}" style="--c:${p[2]}"><span>${p[0]}</span><small>${p[1]}</small><em></em></div>`).join("")}<div data-p="3" style="--c:#10b981"><span>🐨</span><small>Bot Kiki</small><em></em></div></div><div class="dm-mini"></div>`;
        const av = $$(st, ".dm-avs > div");
        const S1 = gid === "penyusup"
          ? [["Lihat kata rahasiamu bergiliran (tutup layar dari teman).", () => { $(st, ".dm-mini").innerHTML = `<div class="dm-secret">🤫 Kata kamu: <b>Norma</b></div>`; point(st, $(st, ".dm-secret")); }],
             ["Satu pemain mendapat kata MIRIP (penyusup). Beri petunjuk tanpa menyebut kata.", () => { $(st, ".dm-mini").innerHTML = `<div class="dm-bub">"Aturan" · "Sanksi" · "Masyarakat" · "Hmm… adat?"</div>`; }]]
          : [["Kasus/soal dibacakan untuk semua pemain.", () => { $(st, ".dm-mini").innerHTML = quizCard(q, "sm"); }],
             ["Semua memilih secara rahasia dan serentak.", () => answer(st, q, true)]];
        return [
          ...S1,
          ["Semua mengunci pilihan.", () => av.forEach((a, i) => setTimeout(() => (a.querySelector("em").textContent = "🗳️"), i * 250))],
          [gid === "penyusup" ? "Hasil voting: Bot Kiki tertangkap sebagai penyusup!" : "Jawaban dibuka: yang benar +2, berani benar beda dari mayoritas +2 bonus.", () => { av[gid === "penyusup" ? 3 : 0].classList.add("win"); pop(st, av[gid === "penyusup" ? 3 : 0], gid === "penyusup" ? "🕵️ tertangkap" : "+2"); }],
        ];
      },
      dilema(st) {
        const M = [["💰", 60], ["😊", 55], ["🌳", 50], ["🛡️", 65]];
        st.innerHTML = `<div class="dm-meters">${M.map((m, i) => `<div data-m="${i}"><span>${m[0]}</span><i style="height:${m[1]}%"></i></div>`).join("")}</div><div class="dm-dcard">🏭 Pabrik baru ingin dibangun di dekat hutan lindung. Izinkan?</div><div class="dm-lr"><button data-d="l">⬅️ Tolak</button><button data-d="r">Izinkan ➡️</button></div>`;
        const set = (i, v) => { const el = $(st, `[data-m="${i}"] i`); el.style.height = v + "%"; pop(st, el.parentNode, v > parseFloat(el.dataset.v || 0) ? "▲" : "▼"); el.dataset.v = v; };
        return [
          ["Kartu masalah nyata muncul.", () => point(st, $(st, ".dm-dcard"), false)],
          ["Pilih kebijakan KIRI atau KANAN.", () => { point(st, $(st, '[data-d="r"]')); setTimeout(() => $(st, ".dm-dcard").classList.add("go"), 600); }],
          ["Setiap pilihan menggeser 4 indikator: ekonomi naik, lingkungan turun.", () => { set(0, 80); set(2, 22); set(1, 60); }],
          ["Jika satu indikator jatuh ke nol, kamu lengser. Jaga keseimbangan!", () => $(st, '[data-m="2"]').classList.add("warn")],
        ];
      },
      mine(st, q) {
        st.innerHTML = score(2) + `<div class="dm-mine">${Array.from({ length: 15 }, (_, i) => `<div data-i="${i}" style="--d:${Math.floor(i / 5)}">${i < 5 ? "🟫" : i < 10 ? "🪨" : "⬛"}</div>`).join("")}</div><div class="dm-mini"></div>`;
        const c = (i) => $(st, `.dm-mine [data-i="${i}"]`);
        return [
          ["Pilih petak untuk digali.", () => point(st, c(7))],
          ["Spesimen muncul: identifikasi lewat soal.", () => { c(7).textContent = "💎"; $(st, ".dm-mini").innerHTML = quizCard(q, "sm"); }],
          ["Benar: nilai temuan masuk. Makin dalam makin berharga.", () => { answer(st, q, true); setTimeout(() => addPts(st, 0, 30), 700); }],
          ["Waspada gas metana ☁️ dan air tanah 💧!", () => { c(12).textContent = "☁️"; $(st, ".dm-mini").innerHTML = ""; pop(st, c(12), "⚠️"); }],
        ];
      },
      tebak(st) {
        st.innerHTML = score(2) + `<div class="dm-tb"><small>Pemandu melihat:</small><b>DEMOKRASI</b></div><div class="dm-bub">"Pemerintahan dari, oleh, untuk… 🗳️"</div><div class="dm-lr"><button data-t="ok">✅ Benar</button><button data-t="skip">⏭️ Lewati</button></div><div class="dm-timer"><i></i></div>`;
        return [
          ["Satu pemain jadi pemandu dan melihat istilah.", () => { $(st, ".dm-timer").classList.add("run"); point(st, $(st, ".dm-tb"), false); }],
          ["Pemandu menjelaskan tanpa menyebut istilahnya.", () => point(st, $(st, ".dm-bub"), false)],
          ["Teman menebak benar: ketuk ✅.", () => { point(st, $(st, '[data-t="ok"]')); setTimeout(() => addPts(st, 0, 1), 600); }],
          ["Istilah berikutnya muncul sampai waktu habis.", () => { $(st, ".dm-tb b").textContent = "INFLASI"; }],
        ];
      },
    };

    /* ---------- pemutar ---------- */
    function play(host, gid, stepList) {
      const q = sampleQ(gid);
      host.innerHTML = `<div class="dm-stage"></div><div class="dm-cap"><b></b><span></span></div><div class="dm-ctl"><button class="btn sm ghost" data-d="prev">⏮</button><button class="btn sm ghost" data-d="pause">⏸ Jeda</button><button class="btn sm ghost" data-d="next">⏭</button><button class="btn sm ghost" data-d="re">🔄 Ulang</button></div>`;
      const st = host.querySelector(".dm-stage"), cap = host.querySelector(".dm-cap");
      let frames = [], i = -1, tm = null, paused = false;
      const reset = () => { clearTimeout(tm); frames = (SC[kindOf(gid)] || SC.quiz)(st, q, gid); i = -1; };
      const show = (k) => {
        if (!host.isConnected) return;
        if (k < i) { reset(); for (let j = 0; j <= k; j++) { try { frames[j][1](); } catch {} } }
        else for (let j = i + 1; j <= k; j++) { try { frames[j][1](); } catch {} }
        i = k; cap.querySelector("b").textContent = `${i + 1}/${frames.length}`; cap.querySelector("span").textContent = frames[i][0];
        if (stepList) { const li = stepList.querySelectorAll("li"), n = Math.min(li.length - 1, Math.floor((i / Math.max(1, frames.length - 1)) * (li.length - 1) + 0.0001)); li.forEach((x, j) => x.classList.toggle("dm-on", j === n)); }
        clearTimeout(tm); if (!paused && i < frames.length - 1) tm = setTimeout(() => show(i + 1), 2600);
        if (!paused && i === frames.length - 1) tm = setTimeout(() => { if (host.isConnected && !paused) { reset(); show(0); } }, 4200);
      };
      reset(); setTimeout(() => show(0), 250);
      host.querySelector('[data-d="pause"]').onclick = (e) => { paused = !paused; e.target.textContent = paused ? "▶️ Putar" : "⏸ Jeda"; if (!paused) show(Math.min(i + 1, frames.length - 1)); else clearTimeout(tm); };
      host.querySelector('[data-d="next"]').onclick = () => show(Math.min(i + 1, frames.length - 1));
      host.querySelector('[data-d="prev"]').onclick = () => show(Math.max(0, i - 1));
      host.querySelector('[data-d="re"]').onclick = () => { reset(); show(0); };
    }

    /* ---------- pasang ke tutorial: demo tampil di atas daftar langkah ---------- */
    const mount = (root) => {
      root.querySelectorAll('.tt-pane[data-p="cara"]:not([data-dm])').forEach((pane) => {
        const box = pane.closest(".tt-box, .tt-page"); if (!box) return;
        const gid = (box.querySelector("[data-gid]") || {}).dataset?.gid;
        if (!gid) return;
        pane.dataset.dm = 1;
        const host = document.createElement("div"); host.className = "dm-wrap"; pane.prepend(host);
        play(host, gid, pane.querySelector(".tt-steps"));
      });
    };
    window.TutorialDemo = { play, kindOf };
    new MutationObserver(() => mount(document.body)).observe(document.body, { childList: true, subtree: true });
  });
})();
