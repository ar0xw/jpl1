// Kanji dari kosakata Tekisuto no Kotoba Bab 1–25 (tanpa tanda ulang 々).
// on = on'yomi, kun = kun'yomi, arti = makna bahasa Indonesia, babs = bab tempat muncul.
const KANJI_BAB_DATA = [
  {
    "no": 1,
    "kanji": "人",
    "level": "Tekisuto",
    "on": "ジン・ニン",
    "kun": "ひと・-り・-と",
    "arti": "orang",
    "babs": [
      1,
      5,
      10,
      16
    ]
  },
  {
    "no": 2,
    "kanji": "会",
    "level": "Tekisuto",
    "on": "カイ・エ",
    "kun": "あう・あわせる・あつまる",
    "arti": "bertemu; pertemuan",
    "babs": [
      1,
      3,
      6,
      18
    ]
  },
  {
    "no": 3,
    "kanji": "社",
    "level": "Tekisuto",
    "on": "シャ",
    "kun": "やしろ",
    "arti": "perusahaan; kuil",
    "babs": [
      1,
      2,
      3
    ]
  },
  {
    "no": 4,
    "kanji": "学",
    "level": "Tekisuto",
    "on": "ガク",
    "kun": "まなぶ",
    "arti": "belajar; ilmu",
    "babs": [
      1,
      5,
      15
    ]
  },
  {
    "no": 5,
    "kanji": "生",
    "level": "Tekisuto",
    "on": "セイ・ショウ",
    "kun": "いきる・いかす・いける・うまれる・うまれる・うまれ・うまれ・うむ・おう・はえる・はやす・き・なま・なま-・なる・なす・むす・-う",
    "arti": "hidup; lahir",
    "babs": [
      1,
      5,
      8,
      11,
      15
    ]
  },
  {
    "no": 6,
    "kanji": "国",
    "level": "Tekisuto",
    "on": "コク",
    "kun": "くに",
    "arti": "negara",
    "babs": [
      1,
      10,
      11,
      15
    ]
  },
  {
    "no": 7,
    "kanji": "研",
    "level": "Tekisuto",
    "on": "ケン",
    "kun": "とぐ",
    "arti": "mengasah; meneliti",
    "babs": [
      1
    ]
  },
  {
    "no": 8,
    "kanji": "修",
    "level": "Tekisuto",
    "on": "シュウ・シュ",
    "kun": "おさ.める・おさ.まる",
    "arti": "memperbaiki; belajar",
    "babs": [
      1
    ]
  },
  {
    "no": 9,
    "kanji": "先",
    "level": "Tekisuto",
    "on": "セン",
    "kun": "さき・まず",
    "arti": "sebelumnya; dahulu; ujung",
    "babs": [
      1,
      5
    ]
  },
  {
    "no": 10,
    "kanji": "大",
    "level": "Tekisuto",
    "on": "ダイ・タイ",
    "kun": "おお-・おおきい・-おおいに",
    "arti": "besar",
    "babs": [
      1,
      8,
      15,
      18,
      20
    ]
  },
  {
    "no": 11,
    "kanji": "中",
    "level": "Tekisuto",
    "on": "チュウ",
    "kun": "なか・うち・あたる",
    "arti": "dalam; tengah",
    "babs": [
      1,
      10,
      15
    ]
  },
  {
    "no": 12,
    "kanji": "名",
    "level": "Tekisuto",
    "on": "メイ・ミョウ",
    "kun": "な・-な",
    "arti": "nama",
    "babs": [
      1,
      8
    ]
  },
  {
    "no": 13,
    "kanji": "前",
    "level": "Tekisuto",
    "on": "ゼン",
    "kun": "まえ・-まえ",
    "arti": "depan; sebelum",
    "babs": [
      1,
      10
    ]
  },
  {
    "no": 14,
    "kanji": "何",
    "level": "Tekisuto",
    "on": "カ",
    "kun": "なに・なん・なに-・なん-",
    "arti": "apa",
    "babs": [
      1,
      2,
      4,
      5,
      13,
      17
    ]
  },
  {
    "no": 15,
    "kanji": "日",
    "level": "Tekisuto",
    "on": "ニチ・ジツ",
    "kun": "ひ・-び・-か",
    "arti": "hari; matahari; Jepang",
    "babs": [
      1,
      4,
      5,
      25
    ]
  },
  {
    "no": 16,
    "kanji": "本",
    "level": "Tekisuto",
    "on": "ホン",
    "kun": "もと",
    "arti": "buku; asal",
    "babs": [
      1,
      2,
      5,
      24
    ]
  },
  {
    "no": 17,
    "kanji": "紙",
    "level": "Tekisuto",
    "on": "シ",
    "kun": "かみ",
    "arti": "kertas",
    "babs": [
      2
    ]
  },
  {
    "no": 18,
    "kanji": "車",
    "level": "Tekisuto",
    "on": "シャ",
    "kun": "くるま",
    "arti": "mobil; kendaraan",
    "babs": [
      2,
      5,
      10
    ]
  },
  {
    "no": 19,
    "kanji": "電",
    "level": "Tekisuto",
    "on": "デン",
    "kun": "",
    "arti": "listrik",
    "babs": [
      2,
      3,
      5,
      11,
      16,
      17
    ]
  },
  {
    "no": 20,
    "kanji": "話",
    "level": "Tekisuto",
    "on": "ワ",
    "kun": "はなす・はなし",
    "arti": "cerita; bicara",
    "babs": [
      2,
      11,
      14,
      16,
      17
    ]
  },
  {
    "no": 21,
    "kanji": "書",
    "level": "Tekisuto",
    "on": "ショ",
    "kun": "かく・-がき・-がき",
    "arti": "menulis",
    "babs": [
      2,
      4,
      6,
      7,
      15
    ]
  },
  {
    "no": 22,
    "kanji": "長",
    "level": "Tekisuto",
    "on": "チョウ",
    "kun": "ながい・おさ",
    "arti": "panjang; pemimpin",
    "babs": [
      2,
      15,
      23
    ]
  },
  {
    "no": 23,
    "kanji": "新",
    "level": "Tekisuto",
    "on": "シン",
    "kun": "あたらしい・あらた・あら-・にい-",
    "arti": "baru",
    "babs": [
      2,
      8
    ]
  },
  {
    "no": 24,
    "kanji": "聞",
    "level": "Tekisuto",
    "on": "ブン・モン",
    "kun": "きく・きこえる",
    "arti": "mendengar; bertanya",
    "babs": [
      2,
      6
    ]
  },
  {
    "no": 25,
    "kanji": "手",
    "level": "Tekisuto",
    "on": "シュ・ズ",
    "kun": "て・て-・-て・た-",
    "arti": "tangan",
    "babs": [
      2,
      3,
      7,
      14,
      15,
      17,
      18
    ]
  },
  {
    "no": 26,
    "kanji": "時",
    "level": "Tekisuto",
    "on": "ジ",
    "kun": "とき・-どき",
    "arti": "waktu; jam",
    "babs": [
      2,
      4,
      7,
      8,
      15
    ]
  },
  {
    "no": 27,
    "kanji": "計",
    "level": "Tekisuto",
    "on": "ケイ",
    "kun": "はかる・はからう",
    "arti": "mengukur; rencana",
    "babs": [
      2,
      7
    ]
  },
  {
    "no": 28,
    "kanji": "食",
    "level": "Tekisuto",
    "on": "ショク・ジキ",
    "kun": "くう・くらう・たべる・はむ",
    "arti": "makan",
    "babs": [
      3,
      6,
      8,
      11
    ]
  },
  {
    "no": 29,
    "kanji": "気",
    "level": "Tekisuto",
    "on": "キ・ケ",
    "kun": "いき・き",
    "arti": "semangat; udara; perasaan",
    "babs": [
      3,
      7,
      8,
      16,
      17,
      19
    ]
  },
  {
    "no": 30,
    "kanji": "朝",
    "level": "Tekisuto",
    "on": "チョウ",
    "kun": "あさ",
    "arti": "pagi",
    "babs": [
      4
    ]
  },
  {
    "no": 31,
    "kanji": "明",
    "level": "Tekisuto",
    "on": "メイ・ミョウ・ミン",
    "kun": "あかり・あかるい・あかるむ・あからむ・あきらか・あける・-あけ・あく・あくる・あかす",
    "arti": "terang; jelas",
    "babs": [
      4
    ]
  },
  {
    "no": 32,
    "kanji": "今",
    "level": "Tekisuto",
    "on": "コン・キン",
    "kun": "いま",
    "arti": "sekarang",
    "babs": [
      4,
      5
    ]
  },
  {
    "no": 33,
    "kanji": "火",
    "level": "Tekisuto",
    "on": "カ",
    "kun": "ひ・-び・ほ-",
    "arti": "api",
    "babs": [
      4,
      12,
      17
    ]
  },
  {
    "no": 34,
    "kanji": "曜",
    "level": "Tekisuto",
    "on": "ヨウ",
    "kun": "",
    "arti": "hari (minggu)",
    "babs": [
      4
    ]
  },
  {
    "no": 35,
    "kanji": "銀",
    "level": "Tekisuto",
    "on": "ギン",
    "kun": "しろがね",
    "arti": "perak",
    "babs": [
      4
    ]
  },
  {
    "no": 36,
    "kanji": "行",
    "level": "Tekisuto",
    "on": "コウ・ギョウ・アン",
    "kun": "いく・ゆく・-ゆき・-ゆき・-いき・-いき・おこなう・おこなう",
    "arti": "pergi; berjalan",
    "babs": [
      4,
      5,
      20
    ]
  },
  {
    "no": 37,
    "kanji": "金",
    "level": "Tekisuto",
    "on": "キン・コン・ゴン",
    "kun": "かね・かな-・-がね",
    "arti": "emas; uang",
    "babs": [
      4,
      7,
      20
    ]
  },
  {
    "no": 38,
    "kanji": "月",
    "level": "Tekisuto",
    "on": "ゲツ・ガツ",
    "kun": "つき",
    "arti": "bulan",
    "babs": [
      4,
      5,
      25
    ]
  },
  {
    "no": 39,
    "kanji": "晩",
    "level": "Tekisuto",
    "on": "ばん",
    "kun": "",
    "arti": "Malam",
    "babs": [
      4
    ]
  },
  {
    "no": 40,
    "kanji": "水",
    "level": "Tekisuto",
    "on": "スイ",
    "kun": "みず・みず-",
    "arti": "air",
    "babs": [
      4,
      6,
      9
    ]
  },
  {
    "no": 41,
    "kanji": "図",
    "level": "Tekisuto",
    "on": "ズ・ト",
    "kun": "え・はかる",
    "arti": "gambar; peta",
    "babs": [
      4
    ]
  },
  {
    "no": 42,
    "kanji": "館",
    "level": "Tekisuto",
    "on": "カン",
    "kun": "やかた・たて",
    "arti": "gedung",
    "babs": [
      4
    ]
  },
  {
    "no": 43,
    "kanji": "土",
    "level": "Tekisuto",
    "on": "ド・ト",
    "kun": "つち",
    "arti": "tanah",
    "babs": [
      4
    ]
  },
  {
    "no": 44,
    "kanji": "昼",
    "level": "Tekisuto",
    "on": "チュウ",
    "kun": "ひる",
    "arti": "siang",
    "babs": [
      4
    ]
  },
  {
    "no": 45,
    "kanji": "休",
    "level": "Tekisuto",
    "on": "キュウ",
    "kun": "やすむ・やすまる・やすめる",
    "arti": "istirahat; libur",
    "babs": [
      4,
      19,
      23
    ]
  },
  {
    "no": 46,
    "kanji": "毎",
    "level": "Tekisuto",
    "on": "マイ",
    "kun": "ごと・-ごとに",
    "arti": "setiap",
    "babs": [
      4
    ]
  },
  {
    "no": 47,
    "kanji": "木",
    "level": "Tekisuto",
    "on": "ボク・モク",
    "kun": "き・こ-",
    "arti": "pohon; kayu",
    "babs": [
      4,
      19
    ]
  },
  {
    "no": 48,
    "kanji": "夜",
    "level": "Tekisuto",
    "on": "ヤ",
    "kun": "よ・よる",
    "arti": "malam",
    "babs": [
      4
    ]
  },
  {
    "no": 49,
    "kanji": "駅",
    "level": "Tekisuto",
    "on": "エキ",
    "kun": "",
    "arti": "stasiun",
    "babs": [
      5,
      24
    ]
  },
  {
    "no": 50,
    "kanji": "校",
    "level": "Tekisuto",
    "on": "コウ・キョウ",
    "kun": "",
    "arti": "sekolah",
    "babs": [
      5,
      15
    ]
  },
  {
    "no": 51,
    "kanji": "来",
    "level": "Tekisuto",
    "on": "ライ・タイ",
    "kun": "くる・きたる・きたす・きたす・きたる・き・こ",
    "arti": "datang",
    "babs": [
      5
    ]
  },
  {
    "no": 52,
    "kanji": "年",
    "level": "Tekisuto",
    "on": "ネン",
    "kun": "とし",
    "arti": "tahun",
    "babs": [
      5,
      11
    ]
  },
  {
    "no": 53,
    "kanji": "週",
    "level": "Tekisuto",
    "on": "シュウ",
    "kun": "",
    "arti": "minggu",
    "babs": [
      5
    ]
  },
  {
    "no": 54,
    "kanji": "友",
    "level": "Tekisuto",
    "on": "ユウ",
    "kun": "とも",
    "arti": "teman",
    "babs": [
      5
    ]
  },
  {
    "no": 55,
    "kanji": "一",
    "level": "Tekisuto",
    "on": "イチ・イツ",
    "kun": "ひと-・ひとつ",
    "arti": "satu",
    "babs": [
      5
    ]
  },
  {
    "no": 56,
    "kanji": "買",
    "level": "Tekisuto",
    "on": "バイ",
    "kun": "かう",
    "arti": "membeli",
    "babs": [
      6,
      16
    ]
  },
  {
    "no": 57,
    "kanji": "午",
    "level": "Tekisuto",
    "on": "ゴ",
    "kun": "うま",
    "arti": "siang (12.00)",
    "babs": [
      6
    ]
  },
  {
    "no": 58,
    "kanji": "後",
    "level": "Tekisuto",
    "on": "ゴ・コウ",
    "kun": "のち・うしろ・うしろ・あと・おくれる",
    "arti": "belakang; sesudah",
    "babs": [
      6,
      10,
      15,
      16
    ]
  },
  {
    "no": 59,
    "kanji": "魚",
    "level": "Tekisuto",
    "on": "ギョ",
    "kun": "うお・さかな・-ざかな",
    "arti": "ikan",
    "babs": [
      6
    ]
  },
  {
    "no": 60,
    "kanji": "飲",
    "level": "Tekisuto",
    "on": "イン・オン",
    "kun": "のむ・-のみ",
    "arti": "minum",
    "babs": [
      6,
      9
    ]
  },
  {
    "no": 61,
    "kanji": "見",
    "level": "Tekisuto",
    "on": "ケン",
    "kun": "みる・みえる・みせる",
    "arti": "melihat",
    "babs": [
      6,
      12,
      17
    ]
  },
  {
    "no": 62,
    "kanji": "読",
    "level": "Tekisuto",
    "on": "ドク・トク・トウ",
    "kun": "よむ・-よみ",
    "arti": "membaca",
    "babs": [
      6
    ]
  },
  {
    "no": 63,
    "kanji": "母",
    "level": "Tekisuto",
    "on": "ボ",
    "kun": "はは・も",
    "arti": "ibu",
    "babs": [
      7
    ]
  },
  {
    "no": 64,
    "kanji": "父",
    "level": "Tekisuto",
    "on": "フ",
    "kun": "ちち",
    "arti": "ayah",
    "babs": [
      7
    ]
  },
  {
    "no": 65,
    "kanji": "花",
    "level": "Tekisuto",
    "on": "カ・ケ",
    "kun": "はな",
    "arti": "bunga",
    "babs": [
      7,
      12
    ]
  },
  {
    "no": 66,
    "kanji": "青",
    "level": "Tekisuto",
    "on": "セイ・ショウ",
    "kun": "あお・あお-・あおい",
    "arti": "biru; hijau",
    "babs": [
      8
    ]
  },
  {
    "no": 67,
    "kanji": "赤",
    "level": "Tekisuto",
    "on": "セキ・シャク",
    "kun": "あか・あか-・あかい・あからむ・あからめる",
    "arti": "merah",
    "babs": [
      8
    ]
  },
  {
    "no": 68,
    "kanji": "多",
    "level": "Tekisuto",
    "on": "タ",
    "kun": "おおい・まさに・まさる",
    "arti": "banyak",
    "babs": [
      8
    ]
  },
  {
    "no": 69,
    "kanji": "空",
    "level": "Tekisuto",
    "on": "クウ",
    "kun": "そら・あく・あき・あける・から・すく・すかす・むなしい",
    "arti": "langit; kosong",
    "babs": [
      8,
      14
    ]
  },
  {
    "no": 70,
    "kanji": "黒",
    "level": "Tekisuto",
    "on": "コク",
    "kun": "くろ・くろずむ・くろい",
    "arti": "hitam",
    "babs": [
      8
    ]
  },
  {
    "no": 71,
    "kanji": "白",
    "level": "Tekisuto",
    "on": "ハク・ビャク",
    "kun": "しろ・しら-・しろい",
    "arti": "putih",
    "babs": [
      8
    ]
  },
  {
    "no": 72,
    "kanji": "高",
    "level": "Tekisuto",
    "on": "コウ",
    "kun": "たかい・たか・-だか・たかまる・たかめる",
    "arti": "tinggi; mahal",
    "babs": [
      8,
      15
    ]
  },
  {
    "no": 73,
    "kanji": "小",
    "level": "Tekisuto",
    "on": "ショウ",
    "kun": "ちいさい・こ-・お-・さ-",
    "arti": "kecil",
    "babs": [
      8,
      15
    ]
  },
  {
    "no": 74,
    "kanji": "古",
    "level": "Tekisuto",
    "on": "コ",
    "kun": "ふるい・ふる-・-ふるす",
    "arti": "tua; kuno",
    "babs": [
      8
    ]
  },
  {
    "no": 75,
    "kanji": "町",
    "level": "Tekisuto",
    "on": "チョウ",
    "kun": "まち",
    "arti": "kota kecil",
    "babs": [
      8
    ]
  },
  {
    "no": 76,
    "kanji": "安",
    "level": "Tekisuto",
    "on": "アン",
    "kun": "やすい・やすまる・やす・やすらか",
    "arti": "murah; aman; tenang",
    "babs": [
      8,
      10,
      20,
      24
    ]
  },
  {
    "no": 77,
    "kanji": "山",
    "level": "Tekisuto",
    "on": "サン・セン",
    "kun": "やま",
    "arti": "gunung",
    "babs": [
      8
    ]
  },
  {
    "no": 78,
    "kanji": "有",
    "level": "Tekisuto",
    "on": "ユウ・ウ",
    "kun": "ある",
    "arti": "ada; memiliki",
    "babs": [
      8
    ]
  },
  {
    "no": 79,
    "kanji": "少",
    "level": "Tekisuto",
    "on": "ショウ",
    "kun": "すくない・すこし",
    "arti": "sedikit",
    "babs": [
      9
    ]
  },
  {
    "no": 80,
    "kanji": "店",
    "level": "Tekisuto",
    "on": "テン",
    "kun": "みせ・たな",
    "arti": "toko",
    "babs": [
      9
    ]
  },
  {
    "no": 81,
    "kanji": "全",
    "level": "Tekisuto",
    "on": "ぜん",
    "kun": "まった.く・すべ.て",
    "arti": "Seluruh",
    "babs": [
      10,
      20,
      24
    ]
  },
  {
    "no": 82,
    "kanji": "帯",
    "level": "Tekisuto",
    "on": "タイ",
    "kun": "おび・おびる",
    "arti": "sabuk; ban; membawa",
    "babs": [
      10
    ]
  },
  {
    "no": 83,
    "kanji": "上",
    "level": "Tekisuto",
    "on": "ジョウ・ショウ・シャン",
    "kun": "うえ・-うえ・うわ-・かみ・あげる・-あげる・あがる・-あがる・あがり・-あがり・のぼる・のぼり・のぼせる・のぼす・たてまつる",
    "arti": "atas; naik",
    "babs": [
      10,
      16,
      20
    ]
  },
  {
    "no": 84,
    "kanji": "外",
    "level": "Tekisuto",
    "on": "ガイ・ゲ",
    "kun": "そと・ほか・はずす・はずれる・と-",
    "arti": "luar",
    "babs": [
      10,
      15
    ]
  },
  {
    "no": 85,
    "kanji": "下",
    "level": "Tekisuto",
    "on": "カ・ゲ",
    "kun": "した・しも・もと・さげる・さがる・くだる・くだり・くだす・-くだす・くださる・おろす・おりる",
    "arti": "bawah; turun",
    "babs": [
      10,
      11,
      23
    ]
  },
  {
    "no": 86,
    "kanji": "遠",
    "level": "Tekisuto",
    "on": "えん・おん",
    "kun": "とお.い",
    "arti": "Jauh",
    "babs": [
      10
    ]
  },
  {
    "no": 87,
    "kanji": "左",
    "level": "Tekisuto",
    "on": "サ・シャ",
    "kun": "ひだり",
    "arti": "kiri",
    "babs": [
      10,
      15
    ]
  },
  {
    "no": 88,
    "kanji": "右",
    "level": "Tekisuto",
    "on": "ウ・ユウ",
    "kun": "みぎ",
    "arti": "kanan",
    "babs": [
      10,
      15
    ]
  },
  {
    "no": 89,
    "kanji": "半",
    "level": "Tekisuto",
    "on": "ハン",
    "kun": "なかば",
    "arti": "setengah",
    "babs": [
      11
    ]
  },
  {
    "no": 90,
    "kanji": "雨",
    "level": "Tekisuto",
    "on": "ウ",
    "kun": "あめ・あま-・-さめ",
    "arti": "hujan",
    "babs": [
      12
    ]
  },
  {
    "no": 91,
    "kanji": "言",
    "level": "Tekisuto",
    "on": "ゲン・ゴン",
    "kun": "いう・こと",
    "arti": "berkata; kata",
    "babs": [
      14
    ]
  },
  {
    "no": 92,
    "kanji": "入",
    "level": "Tekisuto",
    "on": "ニュウ・ジュ",
    "kun": "いる・-いる・-いり・いれる・-いれ・はいる",
    "arti": "masuk",
    "babs": [
      15,
      17,
      24
    ]
  },
  {
    "no": 93,
    "kanji": "口",
    "level": "Tekisuto",
    "on": "コウ・ク",
    "kun": "くち",
    "arti": "mulut",
    "babs": [
      15
    ]
  },
  {
    "no": 94,
    "kanji": "間",
    "level": "Tekisuto",
    "on": "カン・ケン",
    "kun": "あいだ・ま・あい",
    "arti": "antara; ruang",
    "babs": [
      15
    ]
  },
  {
    "no": 95,
    "kanji": "出",
    "level": "Tekisuto",
    "on": "シュツ・スイ",
    "kun": "でる・-で・だす・-だす・いでる・いだす",
    "arti": "keluar",
    "babs": [
      15,
      21,
      25
    ]
  },
  {
    "no": 96,
    "kanji": "確",
    "level": "Tekisuto",
    "on": "かく・こう",
    "kun": "たし.か・たし.かめる",
    "arti": "Pasti",
    "babs": [
      16
    ]
  },
  {
    "no": 97,
    "kanji": "認",
    "level": "Tekisuto",
    "on": "にん",
    "kun": "みと.める・したた.める",
    "arti": "Mengakui",
    "babs": [
      16
    ]
  },
  {
    "no": 98,
    "kanji": "危",
    "level": "Tekisuto",
    "on": "き",
    "kun": "あぶ.ない・あや.うい・あや.ぶむ",
    "arti": "Bahaya",
    "babs": [
      16
    ]
  },
  {
    "no": 99,
    "kanji": "険",
    "level": "Tekisuto",
    "on": "けん",
    "kun": "けわ.しい",
    "arti": "Curam",
    "babs": [
      16
    ]
  },
  {
    "no": 100,
    "kanji": "子",
    "level": "Tekisuto",
    "on": "シ・ス・ツ",
    "kun": "こ・-こ・ね",
    "arti": "anak",
    "babs": [
      16
    ]
  },
  {
    "no": 101,
    "kanji": "道",
    "level": "Tekisuto",
    "on": "ドウ・トウ",
    "kun": "みち・いう",
    "arti": "jalan",
    "babs": [
      16
    ]
  },
  {
    "no": 102,
    "kanji": "目",
    "level": "Tekisuto",
    "on": "モク・ボク",
    "kun": "め・-め・ま-",
    "arti": "mata",
    "babs": [
      16
    ]
  },
  {
    "no": 103,
    "kanji": "厳",
    "level": "Tekisuto",
    "on": "ゲン・ゴン",
    "kun": "おごそか・きびしい",
    "arti": "ketat; keras; tegas",
    "babs": [
      17
    ]
  },
  {
    "no": 104,
    "kanji": "禁",
    "level": "Tekisuto",
    "on": "キン",
    "kun": "きんじる",
    "arti": "larangan; dilarang",
    "babs": [
      17,
      20
    ]
  },
  {
    "no": 105,
    "kanji": "煙",
    "level": "Tekisuto",
    "on": "えん",
    "kun": "けむ.る・けむり・けむ.い",
    "arti": "Asap",
    "babs": [
      17
    ]
  },
  {
    "no": 106,
    "kanji": "止",
    "level": "Tekisuto",
    "on": "シ",
    "kun": "とまる・-どまり・とめる・-とめる・-どめ・とどめる・とどめ・とどまる・やめる・やむ・-やむ・よす・-さす・-さし",
    "arti": "berhenti",
    "babs": [
      17,
      20
    ]
  },
  {
    "no": 107,
    "kanji": "立",
    "level": "Tekisuto",
    "on": "リツ・リュウ・リットル",
    "kun": "たつ・-たつ・たち-・たてる・-たてる・たて-・たて-・-たて・-だて・-だてる",
    "arti": "berdiri",
    "babs": [
      17
    ]
  },
  {
    "no": 108,
    "kanji": "保",
    "level": "Tekisuto",
    "on": "ホ",
    "kun": "たもつ",
    "arti": "menjaga; melindungi",
    "babs": [
      17
    ]
  },
  {
    "no": 109,
    "kanji": "護",
    "level": "Tekisuto",
    "on": "ゴ",
    "kun": "まもる",
    "arti": "melindungi; menjaga",
    "babs": [
      17
    ]
  },
  {
    "no": 110,
    "kanji": "帽",
    "level": "Tekisuto",
    "on": "ボウ",
    "kun": "ずきん",
    "arti": "topi; penutup kepala",
    "babs": [
      17
    ]
  },
  {
    "no": 111,
    "kanji": "点",
    "level": "Tekisuto",
    "on": "てん",
    "kun": "つ.ける・つ.く・た.てる・さ.す・とぼ.す・とも.す・ぼち",
    "arti": "Titik",
    "babs": [
      18
    ]
  },
  {
    "no": 112,
    "kanji": "検",
    "level": "Tekisuto",
    "on": "ケン",
    "kun": "しらべる",
    "arti": "memeriksa; mencari",
    "babs": [
      18
    ]
  },
  {
    "no": 113,
    "kanji": "風",
    "level": "Tekisuto",
    "on": "フウ・フ",
    "kun": "かぜ・かざ-",
    "arti": "angin",
    "babs": [
      19
    ]
  },
  {
    "no": 114,
    "kanji": "天",
    "level": "Tekisuto",
    "on": "テン",
    "kun": "あまつ・あめ・あま-",
    "arti": "langit",
    "babs": [
      19
    ]
  },
  {
    "no": 115,
    "kanji": "足",
    "level": "Tekisuto",
    "on": "ソク",
    "kun": "あし・たりる・たる・たす",
    "arti": "kaki; cukup",
    "babs": [
      20
    ]
  },
  {
    "no": 116,
    "kanji": "元",
    "level": "Tekisuto",
    "on": "ゲン・ガン",
    "kun": "もと",
    "arti": "asal; semula",
    "babs": [
      20
    ]
  },
  {
    "no": 117,
    "kanji": "注",
    "level": "Tekisuto",
    "on": "チュウ",
    "kun": "そそぐ・さす・つぐ",
    "arti": "menuang; memperhatikan",
    "babs": [
      20
    ]
  },
  {
    "no": 118,
    "kanji": "意",
    "level": "Tekisuto",
    "on": "イ",
    "kun": "",
    "arti": "pikiran; maksud",
    "babs": [
      20
    ]
  },
  {
    "no": 119,
    "kanji": "頭",
    "level": "Tekisuto",
    "on": "とう・ず・と",
    "kun": "あたま・かしら・-がしら・かぶり",
    "arti": "Kepala",
    "babs": [
      20
    ]
  },
  {
    "no": 120,
    "kanji": "整",
    "level": "Tekisuto",
    "on": "セイ",
    "kun": "ととのえる・ととのう",
    "arti": "merapikan; mengatur",
    "babs": [
      20
    ]
  },
  {
    "no": 121,
    "kanji": "理",
    "level": "Tekisuto",
    "on": "リ",
    "kun": "ことわり",
    "arti": "logika; alasan",
    "babs": [
      20
    ]
  },
  {
    "no": 122,
    "kanji": "頓",
    "level": "Tekisuto",
    "on": "トン",
    "kun": "とみに",
    "arti": "seketika; tiba-tiba",
    "babs": [
      20
    ]
  },
  {
    "no": 123,
    "kanji": "駐",
    "level": "Tekisuto",
    "on": "チュウ",
    "kun": "",
    "arti": "parkir; berhenti",
    "babs": [
      20
    ]
  },
  {
    "no": 124,
    "kanji": "輪",
    "level": "Tekisuto",
    "on": "リン",
    "kun": "わ",
    "arti": "lingkaran; roda",
    "babs": [
      20
    ]
  },
  {
    "no": 125,
    "kanji": "防",
    "level": "Tekisuto",
    "on": "ボウ",
    "kun": "ふせぐ",
    "arti": "mencegah; melindungi",
    "babs": [
      20
    ]
  },
  {
    "no": 126,
    "kanji": "塵",
    "level": "Tekisuto",
    "on": "チン",
    "kun": "ちり",
    "arti": "debu; kotoran",
    "babs": [
      20
    ]
  },
  {
    "no": 127,
    "kanji": "指",
    "level": "Tekisuto",
    "on": "し",
    "kun": "ゆび・さ.す・-さ.し",
    "arti": "Jari",
    "babs": [
      20
    ]
  },
  {
    "no": 128,
    "kanji": "差",
    "level": "Tekisuto",
    "on": "さ",
    "kun": "さ.す・さ.し",
    "arti": "Perbedaan",
    "babs": [
      20
    ]
  },
  {
    "no": 129,
    "kanji": "呼",
    "level": "Tekisuto",
    "on": "こ",
    "kun": "よ.ぶ",
    "arti": "Panggil",
    "babs": [
      20
    ]
  },
  {
    "no": 130,
    "kanji": "称",
    "level": "Tekisuto",
    "on": "ショウ",
    "kun": "となえる・ほめる",
    "arti": "menyebut; memuji",
    "babs": [
      20
    ]
  },
  {
    "no": 131,
    "kanji": "励",
    "level": "Tekisuto",
    "on": "レイ",
    "kun": "はげむ・はげます",
    "arti": "menyemangati; berusaha",
    "babs": [
      20
    ]
  }
];
