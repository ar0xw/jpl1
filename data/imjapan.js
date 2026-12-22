// Database Kotoba Bab 1–25 (IM Japan Tekisuto / アイムジャパンテキスト)
// Total: 25 Bab, 462 Kosakata

const IMJAPAN_CHAPTERS = [
  {
    "bab": 1,
    "title": "Perkenalan & Profesi",
    "count": 24
  },
  {
    "bab": 2,
    "title": "Benda di Sekitar & Kepemilikan",
    "count": 28
  },
  {
    "bab": 3,
    "title": "Tempat, Arah & Harga",
    "count": 30
  },
  {
    "bab": 4,
    "title": "Waktu, Hari & Aktivitas Harian",
    "count": 27
  },
  {
    "bab": 5,
    "title": "Perpindahan, Transportasi & Kalender",
    "count": 28
  },
  {
    "bab": 6,
    "title": "Makanan, Minuman & Aktivitas Objek",
    "count": 23
  },
  {
    "bab": 7,
    "title": "Alat, Memberi & Menerima",
    "count": 17
  },
  {
    "bab": 8,
    "title": "Kata Sifat (Keiyoushi) & Kesan",
    "count": 42
  },
  {
    "bab": 9,
    "title": "Kesukaan, Kemampuan & Alasan",
    "count": 16
  },
  {
    "bab": 10,
    "title": "Keberadaan & Posisi Benda",
    "count": 15
  },
  {
    "bab": 11,
    "title": "Kata Bilangan, Satuan & Durasi",
    "count": 15
  },
  {
    "bab": 12,
    "title": "Perbandingan, Cuaca & Musim",
    "count": 15
  },
  {
    "bab": 13,
    "title": "Keinginan & Tujuan",
    "count": 20
  },
  {
    "bab": 14,
    "title": "Instruksi, Bantuan & Bentuk ~Te",
    "count": 17
  },
  {
    "bab": 15,
    "title": "Izin, Larangan & Keadaan (~Te Imasu)",
    "count": 12
  },
  {
    "bab": 16,
    "title": "Urutan Aktivitas & Ciri Fisik",
    "count": 18
  },
  {
    "bab": 17,
    "title": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "count": 17
  },
  {
    "bab": 18,
    "title": "Kemampuan, Hobi & Bentuk Kamus",
    "count": 11
  },
  {
    "bab": 19,
    "title": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "count": 13
  },
  {
    "bab": 20,
    "title": "Bahasa Kasual (Futsuukei)",
    "count": 12
  },
  {
    "bab": 21,
    "title": "Pendapat (~To Omoimasu) & Kutipan",
    "count": 14
  },
  {
    "bab": 22,
    "title": "Modifikasi Kata Benda & Pakaian",
    "count": 11
  },
  {
    "bab": 23,
    "title": "Waktu (~Toki) & Kondisi (~To)",
    "count": 14
  },
  {
    "bab": 24,
    "title": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "count": 12
  },
  {
    "bab": 25,
    "title": "Pengandaian (~Tara / ~Temo)",
    "count": 11
  }
];

const IMJAPAN_VOCAB = [
  {
    "id": "imj_1_1",
    "num": 1,
    "bab": 1,
    "babNum": 1,
    "babTitle": "Perkenalan & Profesi",
    "jp": "わたし",
    "romaji": "watashi",
    "arti": "saya"
  },
  {
    "id": "imj_1_2",
    "num": 2,
    "bab": 1,
    "babNum": 2,
    "babTitle": "Perkenalan & Profesi",
    "jp": "あなた",
    "romaji": "anata",
    "arti": "Anda"
  },
  {
    "id": "imj_1_3",
    "num": 3,
    "bab": 1,
    "babNum": 3,
    "babTitle": "Perkenalan & Profesi",
    "jp": "あのひと (あのかた)",
    "romaji": "ano hito (ano kata)",
    "arti": "orang itu (bentuk sopan)"
  },
  {
    "id": "imj_1_4",
    "num": 4,
    "bab": 1,
    "babNum": 4,
    "babTitle": "Perkenalan & Profesi",
    "jp": "みなさん",
    "romaji": "minasan",
    "arti": "Anda sekalian, semuanya"
  },
  {
    "id": "imj_1_5",
    "num": 5,
    "bab": 1,
    "babNum": 5,
    "babTitle": "Perkenalan & Profesi",
    "jp": "～さん",
    "romaji": "~san",
    "arti": "Saudara/i ~ (akhiran nama)"
  },
  {
    "id": "imj_1_6",
    "num": 6,
    "bab": 1,
    "babNum": 6,
    "babTitle": "Perkenalan & Profesi",
    "jp": "～じん",
    "romaji": "~jin",
    "arti": "orang ~ (kewarganegaraan)"
  },
  {
    "id": "imj_1_7",
    "num": 7,
    "bab": 1,
    "babNum": 7,
    "babTitle": "Perkenalan & Profesi",
    "jp": "せんせい",
    "romaji": "sensei",
    "arti": "guru, dosen (panggilan)"
  },
  {
    "id": "imj_1_8",
    "num": 8,
    "bab": 1,
    "babNum": 8,
    "babTitle": "Perkenalan & Profesi",
    "jp": "きょうし",
    "romaji": "kyoushi",
    "arti": "guru, pengajar (profesi)"
  },
  {
    "id": "imj_1_9",
    "num": 9,
    "bab": 1,
    "babNum": 9,
    "babTitle": "Perkenalan & Profesi",
    "jp": "がくせい",
    "romaji": "gakusei",
    "arti": "pelajar, mahasiswa"
  },
  {
    "id": "imj_1_10",
    "num": 10,
    "bab": 1,
    "babNum": 10,
    "babTitle": "Perkenalan & Profesi",
    "jp": "かいしゃいん",
    "romaji": "kaishain",
    "arti": "karyawan perusahaan"
  },
  {
    "id": "imj_1_11",
    "num": 11,
    "bab": 1,
    "babNum": 11,
    "babTitle": "Perkenalan & Profesi",
    "jp": "けんしゅうせい",
    "romaji": "kenshuusei",
    "arti": "peserta pelatihan (kenshusei)"
  },
  {
    "id": "imj_1_12",
    "num": 12,
    "bab": 1,
    "babNum": 12,
    "babTitle": "Perkenalan & Profesi",
    "jp": "じっしゅうせい",
    "romaji": "jisshuusei",
    "arti": "peserta pemagangan teknis"
  },
  {
    "id": "imj_1_13",
    "num": 13,
    "bab": 1,
    "babNum": 13,
    "babTitle": "Perkenalan & Profesi",
    "jp": "ぎんこういん",
    "romaji": "ginkouin",
    "arti": "pegawai bank"
  },
  {
    "id": "imj_1_14",
    "num": 14,
    "bab": 1,
    "babNum": 14,
    "babTitle": "Perkenalan & Profesi",
    "jp": "いしゃ",
    "romaji": "isha",
    "arti": "dokter"
  },
  {
    "id": "imj_1_15",
    "num": 15,
    "bab": 1,
    "babNum": 15,
    "babTitle": "Perkenalan & Profesi",
    "jp": "エンジニア",
    "romaji": "enjinia",
    "arti": "insinyur, teknisi"
  },
  {
    "id": "imj_1_16",
    "num": 16,
    "bab": 1,
    "babNum": 16,
    "babTitle": "Perkenalan & Profesi",
    "jp": "だいがく",
    "romaji": "daigaku",
    "arti": "universitas"
  },
  {
    "id": "imj_1_17",
    "num": 17,
    "bab": 1,
    "babNum": 17,
    "babTitle": "Perkenalan & Profesi",
    "jp": "びょういん",
    "romaji": "byouin",
    "arti": "rumah sakit"
  },
  {
    "id": "imj_1_18",
    "num": 18,
    "bab": 1,
    "babNum": 18,
    "babTitle": "Perkenalan & Profesi",
    "jp": "だれ (どなた)",
    "romaji": "dare (donata)",
    "arti": "siapa (bentuk sopan)"
  },
  {
    "id": "imj_1_19",
    "num": 19,
    "bab": 1,
    "babNum": 19,
    "babTitle": "Perkenalan & Profesi",
    "jp": "～さい",
    "romaji": "~sai",
    "arti": "umur ~ tahun"
  },
  {
    "id": "imj_1_20",
    "num": 20,
    "bab": 1,
    "babNum": 20,
    "babTitle": "Perkenalan & Profesi",
    "jp": "なんさい (おいくつ)",
    "romaji": "nansai (oikutsu)",
    "arti": "umur berapa (bentuk sopan)"
  },
  {
    "id": "imj_1_21",
    "num": 21,
    "bab": 1,
    "babNum": 21,
    "babTitle": "Perkenalan & Profesi",
    "jp": "はい / いいえ",
    "romaji": "hai / iie",
    "arti": "ya / tidak"
  },
  {
    "id": "imj_1_22",
    "num": 22,
    "bab": 1,
    "babNum": 22,
    "babTitle": "Perkenalan & Profesi",
    "jp": "はじめまして",
    "romaji": "hajimemashite",
    "arti": "perkenalkan"
  },
  {
    "id": "imj_1_23",
    "num": 23,
    "bab": 1,
    "babNum": 23,
    "babTitle": "Perkenalan & Profesi",
    "jp": "～から きました",
    "romaji": "~kara kimashita",
    "arti": "datang/berasal dari ~"
  },
  {
    "id": "imj_1_24",
    "num": 24,
    "bab": 1,
    "babNum": 24,
    "babTitle": "Perkenalan & Profesi",
    "jp": "どうぞ よろしく",
    "romaji": "douzo yoroshiku",
    "arti": "mohon kerja samanya / salam kenal"
  },
  {
    "id": "imj_2_1",
    "num": 25,
    "bab": 2,
    "babNum": 1,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "これ / それ / あれ",
    "romaji": "kore / sore / are",
    "arti": "ini / itu (dekat lawan bicara) / itu (jauh)"
  },
  {
    "id": "imj_2_2",
    "num": 26,
    "bab": 2,
    "babNum": 2,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "この～ / その～ / あの～",
    "romaji": "kono~ / sono~ / ano~",
    "arti": "~ ini / ~ itu / ~ itu (jauh)"
  },
  {
    "id": "imj_2_3",
    "num": 27,
    "bab": 2,
    "babNum": 3,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "ほん",
    "romaji": "hon",
    "arti": "buku"
  },
  {
    "id": "imj_2_4",
    "num": 28,
    "bab": 2,
    "babNum": 4,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "じしょ",
    "romaji": "jisho",
    "arti": "kamus"
  },
  {
    "id": "imj_2_5",
    "num": 29,
    "bab": 2,
    "babNum": 5,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "ざっし",
    "romaji": "zasshi",
    "arti": "majalah"
  },
  {
    "id": "imj_2_6",
    "num": 30,
    "bab": 2,
    "babNum": 6,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "しんぶん",
    "romaji": "shinbun",
    "arti": "koran"
  },
  {
    "id": "imj_2_7",
    "num": 31,
    "bab": 2,
    "babNum": 7,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "ノート",
    "romaji": "nooto",
    "arti": "buku catatan"
  },
  {
    "id": "imj_2_8",
    "num": 32,
    "bab": 2,
    "babNum": 8,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "てちょう",
    "romaji": "techou",
    "arti": "buku saku / agenda"
  },
  {
    "id": "imj_2_9",
    "num": 33,
    "bab": 2,
    "babNum": 9,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "めいし",
    "romaji": "meishi",
    "arti": "kartu nama"
  },
  {
    "id": "imj_2_10",
    "num": 34,
    "bab": 2,
    "babNum": 10,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "えんぴつ",
    "romaji": "enpitsu",
    "arti": "pensil"
  },
  {
    "id": "imj_2_11",
    "num": 35,
    "bab": 2,
    "babNum": 11,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "ボールペン",
    "romaji": "boorupen",
    "arti": "pulpen"
  },
  {
    "id": "imj_2_12",
    "num": 36,
    "bab": 2,
    "babNum": 12,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "シャープペンシル",
    "romaji": "shaapu penshiru",
    "arti": "pensil mekanik"
  },
  {
    "id": "imj_2_13",
    "num": 37,
    "bab": 2,
    "babNum": 13,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "かぎ",
    "romaji": "kagi",
    "arti": "kunci"
  },
  {
    "id": "imj_2_14",
    "num": 38,
    "bab": 2,
    "babNum": 14,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "とけい",
    "romaji": "tokei",
    "arti": "jam"
  },
  {
    "id": "imj_2_15",
    "num": 39,
    "bab": 2,
    "babNum": 15,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "かさ",
    "romaji": "kasa",
    "arti": "payung"
  },
  {
    "id": "imj_2_16",
    "num": 40,
    "bab": 2,
    "babNum": 16,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "かばん",
    "romaji": "kaban",
    "arti": "tas"
  },
  {
    "id": "imj_2_17",
    "num": 41,
    "bab": 2,
    "babNum": 17,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "テレビ / ラジオ",
    "romaji": "terebi / rajio",
    "arti": "televisi / radio"
  },
  {
    "id": "imj_2_18",
    "num": 42,
    "bab": 2,
    "babNum": 18,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "カメラ",
    "romaji": "kamera",
    "arti": "kamera"
  },
  {
    "id": "imj_2_19",
    "num": 43,
    "bab": 2,
    "babNum": 19,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "コンピューター",
    "romaji": "konpyuutaa",
    "arti": "komputer"
  },
  {
    "id": "imj_2_20",
    "num": 44,
    "bab": 2,
    "babNum": 20,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "くるま",
    "romaji": "kuruma",
    "arti": "mobil"
  },
  {
    "id": "imj_2_21",
    "num": 45,
    "bab": 2,
    "babNum": 21,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "つくえ / いす",
    "romaji": "tsukue / isu",
    "arti": "meja / kursi"
  },
  {
    "id": "imj_2_22",
    "num": 46,
    "bab": 2,
    "babNum": 22,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "コーヒー",
    "romaji": "koohii",
    "arti": "kopi"
  },
  {
    "id": "imj_2_23",
    "num": 47,
    "bab": 2,
    "babNum": 23,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "おみやげ",
    "romaji": "omiyage",
    "arti": "oleh-oleh"
  },
  {
    "id": "imj_2_24",
    "num": 48,
    "bab": 2,
    "babNum": 24,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "えいご / にほんご",
    "romaji": "eigo / nihongo",
    "arti": "bahasa Inggris / bahasa Jepang"
  },
  {
    "id": "imj_2_25",
    "num": 49,
    "bab": 2,
    "babNum": 25,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "なん",
    "romaji": "nan",
    "arti": "apa"
  },
  {
    "id": "imj_2_26",
    "num": 50,
    "bab": 2,
    "babNum": 26,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "そう",
    "romaji": "sou",
    "arti": "begitu"
  },
  {
    "id": "imj_2_27",
    "num": 51,
    "bab": 2,
    "babNum": 27,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "どうぞ",
    "romaji": "douzo",
    "arti": "silakan"
  },
  {
    "id": "imj_2_28",
    "num": 52,
    "bab": 2,
    "babNum": 28,
    "babTitle": "Benda di Sekitar & Kepemilikan",
    "jp": "どうも ありがとうございます",
    "romaji": "doumo arigatou gozaimasu",
    "arti": "terima kasih banyak"
  },
  {
    "id": "imj_3_1",
    "num": 53,
    "bab": 3,
    "babNum": 1,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "ここ / そこ / あそこ",
    "romaji": "koko / soko / asoko",
    "arti": "sini / situ / sana"
  },
  {
    "id": "imj_3_2",
    "num": 54,
    "bab": 3,
    "babNum": 2,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "どこ",
    "romaji": "doko",
    "arti": "di mana"
  },
  {
    "id": "imj_3_3",
    "num": 55,
    "bab": 3,
    "babNum": 3,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "こちら / そちら / あちら",
    "romaji": "kochira / sochira / achira",
    "arti": "sebelah sini / situ / sana (sopan)"
  },
  {
    "id": "imj_3_4",
    "num": 56,
    "bab": 3,
    "babNum": 4,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "どちら",
    "romaji": "dochira",
    "arti": "sebelah mana (sopan)"
  },
  {
    "id": "imj_3_5",
    "num": 57,
    "bab": 3,
    "babNum": 5,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "きょうしつ",
    "romaji": "kyoushitsu",
    "arti": "ruang kelas"
  },
  {
    "id": "imj_3_6",
    "num": 58,
    "bab": 3,
    "babNum": 6,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "しょくどう",
    "romaji": "shokudou",
    "arti": "kantin, ruang makan"
  },
  {
    "id": "imj_3_7",
    "num": 59,
    "bab": 3,
    "babNum": 7,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "じむしょ",
    "romaji": "jimusho",
    "arti": "kantor"
  },
  {
    "id": "imj_3_8",
    "num": 60,
    "bab": 3,
    "babNum": 8,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "かいぎしつ",
    "romaji": "kaigishitsu",
    "arti": "ruang rapat"
  },
  {
    "id": "imj_3_9",
    "num": 61,
    "bab": 3,
    "babNum": 9,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "うけつけ",
    "romaji": "uketsuke",
    "arti": "resepsionis"
  },
  {
    "id": "imj_3_10",
    "num": 62,
    "bab": 3,
    "babNum": 10,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "ロビー",
    "romaji": "robii",
    "arti": "lobi"
  },
  {
    "id": "imj_3_11",
    "num": 63,
    "bab": 3,
    "babNum": 11,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "へや",
    "romaji": "heya",
    "arti": "kamar, ruangan"
  },
  {
    "id": "imj_3_12",
    "num": 64,
    "bab": 3,
    "babNum": 12,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "トイレ (おてあらい)",
    "romaji": "toire (otearai)",
    "arti": "toilet"
  },
  {
    "id": "imj_3_13",
    "num": 65,
    "bab": 3,
    "babNum": 13,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "かいだん",
    "romaji": "kaidan",
    "arti": "tangga"
  },
  {
    "id": "imj_3_14",
    "num": 66,
    "bab": 3,
    "babNum": 14,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "エレベーター",
    "romaji": "erebeetaa",
    "arti": "lift"
  },
  {
    "id": "imj_3_15",
    "num": 67,
    "bab": 3,
    "babNum": 15,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "エスカレーター",
    "romaji": "esukareetaa",
    "arti": "eskalator"
  },
  {
    "id": "imj_3_16",
    "num": 68,
    "bab": 3,
    "babNum": 16,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "じどうはんばいき",
    "romaji": "jidou hanbaiki",
    "arti": "mesin penjual otomatis"
  },
  {
    "id": "imj_3_17",
    "num": 69,
    "bab": 3,
    "babNum": 17,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "でんわ",
    "romaji": "denwa",
    "arti": "telepon"
  },
  {
    "id": "imj_3_18",
    "num": 70,
    "bab": 3,
    "babNum": 18,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "おくに",
    "romaji": "okuni",
    "arti": "negara (sopan)"
  },
  {
    "id": "imj_3_19",
    "num": 71,
    "bab": 3,
    "babNum": 19,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "かいしゃ",
    "romaji": "kaisha",
    "arti": "perusahaan"
  },
  {
    "id": "imj_3_20",
    "num": 72,
    "bab": 3,
    "babNum": 20,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "こうじょう",
    "romaji": "koujou",
    "arti": "pabrik"
  },
  {
    "id": "imj_3_21",
    "num": 73,
    "bab": 3,
    "babNum": 21,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "うち",
    "romaji": "uchi",
    "arti": "rumah"
  },
  {
    "id": "imj_3_22",
    "num": 74,
    "bab": 3,
    "babNum": 22,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "くつ / ネクタイ",
    "romaji": "kutsu / nekutai",
    "arti": "sepatu / dasi"
  },
  {
    "id": "imj_3_23",
    "num": 75,
    "bab": 3,
    "babNum": 23,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "うりば",
    "romaji": "uriba",
    "arti": "konter penjualan"
  },
  {
    "id": "imj_3_24",
    "num": 76,
    "bab": 3,
    "babNum": 24,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "ちか",
    "romaji": "chika",
    "arti": "lantai bawah tanah"
  },
  {
    "id": "imj_3_25",
    "num": 77,
    "bab": 3,
    "babNum": 25,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "～かい (なんがい)",
    "romaji": "~kai (nangai)",
    "arti": "lantai ~ (lantai berapa)"
  },
  {
    "id": "imj_3_26",
    "num": 78,
    "bab": 3,
    "babNum": 26,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "～えん / いくら",
    "romaji": "~en / ikura",
    "arti": "~ yen / berapa harganya"
  },
  {
    "id": "imj_3_27",
    "num": 79,
    "bab": 3,
    "babNum": 27,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "ひゃく / せん / まん",
    "romaji": "hyaku / sen / man",
    "arti": "ratus / ribu / puluh ribu"
  },
  {
    "id": "imj_3_28",
    "num": 80,
    "bab": 3,
    "babNum": 28,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "すみません",
    "romaji": "sumimasen",
    "arti": "permisi, maaf"
  },
  {
    "id": "imj_3_29",
    "num": 81,
    "bab": 3,
    "babNum": 29,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "～を みせて ください",
    "romaji": "~o misete kudasai",
    "arti": "tolong perlihatkan ~"
  },
  {
    "id": "imj_3_30",
    "num": 82,
    "bab": 3,
    "babNum": 30,
    "babTitle": "Tempat, Arah & Harga",
    "jp": "～を ください",
    "romaji": "~o kudasai",
    "arti": "tolong beri saya ~"
  },
  {
    "id": "imj_4_1",
    "num": 83,
    "bab": 4,
    "babNum": 1,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "おきます",
    "romaji": "okimasu",
    "arti": "bangun tidur"
  },
  {
    "id": "imj_4_2",
    "num": 84,
    "bab": 4,
    "babNum": 2,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "ねます",
    "romaji": "nemasu",
    "arti": "tidur"
  },
  {
    "id": "imj_4_3",
    "num": 85,
    "bab": 4,
    "babNum": 3,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "はたらきます",
    "romaji": "hatarakimasu",
    "arti": "bekerja"
  },
  {
    "id": "imj_4_4",
    "num": 86,
    "bab": 4,
    "babNum": 4,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "やすみます",
    "romaji": "yasumimasu",
    "arti": "beristirahat, libur"
  },
  {
    "id": "imj_4_5",
    "num": 87,
    "bab": 4,
    "babNum": 5,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "べんきょうします",
    "romaji": "benkyou shimasu",
    "arti": "belajar"
  },
  {
    "id": "imj_4_6",
    "num": 88,
    "bab": 4,
    "babNum": 6,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "おわります",
    "romaji": "owarimasu",
    "arti": "selesai"
  },
  {
    "id": "imj_4_7",
    "num": 89,
    "bab": 4,
    "babNum": 7,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "デパート",
    "romaji": "depaato",
    "arti": "department store"
  },
  {
    "id": "imj_4_8",
    "num": 90,
    "bab": 4,
    "babNum": 8,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "ぎんこう",
    "romaji": "ginkou",
    "arti": "bank"
  },
  {
    "id": "imj_4_9",
    "num": 91,
    "bab": 4,
    "babNum": 9,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "ゆうびんきょく",
    "romaji": "yuubinkyoku",
    "arti": "kantor pos"
  },
  {
    "id": "imj_4_10",
    "num": 92,
    "bab": 4,
    "babNum": 10,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "としょかん",
    "romaji": "toshokan",
    "arti": "perpustakaan"
  },
  {
    "id": "imj_4_11",
    "num": 93,
    "bab": 4,
    "babNum": 11,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "びじゅつかん",
    "romaji": "bijutsukan",
    "arti": "gedung kesenian / museum seni"
  },
  {
    "id": "imj_4_12",
    "num": 94,
    "bab": 4,
    "babNum": 12,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "いま",
    "romaji": "ima",
    "arti": "sekarang"
  },
  {
    "id": "imj_4_13",
    "num": 95,
    "bab": 4,
    "babNum": 13,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "～じ / ～ふん (ぷん)",
    "romaji": "~ji / ~fun (pun)",
    "arti": "jam ~ / ~ menit"
  },
  {
    "id": "imj_4_14",
    "num": 96,
    "bab": 4,
    "babNum": 14,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "はん",
    "romaji": "han",
    "arti": "setengah (30 menit)"
  },
  {
    "id": "imj_4_15",
    "num": 97,
    "bab": 4,
    "babNum": 15,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "なんじ / なんぷん",
    "romaji": "nanji / nanpun",
    "arti": "jam berapa / berapa menit"
  },
  {
    "id": "imj_4_16",
    "num": 98,
    "bab": 4,
    "babNum": 16,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "ごぜん / ごご",
    "romaji": "gozen / gogo",
    "arti": "pagi (AM) / siang-malam (PM)"
  },
  {
    "id": "imj_4_17",
    "num": 99,
    "bab": 4,
    "babNum": 17,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "あさ / ひる / ばん (よる)",
    "romaji": "asa / hiru / ban (yoru)",
    "arti": "pagi / siang / malam"
  },
  {
    "id": "imj_4_18",
    "num": 100,
    "bab": 4,
    "babNum": 18,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "おととい / きのう",
    "romaji": "ototoi / kinou",
    "arti": "dua hari lalu / kemarin"
  },
  {
    "id": "imj_4_19",
    "num": 101,
    "bab": 4,
    "babNum": 19,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "きょう / あした / あさって",
    "romaji": "kyou / ashita / asatte",
    "arti": "hari ini / besok / lusa"
  },
  {
    "id": "imj_4_20",
    "num": 102,
    "bab": 4,
    "babNum": 20,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "けさ / こんばん",
    "romaji": "kesa / konban",
    "arti": "tadi pagi / nanti malam"
  },
  {
    "id": "imj_4_21",
    "num": 103,
    "bab": 4,
    "babNum": 21,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "やすみ / ひるやすみ",
    "romaji": "yasumi / hiruyasumi",
    "arti": "libur / istirahat siang"
  },
  {
    "id": "imj_4_22",
    "num": 104,
    "bab": 4,
    "babNum": 22,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "しけん / かいぎ",
    "romaji": "shiken / kaigi",
    "arti": "ujian / rapat"
  },
  {
    "id": "imj_4_23",
    "num": 105,
    "bab": 4,
    "babNum": 23,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "まいあさ / まいばん / まいにち",
    "romaji": "maiasa / maiban / mainichi",
    "arti": "setiap pagi / setiap malam / setiap hari"
  },
  {
    "id": "imj_4_24",
    "num": 106,
    "bab": 4,
    "babNum": 24,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "げつ・か・すい・もく・きん・ど・にちようび",
    "romaji": "getsu / ka / sui / moku / kin / do / nichiyoubi",
    "arti": "Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu"
  },
  {
    "id": "imj_4_25",
    "num": 107,
    "bab": 4,
    "babNum": 25,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "～から / ～まで",
    "romaji": "~kara / ~made",
    "arti": "dari ~ / sampai ~"
  },
  {
    "id": "imj_4_26",
    "num": 108,
    "bab": 4,
    "babNum": 26,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "たいへんですね",
    "romaji": "taihen desu ne",
    "arti": "berat ya / melelahkan ya"
  },
  {
    "id": "imj_4_27",
    "num": 109,
    "bab": 4,
    "babNum": 27,
    "babTitle": "Waktu, Hari & Aktivitas Harian",
    "jp": "ばんごう / なんばん",
    "romaji": "bangou / nanban",
    "arti": "nomor / nomor berapa"
  },
  {
    "id": "imj_5_1",
    "num": 110,
    "bab": 5,
    "babNum": 1,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "いきます",
    "romaji": "ikimasu",
    "arti": "pergi"
  },
  {
    "id": "imj_5_2",
    "num": 111,
    "bab": 5,
    "babNum": 2,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "きます",
    "romaji": "kimasu",
    "arti": "datang"
  },
  {
    "id": "imj_5_3",
    "num": 112,
    "bab": 5,
    "babNum": 3,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "かえります",
    "romaji": "kaerimasu",
    "arti": "pulang"
  },
  {
    "id": "imj_5_4",
    "num": 113,
    "bab": 5,
    "babNum": 4,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "がっこう",
    "romaji": "gakkou",
    "arti": "sekolah"
  },
  {
    "id": "imj_5_5",
    "num": 114,
    "bab": 5,
    "babNum": 5,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "スーパー",
    "romaji": "suupaa",
    "arti": "supermarket"
  },
  {
    "id": "imj_5_6",
    "num": 115,
    "bab": 5,
    "babNum": 6,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "えき",
    "romaji": "eki",
    "arti": "stasiun"
  },
  {
    "id": "imj_5_7",
    "num": 116,
    "bab": 5,
    "babNum": 7,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "ひこうき",
    "romaji": "hikouki",
    "arti": "pesawat terbang"
  },
  {
    "id": "imj_5_8",
    "num": 117,
    "bab": 5,
    "babNum": 8,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "ふね",
    "romaji": "fune",
    "arti": "kapal laut"
  },
  {
    "id": "imj_5_9",
    "num": 118,
    "bab": 5,
    "babNum": 9,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "でんしゃ",
    "romaji": "densha",
    "arti": "kereta listrik"
  },
  {
    "id": "imj_5_10",
    "num": 119,
    "bab": 5,
    "babNum": 10,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "ちかてつ",
    "romaji": "chikatetsu",
    "arti": "kereta bawah tanah"
  },
  {
    "id": "imj_5_11",
    "num": 120,
    "bab": 5,
    "babNum": 11,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "しんかんせん",
    "romaji": "shinkansen",
    "arti": "kereta peluru (Shinkansen)"
  },
  {
    "id": "imj_5_12",
    "num": 121,
    "bab": 5,
    "babNum": 12,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "バス / タクシー",
    "romaji": "basu / takushii",
    "arti": "bus / taksi"
  },
  {
    "id": "imj_5_13",
    "num": 122,
    "bab": 5,
    "babNum": 13,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "じてんしゃ",
    "romaji": "jitensha",
    "arti": "sepeda"
  },
  {
    "id": "imj_5_14",
    "num": 123,
    "bab": 5,
    "babNum": 14,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "あるいて",
    "romaji": "aruite",
    "arti": "berjalan kaki"
  },
  {
    "id": "imj_5_15",
    "num": 124,
    "bab": 5,
    "babNum": 15,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "ひと / ともだち",
    "romaji": "hito / tomodachi",
    "arti": "orang / teman"
  },
  {
    "id": "imj_5_16",
    "num": 125,
    "bab": 5,
    "babNum": 16,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "かれ / かのじょ",
    "romaji": "kare / kanojo",
    "arti": "dia (laki-laki), pacar / dia (perempuan), pacar"
  },
  {
    "id": "imj_5_17",
    "num": 126,
    "bab": 5,
    "babNum": 17,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "かぞく",
    "romaji": "kazoku",
    "arti": "keluarga"
  },
  {
    "id": "imj_5_18",
    "num": 127,
    "bab": 5,
    "babNum": 18,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "ひとりで",
    "romaji": "hitoride",
    "arti": "sendirian"
  },
  {
    "id": "imj_5_19",
    "num": 128,
    "bab": 5,
    "babNum": 19,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "せんしゅう / こんしゅう / らいしゅう",
    "romaji": "senshuu / konshuu / raishuu",
    "arti": "minggu lalu / minggu ini / minggu depan"
  },
  {
    "id": "imj_5_20",
    "num": 129,
    "bab": 5,
    "babNum": 20,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "せんげつ / こんげつ / らいげつ",
    "romaji": "sengetsu / kongetsu / raigetsu",
    "arti": "bulan lalu / bulan ini / bulan depan"
  },
  {
    "id": "imj_5_21",
    "num": 130,
    "bab": 5,
    "babNum": 21,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "きょねん / ことし / らいねん",
    "romaji": "kyonen / kotoshi / rainen",
    "arti": "tahun lalu / tahun ini / tahun depan"
  },
  {
    "id": "imj_5_22",
    "num": 131,
    "bab": 5,
    "babNum": 22,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "～ねん / ～がつ / ～にち",
    "romaji": "~nen / ~gatsu / ~nichi",
    "arti": "tahun ~ / bulan ~ / tanggal ~"
  },
  {
    "id": "imj_5_23",
    "num": 132,
    "bab": 5,
    "babNum": 23,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "いつ",
    "romaji": "itsu",
    "arti": "kapan"
  },
  {
    "id": "imj_5_24",
    "num": 133,
    "bab": 5,
    "babNum": 24,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "たんじょうび",
    "romaji": "tanjoubi",
    "arti": "hari ulang tahun"
  },
  {
    "id": "imj_5_25",
    "num": 134,
    "bab": 5,
    "babNum": 25,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "ふつう / きゅうこう / とっきゅう",
    "romaji": "futsuu / kyuukou / tokkyuu",
    "arti": "kereta biasa / ekspres / ekspres terbatas"
  },
  {
    "id": "imj_5_26",
    "num": 135,
    "bab": 5,
    "babNum": 26,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "つぎの",
    "romaji": "tsugi no",
    "arti": "yang berikutnya"
  },
  {
    "id": "imj_5_27",
    "num": 136,
    "bab": 5,
    "babNum": 27,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "どういたしまして",
    "romaji": "dou itashimashite",
    "arti": "sama-sama"
  },
  {
    "id": "imj_5_28",
    "num": 137,
    "bab": 5,
    "babNum": 28,
    "babTitle": "Perpindahan, Transportasi & Kalender",
    "jp": "～ばんせん",
    "romaji": "~bansen",
    "arti": "peron nomor ~"
  },
  {
    "id": "imj_6_1",
    "num": 138,
    "bab": 6,
    "babNum": 1,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "たべます",
    "romaji": "tabemasu",
    "arti": "makan"
  },
  {
    "id": "imj_6_2",
    "num": 139,
    "bab": 6,
    "babNum": 2,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "のみます",
    "romaji": "nomimasu",
    "arti": "minum"
  },
  {
    "id": "imj_6_3",
    "num": 140,
    "bab": 6,
    "babNum": 3,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "すいます",
    "romaji": "suimasu",
    "arti": "menghisap (rokok)"
  },
  {
    "id": "imj_6_4",
    "num": 141,
    "bab": 6,
    "babNum": 4,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "みます",
    "romaji": "mimasu",
    "arti": "melihat, menonton"
  },
  {
    "id": "imj_6_5",
    "num": 142,
    "bab": 6,
    "babNum": 5,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "ききます",
    "romaji": "kikimasu",
    "arti": "mendengar"
  },
  {
    "id": "imj_6_6",
    "num": 143,
    "bab": 6,
    "babNum": 6,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "よみます",
    "romaji": "yomimasu",
    "arti": "membaca"
  },
  {
    "id": "imj_6_7",
    "num": 144,
    "bab": 6,
    "babNum": 7,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "かきます",
    "romaji": "kakimasu",
    "arti": "menulis, menggambar"
  },
  {
    "id": "imj_6_8",
    "num": 145,
    "bab": 6,
    "babNum": 8,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "かいます",
    "romaji": "kaimasu",
    "arti": "membeli"
  },
  {
    "id": "imj_6_9",
    "num": 146,
    "bab": 6,
    "babNum": 9,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "とります (しゃしんを)",
    "romaji": "torimasu (shashin o)",
    "arti": "mengambil (foto)"
  },
  {
    "id": "imj_6_10",
    "num": 147,
    "bab": 6,
    "babNum": 10,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "します",
    "romaji": "shimasu",
    "arti": "melakukan"
  },
  {
    "id": "imj_6_11",
    "num": 148,
    "bab": 6,
    "babNum": 11,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "あいます (ともだちに)",
    "romaji": "aimasu (tomodachi ni)",
    "arti": "bertemu (teman)"
  },
  {
    "id": "imj_6_12",
    "num": 149,
    "bab": 6,
    "babNum": 12,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "ごはん / あさごはん / ひるごはん / ばんごはん",
    "romaji": "gohan / asagohan / hirugohan / bangohan",
    "arti": "nasi / sarapan / makan siang / makan malam"
  },
  {
    "id": "imj_6_13",
    "num": 150,
    "bab": 6,
    "babNum": 13,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "パン / たまご / にく / さかな",
    "romaji": "pan / tamago / niku / sakana",
    "arti": "roti / telur / daging / ikan"
  },
  {
    "id": "imj_6_14",
    "num": 151,
    "bab": 6,
    "babNum": 14,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "やさい / くだもの",
    "romaji": "yasai / kudamono",
    "arti": "sayuran / buah-buahan"
  },
  {
    "id": "imj_6_15",
    "num": 152,
    "bab": 6,
    "babNum": 15,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "みず / おちゃ / こうちゃ / ぎゅうにゅう",
    "romaji": "mizu / ocha / koucha / gyuunyuu",
    "arti": "air / teh hijau / teh hitam / susu sapi"
  },
  {
    "id": "imj_6_16",
    "num": 153,
    "bab": 6,
    "babNum": 16,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "ジュース / ビール / おさけ",
    "romaji": "juusu / biiru / osake",
    "arti": "jus / bir / minuman beralkohol"
  },
  {
    "id": "imj_6_17",
    "num": 154,
    "bab": 6,
    "babNum": 17,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "えいが / てがみ / レポート",
    "romaji": "eiga / tegami / repooto",
    "arti": "film / surat / laporan"
  },
  {
    "id": "imj_6_18",
    "num": 155,
    "bab": 6,
    "babNum": 18,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "みせ / にわ",
    "romaji": "mise / niwa",
    "arti": "toko / halaman, taman"
  },
  {
    "id": "imj_6_19",
    "num": 156,
    "bab": 6,
    "babNum": 19,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "しゅくだい",
    "romaji": "shukudai",
    "arti": "pekerjaan rumah (PR)"
  },
  {
    "id": "imj_6_20",
    "num": 157,
    "bab": 6,
    "babNum": 20,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "いっしょに",
    "romaji": "issho ni",
    "arti": "bersama-sama"
  },
  {
    "id": "imj_6_21",
    "num": 158,
    "bab": 6,
    "babNum": 21,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "ちょっと",
    "romaji": "chotto",
    "arti": "sebentar, sedikit"
  },
  {
    "id": "imj_6_22",
    "num": 159,
    "bab": 6,
    "babNum": 22,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "いつも / ときどき",
    "romaji": "itsumo / tokidoki",
    "arti": "selalu / kadang-kadang"
  },
  {
    "id": "imj_6_23",
    "num": 160,
    "bab": 6,
    "babNum": 23,
    "babTitle": "Makanan, Minuman & Aktivitas Objek",
    "jp": "それから",
    "romaji": "sorekara",
    "arti": "setelah itu, kemudian"
  },
  {
    "id": "imj_7_1",
    "num": 161,
    "bab": 7,
    "babNum": 1,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "きります",
    "romaji": "kirimasu",
    "arti": "memotong"
  },
  {
    "id": "imj_7_2",
    "num": 162,
    "bab": 7,
    "babNum": 2,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "おくります",
    "romaji": "okurimasu",
    "arti": "mengirim"
  },
  {
    "id": "imj_7_3",
    "num": 163,
    "bab": 7,
    "babNum": 3,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "あげます",
    "romaji": "agemasu",
    "arti": "memberi"
  },
  {
    "id": "imj_7_4",
    "num": 164,
    "bab": 7,
    "babNum": 4,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "もらいます",
    "romaji": "moraimasu",
    "arti": "menerima"
  },
  {
    "id": "imj_7_5",
    "num": 165,
    "bab": 7,
    "babNum": 5,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "かします",
    "romaji": "kashimasu",
    "arti": "meminjamkan"
  },
  {
    "id": "imj_7_6",
    "num": 166,
    "bab": 7,
    "babNum": 6,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "かります",
    "romaji": "karimasu",
    "arti": "meminjam"
  },
  {
    "id": "imj_7_7",
    "num": 167,
    "bab": 7,
    "babNum": 7,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "おしえます",
    "romaji": "oshiemasu",
    "arti": "mengajar, memberitahu"
  },
  {
    "id": "imj_7_8",
    "num": 168,
    "bab": 7,
    "babNum": 8,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "ならいます",
    "romaji": "naraimasu",
    "arti": "belajar (dari seseorang)"
  },
  {
    "id": "imj_7_9",
    "num": 169,
    "bab": 7,
    "babNum": 9,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "かけます (でんわを)",
    "romaji": "kakemasu (denwa o)",
    "arti": "menelepon"
  },
  {
    "id": "imj_7_10",
    "num": 170,
    "bab": 7,
    "babNum": 10,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "て / はし / スプーン / ナイフ / フォーク",
    "romaji": "te / hashi / supuun / naifu / fooku",
    "arti": "tangan / sumpit / sendok / pisau / garpu"
  },
  {
    "id": "imj_7_11",
    "num": 171,
    "bab": 7,
    "babNum": 11,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "はさみ / パソコン / ケータイ",
    "romaji": "hasami / pasokon / keetai",
    "arti": "gunting / komputer pribadi / ponsel"
  },
  {
    "id": "imj_7_12",
    "num": 172,
    "bab": 7,
    "babNum": 12,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "メール / かみ / はな / シャツ",
    "romaji": "meeru / kami / hana / shatsu",
    "arti": "email / kertas / bunga / kemeja"
  },
  {
    "id": "imj_7_13",
    "num": 173,
    "bab": 7,
    "babNum": 13,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "プレゼント / にもつ / おかね",
    "romaji": "purezento / nimotsu / okane",
    "arti": "hadiah / barang bawaan / uang"
  },
  {
    "id": "imj_7_14",
    "num": 174,
    "bab": 7,
    "babNum": 14,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "きっぷ",
    "romaji": "kippu",
    "arti": "karcis, tiket"
  },
  {
    "id": "imj_7_15",
    "num": 175,
    "bab": 7,
    "babNum": 15,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "ちち / はは / おとうさん / おかあさん",
    "romaji": "chichi / haha / otousan / okaasan",
    "arti": "ayah (sendiri) / ibu (sendiri) / ayah (orang lain) / ibu (orang lain)"
  },
  {
    "id": "imj_7_16",
    "num": 176,
    "bab": 7,
    "babNum": 16,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "もう / まだ",
    "romaji": "mou / mada",
    "arti": "sudah / belum"
  },
  {
    "id": "imj_7_17",
    "num": 177,
    "bab": 7,
    "babNum": 17,
    "babTitle": "Alat, Memberi & Menerima",
    "jp": "これから",
    "romaji": "korekara",
    "arti": "mulai sekarang"
  },
  {
    "id": "imj_8_1",
    "num": 178,
    "bab": 8,
    "babNum": 1,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "ハンサム (な)",
    "romaji": "hansamu (na)",
    "arti": "tampan"
  },
  {
    "id": "imj_8_2",
    "num": 179,
    "bab": 8,
    "babNum": 2,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "きれい (な)",
    "romaji": "kirei (na)",
    "arti": "cantik, bersih"
  },
  {
    "id": "imj_8_3",
    "num": 180,
    "bab": 8,
    "babNum": 3,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "しずか (な) / にぎやか (な)",
    "romaji": "shizuka (na) / nigiyaka (na)",
    "arti": "tenang, sepi / ramai"
  },
  {
    "id": "imj_8_4",
    "num": 181,
    "bab": 8,
    "babNum": 4,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "ゆうめい (な) / しんせつ (な)",
    "romaji": "yuumei (na) / shinsetsu (na)",
    "arti": "terkenal / ramah, baik hati"
  },
  {
    "id": "imj_8_5",
    "num": 182,
    "bab": 8,
    "babNum": 5,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "げんき (な) / ひま (な)",
    "romaji": "genki (na) / hima (na)",
    "arti": "sehat, bersemangat / senggang"
  },
  {
    "id": "imj_8_6",
    "num": 183,
    "bab": 8,
    "babNum": 6,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "べんり (な) / すてき (な)",
    "romaji": "benri (na) / suteki (na)",
    "arti": "praktis / bagus sekali"
  },
  {
    "id": "imj_8_7",
    "num": 184,
    "bab": 8,
    "babNum": 7,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "おおきい / ちいさい",
    "romaji": "ookii / chiisai",
    "arti": "besar / kecil"
  },
  {
    "id": "imj_8_8",
    "num": 185,
    "bab": 8,
    "babNum": 8,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "あたらしい / ふるい",
    "romaji": "atarashii / furui",
    "arti": "baru / lama, tua (benda)"
  },
  {
    "id": "imj_8_9",
    "num": 186,
    "bab": 8,
    "babNum": 9,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "いい (よい) / わるい",
    "romaji": "ii (yoi) / warui",
    "arti": "bagus / buruk"
  },
  {
    "id": "imj_8_10",
    "num": 187,
    "bab": 8,
    "babNum": 10,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "あつい / さむい / つめたい",
    "romaji": "atsui / samui / tsumetai",
    "arti": "panas / dingin (cuaca) / dingin (benda)"
  },
  {
    "id": "imj_8_11",
    "num": 188,
    "bab": 8,
    "babNum": 11,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "むずかしい / やさしい",
    "romaji": "muzukashii / yasashii",
    "arti": "sulit / mudah"
  },
  {
    "id": "imj_8_12",
    "num": 189,
    "bab": 8,
    "babNum": 12,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "たかい / やすい / ひくい",
    "romaji": "takai / yasui / hikui",
    "arti": "mahal, tinggi / murah / rendah"
  },
  {
    "id": "imj_8_13",
    "num": 190,
    "bab": 8,
    "babNum": 13,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "おもしろい / おいしい / いそがしい",
    "romaji": "omoshiroi / oishii / isogashii",
    "arti": "menarik / enak / sibuk"
  },
  {
    "id": "imj_8_14",
    "num": 191,
    "bab": 8,
    "babNum": 14,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "たのしい",
    "romaji": "tanoshii",
    "arti": "menyenangkan"
  },
  {
    "id": "imj_8_15",
    "num": 192,
    "bab": 8,
    "babNum": 15,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "しろい / くろい / あかい / あおい",
    "romaji": "shiroi / kuroi / akai / aoi",
    "arti": "putih / hitam / merah / biru"
  },
  {
    "id": "imj_8_16",
    "num": 193,
    "bab": 8,
    "babNum": 16,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "さくら / やま / まち",
    "romaji": "sakura / yama / machi",
    "arti": "bunga sakura / gunung / kota"
  },
  {
    "id": "imj_8_17",
    "num": 194,
    "bab": 8,
    "babNum": 17,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "たべもの / ところ / りょう",
    "romaji": "tabemono / tokoro / ryou",
    "arti": "makanan / tempat / asrama"
  },
  {
    "id": "imj_8_18",
    "num": 195,
    "bab": 8,
    "babNum": 18,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "せいかつ / おしごと",
    "romaji": "seikatsu / oshigoto",
    "arti": "kehidupan / pekerjaan"
  },
  {
    "id": "imj_8_19",
    "num": 196,
    "bab": 8,
    "babNum": 19,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "どう / どんな～",
    "romaji": "dou / donna~",
    "arti": "bagaimana / ~ yang bagaimana"
  },
  {
    "id": "imj_8_20",
    "num": 197,
    "bab": 8,
    "babNum": 20,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "とても / あまり",
    "romaji": "totemo / amari",
    "arti": "sangat / tidak begitu (diikuti negatif)"
  },
  {
    "id": "imj_8_21",
    "num": 198,
    "bab": 8,
    "babNum": 21,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "そして / ～が、～",
    "romaji": "soshite / ~ga, ~",
    "arti": "dan, kemudian / ~, tetapi ~"
  },
  {
    "id": "imj_8_22",
    "num": 199,
    "bab": 8,
    "babNum": 22,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "おおい",
    "romaji": "ooi",
    "arti": "banyak"
  },
  {
    "id": "imj_8_23",
    "num": 200,
    "bab": 8,
    "babNum": 23,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "おてら",
    "romaji": "otera",
    "arti": "kuil"
  },
  {
    "id": "imj_8_24",
    "num": 201,
    "bab": 8,
    "babNum": 24,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "かさ",
    "romaji": "kasa",
    "arti": "payung"
  },
  {
    "id": "imj_8_25",
    "num": 202,
    "bab": 8,
    "babNum": 25,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "かべ",
    "romaji": "kabe",
    "arti": "dinding"
  },
  {
    "id": "imj_8_26",
    "num": 203,
    "bab": 8,
    "babNum": 26,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "かわいい",
    "romaji": "kawaii",
    "arti": "cantik, lucu"
  },
  {
    "id": "imj_8_27",
    "num": 204,
    "bab": 8,
    "babNum": 27,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "きもちがいい",
    "romaji": "kimochi ga ii",
    "arti": "perasaannya baik"
  },
  {
    "id": "imj_8_28",
    "num": 205,
    "bab": 8,
    "babNum": 28,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "きびしい",
    "romaji": "kibishii",
    "arti": "keras (peraturan, pekerjaan)"
  },
  {
    "id": "imj_8_29",
    "num": 206,
    "bab": 8,
    "babNum": 29,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "くうき",
    "romaji": "kuuki",
    "arti": "udara"
  },
  {
    "id": "imj_8_30",
    "num": 207,
    "bab": 8,
    "babNum": 30,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "けんせつ",
    "romaji": "kensetsu",
    "arti": "bangunan"
  },
  {
    "id": "imj_8_31",
    "num": 208,
    "bab": 8,
    "babNum": 31,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "さびしい",
    "romaji": "sabishii",
    "arti": "sepi"
  },
  {
    "id": "imj_8_32",
    "num": 209,
    "bab": 8,
    "babNum": 32,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "じゅうたい",
    "romaji": "juutai",
    "arti": "macet"
  },
  {
    "id": "imj_8_33",
    "num": 210,
    "bab": 8,
    "babNum": 33,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "すずしい",
    "romaji": "suzushii",
    "arti": "sejuk"
  },
  {
    "id": "imj_8_34",
    "num": 211,
    "bab": 8,
    "babNum": 34,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "せ",
    "romaji": "se",
    "arti": "badan"
  },
  {
    "id": "imj_8_35",
    "num": 212,
    "bab": 8,
    "babNum": 35,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "つゆ",
    "romaji": "tsuyu",
    "arti": "musim hujan"
  },
  {
    "id": "imj_8_36",
    "num": 213,
    "bab": 8,
    "babNum": 36,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "ときどき",
    "romaji": "tokidoki",
    "arti": "kadang-kadang"
  },
  {
    "id": "imj_8_37",
    "num": 214,
    "bab": 8,
    "babNum": 37,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "ぬります",
    "romaji": "nurimasu",
    "arti": "mengecat"
  },
  {
    "id": "imj_8_38",
    "num": 215,
    "bab": 8,
    "babNum": 38,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "ふゆ",
    "romaji": "fuyu",
    "arti": "musim dingin"
  },
  {
    "id": "imj_8_39",
    "num": 216,
    "bab": 8,
    "babNum": 39,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "ふるさと",
    "romaji": "furusato",
    "arti": "kampung halaman"
  },
  {
    "id": "imj_8_40",
    "num": 217,
    "bab": 8,
    "babNum": 40,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "ペンキ",
    "romaji": "penki",
    "arti": "cat"
  },
  {
    "id": "imj_8_41",
    "num": 218,
    "bab": 8,
    "babNum": 41,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "ホームシック",
    "romaji": "hoomushikku",
    "arti": "rindu kampung halaman"
  },
  {
    "id": "imj_8_42",
    "num": 219,
    "bab": 8,
    "babNum": 42,
    "babTitle": "Kata Sifat (Keiyoushi) & Kesan",
    "jp": "みどり",
    "romaji": "midori",
    "arti": "hijau"
  },
  {
    "id": "imj_9_1",
    "num": 220,
    "bab": 9,
    "babNum": 1,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "わかります",
    "romaji": "wakarimasu",
    "arti": "mengerti"
  },
  {
    "id": "imj_9_2",
    "num": 221,
    "bab": 9,
    "babNum": 2,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "あります",
    "romaji": "arimasu",
    "arti": "ada, memiliki (benda)"
  },
  {
    "id": "imj_9_3",
    "num": 222,
    "bab": 9,
    "babNum": 3,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "すき (な) / きらい (な)",
    "romaji": "suki (na) / kirai (na)",
    "arti": "suka / benci, tidak suka"
  },
  {
    "id": "imj_9_4",
    "num": 223,
    "bab": 9,
    "babNum": 4,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "じょうず (な) / へた (な)",
    "romaji": "jouzu (na) / heta (na)",
    "arti": "pandai / tidak pandai"
  },
  {
    "id": "imj_9_5",
    "num": 224,
    "bab": 9,
    "babNum": 5,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "りょうり / のみもの",
    "romaji": "ryouri / nomimono",
    "arti": "masakan / minuman"
  },
  {
    "id": "imj_9_6",
    "num": 225,
    "bab": 9,
    "babNum": 6,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "スポーツ / やきゅう / ダンス",
    "romaji": "supootsu / yakyuu / dansu",
    "arti": "olahraga / bisbol / dansa"
  },
  {
    "id": "imj_9_7",
    "num": 226,
    "bab": 9,
    "babNum": 7,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "おんがく / うた",
    "romaji": "ongaku / uta",
    "arti": "musik / lagu"
  },
  {
    "id": "imj_9_8",
    "num": 227,
    "bab": 9,
    "babNum": 8,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "カラオケ / かぶき",
    "romaji": "karaoke / kabuki",
    "arti": "karaoke / kabuki"
  },
  {
    "id": "imj_9_9",
    "num": 228,
    "bab": 9,
    "babNum": 9,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "え / じ / かんじ",
    "romaji": "e / ji / kanji",
    "arti": "gambar / huruf / kanji"
  },
  {
    "id": "imj_9_10",
    "num": 229,
    "bab": 9,
    "babNum": 10,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "ひらがな / かたかな / ローマじ",
    "romaji": "hiragana / katakana / roomaji",
    "arti": "hiragana / katakana / huruf latin"
  },
  {
    "id": "imj_9_11",
    "num": 230,
    "bab": 9,
    "babNum": 11,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "こまかいおかね",
    "romaji": "komakai okane",
    "arti": "uang receh / pecahan kecil"
  },
  {
    "id": "imj_9_12",
    "num": 231,
    "bab": 9,
    "babNum": 12,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "じかん / ようじ / やくそく",
    "romaji": "jikan / youji / yakusoku",
    "arti": "waktu / urusan / janji"
  },
  {
    "id": "imj_9_13",
    "num": 232,
    "bab": 9,
    "babNum": 13,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "よく / だいたい / たくさん / すこし",
    "romaji": "yoku / daitai / takusan / sukoshi",
    "arti": "dengan baik / kira-kira / banyak / sedikit"
  },
  {
    "id": "imj_9_14",
    "num": 233,
    "bab": 9,
    "babNum": 14,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "ぜんぜん / はやく",
    "romaji": "zenzen / hayaku",
    "arti": "sama sekali (negatif) / dengan cepat"
  },
  {
    "id": "imj_9_15",
    "num": 234,
    "bab": 9,
    "babNum": 15,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "～から / どうして",
    "romaji": "~kara / doushite",
    "arti": "karena ~ / kenapa"
  },
  {
    "id": "imj_9_16",
    "num": 235,
    "bab": 9,
    "babNum": 16,
    "babTitle": "Kesukaan, Kemampuan & Alasan",
    "jp": "ざんねんです (ね)",
    "romaji": "zannen desu (ne)",
    "arti": "sayang sekali ya"
  },
  {
    "id": "imj_10_1",
    "num": 236,
    "bab": 10,
    "babNum": 1,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "あります / います",
    "romaji": "arimasu / imasu",
    "arti": "ada (benda mati) / ada (makhluk hidup)"
  },
  {
    "id": "imj_10_2",
    "num": 237,
    "bab": 10,
    "babNum": 2,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "いろいろ (な)",
    "romaji": "iroiro (na)",
    "arti": "bermacam-macam"
  },
  {
    "id": "imj_10_3",
    "num": 238,
    "bab": 10,
    "babNum": 3,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "おとこのひと / おんなのひと",
    "romaji": "otoko no hito / onna no hito",
    "arti": "laki-laki / perempuan"
  },
  {
    "id": "imj_10_4",
    "num": 239,
    "bab": 10,
    "babNum": 4,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "おとこのこ / おんなのこ",
    "romaji": "otoko no ko / onna no ko",
    "arti": "anak laki-laki / anak perempuan"
  },
  {
    "id": "imj_10_5",
    "num": 240,
    "bab": 10,
    "babNum": 5,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "いぬ / ねこ",
    "romaji": "inu / neko",
    "arti": "anjing / kucing"
  },
  {
    "id": "imj_10_6",
    "num": 241,
    "bab": 10,
    "babNum": 6,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "き / もの",
    "romaji": "ki / mono",
    "arti": "pohon / barang"
  },
  {
    "id": "imj_10_7",
    "num": 242,
    "bab": 10,
    "babNum": 7,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "でんち / はこ / スイッチ",
    "romaji": "denchi / hako / suicchi",
    "arti": "baterai / kotak / sakelar"
  },
  {
    "id": "imj_10_8",
    "num": 243,
    "bab": 10,
    "babNum": 8,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "れいぞうこ / テーブル / ベッド",
    "romaji": "reizouko / teeburu / beddo",
    "arti": "kulkas / meja / tempat tidur"
  },
  {
    "id": "imj_10_9",
    "num": 244,
    "bab": 10,
    "babNum": 9,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "たな / ドア / まど",
    "romaji": "tana / doa / mado",
    "arti": "rak / pintu / jendela"
  },
  {
    "id": "imj_10_10",
    "num": 245,
    "bab": 10,
    "babNum": 10,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "ポスト / ビル / こうえん",
    "romaji": "posuto / biru / kouen",
    "arti": "kotak pos / gedung / taman"
  },
  {
    "id": "imj_10_11",
    "num": 246,
    "bab": 10,
    "babNum": 11,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "きっさてん / ほんや",
    "romaji": "kissaten / honya",
    "arti": "kedai kopi / toko buku"
  },
  {
    "id": "imj_10_12",
    "num": 247,
    "bab": 10,
    "babNum": 12,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "のりば / けん",
    "romaji": "noriba / ken",
    "arti": "tempat naik kendaraan / prefektur"
  },
  {
    "id": "imj_10_13",
    "num": 248,
    "bab": 10,
    "babNum": 13,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "うえ / した / まえ / うしろ",
    "romaji": "ue / shita / mae / ushiro",
    "arti": "atas / bawah / depan / belakang"
  },
  {
    "id": "imj_10_14",
    "num": 249,
    "bab": 10,
    "babNum": 14,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "みぎ / ひだり / なか / そと",
    "romaji": "migi / hidari / naka / soto",
    "arti": "kanan / kiri / dalam / luar"
  },
  {
    "id": "imj_10_15",
    "num": 250,
    "bab": 10,
    "babNum": 15,
    "babTitle": "Keberadaan & Posisi Benda",
    "jp": "となり / ちかく / あいだ",
    "romaji": "tonari / chikaku / aida",
    "arti": "sebelah / dekat / antara"
  },
  {
    "id": "imj_11_1",
    "num": 251,
    "bab": 11,
    "babNum": 1,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "います (こどもが)",
    "romaji": "imasu (kodomo ga)",
    "arti": "punya (anak)"
  },
  {
    "id": "imj_11_2",
    "num": 252,
    "bab": 11,
    "babNum": 2,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "います (にほんに)",
    "romaji": "imasu (nihon ni)",
    "arti": "berada / tinggal (di Jepang)"
  },
  {
    "id": "imj_11_3",
    "num": 253,
    "bab": 11,
    "babNum": 3,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "かかります",
    "romaji": "kakarimasu",
    "arti": "memerlukan (waktu/biaya)"
  },
  {
    "id": "imj_11_4",
    "num": 254,
    "bab": 11,
    "babNum": 4,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "やすみます (かいしゃを)",
    "romaji": "yasumimasu (kaisha o)",
    "arti": "libur / tidak masuk (kerja)"
  },
  {
    "id": "imj_11_5",
    "num": 255,
    "bab": 11,
    "babNum": 5,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "ひとつ～とお / いくつ",
    "romaji": "hitotsu~too / ikutsu",
    "arti": "1 sampai 10 buah / berapa buah"
  },
  {
    "id": "imj_11_6",
    "num": 256,
    "bab": 11,
    "babNum": 6,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "ひとり / ふたり / ～にん",
    "romaji": "hitori / futari / ~nin",
    "arti": "1 orang / 2 orang / ~ orang"
  },
  {
    "id": "imj_11_7",
    "num": 257,
    "bab": 11,
    "babNum": 7,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "～だい / ～まい / ～かい",
    "romaji": "~dai / ~mai / ~kai",
    "arti": "satuan mesin/kendaraan / benda tipis / kali"
  },
  {
    "id": "imj_11_8",
    "num": 258,
    "bab": 11,
    "babNum": 8,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "りんご / みかん / サンドイッチ / カレー",
    "romaji": "ringo / mikan / sandoicchi / karee",
    "arti": "apel / jeruk / roti lapis / kari"
  },
  {
    "id": "imj_11_9",
    "num": 259,
    "bab": 11,
    "babNum": 9,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "きって / はがき / ふうとう",
    "romaji": "kitte / hagaki / fuutou",
    "arti": "perangko / kartu pos / amplop"
  },
  {
    "id": "imj_11_10",
    "num": 260,
    "bab": 11,
    "babNum": 10,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "りょうしん / きょうだい",
    "romaji": "ryoushin / kyoudai",
    "arti": "orang tua / saudara kandung"
  },
  {
    "id": "imj_11_11",
    "num": 261,
    "bab": 11,
    "babNum": 11,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "あに / あね / おとうと / いもうと",
    "romaji": "ani / ane / otouto / imouto",
    "arti": "kakak laki-laki / kakak perempuan / adik laki-laki / adik perempuan (sendiri)"
  },
  {
    "id": "imj_11_12",
    "num": 262,
    "bab": 11,
    "babNum": 12,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "がいこく",
    "romaji": "gaikoku",
    "arti": "luar negeri"
  },
  {
    "id": "imj_11_13",
    "num": 263,
    "bab": 11,
    "babNum": 13,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "～じかん / ～しゅうかん / ～かげつ / ～ねん",
    "romaji": "~jikan / ~shuukan / ~kagetsu / ~nen",
    "arti": "~ jam / ~ minggu / ~ bulan / ~ tahun (durasi)"
  },
  {
    "id": "imj_11_14",
    "num": 264,
    "bab": 11,
    "babNum": 14,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "～ぐらい / どのくらい",
    "romaji": "~gurai / donokurai",
    "arti": "kira-kira ~ / berapa lama"
  },
  {
    "id": "imj_11_15",
    "num": 265,
    "bab": 11,
    "babNum": 15,
    "babTitle": "Kata Bilangan, Satuan & Durasi",
    "jp": "ぜんぶで / みんな / ～だけ",
    "romaji": "zenbu de / minna / ~dake",
    "arti": "semuanya / semua / hanya ~"
  },
  {
    "id": "imj_12_1",
    "num": 266,
    "bab": 12,
    "babNum": 1,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "かんたん (な)",
    "romaji": "kantan (na)",
    "arti": "mudah, sederhana"
  },
  {
    "id": "imj_12_2",
    "num": 267,
    "bab": 12,
    "babNum": 2,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "ちかい / とおい",
    "romaji": "chikai / tooi",
    "arti": "dekat / jauh"
  },
  {
    "id": "imj_12_3",
    "num": 268,
    "bab": 12,
    "babNum": 3,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "はやい / おそい",
    "romaji": "hayai / osoi",
    "arti": "cepat, awal / lambat, terlambat"
  },
  {
    "id": "imj_12_4",
    "num": 269,
    "bab": 12,
    "babNum": 4,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "おおい / すくない",
    "romaji": "ooi / sukunai",
    "arti": "banyak / sedikit"
  },
  {
    "id": "imj_12_5",
    "num": 270,
    "bab": 12,
    "babNum": 5,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "あたたかい / すずしい",
    "romaji": "atatakai / suzushii",
    "arti": "hangat / sejuk"
  },
  {
    "id": "imj_12_6",
    "num": 271,
    "bab": 12,
    "babNum": 6,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "あまい / からい",
    "romaji": "amai / karai",
    "arti": "manis / pedas"
  },
  {
    "id": "imj_12_7",
    "num": 272,
    "bab": 12,
    "babNum": 7,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "おもい / かるい",
    "romaji": "omoi / karui",
    "arti": "berat / ringan"
  },
  {
    "id": "imj_12_8",
    "num": 273,
    "bab": 12,
    "babNum": 8,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "いい (コーヒーが)",
    "romaji": "ii (koohii ga)",
    "arti": "lebih memilih / mau (kopi)"
  },
  {
    "id": "imj_12_9",
    "num": 274,
    "bab": 12,
    "babNum": 9,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "きせつ / はる / なつ / あき / ふゆ",
    "romaji": "kisetsu / haru / natsu / aki / fuyu",
    "arti": "musim / semi / panas / gugur / dingin"
  },
  {
    "id": "imj_12_10",
    "num": 275,
    "bab": 12,
    "babNum": 10,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "てんき / あめ / ゆき / くもり",
    "romaji": "tenki / ame / yuki / kumori",
    "arti": "cuaca / hujan / salju / mendung"
  },
  {
    "id": "imj_12_11",
    "num": 276,
    "bab": 12,
    "babNum": 11,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "ホテル / くうこう / うみ / せかい",
    "romaji": "hoteru / kuukou / umi / sekai",
    "arti": "hotel / bandara / laut / dunia"
  },
  {
    "id": "imj_12_12",
    "num": 277,
    "bab": 12,
    "babNum": 12,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "パーティー / おまつり",
    "romaji": "paatii / omatsuri",
    "arti": "pesta / festival"
  },
  {
    "id": "imj_12_13",
    "num": 278,
    "bab": 12,
    "babNum": 13,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "すきやき / さしみ / おすし / てんぷら",
    "romaji": "sukiyaki / sashimi / osushi / tenpura",
    "arti": "sukiyaki / sashimi / sushi / tempura"
  },
  {
    "id": "imj_12_14",
    "num": 279,
    "bab": 12,
    "babNum": 14,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "どちら / どちらも",
    "romaji": "dochira / dochira mo",
    "arti": "yang mana (dari 2) / keduanya"
  },
  {
    "id": "imj_12_15",
    "num": 280,
    "bab": 12,
    "babNum": 15,
    "babTitle": "Perbandingan, Cuaca & Musim",
    "jp": "ずっと / はじめて",
    "romaji": "zutto / hajimete",
    "arti": "jauh lebih / pertama kali"
  },
  {
    "id": "imj_13_1",
    "num": 281,
    "bab": 13,
    "babNum": 1,
    "babTitle": "Keinginan & Tujuan",
    "jp": "あそびます",
    "romaji": "asobimasu",
    "arti": "bermain"
  },
  {
    "id": "imj_13_2",
    "num": 282,
    "bab": 13,
    "babNum": 2,
    "babTitle": "Keinginan & Tujuan",
    "jp": "およぎます",
    "romaji": "oyogimasu",
    "arti": "berenang"
  },
  {
    "id": "imj_13_3",
    "num": 283,
    "bab": 13,
    "babNum": 3,
    "babTitle": "Keinginan & Tujuan",
    "jp": "むかえます",
    "romaji": "mukaemasu",
    "arti": "menjemput"
  },
  {
    "id": "imj_13_4",
    "num": 284,
    "bab": 13,
    "babNum": 4,
    "babTitle": "Keinginan & Tujuan",
    "jp": "つかれます",
    "romaji": "tsukaremasu",
    "arti": "lelah"
  },
  {
    "id": "imj_13_5",
    "num": 285,
    "bab": 13,
    "babNum": 5,
    "babTitle": "Keinginan & Tujuan",
    "jp": "だします (てがみを)",
    "romaji": "dashimasu (tegami o)",
    "arti": "mengirim (surat)"
  },
  {
    "id": "imj_13_6",
    "num": 286,
    "bab": 13,
    "babNum": 6,
    "babTitle": "Keinginan & Tujuan",
    "jp": "はいります (きっさてんに)",
    "romaji": "hairimasu (kissaten ni)",
    "arti": "masuk (ke kedai kopi)"
  },
  {
    "id": "imj_13_7",
    "num": 287,
    "bab": 13,
    "babNum": 7,
    "babTitle": "Keinginan & Tujuan",
    "jp": "でます (きっさてんを)",
    "romaji": "demasu (kissaten o)",
    "arti": "keluar (dari kedai kopi)"
  },
  {
    "id": "imj_13_8",
    "num": 288,
    "bab": 13,
    "babNum": 8,
    "babTitle": "Keinginan & Tujuan",
    "jp": "けっこんします",
    "romaji": "kekkon shimasu",
    "arti": "menikah"
  },
  {
    "id": "imj_13_9",
    "num": 289,
    "bab": 13,
    "babNum": 9,
    "babTitle": "Keinginan & Tujuan",
    "jp": "かいものします",
    "romaji": "kaimono shimasu",
    "arti": "berbelanja"
  },
  {
    "id": "imj_13_10",
    "num": 290,
    "bab": 13,
    "babNum": 10,
    "babTitle": "Keinginan & Tujuan",
    "jp": "しょくじします",
    "romaji": "shokuji shimasu",
    "arti": "makan (bersama)"
  },
  {
    "id": "imj_13_11",
    "num": 291,
    "bab": 13,
    "babNum": 11,
    "babTitle": "Keinginan & Tujuan",
    "jp": "さんぽします",
    "romaji": "sanpo shimasu",
    "arti": "berjalan-jalan"
  },
  {
    "id": "imj_13_12",
    "num": 292,
    "bab": 13,
    "babNum": 12,
    "babTitle": "Keinginan & Tujuan",
    "jp": "たいへん (な)",
    "romaji": "taihen (na)",
    "arti": "berat, susah"
  },
  {
    "id": "imj_13_13",
    "num": 293,
    "bab": 13,
    "babNum": 13,
    "babTitle": "Keinginan & Tujuan",
    "jp": "ほしい",
    "romaji": "hoshii",
    "arti": "ingin (benda)"
  },
  {
    "id": "imj_13_14",
    "num": 294,
    "bab": 13,
    "babNum": 14,
    "babTitle": "Keinginan & Tujuan",
    "jp": "さびしい",
    "romaji": "sabishii",
    "arti": "kesepian"
  },
  {
    "id": "imj_13_15",
    "num": 295,
    "bab": 13,
    "babNum": 15,
    "babTitle": "Keinginan & Tujuan",
    "jp": "ひろい / せまい",
    "romaji": "hiroi / semai",
    "arti": "luas / sempit"
  },
  {
    "id": "imj_13_16",
    "num": 296,
    "bab": 13,
    "babNum": 16,
    "babTitle": "Keinginan & Tujuan",
    "jp": "しやくしょ / プール / かわ",
    "romaji": "shiyakusho / puuru / kawa",
    "arti": "balai kota / kolam renang / sungai"
  },
  {
    "id": "imj_13_17",
    "num": 297,
    "bab": 13,
    "babNum": 17,
    "babTitle": "Keinginan & Tujuan",
    "jp": "けいざい / びじゅつ / つり / スキー",
    "romaji": "keizai / bijutsu / tsuri / sukii",
    "arti": "ekonomi / seni / memancing / ski"
  },
  {
    "id": "imj_13_18",
    "num": 298,
    "bab": 13,
    "babNum": 18,
    "babTitle": "Keinginan & Tujuan",
    "jp": "しゅうまつ",
    "romaji": "shuumatsu",
    "arti": "akhir pekan"
  },
  {
    "id": "imj_13_19",
    "num": 299,
    "bab": 13,
    "babNum": 19,
    "babTitle": "Keinginan & Tujuan",
    "jp": "～ごろ / なにか / どこか",
    "romaji": "~goro / nanika / dokoka",
    "arti": "sekitar ~ (waktu) / sesuatu / suatu tempat"
  },
  {
    "id": "imj_13_20",
    "num": 300,
    "bab": 13,
    "babNum": 20,
    "babTitle": "Keinginan & Tujuan",
    "jp": "のどが かわきます / おなかが すきます",
    "romaji": "nodo ga kawakimasu / onaka ga sukimasu",
    "arti": "haus / lapar"
  },
  {
    "id": "imj_14_1",
    "num": 301,
    "bab": 14,
    "babNum": 1,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "つけます / けします",
    "romaji": "tsukemasu / keshimasu",
    "arti": "menyalakan / mematikan"
  },
  {
    "id": "imj_14_2",
    "num": 302,
    "bab": 14,
    "babNum": 2,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "あけます / しめます",
    "romaji": "akemasu / shimemasu",
    "arti": "membuka / menutup"
  },
  {
    "id": "imj_14_3",
    "num": 303,
    "bab": 14,
    "babNum": 3,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "いそぎます / まちます",
    "romaji": "isogimasu / machimasu",
    "arti": "terburu-buru / menunggu"
  },
  {
    "id": "imj_14_4",
    "num": 304,
    "bab": 14,
    "babNum": 4,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "とめます / まがります",
    "romaji": "tomemasu / magarimasu",
    "arti": "menghentikan / berbelok"
  },
  {
    "id": "imj_14_5",
    "num": 305,
    "bab": 14,
    "babNum": 5,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "もちます / とります",
    "romaji": "mochimasu / torimasu",
    "arti": "membawa, memegang / mengambil"
  },
  {
    "id": "imj_14_6",
    "num": 306,
    "bab": 14,
    "babNum": 6,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "てつだいます / よびます",
    "romaji": "tetsudaimasu / yobimasu",
    "arti": "membantu / memanggil"
  },
  {
    "id": "imj_14_7",
    "num": 307,
    "bab": 14,
    "babNum": 7,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "はなします / みせます",
    "romaji": "hanashimasu / misemasu",
    "arti": "berbicara / memperlihatkan"
  },
  {
    "id": "imj_14_8",
    "num": 308,
    "bab": 14,
    "babNum": 8,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "おしえます (じゅうしょを)",
    "romaji": "oshiemasu (juusho o)",
    "arti": "memberitahu (alamat)"
  },
  {
    "id": "imj_14_9",
    "num": 309,
    "bab": 14,
    "babNum": 9,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "はじめます",
    "romaji": "hajimemasu",
    "arti": "memulai"
  },
  {
    "id": "imj_14_10",
    "num": 310,
    "bab": 14,
    "babNum": 10,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "ふります (あめが)",
    "romaji": "furimasu (ame ga)",
    "arti": "turun (hujan)"
  },
  {
    "id": "imj_14_11",
    "num": 311,
    "bab": 14,
    "babNum": 11,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "コピーします",
    "romaji": "kopii shimasu",
    "arti": "memfotokopi"
  },
  {
    "id": "imj_14_12",
    "num": 312,
    "bab": 14,
    "babNum": 12,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "エアコン / パスポート",
    "romaji": "eakon / pasupooto",
    "arti": "AC / paspor"
  },
  {
    "id": "imj_14_13",
    "num": 313,
    "bab": 14,
    "babNum": 13,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "なまえ / じゅうしょ / ちず",
    "romaji": "namae / juusho / chizu",
    "arti": "nama / alamat / peta"
  },
  {
    "id": "imj_14_14",
    "num": 314,
    "bab": 14,
    "babNum": 14,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "しお / さとう",
    "romaji": "shio / satou",
    "arti": "garam / gula"
  },
  {
    "id": "imj_14_15",
    "num": 315,
    "bab": 14,
    "babNum": 15,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "もんだい / こたえ",
    "romaji": "mondai / kotae",
    "arti": "soal, masalah / jawaban"
  },
  {
    "id": "imj_14_16",
    "num": 316,
    "bab": 14,
    "babNum": 16,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "まっすぐ / ゆっくり / すぐ / また / あとで",
    "romaji": "massugu / yukkuri / sugu / mata / atode",
    "arti": "lurus / pelan-pelan / segera / lagi / nanti"
  },
  {
    "id": "imj_14_17",
    "num": 317,
    "bab": 14,
    "babNum": 17,
    "babTitle": "Instruksi, Bantuan & Bentuk ~Te",
    "jp": "もう すこし / もう～",
    "romaji": "mou sukoshi / mou~",
    "arti": "sedikit lagi / ~ lagi"
  },
  {
    "id": "imj_15_1",
    "num": 318,
    "bab": 15,
    "babNum": 1,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "たたちます (たちます) / すわります",
    "romaji": "tachimasu / suwarimasu",
    "arti": "berdiri / duduk"
  },
  {
    "id": "imj_15_2",
    "num": 319,
    "bab": 15,
    "babNum": 2,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "つかいます / おきます",
    "romaji": "tsukaimasu / okimasu",
    "arti": "menggunakan / meletakkan"
  },
  {
    "id": "imj_15_3",
    "num": 320,
    "bab": 15,
    "babNum": 3,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "つくります / うります",
    "romaji": "tsukurimasu / urimasu",
    "arti": "membuat / menjual"
  },
  {
    "id": "imj_15_4",
    "num": 321,
    "bab": 15,
    "babNum": 4,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "しります / すみます",
    "romaji": "shirimasu / sumimasu",
    "arti": "tahu, mengenal / tinggal"
  },
  {
    "id": "imj_15_5",
    "num": 322,
    "bab": 15,
    "babNum": 5,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "けんきゅうします",
    "romaji": "kenkyuu shimasu",
    "arti": "meneliti"
  },
  {
    "id": "imj_15_6",
    "num": 323,
    "bab": 15,
    "babNum": 6,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "おもいだします",
    "romaji": "omoidashimasu",
    "arti": "teringat"
  },
  {
    "id": "imj_15_7",
    "num": 324,
    "bab": 15,
    "babNum": 7,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "いらっしゃいます",
    "romaji": "irasshaimasu",
    "arti": "ada (bentuk sopan dari imasu)"
  },
  {
    "id": "imj_15_8",
    "num": 325,
    "bab": 15,
    "babNum": 8,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "しりょう / カタログ / じこくひょう",
    "romaji": "shiryou / katarogu / jikokuhyou",
    "arti": "data, bahan / katalog / jadwal kereta"
  },
  {
    "id": "imj_15_9",
    "num": 326,
    "bab": 15,
    "babNum": 9,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "ふく / せいひん / ソフト",
    "romaji": "fuku / seihin / sofuto",
    "arti": "pakaian / produk / perangkat lunak"
  },
  {
    "id": "imj_15_10",
    "num": 327,
    "bab": 15,
    "babNum": 10,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "せんもん / はいしゃ / とこや",
    "romaji": "senmon / haisha / tokoya",
    "arti": "jurusan, keahlian / dokter gigi / tukang cukur"
  },
  {
    "id": "imj_15_11",
    "num": 328,
    "bab": 15,
    "babNum": 11,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "どくしん / とくに",
    "romaji": "dokushin / tokuni",
    "arti": "lajang / khususnya"
  },
  {
    "id": "imj_15_12",
    "num": 329,
    "bab": 15,
    "babNum": 12,
    "babTitle": "Izin, Larangan & Keadaan (~Te Imasu)",
    "jp": "ごかぞく",
    "romaji": "gokazoku",
    "arti": "keluarga (orang lain)"
  },
  {
    "id": "imj_16_1",
    "num": 330,
    "bab": 16,
    "babNum": 1,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "のります (でんしゃに)",
    "romaji": "norimasu (densha ni)",
    "arti": "naik (kereta)"
  },
  {
    "id": "imj_16_2",
    "num": 331,
    "bab": 16,
    "babNum": 2,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "おります (でんしゃを)",
    "romaji": "orimasu (densha o)",
    "arti": "turun (dari kereta)"
  },
  {
    "id": "imj_16_3",
    "num": 332,
    "bab": 16,
    "babNum": 3,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "のりかえます",
    "romaji": "norikaemasu",
    "arti": "transit, ganti kendaraan"
  },
  {
    "id": "imj_16_4",
    "num": 333,
    "bab": 16,
    "babNum": 4,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "あびます (シャワーを)",
    "romaji": "abimasu (shawaa o)",
    "arti": "mandi (shower)"
  },
  {
    "id": "imj_16_5",
    "num": 334,
    "bab": 16,
    "babNum": 5,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "いれます / だします",
    "romaji": "iremasu / dashimasu",
    "arti": "memasukkan / mengeluarkan"
  },
  {
    "id": "imj_16_6",
    "num": 335,
    "bab": 16,
    "babNum": 6,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "はいります (だいがくに)",
    "romaji": "hairimasu (daigaku ni)",
    "arti": "masuk (universitas)"
  },
  {
    "id": "imj_16_7",
    "num": 336,
    "bab": 16,
    "babNum": 7,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "でます (だいがくを)",
    "romaji": "demasu (daigaku o)",
    "arti": "lulus (dari universitas)"
  },
  {
    "id": "imj_16_8",
    "num": 337,
    "bab": 16,
    "babNum": 8,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "やめます (かいしゃを)",
    "romaji": "yamemasu (kaisha o)",
    "arti": "berhenti (dari perusahaan)"
  },
  {
    "id": "imj_16_9",
    "num": 338,
    "bab": 16,
    "babNum": 9,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "おします",
    "romaji": "oshimasu",
    "arti": "menekan"
  },
  {
    "id": "imj_16_10",
    "num": 339,
    "bab": 16,
    "babNum": 10,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "わかい / ながい / みじかい",
    "romaji": "wakai / nagai / mijikai",
    "arti": "muda / panjang / pendek"
  },
  {
    "id": "imj_16_11",
    "num": 340,
    "bab": 16,
    "babNum": 11,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "あかるい / くらい",
    "romaji": "akarui / kurai",
    "arti": "terang / gelap"
  },
  {
    "id": "imj_16_12",
    "num": 341,
    "bab": 16,
    "babNum": 12,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "せが たかい / あたまが いい",
    "romaji": "se ga takai / atama ga ii",
    "arti": "berbadan tinggi / pintar"
  },
  {
    "id": "imj_16_13",
    "num": 342,
    "bab": 16,
    "babNum": 13,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "からだ / あたま / かみ / かお",
    "romaji": "karada / atama / kami / kao",
    "arti": "tubuh / kepala / rambut / wajah"
  },
  {
    "id": "imj_16_14",
    "num": 343,
    "bab": 16,
    "babNum": 14,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "め / みみ / くち / は",
    "romaji": "me / mimi / kuchi / ha",
    "arti": "mata / telinga / mulut / gigi"
  },
  {
    "id": "imj_16_15",
    "num": 344,
    "bab": 16,
    "babNum": 15,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "おなか / あし",
    "romaji": "onaka / ashi",
    "arti": "perut / kaki"
  },
  {
    "id": "imj_16_16",
    "num": 345,
    "bab": 16,
    "babNum": 16,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "サービス / ジョギング / シャワー",
    "romaji": "saabisu / jogingu / shawaa",
    "arti": "layanan / jogging / shower"
  },
  {
    "id": "imj_16_17",
    "num": 346,
    "bab": 16,
    "babNum": 17,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "みどり / おてら / じんじゃ",
    "romaji": "midori / otera / jinja",
    "arti": "hijau / kuil Buddha / kuil Shinto"
  },
  {
    "id": "imj_16_18",
    "num": 347,
    "bab": 16,
    "babNum": 18,
    "babTitle": "Urutan Aktivitas & Ciri Fisik",
    "jp": "どうやって / どの～",
    "romaji": "douyatte / dono~",
    "arti": "dengan cara bagaimana / ~ yang mana"
  },
  {
    "id": "imj_17_1",
    "num": 348,
    "bab": 17,
    "babNum": 1,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "おぼえます / わすれます",
    "romaji": "oboemasu / wasuremasu",
    "arti": "mengingat, menghafal / lupa"
  },
  {
    "id": "imj_17_2",
    "num": 349,
    "bab": 17,
    "babNum": 2,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "なくします",
    "romaji": "nakushimasu",
    "arti": "menghilangkan"
  },
  {
    "id": "imj_17_3",
    "num": 350,
    "bab": 17,
    "babNum": 3,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "だします (レポートを)",
    "romaji": "dashimasu (repooto o)",
    "arti": "menyerahkan (laporan)"
  },
  {
    "id": "imj_17_4",
    "num": 351,
    "bab": 17,
    "babNum": 4,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "はらいます / かえします",
    "romaji": "haraimasu / kaeshimasu",
    "arti": "membayar / mengembalikan"
  },
  {
    "id": "imj_17_5",
    "num": 352,
    "bab": 17,
    "babNum": 5,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "でかけます / ぬぎます",
    "romaji": "dekakemasu / nugimasu",
    "arti": "pergi keluar / melepas (pakaian/sepatu)"
  },
  {
    "id": "imj_17_6",
    "num": 353,
    "bab": 17,
    "babNum": 6,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "もって いきます / もって きます",
    "romaji": "motte ikimasu / motte kimasu",
    "arti": "membawa pergi / membawa datang"
  },
  {
    "id": "imj_17_7",
    "num": 354,
    "bab": 17,
    "babNum": 7,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "しんぱいします / ざんぎょうします",
    "romaji": "shinpai shimasu / zangyou shimasu",
    "arti": "khawatir / lembur"
  },
  {
    "id": "imj_17_8",
    "num": 355,
    "bab": 17,
    "babNum": 8,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "しゅっちょうします",
    "romaji": "shucchou shimasu",
    "arti": "dinas luar"
  },
  {
    "id": "imj_17_9",
    "num": 356,
    "bab": 17,
    "babNum": 9,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "のみます (くすりを)",
    "romaji": "nomimasu (kusuri o)",
    "arti": "minum (obat)"
  },
  {
    "id": "imj_17_10",
    "num": 357,
    "bab": 17,
    "babNum": 10,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "はいります (おふろに)",
    "romaji": "hairimasu (ofuro ni)",
    "arti": "mandi berendam"
  },
  {
    "id": "imj_17_11",
    "num": 358,
    "bab": 17,
    "babNum": 11,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "たいせつ (な) / だいじょうぶ (な)",
    "romaji": "taisetsu (na) / daijoubu (na)",
    "arti": "penting / tidak apa-apa"
  },
  {
    "id": "imj_17_12",
    "num": 359,
    "bab": 17,
    "babNum": 12,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "あぶない",
    "romaji": "abunai",
    "arti": "berbahaya"
  },
  {
    "id": "imj_17_13",
    "num": 360,
    "bab": 17,
    "babNum": 13,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "きんえん / ほけんしょう",
    "romaji": "kinen / hokenshou",
    "arti": "dilarang merokok / kartu asuransi"
  },
  {
    "id": "imj_17_14",
    "num": 361,
    "bab": 17,
    "babNum": 14,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "ねつ / びょうき / くすり / おふろ",
    "romaji": "netsu / byouki / kusuri / ofuro",
    "arti": "demam / sakit / obat / bak mandi"
  },
  {
    "id": "imj_17_15",
    "num": 362,
    "bab": 17,
    "babNum": 15,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "うわぎ / したぎ",
    "romaji": "uwagi / shitagi",
    "arti": "jaket, baju luar / pakaian dalam"
  },
  {
    "id": "imj_17_16",
    "num": 363,
    "bab": 17,
    "babNum": 16,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "～までに / ですから",
    "romaji": "~made ni / desukara",
    "arti": "paling lambat ~ / oleh karena itu"
  },
  {
    "id": "imj_17_17",
    "num": 364,
    "bab": 17,
    "babNum": 17,
    "babTitle": "Larangan, Kewajiban & Kesehatan (~Nai)",
    "jp": "どう しましたか / いたい",
    "romaji": "dou shimashita ka / itai",
    "arti": "ada apa / sakit, nyeri"
  },
  {
    "id": "imj_18_1",
    "num": 365,
    "bab": 18,
    "babNum": 1,
    "babTitle": "Kemampuan, Hobi & Bentuk Kamus",
    "jp": "できます",
    "romaji": "dekimasu",
    "arti": "bisa, mampu"
  },
  {
    "id": "imj_18_2",
    "num": 366,
    "bab": 18,
    "babNum": 2,
    "babTitle": "Kemampuan, Hobi & Bentuk Kamus",
    "jp": "あらいます / ひきます",
    "romaji": "araimasu / hikimasu",
    "arti": "mencuci / bermain (alat musik petik/piano)"
  },
  {
    "id": "imj_18_3",
    "num": 367,
    "bab": 18,
    "babNum": 3,
    "babTitle": "Kemampuan, Hobi & Bentuk Kamus",
    "jp": "うたいます / あつめます",
    "romaji": "utaimasu / atsumemasu",
    "arti": "menyanyi / mengumpulkan"
  },
  {
    "id": "imj_18_4",
    "num": 368,
    "bab": 18,
    "babNum": 4,
    "babTitle": "Kemampuan, Hobi & Bentuk Kamus",
    "jp": "すてます / かえます",
    "romaji": "sutemasu / kaemasu",
    "arti": "membuang / menukar"
  },
  {
    "id": "imj_18_5",
    "num": 369,
    "bab": 18,
    "babNum": 5,
    "babTitle": "Kemampuan, Hobi & Bentuk Kamus",
    "jp": "うんてんします / よやくします",
    "romaji": "unten shimasu / yoyaku shimasu",
    "arti": "menyetir / memesan tempat"
  },
  {
    "id": "imj_18_6",
    "num": 370,
    "bab": 18,
    "babNum": 6,
    "babTitle": "Kemampuan, Hobi & Bentuk Kamus",
    "jp": "けんがくします",
    "romaji": "kengaku shimasu",
    "arti": "meninjau (pabrik/tempat)"
  },
  {
    "id": "imj_18_7",
    "num": 371,
    "bab": 18,
    "babNum": 7,
    "babTitle": "Kemampuan, Hobi & Bentuk Kamus",
    "jp": "ピアノ / ～メートル",
    "romaji": "piano / ~meetoru",
    "arti": "piano / ~ meter"
  },
  {
    "id": "imj_18_8",
    "num": 372,
    "bab": 18,
    "babNum": 8,
    "babTitle": "Kemampuan, Hobi & Bentuk Kamus",
    "jp": "げんきん / しゅみ / にっき",
    "romaji": "genkin / shumi / nikki",
    "arti": "uang tunai / hobi / buku harian"
  },
  {
    "id": "imj_18_9",
    "num": 373,
    "bab": 18,
    "babNum": 9,
    "babTitle": "Kemampuan, Hobi & Bentuk Kamus",
    "jp": "おいのり / かちょう / ぶちょう / しゃちょう",
    "romaji": "oinori / kachou / buchou / shachou",
    "arti": "doa / kepala seksi / kepala bagian / direktur"
  },
  {
    "id": "imj_18_10",
    "num": 374,
    "bab": 18,
    "babNum": 10,
    "babTitle": "Kemampuan, Hobi & Bentuk Kamus",
    "jp": "どうぶつ / うま",
    "romaji": "doubutsu / uma",
    "arti": "hewan / kuda"
  },
  {
    "id": "imj_18_11",
    "num": 375,
    "bab": 18,
    "babNum": 11,
    "babTitle": "Kemampuan, Hobi & Bentuk Kamus",
    "jp": "なかなか / ぜひ",
    "romaji": "nakanaka / zehi",
    "arti": "tidak mudah (diikuti negatif) / pasti, silakan sekali"
  },
  {
    "id": "imj_19_1",
    "num": 376,
    "bab": 19,
    "babNum": 1,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "のぼります (やまに)",
    "romaji": "noborimasu (yama ni)",
    "arti": "mendaki (gunung)"
  },
  {
    "id": "imj_19_2",
    "num": 377,
    "bab": 19,
    "babNum": 2,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "とまります (ホテルに)",
    "romaji": "tomarimasu (hoteru ni)",
    "arti": "menginap (di hotel)"
  },
  {
    "id": "imj_19_3",
    "num": 378,
    "bab": 19,
    "babNum": 3,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "そうじします / せんたくします",
    "romaji": "souji shimasu / sentaku shimasu",
    "arti": "membersihkan / mencuci pakaian"
  },
  {
    "id": "imj_19_4",
    "num": 379,
    "bab": 19,
    "babNum": 4,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "れんしゅうします",
    "romaji": "renshuu shimasu",
    "arti": "berlatih"
  },
  {
    "id": "imj_19_5",
    "num": 380,
    "bab": 19,
    "babNum": 5,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "なります",
    "romaji": "narimasu",
    "arti": "menjadi"
  },
  {
    "id": "imj_19_6",
    "num": 381,
    "bab": 19,
    "babNum": 6,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "ねむい / つよい / よわい",
    "romaji": "nemui / tsuyoi / yowai",
    "arti": "mengantuk / kuat / lemah"
  },
  {
    "id": "imj_19_7",
    "num": 382,
    "bab": 19,
    "babNum": 7,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "ちょうしが いい / わるい",
    "romaji": "choushi ga ii / warui",
    "arti": "kondisi baik / buruk"
  },
  {
    "id": "imj_19_8",
    "num": 383,
    "bab": 19,
    "babNum": 8,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "ちょうし / ゴルフ / すもう",
    "romaji": "choushi / gorufu / sumou",
    "arti": "kondisi / golf / sumo"
  },
  {
    "id": "imj_19_9",
    "num": 384,
    "bab": 19,
    "babNum": 9,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "おちゃ / ひ",
    "romaji": "ocha / hi",
    "arti": "upacara minum teh / hari"
  },
  {
    "id": "imj_19_10",
    "num": 385,
    "bab": 19,
    "babNum": 10,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "いちど / いちども",
    "romaji": "ichido / ichido mo",
    "arti": "sekali / sekali pun tidak"
  },
  {
    "id": "imj_19_11",
    "num": 386,
    "bab": 19,
    "babNum": 11,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "だんだん / もうすぐ",
    "romaji": "dandan / mousugu",
    "arti": "lama-kelamaan / sebentar lagi"
  },
  {
    "id": "imj_19_12",
    "num": 387,
    "bab": 19,
    "babNum": 12,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "おかげさまで / かんぱい",
    "romaji": "okagesama de / kanpai",
    "arti": "berkat doa Anda / bersulang"
  },
  {
    "id": "imj_19_13",
    "num": 388,
    "bab": 19,
    "babNum": 13,
    "babTitle": "Pengalaman (~Ta Koto ga Arimasu) & Perubahan",
    "jp": "ダイエット / むり (な)",
    "romaji": "daietto / muri (na)",
    "arti": "diet / berlebihan, mustahil"
  },
  {
    "id": "imj_20_1",
    "num": 389,
    "bab": 20,
    "babNum": 1,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "いります (ビザが)",
    "romaji": "irimasu (biza ga)",
    "arti": "memerlukan (visa)"
  },
  {
    "id": "imj_20_2",
    "num": 390,
    "bab": 20,
    "babNum": 2,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "しらべます / なおします",
    "romaji": "shirabemasu / naoshimasu",
    "arti": "memeriksa / memperbaiki"
  },
  {
    "id": "imj_20_3",
    "num": 391,
    "bab": 20,
    "babNum": 3,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "しゅうりします",
    "romaji": "shuuri shimasu",
    "arti": "mereparasi"
  },
  {
    "id": "imj_20_4",
    "num": 392,
    "bab": 20,
    "babNum": 4,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "でんわします",
    "romaji": "denwa shimasu",
    "arti": "menelepon"
  },
  {
    "id": "imj_20_5",
    "num": 393,
    "bab": 20,
    "babNum": 5,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "ぼく / きみ / ～くん",
    "romaji": "boku / kimi / ~kun",
    "arti": "aku (laki-laki) / kamu / akhiran nama (kasual)"
  },
  {
    "id": "imj_20_6",
    "num": 394,
    "bab": 20,
    "babNum": 6,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "うん / ううん",
    "romaji": "un / uun",
    "arti": "ya (kasual) / tidak (kasual)"
  },
  {
    "id": "imj_20_7",
    "num": 395,
    "bab": 20,
    "babNum": 7,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "サラリーマン / ことば",
    "romaji": "sarariiman / kotoba",
    "arti": "pegawai kantor / kata, bahasa"
  },
  {
    "id": "imj_20_8",
    "num": 396,
    "bab": 20,
    "babNum": 8,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "ぶっか / きもの / ビザ",
    "romaji": "bukka / kimono / biza",
    "arti": "harga barang / kimono / visa"
  },
  {
    "id": "imj_20_9",
    "num": 397,
    "bab": 20,
    "babNum": 9,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "はじめ / おわり",
    "romaji": "hajime / owari",
    "arti": "awal / akhir"
  },
  {
    "id": "imj_20_10",
    "num": 398,
    "bab": 20,
    "babNum": 10,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "こっち / そっち / あっち / どっち",
    "romaji": "kocchi / socchi / acchi / docchi",
    "arti": "sini / situ / sana / mana (kasual)"
  },
  {
    "id": "imj_20_11",
    "num": 399,
    "bab": 20,
    "babNum": 11,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "みんなで / ～けど",
    "romaji": "minna de / ~kedo",
    "arti": "bersama semuanya / tetapi (kasual)"
  },
  {
    "id": "imj_20_12",
    "num": 400,
    "bab": 20,
    "babNum": 12,
    "babTitle": "Bahasa Kasual (Futsuukei)",
    "jp": "よかったら / いろいろ",
    "romaji": "yokattara / iroiro",
    "arti": "kalau berkenan / berbagai macam"
  },
  {
    "id": "imj_21_1",
    "num": 401,
    "bab": 21,
    "babNum": 1,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "おもいます / いいます",
    "romaji": "omoimasu / iimasu",
    "arti": "berpikir, mengira / berkata"
  },
  {
    "id": "imj_21_2",
    "num": 402,
    "bab": 21,
    "babNum": 2,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "たります",
    "romaji": "tarimasu",
    "arti": "cukup"
  },
  {
    "id": "imj_21_3",
    "num": 403,
    "bab": 21,
    "babNum": 3,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "かちます / まけます",
    "romaji": "kachimasu / makemasu",
    "arti": "menang / kalah"
  },
  {
    "id": "imj_21_4",
    "num": 404,
    "bab": 21,
    "babNum": 4,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "あります (おまつりが)",
    "romaji": "arimasu (omatsuri ga)",
    "arti": "diadakan (festival)"
  },
  {
    "id": "imj_21_5",
    "num": 405,
    "bab": 21,
    "babNum": 5,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "やくに たちます",
    "romaji": "yaku ni tachimasu",
    "arti": "berguna, bermanfaat"
  },
  {
    "id": "imj_21_6",
    "num": 406,
    "bab": 21,
    "babNum": 6,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "むだ (な) / ふべん (な)",
    "romaji": "muda (na) / fuben (na)",
    "arti": "sia-sia / tidak praktis"
  },
  {
    "id": "imj_21_7",
    "num": 407,
    "bab": 21,
    "babNum": 7,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "おなじ / すごい",
    "romaji": "onaji / sugoi",
    "arti": "sama / hebat"
  },
  {
    "id": "imj_21_8",
    "num": 408,
    "bab": 21,
    "babNum": 8,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "しゅしょう / だいとうりょう",
    "romaji": "shushou / daitouryou",
    "arti": "perdana menteri / presiden"
  },
  {
    "id": "imj_21_9",
    "num": 409,
    "bab": 21,
    "babNum": 9,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "せいじ / ニュース / スピーチ",
    "romaji": "seiji / nyuusu / supiichi",
    "arti": "politik / berita / pidato"
  },
  {
    "id": "imj_21_10",
    "num": 410,
    "bab": 21,
    "babNum": 10,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "しあい / アルバイト / いけん",
    "romaji": "shiai / arubaito / iken",
    "arti": "pertandingan / kerja paruh waktu / pendapat"
  },
  {
    "id": "imj_21_11",
    "num": 411,
    "bab": 21,
    "babNum": 11,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "おはなし / ユーモア / デザイン",
    "romaji": "ohanashi / yuumoa / dezain",
    "arti": "cerita / humor / desain"
  },
  {
    "id": "imj_21_12",
    "num": 412,
    "bab": 21,
    "babNum": 12,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "こうつう / ラッシュ",
    "romaji": "koutsuu / rasshu",
    "arti": "lalu lintas / jam sibuk"
  },
  {
    "id": "imj_21_13",
    "num": 413,
    "bab": 21,
    "babNum": 13,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "さいきん / たぶん / きっと / ほんとうに",
    "romaji": "saikin / tabun / kitto / hontou ni",
    "arti": "akhir-akhir ini / mungkin / pasti / sungguh"
  },
  {
    "id": "imj_21_14",
    "num": 414,
    "bab": 21,
    "babNum": 14,
    "babTitle": "Pendapat (~To Omoimasu) & Kutipan",
    "jp": "そんなに / ～について",
    "romaji": "sonna ni / ~ni tsuite",
    "arti": "tidak sebegitu / tentang ~"
  },
  {
    "id": "imj_22_1",
    "num": 415,
    "bab": 22,
    "babNum": 1,
    "babTitle": "Modifikasi Kata Benda & Pakaian",
    "jp": "きます (シャツを)",
    "romaji": "kimasu (shatsu o)",
    "arti": "memakai (baju/atasan)"
  },
  {
    "id": "imj_22_2",
    "num": 416,
    "bab": 22,
    "babNum": 2,
    "babTitle": "Modifikasi Kata Benda & Pakaian",
    "jp": "はきます (くつを)",
    "romaji": "hakimasu (kutsu o)",
    "arti": "memakai (sepatu/celana/bawahan)"
  },
  {
    "id": "imj_22_3",
    "num": 417,
    "bab": 22,
    "babNum": 3,
    "babTitle": "Modifikasi Kata Benda & Pakaian",
    "jp": "かぶります (ぼうしを)",
    "romaji": "kaburimasu (boushi o)",
    "arti": "memakai (topi)"
  },
  {
    "id": "imj_22_4",
    "num": 418,
    "bab": 22,
    "babNum": 4,
    "babTitle": "Modifikasi Kata Benda & Pakaian",
    "jp": "かけます (めがねを)",
    "romaji": "kakemasu (megane o)",
    "arti": "memakai (kacamata)"
  },
  {
    "id": "imj_22_5",
    "num": 419,
    "bab": 22,
    "babNum": 5,
    "babTitle": "Modifikasi Kata Benda & Pakaian",
    "jp": "うまれます",
    "romaji": "umaremasu",
    "arti": "lahir"
  },
  {
    "id": "imj_22_6",
    "num": 420,
    "bab": 22,
    "babNum": 6,
    "babTitle": "Modifikasi Kata Benda & Pakaian",
    "jp": "コート / スーツ / セーター",
    "romaji": "kooto / suutsu / seetaa",
    "arti": "mantel / jas / sweter"
  },
  {
    "id": "imj_22_7",
    "num": 421,
    "bab": 22,
    "babNum": 7,
    "babTitle": "Modifikasi Kata Benda & Pakaian",
    "jp": "ぼうし / めがね",
    "romaji": "boushi / megane",
    "arti": "topi / kacamata"
  },
  {
    "id": "imj_22_8",
    "num": 422,
    "bab": 22,
    "babNum": 8,
    "babTitle": "Modifikasi Kata Benda & Pakaian",
    "jp": "よく / おめでとう ございます",
    "romaji": "yoku / omedetou gozaimasu",
    "arti": "sering / selamat"
  },
  {
    "id": "imj_22_9",
    "num": 423,
    "bab": 22,
    "babNum": 9,
    "babTitle": "Modifikasi Kata Benda & Pakaian",
    "jp": "やちん / うーん",
    "romaji": "yachin / uun",
    "arti": "uang sewa rumah / hmm"
  },
  {
    "id": "imj_22_10",
    "num": 424,
    "bab": 22,
    "babNum": 10,
    "babTitle": "Modifikasi Kata Benda & Pakaian",
    "jp": "ダイニングキッチン / わしつ",
    "romaji": "dainingu kicchin / washitsu",
    "arti": "ruang makan & dapur / kamar gaya Jepang"
  },
  {
    "id": "imj_22_11",
    "num": 425,
    "bab": 22,
    "babNum": 11,
    "babTitle": "Modifikasi Kata Benda & Pakaian",
    "jp": "おしいれ / ふとん / アパート",
    "romaji": "oshiire / futon / apaato",
    "arti": "lemari dinding / kasur futon / apartemen"
  },
  {
    "id": "imj_23_1",
    "num": 426,
    "bab": 23,
    "babNum": 1,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "ききます (せんせいに)",
    "romaji": "kikimasu (sensei ni)",
    "arti": "bertanya (kepada guru)"
  },
  {
    "id": "imj_23_2",
    "num": 427,
    "bab": 23,
    "babNum": 2,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "まわします / ひきます",
    "romaji": "mawashimasu / hikimasu",
    "arti": "memutar / menarik"
  },
  {
    "id": "imj_23_3",
    "num": 428,
    "bab": 23,
    "babNum": 3,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "かえます / さわります",
    "romaji": "kaemasu / sawarimasu",
    "arti": "mengubah / menyentuh"
  },
  {
    "id": "imj_23_4",
    "num": 429,
    "bab": 23,
    "babNum": 4,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "でます (おつりが)",
    "romaji": "demasu (otsuri ga)",
    "arti": "keluar (uang kembalian)"
  },
  {
    "id": "imj_23_5",
    "num": 430,
    "bab": 23,
    "babNum": 5,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "うごきます / あるきます",
    "romaji": "ugokimasu / arukimasu",
    "arti": "bergerak, berjalan (mesin) / berjalan kaki"
  },
  {
    "id": "imj_23_6",
    "num": 431,
    "bab": 23,
    "babNum": 6,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "わたります (はしを)",
    "romaji": "watarimasu (hashi o)",
    "arti": "menyeberang (jembatan)"
  },
  {
    "id": "imj_23_7",
    "num": 432,
    "bab": 23,
    "babNum": 7,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "きを つけます",
    "romaji": "ki o tsukemasu",
    "arti": "berhati-hati"
  },
  {
    "id": "imj_23_8",
    "num": 433,
    "bab": 23,
    "babNum": 8,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "ひっこしします",
    "romaji": "hikkoshi shimasu",
    "arti": "pindah rumah"
  },
  {
    "id": "imj_23_9",
    "num": 434,
    "bab": 23,
    "babNum": 9,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "でんきや / ～や",
    "romaji": "denkiya / ~ya",
    "arti": "toko elektronik / toko ~"
  },
  {
    "id": "imj_23_10",
    "num": 435,
    "bab": 23,
    "babNum": 10,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "サイズ / おと / きかい",
    "romaji": "saizu / oto / kikai",
    "arti": "ukuran / suara, bunyi / mesin"
  },
  {
    "id": "imj_23_11",
    "num": 436,
    "bab": 23,
    "babNum": 11,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "つまみ / こしょう",
    "romaji": "tsumami / koshou",
    "arti": "tombol putar / kerusakan"
  },
  {
    "id": "imj_23_12",
    "num": 437,
    "bab": 23,
    "babNum": 12,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "みち / こうさてん / しんごう",
    "romaji": "michi / kousaten / shingou",
    "arti": "jalan / perempatan / lampu lalu lintas"
  },
  {
    "id": "imj_23_13",
    "num": 438,
    "bab": 23,
    "babNum": 13,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "かど / はし / ちゅうしゃじょう",
    "romaji": "kado / hashi / chuushajou",
    "arti": "sudut jalan / jembatan / tempat parkir"
  },
  {
    "id": "imj_23_14",
    "num": 439,
    "bab": 23,
    "babNum": 14,
    "babTitle": "Waktu (~Toki) & Kondisi (~To)",
    "jp": "～め / おしょうがつ",
    "romaji": "~me / oshougatsu",
    "arti": "yang ke-~ / Tahun Baru"
  },
  {
    "id": "imj_24_1",
    "num": 440,
    "bab": 24,
    "babNum": 1,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "くれます",
    "romaji": "kuremasu",
    "arti": "memberi (kepada saya)"
  },
  {
    "id": "imj_24_2",
    "num": 441,
    "bab": 24,
    "babNum": 2,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "つれて いきます / つれて きます",
    "romaji": "tsurete ikimasu / tsurete kimasu",
    "arti": "mengajak pergi / mengajak datang"
  },
  {
    "id": "imj_24_3",
    "num": 442,
    "bab": 24,
    "babNum": 3,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "おくります (ひとを)",
    "romaji": "okurimasu (hito o)",
    "arti": "mengantar (orang)"
  },
  {
    "id": "imj_24_4",
    "num": 443,
    "bab": 24,
    "babNum": 4,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "しょうかいします",
    "romaji": "shoukai shimasu",
    "arti": "memperkenalkan"
  },
  {
    "id": "imj_24_5",
    "num": 444,
    "bab": 24,
    "babNum": 5,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "あんないします",
    "romaji": "annai shimasu",
    "arti": "memandu"
  },
  {
    "id": "imj_24_6",
    "num": 445,
    "bab": 24,
    "babNum": 6,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "せつめいします",
    "romaji": "setsumei shimasu",
    "arti": "menjelaskan"
  },
  {
    "id": "imj_24_7",
    "num": 446,
    "bab": 24,
    "babNum": 7,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "いれます (コーヒーを)",
    "romaji": "iremasu (koohii o)",
    "arti": "menyeduh (kopi)"
  },
  {
    "id": "imj_24_8",
    "num": 447,
    "bab": 24,
    "babNum": 8,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "おじいさん / おばあさん",
    "romaji": "ojiisan / obaasan",
    "arti": "kakek / nenek"
  },
  {
    "id": "imj_24_9",
    "num": 448,
    "bab": 24,
    "babNum": 9,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "じゅんび / いみ / おかし",
    "romaji": "junbi / imi / okashi",
    "arti": "persiapan / arti / kue, camilan"
  },
  {
    "id": "imj_24_10",
    "num": 449,
    "bab": 24,
    "babNum": 10,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "ぜんぶ / じぶんで",
    "romaji": "zenbu / jibun de",
    "arti": "semuanya / sendiri"
  },
  {
    "id": "imj_24_11",
    "num": 450,
    "bab": 24,
    "babNum": 11,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "ほかに / ワゴンしゃ",
    "romaji": "hoka ni / wagonsha",
    "arti": "selain itu / mobil van"
  },
  {
    "id": "imj_24_12",
    "num": 451,
    "bab": 24,
    "babNum": 12,
    "babTitle": "Memberi & Menerima Bantuan (~Te Kuremasu)",
    "jp": "おべんとう",
    "romaji": "obentou",
    "arti": "bekal makan siang"
  },
  {
    "id": "imj_25_1",
    "num": 452,
    "bab": 25,
    "babNum": 1,
    "babTitle": "Pengandaian (~Tara / ~Temo)",
    "jp": "かんがえます",
    "romaji": "kangaemasu",
    "arti": "berpikir, mempertimbangkan"
  },
  {
    "id": "imj_25_2",
    "num": 453,
    "bab": 25,
    "babNum": 2,
    "babTitle": "Pengandaian (~Tara / ~Temo)",
    "jp": "つきます (えきに)",
    "romaji": "tsukimasu (eki ni)",
    "arti": "tiba (di stasiun)"
  },
  {
    "id": "imj_25_3",
    "num": 454,
    "bab": 25,
    "babNum": 3,
    "babTitle": "Pengandaian (~Tara / ~Temo)",
    "jp": "りゅうがくします",
    "romaji": "ryuugaku shimasu",
    "arti": "belajar di luar negeri"
  },
  {
    "id": "imj_25_4",
    "num": 455,
    "bab": 25,
    "babNum": 4,
    "babTitle": "Pengandaian (~Tara / ~Temo)",
    "jp": "とります (としを)",
    "romaji": "torimasu (toshi o)",
    "arti": "bertambah tua"
  },
  {
    "id": "imj_25_5",
    "num": 456,
    "bab": 25,
    "babNum": 5,
    "babTitle": "Pengandaian (~Tara / ~Temo)",
    "jp": "いなか / たいしかん",
    "romaji": "inaka / taishikan",
    "arti": "kampung halaman, desa / kedutaan besar"
  },
  {
    "id": "imj_25_6",
    "num": 457,
    "bab": 25,
    "babNum": 6,
    "babTitle": "Pengandaian (~Tara / ~Temo)",
    "jp": "グループ / チャンス / おく",
    "romaji": "guruupu / chansu / oku",
    "arti": "grup / kesempatan / seratus juta"
  },
  {
    "id": "imj_25_7",
    "num": 458,
    "bab": 25,
    "babNum": 7,
    "babTitle": "Pengandaian (~Tara / ~Temo)",
    "jp": "もし (～たら) / いくら (～ても)",
    "romaji": "moshi (~tara) / ikura (~temo)",
    "arti": "kalau seandainya / betapapun"
  },
  {
    "id": "imj_25_8",
    "num": 459,
    "bab": 25,
    "babNum": 8,
    "babTitle": "Pengandaian (~Tara / ~Temo)",
    "jp": "てんきん / こと",
    "romaji": "tenkin / koto",
    "arti": "pindah tugas / hal"
  },
  {
    "id": "imj_25_9",
    "num": 460,
    "bab": 25,
    "babNum": 9,
    "babTitle": "Pengandaian (~Tara / ~Temo)",
    "jp": "いっぱい のみましょう",
    "romaji": "ippai nomimashou",
    "arti": "mari minum bersama"
  },
  {
    "id": "imj_25_10",
    "num": 461,
    "bab": 25,
    "babNum": 10,
    "babTitle": "Pengandaian (~Tara / ~Temo)",
    "jp": "いろいろ おせわに なりました",
    "romaji": "iroiro osewa ni narimashita",
    "arti": "terima kasih atas segala bantuannya"
  },
  {
    "id": "imj_25_11",
    "num": 462,
    "bab": 25,
    "babNum": 11,
    "babTitle": "Pengandaian (~Tara / ~Temo)",
    "jp": "がんばります / どうぞ おげんきで",
    "romaji": "ganbarimasu / douzo ogenki de",
    "arti": "saya akan berusaha keras / semoga sehat selalu"
  }
];
