import { MessageCircle } from 'lucide-react'
import { STRENGTHS, waLink } from '../data/content'
import SectionHeading from './ui/SectionHeading'

export default function Strengths() {
  return (
    <section id="keunggulan" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Keunggulan Kami"
          title="Mengapa Memilih Kami?"
          subtitle="Kualitas produk, ketelitian kerja, dan layanan purna jual yang bisa Anda andalkan."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STRENGTHS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/10"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            )
          })}
        </div>

        {/* CTA banner */}
        <div className="water-gradient relative mt-16 overflow-hidden rounded-[2rem] px-6 py-12 text-center text-white shadow-2xl shadow-brand-500/30 sm:px-12 sm:py-16">
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-white/10" />
          <div className="relative mx-auto max-w-2xl">
            <h3 className="text-2xl font-extrabold sm:text-4xl">Butuh Pompa atau Sumur Bor? Konsultasikan Sekarang</h3>
            <p className="mt-4 text-white/90">
              Ceritakan kebutuhan Anda, tim kami siap survey lokasi dan memberi rekomendasi terbaik tanpa biaya konsultasi.
            </p>
            <a
              href={waLink('Halo, saya ingin konsultasi dan survey lokasi untuk pompa air / pengeboran sumur.')}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-brand-700 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <MessageCircle className="h-5 w-5" />
              Chat WhatsApp Sekarang
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
