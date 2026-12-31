import {
  CategorieTache,
  FrequenceTache,
  ImportanceTache,
  JourSemaine,
  UniteIntervalle,
} from '../entites/enums.js';
import type { RecurrenceTache, Tache } from '../entites/tache.js';
import type {
  CreateTacheRequest,
  UpdateTacheRequest,
} from '../../application/dto/tache-dto.js';
import type { ITacheRepository } from '../repositories/tache-repository.js';
import type { PaginationParams, PaginatedResult } from '../repositories/types.js';

const CATEGORIES = new Set<string>(Object.values(CategorieTache));
const IMPORTANCES = new Set<string>(Object.values(ImportanceTache));
const JOURS = new Set<string>(Object.values(JourSemaine));
const UNITES = new Set<string>(Object.values(UniteIntervalle));

const HEURE_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

export function parseDate(value: Date | string | null | undefined): Date | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function dateSeule(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function estHeureValide(heure: string): boolean {
  return HEURE_REGEX.test(heure);
}

function ajouterIntervalle(
  date: Date,
  toutes: number,
  unite: UniteIntervalle,
): Date {
  const resultat = new Date(date.getTime());
  switch (unite) {
    case UniteIntervalle.JOUR:
      resultat.setUTCDate(resultat.getUTCDate() + toutes);
      break;
    case UniteIntervalle.SEMAINE:
      resultat.setUTCDate(resultat.getUTCDate() + toutes * 7);
      break;
    case UniteIntervalle.MOIS:
      resultat.setUTCMonth(resultat.getUTCMonth() + toutes);
      break;
  }
  return resultat;
}

export function normaliserRecurrence(
  recurrence: RecurrenceTache | undefined,
): RecurrenceTache | string {
  if (!recurrence || typeof recurrence !== 'object') {
    return 'Récurrence invalide';
  }

  switch (recurrence.frequence) {
    case FrequenceTache.UNIQUE:
      return { frequence: FrequenceTache.UNIQUE };
    case FrequenceTache.QUOTIDIEN:
      return { frequence: FrequenceTache.QUOTIDIEN };
    case FrequenceTache.HEBDOMADAIRE: {
      const jours = Array.from(new Set<string>(recurrence.jours ?? []));
      if (jours.length === 0) {
        return 'Une tâche hebdomadaire doit avoir au moins un jour';
      }
      const jourInvalide = jours.find((jour) => !JOURS.has(jour));
      if (jourInvalide) {
        return `Jour de la semaine invalide : ${jourInvalide}`;
      }
      return {
        frequence: FrequenceTache.HEBDOMADAIRE,
        jours: jours as JourSemaine[],
      };
    }
    case FrequenceTache.INTERVALLE: {
      if (!Number.isInteger(recurrence.toutes) || recurrence.toutes < 1) {
        return "L'intervalle doit être un entier supérieur ou égal à 1";
      }
      if (!UNITES.has(recurrence.unite)) {
        return "Unité d'intervalle invalide";
      }
      return {
        frequence: FrequenceTache.INTERVALLE,
        toutes: recurrence.toutes,
        unite: recurrence.unite,
      };
    }
    default:
      return 'Fréquence de récurrence invalide';
  }
}

export function doitEtreReinitialisee(
  tache: Tache,
  aujourdHui: Date = new Date(),
): boolean {
  if (!tache.fait || !tache.faitLe) {
    return false;
  }

  const faitLe = parseDate(tache.faitLe);
  if (!faitLe) {
    return false;
  }

  switch (tache.repetition.frequence) {
    case FrequenceTache.UNIQUE:
      return false;
    case FrequenceTache.QUOTIDIEN:
    case FrequenceTache.HEBDOMADAIRE:
      return dateSeule(faitLe) < dateSeule(aujourdHui);
    case FrequenceTache.INTERVALLE: {
      const prochaine = ajouterIntervalle(
        faitLe,
        tache.repetition.toutes,
        tache.repetition.unite,
      );
      return dateSeule(prochaine) <= dateSeule(aujourdHui);
    }
    default:
      return false;
  }
}

export class TacheService {
  constructor(private readonly tacheRepository: ITacheRepository) {}

  async creerTache(request: CreateTacheRequest): Promise<Tache | string> {
    const tache = this.construireTache(request, undefined, request.patientId);
    if (typeof tache === 'string') {
      return tache;
    }
    return this.tacheRepository.create({ ...tache, fait: false, faitLe: null });
  }

  async mettreAJour(
    id: string,
    data: UpdateTacheRequest,
  ): Promise<Tache | string> {
    const existante = await this.tacheRepository.findById(id);
    if (typeof existante === 'string') {
      return existante;
    }

    const tache = this.construireTache(data, existante);
    if (typeof tache === 'string') {
      return tache;
    }
    return this.tacheRepository.update(id, tache);
  }

  async getTachesDuPatient(
    patientId: string,
    params?: PaginationParams,
  ): Promise<PaginatedResult<Tache> | string> {
    const result = await this.tacheRepository.findByPatient(patientId, params);
    if (typeof result === 'string') {
      return result;
    }

    const aReinitialiser = result.data.filter((tache) =>
      doitEtreReinitialisee(tache),
    );
    if (aReinitialiser.length === 0) {
      return result;
    }

    await Promise.all(
      aReinitialiser.map((tache) =>
        this.tacheRepository.setFait(tache.id, false, null),
      ),
    );

    const ids = new Set(aReinitialiser.map((tache) => tache.id));
    return {
      ...result,
      data: result.data.map((tache) =>
        ids.has(tache.id) ? { ...tache, fait: false, faitLe: null } : tache,
      ),
    };
  }

  async marquerFait(id: string, fait: boolean): Promise<Tache | string> {
    const existante = await this.tacheRepository.findById(id);
    if (typeof existante === 'string') {
      return existante;
    }
    return this.tacheRepository.setFait(id, fait, fait ? new Date() : null);
  }

  private construireTache(
    data: UpdateTacheRequest,
    existante?: Tache,
    patientId?: string,
  ): Omit<Tache, 'id' | 'fait' | 'faitLe'> | string {
    const patient = patientId ?? existante?.patientId;
    if (!patient) {
      return 'Le patient est obligatoire';
    }

    const titre = (data.titre ?? existante?.titre ?? '').trim();
    if (!titre) {
      return 'Le titre est obligatoire';
    }

    const categorie =
      data.categorie ?? existante?.categorie ?? CategorieTache.AUTRE;
    if (!CATEGORIES.has(categorie)) {
      return 'Catégorie de tâche invalide';
    }

    const importance =
      data.importance ?? existante?.importance ?? ImportanceTache.RECOMMANDE;
    if (!IMPORTANCES.has(importance)) {
      return "Niveau d'importance invalide";
    }

    const dateDebutSource = data.dateDebut ?? existante?.dateDebut;
    if (!dateDebutSource) {
      return 'La date de début est obligatoire';
    }
    const dateDebut = parseDate(dateDebutSource);
    if (!dateDebut) {
      return 'La date de début est invalide';
    }

    let echeance: Date | null = existante?.echeance ?? null;
    if ('echeance' in data) {
      if (data.echeance === null || data.echeance === undefined) {
        echeance = null;
      } else {
        const echeanceParsed = parseDate(data.echeance);
        if (!echeanceParsed) {
          return "L'échéance est invalide";
        }
        echeance = echeanceParsed;
      }
    }
    if (echeance && dateSeule(echeance) < dateSeule(dateDebut)) {
      return "L'échéance doit être postérieure ou égale à la date de début";
    }

    let heureCible = existante?.heureCible ?? null;
    if ('heureCible' in data) {
      if (data.heureCible === null || data.heureCible === undefined) {
        heureCible = null;
      } else {
        if (!estHeureValide(data.heureCible)) {
          return "L'heure cible doit être au format HH:mm";
        }
        heureCible = data.heureCible;
      }
    }

    const repetitionSource = data.repetition ??
      existante?.repetition ?? { frequence: FrequenceTache.UNIQUE };
    const repetition = normaliserRecurrence(repetitionSource);
    if (typeof repetition === 'string') {
      return repetition;
    }

    const sourceId = 'sourceId' in data
      ? data.sourceId ?? null
      : existante?.sourceId ?? null;
    const sousTitre = 'sousTitre' in data
      ? data.sousTitre?.trim() || null
      : existante?.sousTitre ?? null;
    const icone = 'icone' in data
      ? data.icone ?? null
      : existante?.icone ?? null;

    return {
      patientId: patient,
      sourceId,
      titre,
      sousTitre,
      categorie,
      importance,
      dateDebut,
      echeance,
      heureCible,
      repetition,
      icone,
    };
  }
}
