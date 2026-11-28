import {
  ShoppingCart,
  Wrench,
  Settings,
  ArrowDownToLine,
  BedDouble,
  HeartPulse,
  Flag,
  Factory,
  Home,
  Users,
  BadgeCheck,
  Timer,
  MapPin,
} from 'lucide-react'

// ====== GANTI DATA PERUSAHAAN DI SINI ======
export const COMPANY = {
  name: 'Jaya Teknik',
  short: 'Spesialis Pompa Air & Sumur Dalam',
  whatsapp: '6282249542358', // format internasional tanpa + dan tanpa 0 di depan
  phoneDisplay: '+62 812-3456-7890',
  email: 'info@jayateknik.co.id',
  address: 'Jl. Raya Industri No. 88, Kota Anda, Indonesia 12345',
  hours: [
    { day: 'Senin - Jumat', time: '08.00 - 17.00 WIB' },
    { day: 'Sabtu', time: '08.00 - 14.00 WIB' },
    { day: 'Minggu', time: 'Darurat / Janji Temu' },
  ],
}

export const waLink = (message = 'Halo, saya ingin konsultasi mengenai pompa air / pengeboran sumur.') =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`

export const NAV_ITEMS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Merek Produk', href: '#merek' },
  { label: 'Klien & Proyek', href: '#klien' },
  { label: 'Galeri Pengerjaan', href: '#galeri' },
]

export const BRANDS = [
  { name: 'Grundfos', note: 'Denmark', style: 'font-extrabold tracking-tight' },
  { name: 'Shimizu', note: 'Jepang', style: 'font-bold tracking-wide uppercase' },
  { name: 'Shimge', note: 'Industrial Pump', style: 'font-extrabold italic' },
  { name: 'York', note: 'Pompa & Sistem Air', style: 'font-black tracking-widest uppercase' },
  { name: 'Wasser', note: 'Water Solutions', style: 'font-bold tracking-tight' },
  { name: 'Ebara', note: 'Jepang', style: 'font-extrabold tracking-wider uppercase' },
]

export const SERVICES = [
  {
    icon: ShoppingCart,
    title: 'Penjualan Unit Pompa Original',
    desc: 'Pompa submersible, booster, transfer, dan sewage dari merek resmi dengan garansi distributor. Kami bantu hitung kebutuhan debit dan head agar tidak salah beli.',
    points: ['Submersible & Satelit', 'Booster, Transfer, Sewage', 'Garansi resmi'],
  },
  {
    icon: Wrench,
    title: 'Jasa Pemasangan & Instalasi',
    desc: 'Instalasi pompa submersible lengkap: pipa, kabel, panel kontrol, dan pengujian tekanan oleh teknisi berpengalaman dengan hasil rapi dan aman.',
    points: ['Instalasi pipa & kabel', 'Panel & proteksi', 'Uji debit & tekanan'],
  },
  {
    icon: Settings,
    title: 'Servis, Gulung Dinamo & Maintenance',
    desc: 'Perbaikan pompa mati atau lemah, gulung ulang dinamo, ganti seal dan impeller, serta kontrak maintenance rutin untuk mencegah kerusakan mendadak.',
    points: ['Gulung dinamo', 'Ganti spare part', 'Maintenance berkala'],
  },
  {
    icon: ArrowDownToLine,
    title: 'Pengeboran Sumur Dalam',
    desc: 'Deep well drilling untuk rumah tangga hingga industri, dengan survey titik air, casing berkualitas, dan pengujian debit setelah pengeboran selesai.',
    points: ['Survey titik air', 'Casing & screen', 'Uji debit sumur'],
  },
]

export const SECTORS = [
  {
    key: 'hotel',
    icon: BedDouble,
    title: 'Hotel & Resort',
    desc: 'Suplai air bersih stabil untuk kamar, kolam renang, dan laundry.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=70',
  },
  {
    key: 'rs',
    icon: HeartPulse,
    title: 'Rumah Sakit',
    desc: 'Sistem pompa andal 24 jam dengan redundansi untuk fasilitas kesehatan.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=70',
  },
  {
    key: 'golf',
    icon: Flag,
    title: 'Lapangan Golf',
    desc: 'Pompa dan sumur untuk irigasi lapangan skala luas yang efisien.',
    image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=900&q=70',
  },
  {
    key: 'industri',
    icon: Factory,
    title: 'Perkantoran & Pabrik',
    desc: 'Solusi air proses dan utilitas gedung untuk kawasan industri.',
    image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=70',
  },
  {
    key: 'perumahan',
    icon: Home,
    title: 'Perumahan',
    desc: 'Sumur bor dan pompa untuk cluster, kompleks, hingga rumah pribadi.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=70',
  },
]

export const GALLERY_FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'pemasangan', label: 'Pemasangan Pompa' },
  { key: 'pengeboran', label: 'Pengeboran Sumur' },
  { key: 'servis', label: 'Servis & Maintenance' },
]

export const GALLERY = [
  {
    id: 1,
    category: 'pemasangan',
    title: 'Instalasi pompa submersible hotel',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 2,
    category: 'pengeboran',
    title: 'Pengeboran sumur dalam area industri',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 3,
    category: 'servis',
    title: 'Servis dan gulung dinamo di workshop',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 4,
    category: 'pemasangan',
    title: 'Pemasangan pipa dan panel kontrol',
    image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 5,
    category: 'pengeboran',
    title: 'Pemasangan casing sumur bor',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=70',
  },
  {
    id: 6,
    category: 'servis',
    title: 'Maintenance rutin pompa gedung',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=70',
  },
  
]

export const STRENGTHS = [
  {
    icon: Users,
    title: 'Teknisi Berpengalaman',
    desc: 'Tim lapangan terlatih yang menangani proyek rumah tangga sampai industri.',
  },
  {
    icon: BadgeCheck,
    title: 'Produk Bergaransi Resmi',
    desc: 'Unit original dari merek ternama dengan garansi dan dukungan suku cadang.',
  },
  {
    icon: Timer,
    title: 'Pengerjaan Cepat & Rapi',
    desc: 'Jadwal jelas, instalasi bersih, dan hasil yang siap pakai tanpa berantakan.',
  },
  {
    icon: MapPin,
    title: 'Survey Lokasi',
    desc: 'Kami datang, mengukur kebutuhan, lalu memberi rekomendasi yang tepat sasaran.',
  },
]
