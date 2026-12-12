import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  changeTeamLeague,
  deleteTeam,
  getTeam,
  getTeamPlayers,
  getTeamStats,
} from '../../services/teamService'
import { getErrorMessage } from '../../services/api'
import { LEAGUES, POSITIONS, STATUSES } from '../../utils/labels'
import StatsChart from '../../components/statsChart/statsChart'
import './teamDetail.css'

export default function TeamDetail() {
  const { id } = useParams()   // el id que viene en la URL: /teams/3
  const navigate = useNavigate()

  const [team, setTeam] = useState(null)
  const [players, setPlayers] = useState([])
  const [stats, setStats] = useState(null)

  // pido las tres cosas a la vez: el equipo, su plantilla y sus estadísticas
  useEffect(() => {
    Promise.all([getTeam(id), getTeamPlayers(id), getTeamStats(id)])
      .then(([teamData, playersData, statsData]) => {
        setTeam(teamData)
        setPlayers(playersData)
        setStats(statsData)
      })
      .catch((error) => {
        toast.error(getErrorMessage(error))
        navigate('/teams')   // si el equipo no existe (404) vuelvo al listado
      })
  }, [id, navigate])

  // PATCH /teams/{id} con la liga elegida en el select
  async function handleLeagueChange(event) {
    try {
      const updated = await changeTeamLeague(id, event.target.value)
      setTeam(updated)
      toast.success(`${updated.name} ahora juega en ${LEAGUES[updated.league]}`)
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  // DELETE /teams/{id}. Si tiene jugadores la API da 409 y enseño su mensaje
  async function handleDelete() {
    if (!window.confirm(`¿Seguro que quieres borrar ${team.name}?`)) return
    try {
      await deleteTeam(id)
      toast.success('Equipo borrado')
      navigate('/teams')
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  if (!team || !stats) return <p>Cargando equipo...</p>

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>{team.name}</h1>
          <p className="muted">
            {team.city} · {team.stadium} · Fundado en {team.foundedYear}
            {team.professional ? ' · Profesional' : ' · Amateur'}
          </p>
        </div>
        <div className="actions">
          <select value={team.league} onChange={handleLeagueChange}>
            {Object.entries(LEAGUES).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          <Link to={`/teams/${team.id}/edit`} className="btn">Editar</Link>
          <button className="btn btn-danger" onClick={handleDelete}>Borrar equipo</button>
        </div>
      </div>

      <div className="panel">
        <h2>Estadísticas</h2>
        <p className="muted">
          {stats.totalPlayers} jugadores · Edad media: {stats.averageAge} años
        </p>
        <StatsChart stats={stats} />
      </div>

      <div className="panel">
        <h2>Plantilla</h2>
        {players.length === 0 ? (
          <p className="muted">Este equipo no tiene jugadores.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Dorsal</th>
                <th>Nombre</th>
                <th>Posición</th>
                <th>Edad</th>
                <th>Nacionalidad</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {players.map((player) => (
                <tr key={player.id}>
                  <td>{player.shirtNumber}</td>
                  <td>{player.name}</td>
                  <td>{POSITIONS[player.position]}</td>
                  <td>{player.age}</td>
                  <td>{player.nationality}</td>
                  <td>
                    <span className={`badge badge-${player.status.toLowerCase()}`}>
                      {STATUSES[player.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}
