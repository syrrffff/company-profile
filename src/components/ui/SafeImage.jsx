import { useState } from 'react'
import { Droplets } from 'lucide-react'

// Menampilkan gambar; jika gagal dimuat, tampil placeholder gradasi air (tidak ada gambar rusak).
export default function SafeImage({ src, alt, className = '', imgClassName = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`water-gradient flex items-center justify-center ${className}`}
      >
        <Droplets className="h-10 w-10 text-white/70" />
      </div>
    )
  }

  return (
    <div className={`overflow-hidden bg-brand-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
