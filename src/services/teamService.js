import api from './api'

// Todas las llamadas a /teams. Cada función devuelve directamente los datos (response.data)

export async function getTeams() {
  const response = await api.get('/teams')
  return response.data
}

export async function getTeam(id) {
  const response = await api.get(`/teams/${id}`)
  return response.data
}

export async function getTeamPlayers(id) {
  const response = await api.get(`/teams/${id}/players`)
  return response.data
}

export async function getTeamStats(id) {
  const response = await api.get(`/teams/${id}/stats`)
  return response.data
}

export async function createTeam(team) {
  const response = await api.post('/teams', team)
  return response.data
}

export async function updateTeam(id, team) {
  const response = await api.put(`/teams/${id}`, team)
  return response.data
}

export async function changeTeamLeague(id, league) {
  const response = await api.patch(`/teams/${id}`, { league })
  return response.data
}

// el DELETE devuelve 204 sin cuerpo, así que no hay nada que devolver
export async function deleteTeam(id) {
  await api.delete(`/teams/${id}`)
}
