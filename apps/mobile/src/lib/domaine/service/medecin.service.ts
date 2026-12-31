import type {
  CreateMedecinRequest,
  MedecinResponse,
  UpdateMedecinRequest,
} from "dr-house-shared/application/dto/medecin-dto.js";
import type {
  PaginatedResult,
  PaginationParams,
} from "dr-house-shared/domaine/repositories/types.js";

export interface MedecinService {
  getMedecin(id: string): Promise<MedecinResponse | string>;
  getByNumOrdre(numOrdre: string): Promise<MedecinResponse | string>;
  getByHopital(hopitalId: string, params?: PaginationParams): Promise<PaginatedResult<MedecinResponse> | string>;
  getMedecins(params?: PaginationParams): Promise<PaginatedResult<MedecinResponse> | string>;
  creer(data: CreateMedecinRequest): Promise<MedecinResponse | string>;
  modifier(id: string, data: UpdateMedecinRequest): Promise<MedecinResponse | string>;
  supprimer(id: string): Promise<void | string>;
}
