# MatSkrin

Web app pendamping buku ajar *Penyakit Jantung pada Kehamilan*: modul pengetahuan per bab dan kalkulator penilaian risiko (mWHO, CARPREG II, ZAHARA).

## Menjalankan

```bash
npm install
npm run dev     # server pengembangan
npm test        # uji logika skor risiko
npm run build   # hasil statis di dist/
```

## Menambah atau mengubah materi

Setiap bab adalah satu pelajaran interaktif (MDX) di `src/content/pelajaran/NN-slug.mdx`, berisi `meta` (nomor, judul, ringkasan), `pustaka` (daftar pustaka Vancouver), dan kartu `<LessonCard>` per subbab. Sitasi cukup ditulis `[1]`, `[1,2]`, atau `[1–3]`.

Bab baru dari naskah dapat dikonversi dari Markdown (format `docs/contoh-format-bab.md`) dengan:

```bash
python3 scripts/md2mdx.py src/content/pelajaran path/ke/NN-slug.md
```

Komponen yang tersedia dan aturan isinya dijelaskan di `docs/pelajaran-interaktif.md`.

## Skor risiko

Kriteria ada di `src/data/risk.ts`, logika di `src/lib/risk.ts`. Kriteria belum diverifikasi terhadap pedoman ESC 2025; app menampilkan peringatan sampai verifikasi selesai.

## Deploy

Push ke `main` akan membangun dan menerbitkan ke GitHub Pages lewat `.github/workflows/deploy.yml` (aktifkan Settings → Pages → Source: GitHub Actions).

Alat bantu edukasi; tidak menggantikan penilaian klinis.

## Skill desain untuk Claude Code

`.claude/settings.json` mendaftarkan tiga plugin desain frontend. Claude Code menawarkan pemasangannya saat folder ini dibuka dan dipercaya (atau jalankan `/plugin` lalu pasang dari daftar).

| Plugin | Sumber | Lisensi | Contoh perintah |
|---|---|---|---|
| Impeccable | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | `/impeccable critique halaman checklist` |
| Emil Kowalski skills | [emilkowalski/skills](https://github.com/emilkowalski/skills) | MIT | `/emil:review-animations` |
| unslop (Damir Sokolovsky) | [heydamir/unslop](https://github.com/heydamir/unslop) | CC BY 4.0 | `/unslop halaman beranda` |

Plugin tidak disalin ke repo ini; Claude Code mengunduhnya langsung dari sumbernya.

## Lisensi

Hak cipta © 2026 COHARD-PH, Departemen Kardiologi dan Kedokteran Vaskular, RSUP Dr. Sardjito/FK-KMK UGM.

- **Kode sumber**: MIT, lihat [`LICENSE`](LICENSE).
- **Konten edukasi** (teks modul, checklist, data skor, gambar buatan tim): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.id), lihat [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md).
- **Materi pihak ketiga** (gambar Wikimedia, gambar artikel terbitan terbuka, adaptasi tabel/gambar pedoman ESC) tetap mengikuti lisensi pemiliknya.

