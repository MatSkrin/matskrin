import { ChevronRight, BookOpen, ClipboardCheck, Gauge } from 'lucide-react'
import { Link } from 'react-router-dom'
import LanjutkanBelajar from '@/components/LanjutkanBelajar'

const MENU = [
  {
    to: '/modul',
    ikon: BookOpen,
    judul: 'Modul',
    isi: 'Pembelajaran singkat penyakit jantung pada kehamilan, diagnosis, stratifikasi risiko, dan tata laksana.',
  },
  {
    to: '/checklist',
    ikon: ClipboardCheck,
    judul: 'Checklist Pemeriksaan',
    isi: 'Penilaian anamnesis, gejala, tanda vital, pemeriksaan fisik, serta EKG yang diperlukan untuk keperluan merujuk.',
  },
  {
    to: '/risiko',
    ikon: Gauge,
    judul: 'Skor Risiko',
    isi: 'Penilaian risiko maternal menggunakan mWHO 2.0 dan skor CARPREG II.',
  },
]

export default function Beranda() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-judul">
          <span className="text-accent">Mat</span>Skrin
        </h1>
        <p className="hero-sub">Skrining penyakit jantung pada kehamilan</p>
      </section>
      <LanjutkanBelajar className="mb-4 max-w-[720px]" />
      <div className="menu-beranda">
        {MENU.map(({ to, ikon: Ikon, judul, isi }) => (
          <Link key={to} to={to}>
            <Ikon className="menu-ikon" aria-hidden />
            <div>
              <h2>{judul}</h2>
              <p>{isi}</p>
            </div>
            <ChevronRight className="menu-panah" aria-hidden />
          </Link>
        ))}
      </div>
    </>
  )
}
