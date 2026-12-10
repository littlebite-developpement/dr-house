import type { Tache } from '../entites/tache.js';
import type { PaginationParams, PaginatedResult } from './types.js';

export interface ITacheRepository {
  findById(id: string): Promise<Tache | string>;
  findByPatient(
    patientId: string,
    params?: PaginationParams,
  ): Promise<PaginatedResult<Tache> | string>;
  create(tache: Omit<Tache, 'id'>): Promise<Tache | string>;
  update(id: string, data: Partial<Omit<Tache, 'id'>>): Promise<Tache | string>;
  setFait(id: string, fait: boolean, faitLe: Date | null): Promise<Tache | string>;
  delete(id: string): Promise<void | string>;
}
