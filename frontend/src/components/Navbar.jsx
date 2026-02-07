import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Problem', href: '#problem' },
  { label: 'Solution', href: '#solution' },
  { label: 'Features', href: '#features' },
  { label: 'Booking', href: '#booking' },
  { label: 'Emergency', href: '#emergency' },
]

export default function Navbar({ onLoginClick, onDashboardClick }) {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()

  const handleClick = (e, href) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <div className="container navbar__inner">
        <a href="#hero" className="navbar__brand mono" onClick={(e) => handleClick(e, '#hero')}>
          SympTwin AI
        </a>

        <button
          className="navbar__toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? '✕' : '☰'}
        </button>

        <ul className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a href={href} onClick={(e) => handleClick(e, href)}>{label}</a>
            </li>
          ))}

          {user ? (
            <li className="navbar__user">
              <button className="navbar__login-btn" onClick={onDashboardClick}>Dashboard</button>
              <span className="navbar__name mono">{user.name}</span>
              <button className="navbar__logout" onClick={logout}>Log out</button>
            </li>
          ) : (
            <li>
              <button className="navbar__login-btn" onClick={onLoginClick}>Log In</button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  )
}
