import { useCallback, useEffect, useRef, useState } from 'react'
import { getAllTickets } from '../services/admin.service.js'
import { getApiErrorMessage } from '../../tickets/ticket.helpers.js'

const EMPTY_FILTERS = { search: '', status: '', priority: '' }

export const useAdminTickets = () => {
  const [searchInput, setSearchInput] = useState('')
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [tickets, setTickets] = useState([])
  const [summaryTickets, setSummaryTickets] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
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
    loadTickets({ search, status, priority })

    return () => {
      latestRequestRef.current += 1
    }
  }, [loadTickets, search, status, priority])

  const applyFilters = (nextFilters) => {
    const isUnchanged =
      nextFilters.search === search &&
      nextFilters.status === status &&
      nextFilters.priority === priority

    if (isUnchanged) {
      return
    }

    setIsLoading(true)
    setFilters(nextFilters)
  }

  const submitSearch = (event) => {
    event.preventDefault()
    applyFilters({ search: searchInput.trim(), status, priority })
  }

  const changeStatus = (value) => {
    applyFilters({ search: searchInput.trim(), status: value, priority })
  }

  const changePriority = (value) => {
    applyFilters({ search: searchInput.trim(), status, priority: value })
  }

  const clearFilters = () => {
    setSearchInput('')
    applyFilters(EMPTY_FILTERS)
  }

  const refetch = useCallback(() => {
    setIsLoading(true)

    return loadTickets({ search, status, priority })
  }, [loadTickets, search, status, priority])

  return {
    tickets,
    summaryTickets,
    isLoading,
    error,
    refetch,
    searchInput,
    setSearchInput,
    submitSearch,
    filters,
    changeStatus,
    changePriority,
    clearFilters,
    hasFilters: Boolean(search || status || priority),
  }
}
