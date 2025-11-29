import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Button from './Button'
import './Hero.css'

const Hero = ({ title, subtitle, text, buttons = [], image, small = false }) => {
  return (
    <section className={`hero ${small ? 'hero--small' : ''}`}>
      <div className="hero__container container">
        <motion.div 
          className="hero__content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {subtitle && <span className="hero__subtitle">{subtitle}</span>}
          <h1 className="hero__title">{title}</h1>
          {text && <p className="hero__text">{text}</p>}
          
          {buttons.length > 0 && (
            <div className="hero__buttons">
              {buttons.map((button, index) => (
                button.link.startsWith('#') ? (
                  <a key={index} href={button.link}>
                    <Button primary={button.primary}>{button.text}</Button>
                  </a>
                ) : (
                  <Link key={index} to={button.link}>
                    <Button primary={button.primary}>{button.text}</Button>
                  </Link>
                )
              ))}
            </div>
          )}
        </motion.div>

        {image && (
          <motion.div 
            className="hero__image"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {typeof image === 'string' ? (
              <img src={image} alt="Legado en Voz Viva" className="hero__image-real" />
            ) : (
              <div className="hero__image-placeholder">
                <span className="image-icon">{image.icon || '🌾'}</span>
                <p>{image.text || 'Imagen ilustrativa'}</p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Hero
