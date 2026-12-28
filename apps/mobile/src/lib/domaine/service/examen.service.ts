import type {
  CreateExamenRequest,
  ExamenResponse,
  UpdateExamenRequest,
} from "dr-house-shared/application/dto/examen-dto.js";
import type {
  PaginatedResult,
  PaginationParams,
} from "dr-house-shared/domaine/repositories/types.js";

export interface ExamenService {
  getExamen(id: string): Promise<ExamenResponse | string>;
  getByPatient(patientId: string, params?: PaginationParams): Promise<PaginatedResult<ExamenResponse> | string>;
  getByConsultation(consultationId: string, params?: PaginationParams): Promise<PaginatedResult<ExamenResponse> | string>;
  getByDossierMedical(dossierMedicalId: string, params?: PaginationParams): Promise<PaginatedResult<ExamenResponse> | string>;
  creer(data: CreateExamenRequest): Promise<ExamenResponse | string>;
  modifier(id: string, data: UpdateExamenRequest): Promise<ExamenResponse | string>;
  supprimer(id: string): Promise<void | string>;
}
