import React, { useEffect, useState } from "react"
import { http } from "../api/http"
import { Input } from "../components/ui/input"
import { Button } from "../components/ui/button"
import toast from "react-hot-toast"

interface Langue {
  id: number
  nom: string
}

const Langues: React.FC = () => {
  const [langues, setLangues] = useState<Langue[]>([])
  const [newLangue, setNewLangue] = useState("")
  const [editLangueId, setEditLangueId] = useState<number | null>(null)
  const [editLangueName, setEditLangueName] = useState("")

  const token = localStorage.getItem("accessToken")?.replace(/"/g, "")
  const authHeader = { Authorization: `Bearer ${token}` }

  useEffect(() => {
    fetchLangues()
  }, [])

  const fetchLangues = async () => {
    try {
      const res = await http.get("/langues/", { headers: authHeader })
      setLangues(res.data)
    } catch (err) {
      console.error(err)
      toast.error("Impossible de charger les langues")
    }
  }

  const addLangue = async () => {
    if (!newLangue) return toast.error("Veuillez saisir un nom de langue")
    try {
      const res = await http.post(
        "/langues/",
        { nom: newLangue },
        { headers: authHeader }
      )
      setLangues([...langues, res.data])
      setNewLangue("")
      toast.success("Langue ajoutée !")
    } catch (err) {
      console.error(err)
      toast.error("Impossible d'ajouter la langue")
    }
  }

  const deleteLangue = async (id: number) => {
    if (!confirm("Voulez-vous vraiment supprimer cette langue ?")) return
    try {
      await http.delete(`/langues/${id}/`, { headers: authHeader })
      setLangues(langues.filter((l) => l.id !== id))
      toast.success("Langue supprimée !")
    } catch (err) {
      console.error(err)
      toast.error("Impossible de supprimer la langue")
    }
  }

  const startEdit = (id: number, nom: string) => {
    setEditLangueId(id)
    setEditLangueName(nom)
  }

  const cancelEdit = () => {
    setEditLangueId(null)
    setEditLangueName("")
  }

  const saveEdit = async (id: number) => {
    if (!editLangueName) return toast.error("Le nom ne peut pas être vide")
    try {
      const res = await http.put(
        `/langues/${id}/`,
        { nom: editLangueName },
        { headers: authHeader }
      )
      setLangues(
        langues.map((l) => (l.id === id ? { ...l, nom: res.data.nom } : l))
      )
      cancelEdit()
      toast.success("Langue modifiée !")
    } catch (err) {
      console.error(err)
      toast.error("Impossible de modifier la langue")
    }
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Langues</h2>

      {/* Formulaire ajout */}
      <div className="flex gap-2 mb-4">
        <Input
          value={newLangue}
          onChange={(e) => setNewLangue(e.target.value)}
          placeholder="Nouvelle langue"
        />
        <Button onClick={addLangue}>Ajouter</Button>
      </div>

      {/* Liste des langues */}
      <ul className="space-y-2">
        {langues.map((l) => (
          <li
            key={l.id}
            className="flex justify-between items-center p-2 border rounded"
          >
            {editLangueId === l.id ? (
              <>
                <Input
                  value={editLangueName}
                  onChange={(e) => setEditLangueName(e.target.value)}
                  className="mr-2"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => saveEdit(l.id)}>
                    Enregistrer
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={cancelEdit}
                  >
                    Annuler
                  </Button>
                </div>
              </>
            ) : (
              <>
                <span>{l.nom}</span>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => startEdit(l.id, l.nom)}>
                    Modifier
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteLangue(l.id)}
                  >
                    Supprimer
                  </Button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Langues
