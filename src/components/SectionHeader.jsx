export default function SectionHeader({ badge, title, subtitle, center = true }) {
  return (
    <div className={`max-w-2xl mb-14 ${center ? 'mx-auto text-center' : ''}`}>
      {badge && <div className="badge mb-4">{badge}</div>}
      <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">{title}</h2>
      {subtitle && <p className="text-white/45 text-base leading-relaxed">{subtitle}</p>}
    </div>
  )
}
