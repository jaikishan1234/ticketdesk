import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import Alert from '../../../shared/components/Alert.jsx'

const PRIORITIES = ['Low', 'Medium', 'High']
const EDITABLE_FIELDS = ['title', 'description', 'priority']

const fieldClass = (hasError) =>
  `w-full rounded-xl border bg-white px-4 text-[15px] text-[#1F1B16] outline-none transition focus:border-[#1F1B16] focus:ring-2 focus:ring-[#FFC93C]/70 ${
    hasError ? 'border-[#D92D20]' : 'border-[#DDD3BF]'
  }`

const validate = (values) => {
  const nextErrors = {}
  const title = values.title.trim()
  const description = values.description.trim()

  if (!title) {
    nextErrors.title = 'Title is required'
  } else if (title.length < 5 || title.length > 100) {
    nextErrors.title = 'Title must be between 5 and 100 characters'
  }

  if (!description) {
    nextErrors.description = 'Description is required'
  } else if (description.length < 10 || description.length > 2000) {
    nextErrors.description = 'Description must be between 10 and 2000 characters'
  }

  if (!values.priority) {
    nextErrors.priority = 'Priority is required'
  }

  return nextErrors
}

const getFieldErrors = (errors) => {
  const fieldErrors = {}

  errors.forEach(({ field, message }) => {
    if (EDITABLE_FIELDS.includes(field)) {
      fieldErrors[field] = message
    }
  })

  return fieldErrors
}

const TicketForm = ({
  initialValues = {},
  submitLabel = 'Save ticket',
  isSubmitting = false,
  onSubmit,
  cancelTo,
}) => {
  const [form, setForm] = useState({
    title: initialValues.title ?? '',
    description: initialValues.description ?? '',
    priority: initialValues.priority ?? '',
  })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const submittingRef = useRef(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setApiError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (submittingRef.current) {
      return
    }

    const nextErrors = validate(form)
    setErrors(nextErrors)
    setApiError('')

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    submittingRef.current = true

    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
      })
    } catch (error) {
      const data = error.response?.data

      if (data?.errors?.length) {
        setErrors(getFieldErrors(data.errors))
      } else {
        setApiError(data?.message || 'We could not save your ticket. Please try again.')
      }
    } finally {
      submittingRef.current = false
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit} aria-busy={isSubmitting} noValidate>
      {apiError ? <Alert tone="error">{apiError}</Alert> : null}

      <div>
        <label htmlFor="title" className="block text-sm font-semibold text-[#3F3A32]">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'title-error' : undefined}
          className={`mt-2 h-12 ${fieldClass(Boolean(errors.title))}`}
        />
        {errors.title ? (
          <p id="title-error" className="mt-1.5 text-sm font-medium text-[#B42318]">
            {errors.title}
          </p>
        ) : (
          <p className="mt-1.5 text-xs text-[#8C8577]">Between 5 and 100 characters.</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-semibold text-[#3F3A32]">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={6}
          value={form.description}
          onChange={handleChange}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'description-error' : undefined}
          className={`mt-2 min-h-[140px] py-3 ${fieldClass(Boolean(errors.description))}`}
        />
        {errors.description ? (
          <p id="description-error" className="mt-1.5 text-sm font-medium text-[#B42318]">
            {errors.description}
          </p>
        ) : (
          <p className="mt-1.5 text-xs text-[#8C8577]">
            Between 10 and 2,000 characters. Include what happened and what you expected.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="priority" className="block text-sm font-semibold text-[#3F3A32]">
          Priority
        </label>
        <select
          id="priority"
          name="priority"
          value={form.priority}
          onChange={handleChange}
          aria-invalid={Boolean(errors.priority)}
          aria-describedby={errors.priority ? 'priority-error' : undefined}
          className={`mt-2 h-12 ${fieldClass(Boolean(errors.priority))}`}
        >
          <option value="">Select a priority</option>
          {PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>
        {errors.priority ? (
          <p id="priority-error" className="mt-1.5 text-sm font-medium text-[#B42318]">
            {errors.priority}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <Link
          to={cancelTo}
          className="inline-flex h-11 items-center justify-center rounded-xl border border-[#DDD3BF] bg-white px-5 text-sm font-semibold text-[#1F1B16] transition hover:bg-[#FFF4DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#FFC93C] px-6 text-sm font-bold text-[#1F1B16] transition hover:bg-[#FFBF1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Saving…
            </>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </form>
  )
}

export default TicketForm
