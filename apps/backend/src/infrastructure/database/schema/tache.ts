import {
  pgTable,
  uuid,
  text,
  boolean,
  date,
  time,
  integer,
  timestamp,
  index,
} from 'drizzle-orm/pg-core';
import { patients } from './patient.js';
import {
  categorieTacheEnum,
  frequenceTacheEnum,
  importanceTacheEnum,
  jourSemaineEnum,
  uniteIntervalleEnum,
} from './enums.js';

export const taches = pgTable('taches', {
  id: uuid('id').primaryKey().defaultRandom(),
  patientId: uuid('patient_id').notNull().references(() => patients.id, { onDelete: 'cascade' }),
  sourceId: text('source_id'),
  titre: text('titre').notNull(),
  sousTitre: text('sous_titre'),
  categorie: categorieTacheEnum('categorie').notNull().default('autre'),
  importance: importanceTacheEnum('importance').notNull().default('recommande'),
  fait: boolean('fait').notNull().default(false),
  faitLe: date('fait_le'),
  dateDebut: date('date_debut').notNull(),
  echeance: date('echeance'),
  heureCible: time('heure_cible'),
  frequence: frequenceTacheEnum('frequence').notNull().default('unique'),
  joursSemaine: jourSemaineEnum('jours_semaine').array(),
  intervalleToutes: integer('intervalle_toutes'),
  intervalleUnite: uniteIntervalleEnum('intervalle_unite'),
  icone: text('icone'),
  creeLe: timestamp('cree_le', { withTimezone: true }).notNull().defaultNow(),
  majLe: timestamp('maj_le', { withTimezone: true }).notNull().defaultNow(),
}, (table) => ({
  idxTachePatient: index('idx_tache_patient').on(table.patientId),
  idxTachePatientFait: index('idx_tache_patient_fait').on(table.patientId, table.fait),
}));
