import { useCallback } from 'react'
import { useAppStore } from '../../../app/app.store.js'
import {
  register as registerService,
  login as loginService,
  logout as logoutService,
  getMe,
} from '../services/auth.service.js'

export const useAuth = () => {
  const user = useAppStore((state) => state.user)
  const isInitializing = useAppStore((state) => state.isInitializing)
  const setUser = useAppStore((state) => state.setUser)
  const clearUser = useAppStore((state) => state.clearUser)
  const setInitializing = useAppStore((state) => state.setInitializing)

  const register = useCallback((data) => registerService(data), [])

  const login = useCallback(
    async (data) => {
      const response = await loginService(data)
      setUser(response.user)
      return response
    },
    [setUser],
  )

  const logout = useCallback(async () => {
    const response = await logoutService()
    clearUser()
    return response
  }, [clearUser])

  const initializeAuth = useCallback(async () => {
    try {
      const response = await getMe()
      setUser(response.user)
    } catch (error) {
      if (error.response?.status === 401) {
        clearUser()
        return
      }

      throw error
    } finally {
      setInitializing(false)
    }
  }, [setUser, clearUser, setInitializing])

  return {
    user,
    isAuthenticated: user !== null,
    isInitializing,
    register,
    login,
    logout,
    initializeAuth,
  }
}
