import emailjs from '@emailjs/browser'

// Configuración de EmailJS
const EMAILJS_CONFIG = {
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY',
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
}

// Inicializar EmailJS
let isInitialized = false

const initEmailJS = () => {
  if (!isInitialized && EMAILJS_CONFIG.publicKey) {
    try {
      emailjs.init(EMAILJS_CONFIG.publicKey)
      isInitialized = true
      console.log('✅ EmailJS inicializado correctamente')
    } catch (error) {
      console.error('❌ Error inicializando EmailJS:', error)
    }
  }
}

/**
 * Envía un correo de notificación a legadoenvozviva@gmail.com
 * @param {string} serviceType - Tipo de servicio (Talleres Huerta, Talleres Online, Terapia, Repositorio)
 * @param {Object} formData - Datos del formulario del usuario
 * @returns {Promise<{success: boolean, message: string, error?: any}>}
 */
export const sendNotificationEmail = async (serviceType, formData) => {
  // Inicializar EmailJS si no está inicializado
  initEmailJS()

  // Validar configuración
  if (!EMAILJS_CONFIG.publicKey || EMAILJS_CONFIG.publicKey === 'YOUR_PUBLIC_KEY') {
    console.error('⚠️ EmailJS no está configurado. Por favor, configura las variables de entorno.')
    return {
      success: false,
      message: 'El servicio de email no está configurado. Por favor, contacta al administrador.',
      error: 'Missing configuration'
    }
  }

  // Preparar parámetros del template
  const templateParams = {
    to_email: 'legadoenvozviva@gmail.com',
    service_type: serviceType,
    user_name: formData.nombre || formData.name || 'No proporcionado',
    user_email: formData.email || 'No proporcionado',
    user_phone: formData.telefono || formData.phone || 'No proporcionado',
    taller: formData.taller || 'No especificado',
    programa: formData.programa || 'No especificado',
    experiencia: formData.experiencia || 'No especificado',
    condicion: formData.condicion || 'No especificado',
    message: formData.mensaje || formData.message || 'Sin mensaje adicional',
    date: new Date().toLocaleString('es-CO', {
      dateStyle: 'full',
      timeStyle: 'short'
    }),
    // Campos adicionales para mejor contexto
    raw_data: JSON.stringify(formData, null, 2)
  }

  try {
    console.log('📧 Enviando email de notificación...', { serviceType })
    
    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      templateParams
    )

    console.log('✅ Email enviado exitosamente:', response)
    
    return {
      success: true,
      message: 'Notificación enviada correctamente',
      response
    }
  } catch (error) {
    console.error('❌ Error enviando email:', error)
    
    // Mensajes de error más descriptivos
    let errorMessage = 'No se pudo enviar la notificación. '
    
    if (error.text) {
      errorMessage += error.text
    } else if (error.message) {
      errorMessage += error.message
    } else {
      errorMessage += 'Error desconocido.'
    }

    return {
      success: false,
      message: errorMessage,
      error
    }
  }
}

/**
 * Valida que EmailJS esté correctamente configurado
 * @returns {boolean} - True si está configurado, false si no
 */
export const isEmailJSConfigured = () => {
  return (
    EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY' &&
    EMAILJS_CONFIG.serviceId !== 'YOUR_SERVICE_ID' &&
    EMAILJS_CONFIG.templateId !== 'YOUR_TEMPLATE_ID'
  )
}

/**
 * Obtiene el estado de la configuración
 * @returns {Object} - Estado de cada campo de configuración
 */
export const getConfigStatus = () => {
  return {
    publicKey: EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY',
    serviceId: EMAILJS_CONFIG.serviceId !== 'YOUR_SERVICE_ID',
    templateId: EMAILJS_CONFIG.templateId !== 'YOUR_TEMPLATE_ID',
    isFullyConfigured: isEmailJSConfigured()
  }
}
