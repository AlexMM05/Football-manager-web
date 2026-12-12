import { NavLink } from 'react-router-dom'

// NavLink añade la clase "active" al enlace de la página en la que estás
function Navbar() {
  return (
    <header className="navbar">
      <span className="brand">⚽ Football Manager</span>
      <nav>
        <NavLink to="/teams">Equipos</NavLink>
      </nav>
    </header>
  )
}

export default Navbar
