import React, { createContext, useContext, useEffect, useState } from "react"
import {jwtDecode} from "jwt-decode"

interface User {
  id: number
  email: string
  role: "admin" | "manager" | "user"
}

interface AuthContextProps {
  user: User | null
  login: (token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const token = localStorage.getItem("accessToken")
    if (token) {
      decodeAndSetUser(token)
    }
  }, [])

  const decodeAndSetUser = (token: string) => {
    try {
      const decoded: any = jwtDecode(token)
      setUser({
        id: decoded.user_id,
        email: decoded.email,
        role: decoded.role, // ⚠️ assure-toi que Django renvoie "role" dans le payload
      })
    } catch (e) {
      console.error("Erreur décodage JWT:", e)
    }
  }

  const login = (token: string) => {
    localStorage.setItem("accessToken", token)
    decodeAndSetUser(token)
  }

  const logout = () => {
    localStorage.removeItem("accessToken")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth doit être utilisé dans AuthProvider")
  return context
}
