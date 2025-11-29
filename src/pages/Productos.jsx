import { useState } from 'react'
import Hero from '../components/Hero'
import { motion } from 'framer-motion'
import Button from '../components/Button'
import { useCart } from '../context/CartContext'
import './Productos.css'

const Productos = () => {
  const [selectedCategory, setSelectedCategory] = useState('todos')
  const { addToCart, formatPrice } = useCart()

  const categories = [
    { id: 'todos', label: 'Todos', icon: '🛒' },
    { id: 'kits', label: 'Kits', icon: '📦' },
    { id: 'artesanias', label: 'Artesanías', icon: '🧺' },
    { id: 'asesoria', label: 'Asesoría', icon: '👨‍🌾' }
  ]

  const productos = [
    { id: 1, category: 'kits', name: 'Kit Iniciación Huerta', price: 120000, description: 'Todo lo necesario para empezar: semillas, sustrato, macetas', image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=400&fit=crop' },
    { id: 2, category: 'kits', name: 'Kit Aromáticas', price: 85000, description: 'Semillas de albahaca, romero, cilantro, menta y más', image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&h=400&fit=crop' },
    { id: 3, category: 'artesanias', name: 'Compost Orgánico 5kg', price: 25000, description: 'Abono orgánico preparado por nuestros seniors', image: 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=400&h=400&fit=crop' },
    { id: 4, category: 'artesanias', name: 'Macetas de Barro', price: 35000, description: 'Macetas artesanales hechas a mano', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop' },
    { id: 5, category: 'asesoria', name: 'Asesoría Personalizada', price: 150000, description: 'Visita a domicilio para diseñar tu huerta (2h)', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop' },
    { id: 6, category: 'asesoria', name: 'Consultoría Empresarial', price: 450000, description: 'Diseño de huerta corporativa con seguimiento', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=400&fit=crop' },
    { id: 7, category: 'kits', name: 'Kit Huerta Vertical', price: 180000, description: 'Sistema completo para cultivo vertical en balcón', image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=400&h=400&fit=crop' },
    { id: 8, category: 'artesanias', name: 'Herramientas Básicas', price: 95000, description: 'Set de herramientas esenciales para huerta', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop' }
  ]

  const filteredProductos = selectedCategory === 'todos' ? productos : productos.filter(p => p.category === selectedCategory)

  return (
    <div className="productos">
      <Hero 
        title="Productos y Servicios"
        text="Adquiere productos artesanales elaborados por la generación Silver y servicios especializados de asesoría agrícola. Cada compra apoya directamente a nuestros seniors."
        small
      />

      <section className="productos-section section">
        <div className="container">
          <div className="filters">
            <h3 className="filters__title">Categorías</h3>
            <div className="filters__buttons">
              {categories.map(cat => (
                <button key={cat.id} className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`} onClick={() => setSelectedCategory(cat.id)}>
                  <span className="filter-btn__icon">{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="productos-grid">
            {filteredProductos.map((producto, i) => (
              <motion.div key={producto.id} className="producto-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <div className="producto-image">
                  <img src={producto.image} alt={producto.name} />
                </div>
                <div className="producto-info">
                  <h3>{producto.name}</h3>
                  <p>{producto.description}</p>
                  <div className="producto-footer">
                    <span className="producto-price">{formatPrice(producto.price)}</span>
                    <Button primary onClick={() => addToCart(producto)}>Agregar</Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Productos
