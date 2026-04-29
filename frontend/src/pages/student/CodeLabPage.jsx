import { useState, useRef, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Play, RotateCcw } from 'lucide-react'
import { tpService } from '../../services/api'

const DEFAULT = {
  html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Page</title>
</head>
<body>
  <div class="box">
    <h1>Hello, CodeBook! 👋</h1>
    <p>Start coding here...</p>
    <button onclick="greet()">Click me!</button>
  </div>
</body>
</html>`,
  css: `body {
  font-family: 'Segoe UI', sans-serif;
  background: #FFF3E8;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}
.box {
  background: white;
  padding: 40px;
  border-radius: 18px;
  box-shadow: 0 8px 32px rgba(255,122,0,.18);
  text-align: center;
}
h1  { color: #FF7A00; margin-bottom: 12px; }
p   { color: #64748B; margin-bottom: 20px; }
button {
  background: #FF7A00;
  color: white;
  border: none;
  padding: 12px 28px;
  border-radius: 10px;
  font-size: 15px;
  cursor: pointer;
  transition: opacity .2s;
}
button:hover { opacity: .85; }`,
  js: `function greet() {
  alert('Welcome to CodeBook Academy! 🎓');
}`,
}

export default function CodeLabPage() {
  const [searchParams] = useSearchParams()
  const tpId = searchParams.get('tp')

  const [html,    setHtml]    = useState(DEFAULT.html)
  const [css,     setCss]     = useState(DEFAULT.css)
  const [js,      setJs]      = useState(DEFAULT.js)
  const [edTab,   setEdTab]   = useState('html')
  const [preview, setPreview] = useState('')
  const frameRef = useRef(null)

  useEffect(() => {
    if (tpId) {
      tpService.getById(tpId).then(r => {
        const tp = r.data.data
        if (tp.starter_html) setHtml(tp.starter_html)
        if (tp.starter_css)  setCss(tp.starter_css)
        if (tp.starter_js)   setJs(tp.starter_js)
      }).catch(console.error)
    }
  }, [tpId])

  const run = () => {
    const src = html
      .replace('</head>', `<style>${css}</style></head>`)
      .replace('</body>', `<script>${js}<\/script></body>`)
    if (frameRef.current) {
      frameRef.current.srcdoc = src
    }
  }

  const reset = () => { setHtml(DEFAULT.html); setCss(DEFAULT.css); setJs(DEFAULT.js) }

  useEffect(() => { run() }, []) // auto-run on mount

  const editors = [
    { key: 'html', label: 'HTML', accent: '#E44D26', value: html, set: setHtml },
    { key: 'css',  label: 'CSS',  accent: '#264DE4', value: css,  set: setCss  },
    { key: 'js',   label: 'JS',   accent: '#F7DF1E', value: js,   set: setJs   },
  ]

  const activeEd = editors.find(e => e.key === edTab)

  return (
    <div className="flex flex-col h-full" style={{ height: 'calc(100vh - 112px)' }}>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-3">
        <h1 className="font-display font-bold text-lg text-slate-900">Code Lab</h1>
        <div className="flex gap-2">
          <button onClick={reset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all">
            <RotateCcw size={13} /> Reset
          </button>
          <button onClick={run}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all"
            style={{ background: '#FF7A00', boxShadow: '0 4px 14px rgba(255,122,0,.35)' }}>
            <Play size={14} fill="white" /> Run
          </button>
        </div>
      </div>

      {/* Editor + Preview */}
      <div className="flex gap-3 flex-1 min-h-0">
        {/* Editor panel */}
        <div className="flex-1 flex flex-col rounded-2xl overflow-hidden" style={{ background: '#1E1E2E' }}>
          {/* Tab bar */}
          <div className="flex" style={{ background: '#181825' }}>
            {editors.map(e => (
              <button key={e.key} onClick={() => setEdTab(e.key)}
                className="px-4 py-2.5 text-xs font-bold font-mono transition-all"
                style={{
                  color:        edTab === e.key ? '#fff' : 'rgba(255,255,255,.35)',
                  borderBottom: edTab === e.key ? `2px solid ${e.accent}` : '2px solid transparent',
                }}>
                {e.label}
              </button>
            ))}
          </div>

          {/* Textarea */}
          <textarea
            key={edTab}
            value={activeEd?.value}
            onChange={e => activeEd?.set(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Tab') {
                e.preventDefault()
                const start = e.target.selectionStart
                const end   = e.target.selectionEnd
                activeEd?.set(v => v.slice(0, start) + '  ' + v.slice(end))
                setTimeout(() => {
                  e.target.selectionStart = e.target.selectionEnd = start + 2
                }, 0)
              }
            }}
            spellCheck={false}
            className="flex-1 bg-transparent resize-none outline-none p-4 text-xs leading-relaxed font-mono"
            style={{ color: '#CDD6F4', caretColor: '#FF7A00', tabSize: 2 }}
          />
        </div>

        {/* Preview panel */}
        <div className="flex-1 flex flex-col rounded-2xl border border-slate-200 overflow-hidden bg-white">
          <div className="flex items-center gap-2 px-3 py-2.5 border-b border-slate-100" style={{ background: '#F8FAFC' }}>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
            </div>
            <div className="flex-1 bg-white rounded border border-slate-200 px-3 py-1 text-xs font-mono text-slate-400">
              preview.codebook.local
            </div>
            <button onClick={run}
              className="px-3 py-1 rounded-lg text-xs font-bold text-white"
              style={{ background: '#FF7A00' }}>
              ▶ Run
            </button>
          </div>
          <iframe ref={frameRef} className="flex-1 w-full border-none" title="preview" />
        </div>
      </div>
    </div>
  )
}
