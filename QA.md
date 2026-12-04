# Hasil pemeriksaan

Tanggal: 4 Desember 2026.

## Build

Build Vite produksi berhasil. Hasil berada di `dist/`. Lingkungan pengujian tidak menyediakan executable npm; build dijalankan melalui entry point Vite yang sama dengan script `npm run build`, menggunakan Node bawaan runtime. Dependensi dipasang dengan pnpm dan versi dependensi langsung dikunci dalam package.json. Perintah npm untuk pengguna tercantum di README.

## Ketepatan dokumen

- Identitas kelas 6B sesuai DOCX asli.
- Kode BING-6.1 sampai BING-6.9 dan seluruh teks TP dibandingkan secara programatis dengan isi OOXML DOCX: identik.
- Logo PNG diekstrak langsung dari `word/media/image1.png`.
- Nama sekolah, alamat, tahun pelajaran, guru, serta pengesahan sesuai sumber.
- Tidak menambahkan soal, kunci jawaban, tanggal ujian, atau bobot penilaian.
- Tidak ditemukan emoji dalam sumber proyek, konfigurasi, dan dokumentasi yang ditulis. Ikon antarmuka memakai Phosphor duotone. Dependensi pihak ketiga dan berkas biner tidak masuk pemindaian sumber.

## Desktop dan tablet

1440 × 1000, 1024 × 768 (tablet landscape sekaligus desktop 1024), serta 768 × 1024: tidak ada overflow horizontal. Kartu tiga kolom pada desktop dan dua pada tablet. Tabel serta peta keterampilan diperiksa.

## Mobile

360 × 640, 390 × 844, dan 430 × 932: tidak ada overflow horizontal, tombol minimal 44 × 44 piksel, teks utama TP 16 piksel, kartu satu kolom, tabel bertumpuk, dan chip filter memiliki area gulir sendiri. Kontrol cetak serta tema tetap berada pada header ringkas. Label tombol ikon tersedia untuk pembaca layar.

Perbaikan dan pencegahan: hover dibatasi ke pointer presisi, input 16 piksel untuk mencegah zoom otomatis iOS, umpan balik tekan langsung, `touch-action: manipulation`, safe-area padding, viewport-fit cover, tema browser tersinkron, dan teks tombol tidak terseleksi saat ditahan. Zoom pengguna tetap diizinkan. Gerak dikurangi sesuai preferensi sistem; perluasan kartu memakai perubahan transform untuk menghaluskan perpindahan layout.

Emulasi sentuhan juga memeriksa filter yang harus bergulir ke luar viewport dan tema gelap. Pemeriksaan ini belum mencakup perangkat fisik, Safari iOS, keyboard virtual, notch nyata, atau pengukuran performa 60 fps. Hal tersebut memerlukan verifikasi pada ponsel fisik.

## Interaksi dan aksesibilitas

Seluruh **12 skenario pengujian otomatis lulus**, termasuk pemeriksaan pembahasan baru (11 lulus pada rangkaian awal; satu pemeriksaan ukuran tablet lulus setelah perhitungan target sentuh menggunakan ukuran tata letak agar tidak terpengaruh pembulatan animasi). Pengujian mencakup filter gabungan, pencarian, empty state, panel fokus, navigasi dari matriks dan pemindahan fokus, progres tersimpan setelah reload, konfirmasi reset, penyimpanan diblokir, persistensi tema, reduced motion, navigasi keyboard, dan tombol cetak. Tidak ada error JavaScript pada pemeriksaan visual.

## Kontras

Lima warna teks (plum, magenta, charcoal/teks utama, teks sekunder, dan sukses) diuji terhadap lima permukaan pada kedua tema: 50 pasangan, semuanya minimal 4,5:1. Rasio terendah 4,87:1. Magenta terang digelapkan menjadi #B81556 setelah pemeriksaan menemukan pasangan awal di bawah batas AA. Pasangan plum dan permukaan dipakai juga secara terbalik untuk tombol utama; kontrasnya sama. Ini merupakan pemeriksaan kontras token, bukan audit WCAG menyeluruh.

## Cetak

Cetak Chrome A4 menghasilkan satu halaman dengan seluruh sembilan kode dan TP, logo, identitas, dan dua blok pengesahan. Filter aktif tidak membatasi isi cetak. Hasil dirender dan diperiksa secara visual. Tata letak akhir printer dapat dipengaruhi margin, skala, dan pengaturan header/footer browser; gunakan A4, skala 100%, dan nonaktifkan header/footer browser.

## Berkas pendukung

Sumber tes ada di `tests/`. Ringkasan pengukuran visual dan kontras ada di `docs/review.json`. Logo dipertahankan pada resolusi asli 71 × 72 piksel; logo retina membutuhkan sumber baru dari sekolah.

## Pembaruan pembahasan materi

Kesembilan kartu memiliki panel pembahasan terpisah dari fokus belajar. Isinya penjelasan konsep, empat kosakata beserta arti, contoh bahasa Inggris, terjemahan, dan rangkuman. Materi gizi dan mencuci tangan menyertakan tautan referensi NHS/CDC. Contoh recount diberi konteks sebagai model rekaan.

Pembahasan dapat dibuka dan ditutup, tidak mengubah progres, serta tidak mengubah sembilan teks TP asli. Pembahasan tidak masuk cetak kisi-kisi. Panel terbuka diuji pada enam ukuran layar yang sama; tidak ada overflow horizontal. Tampilan kartu pembahasan diperiksa secara visual pada 360 piksel terang, 1440 piksel terang, dan 390 piksel gelap. Build produksi berhasil.
