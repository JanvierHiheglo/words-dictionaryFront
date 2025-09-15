export interface User {
  id: number;
  username: string;
  email: string;
  role: "user" | "validator" | "admin";
  is_validated: boolean;
}

export interface Langue {
  id: number;
  nom: string;
}

export interface Mot {
  id: number;
  texte: string;
  definition: string;
  langue: Langue;
  auteur: number;
  valide: boolean;
  date_creation: string;
}

export interface Proposition {
  id: number;
  mot: number;
  texte_propose: string;
  definition_propose: string;
  proposeur: number;
  valide: boolean;
  date_proposition: string;
}
