import { Navigate, Outlet } from 'react-router-dom'
import { getRoleHomePath } from '../auth.redirects.js'
import { useAuth } from '../hooks/useAuth.js'

const PublicRoute = () => {
  const { user, isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to={getRoleHomePath(user.role)} replace />
  }

  return <Outlet />
}

export default PublicRoute
