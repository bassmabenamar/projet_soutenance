import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle, XCircle } from 'lucide-react'
import { qcmService } from '../../services/api'
import { Card, OrangeBtn, ProgressBar, Spinner } from '../../components/ui'

export default function QcmQuizPage() {
  const { id }   = useParams()
  const navigate = useNavigate()
  const [quiz,       setQuiz]      = useState(null)
  const [current,    setCurrent]   = useState(0)
  const [answers,    setAnswers]   = useState({})
  const [submitted,  setSubmitted] = useState(false)
  const [result,     setResult]    = useState(null)
  const [loading,    setLoading]   = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    qcmService.getById(id)
      .then(r => setQuiz(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [id])

  const pick = (qId, optIndex) => {
    if (submitted) return
    setAnswers(prev => ({ ...prev, [qId]: optIndex }))
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      const r = await qcmService.submit({ qcm_id: parseInt(id), answers })
      setResult(r.data.data)
      setSubmitted(true)
    } catch (e) { console.error(e) }
    finally { setSubmitting(false) }
  }

  const retry = () => {
    setAnswers({})
    setCurrent(0)
    setSubmitted(false)
    setResult(null)
  }

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner size={36} /></div>
  if (!quiz) return null

  const questions = quiz.questions || []
  const q = questions[current]
  const progress = ((current + 1) / questions.length) * 100

  // Results screen
  if (submitted && result) {
    const pct = result.percentage
    const passed = result.passed
    const pctColor = pct >= 70 ? '#16A34A' : pct >= 50 ? '#CA8A04' : '#DC2626'
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="p-8 text-center mb-6">
          <div className="text-5xl mb-4">{passed ? '🎉' : '😓'}</div>
          <div className="font-display font-extrabold mb-2" style={{ fontSize: '4rem', color: pctColor }}>{pct}%</div>
          <div className="font-semibold text-lg text-slate-800 mb-1">{result.score} / {result.total} correct</div>
          <div className="text-sm text-slate-500 mb-6">{passed ? 'Well done! You passed this quiz.' : 'Keep studying and try again!'}</div>
          <ProgressBar value={pct} color={pctColor} height={8} />
          <div className="flex gap-3 justify-center mt-6">
            <OrangeBtn onClick={retry} icon={<RotateCcw size={15} />}>Retry Quiz</OrangeBtn>
            <button onClick={() => navigate(-1)}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all">
              Back to Course
            </button>
          </div>
        </Card>

        {/* Review */}
        <h3 className="font-semibold text-slate-800 mb-3">Answer Review</h3>
        <div className="space-y-3">
          {questions.map((question, i) => {
            const detail = result.details?.[question.id]
            const correct = detail?.correct
            return (
              <Card key={question.id} className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {correct ? <CheckCircle size={18} className="text-green-500" /> : <XCircle size={18} className="text-red-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-800 mb-2">{i+1}. {question.question}</p>
                    <div className="space-y-1">
                      {question.options.map((opt, j) => {
                        const isCorrect  = j === detail?.correct_answer
                        const isSelected = j === detail?.your_answer
                        let bg = 'bg-slate-50', textC = 'text-slate-600'
                        if (isCorrect)              { bg = 'bg-green-50'; textC = 'text-green-700 font-semibold' }
                        if (isSelected && !isCorrect){ bg = 'bg-red-50';   textC = 'text-red-600' }
                        return (
                          <div key={j} className={`px-3 py-1.5 rounded-lg text-xs ${bg} ${textC}`}>
                            {opt} {isCorrect && '✓'} {isSelected && !isCorrect && '✗'}
                          </div>
                        )
                      })}
                    </div>
                    {detail?.explanation && (
                      <p className="text-xs text-blue-600 mt-2 italic">💡 {detail.explanation}</p>
                    )}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    )
  }

  // Quiz screen
  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-4 transition-all">
        <ArrowLeft size={15} /> Back
      </button>

      <Card className="p-6">
        {/* Header */}
        <div className="mb-5">
          <h2 className="font-display font-bold text-lg text-slate-900 mb-3">{quiz.title}</h2>
          <ProgressBar value={progress} height={5} />
          <div className="flex justify-between text-xs text-slate-400 mt-1">
            <span>Question {current+1} of {questions.length}</span>
            <span>{Object.keys(answers).length} answered</span>
          </div>
        </div>

        {/* Question */}
        {q && (
          <>
            <p className="text-base font-medium text-slate-900 mb-5 leading-relaxed">{q.question}</p>
            <div className="space-y-2.5 mb-6">
              {q.options?.map((opt, i) => {
                const selected = answers[q.id] === i
                return (
                  <button key={i} onClick={() => pick(q.id, i)}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm transition-all border"
                    style={{
                      border: selected ? '2px solid #FF7A00' : '1.5px solid #E2E8F0',
                      background: selected ? '#FFF3E8' : '#FAFAFA',
                      color: selected ? '#C85C00' : '#374151',
                      fontWeight: selected ? '600' : '400',
                    }}>
                    <span className="font-mono mr-2 opacity-40">{String.fromCharCode(65+i)}.</span> {opt}
                  </button>
                )
              })}
            </div>
          </>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button onClick={() => setCurrent(c => c - 1)} disabled={current === 0}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
            <ArrowLeft size={14} /> Back
          </button>
          {current < questions.length - 1 ? (
            <OrangeBtn onClick={() => setCurrent(c => c + 1)} disabled={answers[q?.id] === undefined}
              className="px-5 py-2.5 text-sm" icon={<ArrowRight size={14} />}>
              Next
            </OrangeBtn>
          ) : (
            <OrangeBtn onClick={handleSubmit} loading={submitting}
              disabled={Object.keys(answers).length < questions.length} className="px-5 py-2.5 text-sm">
              Submit Quiz
            </OrangeBtn>
          )}
        </div>
      </Card>

      {/* Question map */}
      <div className="mt-4 flex flex-wrap gap-2">
        {questions.map((question, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className="w-9 h-9 rounded-xl text-xs font-bold transition-all"
            style={{
              background: answers[question.id] !== undefined
                ? (i === current ? '#FF7A00' : '#FFF3E8')
                : (i === current ? '#F1F5F9' : '#fff'),
              color: answers[question.id] !== undefined
                ? (i === current ? '#fff' : '#C85C00')
                : (i === current ? '#374151' : '#94A3B8'),
              border: i === current ? 'none' : '1px solid #E2E8F0',
            }}>
            {i+1}
          </button>
        ))}
      </div>
    </div>
  )
}
