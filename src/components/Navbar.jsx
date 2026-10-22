import { useState } from 'react'
import logo from '/uploads/logo.svg'

const LINKS = [
  { href: '/#sobre-mi', label: 'Sobre mí' },
  { href: '/#productos', label: 'Programas' },
  { href: '/#testimonios', label: 'Testimonios' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <nav className="nav">
      <a href="/#inicio" className="nav__brand" onClick={close}>
        <img src={logo} alt="Logo Renacer" className="nav__logo" />
        <span className="nav__title">Renacer</span>
      </a>

      <button
        className="nav__toggle"
        aria-label="Abrir menú"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {open ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <line x1="3" y1="7" x2="21" y2="7" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="17" x2="21" y2="17" />
            </>
          )}
        </svg>
      </button>

      <div className={`nav__links${open ? ' nav__links--open' : ''}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="nav__link" onClick={close}>
            {l.label}
          </a>
        ))}
        <a href="/iniciar-ruta" className="nav__cta" onClick={close}>
          Empezar ya
        </a>
      </div>
    </nav>
  )
}
