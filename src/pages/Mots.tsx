import React, { useEffect, useState } from "react"
import { http } from "../api/http"

interface Mot {
  id: number
  texte: string
  definition: string
  langue: { id: number; nom: string }
  valide: boolean
}

const Mots: React.FC = () => {
  const [mots, setMots] = useState<Mot[]>([])

  useEffect(() => {
    http.get("/mots/").then(res => setMots(res.data))
  }, [])

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Mots proposés</h2>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Texte</th>
            <th className="border p-2">Définition</th>
            <th className="border p-2">Langue</th>
            <th className="border p-2">Validé</th>
          </tr>
        </thead>
        <tbody>
          {mots.map(m => (
            <tr key={m.id}>
              <td className="border p-2">{m.texte}</td>
              <td className="border p-2">{m.definition}</td>
              <td className="border p-2">{m.langue.nom}</td>
              <td className="border p-2">{m.valide ? "✅" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Mots
