import { Link } from 'react-router-dom'
import { MapPin, Mail } from 'lucide-react'
import logo from '../assets/growva.jpeg'

const nav = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/products', 'Products'], ['/contact', 'Contact']]
const products = ['Fresh Vegetables', 'Seasonal Fruits', 'Fish & Seafood', 'Meat & Poultry', 'Beverages', 'Daily Essentials']

export default function Footer() {
  return (
    <footer className="bg-[#020d06] border-t border-white/5 relative overflow-hidden">
      {/* Background glow + logo watermark */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#1a7a38]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img src={logo} alt="" className="w-[400px] h-[400px] object-contain opacity-[0.03] select-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <img src={logo} alt="Growva Green" className="h-10 w-auto rounded-lg object-contain" />
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Food you can trust. That's Growva.
            </p>
            <p className="text-white/30 text-xs leading-relaxed mb-5">
              Kaduthuruthy, Kottayam, Kerala
            </p>
            {/* Instagram only */}
            <a
              href="https://www.instagram.com/growva_green?igsh=MWxiaWdlMHZ1eTAyYQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-br from-[#833ab4]/20 via-[#fd1d1d]/20 to-[#fcb045]/20 border border-[#fd1d1d]/20 text-white/60 text-xs font-medium hover:text-white hover:border-[#fd1d1d]/50 transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
              @growva_green
            </a>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white/50 text-xs font-bold tracking-[0.15em] uppercase mb-5">Navigation</h4>
            <ul className="space-y-2.5">
              {nav.map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-white/50 text-sm hover:text-lime transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white/50 text-xs font-bold tracking-[0.15em] uppercase mb-5">Products</h4>
            <ul className="space-y-2.5">
              {products.map(p => (
                <li key={p} className="text-white/40 text-sm hover:text-white/70 transition-colors cursor-default">{p}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white/50 text-xs font-bold tracking-[0.15em] uppercase mb-5">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-white/40 text-sm">
                <MapPin className="w-4 h-4 text-lime/60 mt-0.5 shrink-0" />
                <a href="https://maps.app.goo.gl/CtATJyjKGjptFxLG8?g_st=aw" target="_blank" rel="noopener noreferrer" className="hover:text-lime transition-colors">4/369 Kocheril Vadakkekarayil, Vaikom, Kaduthuruthy, Kottayam, Kerala – 686604</a>
              </li>
              <li className="flex items-center gap-2.5 text-white/40 text-sm">
                <Mail className="w-4 h-4 text-lime/60 shrink-0" />
                <span className="select-all">support@growvagreen.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/25 text-xs">
          <p>© {new Date().getFullYear()} Growva Green Private Limited · CIN: U46300KL2025PTC098491 · GSTIN: 32AAMCG5094K1Z8</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white/50 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/50 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
