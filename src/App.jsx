import { Navigate, Route, Routes } from "react-router-dom"

import Header from "./layout/header/header.jsx"
import Footer from "./layout/footer/footer.jsx"

import Teams from "./pages/teams/teams.jsx"
import TeamDetail from "./pages/teamDetail/teamDetail.jsx"
import Players from "./pages/players/players.jsx"

// Igual que en clase: Header arriba, Footer abajo y en el main lo que cambia según la ruta
function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/teams" />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/teams/:id" element={<TeamDetail />} />
          <Route path="/players" element={<Players />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
