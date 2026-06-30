import { Eye, Target, TrendingUp, Users, Leaf, Heart, CheckCircle } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const values = [
  { icon: Leaf, title: 'Freshness', desc: 'We never compromise — every product is handled at peak freshness from harvest to doorstep.' },
  { icon: Heart, title: 'Care', desc: 'Every order is packed with personal care. Your family\'s health is our responsibility.' },
  { icon: Users, title: 'Community', desc: 'We empower local Kerala farmers, creating a stronger regional food economy.' },
  { icon: CheckCircle, title: 'Integrity', desc: 'Honest pricing, transparent sourcing, FSSAI compliance — always.' },
]

const goals = [
  'Expand delivery to every district in Kerala',
  'Onboard 500+ local farmers onto our platform',
  'Launch subscription-based fresh grocery plans',
  'Introduce AI-powered personalised shopping',
  'Build a zero-waste supply chain',
  'Achieve next-day delivery coverage statewide',
]

const timeline = [
  { year: '2025', title: 'Founded', desc: 'Growva Green Private Limited incorporated in Kerala with CIN U46300KL2025PTC098491.' },
  { year: '2025', title: 'Platform Launch', desc: 'Launched our mobile app and ozone-wash facility in Kaduthuruthy, Kottayam.' },
  { year: '2025+', title: 'Scaling Kerala', desc: 'Expanding fresh food delivery across Kerala with 184+ products and growing.' },
]

export default function About() {
  return (
    <div className="bg-dark overflow-hidden">

      {/* Hero */}
      <section className="grad-hero pt-[70px] pb-24 relative overflow-hidden noise">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(26,122,56,0.3),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center py-20">
          <div className="badge mb-5 mx-auto">Our Story</div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 text-glow">
            We Are <span className="text-lime">Growva Green</span>
          </h1>
          <p className="text-white/45 text-lg max-w-2xl mx-auto leading-relaxed">
            A Kerala-based food-tech company on a mission to make fresh, safe, and ozone-washed food accessible to every household.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="badge mb-5">Why We Started</div>
              <h2 className="text-4xl font-black text-white mb-4 leading-tight">
                The Problem We Set Out<br />to <span className="text-lime">Solve</span>
              </h2>
              <div className="divider" />
              <p className="text-white/50 leading-relaxed mb-5 text-base">
                Fresh produce often looks perfect but carries hidden pesticide residues. Families deserve a safer balance between convenience and health.
              </p>
              <p className="text-white/50 leading-relaxed text-base">
                Growva was created to bring ozone-washed, clean, and ready-to-use fruits, vegetables, meat, and fish directly to your kitchen — with full transparency on how your food is handled.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: '🌱', label: 'Local Farmers', sub: 'Partnered growers' },
                { emoji: '🔬', label: 'Ozone Tech', sub: 'Chemical-free wash' },
                { emoji: '📱', label: 'Digital App', sub: 'Easy ordering' },
                { emoji: '✅', label: 'FSSAI', sub: 'Fully compliant' },
              ].map(({ emoji, label, sub }) => (
                <div key={label} className="glass rounded-2xl p-5 text-center hcard border border-white/6">
                  <div className="text-4xl mb-3">{emoji}</div>
                  <div className="text-white font-semibold text-sm">{label}</div>
                  <div className="text-white/35 text-xs mt-1">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Direction" title="Vision & Mission" />
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="glass-green rounded-3xl p-8 hcard border border-lime/10">
              <div className="w-14 h-14 grad-lime rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-[#020d06]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Our Vision</h3>
              <p className="text-white/45 leading-relaxed">
                To make safe and fresh food accessible through technology — reaching every household in Kerala with produce that is clean, traceable, and trustworthy.
              </p>
            </div>
            <div className="glass rounded-3xl p-8 hcard border border-white/6">
              <div className="w-14 h-14 grad-lime rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-[#020d06]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Our Mission</h3>
              <p className="text-white/45 leading-relaxed">
                Deliver trusted quality products with better hygiene, transparency, and convenience — while supporting local farmers and setting a new standard for food safety in Kerala.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-dark-2">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Our Journey" title="From Idea to Impact" />
          <div className="relative">
            <div className="absolute left-[50px] top-0 bottom-0 w-px bg-gradient-to-b from-lime/30 via-lime/10 to-transparent" />
            <div className="space-y-6">
              {timeline.map(({ year, title, desc }, i) => (
                <div key={i} className="flex gap-6 items-start fade-up" style={{ animationDelay: `${i * 0.15}s` }}>
                  <div className="w-[100px] shrink-0 text-right">
                    <span className="text-lime font-black text-sm">{year}</span>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[30px] top-2 w-3 h-3 rounded-full grad-lime" />
                  </div>
                  <div className="glass rounded-2xl p-5 flex-1 hcard border border-white/6">
                    <h4 className="text-white font-bold mb-1">{title}</h4>
                    <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="What We Stand For" title="Our Core Values" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass rounded-2xl p-6 text-center hcard border border-white/6">
                <div className="w-12 h-12 grad-lime rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5 text-[#020d06]" />
                </div>
                <h3 className="text-white font-bold mb-2">{title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="py-24 bg-dark-2">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Looking Ahead" title="Our Future Goals" subtitle="We're building the most trusted fresh food platform in Kerala." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {goals.map((goal, i) => (
              <div key={i} className="glass-lime rounded-xl p-4 flex items-start gap-3 hcard border border-lime/10">
                <div className="w-6 h-6 grad-lime rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <TrendingUp className="w-3 h-3 text-[#020d06]" />
                </div>
                <p className="text-white/70 text-sm leading-relaxed">{goal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info Card */}
      <section className="py-20 bg-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Legal Info" title="Company Information" />
          <div className="glass-green rounded-3xl p-8 border border-lime/10 glow-green">
            <div className="grid sm:grid-cols-2 gap-5 text-sm">
              {[
                ['Legal Entity', 'Growva Green Private Limited'],
                ['CIN', 'U46300KL2025PTC098491'],
                ['GSTIN', '32AAMCG5094K1Z8'],
                ['Support', 'support@growvagreen.in', 'mailto:support@growvagreen.in'],
                ['Grievance', 'akshay@growvagreen.in', 'mailto:akshay@growvagreen.in'],
              ].map(([label, val, href]) => (
                <div key={label} className="glass rounded-xl p-4">
                  <div className="text-white/35 text-xs uppercase tracking-wider mb-1">{label}</div>
                  {href ? (
                    <a href={href} className="text-white font-medium break-all hover:text-lime transition-colors">{val}</a>
                  ) : (
                    <div className="text-white font-medium break-all">{val}</div>
                  )}
                </div>
              ))}
              <div className="glass rounded-xl p-4 sm:col-span-2">
                <div className="text-white/35 text-xs uppercase tracking-wider mb-1">Registered Address</div>
                <a href="https://maps.app.goo.gl/CtATJyjKGjptFxLG8?g_st=aw" target="_blank" rel="noopener noreferrer" className="text-white font-medium hover:text-lime transition-colors">4/369 Kocheril Vadakkekarayil, Vaikom, Kaduthuruthy, Kottayam, Kerala – 686604</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
