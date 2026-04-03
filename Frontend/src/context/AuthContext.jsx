import { createContext, useContext, useState, useEffect } from 'react'
import { loginUser, registerUser, getProfile, logoutUser } from '../api/auth'
import { getToken } from '../api/config'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    if (token) {
      getProfile()
        .then((u) => { if (u) setUser(u) })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const u = await loginUser(email, password)
    setUser(u)
    return u
  }

  const register = async ({ email, password, prenom, nom, adresse, ville, code_postal, telephone }) => {
    const u = await registerUser({ email, password, prenom, nom, adresse, ville, code_postal, telephone })
    setUser(u)
    return u
  }

  const logout = () => {
    logoutUser()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
