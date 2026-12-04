# Kisi-Kisi Bahasa Inggris Kelas 6B

Aplikasi belajar satu halaman untuk SDIT ASY SYAFI'I, Jl. Masiala. Semester Ganjil, Tahun Pelajaran 2026/2027. React, Vite, CSS biasa, dan Phosphor Icons duotone.

## Menjalankan

Gunakan Node.js 20.19+ pada jalur 20 LTS, atau Node.js 22.12+.

```sh
npm install
npm run dev
```

Buka alamat yang ditampilkan di terminal. Untuk build produksi:

```sh
npm run build
npm run preview
```

Folder `dist/` hasil build dapat diunggah ke hosting statis (juga tersedia dalam arsip unduhan proyek). Gunakan server HTTP; jangan membuka `index.html` melalui `file://`. Tidak ada backend, akun, atau layanan analitik. Font Baloo 2 dan Nunito Sans disertakan secara lokal melalui Fontsource. Internet dibutuhkan saat instalasi dependensi, tetapi tidak untuk memuat font setelah build disajikan.

Alternatif instalasi terkunci: `pnpm install --frozen-lockfile`, lalu `pnpm dev`.

## Mengedit konten

- `src/data/kisiKisi.js`: sembilan kode dan teks TP, pengelompokan materi, keterampilan, dan kata kunci fokus belajar. Kata kunci diambil secara literal dari TP.
- `src/data/pembahasan.js`: pembahasan pendamping setiap TP, kosakata, contoh, terjemahan, rangkuman, dan referensi.
- `src/components/LessonDiscussion.jsx`: penyajian pembahasan.
- `src/App.jsx`: identitas sekolah, ustadzah, kelas 6B, dan pengesahan.
- `src/styles.css`: palet, claymorphism, responsivitas, animasi, dan cetak A4.
- `public/assets/logo-sekolah.png`: logo asli yang diekstrak dari DOCX, tanpa digambar ulang.

Sembilan teks TP disalin langsung dari dokumen asli dan diverifikasi identik. Kelas menggunakan **6B**, mengoreksi identitas kelas yang salah pada prompt. Jangan mengganti teks TP tanpa persetujuan guru.

## Interaksi

Tandai TP yang sudah dipelajari; progres disimpan di browser perangkat yang sama. Reset memerlukan konfirmasi. Jika penyimpanan diblokir, progres masih bekerja selama sesi terbuka dengan pemberitahuan yang jelas. Pilihan tema tersimpan jika browser mengizinkan; saat belum ada pilihan, tema mengikuti sistem.

Filter materi dan keterampilan dapat digabungkan dengan pencarian kode/kata dalam teks TP. Panel fokus dan panel “Pembahasan materi” dapat dibuka secara terpisah pada setiap kartu. Pembahasan tidak otomatis menandai TP sebagai selesai. Tampilan tabel berubah menjadi daftar pada ponsel. Klik kode dalam peta keterampilan untuk menghapus filter dan melompat ke TP terkait, disertai pemindahan fokus keyboard. Cetak selalu memuat sembilan TP lengkap, terlepas dari filter atau progres.

## Pengujian

```sh
npx playwright install chromium
npm test
```

Konfigurasi akan menjalankan server Vite secara otomatis. Untuk memakai Chrome yang sudah terpasang, set variabel `CHROME_PATH` ke lokasi executable Chrome. Lihat `QA.md` untuk hasil verifikasi dan batas pengujian. `tests/visual-review.mjs` dapat dijalankan saat server aktif untuk mengambil tangkapan layar, PDF cetak, dan memeriksa pasangan kontras token.

## Pemeriksaan di ponsel fisik

`npm run dev` sudah memakai host `0.0.0.0`. Hubungkan komputer dan ponsel pada jaringan yang sama, lalu buka alamat jaringan Vite. Periksa Safari iOS/Chrome Android dengan keyboard terbuka, orientasi landscape, area notch, scroll, dan respons sentuhan. Emulasi belum membuktikan perilaku perangkat fisik.

Logo sumber hanya 71 × 72 piksel. Logo ditampilkan kecil dan tidak diperbesar melebihi sumber; untuk hasil retina diperlukan logo resolusi lebih tinggi dari sekolah.

## Pembahasan pendamping

Pembahasan ditambahkan atas permintaan pengguna sebagai materi belajar pendamping. Sembilan TP asli tidak diubah. Contoh dan cerita adalah model pembelajaran, bukan soal sumatif atau kunci jawaban. Pembahasan tersedia dalam tampilan kartu; cetak tetap berupa kisi-kisi singkat sembilan TP.

Informasi gizi sederhana merujuk [NHS Vitamin A](https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-A/) dan [NHS pola makan seimbang](https://www.nhs.uk/Live-well/eat-well/how-to-eat-a-balanced-diet/eating-a-balanced-diet/). Contoh langkah mencuci tangan merujuk [CDC About Handwashing](https://www.cdc.gov/clean-hands/about/). Tautan referensi juga tersedia pada pembahasan terkait.
