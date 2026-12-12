import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  changePlayerStatus,
  deletePlayer,
  getPlayers,
  transferPlayer,
} from '../../services/playerService'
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

  // cambia un jugador de la lista por la versión nueva que devuelve la API
  function replacePlayer(updated) {
    setPlayers(players.map((p) => (p.id === updated.id ? updated : p)))
  }

  // PATCH /players/{id} con el estado elegido en el select de la fila
  async function handleStatusChange(player, status) {
    try {
      const updated = await changePlayerStatus(player.id, status)
      replacePlayer(updated)
      toast.success(`${updated.name}: ${STATUSES[updated.status]}`)
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  // PATCH /players/{id}/team. Si el dorsal ya está cogido en el otro equipo, la API da 409
  async function handleTransfer(player, newTeamId) {
    try {
      const updated = await transferPlayer(player.id, Number(newTeamId))
      // si estoy filtrando por equipo, el jugador traspasado ya no pinta nada en esta lista
      if (teamId && updated.teamId !== Number(teamId)) {
        setPlayers(players.filter((p) => p.id !== updated.id))
      } else {
        replacePlayer(updated)
      }
      toast.success(`${updated.name} traspasado a ${updated.teamName}`)
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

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
                <td>
                  <select
                    value={player.teamId}
                    onChange={(event) => handleTransfer(player, event.target.value)}
                  >
                    {teams.map((team) => (
                      <option key={team.id} value={team.id}>{team.name}</option>
                    ))}
                  </select>
                </td>
                <td>{POSITIONS[player.position]}</td>
                <td>{player.age}</td>
                <td>
                  <select
                    className={`status-select badge-${player.status.toLowerCase()}`}
                    value={player.status}
                    onChange={(event) => handleStatusChange(player, event.target.value)}
                  >
                    {Object.entries(STATUSES).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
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
