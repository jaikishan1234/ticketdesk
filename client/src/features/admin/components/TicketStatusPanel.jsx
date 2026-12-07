import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import Alert from '../../../shared/components/Alert.jsx'
import TicketStatusBadge from '../../tickets/components/TicketStatusBadge.jsx'
import { getApiErrorMessage } from '../../tickets/ticket.helpers.js'
import { useTicketStatusUpdate } from '../hooks/useTicketStatusUpdate.js'

const STATUS_OPTIONS = ['Open', 'In Progress', 'Resolved']

const TicketStatusPanel = ({ ticket, onUpdated }) => {
  const { updateStatus, isUpdating } = useTicketStatusUpdate()
  const [selectedStatus, setSelectedStatus] = useState(ticket.status)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const isUnchanged = selectedStatus === ticket.status

  const handleChange = (event) => {
    setSelectedStatus(event.target.value)
    setSuccessMessage('')
    setErrorMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setSuccessMessage('')
    setErrorMessage('')

    try {
      const response = await updateStatus(ticket._id, selectedStatus)
      setSuccessMessage('Ticket status updated successfully.')

      if (response.ticket) {
        onUpdated(response.ticket)
      }
    } catch (requestError) {
      setErrorMessage(
        getApiErrorMessage(
          requestError,
          'We could not update the ticket status. Please try again.',
        ),
      )
    }
  }

  return (
    <section className="rounded-2xl border border-[#EADFC8] bg-white p-5">
      <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8C8577]">
        Update status
      </h2>

      <div className="mt-3 flex items-center gap-2">
        <span className="text-sm text-[#6B6355]">Current</span>
        <TicketStatusBadge status={ticket.status} />
      </div>

      <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="admin-ticket-status" className="block text-sm font-semibold text-[#3F3A32]">
            New status
          </label>
          <select
            id="admin-ticket-status"
            value={selectedStatus}
            onChange={handleChange}
            disabled={isUpdating}
            className="mt-2 h-11 w-full rounded-xl border border-[#DDD3BF] bg-white px-3 text-sm font-medium text-[#1F1B16] outline-none transition focus:border-[#1F1B16] focus:ring-2 focus:ring-[#FFC93C]/70 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={isUpdating || isUnchanged}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FFC93C] px-5 text-sm font-bold text-[#1F1B16] transition hover:bg-[#FFBF1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isUpdating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Updating…
            </>
          ) : (
            'Update Status'
          )}
        </button>
      </form>

      {successMessage ? (
        <div className="mt-4">
          <Alert tone="success">{successMessage}</Alert>
        </div>
      ) : null}

      {errorMessage ? (
        <div className="mt-4">
          <Alert tone="error">{errorMessage}</Alert>
        </div>
      ) : null}

      <p className="mt-4 text-xs leading-relaxed text-[#8C8577]">
        Administrators can only change the status. Title, description, priority and timestamps
        remain untouched.
      </p>
    </section>
  )
}

export default TicketStatusPanel
