import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import './Checkout.css'

function Checkout() {
  const { cart, cartTotal, formatPrice, clearCart } = useCart()
  const { user, updateUserOrders } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'mercadopago'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Aquí integrarías con tu pasarela de pagos
    // Ejemplo: MercadoPago, PayPal, Stripe, etc.
    
    console.log('Procesando pago...', { formData, cart, total: cartTotal })
    
    // Crear objeto de orden
    const newOrder = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      items: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity || 1,
        image: item.image
      })),
      total: cartTotal,
      status: 'completed',
      customer: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city
      },
      paymentMethod: formData.paymentMethod
    }
    
    // Guardar orden en el historial del usuario
    updateUserOrders(newOrder)
    
    // Simulación de pago exitoso
    alert('¡Pago procesado exitosamente! Puedes ver tu orden en tu perfil.')
    clearCart()
    navigate('/profile')
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-container">
        <div className="empty-checkout">
          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos antes de proceder al pago</p>
          <button onClick={() => navigate('/productos')}>
            Ir a Productos
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-container">
      <div className="checkout-content">
        <div className="checkout-form-section">
          <h2>Información de Compra</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nombre Completo *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ej: Juan Pérez"
                required
              />
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Teléfono *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+57 300 123 4567"
                required
              />
            </div>

            <div className="form-group">
              <label>Dirección *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Calle 123 #45-67"
                required
              />
            </div>

            <div className="form-group">
              <label>Ciudad *</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Bogotá"
                required
              />
            </div>

            <div className="form-group">
              <label>Método de Pago *</label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                required
              >
                <option value="mercadopago">MercadoPago</option>
                <option value="paypal">PayPal</option>
                <option value="transferencia">Transferencia Bancaria</option>
                <option value="contraentrega">Pago contra entrega</option>
              </select>
            </div>

            <button type="submit" className="submit-payment-btn">
              Procesar Pago - {formatPrice(cartTotal)}
            </button>
          </form>
        </div>

        <div className="checkout-summary">
          <h3>Resumen del Pedido</h3>
          <div className="summary-items">
            {cart.map((item) => (
              <div key={item.id} className="summary-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <p>{formatPrice(item.price)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="summary-subtotal">
            <span>Subtotal:</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <div className="summary-shipping">
            <span>Envío:</span>
            <span>Gratis</span>
          </div>
          <div className="summary-total">
            <strong>Total a Pagar:</strong>
            <strong>{formatPrice(cartTotal)}</strong>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
