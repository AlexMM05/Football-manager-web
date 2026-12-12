import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
})

// devuelve el mensaje de error de la API (campo message)
export function getErrorMessage(error) {
  if (error.response?.data?.message) {
    return error.response.data.message
  }
  if (!error.response) {
    return 'No se puede conectar con la API. ¿Está arrancada?'
  }
  return `Error ${error.response.status}`
}

export default api
