import { Search, X } from 'lucide-react'

const selectClass =
  'h-10 w-full rounded-xl border border-[#DDD3BF] bg-white px-3 text-sm font-medium text-[#1F1B16] outline-none transition focus:border-[#1F1B16] focus:ring-2 focus:ring-[#FFC93C]/70 sm:w-44'

const AdminTicketFilters = ({
  search,
  onSearchChange,
  onClearSearch,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  hasFilters,
  onClear,
}) => (
  <div className="border-b border-[#EADFC8] px-4 py-4 sm:px-5 lg:py-3">
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div role="search" className="relative flex-1">
        <label htmlFor="admin-ticket-search" className="sr-only">
          Search tickets by title
        </label>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8577]"
          aria-hidden="true"
        />
        <input
          id="admin-ticket-search"
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by ticket title…"
          maxLength={100}
          autoComplete="off"
          className="h-10 w-full rounded-xl border border-[#DDD3BF] bg-white pl-9 pr-10 text-sm text-[#1F1B16] outline-none transition placeholder:text-[#A39B8B] focus:border-[#1F1B16] focus:ring-2 focus:ring-[#FFC93C]/70"
        />
        {search ? (
          <button
            type="button"
            onClick={onClearSearch}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#8C8577] transition hover:bg-[#FFF4DC] hover:text-[#1F1B16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          aria-label="Filter by status"
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
          className={selectClass}
        >
          <option value="">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <select
          aria-label="Filter by priority"
          value={priority}
          onChange={(event) => onPriorityChange(event.target.value)}
          className={selectClass}
        >
          <option value="">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        {hasFilters ? (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#DDD3BF] bg-white px-3 text-sm font-semibold text-[#6B6355] transition hover:bg-[#FFF4DC] hover:text-[#1F1B16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Clear Filters
          </button>
        ) : null}
      </div>
    </div>
  </div>
)

export default AdminTicketFilters
