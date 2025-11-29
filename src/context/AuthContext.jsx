import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Cargar usuario desde localStorage al iniciar
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Error al cargar usuario:', error)
        localStorage.removeItem('user')
      }
    }
    setLoading(false)
  }, [])

  // Guardar usuario en localStorage cuando cambie
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
    }
  }, [user])

  const register = async (userData) => {
    try {
      // Simulación de registro (en producción, hacer petición al backend)
      const { name, email, password } = userData
      
      // Validaciones básicas
      if (!name || !email || !password) {
        throw new Error('Todos los campos son requeridos')
      }
      
      if (password.length < 6) {
        throw new Error('La contraseña debe tener al menos 6 caracteres')
      }

      // Verificar si el usuario ya existe
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
      if (existingUsers.find(u => u.email === email)) {
        throw new Error('El correo electrónico ya está registrado')
      }

      // Crear nuevo usuario
      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        createdAt: new Date().toISOString(),
        orders: []
      }

      // Guardar en "base de datos" simulada
      existingUsers.push({ ...newUser, password }) // Solo para demo
      localStorage.setItem('users', JSON.stringify(existingUsers))

      // No incluir password en el estado
      setUser(newUser)
      
      return { success: true, message: 'Registro exitoso' }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  const login = async (email, password) => {
    try {
      // Simulación de login (en producción, hacer petición al backend)
      if (!email || !password) {
        throw new Error('Email y contraseña son requeridos')
      }

      // Buscar usuario en "base de datos" simulada
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
      const foundUser = existingUsers.find(u => u.email === email && u.password === password)

      if (!foundUser) {
        throw new Error('Credenciales incorrectas')
      }

      // No incluir password en el estado
      const { password: _, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)
      
      return { success: true, message: 'Login exitoso' }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const updateUserOrders = (newOrder) => {
    if (!user) return

    const updatedUser = {
      ...user,
      orders: [...(user.orders || []), newOrder]
    }
    
    setUser(updatedUser)

    // Actualizar también en la "base de datos" simulada
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
    const updatedUsers = existingUsers.map(u => 
      u.id === user.id ? { ...u, orders: updatedUser.orders } : u
    )
    localStorage.setItem('users', JSON.stringify(updatedUsers))
  }

  const value = {
    user,
    loading,
    register,
    login,
    logout,
    updateUserOrders,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
