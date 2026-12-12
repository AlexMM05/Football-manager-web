import { Navigate, Route, Routes } from "react-router-dom"

import Header from "./layout/header/header.jsx"
import Footer from "./layout/footer/footer.jsx"

import Teams from "./pages/teams/teams.jsx"
import TeamDetail from "./pages/teamDetail/teamDetail.jsx"
import Players from "./pages/players/players.jsx"
import TeamForm from "./pages/teamForm/teamForm.jsx"
import PlayerForm from "./pages/playerForm/playerForm.jsx"

// Igual que en clase: Header arriba, Footer abajo y en el main lo que cambia según la ruta
function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/teams" />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/teams/new" element={<TeamForm />} />
          <Route path="/teams/:id/edit" element={<TeamForm />} />
          <Route path="/teams/:id" element={<TeamDetail />} />
          <Route path="/players" element={<Players />} />
          <Route path="/players/new" element={<PlayerForm />} />
          <Route path="/players/:id/edit" element={<PlayerForm />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
