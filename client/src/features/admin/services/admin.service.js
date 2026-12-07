import api from '../../../shared/services/api.js'

export const getAllTickets = async ({ status, priority, search } = {}) => {
  const params = {}

  if (status) {
    params.status = status
  }

  if (priority) {
    params.priority = priority
  }

  if (search) {
    params.search = search
  }

  const response = await api.get('/admin/tickets', { params })
  return response.data
}

export const getTicketById = async (ticketId) => {
  const response = await api.get(`/admin/tickets/${ticketId}`)
  return response.data
}

export const updateTicketStatus = async (ticketId, status) => {
  const response = await api.patch(`/admin/tickets/${ticketId}/status`, { status })
  return response.data
}
