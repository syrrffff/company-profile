import { BadgeCheck } from 'lucide-react'
import { BRANDS } from '../data/content'
import SectionHeading from './ui/SectionHeading'

export default function Brands() {
  return (
    <section id="merek" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Merek Produk"
          title="Merek Resmi yang Kami Sediakan"
          subtitle="Kami menyediakan pompa dari produsen terpercaya dunia, dengan garansi dan suku cadang yang terjamin."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="group relative flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-brand-400 hover:shadow-xl hover:shadow-brand-500/10"
            >
              <span className="absolute right-3 top-3 text-aqua-500 opacity-0 transition group-hover:opacity-100">
                <BadgeCheck className="h-4 w-4" />
              </span>
              <span className={`text-xl text-slate-800 transition group-hover:text-brand-600 ${brand.style}`}>
                {brand.name}
              </span>
              <span className="mt-2 text-[11px] font-medium text-slate-400">{brand.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
