import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, LogOut } from 'lucide-react'
import { useAuth } from '../hooks/useAuth.js'

const BUTTON_CLASSES = {
  default:
    'inline-flex h-10 items-center gap-2 rounded-xl border border-[#DDD3BF] bg-white px-4 text-sm font-semibold text-[#1F1B16] transition hover:bg-[#FFF4DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
  sidebar:
    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#E9E1D2] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC93C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1B16] disabled:cursor-not-allowed disabled:opacity-60',
}

const ERROR_CLASSES = {
  default: 'mt-2 text-sm font-medium text-[#B42318]',
  sidebar: 'mt-2 text-sm font-medium text-[#FDA29B]',
}

const LogoutButton = ({ variant = 'default' }) => {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [error, setError] = useState('')
  const isLoggingOutRef = useRef(false)

  const handleLogout = async () => {
    if (isLoggingOutRef.current) {
      return
    }

    isLoggingOutRef.current = true
    setIsLoggingOut(true)
    setError('')

    try {
      await logout()
      navigate('/login', { replace: true })
    } catch {
      setError('We could not sign you out. Please try again.')
    } finally {
      isLoggingOutRef.current = false
      setIsLoggingOut(false)
    }
  }

  return (
    <div className={variant === 'sidebar' ? '' : 'text-right'}>
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        className={BUTTON_CLASSES[variant] ?? BUTTON_CLASSES.default}
      >
        {isLoggingOut ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <LogOut className="h-4 w-4" aria-hidden="true" />
        )}
        {isLoggingOut ? 'Signing out…' : 'Sign out'}
      </button>
      {error ? (
        <p role="alert" className={ERROR_CLASSES[variant] ?? ERROR_CLASSES.default}>
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default LogoutButton
