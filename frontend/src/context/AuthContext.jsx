import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authService } from '../services/api'

const AuthContext = createContext(null)

// Stable device ID persisted in localStorage
function getOrCreateDeviceId() {
  let id = localStorage.getItem('cb_device_id')
  if (!id) {
    id = 'dev_' + Math.random().toString(36).substr(2, 12) + '_' + Date.now()
    localStorage.setItem('cb_device_id', id)
  }
  return id
}

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(() => {
    const stored = localStorage.getItem('cb_user')
    return stored ? JSON.parse(stored) : null
  })
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  const login = useCallback(async (accessCode) => {
    setLoading(true)
    setError(null)
    try {
      const deviceId = getOrCreateDeviceId()
      const res = await authService.login({
        access_code: accessCode.toUpperCase().trim(),
        device_id:   deviceId,
        device_name: navigator.userAgent.slice(0, 80),
      })
      const { token, user: userData } = res.data.data
      localStorage.setItem('cb_token', token)
      localStorage.setItem('cb_user',  JSON.stringify(userData))
      setUser(userData)
      return { success: true, role: userData.role }
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed.'
      const code = err.response?.data?.error   || 'UNKNOWN'
      setError({ message: msg, code })
      return { success: false, message: msg, code }
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      const deviceId = localStorage.getItem('cb_device_id')
      await authService.logout({ device_id: deviceId })
    } catch (_) {}
    localStorage.removeItem('cb_token')
    localStorage.removeItem('cb_user')
    setUser(null)
  }, [])

  const clearError = useCallback(() => setError(null), [])

  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout, clearError, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
