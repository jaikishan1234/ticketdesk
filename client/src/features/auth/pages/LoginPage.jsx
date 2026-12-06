import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import AuthLayout from '../components/AuthLayout.jsx'
import PasswordInput from '../components/PasswordInput.jsx'
import { getRoleHomePath } from '../auth.redirects.js'
import { useAuth } from '../hooks/useAuth.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldClass = (hasError) =>
  `h-12 w-full rounded-xl border bg-white px-4 text-[15px] text-[#1F1B16] outline-none transition focus:border-[#1F1B16] focus:ring-2 focus:ring-[#FFC93C]/70 ${
    hasError ? 'border-[#D92D20]' : 'border-[#DDD3BF]'
  }`

const LoginPage = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [status, setStatus] = useState(location.state?.message ?? '')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isSubmittingRef = useRef(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setApiError('')
    setStatus('')
  }

  const validate = () => {
    const nextErrors = {}
    const email = form.email.trim()

    if (!email) {
      nextErrors.email = 'Email is required'
    } else if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = 'Enter a valid email address'
    }

    if (!form.password) {
      nextErrors.password = 'Password is required'
    }

    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (isSubmittingRef.current) {
      return
    }

    const nextErrors = validate()
    setErrors(nextErrors)
    setStatus('')

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    isSubmittingRef.current = true
    setApiError('')
    setIsSubmitting(true)

    try {
      const response = await login({ email: form.email.trim(), password: form.password })
      navigate(getRoleHomePath(response.user.role), { replace: true })
    } catch (error) {
      const data = error.response?.data

      if (data?.errors?.length) {
        const fieldErrors = {}

        data.errors.forEach(({ field, message }) => {
          if (field === 'email' || field === 'password') {
            fieldErrors[field] = message
          }
        })

        setErrors(fieldErrors)
      } else {
        setApiError(data?.message || 'Unable to sign in right now. Please try again.')
      }
    } finally {
      isSubmittingRef.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#1F1B16] sm:text-4xl">
        Welcome Back
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[#6B6355]">
        Sign in to pick up where you left off and keep your tickets moving.
      </p>

      {apiError ? (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-[#F4C7C3] bg-[#FEF3F2] px-4 py-3 text-sm font-medium text-[#B42318]"
        >
          {apiError}
        </div>
      ) : null}

      {status ? (
        <div
          role="status"
          className="mt-6 rounded-xl border border-[#ABEFC6] bg-[#ECFDF3] px-4 py-3 text-sm font-medium text-[#067647]"
        >
          {status}
        </div>
      ) : null}

      <form className="mt-8 space-y-5" onSubmit={handleSubmit} aria-busy={isSubmitting} noValidate>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#3F3A32]">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`mt-2 ${fieldClass(Boolean(errors.email))}`}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-sm font-medium text-[#B42318]">
              {errors.email}
            </p>
          ) : null}
        </div>

        <PasswordInput
          id="password"
          label="Password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="current-password"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#FFC93C] text-[15px] font-bold text-[#1F1B16] transition hover:bg-[#FFBF1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Signing in…
            </>
          ) : (
            'Sign In'
          )}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-[#6B6355]">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          className="font-semibold text-[#1F1B16] underline decoration-[#FFC93C] decoration-2 underline-offset-4 hover:decoration-[#1F1B16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
        >
          Create one
        </Link>
      </p>
    </AuthLayout>
  )
}

export default LoginPage
