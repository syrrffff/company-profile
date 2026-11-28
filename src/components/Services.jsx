import { BadgeCheck } from 'lucide-react'
import { SERVICES } from '../data/content'
import SectionHeading from './ui/SectionHeading'

export default function Services() {
  return (
    <section id="layanan" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Layanan Kami"
          title="Satu Mitra untuk Semua Kebutuhan Air Anda"
          subtitle="Dari memilih pompa yang tepat, memasang, merawat, sampai membuat sumur baru. Semua ditangani satu tim."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <article
                key={service.title}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-2xl hover:shadow-brand-500/15"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-aqua-400/10 transition duration-500 group-hover:scale-150" />
                <span className="water-gradient relative flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg shadow-brand-500/30">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="relative mt-5 text-lg font-bold text-slate-900">{service.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-slate-600">{service.desc}</p>
                <ul className="relative mt-5 space-y-2 border-t border-slate-100 pt-5">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm text-slate-700">
                      <BadgeCheck className="h-4 w-4 shrink-0 text-aqua-500" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
