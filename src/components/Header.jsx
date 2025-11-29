import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Header.css'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { user, isAuthenticated } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [location])

  const navItems = [
    { path: '/', label: 'Inicio' },
    { path: '/repositorio', label: 'Repositorio' },
    { path: '/talleres-huerta', label: 'Talleres en Huerta' },
    { path: '/talleres-online', label: 'Talleres Online' },
    { path: '/terapia-huerta', label: 'Terapia en Huerta' },
    { path: '/productos', label: 'Productos' },
  ]

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav container">
        <Link to="/" className="nav__logo">
          <span className="logo-icon">🌱</span>
          <span className="logo-text">Legado en Voz Viva</span>
        </Link>

        <div className={`nav__menu ${menuOpen ? 'show-menu' : ''}`}>
          <ul className="nav__list">
            {navItems.map((item) => (
              <li key={item.path} className="nav__item">
                <Link
                  to={item.path}
                  className={`nav__link ${location.pathname === item.path ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            
            {/* Opciones de usuario */}
            {isAuthenticated ? (
              <li className="nav__item nav__item--user">
                <Link
                  to="/profile"
                  className={`nav__link nav__link--profile ${location.pathname === '/profile' ? 'active' : ''}`}
                >
                  <span className="user-icon">👤</span>
                  <span className="user-name">{user?.name}</span>
                </Link>
              </li>
            ) : (
              <>
                <li className="nav__item">
                  <Link
                    to="/login"
                    className={`nav__link ${location.pathname === '/login' ? 'active' : ''}`}
                  >
                    Iniciar Sesión
                  </Link>
                </li>
                <li className="nav__item">
                  <Link
                    to="/register"
                    className={`nav__link nav__link--cta ${location.pathname === '/register' ? 'active' : ''}`}
                  >
                    Registrarse
                  </Link>
                </li>
              </>
            )}
          </ul>
          <button 
            className="nav__close" 
            onClick={() => setMenuOpen(false)}
            aria-label="Cerrar menú"
          >
            ✕
          </button>
        </div>

        <button 
          className="nav__toggle" 
          onClick={() => setMenuOpen(true)}
          aria-label="Abrir menú"
        >
          ☰
        </button>
      </nav>
    </header>
  )
}

export default Header
