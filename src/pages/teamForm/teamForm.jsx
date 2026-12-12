import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { createTeam, getTeam, updateTeam } from '../../services/teamService'
import { getErrorMessage } from '../../services/api'
import { LEAGUES } from '../../utils/labels'

const EMPTY_TEAM = {
  name: '',
  city: '',
  stadium: '',
  foundedYear: new Date().getFullYear(),
  league: 'LA_LIGA',
  professional: true,
}

// si la url trae id es que estoy editando
export default function TeamForm() {
  const { id } = useParams()
  const editing = Boolean(id)
  const navigate = useNavigate()

  const [team, setTeam] = useState(EMPTY_TEAM)

  useEffect(() => {
    if (!editing) return
    getTeam(id)
      .then(setTeam)
      .catch((error) => {
        toast.error(getErrorMessage(error))
        navigate('/teams')
      })
  }, [id, editing, navigate])

  function handleChange(event) {
    const { name, value } = event.target
    setTeam({ ...team, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    // el año y professional no están en el form, pero la API los pide igual
    const body = {
      name: team.name,
      city: team.city,
      stadium: team.stadium,
      foundedYear: team.foundedYear,
      league: team.league,
      professional: team.professional,
    }

    try {
      const saved = editing ? await updateTeam(id, body) : await createTeam(body)
      toast.success(editing ? 'Equipo actualizado' : 'Equipo creado')
      navigate(`/teams/${saved.id}`)
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  return (
    <section>
      <h1>{editing ? 'Editar equipo' : 'Nuevo equipo'}</h1>

      <form className="form panel" onSubmit={handleSubmit}>
        <label>
          Nombre
          <input name="name" value={team.name} onChange={handleChange} required />
        </label>

        <label>
          Ciudad
          <input name="city" value={team.city} onChange={handleChange} required />
        </label>

        <label>
          Estadio
          <input name="stadium" value={team.stadium} onChange={handleChange} required />
        </label>

        <label>
          Liga
          <select name="league" value={team.league} onChange={handleChange}>
            {Object.entries(LEAGUES).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>

        <div className="form-buttons">
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancelar</button>
          <button type="submit" className="btn">{editing ? 'Guardar cambios' : 'Crear equipo'}</button>
        </div>
      </form>
    </section>
  )
}
