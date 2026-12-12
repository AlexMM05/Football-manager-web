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
  foundedYear: '',
  league: 'LA_LIGA',
  professional: true,
}

// El mismo formulario sirve para crear (/teams/new) y para editar (/teams/3/edit).
// Si en la URL hay id, estoy editando.
export default function TeamForm() {
  const { id } = useParams()
  const editing = Boolean(id)
  const navigate = useNavigate()

  const [team, setTeam] = useState(EMPTY_TEAM)

  // si edito, relleno el formulario con los datos actuales del equipo
  useEffect(() => {
    if (!editing) return
    getTeam(id)
      .then(setTeam)
      .catch((error) => {
        toast.error(getErrorMessage(error))
        navigate('/teams')
      })
  }, [id, editing, navigate])

  // un solo manejador para todos los campos: uso el atributo name del input
  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setTeam({ ...team, [name]: type === 'checkbox' ? checked : value })
  }

  async function handleSubmit(event) {
    event.preventDefault()   // que el formulario no recargue la página

    // lo que espera TeamRequest en la API (el año como número)
    const body = {
      name: team.name,
      city: team.city,
      stadium: team.stadium,
      foundedYear: Number(team.foundedYear),
      league: team.league,
      professional: team.professional,
    }

    try {
      // POST si es nuevo, PUT si estoy editando
      const saved = editing ? await updateTeam(id, body) : await createTeam(body)
      toast.success(editing ? 'Equipo actualizado' : 'Equipo creado')
      navigate(`/teams/${saved.id}`)
    } catch (error) {
      toast.error(getErrorMessage(error))   // por ejemplo el 409 del nombre repetido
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
          Año de fundación
          <input name="foundedYear" type="number" value={team.foundedYear} onChange={handleChange} required />
        </label>

        <label>
          Liga
          <select name="league" value={team.league} onChange={handleChange}>
            {Object.entries(LEAGUES).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>

        <label className="checkbox">
          <input name="professional" type="checkbox" checked={team.professional} onChange={handleChange} />
          Profesional
        </label>

        <div className="form-buttons">
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancelar</button>
          <button type="submit" className="btn">{editing ? 'Guardar cambios' : 'Crear equipo'}</button>
        </div>
      </form>
    </section>
  )
}
