import { useState } from 'react'
import { MapPin, Mail, Phone } from 'lucide-react'

const APP_LINK = 'https://play.google.com/store/apps/details?id=app.growvagreen.store'
const WHATSAPP_LINK = 'https://wa.me/919188941853'
const PHONE_NUMBER = 'tel:+919188941853'
const SHOP_MAPS_LINK = 'https://maps.app.goo.gl/2Y5Q3TCazcApcrub9?g_st=aw'
const REG_MAPS_LINK = 'https://maps.app.goo.gl/CtATJyjKGjptFxLG8?g_st=aw'
const SUPPORT_EMAIL = 'support@growvagreen.in'
const GRIEVANCE_EMAIL = 'akshay@growvagreen.in'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = e => {
    e.preventDefault()
    // Opens WhatsApp with the form details pre-filled
    const text = `*New Message from Growva Website*%0A%0A*Name:* ${form.name}%0A*Phone:* ${form.phone || 'Not provided'}%0A*Email:* ${form.email}%0A*Subject:* ${form.subject}%0A%0A*Message:*%0A${form.message}`
    window.open(`https://wa.me/919188941853?text=${text}`, '_blank')
    setSent(true)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const inputCls = "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-white/25 focus:outline-none focus:border-lime/40 transition-all"

  return (
    <div className="bg-dark overflow-hidden">

      {/* Hero */}
      <section className="grad-hero pt-[70px] pb-24 relative noise">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(26,122,56,0.3),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center py-20">
          <div className="badge mb-5 mx-auto">Get In Touch</div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-5 text-glow">
            Let's <span className="text-lime">Connect</span>
          </h1>
          <p className="text-white/45 text-lg max-w-xl mx-auto">
            Customer support, partnerships, supplier enquiries, or investor relations — we're here.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24 bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">

            {/* Left Info */}
            <div className="lg:col-span-2 space-y-5">

              {/* Contact Info */}
              <div className="glass-green rounded-2xl p-6 border border-lime/10">
                <h3 className="text-white font-bold text-lg mb-5">Contact Info</h3>
                <div className="space-y-4">

                  {/* Shop Address */}
                  <a
                    href={SHOP_MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-9 h-9 grad-lime rounded-xl flex items-center justify-center shrink-0 group-hover:shadow-[0_0_12px_rgba(168,240,67,0.4)] transition-all">
                      <MapPin className="w-4 h-4 text-[#020d06]" />
                    </div>
                    <div>
                      <p className="text-white/35 text-xs uppercase tracking-wider mb-1">Shop Location</p>
                      <p className="text-white/70 text-sm leading-relaxed group-hover:text-lime transition-colors">
                        Growva Green Shop, Kerala
                      </p>
                    </div>
                  </a>

                  {/* Registered Address */}
                  <a
                    href={REG_MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-9 h-9 glass rounded-xl flex items-center justify-center shrink-0 border border-white/10 group-hover:border-lime/30 transition-all">
                      <MapPin className="w-4 h-4 text-white/50 group-hover:text-lime transition-colors" />
                    </div>
                    <div>
                      <p className="text-white/35 text-xs uppercase tracking-wider mb-1">Registered Address</p>
                      <p className="text-white/70 text-sm leading-relaxed group-hover:text-lime transition-colors">
                        4/369 Kocheril Vadakkekarayil, Vaikom, Kaduthuruthy, Kottayam, Kerala – 686604
                      </p>
                    </div>
                  </a>

                  {/* Phone */}
                  <a href={PHONE_NUMBER} className="flex items-start gap-3 group">
                    <div className="w-9 h-9 grad-lime rounded-xl flex items-center justify-center shrink-0 group-hover:shadow-[0_0_12px_rgba(168,240,67,0.4)] transition-all">
                      <Phone className="w-4 h-4 text-[#020d06]" />
                    </div>
                    <div>
                      <p className="text-white/35 text-xs uppercase tracking-wider mb-1">Call Us</p>
                      <p className="text-white/70 text-sm group-hover:text-lime transition-colors">+91 91889 41853</p>
                    </div>
                  </a>

                  {/* WhatsApp */}
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                    <div className="w-9 h-9 bg-[#25D366]/20 border border-[#25D366]/30 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#25D366]/30 transition-all">
                      {/* WhatsApp icon */}
                      <svg className="w-4 h-4 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-white/35 text-xs uppercase tracking-wider mb-1">WhatsApp</p>
                      <p className="text-[#25D366]/80 text-sm group-hover:text-[#25D366] transition-colors">+91 91889 41853</p>
                    </div>
                  </a>

                  {/* Support Email — not a link */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 grad-lime rounded-xl flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#020d06]" />
                    </div>
                    <div>
                      <p className="text-white/35 text-xs uppercase tracking-wider mb-1">Support</p>
                      <p className="text-white/70 text-sm select-all">{SUPPORT_EMAIL}</p>
                    </div>
                  </div>

                  {/* Grievance Email — not a link */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 glass rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                      <Mail className="w-4 h-4 text-white/50" />
                    </div>
                    <div>
                      <p className="text-white/35 text-xs uppercase tracking-wider mb-1">Grievance</p>
                      <p className="text-white/70 text-sm select-all">{GRIEVANCE_EMAIL}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social — Instagram only */}
              <div className="glass rounded-2xl p-5 border border-white/6">
                <p className="text-white/40 text-xs font-bold tracking-widest uppercase mb-4">Follow Us</p>
                <a
                  href="https://www.instagram.com/growva_green?igsh=MWxiaWdlMHZ1eTAyYQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-[#833ab4]/15 via-[#fd1d1d]/15 to-[#fcb045]/15 border border-[#fd1d1d]/20 text-white/70 text-sm font-medium hover:text-white hover:border-[#fd1d1d]/40 transition-all"
                >
                  <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                  </svg>
                  <span>@growva_green</span>
                </a>
              </div>

              {/* Hours */}
              <div className="glass-green rounded-2xl p-5 border border-lime/10">
                <p className="text-lime text-xs font-bold tracking-widest uppercase mb-4">Business Hours</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-white/50">
                    <span>Monday – Sunday</span>
                    <span className="text-white font-semibold">8 AM – 9 PM</span>
                  </div>
                </div>
              </div>

              {/* Company info */}
              <div className="glass rounded-2xl p-5 border border-white/6">
                <p className="text-white/40 text-xs font-bold tracking-widest uppercase mb-4">Company</p>
                <div className="space-y-2 text-xs text-white/35">
                  <div>CIN: <span className="text-white/60">U46300KL2025PTC098491</span></div>
                  <div>GSTIN: <span className="text-white/60">32AAMCG5094K1Z8</span></div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="glass rounded-3xl p-8 border border-white/6">
                {sent ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 bg-[#25D366]/20 border border-[#25D366]/30">
                      <svg className="w-8 h-8 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">WhatsApp Opened!</h3>
                    <p className="text-white/40 text-sm mb-2">Your message has been pre-filled in WhatsApp.</p>
                    <p className="text-white/30 text-xs mb-6">Just press Send in WhatsApp to reach us.</p>
                    <button onClick={() => setSent(false)} className="px-6 py-3 grad-lime rounded-full text-[#020d06] font-bold text-sm">
                      Fill Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-white mb-2">Send Us a Message</h2>
                    <p className="text-white/30 text-xs mb-5 flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-[#25D366] shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                      Clicking Send will open WhatsApp with your message pre-filled
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-white/40 text-xs uppercase tracking-wider mb-2">Full Name *</label>
                          <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" className={inputCls} />
                        </div>
                        <div>
                          <label className="block text-white/40 text-xs uppercase tracking-wider mb-2">Phone</label>
                          <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXXXXXXX" className={inputCls} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-white/40 text-xs uppercase tracking-wider mb-2">Email Address *</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" className={inputCls} />
                      </div>
                      <div>
                        <label className="block text-white/40 text-xs uppercase tracking-wider mb-2">Subject *</label>
                        <select name="subject" value={form.subject} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl bg-[#041a0b] border border-white/10 text-white text-sm focus:outline-none focus:border-lime/40 transition-all">
                          <option value="" style={{color:'#888', background:'#041a0b'}}>Select a subject</option>
                          <option style={{color:'#e8f5ee', background:'#041a0b'}}>Customer Support</option>
                          <option style={{color:'#e8f5ee', background:'#041a0b'}}>Partnership Enquiry</option>
                          <option style={{color:'#e8f5ee', background:'#041a0b'}}>Supplier Registration</option>
                          <option style={{color:'#e8f5ee', background:'#041a0b'}}>Investor Relations</option>
                          <option style={{color:'#e8f5ee', background:'#041a0b'}}>Feedback</option>
                          <option style={{color:'#e8f5ee', background:'#041a0b'}}>Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-white/40 text-xs uppercase tracking-wider mb-2">Message *</label>
                        <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell us how we can help..." className={`${inputCls} resize-none`} />
                      </div>
                      <button type="submit" className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-bold hover:shadow-[0_0_25px_rgba(37,211,102,0.4)] transition-all bg-[#25D366] text-white">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                        Send via WhatsApp
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map — two locations */}
      <section className="pb-16 bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Find Us in Kerala</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="glass-green rounded-3xl border border-lime/10 h-56 flex flex-col items-center justify-center text-center p-6">
              <div className="text-4xl mb-3">🏪</div>
              <p className="text-white font-bold mb-1">Growva Shop</p>
              <p className="text-white/35 text-sm mb-4">Visit our store in Kerala</p>
              <a
                href={SHOP_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 grad-lime rounded-full text-[#020d06] text-sm font-bold hover:shadow-[0_0_20px_rgba(168,240,67,0.4)] transition-all"
              >
                Open in Google Maps
              </a>
            </div>
            <div className="glass rounded-3xl border border-white/6 h-56 flex flex-col items-center justify-center text-center p-6">
              <div className="text-4xl mb-3">🏢</div>
              <p className="text-white font-bold mb-1">Registered Office</p>
              <p className="text-white/35 text-sm mb-4">Kaduthuruthy, Kottayam, Kerala</p>
              <a
                href={REG_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 glass rounded-full text-lime border border-lime/20 text-sm font-bold hover:bg-lime/10 transition-all"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-16 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Quick Contact</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <a href={PHONE_NUMBER} className="glass-green rounded-2xl p-5 border border-lime/10 text-center hcard group">
              <div className="text-3xl mb-3">📞</div>
              <div className="text-white font-semibold mb-1">Call Us</div>
              <div className="text-white/45 text-sm group-hover:text-lime transition-colors">+91 91889 41853</div>
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 border border-[#25D366]/15 text-center hcard group">
              <div className="text-3xl mb-3">💬</div>
              <div className="text-white font-semibold mb-1">WhatsApp</div>
              <div className="text-[#25D366]/70 text-sm group-hover:text-[#25D366] transition-colors">+91 91889 41853</div>
            </a>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="glass rounded-2xl p-5 border border-white/6 text-center hcard group">
              <div className="text-3xl mb-3">✉️</div>
              <div className="text-white font-semibold mb-1">Email Us</div>
              <div className="text-white/45 text-sm">{SUPPORT_EMAIL}</div>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-dark-2">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Common Questions</h2>
          <div className="space-y-3">
            {[
              { q: 'What areas do you deliver to?', a: 'We currently operate across Kottayam and select districts in Kerala, with rapid expansion underway.' },
              { q: 'How fresh are your products?', a: 'All products are sourced daily, ozone-washed, and delivered the same day — never more than 24 hours old.' },
              { q: 'What is ozone washing?', a: 'An advanced chemical-free process using ozone-infused water to remove pesticide residues and surface contaminants from produce.' },
              { q: 'How do I track my order?', a: 'Live order tracking is available in the Growva app from dispatch to your doorstep.' },
            ].map(({ q, a }) => (
              <div key={q} className="glass rounded-2xl p-5 border border-white/6 hcard">
                <h4 className="text-white font-semibold mb-2 text-sm">{q}</h4>
                <p className="text-white/40 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
