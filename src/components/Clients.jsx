import { useState } from 'react'
import { SECTORS } from '../data/content'
import SectionHeading from './ui/SectionHeading'
import SafeImage from './ui/SafeImage'
import WaveDivider from './ui/WaveDivider'

export default function Clients() {
  const [active, setActive] = useState('all')
  const visible = active === 'all' ? SECTORS : SECTORS.filter((s) => s.key === active)

  return (
    <section id="klien" className="relative bg-mist pt-20 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <SectionHeading
          eyebrow="Klien & Kerja Sama"
          title="Dipercaya Berbagai Sektor"
          subtitle="Pengalaman kami menangani kebutuhan air di sektor komersial dan industri, dari hotel hingga pabrik."
        />

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setActive('all')}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              active === 'all'
                ? 'water-gradient text-white shadow-md shadow-brand-500/30'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-400'
            }`}
          >
            Semua Sektor
          </button>
          {SECTORS.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(s.key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active === s.key
                  ? 'water-gradient text-white shadow-md shadow-brand-500/30'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-400'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((sector) => {
            const Icon = sector.icon
            return (
              <article
                key={sector.key}
                className="group relative overflow-hidden rounded-3xl bg-white shadow-md shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <SafeImage
                  src={sector.image}
                  alt={sector.title}
                  className="aspect-[4/3] w-full"
                  imgClassName="transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 via-brand-900/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-bold">{sector.title}</h3>
                  <p className="mt-1 text-sm text-white/85">{sector.desc}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
      <WaveDivider fill="#FFFFFF" />
    </section>
  )
}
