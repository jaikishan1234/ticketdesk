const SUMMARY_STYLES = [
  { label: 'Total Tickets', status: null, dotClassName: 'bg-[#1F1B16]' },
  { label: 'Open', status: 'Open', dotClassName: 'bg-[#175CD3]' },
  { label: 'In Progress', status: 'In Progress', dotClassName: 'bg-[#B54708]' },
  { label: 'Resolved', status: 'Resolved', dotClassName: 'bg-[#067647]' },
]

const TicketSummaryCards = ({ tickets }) => {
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
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-[#1F1B16]">
            {count}
          </p>
        </div>
      ))}
    </div>
  )
}

export default TicketSummaryCards
