import { useNavigate } from 'react-router-dom'
import { ArrowRight, CheckCircle, Play, BookOpen, Zap, Shield, Monitor, Star } from 'lucide-react'

const QR_PATTERN = [1,1,1,0,1,1,0,1,0,1,1,0,1,0,0,1,0,1,0,1,1,0,1,0,1,0,1,0,1,1,1,1,1,0,1,1,0,0,1,0,0,0,0,1,0,0,1,1,0,1,1,1,0,0,1,0,1,0,1,1,0,1,0,1,0,1,0,1,0,0,1,0,1,1,1,0,1,1,1,0,0,1,0,0,1,1,0,0,1,1,1,1,1,0,0,1,1,0,1,0]

const FEATURES = [
  { icon: Shield,  color:'#FF7A00', bg:'#FFF3E8', title:'Secure QR Access',    desc:'Each notebook contains a unique QR code and access code linked to your personal account.' },
  { icon: Monitor, color:'#3B82F6', bg:'#EFF6FF', title:'3-Device Limit',       desc:'Your code works on up to 3 devices simultaneously — phone, laptop, and tablet.' },
  { icon: Zap,     color:'#CA8A04', bg:'#FFFDE8', title:'Interactive Learning', desc:'Live code editor, instant quizzes, practical TP exercises, and mini-projects.' },
  { icon: BookOpen,color:'#E11D48', bg:'#FFF1F2', title:'Books + QCM + TP',    desc:'Downloadable PDFs, self-assessment quizzes, and hands-on practical exercises.' },
]

const STEPS = [
  { n:'01', title:'Buy Notebook',  desc:'Order online or from partner stores. Your unique code is printed inside.' },
  { n:'02', title:'Scan QR Code',  desc:'Point your camera at the back cover QR code — lands straight on the platform.' },
  { n:'03', title:'Enter Code',    desc:'Type the access code from the inside front cover to activate instantly.' },
  { n:'04', title:'Start Learning',desc:'Full access to 4 courses, quizzes, code lab, PDF books, and your dashboard.' },
]

const TRACKS = [
  { emoji:'🌐', name:'HTML5 Fundamentals',  tag:'HTML',       color:'#E44D26', bg:'#FFF4F0', border:'#FFCDB8', lessons:12, bar:85 },
  { emoji:'🎨', name:'CSS3 Mastery',         tag:'CSS',        color:'#264DE4', bg:'#EEF0FF', border:'#C5D3FF', lessons:15, bar:72 },
  { emoji:'🅱️', name:'Bootstrap 5',          tag:'Bootstrap',  color:'#7952B3', bg:'#F5F0FF', border:'#D5C5F8', lessons:10, bar:60 },
  { emoji:'⚡', name:'JavaScript ES6+',      tag:'JS',         color:'#B8A000', bg:'#FFFDE8', border:'#FFE999', lessons:18, bar:90 },
]

const TESTIMONIALS = [
  { stars:5, text:'The QR system is genius — I was coding 5 minutes after unboxing. The live code lab is exactly what I needed.', name:'Ahmed Mansouri', role:'Student, ENSA Tétouan', av:'AM', color:'#FF7A00' },
  { stars:5, text:'I use it on my phone, laptop and tablet with the same code. The instant quiz feedback helps me learn faster.', name:'Sara Belmahi', role:'Student, FSTT Tanger', av:'SB', color:'#3B82F6' },
  { stars:5, text:'The mini-projects helped me build a real portfolio. I got my internship by showing what I built in the JS module.', name:'Yassine Karimi', role:'Intern, TechHouse Maroc', av:'YK', color:'#7952B3' },
]

function NavBar({ onLogin }) {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-orange-100">
      <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center or-glow" style={{ background:'#FF7A00' }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <span className="font-display font-bold text-base text-slate-900">
            CodeBook <span style={{ color:'#FF7A00' }}>Academy</span>
          </span>
        </div>
        <nav className="flex items-center gap-1">
          {['Features','How It Works','Tracks','Testimonials'].map(l => (
            <button key={l} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-orange-50 hover:text-slate-900 transition-all">{l}</button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={onLogin}
            className="px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 or-glow"
            style={{ background:'#FF7A00' }}>
            Buy Notebook
          </button>
          <button onClick={onLogin}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-orange-50 border"
            style={{ color:'#FF7A00', borderColor:'#FFCBA4' }}>
            Access Platform
          </button>
        </div>
      </div>
    </header>
  )
}

function NotebookVisual() {
  return (
    <div className="relative anim-float" style={{ width:340, height:420, flexShrink:0 }}>
      <div className="absolute inset-0 rounded-3xl overflow-hidden"
        style={{ background:'linear-gradient(145deg,#1E293B,#0F172A)', boxShadow:'-8px 0 20px rgba(0,0,0,.2),8px 0 16px rgba(0,0,0,.1),0 16px 48px rgba(0,0,0,.25)' }}>
        <div className="absolute left-0 top-0 bottom-0 w-4" style={{ background:'linear-gradient(180deg,#FF9A3C,#FF7A00)' }} />
        <div className="absolute inset-0 flex flex-col justify-center px-10 gap-3 opacity-10">
          {[90,75,85,65,80,70,88,60].map((w,i) => (
            <div key={i} className="bg-white rounded-full" style={{ height:'1.5px', width:`${w}%` }} />
          ))}
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <div className="text-xs font-mono font-bold tracking-widest" style={{ color:'rgba(255,122,0,.85)', letterSpacing:'.2em' }}>CODEBOOK ACADEMY</div>
          <div className="bg-white rounded-lg p-1.5" style={{ width:72, height:72, display:'grid', gridTemplateColumns:'repeat(10,1fr)', gap:'1px' }}>
            {QR_PATTERN.map((c,i) => <div key={i} style={{ background:c?'#0F172A':'transparent', borderRadius:'1px' }} />)}
          </div>
          <div className="scan-line absolute left-4 right-4 h-0.5" style={{ background:'linear-gradient(90deg,transparent,#FF7A00 30%,#FF7A00 70%,transparent)' }} />
          <div className="text-xs font-mono" style={{ color:'rgba(255,255,255,.3)' }}>CB-2025-XXXX</div>
        </div>
        <div className="absolute bottom-5 left-7 right-7 flex gap-2">
          {[['HTML','#E44D26','#FFF4F0'],['CSS','#264DE4','#EEF0FF'],['BS','#7952B3','#F5F0FF'],['JS','#B8A000','#FFFDE8']].map(([t,c,bg]) => (
            <div key={t} className="flex-1 text-center py-1 rounded-lg font-bold" style={{ color:c, background:bg, fontSize:'10px' }}>{t}</div>
          ))}
        </div>
      </div>
      {/* Floating cards */}
      <div className="absolute -right-16 top-10 bg-white rounded-2xl px-4 py-3 shadow-lg border border-orange-100" style={{ boxShadow:'0 8px 24px rgba(255,122,0,.15)' }}>
        <div className="text-xs font-bold text-slate-900">5,000+ Students</div>
        <div className="text-xs text-slate-400">Worldwide</div>
        <div className="flex gap-1 mt-1.5">
          {['#FF7A00','#3B82F6','#7952B3'].map(c => <div key={c} className="w-5 h-5 rounded-full border-2 border-white" style={{ background:c }} />)}
        </div>
      </div>
      <div className="absolute -left-14 bottom-16 bg-white rounded-2xl px-4 py-2.5 shadow-lg" style={{ boxShadow:'0 8px 24px rgba(0,0,0,.1)' }}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl flex items-center justify-center text-sm" style={{ background:'#FFF3E8' }}>⚡</div>
          <div>
            <div className="text-xs font-bold text-slate-900">Instant Access</div>
            <div className="text-xs text-slate-400">Scan & learn</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LandingPage() {
  const navigate = useNavigate()
  const onLogin = () => navigate('/login')

  return (
    <div style={{ background:'#FDFAF6' }}>
      <NavBar onLogin={onLogin} />

      {/* ── HERO ── */}
      <section className="max-w-6xl mx-auto px-8 py-20">
        <div className="flex items-center gap-16">
          <div className="flex-1 max-w-xl">
            <div className="anim-fade-up anim-delay-1 mb-5">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border"
                style={{ background:'#FFF3E8', borderColor:'#FFCBA4', color:'#C85C00' }}>
                <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background:'#FF7A00' }} />
                THE FUTURE OF LEARNING
              </div>
            </div>
            <h1 className="font-display font-extrabold leading-none mb-5 anim-fade-up anim-delay-2"
              style={{ fontSize:'3.6rem', color:'#0F172A', letterSpacing:'-0.03em', lineHeight:'1.06' }}>
              Learn Front-End{' '}
              <span style={{ color:'#FF7A00' }}>Development</span>{' '}
              Smarter
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed mb-7 anim-fade-up anim-delay-3" style={{ maxWidth:460 }}>
              Buy the physical notebook. Scan the QR code. Enter your unique access code. Unlock HTML, CSS, Bootstrap & JavaScript — instantly.
            </p>
            <ul className="space-y-2 mb-8 anim-fade-up anim-delay-3">
              {['No registration required','Works on up to 3 devices','Instant activation after scan'].map(p => (
                <li key={p} className="flex items-center gap-2.5">
                  <CheckCircle size={15} style={{ color:'#FF7A00', flexShrink:0 }} />
                  <span className="text-sm text-slate-600">{p}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4 anim-fade-up anim-delay-4">
              <button onClick={onLogin}
                className="px-8 py-4 rounded-2xl text-sm font-bold text-white flex items-center gap-2 transition-all hover:opacity-90"
                style={{ background:'linear-gradient(135deg,#FF7A00,#FF9A3C)', boxShadow:'0 8px 28px rgba(255,122,0,.40)' }}>
                Buy Notebook <ArrowRight size={16} />
              </button>
              <button onClick={onLogin}
                className="px-8 py-4 rounded-2xl text-sm font-semibold flex items-center gap-2 transition-all hover:bg-orange-50 border bg-white"
                style={{ color:'#FF7A00', borderColor:'#FFCBA4' }}>
                <Play size={14} fill="#FF7A00" /> Access Platform
              </button>
            </div>
            <div className="flex items-center gap-8 mt-10 pt-8 border-t border-slate-100">
              {[['5K+','Students enrolled'],['4.9★','Average rating'],['4','Complete courses'],['3','Max devices']].map(([v,l]) => (
                <div key={l}>
                  <div className="font-display font-bold text-xl" style={{ color:'#FF7A00' }}>{v}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-shrink-0 flex items-center justify-center" style={{ width:420 }}>
            <NotebookVisual />
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ background:'#F1F5F9' }} className="py-20">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-4" style={{ background:'#FFF3E8', color:'#C85C00' }}>✦ PREMIUM FEATURES</div>
            <h2 className="font-display font-extrabold text-slate-900 mb-3" style={{ fontSize:'2.4rem', letterSpacing:'-0.02em' }}>Everything You Need to Succeed</h2>
            <p className="text-slate-500 max-w-lg mx-auto">A complete learning ecosystem built around your physical notebook.</p>
          </div>
          <div className="grid grid-cols-4 gap-5 mb-6">
            {FEATURES.map((f,i) => {
              const Icon = f.icon
              return (
                <div key={i} className="bg-white rounded-2xl p-6 card-hover border border-slate-100"
                  style={{ boxShadow:'0 2px 12px rgba(0,0,0,.04)' }}>
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background:f.bg }}>
                    <Icon size={22} style={{ color:f.color }} />
                  </div>
                  <h3 className="font-semibold text-sm text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              )
            })}
          </div>
          {/* Banner */}
          <div className="rounded-3xl p-8 flex items-center justify-between relative overflow-hidden"
            style={{ background:'linear-gradient(135deg,#FF7A00,#FF9A3C)' }}>
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage:'radial-gradient(circle at 80% 50%,white 0%,transparent 55%)' }} />
            <div className="relative">
              <div className="text-white/70 text-xs font-bold uppercase tracking-widest mb-1">ALL-IN-ONE SYSTEM</div>
              <div className="font-display font-bold text-white text-2xl">One notebook. Four complete courses.</div>
            </div>
            <div className="relative flex items-center gap-3">
              {['HTML','CSS','Bootstrap','JS'].map(t => (
                <div key={t} className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl text-white text-sm font-bold border border-white/20">{t}</div>
              ))}
            </div>
            <button onClick={onLogin}
              className="relative bg-white px-6 py-3 rounded-xl text-sm font-bold transition-all hover:shadow-lg"
              style={{ color:'#FF7A00' }}>
              Explore Courses →
            </button>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 max-w-6xl mx-auto px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-4" style={{ background:'#FFF3E8', color:'#C85C00' }}>✦ HOW IT WORKS</div>
          <h2 className="font-display font-extrabold text-slate-900 mb-3" style={{ fontSize:'2.4rem', letterSpacing:'-0.02em' }}>
            Your Journey to <span style={{ color:'#FF7A00' }}>Mastery</span>
          </h2>
          <p className="text-slate-500 max-w-md mx-auto">Four simple steps to kick-start your front-end development journey.</p>
        </div>
        <div className="grid grid-cols-4 gap-6 relative">
          <div className="absolute top-10 left-16 right-16 h-0.5"
            style={{ background:'linear-gradient(90deg,#FF7A00,#3B82F6,#7952B3,#16A34A)', opacity:.2 }} />
          {STEPS.map((s,i) => (
            <div key={i} className="relative">
              <div className="relative z-10 mb-5">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center font-display font-bold text-2xl"
                  style={{ background:'#FFF3E8', border:'2px solid #FF7A0025', boxShadow:'0 4px 16px rgba(255,122,0,.12)' }}>
                  <span style={{ color:'#FF7A00' }}>{s.n}</span>
                </div>
              </div>
              <h3 className="font-semibold text-base text-slate-900 mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              <div className="mt-4 h-1 rounded-full w-10" style={{ background:'#FF7A00', opacity:.4 }} />
            </div>
          ))}
        </div>
      </section>

      {/* ── TRACKS ── */}
      <section style={{ background:'#F1F5F9' }} className="py-20">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-4" style={{ background:'#FFF3E8', color:'#C85C00' }}>✦ SPECIALIZED TRACKS</div>
              <h2 className="font-display font-extrabold text-slate-900" style={{ fontSize:'2.4rem', letterSpacing:'-0.02em' }}>
                Our Specialized <span style={{ color:'#FF7A00' }}>Tracks</span>
              </h2>
            </div>
            <p className="text-slate-500 max-w-xs">Curated content for the modern front-end stack.</p>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {TRACKS.map(t => (
              <div key={t.tag} onClick={onLogin}
                className="rounded-2xl p-5 cursor-pointer card-hover border"
                style={{ background:t.bg, borderColor:t.border }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-white shadow-sm mb-4">{t.emoji}</div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-sm text-slate-900">{t.name}</h3>
                </div>
                <div className="text-xs text-slate-400 mb-3">{t.lessons} lessons</div>
                <div className="h-1.5 rounded-full bg-white/70">
                  <div className="h-full rounded-full" style={{ width:`${t.bar}%`, background:t.color }} />
                </div>
                <div className="text-xs mt-1.5 font-semibold" style={{ color:t.color }}>{t.bar}% avg completion</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 max-w-6xl mx-auto px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-4" style={{ background:'#FFF3E8', color:'#C85C00' }}>✦ TESTIMONIALS</div>
          <h2 className="font-display font-extrabold text-slate-900" style={{ fontSize:'2.4rem', letterSpacing:'-0.02em' }}>
            Trusted by <span style={{ color:'#FF7A00' }}>5,000+</span> Students
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-5 mb-10">
          {TESTIMONIALS.map((t,i) => (
            <div key={i} className="rounded-2xl p-6 relative overflow-hidden card-hover" style={{ background:'#1A1A2E' }}>
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background:'linear-gradient(90deg,#FF7A00,transparent)' }} />
              <div className="flex gap-0.5 mb-3">{Array(t.stars).fill(0).map((_,j) => <Star key={j} size={13} fill="#FF7A00" color="#FF7A00" />)}</div>
              <p className="text-sm text-slate-300 leading-relaxed mb-4 italic">"{t.text}"</p>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background:t.color }}>{t.av}</div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Trust bar */}
        <div className="rounded-3xl p-8 flex items-center justify-around" style={{ background:'#1A1A2E' }}>
          {[['5,000+','Students'],['4.9/5','Rating'],['4','Courses'],['3 Devices','Per Code'],['98%','Satisfaction']].map(([v,l]) => (
            <div key={l} className="text-center">
              <div className="font-display font-bold text-2xl" style={{ color:'#FF7A00' }}>{v}</div>
              <div className="text-xs text-slate-400 mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20" style={{ background:'#F1F5F9' }}>
        <div className="max-w-6xl mx-auto px-8">
          <div className="rounded-3xl p-16 text-center relative overflow-hidden" style={{ background:'linear-gradient(135deg,#1A1A2E,#0F172A)' }}>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage:'radial-gradient(ellipse at 50% 0%,#FF7A00 0%,transparent 60%)' }} />
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-6"
                style={{ background:'rgba(255,122,0,.15)', color:'#FF7A00', border:'1px solid rgba(255,122,0,.2)' }}>
                ✦ START TODAY
              </div>
              <h2 className="font-display font-extrabold text-white mb-4 leading-tight" style={{ fontSize:'3rem', letterSpacing:'-0.02em' }}>
                Ready to Build Your Future?
              </h2>
              <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
                Join 5,000+ students learning front-end development with CodeBook Academy.
              </p>
              <div className="flex items-center justify-center gap-4">
                <button onClick={onLogin}
                  className="px-8 py-4 rounded-2xl text-sm font-bold text-white flex items-center gap-2 transition-all hover:opacity-90"
                  style={{ background:'#FF7A00', boxShadow:'0 8px 32px rgba(255,122,0,.45)' }}>
                  Buy Your Notebook Now <ArrowRight size={16} />
                </button>
                <button onClick={onLogin}
                  className="px-8 py-4 rounded-2xl text-sm font-semibold transition-all hover:bg-white/10"
                  style={{ color:'rgba(255,255,255,.7)', border:'1px solid rgba(255,255,255,.15)' }}>
                  View Free Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background:'#0F172A' }} className="text-white">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <div className="grid grid-cols-5 gap-8 pb-10 border-b border-white/10">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background:'#FF7A00' }}>
                  <BookOpen size={16} className="text-white" />
                </div>
                <span className="font-display font-bold">CodeBook <span style={{ color:'#FF7A00' }}>Academy</span></span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">Physical notebook meets digital platform. The smartest way to learn front-end in 2025.</p>
              <div className="flex gap-2">
                {['#E44D26','#264DE4','#7952B3','#F7DF1E'].map(c => <div key={c} className="w-6 h-6 rounded-lg" style={{ background:c }} />)}
              </div>
            </div>
            {[['Platform',['HTML Course','CSS Course','Bootstrap','JavaScript']],['Resources',['Code Lab','QCM Quizzes','My Library','TP Exercises']],['Company',['About Us','Blog','Careers','Contact']]].map(([title,links]) => (
              <div key={title}>
                <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color:'rgba(255,255,255,.3)' }}>{title}</div>
                {links.map(l => <div key={l} className="text-sm text-slate-400 hover:text-white transition-colors mb-2 cursor-pointer">{l}</div>)}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-6">
            <span className="text-xs text-slate-500">© 2025 CodeBook Academy — All rights reserved</span>
            <div className="flex gap-4">
              {['Privacy','Terms','Contact'].map(l => (
                <span key={l} className="text-xs text-slate-500 hover:text-white transition-colors cursor-pointer">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
