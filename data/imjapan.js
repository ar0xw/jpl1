// Database Tekisuto no Kotoba (IMM CEVEST BEKASI) — disamakan dengan PDF TekisutoのKotoba.pdf
// Total: 25 Bab, 878 Kosakata
const IMJAPAN_CHAPTERS = [
  {
    "bab": 1,
    "title": "Perkenalan & Negara",
    "count": 34
  },
  {
    "bab": 2,
    "title": "Benda & Alat Kerja",
    "count": 41
  },
  {
    "bab": 3,
    "title": "Tempat & Lokasi",
    "count": 23
  },
  {
    "bab": 4,
    "title": "Waktu, Hari & Aktivitas",
    "count": 44
  },
  {
    "bab": 5,
    "title": "Perpindahan & Transportasi",
    "count": 38
  },
  {
    "bab": 6,
    "title": "Makanan & Kegiatan",
    "count": 42
  },
  {
    "bab": 7,
    "title": "Memberi, Menerima & Alat",
    "count": 59
  },
  {
    "bab": 8,
    "title": "Kata Sifat & Keadaan",
    "count": 56
  },
  {
    "bab": 9,
    "title": "Kesukaan, Kemampuan & Kesehatan",
    "count": 42
  },
  {
    "bab": 10,
    "title": "Posisi, Benda & Bengkel",
    "count": 36
  },
  {
    "bab": 11,
    "title": "Jumlah, Keluarga & Pelatihan",
    "count": 28
  },
  {
    "bab": 12,
    "title": "Musim, Cuaca & Perbandingan",
    "count": 22
  },
  {
    "bab": 13,
    "title": "Keinginan & Aktivitas",
    "count": 16
  },
  {
    "bab": 14,
    "title": "Permintaan, Arah & Pekerjaan",
    "count": 36
  },
  {
    "bab": 15,
    "title": "Aturan, Tempat & Ciri",
    "count": 53
  },
  {
    "bab": 16,
    "title": "Urutan Kegiatan & Kebersihan",
    "count": 47
  },
  {
    "bab": 17,
    "title": "Larangan & Keselamatan",
    "count": 44
  },
  {
    "bab": 18,
    "title": "Kemampuan, Hobi & Prosedur",
    "count": 26
  },
  {
    "bab": 19,
    "title": "Pengalaman, Alam & Kondisi",
    "count": 28
  },
  {
    "bab": 20,
    "title": "Pabrik, Keselamatan & 5S",
    "count": 34
  },
  {
    "bab": 21,
    "title": "Operasi Mesin & Lingkungan",
    "count": 30
  },
  {
    "bab": 22,
    "title": "Dapur, Perakitan & Kondisi",
    "count": 26
  },
  {
    "bab": 23,
    "title": "Pengukuran & Diskusi",
    "count": 22
  },
  {
    "bab": 24,
    "title": "Peralatan & Keadaan Benda",
    "count": 34
  },
  {
    "bab": 25,
    "title": "Rencana, Cuaca & Kerja",
    "count": 17
  }
];

const IMJAPAN_VOCAB = [
  {
    "id": "imj_1_1",
    "num": 1,
    "bab": 1,
    "babNum": 1,
    "babTitle": "Perkenalan & Negara",
    "jp": "あの人（ひと）",
    "romaji": "",
    "arti": "Orang itu",
    "image": "assets/images_ai/tekisuto/001.webp"
  },
  {
    "id": "imj_1_2",
    "num": 2,
    "bab": 1,
    "babNum": 2,
    "babTitle": "Perkenalan & Negara",
    "jp": "アメリカ",
    "romaji": "",
    "arti": "Amerika",
    "image": "assets/images_ai/tekisuto/002.webp"
  },
  {
    "id": "imj_1_3",
    "num": 3,
    "bab": 1,
    "babNum": 3,
    "babTitle": "Perkenalan & Negara",
    "jp": "インド人（じん）",
    "romaji": "",
    "arti": "Orang India",
    "image": "assets/images_ai/tekisuto/003.webp"
  },
  {
    "id": "imj_1_4",
    "num": 4,
    "bab": 1,
    "babNum": 4,
    "babTitle": "Perkenalan & Negara",
    "jp": "インドネシア",
    "romaji": "",
    "arti": "Indonesia",
    "image": "assets/images_ai/tekisuto/004.webp"
  },
  {
    "id": "imj_1_5",
    "num": 5,
    "bab": 1,
    "babNum": 5,
    "babTitle": "Perkenalan & Negara",
    "jp": "インドネシア人（じん）",
    "romaji": "",
    "arti": "Orang Indonesia",
    "image": "assets/images_ai/tekisuto/005.webp"
  },
  {
    "id": "imj_1_6",
    "num": 6,
    "bab": 1,
    "babNum": 6,
    "babTitle": "Perkenalan & Negara",
    "jp": "おいくつ",
    "romaji": "",
    "arti": "Berapa umurnya..?",
    "image": "assets/images_ai/tekisuto/006.webp"
  },
  {
    "id": "imj_1_7",
    "num": 7,
    "bab": 1,
    "babNum": 7,
    "babTitle": "Perkenalan & Negara",
    "jp": "会社（かいしゃ）いん",
    "romaji": "",
    "arti": "Orang Perusahaan",
    "image": "assets/images_ai/tekisuto/007.webp"
  },
  {
    "id": "imj_1_8",
    "num": 8,
    "bab": 1,
    "babNum": 8,
    "babTitle": "Perkenalan & Negara",
    "jp": "学生（がくせい）",
    "romaji": "",
    "arti": "Pelajar",
    "image": "assets/images_ai/tekisuto/008.webp"
  },
  {
    "id": "imj_1_9",
    "num": 9,
    "bab": 1,
    "babNum": 9,
    "babTitle": "Perkenalan & Negara",
    "jp": "かん国（こく）",
    "romaji": "",
    "arti": "Korea Selatan",
    "image": "assets/images_ai/tekisuto/009.webp"
  },
  {
    "id": "imj_1_10",
    "num": 10,
    "bab": 1,
    "babNum": 10,
    "babTitle": "Perkenalan & Negara",
    "jp": "がんばります",
    "romaji": "",
    "arti": "Semangat",
    "image": "assets/images_ai/tekisuto/010.webp"
  },
  {
    "id": "imj_1_11",
    "num": 11,
    "bab": 1,
    "babNum": 11,
    "babTitle": "Perkenalan & Negara",
    "jp": "カンボジア人",
    "romaji": "",
    "arti": "Orang Kamboja",
    "image": "assets/images_ai/tekisuto/011.webp"
  },
  {
    "id": "imj_1_12",
    "num": 12,
    "bab": 1,
    "babNum": 12,
    "babTitle": "Perkenalan & Negara",
    "jp": "きかい",
    "romaji": "",
    "arti": "Mesin",
    "image": "assets/images_ai/tekisuto/012.webp"
  },
  {
    "id": "imj_1_13",
    "num": 13,
    "bab": 1,
    "babNum": 13,
    "babTitle": "Perkenalan & Negara",
    "jp": "国（くに）",
    "romaji": "",
    "arti": "Negara",
    "image": "assets/images_ai/tekisuto/013.webp"
  },
  {
    "id": "imj_1_14",
    "num": 14,
    "bab": 1,
    "babNum": 14,
    "babTitle": "Perkenalan & Negara",
    "jp": "研修生（けんしゅうせい）",
    "romaji": "",
    "arti": "Peserta Magang",
    "image": "assets/images_ai/tekisuto/014.webp"
  },
  {
    "id": "imj_1_15",
    "num": 15,
    "bab": 1,
    "babNum": 15,
    "babTitle": "Perkenalan & Negara",
    "jp": "ゴム",
    "romaji": "",
    "arti": "Karet",
    "image": "assets/images_ai/tekisuto/015.webp"
  },
  {
    "id": "imj_1_16",
    "num": 16,
    "bab": 1,
    "babNum": 16,
    "babTitle": "Perkenalan & Negara",
    "jp": "～さい",
    "romaji": "",
    "arti": "～ Umur",
    "image": "assets/images_ai/tekisuto/016.webp"
  },
  {
    "id": "imj_1_17",
    "num": 17,
    "bab": 1,
    "babNum": 17,
    "babTitle": "Perkenalan & Negara",
    "jp": "じこしょうかい",
    "romaji": "",
    "arti": "Perkenalan",
    "image": "assets/images_ai/tekisuto/017.webp"
  },
  {
    "id": "imj_1_18",
    "num": 18,
    "bab": 1,
    "babNum": 18,
    "babTitle": "Perkenalan & Negara",
    "jp": "ジャカルタ",
    "romaji": "",
    "arti": "Jakarta",
    "image": "assets/images_ai/tekisuto/018.webp"
  },
  {
    "id": "imj_1_19",
    "num": 19,
    "bab": 1,
    "babNum": 19,
    "babTitle": "Perkenalan & Negara",
    "jp": "先生（せんせい）",
    "romaji": "",
    "arti": "Guru",
    "image": "assets/images_ai/tekisuto/019.webp"
  },
  {
    "id": "imj_1_20",
    "num": 20,
    "bab": 1,
    "babNum": 20,
    "babTitle": "Perkenalan & Negara",
    "jp": "大学（だいがく）",
    "romaji": "",
    "arti": "Universitas",
    "image": "assets/images_ai/tekisuto/020.webp"
  },
  {
    "id": "imj_1_21",
    "num": 21,
    "bab": 1,
    "babNum": 21,
    "babTitle": "Perkenalan & Negara",
    "jp": "だれ",
    "romaji": "",
    "arti": "Siapa",
    "image": "assets/images_ai/tekisuto/021.webp"
  },
  {
    "id": "imj_1_22",
    "num": 22,
    "bab": 1,
    "babNum": 22,
    "babTitle": "Perkenalan & Negara",
    "jp": "中国（ちゅうごく）",
    "romaji": "",
    "arti": "China",
    "image": "assets/images_ai/tekisuto/022.webp"
  },
  {
    "id": "imj_1_23",
    "num": 23,
    "bab": 1,
    "babNum": 23,
    "babTitle": "Perkenalan & Negara",
    "jp": "どちら",
    "romaji": "",
    "arti": "Mana",
    "image": "assets/images_ai/tekisuto/023.webp"
  },
  {
    "id": "imj_1_24",
    "num": 24,
    "bab": 1,
    "babNum": 24,
    "babTitle": "Perkenalan & Negara",
    "jp": "どなた",
    "romaji": "",
    "arti": "Siapa",
    "image": "assets/images_ai/tekisuto/024.webp"
  },
  {
    "id": "imj_1_25",
    "num": 25,
    "bab": 1,
    "babNum": 25,
    "babTitle": "Perkenalan & Negara",
    "jp": "名前（なまえ）",
    "romaji": "",
    "arti": "Nama",
    "image": "assets/images_ai/tekisuto/025.webp"
  },
  {
    "id": "imj_1_26",
    "num": 26,
    "bab": 1,
    "babNum": 26,
    "babTitle": "Perkenalan & Negara",
    "jp": "何（なん）さい",
    "romaji": "",
    "arti": "Berapa umurnya..?",
    "image": "assets/images_ai/tekisuto/026.webp"
  },
  {
    "id": "imj_1_27",
    "num": 27,
    "bab": 1,
    "babNum": 27,
    "babTitle": "Perkenalan & Negara",
    "jp": "日本（にほん）",
    "romaji": "",
    "arti": "Jepang",
    "image": "assets/images_ai/tekisuto/027.webp"
  },
  {
    "id": "imj_1_28",
    "num": 28,
    "bab": 1,
    "babNum": 28,
    "babTitle": "Perkenalan & Negara",
    "jp": "日本人（にほんじん）",
    "romaji": "",
    "arti": "Orang Jepang",
    "image": "assets/images_ai/tekisuto/028.webp"
  },
  {
    "id": "imj_1_29",
    "num": 29,
    "bab": 1,
    "babNum": 29,
    "babTitle": "Perkenalan & Negara",
    "jp": "はたち",
    "romaji": "",
    "arti": "Dua Puluh Tahun",
    "image": "assets/images_ai/tekisuto/029.webp"
  },
  {
    "id": "imj_1_30",
    "num": 30,
    "bab": 1,
    "babNum": 30,
    "babTitle": "Perkenalan & Negara",
    "jp": "人（ひと）",
    "romaji": "",
    "arti": "Orang",
    "image": "assets/images_ai/tekisuto/030.webp"
  },
  {
    "id": "imj_1_31",
    "num": 31,
    "bab": 1,
    "babNum": 31,
    "babTitle": "Perkenalan & Negara",
    "jp": "フィリピン人（じん）",
    "romaji": "",
    "arti": "Orang Filiphina",
    "image": "assets/images_ai/tekisuto/031.webp"
  },
  {
    "id": "imj_1_32",
    "num": 32,
    "bab": 1,
    "babNum": 32,
    "babTitle": "Perkenalan & Negara",
    "jp": "ベトナム人（じん）",
    "romaji": "",
    "arti": "Orang Vietnam",
    "image": "assets/images_ai/tekisuto/032.webp"
  },
  {
    "id": "imj_1_33",
    "num": 33,
    "bab": 1,
    "babNum": 33,
    "babTitle": "Perkenalan & Negara",
    "jp": "マレーシア人（じん）",
    "romaji": "",
    "arti": "Orang Malaysia",
    "image": "assets/images_ai/tekisuto/033.webp"
  },
  {
    "id": "imj_1_34",
    "num": 34,
    "bab": 1,
    "babNum": 34,
    "babTitle": "Perkenalan & Negara",
    "jp": "わたし",
    "romaji": "",
    "arti": "Saya",
    "image": "assets/images_ai/tekisuto/034.webp"
  },
  {
    "id": "imj_2_1",
    "num": 35,
    "bab": 2,
    "babNum": 1,
    "babTitle": "Benda & Alat Kerja",
    "jp": "あれ",
    "romaji": "",
    "arti": "Itu",
    "image": "assets/images_ai/tekisuto/035.webp"
  },
  {
    "id": "imj_2_2",
    "num": 36,
    "bab": 2,
    "babNum": 2,
    "babTitle": "Benda & Alat Kerja",
    "jp": "いす",
    "romaji": "",
    "arti": "Kursi",
    "image": "assets/images_ai/tekisuto/036.webp"
  },
  {
    "id": "imj_2_3",
    "num": 37,
    "bab": 2,
    "babNum": 3,
    "babTitle": "Benda & Alat Kerja",
    "jp": "えんぴつ",
    "romaji": "",
    "arti": "Pensil",
    "image": "assets/images_ai/tekisuto/037.webp"
  },
  {
    "id": "imj_2_4",
    "num": 38,
    "bab": 2,
    "babNum": 4,
    "babTitle": "Benda & Alat Kerja",
    "jp": "かぎ",
    "romaji": "",
    "arti": "Kunci"
  },
  {
    "id": "imj_2_5",
    "num": 39,
    "bab": 2,
    "babNum": 5,
    "babTitle": "Benda & Alat Kerja",
    "jp": "かばん",
    "romaji": "",
    "arti": "Tas"
  },
  {
    "id": "imj_2_6",
    "num": 40,
    "bab": 2,
    "babNum": 6,
    "babTitle": "Benda & Alat Kerja",
    "jp": "紙（かみ）",
    "romaji": "",
    "arti": "Kertas"
  },
  {
    "id": "imj_2_7",
    "num": 41,
    "bab": 2,
    "babNum": 7,
    "babTitle": "Benda & Alat Kerja",
    "jp": "カメラ",
    "romaji": "",
    "arti": "Kamera"
  },
  {
    "id": "imj_2_8",
    "num": 42,
    "bab": 2,
    "babNum": 8,
    "babTitle": "Benda & Alat Kerja",
    "jp": "車（くるま）",
    "romaji": "",
    "arti": "Mobil"
  },
  {
    "id": "imj_2_9",
    "num": 43,
    "bab": 2,
    "babNum": 9,
    "babTitle": "Benda & Alat Kerja",
    "jp": "けいたい電話（でんわ）",
    "romaji": "",
    "arti": "Telephone Genggam"
  },
  {
    "id": "imj_2_10",
    "num": 44,
    "bab": 2,
    "babNum": 10,
    "babTitle": "Benda & Alat Kerja",
    "jp": "ゴミばこ",
    "romaji": "",
    "arti": "Tempat Sampah"
  },
  {
    "id": "imj_2_11",
    "num": 45,
    "bab": 2,
    "babNum": 11,
    "babTitle": "Benda & Alat Kerja",
    "jp": "これ",
    "romaji": "",
    "arti": "Ini"
  },
  {
    "id": "imj_2_12",
    "num": 46,
    "bab": 2,
    "babNum": 12,
    "babTitle": "Benda & Alat Kerja",
    "jp": "コンベックス",
    "romaji": "",
    "arti": "Meteran"
  },
  {
    "id": "imj_2_13",
    "num": 47,
    "bab": 2,
    "babNum": 13,
    "babTitle": "Benda & Alat Kerja",
    "jp": "ざっし",
    "romaji": "",
    "arti": "Majalah"
  },
  {
    "id": "imj_2_14",
    "num": 48,
    "bab": 2,
    "babNum": 14,
    "babTitle": "Benda & Alat Kerja",
    "jp": "じ書（しょ）",
    "romaji": "",
    "arti": "Kamus"
  },
  {
    "id": "imj_2_15",
    "num": 49,
    "bab": 2,
    "babNum": 15,
    "babTitle": "Benda & Alat Kerja",
    "jp": "シャープペンシル",
    "romaji": "",
    "arti": "Pensil Isian"
  },
  {
    "id": "imj_2_16",
    "num": 50,
    "bab": 2,
    "babNum": 16,
    "babTitle": "Benda & Alat Kerja",
    "jp": "社長（しゃちょう）",
    "romaji": "",
    "arti": "Direktur"
  },
  {
    "id": "imj_2_17",
    "num": 51,
    "bab": 2,
    "babNum": 17,
    "babTitle": "Benda & Alat Kerja",
    "jp": "新聞（しんぶん）",
    "romaji": "",
    "arti": "Koran"
  },
  {
    "id": "imj_2_18",
    "num": 52,
    "bab": 2,
    "babNum": 18,
    "babTitle": "Benda & Alat Kerja",
    "jp": "そうです",
    "romaji": "",
    "arti": "Ya,benar"
  },
  {
    "id": "imj_2_19",
    "num": 53,
    "bab": 2,
    "babNum": 19,
    "babTitle": "Benda & Alat Kerja",
    "jp": "それ",
    "romaji": "",
    "arti": "Itu"
  },
  {
    "id": "imj_2_20",
    "num": 54,
    "bab": 2,
    "babNum": 20,
    "babTitle": "Benda & Alat Kerja",
    "jp": "たばこ",
    "romaji": "",
    "arti": "Rokok"
  },
  {
    "id": "imj_2_21",
    "num": 55,
    "bab": 2,
    "babNum": 21,
    "babTitle": "Benda & Alat Kerja",
    "jp": "ちがいます",
    "romaji": "",
    "arti": "Salah"
  },
  {
    "id": "imj_2_22",
    "num": 56,
    "bab": 2,
    "babNum": 22,
    "babTitle": "Benda & Alat Kerja",
    "jp": "つくえ",
    "romaji": "",
    "arti": "Meja"
  },
  {
    "id": "imj_2_23",
    "num": 57,
    "bab": 2,
    "babNum": 23,
    "babTitle": "Benda & Alat Kerja",
    "jp": "手紙（てがみ）",
    "romaji": "",
    "arti": "Surat"
  },
  {
    "id": "imj_2_24",
    "num": 58,
    "bab": 2,
    "babNum": 24,
    "babTitle": "Benda & Alat Kerja",
    "jp": "テレビ",
    "romaji": "",
    "arti": "Televisi"
  },
  {
    "id": "imj_2_25",
    "num": 59,
    "bab": 2,
    "babNum": 25,
    "babTitle": "Benda & Alat Kerja",
    "jp": "電（でん）たく",
    "romaji": "",
    "arti": "Kalkulator"
  },
  {
    "id": "imj_2_26",
    "num": 60,
    "bab": 2,
    "babNum": 26,
    "babTitle": "Benda & Alat Kerja",
    "jp": "電話（でんわ）",
    "romaji": "",
    "arti": "Telephone"
  },
  {
    "id": "imj_2_27",
    "num": 61,
    "bab": 2,
    "babNum": 27,
    "babTitle": "Benda & Alat Kerja",
    "jp": "時計（とけい）",
    "romaji": "",
    "arti": "Jam"
  },
  {
    "id": "imj_2_28",
    "num": 62,
    "bab": 2,
    "babNum": 28,
    "babTitle": "Benda & Alat Kerja",
    "jp": "何（なに、なん）",
    "romaji": "",
    "arti": "Apa"
  },
  {
    "id": "imj_2_29",
    "num": 63,
    "bab": 2,
    "babNum": 29,
    "babTitle": "Benda & Alat Kerja",
    "jp": "ノート",
    "romaji": "",
    "arti": "Buku Catatan"
  },
  {
    "id": "imj_2_30",
    "num": 64,
    "bab": 2,
    "babNum": 30,
    "babTitle": "Benda & Alat Kerja",
    "jp": "はいざら",
    "romaji": "",
    "arti": "Asbak"
  },
  {
    "id": "imj_2_31",
    "num": 65,
    "bab": 2,
    "babNum": 31,
    "babTitle": "Benda & Alat Kerja",
    "jp": "はさみ",
    "romaji": "",
    "arti": "Gunting"
  },
  {
    "id": "imj_2_32",
    "num": 66,
    "bab": 2,
    "babNum": 32,
    "babTitle": "Benda & Alat Kerja",
    "jp": "パソコン",
    "romaji": "",
    "arti": "Laptop (Personal Kompyuter)"
  },
  {
    "id": "imj_2_33",
    "num": 67,
    "bab": 2,
    "babNum": 33,
    "babTitle": "Benda & Alat Kerja",
    "jp": "ハンマー",
    "romaji": "",
    "arti": "Palu"
  },
  {
    "id": "imj_2_34",
    "num": 68,
    "bab": 2,
    "babNum": 34,
    "babTitle": "Benda & Alat Kerja",
    "jp": "ベッド",
    "romaji": "",
    "arti": "Tempat Tidur"
  },
  {
    "id": "imj_2_35",
    "num": 69,
    "bab": 2,
    "babNum": 35,
    "babTitle": "Benda & Alat Kerja",
    "jp": "ボールペン",
    "romaji": "",
    "arti": "Bollpoint"
  },
  {
    "id": "imj_2_36",
    "num": 70,
    "bab": 2,
    "babNum": 36,
    "babTitle": "Benda & Alat Kerja",
    "jp": "本（ほん）",
    "romaji": "",
    "arti": "Buku"
  },
  {
    "id": "imj_2_37",
    "num": 71,
    "bab": 2,
    "babNum": 37,
    "babTitle": "Benda & Alat Kerja",
    "jp": "めがね",
    "romaji": "",
    "arti": "Kaca Mata"
  },
  {
    "id": "imj_2_38",
    "num": 72,
    "bab": 2,
    "babNum": 38,
    "babTitle": "Benda & Alat Kerja",
    "jp": "メモちょう",
    "romaji": "",
    "arti": "Buku Catatan Kecil (Notes)"
  },
  {
    "id": "imj_2_39",
    "num": 73,
    "bab": 2,
    "babNum": 39,
    "babTitle": "Benda & Alat Kerja",
    "jp": "ライター",
    "romaji": "",
    "arti": "Korek Api (Gas)"
  },
  {
    "id": "imj_2_40",
    "num": 74,
    "bab": 2,
    "babNum": 40,
    "babTitle": "Benda & Alat Kerja",
    "jp": "ラジオ",
    "romaji": "",
    "arti": "Radio"
  },
  {
    "id": "imj_2_41",
    "num": 75,
    "bab": 2,
    "babNum": 41,
    "babTitle": "Benda & Alat Kerja",
    "jp": "ラジカセ",
    "romaji": "",
    "arti": "Radio Kaset"
  },
  {
    "id": "imj_3_1",
    "num": 76,
    "bab": 3,
    "babNum": 1,
    "babTitle": "Tempat & Lokasi",
    "jp": "あそこ（あちら）",
    "romaji": "",
    "arti": "Disitu(Jauh) /disana"
  },
  {
    "id": "imj_3_2",
    "num": 77,
    "bab": 3,
    "babNum": 2,
    "babTitle": "Tempat & Lokasi",
    "jp": "いくら",
    "romaji": "",
    "arti": "Berapa(harga)"
  },
  {
    "id": "imj_3_3",
    "num": 78,
    "bab": 3,
    "babNum": 3,
    "babTitle": "Tempat & Lokasi",
    "jp": "イタリア",
    "romaji": "",
    "arti": "Italia"
  },
  {
    "id": "imj_3_4",
    "num": 79,
    "bab": 3,
    "babNum": 4,
    "babTitle": "Tempat & Lokasi",
    "jp": "お手（て）あらい",
    "romaji": "",
    "arti": "Kamar Kecil"
  },
  {
    "id": "imj_3_5",
    "num": 80,
    "bab": 3,
    "babNum": 5,
    "babTitle": "Tempat & Lokasi",
    "jp": "～かい",
    "romaji": "",
    "arti": "～ Kali /～ Lantai"
  },
  {
    "id": "imj_3_6",
    "num": 81,
    "bab": 3,
    "babNum": 6,
    "babTitle": "Tempat & Lokasi",
    "jp": "会社（かいしゃ）",
    "romaji": "",
    "arti": "Perusahaan"
  },
  {
    "id": "imj_3_7",
    "num": 82,
    "bab": 3,
    "babNum": 7,
    "babTitle": "Tempat & Lokasi",
    "jp": "きょうしつ",
    "romaji": "",
    "arti": "Ruang Kelas"
  },
  {
    "id": "imj_3_8",
    "num": 83,
    "bab": 3,
    "babNum": 8,
    "babTitle": "Tempat & Lokasi",
    "jp": "こうじょう",
    "romaji": "",
    "arti": "Pabrik"
  },
  {
    "id": "imj_3_9",
    "num": 84,
    "bab": 3,
    "babNum": 9,
    "babTitle": "Tempat & Lokasi",
    "jp": "ここ（こちら）",
    "romaji": "",
    "arti": "Disini"
  },
  {
    "id": "imj_3_10",
    "num": 85,
    "bab": 3,
    "babNum": 10,
    "babTitle": "Tempat & Lokasi",
    "jp": "じむしょ",
    "romaji": "",
    "arti": "Kantor"
  },
  {
    "id": "imj_3_11",
    "num": 86,
    "bab": 3,
    "babNum": 11,
    "babTitle": "Tempat & Lokasi",
    "jp": "食（しょく）どう",
    "romaji": "",
    "arti": "Kantin (Ruang Makan)"
  },
  {
    "id": "imj_3_12",
    "num": 87,
    "bab": 3,
    "babNum": 12,
    "babTitle": "Tempat & Lokasi",
    "jp": "そうこ",
    "romaji": "",
    "arti": "Gudang"
  },
  {
    "id": "imj_3_13",
    "num": 88,
    "bab": 3,
    "babNum": 13,
    "babTitle": "Tempat & Lokasi",
    "jp": "そこ（そちら）",
    "romaji": "",
    "arti": "Disitu /disana"
  },
  {
    "id": "imj_3_14",
    "num": 89,
    "bab": 3,
    "babNum": 14,
    "babTitle": "Tempat & Lokasi",
    "jp": "だいどころ",
    "romaji": "",
    "arti": "Dapur"
  },
  {
    "id": "imj_3_15",
    "num": 90,
    "bab": 3,
    "babNum": 15,
    "babTitle": "Tempat & Lokasi",
    "jp": "ちゅうぞう",
    "romaji": "",
    "arti": "Pengecoran"
  },
  {
    "id": "imj_3_16",
    "num": 91,
    "bab": 3,
    "babNum": 16,
    "babTitle": "Tempat & Lokasi",
    "jp": "電気（でんき）",
    "romaji": "",
    "arti": "Listrik"
  },
  {
    "id": "imj_3_17",
    "num": 92,
    "bab": 3,
    "babNum": 17,
    "babTitle": "Tempat & Lokasi",
    "jp": "ドイツ",
    "romaji": "",
    "arti": "Jerman"
  },
  {
    "id": "imj_3_18",
    "num": 93,
    "bab": 3,
    "babNum": 18,
    "babTitle": "Tempat & Lokasi",
    "jp": "トイレ",
    "romaji": "",
    "arti": "Toilet/Kamar Kecil"
  },
  {
    "id": "imj_3_19",
    "num": 94,
    "bab": 3,
    "babNum": 19,
    "babTitle": "Tempat & Lokasi",
    "jp": "どこ（どちら）",
    "romaji": "",
    "arti": "Dimana"
  },
  {
    "id": "imj_3_20",
    "num": 95,
    "bab": 3,
    "babNum": 20,
    "babTitle": "Tempat & Lokasi",
    "jp": "とそう",
    "romaji": "",
    "arti": "Pengecatan"
  },
  {
    "id": "imj_3_21",
    "num": 96,
    "bab": 3,
    "babNum": 21,
    "babTitle": "Tempat & Lokasi",
    "jp": "ふろば",
    "romaji": "",
    "arti": "Kamar Mandi"
  },
  {
    "id": "imj_3_22",
    "num": 97,
    "bab": 3,
    "babNum": 22,
    "babTitle": "Tempat & Lokasi",
    "jp": "へや",
    "romaji": "",
    "arti": "Kamar Tidur"
  },
  {
    "id": "imj_3_23",
    "num": 98,
    "bab": 3,
    "babNum": 23,
    "babTitle": "Tempat & Lokasi",
    "jp": "りょう",
    "romaji": "",
    "arti": "Asrama"
  },
  {
    "id": "imj_4_1",
    "num": 99,
    "bab": 4,
    "babNum": 1,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "朝（あさ）",
    "romaji": "",
    "arti": "Pagi"
  },
  {
    "id": "imj_4_2",
    "num": 100,
    "bab": 4,
    "babNum": 2,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "朝（あさ）ごはん",
    "romaji": "",
    "arti": "Makan Pagi (Sarapan Pagi)"
  },
  {
    "id": "imj_4_3",
    "num": 101,
    "bab": 4,
    "babNum": 3,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "あさって",
    "romaji": "",
    "arti": "Lusa /Dua Hari Yang Akan Datang"
  },
  {
    "id": "imj_4_4",
    "num": 102,
    "bab": 4,
    "babNum": 4,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "明日（あした）",
    "romaji": "",
    "arti": "Besok"
  },
  {
    "id": "imj_4_5",
    "num": 103,
    "bab": 4,
    "babNum": 5,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "今（いま）",
    "romaji": "",
    "arti": "Sekarang"
  },
  {
    "id": "imj_4_6",
    "num": 104,
    "bab": 4,
    "babNum": 6,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "おきます",
    "romaji": "",
    "arti": "Bangun Tidur"
  },
  {
    "id": "imj_4_7",
    "num": 105,
    "bab": 4,
    "babNum": 7,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "おととい",
    "romaji": "",
    "arti": "Dua Hari Yang Lalu"
  },
  {
    "id": "imj_4_8",
    "num": 106,
    "bab": 4,
    "babNum": 8,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "おわります",
    "romaji": "",
    "arti": "Selesai"
  },
  {
    "id": "imj_4_9",
    "num": 107,
    "bab": 4,
    "babNum": 9,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "火曜日（かようび）",
    "romaji": "",
    "arti": "Selasa"
  },
  {
    "id": "imj_4_10",
    "num": 108,
    "bab": 4,
    "babNum": 10,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "～から",
    "romaji": "",
    "arti": "～ dari"
  },
  {
    "id": "imj_4_11",
    "num": 109,
    "bab": 4,
    "babNum": 11,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "きのう",
    "romaji": "",
    "arti": "Kemaren"
  },
  {
    "id": "imj_4_12",
    "num": 110,
    "bab": 4,
    "babNum": 12,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "今日（きょう）",
    "romaji": "",
    "arti": "Hari Ini"
  },
  {
    "id": "imj_4_13",
    "num": 111,
    "bab": 4,
    "babNum": 13,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "銀行（ぎんこう）",
    "romaji": "",
    "arti": "Bank"
  },
  {
    "id": "imj_4_14",
    "num": 112,
    "bab": 4,
    "babNum": 14,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "金曜日（きんようび）",
    "romaji": "",
    "arti": "Jum'at"
  },
  {
    "id": "imj_4_15",
    "num": 113,
    "bab": 4,
    "babNum": 15,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "けさ",
    "romaji": "",
    "arti": "Tadi Pagi"
  },
  {
    "id": "imj_4_16",
    "num": 114,
    "bab": 4,
    "babNum": 16,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "月曜日（げつようび）",
    "romaji": "",
    "arti": "Senin"
  },
  {
    "id": "imj_4_17",
    "num": 115,
    "bab": 4,
    "babNum": 17,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "げんば",
    "romaji": "",
    "arti": "Lapangan"
  },
  {
    "id": "imj_4_18",
    "num": 116,
    "bab": 4,
    "babNum": 18,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "今晩（こんばん）",
    "romaji": "",
    "arti": "Malam Ini"
  },
  {
    "id": "imj_4_19",
    "num": 117,
    "bab": 4,
    "babNum": 19,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "しごと",
    "romaji": "",
    "arti": "Pekerjaan"
  },
  {
    "id": "imj_4_20",
    "num": 118,
    "bab": 4,
    "babNum": 20,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "じゅぎょう",
    "romaji": "",
    "arti": "Pelajaran"
  },
  {
    "id": "imj_4_21",
    "num": 119,
    "bab": 4,
    "babNum": 21,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "水曜日（すいようび）",
    "romaji": "",
    "arti": "Rabu"
  },
  {
    "id": "imj_4_22",
    "num": 120,
    "bab": 4,
    "babNum": 22,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "スーパー",
    "romaji": "",
    "arti": "Super Market"
  },
  {
    "id": "imj_4_23",
    "num": 121,
    "bab": 4,
    "babNum": 23,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "たいしかん",
    "romaji": "",
    "arti": "Kantor Kedutaan"
  },
  {
    "id": "imj_4_24",
    "num": 122,
    "bab": 4,
    "babNum": 24,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "デパート",
    "romaji": "",
    "arti": "Departemen Store"
  },
  {
    "id": "imj_4_25",
    "num": 123,
    "bab": 4,
    "babNum": 25,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "図書館（としょかん）",
    "romaji": "",
    "arti": "Perpustakaan"
  },
  {
    "id": "imj_4_26",
    "num": 124,
    "bab": 4,
    "babNum": 26,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "土曜日（どようび）",
    "romaji": "",
    "arti": "Sabtu"
  },
  {
    "id": "imj_4_27",
    "num": 125,
    "bab": 4,
    "babNum": 27,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "何時（なんじ）",
    "romaji": "",
    "arti": "Jam Berapa"
  },
  {
    "id": "imj_4_28",
    "num": 126,
    "bab": 4,
    "babNum": 28,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "何曜日（なんようび）",
    "romaji": "",
    "arti": "Hari Apa"
  },
  {
    "id": "imj_4_29",
    "num": 127,
    "bab": 4,
    "babNum": 29,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "日曜日（にちようび）",
    "romaji": "",
    "arti": "Minggu"
  },
  {
    "id": "imj_4_30",
    "num": 128,
    "bab": 4,
    "babNum": 30,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "ねます",
    "romaji": "",
    "arti": "Tidur"
  },
  {
    "id": "imj_4_31",
    "num": 129,
    "bab": 4,
    "babNum": 31,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "はたらきます",
    "romaji": "",
    "arti": "Bekerja"
  },
  {
    "id": "imj_4_32",
    "num": 130,
    "bab": 4,
    "babNum": 32,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "晩（ばん）",
    "romaji": "",
    "arti": "Malam"
  },
  {
    "id": "imj_4_33",
    "num": 131,
    "bab": 4,
    "babNum": 33,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "びょういん",
    "romaji": "",
    "arti": "Rumah Sakit"
  },
  {
    "id": "imj_4_34",
    "num": 132,
    "bab": 4,
    "babNum": 34,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "昼休（ひるやす）み",
    "romaji": "",
    "arti": "Istirahat Siang"
  },
  {
    "id": "imj_4_35",
    "num": 133,
    "bab": 4,
    "babNum": 35,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "べんきょうします",
    "romaji": "",
    "arti": "Belajar"
  },
  {
    "id": "imj_4_36",
    "num": 134,
    "bab": 4,
    "babNum": 36,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "毎朝（まいあさ）",
    "romaji": "",
    "arti": "Setiap Pagi"
  },
  {
    "id": "imj_4_37",
    "num": 135,
    "bab": 4,
    "babNum": 37,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "毎日（まいにち）",
    "romaji": "",
    "arti": "Setiap Hari"
  },
  {
    "id": "imj_4_38",
    "num": 136,
    "bab": 4,
    "babNum": 38,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "毎晩（まいばん）",
    "romaji": "",
    "arti": "Setiap Malam"
  },
  {
    "id": "imj_4_39",
    "num": 137,
    "bab": 4,
    "babNum": 39,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "～まで",
    "romaji": "",
    "arti": "～ sampai"
  },
  {
    "id": "imj_4_40",
    "num": 138,
    "bab": 4,
    "babNum": 40,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "木曜日（もくようび）",
    "romaji": "",
    "arti": "Kamis"
  },
  {
    "id": "imj_4_41",
    "num": 139,
    "bab": 4,
    "babNum": 41,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "休（やす）みます",
    "romaji": "",
    "arti": "Istirahat"
  },
  {
    "id": "imj_4_42",
    "num": 140,
    "bab": 4,
    "babNum": 42,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "ゆうびんきょく",
    "romaji": "",
    "arti": "Kantor Post"
  },
  {
    "id": "imj_4_43",
    "num": 141,
    "bab": 4,
    "babNum": 43,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "夜（よる）",
    "romaji": "",
    "arti": "Malam"
  },
  {
    "id": "imj_4_44",
    "num": 142,
    "bab": 4,
    "babNum": 44,
    "babTitle": "Waktu, Hari & Aktivitas",
    "jp": "レストラン",
    "romaji": "",
    "arti": "Restoran"
  },
  {
    "id": "imj_5_1",
    "num": 143,
    "bab": 5,
    "babNum": 1,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "あるきます",
    "romaji": "",
    "arti": "Jalan Kaki"
  },
  {
    "id": "imj_5_2",
    "num": 144,
    "bab": 5,
    "babNum": 2,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "行（い）きます",
    "romaji": "",
    "arti": "Pergi"
  },
  {
    "id": "imj_5_3",
    "num": 145,
    "bab": 5,
    "babNum": 3,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "いつ",
    "romaji": "",
    "arti": "Kapan"
  },
  {
    "id": "imj_5_4",
    "num": 146,
    "bab": 5,
    "babNum": 4,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "うち",
    "romaji": "",
    "arti": "Rumah"
  },
  {
    "id": "imj_5_5",
    "num": 147,
    "bab": 5,
    "babNum": 5,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "えいがかん",
    "romaji": "",
    "arti": "Bioskop/Gedung Film"
  },
  {
    "id": "imj_5_6",
    "num": 148,
    "bab": 5,
    "babNum": 6,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "駅（えき）",
    "romaji": "",
    "arti": "Stasiun"
  },
  {
    "id": "imj_5_7",
    "num": 149,
    "bab": 5,
    "babNum": 7,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "オートバイ",
    "romaji": "",
    "arti": "Sepeda Motor"
  },
  {
    "id": "imj_5_8",
    "num": 150,
    "bab": 5,
    "babNum": 8,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "おととし",
    "romaji": "",
    "arti": "Dua Tahun Yang Lalu"
  },
  {
    "id": "imj_5_9",
    "num": 151,
    "bab": 5,
    "babNum": 9,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "かえります",
    "romaji": "",
    "arti": "Pulang"
  },
  {
    "id": "imj_5_10",
    "num": 152,
    "bab": 5,
    "babNum": 10,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "かぞく",
    "romaji": "",
    "arti": "Keluarga"
  },
  {
    "id": "imj_5_11",
    "num": 153,
    "bab": 5,
    "babNum": 11,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "学校（がっこう）",
    "romaji": "",
    "arti": "Sekolahan"
  },
  {
    "id": "imj_5_12",
    "num": 154,
    "bab": 5,
    "babNum": 12,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "来（き）ます",
    "romaji": "",
    "arti": "Datang"
  },
  {
    "id": "imj_5_13",
    "num": 155,
    "bab": 5,
    "babNum": 13,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "きょ年（ねん）",
    "romaji": "",
    "arti": "Tahun Kemaren"
  },
  {
    "id": "imj_5_14",
    "num": 156,
    "bab": 5,
    "babNum": 14,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "こい人（びと）",
    "romaji": "",
    "arti": "Pacar"
  },
  {
    "id": "imj_5_15",
    "num": 157,
    "bab": 5,
    "babNum": 15,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "こうえん",
    "romaji": "",
    "arti": "Taman"
  },
  {
    "id": "imj_5_16",
    "num": 158,
    "bab": 5,
    "babNum": 16,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "こうはい",
    "romaji": "",
    "arti": "Junior"
  },
  {
    "id": "imj_5_17",
    "num": 159,
    "bab": 5,
    "babNum": 17,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "今年（ことし）",
    "romaji": "",
    "arti": "Tahun Ini"
  },
  {
    "id": "imj_5_18",
    "num": 160,
    "bab": 5,
    "babNum": 18,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "先（せん）ぱい",
    "romaji": "",
    "arti": "Senior"
  },
  {
    "id": "imj_5_19",
    "num": 161,
    "bab": 5,
    "babNum": 19,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "じてん車（しゃ）",
    "romaji": "",
    "arti": "Sepeda"
  },
  {
    "id": "imj_5_20",
    "num": 162,
    "bab": 5,
    "babNum": 20,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "先月（せんげつ）",
    "romaji": "",
    "arti": "Bulan Kemaren"
  },
  {
    "id": "imj_5_21",
    "num": 163,
    "bab": 5,
    "babNum": 21,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "先週（せんしゅう）",
    "romaji": "",
    "arti": "Minggu Kemaren"
  },
  {
    "id": "imj_5_22",
    "num": 164,
    "bab": 5,
    "babNum": 22,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "タクシー",
    "romaji": "",
    "arti": "Taksi"
  },
  {
    "id": "imj_5_23",
    "num": 165,
    "bab": 5,
    "babNum": 23,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "たん生日（じょうび）",
    "romaji": "",
    "arti": "Ulang Tahun"
  },
  {
    "id": "imj_5_24",
    "num": 166,
    "bab": 5,
    "babNum": 24,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "ちかてつ",
    "romaji": "",
    "arti": "Kereta Bawah Tanah"
  },
  {
    "id": "imj_5_25",
    "num": 167,
    "bab": 5,
    "babNum": 25,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "テスト",
    "romaji": "",
    "arti": "Test"
  },
  {
    "id": "imj_5_26",
    "num": 168,
    "bab": 5,
    "babNum": 26,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "電車（でんしゃ）",
    "romaji": "",
    "arti": "Kereta Listrik"
  },
  {
    "id": "imj_5_27",
    "num": 169,
    "bab": 5,
    "babNum": 27,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "とこや",
    "romaji": "",
    "arti": "Tempat Potong Rambut"
  },
  {
    "id": "imj_5_28",
    "num": 170,
    "bab": 5,
    "babNum": 28,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "友（とも）だち",
    "romaji": "",
    "arti": "Teman"
  },
  {
    "id": "imj_5_29",
    "num": 171,
    "bab": 5,
    "babNum": 29,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "何月（なんがつ）",
    "romaji": "",
    "arti": "Bulan Apa/ Bulan Berapa"
  },
  {
    "id": "imj_5_30",
    "num": 172,
    "bab": 5,
    "babNum": 30,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "何日（なんにち）",
    "romaji": "",
    "arti": "Tanggal Berapa"
  },
  {
    "id": "imj_5_31",
    "num": 173,
    "bab": 5,
    "babNum": 31,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "バリ",
    "romaji": "",
    "arti": "Bali"
  },
  {
    "id": "imj_5_32",
    "num": 174,
    "bab": 5,
    "babNum": 32,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "パンや",
    "romaji": "",
    "arti": "Toko Roti"
  },
  {
    "id": "imj_5_33",
    "num": 175,
    "bab": 5,
    "babNum": 33,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "ひこうき",
    "romaji": "",
    "arti": "Pesawat Terbang"
  },
  {
    "id": "imj_5_34",
    "num": 176,
    "bab": 5,
    "babNum": 34,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "一人（ひとり）",
    "romaji": "",
    "arti": "Sendiri"
  },
  {
    "id": "imj_5_35",
    "num": 177,
    "bab": 5,
    "babNum": 35,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "本（ほん）や",
    "romaji": "",
    "arti": "Toko Buku"
  },
  {
    "id": "imj_5_36",
    "num": 178,
    "bab": 5,
    "babNum": 36,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "来月（らいげつ）",
    "romaji": "",
    "arti": "Bulan Depan"
  },
  {
    "id": "imj_5_37",
    "num": 179,
    "bab": 5,
    "babNum": 37,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "来週（らいしゅう）",
    "romaji": "",
    "arti": "Minggu Depan"
  },
  {
    "id": "imj_5_38",
    "num": 180,
    "bab": 5,
    "babNum": 38,
    "babTitle": "Perpindahan & Transportasi",
    "jp": "来年（らいねん）",
    "romaji": "",
    "arti": "Tahun Depan"
  },
  {
    "id": "imj_6_1",
    "num": 181,
    "bab": 6,
    "babNum": 1,
    "babTitle": "Makanan & Kegiatan",
    "jp": "会（あ）います",
    "romaji": "",
    "arti": "Bertemu"
  },
  {
    "id": "imj_6_2",
    "num": 182,
    "bab": 6,
    "babNum": 2,
    "babTitle": "Makanan & Kegiatan",
    "jp": "アイスクリーム",
    "romaji": "",
    "arti": "Ice Cream"
  },
  {
    "id": "imj_6_3",
    "num": 183,
    "bab": 6,
    "babNum": 3,
    "babTitle": "Makanan & Kegiatan",
    "jp": "いっしょに",
    "romaji": "",
    "arti": "Bersama"
  },
  {
    "id": "imj_6_4",
    "num": 184,
    "bab": 6,
    "babNum": 4,
    "babTitle": "Makanan & Kegiatan",
    "jp": "えいが",
    "romaji": "",
    "arti": "Film"
  },
  {
    "id": "imj_6_5",
    "num": 185,
    "bab": 6,
    "babNum": 5,
    "babTitle": "Makanan & Kegiatan",
    "jp": "おさけ",
    "romaji": "",
    "arti": "Sake(minuman khas Jepang)"
  },
  {
    "id": "imj_6_6",
    "num": 186,
    "bab": 6,
    "babNum": 6,
    "babTitle": "Makanan & Kegiatan",
    "jp": "おちゃ",
    "romaji": "",
    "arti": "Teh(Jepang)"
  },
  {
    "id": "imj_6_7",
    "num": 187,
    "bab": 6,
    "babNum": 7,
    "babTitle": "Makanan & Kegiatan",
    "jp": "買（か）います",
    "romaji": "",
    "arti": "Membeli"
  },
  {
    "id": "imj_6_8",
    "num": 188,
    "bab": 6,
    "babNum": 8,
    "babTitle": "Makanan & Kegiatan",
    "jp": "書（か）きます",
    "romaji": "",
    "arti": "Menulis"
  },
  {
    "id": "imj_6_9",
    "num": 189,
    "bab": 6,
    "babNum": 9,
    "babTitle": "Makanan & Kegiatan",
    "jp": "聞（き）きます",
    "romaji": "",
    "arti": "Mendengarkan/Bertanya"
  },
  {
    "id": "imj_6_10",
    "num": 190,
    "bab": 6,
    "babNum": 10,
    "babTitle": "Makanan & Kegiatan",
    "jp": "きつえんしつ",
    "romaji": "",
    "arti": "Ruang/Tempat Merokok"
  },
  {
    "id": "imj_6_11",
    "num": 191,
    "bab": 6,
    "babNum": 11,
    "babTitle": "Makanan & Kegiatan",
    "jp": "ぎゅうにゅう",
    "romaji": "",
    "arti": "Susu(Sapi)"
  },
  {
    "id": "imj_6_12",
    "num": 192,
    "bab": 6,
    "babNum": 12,
    "babTitle": "Makanan & Kegiatan",
    "jp": "くだもの",
    "romaji": "",
    "arti": "Buah-buahan"
  },
  {
    "id": "imj_6_13",
    "num": 193,
    "bab": 6,
    "babNum": 13,
    "babTitle": "Makanan & Kegiatan",
    "jp": "くつ",
    "romaji": "",
    "arti": "Sepatu"
  },
  {
    "id": "imj_6_14",
    "num": 194,
    "bab": 6,
    "babNum": 14,
    "babTitle": "Makanan & Kegiatan",
    "jp": "こうちゃ",
    "romaji": "",
    "arti": "Teh(Jepang)"
  },
  {
    "id": "imj_6_15",
    "num": 195,
    "bab": 6,
    "babNum": 15,
    "babTitle": "Makanan & Kegiatan",
    "jp": "コーヒー",
    "romaji": "",
    "arti": "Kopi"
  },
  {
    "id": "imj_6_16",
    "num": 196,
    "bab": 6,
    "babNum": 16,
    "babTitle": "Makanan & Kegiatan",
    "jp": "午後（ごご）",
    "romaji": "",
    "arti": "Waktu setelah jam 12 siang"
  },
  {
    "id": "imj_6_17",
    "num": 197,
    "bab": 6,
    "babNum": 17,
    "babTitle": "Makanan & Kegiatan",
    "jp": "魚（さかな）",
    "romaji": "",
    "arti": "Ikan"
  },
  {
    "id": "imj_6_18",
    "num": 198,
    "bab": 6,
    "babNum": 18,
    "babTitle": "Makanan & Kegiatan",
    "jp": "サッカー",
    "romaji": "",
    "arti": "sepak bola"
  },
  {
    "id": "imj_6_19",
    "num": 199,
    "bab": 6,
    "babNum": 19,
    "babTitle": "Makanan & Kegiatan",
    "jp": "します",
    "romaji": "",
    "arti": "Melakukan"
  },
  {
    "id": "imj_6_20",
    "num": 200,
    "bab": 6,
    "babNum": 20,
    "babTitle": "Makanan & Kegiatan",
    "jp": "しゃしん",
    "romaji": "",
    "arti": "Foto"
  },
  {
    "id": "imj_6_21",
    "num": 201,
    "bab": 6,
    "babNum": 21,
    "babTitle": "Makanan & Kegiatan",
    "jp": "シャツ",
    "romaji": "",
    "arti": "Baju/Kemeja"
  },
  {
    "id": "imj_6_22",
    "num": 202,
    "bab": 6,
    "babNum": 22,
    "babTitle": "Makanan & Kegiatan",
    "jp": "ジュース",
    "romaji": "",
    "arti": "Juice"
  },
  {
    "id": "imj_6_23",
    "num": 203,
    "bab": 6,
    "babNum": 23,
    "babTitle": "Makanan & Kegiatan",
    "jp": "しゅくだい",
    "romaji": "",
    "arti": "Pekerjaan Rumah"
  },
  {
    "id": "imj_6_24",
    "num": 204,
    "bab": 6,
    "babNum": 24,
    "babTitle": "Makanan & Kegiatan",
    "jp": "すいます",
    "romaji": "",
    "arti": "Menghisap/Merokok"
  },
  {
    "id": "imj_6_25",
    "num": 205,
    "bab": 6,
    "babNum": 25,
    "babTitle": "Makanan & Kegiatan",
    "jp": "それから",
    "romaji": "",
    "arti": "Selanjutnya/dan"
  },
  {
    "id": "imj_6_26",
    "num": 206,
    "bab": 6,
    "babNum": 26,
    "babTitle": "Makanan & Kegiatan",
    "jp": "食（た）べます",
    "romaji": "",
    "arti": "Makan"
  },
  {
    "id": "imj_6_27",
    "num": 207,
    "bab": 6,
    "babNum": 27,
    "babTitle": "Makanan & Kegiatan",
    "jp": "たまご",
    "romaji": "",
    "arti": "Telor"
  },
  {
    "id": "imj_6_28",
    "num": 208,
    "bab": 6,
    "babNum": 28,
    "babTitle": "Makanan & Kegiatan",
    "jp": "チョコレート",
    "romaji": "",
    "arti": "Cokelat"
  },
  {
    "id": "imj_6_29",
    "num": 209,
    "bab": 6,
    "babNum": 29,
    "babTitle": "Makanan & Kegiatan",
    "jp": "テニス",
    "romaji": "",
    "arti": "Tenis Lapangan"
  },
  {
    "id": "imj_6_30",
    "num": 210,
    "bab": 6,
    "babNum": 30,
    "babTitle": "Makanan & Kegiatan",
    "jp": "とります",
    "romaji": "",
    "arti": "Mengambil"
  },
  {
    "id": "imj_6_31",
    "num": 211,
    "bab": 6,
    "babNum": 31,
    "babTitle": "Makanan & Kegiatan",
    "jp": "にく",
    "romaji": "",
    "arti": "Daging"
  },
  {
    "id": "imj_6_32",
    "num": 212,
    "bab": 6,
    "babNum": 32,
    "babTitle": "Makanan & Kegiatan",
    "jp": "にわ",
    "romaji": "",
    "arti": "Halaman"
  },
  {
    "id": "imj_6_33",
    "num": 213,
    "bab": 6,
    "babNum": 33,
    "babTitle": "Makanan & Kegiatan",
    "jp": "飲（の）みます",
    "romaji": "",
    "arti": "Minum"
  },
  {
    "id": "imj_6_34",
    "num": 214,
    "bab": 6,
    "babNum": 34,
    "babTitle": "Makanan & Kegiatan",
    "jp": "パーティー",
    "romaji": "",
    "arti": "Pesta"
  },
  {
    "id": "imj_6_35",
    "num": 215,
    "bab": 6,
    "babNum": 35,
    "babTitle": "Makanan & Kegiatan",
    "jp": "バドミントン",
    "romaji": "",
    "arti": "Bulu Tangkis"
  },
  {
    "id": "imj_6_36",
    "num": 216,
    "bab": 6,
    "babNum": 36,
    "babTitle": "Makanan & Kegiatan",
    "jp": "ビール",
    "romaji": "",
    "arti": "Bir"
  },
  {
    "id": "imj_6_37",
    "num": 217,
    "bab": 6,
    "babNum": 37,
    "babTitle": "Makanan & Kegiatan",
    "jp": "見（み）ます",
    "romaji": "",
    "arti": "Melihat"
  },
  {
    "id": "imj_6_38",
    "num": 218,
    "bab": 6,
    "babNum": 38,
    "babTitle": "Makanan & Kegiatan",
    "jp": "水（みず）",
    "romaji": "",
    "arti": "Air"
  },
  {
    "id": "imj_6_39",
    "num": 219,
    "bab": 6,
    "babNum": 39,
    "babTitle": "Makanan & Kegiatan",
    "jp": "やさい",
    "romaji": "",
    "arti": "Sayuran"
  },
  {
    "id": "imj_6_40",
    "num": 220,
    "bab": 6,
    "babNum": 40,
    "babTitle": "Makanan & Kegiatan",
    "jp": "読（よ）みます",
    "romaji": "",
    "arti": "Membaca"
  },
  {
    "id": "imj_6_41",
    "num": 221,
    "bab": 6,
    "babNum": 41,
    "babTitle": "Makanan & Kegiatan",
    "jp": "りょうり",
    "romaji": "",
    "arti": "Masakan"
  },
  {
    "id": "imj_6_42",
    "num": 222,
    "bab": 6,
    "babNum": 42,
    "babTitle": "Makanan & Kegiatan",
    "jp": "ロビー",
    "romaji": "",
    "arti": "Ruang Tunggu /Lobi"
  },
  {
    "id": "imj_7_1",
    "num": 223,
    "bab": 7,
    "babNum": 1,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "あげます",
    "romaji": "",
    "arti": "Memberi"
  },
  {
    "id": "imj_7_2",
    "num": 224,
    "bab": 7,
    "babNum": 2,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "あに",
    "romaji": "",
    "arti": "Kakak Laki-laki",
    "image": "assets/images_ai/tekisuto/224.webp"
  },
  {
    "id": "imj_7_3",
    "num": 225,
    "bab": 7,
    "babNum": 3,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "いたい",
    "romaji": "",
    "arti": "Sakit",
    "image": "assets/images_ai/tekisuto/225.webp"
  },
  {
    "id": "imj_7_4",
    "num": 226,
    "bab": 7,
    "babNum": 4,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "いもうと",
    "romaji": "",
    "arti": "Adik Perempuan",
    "image": "assets/images_ai/tekisuto/226.webp"
  },
  {
    "id": "imj_7_5",
    "num": 227,
    "bab": 7,
    "babNum": 5,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "うで時計（どけい）",
    "romaji": "",
    "arti": "Jam Tangan",
    "image": "assets/images_ai/tekisuto/227.webp"
  },
  {
    "id": "imj_7_6",
    "num": 228,
    "bab": 7,
    "babNum": 6,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "お母（かあ）さん",
    "romaji": "",
    "arti": "Ibu(Orang Lain)",
    "image": "assets/images_ai/tekisuto/228.webp"
  },
  {
    "id": "imj_7_7",
    "num": 229,
    "bab": 7,
    "babNum": 7,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "お金（かね）",
    "romaji": "",
    "arti": "Uang",
    "image": "assets/images_ai/tekisuto/229.webp"
  },
  {
    "id": "imj_7_8",
    "num": 230,
    "bab": 7,
    "babNum": 8,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "おしえます",
    "romaji": "",
    "arti": "Memberitahu",
    "image": "assets/images_ai/tekisuto/230.webp"
  },
  {
    "id": "imj_7_9",
    "num": 231,
    "bab": 7,
    "babNum": 9,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "おだいじに",
    "romaji": "",
    "arti": "Cepat sembuh",
    "image": "assets/images_ai/tekisuto/231.webp"
  },
  {
    "id": "imj_7_10",
    "num": 232,
    "bab": 7,
    "babNum": 10,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "お父（とう）さん",
    "romaji": "",
    "arti": "Ayah(Orang Lain)",
    "image": "assets/images_ai/tekisuto/232.webp"
  },
  {
    "id": "imj_7_11",
    "num": 233,
    "bab": 7,
    "babNum": 11,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "おとうと",
    "romaji": "",
    "arti": "Adik Laki-laki",
    "image": "assets/images_ai/tekisuto/233.webp"
  },
  {
    "id": "imj_7_12",
    "num": 234,
    "bab": 7,
    "babNum": 12,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "おなか",
    "romaji": "",
    "arti": "Perut",
    "image": "assets/images_ai/tekisuto/234.webp"
  },
  {
    "id": "imj_7_13",
    "num": 235,
    "bab": 7,
    "babNum": 13,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "おにいさん",
    "romaji": "",
    "arti": "Kakak Laki-laki(Orang Lain)",
    "image": "assets/images_ai/tekisuto/235.webp"
  },
  {
    "id": "imj_7_14",
    "num": 236,
    "bab": 7,
    "babNum": 14,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "おみやげ",
    "romaji": "",
    "arti": "Oleh-oleh",
    "image": "assets/images_ai/tekisuto/236.webp"
  },
  {
    "id": "imj_7_15",
    "num": 237,
    "bab": 7,
    "babNum": 15,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "おめでとう",
    "romaji": "",
    "arti": "Selamat",
    "image": "assets/images_ai/tekisuto/237.webp"
  },
  {
    "id": "imj_7_16",
    "num": 238,
    "bab": 7,
    "babNum": 16,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "おもしろい",
    "romaji": "",
    "arti": "Menarik(Lucu)",
    "image": "assets/images_ai/tekisuto/238.webp"
  },
  {
    "id": "imj_7_17",
    "num": 239,
    "bab": 7,
    "babNum": 17,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "おんがく",
    "romaji": "",
    "arti": "Musik",
    "image": "assets/images_ai/tekisuto/239.webp"
  },
  {
    "id": "imj_7_18",
    "num": 240,
    "bab": 7,
    "babNum": 18,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "かします",
    "romaji": "",
    "arti": "Memimjamkan",
    "image": "assets/images_ai/tekisuto/240.webp"
  },
  {
    "id": "imj_7_19",
    "num": 241,
    "bab": 7,
    "babNum": 19,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "からだ",
    "romaji": "",
    "arti": "Badan",
    "image": "assets/images_ai/tekisuto/241.webp"
  },
  {
    "id": "imj_7_20",
    "num": 242,
    "bab": 7,
    "babNum": 20,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "かります",
    "romaji": "",
    "arti": "Meminjam",
    "image": "assets/images_ai/tekisuto/242.webp"
  },
  {
    "id": "imj_7_21",
    "num": 243,
    "bab": 7,
    "babNum": 21,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "きょうか書（しょ）",
    "romaji": "",
    "arti": "Buku Panduan(Pelajaran)",
    "image": "assets/images_ai/tekisuto/243.webp"
  },
  {
    "id": "imj_7_22",
    "num": 244,
    "bab": 7,
    "babNum": 22,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "きります",
    "romaji": "",
    "arti": "Memotong",
    "image": "assets/images_ai/tekisuto/244.webp"
  },
  {
    "id": "imj_7_23",
    "num": 245,
    "bab": 7,
    "babNum": 23,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "気（き）をつけます",
    "romaji": "",
    "arti": "Hati-hati",
    "image": "assets/images_ai/tekisuto/245.webp"
  },
  {
    "id": "imj_7_24",
    "num": 246,
    "bab": 7,
    "babNum": 24,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "けしゴム",
    "romaji": "",
    "arti": "Karet Penghapus",
    "image": "assets/images_ai/tekisuto/246.webp"
  },
  {
    "id": "imj_7_25",
    "num": 247,
    "bab": 7,
    "babNum": 25,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "げん気（き）",
    "romaji": "",
    "arti": "Sehat",
    "image": "assets/images_ai/tekisuto/247.webp"
  },
  {
    "id": "imj_7_26",
    "num": 248,
    "bab": 7,
    "babNum": 26,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "さくぶん",
    "romaji": "",
    "arti": "Karangan",
    "image": "assets/images_ai/tekisuto/248.webp"
  },
  {
    "id": "imj_7_27",
    "num": 249,
    "bab": 7,
    "babNum": 27,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "さようなら",
    "romaji": "",
    "arti": "Selamat Jalan",
    "image": "assets/images_ai/tekisuto/249.webp"
  },
  {
    "id": "imj_7_28",
    "num": 250,
    "bab": 7,
    "babNum": 28,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "しゅうりします",
    "romaji": "",
    "arti": "Memperbaiki",
    "image": "assets/images_ai/tekisuto/250.webp"
  },
  {
    "id": "imj_7_29",
    "num": 251,
    "bab": 7,
    "babNum": 29,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "スカート",
    "romaji": "",
    "arti": "Rok",
    "image": "assets/images_ai/tekisuto/251.webp"
  },
  {
    "id": "imj_7_30",
    "num": 252,
    "bab": 7,
    "babNum": 30,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "すき",
    "romaji": "",
    "arti": "Suka",
    "image": "assets/images_ai/tekisuto/252.webp"
  },
  {
    "id": "imj_7_31",
    "num": 253,
    "bab": 7,
    "babNum": 31,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "すぐ",
    "romaji": "",
    "arti": "Segera",
    "image": "assets/images_ai/tekisuto/253.webp"
  },
  {
    "id": "imj_7_32",
    "num": 254,
    "bab": 7,
    "babNum": 32,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "スパナ",
    "romaji": "",
    "arti": "Kunci Pas",
    "image": "assets/images_ai/tekisuto/254.webp"
  },
  {
    "id": "imj_7_33",
    "num": 255,
    "bab": 7,
    "babNum": 33,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "スプーン",
    "romaji": "",
    "arti": "Sendok",
    "image": "assets/images_ai/tekisuto/255.webp"
  },
  {
    "id": "imj_7_34",
    "num": 256,
    "bab": 7,
    "babNum": 34,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "ズボン",
    "romaji": "",
    "arti": "Celana",
    "image": "assets/images_ai/tekisuto/256.webp"
  },
  {
    "id": "imj_7_35",
    "num": 257,
    "bab": 7,
    "babNum": 35,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "ぜんぶ",
    "romaji": "",
    "arti": "Semua"
  },
  {
    "id": "imj_7_36",
    "num": 258,
    "bab": 7,
    "babNum": 36,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "だいじょうぶ",
    "romaji": "",
    "arti": "Tidak Apa-apa"
  },
  {
    "id": "imj_7_37",
    "num": 259,
    "bab": 7,
    "babNum": 37,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "たいへん",
    "romaji": "",
    "arti": "Sangat/Berat"
  },
  {
    "id": "imj_7_38",
    "num": 260,
    "bab": 7,
    "babNum": 38,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "父（ちち）",
    "romaji": "",
    "arti": "Ayah"
  },
  {
    "id": "imj_7_39",
    "num": 261,
    "bab": 7,
    "babNum": 39,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "手（て）",
    "romaji": "",
    "arti": "Tangan"
  },
  {
    "id": "imj_7_40",
    "num": 262,
    "bab": 7,
    "babNum": 40,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "テープ",
    "romaji": "",
    "arti": "Kaset(Pita Perekam)"
  },
  {
    "id": "imj_7_41",
    "num": 263,
    "bab": 7,
    "babNum": 41,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "でも",
    "romaji": "",
    "arti": "Tetapi"
  },
  {
    "id": "imj_7_42",
    "num": 264,
    "bab": 7,
    "babNum": 42,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "どうしましたか",
    "romaji": "",
    "arti": "Bagaimana"
  },
  {
    "id": "imj_7_43",
    "num": 265,
    "bab": 7,
    "babNum": 43,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "どうぞ",
    "romaji": "",
    "arti": "Silahkan"
  },
  {
    "id": "imj_7_44",
    "num": 266,
    "bab": 7,
    "babNum": 44,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "ドライバー",
    "romaji": "",
    "arti": "Obeng"
  },
  {
    "id": "imj_7_45",
    "num": 267,
    "bab": 7,
    "babNum": 45,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "ナイフ",
    "romaji": "",
    "arti": "Pisau"
  },
  {
    "id": "imj_7_46",
    "num": 268,
    "bab": 7,
    "babNum": 46,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "ならいます",
    "romaji": "",
    "arti": "Belajar"
  },
  {
    "id": "imj_7_47",
    "num": 269,
    "bab": 7,
    "babNum": 47,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "ネクタイ",
    "romaji": "",
    "arti": "Dasi"
  },
  {
    "id": "imj_7_48",
    "num": 270,
    "bab": 7,
    "babNum": 48,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "はし",
    "romaji": "",
    "arti": "Sumpit"
  },
  {
    "id": "imj_7_49",
    "num": 271,
    "bab": 7,
    "babNum": 49,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "花（はな）",
    "romaji": "",
    "arti": "Bunga"
  },
  {
    "id": "imj_7_50",
    "num": 272,
    "bab": 7,
    "babNum": 50,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "母（はは）",
    "romaji": "",
    "arti": "Ibu"
  },
  {
    "id": "imj_7_51",
    "num": 273,
    "bab": 7,
    "babNum": 51,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "フォーク",
    "romaji": "",
    "arti": "Garpu"
  },
  {
    "id": "imj_7_52",
    "num": 274,
    "bab": 7,
    "babNum": 52,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "プレゼント",
    "romaji": "",
    "arti": "Hadiah"
  },
  {
    "id": "imj_7_53",
    "num": 275,
    "bab": 7,
    "babNum": 53,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "ペンチ",
    "romaji": "",
    "arti": "Tang"
  },
  {
    "id": "imj_7_54",
    "num": 276,
    "bab": 7,
    "babNum": 54,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "また",
    "romaji": "",
    "arti": "Sampai Jumpa"
  },
  {
    "id": "imj_7_55",
    "num": 277,
    "bab": 7,
    "babNum": 55,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "まだ",
    "romaji": "",
    "arti": "Masih/Belum"
  },
  {
    "id": "imj_7_56",
    "num": 278,
    "bab": 7,
    "babNum": 56,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "もう",
    "romaji": "",
    "arti": "Sudah"
  },
  {
    "id": "imj_7_57",
    "num": 279,
    "bab": 7,
    "babNum": 57,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "もらいます",
    "romaji": "",
    "arti": "Menerima"
  },
  {
    "id": "imj_7_58",
    "num": 280,
    "bab": 7,
    "babNum": 58,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "りんご",
    "romaji": "",
    "arti": "Apel"
  },
  {
    "id": "imj_7_59",
    "num": 281,
    "bab": 7,
    "babNum": 59,
    "babTitle": "Memberi, Menerima & Alat",
    "jp": "レポート",
    "romaji": "",
    "arti": "Laporan"
  },
  {
    "id": "imj_8_1",
    "num": 282,
    "bab": 8,
    "babNum": 1,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "青（あお）い",
    "romaji": "",
    "arti": "Biru"
  },
  {
    "id": "imj_8_2",
    "num": 283,
    "bab": 8,
    "babNum": 2,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "赤（あか）い",
    "romaji": "",
    "arti": "Merah"
  },
  {
    "id": "imj_8_3",
    "num": 284,
    "bab": 8,
    "babNum": 3,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "新（あたら）しい",
    "romaji": "",
    "arti": "Baru"
  },
  {
    "id": "imj_8_4",
    "num": 285,
    "bab": 8,
    "babNum": 4,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "あつい",
    "romaji": "",
    "arti": "Panas"
  },
  {
    "id": "imj_8_5",
    "num": 286,
    "bab": 8,
    "babNum": 5,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "いい・よい",
    "romaji": "",
    "arti": "Baik"
  },
  {
    "id": "imj_8_6",
    "num": 287,
    "bab": 8,
    "babNum": 6,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "いそがしい",
    "romaji": "",
    "arti": "Sibuk"
  },
  {
    "id": "imj_8_7",
    "num": 288,
    "bab": 8,
    "babNum": 7,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "おいしい",
    "romaji": "",
    "arti": "Enak"
  },
  {
    "id": "imj_8_8",
    "num": 289,
    "bab": 8,
    "babNum": 8,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "多（おお）い",
    "romaji": "",
    "arti": "Banyak"
  },
  {
    "id": "imj_8_9",
    "num": 290,
    "bab": 8,
    "babNum": 9,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "大（おお）きい",
    "romaji": "",
    "arti": "Besar"
  },
  {
    "id": "imj_8_10",
    "num": 291,
    "bab": 8,
    "babNum": 10,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "おてら",
    "romaji": "",
    "arti": "Kuil"
  },
  {
    "id": "imj_8_11",
    "num": 292,
    "bab": 8,
    "babNum": 11,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "かさ",
    "romaji": "",
    "arti": "Payung"
  },
  {
    "id": "imj_8_12",
    "num": 293,
    "bab": 8,
    "babNum": 12,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "かべ",
    "romaji": "",
    "arti": "Dinding"
  },
  {
    "id": "imj_8_13",
    "num": 294,
    "bab": 8,
    "babNum": 13,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "かわいい",
    "romaji": "",
    "arti": "Cantik/lucu"
  },
  {
    "id": "imj_8_14",
    "num": 295,
    "bab": 8,
    "babNum": 14,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "気（き）もちがいい",
    "romaji": "",
    "arti": "Perasaannya Baik"
  },
  {
    "id": "imj_8_15",
    "num": 296,
    "bab": 8,
    "babNum": 15,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "きびしい",
    "romaji": "",
    "arti": "Keras(Peraturan,Pekerjaan)"
  },
  {
    "id": "imj_8_16",
    "num": 297,
    "bab": 8,
    "babNum": 16,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "きれい",
    "romaji": "",
    "arti": "Cantik,Bersih"
  },
  {
    "id": "imj_8_17",
    "num": 298,
    "bab": 8,
    "babNum": 17,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "空気（くうき）",
    "romaji": "",
    "arti": "Udara"
  },
  {
    "id": "imj_8_18",
    "num": 299,
    "bab": 8,
    "babNum": 18,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "黒（くろ）い",
    "romaji": "",
    "arti": "Hitam"
  },
  {
    "id": "imj_8_19",
    "num": 300,
    "bab": 8,
    "babNum": 19,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "けんせつ",
    "romaji": "",
    "arti": "Bangunan"
  },
  {
    "id": "imj_8_20",
    "num": 301,
    "bab": 8,
    "babNum": 20,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "さびしい",
    "romaji": "",
    "arti": "Sepi"
  },
  {
    "id": "imj_8_21",
    "num": 302,
    "bab": 8,
    "babNum": 21,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "さむい",
    "romaji": "",
    "arti": "Dingin"
  },
  {
    "id": "imj_8_22",
    "num": 303,
    "bab": 8,
    "babNum": 22,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "しずか",
    "romaji": "",
    "arti": "Sunyi"
  },
  {
    "id": "imj_8_23",
    "num": 304,
    "bab": 8,
    "babNum": 23,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "じゅうたい",
    "romaji": "",
    "arti": "Macet"
  },
  {
    "id": "imj_8_24",
    "num": 305,
    "bab": 8,
    "babNum": 24,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "白（しろ）い",
    "romaji": "",
    "arti": "Putih"
  },
  {
    "id": "imj_8_25",
    "num": 306,
    "bab": 8,
    "babNum": 25,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "しんせつ",
    "romaji": "",
    "arti": "Ramah/Baik Hati"
  },
  {
    "id": "imj_8_26",
    "num": 307,
    "bab": 8,
    "babNum": 26,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "すずしい",
    "romaji": "",
    "arti": "Sejuk"
  },
  {
    "id": "imj_8_27",
    "num": 308,
    "bab": 8,
    "babNum": 27,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "せ",
    "romaji": "",
    "arti": "Badan"
  },
  {
    "id": "imj_8_28",
    "num": 309,
    "bab": 8,
    "babNum": 28,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "生（せい）かつ",
    "romaji": "",
    "arti": "Kehidupan"
  },
  {
    "id": "imj_8_29",
    "num": 310,
    "bab": 8,
    "babNum": 29,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "食（た）べもの",
    "romaji": "",
    "arti": "Makanan"
  },
  {
    "id": "imj_8_30",
    "num": 311,
    "bab": 8,
    "babNum": 30,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "高（たか）い",
    "romaji": "",
    "arti": "Mahal"
  },
  {
    "id": "imj_8_31",
    "num": 312,
    "bab": 8,
    "babNum": 31,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "たのしい",
    "romaji": "",
    "arti": "Senang"
  },
  {
    "id": "imj_8_32",
    "num": 313,
    "bab": 8,
    "babNum": 32,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "小（ちい）さい",
    "romaji": "",
    "arti": "Kecil"
  },
  {
    "id": "imj_8_33",
    "num": 314,
    "bab": 8,
    "babNum": 33,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "つめたい",
    "romaji": "",
    "arti": "Dingin(Minuman)"
  },
  {
    "id": "imj_8_34",
    "num": 315,
    "bab": 8,
    "babNum": 34,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "つゆ",
    "romaji": "",
    "arti": "Musim Hujan"
  },
  {
    "id": "imj_8_35",
    "num": 316,
    "bab": 8,
    "babNum": 35,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "どう",
    "romaji": "",
    "arti": "Bagaimana"
  },
  {
    "id": "imj_8_36",
    "num": 317,
    "bab": 8,
    "babNum": 36,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "時々（ときどき）",
    "romaji": "",
    "arti": "Kadang-kadang"
  },
  {
    "id": "imj_8_37",
    "num": 318,
    "bab": 8,
    "babNum": 37,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "ところ",
    "romaji": "",
    "arti": "Tempat"
  },
  {
    "id": "imj_8_38",
    "num": 319,
    "bab": 8,
    "babNum": 38,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "とても",
    "romaji": "",
    "arti": "Sangat"
  },
  {
    "id": "imj_8_39",
    "num": 320,
    "bab": 8,
    "babNum": 39,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "どんな",
    "romaji": "",
    "arti": "Bagaimana"
  },
  {
    "id": "imj_8_40",
    "num": 321,
    "bab": 8,
    "babNum": 40,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "にぎやか",
    "romaji": "",
    "arti": "Ramai"
  },
  {
    "id": "imj_8_41",
    "num": 322,
    "bab": 8,
    "babNum": 41,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "ぬります",
    "romaji": "",
    "arti": "Mengecat"
  },
  {
    "id": "imj_8_42",
    "num": 323,
    "bab": 8,
    "babNum": 42,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "ハンサム",
    "romaji": "",
    "arti": "Tampan/Ganteng"
  },
  {
    "id": "imj_8_43",
    "num": 324,
    "bab": 8,
    "babNum": 43,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "ひま",
    "romaji": "",
    "arti": "Senggang"
  },
  {
    "id": "imj_8_44",
    "num": 325,
    "bab": 8,
    "babNum": 44,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "ふゆ",
    "romaji": "",
    "arti": "Musim dingin"
  },
  {
    "id": "imj_8_45",
    "num": 326,
    "bab": 8,
    "babNum": 45,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "古（ふる）い",
    "romaji": "",
    "arti": "Lama/Usang"
  },
  {
    "id": "imj_8_46",
    "num": 327,
    "bab": 8,
    "babNum": 46,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "ふるさと",
    "romaji": "",
    "arti": "Kampung Halaman"
  },
  {
    "id": "imj_8_47",
    "num": 328,
    "bab": 8,
    "babNum": 47,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "ペンキ",
    "romaji": "",
    "arti": "Cat"
  },
  {
    "id": "imj_8_48",
    "num": 329,
    "bab": 8,
    "babNum": 48,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "ホームシック",
    "romaji": "",
    "arti": "Rindu Kampung Halaman"
  },
  {
    "id": "imj_8_49",
    "num": 330,
    "bab": 8,
    "babNum": 49,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "町（まち）",
    "romaji": "",
    "arti": "Kota"
  },
  {
    "id": "imj_8_50",
    "num": 331,
    "bab": 8,
    "babNum": 50,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "みどり",
    "romaji": "",
    "arti": "Hijau"
  },
  {
    "id": "imj_8_51",
    "num": 332,
    "bab": 8,
    "babNum": 51,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "むずかしい",
    "romaji": "",
    "arti": "Sulit,Sukar"
  },
  {
    "id": "imj_8_52",
    "num": 333,
    "bab": 8,
    "babNum": 52,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "やさしい",
    "romaji": "",
    "arti": "Mudah"
  },
  {
    "id": "imj_8_53",
    "num": 334,
    "bab": 8,
    "babNum": 53,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "安（やす）い",
    "romaji": "",
    "arti": "Murah"
  },
  {
    "id": "imj_8_54",
    "num": 335,
    "bab": 8,
    "babNum": 54,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "山（やま）",
    "romaji": "",
    "arti": "Gunung"
  },
  {
    "id": "imj_8_55",
    "num": 336,
    "bab": 8,
    "babNum": 55,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "有名（ゆうめい）",
    "romaji": "",
    "arti": "Terkenal"
  },
  {
    "id": "imj_8_56",
    "num": 337,
    "bab": 8,
    "babNum": 56,
    "babTitle": "Kata Sifat & Keadaan",
    "jp": "わるい",
    "romaji": "",
    "arti": "Jelek"
  },
  {
    "id": "imj_9_1",
    "num": 338,
    "bab": 9,
    "babNum": 1,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "あし",
    "romaji": "",
    "arti": "Kaki"
  },
  {
    "id": "imj_9_2",
    "num": 339,
    "bab": 9,
    "babNum": 2,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "アニメ",
    "romaji": "",
    "arti": "Kartun (anime)"
  },
  {
    "id": "imj_9_3",
    "num": 340,
    "bab": 9,
    "babNum": 3,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "あまい",
    "romaji": "",
    "arti": "Manis"
  },
  {
    "id": "imj_9_4",
    "num": 341,
    "bab": 9,
    "babNum": 4,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "あまり",
    "romaji": "",
    "arti": "Tidak Terlalu"
  },
  {
    "id": "imj_9_5",
    "num": 342,
    "bab": 9,
    "babNum": 5,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "あります",
    "romaji": "",
    "arti": "Ada(Benda Mati)"
  },
  {
    "id": "imj_9_6",
    "num": 343,
    "bab": 9,
    "babNum": 6,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "いちご",
    "romaji": "",
    "arti": "Strawberry"
  },
  {
    "id": "imj_9_7",
    "num": 344,
    "bab": 9,
    "babNum": 7,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "うた",
    "romaji": "",
    "arti": "Lagu"
  },
  {
    "id": "imj_9_8",
    "num": 345,
    "bab": 9,
    "babNum": 8,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "からい",
    "romaji": "",
    "arti": "Pedas"
  },
  {
    "id": "imj_9_9",
    "num": 346,
    "bab": 9,
    "babNum": 9,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "カラオケ",
    "romaji": "",
    "arti": "karaoke"
  },
  {
    "id": "imj_9_10",
    "num": 347,
    "bab": 9,
    "babNum": 10,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "きらい",
    "romaji": "",
    "arti": "Benci(Tidak suka)"
  },
  {
    "id": "imj_9_11",
    "num": 348,
    "bab": 9,
    "babNum": 11,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "くすり",
    "romaji": "",
    "arti": "Obat"
  },
  {
    "id": "imj_9_12",
    "num": 349,
    "bab": 9,
    "babNum": 12,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "けが",
    "romaji": "",
    "arti": "Luka"
  },
  {
    "id": "imj_9_13",
    "num": 350,
    "bab": 9,
    "babNum": 13,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "こうみんかん",
    "romaji": "",
    "arti": "Balai Kota"
  },
  {
    "id": "imj_9_14",
    "num": 351,
    "bab": 9,
    "babNum": 14,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "サンダル",
    "romaji": "",
    "arti": "Sandal"
  },
  {
    "id": "imj_9_15",
    "num": 352,
    "bab": 9,
    "babNum": 15,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "じ",
    "romaji": "",
    "arti": "Huruf"
  },
  {
    "id": "imj_9_16",
    "num": 353,
    "bab": 9,
    "babNum": 16,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "じょうず",
    "romaji": "",
    "arti": "Pintar/Pandai"
  },
  {
    "id": "imj_9_17",
    "num": 354,
    "bab": 9,
    "babNum": 17,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "水（すい）えい",
    "romaji": "",
    "arti": "Renang"
  },
  {
    "id": "imj_9_18",
    "num": 355,
    "bab": 9,
    "babNum": 18,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "少（すこ）し",
    "romaji": "",
    "arti": "Sedikit"
  },
  {
    "id": "imj_9_19",
    "num": 356,
    "bab": 9,
    "babNum": 19,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "スポーツ",
    "romaji": "",
    "arti": "Olah Raga"
  },
  {
    "id": "imj_9_20",
    "num": 357,
    "bab": 9,
    "babNum": 20,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "ぜんぜん",
    "romaji": "",
    "arti": "Sama sekali"
  },
  {
    "id": "imj_9_21",
    "num": 358,
    "bab": 9,
    "babNum": 21,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "だいたい",
    "romaji": "",
    "arti": "Kira-kira"
  },
  {
    "id": "imj_9_22",
    "num": 359,
    "bab": 9,
    "babNum": 22,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "たくさん",
    "romaji": "",
    "arti": "Banyak"
  },
  {
    "id": "imj_9_23",
    "num": 360,
    "bab": 9,
    "babNum": 23,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "つかいます",
    "romaji": "",
    "arti": "Memakai,Menggunakan"
  },
  {
    "id": "imj_9_24",
    "num": 361,
    "bab": 9,
    "babNum": 24,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "とうがらし",
    "romaji": "",
    "arti": "Cabai"
  },
  {
    "id": "imj_9_25",
    "num": 362,
    "bab": 9,
    "babNum": 25,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "どうして",
    "romaji": "",
    "arti": "Kenapa"
  },
  {
    "id": "imj_9_26",
    "num": 363,
    "bab": 9,
    "babNum": 26,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "ドリアン",
    "romaji": "",
    "arti": "Durian"
  },
  {
    "id": "imj_9_27",
    "num": 364,
    "bab": 9,
    "babNum": 27,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "とりにく",
    "romaji": "",
    "arti": "Daging Ayam"
  },
  {
    "id": "imj_9_28",
    "num": 365,
    "bab": 9,
    "babNum": 28,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "ねつ",
    "romaji": "",
    "arti": "Demam"
  },
  {
    "id": "imj_9_29",
    "num": 366,
    "bab": 9,
    "babNum": 29,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "飲（の）みもの",
    "romaji": "",
    "arti": "Minuman"
  },
  {
    "id": "imj_9_30",
    "num": 367,
    "bab": 9,
    "babNum": 30,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "は",
    "romaji": "",
    "arti": "Gigi"
  },
  {
    "id": "imj_9_31",
    "num": 368,
    "bab": 9,
    "babNum": 31,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "はきけ",
    "romaji": "",
    "arti": "Mual"
  },
  {
    "id": "imj_9_32",
    "num": 369,
    "bab": 9,
    "babNum": 32,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "バレーボール",
    "romaji": "",
    "arti": "Bola Volley"
  },
  {
    "id": "imj_9_33",
    "num": 370,
    "bab": 9,
    "babNum": 33,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "ピアノ",
    "romaji": "",
    "arti": "Piano"
  },
  {
    "id": "imj_9_34",
    "num": 371,
    "bab": 9,
    "babNum": 34,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "ぶたにく",
    "romaji": "",
    "arti": "Daging Babi"
  },
  {
    "id": "imj_9_35",
    "num": 372,
    "bab": 9,
    "babNum": 35,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "へた",
    "romaji": "",
    "arti": "Bodoh"
  },
  {
    "id": "imj_9_36",
    "num": 373,
    "bab": 9,
    "babNum": 36,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "ホラー",
    "romaji": "",
    "arti": "Horor"
  },
  {
    "id": "imj_9_37",
    "num": 374,
    "bab": 9,
    "babNum": 37,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "店（みせ）",
    "romaji": "",
    "arti": "Toko"
  },
  {
    "id": "imj_9_38",
    "num": 375,
    "bab": 9,
    "babNum": 38,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "メロン",
    "romaji": "",
    "arti": "Melon"
  },
  {
    "id": "imj_9_39",
    "num": 376,
    "bab": 9,
    "babNum": 39,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "もの",
    "romaji": "",
    "arti": "Barang"
  },
  {
    "id": "imj_9_40",
    "num": 377,
    "bab": 9,
    "babNum": 40,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "よく",
    "romaji": "",
    "arti": "Sering"
  },
  {
    "id": "imj_9_41",
    "num": 378,
    "bab": 9,
    "babNum": 41,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "ローマじ",
    "romaji": "",
    "arti": "Romaji"
  },
  {
    "id": "imj_9_42",
    "num": 379,
    "bab": 9,
    "babNum": 42,
    "babTitle": "Kesukaan, Kemampuan & Kesehatan",
    "jp": "ロック",
    "romaji": "",
    "arti": "Rocker"
  },
  {
    "id": "imj_10_1",
    "num": 380,
    "bab": 10,
    "babNum": 1,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "あいだ",
    "romaji": "",
    "arti": "Diantara"
  },
  {
    "id": "imj_10_2",
    "num": 381,
    "bab": 10,
    "babNum": 2,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "安全帯（あんぜんたい）",
    "romaji": "",
    "arti": "Sabuk Pengaman"
  },
  {
    "id": "imj_10_3",
    "num": 382,
    "bab": 10,
    "babNum": 3,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "いた",
    "romaji": "",
    "arti": "Papan"
  },
  {
    "id": "imj_10_4",
    "num": 383,
    "bab": 10,
    "babNum": 4,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "います",
    "romaji": "",
    "arti": "Ada(Benda Hidup)"
  },
  {
    "id": "imj_10_5",
    "num": 384,
    "bab": 10,
    "babNum": 5,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "上（うえ）",
    "romaji": "",
    "arti": "Atas"
  },
  {
    "id": "imj_10_6",
    "num": 385,
    "bab": 10,
    "babNum": 6,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "うけいれきぎょう",
    "romaji": "",
    "arti": "Perusahaan Penerima"
  },
  {
    "id": "imj_10_7",
    "num": 386,
    "bab": 10,
    "babNum": 7,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "後（うし）ろ",
    "romaji": "",
    "arti": "Belakang"
  },
  {
    "id": "imj_10_8",
    "num": 387,
    "bab": 10,
    "babNum": 8,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "外国人（がいこくじん）",
    "romaji": "",
    "arti": "Orang Asing"
  },
  {
    "id": "imj_10_9",
    "num": 388,
    "bab": 10,
    "babNum": 9,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "くやくしょ",
    "romaji": "",
    "arti": "Kantor Konsulat"
  },
  {
    "id": "imj_10_10",
    "num": 389,
    "bab": 10,
    "babNum": 10,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "こうぐばこ",
    "romaji": "",
    "arti": "Kotak Alat"
  },
  {
    "id": "imj_10_11",
    "num": 390,
    "bab": 10,
    "babNum": 11,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "コピーき",
    "romaji": "",
    "arti": "Mesin Foto Copy"
  },
  {
    "id": "imj_10_12",
    "num": 391,
    "bab": 10,
    "babNum": 12,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "こみます",
    "romaji": "",
    "arti": "Meremas"
  },
  {
    "id": "imj_10_13",
    "num": 392,
    "bab": 10,
    "babNum": 13,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "こわれます",
    "romaji": "",
    "arti": "Rusak"
  },
  {
    "id": "imj_10_14",
    "num": 393,
    "bab": 10,
    "babNum": 14,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "コンビニ",
    "romaji": "",
    "arti": "Toko Serba Ada"
  },
  {
    "id": "imj_10_15",
    "num": 394,
    "bab": 10,
    "babNum": 15,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "下",
    "romaji": "",
    "arti": "Bawah"
  },
  {
    "id": "imj_10_16",
    "num": 395,
    "bab": 10,
    "babNum": 16,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "じゅうぎょういん",
    "romaji": "",
    "arti": "Pekerja"
  },
  {
    "id": "imj_10_17",
    "num": 396,
    "bab": 10,
    "babNum": 17,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "しゅうまつ",
    "romaji": "",
    "arti": "Akhir Minggu"
  },
  {
    "id": "imj_10_18",
    "num": 397,
    "bab": 10,
    "babNum": 18,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "じょうぎ",
    "romaji": "",
    "arti": "Penggaris"
  },
  {
    "id": "imj_10_19",
    "num": 398,
    "bab": 10,
    "babNum": 19,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "ショッピングセンター",
    "romaji": "",
    "arti": "Pusat Pembelanjaan"
  },
  {
    "id": "imj_10_20",
    "num": 399,
    "bab": 10,
    "babNum": 20,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "外（そと）",
    "romaji": "",
    "arti": "Luar"
  },
  {
    "id": "imj_10_21",
    "num": 400,
    "bab": 10,
    "babNum": 21,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "たな",
    "romaji": "",
    "arti": "Lemari"
  },
  {
    "id": "imj_10_22",
    "num": 401,
    "bab": 10,
    "babNum": 22,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "ちか",
    "romaji": "",
    "arti": "Bawah Tanah"
  },
  {
    "id": "imj_10_23",
    "num": 402,
    "bab": 10,
    "babNum": 23,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "ちゅう車（しゃ）じょう",
    "romaji": "",
    "arti": "Tempat Parkir Mobil"
  },
  {
    "id": "imj_10_24",
    "num": 403,
    "bab": 10,
    "babNum": 24,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "遠（とお）い",
    "romaji": "",
    "arti": "Jauh"
  },
  {
    "id": "imj_10_25",
    "num": 404,
    "bab": 10,
    "babNum": 25,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "となり",
    "romaji": "",
    "arti": "Samping"
  },
  {
    "id": "imj_10_26",
    "num": 405,
    "bab": 10,
    "babNum": 26,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "中（なか）",
    "romaji": "",
    "arti": "Dalam"
  },
  {
    "id": "imj_10_27",
    "num": 406,
    "bab": 10,
    "babNum": 27,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "ねこ",
    "romaji": "",
    "arti": "Kucing"
  },
  {
    "id": "imj_10_28",
    "num": 407,
    "bab": 10,
    "babNum": 28,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "はこ",
    "romaji": "",
    "arti": "Kotak"
  },
  {
    "id": "imj_10_29",
    "num": 408,
    "bab": 10,
    "babNum": 29,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "左（ひだり）",
    "romaji": "",
    "arti": "Kiri"
  },
  {
    "id": "imj_10_30",
    "num": 409,
    "bab": 10,
    "babNum": 30,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "プラスドライバー",
    "romaji": "",
    "arti": "Obeng(+)"
  },
  {
    "id": "imj_10_31",
    "num": 410,
    "bab": 10,
    "babNum": 31,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "マイナスドライバー",
    "romaji": "",
    "arti": "Obeng(-)"
  },
  {
    "id": "imj_10_32",
    "num": 411,
    "bab": 10,
    "babNum": 32,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "前（まえ）",
    "romaji": "",
    "arti": "Depan"
  },
  {
    "id": "imj_10_33",
    "num": 412,
    "bab": 10,
    "babNum": 33,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "まど",
    "romaji": "",
    "arti": "Jendela"
  },
  {
    "id": "imj_10_34",
    "num": 413,
    "bab": 10,
    "babNum": 34,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "右（みぎ）",
    "romaji": "",
    "arti": "Kanan"
  },
  {
    "id": "imj_10_35",
    "num": 414,
    "bab": 10,
    "babNum": 35,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "よこ",
    "romaji": "",
    "arti": "Samping/Sebelah"
  },
  {
    "id": "imj_10_36",
    "num": 415,
    "bab": 10,
    "babNum": 36,
    "babTitle": "Posisi, Benda & Bengkel",
    "jp": "れいぞうこ",
    "romaji": "",
    "arti": "Kulkas"
  },
  {
    "id": "imj_11_1",
    "num": 416,
    "bab": 11,
    "babNum": 1,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "いくつ",
    "romaji": "",
    "arti": "Berapa"
  },
  {
    "id": "imj_11_2",
    "num": 417,
    "bab": 11,
    "babNum": 2,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "いつも",
    "romaji": "",
    "arti": "Selalu"
  },
  {
    "id": "imj_11_3",
    "num": 418,
    "bab": 11,
    "babNum": 3,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "いぬ",
    "romaji": "",
    "arti": "Anjing"
  },
  {
    "id": "imj_11_4",
    "num": 419,
    "bab": 11,
    "babNum": 4,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "おくります",
    "romaji": "",
    "arti": "Mengirim"
  },
  {
    "id": "imj_11_5",
    "num": 420,
    "bab": 11,
    "babNum": 5,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "おねえさん",
    "romaji": "",
    "arti": "Kakak Perempuan(Orang Lain)"
  },
  {
    "id": "imj_11_6",
    "num": 421,
    "bab": 11,
    "babNum": 6,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "きゅうけいします",
    "romaji": "",
    "arti": "Istirahat"
  },
  {
    "id": "imj_11_7",
    "num": 422,
    "bab": 11,
    "babNum": 7,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "きょうだい",
    "romaji": "",
    "arti": "Saudara"
  },
  {
    "id": "imj_11_8",
    "num": 423,
    "bab": 11,
    "babNum": 8,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "くつ下（した）",
    "romaji": "",
    "arti": "Kaos Kaki"
  },
  {
    "id": "imj_11_9",
    "num": 424,
    "bab": 11,
    "babNum": 9,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "けんがくします",
    "romaji": "",
    "arti": "Meninjau"
  },
  {
    "id": "imj_11_10",
    "num": 425,
    "bab": 11,
    "babNum": 10,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "国（こく）さい電話（でんわ）",
    "romaji": "",
    "arti": "Telephone Luar Negeri"
  },
  {
    "id": "imj_11_11",
    "num": 426,
    "bab": 11,
    "babNum": 11,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "コンサート",
    "romaji": "",
    "arti": "Konser"
  },
  {
    "id": "imj_11_12",
    "num": 427,
    "bab": 11,
    "babNum": 12,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "じしゅうします",
    "romaji": "",
    "arti": "Praktek"
  },
  {
    "id": "imj_11_13",
    "num": 428,
    "bab": 11,
    "babNum": 13,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "じっしゅう生（せい）",
    "romaji": "",
    "arti": "Peseria Praktek"
  },
  {
    "id": "imj_11_14",
    "num": 429,
    "bab": 11,
    "babNum": 14,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "食（しょく）じします",
    "romaji": "",
    "arti": "Makan Bersama"
  },
  {
    "id": "imj_11_15",
    "num": 430,
    "bab": 11,
    "babNum": 15,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "だから",
    "romaji": "",
    "arti": "Karena,Oleh Karena Itu"
  },
  {
    "id": "imj_11_16",
    "num": 431,
    "bab": 11,
    "babNum": 16,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "だんじきします",
    "romaji": "",
    "arti": "Berpuasa"
  },
  {
    "id": "imj_11_17",
    "num": 432,
    "bab": 11,
    "babNum": 17,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "Ｔシャツ",
    "romaji": "",
    "arti": "Kaos,T.Shrit"
  },
  {
    "id": "imj_11_18",
    "num": 433,
    "bab": 11,
    "babNum": 18,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "ドーナツ",
    "romaji": "",
    "arti": "Donat"
  },
  {
    "id": "imj_11_19",
    "num": 434,
    "bab": 11,
    "babNum": 19,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "どのくらい",
    "romaji": "",
    "arti": "Kira-kira Berapa"
  },
  {
    "id": "imj_11_20",
    "num": 435,
    "bab": 11,
    "babNum": 20,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "トレーニングセンター",
    "romaji": "",
    "arti": "Training Center"
  },
  {
    "id": "imj_11_21",
    "num": 436,
    "bab": 11,
    "babNum": 21,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "バナナ",
    "romaji": "",
    "arti": "Pisang"
  },
  {
    "id": "imj_11_22",
    "num": 437,
    "bab": 11,
    "babNum": 22,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "半年（はんとし）",
    "romaji": "",
    "arti": "Setengah Tahun"
  },
  {
    "id": "imj_11_23",
    "num": 438,
    "bab": 11,
    "babNum": 23,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "ハンバーガー",
    "romaji": "",
    "arti": "Hamburger"
  },
  {
    "id": "imj_11_24",
    "num": 439,
    "bab": 11,
    "babNum": 24,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "ふうとう",
    "romaji": "",
    "arti": "Amplop"
  },
  {
    "id": "imj_11_25",
    "num": 440,
    "bab": 11,
    "babNum": 25,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "みかん",
    "romaji": "",
    "arti": "Jeruk"
  },
  {
    "id": "imj_11_26",
    "num": 441,
    "bab": 11,
    "babNum": 26,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "ミルク",
    "romaji": "",
    "arti": "Milk,Susu Cream"
  },
  {
    "id": "imj_11_27",
    "num": 442,
    "bab": 11,
    "babNum": 27,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "もうすぐ",
    "romaji": "",
    "arti": "Sebentar Lagi"
  },
  {
    "id": "imj_11_28",
    "num": 443,
    "bab": 11,
    "babNum": 28,
    "babTitle": "Jumlah, Keluarga & Pelatihan",
    "jp": "りょうしん",
    "romaji": "",
    "arti": "Orang Tua",
    "image": "assets/images_ai/tekisuto/443.webp"
  },
  {
    "id": "imj_12_1",
    "num": 444,
    "bab": 12,
    "babNum": 1,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "雨（あめ）",
    "romaji": "",
    "arti": "Hujan",
    "image": "assets/images_ai/tekisuto/444.webp"
  },
  {
    "id": "imj_12_2",
    "num": 445,
    "bab": 12,
    "babNum": 2,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "おまつり",
    "romaji": "",
    "arti": "Pesta/Perayaan",
    "image": "assets/images_ai/tekisuto/445.webp"
  },
  {
    "id": "imj_12_3",
    "num": 446,
    "bab": 12,
    "babNum": 3,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "かき",
    "romaji": "",
    "arti": "Kesemek",
    "image": "assets/images_ai/tekisuto/446.webp"
  },
  {
    "id": "imj_12_4",
    "num": 447,
    "bab": 12,
    "babNum": 4,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "きせつ",
    "romaji": "",
    "arti": "Iklim",
    "image": "assets/images_ai/tekisuto/447.webp"
  },
  {
    "id": "imj_12_5",
    "num": 448,
    "bab": 12,
    "babNum": 5,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "きっぷ",
    "romaji": "",
    "arti": "Karcis",
    "image": "assets/images_ai/tekisuto/448.webp"
  },
  {
    "id": "imj_12_6",
    "num": 449,
    "bab": 12,
    "babNum": 6,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "くもり",
    "romaji": "",
    "arti": "Mendung",
    "image": "assets/images_ai/tekisuto/449.webp"
  },
  {
    "id": "imj_12_7",
    "num": 450,
    "bab": 12,
    "babNum": 7,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "けしき",
    "romaji": "",
    "arti": "Pemandangan",
    "image": "assets/images_ai/tekisuto/450.webp"
  },
  {
    "id": "imj_12_8",
    "num": 451,
    "bab": 12,
    "babNum": 8,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "けっこんしき",
    "romaji": "",
    "arti": "Pesta Pernikahan",
    "image": "assets/images_ai/tekisuto/451.webp"
  },
  {
    "id": "imj_12_9",
    "num": 452,
    "bab": 12,
    "babNum": 9,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "ずっと",
    "romaji": "",
    "arti": "Terus",
    "image": "assets/images_ai/tekisuto/452.webp"
  },
  {
    "id": "imj_12_10",
    "num": 453,
    "bab": 12,
    "babNum": 10,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "ちょうみりょう",
    "romaji": "",
    "arti": "Bumbu",
    "image": "assets/images_ai/tekisuto/453.webp"
  },
  {
    "id": "imj_12_11",
    "num": 454,
    "bab": 12,
    "babNum": 11,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "どちら",
    "romaji": "",
    "arti": "Mana",
    "image": "assets/images_ai/tekisuto/454.webp"
  },
  {
    "id": "imj_12_12",
    "num": 455,
    "bab": 12,
    "babNum": 12,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "なし",
    "romaji": "",
    "arti": "Buah Pear",
    "image": "assets/images_ai/tekisuto/455.webp"
  },
  {
    "id": "imj_12_13",
    "num": 456,
    "bab": 12,
    "babNum": 13,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "花火（はなび）",
    "romaji": "",
    "arti": "Kembang Api",
    "image": "assets/images_ai/tekisuto/456.webp"
  },
  {
    "id": "imj_12_14",
    "num": 457,
    "bab": 12,
    "babNum": 14,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "花見（はなみ）",
    "romaji": "",
    "arti": "Melihat Bunga Sakura",
    "image": "assets/images_ai/tekisuto/457.webp"
  },
  {
    "id": "imj_12_15",
    "num": 458,
    "bab": 12,
    "babNum": 15,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "はやい",
    "romaji": "",
    "arti": "Cepat",
    "image": "assets/images_ai/tekisuto/458.webp"
  },
  {
    "id": "imj_12_16",
    "num": 459,
    "bab": 12,
    "babNum": 16,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "べんり",
    "romaji": "",
    "arti": "Praktis",
    "image": "assets/images_ai/tekisuto/459.webp"
  },
  {
    "id": "imj_12_17",
    "num": 460,
    "bab": 12,
    "babNum": 17,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "ホテル",
    "romaji": "",
    "arti": "Hotel",
    "image": "assets/images_ai/tekisuto/460.webp"
  },
  {
    "id": "imj_12_18",
    "num": 461,
    "bab": 12,
    "babNum": 18,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "もみじ",
    "romaji": "",
    "arti": "Pohon Momiji",
    "image": "assets/images_ai/tekisuto/461.webp"
  },
  {
    "id": "imj_12_19",
    "num": 462,
    "bab": 12,
    "babNum": 19,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "やきゅう",
    "romaji": "",
    "arti": "Base Ball",
    "image": "assets/images_ai/tekisuto/462.webp"
  },
  {
    "id": "imj_12_20",
    "num": 463,
    "bab": 12,
    "babNum": 20,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "ラブストーリー",
    "romaji": "",
    "arti": "Cerita Cinta",
    "image": "assets/images_ai/tekisuto/463.webp"
  },
  {
    "id": "imj_12_21",
    "num": 464,
    "bab": 12,
    "babNum": 21,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "ワイン",
    "romaji": "",
    "arti": "Minuman Anggur",
    "image": "assets/images_ai/tekisuto/464.webp"
  },
  {
    "id": "imj_12_22",
    "num": 465,
    "bab": 12,
    "babNum": 22,
    "babTitle": "Musim, Cuaca & Perbandingan",
    "jp": "わかい",
    "romaji": "",
    "arti": "Muda",
    "image": "assets/images_ai/tekisuto/465.webp"
  },
  {
    "id": "imj_13_1",
    "num": 466,
    "bab": 13,
    "babNum": 1,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "うさぎ",
    "romaji": "",
    "arti": "Kelinci",
    "image": "assets/images_ai/tekisuto/466.webp"
  },
  {
    "id": "imj_13_2",
    "num": 467,
    "bab": 13,
    "babNum": 2,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "うんどうします",
    "romaji": "",
    "arti": "Olah Raga",
    "image": "assets/images_ai/tekisuto/467.webp"
  },
  {
    "id": "imj_13_3",
    "num": 468,
    "bab": 13,
    "babNum": 3,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "かえします",
    "romaji": "",
    "arti": "Mengembalikan",
    "image": "assets/images_ai/tekisuto/468.webp"
  },
  {
    "id": "imj_13_4",
    "num": 469,
    "bab": 13,
    "babNum": 4,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "きゅうりょう",
    "romaji": "",
    "arti": "Gaji,Upah",
    "image": "assets/images_ai/tekisuto/469.webp"
  },
  {
    "id": "imj_13_5",
    "num": 470,
    "bab": 13,
    "babNum": 5,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "ごうかくします",
    "romaji": "",
    "arti": "Lulus(Ujian)",
    "image": "assets/images_ai/tekisuto/470.webp"
  },
  {
    "id": "imj_13_6",
    "num": 471,
    "bab": 13,
    "babNum": 6,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "スニーカー",
    "romaji": "",
    "arti": "Sepatu Olah Raga",
    "image": "assets/images_ai/tekisuto/471.webp"
  },
  {
    "id": "imj_13_7",
    "num": 472,
    "bab": 13,
    "babNum": 7,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "スポーツクラブ",
    "romaji": "",
    "arti": "Club Olah Raga",
    "image": "assets/images_ai/tekisuto/472.webp"
  },
  {
    "id": "imj_13_8",
    "num": 473,
    "bab": 13,
    "babNum": 8,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "タイプ",
    "romaji": "",
    "arti": "Tipe/Model",
    "image": "assets/images_ai/tekisuto/473.webp"
  },
  {
    "id": "imj_13_9",
    "num": 474,
    "bab": 13,
    "babNum": 9,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "ちょきんします",
    "romaji": "",
    "arti": "Menabung",
    "image": "assets/images_ai/tekisuto/474.webp"
  },
  {
    "id": "imj_13_10",
    "num": 475,
    "bab": 13,
    "babNum": 10,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "つかれます",
    "romaji": "",
    "arti": "Capai",
    "image": "assets/images_ai/tekisuto/475.webp"
  },
  {
    "id": "imj_13_11",
    "num": 476,
    "bab": 13,
    "babNum": 11,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "とうろくします",
    "romaji": "",
    "arti": "Mendaftarkan/Registrasi",
    "image": "assets/images_ai/tekisuto/476.webp"
  },
  {
    "id": "imj_13_12",
    "num": 477,
    "bab": 13,
    "babNum": 12,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "どこか",
    "romaji": "",
    "arti": "Dimana Sesuatu(Tempat)"
  },
  {
    "id": "imj_13_13",
    "num": 478,
    "bab": 13,
    "babNum": 13,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "何（なに）か",
    "romaji": "",
    "arti": "Sesuatu(Benda)"
  },
  {
    "id": "imj_13_14",
    "num": 479,
    "bab": 13,
    "babNum": 14,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "ほしい",
    "romaji": "",
    "arti": "Ingin"
  },
  {
    "id": "imj_13_15",
    "num": 480,
    "bab": 13,
    "babNum": 15,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "むかえます",
    "romaji": "",
    "arti": "Menjemput"
  },
  {
    "id": "imj_13_16",
    "num": 481,
    "bab": 13,
    "babNum": 16,
    "babTitle": "Keinginan & Aktivitas",
    "jp": "ようせつ",
    "romaji": "",
    "arti": "Las/Pengelasan"
  },
  {
    "id": "imj_14_1",
    "num": 482,
    "bab": 14,
    "babNum": 1,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "言（い）います",
    "romaji": "",
    "arti": "Berkata"
  },
  {
    "id": "imj_14_2",
    "num": 483,
    "bab": 14,
    "babNum": 2,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "いっしょうけんめい",
    "romaji": "",
    "arti": "Sungguh-sungguh"
  },
  {
    "id": "imj_14_3",
    "num": 484,
    "bab": 14,
    "babNum": 3,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "いむしつ",
    "romaji": "",
    "arti": "Balai Pengobatan/klinik"
  },
  {
    "id": "imj_14_4",
    "num": 485,
    "bab": 14,
    "babNum": 4,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "エアコン",
    "romaji": "",
    "arti": "Air Conditioner/Pendingin Ruangan"
  },
  {
    "id": "imj_14_5",
    "num": 486,
    "bab": 14,
    "babNum": 5,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "おくさん",
    "romaji": "",
    "arti": "Istri"
  },
  {
    "id": "imj_14_6",
    "num": 487,
    "bab": 14,
    "babNum": 6,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "おぼえます",
    "romaji": "",
    "arti": "Ingat"
  },
  {
    "id": "imj_14_7",
    "num": 488,
    "bab": 14,
    "babNum": 7,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "かど",
    "romaji": "",
    "arti": "Belokan"
  },
  {
    "id": "imj_14_8",
    "num": 489,
    "bab": 14,
    "babNum": 8,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "きっさてん",
    "romaji": "",
    "arti": "Café/Kedai Minum"
  },
  {
    "id": "imj_14_9",
    "num": 490,
    "bab": 14,
    "babNum": 9,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "きゅうきゅうしゃ",
    "romaji": "",
    "arti": "Ambulance"
  },
  {
    "id": "imj_14_10",
    "num": 491,
    "bab": 14,
    "babNum": 10,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "空（くう）こう",
    "romaji": "",
    "arti": "Bandara"
  },
  {
    "id": "imj_14_11",
    "num": 492,
    "bab": 14,
    "babNum": 11,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "けっこうです",
    "romaji": "",
    "arti": "Cukup"
  },
  {
    "id": "imj_14_12",
    "num": 493,
    "bab": 14,
    "babNum": 12,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "さぎょうふく",
    "romaji": "",
    "arti": "Pakaian Kerja"
  },
  {
    "id": "imj_14_13",
    "num": 494,
    "bab": 14,
    "babNum": 13,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "しお",
    "romaji": "",
    "arti": "Garam"
  },
  {
    "id": "imj_14_14",
    "num": 495,
    "bab": 14,
    "babNum": 14,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "しょうらい",
    "romaji": "",
    "arti": "Masa Depan"
  },
  {
    "id": "imj_14_15",
    "num": 496,
    "bab": 14,
    "babNum": 15,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "スキーします",
    "romaji": "",
    "arti": "Bermain Sky"
  },
  {
    "id": "imj_14_16",
    "num": 497,
    "bab": 14,
    "babNum": 16,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "スケートします",
    "romaji": "",
    "arti": "Bermain Skate Board"
  },
  {
    "id": "imj_14_17",
    "num": 498,
    "bab": 14,
    "babNum": 17,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "せつめいします",
    "romaji": "",
    "arti": "Menerangkan"
  },
  {
    "id": "imj_14_18",
    "num": 499,
    "bab": 14,
    "babNum": 18,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "ちず",
    "romaji": "",
    "arti": "Peta"
  },
  {
    "id": "imj_14_19",
    "num": 500,
    "bab": 14,
    "babNum": 19,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "ちゅうりんじょう",
    "romaji": "",
    "arti": "Tempat parkir Sepeda"
  },
  {
    "id": "imj_14_20",
    "num": 501,
    "bab": 14,
    "babNum": 20,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "ちょうれい",
    "romaji": "",
    "arti": "Apel Pagi"
  },
  {
    "id": "imj_14_21",
    "num": 502,
    "bab": 14,
    "babNum": 21,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "つかいかた",
    "romaji": "",
    "arti": "Cara Memakai"
  },
  {
    "id": "imj_14_22",
    "num": 503,
    "bab": 14,
    "babNum": 22,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "つま",
    "romaji": "",
    "arti": "Istri"
  },
  {
    "id": "imj_14_23",
    "num": 504,
    "bab": 14,
    "babNum": 23,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "手（て）つだいます",
    "romaji": "",
    "arti": "Membantu"
  },
  {
    "id": "imj_14_24",
    "num": 505,
    "bab": 14,
    "babNum": 24,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "とび",
    "romaji": "",
    "arti": "Mendirikan Perancah Bangunan"
  },
  {
    "id": "imj_14_25",
    "num": 506,
    "bab": 14,
    "babNum": 25,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "のうき",
    "romaji": "",
    "arti": "Batas Waktu"
  },
  {
    "id": "imj_14_26",
    "num": 507,
    "bab": 14,
    "babNum": 26,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "パスポート",
    "romaji": "",
    "arti": "Paspor"
  },
  {
    "id": "imj_14_27",
    "num": 508,
    "bab": 14,
    "babNum": 27,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "話（はな）します",
    "romaji": "",
    "arti": "Berbicara"
  },
  {
    "id": "imj_14_28",
    "num": 509,
    "bab": 14,
    "babNum": 28,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "プール",
    "romaji": "",
    "arti": "Kolam Renang"
  },
  {
    "id": "imj_14_29",
    "num": 510,
    "bab": 14,
    "babNum": 29,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "ふります",
    "romaji": "",
    "arti": "Turun Hujan"
  },
  {
    "id": "imj_14_30",
    "num": 511,
    "bab": 14,
    "babNum": 30,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "まがります",
    "romaji": "",
    "arti": "Membelok"
  },
  {
    "id": "imj_14_31",
    "num": 512,
    "bab": 14,
    "babNum": 31,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "まちます",
    "romaji": "",
    "arti": "Menunggu"
  },
  {
    "id": "imj_14_32",
    "num": 513,
    "bab": 14,
    "babNum": 32,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "むすこ",
    "romaji": "",
    "arti": "Anak Laki-laki"
  },
  {
    "id": "imj_14_33",
    "num": 514,
    "bab": 14,
    "babNum": 33,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "もちます",
    "romaji": "",
    "arti": "Membawa"
  },
  {
    "id": "imj_14_34",
    "num": 515,
    "bab": 14,
    "babNum": 34,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "ゆっくり",
    "romaji": "",
    "arti": "Pelan-pelan"
  },
  {
    "id": "imj_14_35",
    "num": 516,
    "bab": 14,
    "babNum": 35,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "よびます",
    "romaji": "",
    "arti": "Memanggil"
  },
  {
    "id": "imj_14_36",
    "num": 517,
    "bab": 14,
    "babNum": 36,
    "babTitle": "Permintaan, Arah & Pekerjaan",
    "jp": "ロッカールーム",
    "romaji": "",
    "arti": "Ruang Locker"
  },
  {
    "id": "imj_15_1",
    "num": 518,
    "bab": 15,
    "babNum": 1,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "あけます",
    "romaji": "",
    "arti": "Membuka"
  },
  {
    "id": "imj_15_2",
    "num": 519,
    "bab": 15,
    "babNum": 2,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "あつまります",
    "romaji": "",
    "arti": "Berkumpul"
  },
  {
    "id": "imj_15_3",
    "num": 520,
    "bab": 15,
    "babNum": 3,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "後（あと）で",
    "romaji": "",
    "arti": "Nanti"
  },
  {
    "id": "imj_15_4",
    "num": 521,
    "bab": 15,
    "babNum": 4,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "アパート",
    "romaji": "",
    "arti": "Apartemen"
  },
  {
    "id": "imj_15_5",
    "num": 522,
    "bab": 15,
    "babNum": 5,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "入口（いりぐち）",
    "romaji": "",
    "arti": "Pintu Masuk"
  },
  {
    "id": "imj_15_6",
    "num": 523,
    "bab": 15,
    "babNum": 6,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "いしゃ",
    "romaji": "",
    "arti": "Dokter"
  },
  {
    "id": "imj_15_7",
    "num": 524,
    "bab": 15,
    "babNum": 7,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "いろいろな",
    "romaji": "",
    "arti": "Macam-macam"
  },
  {
    "id": "imj_15_8",
    "num": 525,
    "bab": 15,
    "babNum": 8,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "うたいます",
    "romaji": "",
    "arti": "Bernyanyi/Menyanyi"
  },
  {
    "id": "imj_15_9",
    "num": 526,
    "bab": 15,
    "babNum": 9,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "うります",
    "romaji": "",
    "arti": "Menjual"
  },
  {
    "id": "imj_15_10",
    "num": 527,
    "bab": 15,
    "babNum": 10,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "え",
    "romaji": "",
    "arti": "Gambar/Lukisan"
  },
  {
    "id": "imj_15_11",
    "num": 528,
    "bab": 15,
    "babNum": 11,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "エンジニア",
    "romaji": "",
    "arti": "Teknisi/Ahli mesin"
  },
  {
    "id": "imj_15_12",
    "num": 529,
    "bab": 15,
    "babNum": 12,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "大（おお）ぜい",
    "romaji": "",
    "arti": "Banyak Orang"
  },
  {
    "id": "imj_15_13",
    "num": 530,
    "bab": 15,
    "babNum": 13,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "おかし",
    "romaji": "",
    "arti": "Kue/Makanan Kecil"
  },
  {
    "id": "imj_15_14",
    "num": 531,
    "bab": 15,
    "babNum": 14,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "おきます",
    "romaji": "",
    "arti": "Meletakan"
  },
  {
    "id": "imj_15_15",
    "num": 532,
    "bab": 15,
    "babNum": 15,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "外国（がいこく）",
    "romaji": "",
    "arti": "Luar Negeri"
  },
  {
    "id": "imj_15_16",
    "num": 533,
    "bab": 15,
    "babNum": 16,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "かまいません",
    "romaji": "",
    "arti": "Tidak Apa-apa"
  },
  {
    "id": "imj_15_17",
    "num": 534,
    "bab": 15,
    "babNum": 17,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "きそく",
    "romaji": "",
    "arti": "Peraturan"
  },
  {
    "id": "imj_15_18",
    "num": 535,
    "bab": 15,
    "babNum": 18,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "きます",
    "romaji": "",
    "arti": "Datang"
  },
  {
    "id": "imj_15_19",
    "num": 536,
    "bab": 15,
    "babNum": 19,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "けっこんします",
    "romaji": "",
    "arti": "Menikah"
  },
  {
    "id": "imj_15_20",
    "num": 537,
    "bab": 15,
    "babNum": 20,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "高校生（こうこうせい）",
    "romaji": "",
    "arti": "siswa sma/smu"
  },
  {
    "id": "imj_15_21",
    "num": 538,
    "bab": 15,
    "babNum": 21,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "こえ",
    "romaji": "",
    "arti": "Suara"
  },
  {
    "id": "imj_15_22",
    "num": 539,
    "bab": 15,
    "babNum": 22,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "コップ",
    "romaji": "",
    "arti": "Cangkir"
  },
  {
    "id": "imj_15_23",
    "num": 540,
    "bab": 15,
    "babNum": 23,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "コンピューター",
    "romaji": "",
    "arti": "Komputer"
  },
  {
    "id": "imj_15_24",
    "num": 541,
    "bab": 15,
    "babNum": 24,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "さき",
    "romaji": "",
    "arti": "Duluan/Lebih dulu"
  },
  {
    "id": "imj_15_25",
    "num": 542,
    "bab": 15,
    "babNum": 25,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "さわります",
    "romaji": "",
    "arti": "Menyentuh"
  },
  {
    "id": "imj_15_26",
    "num": 543,
    "bab": 15,
    "babNum": 26,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "時間（じかん）",
    "romaji": "",
    "arti": "Waktu"
  },
  {
    "id": "imj_15_27",
    "num": 544,
    "bab": 15,
    "babNum": 27,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "しつもんします",
    "romaji": "",
    "arti": "Bertanya"
  },
  {
    "id": "imj_15_28",
    "num": 545,
    "bab": 15,
    "babNum": 28,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "しめます",
    "romaji": "",
    "arti": "Menutup"
  },
  {
    "id": "imj_15_29",
    "num": 546,
    "bab": 15,
    "babNum": 29,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "じゅうしょ",
    "romaji": "",
    "arti": "Alamat"
  },
  {
    "id": "imj_15_30",
    "num": 547,
    "bab": 15,
    "babNum": 30,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "小学校（しょうがっこう）",
    "romaji": "",
    "arti": "SD"
  },
  {
    "id": "imj_15_31",
    "num": 548,
    "bab": 15,
    "babNum": 31,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "しります",
    "romaji": "",
    "arti": "Kenal/Tahu"
  },
  {
    "id": "imj_15_32",
    "num": 549,
    "bab": 15,
    "babNum": 32,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "すみます",
    "romaji": "",
    "arti": "Tinggal"
  },
  {
    "id": "imj_15_33",
    "num": 550,
    "bab": 15,
    "babNum": 33,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "せつめい書（しょ）",
    "romaji": "",
    "arti": "Buku Panduan/Buku Penjelasan"
  },
  {
    "id": "imj_15_34",
    "num": 551,
    "bab": 15,
    "babNum": 34,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "たいへん",
    "romaji": "",
    "arti": "Sangat/Berat"
  },
  {
    "id": "imj_15_35",
    "num": 552,
    "bab": 15,
    "babNum": 35,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "たとえば",
    "romaji": "",
    "arti": "Contoh/Seperti"
  },
  {
    "id": "imj_15_36",
    "num": 553,
    "bab": 15,
    "babNum": 36,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "中学校（ちゅうがっこう）",
    "romaji": "",
    "arti": "SMP"
  },
  {
    "id": "imj_15_37",
    "num": 554,
    "bab": 15,
    "babNum": 37,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "つとめます",
    "romaji": "",
    "arti": "Bekerja"
  },
  {
    "id": "imj_15_38",
    "num": 555,
    "bab": 15,
    "babNum": 38,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "手（て）ぶくろ",
    "romaji": "",
    "arti": "Sarung Tangan"
  },
  {
    "id": "imj_15_39",
    "num": 556,
    "bab": 15,
    "babNum": 39,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "出（で）ます",
    "romaji": "",
    "arti": "Keluar"
  },
  {
    "id": "imj_15_40",
    "num": 557,
    "bab": 15,
    "babNum": 40,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "出口（でぐち）",
    "romaji": "",
    "arti": "Pintu Keluar"
  },
  {
    "id": "imj_15_41",
    "num": 558,
    "bab": 15,
    "babNum": 41,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "ドア",
    "romaji": "",
    "arti": "Pintu"
  },
  {
    "id": "imj_15_42",
    "num": 559,
    "bab": 15,
    "babNum": 42,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "とおります",
    "romaji": "",
    "arti": "Lewat/Melewati"
  },
  {
    "id": "imj_15_43",
    "num": 560,
    "bab": 15,
    "babNum": 43,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "長（なが）い",
    "romaji": "",
    "arti": "Panjang"
  },
  {
    "id": "imj_15_44",
    "num": 561,
    "bab": 15,
    "babNum": 44,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "にもつ",
    "romaji": "",
    "arti": "Barang"
  },
  {
    "id": "imj_15_45",
    "num": 562,
    "bab": 15,
    "babNum": 45,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "入（はい）ります",
    "romaji": "",
    "arti": "Masuk"
  },
  {
    "id": "imj_15_46",
    "num": 563,
    "bab": 15,
    "babNum": 46,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "はきます",
    "romaji": "",
    "arti": "Memakai(Celana,Sepatu,Kaos Kaki,dll)"
  },
  {
    "id": "imj_15_47",
    "num": 564,
    "bab": 15,
    "babNum": 47,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "はん長（ちょう）",
    "romaji": "",
    "arti": "Ketua Group/Ketua Kelompok/Ketua Regu"
  },
  {
    "id": "imj_15_48",
    "num": 565,
    "bab": 15,
    "babNum": 48,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "びじゅつかん",
    "romaji": "",
    "arti": "Gedung Kesenian"
  },
  {
    "id": "imj_15_49",
    "num": 566,
    "bab": 15,
    "babNum": 49,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "左（ひだり）がわ",
    "romaji": "",
    "arti": "Sebelah Kiri"
  },
  {
    "id": "imj_15_50",
    "num": 567,
    "bab": 15,
    "babNum": 50,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "ふとい",
    "romaji": "",
    "arti": "Gemuk"
  },
  {
    "id": "imj_15_51",
    "num": 568,
    "bab": 15,
    "babNum": 51,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "ほそい",
    "romaji": "",
    "arti": "Kurus,Ramping"
  },
  {
    "id": "imj_15_52",
    "num": 569,
    "bab": 15,
    "babNum": 52,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "右（みぎ）がわ",
    "romaji": "",
    "arti": "Sebelah Kanan"
  },
  {
    "id": "imj_15_53",
    "num": 570,
    "bab": 15,
    "babNum": 53,
    "babTitle": "Aturan, Tempat & Ciri",
    "jp": "ワイヤー",
    "romaji": "",
    "arti": "Kawat"
  },
  {
    "id": "imj_16_1",
    "num": 571,
    "bab": 16,
    "babNum": 1,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "上（あ）げます",
    "romaji": "",
    "arti": "Mengangkat"
  },
  {
    "id": "imj_16_2",
    "num": 572,
    "bab": 16,
    "babNum": 2,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "あたまがいいです",
    "romaji": "",
    "arti": "Pintar/Pandai"
  },
  {
    "id": "imj_16_3",
    "num": 573,
    "bab": 16,
    "babNum": 3,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "後（あと）かたづけ",
    "romaji": "",
    "arti": "Membereskan kembali/Merapihkan kembali"
  },
  {
    "id": "imj_16_4",
    "num": 574,
    "bab": 16,
    "babNum": 4,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "あびます",
    "romaji": "",
    "arti": "Mandi"
  },
  {
    "id": "imj_16_5",
    "num": 575,
    "bab": 16,
    "babNum": 5,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "あらいます",
    "romaji": "",
    "arti": "Mencuci"
  },
  {
    "id": "imj_16_6",
    "num": 576,
    "bab": 16,
    "babNum": 6,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "いろ",
    "romaji": "",
    "arti": "Warna"
  },
  {
    "id": "imj_16_7",
    "num": 577,
    "bab": 16,
    "babNum": 7,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "おふろ",
    "romaji": "",
    "arti": "Kamar Mandi"
  },
  {
    "id": "imj_16_8",
    "num": 578,
    "bab": 16,
    "babNum": 8,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "おります",
    "romaji": "",
    "arti": "Turun"
  },
  {
    "id": "imj_16_9",
    "num": 579,
    "bab": 16,
    "babNum": 9,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "買（か）いものします",
    "romaji": "",
    "arti": "Berbelanja"
  },
  {
    "id": "imj_16_10",
    "num": 580,
    "bab": 16,
    "babNum": 10,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "カーテン",
    "romaji": "",
    "arti": "Tirai/Gorden"
  },
  {
    "id": "imj_16_11",
    "num": 581,
    "bab": 16,
    "babNum": 11,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "かお",
    "romaji": "",
    "arti": "Muka/Wajah"
  },
  {
    "id": "imj_16_12",
    "num": 582,
    "bab": 16,
    "babNum": 12,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "かがみ",
    "romaji": "",
    "arti": "Cermin"
  },
  {
    "id": "imj_16_13",
    "num": 583,
    "bab": 16,
    "babNum": 13,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "かぎをかけます",
    "romaji": "",
    "arti": "Mengunci"
  },
  {
    "id": "imj_16_14",
    "num": 584,
    "bab": 16,
    "babNum": 14,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "確認（かくにん）します",
    "romaji": "",
    "arti": "Menegaskan Kembali"
  },
  {
    "id": "imj_16_15",
    "num": 585,
    "bab": 16,
    "babNum": 15,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "かみ",
    "romaji": "",
    "arti": "Kertas"
  },
  {
    "id": "imj_16_16",
    "num": 586,
    "bab": 16,
    "babNum": 16,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "カレーライス",
    "romaji": "",
    "arti": "Nasi Kare"
  },
  {
    "id": "imj_16_17",
    "num": 587,
    "bab": 16,
    "babNum": 17,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "危険（きけん）",
    "romaji": "",
    "arti": "Bahaya"
  },
  {
    "id": "imj_16_18",
    "num": 588,
    "bab": 16,
    "babNum": 18,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "ケーキ",
    "romaji": "",
    "arti": "Kue tart"
  },
  {
    "id": "imj_16_19",
    "num": 589,
    "bab": 16,
    "babNum": 19,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "子（こ）ども",
    "romaji": "",
    "arti": "Anak-anak"
  },
  {
    "id": "imj_16_20",
    "num": 590,
    "bab": 16,
    "babNum": 20,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "さんぽします",
    "romaji": "",
    "arti": "Jalan-jalan"
  },
  {
    "id": "imj_16_21",
    "num": 591,
    "bab": 16,
    "babNum": 21,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "じっしゅうします",
    "romaji": "",
    "arti": "Praktek"
  },
  {
    "id": "imj_16_22",
    "num": 592,
    "bab": 16,
    "babNum": 22,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "シャワー",
    "romaji": "",
    "arti": "Shower"
  },
  {
    "id": "imj_16_23",
    "num": 593,
    "bab": 16,
    "babNum": 23,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "じゅんびします",
    "romaji": "",
    "arti": "Mempersiapkan"
  },
  {
    "id": "imj_16_24",
    "num": 594,
    "bab": 16,
    "babNum": 24,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "じょうぶ",
    "romaji": "",
    "arti": "Kuat"
  },
  {
    "id": "imj_16_25",
    "num": 595,
    "bab": 16,
    "babNum": 25,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "せまい",
    "romaji": "",
    "arti": "Sempit"
  },
  {
    "id": "imj_16_26",
    "num": 596,
    "bab": 16,
    "babNum": 26,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "そります",
    "romaji": "",
    "arti": "Mencukur(Kumis,jenggot)"
  },
  {
    "id": "imj_16_27",
    "num": 597,
    "bab": 16,
    "babNum": 27,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "ダンス",
    "romaji": "",
    "arti": "Dansa"
  },
  {
    "id": "imj_16_28",
    "num": 598,
    "bab": 16,
    "babNum": 28,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "電話（でんわ）をかけます",
    "romaji": "",
    "arti": "Menelpon"
  },
  {
    "id": "imj_16_29",
    "num": 599,
    "bab": 16,
    "babNum": 29,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "どうぐ",
    "romaji": "",
    "arti": "Alat"
  },
  {
    "id": "imj_16_30",
    "num": 600,
    "bab": 16,
    "babNum": 30,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "なおします",
    "romaji": "",
    "arti": "Memperbaiki"
  },
  {
    "id": "imj_16_31",
    "num": 601,
    "bab": 16,
    "babNum": 31,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "人（にん）ぎょう",
    "romaji": "",
    "arti": "Boneka"
  },
  {
    "id": "imj_16_32",
    "num": 602,
    "bab": 16,
    "babNum": 32,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "のりかえます",
    "romaji": "",
    "arti": "Ganti Kendaraan"
  },
  {
    "id": "imj_16_33",
    "num": 603,
    "bab": 16,
    "babNum": 33,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "のります",
    "romaji": "",
    "arti": "Naik"
  },
  {
    "id": "imj_16_34",
    "num": 604,
    "bab": 16,
    "babNum": 34,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "バスてい",
    "romaji": "",
    "arti": "Halte bis"
  },
  {
    "id": "imj_16_35",
    "num": 605,
    "bab": 16,
    "babNum": 35,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "はな",
    "romaji": "",
    "arti": "Hidung"
  },
  {
    "id": "imj_16_36",
    "num": 606,
    "bab": 16,
    "babNum": 36,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "ひげ",
    "romaji": "",
    "arti": "Kumis/Jenggot"
  },
  {
    "id": "imj_16_37",
    "num": 607,
    "bab": 16,
    "babNum": 37,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "びょう気（き）",
    "romaji": "",
    "arti": "Sakit"
  },
  {
    "id": "imj_16_38",
    "num": 608,
    "bab": 16,
    "babNum": 38,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "ひらきます",
    "romaji": "",
    "arti": "Membuka(buku,kamus)"
  },
  {
    "id": "imj_16_39",
    "num": 609,
    "bab": 16,
    "babNum": 39,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "ふべん",
    "romaji": "",
    "arti": "Tidak praktis"
  },
  {
    "id": "imj_16_40",
    "num": 610,
    "bab": 16,
    "babNum": 40,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "べんとう",
    "romaji": "",
    "arti": "Bekal Makanan"
  },
  {
    "id": "imj_16_41",
    "num": 611,
    "bab": 16,
    "babNum": 41,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "ほうこくします",
    "romaji": "",
    "arti": "Melapor"
  },
  {
    "id": "imj_16_42",
    "num": 612,
    "bab": 16,
    "babNum": 42,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "マイク",
    "romaji": "",
    "arti": "Mikrophone"
  },
  {
    "id": "imj_16_43",
    "num": 613,
    "bab": 16,
    "babNum": 43,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "みがきます",
    "romaji": "",
    "arti": "Menggosok"
  },
  {
    "id": "imj_16_44",
    "num": 614,
    "bab": 16,
    "babNum": 44,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "道（みち）",
    "romaji": "",
    "arti": "Jalan"
  },
  {
    "id": "imj_16_45",
    "num": 615,
    "bab": 16,
    "babNum": 45,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "目（め）",
    "romaji": "",
    "arti": "Mata"
  },
  {
    "id": "imj_16_46",
    "num": 616,
    "bab": 16,
    "babNum": 46,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "めがねをかけます",
    "romaji": "",
    "arti": "Memakai Kaca Mata"
  },
  {
    "id": "imj_16_47",
    "num": 617,
    "bab": 16,
    "babNum": 47,
    "babTitle": "Urutan Kegiatan & Kebersihan",
    "jp": "わたります",
    "romaji": "",
    "arti": "Menyeberang"
  },
  {
    "id": "imj_17_1",
    "num": 618,
    "bab": 17,
    "babNum": 1,
    "babTitle": "Larangan & Keselamatan",
    "jp": "あぶない",
    "romaji": "",
    "arti": "Bahaya"
  },
  {
    "id": "imj_17_2",
    "num": 619,
    "bab": 17,
    "babNum": 2,
    "babTitle": "Larangan & Keselamatan",
    "jp": "カード",
    "romaji": "",
    "arti": "Kartu"
  },
  {
    "id": "imj_17_3",
    "num": 620,
    "bab": 17,
    "babNum": 3,
    "babTitle": "Larangan & Keselamatan",
    "jp": "かいとうようし",
    "romaji": "",
    "arti": "Lembar Jawaban"
  },
  {
    "id": "imj_17_4",
    "num": 621,
    "bab": 17,
    "babNum": 4,
    "babTitle": "Larangan & Keselamatan",
    "jp": "火気厳禁（かきげんきん）",
    "romaji": "",
    "arti": "Larangan Menyalakan Api"
  },
  {
    "id": "imj_17_5",
    "num": 622,
    "bab": 17,
    "babNum": 5,
    "babTitle": "Larangan & Keselamatan",
    "jp": "かぶります",
    "romaji": "",
    "arti": "Memakai(Topi,dll)"
  },
  {
    "id": "imj_17_6",
    "num": 623,
    "bab": 17,
    "babNum": 6,
    "babTitle": "Larangan & Keselamatan",
    "jp": "きっ手（て）",
    "romaji": "",
    "arti": "Perangko"
  },
  {
    "id": "imj_17_7",
    "num": 624,
    "bab": 17,
    "babNum": 7,
    "babTitle": "Larangan & Keselamatan",
    "jp": "禁煙（きんえん）",
    "romaji": "",
    "arti": "Dilarang Merokok"
  },
  {
    "id": "imj_17_8",
    "num": 625,
    "bab": 17,
    "babNum": 8,
    "babTitle": "Larangan & Keselamatan",
    "jp": "禁止（きんし）",
    "romaji": "",
    "arti": "Larangan"
  },
  {
    "id": "imj_17_9",
    "num": 626,
    "bab": 17,
    "babNum": 9,
    "babTitle": "Larangan & Keselamatan",
    "jp": "こと",
    "romaji": "",
    "arti": "Hal,sesuatu"
  },
  {
    "id": "imj_17_10",
    "num": 627,
    "bab": 17,
    "babNum": 10,
    "babTitle": "Larangan & Keselamatan",
    "jp": "さとう",
    "romaji": "",
    "arti": "Gula"
  },
  {
    "id": "imj_17_11",
    "num": 628,
    "bab": 17,
    "babNum": 11,
    "babTitle": "Larangan & Keselamatan",
    "jp": "ざんぎょうします",
    "romaji": "",
    "arti": "Kerja Lembur"
  },
  {
    "id": "imj_17_12",
    "num": 629,
    "bab": 17,
    "babNum": 12,
    "babTitle": "Larangan & Keselamatan",
    "jp": "じぶん",
    "romaji": "",
    "arti": "Diri sendiri"
  },
  {
    "id": "imj_17_13",
    "num": 630,
    "bab": 17,
    "babNum": 13,
    "babTitle": "Larangan & Keselamatan",
    "jp": "しまいます",
    "romaji": "",
    "arti": "Menyimpan ditempat semula"
  },
  {
    "id": "imj_17_14",
    "num": 631,
    "bab": 17,
    "babNum": 14,
    "babTitle": "Larangan & Keselamatan",
    "jp": "しんごう",
    "romaji": "",
    "arti": "Lampu Rambu-rambu Lalu Lintas"
  },
  {
    "id": "imj_17_15",
    "num": 632,
    "bab": 17,
    "babNum": 15,
    "babTitle": "Larangan & Keselamatan",
    "jp": "しんぱいします",
    "romaji": "",
    "arti": "Khawatir"
  },
  {
    "id": "imj_17_16",
    "num": 633,
    "bab": 17,
    "babNum": 16,
    "babTitle": "Larangan & Keselamatan",
    "jp": "スイッチ",
    "romaji": "",
    "arti": "Saklar"
  },
  {
    "id": "imj_17_17",
    "num": 634,
    "bab": 17,
    "babNum": 17,
    "babTitle": "Larangan & Keselamatan",
    "jp": "たいせつ",
    "romaji": "",
    "arti": "Penting"
  },
  {
    "id": "imj_17_18",
    "num": 635,
    "bab": 17,
    "babNum": 18,
    "babTitle": "Larangan & Keselamatan",
    "jp": "たいそうします",
    "romaji": "",
    "arti": "Senam"
  },
  {
    "id": "imj_17_19",
    "num": 636,
    "bab": 17,
    "babNum": 19,
    "babTitle": "Larangan & Keselamatan",
    "jp": "立入禁止（たちいりきんし）",
    "romaji": "",
    "arti": "Dilarang Masuk"
  },
  {
    "id": "imj_17_20",
    "num": 637,
    "bab": 17,
    "babNum": 20,
    "babTitle": "Larangan & Keselamatan",
    "jp": "立（た）ちます",
    "romaji": "",
    "arti": "Berdiri"
  },
  {
    "id": "imj_17_21",
    "num": 638,
    "bab": 17,
    "babNum": 21,
    "babTitle": "Larangan & Keselamatan",
    "jp": "つくります",
    "romaji": "",
    "arti": "Membuat"
  },
  {
    "id": "imj_17_22",
    "num": 639,
    "bab": 17,
    "babNum": 22,
    "babTitle": "Larangan & Keselamatan",
    "jp": "電話（でんわ）ばんごう",
    "romaji": "",
    "arti": "Nomor telepon"
  },
  {
    "id": "imj_17_23",
    "num": 640,
    "bab": 17,
    "babNum": 23,
    "babTitle": "Larangan & Keselamatan",
    "jp": "とまります",
    "romaji": "",
    "arti": "Berhenti/Menginap"
  },
  {
    "id": "imj_17_24",
    "num": 641,
    "bab": 17,
    "babNum": 24,
    "babTitle": "Larangan & Keselamatan",
    "jp": "なります",
    "romaji": "",
    "arti": "Menjadi"
  },
  {
    "id": "imj_17_25",
    "num": 642,
    "bab": 17,
    "babNum": 25,
    "babTitle": "Larangan & Keselamatan",
    "jp": "何（なん）でも",
    "romaji": "",
    "arti": "Apa Saja/Apa pun"
  },
  {
    "id": "imj_17_26",
    "num": 643,
    "bab": 17,
    "babNum": 26,
    "babTitle": "Larangan & Keselamatan",
    "jp": "にっき",
    "romaji": "",
    "arti": "Buku Catatan Harian"
  },
  {
    "id": "imj_17_27",
    "num": 644,
    "bab": 17,
    "babNum": 27,
    "babTitle": "Larangan & Keselamatan",
    "jp": "ぬぎます",
    "romaji": "",
    "arti": "Membuka Pakaian"
  },
  {
    "id": "imj_17_28",
    "num": 645,
    "bab": 17,
    "babNum": 28,
    "babTitle": "Larangan & Keselamatan",
    "jp": "はしります",
    "romaji": "",
    "arti": "Berlari"
  },
  {
    "id": "imj_17_29",
    "num": 646,
    "bab": 17,
    "babNum": 29,
    "babTitle": "Larangan & Keselamatan",
    "jp": "はらいます",
    "romaji": "",
    "arti": "Membayar"
  },
  {
    "id": "imj_17_30",
    "num": 647,
    "bab": 17,
    "babNum": 30,
    "babTitle": "Larangan & Keselamatan",
    "jp": "ばんごうじゅん",
    "romaji": "",
    "arti": "Nomor Urut"
  },
  {
    "id": "imj_17_31",
    "num": 648,
    "bab": 17,
    "babNum": 31,
    "babTitle": "Larangan & Keselamatan",
    "jp": "火（ひ）",
    "romaji": "",
    "arti": "Api"
  },
  {
    "id": "imj_17_32",
    "num": 649,
    "bab": 17,
    "babNum": 32,
    "babTitle": "Larangan & Keselamatan",
    "jp": "ベルトコンベヤー",
    "romaji": "",
    "arti": "Ban berjalan/Conveyor"
  },
  {
    "id": "imj_17_33",
    "num": 650,
    "bab": 17,
    "babNum": 33,
    "babTitle": "Larangan & Keselamatan",
    "jp": "ヘルメット",
    "romaji": "",
    "arti": "Helm"
  },
  {
    "id": "imj_17_34",
    "num": 651,
    "bab": 17,
    "babNum": 34,
    "babTitle": "Larangan & Keselamatan",
    "jp": "ペンケース",
    "romaji": "",
    "arti": "Tempat pensil/Kotak Tempat Pensil"
  },
  {
    "id": "imj_17_35",
    "num": 652,
    "bab": 17,
    "babNum": 35,
    "babTitle": "Larangan & Keselamatan",
    "jp": "ほかの",
    "romaji": "",
    "arti": "Yang lain"
  },
  {
    "id": "imj_17_36",
    "num": 653,
    "bab": 17,
    "babNum": 36,
    "babTitle": "Larangan & Keselamatan",
    "jp": "保護帽（ほごぼう）",
    "romaji": "",
    "arti": "Pelindung kepala"
  },
  {
    "id": "imj_17_37",
    "num": 654,
    "bab": 17,
    "babNum": 37,
    "babTitle": "Larangan & Keselamatan",
    "jp": "ボタン",
    "romaji": "",
    "arti": "Tombol/kancing"
  },
  {
    "id": "imj_17_38",
    "num": 655,
    "bab": 17,
    "babNum": 38,
    "babTitle": "Larangan & Keselamatan",
    "jp": "まもります",
    "romaji": "",
    "arti": "Mematuhi/Menjaga"
  },
  {
    "id": "imj_17_39",
    "num": 656,
    "bab": 17,
    "babNum": 39,
    "babTitle": "Larangan & Keselamatan",
    "jp": "見（み）せます",
    "romaji": "",
    "arti": "Memperlihatkan"
  },
  {
    "id": "imj_17_40",
    "num": 657,
    "bab": 17,
    "babNum": 40,
    "babTitle": "Larangan & Keselamatan",
    "jp": "みぶんしょうめいしょ",
    "romaji": "",
    "arti": "Kartu Identitas/Ktp"
  },
  {
    "id": "imj_17_41",
    "num": 658,
    "bab": 17,
    "babNum": 41,
    "babTitle": "Larangan & Keselamatan",
    "jp": "よごします",
    "romaji": "",
    "arti": "Mengotori"
  },
  {
    "id": "imj_17_42",
    "num": 659,
    "bab": 17,
    "babNum": 42,
    "babTitle": "Larangan & Keselamatan",
    "jp": "れんらくします",
    "romaji": "",
    "arti": "Menghubungi"
  },
  {
    "id": "imj_17_43",
    "num": 660,
    "bab": 17,
    "babNum": 43,
    "babTitle": "Larangan & Keselamatan",
    "jp": "わすれます",
    "romaji": "",
    "arti": "Lupa"
  },
  {
    "id": "imj_17_44",
    "num": 661,
    "bab": 17,
    "babNum": 44,
    "babTitle": "Larangan & Keselamatan",
    "jp": "わたします",
    "romaji": "",
    "arti": "Menyerahkan"
  },
  {
    "id": "imj_18_1",
    "num": 662,
    "bab": 18,
    "babNum": 1,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "あいさつします",
    "romaji": "",
    "arti": "Menberi salam",
    "image": "assets/images_ai/tekisuto/662.webp"
  },
  {
    "id": "imj_18_2",
    "num": 663,
    "bab": 18,
    "babNum": 2,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "うけます",
    "romaji": "",
    "arti": "Mengikuti",
    "image": "assets/images_ai/tekisuto/663.webp"
  },
  {
    "id": "imj_18_3",
    "num": 664,
    "bab": 18,
    "babNum": 3,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "うんどう会（かい）",
    "romaji": "",
    "arti": "Pertandingan olah raga",
    "image": "assets/images_ai/tekisuto/664.webp"
  },
  {
    "id": "imj_18_4",
    "num": 665,
    "bab": 18,
    "babNum": 4,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "およぎます",
    "romaji": "",
    "arti": "Berenang",
    "image": "assets/images_ai/tekisuto/665.webp"
  },
  {
    "id": "imj_18_5",
    "num": 666,
    "bab": 18,
    "babNum": 5,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "ガス",
    "romaji": "",
    "arti": "Gas",
    "image": "assets/images_ai/tekisuto/666.webp"
  },
  {
    "id": "imj_18_6",
    "num": 667,
    "bab": 18,
    "babNum": 6,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "かならず",
    "romaji": "",
    "arti": "Pasti",
    "image": "assets/images_ai/tekisuto/667.webp"
  },
  {
    "id": "imj_18_7",
    "num": 668,
    "bab": 18,
    "babNum": 7,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "かんがえます",
    "romaji": "",
    "arti": "Berpikir",
    "image": "assets/images_ai/tekisuto/668.webp"
  },
  {
    "id": "imj_18_8",
    "num": 669,
    "bab": 18,
    "babNum": 8,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "きこく",
    "romaji": "",
    "arti": "Pulang ke negara",
    "image": "assets/images_ai/tekisuto/669.webp"
  },
  {
    "id": "imj_18_9",
    "num": 670,
    "bab": 18,
    "babNum": 9,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "ギター",
    "romaji": "",
    "arti": "Gitar",
    "image": "assets/images_ai/tekisuto/670.webp"
  },
  {
    "id": "imj_18_10",
    "num": 671,
    "bab": 18,
    "babNum": 10,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "しゅっぱつ",
    "romaji": "",
    "arti": "Keberangkatan",
    "image": "assets/images_ai/tekisuto/671.webp"
  },
  {
    "id": "imj_18_11",
    "num": 672,
    "bab": 18,
    "babNum": 11,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "しゅみ",
    "romaji": "",
    "arti": "Hobi",
    "image": "assets/images_ai/tekisuto/672.webp"
  },
  {
    "id": "imj_18_12",
    "num": 673,
    "bab": 18,
    "babNum": 12,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "せいせき",
    "romaji": "",
    "arti": "Hasil/Nilai",
    "image": "assets/images_ai/tekisuto/673.webp"
  },
  {
    "id": "imj_18_13",
    "num": 674,
    "bab": 18,
    "babNum": 13,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "大会（たいかい）",
    "romaji": "",
    "arti": "Pertandingan",
    "image": "assets/images_ai/tekisuto/674.webp"
  },
  {
    "id": "imj_18_14",
    "num": 675,
    "bab": 18,
    "babNum": 14,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "ちゃんと",
    "romaji": "",
    "arti": "Dengan tepat",
    "image": "assets/images_ai/tekisuto/675.webp"
  },
  {
    "id": "imj_18_15",
    "num": 676,
    "bab": 18,
    "babNum": 15,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "つり",
    "romaji": "",
    "arti": "Pancing",
    "image": "assets/images_ai/tekisuto/676.webp"
  },
  {
    "id": "imj_18_16",
    "num": 677,
    "bab": 18,
    "babNum": 16,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "手（て）じゅん",
    "romaji": "",
    "arti": "Urutan Proses/Prosedur",
    "image": "assets/images_ai/tekisuto/677.webp"
  },
  {
    "id": "imj_18_17",
    "num": 678,
    "bab": 18,
    "babNum": 17,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "できます",
    "romaji": "",
    "arti": "Bisa/dapat",
    "image": "assets/images_ai/tekisuto/678.webp"
  },
  {
    "id": "imj_18_18",
    "num": 679,
    "bab": 18,
    "babNum": 18,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "点検（てんけん）します",
    "romaji": "",
    "arti": "Memeriksa",
    "image": "assets/images_ai/tekisuto/679.webp"
  },
  {
    "id": "imj_18_19",
    "num": 680,
    "bab": 18,
    "babNum": 19,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "ノックします",
    "romaji": "",
    "arti": "Mengetuk",
    "image": "assets/images_ai/tekisuto/680.webp"
  },
  {
    "id": "imj_18_20",
    "num": 681,
    "bab": 18,
    "babNum": 20,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "ひきます",
    "romaji": "",
    "arti": "Menarik",
    "image": "assets/images_ai/tekisuto/681.webp"
  },
  {
    "id": "imj_18_21",
    "num": 682,
    "bab": 18,
    "babNum": 21,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "ピンポン",
    "romaji": "",
    "arti": "Tenis meja",
    "image": "assets/images_ai/tekisuto/682.webp"
  },
  {
    "id": "imj_18_22",
    "num": 683,
    "bab": 18,
    "babNum": 22,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "ぶんかいします",
    "romaji": "",
    "arti": "Membongkar",
    "image": "assets/images_ai/tekisuto/683.webp"
  },
  {
    "id": "imj_18_23",
    "num": 684,
    "bab": 18,
    "babNum": 23,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "ボーリング",
    "romaji": "",
    "arti": "Bowling",
    "image": "assets/images_ai/tekisuto/684.webp"
  },
  {
    "id": "imj_18_24",
    "num": 685,
    "bab": 18,
    "babNum": 24,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "もえないゴミ",
    "romaji": "",
    "arti": "Sampah tak dapat dibakar",
    "image": "assets/images_ai/tekisuto/685.webp"
  },
  {
    "id": "imj_18_25",
    "num": 686,
    "bab": 18,
    "babNum": 25,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "もえるゴミ",
    "romaji": "",
    "arti": "Sampah yang dapat dibakar",
    "image": "assets/images_ai/tekisuto/686.webp"
  },
  {
    "id": "imj_18_26",
    "num": 687,
    "bab": 18,
    "babNum": 26,
    "babTitle": "Kemampuan, Hobi & Prosedur",
    "jp": "もとせん",
    "romaji": "",
    "arti": "Kran Gas utama",
    "image": "assets/images_ai/tekisuto/687.webp"
  },
  {
    "id": "imj_19_1",
    "num": 688,
    "bab": 19,
    "babNum": 1,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "うみ",
    "romaji": "",
    "arti": "Laut",
    "image": "assets/images_ai/tekisuto/688.webp"
  },
  {
    "id": "imj_19_2",
    "num": 689,
    "bab": 19,
    "babNum": 2,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "おとします",
    "romaji": "",
    "arti": "Menjatuhkan",
    "image": "assets/images_ai/tekisuto/689.webp"
  },
  {
    "id": "imj_19_3",
    "num": 690,
    "bab": 19,
    "babNum": 3,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "おなかがいっぱいです",
    "romaji": "",
    "arti": "Kenyang",
    "image": "assets/images_ai/tekisuto/690.webp"
  },
  {
    "id": "imj_19_4",
    "num": 691,
    "bab": 19,
    "babNum": 4,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "おばあさん",
    "romaji": "",
    "arti": "Nenek (Orang lain)",
    "image": "assets/images_ai/tekisuto/691.webp"
  },
  {
    "id": "imj_19_5",
    "num": 692,
    "bab": 19,
    "babNum": 5,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "かじ",
    "romaji": "",
    "arti": "Kebakaran",
    "image": "assets/images_ai/tekisuto/692.webp"
  },
  {
    "id": "imj_19_6",
    "num": 693,
    "bab": 19,
    "babNum": 6,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "風（かぜ）",
    "romaji": "",
    "arti": "Angin",
    "image": "assets/images_ai/tekisuto/693.webp"
  },
  {
    "id": "imj_19_7",
    "num": 694,
    "bab": 19,
    "babNum": 7,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "木（き）",
    "romaji": "",
    "arti": "Pohon",
    "image": "assets/images_ai/tekisuto/694.webp"
  },
  {
    "id": "imj_19_8",
    "num": 695,
    "bab": 19,
    "babNum": 8,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "きもの",
    "romaji": "",
    "arti": "Pakaian adat Jepang",
    "image": "assets/images_ai/tekisuto/695.webp"
  },
  {
    "id": "imj_19_9",
    "num": 696,
    "bab": 19,
    "babNum": 9,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "じこ",
    "romaji": "",
    "arti": "Kecelakaan"
  },
  {
    "id": "imj_19_10",
    "num": 697,
    "bab": 19,
    "babNum": 10,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "じしん",
    "romaji": "",
    "arti": "Gempa"
  },
  {
    "id": "imj_19_11",
    "num": 698,
    "bab": 19,
    "babNum": 11,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "しにます",
    "romaji": "",
    "arti": "Meninggal dunia"
  },
  {
    "id": "imj_19_12",
    "num": 699,
    "bab": 19,
    "babNum": 12,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "ストーブ",
    "romaji": "",
    "arti": "Pemanas ruangan"
  },
  {
    "id": "imj_19_13",
    "num": 700,
    "bab": 19,
    "babNum": 13,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "たいいんします",
    "romaji": "",
    "arti": "Keluar dari rumah sakit"
  },
  {
    "id": "imj_19_14",
    "num": 701,
    "bab": 19,
    "babNum": 14,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "たいふう",
    "romaji": "",
    "arti": "Badai"
  },
  {
    "id": "imj_19_15",
    "num": 702,
    "bab": 19,
    "babNum": 15,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "だんだん",
    "romaji": "",
    "arti": "Sedikit demi sedikit"
  },
  {
    "id": "imj_19_16",
    "num": 703,
    "bab": 19,
    "babNum": 16,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "ディズニーランド",
    "romaji": "",
    "arti": "Disney land"
  },
  {
    "id": "imj_19_17",
    "num": 704,
    "bab": 19,
    "babNum": 17,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "テーブル",
    "romaji": "",
    "arti": "Meja bundar"
  },
  {
    "id": "imj_19_18",
    "num": 705,
    "bab": 19,
    "babNum": 18,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "天気（てんき）",
    "romaji": "",
    "arti": "Cuaca"
  },
  {
    "id": "imj_19_19",
    "num": 706,
    "bab": 19,
    "babNum": 19,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "とびます",
    "romaji": "",
    "arti": "Terbang"
  },
  {
    "id": "imj_19_20",
    "num": 707,
    "bab": 19,
    "babNum": 20,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "なつ休（やす）み",
    "romaji": "",
    "arti": "Libur musim panas"
  },
  {
    "id": "imj_19_21",
    "num": 708,
    "bab": 19,
    "babNum": 21,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "にゅういんします",
    "romaji": "",
    "arti": "Masuk rumah sakit"
  },
  {
    "id": "imj_19_22",
    "num": 709,
    "bab": 19,
    "babNum": 22,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "のど",
    "romaji": "",
    "arti": "Tenggorokan"
  },
  {
    "id": "imj_19_23",
    "num": 710,
    "bab": 19,
    "babNum": 23,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "のどがかわきます",
    "romaji": "",
    "arti": "Haus"
  },
  {
    "id": "imj_19_24",
    "num": 711,
    "bab": 19,
    "babNum": 24,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "のぼります",
    "romaji": "",
    "arti": "Memanjat/Naik (Pohon, gunung)"
  },
  {
    "id": "imj_19_25",
    "num": 712,
    "bab": 19,
    "babNum": 25,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "ふね",
    "romaji": "",
    "arti": "Kapal laut"
  },
  {
    "id": "imj_19_26",
    "num": 713,
    "bab": 19,
    "babNum": 26,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "やけます",
    "romaji": "",
    "arti": "Terbakar"
  },
  {
    "id": "imj_19_27",
    "num": 714,
    "bab": 19,
    "babNum": 27,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "ゆうべ",
    "romaji": "",
    "arti": "Tadi malam"
  },
  {
    "id": "imj_19_28",
    "num": 715,
    "bab": 19,
    "babNum": 28,
    "babTitle": "Pengalaman, Alam & Kondisi",
    "jp": "ゆき",
    "romaji": "",
    "arti": "Salju"
  },
  {
    "id": "imj_20_1",
    "num": 716,
    "bab": 20,
    "babNum": 1,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "足元注意（あしもとちゅうい）",
    "romaji": "",
    "arti": "Hati-hati langkah"
  },
  {
    "id": "imj_20_2",
    "num": 717,
    "bab": 20,
    "babNum": 2,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "あな",
    "romaji": "",
    "arti": "Lubang"
  },
  {
    "id": "imj_20_3",
    "num": 718,
    "bab": 20,
    "babNum": 3,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "あやまります",
    "romaji": "",
    "arti": "Meminta maaf"
  },
  {
    "id": "imj_20_4",
    "num": 719,
    "bab": 20,
    "babNum": 4,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "安全（あんぜん）ぐつ",
    "romaji": "",
    "arti": "Sepatu pengaman"
  },
  {
    "id": "imj_20_5",
    "num": 720,
    "bab": 20,
    "babNum": 5,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "オイル",
    "romaji": "",
    "arti": "Oli"
  },
  {
    "id": "imj_20_6",
    "num": 721,
    "bab": 20,
    "babNum": 6,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "おきば",
    "romaji": "",
    "arti": "Tempat menyimpan barang"
  },
  {
    "id": "imj_20_7",
    "num": 722,
    "bab": 20,
    "babNum": 7,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "おこります",
    "romaji": "",
    "arti": "Marah"
  },
  {
    "id": "imj_20_8",
    "num": 723,
    "bab": 20,
    "babNum": 8,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "かいしょうします",
    "romaji": "",
    "arti": "Menghilangkan (stress)"
  },
  {
    "id": "imj_20_9",
    "num": 724,
    "bab": 20,
    "babNum": 9,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "かんかく",
    "romaji": "",
    "arti": "Jarak"
  },
  {
    "id": "imj_20_10",
    "num": 725,
    "bab": 20,
    "babNum": 10,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "ざいりょう",
    "romaji": "",
    "arti": "Bahan baku"
  },
  {
    "id": "imj_20_11",
    "num": 726,
    "bab": 20,
    "babNum": 11,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "さげます",
    "romaji": "",
    "arti": "Menurunkan"
  },
  {
    "id": "imj_20_12",
    "num": 727,
    "bab": 20,
    "babNum": 12,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "さわぎます",
    "romaji": "",
    "arti": "Gaduh, berisik"
  },
  {
    "id": "imj_20_13",
    "num": 728,
    "bab": 20,
    "babNum": 13,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "じゅんばん",
    "romaji": "",
    "arti": "Urutan"
  },
  {
    "id": "imj_20_14",
    "num": 729,
    "bab": 20,
    "babNum": 14,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "頭上注意（ずじょうちゅうい）",
    "romaji": "",
    "arti": "Hati-hati sebelah atas"
  },
  {
    "id": "imj_20_15",
    "num": 730,
    "bab": 20,
    "babNum": 15,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "ストレス",
    "romaji": "",
    "arti": "Stres"
  },
  {
    "id": "imj_20_16",
    "num": 731,
    "bab": 20,
    "babNum": 16,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "ぜい金（きん）",
    "romaji": "",
    "arti": "Pajak"
  },
  {
    "id": "imj_20_17",
    "num": 732,
    "bab": 20,
    "babNum": 17,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "整理整頓（せいりせいとん）",
    "romaji": "",
    "arti": "Penyusunan, membereskan"
  },
  {
    "id": "imj_20_18",
    "num": 733,
    "bab": 20,
    "babNum": 18,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "大（おお）ごえ",
    "romaji": "",
    "arti": "Suara keras/besar"
  },
  {
    "id": "imj_20_19",
    "num": 734,
    "bab": 20,
    "babNum": 19,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "駐輪禁止（ちゅうりんきんし）",
    "romaji": "",
    "arti": "Larangan parkir sepeda"
  },
  {
    "id": "imj_20_20",
    "num": 735,
    "bab": 20,
    "babNum": 20,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "ちょっと",
    "romaji": "",
    "arti": "Sedikit/sebentar"
  },
  {
    "id": "imj_20_21",
    "num": 736,
    "bab": 20,
    "babNum": 21,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "てつくず",
    "romaji": "",
    "arti": "Besi tua"
  },
  {
    "id": "imj_20_22",
    "num": 737,
    "bab": 20,
    "babNum": 22,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "てっぱん",
    "romaji": "",
    "arti": "Plat besi"
  },
  {
    "id": "imj_20_23",
    "num": 738,
    "bab": 20,
    "babNum": 23,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "どけます",
    "romaji": "",
    "arti": "Menyingkirkan/memindahkan"
  },
  {
    "id": "imj_20_24",
    "num": 739,
    "bab": 20,
    "babNum": 24,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "とめます",
    "romaji": "",
    "arti": "Menghentikan/memarkir"
  },
  {
    "id": "imj_20_25",
    "num": 740,
    "bab": 20,
    "babNum": 25,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "とりかえます",
    "romaji": "",
    "arti": "Mengganti"
  },
  {
    "id": "imj_20_26",
    "num": 741,
    "bab": 20,
    "babNum": 26,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "ドリル",
    "romaji": "",
    "arti": "Bor"
  },
  {
    "id": "imj_20_27",
    "num": 742,
    "bab": 20,
    "babNum": 27,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "なきます",
    "romaji": "",
    "arti": "Menangis"
  },
  {
    "id": "imj_20_28",
    "num": 743,
    "bab": 20,
    "babNum": 28,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "はなをかみます",
    "romaji": "",
    "arti": "Buang ingus"
  },
  {
    "id": "imj_20_29",
    "num": 744,
    "bab": 20,
    "babNum": 29,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "ふまん",
    "romaji": "",
    "arti": "Tidak puas"
  },
  {
    "id": "imj_20_30",
    "num": 745,
    "bab": 20,
    "babNum": 30,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "ふりょうひん",
    "romaji": "",
    "arti": "Barang cacat"
  },
  {
    "id": "imj_20_31",
    "num": 746,
    "bab": 20,
    "babNum": 31,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "防塵（ぼうじん）マスク",
    "romaji": "",
    "arti": "Masker pelindung"
  },
  {
    "id": "imj_20_32",
    "num": 747,
    "bab": 20,
    "babNum": 32,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "指差呼称励行（ゆびさしこしょうれいこう）",
    "romaji": "",
    "arti": "Penunjukan dengan jari sambil menyebutkan"
  },
  {
    "id": "imj_20_33",
    "num": 748,
    "bab": 20,
    "babNum": 33,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "レバー",
    "romaji": "",
    "arti": "Tuas"
  },
  {
    "id": "imj_20_34",
    "num": 749,
    "bab": 20,
    "babNum": 34,
    "babTitle": "Pabrik, Keselamatan & 5S",
    "jp": "わらいます",
    "romaji": "",
    "arti": "Tertawa"
  },
  {
    "id": "imj_21_1",
    "num": 750,
    "bab": 21,
    "babNum": 1,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "うごかします",
    "romaji": "",
    "arti": "Menggerakkan"
  },
  {
    "id": "imj_21_2",
    "num": 751,
    "bab": 21,
    "babNum": 2,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "おつり",
    "romaji": "",
    "arti": "Uang kembalian"
  },
  {
    "id": "imj_21_3",
    "num": 752,
    "bab": 21,
    "babNum": 3,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "おと",
    "romaji": "",
    "arti": "Bunyi/suara benda"
  },
  {
    "id": "imj_21_4",
    "num": 753,
    "bab": 21,
    "babNum": 4,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "きちんと",
    "romaji": "",
    "arti": "Rapi"
  },
  {
    "id": "imj_21_5",
    "num": 754,
    "bab": 21,
    "babNum": 5,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "くすりや",
    "romaji": "",
    "arti": "Toko Obat"
  },
  {
    "id": "imj_21_6",
    "num": 755,
    "bab": 21,
    "babNum": 6,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "けんこうしんだん",
    "romaji": "",
    "arti": "Pemeriksaan kesehatan"
  },
  {
    "id": "imj_21_7",
    "num": 756,
    "bab": 21,
    "babNum": 7,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "けんぶつします",
    "romaji": "",
    "arti": "Melancong"
  },
  {
    "id": "imj_21_8",
    "num": 757,
    "bab": 21,
    "babNum": 8,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "こうばん",
    "romaji": "",
    "arti": "Pos polisi"
  },
  {
    "id": "imj_21_9",
    "num": 758,
    "bab": 21,
    "babNum": 9,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "こまかい",
    "romaji": "",
    "arti": "Kecil"
  },
  {
    "id": "imj_21_10",
    "num": 759,
    "bab": 21,
    "babNum": 10,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "こまります",
    "romaji": "",
    "arti": "Bingung, susah"
  },
  {
    "id": "imj_21_11",
    "num": 760,
    "bab": 21,
    "babNum": 11,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "さがします",
    "romaji": "",
    "arti": "Mencari"
  },
  {
    "id": "imj_21_12",
    "num": 761,
    "bab": 21,
    "babNum": 12,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "さきます",
    "romaji": "",
    "arti": "Mekar"
  },
  {
    "id": "imj_21_13",
    "num": 762,
    "bab": 21,
    "babNum": 13,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "さくら",
    "romaji": "",
    "arti": "Sakura"
  },
  {
    "id": "imj_21_14",
    "num": 763,
    "bab": 21,
    "babNum": 14,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "さら",
    "romaji": "",
    "arti": "Piring"
  },
  {
    "id": "imj_21_15",
    "num": 764,
    "bab": 21,
    "babNum": 15,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "しじ",
    "romaji": "",
    "arti": "Perintah"
  },
  {
    "id": "imj_21_16",
    "num": 765,
    "bab": 21,
    "babNum": 16,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "セーター",
    "romaji": "",
    "arti": "Sweater"
  },
  {
    "id": "imj_21_17",
    "num": 766,
    "bab": 21,
    "babNum": 17,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "そうさします",
    "romaji": "",
    "arti": "Mengoperasikan"
  },
  {
    "id": "imj_21_18",
    "num": 767,
    "bab": 21,
    "babNum": 18,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "たいてい",
    "romaji": "",
    "arti": "Kira-kira/Pada umumnya"
  },
  {
    "id": "imj_21_19",
    "num": 768,
    "bab": 21,
    "babNum": 19,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "ちょうちん",
    "romaji": "",
    "arti": "Lampion"
  },
  {
    "id": "imj_21_20",
    "num": 769,
    "bab": 21,
    "babNum": 20,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "ちります",
    "romaji": "",
    "arti": "Berguguran"
  },
  {
    "id": "imj_21_21",
    "num": 770,
    "bab": 21,
    "babNum": 21,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "出（で）かけます",
    "romaji": "",
    "arti": "Keluar rumah"
  },
  {
    "id": "imj_21_22",
    "num": 771,
    "bab": 21,
    "babNum": 22,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "なくします",
    "romaji": "",
    "arti": "Menghilangkan"
  },
  {
    "id": "imj_21_23",
    "num": 772,
    "bab": 21,
    "babNum": 23,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "はし",
    "romaji": "",
    "arti": "Jembatan"
  },
  {
    "id": "imj_21_24",
    "num": 773,
    "bab": 21,
    "babNum": 24,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "ばしょ",
    "romaji": "",
    "arti": "Tempat"
  },
  {
    "id": "imj_21_25",
    "num": 774,
    "bab": 21,
    "babNum": 25,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "ぶひん",
    "romaji": "",
    "arti": "Onderdil"
  },
  {
    "id": "imj_21_26",
    "num": 775,
    "bab": 21,
    "babNum": 26,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "マニュアル",
    "romaji": "",
    "arti": "Manual/Buku panduan"
  },
  {
    "id": "imj_21_27",
    "num": 776,
    "bab": 21,
    "babNum": 27,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "まわします",
    "romaji": "",
    "arti": "Memutar"
  },
  {
    "id": "imj_21_28",
    "num": 777,
    "bab": 21,
    "babNum": 28,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "ミーティング",
    "romaji": "",
    "arti": "Rapat"
  },
  {
    "id": "imj_21_29",
    "num": 778,
    "bab": 21,
    "babNum": 29,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "やります",
    "romaji": "",
    "arti": "Melakukan"
  },
  {
    "id": "imj_21_30",
    "num": 779,
    "bab": 21,
    "babNum": 30,
    "babTitle": "Operasi Mesin & Lingkungan",
    "jp": "れんしゅうします",
    "romaji": "",
    "arti": "Berlatih"
  },
  {
    "id": "imj_22_1",
    "num": 780,
    "bab": 22,
    "babNum": 1,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "おゆ",
    "romaji": "",
    "arti": "Air panas"
  },
  {
    "id": "imj_22_2",
    "num": 781,
    "bab": 22,
    "babNum": 2,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "かぐ",
    "romaji": "",
    "arti": "Perabot"
  },
  {
    "id": "imj_22_3",
    "num": 782,
    "bab": 22,
    "babNum": 3,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "かびん",
    "romaji": "",
    "arti": "Vas bunga"
  },
  {
    "id": "imj_22_4",
    "num": 783,
    "bab": 22,
    "babNum": 4,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "きいろい",
    "romaji": "",
    "arti": "Kuning"
  },
  {
    "id": "imj_22_5",
    "num": 784,
    "bab": 22,
    "babNum": 5,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "くみたてます",
    "romaji": "",
    "arti": "Merakit"
  },
  {
    "id": "imj_22_6",
    "num": 785,
    "bab": 22,
    "babNum": 6,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "こしょうします",
    "romaji": "",
    "arti": "Rusak"
  },
  {
    "id": "imj_22_7",
    "num": 786,
    "bab": 22,
    "babNum": 7,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "このへん",
    "romaji": "",
    "arti": "Sekitar sini"
  },
  {
    "id": "imj_22_8",
    "num": 787,
    "bab": 22,
    "babNum": 8,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "こんど",
    "romaji": "",
    "arti": "Saat ini/nanti"
  },
  {
    "id": "imj_22_9",
    "num": 788,
    "bab": 22,
    "babNum": 9,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "さいふ",
    "romaji": "",
    "arti": "Dompet"
  },
  {
    "id": "imj_22_10",
    "num": 789,
    "bab": 22,
    "babNum": 10,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "さそいます",
    "romaji": "",
    "arti": "Mengajak"
  },
  {
    "id": "imj_22_11",
    "num": 790,
    "bab": 22,
    "babNum": 11,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "ざんねん",
    "romaji": "",
    "arti": "Menyesal, disayangkan"
  },
  {
    "id": "imj_22_12",
    "num": 791,
    "bab": 22,
    "babNum": 12,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "すいはんき",
    "romaji": "",
    "arti": "Rice Cooker"
  },
  {
    "id": "imj_22_13",
    "num": 792,
    "bab": 22,
    "babNum": 13,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "スープ",
    "romaji": "",
    "arti": "Sup"
  },
  {
    "id": "imj_22_14",
    "num": 793,
    "bab": 22,
    "babNum": 14,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "たきます",
    "romaji": "",
    "arti": "Menanak"
  },
  {
    "id": "imj_22_15",
    "num": 794,
    "bab": 22,
    "babNum": 15,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "なべ",
    "romaji": "",
    "arti": "Panci"
  },
  {
    "id": "imj_22_16",
    "num": 795,
    "bab": 22,
    "babNum": 16,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "ならびます",
    "romaji": "",
    "arti": "Antri, berderet"
  },
  {
    "id": "imj_22_17",
    "num": 796,
    "bab": 22,
    "babNum": 17,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "ならべます",
    "romaji": "",
    "arti": "Menyusun, menjajarkan"
  },
  {
    "id": "imj_22_18",
    "num": 797,
    "bab": 22,
    "babNum": 18,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "にます",
    "romaji": "",
    "arti": "Merebus"
  },
  {
    "id": "imj_22_19",
    "num": 798,
    "bab": 22,
    "babNum": 19,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "のせます",
    "romaji": "",
    "arti": "Menaruh"
  },
  {
    "id": "imj_22_20",
    "num": 799,
    "bab": 22,
    "babNum": 20,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "ビル",
    "romaji": "",
    "arti": "Bangunan"
  },
  {
    "id": "imj_22_21",
    "num": 800,
    "bab": 22,
    "babNum": 21,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "フライパン",
    "romaji": "",
    "arti": "Wajan"
  },
  {
    "id": "imj_22_22",
    "num": 801,
    "bab": 22,
    "babNum": 22,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "ほうちょう",
    "romaji": "",
    "arti": "Pisau dapur"
  },
  {
    "id": "imj_22_23",
    "num": 802,
    "bab": 22,
    "babNum": 23,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "やかん",
    "romaji": "",
    "arti": "Cerek"
  },
  {
    "id": "imj_22_24",
    "num": 803,
    "bab": 22,
    "babNum": 24,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "やきます",
    "romaji": "",
    "arti": "Membakar, memanggang"
  },
  {
    "id": "imj_22_25",
    "num": 804,
    "bab": 22,
    "babNum": 25,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "やくそく",
    "romaji": "",
    "arti": "Janji"
  },
  {
    "id": "imj_22_26",
    "num": 805,
    "bab": 22,
    "babNum": 26,
    "babTitle": "Dapur, Perakitan & Kondisi",
    "jp": "わかします",
    "romaji": "",
    "arti": "Mendidihkan"
  },
  {
    "id": "imj_23_1",
    "num": 806,
    "bab": 23,
    "babNum": 1,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "いなか",
    "romaji": "",
    "arti": "Kampung"
  },
  {
    "id": "imj_23_2",
    "num": 807,
    "bab": 23,
    "babNum": 2,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "おかしい",
    "romaji": "",
    "arti": "Makanan kecil"
  },
  {
    "id": "imj_23_3",
    "num": 808,
    "bab": 23,
    "babNum": 3,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "おぼん休（やす）み",
    "romaji": "",
    "arti": "Liburan musim panas"
  },
  {
    "id": "imj_23_4",
    "num": 809,
    "bab": 23,
    "babNum": 4,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "おもさ",
    "romaji": "",
    "arti": "Beratnya"
  },
  {
    "id": "imj_23_5",
    "num": 810,
    "bab": 23,
    "babNum": 5,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "かぞえます",
    "romaji": "",
    "arti": "Menghitung"
  },
  {
    "id": "imj_23_6",
    "num": 811,
    "bab": 23,
    "babNum": 6,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "きめます",
    "romaji": "",
    "arti": "Mematikan"
  },
  {
    "id": "imj_23_7",
    "num": 812,
    "bab": 23,
    "babNum": 7,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "下（さ）がります",
    "romaji": "",
    "arti": "Menurunkan"
  },
  {
    "id": "imj_23_8",
    "num": 813,
    "bab": 23,
    "babNum": 8,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "しゅっせきします",
    "romaji": "",
    "arti": "Absen/hadir"
  },
  {
    "id": "imj_23_9",
    "num": 814,
    "bab": 23,
    "babNum": 9,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "しらべます",
    "romaji": "",
    "arti": "Memeriksa"
  },
  {
    "id": "imj_23_10",
    "num": 815,
    "bab": 23,
    "babNum": 10,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "そうだんします",
    "romaji": "",
    "arti": "Berdiskusi"
  },
  {
    "id": "imj_23_11",
    "num": 816,
    "bab": 23,
    "babNum": 11,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "たのみます",
    "romaji": "",
    "arti": "Meminta"
  },
  {
    "id": "imj_23_12",
    "num": 817,
    "bab": 23,
    "babNum": 12,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "たります",
    "romaji": "",
    "arti": "Cukup"
  },
  {
    "id": "imj_23_13",
    "num": 818,
    "bab": 23,
    "babNum": 13,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "とじます",
    "romaji": "",
    "arti": "Menutup"
  },
  {
    "id": "imj_23_14",
    "num": 819,
    "bab": 23,
    "babNum": 14,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "長（なが）さ",
    "romaji": "",
    "arti": "Panjangnya"
  },
  {
    "id": "imj_23_15",
    "num": 820,
    "bab": 23,
    "babNum": 15,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "はかります",
    "romaji": "",
    "arti": "Mengukur"
  },
  {
    "id": "imj_23_16",
    "num": 821,
    "bab": 23,
    "babNum": 16,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "ひろば",
    "romaji": "",
    "arti": "Lapangan"
  },
  {
    "id": "imj_23_17",
    "num": 822,
    "bab": 23,
    "babNum": 17,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "フィルム",
    "romaji": "",
    "arti": "Film"
  },
  {
    "id": "imj_23_18",
    "num": 823,
    "bab": 23,
    "babNum": 18,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "ふく",
    "romaji": "",
    "arti": "Pakaian"
  },
  {
    "id": "imj_23_19",
    "num": 824,
    "bab": 23,
    "babNum": 19,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "まにあいます",
    "romaji": "",
    "arti": "Hampir terlambat"
  },
  {
    "id": "imj_23_20",
    "num": 825,
    "bab": 23,
    "babNum": 20,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "もどります",
    "romaji": "",
    "arti": "Kembali"
  },
  {
    "id": "imj_23_21",
    "num": 826,
    "bab": 23,
    "babNum": 21,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "やめます",
    "romaji": "",
    "arti": "Berhenti"
  },
  {
    "id": "imj_23_22",
    "num": 827,
    "bab": 23,
    "babNum": 22,
    "babTitle": "Pengukuran & Diskusi",
    "jp": "ランプ",
    "romaji": "",
    "arti": "Lampu"
  },
  {
    "id": "imj_24_1",
    "num": 828,
    "bab": 24,
    "babNum": 1,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "あきます",
    "romaji": "",
    "arti": "Kosong/Terbuka"
  },
  {
    "id": "imj_24_2",
    "num": 829,
    "bab": 24,
    "babNum": 2,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "あつめます",
    "romaji": "",
    "arti": "Mengumpulkan"
  },
  {
    "id": "imj_24_3",
    "num": 830,
    "bab": 24,
    "babNum": 3,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "安全（あんぜん）ひょうしき",
    "romaji": "",
    "arti": "Tanda keselamatan"
  },
  {
    "id": "imj_24_4",
    "num": 831,
    "bab": 24,
    "babNum": 4,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "入（い）れます",
    "romaji": "",
    "arti": "Memasukan"
  },
  {
    "id": "imj_24_5",
    "num": 832,
    "bab": 24,
    "babNum": 5,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "うごきます",
    "romaji": "",
    "arti": "Bergerak"
  },
  {
    "id": "imj_24_6",
    "num": 833,
    "bab": 24,
    "babNum": 6,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "駅（えき）いん",
    "romaji": "",
    "arti": "Petugas stasiun"
  },
  {
    "id": "imj_24_7",
    "num": 834,
    "bab": 24,
    "babNum": 7,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "おします",
    "romaji": "",
    "arti": "Menekan/Mendorong"
  },
  {
    "id": "imj_24_8",
    "num": 835,
    "bab": 24,
    "babNum": 8,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "かかります",
    "romaji": "",
    "arti": "Memerlukan waktu"
  },
  {
    "id": "imj_24_9",
    "num": 836,
    "bab": 24,
    "babNum": 9,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "かけます",
    "romaji": "",
    "arti": "Menaruh/Menggantungin"
  },
  {
    "id": "imj_24_10",
    "num": 837,
    "bab": 24,
    "babNum": 10,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "かぜをひきます",
    "romaji": "",
    "arti": "Masuk angin"
  },
  {
    "id": "imj_24_11",
    "num": 838,
    "bab": 24,
    "babNum": 11,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "カレンダー",
    "romaji": "",
    "arti": "Kalender"
  },
  {
    "id": "imj_24_12",
    "num": 839,
    "bab": 24,
    "babNum": 12,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "きゅうに",
    "romaji": "",
    "arti": "Tiba-tiba"
  },
  {
    "id": "imj_24_13",
    "num": 840,
    "bab": 24,
    "babNum": 13,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "ころびます",
    "romaji": "",
    "arti": "Jatuh/Terpeleset"
  },
  {
    "id": "imj_24_14",
    "num": 841,
    "bab": 24,
    "babNum": 14,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "こわします",
    "romaji": "",
    "arti": "Merusak"
  },
  {
    "id": "imj_24_15",
    "num": 842,
    "bab": 24,
    "babNum": 15,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "さします",
    "romaji": "",
    "arti": "Menunjuk"
  },
  {
    "id": "imj_24_16",
    "num": 843,
    "bab": 24,
    "babNum": 16,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "しばらく",
    "romaji": "",
    "arti": "Sebentar"
  },
  {
    "id": "imj_24_17",
    "num": 844,
    "bab": 24,
    "babNum": 17,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "しまります",
    "romaji": "",
    "arti": "Tertutup"
  },
  {
    "id": "imj_24_18",
    "num": 845,
    "bab": 24,
    "babNum": 18,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "せんぷうき",
    "romaji": "",
    "arti": "Kipas angin"
  },
  {
    "id": "imj_24_19",
    "num": 846,
    "bab": 24,
    "babNum": 19,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "そうじき",
    "romaji": "",
    "arti": "Penghisap debu"
  },
  {
    "id": "imj_24_20",
    "num": 847,
    "bab": 24,
    "babNum": 20,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "たんす",
    "romaji": "",
    "arti": "Lemari Pakaian"
  },
  {
    "id": "imj_24_21",
    "num": 848,
    "bab": 24,
    "babNum": 21,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "つきます",
    "romaji": "",
    "arti": "Menyala"
  },
  {
    "id": "imj_24_22",
    "num": 849,
    "bab": 24,
    "babNum": 22,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "つけます",
    "romaji": "",
    "arti": "Menyalakan"
  },
  {
    "id": "imj_24_23",
    "num": 850,
    "bab": 24,
    "babNum": 23,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "ていでん",
    "romaji": "",
    "arti": "Mati lampu/Mati Listrik"
  },
  {
    "id": "imj_24_24",
    "num": 851,
    "bab": 24,
    "babNum": 24,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "トラック",
    "romaji": "",
    "arti": "Truk"
  },
  {
    "id": "imj_24_25",
    "num": 852,
    "bab": 24,
    "babNum": 25,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "はります",
    "romaji": "",
    "arti": "Menempel"
  },
  {
    "id": "imj_24_26",
    "num": 853,
    "bab": 24,
    "babNum": 26,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "ひきだし",
    "romaji": "",
    "arti": "Laci"
  },
  {
    "id": "imj_24_27",
    "num": 854,
    "bab": 24,
    "babNum": 27,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "ひょうし",
    "romaji": "",
    "arti": "Tanda /Petunjuk"
  },
  {
    "id": "imj_24_28",
    "num": 855,
    "bab": 24,
    "babNum": 28,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "へんじ",
    "romaji": "",
    "arti": "Jawab"
  },
  {
    "id": "imj_24_29",
    "num": 856,
    "bab": 24,
    "babNum": 29,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "ホーム",
    "romaji": "",
    "arti": "Peron/Tempat Tunggu Kereta"
  },
  {
    "id": "imj_24_30",
    "num": 857,
    "bab": 24,
    "babNum": 30,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "ホワイトボード",
    "romaji": "",
    "arti": "Papan tulis"
  },
  {
    "id": "imj_24_31",
    "num": 858,
    "bab": 24,
    "babNum": 31,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "本（ほん）だな",
    "romaji": "",
    "arti": "Rak buku"
  },
  {
    "id": "imj_24_32",
    "num": 859,
    "bab": 24,
    "babNum": 32,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "まちがえます",
    "romaji": "",
    "arti": "Salah"
  },
  {
    "id": "imj_24_33",
    "num": 860,
    "bab": 24,
    "babNum": 33,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "まわります",
    "romaji": "",
    "arti": "Memutar"
  },
  {
    "id": "imj_24_34",
    "num": 861,
    "bab": 24,
    "babNum": 34,
    "babTitle": "Peralatan & Keadaan Benda",
    "jp": "もんだいしゅう",
    "romaji": "",
    "arti": "Kumpulan Soal-soal"
  },
  {
    "id": "imj_25_1",
    "num": 862,
    "bab": 25,
    "babNum": 1,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "じゃがいも",
    "romaji": "",
    "arti": "Kentang"
  },
  {
    "id": "imj_25_2",
    "num": 863,
    "bab": 25,
    "babNum": 2,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "しゅうちゅうします",
    "romaji": "",
    "arti": "Konsentrasi"
  },
  {
    "id": "imj_25_3",
    "num": 864,
    "bab": 25,
    "babNum": 3,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "しょう月（がつ）",
    "romaji": "",
    "arti": "Tahun baru"
  },
  {
    "id": "imj_25_4",
    "num": 865,
    "bab": 25,
    "babNum": 4,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "たおれます",
    "romaji": "",
    "arti": "Roboh"
  },
  {
    "id": "imj_25_5",
    "num": 866,
    "bab": 25,
    "babNum": 5,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "ちょうせつします",
    "romaji": "",
    "arti": "Mengoperasikan"
  },
  {
    "id": "imj_25_6",
    "num": 867,
    "bab": 25,
    "babNum": 6,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "つづけます",
    "romaji": "",
    "arti": "Melanjutkan"
  },
  {
    "id": "imj_25_7",
    "num": 868,
    "bab": 25,
    "babNum": 7,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "つよい",
    "romaji": "",
    "arti": "Kuat"
  },
  {
    "id": "imj_25_8",
    "num": 869,
    "bab": 25,
    "babNum": 8,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "とうもろこし",
    "romaji": "",
    "arti": "Jagung"
  },
  {
    "id": "imj_25_9",
    "num": 870,
    "bab": 25,
    "babNum": 9,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "ねだん",
    "romaji": "",
    "arti": "Harga"
  },
  {
    "id": "imj_25_10",
    "num": 871,
    "bab": 25,
    "babNum": 10,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "はれます",
    "romaji": "",
    "arti": "Cerah"
  },
  {
    "id": "imj_25_11",
    "num": 872,
    "bab": 25,
    "babNum": 11,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "日（ひ）の出（で）",
    "romaji": "",
    "arti": "Matahari terbit"
  },
  {
    "id": "imj_25_12",
    "num": 873,
    "bab": 25,
    "babNum": 12,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "ふきます",
    "romaji": "",
    "arti": "Mengelap"
  },
  {
    "id": "imj_25_13",
    "num": 874,
    "bab": 25,
    "babNum": 13,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "ボート",
    "romaji": "",
    "arti": "Kapal/Boat"
  },
  {
    "id": "imj_25_14",
    "num": 875,
    "bab": 25,
    "babNum": 14,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "ボーナス",
    "romaji": "",
    "arti": "Bonus"
  },
  {
    "id": "imj_25_15",
    "num": 876,
    "bab": 25,
    "babNum": 15,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "ゆうがた",
    "romaji": "",
    "arti": "Sore/senja"
  },
  {
    "id": "imj_25_16",
    "num": 877,
    "bab": 25,
    "babNum": 16,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "よてい",
    "romaji": "",
    "arti": "Rencana"
  },
  {
    "id": "imj_25_17",
    "num": 878,
    "bab": 25,
    "babNum": 17,
    "babTitle": "Rencana, Cuaca & Kerja",
    "jp": "リーダー",
    "romaji": "",
    "arti": "Ketua"
  }
];
