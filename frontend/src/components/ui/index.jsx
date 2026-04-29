// ── Spinner ──────────────────────────────────────────────────────
export function Spinner({ size = 20, color = '#FF7A00' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="animate-spin">
      <circle cx="12" cy="12" r="10" stroke={color} strokeOpacity=".25" strokeWidth="3" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

// ── OrangeButton ─────────────────────────────────────────────────
export function OrangeBtn({ children, onClick, loading, disabled, type = 'button', className = '', icon }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold text-white text-sm transition-all active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
      style={{ background: 'linear-gradient(135deg,#FF8C1A,#FF7A00)', boxShadow: '0 6px 22px rgba(255,122,0,.35)' }}
    >
      {loading ? <Spinner size={18} color="#fff" /> : <>
        {children}
        {icon && <span className="ml-1">{icon}</span>}
      </>}
    </button>
  )
}

// ── GhostBtn ──────────────────────────────────────────────────────
export function GhostBtn({ children, onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2.5 rounded-xl font-semibold text-sm border transition-all hover:bg-orange-50 ${className}`}
      style={{ color: '#FF7A00', borderColor: '#FFCBA4' }}
    >
      {children}
    </button>
  )
}

// ── Card ─────────────────────────────────────────────────────────
export function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-gray-100 ${hover ? 'card-hover cursor-pointer' : ''} ${className}`}
      style={{ boxShadow: '0 2px 12px rgba(0,0,0,.05)' }}
    >
      {children}
    </div>
  )
}

// ── Badge ─────────────────────────────────────────────────────────
export function Badge({ children, color = '#FF7A00', bg }) {
  return (
    <span
      className="px-2.5 py-0.5 rounded-full text-xs font-bold"
      style={{ color, background: bg || color + '18' }}
    >
      {children}
    </span>
  )
}

// ── Stat Card ─────────────────────────────────────────────────────
export function StatCard({ label, value, sub, color = '#FF7A00', icon }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</span>
        {icon && <span className="text-lg">{icon}</span>}
      </div>
      <div className="text-3xl font-display font-bold mb-1" style={{ color }}>{value}</div>
      {sub && <div className="text-xs text-slate-400">{sub}</div>}
    </Card>
  )
}

// ── Alert ─────────────────────────────────────────────────────────
export function Alert({ type = 'error', message, onClose }) {
  if (!message) return null
  const styles = {
    error:   { bg: '#FEF2F2', border: '#FECACA', text: '#DC2626', icon: '⚠' },
    success: { bg: '#F0FDF4', border: '#BBF7D0', text: '#16A34A', icon: '✓' },
    info:    { bg: '#EFF6FF', border: '#BFDBFE', text: '#2563EB', icon: 'ℹ' },
  }
  const s = styles[type]
  return (
    <div className="flex items-start gap-3 rounded-2xl p-4 mb-5 relative"
      style={{ background: s.bg, border: `1px solid ${s.border}` }}>
      <span className="text-lg flex-shrink-0 mt-0.5">{s.icon}</span>
      <p className="flex-1 text-sm leading-relaxed" style={{ color: s.text }}>{message}</p>
      {onClose && (
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 flex-shrink-0 text-lg leading-none">×</button>
      )}
    </div>
  )
}

// ── ProgressBar ───────────────────────────────────────────────────
export function ProgressBar({ value, color = '#FF7A00', height = 6 }) {
  return (
    <div className="rounded-full bg-slate-100" style={{ height }}>
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: color }} />
    </div>
  )
}

// ── Section Header ────────────────────────────────────────────────
export function SectionHeader({ tag, title, subtitle, center = false }) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      {tag && (
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-4 ${center ? '' : ''}`}
          style={{ background: '#FFF3E8', color: '#C85C00' }}>
          ✦ {tag}
        </div>
      )}
      <h2 className="font-display font-extrabold text-slate-900 leading-tight mb-3"
        style={{ fontSize: '2.4rem', letterSpacing: '-0.02em' }}>
        {title}
      </h2>
      {subtitle && <p className={`text-slate-500 text-base ${center ? 'max-w-lg mx-auto' : 'max-w-xl'}`}>{subtitle}</p>}
    </div>
  )
}
