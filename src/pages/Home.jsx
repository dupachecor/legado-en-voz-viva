import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import './Home.css'
import img1 from '../assets/images/PXL_20251126_210531213.jpg'
import img2 from '../assets/images/img1.jpeg'
import img3 from '../assets/images/img2.jpeg'
import img4 from '../assets/images/img3.jpeg'

const Home = () => {
  const services = [
    {
      icon: '📚',
      title: 'Repositorio de Saberes',
      description: 'Accede a nuestra colección de material grabado en huertas urbanas, documentando el legado de la población Silver en agricultura.',
      features: [
        'Videos de prácticas tradicionales',
        'Fichas técnicas descargables',
        'Testimonios de seniors',
        'Guías paso a paso'
      ],
      link: '/repositorio'
    },
    {
      icon: '🌿',
      title: 'Talleres en Huerta',
      description: 'Participa en talleres presenciales en huertas urbanas de Bogotá, dirigidos por adultos mayores con experiencia en agricultura.',
      features: [
        'Aprendizaje práctico y presencial',
        'Guía de expertos seniors',
        'Grupos reducidos',
        'Certificado de participación'
      ],
      link: '/talleres-huerta'
    },
    {
      icon: '💻',
      title: 'Talleres Online',
      description: 'Aprende desde casa con nuestros talleres virtuales impartidos por la generación Silver, adaptados a plataformas digitales.',
      features: [
        'Clases en vivo y grabadas',
        'Acceso desde cualquier lugar',
        'Material de apoyo digital',
        'Sesiones de Q&A'
      ],
      link: '/talleres-online'
    },
    {
      icon: '🌻',
      title: 'Terapia en Huerta',
      description: 'Terapia hortícola guiada por adultos mayores expertos, combinando bienestar emocional con conocimiento agrícola.',
      features: [
        'Sesiones terapéuticas grupales',
        'Acompañamiento de seniors',
        'Beneficios para salud mental',
        'Conexión intergeneracional'
      ],
      link: '/terapia-huerta'
    },
    {
      icon: '🛒',
      title: 'Productos y Servicios',
      description: 'Adquiere productos artesanales elaborados por la generación Silver y servicios especializados de asesoría agrícola.',
      features: [
        'Productos artesanales',
        'Kits de inicio para huertas',
        'Asesoría personalizada',
        'Envío a domicilio'
      ],
      link: '/productos'
    }
  ]

  const objectives = [
    {
      number: '01',
      text: 'Valorar y visibilizar los saberes tradicionales entre jóvenes y productores'
    },
    {
      number: '02',
      text: 'Incentivar el aprendizaje intergeneracional y la transmisión de conocimientos Silver ↔ jóvenes'
    },
    {
      number: '03',
      text: 'Formular y adoptar políticas y lineamientos que integren saberes tradicionales'
    },
    {
      number: '04',
      text: 'Facilitar la comunicación y el acceso entre generaciones (presencial y digital)'
    }
  ]

  return (
    <div className="home">
      <Hero 
        title="Legado en Voz Viva"
        subtitle=""
        text="Los abuelos del campo tienen historias que contar, saberes que compartir, y semillas que sembrar en la ciudad. Este proyecto nace de una convicción: la sabiduría de quienes trabajaron la tierra toda su vida no debe perderse. La conectamos con jóvenes, huertas urbanas y nuevas formas de cultivar en Bogotá."
        buttons={[
          { text: 'Explorar Servicios', link: '#servicios', primary: true },
          { text: 'Nuestra Historia', link: '#about', primary: false }
        ]}
        image={img1}
      />

      <section className="about section" id="about">
        <div className="container">
          <div className="section-header">
            <h2 className="section__title">¿Qué es Legado en Voz Viva?</h2>
            <div className="section__line"></div>
          </div>

          <motion.div 
            className="about__text-intro"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="about__paragraph">
              Legado en Voz Viva nace para reconocer a las personas mayores como portadoras de saberes 
              y experiencias que enriquecen nuestra sociedad. La migración del campo a la ciudad amenaza 
              con silenciar conocimientos agrícolas y culturales transmitidos por generaciones.
            </p>
            <p className="about__paragraph">
              Este proyecto busca rescatar, visibilizar y aprovechar ese legado dentro de la 
              <strong> Economía Plateada</strong>, transformando la voz de los seniors en motor de 
              inclusión, sostenibilidad y desarrollo.
            </p>
          </motion.div>

          <motion.div 
            className="about__gallery"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="gallery__item gallery__item--large">
              <img src={img2} alt="Seniors trabajando en huerta urbana" className="gallery__image" />
            </div>
            <div className="gallery__item">
              <img src={img3} alt="Generación Silver transmitiendo conocimientos" className="gallery__image" />
            </div>
            <div className="gallery__item">
              <img src={img4} alt="Conexión intergeneracional" className="gallery__image" />
            </div>
          </motion.div>

          <motion.div 
            className="objectives"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="objectives__title">Objetivos Específicos</h3>
            <div className="objectives__grid">
              {objectives.map((obj, index) => (
                <motion.div
                  key={obj.number}
                  className="objective-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <span className="objective-item__number">{obj.number}</span>
                  <p className="objective-item__text">{obj.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="quote"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="quote__text">
              "El futuro del campo también se siembra en la ciudad, aprovechando la sabiduría 
              de quienes lo trabajaron toda su vida"
            </p>
          </motion.div>
        </div>
      </section>

      <section className="services section" id="servicios">
        <div className="container">
          <div className="section-header">
            <h2 className="section__title">Nuestros Servicios</h2>
            <div className="section__line"></div>
            <p className="section__subtitle">
              Conectando generaciones a través de la agricultura sostenible
            </p>
          </div>

          <div className="services__grid">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      <section className="chatbot-cta section" id="chatbot">
        <div className="container">
          <motion.div 
            className="chatbot-cta__content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="chatbot-cta__icon">🤖</div>
            <h3 className="chatbot-cta__title">Asistente Virtual de Sabiduría Agrícola</h3>
            <p className="chatbot-cta__text">
              Nuestro chatbot inteligente recopila el conocimiento tradicional de la población Silver 
              sobre agricultura urbana. Consulta técnicas ancestrales, consejos de cultivo, remedios 
              naturales para plagas y mucho más. La sabiduría de nuestros seniors, disponible 24/7.
            </p>
            <div className="chatbot-cta__features">
              <div className="feature-item">
                <span className="feature-icon">🌱</span>
                <span>Técnicas tradicionales de cultivo</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">💬</span>
                <span>Respuestas basadas en experiencia real</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🧓</span>
                <span>Conocimiento de generaciones Silver</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📱</span>
                <span>Disponible desde cualquier dispositivo</span>
              </div>
            </div>
            <div className="chatbot-cta__actions">
              <button 
                className="btn btn--primary" 
                onClick={() => {
                  const chatbotBtn = document.querySelector('.chatbot-toggle');
                  if (chatbotBtn) chatbotBtn.click();
                }}
              >
                Usar Chatbot Ahora
              </button>
              <p className="chatbot-cta__note">
                Haz clic en el ícono 💬 en la esquina inferior derecha para comenzar
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
