import Hero from '../components/Hero'
import { motion } from 'framer-motion'
import Button from '../components/Button'
import { useForm } from '../hooks/useForm'
import { useCart } from '../context/CartContext'
import { sendNotificationEmail } from '../utils/emailService'
import './TalleresOnline.css'

const TalleresOnline = () => {
  const { showNotification } = useCart()

  const talleres = [
    {
      id: 1,
      title: 'Huerta Urbana desde Cero',
      instructor: 'Miguel Rodríguez',
      duration: '6 semanas',
      price: '$120.000',
      schedule: 'Martes 7:00 PM',
      format: 'En vivo + Grabado',
      students: '45',
      rating: '4.8',
      level: 'Principiante'
    },
    {
      id: 2,
      title: 'Compostaje en Casa',
      instructor: 'Rosa García',
      duration: '4 semanas',
      price: '$90.000',
      schedule: 'Jueves 6:30 PM',
      format: 'En vivo + Grabado',
      students: '38',
      rating: '4.9',
      level: 'Principiante'
    },
    {
      id: 3,
      title: 'Plagas: Control Natural',
      instructor: 'Carlos Mendoza',
      duration: '5 semanas',
      price: '$110.000',
      schedule: 'Miércoles 8:00 PM',
      format: 'En vivo + Grabado',
      students: '32',
      rating: '4.7',
      level: 'Intermedio'
    },
    {
      id: 4,
      title: 'Aromáticas Medicinales',
      instructor: 'Ana López',
      duration: '4 semanas',
      price: '$95.000',
      schedule: 'Viernes 7:30 PM',
      format: 'En vivo + Grabado',
      students: '52',
      rating: '4.9',
      level: 'Principiante'
    }
  ]

  const { values, handleChange, handleSubmit, errors, isSubmitting } = useForm(
    { nombre: '', email: '', telefono: '', taller: '' },
    async (formValues) => {
      console.log('Inscripción:', formValues)
      
      // Enviar notificación por email
      const emailResult = await sendNotificationEmail('Talleres Online', formValues)
      
      if (emailResult.success) {
        showNotification('¡Inscripción exitosa! Recibirás un email con el enlace de acceso.', 'success')
      } else {
        console.error('Error enviando email:', emailResult.error)
        showNotification('¡Inscripción exitosa! Te contactaremos pronto con el enlace de acceso.', 'success')
      }
    }
  )

  return (
    <div className="talleres-online">
      <Hero 
        title="Talleres Online"
        text="Aprende agricultura urbana desde la comodidad de tu hogar. Clases en vivo con seniors expertos, sesiones grabadas disponibles y comunidad de aprendizaje."
        small
      />

      <section className="talleres-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section__title">Próximos Talleres</h2>
            <div className="section__line"></div>
          </div>

          <div className="talleres__grid">
            {talleres.map((taller, index) => (
              <motion.div
                key={taller.id}
                className="taller-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="taller-card__header">
                  <span className={`taller-level taller-level--${taller.level.toLowerCase()}`}>
                    {taller.level}
                  </span>
                  <span className="taller-format">💻 {taller.format}</span>
                </div>

                <div className="taller-card__content">
                  <h3 className="taller-card__title">{taller.title}</h3>
                  
                  <div className="taller-meta">
                    <div className="meta-item">
                      <span className="meta-icon">👨‍🌾</span>
                      <span>{taller.instructor}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">📅</span>
                      <span>{taller.duration} • {taller.schedule}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">👥</span>
                      <span>{taller.students} estudiantes</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">⭐</span>
                      <span>{taller.rating}/5.0</span>
                    </div>
                  </div>

                  <div className="taller-price-section">
                    <span className="price-label">Precio:</span>
                    <span className="taller-price">{taller.price}</span>
                  </div>
                </div>

                <div className="taller-card__footer">
                  <a href="#inscripcion">
                    <Button primary>Inscribirse Ahora</Button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="benefits-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>¿Qué incluyen los talleres online?</h3>
            <div className="benefits-grid">
              <div className="benefit-item">
                <span className="benefit-icon">🎥</span>
                <h4>Clases en Vivo</h4>
                <p>Interactúa en tiempo real con el instructor</p>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">📹</span>
                <h4>Acceso Grabaciones</h4>
                <p>Repasa las clases cuando quieras por 6 meses</p>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">📚</span>
                <h4>Material Descargable</h4>
                <p>Guías PDF y fichas técnicas</p>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">💬</span>
                <h4>Comunidad</h4>
                <p>Grupo privado para compartir experiencias</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="inscripcion-section section" id="inscripcion">
        <div className="container">
          <div className="inscripcion-content">
            <div className="inscripcion-info">
              <h2>Inscríbete Ahora</h2>
              <p>Completa el formulario y recibirás un email con los datos de acceso y pago.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="nombre">Nombre completo *</label>
                <input type="text" id="nombre" name="nombre" value={values.nombre} onChange={handleChange} className={errors.nombre ? 'error' : ''} />
                {errors.nombre && <span className="error-message">{errors.nombre}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input type="email" id="email" name="email" value={values.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="telefono">Teléfono *</label>
                <input type="tel" id="telefono" name="telefono" value={values.telefono} onChange={handleChange} className={errors.telefono ? 'error' : ''} />
                {errors.telefono && <span className="error-message">{errors.telefono}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="taller">Taller *</label>
                <select id="taller" name="taller" value={values.taller} onChange={handleChange} className={errors.taller ? 'error' : ''}>
                  <option value="">Selecciona un taller</option>
                  {talleres.map(t => <option key={t.id} value={t.title}>{t.title}</option>)}
                </select>
                {errors.taller && <span className="error-message">{errors.taller}</span>}
              </div>

              <Button primary type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Enviando...' : 'Completar Inscripción'}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TalleresOnline
