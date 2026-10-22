import logo from '/uploads/logo.svg'
import { InstagramIcon, TiktokIcon } from './Icons'

const NAV = [
  { href: '/#sobre-mi', label: 'Sobre mí' },
  { href: '/#productos', label: 'Programas' },
  { href: '/#testimonios', label: 'Testimonios' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__brand-row">
              <img src={logo} alt="Logo Renacer" />
              <span>Renacer</span>
            </div>
            <p>
              Acompañando a las mamás en el viaje más hermoso de su vida, con amor, empatía y
              conocimiento.
            </p>
          </div>

          <div>
            <div className="footer__col-title">Navegar</div>
            <div className="footer__links">
              {NAV.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="footer__col-title">Síguenos</div>
            <div className="footer__social">
              <a href="#" title="Instagram" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="#" title="TikTok" aria-label="TikTok">
                <TiktokIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} Renacer. Todos los derechos reservados.</span>
          <span>Hecho con 💛 para las mamás</span>
        </div>
      </div>
    </footer>
  )
}
