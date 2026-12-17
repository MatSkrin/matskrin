import {
  ArrowRight,
  ChevronRight,
  Hospital,
  MessageSquareWarning,
  Search,
  Siren,
  UsersRound,
} from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { TeksRujukan } from "@/components/belajar/Pustaka";
import { PELAJARAN } from "@/content/pelajaran";
import { DAFTAR_BAB } from "@/lib/content";
import { gabungPustaka, kunciRujukan } from "@/lib/pustakaGabungan";

const PUSTAKA = gabungPustaka(
  Object.values(PELAJARAN).map((p) => ({
    nomor: p.meta.nomor,
    pustaka: p.pustaka,
  })),
);
const SLUG = Object.fromEntries(DAFTAR_BAB.map((b) => [b.nomor, b.slug]));
const PER_KUNCI = new Map(PUSTAKA.map((r) => [kunciRujukan(r.teks), r]));

/** Pedoman klinis, pernyataan ilmiah, dan konsensus: ditampilkan di depan daftar pustaka. */
const POLA_PEDOMAN =
  /\bguidelines? (for|on)\b|\bguideline\b.*\b(management|evaluation)\b|pedoman|practice bulletin|consensus (statement|bundle)|scientific statement|position statement|committee opinion/i;
const PEDOMAN = PUSTAKA.filter((r) => POLA_PEDOMAN.test(r.teks)).sort(
  (a, b) => tahun(b.teks) - tahun(a.teks) || a.teks.localeCompare(b.teks, "id"),
);

function tahun(t: string) {
  return Number(t.match(/\b(19|20)\d{2}\b/)?.[0] ?? 0);
}

const PEMBARUAN = "Desember 2026";
const LAPOR_URL = "https://github.com/MatSkrin/matskrin/issues/new";

const ALUR = [
  {
    judul: "Kenali",
    isi: "Bedakan keluhan yang wajar pada kehamilan dari tanda penyakit jantung: sesak, berdebar, bising jantung, dan tanda vital di luar batas.",
    to: "/checklist",
    alat: "Checklist antenatal",
  },
  {
    judul: "Tangani",
    isi: "Kerjakan pemeriksaan dan tata laksana awal yang tersedia di puskesmas sambil menyiapkan rujukan.",
    to: "/modul",
    alat: `Modul ${DAFTAR_BAB.length} bab`,
  },
  {
    judul: "Rujuk",
    isi: "Tentukan tingkat risiko dengan mWHO 2.0 dan CARPREG II untuk memilih tujuan dan kecepatan rujukan.",
    to: "/risiko",
    alat: "Skor Risiko",
  },
];

const SASARAN = [
  {
    ikon: Hospital,
    judul: "Dokter umum di puskesmas dan klinik",
    isi: "Pengguna utama. Menemui ibu hamil saat pemeriksaan antenatal dan memutuskan perlu tidaknya rujukan.",
  },
  {
    ikon: Siren,
    judul: "Dokter jaga IGD",
    isi: "Menerima ibu hamil atau nifas yang datang dengan sesak, nyeri dada, atau berdebar.",
  },
  {
    ikon: UsersRound,
    judul: "Bidan",
    isi: "Paling sering bertemu ibu hamil, sehingga berperan menemukan tanda bahaya lebih awal.",
  },
];

function DaftarRujukan({
  daftar,
  bernomor,
  tampilBab = true,
}: {
  daftar: { teks: string; bab: number[] }[];
  bernomor?: boolean;
  tampilBab?: boolean;
}) {
  const Tag = bernomor ? "ol" : "ul";
  return (
    <Tag className="pustaka-daftar" data-bernomor={bernomor || undefined}>
      {daftar.map((r) => (
        <li key={r.teks}>
          <p>
            <TeksRujukan>{r.teks}</TeksRujukan>
          </p>
          {tampilBab && (
            <span className="pustaka-bab">
              {r.bab.map((n) => (
                <Link key={n} to={`/modul/${SLUG[n]}`}>
                  Bab {n}
                </Link>
              ))}
            </span>
          )}
        </li>
      ))}
    </Tag>
  );
}

function Grup({
  id,
  judul,
  hitung,
  buka,
  onToggle,
  children,
}: {
  id: string;
  judul: ReactNode;
  hitung: number;
  buka: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="pustaka-grup" data-open={buka || undefined}>
      <button
        type="button"
        className="pustaka-toggle"
        aria-expanded={buka}
        aria-controls={id}
        onClick={onToggle}
      >
        <ChevronRight className="pustaka-chevron" aria-hidden />
        <span className="pustaka-judul">{judul}</span>
        <span className="pustaka-hitung">{hitung}</span>
      </button>
      {buka && <div id={id}>{children}</div>}
    </div>
  );
}

function DaftarPustaka() {
  const [cari, setCari] = useState("");
  const [terbuka, setTerbuka] = useState<Set<string>>(() => new Set());
  const toggle = (k: string) =>
    setTerbuka((s) => {
      const n = new Set(s);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });
  const q = cari.trim().toLowerCase();
  const hasil = useMemo(
    () => (q ? PUSTAKA.filter((r) => r.teks.toLowerCase().includes(q)) : []),
    [q],
  );

  return (
    <section
      className="tentang-blok"
      id="pustaka"
      aria-labelledby="judul-pustaka"
    >
      <h2 id="judul-pustaka">Daftar pustaka</h2>
      <p className="tentang-sub">
        {PUSTAKA.length} rujukan dari {DAFTAR_BAB.length} bab. Nomor di dalam
        tiap bab sama dengan nomor sitasi di teks modul.
      </p>
      <label className="cari-pustaka">
        <Search aria-hidden />
        <input
          type="search"
          aria-label="Cari rujukan"
          placeholder="Cari penulis, judul, atau jurnal"
          value={cari}
          onChange={(e) => setCari(e.target.value)}
        />
      </label>

      {q ? (
        <>
          <p className="pustaka-jumlah" aria-live="polite">
            {hasil.length} dari {PUSTAKA.length} rujukan
          </p>
          {hasil.length ? (
            <DaftarRujukan daftar={hasil} />
          ) : (
            <p className="muted">Tidak ada rujukan yang cocok.</p>
          )}
        </>
      ) : (
        <div className="pustaka-grup-wadah">
          <Grup
            id="pustaka-pedoman"
            judul="Pedoman dan pernyataan konsensus"
            hitung={PEDOMAN.length}
            buka={terbuka.has("pedoman")}
            onToggle={() => toggle("pedoman")}
          >
            <DaftarRujukan daftar={PEDOMAN} />
          </Grup>
          {DAFTAR_BAB.map((b) => {
            const pustaka = PELAJARAN[b.slug]?.pustaka ?? [];
            if (!pustaka.length) return null;
            const k = `bab-${b.nomor}`;
            const daftar = pustaka.map((t) => ({
              teks: t,
              bab: PER_KUNCI.get(kunciRujukan(t))?.bab ?? [b.nomor],
            }));
            return (
              <Grup
                key={k}
                id={`pustaka-${k}`}
                judul={
                  <>
                    <span className="pustaka-no">Bab {b.nomor}</span> {b.judul}
                  </>
                }
                hitung={pustaka.length}
                buka={terbuka.has(k)}
                onToggle={() => toggle(k)}
              >
                <DaftarRujukan daftar={daftar} bernomor tampilBab={false} />
              </Grup>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default function Tentang() {
  return (
    <div className="tentang">
      <section className="hero tentang-hero">
        <p className="eyebrow">Tentang MatSkrin</p>
        <h1>
          Kapan ibu hamil dengan keluhan jantung perlu dirujuk, ke mana, dan
          seberapa cepat
        </h1>
        <p className="lead">
          MatSkrin membantu dokter umum menjawab tiga pertanyaan itu saat
          pemeriksaan antenatal. Isinya mengacu pada Pedoman ESC 2025 tentang
          penyakit kardiovaskular pada kehamilan.
        </p>
        <ul className="tentang-fakta" aria-label="Ringkasan">
          <li>
            <strong>{DAFTAR_BAB.length}</strong> bab
          </li>
          <li>
            <strong>{PUSTAKA.length}</strong> rujukan
          </li>
          <li>Diperbarui {PEMBARUAN}</li>
        </ul>
      </section>

      <section className="tentang-blok" aria-labelledby="judul-alur">
        <h2 id="judul-alur">Kenali, tangani, rujuk</h2>
        <p className="tentang-sub">
          Setiap langkah punya alatnya sendiri di MatSkrin.
        </p>
        <ol className="tentang-alur">
          {ALUR.map((l, i) => (
            <li key={l.judul}>
              <span className="tentang-alur-no" aria-hidden>
                {i + 1}
              </span>
              <h3>{l.judul}</h3>
              <p>{l.isi}</p>
              <Link to={l.to} className="tentang-alur-link">
                {l.alat} <ArrowRight aria-hidden />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="tentang-blok" aria-labelledby="judul-sasaran">
        <h2 id="judul-sasaran">Untuk siapa</h2>
        <ul className="tentang-sasaran">
          {SASARAN.map(({ ikon: Ikon, judul, isi }) => (
            <li key={judul}>
              <Ikon aria-hidden />
              <div>
                <h3>{judul}</h3>
                <p>{isi}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="tentang-blok" aria-labelledby="judul-penyusun">
        <h2 id="judul-penyusun">Penyusun</h2>
        <div className="tentang-penyusun">
          <img
            className="tentang-logo"
            src={`${import.meta.env.BASE_URL}brand/logo-cohard-ph.svg`}
            alt="Logo COHARD-PH"
            width={92}
            height={72}
          />
          <div>
            <p>
              MatSkrin disusun oleh <strong>COHARD-PH</strong>, Departemen
              Kardiologi dan Kedokteran Vaskular, RSUP Dr. Sardjito/FK-KMK UGM.
              Materi ditulis dari sudut pandang dokter spesialis jantung dan
              pembuluh darah: apa yang perlu dikenali di layanan primer, apa
              yang bisa dikerjakan di sana, dan kapan pasien perlu dirujuk.
            </p>
            <p className="muted">
              Kalkulator dan checklist membantu menyusun pertimbangan. Keputusan
              tetap di tangan dokter yang memeriksa, dan dokter spesialis
              jantung bisa dihubungi bila ragu.
            </p>
            <a
              className="tentang-lapor"
              href={LAPOR_URL}
              target="_blank"
              rel="noopener"
            >
              <MessageSquareWarning aria-hidden /> Laporkan kesalahan atau beri
              masukan
            </a>
          </div>
        </div>
      </section>

      <DaftarPustaka />

      <section
        className="tentang-blok"
        id="lisensi"
        aria-labelledby="judul-lisensi"
      >
        <h2 id="judul-lisensi">Lisensi</h2>
        <dl className="tentang-lisensi">
          <dt>Konten edukasi</dt>
          <dd>
            Teks modul, checklist, data skor, serta gambar dan diagram buatan
            tim memakai lisensi{" "}
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.id"
              target="_blank"
              rel="license noopener"
            >
              CC BY-NC-SA 4.0
            </a>
            . Boleh dibagikan dan diadaptasi untuk tujuan nonkomersial dengan
            mencantumkan sumber dan memakai lisensi yang sama.
          </dd>
          <dt>Kode sumber</dt>
          <dd>
            Lisensi{" "}
            <a
              href="https://github.com/MatSkrin/matskrin/blob/main/LICENSE"
              target="_blank"
              rel="noopener"
            >
              MIT
            </a>
            .
          </dd>
          <dt>Materi pihak ketiga</dt>
          <dd>
            Gambar dari Wikimedia Commons dan artikel akses terbuka, serta tabel
            atau gambar yang diadaptasi dari pedoman ESC, mengikuti lisensi
            pemiliknya. Atribusi ada di keterangan gambar.
          </dd>
        </dl>
      </section>
    </div>
  );
}
