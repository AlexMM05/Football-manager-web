import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import TeamsPage from './pages/TeamsPage'

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/teams" />} />
          <Route path="/teams" element={<TeamsPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
