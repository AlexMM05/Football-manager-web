import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { createPlayer, getPlayer, updatePlayer } from '../../services/playerService'
import { getTeams } from '../../services/teamService'
import { getErrorMessage } from '../../services/api'
import { POSITIONS, STATUSES } from '../../utils/labels'

const EMPTY_PLAYER = {
  name: '',
  position: 'GOALKEEPER',
  shirtNumber: '',
  age: '',
  nationality: '',
  status: 'ACTIVE',
  teamId: '',
}

// Igual que el de equipos: crear (/players/new) o editar (/players/4/edit)
export default function PlayerForm() {
  const { id } = useParams()
  const editing = Boolean(id)
  const navigate = useNavigate()

  const [player, setPlayer] = useState(EMPTY_PLAYER)
  const [teams, setTeams] = useState([])

  // los equipos hacen falta para el desplegable
  useEffect(() => {
    getTeams()
      .then(setTeams)
      .catch((error) => toast.error(getErrorMessage(error)))
  }, [])

  useEffect(() => {
    if (!editing) return
    getPlayer(id)
      .then(setPlayer)
      .catch((error) => {
        toast.error(getErrorMessage(error))
        navigate('/players')
      })
  }, [id, editing, navigate])

  function handleChange(event) {
    const { name, value } = event.target
    setPlayer({ ...player, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    // los inputs devuelven texto, así que paso a número lo que la API espera como número
    const body = {
      name: player.name,
      position: player.position,
      shirtNumber: Number(player.shirtNumber),
      age: Number(player.age),
      nationality: player.nationality,
      status: player.status,
      teamId: Number(player.teamId),
    }

    try {
      const saved = editing ? await updatePlayer(id, body) : await createPlayer(body)
      toast.success(editing ? `${saved.name} actualizado` : `${saved.name} fichado por ${saved.teamName}`)
      navigate('/players')
    } catch (error) {
      // aquí salen los 400 (dorsal o edad), el 404 del equipo y el 409 del dorsal repetido
      toast.error(getErrorMessage(error))
    }
  }

  return (
    <section>
      <h1>{editing ? 'Editar jugador' : 'Nuevo jugador'}</h1>

      <form className="form panel" onSubmit={handleSubmit}>
        <label>
          Nombre
          <input name="name" value={player.name} onChange={handleChange} required />
        </label>

        <label>
          Equipo
          <select name="teamId" value={player.teamId} onChange={handleChange} required>
            <option value="">Elige un equipo</option>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>{team.name}</option>
            ))}
          </select>
        </label>

        <label>
          Posición
          <select name="position" value={player.position} onChange={handleChange}>
            {Object.entries(POSITIONS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>

        <label>
          Dorsal
          <input name="shirtNumber" type="number" value={player.shirtNumber} onChange={handleChange} required />
        </label>

        <label>
          Edad
          <input name="age" type="number" value={player.age} onChange={handleChange} required />
        </label>

        <label>
          Nacionalidad
          <input name="nationality" value={player.nationality} onChange={handleChange} required />
        </label>

        <label>
          Estado
          <select name="status" value={player.status} onChange={handleChange}>
            {Object.entries(STATUSES).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>

        <div className="form-buttons">
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancelar</button>
          <button type="submit" className="btn">{editing ? 'Guardar cambios' : 'Crear jugador'}</button>
        </div>
      </form>
    </section>
  )
}
