import React, { createContext, useState, useContext, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser')
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (credentials) => {
    try {
      const response = await axios.post('http://localhost:8080/api/users/login', credentials)
      if (response.data.success && response.data.data) {
        setCurrentUser(response.data.data)
        localStorage.setItem('currentUser', JSON.stringify(response.data.data))
        return response.data
      }
      throw new Error(response.data.message || 'Login failed')
    } catch (error) {
      throw error.response?.data || error
    }
  }

  const register = async (userData) => {
    try {
      const response = await axios.post('http://localhost:8080/api/users/register', userData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem('currentUser')
  }

  const updateUser = (user) => {
    setCurrentUser(user)
    localStorage.setItem('currentUser', JSON.stringify(user))
  }

  const value = {
    currentUser,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!currentUser,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

