import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import {
  LayoutDashboard, BookOpen, Library, FlaskConical,
  Code2, BarChart2, User, LogOut, ChevronLeft, ChevronRight,
  Settings, Zap
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const studentNav = [
  { to: '/dashboard',  label: 'Dashboard',    icon: LayoutDashboard },
  { divider: 'COURSES' },
  { to: '/course/html',       label: 'HTML',         icon: BookOpen,  dot: '#E44D26' },
  { to: '/course/css',        label: 'CSS',          icon: BookOpen,  dot: '#264DE4' },
  { to: '/course/bootstrap',  label: 'Bootstrap',    icon: BookOpen,  dot: '#7952B3' },
  { to: '/course/javascript', label: 'JavaScript',   icon: BookOpen,  dot: '#B8A000' },
  { divider: 'TOOLS' },
  { to: '/library',    label: 'My Library',   icon: Library },
  { to: '/qcm',        label: 'QCM Quizzes',  icon: BarChart2 },
  { to: '/tp',         label: 'TP Exercises', icon: FlaskConical },
  { to: '/code-lab',   label: 'Code Lab',     icon: Code2 },
  { divider: 'ACCOUNT' },
  { to: '/profile',    label: 'Profile',      icon: User },
]

const adminNav = [
  { to: '/admin',           label: 'Admin Home',  icon: Settings },
  { to: '/admin/codes',     label: 'Codes',       icon: Zap },
  { to: '/admin/users',     label: 'Students',    icon: User },
  { to: '/admin/books',     label: 'PDF Books',   icon: Library },
  { to: '/admin/analytics', label: 'Analytics',   icon: BarChart2 },
  { divider: 'STUDENT VIEW' },
  { to: '/dashboard',       label: 'Dashboard',   icon: LayoutDashboard },
]

function NavItem({ item }) {
  if (item.divider) {
    return (
      <div className="px-3 pt-4 pb-1 text-xs font-bold text-slate-400 uppercase tracking-widest">
        {item.divider}
      </div>
    )
  }
  const Icon = item.icon
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
          isActive
            ? 'bg-orange-100 text-orange-700 font-semibold'
            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
        }`
      }
    >
      {item.dot
        ? <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.dot }} />
        : <Icon size={16} className="flex-shrink-0" />
      }
      {item.label}
    </NavLink>
  )
}

export default function DashboardLayout({ children }) {
  const { user, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)

  const nav = isAdmin ? adminNav : studentNav

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside
        className="bg-white border-r border-slate-100 flex flex-col transition-all duration-300 flex-shrink-0"
        style={{ width: collapsed ? 64 : 234, boxShadow: '2px 0 12px rgba(0,0,0,0.03)' }}
      >
        {/* Logo */}
        <div className="h-14 flex items-center gap-2.5 px-4 border-b border-slate-100">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: '#FF7A00' }}>
            <BookOpen size={16} className="text-white" />
          </div>
          {!collapsed && (
            <span className="font-display font-bold text-sm text-slate-900 truncate">
              CodeBook <span style={{ color: '#FF7A00' }}>Academy</span>
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
          {!collapsed
            ? nav.map((item, i) => <NavItem key={i} item={item} />)
            : nav.filter(i => !i.divider).map((item, i) => {
                const Icon = item.icon
                return (
                  <NavLink key={i} to={item.to}
                    className={({ isActive }) =>
                      `flex items-center justify-center w-10 h-10 mx-auto rounded-xl transition-all ${
                        isActive ? 'bg-orange-100 text-orange-700' : 'text-slate-500 hover:bg-slate-50'
                      }`
                    }
                    title={item.label}
                  >
                    <Icon size={18} />
                  </NavLink>
                )
              })
          }
        </nav>

        {/* User + logout */}
        <div className="p-2 border-t border-slate-100 space-y-1">
          {!collapsed && (
            <div className="flex items-center gap-2 px-3 py-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                style={{ background: '#FF7A00' }}>
                {user?.name?.[0] || 'S'}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-800 truncate">{user?.name || 'Student'}</div>
                <div className="text-xs text-slate-400 font-mono truncate">{user?.access_code}</div>
              </div>
            </div>
          )}
          <button onClick={handleLogout}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-all">
            <LogOut size={15} className="flex-shrink-0" />
            {!collapsed && 'Logout'}
          </button>
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute top-16 -right-3 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-all z-10"
          style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-14 bg-white border-b border-slate-100 flex items-center justify-between px-6">
          <div />
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-500">
              Devices: <span className="font-bold" style={{ color: '#FF7A00' }}>{user?.device_count}/{user?.max_devices}</span>
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
              style={{ background: '#FF7A00' }}>
              {user?.name?.[0] || 'S'}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
