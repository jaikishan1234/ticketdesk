import { ChevronLeft, ChevronRight } from 'lucide-react'

export const TICKETS_PER_PAGE = 5

const MAX_VISIBLE_PAGE_BUTTONS = 5

const pageButtonClass =
  'inline-flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1B16] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40'

const getVisiblePages = (currentPage, totalPages) => {
  const windowSize = Math.min(MAX_VISIBLE_PAGE_BUTTONS, totalPages)
  let start = Math.max(1, currentPage - Math.floor(windowSize / 2))
  const end = Math.min(totalPages, start + windowSize - 1)
  start = Math.max(1, end - windowSize + 1)

  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
}

const Pagination = ({
  page,
  totalItems,
  onPageChange,
  pageSize = TICKETS_PER_PAGE,
  itemLabel = 'tickets',
}) => {
  const totalPages = Math.ceil(totalItems / pageSize)

  if (totalItems <= pageSize) {
    return null
  }

  // Clamp during render so a shrinking list never renders an empty page.
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const firstItem = (currentPage - 1) * pageSize + 1
  const lastItem = Math.min(currentPage * pageSize, totalItems)
  const visiblePages = getVisiblePages(currentPage, totalPages)

  const goToPage = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage) {
      return
    }

    onPageChange(nextPage)
  }

  return (
    <div className="flex flex-col gap-3 border-t border-[#EADFC8] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:py-2">
      <p className="text-xs text-[#6B6355] sm:text-sm">
        Showing{' '}
        <span className="font-semibold text-[#1F1B16]">
          {firstItem}–{lastItem}
        </span>{' '}
        of <span className="font-semibold text-[#1F1B16]">{totalItems}</span> {itemLabel}
      </p>

      <nav
        aria-label="Pagination"
        className="flex flex-wrap items-center gap-1 sm:justify-end"
      >
        <button
          type="button"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className={`${pageButtonClass} border-[#DDD3BF] bg-white text-[#1F1B16] hover:bg-[#FFF4DC]`}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        {visiblePages.map((pageNumber) => {
          const isActive = pageNumber === currentPage

          return (
            <button
              key={pageNumber}
              type="button"
              onClick={() => goToPage(pageNumber)}
              aria-label={`Go to page ${pageNumber}`}
              aria-current={isActive ? 'page' : undefined}
              className={`${pageButtonClass} ${
                isActive
                  ? 'border-[#FFC93C] bg-[#FFC93C] font-bold text-[#1F1B16]'
                  : 'border-[#DDD3BF] bg-white text-[#1F1B16] hover:bg-[#FFF4DC]'
              }`}
            >
              {pageNumber}
            </button>
          )
        })}

        <button
          type="button"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className={`${pageButtonClass} border-[#DDD3BF] bg-white text-[#1F1B16] hover:bg-[#FFF4DC]`}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>
    </div>
  )
}

export default Pagination
