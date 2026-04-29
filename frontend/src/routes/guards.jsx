import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function RequireAuth({ children }) {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}

export function RequireAdmin({ children }) {
  const { user, isAdmin } = useAuth()
  const location = useLocation()
  if (!user)     return <Navigate to="/login"     state={{ from: location }} replace />
  if (!isAdmin)  return <Navigate to="/dashboard" replace />
  return children
}

export function RedirectIfAuth({ children }) {
  const { user, isAdmin } = useAuth()
  if (user) return <Navigate to={isAdmin ? '/admin' : '/dashboard'} replace />
  return children
}
