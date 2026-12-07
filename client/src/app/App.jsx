import { useEffect, useRef, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AlertCircle, Loader2 } from 'lucide-react'
import { AppRoutes } from './app.routes.jsx'
import { useAuth } from '../features/auth/hooks/useAuth.js'

const TOAST_OPTIONS = {
  duration: 3000,
  style: {
    maxWidth: 'min(22rem, calc(100vw - 2rem))',
    background: '#FFFFFF',
    color: '#1F1B16',
    border: '1px solid #EADFC8',
    borderRadius: '0.85rem',
    boxShadow: '0 18px 40px -30px rgba(31, 27, 22, 0.5)',
    fontSize: '0.875rem',
    fontWeight: 600,
    lineHeight: 1.4,
    padding: '0.7rem 0.9rem',
  },
  success: {
    duration: 3000,
    iconTheme: { primary: '#067647', secondary: '#ECFDF3' },
  },
  error: {
    duration: 4000,
    iconTheme: { primary: '#B42318', secondary: '#FEF3F2' },
  },
}

const getInitializationMessage = (error) => {
  if (error?.response) {
    return 'The TicketDesk server could not restore your session. Please try again in a moment.'
  }

  return 'We could not reach the TicketDesk server. Check your connection and try again.'
}

function App() {
  const { isInitializing, initializeAuth } = useAuth()
  const [initError, setInitError] = useState(null)
  const [isRetrying, setIsRetrying] = useState(false)
  const hasInitialized = useRef(false)

  useEffect(() => {
    if (hasInitialized.current) {
      return
    }

    hasInitialized.current = true

    const restoreSession = async () => {
      try {
        await initializeAuth()
      } catch (error) {
        setInitError(error)
      }
    }

    restoreSession()
  }, [initializeAuth])

  const handleRetry = async () => {
    if (isRetrying) {
      return
    }

    setIsRetrying(true)

    try {
      await initializeAuth()
      setInitError(null)
    } catch (error) {
      setInitError(error)
    } finally {
      setIsRetrying(false)
    }
  }

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6EFE3] px-4">
        <div className="flex items-center gap-3 rounded-2xl border border-[#EADFC8] bg-white px-6 py-5">
          <Loader2 className="h-5 w-5 animate-spin text-[#1F1B16]" aria-hidden="true" />
          <p className="text-sm font-semibold text-[#3F3A32]">Restoring your session…</p>
        </div>
      </div>
    )
  }

  if (initError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6EFE3] px-4 py-8">
        <div className="w-full max-w-md rounded-[2rem] border border-[#EADFC8] bg-white p-8 text-center sm:p-10">
          <AlertCircle className="mx-auto h-10 w-10 text-[#B42318]" aria-hidden="true" />
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#1F1B16]">
            We couldn&apos;t start TicketDesk
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6B6355]" role="alert">
            {getInitializationMessage(initError)}
          </p>
          <button
            type="button"
            onClick={handleRetry}
            disabled={isRetrying}
            className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#FFC93C] px-6 text-sm font-bold text-[#1F1B16] transition hover:bg-[#FFBF1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isRetrying ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Retrying…
              </>
            ) : (
              'Try again'
            )}
          </button>
        </div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Toaster position="bottom-right" toastOptions={TOAST_OPTIONS} />
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
