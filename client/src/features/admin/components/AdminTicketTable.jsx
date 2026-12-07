import { Link } from 'react-router-dom'
import { Eye } from 'lucide-react'
import TicketPriorityBadge from '../../tickets/components/TicketPriorityBadge.jsx'
import TicketStatusBadge from '../../tickets/components/TicketStatusBadge.jsx'
import { formatTicketDate } from '../../tickets/ticket.helpers.js'

const getCreatorName = (ticket) => ticket.creator?.name || 'Unknown user'
const getCreatorEmail = (ticket) => ticket.creator?.email || 'No email available'

const viewLinkClass =
  'inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#DDD3BF] bg-white px-2.5 text-xs font-semibold text-[#1F1B16] transition hover:bg-[#FFF4DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2'

const AdminTicketTable = ({ tickets }) => (
  <>
    <ul className="divide-y divide-[#F1E9D8] md:hidden">
      {tickets.map((ticket) => (
        <li key={ticket._id} className="px-4 py-4">
          <div className="flex items-start justify-between gap-3">
            <Link
              to={`/admin/tickets/${ticket._id}`}
              className="min-w-0 flex-1 break-words text-sm font-semibold text-[#1F1B16] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
            >
              {ticket.title}
            </Link>
            <Link
              to={`/admin/tickets/${ticket._id}`}
              aria-label={`View ${ticket.title}`}
              className={viewLinkClass}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              View
            </Link>
          </div>

          <p className="mt-2 min-w-0 text-xs text-[#6B6355]">
            <span className="font-semibold text-[#3F3A32]">{getCreatorName(ticket)}</span>
            {' · '}
            <span className="break-all">{getCreatorEmail(ticket)}</span>
          </p>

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

    <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-[860px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[#EADFC8] text-[11px] font-bold uppercase tracking-[0.12em] text-[#8C8577]">
            <th scope="col" className="px-5 py-3">
              Title
            </th>
            <th scope="col" className="px-3 py-3">
              Created by
            </th>
            <th scope="col" className="px-3 py-3">
              Priority
            </th>
            <th scope="col" className="px-3 py-3">
              Status
            </th>
            <th scope="col" className="px-3 py-3">
              Created
            </th>
            <th scope="col" className="hidden px-3 py-3 xl:table-cell">
              Updated
            </th>
            <th scope="col" className="px-5 py-3 text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F1E9D8]">
          {tickets.map((ticket) => (
            <tr key={ticket._id} className="transition hover:bg-[#FFFBF2]">
              <td className="px-5 py-4">
                <div className="max-w-[240px]">
                  <Link
                    to={`/admin/tickets/${ticket._id}`}
                    title={ticket.title}
                    className="block truncate text-sm font-semibold text-[#1F1B16] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
                  >
                    {ticket.title}
                  </Link>
                </div>
              </td>
              <td className="px-3 py-4">
                <div className="max-w-[190px]">
                  <p className="truncate text-sm font-medium text-[#1F1B16]">
                    {getCreatorName(ticket)}
                  </p>
                  <p className="truncate text-xs text-[#8C8577]">{getCreatorEmail(ticket)}</p>
                </div>
              </td>
              <td className="px-3 py-4">
                <TicketPriorityBadge priority={ticket.priority} />
              </td>
              <td className="px-3 py-4">
                <TicketStatusBadge status={ticket.status} />
              </td>
              <td className="whitespace-nowrap px-3 py-4 text-xs text-[#6B6355]">
                {formatTicketDate(ticket.createdAt)}
              </td>
              <td className="hidden whitespace-nowrap px-3 py-4 text-xs text-[#6B6355] xl:table-cell">
                {formatTicketDate(ticket.updatedAt)}
              </td>
              <td className="px-5 py-4 text-right">
                <Link
                  to={`/admin/tickets/${ticket._id}`}
                  aria-label={`View ${ticket.title}`}
                  className={viewLinkClass}
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
)

export default AdminTicketTable
