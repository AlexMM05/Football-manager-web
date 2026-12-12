import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { getTeams } from '../services/teamService'
import { getErrorMessage } from '../services/api'
import { LEAGUES } from '../utils/labels'

function TeamsPage() {
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)

  // al entrar en la página pido los equipos a la API (GET /teams)
  useEffect(() => {
    getTeams()
      .then(setTeams)
      .catch((error) => toast.error(getErrorMessage(error)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Cargando equipos...</p>

  return (
    <section>
      <h1>Equipos</h1>
      {teams.length === 0 && <p>No hay equipos.</p>}
      <div className="grid">
        {teams.map((team) => (
          <article key={team.id} className="card">
            <h2>{team.name}</h2>
            <p>{team.city} · {team.stadium}</p>
            <p>{LEAGUES[team.league]} · Fundado en {team.foundedYear}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TeamsPage
