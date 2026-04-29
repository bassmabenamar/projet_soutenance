import { useEffect, useState } from 'react'
import { adminService, bookService } from '../../services/api'
import { StatCard, Card, OrangeBtn, Badge, Spinner, Alert } from '../../components/ui'
import { Trash2, Ban, Plus } from 'lucide-react'

export default function AdminPage() {
  const [stats,   setStats]   = useState(null)
  const [users,   setUsers]   = useState([])
  const [books,   setBooks]   = useState([])
  const [tab,     setTab]     = useState('codes')
  const [loading, setLoading] = useState(true)
  const [alert,   setAlert]   = useState(null)

  // Generate code form
  const [form, setForm] = useState({ name: '', max_devices: 3, expires_at: '' })
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    Promise.all([
      adminService.getStats(),
      adminService.getUsers(),
      bookService.getAll(),
    ]).then(([sr, ur, br]) => {
      setStats(sr.data.data)
      setUsers(ur.data.data?.data || [])
      setBooks(br.data.data)
    }).catch(console.error).finally(() => setLoading(false))
  }, [])

  const generateCode = async () => {
    if (!form.name.trim()) return
    setGenerating(true)
    try {
      const r = await adminService.generateCode(form)
      setAlert({ type: 'success', text: `Code generated: ${r.data.data.access_code}` })
      setForm({ name: '', max_devices: 3, expires_at: '' })
      // Refresh users
      const ur = await adminService.getUsers()
      setUsers(ur.data.data?.data || [])
    } catch(e) {
      setAlert({ type: 'error', text: e.response?.data?.message || 'Error generating code.' })
    } finally { setGenerating(false) }
  }

  const revokeCode = async (id, name) => {
    if (!confirm(`Revoke access for ${name}?`)) return
    try {
      await adminService.revokeCode(id)
      setUsers(prev => prev.map(u => u.id === id ? { ...u, is_active: false } : u))
      setAlert({ type: 'success', text: 'Code revoked successfully.' })
    } catch(e) { setAlert({ type: 'error', text: 'Failed to revoke code.' }) }
  }

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner size={36} /></div>

  const TABS = ['codes','students','books','analytics']

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-slate-900 mb-1">Admin Panel</h1>
        <p className="text-slate-500 text-sm">Manage all platform resources.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Students"   value={stats?.total_students}   icon="👨‍🎓" />
        <StatCard label="Active Codes"     value={stats?.active_codes}     color="#16A34A" icon="✅" />
        <StatCard label="PDF Books"        value={stats?.total_books}      color="#3B82F6" icon="📚" />
        <StatCard label="Active Sessions"  value={stats?.active_sessions}  color="#7952B3" icon="📱" />
      </div>

      {alert && <Alert type={alert.type} message={alert.text} onClose={() => setAlert(null)} />}

      {/* Tabs */}
      <div className="flex gap-0 border-b border-slate-100 mb-5">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-5 py-2.5 text-sm font-medium transition-all border-b-2 -mb-px capitalize ${
              tab === t ? 'font-semibold border-orange-500 text-orange-600' : 'text-slate-500 border-transparent hover:text-slate-800'
            }`}>{t}</button>
        ))}
      </div>

      {/* Codes tab */}
      {tab === 'codes' && (
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2">
            <Card className="overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-50">
                <h3 className="font-semibold text-sm text-slate-800">Access Codes</h3>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-50">
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Code</th>
                    <th className="px-5 py-3">Devices</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50">
                      <td className="px-5 py-3 font-medium text-slate-800">{u.name}</td>
                      <td className="px-5 py-3 font-mono text-xs text-slate-600">{u.access_code}</td>
                      <td className="px-5 py-3 text-slate-500">{u.active_device_count}/{u.max_devices}</td>
                      <td className="px-5 py-3">
                        <Badge color={u.is_active ? '#16A34A' : '#DC2626'}>
                          {u.is_active ? 'Active' : 'Revoked'}
                        </Badge>
                      </td>
                      <td className="px-5 py-3">
                        {u.is_active && (
                          <button onClick={() => revokeCode(u.id, u.name)}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-red-500 hover:bg-red-50 transition-all border border-red-100">
                            <Ban size={11} /> Revoke
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>

          {/* Generate code */}
          <Card className="p-5 h-fit">
            <h3 className="font-semibold text-sm text-slate-800 mb-4">Generate New Code</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Student Name</label>
                <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Ahmed Mansouri"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-orange-400 bg-slate-50" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Max Devices</label>
                <select value={form.max_devices} onChange={e => setForm(p => ({ ...p, max_devices: +e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-orange-400 bg-slate-50">
                  {[1,2,3,5,10].map(n => <option key={n} value={n}>{n} device{n>1?'s':''}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Expires (optional)</label>
                <input type="date" value={form.expires_at} onChange={e => setForm(p => ({ ...p, expires_at: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-orange-400 bg-slate-50" />
              </div>
              <OrangeBtn onClick={generateCode} loading={generating} className="w-full py-3 text-sm" icon={<Plus size={14} />}>
                Generate Code
              </OrangeBtn>
            </div>
          </Card>
        </div>
      )}

      {/* Students tab */}
      {tab === 'students' && (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-50">
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Code</th>
                <th className="px-5 py-3">Devices</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50">
                  <td className="px-5 py-3 font-medium text-slate-800">{u.name}</td>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{u.access_code}</td>
                  <td className="px-5 py-3 text-slate-500">{u.active_device_count}/{u.max_devices}</td>
                  <td className="px-5 py-3"><Badge color={u.is_active ? '#16A34A' : '#DC2626'}>{u.is_active ? 'Active' : 'Inactive'}</Badge></td>
                  <td className="px-5 py-3 text-slate-400">{new Date(u.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Books tab */}
      {tab === 'books' && (
        <div className="grid grid-cols-3 gap-4">
          {books.map(b => (
            <Card key={b.id} className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-sm text-slate-900">{b.title}</h3>
                <Badge color="#FF7A00">{b.category}</Badge>
              </div>
              <p className="text-xs text-slate-400 mb-2">{b.pages} pages · {b.file_size}</p>
              <button onClick={async () => {
                if (!confirm('Delete this book?')) return
                await bookService.delete(b.id)
                setBooks(prev => prev.filter(x => x.id !== b.id))
              }} className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 transition-all">
                <Trash2 size={11} /> Delete
              </button>
            </Card>
          ))}
        </div>
      )}

      {/* Analytics */}
      {tab === 'analytics' && (
        <div className="grid grid-cols-2 gap-5">
          <Card className="p-5">
            <h3 className="font-semibold text-sm text-slate-800 mb-4">Quiz Stats</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500">Total Attempts</span>
                <span className="font-bold">{stats?.total_quizzes}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500">Average Score</span>
                <span className="font-bold" style={{ color: '#FF7A00' }}>{stats?.quiz_average}%</span>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <h3 className="font-semibold text-sm text-slate-800 mb-4">Platform Stats</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500">Active Sessions</span>
                <span className="font-bold">{stats?.active_sessions}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500">Total Students</span>
                <span className="font-bold">{stats?.total_students}</span>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
