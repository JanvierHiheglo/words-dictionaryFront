import React, { useEffect, useState } from "react"
import { http } from "../api/http"

interface Proposition {
  id: number
  texte_propose: string
  definition_propose: string
  mot: { id: number; texte: string }
  valide: boolean
  proposeur: { id: number; username: string }
}

const Propositions: React.FC = () => {
  const [propositions, setPropositions] = useState<Proposition[]>([])

  useEffect(() => {
    const fetchPropositions = async () => {
      try {
        const token = localStorage.getItem("accessToken")?.replace(/"/g, "")
        const res = await http.get("/propositions/", {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined
        })
        setPropositions(res.data)
      } catch (error) {
        console.error("Erreur lors de la récupération des propositions :", error)
      }
    }

    fetchPropositions()
  }, [])

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Propositions des utilisateurs</h2>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Mot lié</th>
            <th className="border p-2">Texte proposé</th>
            <th className="border p-2">Définition proposée</th>
            <th className="border p-2">Proposé par</th>
            <th className="border p-2">Validé</th>
          </tr>
        </thead>
        <tbody>
          {propositions.map((p) => (
            <tr key={p.id}>
              <td className="border p-2">{p.mot.texte}</td>
              <td className="border p-2">{p.texte_propose}</td>
              <td className="border p-2">{p.definition_propose}</td>
              <td className="border p-2">{p.proposeur.username}</td>
              <td className="border p-2">{p.valide ? "✅" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Propositions
