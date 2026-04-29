import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { RequireAuth, RequireAdmin, RedirectIfAuth } from './routes/guards'
import DashboardLayout from './layouts/DashboardLayout'

// Pages
import LoginPage     from './pages/auth/LoginPage'
import DashboardPage from './pages/student/DashboardPage'
import CoursePage    from './pages/student/CoursePage'
import LibraryPage   from './pages/student/LibraryPage'
import QcmQuizPage   from './pages/student/QcmQuizPage'
import CodeLabPage   from './pages/student/CodeLabPage'
import ProfilePage   from './pages/student/ProfilePage'
import AdminPage     from './pages/admin/AdminPage'
import { QcmListPage, TpPage } from './pages/student/QcmTpPages'

// Landing page (inline for brevity — can be extracted)
import LandingPage from './pages/LandingPage'

function StudentShell({ children }) {
  return (
    <RequireAuth>
      <DashboardLayout>{children}</DashboardLayout>
    </RequireAuth>
  )
}

function AdminShell({ children }) {
  return (
    <RequireAdmin>
      <DashboardLayout>{children}</DashboardLayout>
    </RequireAdmin>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={
            <RedirectIfAuth><LoginPage /></RedirectIfAuth>
          } />

          {/* Student routes */}
          <Route path="/dashboard"        element={<StudentShell><DashboardPage /></StudentShell>} />
          <Route path="/course/:slug"     element={<StudentShell><CoursePage /></StudentShell>} />
          <Route path="/library"          element={<StudentShell><LibraryPage /></StudentShell>} />
          <Route path="/qcm"              element={<StudentShell><QcmListPage /></StudentShell>} />
          <Route path="/qcm/:id"          element={<StudentShell><QcmQuizPage /></StudentShell>} />
          <Route path="/tp"               element={<StudentShell><TpPage /></StudentShell>} />
          <Route path="/code-lab"         element={<StudentShell><CodeLabPage /></StudentShell>} />
          <Route path="/profile"          element={<StudentShell><ProfilePage /></StudentShell>} />

          {/* Admin routes */}
          <Route path="/admin"            element={<AdminShell><AdminPage /></AdminShell>} />
          <Route path="/admin/codes"      element={<AdminShell><AdminPage /></AdminShell>} />
          <Route path="/admin/users"      element={<AdminShell><AdminPage /></AdminShell>} />
          <Route path="/admin/books"      element={<AdminShell><AdminPage /></AdminShell>} />
          <Route path="/admin/analytics"  element={<AdminShell><AdminPage /></AdminShell>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
