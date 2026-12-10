import { eq, count } from 'drizzle-orm';
import { db } from '../database/index.js';
import { taches } from '../database/schema/index.js';
import type { Tache, RecurrenceTache } from 'dr-house-shared/domaine/entites/tache.js';
import {
  FrequenceTache,
  UniteIntervalle,
} from 'dr-house-shared/domaine/entites/enums.js';
import type { CategorieTache, ImportanceTache, JourSemaine } from 'dr-house-shared/domaine/entites/enums.js';
import type { ITacheRepository } from 'dr-house-shared/domaine/repositories/tache-repository.js';
import type { PaginationParams, PaginatedResult } from 'dr-house-shared/domaine/repositories/types.js';

type TacheRow = typeof taches.$inferSelect;

function toDateString(date: Date | null | undefined): string | null {
  if (!date) {
    return null;
  }
  return date.toISOString().slice(0, 10);
}

function toRecurrence(row: TacheRow): RecurrenceTache {
  switch (row.frequence) {
    case FrequenceTache.HEBDOMADAIRE:
      return {
        frequence: FrequenceTache.HEBDOMADAIRE,
        jours: (row.joursSemaine ?? []) as JourSemaine[],
      };
    case FrequenceTache.INTERVALLE:
      return {
        frequence: FrequenceTache.INTERVALLE,
        toutes: row.intervalleToutes ?? 1,
        unite: (row.intervalleUnite ?? UniteIntervalle.JOUR) as UniteIntervalle,
      };
    case FrequenceTache.QUOTIDIEN:
      return { frequence: FrequenceTache.QUOTIDIEN };
    case FrequenceTache.UNIQUE:
    default:
      return { frequence: FrequenceTache.UNIQUE };
  }
}

function toDomain(row: TacheRow): Tache {
  return {
    id: row.id,
    patientId: row.patientId,
    sourceId: row.sourceId,
    titre: row.titre,
    sousTitre: row.sousTitre,
    categorie: row.categorie as CategorieTache,
    importance: row.importance as ImportanceTache,
    fait: row.fait,
    faitLe: row.faitLe ? new Date(row.faitLe) : null,
    dateDebut: new Date(row.dateDebut),
    echeance: row.echeance ? new Date(row.echeance) : null,
    heureCible: row.heureCible ? row.heureCible.slice(0, 5) : null,
    repetition: toRecurrence(row),
    icone: row.icone,
  };
}

function recurrenceColumns(repetition: RecurrenceTache): Record<string, unknown> {
  const columns: Record<string, unknown> = {
    frequence: repetition.frequence,
    joursSemaine: null,
    intervalleToutes: null,
    intervalleUnite: null,
  };

  if (repetition.frequence === FrequenceTache.HEBDOMADAIRE) {
    columns.joursSemaine = repetition.jours;
  }
  if (repetition.frequence === FrequenceTache.INTERVALLE) {
    columns.intervalleToutes = repetition.toutes;
    columns.intervalleUnite = repetition.unite;
  }

  return columns;
}

export class TacheRepository implements ITacheRepository {
  async findById(id: string): Promise<Tache | string> {
    try {
      const result = await db
        .select()
        .from(taches)
        .where(eq(taches.id, id))
        .limit(1);
      return result[0] ? toDomain(result[0]) : 'Tâche non trouvée';
    } catch {
      return 'Erreur lors de la récupération de la tâche';
    }
  }

  async findByPatient(
    patientId: string,
    params?: PaginationParams,
  ): Promise<PaginatedResult<Tache> | string> {
    try {
      const page = params?.page ?? 1;
      const limit = params?.limit ?? 10;
      const offset = (page - 1) * limit;

      const [data, countResult] = await Promise.all([
        db
          .select()
          .from(taches)
          .where(eq(taches.patientId, patientId))
          .orderBy(taches.dateDebut)
          .limit(limit)
          .offset(offset),
        db
          .select({ count: count() })
          .from(taches)
          .where(eq(taches.patientId, patientId)),
      ]);

      const total = countResult[0]?.count ?? 0;

      return {
        data: data.map(toDomain),
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    } catch {
      return 'Erreur lors de la récupération des tâches du patient';
    }
  }

  async create(tache: Omit<Tache, 'id'>): Promise<Tache | string> {
    try {
      const result = await db
        .insert(taches)
        .values({
          patientId: tache.patientId,
          sourceId: tache.sourceId,
          titre: tache.titre,
          sousTitre: tache.sousTitre,
          categorie: tache.categorie,
          importance: tache.importance,
          fait: tache.fait,
          faitLe: toDateString(tache.faitLe),
          dateDebut: toDateString(tache.dateDebut)!,
          echeance: toDateString(tache.echeance),
          heureCible: tache.heureCible,
          icone: tache.icone,
          ...recurrenceColumns(tache.repetition),
        })
        .returning();
      return toDomain(result[0]);
    } catch {
      return 'Erreur lors de la création de la tâche';
    }
  }

  async update(
    id: string,
    data: Partial<Omit<Tache, 'id'>>,
  ): Promise<Tache | string> {
    try {
      const updateData: Record<string, unknown> = { majLe: new Date() };

      if (data.patientId !== undefined) updateData.patientId = data.patientId;
      if (data.sourceId !== undefined) updateData.sourceId = data.sourceId;
      if (data.titre !== undefined) updateData.titre = data.titre;
      if (data.sousTitre !== undefined) updateData.sousTitre = data.sousTitre;
      if (data.categorie !== undefined) updateData.categorie = data.categorie;
      if (data.importance !== undefined) updateData.importance = data.importance;
      if (data.fait !== undefined) updateData.fait = data.fait;
      if (data.faitLe !== undefined) updateData.faitLe = toDateString(data.faitLe);
      if (data.dateDebut !== undefined) updateData.dateDebut = toDateString(data.dateDebut);
      if (data.echeance !== undefined) updateData.echeance = toDateString(data.echeance);
      if (data.heureCible !== undefined) updateData.heureCible = data.heureCible;
      if (data.icone !== undefined) updateData.icone = data.icone;
      if (data.repetition !== undefined) {
        Object.assign(updateData, recurrenceColumns(data.repetition));
      }

      const result = await db
        .update(taches)
        .set(updateData)
        .where(eq(taches.id, id))
        .returning();
      if (!result[0]) {
        return 'Tâche non trouvée';
      }
      return toDomain(result[0]);
    } catch {
      return 'Erreur lors de la modification de la tâche';
    }
  }

  async setFait(
    id: string,
    fait: boolean,
    faitLe: Date | null,
  ): Promise<Tache | string> {
    try {
      const result = await db
        .update(taches)
        .set({ fait, faitLe: toDateString(faitLe), majLe: new Date() })
        .where(eq(taches.id, id))
        .returning();
      if (!result[0]) {
        return 'Tâche non trouvée';
      }
      return toDomain(result[0]);
    } catch {
      return 'Erreur lors du marquage de la tâche';
    }
  }

  async delete(id: string): Promise<void | string> {
    try {
      await db.delete(taches).where(eq(taches.id, id));
    } catch {
      return 'Erreur lors de la suppression de la tâche';
    }
  }
}
