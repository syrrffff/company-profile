import { ArrowRight, Droplets, MessageCircle, ShieldCheck, Gauge } from 'lucide-react'
import { waLink } from '../data/content'
import SafeImage from './ui/SafeImage'
import WaveDivider from './ui/WaveDivider'

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-mist"
    >
      {/* dekorasi gelembung / aliran air */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-aqua-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-20 h-[28rem] w-[28rem] rounded-full bg-brand-500/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-24 pt-12 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-32 lg:pt-20">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-xs font-semibold text-brand-700 shadow-sm">
            <Droplets className="h-4 w-4 text-aqua-500" />
            Spesialis Pompa Submersible & Sumur Dalam
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Solusi Air Bersih & <span className="water-text">Pompa Submersible</span> yang Terpercaya
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Penjualan pompa original, pemasangan, servis, hingga pengeboran sumur dalam untuk rumah
            tangga, hotel, rumah sakit, dan industri. Air mengalir lancar, kerja tuntas.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink('Halo, saya ingin konsultasi gratis mengenai kebutuhan pompa air / sumur bor.')}
              target="_blank"
              rel="noreferrer"
              className="water-gradient inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <MessageCircle className="h-5 w-5" />
              Konsultasi Gratis
            </a>
            <a
              href="#layanan"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-200 bg-white px-7 py-3.5 text-base font-semibold text-brand-700 transition hover:border-brand-400 hover:bg-brand-50"
            >
              Lihat Layanan
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
            {[
              ['6', 'Merek Resmi'],
              ['4', 'Layanan Utama'],
              ['24 Jam', 'Respon Darurat'],
            ].map(([num, label]) => (
              <div key={label}>
                <dt className="text-2xl font-bold text-brand-700">{num}</dt>
                <dd className="text-xs font-medium text-slate-500">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* visual */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="water-gradient absolute inset-0 -rotate-3 rounded-[2.5rem] opacity-90" />
          <div className="relative rotate-2 overflow-hidden rounded-[2.5rem] border-4 border-white shadow-2xl shadow-brand-900/20">
            <SafeImage
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1000&q=75"
              alt="Teknisi sedang memasang pompa air"
              className="aspect-[4/5] w-full"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-900/60 to-transparent" />
          </div>

          <div className="absolute -left-4 top-10 animate-float rounded-2xl bg-white p-3 shadow-xl sm:-left-10 sm:p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-aqua-500/15 text-aqua-600">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">Garansi Resmi</p>
                <p className="text-xs text-slate-500">Produk 100% original</p>
              </div>
            </div>
          </div>

          <div
            className="absolute -right-3 bottom-12 animate-float rounded-2xl bg-white p-3 shadow-xl sm:-right-8 sm:p-4"
            style={{ animationDelay: '1.5s' }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/15 text-brand-600">
                <Gauge className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">Debit Stabil</p>
                <p className="text-xs text-slate-500">Teruji setelah instalasi</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <WaveDivider fill="#F8FAFC" className="absolute bottom-0 left-0" />
    </section>
  )
}
