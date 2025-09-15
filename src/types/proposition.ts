import { Mot } from "./mot";
import { User } from "./user";

export interface Proposition {
  id: number;
  mot: Mot;
  texte_propose: string;
  definition_propose: string;
  proposeur: User;
  valide: boolean;
  date_proposition: string;
}
