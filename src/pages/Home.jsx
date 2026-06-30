import { Link } from 'react-router-dom'
import { ArrowRight, Download, CheckCircle, Zap, Truck, ShieldCheck, Leaf, Star, ChevronRight } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import logo from '../assets/growva.jpeg'

const features = [
  {
    icon: '🌿',
    title: 'Ozone Washed',
    desc: 'Advanced ozone technology reduces pesticide residues and surface germs without chemicals — cleaner produce, naturally.',
    points: ['Chemical-free cleaning', 'Better hygiene', 'Improved freshness'],
  },
  {
    icon: '🔪',
    title: 'Ready To Cook',
    desc: 'Cleaned, chopped, and vacuum-sealed for effortless cooking. No prep. No waste. Just fresh.',
    points: ['Pre-cleaned & chopped', 'Vacuum sealed', 'Zero prep time'],
  },
  {
    icon: '❄️',
    title: 'Cold Chain Delivery',
    desc: 'Temperature-controlled delivery for meat, fish, and fresh produce — safely from our facility to your door.',
    points: ['Temp-controlled logistics', 'Freshness preserved', 'Safe handling'],
  },
  {
    icon: '✅',
    title: 'FSSAI Compliant',
    desc: 'Products handled according to food safety standards and FSSAI regulations.',
    points: ['Licensed & regulated', 'Safety standards', 'Full transparency'],
  },
]

const categories = [
  { emoji: '🥦', name: 'Vegetables', badge: 'Pesticide Free' },
  { emoji: '🍎', name: 'Fruits', badge: 'Ozone Washed' },
  { emoji: '🐟', name: 'Fish', badge: 'Fresh & Clean' },
  { emoji: '🥩', name: 'Meat', badge: 'Halal Certified' },
  { emoji: '🧃', name: 'Beverages', badge: 'Farm To Bottle' },
  { emoji: '🛒', name: 'Others', badge: 'Artisan Picks' },
]

const stats = [
  { value: '184+', label: 'Fresh Products' },
  { value: '6', label: 'Categories' },
  { value: '100%', label: 'Ozone Washed' },
  { value: 'FSSAI', label: 'Compliant' },
]

const ozoneSteps = [
  { n: '01', title: 'Harvest & Collect', desc: 'Fresh produce collected from trusted local farms at peak ripeness every morning.' },
  { n: '02', title: 'Ozone Treatment', desc: 'Produce immersed in ozone-infused water — kills bacteria, strips pesticide residues without any chemicals.' },
  { n: '03', title: 'Grade & Pack', desc: 'Sorted by quality, vacuum-sealed in food-safe packaging to lock in freshness.' },
  { n: '04', title: 'Cold Chain Dispatch', desc: 'Dispatched via temperature-controlled delivery directly to your kitchen door.' },
]

export default function Home() {
  return (
    <div className="bg-dark overflow-hidden">

      {/* ── HERO ── */}
      <section className="grad-hero min-h-screen flex items-center relative overflow-hidden noise pt-[70px]">
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(168,240,67,1) 1px, transparent 1px), linear-gradient(90deg, rgba(168,240,67,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />

        {/* Glow orbs */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#1a7a38]/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#a8f043]/5 rounded-full blur-[80px] pointer-events-none" />

        {/* Background logo watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <img src={logo} alt="" className="w-[520px] h-[520px] object-contain opacity-[0.04] select-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div className="fade-up">
              <div className="badge mb-6">
                <Leaf className="w-3 h-3" />
                Kerala's Fresh Food Platform
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6 text-glow">
                Eat Fresh,<br />
                <span className="text-lime">Live Fresh.</span>
              </h1>
              <p className="text-white/50 text-lg leading-relaxed mb-8 max-w-lg">
                Fresh, hygienic, and quality food products delivered directly to your kitchen through a trusted digital platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a href="https://play.google.com/store/apps/details?id=app.growvagreen.store" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full grad-lime text-[#020d06] font-bold hover:shadow-[0_0_30px_rgba(168,240,67,0.5)] transition-all text-sm">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76a2 2 0 0 0 2.07-.15l11.46-6.62-2.5-2.5-11.03 9.27zM.5 1.02A2 2 0 0 0 0 2.37v19.26c0 .54.19 1.03.5 1.35l.07.07 10.79-10.79v-.25L.57.95.5 1.02zm15.69 11.94-3.6-3.6L1.87.59A2 2 0 0 1 3.18.44l13.01 7.51-1 5.01zm3.56-2.06-2.56-1.48 2.56-2.56 2.88 1.66a2 2 0 0 1 0 3.47l-2.88 1.66-2.56-2.56 2.56-1.19z"/></svg>
                  Google Play
                </a>
                <a href="https://apps.apple.com/in/app/growva/id6766032950" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full glass text-white font-bold hover:border-lime/30 hover:text-lime transition-all text-sm border border-white/15">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  App Store
                </a>
                <Link to="/products" className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full glass text-white font-semibold hover:border-lime/30 hover:text-lime transition-all text-sm">
                  Explore Products
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              {/* Mini stats */}
              <div className="flex flex-wrap gap-6">
                {stats.map(({ value, label }) => (
                  <div key={label}>
                    <div className="text-2xl font-black text-lime">{value}</div>
                    <div className="text-white/35 text-xs mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — floating product grid */}
            <div className="hidden lg:block relative float">
              <div className="relative w-full max-w-[480px] mx-auto">
                {/* Main card */}
                <div className="glass-green rounded-3xl p-8 glow-green">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-white font-semibold text-sm">Today's Picks</span>
                    <span className="badge text-[10px]">184+ Items</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {['🥦', '🍅', '🥕', '🍋', '🐟', '🥬'].map((e, i) => (
                      <div key={i} className="glass rounded-2xl aspect-square flex items-center justify-center text-3xl hover:border-lime/30 transition-colors cursor-default">
                        {e}
                      </div>
                    ))}
                  </div>
                  <div className="glass rounded-xl p-3 flex items-center gap-3">
                    <div className="w-8 h-8 grad-lime rounded-lg flex items-center justify-center shrink-0">
                      <CheckCircle className="w-4 h-4 text-[#020d06]" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-semibold">Ozone Washed ✓</p>
                      <p className="text-white/40 text-[10px]">Pesticide-free produce</p>
                    </div>
                  </div>
                </div>
                {/* Floating pill */}
                <div className="absolute -top-4 -right-4 glass-lime rounded-2xl px-4 py-2.5">
                  <span className="text-lime text-xs font-bold">FSSAI Certified</span>
                </div>
                <div className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-2.5">
                  <span className="text-white/70 text-xs">Cold Chain Delivery ❄️</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <span className="text-white text-[10px] tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-white/30" />
        </div>
      </section>

      {/* ── WHAT MAKES US DIFFERENT ── */}
      <section className="py-24 bg-dark-2 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_0%,rgba(26,122,56,0.12),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="Our Edge"
            title="What Makes Growva Different"
            subtitle="We don't just deliver groceries. We deliver a higher standard of food safety and freshness."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map(({ icon, title, desc, points }) => (
              <div key={title} className="glass rounded-2xl p-6 hcard border border-white/6">
                <div className="text-4xl mb-5">{icon}</div>
                <h3 className="text-white font-bold text-lg mb-3">{title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{desc}</p>
                <ul className="space-y-1.5">
                  {points.map(p => (
                    <li key={p} className="flex items-center gap-2 text-xs text-white/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime/60 shrink-0" />{p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Product Categories"
            title="Everything Fresh, All in One Place"
            subtitle="Six categories. 184+ products. All ozone-washed, hygienically handled, and delivered fresh."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(({ emoji, name, badge }) => (
              <Link to="/products" key={name} className="glass rounded-2xl p-5 text-center hcard border border-white/6 group">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{emoji}</div>
                <div className="text-white font-semibold text-sm mb-2">{name}</div>
                <span className="inline-block px-2 py-0.5 rounded-full bg-lime/10 text-lime text-[9px] font-bold border border-lime/20">
                  {badge}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── OZONE WASH SECTION ── */}
      <section className="py-24 bg-dark-2 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#a8f043]/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="badge mb-5">Proprietary Technology</div>
              <h2 className="text-4xl font-black text-white mb-4 leading-tight">
                What is <span className="text-lime">Ozone Wash</span>?
              </h2>
              <div className="divider" />
              <p className="text-white/45 leading-relaxed mb-8">
                An advanced cleaning process using ozone gas to sanitize fruits and vegetables — no chemicals, just clean.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  '✓ Removes pesticides & chemicals',
                  '✓ Kills harmful bacteria & viruses',
                  '✓ Extends freshness & shelf life',
                  '✓ 100% chemical-free process',
                ].map(b => (
                  <div key={b} className="glass-lime rounded-xl p-3 text-sm text-lime font-medium">{b}</div>
                ))}
              </div>
              <Link to="/services" className="inline-flex items-center gap-2 px-6 py-3 glass rounded-full text-lime border border-lime/20 text-sm font-semibold hover:bg-lime/10 transition-all">
                View Our Process <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            {/* Right — process steps */}
            <div className="space-y-4">
              {ozoneSteps.map(({ n, title, desc }) => (
                <div key={n} className="glass rounded-2xl p-5 flex gap-5 items-start hcard border border-white/6">
                  <div className="w-10 h-10 grad-lime rounded-xl flex items-center justify-center text-[#020d06] font-black text-sm shrink-0">{n}</div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{title}</h4>
                    <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── APP SECTION ── */}
      <section id="app" className="py-24 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(26,122,56,0.15),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Phone mockup */}
            <div className="flex justify-center order-2 lg:order-1">
              <div className="relative">
                <div className="w-[260px] h-[520px] glass-green rounded-[3rem] border-2 border-lime/15 overflow-hidden shadow-[0_0_60px_rgba(168,240,67,0.12)]">
                  {/* Status bar */}
                  <div className="bg-[#041a0b] h-10 flex items-center justify-center">
                    <div className="w-20 h-1 bg-white/10 rounded-full" />
                  </div>
                  {/* App content */}
                  <div className="p-4 space-y-3">
                    <div className="glass rounded-2xl p-3">
                      <div className="text-lime text-xs font-bold mb-0.5">Good Morning 👋</div>
                      <div className="text-white/40 text-[10px]">What's fresh today?</div>
                    </div>
                    {/* Search bar */}
                    <div className="glass rounded-xl p-2.5 flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-white/20" />
                      <div className="text-white/25 text-[10px]">Search fresh products...</div>
                    </div>
                    {/* Category chips */}
                    <div className="flex gap-1.5 overflow-hidden">
                      {['Veggies', 'Fruits', 'Fish', 'Meat'].map(c => (
                        <span key={c} className="shrink-0 px-2.5 py-1 bg-lime/10 text-lime text-[9px] font-bold rounded-full border border-lime/20">{c}</span>
                      ))}
                    </div>
                    {/* Product grid */}
                    <div className="grid grid-cols-2 gap-2">
                      {[['🥦', '₹45', 'Broccoli'], ['🍅', '₹30', 'Tomatoes'], ['🐟', '₹280', 'Pearl Spot'], ['🥩', '₹340', 'Chicken']].map(([e, p, n]) => (
                        <div key={n} className="glass rounded-xl p-2.5">
                          <div className="text-2xl mb-1.5">{e}</div>
                          <div className="text-white text-[10px] font-semibold">{n}</div>
                          <div className="text-lime text-[10px] font-bold mt-0.5">{p}</div>
                        </div>
                      ))}
                    </div>
                    {/* Order tracking */}
                    <div className="glass-lime rounded-xl p-3">
                      <div className="text-lime text-[10px] font-bold mb-1">Live Order Tracking →</div>
                      <div className="flex gap-1">
                        {['Confirmed', 'Packed', 'Out for Delivery'].map((s, i) => (
                          <div key={s} className={`flex-1 h-1 rounded-full ${i < 2 ? 'bg-lime' : 'bg-white/15'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Floating badges */}
                <div className="absolute -right-6 top-16 glass-lime rounded-2xl px-3 py-2 shadow-lg">
                  <div className="text-lime text-[10px] font-bold">Ozone Washed ✓</div>
                </div>
                <div className="absolute -left-8 bottom-20 glass rounded-2xl px-3 py-2 shadow-lg">
                  <div className="text-white/70 text-[10px]">⭐ 4.8 Rating</div>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="order-1 lg:order-2">
              <div className="badge mb-5">Mobile App</div>
              <h2 className="text-4xl font-black text-white mb-4 leading-tight">
                The <span className="text-lime">Growva App</span><br />Experience
              </h2>
              <div className="divider" />
              <p className="text-white/45 leading-relaxed mb-8">
                A beautifully designed app that brings Kerala's freshest produce to your fingertips — order, track, and reorder in seconds.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  ['📍', 'Location-based shopping'],
                  ['🏷️', 'Offers & discounts'],
                  ['🔍', 'Product search'],
                  ['📦', '184+ fresh products'],
                  ['🔄', 'Easy reorder'],
                  ['🚚', 'Live order tracking'],
                ].map(([e, t]) => (
                  <div key={t} className="flex items-center gap-2.5 text-white/60 text-sm">
                    <span>{e}</span>{t}
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <a href="https://play.google.com/store/apps/details?id=app.growvagreen.store" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 px-6 py-3.5 grad-lime rounded-full text-[#020d06] font-bold text-sm hover:shadow-[0_0_30px_rgba(168,240,67,0.4)] transition-all">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76a2 2 0 0 0 2.07-.15l11.46-6.62-2.5-2.5-11.03 9.27zM.5 1.02A2 2 0 0 0 0 2.37v19.26c0 .54.19 1.03.5 1.35l.07.07 10.79-10.79v-.25L.57.95.5 1.02zm15.69 11.94-3.6-3.6L1.87.59A2 2 0 0 1 3.18.44l13.01 7.51-1 5.01zm3.56-2.06-2.56-1.48 2.56-2.56 2.88 1.66a2 2 0 0 1 0 3.47l-2.88 1.66-2.56-2.56 2.56-1.19z"/></svg>
                  Google Play
                </a>
                <a href="https://apps.apple.com/in/app/growva/id6766032950" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 px-6 py-3.5 glass rounded-full text-white font-bold text-sm hover:border-lime/30 hover:text-lime transition-all border border-white/15">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  App Store
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST SECTION ── */}
      <section className="py-20 bg-dark-2">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lime text-xs font-bold tracking-[0.2em] uppercase mb-4">Our Promise</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            "Food you can trust.<br />
            <span className="text-lime">That's Growva."</span>
          </h2>
          <p className="text-white/35 text-base max-w-xl mx-auto mb-12">
            Every product on our platform is ozone-washed, FSSAI compliant, and delivered with full transparency on how it was handled.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '🌿', label: 'Chemical-Free Wash' },
              { icon: '✅', label: 'FSSAI Compliant' },
              { icon: '❄️', label: 'Cold Chain Delivery' },
              { icon: '⭐', label: 'Quality Guaranteed' },
            ].map(({ icon, label }) => (
              <div key={label} className="glass rounded-2xl p-5 border border-white/6">
                <div className="text-3xl mb-2">{icon}</div>
                <div className="text-white/60 text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_50%_50%,rgba(168,240,67,0.06),transparent)]" />
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Ready to eat fresher?</h2>
          <p className="text-white/40 mb-8">Join Kerala families who trust Growva Green for daily fresh food delivery.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="px-8 py-4 grad-lime rounded-full text-[#020d06] font-bold text-sm hover:shadow-[0_0_30px_rgba(168,240,67,0.4)] transition-all">
              Browse Products
            </Link>
            <Link to="/contact" className="px-8 py-4 glass rounded-full text-white font-semibold text-sm hover:border-lime/30 hover:text-lime transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
