const SUMMARY_STYLES = [
  { label: 'Total Tickets', status: null, dotClassName: 'bg-[#1F1B16]' },
  { label: 'Open', status: 'Open', dotClassName: 'bg-[#175CD3]' },
  { label: 'In Progress', status: 'In Progress', dotClassName: 'bg-[#B54708]' },
  { label: 'Resolved', status: 'Resolved', dotClassName: 'bg-[#067647]' },
]

const TicketSummaryCards = ({ tickets, isLoading = false, isUnavailable = false }) => {
  const summaries = SUMMARY_STYLES.map(({ label, status, dotClassName }) => ({
    label,
    dotClassName,
    count: status
      ? tickets.filter((ticket) => ticket.status === status).length
      : tickets.length,
  }))

  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {summaries.map(({ label, count, dotClassName }) => (
        <div
          key={label}
          className="rounded-2xl border border-[#EADFC8] bg-white px-5 py-4"
        >
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${dotClassName}`} aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8C8577]">
              {label}
            </p>
          </div>
          <div className="mt-2 flex h-8 items-center text-2xl font-extrabold tracking-tight text-[#1F1B16]">
            {isLoading ? (
              <>
                <span
                  className="h-6 w-12 animate-pulse rounded-md bg-[#F1E9D8]"
                  aria-hidden="true"
                />
                <span className="sr-only">Loading {label}</span>
              </>
            ) : isUnavailable ? (
              <span title="Not available" aria-label="Not available">
                —
              </span>
            ) : (
              <span>{count}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default TicketSummaryCards
