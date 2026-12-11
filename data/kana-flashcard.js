// Data lengkap flashcard Hiragana & Katakana (104 + 104)
// Dipakai oleh print-kana.html, print-kana-landscape.html, dan print-kana-flashcard.html
const KANA_FLASHCARD_DATA = [
            // ================= HIRAGANA =================
            { type: "hiragana", tag: "Hiragana • Seion", k: "あ", r: "a", w: [["あめ", "ame (hujan)"], ["あさ", "asa (pagi)"], ["あか", "aka (merah)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "い", r: "i", w: [["いぬ", "inu (anjing)"], ["いす", "isu (kursi)"], ["いえ", "ie (rumah)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "う", r: "u", w: [["うみ", "umi (laut)"], ["うた", "uta (lagu)"], ["うえ", "ue (atas)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "え", r: "e", w: [["えき", "eki (stasiun)"], ["えん", "en (yen)"], ["えがお", "egao (senyum)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "お", r: "o", w: [["おちゃ", "ocha (teh)"], ["おと", "oto (suara)"], ["おに", "oni (iblis)"]] },

            { type: "hiragana", tag: "Hiragana • Seion", k: "か", r: "ka", w: [["かさ", "kasa (payung)"], ["かお", "kao (wajah)"], ["かみ", "kami (kertas)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "き", r: "ki", w: [["きた", "kita (utara)"], ["きく", "kiku (mendengar)"], ["きいろ", "kiiro (kuning)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "く", r: "ku", w: [["くも", "kumo (awan)"], ["くつ", "kutsu (sepatu)"], ["くち", "kuchi (mulut)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "け", r: "ke", w: [["けさ", "kesa (tadi pagi)"], ["けむり", "kemuri (asap)"], ["けしごむ", "keshigomu (penghapus)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "こ", r: "ko", w: [["こども", "kodomo (anak)"], ["こえ", "koe (suara)"], ["こめ", "kome (beras)"]] },

            { type: "hiragana", tag: "Hiragana • Seion", k: "さ", r: "sa", w: [["さかな", "sakana (ikan)"], ["さる", "saru (monyet)"], ["さけ", "sake (sake)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "し", r: "shi", w: [["しお", "shio (garam)"], ["しろ", "shiro (putih)"], ["した", "shita (bawah)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "す", r: "su", w: [["すし", "sushi (sushi)"], ["すいか", "suika (semangka)"], ["すな", "suna (pasir)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "せ", r: "se", w: [["せんせい", "sensei (guru)"], ["せかい", "sekai (dunia)"], ["せなか", "senaka (punggung)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "そ", r: "so", w: [["そら", "sora (langit)"], ["そと", "soto (luar)"], ["そば", "soba (mi soba)"]] },

            { type: "hiragana", tag: "Hiragana • Seion", k: "た", r: "ta", w: [["たまご", "tamago (telur)"], ["たべる", "taberu (makan)"], ["たかい", "takai (tinggi)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "ち", r: "chi", w: [["ちず", "chizu (peta)"], ["ちち", "chichi (ayah)"], ["ちいさい", "chiisai (kecil)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "つ", r: "tsu", w: [["つき", "tsuki (bulan)"], ["つくえ", "tsukue (meja)"], ["つよい", "tsuyoi (kuat)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "て", r: "te", w: [["てがみ", "tegami (surat)"], ["てんき", "tenki (cuaca)"], ["てら", "tera (kuil)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "と", r: "to", w: [["とり", "tori (burung)"], ["とけい", "tokei (jam)"], ["ともだち", "tomodachi (teman)"]] },

            { type: "hiragana", tag: "Hiragana • Seion", k: "な", r: "na", w: [["なつ", "natsu (musim panas)"], ["なまえ", "namae (nama)"], ["なか", "naka (dalam)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "に", r: "ni", w: [["にく", "niku (daging)"], ["にわ", "niwa (halaman)"], ["にし", "nishi (barat)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "ぬ", r: "nu", w: [["ぬの", "nuno (kain)"], ["ぬるい", "nurui (hangat kuku)"], ["ぬま", "numa (rawa)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "ね", r: "ne", w: [["ねこ", "neko (kucing)"], ["ねる", "neru (tidur)"], ["ねだん", "nedan (harga)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "の", r: "no", w: [["のむ", "nomu (minum)"], ["のり", "nori (rumput laut)"], ["のど", "nodo (tenggorokan)"]] },

            { type: "hiragana", tag: "Hiragana • Seion", k: "は", r: "ha", w: [["はな", "hana (bunga)"], ["はる", "haru (musim semi)"], ["はし", "hashi (sumpit)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "ひ", r: "hi", w: [["ひと", "hito (orang)"], ["ひる", "hiru (siang)"], ["ひだり", "hidari (kiri)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "ふ", r: "fu", w: [["ふね", "fune (kapal)"], ["ふゆ", "fuyu (musim dingin)"], ["ふく", "fuku (pakaian)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "へ", r: "he", w: [["へや", "heya (kamar)"], ["へび", "hebi (ular)"], ["へた", "heta (tidak mahir)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "ほ", r: "ho", w: [["ほし", "hoshi (bintang)"], ["ほん", "hon (buku)"], ["ほね", "hone (tulang)"]] },

            { type: "hiragana", tag: "Hiragana • Seion", k: "ま", r: "ma", w: [["まど", "mado (jendela)"], ["まち", "machi (kota)"], ["まえ", "mae (depan)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "み", r: "mi", w: [["みず", "mizu (air)"], ["みみ", "mimi (telinga)"], ["みち", "michi (jalan)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "む", r: "mu", w: [["むし", "mushi (serangga)"], ["むら", "mura (desa)"], ["むね", "mune (dada)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "め", r: "me", w: [["めがね", "megane (kacamata)"], ["めし", "meshi (nasi)"], ["めだか", "medaka (ikan kecil)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "も", r: "mo", w: [["もも", "momo (persik)"], ["もり", "mori (hutan)"], ["もの", "mono (benda)"]] },

            { type: "hiragana", tag: "Hiragana • Seion", k: "や", r: "ya", w: [["やま", "yama (gunung)"], ["やさい", "yasai (sayur)"], ["やすみ", "yasumi (libur)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "ゆ", r: "yu", w: [["ゆき", "yuki (salju)"], ["ゆめ", "yume (mimpi)"], ["ゆび", "yubi (jari)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "よ", r: "yo", w: [["よる", "yoru (malam)"], ["よむ", "yomu (membaca)"], ["よこ", "yoko (samping)"]] },

            { type: "hiragana", tag: "Hiragana • Seion", k: "ら", r: "ra", w: [["らいねん", "rainen (tahun depan)"], ["らく", "raku (nyaman)"], ["らくだ", "rakuda (unta)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "り", r: "ri", w: [["りんご", "ringo (apel)"], ["りす", "risu (tupai)"], ["りゆう", "riyuu (alasan)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "る", r: "ru", w: [["るす", "rusu (tidak di rumah)"], ["さる", "saru (monyet)"], ["みる", "miru (melihat)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "れ", r: "re", w: [["れきし", "rekishi (sejarah)"], ["れい", "rei (nol/salam)"], ["れんしゅう", "renshuu (latihan)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "ろ", r: "ro", w: [["ろく", "roku (enam)"], ["ろうか", "rouka (koridor)"], ["くろ", "kuro (hitam)"]] },

            { type: "hiragana", tag: "Hiragana • Seion", k: "わ", r: "wa", w: [["わたし", "watashi (saya)"], ["わかい", "wakai (muda)"], ["わに", "wani (buaya)"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "を", r: "wo (o)", w: [["ほんをよむ", "hon wo yomu"], ["みずをのむ", "mizu wo nomu"], ["ごはんをたべる", "gohan wo taberu"]] },
            { type: "hiragana", tag: "Hiragana • Seion", k: "ん", r: "n", w: [["ほん", "hon (buku)"], ["てんき", "tenki (cuaca)"], ["せんせい", "sensei (guru)"]] },

            // Hiragana Dakuon & Handakuon (25)
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "が", r: "ga", w: [["がっこう", "gakkou (sekolah)"], ["がいこく", "gaikoku (luar negeri)"], ["がくせい", "gakusei (pelajar)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ぎ", r: "gi", w: [["ぎんこう", "ginkou (bank)"], ["ぎゅうにゅう", "gyuunyuu (susu)"], ["かぎ", "kagi (kunci)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ぐ", r: "gu", w: [["ぐあい", "guai (kondisi)"], ["ぐんて", "gunte (sarung tangan)"], ["かぐ", "kagu (perabot)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "げ", r: "ge", w: [["げんき", "genki (sehat)"], ["げつようび", "getsuyoubi (Senin)"], ["げんかん", "genkan (teras masuk)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ご", r: "go", w: [["ごはん", "gohan (nasi)"], ["ごご", "gogo (sore/PM)"], ["ごぜん", "gozen (pagi/AM)"]] },

            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ざ", r: "za", w: [["ざっし", "zasshi (majalah)"], ["ざぶとん", "zabuton (bantal duduk)"], ["ざんねん", "zannen (sayang sekali)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "じ", r: "ji", w: [["じかん", "jikan (waktu)"], ["じしょ", "jisho (kamus)"], ["じぶん", "jibun (diri sendiri)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ず", r: "zu", w: [["ずぼん", "zubon (celana)"], ["ずつう", "zutsuu (sakit kepala)"], ["ちず", "chizu (peta)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ぜ", r: "ze", w: [["ぜんぶ", "zenbu (semua)"], ["ぜろ", "zero (nol)"], ["かぜ", "kaze (angin/masuk angin)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ぞ", r: "zo", w: [["ぞう", "zou (gajah)"], ["かぞく", "kazoku (keluarga)"], ["ぞうり", "zouri (sandal Jepang)"]] },

            { type: "hiragana", tag: "Hiragana • Dakuon", k: "だ", r: "da", w: [["だいがく", "daigaku (universitas)"], ["だいじょうぶ", "daijoubu (tidak apa)"], ["だれ", "dare (siapa)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ぢ", r: "ji (di)", w: [["はなぢ", "hanaji (mimisan)"], ["ちぢむ", "chijimu (menyusut)"], ["みぢか", "mijika (dekat)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "づ", r: "zu (du)", w: [["つづく", "tsuzuku (berlanjut)"], ["かたづける", "katazukeru (merapikan)"], ["みかづき", "mikazuki (bulan sabit)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "で", r: "de", w: [["でんわ", "denwa (telepon)"], ["でんしゃ", "densha (kereta)"], ["でぐち", "deguchi (pintu keluar)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ど", r: "do", w: [["どようび", "doyoubi (Sabtu)"], ["どこ", "doko (di mana)"], ["どろぼう", "dorobou (pencuri)"]] },

            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ば", r: "ba", w: [["ばしょ", "basho (tempat)"], ["ばんごはん", "bangohan (makan malam)"], ["かばん", "kaban (tas)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "び", r: "bi", w: [["びょういん", "byouin (rumah sakit)"], ["びじゅつかん", "bijutsukan (museum)"], ["えび", "ebi (udang)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ぶ", r: "bu", w: [["ぶta", "buta (babi)"], ["ぶんか", "bunka (budaya)"], ["しんぶん", "shinbun (koran)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "べ", r: "be", w: [["べんきょう", "benkyou (belajar)"], ["べんり", "benri (praktis)"], ["おべんとう", "obentou (bekal)"]] },
            { type: "hiragana", tag: "Hiragana • Dakuon", k: "ぼ", r: "bo", w: [["ぼうし", "boushi (topi)"], ["ぼく", "boku (aku - lk)"], ["ぼたん", "botan (tombol/kancing)"]] },

            { type: "hiragana", tag: "Hiragana • Handakuon", k: "ぱ", r: "pa", w: [["ぱん", "pan (roti)"], ["いっぱい", "ippai (penuh)"], ["しんぱい", "shinpai (khawatir)"]] },
            { type: "hiragana", tag: "Hiragana • Handakuon", k: "ぴ", r: "pi", w: [["えんぴつ", "enpitsu (pensil)"], ["ぴかぴか", "pikapika (berkilau)"], ["ぴったり", "pittari (pas)"]] },
            { type: "hiragana", tag: "Hiragana • Handakuon", k: "ぷ", r: "pu", w: [["てんぷら", "tenpura (tempura)"], ["きっぷ", "kippu (tiket)"], ["いっぷん", "ippun (1 menit)"]] },
            { type: "hiragana", tag: "Hiragana • Handakuon", k: "ぺ", r: "pe", w: [["ぺらぺら", "perapera (fasih)"], ["ぺこぺこ", "pekopeko (lapar)"], ["ほっぺた", "hoppeta (pipi)"]] },
            { type: "hiragana", tag: "Hiragana • Handakuon", k: "ぽ", r: "po", w: [["さんぽ", "sanpo (jalan-jalan)"], ["たんぽぽ", "tanpopo (dandelion)"], ["しっぽ", "shippo (ekor)"]] },

            // Hiragana Yoon (33)
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "きゃ", r: "kya", w: [["きゃく", "kyaku (tamu)"], ["きゃくしつ", "kyakushitsu (kabin)"], ["おきゃくさま", "okyakusama (pelanggan)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "きゅ", r: "kyu", w: [["きゅうり", "kyuuri (timun)"], ["きゅう", "kyuu (sembilan)"], ["やきゅう", "yakyuu (bisbol)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "きょ", r: "kyo", w: [["きょう", "kyou (hari ini)"], ["きょうしつ", "kyoushitsu (kelas)"], ["きょねん", "kyonen (tahun lalu)"]] },

            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "しゃ", r: "sha", w: [["しゃしん", "shashin (foto)"], ["しゃちょう", "shachou (direktur)"], ["かいしゃ", "kaisha (perusahaan)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "しゅ", r: "shu", w: [["しゅくだい", "shukudai (PR)"], ["しゅみ", "shumi (hobi)"], ["しゅじん", "shujin (suami)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "しょ", r: "sho", w: [["しょくじ", "shokuji (makan)"], ["しょうゆ", "shouyu (kecap asin)"], ["じしょ", "jisho (kamus)"]] },

            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ちゃ", r: "cha", w: [["おちゃ", "ocha (teh)"], ["ちゃいろ", "chairo (cokelat)"], ["こうちゃ", "koucha (teh hitam)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ちゅ", r: "chu", w: [["ちゅうごく", "chuugoku (Tiongkok)"], ["ちゅうい", "chuui (perhatian)"], ["とちゅう", "tochuu (di tengah jalan)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ちょ", r: "cho", w: [["ちょっと", "chotto (sebentar)"], ["ちょうちょ", "choucho (kupu-kupu)"], ["ちょきん", "chokin (tabungan)"]] },

            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "にゃ", r: "nya", w: [["にゃんこ", "nyanko (meong)"], ["にゃあ", "nyaa (suara kucing)"], ["こんにゃく", "konnyaku (konyaku)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "にゅ", r: "nyu", w: [["ぎゅうにゅう", "gyuunyuu (susu)"], ["にゅうがく", "nyuugaku (masuk sekolah)"], ["にゅういん", "nyuuin (rawat inap)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "にょ", r: "nyo", w: [["にょうぼう", "nyoubou (istri)"], ["にょろにょろ", "nyoronyoro (meliuk)"], ["にょう", "nyou (urine)"]] },

            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ひゃ", r: "hya", w: [["ひゃく", "hyaku (seratus)"], ["ひゃっかてん", "hyakkaten (toserba)"], ["ひゃくえん", "hyakuen (100 yen)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ひゅ", r: "hyu", w: [["ひゅうが", "hyuuga (sinar surya)"], ["ひゅうひゅう", "hyuuhyuu (desir angin)"], ["ひゅっと", "hyutto (melesat)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ひょ", r: "hyo", w: [["ひょう", "hyou (macan tutul)"], ["ひょうか", "hyouka (penilaian)"], ["ひょうじょう", "hyoujou (ekspresi)"]] },

            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "みゃ", r: "mya", w: [["みゃく", "myaku (denyut nadi)"], ["さんみゃく", "sanmyaku (pegunungan)"], ["どうみゃく", "doumyaku (arteri)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "みゅ", r: "myu", w: [["みゅうじっく", "myuujikku (musik)"], ["みゅーず", "myuuzu (inspirasi)"], ["みゅーと", "myuuto (bisu)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "みょ", r: "myo", w: [["みょうじ", "myouji (nama marga)"], ["みょうにち", "myounichi (besok)"], ["きみょう", "kimyou (aneh)"]] },

            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "りゃ", r: "rya", w: [["りゃく", "ryaku (singkatan)"], ["りゃくご", "ryakugo (kata singkatan)"], ["しょうりゃく", "shouryaku (penghilangan)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "りゅ", r: "ryu", w: [["りゅう", "ryuu (naga)"], ["りゅうがく", "ryuugaku (studi luar negeri)"], ["りゅうこう", "ryuukou (tren)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "りょ", r: "ryo", w: [["りょこう", "ryokou (wisata)"], ["りょうり", "ryouri (masakan)"], ["りょかん", "ryokan (penginapan)"]] },

            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ぎゃ", r: "gya", w: [["ぎゃく", "gyaku (kebalikan)"], ["ぎゃくてん", "gyakuten (berbalik arah)"], ["ぎゃくたい", "gyakutai (penyiksaan)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ぎゅ", r: "gyu", w: [["ぎゅうにく", "gyuuniku (daging sapi)"], ["ぎゅうどん", "gyuudon (nasi sapi)"], ["ぎゅうにゅう", "gyuunyuu (susu sapi)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ぎょ", r: "gyo", w: [["ぎょうざ", "gyoza (pangsit)"], ["にんぎょう", "ningyou (boneka)"], ["きんぎょ", "kingyo (ikan mas)"]] },

            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "じゃ", r: "ja", w: [["じゃま", "jama (gangguan)"], ["じゃがいも", "jagaimo (kentang)"], ["じゃあね", "jaane (sampai jumpa)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "じゅ", r: "ju", w: [["じゅぎょう", "jugyou (pelajaran)"], ["じゅう", "juu (sepuluh)"], ["じゅんび", "junbi (persiapan)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "じょ", r: "jo", w: [["じょうず", "jouzu (mahir)"], ["じょせい", "josei (wanita)"], ["じょうぶ", "joubu (kuat/awet)"]] },

            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "びゃ", r: "bya", w: [["さんびゃく", "sanbyaku (300)"], ["びゃくや", "byakuya (malam terang)"], ["びゃくだん", "byakudan (cendana)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "びゅ", r: "byu", w: [["ごびゅう", "gobyuu (kekeliruan)"], ["びゅうびゅう", "byuubyuu (angin kencang)"], ["びゅっと", "byutto (melesat)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "びょ", r: "byo", w: [["びょうき", "byouki (sakit)"], ["びょういん", "byouin (rumah sakit)"], ["いちびょう", "ichibyou (1 detik)"]] },

            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ぴゃ", r: "pya", w: [["ろっぴゃく", "roppyaku (600)"], ["はっぴゃく", "happyaku (800)"], ["さんぜんろっぴゃく", "3600"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ぴゅ", r: "pyu", w: [["ぴゅうぴゅう", "pyuupyuu (siulan angin)"], ["ぴゅっと", "pyutto (meluncur)"], ["ぴゅー", "pyuu (desing)"]] },
            { type: "hiragana", tag: "Hiragana • Yoon", isYoon: true, k: "ぴょ", r: "pyo", w: [["はっぴょう", "happyou (presentasi)"], ["ぴょんぴょん", "pyonpyon (melompat)"], ["とうひょう", "touhyou (voting)"]] },

            // ================= KATAKANA =================
            { type: "katakana", tag: "Katakana • Seion", k: "ア", r: "a", w: [["アイス", "aisu (es krim)"], ["アジア", "ajia (Asia)"], ["アニメ", "anime (anime)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "イ", r: "i", w: [["インド", "indo (India)"], ["インク", "inku (tinta)"], ["イベント", "ibento (acara)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ウ", r: "u", w: [["ウイルス", "uirusu (virus)"], ["ウール", "uuru (wol)"], ["ウエスト", "uesuto (pinggang)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "エ", r: "e", w: [["エアコン", "eakon (AC)"], ["エネルギー", "enerugii (energi)"], ["エプロン", "epuron (celemek)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "オ", r: "o", w: [["オレンジ", "orenji (jeruk)"], ["オフィス", "ofisu (kantor)"], ["オイル", "oiru (minyak)"]] },

            { type: "katakana", tag: "Katakana • Seion", k: "カ", r: "ka", w: [["カメラ", "kamera (kamera)"], ["カード", "kaado (kartu)"], ["カレー", "karee (kari)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "キ", r: "ki", w: [["キウイ", "kiui (kiwi)"], ["キロ", "kiro (kilo)"], ["キッチン", "kicchin (dapur)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ク", r: "ku", w: [["クラス", "kurasu (kelas)"], ["クラブ", "kurabu (klub)"], ["クッキー", "kukkii (kue kering)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ケ", r: "ke", w: [["ケーキ", "keeki (kue)"], ["ケース", "keesu (kotak)"], ["ケチャップ", "kechappu (saus tomat)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "コ", r: "ko", w: [["コーヒー", "koohii (kopi)"], ["コップ", "koppu (gelas)"], ["コート", "kooto (mantel)"]] },

            { type: "katakana", tag: "Katakana • Seion", k: "サ", r: "sa", w: [["サラダ", "sarada (salad)"], ["サッカー", "sakkaa (sepak bola)"], ["サイズ", "saizu (ukuran)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "シ", r: "shi", w: [["シャツ", "shatsu (kemeja)"], ["シール", "shiiru (stiker)"], ["シーズン", "shiizun (musim)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ス", r: "su", w: [["スポーツ", "supootsu (olahraga)"], ["スプーン", "supuun (sendok)"], ["スーパー", "suupaa (swalayan)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "セ", r: "se", w: [["セーター", "seetaa (sweter)"], ["セット", "setto (set)"], ["センター", "sentaa (pusat)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ソ", r: "so", w: [["ソファ", "sofa (sofa)"], ["ソース", "soosu (saus)"], ["ソフト", "sofuto (lunak)"]] },

            { type: "katakana", tag: "Katakana • Seion", k: "タ", r: "ta", w: [["タクシー", "takushii (taksi)"], ["タオル", "taoru (handuk)"], ["タイプ", "taipu (tipe)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "チ", r: "chi", w: [["チーズ", "chiizu (keju)"], ["チーム", "chiimu (tim)"], ["チケット", "chiketto (tiket)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ツ", r: "tsu", w: [["ツアー", "tsuaa (tur)"], ["ツリー", "tsurii (pohon)"], ["ツール", "tsuuru (alat)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "テ", r: "te", w: [["テレビ", "terebi (TV)"], ["テスト", "tesuto (ujian)"], ["テーブル", "teeburu (meja)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ト", r: "to", w: [["トマト", "tomato (tomat)"], ["トイレ", "toire (toilet)"], ["トラック", "torakku (truk)"]] },

            { type: "katakana", tag: "Katakana • Seion", k: "ナ", r: "na", w: [["ナイフ", "naifu (pisau)"], ["ナンバー", "nanbaa (nomor)"], ["バナナ", "banana (pisang)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ニ", r: "ni", w: [["ニット", "nitto (rajutan)"], ["テニス", "tenisu (tenis)"], ["アニメ", "anime (anime)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ヌ", r: "nu", w: [["ヌードル", "nuudoru (mi)"], ["カヌー", "kanuu (kano)"], ["タヌキ", "tanuki (rakun)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ネ", r: "ne", w: [["ネクタイ", "nekutai (dasi)"], ["ネット", "netto (internet)"], ["エネルギー", "enerugii (energi)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ノ", r: "no", w: [["ノート", "nooto (buku catatan)"], ["ピアノ", "piano (piano)"], ["モノ", "mono (mono)"]] },

            { type: "katakana", tag: "Katakana • Seion", k: "ハ", r: "ha", w: [["ハンバーガー", "hanbaagaa (burger)"], ["ハム", "hamu (ham)"], ["ハート", "haato (hati)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ヒ", r: "hi", w: [["ヒーター", "hiitaa (pemanas)"], ["ヒント", "hinto (petunjuk)"], ["コーヒー", "koohii (kopi)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "フ", r: "fu", w: [["フォーク", "fooku (garpu)"], ["フルーツ", "furuutsu (buah)"], ["フィルム", "firumu (film)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ヘ", r: "he", w: [["ヘリコプター", "herikoputaa (heli)"], ["ヘルメット", "herumetto (helm)"], ["ヘア", "hea (rambut)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ホ", r: "ho", w: [["ホテル", "hoteru (hotel)"], ["ホーム", "hoomu (peron/rumah)"], ["ホワイト", "howaito (putih)"]] },

            { type: "katakana", tag: "Katakana • Seion", k: "マ", r: "ma", w: [["マスク", "masuku (masker)"], ["マップ", "mappu (peta)"], ["トマト", "tomato (tomat)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ミ", r: "mi", w: [["ミルク", "miruku (susu)"], ["ミス", "misu (kesalahan)"], ["ミニ", "mini (mini)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ム", r: "mu", w: [["ムービー", "muubii (film)"], ["ゲーム", "geemu (game)"], ["チーム", "chiimu (tim)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "メ", r: "me", w: [["メモ", "memo (catatan)"], ["メニュー", "menyuu (menu)"], ["メール", "meeru (email)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "モ", r: "mo", w: [["モニター", "monitaa (monitor)"], ["モデル", "moderu (model)"], ["メモ", "memo (catatan)"]] },

            { type: "katakana", tag: "Katakana • Seion", k: "ヤ", r: "ya", w: [["ヤフー", "yahuu (Yahoo)"], ["タイヤ", "taiya (ban)"], ["ダイヤ", "daiya (berlian)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ユ", r: "yu", w: [["ユニフォーム", "yunifoomu (seragam)"], ["ユーロ", "yuuro (Euro)"], ["ユーザー", "yuuzaa (pengguna)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ヨ", r: "yo", w: [["ヨーグルト", "yooguruto (yogurt)"], ["ヨガ", "yoga (yoga)"], ["ヨーロッパ", "yooroppa (Eropa)"]] },

            { type: "katakana", tag: "Katakana • Seion", k: "ラ", r: "ra", w: [["ラジオ", "rajio (radio)"], ["ラーメン", "raamen (ramen)"], ["ライト", "raito (lampu)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "リ", r: "ri", w: [["リズム", "rizumu (ritme)"], ["リスト", "risuto (daftar)"], ["リボン", "ribon (pita)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ル", r: "ru", w: [["ルール", "ruuru (aturan)"], ["ホテル", "hoteru (hotel)"], ["プール", "puuru (kolam)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "レ", r: "re", w: [["レモン", "remon (lemon)"], ["レストラン", "resutoran (restoran)"], ["レベル", "reberu (level)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ロ", r: "ro", w: [["ロボット", "robotto (robot)"], ["ロック", "rokku (kunci/rock)"], ["キロ", "kiro (kilo)"]] },

            { type: "katakana", tag: "Katakana • Seion", k: "ワ", r: "wa", w: [["ワイン", "wain (anggur)"], ["ワンピース", "wanpiisu (gaun)"], ["シャワー", "shawaa (shower)"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ヲ", r: "wo (o)", w: [["ヲタク", "wotaku (otaku)"], ["ヲ", "partikel objek"], ["カードヲ", "kaado wo"]] },
            { type: "katakana", tag: "Katakana • Seion", k: "ン", r: "n", w: [["パン", "pan (roti)"], ["ペン", "pen (pulpen)"], ["エアコン", "eakon (AC)"]] },

            // Katakana Dakuon & Handakuon (25)
            { type: "katakana", tag: "Katakana • Dakuon", k: "ガ", r: "ga", w: [["ガラス", "garasu (kaca)"], ["ガス", "gasu (gas)"], ["ガム", "gamu (permen karet)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ギ", r: "gi", w: [["ギター", "gitaa (gitar)"], ["ギフト", "gifuto (hadiah)"], ["エネルギー", "enerugii (energi)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "グ", r: "gu", w: [["グラス", "gurasu (gelas)"], ["グループ", "guruupu (grup)"], ["バッグ", "baggu (tas)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ゲ", r: "ge", w: [["ゲーム", "geemu (game)"], ["ゲスト", "gesuto (tamu)"], ["ゲート", "geeto (gerbang)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ゴ", r: "go", w: [["ゴルフ", "gorufu (golf)"], ["ゴミ", "gomi (sampah)"], ["ゴール", "gooru (gol/tujuan)"]] },

            { type: "katakana", tag: "Katakana • Dakuon", k: "ザ", r: "za", w: [["デザイン", "dezain (desain)"], ["ピザ", "piza (piza)"], ["レーザー", "reezaa (laser)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ジ", r: "ji", w: [["ジーンズ", "jiinzu (jins)"], ["ラジオ", "rajio (radio)"], ["ページ", "peeji (halaman)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ズ", r: "zu", w: [["ズー", "zuu (kebun binatang)"], ["チーズ", "chiizu (keju)"], ["サイズ", "saizu (ukuran)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ゼ", r: "ze", w: [["ゼロ", "zero (nol)"], ["ゼリー", "zerii (jeli)"], ["プレゼント", "purezento (kado)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ゾ", r: "zo", w: [["ゾーン", "zoon (zona)"], ["リゾート", "rizooto (resor)"], ["アマゾン", "amazon (Amazon)"]] },

            { type: "katakana", tag: "Katakana • Dakuon", k: "ダ", r: "da", w: [["ダンス", "dansu (dansa)"], ["サラダ", "sarada (salad)"], ["ダイヤ", "daiya (berlian)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ヂ", r: "ji (di)", w: [["ハナヂ", "hanaji (mimisan)"], ["チヂム", "chijimu (menyusut)"], ["ヂ", "bunyi ji/di"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ヅ", r: "zu (du)", w: [["ツヅク", "tsuzuku (lanjut)"], ["ミカヅキ", "mikazuki (bulan sabit)"], ["ヅ", "bunyi zu/du"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "デ", r: "de", w: [["デパート", "depaato (mal)"], ["データ", "deeta (data)"], ["デザイン", "dezain (desain)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ド", r: "do", w: [["ドア", "doa (pintu)"], ["ドラマ", "dorama (drama)"], ["カード", "kaado (kartu)"]] },

            { type: "katakana", tag: "Katakana • Dakuon", k: "バ", r: "ba", w: [["バナナ", "banana (pisang)"], ["バス", "basu (bus)"], ["バッグ", "baggu (tas)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ビ", r: "bi", w: [["ビル", "biru (gedung)"], ["ビデオ", "bideo (video)"], ["テレビ", "terebi (TV)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ブ", r: "bu", w: [["ブラウス", "burausu (blus)"], ["ブーツ", "buutsu (sepatu bot)"], ["テーブル", "teeburu (meja)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ベ", r: "be", w: [["ベッド", "beddo (tempat tidur)"], ["ベルト", "beruto (ikat pinggang)"], ["レベル", "reberu (level)"]] },
            { type: "katakana", tag: "Katakana • Dakuon", k: "ボ", r: "bo", w: [["ボール", "booru (bola)"], ["ボタン", "botan (tombol)"], ["ロボット", "robotto (robot)"]] },

            { type: "katakana", tag: "Katakana • Handakuon", k: "パ", r: "pa", w: [["パソコン", "pasokon (laptop)"], ["パン", "pan (roti)"], ["パーティー", "paatii (pesta)"]] },
            { type: "katakana", tag: "Katakana • Handakuon", k: "ピ", r: "pi", w: [["ピアノ", "piano (piano)"], ["ピンク", "pinku (merah muda)"], ["ピザ", "piza (piza)"]] },
            { type: "katakana", tag: "Katakana • Handakuon", k: "プ", r: "pu", w: [["プール", "puuru (kolam renang)"], ["プレゼント", "purezento (kado)"], ["スプーン", "supuun (sendok)"]] },
            { type: "katakana", tag: "Katakana • Handakuon", k: "ペ", r: "pe", w: [["ペン", "pen (pulpen)"], ["ページ", "peeji (halaman)"], ["ペット", "petto (peliharaan)"]] },
            { type: "katakana", tag: "Katakana • Handakuon", k: "ポ", r: "po", w: [["ポスト", "posuto (kotak pos)"], ["ポケット", "poketto (saku)"], ["スポーツ", "supootsu (olahraga)"]] },

            // Katakana Yoon (33)
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "キャ", r: "kya", w: [["キャンプ", "kyanpu (kemah)"], ["キャベツ", "kyabetsu (kubis)"], ["キャリア", "kyaria (karier)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "キュ", r: "kyu", w: [["キュート", "kyuuto (imut)"], ["キューブ", "kyuubu (kubus)"], ["バーベキュー", "baabekyuu (BBQ)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "キョ", r: "kyo", w: [["キョウ", "kyou (hari ini)"], ["トウキョウ", "toukyou (Tokyo)"], ["キョウト", "kyouto (Kyoto)"]] },

            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "シャ", r: "sha", w: [["シャワー", "shawaa (shower)"], ["シャツ", "shatsu (kemeja)"], ["シャンプー", "shanpuu (sampo)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "シュ", r: "shu", w: [["シューズ", "shuuzu (sepatu)"], ["シュート", "shuuto (tendangan)"], ["ティッシュ", "tisshu (tisu)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ショ", r: "sho", w: [["ショップ", "shoppu (toko)"], ["ショー", "shoo (pertunjukan)"], ["ショック", "shokku (kaget)"]] },

            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "チャ", r: "cha", w: [["チャンス", "chansu (kesempatan)"], ["チャンネル", "channeru (saluran)"], ["チャーハン", "chaahan (nasi goreng)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "チュ", r: "chu", w: [["チューリップ", "chuurippu (tulip)"], ["チューブ", "chuubu (tabung)"], ["シチュー", "shichuu (rebusan)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "チョ", r: "cho", w: [["チョコレート", "chokoreeto (cokelat)"], ["チョーク", "chooku (kapur)"], ["チョッキ", "chokki (rompi)"]] },

            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ニャ", r: "nya", w: [["ニャー", "nyaa (suara kucing)"], ["ケニヤ", "keniya (Kenya)"], ["コンニャク", "konnyaku (konyaku)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ニュ", r: "nyu", w: [["ニュース", "nyuusu (berita)"], ["メニュー", "menyuu (menu)"], ["ニューヨーク", "nyuuyooku (New York)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ニョ", r: "nyo", w: [["ニョッキ", "nyokki (gnocchi)"], ["ニョロニョロ", "nyoronyoro (meliuk)"], ["ニョ", "bunyi nyo"]] },

            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ヒャ", r: "hya", w: [["ヒャク", "hyaku (seratus)"], ["ヒャッカテン", "hyakkaten (toserba)"], ["ヒャ", "bunyi hya"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ヒュ", r: "hyu", w: [["ヒューマン", "hyuuman (manusia)"], ["ヒューズ", "hyuuzu (sekring)"], ["ヒュッテ", "hyutte (pondok gunung)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ヒョ", r: "hyo", w: [["ヒョウ", "hyou (macan tutul)"], ["ヒョウカ", "hyouka (penilaian)"], ["ヒョ", "bunyi hyo"]] },

            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ミャ", r: "mya", w: [["ミャンマー", "myanmaa (Myanmar)"], ["ミャク", "myaku (nadi)"], ["ミャ", "bunyi mya"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ミュ", r: "myu", w: [["ミュージック", "myuujikku (musik)"], ["ミュージアム", "myuujiamu (museum)"], ["ミュート", "myuuto (bisu)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ミョ", r: "myo", w: [["ミョウジ", "myouji (marga)"], ["キミョウ", "kimyou (aneh)"], ["ミョ", "bunyi myo"]] },

            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "リャ", r: "rya", w: [["リャクゴ", "ryakugo (singkatan)"], ["リャク", "ryaku (ringkas)"], ["リャ", "bunyi rya"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "リュ", r: "ryu", w: [["リュック", "ryukku (ransel)"], ["リュウ", "ryuu (naga)"], ["スクリュー", "sukuryuu (baling-baling)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "リョ", r: "ryo", w: [["リョコウ", "ryokou (wisata)"], ["リョウリ", "ryouri (masakan)"], ["リョカン", "ryokan (penginapan)"]] },

            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ギャ", r: "gya", w: [["ギャラリー", "gyararii (galeri)"], ["ギャング", "gyangu (geng)"], ["ギャグ", "gyagu (lelucon)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ギュ", r: "gyu", w: [["フィギュア", "figyua (figur)"], ["ギュウニク", "gyuuniku (daging sapi)"], ["ギュ", "bunyi gyu"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ギョ", r: "gyo", w: [["ギョウザ", "gyoza (pangsit)"], ["キンギョ", "kingyo (ikan mas)"], ["ニンギョウ", "ningyou (boneka)"]] },

            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ジャ", r: "ja", w: [["ジャケット", "jaketto (jaket)"], ["ジャム", "jamu (selai)"], ["ジャズ", "jazu (jaz)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ジュ", r: "ju", w: [["ジュース", "juusu (jus)"], ["ジュニア", "junia (junior)"], ["スケジュール", "sukejuuru (jadwal)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ジョ", r: "jo", w: [["ジョギング", "jogingu (joging)"], ["ジョーク", "jooku (candaan)"], ["ジョン", "jon (John)"]] },

            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ビャ", r: "bya", w: [["サンビャク", "sanbyaku (300)"], ["ビャクヤ", "byakuya (malam terang)"], ["ビャ", "bunyi bya"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ビュ", r: "byu", w: [["インタビュー", "intabyuu (wawancara)"], ["ビュー", "byuu (pemandangan)"], ["デビュー", "debyuu (debut)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ビョ", r: "byo", w: [["ビョウイン", "byouin (rumah sakit)"], ["ビョウキ", "byouki (sakit)"], ["ビョ", "bunyi byo"]] },

            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ピャ", r: "pya", w: [["ロッピャク", "roppyaku (600)"], ["ハッピャク", "happyaku (800)"], ["ピャ", "bunyi pya"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ピュ", r: "pyu", w: [["ピューマ", "pyuuma (puma)"], ["ピュア", "pyua (murni)"], ["コンピュータ", "konpyuuta (komputer)"]] },
            { type: "katakana", tag: "Katakana • Yoon", isYoon: true, k: "ピョ", r: "pyo", w: [["ハッピョウ", "happyou (presentasi)"], ["ピョンピョン", "pyonpyon (lompat)"], ["ピョ", "bunyi pyo"]] }
        ];
