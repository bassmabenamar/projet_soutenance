import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { BookOpen, KeyRound, QrCode, HelpCircle, ArrowRight, Info, MonitorOff, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { Spinner } from '../../components/ui'

export default function LoginPage() {
  const [code, setCode] = useState('')
  const { login, loading, error, clearError } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/dashboard'

  const handleInput = (e) => {
    let raw = e.target.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase()
    let f = raw
    if (raw.length > 2)  f = raw.slice(0,2) + '-' + raw.slice(2)
    if (raw.length > 6)  f = f.slice(0,7)  + '-' + raw.slice(6)
    if (raw.length > 10) f = f.slice(0,12) + '-' + raw.slice(10)
    setCode(f.slice(0,15))
    clearError()
  }

  const handleActivate = async () => {
    const result = await login(code)
    if (result.success) {
      navigate(result.role === 'admin' ? '/admin' : from, { replace: true })
    }
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FDF6EF' }}>
      <div className="flex-1 flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">

          {/* Logo */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center or-glow"
                style={{ background: '#FF7A00' }}>
                <BookOpen size={26} className="text-white" strokeWidth={2} />
              </div>
              <h1 className="font-display font-extrabold leading-tight"
                style={{ fontSize: '2rem', color: '#0F172A', letterSpacing: '-0.02em' }}>
                CodeBook<br />Academy
              </h1>
            </div>
            <p className="text-base text-slate-500 leading-relaxed">
              Welcome back. Enter your code to continue learning.
            </p>
          </div>

          {/* Error alert */}
          {error && (
            <div className="flex items-start gap-3 rounded-2xl p-4 mb-5 relative"
              style={{ background: '#FEF2F2', border: '1px solid #FECACA' }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: '#FEE2E2' }}>
                <MonitorOff size={16} className="text-red-600" />
              </div>
              <div className="flex-1 pr-6">
                <p className="font-bold text-sm text-red-600 mb-1">
                  {error.code === 'DEVICE_LIMIT' ? 'Maximum authorized devices reached' : 'Access denied'}
                </p>
                <p className="text-sm text-red-800 leading-relaxed">{error.message}</p>
              </div>
              <button onClick={clearError}
                className="absolute top-3 right-3 text-red-400 hover:text-red-600 text-lg leading-none">
                <X size={16} />
              </button>
            </div>
          )}

          {/* Card */}
          <div className="bg-white rounded-3xl p-6 mb-4"
            style={{ border: '1px solid #F1E8DF', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>

            {/* Input */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-slate-800 mb-2">Access Code</label>
              <div className="flex items-center gap-3 rounded-2xl px-4 py-3.5 transition-all"
                style={{ border: error ? '2px solid #FCA5A5' : '1.5px solid #E2E8F0', background: '#FAFAFA' }}
                tabIndex={-1}
                onFocus={e => { if (!error) { e.currentTarget.style.border = '2px solid #FF7A00'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,122,0,.1)' } }}
                onBlur={e => { if (!error) { e.currentTarget.style.border = '1.5px solid #E2E8F0'; e.currentTarget.style.boxShadow = 'none' } }}
              >
                <KeyRound size={16} className="text-orange-500 flex-shrink-0" />
                <input
                  value={code}
                  onChange={handleInput}
                  onKeyDown={e => e.key === 'Enter' && handleActivate()}
                  placeholder="CBA – XXXX – XXXX – XXX"
                  className="flex-1 bg-transparent outline-none text-sm font-mono tracking-widest placeholder:tracking-normal placeholder:font-sans placeholder:text-slate-300"
                  spellCheck={false}
                  autoComplete="off"
                  style={{ color: '#0F172A' }}
                />
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                <Info size={11} className="text-slate-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-slate-400">Found on the inside back cover of your physical book.</p>
              </div>
            </div>

            {/* Activate button */}
            <button
              onClick={handleActivate}
              disabled={loading || !code.trim()}
              className="w-full py-4 rounded-2xl text-white font-bold text-base flex items-center justify-center gap-2 transition-all active:scale-[.98] disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg,#FF8C1A,#FF7A00)', boxShadow: '0 6px 22px rgba(255,122,0,.35)' }}
            >
              {loading ? <Spinner size={20} color="#fff" /> : <>Activate Access <ArrowRight size={18} /></>}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-slate-100" />
              <span className="text-xs font-bold tracking-widest text-slate-400" style={{ letterSpacing: '0.12em' }}>
                OR USE MOBILE DEVICE
              </span>
              <div className="flex-1 h-px bg-slate-100" />
            </div>

            {/* QR Scan */}
            <button
              className="w-full py-3.5 rounded-2xl flex items-center justify-center gap-3 font-semibold text-sm transition-all"
              style={{ border: '1.5px solid #E2E8F0', color: '#1E293B', background: '#FAFAFA' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#FFA94D'; e.currentTarget.style.background = '#FFF8F2' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.background = '#FAFAFA' }}
            >
              <QrCode size={20} className="text-orange-500" />
              Scan QR Code
            </button>
          </div>

          {/* Links */}
          <div className="flex items-center justify-between px-1 mb-6">
            <button className="flex items-center gap-1.5 text-sm font-medium text-orange-500 hover:opacity-80 transition-all">
              <HelpCircle size={14} /> Help Center
            </button>
            <button className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-all">
              Terms of Service
            </button>
          </div>

          {/* Demo codes hint */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-center">
            <p className="text-xs text-slate-400 mb-2 font-semibold uppercase tracking-widest">Demo Codes</p>
            <div className="flex gap-2 justify-center flex-wrap">
              {['CB-HTML-2024', 'CB-FULL-0042', 'CB-ADMIN-01'].map(c => (
                <button key={c} onClick={() => { setCode(c); clearError() }}
                  className="font-mono text-xs px-2.5 py-1 rounded-lg transition-all hover:bg-orange-100"
                  style={{ background: '#FFF3E8', color: '#C85C00' }}>
                  {c}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-2">CB-FULL-0099 = expired · CB-FULL-0103 = device limit</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: '#F1E8DF', borderTop: '1px solid #E8DDD5' }}>
        <div className="max-w-lg mx-auto px-6 py-5">
          <div className="flex items-center justify-center gap-2 mb-3 text-sm">
            <span className="font-bold text-slate-800">CodeBook Academy</span>
            <span className="text-slate-400">© 2025. All rights reserved.</span>
          </div>
          <div className="flex justify-center gap-5 flex-wrap">
            {['Privacy Policy','Terms of Service','Help Center','Contact'].map(l => (
              <button key={l} className="text-xs text-slate-500 hover:text-slate-800 transition-colors">{l}</button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
