import { Loader2, SearchX, Ticket as TicketIcon } from 'lucide-react'
import AdminTicketFilters from '../components/AdminTicketFilters.jsx'
import AdminTicketTable from '../components/AdminTicketTable.jsx'
import TicketSummaryCards from '../../tickets/components/TicketSummaryCards.jsx'
import { useAdminTickets } from '../hooks/useAdminTickets.js'

const AdminTicketsPage = () => {
  const {
    tickets,
    summaryTickets,
    hasSummary,
    isLoading,
    error,
    refetch,
    searchInput,
    changeSearch,
    clearSearch,
    filters,
    changeStatus,
    changePriority,
    clearFilters,
    hasFilters,
  } = useAdminTickets()

  const renderContent = () => {
    if (isLoading && tickets.length === 0) {
      return (
        <div className="flex items-center justify-center gap-3 px-6 py-16">
          <Loader2 className="h-5 w-5 animate-spin text-[#1F1B16]" aria-hidden="true" />
          <p className="text-sm font-semibold text-[#6B6355]">Loading tickets…</p>
        </div>
      )
    }

    if (error) {
      return (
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
      )
    }

    if (tickets.length === 0 && hasFilters) {
      return (
        <div className="flex flex-col items-center px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4DC] text-[#1F1B16]">
            <SearchX className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-base font-bold text-[#1F1B16]">
            No tickets match your filters
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#6B6355]">
            Try a different search term, status or priority.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex h-10 items-center justify-center rounded-xl border border-[#DDD3BF] bg-white px-5 text-sm font-semibold text-[#1F1B16] transition hover:bg-[#FFF4DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
          >
            Clear Filters
          </button>
        </div>
      )
    }

    if (tickets.length === 0) {
      return (
        <div className="flex flex-col items-center px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4DC] text-[#1F1B16]">
            <TicketIcon className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-base font-bold text-[#1F1B16]">No tickets yet</h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#6B6355]">
            Tickets raised by users will appear here as soon as they are created.
          </p>
        </div>
      )
    }

    // Keep the current results visible while a search or filter reloads.
    return (
      <div
        className={`transition-opacity ${isLoading ? 'opacity-60' : ''}`}
        aria-busy={isLoading}
      >
        <AdminTicketTable tickets={tickets} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#1F1B16] sm:text-3xl">
          All Tickets
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B6355]">
          Manage, monitor, and resolve support requests from all users.
        </p>
      </div>

      <TicketSummaryCards
        tickets={summaryTickets}
        isLoading={!hasSummary && isLoading}
        isUnavailable={!hasSummary && Boolean(error)}
      />

      <section className="overflow-hidden rounded-2xl border border-[#EADFC8] bg-white shadow-[0_18px_40px_-34px_rgba(31,27,22,0.45)]">
        <AdminTicketFilters
          search={searchInput}
          onSearchChange={changeSearch}
          onClearSearch={clearSearch}
          status={filters.status}
          onStatusChange={changeStatus}
          priority={filters.priority}
          onPriorityChange={changePriority}
          hasFilters={hasFilters}
          onClear={clearFilters}
        />
        {renderContent()}
      </section>
    </div>
  )
}

export default AdminTicketsPage
