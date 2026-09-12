import { createContext, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'

const AuthContext = createContext(null)
const saved = () => { try { return JSON.parse(localStorage.getItem('auth_user')) } catch { return null } }

export function AuthProvider({ children }) {
  const [user, setUser] = useState(saved)
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('auth_token')))

  useEffect(() => {
    if (!localStorage.getItem('auth_token')) return
    api.get('/auth/me').then(({ data }) => setUser(data.data)).catch(() => {
      localStorage.removeItem('auth_token'); localStorage.removeItem('auth_user'); setUser(null)
    }).finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('auth_token', data.data.token)
      localStorage.setItem('auth_user', JSON.stringify(data.data))
      setUser(data.data)
      toast.success('Welcome back')
      return true
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed')
      return false
    } finally { setLoading(false) }
  }
  const logout = () => { localStorage.removeItem('auth_token'); localStorage.removeItem('auth_user'); setUser(null) }
  return <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: Boolean(user), isAdmin: user?.role === 'admin' }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
