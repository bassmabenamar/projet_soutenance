import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { dashboardService } from '../../services/api'
import { StatCard, Card, ProgressBar, Spinner } from '../../components/ui'

const LANG_COLORS = { html:'#E44D26', css:'#264DE4', bootstrap:'#7952B3', javascript:'#B8A000' }

export default function DashboardPage() {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    dashboardService.get()
      .then(r => setData(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <Spinner size={36} />
    </div>
  )

  if (!data) return null

  const { stats, course_progress, recent_results, weekly_activity } = data
  const maxLessons = Math.max(...weekly_activity.map(d => d.lessons), 1)

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-slate-900 mb-1">
          Welcome back, {data.user.name}! 👋
        </h1>
        <p className="text-slate-500 text-sm">Pick up where you left off.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Courses Completed" value={stats.courses_completed} sub={`of ${stats.total_courses} courses`} icon="📚" />
        <StatCard label="Quiz Average"  value={`${stats.quiz_average}%`} sub={`${stats.quiz_attempts} attempts`} color="#16A34A" icon="🏆" />
        <StatCard label="Active Devices" value={stats.active_devices} sub={`of ${data.user.max_devices} allowed`} color="#3B82F6" icon="📱" />
        <StatCard label="Lessons Done"   value={stats.lessons_completed} sub="total completed" color="#7952B3" icon="✅" />
      </div>

      {/* Course progress */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {course_progress.map(cp => (
          <div key={cp.course_id}
            onClick={() => navigate(`/course/${cp.slug}`)}
            className="rounded-2xl p-4 cursor-pointer card-hover border"
            style={{ background: cp.color + '12', borderColor: cp.color + '30' }}>
            <div className="text-xs font-bold uppercase tracking-widest mb-2 opacity-60" style={{ color: cp.color }}>
              {cp.slug.toUpperCase()}
            </div>
            <div className="font-semibold text-sm text-slate-900 mb-3">{cp.title}</div>
            <ProgressBar value={cp.percentage} color={cp.color} />
            <div className="text-xs text-slate-400 mt-1.5">{cp.percentage}% complete · {cp.completed}/{cp.total} lessons</div>
          </div>
        ))}
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Recent quiz results */}
        <Card className="p-5">
          <h3 className="font-semibold text-sm text-slate-800 mb-4">Recent Quiz Results</h3>
          <div className="space-y-2">
            {recent_results.length === 0 && (
              <p className="text-sm text-slate-400 py-4 text-center">No quiz attempts yet</p>
            )}
            {recent_results.map((r, i) => {
              const pct = r.percentage
              const scoreColor = pct >= 70 ? '#16A34A' : pct >= 50 ? '#CA8A04' : '#DC2626'
              const scoreBg = pct >= 70 ? '#DCFCE7' : pct >= 50 ? '#FEF9C3' : '#FEE2E2'
              return (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: scoreBg, color: scoreColor }}>{pct}%</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-800 truncate">{r.qcm?.title}</div>
                    <div className="text-xs text-slate-400">{r.score}/{r.total} correct</div>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ background: scoreBg, color: scoreColor }}>
                    {pct >= 70 ? 'Passed' : 'Failed'}
                  </span>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Weekly activity */}
        <Card className="p-5">
          <h3 className="font-semibold text-sm text-slate-800 mb-4">Weekly Activity</h3>
          <div className="flex items-end gap-2 h-28">
            {weekly_activity.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-bold text-slate-400">{d.lessons || ''}</span>
                <div className="w-full rounded-t-lg transition-all"
                  style={{
                    height: `${Math.max((d.lessons / maxLessons) * 88, 4)}px`,
                    background: d.lessons > 0 ? '#FF7A00' : '#F1F5F9',
                    opacity: d.lessons > 0 ? 1 : 0.5,
                  }} />
                <span className="text-xs text-slate-400">{d.date}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
