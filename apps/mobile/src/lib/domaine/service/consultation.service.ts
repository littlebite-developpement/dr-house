import type {
  ConsultationResponse,
  CreateConsultationRequest,
  UpdateConsultationRequest,
} from "dr-house-shared/application/dto/consultation-dto.js";
import type {
  PaginatedResult,
  PaginationParams,
} from "dr-house-shared/domaine/repositories/types.js";

export interface ConsultationService {
  getConsultation(id: string): Promise<ConsultationResponse | string>;
  getByPatient(patientId: string, params?: PaginationParams): Promise<PaginatedResult<ConsultationResponse> | string>;
  getByMedecin(medecinId: string, params?: PaginationParams): Promise<PaginatedResult<ConsultationResponse> | string>;
  getByRdv(rdvId: string): Promise<ConsultationResponse | string>;
  creer(data: CreateConsultationRequest): Promise<ConsultationResponse | string>;
  modifier(id: string, data: UpdateConsultationRequest): Promise<ConsultationResponse | string>;
  supprimer(id: string): Promise<void | string>;
}
