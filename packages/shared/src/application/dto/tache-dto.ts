import type {
  CategorieTache,
  ImportanceTache,
} from '../../domaine/entites/enums.js';
import type { RecurrenceTache, Tache } from '../../domaine/entites/tache.js';

export interface CreateTacheRequest {
  patientId: string;
  sourceId?: string | null;
  titre: string;
  sousTitre?: string | null;
  categorie?: CategorieTache;
  importance?: ImportanceTache;
  dateDebut: Date | string;
  echeance?: Date | string | null;
  heureCible?: string | null;
  repetition?: RecurrenceTache;
  icone?: string | null;
}

export interface UpdateTacheRequest {
  sourceId?: string | null;
  titre?: string;
  sousTitre?: string | null;
  categorie?: CategorieTache;
  importance?: ImportanceTache;
  dateDebut?: Date | string;
  echeance?: Date | string | null;
  heureCible?: string | null;
  repetition?: RecurrenceTache;
  icone?: string | null;
}

export interface SetTacheFaitRequest {
  fait: boolean;
}

export type TacheResponse = Tache;
