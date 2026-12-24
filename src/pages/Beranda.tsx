import { ChevronRight, BookOpen, ClipboardCheck, Gauge } from 'lucide-react'
import { Link } from 'react-router-dom'
import LanjutkanBelajar from '@/components/LanjutkanBelajar'

const MENU = [
  {
    to: '/modul',
    ikon: BookOpen,
    judul: 'Modul',
  },
  {
    to: '/checklist',
    ikon: ClipboardCheck,
    judul: 'Checklist Pemeriksaan',
  },
  {
    to: '/risiko',
    ikon: Gauge,
    judul: 'Skor Risiko',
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
        {MENU.map(({ to, ikon: Ikon, judul }) => (
          <Link key={to} to={to}>
            <Ikon className="menu-ikon" aria-hidden />
            <h2>{judul}</h2>
            <ChevronRight className="menu-panah" aria-hidden />
          </Link>
        ))}
      </div>
    </>
  )
}
