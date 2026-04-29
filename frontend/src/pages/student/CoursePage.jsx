import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CheckCircle, Circle, Clock, BookOpen, Code2 } from 'lucide-react'
import { courseService, qcmService, tpService } from '../../services/api'
import { Card, ProgressBar, OrangeBtn, Badge, Spinner, Alert } from '../../components/ui'

const LANG = {
  html:       { color: '#E44D26', bg: '#FFF4F0', border: '#FFCDB8', emoji: '🌐' },
  css:        { color: '#264DE4', bg: '#EEF0FF', border: '#C5D3FF', emoji: '🎨' },
  bootstrap:  { color: '#7952B3', bg: '#F5F0FF', border: '#D5C5F8', emoji: '🅱️' },
  javascript: { color: '#B8A000', bg: '#FFFDE8', border: '#FFE999', emoji: '⚡' },
}

const TABS = ['Lessons', 'QCM Quiz', 'TP Exercises']

export default function CoursePage() {
  const { slug } = useParams()
  const [course,  setCourse]  = useState(null)
  const [quizzes, setQuizzes] = useState([])
  const [tps,     setTps]     = useState([])
  const [tab,     setTab]     = useState('Lessons')
  const [loading, setLoading] = useState(true)
  const [msg,     setMsg]     = useState(null)

  const lang = LANG[slug] || LANG.html

  useEffect(() => {
    setLoading(true)
    Promise.all([
      courseService.getBySlug(slug),
      qcmService.getAll({ category: slug }),
      tpService.getAll({ category: slug }),
    ]).then(([cRes, qRes, tRes]) => {
      setCourse(cRes.data.data)
      setQuizzes(qRes.data.data)
      setTps(tRes.data.data)
    }).catch(console.error).finally(() => setLoading(false))
  }, [slug])

  const markComplete = async (lesson) => {
    if (lesson.completed) return
    try {
      await courseService.completeLesson(course.id, lesson.id)
      setCourse(prev => ({
        ...prev,
        lessons: prev.lessons.map(l => l.id === lesson.id ? { ...l, completed: true } : l),
      }))
      setMsg({ type: 'success', text: `"${lesson.title}" marked as complete!` })
      setTimeout(() => setMsg(null), 3000)
    } catch (e) { console.error(e) }
  }

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner size={36} /></div>
  if (!course) return <Alert type="error" message="Course not found." />

  const donePct = course.progress_percentage || 0

  return (
    <div>
      {/* Header */}
      <div className="rounded-3xl p-7 mb-6" style={{ background: lang.bg, border: `1.5px solid ${lang.border}` }}>
        <div className="text-sm font-bold uppercase tracking-widest mb-2 opacity-60" style={{ color: lang.color }}>
          {lang.emoji} COURSE
        </div>
        <h1 className="font-display font-extrabold text-2xl text-slate-900 mb-1">{course.title}</h1>
        <p className="text-slate-500 text-sm mb-4">{course.description}</p>
        <div className="flex gap-6 text-sm font-semibold opacity-65" style={{ color: lang.color }}>
          <span>{course.lessons?.length} Lessons</span>
          <span>{quizzes.length} Quizzes</span>
          <span>{tps.length} Exercises</span>
          <span>{course.duration_hours}h Content</span>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Progress</span><span style={{ color: lang.color }}>{donePct}%</span>
          </div>
          <ProgressBar value={donePct} color={lang.color} height={8} />
        </div>
      </div>

      {msg && <Alert type={msg.type} message={msg.text} onClose={() => setMsg(null)} />}

      {/* Tabs */}
      <div className="flex gap-0 border-b border-slate-100 mb-5">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-5 py-2.5 text-sm font-medium transition-all border-b-2 -mb-px ${
              tab === t ? 'font-semibold border-orange-500 text-orange-600' : 'text-slate-500 border-transparent hover:text-slate-800'
            }`}>
            {t}
          </button>
        ))}
      </div>

      {/* Lessons tab */}
      {tab === 'Lessons' && (
        <div className="space-y-2">
          {course.lessons?.map((lesson, i) => (
            <Card key={lesson.id} className="p-4 flex items-center gap-3 cursor-pointer hover:border-slate-200"
              onClick={() => markComplete(lesson)}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                lesson.completed ? 'bg-green-100' : 'bg-slate-100'
              }`}>
                {lesson.completed
                  ? <CheckCircle size={16} className="text-green-600" />
                  : <span className="text-xs font-bold text-slate-500">{i+1}</span>
                }
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-800">{lesson.title}</div>
                <div className="text-xs text-slate-400 mt-0.5">{lesson.content?.slice(0, 60)}...</div>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Clock size={12} />{lesson.duration_minutes} min
              </div>
              {!lesson.completed && (
                <Badge color={lang.color}>Start</Badge>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* QCM tab */}
      {tab === 'QCM Quiz' && (
        <div className="grid grid-cols-2 gap-4">
          {quizzes.length === 0 && <p className="text-slate-400 text-sm col-span-2 text-center py-8">No quizzes available yet.</p>}
          {quizzes.map(q => (
            <Card key={q.id} className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: lang.bg }}>
                  <BookOpen size={18} style={{ color: lang.color }} />
                </div>
                <div>
                  <div className="font-semibold text-sm text-slate-900">{q.title}</div>
                  <div className="text-xs text-slate-400">{q.questions_count} questions</div>
                </div>
              </div>
              {q.best_score != null && (
                <div className="mb-3 text-xs">
                  Best: <span className="font-bold" style={{ color: q.best_score >= 70 ? '#16A34A' : '#DC2626' }}>{q.best_score}%</span>
                  · {q.attempts} attempt{q.attempts !== 1 ? 's' : ''}
                </div>
              )}
              <OrangeBtn className="w-full text-sm py-2.5"
                onClick={() => window.location.href = `/qcm/${q.id}`}>
                {q.best_score != null ? 'Retry Quiz' : 'Start Quiz'}
              </OrangeBtn>
            </Card>
          ))}
        </div>
      )}

      {/* TP tab */}
      {tab === 'TP Exercises' && (
        <div className="space-y-4">
          {tps.length === 0 && <p className="text-slate-400 text-sm text-center py-8">No exercises available yet.</p>}
          {tps.map(tp => {
            const diffColor = tp.difficulty === 'easy' ? '#16A34A' : tp.difficulty === 'medium' ? '#CA8A04' : '#DC2626'
            const diffBg    = tp.difficulty === 'easy' ? '#DCFCE7' : tp.difficulty === 'medium' ? '#FEF9C3' : '#FEE2E2'
            return (
              <Card key={tp.id} className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-base text-slate-900">{tp.title}</h3>
                  <Badge color={diffColor} bg={diffBg}>{tp.difficulty}</Badge>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed mb-3">{tp.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {tp.tags?.map(tag => <Badge key={tag} color="#64748B" bg="#F1F5F9">{tag}</Badge>)}
                </div>
                <div className="flex gap-2">
                  <OrangeBtn className="text-sm py-2" icon={<Code2 size={14} />}
                    onClick={() => window.location.href = `/code-lab?tp=${tp.id}`}>
                    Open in Code Lab
                  </OrangeBtn>
                  <button className="px-4 py-2 rounded-xl text-sm font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all">
                    View Steps
                  </button>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
