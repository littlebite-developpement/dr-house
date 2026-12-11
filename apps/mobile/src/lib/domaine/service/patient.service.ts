import type {
  CreatePatientRequest,
  PatientResponse,
  UpdatePatientRequest,
} from "dr-house-shared/application/dto/patient-dto.js";
import type {
  PaginatedResult,
  PaginationParams,
} from "dr-house-shared/domaine/repositories/types.js";

export interface PatientService {
  getPatient(id: string): Promise<PatientResponse | string>;
  getPatients(params?: PaginationParams): Promise<PaginatedResult<PatientResponse> | string>;
  creer(data: CreatePatientRequest): Promise<PatientResponse | string>;
  modifier(id: string, data: UpdatePatientRequest): Promise<PatientResponse | string>;
  supprimer(id: string): Promise<void | string>;
}
