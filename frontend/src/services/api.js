import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  withCredentials: false,
})

// ── Request interceptor: attach token ──────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cb_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// ── Response interceptor: handle 401 ───────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('cb_token')
      localStorage.removeItem('cb_user')
      localStorage.removeItem('cb_device_id')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ── Auth ────────────────────────────────────────────────────────
export const authService = {
  login:  (data) => api.post('/login', data),
  logout: (data) => api.post('/logout', data),
  me:     ()     => api.get('/me'),
}

// ── Dashboard ───────────────────────────────────────────────────
export const dashboardService = {
  get: () => api.get('/dashboard'),
}

// ── Courses ─────────────────────────────────────────────────────
export const courseService = {
  getAll:          ()           => api.get('/courses'),
  getBySlug:       (slug)       => api.get(`/courses/${slug}`),
  completeLesson:  (cId, lId)   => api.post(`/courses/${cId}/lessons/${lId}/complete`),
  getProgress:     ()           => api.get('/progress'),
}

// ── Books ───────────────────────────────────────────────────────
export const bookService = {
  getAll:   (params) => api.get('/books', { params }),
  create:   (data)   => api.post('/admin/books', data),
  delete:   (id)     => api.delete(`/admin/books/${id}`),
}

// ── QCM ─────────────────────────────────────────────────────────
export const qcmService = {
  getAll:    (params) => api.get('/qcm', { params }),
  getById:   (id)     => api.get(`/qcm/${id}`),
  submit:    (data)   => api.post('/qcm/submit', data),
  getResults:()       => api.get('/qcm/results'),
}

// ── TP Exercises ─────────────────────────────────────────────────
export const tpService = {
  getAll:   (params) => api.get('/tp', { params }),
  getById:  (id)     => api.get(`/tp/${id}`),
}

// ── Admin ────────────────────────────────────────────────────────
export const adminService = {
  getStats:     ()     => api.get('/admin/stats'),
  getUsers:     ()     => api.get('/admin/users'),
  getAnalytics: ()     => api.get('/admin/analytics'),
  generateCode: (data) => api.post('/admin/codes', data),
  revokeCode:   (id)   => api.patch(`/admin/codes/${id}/revoke`),
  removeDevice: (id)   => api.delete(`/admin/devices/${id}`),
}

export default api
