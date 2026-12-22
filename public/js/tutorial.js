/* =========================================================
   IPSeru! — 🎓 Tutorial & simulasi sebelum bermain
   - Setiap game (169) punya kartu tutorial: tujuan, langkah-langkah,
     kontrol, cara mendapat poin, dan SIMULASI: contoh tantangan sungguhan
     dari generator game itu, dimainkan otomatis langkah demi langkah
     sampai jawaban benar dan efeknya terlihat.
   - Muncul otomatis sebelum game pertama kali dimainkan (bisa dimatikan),
     dan tersedia kapan saja: tombol "❓ Cara main" di layar permainan dan
     pusat tutorial #/tutorial.
   ========================================================= */
(function () {
  const W = (window.APP_EXT = window.APP_EXT || []);
  W.push(function (A) {
    const { store, route, nav, el: app } = A;
    const esc = (s) => U.esc(s);
    const SEEN = "ipseru-tut-seen", OFF = "ipseru-tut-off";

    /* ---------- Panduan khusus game pesta & strategi ---------- */
    const P = {
      piramida: { goal: "Naik ke puncak piramida lapisan sosial.", steps: ["Host memilih medan: 🏯 tertutup (kasta), 🏙️ terbuka (meritokrasi), atau campuran.", "Setiap ronde semua pemain memilih quest 🟢 Mudah (5), 🟡 Sedang (8), atau 🔴 Sulit (12), lalu menjawab.", "Skor ronde menyusun piramida. Di medan tertutup, kasta menentukan posisimu apa pun skornya.", "Akhir medan: baca refleksi & diskusikan rasanya terkunci di satu lapisan."], ctrl: "Ketuk tingkat quest → pilih jawaban → lihat posisi di piramida.", win: "Posisi tertinggi di piramida akhir." },
      papan: { goal: "Sampai ke petak finis dengan poin terbanyak.", steps: ["Giliranmu: ketuk 🎲 untuk melempar dadu, bidak maju otomatis.", "Petak ❓ soal: jawab benar untuk poin. Petak 🪜 tangga: jawab benar untuk naik.", "Petak ⚠️ jebakan: jawab benar agar selamat. Petak 📜 peristiwa: baca kartu kontekstual.", "Permainan berakhir saat ada yang mencapai finis."], ctrl: "🎲 Lempar → jawab soal yang muncul → giliran pemain berikutnya.", win: "Poin terbanyak saat permainan berakhir." },
      penyusup: { goal: "Tangkap penyusup (atau, jika kamu penyusup, jangan ketahuan).", steps: ["Setiap pemain melihat kata rahasianya secara bergiliran (tutup layar dari teman).", "Satu pemain (penyusup) mendapat konsep yang MIRIP, bukan sama.", "Bergiliran beri satu petunjuk tanpa menyebut katanya.", "Voting siapa penyusupnya. Penyusup yang lolos menang; tertangkap = pemain lain menang."], ctrl: "Ketuk 'Lihat kata' → beri petunjuk lisan → voting.", win: "Pemain biasa menang bila penyusup tertangkap." },
      arena: { goal: "Kumpulkan poin dari tantangan aksi, bukan hanya soal.", steps: ["Tiap ronde muncul tantangan: melipat perahu kertas, sebut kata berawalan huruf, pantun, pantomim, dsb.", "Kerjakan dalam batas waktu; host/juri memasukkan hasil.", "Peringkat ronde masuk ke piramida skor."], ctrl: "Baca tantangan → mulai timer → masukkan hasil.", win: "Total poin tertinggi setelah semua ronde." },
      tebak: { goal: "Tebak istilah sebanyak mungkin dalam waktu terbatas.", steps: ["Satu pemain menjadi pemandu dan melihat istilah.", "Pemandu menjelaskan, memeragakan, atau memberi satu kata petunjuk (tanpa menyebut istilah).", "Penebak menebak; ketuk ✅ bila benar atau ⏭️ untuk lewati.", "Di akhir giliran arti setiap istilah ditampilkan."], ctrl: "✅ Benar · ⏭️ Lewati.", win: "Tim/pemain dengan tebakan benar terbanyak." },
      timeline: { goal: "Habiskan kartu peristiwamu lebih dulu.", steps: ["Setiap pemain memegang kartu peristiwa tanpa tahun.", "Pilih satu kartu, lalu pilih celah di garis waktu tempat kartu itu seharusnya berada.", "Benar: kartu tetap di garis waktu. Salah: kartu dibuang dan kamu mengambil kartu baru."], ctrl: "Ketuk kartu → ketuk celah di garis waktu.", win: "Pemain pertama yang kartunya habis." },
      galisitus: { goal: "Temukan pasangan istilah–makna terbanyak.", steps: ["Gali (buka) dua petak tanah.", "Jika istilah dan maknanya cocok: poin + gali lagi.", "Tidak cocok: petak ditutup lagi, ingat posisinya!", "Gali beruntun memberi bonus combo."], ctrl: "Ketuk dua petak.", win: "Pasangan terbanyak." },
      juri: { goal: "Beri putusan yang benar, meski berbeda dari mayoritas.", steps: ["Kasus dibacakan.", "Semua pemain memilih putusan secara rahasia dan serentak.", "Benar +2. Berani berbeda dari mayoritas yang keliru = bonus +2."], ctrl: "Pilih putusan → kunci.", win: "Poin tertinggi setelah semua kasus." },
      alki: { goal: "Jadi kapten patroli laut yang tegas dan tepat.", steps: ["Kapal asing muncul: pilih jalur ALKI yang tepat di peta.", "Lalu putuskan apakah aktivitas kapal sah atau pelanggaran.", "Peta menyala saat jawaban dibuka."], ctrl: "Ketuk jalur di peta → pilih sah/pelanggaran.", win: "Poin terbanyak." },
      hitung: { goal: "Hitung tercepat dan tepat.", steps: ["Soal hitungan dibuat dengan angka acak (kepadatan, sex ratio, PDB, dll.).", "Ketik hasil secepatnya.", "Benar tercepat mendapat poin terbesar; langkah penyelesaian ditampilkan."], ctrl: "Ketik angka → Kirim.", win: "Poin terbanyak." },
      dilema: { goal: "Bertahan memimpin selama mungkin.", steps: ["Tiap ronde muncul kartu masalah nyata.", "Pilih kebijakan KIRI atau KANAN.", "Setiap pilihan menggeser 4 indikator. Jika satu indikator jatuh ke nol, kamu lengser."], ctrl: "Ketuk ⬅️ atau ➡️.", win: "Bertahan paling lama / indikator paling seimbang." },
      front: { goal: "Rasakan bedanya bertahan sendiri vs bersatu.", steps: ["Babak 1: setiap wilayah bertahan sendiri-sendiri; musuh mengadu domba yang terlemah.", "Kumpulkan kekuatan lewat soal dan quest aksi.", "Babak 2: semua bersatu menjaga satu benteng.", "Bandingkan hasil kedua babak."], ctrl: "Jawab soal → pilih aksi.", win: "Kooperatif: semua menang bila benteng bertahan." },
      misi: { goal: "Keluar dari escape room sebelum waktu habis.", steps: ["Pecahkan rangkaian teka-teki: pilihan ganda, isian, dan susun urutan.", "Salah = waktu −30 detik. Minta petunjuk = −60 detik.", "Semua pemain bekerja sama."], ctrl: "Jawab teka-teki satu per satu.", win: "Kooperatif: keluar sebelum waktu habis." },
      wewenang: { goal: "Klaim kasus yang benar-benar wewenang lembagamu.", steps: ["Setiap pemain memegang kartu lembaga (Presiden, DPR, MK, BPK…).", "Kasus muncul: jika itu wewenangmu, klaim!", "Klaim yang salah = melampaui wewenang (minus). Diam saat seharusnya bertindak = lalai (minus)."], ctrl: "Ketuk 'Klaim' atau biarkan.", win: "Poin tertinggi." },
      pemilu: { goal: "Raih kursi terbanyak lewat platform partaimu.", steps: ["Dirikan partai: pilih sikap di 5 isu.", "Kampanye 30 detik bergiliran.", "Coblos rahasia; 1.000 pemilih virtual memilih berdasarkan platform.", "Kursi dibagi dengan ambang batas + Sainte-Laguë, dibandingkan dengan Kuota Hare."], ctrl: "Pilih platform → kampanye → coblos.", win: "Kursi terbanyak." },
      duel: { goal: "Menang adu mini game otak.", steps: ["Semua pemain mendapat soal identik: pencocokan, analogi, deret, cari kata, Stroop, dll.", "Kerjakan secepat dan seteliti mungkin.", "Peringkat setiap ronde masuk piramida."], ctrl: "Ikuti instruksi tiap mini game.", win: "Total poin tertinggi." },
      tambang: { goal: "Gali paling dalam dan temukan mineral langka.", steps: ["Pilih petak untuk digali.", "Setiap galian memunculkan spesimen: identifikasi lewat soal.", "Makin dalam makin berharga, tetapi waspadai gas metana dan air tanah."], ctrl: "Ketuk petak → jawab soal.", win: "Nilai temuan terbesar." },
      saudagar: { goal: "Jadi saudagar dengan kekayaan bersih terbesar.", steps: ["Lempar dadu dan bergerak di papan properti.", "Beli aset dengan menjawab soal; kembangkan usaha.", "Tagih sewa; hadapi kartu kesempatan, pajak, dan audit."], ctrl: "🎲 Lempar → Beli/Lewati → jawab soal.", win: "Kekayaan bersih terbesar." },
      wilayah: { goal: "Kuasai peta dan rebut ibu kota lawan.", steps: ["Rekrut pasukan di awal giliran.", "Serang wilayah tetangga: jawab soal untuk memenangkan pertempuran.", "Kuasai region penuh untuk bonus pasukan.", "Pertahankan ibu kotamu!"], ctrl: "Pilih wilayah asal → wilayah sasaran → jawab.", win: "Poin wilayah/ibu kota terbanyak." },
      kilat: { goal: "Jawab cepat dan benar dari perangkat masing-masing.", steps: ["Host menampilkan soal; semua menjawab serentak.", "Makin cepat makin besar poinnya; jawaban beruntun memberi bonus.", "Sekali per game boleh memakai 2× poin.", "Grafik jawaban tampil setiap soal."], ctrl: "Ketuk jawaban; ⚡ 2× sekali per game.", win: "Poin tertinggi." },
      siapa: { goal: "Tebak tokoh/konsep dari petunjuk sesedikit mungkin.", steps: ["Petunjuk dibuka satu per satu, dimulai dari yang tersulit.", "Kunci tebakan kapan saja: di petunjuk pertama 12 poin, terakhir 4 poin.", "Salah = 0."], ctrl: "Pilih jawaban → 🔒 Kunci.", win: "Poin tertinggi." },
      lcc: { goal: "Juara Lomba Cerdas Cermat.", steps: ["Babak Wajib: tiap regu menjawab soalnya sendiri (+100).", "Jawaban salah dilempar ke regu lain (+50 / −25).", "Babak Rebutan: tekan 🔔 bel tercepat (+100, salah −50)."], ctrl: "Jawab · 🔔 Bel di babak rebutan.", win: "Nilai regu tertinggi." }
    };
    const KIND = { num: ["isian angka", "Ketik angka di kotak lalu tekan Kirim. Pecahan boleh 3/4 atau 0,75."], mc: ["pilihan ganda", "Ketuk satu jawaban."], plot: ["klik grafik", "Ketuk titik yang tepat pada grafik."], multi: ["pilih semua yang benar", "Ketuk semua pilihan yang benar, lalu Kirim."], order: ["susun urutan", "Ketuk kartu berurutan (atau seret) dari yang pertama sampai terakhir."], mat: ["isi matriks", "Isi setiap sel matriks."], bins: ["kelompokkan", "Ketuk item lalu ketuk kelompok tujuannya."], pairs: ["jodohkan", "Ketuk item kiri lalu pasangannya di kanan."], cloze: ["lengkapi kalimat", "Pilih kata yang tepat untuk setiap rumpang."], scale: ["geser penggaris", "Geser penanda ke nilai/tahun yang tepat."], map: ["tunjuk peta", "Ketuk lokasi yang tepat di peta."], stack: ["pilih lapisan", "Ketuk lapisan yang tepat."], tf: ["benar/salah", "Tentukan setiap pernyataan benar atau salah."] };
    const TW = [["🏁 Balapan", "poin terbanyak; jawab cepat & beruntun untuk bonus"], ["🎰 Taruhan", "pasang ×1/×2/×3 sebelum soal muncul"], ["❤️ Tiga Nyawa", "salah = −1 nyawa; bertahan sampai akhir +15"], ["⚡ Rebutan", "soal yang gagal dijawab boleh direbut pemain berikutnya"]];

    function info(gid) {
      const g = Games.get(gid); if (!g) return null;
      const D = window.DUNIA && DUNIA.of(gid);
      const reg = GK.BAB && GK.BAB.reg.find((r) => r[1] === gid);
      const mgen = GK.MTK && GK.MTK.GEN[gid];
      if (P[gid]) {
        const qgen = () => { const cs = CONTENT.chapters.filter((c) => { try { return !g.avail || g.avail(c); } catch { return true; } }); const c = cs[Math.floor(Math.random() * cs.length)] || CONTENT.chapters[0]; const q = c.quiz[Math.floor(Math.random() * c.quiz.length)]; return { k: "mc", q: q.q, o: q.o, a: q.a, ex: q.e, ch: c.title }; };
        return { g, kind: "party", ...P[gid], gen: ["penyusup", "tebak", "dilema", "pemilu", "arena"].includes(gid) ? null : qgen, party: 1 };
      }
      const steps = [
        "Atur permainan: pilih bab, jumlah soal per pemain, tingkat kesulitan, dan mode (" + TW.map((t) => t[0]).join(", ") + ").",
        "Pemain bergiliran. Saat giliranmu, tantangan muncul dengan tingkat 🟢 Mudah (10 poin), 🟡 Sedang (15), atau 🔴 Sulit (20).",
        "Kerjakan sebelum waktu habis. Bentuk tantangannya bermacam-macam (lihat simulasi), dan jawaban sebagian benar tetap mendapat poin sebagian.",
        D ? `${D.W.icon} Dunia <b>${esc(D.t.name)}</b>: ${esc(D.how)}` : "Jawaban beruntun dan cepat memberi bonus; butuh bantuan? Pakai 💡 Petunjuk atau ⏳ +30 detik (terbatas).",
        "Setelah semua giliran selesai, skor akhir disusun menjadi piramida juara.",
      ];
      return { g, kind: reg ? "bab" : mgen ? "mtk" : "lain", goal: g.desc, steps, ctrl: "Baca tantangan → jawab sesuai bentuknya → lihat pembahasan → giliran berikutnya.", win: "Poin tertinggi setelah semua giliran.", gen: reg ? (lv) => reg[2](lv, U.ch(reg[0])) : mgen ? (lv) => mgen(lv) : null, D };
    }
    function samplePz(t) {
      if (!t.gen) return null;
      for (let i = 0; i < 6; i++) { try { const pz = t.gen(1 + (i % 2)); if (pz && pz.q) return pz; } catch {} }
      return null;
    }
    const strip = (h) => String(h || "").replace(/<(?!\/?(b|i|br|sup|sub|small|code)\b)[^>]*>/gi, "");
    function pzView(pz) {
      const k = KIND[pz.k] || ["tantangan", ""];
      let body = "";
      if (pz.k === "mc" && pz.o) body = `<ol class="tt-opts">${pz.o.map((o, i) => `<li data-ok="${i === pz.a ? 1 : 0}">${strip(o)}</li>`).join("")}</ol>`;
      else if (pz.k === "pairs" && pz.L) body = `<div class="tt-pairs">${pz.L.map((l) => `<span>${strip(l)}</span>`).join("")}</div><div class="tt-pairs r">${(pz.R || []).map((r) => `<span>${strip(r)}</span>`).join("")}</div>`;
      else if (pz.k === "order" && (pz.it || pz.L)) body = `<div class="tt-chips">${U.shuffle((pz.it || pz.L).map((x) => (Array.isArray(x) ? x[0] : x))).map((x) => `<span>${strip(x)}</span>`).join("")}</div>`;
      else if (pz.k === "cloze" && pz.bl) body = `<p>${(pz.t || []).map((s, i) => strip(s) + (pz.bl[i] ? `<span class="tt-blank">____</span>` : "")).join("")}</p>`;
      else if (pz.k === "bins" && pz.it) body = `<div class="tt-chips">${pz.it.map((x) => `<span>${strip(Array.isArray(x) ? x[0] : x)}</span>`).join("")}</div>`;
      else if (pz.k === "multi" && pz.o) body = `<ol class="tt-opts">${pz.o.map((o) => `<li>${strip(o)}</li>`).join("")}</ol>`;
      let ans = ""; try { ans = GK.MTK.ansText(pz); } catch {}
      return { k, body, ans: strip(ans), ex: strip(pz.ex || "") };
    }

    /* ---------- Tampilan tutorial ---------- */
    function html(gid, embedded) {
      const t = info(gid); if (!t) return "<p>Game tidak ditemukan.</p>";
      const g = t.g;
      return `<i hidden data-gid="${esc(gid)}"></i><div class="tt-head"><div class="tt-ic">${g.icon}</div><div><small>Tutorial · ${g.min}–${g.max} pemain</small><h2>${esc(g.name)}</h2><p>${strip(t.goal)}</p></div></div>
        <div class="tt-tabs"><button class="on" data-tt="cara">📋 Cara main</button>${t.gen || t.party ? `<button data-tt="sim">▶️ Simulasi</button>` : ""}<button data-tt="kontrol">🎮 Kontrol & poin</button></div>
        <div class="tt-pane" data-p="cara"><ol class="tt-steps">${t.steps.map((s, i) => `<li style="--d:${i * 90}ms"><span>${i + 1}</span><div>${s}</div></li>`).join("")}</ol></div>
        ${t.gen || t.party ? `<div class="tt-pane" data-p="sim" hidden><div class="tt-sim" id="tt-sim"></div></div>` : ""}
        <div class="tt-pane" data-p="kontrol" hidden><p><b>🎮 Kontrol:</b> ${esc(t.ctrl)}</p><p><b>🏆 Pemenang:</b> ${esc(t.win)}</p>
          ${t.kind !== "party" ? `<p><b>🧩 Bentuk tantangan yang mungkin muncul:</b></p><ul class="tt-kinds">${Object.values(KIND).slice(0, 12).map((k) => `<li><b>${k[0]}</b>: ${k[1]}</li>`).join("")}</ul><p><b>Mode permainan:</b> ${TW.map((x) => `${x[0]} (${x[1]})`).join(" · ")}</p>` : ""}
          <p class="muted small">🤖 Bisa dimainkan melawan bot, bersama di 1 perangkat, atau online (tiap pemain di HP masing-masing).</p></div>`;
    }
    function runSim(box, gid) {
      const t = info(gid), pz = samplePz(t); if (!pz && !t.party) { box.innerHTML = "<p>Simulasi tidak tersedia.</p>"; return; }
      const v = pz ? pzView(pz) : null;
      const steps = !pz ? t.steps.map((x, j) => `<div class="tt-sc">🎬 Langkah ${j + 1}: ${esc(x)}</div>`).concat(`<div class="tt-res">🏆 ${esc(t.win)}</div>`) : [
        ...(t.party ? t.steps.map((x, j) => `<div class="tt-sc">🎬 Langkah ${j + 1}: ${esc(x)}</div>`) : []),
        `<div class="tt-sc"><span class="tt-who">🤖 Bot Demo</span> mendapat giliran · <b>🟢 Mudah</b> · ${esc(v.k[0])}</div>`,
        `<div class="tt-q">${strip(pz.q)}</div>${v.body}`,
        `<div class="tt-tip">👆 <b>Yang harus kamu lakukan:</b> ${esc(v.k[1])}</div>`,
        `<div class="tt-ans">✅ <b>Jawaban benar:</b><br>${v.ans || "(lihat pembahasan)"}</div>`,
        v.ex ? `<div class="tt-ex">📖 <b>Pembahasan:</b> ${v.ex}</div>` : "",
        `<div class="tt-res">⭐ +10 poin${t.D ? ` · ${t.D.W.icon} lalu pilih aksi di dunia <b>${esc(t.D.t.name)}</b>` : ""}. Giliran pindah ke pemain berikutnya.</div>`
      ].filter(Boolean);
      box.innerHTML = `<div class="tt-prog"><i></i></div><div class="tt-log"></div><div class="tt-ctl"><button class="btn sm ghost" data-s="re">🔄 Contoh lain</button><button class="btn sm ghost" data-s="all">⏩ Tampilkan semua</button></div>`;
      const log = box.querySelector(".tt-log"), bar = box.querySelector(".tt-prog i");
      let i = 0, tm;
      const step = () => {
        if (!box.isConnected || i >= steps.length) return;
        const d = document.createElement("div"); d.className = "tt-st"; d.innerHTML = steps[i]; log.appendChild(d);
        if (/tt-ans/.test(steps[i])) log.querySelectorAll('.tt-opts li[data-ok="1"]').forEach((li) => li.classList.add("ok"));
        i++; bar.style.width = (i / steps.length) * 100 + "%";
        tm = setTimeout(step, /tt-q/.test(steps[i - 1]) ? 2600 : 1700);
      };
      step();
      box.querySelector('[data-s="re"]').onclick = () => { clearTimeout(tm); runSim(box, gid); };
      box.querySelector('[data-s="all"]').onclick = () => { clearTimeout(tm); while (i < steps.length) step(); clearTimeout(tm); };
    }
    function wire(root, gid) {
      root.querySelectorAll("[data-tt]").forEach((b) => (b.onclick = () => {
        root.querySelectorAll("[data-tt]").forEach((x) => x.classList.toggle("on", x === b));
        root.querySelectorAll(".tt-pane").forEach((p) => (p.hidden = p.dataset.p !== b.dataset.tt));
        if (b.dataset.tt === "sim") runSim(root.querySelector("#tt-sim"), gid);
      }));
    }
    function modal(gid, opt = {}) {
      return new Promise((res) => {
        const ov = document.createElement("div"); ov.className = "tt-ov";
        ov.innerHTML = `<div class="tt-box" role="dialog" aria-modal="true">${html(gid)}
          <div class="tt-foot">${opt.start ? `<label class="tt-no"><input type="checkbox" id="tt-off"> Jangan tampilkan tutorial otomatis lagi</label>` : ""}
          <div class="tt-btns">${opt.start ? `<button class="btn ghost" data-x="0">Batal</button><button class="btn" data-x="1">🎮 Mengerti, mulai main!</button>` : `<button class="btn" data-x="0">Tutup</button>`}</div></div></div>`;
        document.body.appendChild(ov);
        wire(ov, gid);
        const sim = ov.querySelector('[data-tt="sim"]'); if (sim && opt.start) sim.click();
        const close = (v) => { const off = ov.querySelector("#tt-off"); if (off && off.checked) store.set(OFF, 1); ov.remove(); res(v); };
        ov.querySelectorAll("[data-x]").forEach((b) => (b.onclick = () => close(b.dataset.x === "1")));
        ov.onclick = (e) => { if (e.target === ov) close(!opt.start); };
      });
    }
    window.Tutorial = { show: (gid) => modal(gid), info, html };

    /* ---------- Tampil otomatis sebelum game pertama kali dimainkan ---------- */
    const S = window.Session;
    if (S && !S._tut) {
      const orig = S.start.bind(S); S._tut = 1;
      S.start = async function (mode, gid, ...rest) {
        const seen = store.get(SEEN) || {};
        if (!store.get(OFF) && !seen[gid] && !S.state && !(mode === "online" && !window.Net?.isHost) && !/[?&]notut/.test(location.search)) {
          const go = await modal(gid, { start: true });
          seen[gid] = 1; store.set(SEEN, seen);
          if (!go) return;
        }
        return orig(mode, gid, ...rest);
      };
    }
    /* Tombol "❓ Cara main" di layar permainan (semua mode, termasuk tamu online) */
    new MutationObserver(() => {
      const top = document.querySelector(".play-top"); if (!top || top.querySelector(".tt-help") || !S || !S.state) return;
      const b = document.createElement("button"); b.className = "btn sm ghost tt-help"; b.textContent = "❓ Cara main";
      b.onclick = () => modal(S.state.gid);
      const ex = top.querySelector("#exit"); ex ? ex.before(b) : top.appendChild(b);
    }).observe(app, { childList: true });

    /* ---------- Pusat tutorial ---------- */
    const VID = location.protocol === "file:" ? "https://helaang23.github.io/ipserubanget/video/" : "video/";
    route(/^\/tutorial(?:\/([\w-]+))?$/, (gid) => {
      if (gid && Games.get(gid)) {
        app.innerHTML = `<div class="crumb"><a href="#/">Beranda</a> › <a href="#/tutorial">Tutorial</a> › ${esc(Games.get(gid).name)}</div><section class="card tt-page">${html(gid)}
          <div class="tt-btns"><a class="btn ghost" href="#/tutorial">← Semua tutorial</a>${(() => { const c = CONTENT.chapters.find((x) => x.khas === gid); return c ? `<a class="btn" href="#/bab/${c.id}">🎮 Main di bab ${esc(c.title)}</a>` : (() => { const g = Games.get(gid), c2 = CONTENT.chapters.find((x) => { try { return !g.avail || g.avail(x); } catch { return false; } }) || CONTENT.chapters[0]; return `<a class="btn" href="#/setup/${gid}/${c2.id}">🎮 Main sekarang</a>`; })(); })()}</div></section>`;
        wire(app, gid); return;
      }
      const party = Games.list.filter((g) => P[g.id]);
      const bySub = {};
      CONTENT.chapters.forEach((c) => { const g = c.khas && Games.get(c.khas); if (g && !P[g.id]) (bySub[c.subject] = bySub[c.subject] || []).push([c, g]); });
      const card = (g, sub) => `<a class="tt-item" href="#/tutorial/${g.id}" data-n="${esc((g.name + " " + (sub || "")).toLowerCase())}"><span>${g.icon}</span><b>${esc(g.name)}</b><small>${esc(sub || g.min + "–" + g.max + " pemain")}</small></a>`;
      app.innerHTML = `<section class="tka-hero"><small>Pusat tutorial</small><h1>🎓 Cara Main Semua Game</h1><p>${Games.list.length} game, masing-masing dengan langkah bermain, kontrol, cara mendapat poin, dan simulasi otomatis. Tutorial juga muncul sebelum kamu memainkan sebuah game untuk pertama kalinya, dan bisa dibuka lagi lewat tombol <b>❓ Cara main</b> saat bermain.</p>
        <div class="tt-sw"><input id="tt-q" placeholder="🔎 Cari game atau bab…"><label><input type="checkbox" id="tt-auto" ${store.get(OFF) ? "" : "checked"}> Tampilkan tutorial otomatis sebelum game baru</label></div></section>
        <section class="tt-vid"><h2>🎬 Video Tutorial: Kenalan sama IPSeru bareng Kak Seru</h2><p class="muted">Animasi ±3 menit: pilih bab, demo cara main, Spin Wheel, Maraton, LCC &amp; online, kostum karakter, Kak Seru AI, unggah materi, Simulasi TKA, Jurnal (kalender, jadwal, nilai), sampai Akun.</p>
          <video controls preload="none" playsinline poster="${VID}tutorial-ipseru.jpg"><source src="${VID}tutorial-ipseru.mp4" type="video/mp4">${location.protocol === "file:" ? `<source src="https://helaang23.github.io/ipserubanget/public/video/tutorial-ipseru.mp4" type="video/mp4">` : ""}Browser kamu belum bisa memutar video ini.</video>
          ${location.protocol === "file:" ? `<p class="muted small">Video diputar dari internet (± 11 MB).</p>` : ""}</section>
        <h2 class="sec-t">🎉 Game pesta & strategi</h2><div class="tt-grid">${party.map((g) => card(g)).join("")}</div>
        ${CONTENT.subjects.map((s) => bySub[s.id] ? `<h2 class="sec-t">${s.icon || ""} Game khas ${esc(s.name)}</h2><div class="tt-grid">${bySub[s.id].map(([c, g]) => card(g, c.title)).join("")}</div>` : "").join("")}`;
      app.querySelector("#tt-auto").onchange = (e) => { if (e.target.checked) { store.del(OFF); store.del(SEEN); } else store.set(OFF, 1); A.toast(e.target.checked ? "Tutorial otomatis aktif lagi untuk semua game" : "Tutorial otomatis dimatikan"); };
      app.querySelector("#tt-q").oninput = (e) => { const q = e.target.value.toLowerCase().trim(); app.querySelectorAll(".tt-item").forEach((a) => (a.hidden = q && !a.dataset.n.includes(q))); app.querySelectorAll(".tt-grid").forEach((g) => { g.hidden = ![...g.children].some((a) => !a.hidden); g.previousElementSibling.hidden = g.hidden; }); };
    });
  });
})();
