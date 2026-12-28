import type {
  CreateOrdonnanceRequest,
  OrdonnanceResponse,
} from "dr-house-shared/application/dto/ordonnance-dto.js";
import type {
  PaginatedResult,
  PaginationParams,
} from "dr-house-shared/domaine/repositories/types.js";

export interface OrdonnanceService {
  getOrdonnance(id: string): Promise<OrdonnanceResponse | string>;
  getByPatient(patientId: string, params?: PaginationParams): Promise<PaginatedResult<OrdonnanceResponse> | string>;
  getByMedecin(medecinId: string, params?: PaginationParams): Promise<PaginatedResult<OrdonnanceResponse> | string>;
  getByConsultation(consultationId: string): Promise<OrdonnanceResponse | string>;
  creer(data: CreateOrdonnanceRequest): Promise<OrdonnanceResponse | string>;
  supprimer(id: string): Promise<void | string>;
}
