import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ArrowLeft, Loader2 } from 'lucide-react'
import TicketForm from '../components/TicketForm.jsx'
import { useTicket } from '../hooks/useTicket.js'
import { useTicketMutations } from '../hooks/useTicketMutations.js'

const EditTicketPage = () => {
  const { id } = useParams()
  const { ticket, isLoading, error, refetch } = useTicket(id)
  const { update, isUpdating } = useTicketMutations()
  const navigate = useNavigate()

  const handleUpdate = async (values) => {
    await update(id, values)
    toast.success('Ticket updated successfully.')
    navigate(`/tickets/${id}`, { replace: true })
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#EADFC8] bg-white px-6 py-16">
        <Loader2 className="h-5 w-5 animate-spin text-[#1F1B16]" aria-hidden="true" />
        <p className="text-sm font-semibold text-[#6B6355]">Loading ticket…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[#EADFC8] bg-white px-5 py-12 text-center sm:px-8">
        <h1 className="text-lg font-bold text-[#1F1B16]">We could not load this ticket</h1>
        <p role="alert" className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6B6355]">
          {error.message}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={refetch}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-[#DDD3BF] bg-white px-5 text-sm font-semibold text-[#1F1B16] transition hover:bg-[#FFF4DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
          >
            Try again
          </button>
          <Link
            to="/tickets"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-[#DDD3BF] bg-white px-5 text-sm font-semibold text-[#1F1B16] transition hover:bg-[#FFF4DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
          >
            Back to My Tickets
          </Link>
        </div>
      </div>
    )
  }

  if (!ticket) {
    return null
  }

  if (ticket.status !== 'Open') {
    return (
      <div className="space-y-6">
        <Link
          to={`/tickets/${ticket._id}`}
          className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-[#6B6355] transition hover:text-[#1F1B16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to ticket
        </Link>
        <div className="rounded-2xl border border-[#EADFC8] bg-white px-5 py-12 text-center sm:px-8">
          <h1 className="text-lg font-bold text-[#1F1B16]">This ticket can no longer be edited</h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6B6355]">
            Only open tickets can be edited. This ticket is currently {ticket.status}.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          to={`/tickets/${ticket._id}`}
          className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-[#6B6355] transition hover:text-[#1F1B16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to ticket
        </Link>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#1F1B16] sm:text-3xl">
          Edit Ticket
        </h1>
        <p className="mt-2 max-w-2xl truncate text-sm leading-relaxed text-[#6B6355]">
          {ticket.title}
        </p>
      </div>

      <section className="max-w-3xl rounded-2xl border border-[#EADFC8] bg-white p-5 shadow-[0_18px_40px_-34px_rgba(31,27,22,0.45)] sm:p-8">
        <TicketForm
          initialValues={{
            title: ticket.title,
            description: ticket.description,
            priority: ticket.priority,
          }}
          submitLabel="Save changes"
          isSubmitting={isUpdating}
          onSubmit={handleUpdate}
          cancelTo={`/tickets/${ticket._id}`}
        />
      </section>
    </div>
  )
}

export default EditTicketPage
