import { useCallback, useEffect, useRef, useState } from 'react'
import { getTicketById } from '../services/admin.service.js'
import { getApiErrorMessage } from '../../tickets/ticket.helpers.js'

const getInitialState = (ticketId) => ({
  ticketId,
  ticket: null,
  isLoading: true,
  error: null,
})

export const useAdminTicket = (ticketId) => {
  const [state, setState] = useState(() => getInitialState(ticketId))
  const latestRequestRef = useRef(0)

  const loadTicket = useCallback(() => {
    const requestId = latestRequestRef.current + 1
    latestRequestRef.current = requestId

    return getTicketById(ticketId)
      .then((data) => {
        if (latestRequestRef.current !== requestId) {
          return
        }

        setState({
          ticketId,
          ticket: data.ticket,
          isLoading: false,
          error: null,
        })
      })
      .catch((requestError) => {
        if (latestRequestRef.current !== requestId) {
          return
        }

        setState({
          ticketId,
          ticket: null,
          isLoading: false,
          error: {
            status: requestError.response?.status ?? 0,
            message: getApiErrorMessage(
              requestError,
              'We could not load this ticket. Please try again.',
            ),
          },
        })
      })
  }, [ticketId])

  useEffect(() => {
    loadTicket()

    return () => {
      latestRequestRef.current += 1
    }
  }, [loadTicket])

  const refetch = useCallback(() => {
    setState((current) => ({ ...current, isLoading: true, error: null }))

    return loadTicket()
  }, [loadTicket])

  const applyTicketUpdate = useCallback((updatedTicket) => {
    setState((current) => ({ ...current, ticket: updatedTicket }))
  }, [])

  const isStale = state.ticketId !== ticketId

  return {
    ticket: isStale ? null : state.ticket,
    isLoading: isStale || state.isLoading,
    error: isStale ? null : state.error,
    refetch,
    applyTicketUpdate,
  }
}
