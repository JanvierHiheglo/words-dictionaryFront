"use client"

import React, { useEffect, useState } from "react"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../components/ui/sheet"
import { useAuth } from "../context/AuthContext"
import { http } from "../utils/http"

type User = {
  id: number
  nom: string
  prenom: string
  email: string
  role: "admin" | "manager" | "user"
}

export default function UsersPage() {
  const { user } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [newUser, setNewUser] = useState<Partial<User>>({})

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await http.get("/users/")
        setUsers(res.data)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  const handleAddUser = async () => {
    try {
      const res = await http.post("/users/", newUser)
      setUsers([...users, res.data])
      setNewUser({})
    } catch (e) {
      console.error(e)
    }
  }

  const handleDeleteUser = async (id: number) => {
    try {
      await http.delete(`/users/${id}/`)
      setUsers(users.filter(u => u.id !== id))
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Gestion des utilisateurs</h2>
        <Sheet>
          <SheetTrigger asChild>
            <Button>➕ Ajouter</Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-96">
            <SheetHeader>
              <SheetTitle>Nouvel utilisateur</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-3 mt-2">
              <Input
                placeholder="Nom"
                value={newUser.nom || ""}
                onChange={e => setNewUser({ ...newUser, nom: e.target.value })}
              />
              <Input
                placeholder="Prénom"
                value={newUser.prenom || ""}
                onChange={e => setNewUser({ ...newUser, prenom: e.target.value })}
              />
              <Input
                placeholder="Email"
                value={newUser.email || ""}
                onChange={e => setNewUser({ ...newUser, email: e.target.value })}
              />
              <Input
                placeholder="Rôle (admin/manager/user)"
                value={newUser.role || ""}
                onChange={e => setNewUser({ ...newUser, role: e.target.value as User["role"] })}
              />
              <Button onClick={handleAddUser}>Enregistrer</Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {loading ? (
        <p>Chargement...</p>
      ) : (
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">Nom</th>
              <th className="border p-2 text-left">Prénom</th>
              <th className="border p-2 text-left">Email</th>
              <th className="border p-2 text-left">Rôle</th>
              <th className="border p-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-t">
                <td className="border p-2">{u.nom}</td>
                <td className="border p-2">{u.prenom}</td>
                <td className="border p-2">{u.email}</td>
                <td className="border p-2">{u.role}</td>
                <td className="border p-2 flex justify-center gap-2">
                  <Button size="sm" variant="outline">✏️</Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDeleteUser(u.id)}>🗑️</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
