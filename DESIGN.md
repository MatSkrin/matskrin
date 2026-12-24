---
name: MatSkrin
description: Modul belajar, checklist puskesmas, dan skor risiko penyakit jantung pada kehamilan.
colors:
  paper: "#f6f8fb"
  surface: "#ffffff"
  ink: "#141a24"
  muted: "#5c6573"
  line: "#e1e6ee"
  cohard-blue: "#0f4392"
  cohard-blue-soft: "#e8eef8"
  on-blue: "#ffffff"
  brand-red: "#ff4949"
  clinical-green: "#276b4d"
  clinical-green-soft: "#eef5f1"
  caution-ink: "#7a5300"
  caution-soft: "#fff5e0"
  triage-red: "#c0392b"
  triage-red-soft: "#fdecea"
  triage-yellow: "#845400"
  triage-yellow-soft: "#fff4d6"
  triage-green: "#276b4d"
  triage-green-soft: "#e7f4ec"
  paper-dark: "#0f141d"
  surface-dark: "#171d28"
  ink-dark: "#e9edf4"
  muted-dark: "#9aa3b2"
  line-dark: "#2b3445"
  cohard-blue-dark: "#7ea6ec"
  cohard-blue-soft-dark: "#1b2a45"
  on-blue-dark: "#0b1220"
  brand-red-dark: "#ff6b6b"
typography:
  display:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.4rem, 6vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.7rem, 4vw, 2.4rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
    lineHeight: 1.4
  result-number:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "2.4rem"
    fontWeight: 600
    lineHeight: 1.1
    fontFeature: "tnum"
  mono:
    fontFamily: "Geist Mono Variable, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.9em"
    fontWeight: 400
rounded:
  tight: "6px"
  control: "8px"
  tile: "10px"
  card: "12px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.cohard-blue}"
    textColor: "{colors.on-blue}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  nav-link-active:
    backgroundColor: "{colors.cohard-blue-soft}"
    textColor: "{colors.cohard-blue}"
    rounded: "{rounded.control}"
    padding: "6px 10px"
  chip-class:
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  poin-klinis:
    backgroundColor: "{colors.clinical-green-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "4px 20px"
  warning:
    backgroundColor: "{colors.caution-soft}"
    textColor: "{colors.caution-ink}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
  fab:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "48px"
---

# Design System: MatSkrin

## Overview

**Creative North Star: "Buku Saku Klinik"**

MatSkrin terasa seperti buku saku yang rapi di saku jas dokter: kertas putih kebiruan, tinta gelap, dan biru COHARD-PH untuk menandai yang penting. Warna mengikuti logo COHARD-PH: biru tua sebagai aksen antarmuka, merah hanya di hati logo. Halaman modul mengutamakan bacaan yang tenang, sedangkan checklist dan skor risiko mengutamakan pindai cepat di samping pasien. Kedua sisi memakai bahan yang sama sehingga perpindahan dari belajar ke tindakan tidak terasa berganti aplikasi.

Warna dipakai untuk makna, bukan hiasan. Biru menandai aksi dan posisi, hijau klinis menandai Poin Klinis dan hasil aman, kuning dan merah menandai tingkat bahaya (triase, kelas mWHO tinggi, jawaban kuis salah). Bayangan nyaris tidak ada; batas tipis (1px garis abu kebiruan) yang memisahkan bidang.

**Key Characteristics:**
- Kertas putih kebiruan (#f6f8fb) dengan kartu putih berbatas tipis, tanpa bayangan.
- Satu aksen biru COHARD-PH; warna lain punya peran klinis yang tetap.
- Geist untuk semua teks, angka hasil memakai angka tabular.
- Mode gelap setara, bukan sekadar dibalik: setiap token punya pasangan gelap.
- Ramah ponsel: bilah tab bawah, bilah triase dan ringkasan hasil yang menempel.

## Colors

Palet netral sejuk dengan satu aksen biru dari logo COHARD-PH dan tiga warna bahaya yang dikunci maknanya.

### Primary
- **Biru COHARD-PH** (#0f4392; gelap #7ea6ec): tautan, tombol utama, menu aktif, nomor bab, angka hasil skor. Latar lembutnya **Biru Muda** (#e8eef8; gelap #1b2a45) untuk menu aktif, kepala tabel, dan baris rentang yang terpilih.
- **Merah Logo** (#ff4949; gelap #ff6b6b): hanya untuk hati di logo MatSkrin dan ikon app. Bukan warna antarmuka.

### Secondary
- **Hijau Klinis** (#276b4d; gelap #5fbf92): garis dan judul kotak Poin Klinis, tombol sukses, kelas mWHO I–II. Latar **Hijau Pucat** (#eef5f1; gelap #1b2b24).

### Tertiary
- **Triase dan bahaya**: merah (#c0392b / #fdecea), kuning (#845400 / #fff4d6), hijau (#276b4d / #e7f4ec), dengan pasangan gelap masing-masing. Untuk bilah dan pil triase checklist, tag kelas mWHO III–IV (merah), dan jawaban kuis yang salah (merah).
- **Peringatan** (#7a5300 di #fff5e0): kotak `.warn`, misalnya catatan "alat bantu edukasi".

### Neutral
- **Kertas** (#f6f8fb; gelap #0f141d): latar halaman.
- **Permukaan** (#ffffff; gelap #171d28): kartu, fieldset, panel hasil, topbar.
- **Tinta** (#141a24; gelap #e9edf4): teks utama.
- **Tinta Redup** (#5c6573; gelap #9aa3b2): ringkasan, keterangan, label.
- **Garis** (#e1e6ee; gelap #2b3445): semua batas 1px.

### Logo institusi
- Berkas asli `public/brand/logo-cohard-ph.svg` (biru #0F4392, merah #FF4949). Aksen biru antarmuka sama dengan biru logo.

**The One Blue Rule.** Biru COHARD-PH adalah satu-satunya aksen antarmuka. Kalau sesuatu butuh perhatian tapi bukan aksi atau posisi, pakai tebal atau ukuran, bukan warna baru.

**The Danger Lock Rule.** Merah, kuning, dan hijau triase tidak dipakai untuk dekorasi atau kategori lain. Pembaca harus bisa menganggap warna itu selalu berarti tingkat bahaya. Merah logo tidak pernah dipakai di luar logo.

## Typography

**Font:** Geist Variable (sans) untuk semua teks, Geist Mono Variable untuk kode; keduanya di-host sendiri lewat `@fontsource-variable`. Karakternya netral dan teknis, cocok untuk istilah medis dan angka.

### Hierarchy
- **Display** (600, clamp 2.4–3.4rem, line-height 1.25, tracking −0.01em): judul beranda saja.
- **Headline** (600, clamp 1.7–2.4rem): judul halaman dan bab (h1).
- **Title** (600, 1.25rem): judul kartu; judul bab di daftar 1.1rem.
- **Body** (400, 1rem, line-height 1.6, lebar baca maks 760px): isi modul.
- **Small** (0.85–0.95rem): ringkasan, tabel, keterangan gambar, pustaka.
- **Label** (600, 0.75–0.8rem): nomor bab, nomor bagian, label hasil. Sentence case, tidak huruf kapital semua.
- **Result Number** (600, 2.4rem, angka tabular, warna biru): skor CARPREG II dan angka hasil.

**The Sentence Case Rule.** Judul dan label memakai sentence case. Huruf kapital semua hanya untuk singkatan.

**The 600 Ceiling Rule.** Bobot huruf paling tebal 600. Hierarki dibangun dari ukuran dan warna, bukan bobot 700–800.

## Layout

Kontainer `.wrap` maks 1040px dengan padding samping 16px. Bacaan bab dibatasi 760px; bilah triase 820px. Kalkulator memakai dua kolom (isi + panel hasil 320px menempel di `top: 80px`) dan menjadi satu kolom di ≤800px. Grid kartu `repeat(auto-fit, minmax(260px, 1fr))` dengan jarak 16px.

Titik henti: 960px (sidebar kartu bab disembunyikan, diganti tombol melayang Daftar Isi), 800px (kalkulator satu kolom), 640px (bilah tab bawah 60px + safe area, topbar 52px, tombol 40px), 480/400px (penyesuaian kecil triase). Ritme jarak 4/8/16/24/48px.

## Elevation & Depth

Datar dengan pelapisan nada: kertas, lalu permukaan putih berbatas garis. Bayangan hanya untuk elemen yang benar-benar melayang di atas isi.

**Shadow Vocabulary**
- Melayang ringan (`0 4px 14px rgba(0,0,0,0.08–0.1)`): tombol langkah checklist dan pemilih di ponsel.
- Popover (`0 10px 28px rgba(0,0,0,0.15)` sampai `0 14px 36px rgb(0 0 0 / 0.18)`): daftar isi ponsel, popover sitasi dan istilah, panel kartu melayang.
- Bilah triase menempel (`0 -8px 0 0 var(--bg), 0 0 0 1px var(--bg), 0 8px 24px rgb(0 0 0 / 0.12)`): menutup isi yang lewat di bawahnya.

**The Flat Card Rule.** Kartu tidak pernah diberi bayangan. Interaksi ditunjukkan dengan garis berubah biru dan naik 2px saat disorot.

## Shapes

Sudut membulat lembut dan konsisten: 12px untuk kartu, fieldset, gambar, panel hasil; 10px untuk ubin ikon dan bilah triase (14px saat menempel); 8px untuk tombol, menu, dan peringatan; 6px untuk tombol kecil; pil 999px untuk tag kelas, tombol melayang, dan tombol "Buka checklist". Semua batas 1px warna Garis; kotak Poin Klinis memakai garis kiri 4px hijau.

## Components

### Buttons
Tegas tapi tidak berteriak. Tinggi 40px (36px di ≥640px), sudut 8px, 600, ikon 16px.
- **Utama**: latar biru, teks `--on-accent` (putih, kontras 9,4:1; gelap #0b1220 di #7ea6ec, 7,6:1), hover opacity 90%.
- **Outline**: permukaan + garis, hover garis dan teks biru.
- **Ghost**: transparan, teks redup, hover latar biru muda.
- **Sukses**: latar hijau klinis.
- Fokus: outline 2px biru, offset 2px. Nonaktif: opacity 50%.

### Cards
Permukaan putih, garis 1px, sudut 12px, padding 24px. Hover (hanya perangkat dengan hover): garis biru, naik 2px, transisi 0.15s.

Satu kartu untuk satu pokok. Pilihan sejajar (menu beranda, acuan checklist yang berurutan) digabung dalam satu permukaan dengan garis pemisah, bukan ditumpuk sebagai kartu terpisah.

### Navigation
Topbar putih menempel, tinggi 60px (52px ponsel), logo 28px (hati merah logo, tangkai ♀ biru) + "**Mat**Skrin". Menu aktif: teks biru di latar biru muda. Di ≤640px menu pindah ke bilah tab bawah.

### Chips
Tag kelas mWHO berbentuk pil 0.78rem: I–II hijau, II–III kuning peringatan, III–IV merah (IV 600). Penanda triase di checklist berupa titik warna 8px di depan label (`.pill`), bukan pil berlatar. Bila semua temuan dalam satu daftar setingkat, penanda ditulis sekali di samping judul ("Semua kuning").

### Poin Klinis (signature)
Blockquote berlatar hijau pucat, garis kiri 4px hijau, sudut kanan 12px, judul tebal hijau. Penanda isi yang tetap tampil di mode Praktis Klinis.

### Bilah triase (signature)
Pita menempel di bawah topbar dengan latar dan garis warna triase, teks ringkas, terpotong elipsis di ponsel.

### Panel hasil skor
Kartu menempel di kanan, label kecil, angka hasil 2.4rem biru, tabel rentang dengan baris aktif biru muda, sumber 0.78rem di bawah.

### Tombol melayang
Pil 48px, permukaan + garis, di kanan bawah di atas bilah tab. Versi Daftar Isi berlatar biru.

## Do's and Don'ts

### Do:
- **Do** memakai token CSS (`var(--accent)`, `var(--line)`, dst.) atau padanan Tailwind (`bg-accent`, `border-line`), jangan hex lepas.
- **Do** memberi setiap warna baru pasangan mode gelap dan memeriksa kontras ≥4,5:1.
- **Do** memakai angka tabular untuk skor, persen, dan nilai klinis.
- **Do** menghormati `prefers-reduced-motion` untuk setiap animasi.
- **Do** menjaga tombol ≥40px di ponsel dan memeriksa tampilan di lebar 320px.
- **Do** memakai berkas logo COHARD-PH apa adanya dari `public/brand/`.
- **Do** memakai merah triase (`var(--red)`) untuk keadaan berbahaya atau salah, bukan aksen biru.

### Don't:
- **Don't** menampilkan keadaan kosong sebagai data. Bilah progres baru muncul setelah ada subbab yang selesai.
- **Don't** menampilkan informasi yang sama dua kali dalam satu layar.
- **Don't** menjelaskan antarmuka dengan kalimat (acuan: skill `stop-describing-ui`). Jangan menulis deskripsi fitur, cara memakai kontrol, cara kerja sistem, atau "belum ada…" yang sudah terlihat. Pakai kata kerja spesifik pada tombol dan ikon, bukan karakter panah. Dipertahankan: peringatan klinis, sumber, privasi data pasien, dan alasan kontrol nonaktif.
- **Don't** menambah aksen kedua atau gradasi dekoratif.
- **Don't** memakai merah, kuning, atau hijau triase di luar penanda bahaya, dan jangan memakai merah logo (#ff4949) di antarmuka.
- **Don't** memberi bayangan pada kartu.
- **Don't** menulis label dengan huruf kapital semua atau memakai bobot di atas 600.
- **Don't** menggambar ulang, memotong, atau mewarnai ulang logo COHARD-PH.
