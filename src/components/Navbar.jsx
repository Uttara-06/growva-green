import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Download } from 'lucide-react'
import logo from '../assets/growva.jpeg'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-[#020d06]/95 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[70px]">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img src={logo} alt="Growva Green" className="h-10 w-auto rounded-lg object-contain" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(({ to, label }) => (
              <Link key={to} to={to} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === to
                  ? 'text-lime bg-white/5'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}>
                {label}
              </Link>
            ))}
            <div className="ml-3 flex items-center gap-2">
              <a href="https://play.google.com/store/apps/details?id=app.growvagreen.store" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-4 py-2.5 rounded-full grad-lime text-[#020d06] text-xs font-bold hover:shadow-[0_0_20px_rgba(168,240,67,0.5)] transition-all">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76a2 2 0 0 0 2.07-.15l11.46-6.62-2.5-2.5-11.03 9.27zM.5 1.02A2 2 0 0 0 0 2.37v19.26c0 .54.19 1.03.5 1.35l.07.07 10.79-10.79v-.25L.57.95.5 1.02zm15.69 11.94-3.6-3.6L1.87.59A2 2 0 0 1 3.18.44l13.01 7.51-1 5.01zm3.56-2.06-2.56-1.48 2.56-2.56 2.88 1.66a2 2 0 0 1 0 3.47l-2.88 1.66-2.56-2.56 2.56-1.19z"/></svg>
                Android
              </a>
              <a href="https://apps.apple.com/in/app/growva/id6766032950" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-4 py-2.5 rounded-full glass text-white text-xs font-bold hover:border-lime/30 hover:text-lime transition-all border border-white/15">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                iOS
              </a>
            </div>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-white/70 hover:text-white transition-colors">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#041a0b]/98 backdrop-blur-xl border-t border-white/5">
          <div className="px-4 py-4 flex flex-col gap-1">
            {links.map(({ to, label }) => (
              <Link key={to} to={to} className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                pathname === to ? 'text-lime bg-white/5' : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}>
                {label}
              </Link>
            ))}
            <a href="https://play.google.com/store/apps/details?id=app.growvagreen.store" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-3 px-4 rounded-xl grad-lime text-[#020d06] text-sm font-bold">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76a2 2 0 0 0 2.07-.15l11.46-6.62-2.5-2.5-11.03 9.27zM.5 1.02A2 2 0 0 0 0 2.37v19.26c0 .54.19 1.03.5 1.35l.07.07 10.79-10.79v-.25L.57.95.5 1.02zm15.69 11.94-3.6-3.6L1.87.59A2 2 0 0 1 3.18.44l13.01 7.51-1 5.01zm3.56-2.06-2.56-1.48 2.56-2.56 2.88 1.66a2 2 0 0 1 0 3.47l-2.88 1.66-2.56-2.56 2.56-1.19z"/></svg>
              Google Play
            </a>
            <a href="https://apps.apple.com/in/app/growva/id6766032950" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-3 px-4 rounded-xl glass text-white text-sm font-bold border border-white/10">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              App Store
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
