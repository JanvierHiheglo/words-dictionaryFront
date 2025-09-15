import React, { type JSX } from "react"
import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

interface Props {
  children: JSX.Element
  roles?: ("admin" | "manager" | "user")[]
}

const ProtectedRoute: React.FC<Props> = ({ children, roles }) => {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute
