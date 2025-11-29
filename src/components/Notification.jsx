import { useCart } from '../context/CartContext'
import './Notification.css'

const Notification = () => {
  const { notification } = useCart()

  if (!notification) return null

  return (
    <div className={`notification notification--${notification.type}`}>
      <span className="notification__icon">
        {notification.type === 'success' ? '✓' : notification.type === 'error' ? '✕' : 'ℹ'}
      </span>
      <p className="notification__message">{notification.message}</p>
    </div>
  )
}

export default Notification
