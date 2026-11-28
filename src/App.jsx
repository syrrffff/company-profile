import { MessageCircle } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Brands from './components/Brands'
import Services from './components/Services'
import Clients from './components/Clients'
import Gallery from './components/Gallery'
import Strengths from './components/Strengths'
import Footer from './components/Footer'
import { waLink } from './data/content'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Brands />
        <Clients />
        <Gallery />
        <Strengths />
      </main>
      <Footer />

      {/* tombol WhatsApp mengambang (mobile-friendly) */}
      <a
        href={waLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/40 transition hover:scale-110 sm:hidden"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  )
}
