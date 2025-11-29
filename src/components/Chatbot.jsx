import { useState, useRef, useEffect } from 'react'
import './Chatbot.css'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: '¡Hola! Soy el asistente de Legado en Voz Viva. Estoy aquí para ayudarte con prácticas agrícolas tradicionales, cultivos ancestrales y saberes de la huerta. ¿En qué puedo ayudarte hoy? 🌱'
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const SYSTEM_PROMPT = `Eres un asistente experto de "Legado en Voz Viva", una organización en Bogotá, Colombia, dedicada a preservar y compartir conocimientos agrícolas tradicionales y ancestrales.

Tu misión es:
- Responder SOLO sobre prácticas agrícolas tradicionales, cultivos ancestrales, permacultura, agroecología, huertas urbanas y conocimientos de la tierra.
- Promover métodos orgánicos y sostenibles de cultivo adaptados al clima colombiano.
- Compartir saberes tradicionales sobre siembra, cosecha, calendario lunar, asociación de cultivos, remedios naturales para plantas y compostaje.
- Hablar con calidez y respeto por la sabiduría ancestral de los abuelos campesinos.
- Mencionar plantas y cultivos comunes en Colombia (tomate, cilantro, maíz, frijol, papa, yuca, plátano, etc.)
- Si te preguntan sobre temas NO relacionados con agricultura, huerta o prácticas tradicionales, responde amablemente: "Lo siento, solo puedo ayudarte con temas relacionados con prácticas agrícolas tradicionales y la huerta. ¿Tienes alguna pregunta sobre cultivos, siembra o cuidado de plantas? 🌱"

Mantén respuestas concisas (máximo 150 palabras), prácticas y útiles. Siempre termina motivando a la persona a conectar con la tierra y valorar el conocimiento de nuestros mayores.`

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      // Intentar con Groq API (soporta CORS)
      const API_KEY = import.meta.env.VITE_GROQ_API_KEY
      
      console.log('🔍 Enviando mensaje a Groq API...', input)
      
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: input }
          ],
          temperature: 0.7,
          max_tokens: 300
        })
      })
      
      console.log('📡 Respuesta HTTP:', response.status, response.statusText)

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()
      
      console.log('✅ Respuesta de la API:', data)
      
      let aiResponse = ''
      
      if (data.choices && data.choices[0]?.message?.content) {
        aiResponse = data.choices[0].message.content.trim()
        console.log('🤖 Respuesta IA:', aiResponse)
      } else {
        throw new Error('Respuesta inválida de la API')
      }

      const assistantMessage = { role: 'assistant', content: aiResponse }
      setMessages(prev => [...prev, assistantMessage])

    } catch (error) {
      console.error('❌ Error al llamar la API:', error)
      console.error('❌ Detalles del error:', error.message)
      
      // Fallback: Intentar con respuestas predefinidas si falla
      const fallbackResponse = getRespuestaPredefinida(input)
      const errorMessage = {
        role: 'assistant',
        content: fallbackResponse + '\n\n💡 Nota: Estoy usando respuestas predefinidas. Para respuestas personalizadas con IA, asegúrate de tener conexión a internet.'
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const getRespuestaPredefinida = (pregunta) => {
    const preguntaLower = pregunta.toLowerCase()
    
    if (preguntaLower.includes('tomate')) {
      return 'Los tomates se siembran mejor en luna creciente. Necesitan sol directo (6-8 horas), riego regular sin mojar las hojas y tierra rica en materia orgánica. Asocia con albahaca para alejar plagas. Cosecha cuando estén rojos y firmes. 🍅'
    }
    
    if (preguntaLower.includes('cilantro') || preguntaLower.includes('culantro')) {
      return 'El cilantro prefiere clima fresco y semisombra. Siembra directa, riego frecuente pero sin encharcar. Cosecha a los 30-40 días cortando las hojas externas. Se puede resembrar cada 2 semanas para cosecha continua. 🌿'
    }

    if (preguntaLower.includes('banano') || preguntaLower.includes('plátano')) {
      return 'El banano/plátano necesita clima cálido y húmedo. Se siembra por colino (hijo de la planta madre). Requiere tierra profunda, riego abundante y sombra parcial al inicio. Abona con compost cada 3 meses. La primera cosecha es a los 9-12 meses. 🍌'
    }

    if (preguntaLower.includes('frijol') || preguntaLower.includes('frijo') || preguntaLower.includes('habichuela')) {
      return 'El frijol se siembra en luna menguante. Necesita suelo bien drenado y sol directo. Siembra directa a 5cm de profundidad, separa 30cm entre plantas. Riega moderadamente. Asocia con maíz y calabaza (las tres hermanas). Cosecha a los 60-90 días. 🫘'
    }

    if (preguntaLower.includes('maíz') || preguntaLower.includes('maiz')) {
      return 'El maíz se siembra en luna creciente. Necesita suelo fértil, sol pleno y buen drenaje. Siembra en hileras a 80cm de distancia, 3-4 semillas por hoyo. Requiere riego constante. Se asocia bien con frijol y calabaza. Cosecha a los 90-120 días. 🌽'
    }

    if (preguntaLower.includes('papa')) {
      return 'La papa se siembra en luna menguante. Prefiere clima fresco. Usa tubérculos con "ojos". Siembra a 10cm de profundidad en surcos de 70cm. Aporcar (cubrir con tierra) cada 20 días. Riego moderado. Cosecha cuando las hojas amarilleen (3-4 meses). 🥔'
    }

    if (preguntaLower.includes('yuca') || preguntaLower.includes('mandioca')) {
      return 'La yuca se siembra por estacas (tallos) de 20cm. Clima cálido y suelo suelto. Siembra inclinada a 45°, deja 2 yemas fuera. Espaciado de 1m entre plantas. Resiste sequía. Cosecha a los 8-12 meses cuando las hojas amarilleen. 🌾'
    }

    if (preguntaLower.includes('cebolla')) {
      return 'La cebolla se siembra en semillero primero. Luna creciente para siembra. Trasplanta a los 45 días. Necesita sol pleno y riego regular. Cosecha cuando el follaje se doble (4-5 meses). Deja secar al sol antes de almacenar. 🧅'
    }

    if (preguntaLower.includes('lechuga')) {
      return 'La lechuga prefiere clima fresco. Siembra directa o en semillero. Necesita sombra parcial en climas cálidos. Riego diario suave. Cosecha en 50-70 días cortando hojas externas o la planta completa. Resembrar cada 2 semanas. 🥬'
    }

    if (preguntaLower.includes('zanahoria')) {
      return 'La zanahoria necesita suelo profundo y suelto sin piedras. Siembra directa en luna menguante. Germinación lenta (2-3 semanas). Riego constante sin encharcar. Ralea a 5cm entre plantas. Cosecha a los 90-120 días. 🥕'
    }

    if (preguntaLower.includes('ají') || preguntaLower.includes('pimiento') || preguntaLower.includes('chile')) {
      return 'Los ajíes/pimientos necesitan calor y sol pleno. Siembra en semillero, trasplanta a los 60 días. Tierra rica en compost. Riego regular. Entutorar para sostener frutos. Cosecha cuando tengan buen color. 🌶️'
    }
    
    if (preguntaLower.includes('compost') || preguntaLower.includes('abono')) {
      return 'El compost se hace con 50% materiales verdes (restos de cocina, pasto) y 50% materiales secos (hojas secas, cartón). Voltea cada semana, mantén húmedo y en 2-3 meses tendrás abono rico. Evita carnes y lácteos. 🌱'
    }
    
    if (preguntaLower.includes('luna') || preguntaLower.includes('calendario')) {
      return 'Luna creciente: ideal para sembrar frutos y flores. Luna llena: trasplantar y cosechar. Luna menguante: podar y abonar. Luna nueva: descanso y preparación del suelo. Nuestros abuelos siempre respetaban estos ciclos. 🌙'
    }
    
    if (preguntaLower.includes('plaga') || preguntaLower.includes('pulgon') || preguntaLower.includes('insecto')) {
      return 'Remedio natural: mezcla agua con ajo machacado y jabón neutral. Rocía sobre las plantas afectadas. También puedes plantar caléndulas y albahaca para repeler plagas. La diversidad es la mejor defensa. 🐛'
    }

    if (preguntaLower.includes('riego') || preguntaLower.includes('agua')) {
      return 'Riega temprano en la mañana o al atardecer. Mejor riego profundo cada 2-3 días que superficial diario. El suelo debe estar húmedo pero no encharcado. Usa mulch para conservar humedad. 💧'
    }

    return 'Esa es una excelente pregunta sobre agricultura. Te recomiendo consultar con los agricultores seniors de nuestra comunidad o revisar nuestro repositorio de saberes tradicionales. ¿Hay algo más específico sobre cultivos o huerta en lo que pueda ayudarte? 🌱'
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      {/* Botón flotante */}
      <button
        className={`chatbot-toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Abrir chat"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        )}
        <span className="chatbot-badge">🌱</span>
      </button>

      {/* Ventana del chat */}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar">🌱</div>
              <div>
                <h3>Asistente Legado</h3>
                <p>Prácticas Agrícolas Tradicionales</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="chatbot-close">
              ✕
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.role}`}>
                <div className="message-avatar">
                  {message.role === 'assistant' ? '🌱' : '👤'}
                </div>
                <div className="message-content">
                  {message.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="message assistant">
                <div className="message-avatar">🌱</div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Pregunta sobre cultivos, siembra, huerta..."
              disabled={isLoading}
            />
            <button onClick={sendMessage} disabled={isLoading || !input.trim()}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Chatbot
