import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'
import './CartButton.css'

function CartButton() {
  const [isOpen, setIsOpen] = useState(false)
  const { cart, removeFromCart, cartTotal, formatPrice } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('cart-open')
      document.body.classList.remove('cart-closed')
    } else {
      document.body.classList.add('cart-closed')
      document.body.classList.remove('cart-open')
    }
    
    return () => {
      document.body.classList.remove('cart-open', 'cart-closed')
    }
  }, [isOpen])

  const toggleCart = () => {
    setIsOpen(!isOpen)
  }

  const handleCheckout = () => {
    setIsOpen(false)
    navigate('/checkout')
  }

  return (
    <>
      <button className="cart-button-float" onClick={toggleCart}>
        🛒
        {cart.length > 0 && (
          <span className="cart-badge">{cart.length}</span>
        )}
      </button>

      <div className={`cart-sidebar ${!isOpen ? 'cart-sidebar-hidden' : ''}`}>
        <div className="cart-sidebar-header">
          <h3>Carrito de Compras</h3>
          <button onClick={toggleCart} className="close-btn">
            ✕
          </button>
        </div>
        <div className="cart-sidebar-content">
          {cart.length === 0 ? (
            <p className="empty-cart">Tu carrito está vacío</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>{formatPrice(item.price)}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                  >
                    ✕
                  </button>
                </div>
              ))}
              <div className="cart-total">
                <strong>Total: {formatPrice(cartTotal)}</strong>
              </div>
              <button className="checkout-btn" onClick={handleCheckout}>
                Proceder al Pago
              </button>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default CartButton
