import { Smartphone, CreditCard, MapPin, RefreshCw, Bell, Truck, ShieldCheck, Package, CheckCircle } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const platformFeatures = [
  { icon: Smartphone, label: 'Product Browsing', desc: 'Browse 184+ fresh products across 6 categories with detailed info, images, and freshness indicators.' },
  { icon: Package, label: 'Smart Cart', desc: 'Add to cart, build wishlists, and save your favourite items for quick reorders.' },
  { icon: CreditCard, label: 'Easy Checkout', desc: 'Secure checkout with UPI, cards, net banking, and cash on delivery.' },
  { icon: MapPin, label: 'Live Tracking', desc: 'Track your order in real-time from our facility to your doorstep.' },
  { icon: RefreshCw, label: 'Quick Reorder', desc: 'One-tap reorder from your order history — never run out of your favourites.' },
  { icon: Bell, label: 'Smart Alerts', desc: 'Instant notifications for order updates, exclusive deals, and restocked items.' },
]

const deliveryFeatures = [
  { emoji: '🧊', title: 'Cold Chain Logistics', desc: 'Temperature-controlled packaging and delivery vehicles ensure meat, fish, and fresh produce maintain freshness from our facility to your door.' },
  { emoji: '🛡️', title: 'Safe Handling', desc: 'All products are handled by trained staff following strict FSSAI hygiene protocols — gloves, clean tools, food-safe packaging.' },
  { emoji: '⚡', title: 'Fast Delivery', desc: 'Optimised delivery routes ensure your fresh order arrives quickly without compromising quality.' },
  { emoji: '♻️', title: 'Quality on Arrival', desc: 'If any product doesn\'t meet freshness standards on delivery, we replace it. No questions asked.' },
]

const steps = [
  { n: '01', title: 'Browse & Select', desc: 'Open the app, explore categories, and add fresh products to your cart.' },
  { n: '02', title: 'Place & Pay', desc: 'Review your cart, choose delivery slot, and pay securely via your preferred method.' },
  { n: '03', title: 'We Pack Fresh', desc: 'Our team picks, ozone-washes (if applicable), and vacuum-seals your order.' },
  { n: '04', title: 'Door Delivery', desc: 'Cold-chain delivery brings your order fresh to your doorstep.' },
]

export default function Services() {
  return (
    <div className="bg-dark overflow-hidden">
      {/* Hero */}
      <section className="grad-hero pt-[70px] pb-24 relative noise">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(26,122,56,0.3),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center py-20">
          <div className="badge mb-5 mx-auto">Our Services</div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 text-glow">
            Everything Fresh.<br /><span className="text-lime">Everything Delivered.</span>
          </h1>
          <p className="text-white/45 text-lg max-w-xl mx-auto">
            A complete digital grocery platform — from ozone-washed farm produce to your kitchen, powered by technology.
          </p>
        </div>
      </section>

      {/* Online Platform */}
      <section className="py-24 bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Online Grocery Platform" title="Shop Smarter. Live Fresher." subtitle="A beautifully designed app that makes grocery shopping effortless." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {platformFeatures.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="glass rounded-2xl p-6 hcard border border-white/6 flex gap-4">
                <div className="w-12 h-12 grad-lime rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#020d06]" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1.5">{label}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="How It Works" title="From App to Doorstep in 4 Steps" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ n, title, desc }, i) => (
              <div key={n} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-7 left-[calc(50%+28px)] right-0 h-px bg-gradient-to-r from-lime/30 to-transparent" />
                )}
                <div className="text-center">
                  <div className="w-14 h-14 grad-lime rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#020d06] font-black shadow-[0_0_20px_rgba(168,240,67,0.3)]">
                    {n}
                  </div>
                  <h3 className="text-white font-bold mb-2">{title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fresh Delivery */}
      <section className="py-24 bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Fresh Delivery" title="Delivered Safe. Delivered Fresh." subtitle="Our delivery process is engineered to maintain freshness at every step." />
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {deliveryFeatures.map(({ emoji, title, desc }) => (
              <div key={title} className="glass-green rounded-2xl p-6 hcard border border-lime/8">
                <div className="text-4xl mb-4">{emoji}</div>
                <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Convenience */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="badge mb-5">Digital Convenience</div>
              <h2 className="text-4xl font-black text-white mb-4 leading-tight">
                Your Entire Fresh Market<br /><span className="text-lime">In Your Pocket</span>
              </h2>
              <div className="divider" />
              <p className="text-white/45 leading-relaxed mb-8 text-base">
                No more crowded markets. No more guessing freshness. Growva's digital platform gives you control, visibility, and convenience — all in one app.
              </p>
              <div className="space-y-3">
                {[
                  'Online payments via UPI, cards & wallets',
                  'Real-time order tracking with live status',
                  'Push notifications for order & offers',
                  'Order history & one-tap reorder',
                  'Wishlist & favourites management',
                  '24/7 order placement — anytime, anywhere',
                ].map(f => (
                  <div key={f} className="flex items-center gap-3 text-white/60 text-sm">
                    <CheckCircle className="w-4 h-4 text-lime shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-green rounded-3xl p-8 border border-lime/10">
              <div className="text-center mb-6">
                <div className="text-6xl mb-3">📱</div>
                <h3 className="text-white font-bold text-xl">The Growva App</h3>
                <p className="text-white/40 text-sm mt-1">Available on Android</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['🛒', 'Easy Shopping'],
                  ['🔍', 'Product Search'],
                  ['❤️', 'Wishlist'],
                  ['📦', 'Track Orders'],
                  ['💳', 'Digital Pay'],
                  ['🔔', 'Smart Alerts'],
                ].map(([e, t]) => (
                  <div key={t} className="glass rounded-xl p-3 flex items-center gap-2.5">
                    <span className="text-xl">{e}</span>
                    <span className="text-white/60 text-xs font-medium">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="py-16 bg-dark-2">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white mb-10">Our Service Promise</h2>
          <div className="grid grid-cols-3 gap-5">
            {[
              { v: '100%', l: 'Freshness Guaranteed' },
              { v: 'FSSAI', l: 'Food Safety Certified' },
              { v: '24/7', l: 'App Available' },
            ].map(({ v, l }) => (
              <div key={l} className="glass-green rounded-2xl p-6 border border-lime/10">
                <div className="text-3xl font-black text-lime mb-1">{v}</div>
                <div className="text-white/45 text-sm">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
