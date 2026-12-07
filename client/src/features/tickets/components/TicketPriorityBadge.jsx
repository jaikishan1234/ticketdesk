const PRIORITY_STYLES = {
  Low: 'border-[#D5E3D5] bg-[#F4F8F4] text-[#4B6B52]',
  Medium: 'border-[#FDE7BF] bg-[#FFF8E8] text-[#96620C]',
  High: 'border-[#F4C7C3] bg-[#FEF3F2] text-[#B42318]',
}

const FALLBACK_STYLE = 'border-[#EADFC8] bg-[#FFF4DC] text-[#6B6355]'

const TicketPriorityBadge = ({ priority }) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
      PRIORITY_STYLES[priority] ?? FALLBACK_STYLE
    }`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
    {priority}
  </span>
)

export default TicketPriorityBadge
