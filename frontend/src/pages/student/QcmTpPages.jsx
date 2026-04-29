// ─── QcmListPage.jsx ──────────────────────────────────────────────────────────
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { qcmService } from '../../services/api'
import { Card, OrangeBtn, Badge, Spinner } from '../../components/ui'

const CAT_COLORS = { html:'#E44D26', css:'#264DE4', bootstrap:'#7952B3', javascript:'#B8A000' }
const CAT_EMOJIS = { html:'🌐', css:'🎨', bootstrap:'🅱️', javascript:'⚡' }

export function QcmListPage() {
  const [quizzes, setQuizzes] = useState([])
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    Promise.all([qcmService.getAll(), qcmService.getResults()])
      .then(([qr, rr]) => { setQuizzes(qr.data.data); setResults(rr.data.data) })
      .catch(console.error).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner size={32} /></div>

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-slate-900 mb-1">QCM Quizzes</h1>
        <p className="text-slate-500 text-sm">Test your knowledge with interactive quizzes.</p>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {quizzes.map(q => {
          const color = CAT_COLORS[q.category] || '#64748B'
          const emoji = CAT_EMOJIS[q.category] || '📝'
          return (
            <Card key={q.id} className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl"
                  style={{ background: color + '15' }}>{emoji}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm text-slate-900">{q.title}</h3>
                  <p className="text-xs text-slate-400">{q.questions_count} questions</p>
                </div>
                <Badge color={color}>{q.category}</Badge>
              </div>
              {q.best_score != null && (
                <div className="mb-3 text-xs text-slate-500">
                  Best score: <span className="font-bold" style={{ color: q.best_score >= 70 ? '#16A34A' : '#DC2626' }}>
                    {q.best_score}%
                  </span> · {q.attempts} attempt{q.attempts !== 1 ? 's' : ''}
                </div>
              )}
              <OrangeBtn className="w-full py-2.5 text-sm" onClick={() => navigate(`/qcm/${q.id}`)}>
                {q.best_score != null ? 'Retry Quiz' : 'Start Quiz'}
              </OrangeBtn>
            </Card>
          )
        })}
      </div>

      <h2 className="font-semibold text-slate-800 mb-3">Recent Results</h2>
      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-50">
              <th className="px-4 py-3">Quiz</th>
              <th className="px-4 py-3">Score</th>
              <th className="px-4 py-3">Result</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {results.length === 0 && (
              <tr><td colSpan={4} className="text-center py-8 text-slate-400">No quiz attempts yet.</td></tr>
            )}
            {results.slice(0,10).map((r,i) => (
              <tr key={i} className="border-b border-slate-50 last:border-0 hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-800">{r.qcm?.title}</td>
                <td className="px-4 py-3"><span className="font-bold" style={{ color: r.percentage >= 70 ? '#16A34A' : '#DC2626' }}>{r.percentage}%</span></td>
                <td className="px-4 py-3"><Badge color={r.percentage >= 70 ? '#16A34A' : '#DC2626'}>{r.percentage >= 70 ? 'Passed' : 'Failed'}</Badge></td>
                <td className="px-4 py-3 text-slate-400">{new Date(r.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

// ─── TpPage.jsx ───────────────────────────────────────────────────────────────
export function TpPage() {
  const [exercises, setExercises] = useState([])
  const [cat,       setCat]       = useState('all')
  const [loading,   setLoading]   = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    tpService.getAll(cat !== 'all' ? { category: cat } : {})
      .then(r => setExercises(r.data.data))
      .catch(console.error).finally(() => setLoading(false))
  }, [cat])

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner size={32} /></div>

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-slate-900 mb-1">TP Exercises</h1>
        <p className="text-slate-500 text-sm">Hands-on practice to build real skills.</p>
      </div>
      <div className="flex gap-2 flex-wrap mb-6">
        {['all','html','css','bootstrap','javascript'].map(c => (
          <button key={c} onClick={() => setCat(c)}
            className="px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-all border"
            style={cat === c ? { background: '#FF7A00', color:'#fff', borderColor:'#FF7A00' } : { background:'#fff', color:'#64748B', borderColor:'#E2E8F0' }}>
            {c}
          </button>
        ))}
      </div>
      <div className="space-y-4">
        {exercises.map(tp => {
          const diffColor = tp.difficulty==='easy'?'#16A34A':tp.difficulty==='medium'?'#CA8A04':'#DC2626'
          const diffBg    = tp.difficulty==='easy'?'#DCFCE7':tp.difficulty==='medium'?'#FEF9C3':'#FEE2E2'
          return (
            <Card key={tp.id} className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-base text-slate-900">{tp.title}</h3>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Badge color={CAT_COLORS[tp.category] || '#64748B'}>{tp.category}</Badge>
                  <Badge color={diffColor} bg={diffBg}>{tp.difficulty}</Badge>
                </div>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed mb-3">{tp.description}</p>
              {tp.steps && (
                <div className="bg-slate-50 rounded-xl p-3 mb-3">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Steps</p>
                  <ol className="space-y-1">
                    {tp.steps.map((step, i) => (
                      <li key={i} className="flex gap-2 text-xs text-slate-600">
                        <span className="w-4 h-4 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0 mt-0.5"
                          style={{ background: '#FF7A00', fontSize: '9px' }}>{i+1}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {tp.tags?.map(tag => <Badge key={tag} color="#64748B" bg="#F1F5F9">{tag}</Badge>)}
              </div>
              <OrangeBtn onClick={() => navigate(`/code-lab?tp=${tp.id}`)} className="text-sm py-2">
                Open in Code Lab
              </OrangeBtn>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

const CAT_COLORS2 = { html:'#E44D26', css:'#264DE4', bootstrap:'#7952B3', javascript:'#B8A000' }
import { tpService } from '../../services/api'
