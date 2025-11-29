import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Button from './Button'
import './ServiceCard.css'

const ServiceCard = ({ icon, title, description, features, link, delay = 0 }) => {
  return (
    <motion.div
      className="service-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
    >
      <div className="service-card__icon">{icon}</div>
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__description">{description}</p>
      
      {features && features.length > 0 && (
        <ul className="service-card__features">
          {features.map((feature, index) => (
            <li key={index}>
              <span className="feature-bullet">✓</span>
              {feature}
            </li>
          ))}
        </ul>
      )}
      
      <Link to={link} className="service-card__link">
        <Button primary>Conocer Más</Button>
      </Link>
    </motion.div>
  )
}

export default ServiceCard
