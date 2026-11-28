import { Droplets, MapPin, Clock, Phone, Mail, MessageCircle } from 'lucide-react'
import { BRANDS, COMPANY, NAV_ITEMS, waLink } from '../data/content'
import WaveDivider from './ui/WaveDivider'

export default function Footer() {
  return (
    <footer id="kontak" className="relative bg-brand-900 text-slate-300">
      <WaveDivider fill="#F8FAFC" flip className="-mt-px" />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-6 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="water-gradient flex h-10 w-10 items-center justify-center rounded-xl text-white">
              <Droplets className="h-6 w-6" />
            </span>
            <span className="text-lg font-bold text-white">{COMPANY.name}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {COMPANY.short}. Penjualan pompa original, instalasi, servis, dan pengeboran sumur dalam.
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua-400" />
              <span>{COMPANY.address}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Jam Operasional</h4>
          <ul className="mt-4 space-y-3 text-sm">
            {COMPANY.hours.map((h) => (
              <li key={h.day} className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-aqua-400" />
                <span>
                  <span className="block font-medium text-white">{h.day}</span>
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Tautan Cepat</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition hover:text-aqua-400">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-white">Merek Resmi</h4>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{BRANDS.map((b) => b.name).join(' • ')}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Hubungi Kami</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`tel:+${COMPANY.whatsapp}`} className="flex items-center gap-3 transition hover:text-aqua-400">
                <Phone className="h-4 w-4 text-aqua-400" />
                {COMPANY.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 transition hover:text-aqua-400">
                <Mail className="h-4 w-4 text-aqua-400" />
                {COMPANY.email}
              </a>
            </li>
          </ul>
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            className="water-gradient mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Kami
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} <a href="https://syrrfff.my.id" className="hover:text-aqua-400" target="_blank" rel="noreferrer"> syrrfff.my.id</a>. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  )
}
