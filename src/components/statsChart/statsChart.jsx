import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

// gráfico con los jugadores por posición (datos de /stats)
export default function StatsChart({ stats }) {
  // recharts pide un array, un objeto por barra
  const data = [
    { position: 'Porteros', players: stats.goalkeepers },
    { position: 'Defensas', players: stats.defenders },
    { position: 'Medios', players: stats.midfielders },
    { position: 'Delanteros', players: stats.forwards },
  ]

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="position" />
        <YAxis allowDecimals={false} />
        <Tooltip formatter={(value) => [value, 'Jugadores']} />
        <Bar dataKey="players" fill="#1b7a3d" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

