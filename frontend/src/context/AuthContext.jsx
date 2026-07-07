/**
 * Functionality: React context provider for managing user authentication state across the app.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getMe, loginUser, signupUser } from '../api/authApi.js'

const AuthContext = createContext(null)

function normalizeAuthResponse(data) {
  return {
    token: data.token,
    user: data.user || data,
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem('taskflow_token')
      if (!token) {
        setLoading(false)
        return
      }

      try {
        const data = await getMe()
        setUser(data.user || data)
      } catch {
        localStorage.removeItem('taskflow_token')
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    loadUser()
  }, [])

  async function login(credentials) {
    const data = normalizeAuthResponse(await loginUser(credentials))
    localStorage.setItem('taskflow_token', data.token)
    setUser(data.user)
    return data.user
  }

  async function signup(payload) {
    const data = normalizeAuthResponse(await signupUser(payload))
    localStorage.setItem('taskflow_token', data.token)
    setUser(data.user)
    return data.user
  }

  function logout() {
    localStorage.removeItem('taskflow_token')
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, loading, login, signup, logout }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider')
  return value
}
