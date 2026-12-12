import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { getTeams } from '../../services/teamService'
import { getErrorMessage } from '../../services/api'
import { LEAGUES } from '../../utils/labels'
import './teams.css'

export default function Teams() {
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
      <div className="page-title">
        <h1>Equipos</h1>
        <Link to="/teams/new" className="btn">+ Nuevo equipo</Link>
      </div>
      {teams.length === 0 && <p>No hay equipos.</p>}
      <div className="grid">
        {teams.map((team) => (
          // cada tarjeta es un enlace a la página de detalle del equipo
          <Link key={team.id} to={`/teams/${team.id}`} className="card card-link">
            <h2>{team.name}</h2>
            <p>{team.city} · {team.stadium}</p>
            <p>{LEAGUES[team.league]} · Fundado en {team.foundedYear}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
