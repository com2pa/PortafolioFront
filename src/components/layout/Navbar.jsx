import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { LogIn, LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { EASE, NAV_LINKS } from '../../constants'

function LogoMark() {
  return (
    <svg
      className="logo-mark"
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="6"
        width="10"
        height="4"
        fill="var(--accent)"
        transform="rotate(-35 8 8)"
      />
      <rect
        x="8"
        y="10"
        width="10"
        height="4"
        fill="var(--black)"
        opacity="0.45"
        transform="rotate(-35 13 12)"
      />
    </svg>
  )
}

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <Link to="/" className="brand" aria-label="Merwil Vegas — Inicio">
            <LogoMark />
            <span className="brand-text">
              &lt;M.Vegas /&gt; <span className="brand-sep">|</span>{' '}
              <span className="brand-role">Ingeniero</span>
            </span>
          </Link>

          <div className="menu-wrap" ref={menuRef}>
            <button
              type="button"
              className="btn-menu"
              aria-expanded={menuOpen}
              aria-haspopup="true"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={14} /> : <Menu size={14} />}
              Menú
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.nav
                  className="menu-dropdown"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {NAV_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `menu-link${isActive ? ' is-active' : ''}`
                      }
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="navbar-right">
          {isAuthenticated ? (
            <>
              <Link to="/admin/dashboard" className="pill pill-admin">
                Admin Dashboard
              </Link>
              <button
                type="button"
                className="icon-btn"
                aria-label="Cerrar sesión"
                onClick={() => {
                  logout()
                  navigate('/')
                }}
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <Link to="/login" className="icon-btn" aria-label="Iniciar sesión">
              <LogIn size={16} />
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
