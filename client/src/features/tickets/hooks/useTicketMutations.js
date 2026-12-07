import { useCallback, useRef, useState } from 'react'
import {
  createTicket as createTicketService,
  updateTicket as updateTicketService,
  deleteTicket as deleteTicketService,
} from '../services/ticket.service.js'

export const useTicketMutations = () => {
  const [isCreating, setIsCreating] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const createRequestRef = useRef(null)
  const updateRequestRef = useRef(null)
  const deleteRequestRef = useRef(null)

  const create = useCallback((data) => {
    if (createRequestRef.current) {
      return createRequestRef.current
    }

    setIsCreating(true)

    const request = createTicketService(data).finally(() => {
      createRequestRef.current = null
      setIsCreating(false)
    })

    createRequestRef.current = request

    return request
  }, [])

  const update = useCallback((ticketId, data) => {
    if (updateRequestRef.current) {
      return updateRequestRef.current
    }

    setIsUpdating(true)

    const request = updateTicketService(ticketId, data).finally(() => {
      updateRequestRef.current = null
      setIsUpdating(false)
    })

    updateRequestRef.current = request

    return request
  }, [])

  const remove = useCallback((ticketId) => {
    if (deleteRequestRef.current) {
      return deleteRequestRef.current
    }

    setIsDeleting(true)

    const request = deleteTicketService(ticketId).finally(() => {
      deleteRequestRef.current = null
      setIsDeleting(false)
    })

    deleteRequestRef.current = request

    return request
  }, [])

  return { create, update, remove, isCreating, isUpdating, isDeleting }
}
