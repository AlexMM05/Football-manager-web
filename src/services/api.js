import axios from 'axios'

// Instancia de axios con la URL base de la API, así no la repito en cada petición
const api = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
})

// Saca el mensaje de error que manda Spring en el campo "message".
// Si la API no responde (apagada), no hay response y devuelvo un mensaje genérico.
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
