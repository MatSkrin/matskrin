---
name: MatSkrin
description: Modul belajar, checklist puskesmas, dan skor risiko penyakit jantung pada kehamilan.
colors:
  paper: "#fbf8f6"
  surface: "#ffffff"
  ink: "#1f1a1c"
  muted: "#6b6165"
  line: "#e8e0dc"
  rose: "#b2384a"
  rose-soft: "#f7e6e8"
  on-rose: "#ffffff"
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
  paper-dark: "#171315"
  surface-dark: "#211b1e"
  ink-dark: "#f1eaec"
  muted-dark: "#a99ea2"
  line-dark: "#3a3135"
  rose-dark: "#e4707f"
  rose-soft-dark: "#3a2228"
  on-rose-dark: "#1d1014"
  cohard-navy: "#0F4392"
  cohard-red: "#FF4949"
typography:
  display:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.4rem, 6vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.7rem, 4vw, 2.4rem)"
    fontWeight: 700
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
    fontWeight: 800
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
    backgroundColor: "{colors.rose}"
    textColor: "{colors.on-rose}"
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
    backgroundColor: "{colors.rose-soft}"
    textColor: "{colors.rose}"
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

MatSkrin terasa seperti buku saku yang rapi di saku jas dokter: kertas hangat, tinta gelap, satu warna mawar untuk menandai yang penting. Halaman modul mengutamakan bacaan yang tenang, sedangkan checklist dan skor risiko mengutamakan pindai cepat di samping pasien. Kedua sisi memakai bahan yang sama sehingga perpindahan dari belajar ke tindakan tidak terasa berganti aplikasi.

Warna dipakai untuk makna, bukan hiasan. Mawar menandai aksi dan posisi, hijau klinis menandai Poin Klinis dan hasil aman, kuning dan merah hanya muncul di triase dan peringatan. Bayangan nyaris tidak ada; batas tipis (1px garis hangat) yang memisahkan bidang.

**Key Characteristics:**
- Kertas hangat (#fbf8f6) dengan kartu putih berbatas tipis, tanpa bayangan.
- Satu aksen mawar; warna lain punya peran klinis yang tetap.
- Geist untuk semua teks, angka hasil memakai angka tabular.
- Mode gelap setara, bukan sekadar dibalik: setiap token punya pasangan gelap.
- Ramah ponsel: bilah tab bawah, bilah triase dan ringkasan hasil yang menempel.

## Colors

Palet netral hangat dengan satu aksen dan tiga warna triase yang dikunci maknanya.

### Primary
- **Mawar** (#b2384a; gelap #e4707f): tautan, tombol utama, menu aktif, nomor bab, angka hasil skor. Latar lembutnya **Mawar Muda** (#f7e6e8; gelap #3a2228) untuk menu aktif, kepala tabel, dan baris rentang yang terpilih.

### Secondary
- **Hijau Klinis** (#276b4d; gelap #5fbf92): garis dan judul kotak Poin Klinis, tombol sukses, kelas mWHO I–II. Latar **Hijau Pucat** (#eef5f1; gelap #1b2b24).

### Tertiary
- **Triase**: merah (#c0392b / #fdecea), kuning (#845400 / #fff4d6), hijau (#276b4d / #e7f4ec), dengan pasangan gelap masing-masing. Hanya untuk bilah dan pil triase checklist.
- **Peringatan** (#7a5300 di #fff5e0): kotak `.warn`, misalnya catatan "alat bantu edukasi".

### Neutral
- **Kertas** (#fbf8f6; gelap #171315): latar halaman.
- **Permukaan** (#ffffff; gelap #211b1e): kartu, fieldset, panel hasil, topbar.
- **Tinta** (#1f1a1c; gelap #f1eaec): teks utama.
- **Tinta Redup** (#6b6165; gelap #a99ea2): ringkasan, keterangan, label.
- **Garis** (#e8e0dc; gelap #3a3135): semua batas 1px.

### Logo institusi
- **Biru COHARD-PH** (#0F4392) dan **Merah COHARD-PH** (#FF4949) hanya hidup di dalam berkas logo `public/brand/logo-cohard-ph.svg`. Belum dipakai sebagai warna antarmuka.

**The One Rose Rule.** Mawar adalah satu-satunya aksen antarmuka. Kalau sesuatu butuh perhatian tapi bukan aksi atau posisi, pakai tebal atau ukuran, bukan warna baru.

**The Triage Lock Rule.** Merah, kuning, dan hijau triase tidak dipakai untuk dekorasi atau kategori lain. Pembaca harus bisa menganggap warna itu selalu berarti tingkat kegawatan.

## Typography

**Font:** Geist Variable (sans) untuk semua teks, Geist Mono Variable untuk kode; keduanya di-host sendiri lewat `@fontsource-variable`. Karakternya netral dan teknis, cocok untuk istilah medis dan angka.

### Hierarchy
- **Display** (700, clamp 2.4–3.4rem, line-height 1.25, tracking −0.01em): judul beranda saja.
- **Headline** (700, clamp 1.7–2.4rem): judul halaman dan bab (h1).
- **Title** (600, 1.25rem): judul kartu; judul bab di daftar 1.1rem.
- **Body** (400, 1rem, line-height 1.6, lebar baca maks 760px): isi modul.
- **Small** (0.85–0.95rem): ringkasan, tabel, keterangan gambar, pustaka.
- **Label** (600, 0.75–0.8rem): nomor bab, nomor bagian, label hasil. Sentence case, tidak huruf kapital semua.
- **Result Number** (800, 2.4rem, angka tabular, warna mawar): skor CARPREG II dan angka hasil.

**The Sentence Case Rule.** Judul dan label memakai sentence case. Huruf kapital semua hanya untuk singkatan.

## Layout

Kontainer `.wrap` maks 1040px dengan padding samping 16px. Bacaan bab dibatasi 760px; bilah triase 820px. Kalkulator memakai dua kolom (isi + panel hasil 320px menempel di `top: 80px`) dan menjadi satu kolom di ≤800px. Grid kartu `repeat(auto-fit, minmax(260px, 1fr))` dengan jarak 16px.

Titik henti: 960px (sidebar kartu bab disembunyikan, diganti tombol melayang Daftar Isi), 800px (kalkulator satu kolom), 640px (bilah tab bawah 60px + safe area, topbar 52px, tombol 40px), 480/400px (penyesuaian kecil triase). Ritme jarak 4/8/16/24/48px.

## Elevation & Depth

Datar dengan pelapisan nada: kertas, lalu permukaan putih berbatas garis. Bayangan hanya untuk elemen yang benar-benar melayang di atas isi.

**Shadow Vocabulary**
- Melayang ringan (`0 4px 14px rgba(0,0,0,0.08–0.1)`): tombol langkah checklist dan pemilih di ponsel.
- Popover (`0 10px 28px rgba(0,0,0,0.15)` sampai `0 14px 36px rgb(0 0 0 / 0.18)`): daftar isi ponsel, popover sitasi dan istilah, panel kartu melayang.
- Bilah triase menempel (`0 -8px 0 0 var(--bg), 0 0 0 1px var(--bg), 0 8px 24px rgb(0 0 0 / 0.12)`): menutup isi yang lewat di bawahnya.

**The Flat Card Rule.** Kartu tidak pernah diberi bayangan. Interaksi ditunjukkan dengan garis berubah mawar dan naik 2px saat disorot.

## Shapes

Sudut membulat lembut dan konsisten: 12px untuk kartu, fieldset, gambar, panel hasil; 10px untuk ubin ikon dan bilah triase (14px saat menempel); 8px untuk tombol, menu, dan peringatan; 6px untuk tombol kecil; pil 999px untuk tag kelas, tombol melayang, dan tombol "Buka checklist". Semua batas 1px warna Garis; kotak Poin Klinis memakai garis kiri 4px hijau.

## Components

### Buttons
Tegas tapi tidak berteriak. Tinggi 40px (36px di ≥640px), sudut 8px, 600, ikon 16px.
- **Utama**: latar mawar, teks `--on-accent` (putih; gelap #1d1014 agar kontras 6,1:1), hover opacity 90%.
- **Outline**: permukaan + garis, hover garis dan teks mawar.
- **Ghost**: transparan, teks redup, hover latar mawar muda.
- **Sukses**: latar hijau klinis.
- Fokus: outline 2px mawar, offset 2px. Nonaktif: opacity 50%.

### Cards
Permukaan putih, garis 1px, sudut 12px, padding 24px. Hover (hanya perangkat dengan hover): garis mawar, naik 2px, transisi 0.15s.

### Navigation
Topbar putih menempel, tinggi 60px (52px ponsel), logo hati mawar 28px + "**Mat**Skrin". Menu aktif: teks mawar di latar mawar muda. Di ≤640px menu pindah ke bilah tab bawah.

### Chips
Tag kelas mWHO berbentuk pil 0.78rem: I–II hijau, II–III kuning peringatan, III–IV mawar (IV tebal 800).

### Poin Klinis (signature)
Blockquote berlatar hijau pucat, garis kiri 4px hijau, sudut kanan 12px, judul tebal hijau. Penanda isi yang tetap tampil di mode Praktis Klinis.

### Bilah triase (signature)
Pita menempel di bawah topbar dengan latar dan garis warna triase, teks ringkas, terpotong elipsis di ponsel.

### Panel hasil skor
Kartu menempel di kanan, label kecil, angka hasil 2.4rem mawar, tabel rentang dengan baris aktif mawar muda, sumber 0.78rem di bawah.

### Tombol melayang
Pil 48px, permukaan + garis, di kanan bawah di atas bilah tab. Versi Daftar Isi berlatar mawar.

## Do's and Don'ts

### Do:
- **Do** memakai token CSS (`var(--accent)`, `var(--line)`, dst.) atau padanan Tailwind (`bg-accent`, `border-line`), jangan hex lepas.
- **Do** memberi setiap warna baru pasangan mode gelap dan memeriksa kontras ≥4,5:1.
- **Do** memakai angka tabular untuk skor, persen, dan nilai klinis.
- **Do** menghormati `prefers-reduced-motion` untuk setiap animasi.
- **Do** menjaga tombol ≥40px di ponsel dan memeriksa tampilan di lebar 320px.
- **Do** memakai berkas logo COHARD-PH apa adanya dari `public/brand/`.

### Don't:
- **Don't** menambah aksen kedua atau gradasi dekoratif.
- **Don't** memakai merah, kuning, atau hijau triase di luar triase dan peringatan.
- **Don't** memberi bayangan pada kartu.
- **Don't** menulis label dengan huruf kapital semua.
- **Don't** menggambar ulang, memotong, atau mewarnai ulang logo COHARD-PH.
