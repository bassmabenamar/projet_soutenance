import { useEffect, useState } from 'react'
import { authService } from '../../services/api'
import { Card, ProgressBar, Badge, Spinner } from '../../components/ui'
import { useAuth } from '../../context/AuthContext'

export default function ProfilePage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    authService.me()
      .then(r => setProfile(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner size={32} /></div>

  return (
    <div className="max-w-xl">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-slate-900 mb-1">My Profile</h1>
      </div>

      {/* Profile header */}
      <Card className="p-6 mb-4 flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-display font-bold text-2xl flex-shrink-0"
          style={{ background: '#FF7A00' }}>
          {profile?.name?.[0] || 'S'}
        </div>
        <div>
          <h2 className="font-display font-bold text-lg text-slate-900">{profile?.name}</h2>
          <Badge color={profile?.role === 'admin' ? '#7952B3' : '#FF7A00'}>{profile?.role}</Badge>
          <div className="font-mono text-xs text-slate-400 mt-1.5 bg-slate-50 px-2 py-1 rounded-lg inline-block">
            {profile?.access_code}
          </div>
        </div>
      </Card>

      {/* Active devices */}
      <Card className="overflow-hidden mb-4">
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-50">
          <h3 className="font-semibold text-sm text-slate-800">Active Devices</h3>
          <span className="text-xs text-slate-400">{profile?.device_count}/{profile?.max_devices} used</span>
        </div>
        {profile?.devices?.length === 0 && (
          <p className="text-center text-slate-400 text-sm py-6">No active devices.</p>
        )}
        {profile?.devices?.map((device, i) => (
          <div key={i} className="flex items-center gap-3 px-5 py-3 border-b border-slate-50 last:border-0">
            <span className="text-xl">💻</span>
            <div className="flex-1">
              <div className="text-sm font-medium text-slate-800">
                {device.device_name?.slice(0,50) || 'Unknown Device'}
              </div>
              <div className="text-xs text-slate-400">
                Last active: {device.last_active_at ? new Date(device.last_active_at).toLocaleString() : 'Never'}
              </div>
            </div>
            <Badge color="#16A34A">Active</Badge>
          </div>
        ))}
      </Card>

      {/* Progress */}
      {profile?.progress && Object.keys(profile.progress).length > 0 && (
        <Card className="p-5">
          <h3 className="font-semibold text-sm text-slate-800 mb-4">Course Progress</h3>
          <div className="space-y-4">
            {Object.entries(profile.progress).map(([key, val]) => (
              <div key={key}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700 capitalize">{key}</span>
                  <span className="font-bold text-orange-500">{val}%</span>
                </div>
                <ProgressBar value={val} />
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
