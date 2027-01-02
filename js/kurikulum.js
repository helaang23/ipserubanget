/* =========================================================
   IPSeru! — 🧭 Peta Kurikulum
   Memetakan lingkup materi Capaian Pembelajaran (CP) Kurikulum Merdeka
   Fase E (kelas X) & Fase F (kelas XI–XII) ke bab IPSeru.
   Acuan: Keputusan Kepala BSKAP No. 046/H/KR/2025 tentang CP (menggantikan
   032/H/KR/2024; perubahan 2026 hanya untuk Pendidikan Agama & Budi Pekerti),
   Permendikbudristek 12/2024 jo. Permendikdasmen 13/2025 tentang Kurikulum.
   Lingkup di bawah adalah ringkasan IPSeru atas CP (bukan kutipan resmi).
   ========================================================= */
(function () {
  const W = (window.APP_EXT = window.APP_EXT || []);
  W.push(function (A) {
    const { route, el: app } = A;
    const esc = (s) => U.esc(s);
    /* [lingkup, fase, "id bab dipisah spasi", catatan] */
    const MAP = {
      sosiologi: { el: "Pemahaman konsep · Keterampilan proses (mengamati, menanya, mengumpulkan informasi, mengolah, menyimpulkan, mengomunikasikan, merefleksikan & merencanakan proyek)", rows: [
        ["Sosiologi sebagai ilmu: fungsi, objek, konsep dasar", "E", "sosfungsi"], ["Tindakan & interaksi sosial, lembaga sosial", "E", "interaksi"], ["Nilai & norma, sosialisasi & pembentukan identitas", "E", "nilainorma sosialisasi"],
        ["Penyimpangan sosial & pengendalian sosial", "E", "penyimpangan"], ["Metode penelitian sosial sederhana", "E", "penelitian"], ["Kelompok sosial & dinamikanya", "F", "kelompok"],
        ["Perbedaan, kesetaraan & harmoni sosial (diferensiasi, stratifikasi, mobilitas)", "F", "diferensiasi stratifikasi mobilitas"], ["Konflik, kekerasan & integrasi/perdamaian", "F", "konflik"],
        ["Perubahan sosial & globalisasi", "F", "perubahan globalisasi"], ["Ketimpangan, permasalahan sosial & pemberdayaan komunitas berbasis kearifan lokal", "F", "masalahsos globalisasi"]] },
      geografi: { el: "Pemahaman konsep · Keterampilan proses (penelitian geografi, membaca peta, PJ & SIG)", rows: [
        ["Pengetahuan dasar geografi (konsep esensial, pendekatan, prinsip)", "E", "geodasar"], ["Peta, penginderaan jauh & SIG", "E", "peta"], ["Jagat raya & tata surya (konteks bumi)", "E", "jagatraya"],
        ["Dinamika litosfer & dampaknya", "E", "litosfer"], ["Dinamika atmosfer, cuaca, iklim & perubahan iklim", "E", "atmosfer"], ["Dinamika hidrosfer & pengelolaan air", "E", "hidrosfer"],
        ["Mitigasi & adaptasi bencana", "E", "bencana"], ["Biosfer & pedosfer, persebaran flora-fauna", "F", "biosfer"], ["Dinamika kependudukan & dampaknya", "F", "kependudukan"],
        ["Sumber daya alam & ketahanan pangan, industri, energi", "F", "sumberdaya ketahanan"], ["Interaksi keruangan desa–kota & pusat pertumbuhan", "F", "desakota tataruang"], ["Posisi strategis Indonesia, kemaritiman & geopolitik", "F", "maritim"]] },
      ekonomi: { el: "Pemahaman konsep · Keterampilan proses (menganalisis kasus ekonomi, literasi keuangan, proyek kewirausahaan)", rows: [
        ["Ilmu ekonomi, kelangkaan, kebutuhan & pilihan", "E", "ekodasar"], ["Sistem ekonomi", "E", "sistemeko"], ["Pelaku ekonomi & arus melingkar", "E", "pelaku"],
        ["Permintaan, penawaran, keseimbangan & bentuk pasar", "E", "pasar"], ["Bank sentral, uang, inflasi & kebijakan moneter", "E", "moneter"], ["Lembaga jasa keuangan & pasar modal, literasi keuangan", "E", "lembagakeu"],
        ["APBN/APBD, pajak & kebijakan fiskal", "F", "fiskal"], ["Pendapatan nasional", "F", "pendapatan"], ["Pertumbuhan & pembangunan ekonomi, kemiskinan", "F", "pertumbuhan kemiskinan"],
        ["Ketenagakerjaan", "F", "tenagakerja"], ["Perdagangan internasional & globalisasi ekonomi", "F", "perdagangan"], ["Ekonomi digital", "F", "digital"],
        ["Akuntansi dasar", "F", "akuntansi"], ["Badan usaha, koperasi, manajemen & kewirausahaan", "F", "koperasi"]] },
      pkn: { el: "Pancasila · UUD NRI Tahun 1945 · Bhinneka Tunggal Ika · Negara Kesatuan Republik Indonesia", rows: [
        ["Pancasila: perumusan, kedudukan & pengamalan; ideologi terbuka", "E", "pancasila pancasilaideologi"], ["Ideologi-ideologi dunia & tantangannya bagi Pancasila", "E/F", "petaideologi liberalisme konservatisme kapitalisme sosialisme komunisme nasionalisme fasisme anarkisme feminisme ekologisme ideologiagama republikpopulisme perangdingin"],
        ["UUD NRI 1945, amandemen & hierarki peraturan", "E", "uud"], ["Hak & kewajiban warga negara, HAM", "E/F", "hakwajib ham"], ["Sistem & lembaga pemerintahan, bentuk negara di dunia", "F", "lembaga sistempem"],
        ["Demokrasi & pemilu", "F", "pemilu"], ["Sistem hukum & peradilan", "F", "hukum"], ["Otonomi daerah", "E", "otonomi"],
        ["Bhinneka Tunggal Ika: integrasi nasional & ancaman", "F", "integrasi"], ["NKRI: wawasan nusantara & bela negara", "E", "nkri"], ["Peran Indonesia dalam hubungan internasional", "F", "hubint intl"]] },
      sejarah: { el: "Pemahaman konsep sejarah · Keterampilan proses sejarah (penelitian sejarah, sumber, historiografi)", rows: [
        ["Konsep dasar ilmu sejarah & penelitian sejarah", "E", "konsepsejarah"], ["Zaman praaksara & asal-usul nenek moyang", "E", "praaksara"], ["Kerajaan Hindu-Buddha & Islam di Nusantara, jalur rempah", "E", "kerajaan islamindo kerajaanislam"],
        ["Kolonialisme, imperialisme & perlawanan", "F", "kolonial"], ["Pergerakan kebangsaan", "F", "pergerakan"], ["Pendudukan Jepang", "F", "jepang"],
        ["Proklamasi & revolusi kemerdekaan", "F", "proklamasi"], ["Demokrasi Liberal, Terpimpin, Orde Baru & Reformasi", "F", "reformasi"], ["Revolusi besar dunia, Perang Dunia & Perang Dingin", "F", "dunia perangdingin"],
        ["Indonesia dalam perdamaian dunia", "F", "intl"], ["Pengayaan: sejarah peradaban Islam (Pendidikan Agama Islam/SKI)", "pengayaan", "nabi khulafaur umayyah andalusia abbasiyah tigakerajaan pembaruan islammodern"]] },
      matematika: { el: "Bilangan · Aljabar & fungsi · Geometri · Analisis data & peluang (+ Kalkulus untuk Matematika Tingkat Lanjut)", rows: [
        ["Eksponen & logaritma", "E", "mexpo"], ["Barisan & deret, matematika keuangan", "E", "mbaris muang"], ["Sistem persamaan & pertidaksamaan linear, nilai mutlak", "E", "mspl mtidak"],
        ["Persamaan & fungsi kuadrat", "E", "mkuadrat"], ["Trigonometri", "E", "mtrigo"], ["Statistika & peluang", "E/F", "mstat mpeluang mcacah"], ["Vektor", "E", "mvektor"],
        ["Fungsi, komposisi & invers", "F", "mfungsi"], ["Lingkaran", "F", "mling"], ["Polinomial", "F lanjut", "mpoli"], ["Matriks & transformasi geometri", "F", "mmatriks mtrans"],
        ["Program linear, logika & induksi", "pengayaan", "mproglin mlogika minduksi"], ["Limit, turunan & integral", "F lanjut", "mlimit mturunan mintegral"], ["Geometri ruang", "F", "mruang"], ["Bilangan kompleks", "F lanjut", "mkompleks"]] },
      bindo: { el: "Menyimak · Membaca & memirsa · Berbicara & mempresentasikan · Menulis", rows: [
        ["Teks informasi: laporan observasi, eksposisi, eksplanasi, ceramah", "E/F", "bilho bieksposisi bieksplanasi biceramah"], ["Teks argumentasi & persuasi: negosiasi, debat, editorial, proposal", "E/F", "binegosiasi bidebat bieditorial biproposal"],
        ["Teks naratif & sastra: anekdot, hikayat, cerpen, novel, drama, puisi", "E/F", "bianekdot bihikayat bicerpen binovel bidrama bipuisi"], ["Teks biografi & cerita sejarah", "E/F", "bibiografi bisejarah"],
        ["Karya ilmiah, resensi, surat lamaran", "F", "biilmiah biresensi bisurat"], ["Kebahasaan: ejaan, kalimat efektif, makna kata", "E/F", "biejaan bikalimat bimakna"], ["Literasi membaca kritis (TKA/UTBK)", "F", "biliterasi"]] },
      bing: { el: "Listening–Speaking · Reading–Viewing · Writing–Presenting", rows: [
        ["Descriptive, recount & narrative texts", "E", "bgdesc bgrecount bgnarrative"], ["Short functional texts", "E", "bgnotice bgletter"], ["Procedure & explanation texts", "F", "bgprocedure bgexplanation"],
        ["Analytical/hortatory exposition & discussion", "F", "bganalytical bghortatory bgdiscussion"], ["News item & review", "F", "bgnews bgreview"], ["Expressions in interaction", "E/F", "bgexpress"],
        ["Grammar: tenses, passive, conditionals, reported speech", "E/F", "bgtenses bgpassive bgcond bgreported bggrammar"], ["Reading comprehension & vocabulary (TKA/UTBK)", "F", "bgreading bgvocab"]] }
    };
    window.KURIKULUM = MAP;
    route(/^\/kurikulum$/, () => {
      let tot = 0, ok = 0;
      const secs = CONTENT.subjects.filter((s) => MAP[s.id]).map((s) => {
        const M = MAP[s.id];
        const rows = M.rows.map(([l, f, ids]) => {
          const chs = ids.split(" ").map((id) => U.ch(id)).filter(Boolean); tot++; if (chs.length) ok++;
          const n = chs.reduce((a, c) => a + (CONTENT.bankCount ? CONTENT.bankCount(c) : c.quiz.length), 0);
          return `<tr><td>${chs.length ? "✅" : "⚠️"}</td><td><b>${esc(l)}</b><br><small>Fase ${esc(f)}</small></td><td>${chs.map((c) => `<a href="#/bab/${c.id}">${c.icon} ${esc(c.title)}</a>`).join("<br>") || "<i>belum ada bab</i>"}</td><td>${n}</td></tr>`;
        }).join("");
        return `<section class="tka-card"><h2>${s.icon} ${esc(s.name)}</h2><p class="muted small"><b>Elemen CP:</b> ${esc(M.el)}</p><div class="kr-tw"><table class="kr-t"><thead><tr><th></th><th>Lingkup materi CP</th><th>Bab IPSeru</th><th>Soal</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
      }).join("");
      app.innerHTML = `<section class="tka-hero"><small>Peta kurikulum</small><h1>🧭 IPSeru ↔ Kurikulum Merdeka</h1>
        <p>Setiap bab IPSeru dipetakan ke lingkup materi <b>Capaian Pembelajaran (CP) Fase E (kelas X) dan Fase F (kelas XI–XII)</b> menurut Keputusan Kepala BSKAP No. 046/H/KR/2025, yang berlaku dengan Permendikbudristek 12/2024 jo. Permendikdasmen 13/2025 tentang Kurikulum. ${ok}/${tot} lingkup sudah memiliki bab.</p></section>
        <section class="tka-card kr-note"><p>ℹ️ <b>Cara membaca:</b> kolom "Lingkup" adalah ringkasan IPSeru atas CP, bukan kutipan resmi. Urutan dan pembagian kelas dapat berbeda antarsekolah karena Kurikulum Merdeka memberi keleluasaan menyusun alur tujuan pembelajaran (ATP). Soal disusun dari materi bab dan dicek konsistensi kuncinya, tetapi belum ditelaah satu per satu oleh guru/penelaah eksternal; temukan soal keliru? <a href="#/saran">Laporkan lewat Kotak Saran</a>.</p>
        <p>Sumber: <a href="https://www.kemendikdasmen.go.id/siaran-pers/15636-capaian-pembelajaran-baru-telah-terbit-yang-berubah-hanya-mata-pelajaran-agama-dan-budi-pekerti" target="_blank" rel="noopener">Siaran pers Kemendikdasmen tentang CP</a> · <a href="https://peraturan.bpk.go.id/Details/322506" target="_blank" rel="noopener">Permendikdasmen 13/2025 (JDIH BPK)</a></p></section>${secs}`;
    });
  });
})();
