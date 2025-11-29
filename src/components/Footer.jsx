import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/repositorio', label: 'Repositorio' },
    { path: '/talleres-huerta', label: 'Talleres en Huerta' },
    { path: '/talleres-online', label: 'Talleres Online' },
  ]

  const services = [
    { path: '/terapia-huerta', label: 'Terapia en Huerta' },
    { path: '/productos', label: 'Productos' },
  ]

  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__content">
          <div className="footer__section">
            <div className="footer__logo">
              <span className="footer__logo-icon">🌱</span>
              <h3 className="footer__logo-text">Legado en Voz Viva</h3>
            </div>
            <p className="footer__description">
              Conectando generaciones a través del conocimiento agrícola. 
              Valoramos la sabiduría de nuestros mayores para cultivar un futuro sostenible.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Facebook">📘</a>
              <a href="#" className="footer__social-link" aria-label="Instagram">📷</a>
              <a href="#" className="footer__social-link" aria-label="WhatsApp">💬</a>
            </div>
          </div>

          <div className="footer__section">
            <h4 className="footer__title">Enlaces Rápidos</h4>
            <ul className="footer__links">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__section">
            <h4 className="footer__title">Servicios</h4>
            <ul className="footer__links">
              {services.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__section">
            <h4 className="footer__title">Contacto</h4>
            <ul className="footer__contact">
              <li className="footer__contact-item">
                <span className="footer__contact-icon">📍</span>
                <span>Bogotá, Colombia</span>
              </li>
              <li className="footer__contact-item">
                <span className="footer__contact-icon">📧</span>
                <a href="mailto:legadoenvozviva@gmail.com" className="footer__link">
                  legadoenvozviva@gmail.com
                </a>
              </li>
              <li className="footer__contact-item">
                <span className="footer__contact-icon">📱</span>
                <a href="tel:+573133939294" className="footer__link">
                  +57 313 393 9294
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {currentYear} Legado en Voz Viva. Todos los derechos reservados.
          </p>
          <div className="footer__legal">
            <Link to="#" className="footer__link">Política de Privacidad</Link>
            <span className="footer__separator">•</span>
            <Link to="#" className="footer__link">Términos de Uso</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
