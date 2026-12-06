import { Navigate, Outlet } from 'react-router-dom'
import { getRoleHomePath } from '../auth.redirects.js'
import { useAuth } from '../hooks/useAuth.js'

const ProtectedRoute = ({ role }) => {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (user.role !== role) {
    return <Navigate to={getRoleHomePath(user.role)} replace />
  }

  return <Outlet />
}

export default ProtectedRoute
