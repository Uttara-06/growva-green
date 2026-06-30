import SectionHeader from '../components/SectionHeader'

const APP_LINK = 'https://play.google.com/store/apps/details?id=app.growvagreen.store'

const categories = [
  { emoji: '🥦', name: 'Vegetables', badge: 'Pesticide Free', desc: 'Farm-fresh seasonal vegetables, ozone-washed and ready to cook. Sourced daily from local Kerala farms.' },
  { emoji: '🍎', name: 'Fruits', badge: 'Ozone Washed', desc: 'Ripe, juicy fruits handpicked at peak freshness — tropical favourites and seasonal varieties.' },
  { emoji: '🐟', name: 'Fish', badge: 'Fresh & Clean', desc: "Kerala's finest fresh catch — cleaned, processed hygienically, and delivered the same day." },
  { emoji: '🥩', name: 'Meat', badge: 'Halal Certified', desc: 'Hygienically processed halal-certified meat — chicken, mutton, beef, and more. Packed fresh daily.' },
  { emoji: '🧃', name: 'Beverages', badge: 'Farm To Bottle', desc: 'Cold-pressed juices, coconut water, and farm-fresh drinks with no preservatives or additives.' },
  { emoji: '🛒', name: 'Others', badge: 'Artisan Picks', desc: 'Daily essentials, spices, dairy, and artisan picks — everything your kitchen needs, in one order.' },
]

const highlights = [
  { icon: '🌿', label: 'Chemical-Free Wash' },
  { icon: '✅', label: 'FSSAI Compliant' },
  { icon: '❄️', label: 'Cold Chain Delivery' },
  { icon: '📦', label: '184+ Products' },
]

export default function Products() {
  return (
    <div className="bg-dark overflow-hidden">

      {/* Hero */}
      <section className="grad-hero pt-[70px] pb-20 relative noise">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(26,122,56,0.3),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center py-16">
          <div className="badge mb-5 mx-auto">Fresh Marketplace</div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4 text-glow">
            <span className="text-lime">184+</span> Fresh Products
          </h1>
          <p className="text-white/45 text-lg max-w-xl mx-auto mb-8">
            Ozone-washed, FSSAI compliant, and cold-chain delivered. Every product, every day.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {highlights.map(({ icon, label }) => (
              <span key={label} className="flex items-center gap-2 px-4 py-2 glass rounded-full text-white/60 text-sm border border-white/8">
                <span>{icon}</span>{label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Categories"
            title="Six Categories. All Fresh."
            subtitle="Browse our full range on the Growva app — real-time availability, fresh stock every morning."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map(({ emoji, name, badge, desc }) => (
              <div key={name} className="glass rounded-2xl overflow-hidden hcard border border-white/6 group">
                {/* Top */}
                <div className="bg-[#072e13]/60 p-8 flex items-center gap-5">
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-300">{emoji}</span>
                  <div>
                    <h3 className="text-white font-bold text-xl mb-1">{name}</h3>
                    <span className="inline-block px-3 py-1 rounded-full bg-lime/12 text-lime text-xs font-bold border border-lime/20">
                      {badge}
                    </span>
                  </div>
                </div>
                {/* Bottom */}
                <div className="p-5">
                  <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — Download for full catalogue */}
      <section className="py-16 bg-dark-2">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-green rounded-3xl p-10 border border-lime/10 text-center">
            <div className="text-5xl mb-4">📱</div>
            <h2 className="text-2xl font-black text-white mb-3">Browse All 184+ Products on the App</h2>
            <p className="text-white/40 text-sm leading-relaxed mb-7 max-w-md mx-auto">
              Real-time availability, daily fresh stock, exclusive app-only offers, and live order tracking — all in the Growva app.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a
                href="https://play.google.com/store/apps/details?id=app.growvagreen.store"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 grad-lime rounded-full text-[#020d06] font-bold text-sm hover:shadow-[0_0_30px_rgba(168,240,67,0.5)] transition-all"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76a2 2 0 0 0 2.07-.15l11.46-6.62-2.5-2.5-11.03 9.27zM.5 1.02A2 2 0 0 0 0 2.37v19.26c0 .54.19 1.03.5 1.35l.07.07 10.79-10.79v-.25L.57.95.5 1.02zm15.69 11.94-3.6-3.6L1.87.59A2 2 0 0 1 3.18.44l13.01 7.51-1 5.01zm3.56-2.06-2.56-1.48 2.56-2.56 2.88 1.66a2 2 0 0 1 0 3.47l-2.88 1.66-2.56-2.56 2.56-1.19z"/></svg>
                Download on Google Play
              </a>
              <a
                href="https://apps.apple.com/in/app/growva/id6766032950"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 glass rounded-full text-white font-bold text-sm hover:border-lime/30 hover:text-lime transition-all border border-white/15"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                Download on App Store
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quality promise */}
      <section className="py-16 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Our Standards" title="Every Category. Same Promise." subtitle="Regardless of what you order, Growva's quality standards never change." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { emoji: '🔬', title: 'Ozone Washed', desc: 'Fruits and vegetables go through ozone treatment to remove pesticides and surface contaminants.' },
              { emoji: '🧊', title: 'Cold Chain', desc: 'Meat, fish, and perishables are handled and delivered under temperature-controlled conditions.' },
              { emoji: '🏷️', title: 'FSSAI Certified', desc: 'All products are handled in compliance with FSSAI food safety regulations.' },
              { emoji: '📋', title: 'Daily Sourcing', desc: 'Fresh stock is sourced every morning — never stored overnight, always same-day fresh.' },
            ].map(({ emoji, title, desc }) => (
              <div key={title} className="glass rounded-2xl p-6 hcard border border-white/6 text-center">
                <div className="text-4xl mb-4">{emoji}</div>
                <h3 className="text-white font-bold mb-2">{title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
