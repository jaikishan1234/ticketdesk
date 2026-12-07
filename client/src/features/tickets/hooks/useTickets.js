import { useCallback, useEffect, useRef, useState } from 'react'
import { getTickets } from '../services/ticket.service.js'
import { getApiErrorMessage } from '../ticket.helpers.js'

export const useTickets = () => {
  const [tickets, setTickets] = useState([])
  const [hasLoaded, setHasLoaded] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const latestRequestRef = useRef(0)

  const loadTickets = useCallback(() => {
    const requestId = latestRequestRef.current + 1
    latestRequestRef.current = requestId

    return getTickets()
      .then((data) => {
        if (latestRequestRef.current !== requestId) {
          return
        }

        setTickets(data.tickets ?? [])
        setHasLoaded(true)
        setError('')
      })
      .catch((requestError) => {
        if (latestRequestRef.current !== requestId) {
          return
        }

        setError(
          getApiErrorMessage(requestError, 'We could not load your tickets. Please try again.'),
        )
      })
      .finally(() => {
        if (latestRequestRef.current === requestId) {
          setIsLoading(false)
        }
      })
  }, [])

  useEffect(() => {
    loadTickets()

    return () => {
      latestRequestRef.current += 1
    }
  }, [loadTickets])

  const refetch = useCallback(() => {
    setIsLoading(true)
    setError('')

    return loadTickets()
  }, [loadTickets])

  const removeTicketFromList = useCallback((ticketId) => {
    setTickets((currentTickets) =>
      currentTickets.filter((ticket) => ticket._id !== ticketId),
    )
  }, [])

  return { tickets, isLoading, error, hasLoaded, refetch, removeTicketFromList }
}
