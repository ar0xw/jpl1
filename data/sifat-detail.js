// Tabel kanan sheet Kotoba — Kata Sifat lengkap (tipe, contoh, catatan).
const SIFAT_DETAIL_VOCAB = [
  {
    "kode": "1A",
    "kanji": "良い",
    "kana": "いい",
    "indonesian": "Bagus",
    "type": "-i",
    "example": "いい成績",
    "note": "Negatif: よくないです (bukan ikunai)"
  },
  {
    "kode": "1B",
    "kanji": "悪い",
    "kana": "わるい",
    "indonesian": "Jelek / buruk",
    "type": "-i",
    "example": "悪い成績",
    "note": ""
  },
  {
    "kode": "2A",
    "kanji": "好き",
    "kana": "すき",
    "indonesian": "Suka",
    "type": "-na",
    "example": "好きな物",
    "note": "Pakai partikel が (X が すきです)"
  },
  {
    "kode": "2B",
    "kanji": "嫌い",
    "kana": "きらい",
    "indonesian": "Benci / tidak suka",
    "type": "-na",
    "example": "嫌いな物",
    "note": "Jebakan -na (akhir i), pakai partikel が"
  },
  {
    "kode": "3A",
    "kanji": "大きい",
    "kana": "おおきい",
    "indonesian": "Besar",
    "type": "-i",
    "example": "大きい鞄",
    "note": ""
  },
  {
    "kode": "3B",
    "kanji": "小さい",
    "kana": "ちいさい",
    "indonesian": "Kecil",
    "type": "-i",
    "example": "小さい鞄",
    "note": ""
  },
  {
    "kode": "4A",
    "kanji": "高い",
    "kana": "たかい",
    "indonesian": "Tinggi",
    "type": "-i",
    "example": "高い山",
    "note": "Sama bacaan/kanji dengan \"mahal\""
  },
  {
    "kode": "4B",
    "kanji": "低い",
    "kana": "ひくい",
    "indonesian": "Rendah",
    "type": "-i",
    "example": "低い山",
    "note": ""
  },
  {
    "kode": "5A",
    "kanji": "高い",
    "kana": "たかい",
    "indonesian": "Mahal",
    "type": "-i",
    "example": "高いシャツ",
    "note": "Sama bacaan/kanji dengan \"tinggi\""
  },
  {
    "kode": "5B",
    "kanji": "安い",
    "kana": "やすい",
    "indonesian": "Murah",
    "type": "-i",
    "example": "安いシャツ",
    "note": ""
  },
  {
    "kode": "6A",
    "kanji": "暑い",
    "kana": "あつい",
    "indonesian": "Panas (suhu)",
    "type": "-i",
    "example": "暑い国",
    "note": "Khusus cuaca/udara (kanji beda dengan 7A)"
  },
  {
    "kode": "6B",
    "kanji": "寒い",
    "kana": "さむい",
    "indonesian": "Dingin (suhu)",
    "type": "-i",
    "example": "寒い部屋",
    "note": "Khusus cuaca/ruangan"
  },
  {
    "kode": "7A",
    "kanji": "熱い",
    "kana": "あつい",
    "indonesian": "Panas (benda)",
    "type": "-i",
    "example": "熱いお茶",
    "note": "Khusus benda/makanan/minuman (kanji beda dengan 6A)"
  },
  {
    "kode": "7B",
    "kanji": "冷たい",
    "kana": "つめたい",
    "indonesian": "Dingin (benda)",
    "type": "-i",
    "example": "冷たいジュース",
    "note": "Khusus benda/minuman (bukan cuaca)"
  },
  {
    "kode": "8A",
    "kanji": "美味しい",
    "kana": "おいしい",
    "indonesian": "Enak",
    "type": "-i",
    "example": "美味しい料理",
    "note": ""
  },
  {
    "kode": "8B",
    "kanji": "不味い",
    "kana": "まずい",
    "indonesian": "Hambar / tidak enak",
    "type": "-i",
    "example": "不味い料理",
    "note": ""
  },
  {
    "kode": "9A",
    "kanji": "白い",
    "kana": "しろい",
    "indonesian": "Putih",
    "type": "-i",
    "example": "白いペン",
    "note": ""
  },
  {
    "kode": "9B",
    "kanji": "黒い",
    "kana": "くろい",
    "indonesian": "Hitam",
    "type": "-i",
    "example": "黒い鉛筆",
    "note": ""
  },
  {
    "kode": "10A",
    "kanji": "赤い",
    "kana": "あかい",
    "indonesian": "Merah",
    "type": "-i",
    "example": "赤いマーカー",
    "note": ""
  },
  {
    "kode": "10B",
    "kanji": "青い",
    "kana": "あおい",
    "indonesian": "Biru",
    "type": "-i",
    "example": "青いボールペン",
    "note": ""
  },
  {
    "kode": "—",
    "kanji": "",
    "kana": "ハンサム",
    "indonesian": "Tampan",
    "type": "-na",
    "example": "ハンサムな人",
    "note": "Kata serapan (tanpa kanji)"
  },
  {
    "kode": "—",
    "kanji": "綺麗",
    "kana": "きれい",
    "indonesian": "Cantik / bersih",
    "type": "-na",
    "example": "綺麗な人",
    "note": "Jebakan -na (akhir i); bisa berarti cantik atau bersih"
  },
  {
    "kode": "—",
    "kanji": "元気",
    "kana": "げんき",
    "indonesian": "Sehat",
    "type": "-na",
    "example": "元気な人",
    "note": "Lawan kata: byouki (sakit, kata benda)"
  },
  {
    "kode": "—",
    "kanji": "眠い",
    "kana": "ねむい",
    "indonesian": "Mengantuk",
    "type": "-i",
    "example": "眠い時間",
    "note": ""
  },
  {
    "kode": "11A",
    "kanji": "新しい",
    "kana": "あたらしい",
    "indonesian": "Baru",
    "type": "-i",
    "example": "新しい本",
    "note": ""
  },
  {
    "kode": "11B",
    "kanji": "古い",
    "kana": "ふるい",
    "indonesian": "Lama",
    "type": "-i",
    "example": "古い本",
    "note": "Hanya untuk benda, bukan umur orang"
  },
  {
    "kode": "12A",
    "kanji": "長い",
    "kana": "ながい",
    "indonesian": "Panjang",
    "type": "-i",
    "example": "長い鉛筆",
    "note": ""
  },
  {
    "kode": "12B",
    "kanji": "短い",
    "kana": "みじかい",
    "indonesian": "Pendek",
    "type": "-i",
    "example": "短い鉛筆",
    "note": "Ukuran panjang/waktu (bukan tinggi badan)"
  },
  {
    "kode": "13A",
    "kanji": "重い",
    "kana": "おもい",
    "indonesian": "Berat",
    "type": "-i",
    "example": "重い鞄",
    "note": ""
  },
  {
    "kode": "13B",
    "kanji": "軽い",
    "kana": "かるい",
    "indonesian": "Ringan",
    "type": "-i",
    "example": "軽い鞄",
    "note": ""
  },
  {
    "kode": "14A",
    "kanji": "速い",
    "kana": "はやい",
    "indonesian": "Cepat",
    "type": "-i",
    "example": "速い乗り物",
    "note": "Khusus kecepatan gerak (早い = dini/awal)"
  },
  {
    "kode": "14B",
    "kanji": "遅い",
    "kana": "おそい",
    "indonesian": "Lambat",
    "type": "-i",
    "example": "遅い乗り物",
    "note": "Bisa juga berarti telat/malam"
  },
  {
    "kode": "15A",
    "kanji": "近い",
    "kana": "ちかい",
    "indonesian": "Dekat",
    "type": "-i",
    "example": "近いうち",
    "note": ""
  },
  {
    "kode": "15B",
    "kanji": "遠い",
    "kana": "とおい",
    "indonesian": "Jauh",
    "type": "-i",
    "example": "遠いうち",
    "note": ""
  },
  {
    "kode": "16A",
    "kanji": "多い",
    "kana": "おおい",
    "indonesian": "Banyak",
    "type": "-i",
    "example": "人が多い所",
    "note": "Biasanya untuk predikat (X が おおいです)"
  },
  {
    "kode": "16B",
    "kanji": "少ない",
    "kana": "すくない",
    "indonesian": "Sedikit",
    "type": "-i",
    "example": "人が少ない所",
    "note": "Biasanya untuk predikat (X が すくないです)"
  },
  {
    "kode": "17A",
    "kanji": "甘い",
    "kana": "あまい",
    "indonesian": "Manis",
    "type": "-i",
    "example": "甘いお菓子",
    "note": ""
  },
  {
    "kode": "17B",
    "kanji": "辛い",
    "kana": "からい",
    "indonesian": "Pedas",
    "type": "-i",
    "example": "辛い食べ物",
    "note": ""
  },
  {
    "kode": "18A",
    "kanji": "広い",
    "kana": "ひろい",
    "indonesian": "Luas",
    "type": "-i",
    "example": "広い部屋",
    "note": ""
  },
  {
    "kode": "18B",
    "kanji": "狭い",
    "kana": "せまい",
    "indonesian": "Sempit",
    "type": "-i",
    "example": "狭い部屋",
    "note": ""
  },
  {
    "kode": "19A",
    "kanji": "明るい",
    "kana": "あかるい",
    "indonesian": "Terang",
    "type": "-i",
    "example": "明るい部屋",
    "note": ""
  },
  {
    "kode": "19B",
    "kanji": "暗い",
    "kana": "くらい",
    "indonesian": "Gelap",
    "type": "-i",
    "example": "暗い部屋",
    "note": ""
  },
  {
    "kode": "20A",
    "kanji": "暖かい",
    "kana": "あたたかい",
    "indonesian": "Hangat",
    "type": "-i",
    "example": "暖かい部屋",
    "note": "Khusus cuaca/ruangan"
  },
  {
    "kode": "20B",
    "kanji": "涼しい",
    "kana": "すずしい",
    "indonesian": "Sejuk",
    "type": "-i",
    "example": "涼しい部屋",
    "note": ""
  },
  {
    "kode": "21A",
    "kanji": "暇",
    "kana": "ひま",
    "indonesian": "Senggang",
    "type": "-na",
    "example": "暇な人",
    "note": "Beda jenis dengan lawannya (-i)"
  },
  {
    "kode": "21B",
    "kanji": "忙しい",
    "kana": "いそがしい",
    "indonesian": "Sibuk",
    "type": "-i",
    "example": "忙しい人",
    "note": "Beda jenis dengan lawannya (-na)"
  },
  {
    "kode": "22A",
    "kanji": "若い",
    "kana": "わかい",
    "indonesian": "Muda",
    "type": "-i",
    "example": "若い人",
    "note": ""
  },
  {
    "kode": "22B",
    "kanji": "年上",
    "kana": "としうえ",
    "indonesian": "Tua / lebih tua",
    "type": "-no",
    "example": "年上の人",
    "note": "Pakai の sebelum kata benda (としうえの ひと)"
  },
  {
    "kode": "23A",
    "kanji": "嬉しい",
    "kana": "うれしい",
    "indonesian": "Senang",
    "type": "-i",
    "example": "嬉しい気持ち",
    "note": "Perasaan senang karena sesuatu"
  },
  {
    "kode": "23B",
    "kanji": "楽しい",
    "kana": "たのしい",
    "indonesian": "Gembira",
    "type": "-i",
    "example": "楽しいパーティー",
    "note": "Suasana/kegiatan yang menyenangkan"
  },
  {
    "kode": "23C",
    "kanji": "悲しい",
    "kana": "かなしい",
    "indonesian": "Sedih",
    "type": "-i",
    "example": "悲しい気持ち",
    "note": ""
  },
  {
    "kode": "24A",
    "kanji": "易しい",
    "kana": "やさしい",
    "indonesian": "Mudah",
    "type": "-i",
    "example": "易しい問題",
    "note": "Jika kanji 優しい berarti ramah/lembut"
  },
  {
    "kode": "24B",
    "kanji": "難しい",
    "kana": "むずかしい",
    "indonesian": "Sulit",
    "type": "-i",
    "example": "難しい問題",
    "note": ""
  },
  {
    "kode": "25A",
    "kanji": "面白い",
    "kana": "おもしろい",
    "indonesian": "Menarik",
    "type": "-i",
    "example": "面白い番組",
    "note": "Bisa juga berarti lucu"
  },
  {
    "kode": "25B",
    "kanji": "詰まらない",
    "kana": "つまらない",
    "indonesian": "Membosankan",
    "type": "-i",
    "example": "詰まらない番組",
    "note": ""
  },
  {
    "kode": "26A",
    "kanji": "賑やか",
    "kana": "にぎやか",
    "indonesian": "Ramai",
    "type": "-na",
    "example": "賑やかな町",
    "note": ""
  },
  {
    "kode": "26B",
    "kanji": "静か",
    "kana": "しずか",
    "indonesian": "Tenang / sepi",
    "type": "-na",
    "example": "静かな町",
    "note": ""
  },
  {
    "kode": "27A",
    "kanji": "上手",
    "kana": "じょうず",
    "indonesian": "Pandai",
    "type": "-na",
    "example": "上手な歌",
    "note": "Pakai partikel が; jangan memuji diri sendiri"
  },
  {
    "kode": "27B",
    "kanji": "下手",
    "kana": "へた",
    "indonesian": "Bodoh / tidak pandai",
    "type": "-na",
    "example": "下手な歌",
    "note": "Pakai partikel が; kurang terampil"
  },
  {
    "kode": "28A",
    "kanji": "便利",
    "kana": "べんり",
    "indonesian": "Praktis",
    "type": "-na",
    "example": "便利な電卓",
    "note": ""
  },
  {
    "kode": "28B",
    "kanji": "不便",
    "kana": "ふべん",
    "indonesian": "Tidak praktis",
    "type": "-na",
    "example": "不便な方法",
    "note": "Awalan 不 (fu-) berarti \"tidak\""
  },
  {
    "kode": "29A",
    "kanji": "簡単",
    "kana": "かんたん",
    "indonesian": "Sederhana",
    "type": "-na",
    "example": "簡単なカメラ",
    "note": "Bisa juga berarti mudah/gampang"
  },
  {
    "kode": "29B",
    "kanji": "複雑",
    "kana": "ふくざつ",
    "indonesian": "Rumit",
    "type": "-na",
    "example": "複雑なカメラ",
    "note": ""
  },
  {
    "kode": "30A",
    "kanji": "背が高い",
    "kana": "せがたかい",
    "indonesian": "Tinggi (badan)",
    "type": "-i",
    "example": "背が高い人",
    "note": "Frasa gabungan; negatifnya せがたかくない"
  },
  {
    "kode": "30B",
    "kanji": "背が低い",
    "kana": "せがひくい",
    "indonesian": "Pendek (badan)",
    "type": "-i",
    "example": "背が低い人",
    "note": "Frasa gabungan; negatifnya せがひくくない"
  },
  {
    "kode": "—",
    "kanji": "親切",
    "kana": "しんせつ",
    "indonesian": "Baik hati / ramah",
    "type": "-na",
    "example": "親切な人",
    "note": ""
  },
  {
    "kode": "—",
    "kanji": "有名",
    "kana": "ゆうめい",
    "indonesian": "Terkenal",
    "type": "-na",
    "example": "有名な山",
    "note": "Jebakan -na (akhir i)"
  },
  {
    "kode": "—",
    "kanji": "大切",
    "kana": "たいせつ",
    "indonesian": "Penting",
    "type": "-na",
    "example": "大切な物",
    "note": ""
  },
  {
    "kode": "—",
    "kanji": "欲しい",
    "kana": "ほしい",
    "indonesian": "Ingin",
    "type": "-i",
    "example": "欲しいカメラ",
    "note": "Pakai partikel が (X が ほしいです)"
  },
  {
    "kode": "—",
    "kanji": "危ない",
    "kana": "あぶない",
    "indonesian": "Berbahaya",
    "type": "-i",
    "example": "危ない所",
    "note": "Lawan kata kerja di Jepang: あんぜん (aman)"
  },
  {
    "kode": "—",
    "kanji": "寂しい",
    "kana": "さびしい",
    "indonesian": "Kesepian",
    "type": "-i",
    "example": "寂しい気持ち",
    "note": ""
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = SIFAT_DETAIL_VOCAB; }
