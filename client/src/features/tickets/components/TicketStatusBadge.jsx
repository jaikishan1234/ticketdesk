const STATUS_STYLES = {
  Open: 'border-[#B2DDFF] bg-[#EFF8FF] text-[#175CD3]',
  'In Progress': 'border-[#FEDF89] bg-[#FFFAEB] text-[#B54708]',
  Resolved: 'border-[#ABEFC6] bg-[#ECFDF3] text-[#067647]',
}

const FALLBACK_STYLE = 'border-[#EADFC8] bg-[#FFF4DC] text-[#6B6355]'

const TicketStatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
      STATUS_STYLES[status] ?? FALLBACK_STYLE
    }`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
    {status}
  </span>
)

export default TicketStatusBadge
