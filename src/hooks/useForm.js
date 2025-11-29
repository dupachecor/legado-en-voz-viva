import { useState } from 'react'

export const useForm = (initialValues, onSubmit) => {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setValues({
      ...values,
      [name]: type === 'checkbox' ? checked : value
    })
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      })
    }
  }

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const validatePhone = (phone) => {
    const re = /^[0-9]{10}$/
    return re.test(phone.replace(/\s/g, ''))
  }

  const validateForm = () => {
    const newErrors = {}
    
    // Validar campos requeridos
    Object.keys(values).forEach(key => {
      if (!values[key] && key !== 'checkbox' && key !== 'observaciones' && key !== 'alergias') {
        newErrors[key] = 'Este campo es requerido'
      }
    })

    // Validar email
    if (values.email && !validateEmail(values.email)) {
      newErrors.email = 'Email inválido'
    }

    // Validar teléfono
    if (values.telefono && !validatePhone(values.telefono)) {
      newErrors.telefono = 'Teléfono inválido (10 dígitos)'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      await onSubmit(values)
      setValues(initialValues) // Reset form
    } catch (error) {
      console.error('Error al enviar formulario:', error)
      setErrors({ submit: 'Error al enviar el formulario. Intenta nuevamente.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setValues(initialValues)
    setErrors({})
  }

  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
    setValues
  }
}
