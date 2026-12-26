/* Offline solo matches use the same local chapter question bank as the rest of the app. */
(function () {
  const app = () => document.querySelector("#app");
  const difficultyNames = { adaptive: "Adaptif", easy: "Santai", medium: "Seimbang", hard: "Tantangan" };
  const botRates = { easy: 0.38, medium: 0.62, hard: 0.82 };
  let match = null;
  const esc = (value) => U.esc(value);

  function pool() {
    return CONTENT.chapters.flatMap((chapter) => {
      const subject = CONTENT.subjects.find((item) => item.id === chapter.subject);
      return chapter.quiz
        .filter((question) => Array.isArray(question.o) && question.o.length > 1 && Number.isInteger(question.a) && question.a >= 0 && question.a < question.o.length)
        .map((question) => ({ ...question, chapter: chapter.title, subject: subject ? subject.name : "Umum" }));
    });
  }

  function setup(mode) {
    const isLcc = mode === "lcc";
    app().innerHTML = `<div class="crumb"><a href="#/">Beranda</a> › ${isLcc ? "Lomba Cerdas Cermat" : "Tanding Bot"}</div>
      <section class="card solo-setup">
        <div class="big-emoji">${isLcc ? "🏆" : "🤖"}</div>
        <h1>${isLcc ? "Lomba Cerdas Cermat" : "Tanding Bot"}</h1>
        <p>${isLcc
          ? "Bersaing melawan dua tim bot di babak wajib, lemparan, dan rebutan. Bisa dimainkan sepenuhnya offline."
          : "Tanding tujuh soal dari seluruh bab. Kesulitan Adaptif menyesuaikan peluang benar bot berdasarkan jawabanmu."}</p>
        <label class="fld"><span>Kesulitan bot</span><select id="solo-difficulty">
          <option value="adaptive">Adaptif — mengikuti performamu</option>
          <option value="easy">Santai</option><option value="medium">Seimbang</option><option value="hard">Tantangan</option>
        </select></label>
        <div class="hero-cta"><button class="btn big" id="solo-start">${isLcc ? "Mulai LCC" : "Mulai tanding"}</button><a class="btn big ghost" href="#/">Kembali ke bab</a></div>
        <p class="muted small">Soal, skor, dan bot berjalan di perangkat ini; koneksi internet tidak diperlukan.</p>
      </section>`;
    document.querySelector("#solo-start").addEventListener("click", () => begin(mode, document.querySelector("#solo-difficulty").value));
  }

  function begin(mode, difficulty) {
    const questions = U.shuffle(pool());
    const total = mode === "lcc" ? 9 : 7;
    if (questions.length < total) {
      app().innerHTML = `<div class="card"><h2>Soal belum cukup</h2><p>Tambahkan lebih banyak soal pilihan ganda sebelum memulai pertandingan.</p><a class="btn" href="#/">Kembali</a></div>`;
      return;
    }
    match = {
      mode, difficulty, chance: 0.54, questions: questions.slice(0, total),
      index: 0, scores: [0, 0, 0], correct: 0, locked: false
    };
    renderQuestion();
  }

  function chance() {
    return match.difficulty === "adaptive" ? match.chance : botRates[match.difficulty];
  }

  function stage() {
    return Math.floor(match.index / 3);
  }

  function names() {
    return match.mode === "lcc" ? ["Tim kamu", "Garuda Bot", "Cakra Bot"] : ["Kamu", "Bot"];
  }

  function board() {
    return `<div class="solo-board${match.mode === "bot" ? " two" : ""}">${names().map((name, i) => `<div class="solo-score"><b>${match.scores[i]}</b><span>${name}</span></div>`).join("")}</div>`;
  }

  function renderQuestion() {
    if (match.index >= match.questions.length) return finish();
    match.locked = false;
    const question = match.questions[match.index];
    const lcc = match.mode === "lcc";
    const stageNames = ["Wajib", "Lemparan", "Rebutan"];
    const label = lcc ? `LCC · BABAK ${stage() + 1}: ${stageNames[stage()]}` : "TANDING BOT";
    const level = match.difficulty === "adaptive" ? `Adaptif · peluang benar ${Math.round(chance() * 100)}%` : `Level ${difficultyNames[match.difficulty]} · peluang benar ${Math.round(chance() * 100)}%`;
    app().innerHTML = `<div class="crumb"><a href="#/">Beranda</a> › ${lcc ? "LCC" : "Tanding Bot"}</div>
      <section class="card solo-match">
        <div class="solo-match-head"><span class="pill">${label}</span><span class="muted small">Soal ${match.index + 1}/${match.questions.length}</span></div>
        ${board()}
        <div class="qbox"><div class="qsrc">${esc(question.subject)} · ${esc(question.chapter)}</div>
          <div class="qtext">${esc(question.q)}</div>
          <div class="opts">${question.o.map((option, i) => `<button class="opt" data-answer="${i}"><span class="optl">${"ABCD"[i] || i + 1}</span>${esc(option)}</button>`).join("")}</div>
          <div class="expl" id="solo-expl" hidden></div>
        </div>
        <p class="solo-status" id="solo-status">${lcc ? "Dua tim bot ikut bertanding offline." : `${level} · jawaban bot menyesuaikan hasilmu.`}</p>
        <button class="btn big" id="solo-next" disabled>${match.index === match.questions.length - 1 ? "Lihat hasil" : "Soal berikutnya"}</button>
      </section>`;
    document.querySelectorAll("[data-answer]").forEach((button) => button.addEventListener("click", () => answer(+button.dataset.answer)));
    document.querySelector("#solo-next").addEventListener("click", () => {
      match.index++;
      renderQuestion();
    });
  }

  function answer(selected) {
    if (!match || match.locked) return;
    match.locked = true;
    const question = match.questions[match.index];
    const isLcc = match.mode === "lcc";
    const round = stage();
    const correct = selected === question.a;
    const botChance = chance();
    if (correct) {
      match.scores[0] += isLcc && round === 2 ? 15 : 10;
      match.correct++;
    } else if (isLcc && round === 2) {
      match.scores[0] -= 5;
    }
    if (match.difficulty === "adaptive") {
      match.chance = Math.max(0.3, Math.min(0.9, match.chance + (correct ? 0.055 : -0.045)));
    }

    document.querySelectorAll("[data-answer]").forEach((button, i) => {
      button.disabled = true;
      if (i === question.a) button.classList.add("ok");
      else if (i === selected) button.classList.add("bad");
    });
    const explanation = document.querySelector("#solo-expl");
    explanation.hidden = false;
    explanation.innerHTML = `<b>${correct ? "✅ Benar!" : "❌ Belum tepat."}</b> ${esc(question.e || "Perhatikan kembali konsep pada materi bab.")}${isLcc && round === 2 && !correct ? " Jawaban salah di babak rebutan mendapat −5 poin." : ""}`;
    const next = document.querySelector("#solo-next");
    next.disabled = true;
    setTimeout(() => {
      if (!match) return;
      const status = document.querySelector("#solo-status");
      if (!isLcc) {
        const botCorrect = Math.random() < botChance;
        if (botCorrect) match.scores[1] += 10;
        status.textContent = `Bot ${botCorrect ? "menjawab benar (+10)" : "belum tepat"} · peluang berikutnya ${Math.round(chance() * 100)}%.`;
      } else if (round === 0) {
        for (let team = 1; team <= 2; team++) if (Math.random() < botChance) match.scores[team] += 10;
        status.textContent = "Babak wajib: tiap tim menjawab soalnya masing-masing.";
      } else if (round === 1) {
        if (!correct) {
          if (Math.random() < botChance) { match.scores[1] += 10; status.textContent = "Garuda Bot berhasil mengambil lemparan (+10)."; }
          else if (Math.random() < botChance) { match.scores[2] += 10; status.textContent = "Cakra Bot berhasil mengambil lemparan (+10)."; }
          else status.textContent = "Tidak ada tim yang berhasil mengambil lemparan.";
        } else status.textContent = "Jawaban tepat—soal lemparan menjadi poin tim kamu.";
      } else {
        const garuda = Math.random() < botChance * 0.7;
        const cakra = Math.random() < botChance * 0.55;
        if (garuda) match.scores[1] += 15;
        if (cakra) match.scores[2] += 15;
        status.textContent = `Babak rebutan: ${garuda ? "Garuda Bot benar" : "Garuda Bot meleset"}${cakra ? " · Cakra Bot benar" : " · Cakra Bot meleset"}.`;
      }
      document.querySelector(".solo-board").outerHTML = board();
      next.disabled = false;
    }, 450);
  }

  function finish() {
    const namesList = names();
    const [player, garuda, cakra] = match.scores;
    const right = match.correct;
    const isLcc = match.mode === "lcc";
    const leader = isLcc ? Math.max(garuda, cakra) : garuda;
    const title = player > leader ? "Kemenangan!" : player === leader ? "Hasil imbang!" : "Pertandingan selesai";
    const xp = Math.max(0, player);
    const summary = match.scores.map((score, i) => `<div class="solo-score"><b>${score}</b><span>${namesList[i]}</span></div>`).join("");
    match = null;
    window.dispatchEvent(new CustomEvent("ipseru:solo-game-finished", { detail: { xp, label: isLcc ? "LCC" : "Tanding Bot" } }));
    app().innerHTML = `<div class="crumb"><a href="#/">Beranda</a> › Hasil pertandingan</div>
      <section class="card solo-result"><div class="big-emoji">${player > leader ? "🏆" : "🎮"}</div>
        <h1>${title}</h1><p>${isLcc ? "Lomba Cerdas Cermat selesai." : "Tanding bot selesai."} Jawaban benar kamu: <b>${right}</b>.</p>
        <div class="solo-board${isLcc ? "" : " two"}">${summary}</div><p>XP diperoleh: <b>+${xp}</b>. Progres profil tersimpan di perangkat.</p>
        <div class="hero-cta center"><a class="btn big" href="#/${isLcc ? "lcc" : "bot"}">Main lagi</a><a class="btn big ghost" href="#/">Kembali ke bab</a></div>
      </section>`;
  }

  window.SoloGames = { start: setup };
})();
