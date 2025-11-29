import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Notification from './components/Notification'
import Chatbot from './components/Chatbot'
import CartButton from './components/CartButton'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Repositorio from './pages/Repositorio'
import TalleresHuerta from './pages/TalleresHuerta'
import TalleresOnline from './pages/TalleresOnline'
import TerapiaHuerta from './pages/TerapiaHuerta'
import Productos from './pages/Productos'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import EmailTest from './components/EmailTest'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import './styles/global.css'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="app">
            <Header />
            <Notification />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/repositorio" element={<Repositorio />} />
                <Route path="/talleres-huerta" element={<TalleresHuerta />} />
                <Route path="/talleres-online" element={<TalleresOnline />} />
                <Route path="/terapia-huerta" element={<TerapiaHuerta />} />
                <Route path="/productos" element={<Productos />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* Rutas Protegidas */}
                <Route path="/profile" element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                } />
                <Route path="/checkout" element={
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                } />
                
                <Route path="/test-email" element={<EmailTest />} />
              </Routes>
            </main>
            <Footer />
            <CartButton />
            <Chatbot />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
