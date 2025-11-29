import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import './Profile.css'

function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price)
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="profile-info">
          <h1>{user?.name}</h1>
          <p>{user?.email}</p>
          <p className="member-since">Miembro desde {formatDate(user?.createdAt)}</p>
        </div>
        <button onClick={handleLogout} className="btn-logout">
          Cerrar Sesión
        </button>
      </div>

      <div className="profile-content">
        <section className="profile-section">
          <h2>Historial de Compras</h2>
          {user?.orders && user.orders.length > 0 ? (
            <div className="orders-list">
              {user.orders.map((order, index) => (
                <div key={index} className="order-card">
                  <div className="order-header">
                    <span className="order-number">Pedido #{order.id}</span>
                    <span className="order-date">{formatDate(order.date)}</span>
                  </div>
                  <div className="order-items">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="order-item">
                        <span className="item-name">{item.name}</span>
                        <span className="item-quantity">x{item.quantity}</span>
                        <span className="item-price">{formatPrice(item.price)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="order-footer">
                    <span className="order-status" data-status={order.status}>
                      {order.status === 'completed' ? 'Completado' : 
                       order.status === 'pending' ? 'Pendiente' : 'En proceso'}
                    </span>
                    <span className="order-total">
                      Total: {formatPrice(order.total)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>Aún no has realizado ninguna compra</p>
              <button onClick={() => navigate('/productos')} className="btn-primary">
                Ver Productos
              </button>
            </div>
          )}
        </section>

        <section className="profile-section">
          <h2>Información Personal</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>Nombre:</label>
              <span>{user?.name}</span>
            </div>
            <div className="info-item">
              <label>Email:</label>
              <span>{user?.email}</span>
            </div>
            <div className="info-item">
              <label>Compras realizadas:</label>
              <span>{user?.orders?.length || 0}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Profile
