import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

const PasswordInput = ({ id, label, value, onChange, error, autoComplete }) => {
  const [isVisible, setIsVisible] = useState(false)
  const errorId = `${id}-error`

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-[#3F3A32]">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          name={id}
          type={isVisible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`h-12 w-full rounded-xl border bg-white pl-4 pr-12 text-[15px] text-[#1F1B16] outline-none transition focus:border-[#1F1B16] focus:ring-2 focus:ring-[#FFC93C]/70 ${
            error ? 'border-[#D92D20]' : 'border-[#DDD3BF]'
          }`}
        />
        <button
          type="button"
          onClick={() => setIsVisible((visible) => !visible)}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          aria-pressed={isVisible}
          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#6B6355] transition hover:bg-[#FFF4DC] hover:text-[#1F1B16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16]"
        >
          {isVisible ? (
            <EyeOff className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Eye className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>
      {error ? (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-[#B42318]">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default PasswordInput
