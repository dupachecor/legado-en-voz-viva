import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import Button from '../components/Button'
import { useForm } from '../hooks/useForm'
import { useCart } from '../context/CartContext'
import { sendNotificationEmail } from '../utils/emailService'
import './TalleresHuerta.css'

const TalleresHuerta = () => {
  const { showNotification } = useCart()

  const talleres = [
    {
      id: 1,
      title: 'Introducción a la Huerta Urbana',
      instructor: 'Miguel Rodríguez',
      duration: '4 sesiones - 8 horas',
      price: '$180.000',
      schedule: 'Sábados 9:00 AM - 11:00 AM',
      level: 'Principiante',
      location: 'Huerta La Candelaria',
      description: 'Aprende los fundamentos de la agricultura urbana desde cero. Incluye preparación de suelo, siembra y manejo básico de cultivos.',
      topics: ['Preparación del suelo', 'Selección de semillas', 'Siembra y trasplante', 'Riego básico']
    },
    {
      id: 2,
      title: 'Compostaje y Abonos Orgánicos',
      instructor: 'Rosa García',
      duration: '3 sesiones - 6 horas',
      price: '$150.000',
      schedule: 'Domingos 10:00 AM - 12:00 PM',
      level: 'Principiante',
      location: 'Huerta San Felipe',
      description: 'Transforma tus residuos orgánicos en abono de calidad. Aprende diferentes técnicas de compostaje aplicables en espacios reducidos.',
      topics: ['Tipos de compostaje', 'Materiales compostables', 'Mantenimiento del compost', 'Uso del humus']
    },
    {
      id: 3,
      title: 'Control Ecológico de Plagas',
      instructor: 'Carlos Mendoza',
      duration: '3 sesiones - 6 horas',
      price: '$165.000',
      schedule: 'Sábados 2:00 PM - 4:00 PM',
      level: 'Intermedio',
      location: 'Huerta Usaquén',
      description: 'Identifica y controla plagas sin químicos. Prepara biopreparados efectivos con ingredientes naturales.',
      topics: ['Identificación de plagas', 'Preparados naturales', 'Plantas repelentes', 'Prevención integrada']
    },
    {
      id: 4,
      title: 'Cultivos de Ciclo Corto',
      instructor: 'María Hernández',
      duration: '5 sesiones - 10 horas',
      price: '$220.000',
      schedule: 'Domingos 8:00 AM - 10:00 AM',
      level: 'Intermedio',
      location: 'Huerta Fontibón',
      description: 'Especialízate en cultivos de rápido crecimiento ideales para huertas urbanas: lechugas, rábanos, aromáticas y más.',
      topics: ['Hortalizas de hoja', 'Raíces rápidas', 'Aromáticas culinarias', 'Rotación de cultivos']
    },
    {
      id: 5,
      title: 'Diseño de Huertas en Espacios Pequeños',
      instructor: 'Jorge Vargas',
      duration: '2 sesiones - 4 horas',
      price: '$120.000',
      schedule: 'Sábados 4:00 PM - 6:00 PM',
      level: 'Principiante',
      location: 'Huerta Chapinero',
      description: 'Optimiza cada centímetro de tu balcón o terraza. Aprende técnicas de cultivo vertical y contenedores.',
      topics: ['Cultivo vertical', 'Contenedores apropiados', 'Aprovechamiento de luz', 'Riego eficiente']
    },
    {
      id: 6,
      title: 'Semillas Nativas y Conservación',
      instructor: 'Ana López',
      duration: '3 sesiones - 6 horas',
      price: '$155.000',
      schedule: 'Domingos 3:00 PM - 5:00 PM',
      level: 'Avanzado',
      location: 'Huerta Suba',
      description: 'Rescata y conserva semillas nativas colombianas. Aprende técnicas de polinización y almacenamiento.',
      topics: ['Identificación de semillas', 'Polinización manual', 'Secado y almacenamiento', 'Intercambio de semillas']
    }
  ]

  const { values, handleChange, handleSubmit, errors, isSubmitting } = useForm(
    {
      nombre: '',
      email: '',
      telefono: '',
      taller: '',
      experiencia: ''
    },
    async (formValues) => {
      console.log('Inscripción taller:', formValues)
      
      // Enviar notificación por email
      const emailResult = await sendNotificationEmail('Talleres en la Huerta', formValues)
      
      if (emailResult.success) {
        showNotification('¡Inscripción recibida! Te contactaremos para confirmar tu cupo.', 'success')
      } else {
        console.error('Error enviando email:', emailResult.error)
        // Aún así mostrar mensaje de éxito al usuario
        showNotification('¡Inscripción recibida! Te contactaremos pronto.', 'success')
      }
    }
  )

  return (
    <div className="talleres-huerta">
      <Hero 
        title="Talleres en Huerta"
        text="Aprende directamente en huertas urbanas de Bogotá, guiado por adultos mayores con décadas de experiencia en agricultura. Práctica real, conocimiento ancestral."
        small
      />

      <section className="talleres-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section__title">Talleres Disponibles</h2>
            <div className="section__line"></div>
            <p className="section__subtitle">
              Todos nuestros talleres incluyen materiales, certificado de participación y acceso a la huerta durante el curso
            </p>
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
                  <span className="taller-price">{taller.price}</span>
                </div>

                <div className="taller-card__content">
                  <h3 className="taller-card__title">{taller.title}</h3>
                  
                  <div className="taller-meta">
                    <div className="meta-item">
                      <span className="meta-icon">👨‍🌾</span>
                      <span>{taller.instructor}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">⏱️</span>
                      <span>{taller.duration}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">📅</span>
                      <span>{taller.schedule}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">📍</span>
                      <span>{taller.location}</span>
                    </div>
                  </div>

                  <p className="taller-description">{taller.description}</p>

                  <div className="taller-topics">
                    <h4>Temas del taller:</h4>
                    <ul>
                      {taller.topics.map((topic, i) => (
                        <li key={i}>✓ {topic}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="taller-card__footer">
                  <a href="#inscripcion">
                    <Button primary>Inscribirse</Button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="inscripcion-section section" id="inscripcion">
        <div className="container">
          <div className="inscripcion-content">
            <div className="inscripcion-info">
              <h2>Inscríbete a un Taller</h2>
              <p>Completa el formulario y nos pondremos en contacto contigo para confirmar disponibilidad y coordinar el pago.</p>
              
              <div className="info-boxes">
                <div className="info-box">
                  <span className="info-icon">👥</span>
                  <div>
                    <h4>Grupos Reducidos</h4>
                    <p>Máximo 12 personas por taller</p>
                  </div>
                </div>
                <div className="info-box">
                  <span className="info-icon">🎓</span>
                  <div>
                    <h4>Certificado</h4>
                    <p>Al completar el 80% de asistencia</p>
                  </div>
                </div>
                <div className="info-box">
                  <span className="info-icon">🧰</span>
                  <div>
                    <h4>Materiales Incluidos</h4>
                    <p>Herramientas y semillas incluidas</p>
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="nombre">Nombre completo *</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={values.nombre}
                  onChange={handleChange}
                  className={errors.nombre ? 'error' : ''}
                />
                {errors.nombre && <span className="error-message">{errors.nombre}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="telefono">Teléfono *</label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={values.telefono}
                  onChange={handleChange}
                  className={errors.telefono ? 'error' : ''}
                  placeholder="3001234567"
                />
                {errors.telefono && <span className="error-message">{errors.telefono}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="taller">Taller de interés *</label>
                <select
                  id="taller"
                  name="taller"
                  value={values.taller}
                  onChange={handleChange}
                  className={errors.taller ? 'error' : ''}
                >
                  <option value="">Selecciona un taller</option>
                  {talleres.map(t => (
                    <option key={t.id} value={t.title}>{t.title}</option>
                  ))}
                </select>
                {errors.taller && <span className="error-message">{errors.taller}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="experiencia">Experiencia previa (opcional)</label>
                <textarea
                  id="experiencia"
                  name="experiencia"
                  rows="3"
                  value={values.experiencia}
                  onChange={handleChange}
                  placeholder="Cuéntanos si tienes experiencia en huertas o agricultura..."
                />
              </div>

              <Button primary type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Enviando...' : 'Enviar Inscripción'}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TalleresHuerta
