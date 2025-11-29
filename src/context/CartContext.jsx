import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart debe usarse dentro de CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('legado-cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  const [notification, setNotification] = useState(null)

  useEffect(() => {
    localStorage.setItem('legado-cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (item) => {
    setCart(prev => [...prev, { ...item, id: Date.now() }])
    showNotification('Producto agregado al carrito', 'success')
  }

  const removeFromCart = (itemId) => {
    setCart(prev => prev.filter(item => item.id !== itemId))
    showNotification('Producto eliminado del carrito', 'info')
  }

  const clearCart = () => {
    setCart([])
    showNotification('Carrito vaciado', 'info')
  }

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }

  const cartTotal = cart.reduce((total, item) => {
    const price = parseInt(item.price?.toString().replace(/[^0-9]/g, '')) || 50000
    return total + price
  }, 0)

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price)
  }

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      clearCart,
      cartTotal,
      cartCount: cart.length,
      notification,
      showNotification,
      formatPrice
    }}>
      {children}
    </CartContext.Provider>
  )
}
