import api from '../../../shared/services/api.js'

export const getTickets = async () => {
  const response = await api.get('/tickets')
  return response.data
}

export const getTicketById = async (ticketId) => {
  const response = await api.get(`/tickets/${ticketId}`)
  return response.data
}

export const createTicket = async (data) => {
  const response = await api.post('/tickets', data)
  return response.data
}

export const updateTicket = async (ticketId, data) => {
  const response = await api.patch(`/tickets/${ticketId}`, data)
  return response.data
}

export const deleteTicket = async (ticketId) => {
  const response = await api.delete(`/tickets/${ticketId}`)
  return response.data
}
