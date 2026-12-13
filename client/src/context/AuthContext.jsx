import { createContext, useContext, useMemo, useState } from 'react'
import { api } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('straitlearn_token') || '')
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('straitlearn_user')) } catch { return null }
  })

  const login = async (email, password) => {
    const result = await api.login(email, password)
    localStorage.setItem('straitlearn_token', result.token)
    localStorage.setItem('straitlearn_user', JSON.stringify(result.user))
    if (result.user?.preferredLanguage) {
      localStorage.setItem('straitlearn_lang', result.user.preferredLanguage)
      window.dispatchEvent(new CustomEvent('straitlearn-language-change', { detail: result.user.preferredLanguage }))
    }
    setToken(result.token)
    setUser(result.user)
    return result
  }

  const register = async (payload) => {
    const result = await api.register(payload)
    localStorage.setItem('straitlearn_token', result.token)
    localStorage.setItem('straitlearn_user', JSON.stringify(result.user))
    if (result.user?.preferredLanguage) {
      localStorage.setItem('straitlearn_lang', result.user.preferredLanguage)
      window.dispatchEvent(new CustomEvent('straitlearn-language-change', { detail: result.user.preferredLanguage }))
    }
    setToken(result.token)
    setUser(result.user)
    return result
  }

  const logout = () => {
    localStorage.removeItem('straitlearn_token')
    localStorage.removeItem('straitlearn_user')
    setToken('')
    setUser(null)
  }

  const value = useMemo(() => ({ token, user, isAuthenticated: Boolean(token), login, register, logout }), [token, user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
