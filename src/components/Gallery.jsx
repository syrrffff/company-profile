import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X, Droplets } from 'lucide-react'
import { GALLERY, GALLERY_FILTERS } from '../data/content'
import SectionHeading from './ui/SectionHeading'
import SafeImage from './ui/SafeImage'

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const items = filter === 'all' ? GALLERY : GALLERY.filter((g) => g.category === filter)
  const current = lightboxIndex !== null ? items[lightboxIndex] : null

  const close = useCallback(() => setLightboxIndex(null), [])
  const next = useCallback(
    () => setLightboxIndex((i) => (i === null ? i : (i + 1) % items.length)),
    [items.length],
  )
  const prev = useCallback(
    () => setLightboxIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length)),
    [items.length],
  )

  useEffect(() => {
    if (lightboxIndex === null) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightboxIndex, close, next, prev])

  const changeFilter = (key) => {
    setFilter(key)
    setLightboxIndex(null)
  }

  const labelOf = (key) => GALLERY_FILTERS.find((f) => f.key === key)?.label ?? key

  return (
    <section id="galeri" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Galeri Pengerjaan"
          title="Dokumentasi Kerja Teknisi di Lapangan"
          subtitle="Beberapa potret nyata proses instalasi pompa submersible, pengeboran, dan servis oleh tim kami."
        />

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => changeFilter(f.key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === f.key
                  ? 'water-gradient text-white shadow-md shadow-brand-500/30'
                  : 'bg-mist text-slate-600 ring-1 ring-slate-200 hover:ring-brand-400'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative overflow-hidden rounded-2xl text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/50"
              aria-label={`Perbesar foto: ${item.title}`}
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                className="aspect-[4/3] w-full"
                imgClassName="transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-brand-900/80 via-transparent to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="mb-1 inline-flex w-fit items-center gap-1 rounded-full bg-aqua-500 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  <Droplets className="h-3 w-3" />
                  {labelOf(item.category)}
                </span>
                <p className="text-sm font-semibold text-white">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {current && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Tutup"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  prev()
                }}
                aria-label="Foto sebelumnya"
                className="absolute left-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  next()
                }}
                aria-label="Foto berikutnya"
                className="absolute right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <figure className="max-h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <SafeImage
              src={current.image}
              alt={current.title}
              className="max-h-[75vh] min-h-[16rem] w-full rounded-2xl"
              imgClassName="max-h-[75vh] object-contain"
            />
            <figcaption className="mt-4 text-center text-white">
              <p className="font-semibold">{current.title}</p>
              <p className="text-sm text-white/70">
                {labelOf(current.category)} &middot; {lightboxIndex + 1} / {items.length}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
