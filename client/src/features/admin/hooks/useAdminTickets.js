import { useCallback, useEffect, useRef, useState } from 'react'
import { getAllTickets } from '../services/admin.service.js'
import { getApiErrorMessage } from '../../tickets/ticket.helpers.js'

const EMPTY_FILTERS = { search: '', status: '', priority: '' }
const SEARCH_DEBOUNCE_MS = 400

export const useAdminTickets = () => {
  const [searchInput, setSearchInput] = useState('')
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [tickets, setTickets] = useState([])
  const [summaryTickets, setSummaryTickets] = useState([])
  const [hasSummary, setHasSummary] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const filtersRef = useRef(EMPTY_FILTERS)
  const searchTimerRef = useRef(null)
  const latestRequestRef = useRef(0)

  const { search, status, priority } = filters

  const loadTickets = useCallback((query) => {
    const requestId = latestRequestRef.current + 1
    latestRequestRef.current = requestId

    return getAllTickets(query)
      .then((data) => {
        if (latestRequestRef.current !== requestId) {
          return
        }

        const ticketList = data.tickets ?? []
        setTickets(ticketList)

        // The unfiltered response also feeds the summary cards, so they never
        // show filtered counts and no extra request is needed on page load.
        if (!query.search && !query.status && !query.priority) {
          setSummaryTickets(ticketList)
          setHasSummary(true)
        }

        setError('')
      })
      .catch((requestError) => {
        if (latestRequestRef.current !== requestId) {
          return
        }

        setError(
          getApiErrorMessage(requestError, 'We could not load tickets. Please try again.'),
        )
      })
      .finally(() => {
        if (latestRequestRef.current === requestId) {
          setIsLoading(false)
        }
      })
  }, [])

  useEffect(() => {
    loadTickets(filters)

    return () => {
      latestRequestRef.current += 1
    }
  }, [loadTickets, filters])

  useEffect(() => {
    return () => {
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current)
      }
    }
  }, [])

  const applyFilters = (nextFilters) => {
    const current = filtersRef.current
    const isUnchanged =
      nextFilters.search === current.search &&
      nextFilters.status === current.status &&
      nextFilters.priority === current.priority

    if (isUnchanged) {
      return
    }

    filtersRef.current = nextFilters
    setIsLoading(true)
    setFilters(nextFilters)
  }

  const cancelPendingSearch = () => {
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current)
      searchTimerRef.current = null
    }
  }

  const changeSearch = (value) => {
    setSearchInput(value)

    const trimmedValue = value.trim()
    const currentFilters = filtersRef.current

    cancelPendingSearch()

    if (trimmedValue === currentFilters.search) {
      return
    }

    // Clearing the input restores results right away; typing is debounced.
    if (!trimmedValue) {
      applyFilters({ ...currentFilters, search: '' })
      return
    }

    searchTimerRef.current = setTimeout(() => {
      searchTimerRef.current = null
      applyFilters({ ...filtersRef.current, search: trimmedValue })
    }, SEARCH_DEBOUNCE_MS)
  }

  const clearSearch = () => {
    cancelPendingSearch()
    setSearchInput('')
    applyFilters({ ...filtersRef.current, search: '' })
  }

  const changeStatus = (value) => {
    cancelPendingSearch()
    applyFilters({ ...filtersRef.current, search: searchInput.trim(), status: value })
  }

  const changePriority = (value) => {
    cancelPendingSearch()
    applyFilters({ ...filtersRef.current, search: searchInput.trim(), priority: value })
  }

  const clearFilters = () => {
    cancelPendingSearch()
    setSearchInput('')
    applyFilters(EMPTY_FILTERS)
  }

  const refetch = useCallback(() => {
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current)
      searchTimerRef.current = null
    }

    setIsLoading(true)

    return loadTickets(filtersRef.current)
  }, [loadTickets])

  return {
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
    hasFilters: Boolean(search || status || priority),
  }
}
