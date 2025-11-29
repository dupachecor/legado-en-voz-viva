import { useState } from 'react'
import { sendNotificationEmail, isEmailJSConfigured, getConfigStatus } from '../utils/emailService'
import './EmailTest.css'

/**
 * Componente de prueba para verificar la configuración de EmailJS
 * Solo para desarrollo - NO incluir en producción
 */
const EmailTest = () => {
  const [testResult, setTestResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const configStatus = getConfigStatus()

  const testEmailService = async () => {
    setIsLoading(true)
    setTestResult(null)

    const testData = {
      nombre: 'Usuario de Prueba',
      email: 'test@example.com',
      telefono: '300 123 4567',
      taller: 'Taller de Prueba',
      mensaje: 'Este es un email de prueba del sistema de notificaciones.'
    }

    const result = await sendNotificationEmail('TEST - Sistema de Prueba', testData)
    
    setTestResult(result)
    setIsLoading(false)
  }

  return (
    <div className="email-test">
      <div className="email-test__container">
        <h2>🧪 Test de Configuración EmailJS</h2>
        
        <div className="config-status">
          <h3>Estado de Configuración:</h3>
          <ul>
            <li className={configStatus.publicKey ? 'status-ok' : 'status-error'}>
              {configStatus.publicKey ? '✅' : '❌'} Public Key
            </li>
            <li className={configStatus.serviceId ? 'status-ok' : 'status-error'}>
              {configStatus.serviceId ? '✅' : '❌'} Service ID
            </li>
            <li className={configStatus.templateId ? 'status-ok' : 'status-error'}>
              {configStatus.templateId ? '✅' : '❌'} Template ID
            </li>
          </ul>
          
          {configStatus.isFullyConfigured ? (
            <p className="status-message status-ok">
              ✅ EmailJS está completamente configurado
            </p>
          ) : (
            <p className="status-message status-error">
              ⚠️ EmailJS no está configurado. Revisa el archivo .env
            </p>
          )}
        </div>

        <div className="test-actions">
          <button 
            onClick={testEmailService}
            disabled={isLoading || !configStatus.isFullyConfigured}
            className="test-button"
          >
            {isLoading ? '⏳ Enviando...' : '📧 Enviar Email de Prueba'}
          </button>
        </div>

        {testResult && (
          <div className={`test-result ${testResult.success ? 'result-success' : 'result-error'}`}>
            <h3>{testResult.success ? '✅ Éxito' : '❌ Error'}</h3>
            <p>{testResult.message}</p>
            
            {testResult.success && (
              <p className="result-note">
                🎉 Revisa el correo <strong>legadoenvozviva@gmail.com</strong>
              </p>
            )}
            
            {testResult.error && (
              <pre className="error-details">
                {JSON.stringify(testResult.error, null, 2)}
              </pre>
            )}
          </div>
        )}

        <div className="help-section">
          <h3>📚 Ayuda</h3>
          <p>Para configurar EmailJS, sigue estos pasos:</p>
          <ol>
            <li>Lee el archivo <code>EMAILJS-SETUP.md</code></li>
            <li>Crea una cuenta en <a href="https://www.emailjs.com" target="_blank" rel="noopener noreferrer">EmailJS</a></li>
            <li>Configura las variables en el archivo <code>.env</code></li>
            <li>Reinicia el servidor: <code>npm run dev</code></li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default EmailTest
