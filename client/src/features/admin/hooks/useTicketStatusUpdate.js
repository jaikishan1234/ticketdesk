import { useCallback, useRef, useState } from 'react'
import { updateTicketStatus } from '../services/admin.service.js'

export const useTicketStatusUpdate = () => {
  const [isUpdating, setIsUpdating] = useState(false)
  const updateRequestRef = useRef(null)

  const updateStatus = useCallback((ticketId, status) => {
    if (updateRequestRef.current) {
      return updateRequestRef.current
    }

    setIsUpdating(true)

    const request = updateTicketStatus(ticketId, status).finally(() => {
      updateRequestRef.current = null
      setIsUpdating(false)
    })

    updateRequestRef.current = request

    return request
  }, [])

  return { updateStatus, isUpdating }
}
