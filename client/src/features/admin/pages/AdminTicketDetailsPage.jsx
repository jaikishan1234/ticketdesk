import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Loader2, Ticket as TicketIcon } from 'lucide-react'
import TicketPriorityBadge from '../../tickets/components/TicketPriorityBadge.jsx'
import TicketStatusBadge from '../../tickets/components/TicketStatusBadge.jsx'
import TicketStatusPanel from '../components/TicketStatusPanel.jsx'
import { useAdminTicket } from '../hooks/useAdminTicket.js'
import { formatTicketDateTime } from '../../tickets/ticket.helpers.js'

const AdminTicketDetailsPage = () => {
  const { id } = useParams()
  const { ticket, isLoading, error, refetch, applyTicketUpdate } = useAdminTicket(id)

  const backLink = (
    <Link
      to="/admin/tickets"
      className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-[#6B6355] transition hover:text-[#1F1B16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Back to All Tickets
    </Link>
  )

  if (isLoading) {
    return (
      <div className="space-y-6">
        {backLink}
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#EADFC8] bg-white px-6 py-16">
          <Loader2 className="h-5 w-5 animate-spin text-[#1F1B16]" aria-hidden="true" />
          <p className="text-sm font-semibold text-[#6B6355]">Loading ticket…</p>
        </div>
      </div>
    )
  }

  if (error) {
    const isMissing = error.status === 404 || error.status === 400

    return (
      <div className="space-y-6">
        {backLink}
        <div className="rounded-2xl border border-[#EADFC8] bg-white px-5 py-12 text-center sm:px-8">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4DC] text-[#1F1B16]">
            <TicketIcon className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-lg font-bold text-[#1F1B16]">
            {isMissing ? 'Ticket not found' : 'We could not load this ticket'}
          </h1>
          <p role="alert" className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6B6355]">
            {error.message}
          </p>
          {isMissing ? null : (
            <button
              type="button"
              onClick={refetch}
              className="mt-5 inline-flex h-10 items-center justify-center rounded-xl border border-[#DDD3BF] bg-white px-5 text-sm font-semibold text-[#1F1B16] transition hover:bg-[#FFF4DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
            >
              Try again
            </button>
          )}
        </div>
      </div>
    )
  }

  if (!ticket) {
    return null
  }

  return (
    <div className="space-y-6">
      {backLink}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="max-w-3xl rounded-2xl border border-[#EADFC8] bg-white p-5 shadow-[0_18px_40px_-34px_rgba(31,27,22,0.45)] sm:p-8 xl:max-w-none">
          <div className="flex flex-wrap items-center gap-2">
            <TicketStatusBadge status={ticket.status} />
            <TicketPriorityBadge priority={ticket.priority} />
          </div>

          <h1 className="mt-3 break-words text-2xl font-extrabold tracking-tight text-[#1F1B16]">
            {ticket.title}
          </h1>

          <div className="mt-6 border-t border-[#F1E9D8] pt-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8C8577]">
              Description
            </h2>
            <p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-[#3F3A32]">
              {ticket.description}
            </p>
          </div>

          <dl className="mt-6 grid gap-5 border-t border-[#F1E9D8] pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-[#8C8577]">
                Created
              </dt>
              <dd className="mt-1 text-sm text-[#3F3A32]">
                {formatTicketDateTime(ticket.createdAt)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-[#8C8577]">
                Last updated
              </dt>
              <dd className="mt-1 text-sm text-[#3F3A32]">
                {formatTicketDateTime(ticket.updatedAt)}
              </dd>
            </div>
            <div className="min-w-0 sm:col-span-2">
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-[#8C8577]">
                Ticket ID
              </dt>
              <dd className="mt-1 break-all font-mono text-xs text-[#6B6355]">{ticket._id}</dd>
            </div>
          </dl>
        </article>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-[#EADFC8] bg-white p-5">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8C8577]">
              Raised by
            </h2>
            <p className="mt-3 break-words text-sm font-semibold text-[#1F1B16]">
              {ticket.creator?.name || 'Unknown user'}
            </p>
            <p className="mt-1 break-all text-sm text-[#6B6355]">
              {ticket.creator?.email || 'No email available'}
            </p>
          </section>

          <TicketStatusPanel
            key={ticket._id}
            ticket={ticket}
            onUpdated={applyTicketUpdate}
          />
        </aside>
      </div>
    </div>
  )
}

export default AdminTicketDetailsPage
