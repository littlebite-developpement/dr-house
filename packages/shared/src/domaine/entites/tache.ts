import type {
  CategorieTache,
  FrequenceTache,
  ImportanceTache,
  JourSemaine,
  UniteIntervalle,
} from './enums.js';

export type RecurrenceTache =
  | { frequence: FrequenceTache.UNIQUE }
  | { frequence: FrequenceTache.QUOTIDIEN }
  | { frequence: FrequenceTache.HEBDOMADAIRE; jours: JourSemaine[] }
  | { frequence: FrequenceTache.INTERVALLE; toutes: number; unite: UniteIntervalle };

export interface Tache {
  id: string;
  patientId: string;
  sourceId: string | null;
  titre: string;
  sousTitre: string | null;
  categorie: CategorieTache;
  importance: ImportanceTache;
  fait: boolean;
  faitLe: Date | null;
  dateDebut: Date;
  echeance: Date | null;
  heureCible: string | null;
  repetition: RecurrenceTache;
  icone: string | null;
}
