import React, { useEffect, useState } from "react";
import { http } from "../api/http";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../components/ui/sheet";

interface Mot {
  id: number;
  texte: string;
  langue: { id: number; nom: string };
  definition: string;
  auteur: { id: number; nom: string; prenom: string };
  valide: boolean;
}

const Dictionnaire: React.FC = () => {
  const [mots, setMots] = useState<Mot[]>([]);
  const [langues, setLangues] = useState<{ id: number; nom: string }[]>([]);
  const [newMot, setNewMot] = useState("");
  const [definition, setDefinition] = useState("");
  const [langueId, setLangueId] = useState<number | null>(null);

  useEffect(() => {
    fetchMots();
    fetchLangues();
  }, []);

  const fetchMots = async () => {
    const res = await http.get("/mots/");
    setMots(res.data);
  };

  const fetchLangues = async () => {
    const res = await http.get("/langues/");
    setLangues(res.data);
  };

  const addMot = async () => {
    if (!newMot || !definition || !langueId) return;
    const res = await http.post("/mots/", {
      texte: newMot,
      definition,
      langue: langueId,
      valide: true,
    });
    setMots([...mots, res.data]);
    setNewMot("");
    setDefinition("");
    setLangueId(null);
  };

  const deleteMot = async (id: number) => {
    await http.delete(`/mots/${id}/`);
    setMots(mots.filter((m) => m.id !== id));
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Gestion du dictionnaire</h2>

      {/* Bouton pour ouvrir le Sheet */}
      <Sheet>
        <SheetTrigger asChild>
          <Button className="mb-4">Ajouter un mot</Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-[400px]">
          <SheetHeader>
            <SheetTitle>Ajouter un mot au dictionnaire</SheetTitle>
          </SheetHeader>

          <div className="flex flex-col gap-2 mt-4">
            <Input
              placeholder="Texte du mot"
              value={newMot}
              onChange={(e) => setNewMot(e.target.value)}
            />
            <Input
              placeholder="Définition"
              value={definition}
              onChange={(e) => setDefinition(e.target.value)}
            />
            <Input
              placeholder="Langue (ID)"
              value={langueId ?? ""}
              onChange={(e) => setLangueId(Number(e.target.value))}
            />
            <Button onClick={addMot}>Ajouter</Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Liste des mots */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Mot</th>
            <th className="border p-2">Définition</th>
            <th className="border p-2">Langue</th>
            <th className="border p-2">Auteur</th>
            <th className="border p-2">Validé</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {mots.map((mot) => (
            <tr key={mot.id}>
              <td className="border p-2">{mot.texte}</td>
              <td className="border p-2">{mot.definition}</td>
              <td className="border p-2">{mot.langue.nom}</td>
              <td className="border p-2">{mot.auteur.nom} {mot.auteur.prenom}</td>
              <td className="border p-2">{mot.valide ? "✅" : "❌"}</td>
              <td className="border p-2 flex gap-2">
                <Button size="sm" onClick={() => deleteMot(mot.id)}>Supprimer</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dictionnaire;
