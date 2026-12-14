# Belajar JFT Basic

Situs latihan bahasa Jepang gratis untuk calon pekerja Jepang (Tokutei Ginou) yang bersiap mengikuti ujian JFT-Basic. Berisi kana, kosakata bergambar, latihan suara, lembar cetak, dan catatan materi — semuanya berbahasa Indonesia.

## Alamat

- Produksi: https://jpl1.my.id
- Mirror Cloudflare: https://jpl1.aridlwan1.workers.dev
- Mirror GitHub Pages: https://ar0xw.github.io/jpl1

## Teknologi

- HTML, CSS, dan JavaScript statis (tanpa build step).
- Tailwind CSS dimuat dari CDN di halaman-halaman aplikasi.
- Cloudflare Worker + D1 untuk API, penyimpanan progres, dan edit konten.
- Login Google untuk menyimpan progres dan membuka panel edit admin.
- Suara Jepang memakai Web Speech API bawaan browser (tanpa berkas audio).

## Struktur

```
.
├── index.html                  Beranda (landing)
├── admin.html                  Panel admin: daftar halaman + pratinjau desktop/mobile
├── admin-site.html             Panel situs: tema CSS, section, JS kustom, pengguna
├── kana.html                   Flashcard kana + kuis suara
├── flashcard.html              Pusat flashcard
├── flashcard-deck.html         Kartu kata kerja / benda / sifat
├── kosakata.html               452 kosakata bergambar
├── mengenal-kana.html          Tabel hiragana & katakana + tips
├── roadmap.html                Timeline belajar 9 hari
├── progress.html               Progres belajar (login Google)
├── hafalan-4-lembar.html       Lembar hafalan baca berulang
├── tekisuto.html               Daftar kata Tekisuto (878)
├── modul.html                  Pengalih ke buku/ (reader 25 bab)
├── buku/                       Reader Tekisuto Bab 1–25
├── catatan-bab-2.html          Pembahasan Bab 2 (Kore/Kono)
├── catatan-bab-4.html          Catatan Bab 4
├── canva.html                  Studio prompt ilustrasi kosakata
├── tulis.html                  Lembar kerja menulis kana
├── about.html, contact.html    Halaman informasi
├── auth-bridge.html            Jembatan login Google (domain non-terdaftar)
├── print-*.html                Halaman siap cetak A4
├── cetak-tekisuto.html         Cetak daftar kata Tekisuto
├── data/                       Skrip bersama (menu, tema, auth, edit konten, aset situs)
├── taste/                      Sistem desain halaman beranda (tema home)
├── assets/                     Gambar kosakata
├── worker.js, schema.sql       Cloudflare Worker + skema D1
├── wrangler.json               Konfigurasi Worker
└── _headers, _redirects        Header dan redirect (Cloudflare Pages/Workers)
```

## Menjalankan lokal

Situs statis, cukup jalankan server HTTP sederhana dari folder akar:

```bash
python3 -m http.server 8899
# buka http://localhost:8899
```

Perintah `/api/*` akan memakai Worker produksi saat dijalankan dari localhost. Untuk mengembangkan Worker:

```bash
npx wrangler dev
```

## Deploy

- `main` di GitHub dipakai oleh GitHub Pages dan Cloudflare Worker.
- Setiap perubahan di folder ini di-commit dan di-push otomatis oleh layanan autosync (sekitar 20–40 detik). Log di `~/.local/state/jpl1-autosync.log`.
- Worker di-deploy otomatis setelah push.

## Panel edit konten

- Hanya email admin (`ADMIN_EMAILS` di `wrangler.json`) yang bisa menyimpan.
- Masuk lewat menu → **Profil** (halaman progress) dengan Google.
- Panel admin ada di `admin.html`: daftar semua halaman di kiri, pratinjau halaman di kanan, tombol Desktop/Mobile, serta Edit, Simpan, dan Batal.
- `admin-site.html` mengelola aset situs: token desain + CSS global, section tambahan per halaman (preset, duplikat, urutkan), JS kustom per halaman/global, dan daftar pengguna/admin.
- Aset situs disimpan di D1 (`page=site-assets`) dan diterapkan oleh `data/site-runtime.js` yang dimuat di setiap halaman.
- **Peringatan:** JS kustom berjalan di browser semua pengunjung. Lindungi akun admin; siapa pun yang punya akses admin bisa menjalankan kode di situs.
- Mode edit hanya lewat `admin.html` (tombol **Edit** di panel admin). Halaman publik tidak menampilkan tombol Edit konten.
- Shift/Ctrl+klik memilih beberapa elemen; tombol panah menggeser 1px (Shift = 10px), ✥ menggeser bebas, dan 8 handle resize (atas, bawah, kiri, kanan, sudut) mengubah ukuran seperti Canva. Panel gaya punya lebar, tinggi, padding, radius, opasitas, serta garis (tombol “Tanpa garis”). Semua tersimpan ke D1.
- Override disimpan per halaman dan langsung diterapkan ke semua pengunjung.
- Teks menu navigasi disimpan terpisah di halaman `site-nav`.

## Tema

- Beranda memakai tema di `taste/`: latar putih, aksen mint, font Geist + Noto Sans JP, kartu flat.
- Halaman lain memakai `data/washi-theme.css` dengan token warna dan font yang sama, supaya seluruh situs seragam.
- Mode gelap lama dimatikan agar sesuai dengan beranda.

## Catatan

- Progres belajar tersimpan di browser; login Google menyinkronkannya ke akun.
- Batasan: tetap berjalan di hosting gratis, tanpa langganan dan tanpa berkas audio.

- Navigasi utama saat ini hanya **Home** dan **Timeline**. Halaman lain tetap ada di repo tetapi tidak ditampilkan sampai diminta.
- **Hafalan 4 lembar** dan **Kotoba Bab 1–4** dipertahankan sebagai materi yang sedang dipakai.

## Pemeriksaan keamanan otomatis

- **GitHub Actions** (`.github/workflows/security.yml`) menjalankan:
  - `gitleaks` untuk memindai commit dan secret yang bocor.
  - `.github/scripts/repo-safety.sh` untuk memastikan tidak ada `.env`, kunci privat, file kredensial, atau folder tooling lokal yang ikut ter-commit.
- **CodeQL** (`.github/workflows/codeql.yml`) memindai JavaScript setiap push/PR dan mingguan.
- **Dependabot** memantau versi GitHub Actions.
- **Pre-commit lokal** sudah aktif (`core.hooksPath = .githooks`). Setiap commit menjalankan pemeriksaan yang sama.
- Jalankan manual: `bash .github/scripts/repo-safety.sh`. Untuk pemindaian lebih dalam, pasang `gitleaks` lalu jalankan `gitleaks detect --config .gitleaks.toml --redact`.
- Di GitHub: aktifkan **Secret scanning** + **Push protection** dan **2FA** pada akun pemilik repo.

## Lisensi

Materi teks dan ilustrasi milik pemilik situs. Komponen pihak ketiga memakai lisensinya masing-masing.


