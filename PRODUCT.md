# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Orang Indonesia yang bersiap mengikuti program kerja/magang Jepang (Tokutei Ginou) dan perlu belajar bahasa Jepang untuk ujian JFT-Basic. Mereka belajar sendiri lewat HP, sering sambil bekerja, dan butuh materi ringkas, berbahasa Indonesia, serta bisa dipakai berulang tanpa biaya. Pemilik situs sekaligus admin yang memakai panel edit untuk merawat konten.

## Product Purpose

Situs belajar bahasa Jepang gratis yang menyatukan latihan kana, hafalan kosakata bergambar, pembacaan otomatis, kuis, dan catatan materi JFT-Basic dalam satu tempat, lengkap dengan halaman siap cetak. Sukses berarti calon pekerja bisa belajar dan menghafal mandiri sampai siap ujian, tanpa membeli buku atau aplikasi berbayar.

## Positioning

Hafalan kana, kosakata bergambar, dan suara (pembaca Jepang) berada dalam satu tempat yang gratis dan berbahasa Indonesia. Panel admin memungkinkan teks, gambar, dan gaya elemen diubah tanpa menyentuh kode, sehingga materi bisa mengikuti kebutuhan ujian.

## Operating Context

Dipakai di browser HP dan desktop dari tautan publik. Latihan memakai mode kartu, mode kuis acak, pengecekan suara, dan halaman cetak A4. Sebagian konten mengikuti materi Minna no Nihongo dan Tekisuto (Bab 1–25) serta istilah pertanian Tokutei Ginou. Situs dihosting tanpa biaya dan disunting lewat panel admin berbasis login Google.

## Capabilities and Constraints

- Situs statis (HTML/CSS/JS) di GitHub Pages, dengan Cloudflare Worker untuk API dan penyimpanan D1.
- Edit konten live lewat panel admin; hanya email admin yang boleh menyimpan.
- Login Google untuk menyimpan progres belajar.
- Suara Jepang memakai Web Speech API bawaan browser (TTS), bukan berkas audio.
- Halaman responsif untuk HP; halaman cetak A4 (portrait/lanskap) untuk kana dan kata kerja.
- Konten dan penjelasan berbahasa Indonesia; istilah Jepang ditulis apa adanya.
- Batasan biaya: harus tetap berjalan di hosting gratis, tanpa langganan.

## Brand Commitments

Nama situs dan istilah yang sudah dipakai pengguna (JFT Basic, hafalan kana, kotoba, tekisuto) dipertahankan. Logo/ikon memakai huruf kana sebagai penanda.

## Evidence on Hand

- Live: https://jpl1.my.id/ , https://jpl1.aridlwan1.workers.dev/ , https://ar0xw.github.io/jpl1/
- Konten/data: `data/vocab.js` (452 kosakata), `data/nav-menu.js`, `data/live-edit.js`, `data/nihongo-auth.js`
- Halaman latihan: `kana.html`, `flashcard.html`, `hafalan-4-lembar.html`, `kosakata.html`, `tekisuto.html`, `roadmap.html`, `progress.html`
- Halaman cetak: `print-kana.html`, `print-kana-landscape.html`, `print-kata-kerja.html`, `cetak-tekisuto.html`
- Reader buku: `buku/` (25 bab), catatan `catatan-bab-2.html`

## Product Principles

- Gratis dan ringan: semua fitur harus bisa jalan tanpa biaya hosting atau langganan.
- Satu tempat: kana, kosakata, suara, kuis, dan catatan saling terhubung, tidak tersebar.
- Untuk HP lebih dulu: tata letak rapat, tombol besar, jelas dibaca sambil belajar mandiri.
- Admin mandiri: pemilik bisa memperbarui teks dan gambar sendiri tanpa kode.
- Fokus ujian: materi mengarah ke kebutuhan JFT-Basic dan dunia kerja Tokutei Ginou.

## Accessibility & Inclusion

Belum ada standar aksesibilitas resmi yang ditetapkan. Pengguna utama membaca di layar HP; teks Jepang dan Indonesia perlu tetap jelas terbaca di layar kecil.
