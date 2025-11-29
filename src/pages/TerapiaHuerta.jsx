import Hero from '../components/Hero'
import { motion } from 'framer-motion'
import Button from '../components/Button'
import { useForm } from '../hooks/useForm'
import { useCart } from '../context/CartContext'
import { sendNotificationEmail } from '../utils/emailService'
import terapiaImg from '../assets/images/terapia.jpg'
import './TerapiaHuerta.css'

const TerapiaHuerta = () => {
  const { showNotification } = useCart()

  const programas = [
    { id: 1, title: 'Terapia Individual', duration: '8 sesiones', price: '$480.000', description: 'Acompañamiento personalizado 1 a 1 en huerta terapéutica' },
    { id: 2, title: 'Terapia Grupal', duration: '8 sesiones', price: '$360.000', description: 'Grupos de 4-6 personas, sesiones de 2 horas semanales' },
    { id: 4, title: 'Terapia Corporativa', duration: 'Personalizado', price: 'Desde $1.200.000', description: 'Programas de bienestar para equipos de trabajo' }
  ]

  const beneficios = [
    { icon: '🧠', title: 'Salud Mental', items: ['Reducción de ansiedad y estrés', 'Mejora del estado de ánimo', 'Mayor concentración'] },
    { icon: '💪', title: 'Salud Física', items: ['Actividad física moderada', 'Mejora motricidad fina', 'Fortalecimiento muscular'] },
    { icon: '❤️', title: 'Bienestar Emocional', items: ['Conexión con la naturaleza', 'Sensación de logro', 'Expresión emocional'] },
    { icon: '👥', title: 'Conexión Social', items: ['Interacción intergeneracional', 'Trabajo en equipo', 'Creación de vínculos'] }
  ]

  const { values, handleChange, handleSubmit, errors, isSubmitting } = useForm(
    { nombre: '', email: '', telefono: '', programa: '', condicion: '' },
    async (formValues) => {
      // Enviar notificación por email
      const emailResult = await sendNotificationEmail('Terapia en Huerta', formValues)
      
      if (emailResult.success) {
        showNotification('Solicitud recibida. Un terapeuta te contactará pronto.', 'success')
      } else {
        console.error('Error enviando email:', emailResult.error)
        showNotification('Solicitud recibida. Te contactaremos pronto.', 'success')
      }
    }
  )

  return (
    <div className="terapia-huerta">
      <Hero 
        title="Terapia en Huerta"
        text="Sanación y bienestar a través de la conexión con la naturaleza y el conocimiento de nuestros seniors. La terapia hortícola combina el poder sanador de las plantas con la sabiduría ancestral."
        small
      />

      <section className="intro-section section">
        <div className="container">
          <motion.div className="intro-content" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div className="intro-text">
              <h2>¿Qué es la Terapia Hortícola?</h2>
              <p>La terapia hortícola utiliza las plantas y el jardín como herramientas para mejorar el bienestar físico, mental, emocional y social. En Legado en Voz Viva, esta experiencia es guiada por adultos mayores expertos, creando un puente intergeneracional de sanación.</p>
              <p>Nuestras sesiones combinan el conocimiento tradicional con técnicas terapéuticas modernas, creando un espacio seguro donde el contacto con la tierra se convierte en medicina para el alma.</p>
            </div>
            <div className="intro-image">
              <img src={terapiaImg} alt="Sesión de terapia con seniors" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="beneficios-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section__title">Beneficios de la Terapia</h2>
            <div className="section__line"></div>
          </div>
          <div className="beneficios-grid">
            {beneficios.map((beneficio, i) => (
              <motion.div key={i} className="beneficio-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <span className="beneficio-icon">{beneficio.icon}</span>
                <h3>{beneficio.title}</h3>
                <ul>
                  {beneficio.items.map((item, j) => <li key={j}>✓ {item}</li>)}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="programas-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section__title">Nuestros Programas</h2>
            <div className="section__line"></div>
          </div>
          <div className="programas-grid">
            {programas.map((programa, i) => (
              <motion.div key={programa.id} className="programa-card" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <h3>{programa.title}</h3>
                <p className="programa-duration">{programa.duration}</p>
                <p className="programa-description">{programa.description}</p>
                <p className="programa-price">{programa.price}</p>
                <a href="#inscripcion"><Button primary>Solicitar Información</Button></a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="inscripcion-section section" id="inscripcion">
        <div className="container">
          <div className="inscripcion-content">
            <div className="inscripcion-info">
              <h2>Comienza tu Proceso de Sanación</h2>
              <p>Completa el formulario y un terapeuta se pondrá en contacto contigo para una evaluación inicial gratuita.</p>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nombre completo *</label>
                <input type="text" name="nombre" value={values.nombre} onChange={handleChange} className={errors.nombre ? 'error' : ''} />
                {errors.nombre && <span className="error-message">{errors.nombre}</span>}
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" value={values.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label>Teléfono *</label>
                <input type="tel" name="telefono" value={values.telefono} onChange={handleChange} className={errors.telefono ? 'error' : ''} />
                {errors.telefono && <span className="error-message">{errors.telefono}</span>}
              </div>
              <div className="form-group">
                <label>Programa de interés *</label>
                <select name="programa" value={values.programa} onChange={handleChange} className={errors.programa ? 'error' : ''}>
                  <option value="">Selecciona</option>
                  {programas.map(p => <option key={p.id} value={p.title}>{p.title}</option>)}
                </select>
                {errors.programa && <span className="error-message">{errors.programa}</span>}
              </div>
              <div className="form-group">
                <label>¿Qué te gustaría trabajar? (opcional)</label>
                <textarea name="condicion" rows="3" value={values.condicion} onChange={handleChange} placeholder="Ansiedad, estrés, recuperación física, etc." />
              </div>
              <Button primary type="submit" disabled={isSubmitting}>{isSubmitting ? 'Enviando...' : 'Solicitar Evaluación'}</Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TerapiaHuerta
