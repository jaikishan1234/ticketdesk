import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Loader2, Plus, Ticket as TicketIcon } from 'lucide-react'
import ConfirmDialog from '../../../shared/components/ConfirmDialog.jsx'
import Pagination, { TICKETS_PER_PAGE } from '../../../shared/components/Pagination.jsx'
import TicketSummaryCards from '../components/TicketSummaryCards.jsx'
import TicketTable from '../components/TicketTable.jsx'
import { useTickets } from '../hooks/useTickets.js'
import { useTicketMutations } from '../hooks/useTicketMutations.js'
import { getApiErrorMessage } from '../ticket.helpers.js'

const TicketsPage = () => {
  const { tickets, isLoading, error, refetch, removeTicketFromList, hasLoaded } = useTickets()
  const { remove, isDeleting } = useTicketMutations()

  const [ticketToDelete, setTicketToDelete] = useState(null)
  const [deleteError, setDeleteError] = useState('')
  const [page, setPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(tickets.length / TICKETS_PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const paginatedTickets = tickets.slice(
    (currentPage - 1) * TICKETS_PER_PAGE,
    currentPage * TICKETS_PER_PAGE,
  )

  const handleDeleteRequest = (ticket) => {
    setDeleteError('')
    setTicketToDelete(ticket)
  }

  const handleDeleteCancel = () => {
    if (isDeleting) {
      return
    }

    setDeleteError('')
    setTicketToDelete(null)
  }

  const handleDeleteConfirm = async () => {
    if (!ticketToDelete) {
      return
    }

    setDeleteError('')

    try {
      await remove(ticketToDelete._id)
      removeTicketFromList(ticketToDelete._id)
      setTicketToDelete(null)
      toast.success('Ticket deleted successfully.')
    } catch (requestError) {
      setDeleteError(
        getApiErrorMessage(requestError, 'We could not delete this ticket. Please try again.'),
      )

      // The ticket may have changed status on the server, so refresh the list behind the dialog.
      refetch()
    }
  }

  return (
    <div className="space-y-6 lg:space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#1F1B16] sm:text-3xl">
            My Tickets
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B6355]">
            Create, manage, and track your support requests.
          </p>
        </div>
        <Link
          to="/tickets/new"
          className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-[#FFC93C] px-5 text-sm font-bold text-[#1F1B16] transition hover:bg-[#FFBF1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2 sm:self-auto"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Create Ticket
        </Link>
      </div>

      <TicketSummaryCards
        tickets={tickets}
        isLoading={isLoading && !hasLoaded}
        isUnavailable={Boolean(error) && !hasLoaded}
      />

      <section className="overflow-hidden rounded-2xl border border-[#EADFC8] bg-white shadow-[0_18px_40px_-34px_rgba(31,27,22,0.45)]">
        {isLoading ? (
          <div className="flex items-center justify-center gap-3 px-6 py-16">
            <Loader2 className="h-5 w-5 animate-spin text-[#1F1B16]" aria-hidden="true" />
            <p className="text-sm font-semibold text-[#6B6355]">Loading your tickets…</p>
          </div>
        ) : error ? (
          <div className="px-5 py-12 text-center sm:px-8">
            <p
              role="alert"
              className="mx-auto max-w-md rounded-xl border border-[#F4C7C3] bg-[#FEF3F2] px-4 py-3 text-sm font-medium text-[#B42318]"
            >
              {error}
            </p>
            <button
              type="button"
              onClick={refetch}
              className="mt-5 inline-flex h-10 items-center justify-center rounded-xl border border-[#DDD3BF] bg-white px-5 text-sm font-semibold text-[#1F1B16] transition hover:bg-[#FFF4DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
            >
              Try again
            </button>
          </div>
        ) : tickets.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4DC] text-[#1F1B16]">
              <TicketIcon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-base font-bold text-[#1F1B16]">No tickets yet</h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#6B6355]">
              Create your first ticket and it will appear here with its current status.
            </p>
            <Link
              to="/tickets/new"
              className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#FFC93C] px-5 text-sm font-bold text-[#1F1B16] transition hover:bg-[#FFBF1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Create Ticket
            </Link>
          </div>
        ) : (
          <>
            <TicketTable tickets={paginatedTickets} onDeleteRequest={handleDeleteRequest} />
            <Pagination
              page={currentPage}
              totalItems={tickets.length}
              onPageChange={setPage}
            />
          </>
        )}
      </section>

      {ticketToDelete ? (
        <ConfirmDialog
          title="Delete this ticket?"
          description={`"${ticketToDelete.title}" will be permanently deleted. This action cannot be undone.`}
          confirmLabel="Delete"
          isPending={isDeleting}
          error={deleteError}
          onCancel={handleDeleteCancel}
          onConfirm={handleDeleteConfirm}
        />
      ) : null}
    </div>
  )
}

export default TicketsPage
