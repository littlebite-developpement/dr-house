import type { ITacheRepository } from 'dr-house-shared/domaine/repositories/tache-repository.js';
import type { TacheService } from 'dr-house-shared/domaine/services/tache-service.js';
import type { PaginationParams, PaginatedResult } from 'dr-house-shared/domaine/repositories/types.js';
import type {
  CreateTacheRequest,
  TacheResponse,
  UpdateTacheRequest,
} from '../dto/tache-dto.js';

export class TacheUseCases {
  constructor(
    private readonly tacheRepository: ITacheRepository,
    private readonly tacheService: TacheService,
  ) {}

  async create(request: CreateTacheRequest): Promise<TacheResponse | string> {
    const tache = await this.tacheService.creerTache(request);
    if (typeof tache === 'string') {
      return tache;
    }
    return this.toResponse(tache);
  }

  async findById(id: string): Promise<TacheResponse | string> {
    const tache = await this.tacheRepository.findById(id);
    if (typeof tache === 'string') {
      return tache;
    }
    return this.toResponse(tache);
  }

  async findByPatient(
    patientId: string,
    params?: PaginationParams,
  ): Promise<PaginatedResult<TacheResponse> | string> {
    const result = await this.tacheService.getTachesDuPatient(
      patientId,
      params,
    );
    if (typeof result === 'string') {
      return result;
    }
    return {
      ...result,
      data: result.data.map((tache) => this.toResponse(tache)),
    };
  }

  async update(
    id: string,
    data: UpdateTacheRequest,
  ): Promise<TacheResponse | string> {
    const tache = await this.tacheService.mettreAJour(id, data);
    if (typeof tache === 'string') {
      return tache;
    }
    return this.toResponse(tache);
  }

  async setFait(id: string, fait: boolean): Promise<TacheResponse | string> {
    const tache = await this.tacheService.marquerFait(id, fait);
    if (typeof tache === 'string') {
      return tache;
    }
    return this.toResponse(tache);
  }

  async delete(id: string): Promise<void | string> {
    return this.tacheRepository.delete(id);
  }

  private toResponse(tache: TacheResponse): TacheResponse {
    return {
      id: tache.id,
      patientId: tache.patientId,
      sourceId: tache.sourceId,
      titre: tache.titre,
      sousTitre: tache.sousTitre,
      categorie: tache.categorie,
      importance: tache.importance,
      fait: tache.fait,
      faitLe: tache.faitLe,
      dateDebut: tache.dateDebut,
      echeance: tache.echeance,
      heureCible: tache.heureCible,
      repetition: tache.repetition,
      icone: tache.icone,
    };
  }
}
