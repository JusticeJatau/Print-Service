import React, { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for saved auth on mount
    const savedUser = localStorage.getItem('auth_user')
    const savedToken = localStorage.getItem('auth_token')
    
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser))
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    try{
      const req = await api.post('/auth/login', {email, password})
      if(req.status === 401){
        toast.error('Invalid credentials')
        reject(new Error('Invalid credentials'))
        throw new Error('Invalid credentials')
      }else{
        // console.log(req)
        const user = req.data.data
        setUser(user)
        setIsAuthenticated(true)
        localStorage.setItem('auth_user', JSON.stringify(user))
        localStorage.setItem('auth_token', user.token)
        toast.success('Login successful!')
        resolve(user)
      }
    }catch(error){
      console.error('Login failed', error)
    }
    setLoading(false)
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('auth_user')
    localStorage.removeItem('auth_token')
    toast.success('Logged out successfully')
  }

  const isAdmin = () => {
    return user?.role === 'admin'
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      loading,
      login,
      logout,
      isAdmin: isAdmin()
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}