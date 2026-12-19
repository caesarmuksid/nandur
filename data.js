const D = [
  {
    id: "cabe-merah",
    nama: "Cabe Merah",
    alias: ["cabai merah", "lombok", "cabai", "cabe"],
    r: {
      hst: [90, 120],
      jarak: [60, 50],
      cahaya: "Matahari penuh",
      musim: "Awal kemarau; hindari puncak hujan",
      tingkat: "Sedang",
      dataran: "Rendah–menengah",
    },
    bahan: [
      ["Bibit (semai 4 minggu)", 3.3, "tanaman"],
      ["Pupuk kandang matang", 2, "kg"],
      ["Kapur dolomit", 0.2, "kg"],
      ["NPK 16-16-16", 33, "g"],
    ],
    tahap: [
      {
        j: "Semai benih",
        h: -28,
        l: [
          [
            "Rendam benih air hangat 2 jam, tabur di bak semai berisi tanah dan pupuk kandang 1:1, tutup tipis, siram pagi dan sore.",
            "Benih berkecambah dalam 7–10 hari.",
            "Disiram deras sehingga benih hanyut.",
          ],
          [
            "Pindah ke polybag kecil saat berdaun 2 helai.",
            "Akar tidak putus, bibit tegak dalam 3 hari.",
            "",
          ],
        ],
      },
      {
        j: "Siapkan lahan",
        h: -14,
        l: [
          [
            "Cangkul sedalam 30–40 cm. Buat bedengan lebar 100–120 cm, tinggi 30 cm, parit 40 cm. Taburkan pupuk kandang dan dolomit, aduk, diamkan 2 minggu.",
            "Tanah remah, tidak lengket di tangan.",
            "Bedengan datar sehingga air menggenang dan akar busuk.",
          ],
        ],
      },
      {
        j: "Pindah tanam",
        h: 0,
        l: [
          [
            "Tanam sore hari, dua baris per bedengan, jarak 60×50 cm. Siram sampai basah.",
            "Bibit berdaun 4–5 helai, tinggi 10–12 cm, umur 25–30 hari.",
            "Tanam siang bolong sehingga bibit layu.",
          ],
        ],
      },
      {
        j: "Rawat",
        h: 14,
        l: [
          [
            "Pupuk susulan NPK, tabur melingkar 5 cm dari batang tiap 2 minggu. Pasang ajir saat tinggi 30 cm.",
            "Daun hijau tua dan pucuk tumbuh baru.",
            "Pupuk menempel batang sehingga batang terbakar.",
          ],
        ],
      },
      {
        j: "Panen",
        h: 100,
        l: [
          [
            "Petik buah yang 75% merah, tiap 3–4 hari, dengan tangkai.",
            "Buah merah mengkilap, tangkai masih hijau segar.",
            "Menunggu merah semua sehingga buah lain tertunda berbuah.",
          ],
        ],
      },
    ],
    m: [
      [
        "Daun keriting dan menguning",
        "Kutu kebul atau thrips (virus kuning)",
        "Cabut tanaman sakit, semprot pestisida nabati atau insektisida sesuai label.",
      ],
      [
        "Buah busuk bercak hitam cekung",
        "Antraknosa (patek)",
        "Panen buah matang, jaga drainase, fungisida sesuai label.",
      ],
      [
        "Tanaman layu mendadak",
        "Layu bakteri atau fusarium",
        "Cabut dan bakar, jangan tanam cabai di lahan itu musim depan.",
      ],
    ],
    latar:
      "Cabe merah (Capsicum annuum) berasal dari Amerika Tengah. Kaya vitamin C. Harga sangat berfluktuasi, jadi hitung tanam dengan hati-hati.",
  },
  {
    id: "cabe-rawit",
    nama: "Cabe Rawit",
    alias: ["cabai rawit", "lombok rawit", "cengek", "cabai", "cabe"],
    r: {
      hst: [75, 100],
      jarak: [50, 50],
      cahaya: "Matahari penuh",
      musim: "Sepanjang tahun, terbaik awal kemarau",
      tingkat: "Mudah",
      dataran: "Rendah–menengah",
    },
    bahan: [
      ["Bibit (semai 4 minggu)", 4, "tanaman"],
      ["Pupuk kandang matang", 2, "kg"],
      ["NPK 16-16-16", 30, "g"],
    ],
    tahap: [
      {
        j: "Semai benih",
        h: -28,
        l: [
          [
            "Semai seperti cabe merah. Benih rawit lebih cepat tumbuh.",
            "Bibit berdaun 4 helai di umur 25 hari.",
            "",
          ],
        ],
      },
      {
        j: "Siapkan lahan",
        h: -10,
        l: [
          [
            "Cangkul 30 cm, bedengan lebar 100 cm, campur pupuk kandang.",
            "Tanah gembur, air tidak tergenang.",
            "Bedengan terlalu rata.",
          ],
        ],
      },
      {
        j: "Pindah tanam",
        h: 0,
        l: [
          [
            "Tanam sore, jarak 50×50 cm, siram.",
            "Bibit tegak keesokan harinya.",
            "",
          ],
        ],
      },
      {
        j: "Rawat",
        h: 20,
        l: [
          [
            "Gulma dibersihkan, pupuk NPK susulan tiap 3 minggu. Siram tiap pagi saat kemarau.",
            "Pucuk baru muncul, bunga mulai terlihat sekitar 35–40 hari.",
            "",
          ],
        ],
      },
      {
        j: "Panen",
        h: 85,
        l: [
          [
            "Petik buah yang sudah merah atau oranye, berulang tiap 5–7 hari.",
            "Buah mengkilap dan keras.",
            "Menarik kasar sehingga cabang patah.",
          ],
        ],
      },
    ],
    m: [
      [
        "Daun menggulung",
        "Kutu daun atau tungau",
        "Semprot air sabun encer atau pestisida nabati.",
      ],
      [
        "Buah berlubang, isi busuk",
        "Lalat buah",
        "Kumpulkan dan kubur buah jatuh, pasang perangkap.",
      ],
    ],
    latar:
      "Cabe rawit lebih tahan kondisi kurang ideal dan bisa berbuah bertahun-tahun bila dirawat.",
  },
  {
    id: "bawang-merah",
    nama: "Bawang Merah",
    alias: ["brambang", "shallot", "bawang"],
    r: {
      hst: [55, 70],
      jarak: [15, 20],
      cahaya: "Matahari penuh",
      musim: "Kemarau, tanah cukup air",
      tingkat: "Sedang",
      dataran: "Rendah",
    },
    bahan: [
      ["Umbi bibit", 33, "umbi"],
      ["Pupuk kandang matang", 2, "kg"],
      ["NPK 16-16-16", 15, "g"],
    ],
    tahap: [
      {
        j: "Siapkan umbi bibit",
        h: -3,
        l: [
          [
            "Pilih umbi simpanan 2–3 bulan, sebesar ibu jari. Potong 1/3 bagian ujungnya.",
            "Tunas hijau kecil mulai tampak di ujung umbi.",
            "Memakai umbi baru panen sehingga sulit tumbuh.",
          ],
        ],
      },
      {
        j: "Siapkan lahan",
        h: -10,
        l: [
          [
            "Cangkul 25 cm, bedengan lebar 100 cm, parit pembuang air, campur pupuk kandang.",
            "Tanah gembur dan lembap, tidak lengket.",
            "Drainase buruk sehingga umbi busuk.",
          ],
        ],
      },
      {
        j: "Tanam",
        h: 0,
        l: [
          [
            "Benamkan umbi hampir seluruhnya, jarak 15×20 cm, ujung tersisa tampak sedikit di atas tanah. Siram.",
            "Tunas daun muncul di hari ke 4–5.",
            "Menanam terlalu dalam.",
          ],
        ],
      },
      {
        j: "Rawat",
        h: 15,
        l: [
          [
            "Siram pagi dan sore tipis. Pupuk NPK susulan pada hari ke 15 dan 30. Bersihkan gulma.",
            "Daun tegak hijau tua.",
            "",
          ],
        ],
      },
      {
        j: "Panen",
        h: 62,
        l: [
          [
            "Panen ketika 70–80% daun rebah dan leher umbi lunak. Cabut, jemur 7–10 hari dengan daun masih menempel.",
            "Umbi merah mengkilap, kering, tidak berair.",
            "Panen terlalu muda sehingga susut berat besar.",
          ],
        ],
      },
    ],
    m: [
      [
        "Daun terpilin, bercak putih berkilap",
        "Ulat bawang (Spodoptera)",
        "Pungut ulat dan telur, pasang perangkap feromon.",
      ],
      [
        "Daun melengkung, mengering dari ujung",
        "Antraknosa atau layu fusarium",
        "Kurangi penyiraman, cabut yang sakit, fungisida sesuai label.",
      ],
    ],
    latar:
      "Bawang merah adalah bumbu dasar masakan Indonesia. Waktu panennya singkat, cocok untuk pemula.",
  },
  {
    id: "daun-bawang",
    nama: "Daun Bawang",
    alias: ["bawang daun", "prei", "scallion"],
    r: {
      hst: [60, 90],
      jarak: [25, 20],
      cahaya: "Matahari penuh",
      musim: "Akhir hujan sampai awal kemarau",
      tingkat: "Mudah",
      dataran: "Menengah–tinggi",
    },
    bahan: [
      ["Anakan (rumpun)", 20, "rumpun"],
      ["Pupuk kandang matang", 2, "kg"],
      ["NPK 16-16-16", 20, "g"],
    ],
    tahap: [
      {
        j: "Siapkan lahan",
        h: -14,
        l: [
          [
            "Cangkul 30 cm, bedengan lebar 100 cm, campur pupuk kandang.",
            "Tanah gembur, tidak lengket.",
            "Bedengan terlalu rata sehingga air menggenang.",
          ],
        ],
      },
      {
        j: "Siapkan anakan",
        h: -1,
        l: [
          [
            "Pisahkan rumpun dari induk, 2–3 batang per rumpun, potong ujung daun dan akar panjang.",
            "Rumpun sebesar jari telunjuk, akar putih.",
            "",
          ],
        ],
      },
      {
        j: "Tanam",
        h: 0,
        l: [
          [
            "Tanam rumpun sedalam 5–7 cm, jarak 25×20 cm, tekan tanah sekitar pangkal. Siram.",
            "Rumpun tegak dan segar dalam 3 hari.",
            "Tanam terlalu dangkal sehingga rebah.",
          ],
        ],
      },
      {
        j: "Rawat",
        h: 21,
        l: [
          [
            "Pupuk NPK susulan umur 3 minggu dan 6 minggu. Naikkan tanah ke pangkal agar batang putih panjang.",
            "Batang putih makin panjang.",
            "",
          ],
        ],
      },
      {
        j: "Panen",
        h: 75,
        l: [
          [
            "Cabut rumpun yang batangnya setebal pensil atau lebih. Bisa dipanen sebagian.",
            "Daun hijau tegak, tinggi 30–40 cm.",
            "",
          ],
        ],
      },
    ],
    m: [
      [
        "Daun bergaris putih",
        "Hama pengorok daun",
        "Buang daun terserang, pasang perangkap kuning.",
      ],
      [
        "Daun berbercak ungu",
        "Bercak ungu (Alternaria)",
        "Kurangi kelembapan, fungisida sesuai label.",
      ],
    ],
    latar:
      "Daun bawang (Allium fistulosum) adalah sayuran daun yang tumbuh baik di udara sejuk, tetapi juga bisa di dataran rendah dengan penyiraman cukup.",
  },
  {
    id: "pare",
    nama: "Pare",
    alias: ["paria", "pepare", "bitter melon"],
    r: {
      hst: [50, 65],
      jarak: [60, 200],
      cahaya: "Matahari penuh",
      musim: "Awal kemarau",
      tingkat: "Sedang",
      dataran: "Rendah–menengah",
    },
    bahan: [
      ["Benih atau bibit", 0.8, "tanaman"],
      ["Pupuk kandang matang", 3, "kg"],
      ["NPK 16-16-16", 20, "g"],
      ["Lanjaran (bambu)", 0.5, "batang"],
    ],
    tahap: [
      {
        j: "Semai benih",
        h: -14,
        l: [
          [
            "Rendam benih semalam, semai di polybag, siram tiap pagi.",
            "Bibit berdaun 2–3 helai umur 10–14 hari.",
            "",
          ],
        ],
      },
      {
        j: "Lahan dan lanjaran",
        h: -7,
        l: [
          [
            "Buat bedengan, lubang tanam jarak 60 cm, baris 2 m. Tancapkan bambu atau pasang para-para setinggi 2 m.",
            "Lanjaran kokoh, tidak goyang kalau ditarik.",
            "Lanjaran terlalu pendek sehingga sulur menjalar di tanah.",
          ],
        ],
      },
      {
        j: "Tanam",
        h: 0,
        l: [
          [
            "Pindah bibit sore hari ke lubang yang sudah diberi pupuk kandang, siram.",
            "Bibit tegak keesokan harinya.",
            "",
          ],
        ],
      },
      {
        j: "Rawat",
        h: 14,
        l: [
          [
            "Arahkan sulur ke lanjaran tiap 2–3 hari. Pupuk susulan umur 2 dan 4 minggu. Buang tunas samping di bawah 40 cm.",
            "Sulur melilit sendiri, bunga kuning mulai muncul.",
            "",
          ],
        ],
      },
      {
        j: "Panen",
        h: 55,
        l: [
          [
            "Petik buah yang kulitnya masih benjol rapat dan hijau muda, tiap 2–3 hari.",
            "Buah berukuran 15–20 cm, bintil masih terasa.",
            "Menunggu kuning sehingga buah pahit berlebihan dan pecah.",
          ],
        ],
      },
    ],
    m: [
      [
        "Buah busuk dan berbintik",
        "Lalat buah",
        "Bungkus buah muda dengan plastik atau kertas, pasang perangkap.",
      ],
      [
        "Daun berbercak putih seperti tepung",
        "Embun tepung",
        "Atur jarak, fungisida sesuai label.",
      ],
    ],
    latar:
      "Pare dikenal pahit dan dimakan karena khasiat tradisionalnya. Tanaman merambat yang rajin berbuah bila lanjaran dan perawatan teratur.",
  },
  {
    id: "kacang-tanah",
    nama: "Kacang Tanah",
    alias: ["kacang", "peanut", "suuk"],
    r: {
      hst: [90, 100],
      jarak: [40, 15],
      cahaya: "Matahari penuh",
      musim: "Awal kemarau (tanam setelah padi) atau akhir hujan",
      tingkat: "Mudah",
      dataran: "Rendah",
    },
    bahan: [
      ["Benih (2 biji/lubang)", 33, "biji"],
      ["Pupuk kandang matang", 1, "kg"],
      ["Kapur dolomit atau gipsum", 0.1, "kg"],
    ],
    tahap: [
      {
        j: "Siapkan lahan",
        h: -7,
        l: [
          [
            "Bajak atau cangkul 20 cm, gemburkan. Buat bedengan lebar 100–120 cm. Campur pupuk kandang.",
            "Tanah remah dan ringan, tidak menggumpal.",
            "Tanah padat sehingga polong sulit terbentuk.",
          ],
        ],
      },
      {
        j: "Tanam",
        h: 0,
        l: [
          [
            "Tugal lubang 3–5 cm, jarak 40×15 cm, isi 2 biji, tutup tipis. Kupas polong sesaat sebelum tanam.",
            "Tunas muncul 4–5 hari.",
            "Terlalu dalam sehingga lama berkecambah.",
          ],
        ],
      },
      {
        j: "Rawat",
        h: 30,
        l: [
          [
            "Siangi gulma dan timbun pangkal tanaman saat mulai berbunga. Taburkan gipsum saat bunga.",
            "Bunga kuning muncul 25–30 hari, ginofor menembus tanah.",
            "Tanah mengeras sehingga ginofor tidak bisa masuk.",
          ],
        ],
      },
      {
        j: "Panen",
        h: 95,
        l: [
          [
            "Cabut satu rumpun sebagai contoh. Panen bila daun menguning dan polong keras. Jemur polong 3–4 hari.",
            "Bagian dalam kulit polong berurat jelas dan agak gelap, biji penuh.",
            "Panen terlalu muda sehingga biji keriput.",
          ],
        ],
      },
    ],
    m: [
      [
        "Bercak coklat pada daun",
        "Bercak daun (Cercospora)",
        "Pergiliran tanaman, buang sisa tanaman sakit.",
      ],
      [
        "Biji berjamur",
        "Aflatoksin saat penyimpanan",
        "Jemur sampai benar-benar kering, simpan di tempat kering.",
      ],
    ],
    latar:
      "Kacang tanah menambat nitrogen sehingga baik dipakai bergantian dengan padi atau jagung.",
  },
  {
    id: "lada",
    nama: "Lada",
    alias: ["merica", "sahang", "pepper"],
    r: {
      hst: [900, 1100],
      jarak: [200, 200],
      cahaya: "Teduh sebagian, 50–70% matahari",
      musim: "Awal musim hujan",
      tingkat: "Sulit",
      dataran: "Rendah–menengah",
    },
    bahan: [
      ["Bibit stek (bernodus 7)", 0.25, "tanaman"],
      ["Tiang panjat (tajar)", 0.25, "batang"],
      ["Pupuk kandang matang", 2.5, "kg"],
      ["NPK", 5, "g"],
    ],
    tahap: [
      {
        j: "Siapkan lahan dan tiang",
        h: -60,
        l: [
          [
            "Bersihkan lahan, buat lubang 60×60×60 cm, jarak 2×2 m. Tanam tiang (kayu hidup atau mati) setinggi 3–4 m.",
            "Tiang tidak goyang, lubang tidak tergenang.",
            "Memilih tanah berpasir atau tergenang.",
          ],
        ],
      },
      {
        j: "Isi lubang",
        h: -30,
        l: [
          [
            "Isi lubang dengan tanah atas dan pupuk kandang 10 kg. Biarkan 4 minggu.",
            "Tanah di lubang kembali dingin dan remah.",
            "",
          ],
        ],
      },
      {
        j: "Tanam",
        h: 0,
        l: [
          [
            "Tanam stek miring menghadap tiang, 2–3 nodus di bawah tanah. Naungi dan siram. Ikat sulur ke tiang.",
            "Muncul tunas baru dalam 3–4 minggu.",
            "Stek terkena matahari penuh sehingga layu.",
          ],
        ],
      },
      {
        j: "Rawat sulur",
        h: 180,
        l: [
          [
            "Ikat sulur ke tiang tiap 2 minggu. Pangkas sulur cabang bawah. Pupuk tiap 3–4 bulan.",
            "Sulur panjat melekat sendiri dengan akar lekat.",
            "Sulur menjalar di tanah sehingga rawan busuk.",
          ],
        ],
      },
      {
        j: "Berbunga dan berbuah",
        h: 700,
        l: [
          [
            "Mulai berbunga di tahun kedua. Jaga kebun dari gulma dan genangan.",
            "Bunga berbentuk malai muncul di ketiak cabang.",
            "",
          ],
        ],
      },
      {
        j: "Panen",
        h: 1000,
        l: [
          [
            "Petik tandan saat ada satu atau dua buah mulai merah atau kuning. Rendam dan jemur (lada hitam) atau kupas kulit (lada putih).",
            "Buah mulai berubah warna dari hijau.",
            "Panen terlalu muda sehingga bobot susut.",
          ],
        ],
      },
    ],
    m: [
      [
        "Daun menguning, batang pangkal busuk",
        "Busuk pangkal batang (Phytophthora)",
        "Perbaiki drainase, cabut sulur sakit, jaga sanitasi.",
      ],
      [
        "Daun menguning, akar bengkak",
        "Nematoda",
        "Beri bahan organik, gunakan bibit sehat.",
      ],
    ],
    latar:
      "Lada (Piper nigrum) adalah “raja rempah”. Di Lampung dan Bangka, lada sudah ditanam turun-temurun. Angka di sini sangat bervariasi menurut daerah. Cek dengan pengalaman kebun setempat.",
  },
];

const $ = (s) => document.querySelector(s),
  app = $("#app"),
  q = $("#q");
const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .trim();
const chips = () =>
  `<div class="chips">${D.map((c) => `<a href="#${c.id}">${c.nama}</a>`).join("")}</div>`;
const fmt = (d) =>
  d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
const rng = (a, u) => a[0] + "–" + a[1] + " " + u;
const dur = (d) =>
  d >= 365 ? (d / 365).toFixed(1).replace(".", ",") + " tahun" : d + " hari";
const num = (n) => (Math.round(n * 10) / 10).toString().replace(".", ",");
const iso = (d) => d.toISOString().slice(0, 10);
const state = { luas: 10, tgl: iso(new Date()) };

function home(msg) {
  app.innerHTML =
    (msg ? `<p class="msg">${msg}</p>` : "") +
    chips() +
    `<p><a class="lnk" href="#kesalahan">Lihat semua kesalahan umum</a></p>`;
}
function salah() {
  const all = D.flatMap((c) =>
    c.tahap.flatMap((t) =>
      t.l.filter((s) => s[2]).map((s) => ({ c, t, e: s[2] })),
    ),
  );
  app.innerHTML = `<a class="back" href="#">← Semua tanaman</a><h2>Kesalahan umum</h2><p class="alias">${all.length} kesalahan dari ${D.length} tanaman. Ketik untuk menyaring.</p><input id="kf" placeholder="Contoh: air menggenang, layu, terlalu dalam" aria-label="Saring kesalahan" autocomplete="off"><div id="kl"></div>`;
  const draw = () => {
    const n = norm($("#kf").value);
    const l = all.filter(
      (x) => !n || norm(x.e + " " + x.c.nama + " " + x.t.j).includes(n),
    );
    $("#kl").innerHTML = l.length
      ? l
        .map(
          (x) =>
            `<div class="masalah"><div class="err"><b>Hindari:</b> ${x.e}</div><a class="lnk" href="#${x.c.id}">${x.c.nama}</a>, tahap ${x.t.j.toLowerCase()}</div>`,
        )
        .join("")
      : `<p class="msg">Tidak ada yang cocok.</p>`;
  };
  $("#kf").oninput = draw;
  draw();
}
function find(t) {
  const n = norm(t);
  if (!n) return [];
  return D.filter((c) =>
    [c.nama, ...c.alias].some(
      (x) => norm(x).includes(n) || n.includes(norm(x)),
    ),
  );
}
function results(list, t) {
  if (!list.length) return home(`Belum ada “${t}”. Coba salah satu dari ini:`);
  app.innerHTML = `<p class="msg">${list.length} hasil untuk “${t}”:</p><div class="chips">${list.map((c) => `<a href="#${c.id}">${c.nama}</a>`).join("")}</div>`;
}
function show(id) {
  const c = D.find((x) => x.id === id);
  if (!c) return home();
  const { luas, tgl } = state,
    start = new Date(tgl + "T00:00:00");
  const L = Math.max(0, +luas || 0),
    r = c.r;
  const at = (h) => {
    const d = new Date(start);
    d.setDate(d.getDate() + h);
    return fmt(d);
  };
  app.innerHTML = `<a class="back" href="#">← Semua tanaman</a>
  <h2>${c.nama}</h2><p class="alias">Juga disebut: ${c.alias.join(", ")}</p>
  <div class="glance">
   <div><b>Panen</b>${rng(r.hst, "hari")} setelah tanam</div>
   <div><b>Jarak tanam</b>${r.jarak[0]}×${r.jarak[1]} cm</div>
   <div><b>Cahaya</b>${r.cahaya}</div>
   <div><b>Musim tanam</b>${r.musim}</div>
   <div><b>Tingkat</b>${r.tingkat}</div>
   <div><b>Dataran</b>${r.dataran}</div></div>
  <div class="plot">
   <label>Luas lahan (m²)<input id="luas" type="number" min="1" inputmode="decimal" value="${luas}"></label>
   <label>Tanggal tanam<input id="tgl" type="date" value="${tgl}"></label></div>
  <h3>Bahan untuk ${num(L)} m²</h3>
  <ul class="bahan">${c.bahan.map((b) => `<li><span>${b[0]}</span><b>${num(["kg", "g"].includes(b[2]) ? Math.ceil(b[1] * L * 10) / 10 : Math.ceil(b[1] * L))} ${b[2]}</b></li>`).join("")}</ul>
  <h3>Langkah dan jadwal</h3>
  <div class="alur">${c.tahap
      .map(
        (t) => `<section class="tahap"><h4>${t.j}</h4>
   <div class="tgl">${at(t.h)} · ${t.h < 0 ? Math.abs(t.h) + " hari sebelum tanam" : t.h === 0 ? "hari tanam" : dur(t.h) + " setelah tanam"}</div>
   ${t.l.map((s) => `<div class="langkah"><p>${s[0]}</p>${s[1] ? `<div class="cue"><b>Tandanya:</b> ${s[1]}</div>` : ""}${s[2] ? `<div class="err"><b>Hindari:</b> ${s[2]}</div>` : ""}</div>`).join("")}</section>`,
      )
      .join("")}</div>
  <details><summary>Kalau ada masalah</summary>${c.m.map((m) => `<div class="masalah"><b>${m[0]}</b><br>Kemungkinan: ${m[1]}.<br>${m[2]}</div>`).join("")}</details>
  <details><summary>Latar belakang</summary><p>${c.latar}</p></details>`;
  $("#luas").oninput = (e) => {
    state.luas = e.target.value;
    const p = e.target.selectionStart;
    show(id);
    const i = $("#luas");
    i.focus();
    try {
      i.setSelectionRange(p, p);
    } catch (_) { }
  };
  $("#tgl").onchange = (e) => {
    if (e.target.value) {
      state.tgl = e.target.value;
      show(id);
    }
  };
}
function route() {
  const id = location.hash.slice(1);
  window.scrollTo(0, 0);
  id === "kesalahan" ? salah() : id ? show(id) : home();
}
$("#f").onsubmit = (e) => {
  e.preventDefault();
  const t = q.value,
    l = find(t);
  if (l.length === 1) location.hash = l[0].id;
  else {
    if (location.hash) history.replaceState(null, "", location.pathname);
    results(l, t);
  }
};
addEventListener("hashchange", route);
route();
