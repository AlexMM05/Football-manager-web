import { NavLink } from "react-router-dom"
import "./header.css"

export default function Header() {
    return (
        <header>
            <div className="header-container">
                <NavLink to="/teams" className="brand">Football Manager</NavLink>

                <nav className="menu-container">
                    <ul>
                        <li>
                            <NavLink to="/teams">Equipos</NavLink>
                        </li>
                        <li>
                            <NavLink to="/players">Jugadores</NavLink>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )

}
