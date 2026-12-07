import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../features/auth/components/ProtectedRoute.jsx'
import PublicRoute from '../features/auth/components/PublicRoute.jsx'
import { getRoleHomePath } from '../features/auth/auth.redirects.js'
import { useAuth } from '../features/auth/hooks/useAuth.js'
import LoginPage from '../features/auth/pages/LoginPage.jsx'
import RegisterPage from '../features/auth/pages/RegisterPage.jsx'
import AdminTicketsPage from '../features/admin/pages/AdminTicketsPage.jsx'
import TicketsPage from '../features/tickets/pages/TicketsPage.jsx'
import DashboardLayout from '../shared/components/DashboardLayout.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

const HomeRedirect = () => {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Navigate to={getRoleHomePath(user.role)} replace />
}

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomeRedirect />} />

    <Route element={<PublicRoute />}>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Route>

    <Route element={<ProtectedRoute role="user" />}>
      <Route element={<DashboardLayout />}>
        <Route path="/tickets" element={<TicketsPage />} />
      </Route>
    </Route>

    <Route element={<ProtectedRoute role="admin" />}>
      <Route element={<DashboardLayout />}>
        <Route path="/admin/tickets" element={<AdminTicketsPage />} />
      </Route>
    </Route>

    <Route path="*" element={<NotFoundPage />} />
  </Routes>
)
