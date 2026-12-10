# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dokter umum di puskesmas dan klinik yang menemui ibu hamil saat pemeriksaan antenatal dan menjadi pintu pertama rujukan. Situasinya dua: belajar mandiri dari modul, dan memakai checklist atau skor risiko di samping pasien, sering lewat ponsel.

Pengguna sekunder: dokter jaga IGD yang menerima ibu hamil atau nifas dengan sesak, nyeri dada, atau berdebar, serta bidan dan tenaga kesehatan lain yang perlu tahu kapan harus waspada.

Bukan sasaran: mahasiswa kedokteran dan PPDS. Kedalaman materi tidak diarahkan ke mereka.

## Product Purpose

MatSkrin adalah web app pendamping buku ajar *Penyakit Jantung pada Kehamilan*. Tujuannya membantu tenaga kesehatan layanan primer mengenali tanda yang bukan sekadar perubahan fisiologis kehamilan, menangani awal, dan merujuk tepat waktu (Kenali, Tangani, Rujuk).

Berhasil berarti dokter umum bisa memutuskan "rujuk atau tidak, ke mana, seberapa cepat" dengan yakin, dan ibu hamil dengan penyakit jantung terdeteksi sebelum dekompensasi.

## Positioning

Materi berbahasa Indonesia yang disusun dari buku ajar COHARD-PH (Departemen Kardiologi dan Kedokteran Vaskular, RSUP Dr. Sardjito/FK-KMK UGM), mengacu ESC 2025, dan ditulis dari sudut pandang SpJP untuk kebutuhan layanan primer Indonesia. Modul, checklist puskesmas, dan kalkulator risiko saling bertaut dalam satu tempat.

## Operating Context

- Dipakai saat kunjungan antenatal di puskesmas, saat jaga IGD, dan saat belajar mandiri.
- Banyak dibuka di ponsel; ada bilah tab bawah, ringkasan hasil yang menempel, dan ikon layar utama (manifest).
- Terkait dengan alur rujukan ke Pregnancy Heart Team dan surat rujukan yang diisi dari hasil triase.

## Capabilities and Constraints

- **Modul**: 15 bab pelajaran interaktif (MDX), mode Praktis Klinis, Intisari, kartu per subbab, kuis recall 5 soal per bab, progres belajar di localStorage, tautan otomatis Bab/Tabel/Gambar, popover sitasi dan istilah.
- **Checklist Puskesmas**: auskultasi terstruktur, EKG 7 langkah, keluhan wajar vs waspada, triase merah/kuning/hijau (adaptasi ACOG 2023 + CMQCC, dengan label sumber), kalkulator HPL/HPHT dan usia kehamilan, surat rujukan.
- **Skor Risiko**: mWHO 2.0 (ESC 2025) dan CARPREG II. ZAHARA tidak dipakai. NT-proBNP tanpa titik potong.
- Situs statis (Vite + React + TypeScript, HashRouter) di GitHub Pages; tanpa backend, tanpa akun.
- Alat bantu edukasi, tidak menggantikan penilaian klinis; peringatan ini harus tetap tampil.
- _Belum diputuskan: apakah app harus tetap berjalan saat sinyal lemah atau offline._

### Terminologi baku

- "bising", bukan murmur; bising fisiologis = "bising sistolik ejeksi fungsional (*flow murmur*)".
- "pemeriksaan antenatal", bukan ANC. SpOG/SpJP ditulis lengkap.
- Istilah asing dicetak miring. Judul memakai sentence case.
- Sitasi in-text cukup angka [1]; daftar pustaka gaya Vancouver lengkap.

## Brand Commitments

- Nama: **MatSkrin** (header "**Mat**Skrin"), logo hati + ♀ (`src/components/Logo.tsx`, `public/favicon.svg`, `scripts/app-icon.svg`).
- Logo COHARD-PH ditampilkan sebagai identitas institusi. Berkas logonya belum ada di repo dan harus disediakan Faiz; jangan dibuat ulang. Logo RSUP Dr. Sardjito dan UGM tidak dipakai.
- Pemegang hak cipta ditulis "COHARD-PH, Departemen Kardiologi dan Kedokteran Vaskular, RSUP Dr. Sardjito/FK-KMK UGM", bukan nama pribadi. Kode MIT, konten CC BY-NC-SA 4.0.
- Tidak mengklaim "disusun oleh spesialis".
- Suara: bahasa Indonesia formal, langsung, tidak terdengar seperti tulisan AI (hindari ";" berlebih dan pola "X adalah Y... namun Y bukan Z").

## Evidence on Hand

- Naskah 15 bab dan daftar pustakanya: `src/content/pelajaran/`.
- Gambar: `public/figures/` (diagram tim, Wikimedia berlisensi CC, gambar artikel terbuka dengan atribusi). Gambar EMCrit tidak boleh dipasang tanpa izin; gambar EKG buatan AI tidak dipakai.
- Sumber checklist: slide Bintang K. Prabowo (Nov 2026).
- Tidak ada testimoni, data penggunaan, atau dukungan resmi institusi lain. Jangan dibuat-buat.

## Product Principles

1. Keselamatan pasien di atas kelengkapan. Setiap keluaran klinis harus jelas sumbernya dan batasnya.
2. Layanan primer dulu. Kedalaman disesuaikan dengan dokter umum, bukan subspesialis.
3. Bisa dipakai di samping pasien: cepat dipindai, satu tangan, di ponsel.
4. Satu jalur dari belajar ke tindakan: modul, checklist, dan skor risiko saling merujuk.
5. Setia pada naskah buku ajar dan ESC 2025; web boleh meringkas, tidak boleh mengubah makna.

## Accessibility & Inclusion

WCAG 2.1 AA (audit axe 0 pelanggaran, lihat `docs/audit-aksesibilitas.md`). Mode gelap, `prefers-reduced-motion` dihormati, tombol 40 px di ponsel, reflow 320 px. Belum diuji dengan pembaca layar sungguhan.
