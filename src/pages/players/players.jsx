import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { deletePlayer, getPlayers } from '../../services/playerService'
import { getTeams } from '../../services/teamService'
import { getErrorMessage } from '../../services/api'
import { POSITIONS, STATUSES } from '../../utils/labels'
import './players.css'

export default function Players() {
  const [players, setPlayers] = useState([])
  const [teams, setTeams] = useState([])
  const [position, setPosition] = useState('')   // '' significa "todas"
  const [teamId, setTeamId] = useState('')       // '' significa "todos"

  // equipos para rellenar el desplegable del filtro
  useEffect(() => {
    getTeams()
      .then(setTeams)
      .catch((error) => toast.error(getErrorMessage(error)))
  }, [])

  // pido los jugadores con los filtros. Se repite cada vez que cambia position o teamId
  useEffect(() => {
    getPlayers({ position, teamId })
      .then(setPlayers)
      .catch((error) => toast.error(getErrorMessage(error)))
  }, [position, teamId])

  // DELETE /players/{id}. Si va bien lo quito de la lista sin volver a pedirla a la API
  async function handleDelete(player) {
    if (!window.confirm(`¿Seguro que quieres borrar a ${player.name}?`)) return
    try {
      await deletePlayer(player.id)
      setPlayers(players.filter((p) => p.id !== player.id))
      toast.success(`${player.name} borrado`)
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  return (
    <section>
      <div className="page-title">
        <h1>Jugadores</h1>
        <Link to="/players/new" className="btn">+ Nuevo jugador</Link>
      </div>

      <div className="filters">
        <select value={position} onChange={(event) => setPosition(event.target.value)}>
          <option value="">Todas las posiciones</option>
          {Object.entries(POSITIONS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>

        <select value={teamId} onChange={(event) => setTeamId(event.target.value)}>
          <option value="">Todos los equipos</option>
          {teams.map((team) => (
            <option key={team.id} value={team.id}>{team.name}</option>
          ))}
        </select>
      </div>

      <div className="panel">
        <table>
          <thead>
            <tr>
              <th>Dorsal</th>
              <th>Nombre</th>
              <th>Equipo</th>
              <th>Posición</th>
              <th>Edad</th>
              <th>Estado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {players.map((player) => (
              <tr key={player.id}>
                <td>{player.shirtNumber}</td>
                <td>{player.name}</td>
                <td>{player.teamName}</td>
                <td>{POSITIONS[player.position]}</td>
                <td>{player.age}</td>
                <td>
                  <span className={`badge badge-${player.status.toLowerCase()}`}>
                    {STATUSES[player.status]}
                  </span>
                </td>
                <td className="row-actions">
                  <Link to={`/players/${player.id}/edit`} className="btn btn-small">Editar</Link>
                  <button className="btn btn-danger btn-small" onClick={() => handleDelete(player)}>
                    Borrar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {players.length === 0 && <p className="muted">No hay jugadores con estos filtros.</p>}
      </div>
    </section>
  )
}
