import {Langue } from "./langue";
import { User } from "./user";

export interface Mot {
  id: number;
  texte: string;
  definition: string;
  langue: Langue;
  auteur: User;
  valide: boolean;
  date_creation: string;
}
