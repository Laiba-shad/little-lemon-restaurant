import { Link, NavLink } from 'react-router-dom'
import '../styles/Navbar.css'

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" aria-label="Little Lemon home">
          Little Lemon
        </Link>
        <ul className="navbar-menu">
          <li>
            <NavLink to="/" className="navbar-link">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/menu" className="navbar-link">
              Menu
            </NavLink>
          </li>
          <li>
            <NavLink to="/reservation" className="navbar-link">
              Reserve
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="navbar-link">
              About
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
