# Football Manager Web

Autor: Alejandro Martínez Mora · 2º DAW

Aplicación web hecha con **React + Vite** que consume la **Football Manager API** (el proyecto de Gabriel, opción B).
Permite ver y gestionar equipos de fútbol y sus jugadores: listados, detalle con estadísticas, altas, ediciones,
cambios de estado, traspasos y borrados.

## Cómo arrancarlo

Hacen falta dos terminales: una para la API y otra para la web.

**1. La API** (carpeta `football-manager-api-front`, la versión con CORS y los endpoints extra):

```
cd football-manager-api-front
.\mvnw.cmd spring-boot:run
```

Queda en http://localhost:8080. Al arrancar carga 5 equipos y 10 jugadores de ejemplo.

**2. La web** (esta carpeta):

```
npm install
npm run dev
```

Queda en http://localhost:5173.

## Librerías usadas (NPM)

| Librería | Para qué la uso |
|---|---|
| `react-router-dom` | Rutas: listado de equipos, detalle, jugadores y formularios sin recargar la página |
| `react-hot-toast` | Avisos de éxito y de error. En los errores enseño el mensaje que devuelve la API (400, 404, 409) |
| `recharts` | Gráfico de barras con los jugadores por posición en el detalle del equipo |
| `axios` | Peticiones HTTP a la API (no cuenta como una de las 3 obligatorias) |

## Peticiones a la API

### Sin body (GET / DELETE): 11

| # | Petición | Dónde se usa |
|---|---|---|
| 1 | `GET /teams` | Listado de equipos y desplegables de equipo |
| 2 | `GET /teams/{id}` | Detalle del equipo y formulario de edición |
| 3 | `GET /teams/{id}/players` | Plantilla en el detalle del equipo |
| 4 | `GET /teams/{id}/stats` | Estadísticas y gráfico del equipo |
| 5 | `GET /players` | Listado de jugadores sin filtros |
| 6 | `GET /players?position=` | Filtro por posición |
| 7 | `GET /players?teamId=` | Filtro por equipo |
| 8 | `GET /players?position=&teamId=` | Los dos filtros a la vez |
| 9 | `GET /players/{id}` | Formulario de edición del jugador |
| 10 | `DELETE /teams/{id}` | Botón "Borrar equipo" en el detalle |
| 11 | `DELETE /players/{id}` | Botón "Borrar" en la tabla de jugadores |

### Con body (POST / PUT / PATCH): 7

| # | Petición | Dónde se usa |
|---|---|---|
| 1 | `POST /teams` | Formulario "Nuevo equipo" |
| 2 | `PUT /teams/{id}` | Formulario "Editar equipo" |
| 3 | `PATCH /teams/{id}` | Desplegable de liga en el detalle del equipo |
| 4 | `POST /players` | Formulario "Nuevo jugador" |
| 5 | `PUT /players/{id}` | Formulario "Editar jugador" |
| 6 | `PATCH /players/{id}` | Desplegable de estado en la tabla de jugadores |
| 7 | `PATCH /players/{id}/team` | Desplegable de equipo en la tabla (traspaso) |

## Estructura

```
src/
├── services/      llamadas a la API (api.js, teamService.js, playerService.js)
├── pages/         una carpeta por página (teams, teamDetail, teamForm, players, playerForm)
├── components/    componentes reutilizables (statsChart)
├── layout/        header y footer
├── utils/         textos en español de los enums (labels.js)
├── App.jsx        rutas
└── main.jsx       BrowserRouter y Toaster
```

Las páginas nunca llaman a axios directamente: siempre pasan por `services/`. Así, si cambia la URL de la API
solo hay que tocar `services/api.js`.

## Decisiones

- He usado una copia de la API (`football-manager-api-front`) para no tocar la entrega de DWES. A esa copia le añadí
  la clase `CorsConfig` (si no, el navegador bloquea las peticiones desde el puerto 5173) y cuatro endpoints para llegar
  a las peticiones pedidas: el filtro por equipo, el PUT de jugador, el PATCH de liga y el traspaso.
- Las reglas de negocio están en la API, no en React. El frontend solo enseña el `message` de los errores en un toast.
- Después de borrar, cambiar el estado o traspasar, actualizo la lista en memoria con lo que devuelve la API
  en lugar de volver a pedir todos los jugadores.
- La estructura de carpetas (`layout/header`, `layout/footer`, un `.css` por componente) sigue la que usamos en clase.
