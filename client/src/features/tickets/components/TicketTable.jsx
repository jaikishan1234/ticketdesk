import { Link } from 'react-router-dom'
import { Eye, Pencil, Trash2 } from 'lucide-react'
import TicketPriorityBadge from './TicketPriorityBadge.jsx'
import TicketStatusBadge from './TicketStatusBadge.jsx'
import { formatTicketDate } from '../ticket.helpers.js'

const actionClass =
  'inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#6B6355] transition hover:bg-[#FFF4DC] hover:text-[#1F1B16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2'

const deleteActionClass =
  'inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#B42318] transition hover:bg-[#FEF3F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B42318] focus-visible:ring-offset-2'

const TicketActions = ({ ticket, onDeleteRequest }) => (
  <div className="flex items-center justify-end gap-1">
    <Link
      to={`/tickets/${ticket._id}`}
      aria-label={`View ${ticket.title}`}
      title="View ticket"
      className={actionClass}
    >
      <Eye className="h-4 w-4" aria-hidden="true" />
    </Link>

    {ticket.status === 'Open' ? (
      <>
        <Link
          to={`/tickets/${ticket._id}/edit`}
          aria-label={`Edit ${ticket.title}`}
          title="Edit ticket"
          className={actionClass}
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={() => onDeleteRequest(ticket)}
          aria-label={`Delete ${ticket.title}`}
          title="Delete ticket"
          className={deleteActionClass}
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </>
    ) : null}
  </div>
)

const TicketTable = ({ tickets, onDeleteRequest }) => (
  <>
    <ul className="divide-y divide-[#F1E9D8] md:hidden">
      {tickets.map((ticket) => (
        <li key={ticket._id} className="px-4 py-4">
          <div className="flex items-start justify-between gap-3">
            <Link
              to={`/tickets/${ticket._id}`}
              className="min-w-0 flex-1 break-words text-sm font-semibold text-[#1F1B16] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
            >
              {ticket.title}
            </Link>
            <TicketActions ticket={ticket} onDeleteRequest={onDeleteRequest} />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <TicketStatusBadge status={ticket.status} />
            <TicketPriorityBadge priority={ticket.priority} />
          </div>

          <p className="mt-3 text-xs text-[#8C8577]">
            Created {formatTicketDate(ticket.createdAt)} · Updated{' '}
            {formatTicketDate(ticket.updatedAt)}
          </p>
        </li>
      ))}
    </ul>

    <div className="hidden md:block">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="border-b border-[#EADFC8] text-[11px] font-bold uppercase tracking-[0.12em] text-[#8C8577]">
            <th scope="col" className="w-[30%] px-5 py-3">
              Title
            </th>
            <th scope="col" className="w-[13%] px-3 py-3">
              Priority
            </th>
            <th scope="col" className="w-[15%] px-3 py-3">
              Status
            </th>
            <th scope="col" className="w-[13%] px-3 py-3">
              Created
            </th>
            <th scope="col" className="hidden w-[12%] px-3 py-3 xl:table-cell">
              Updated
            </th>
            <th scope="col" className="w-[16%] px-3 py-3 text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F1E9D8]">
          {tickets.map((ticket) => (
            <tr key={ticket._id} className="transition hover:bg-[#FFFBF2]">
              <td className="px-5 py-4">
                <Link
                  to={`/tickets/${ticket._id}`}
                  title={ticket.title}
                  className="block truncate text-sm font-semibold text-[#1F1B16] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
                >
                  {ticket.title}
                </Link>
              </td>
              <td className="px-3 py-4">
                <TicketPriorityBadge priority={ticket.priority} />
              </td>
              <td className="px-3 py-4">
                <TicketStatusBadge status={ticket.status} />
              </td>
              <td className="px-3 py-4 text-xs text-[#6B6355]">
                {formatTicketDate(ticket.createdAt)}
              </td>
              <td className="hidden px-3 py-4 text-xs text-[#6B6355] xl:table-cell">
                {formatTicketDate(ticket.updatedAt)}
              </td>
              <td className="px-3 py-4">
                <TicketActions ticket={ticket} onDeleteRequest={onDeleteRequest} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
)

export default TicketTable
