export type Role = "user" | "manager" | "admin";

export interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  sexe: string;
  profil: Role;
}
