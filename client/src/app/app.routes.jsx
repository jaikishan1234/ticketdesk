import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../features/auth/components/ProtectedRoute.jsx'
import PublicRoute from '../features/auth/components/PublicRoute.jsx'
import { getRoleHomePath } from '../features/auth/auth.redirects.js'
import { useAuth } from '../features/auth/hooks/useAuth.js'
import LoginPage from '../features/auth/pages/LoginPage.jsx'
import RegisterPage from '../features/auth/pages/RegisterPage.jsx'
import AdminTicketDetailsPage from '../features/admin/pages/AdminTicketDetailsPage.jsx'
import AdminTicketsPage from '../features/admin/pages/AdminTicketsPage.jsx'
import CreateTicketPage from '../features/tickets/pages/CreateTicketPage.jsx'
import EditTicketPage from '../features/tickets/pages/EditTicketPage.jsx'
import TicketDetailsPage from '../features/tickets/pages/TicketDetailsPage.jsx'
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
        <Route path="/tickets/new" element={<CreateTicketPage />} />
        <Route path="/tickets/:id" element={<TicketDetailsPage />} />
        <Route path="/tickets/:id/edit" element={<EditTicketPage />} />
      </Route>
    </Route>

    <Route element={<ProtectedRoute role="admin" />}>
      <Route element={<DashboardLayout />}>
        <Route path="/admin/tickets" element={<AdminTicketsPage />} />
        <Route path="/admin/tickets/:id" element={<AdminTicketDetailsPage />} />
      </Route>
    </Route>

    <Route path="*" element={<NotFoundPage />} />
  </Routes>
)
