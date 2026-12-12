import api from './api'

// Todas las llamadas a /players

// filters puede llevar position y/o teamId. Solo mando los que tienen valor
export async function getPlayers(filters = {}) {
  const params = {}
  if (filters.position) params.position = filters.position
  if (filters.teamId) params.teamId = filters.teamId
  const response = await api.get('/players', { params })
  return response.data
}

export async function getPlayer(id) {
  const response = await api.get(`/players/${id}`)
  return response.data
}

export async function createPlayer(player) {
  const response = await api.post('/players', player)
  return response.data
}

export async function updatePlayer(id, player) {
  const response = await api.put(`/players/${id}`, player)
  return response.data
}

export async function changePlayerStatus(id, status) {
  const response = await api.patch(`/players/${id}`, { status })
  return response.data
}

export async function transferPlayer(id, teamId) {
  const response = await api.patch(`/players/${id}/team`, { teamId })
  return response.data
}

export async function deletePlayer(id) {
  await api.delete(`/players/${id}`)
}
