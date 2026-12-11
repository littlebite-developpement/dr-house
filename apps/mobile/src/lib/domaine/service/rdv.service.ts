import type {
  CreateRendezVousRequest,
  RendezVousResponse,
  UpdateRendezVousRequest,
} from "dr-house-shared/application/dto/rendez-vous-dto.js";
import type {
  PaginatedResult,
  PaginationParams,
} from "dr-house-shared/domaine/repositories/types.js";

export interface RendezVousService {
  getRendezVous(id: string): Promise<RendezVousResponse | string>;
  getByPatient(patientId: string, params?: PaginationParams): Promise<PaginatedResult<RendezVousResponse> | string>;
  getByMedecin(medecinId: string, params?: PaginationParams): Promise<PaginatedResult<RendezVousResponse> | string>;
  getByDate(date: Date, params?: PaginationParams): Promise<PaginatedResult<RendezVousResponse> | string>;
  getProchains(patientId: string): Promise<RendezVousResponse[] | string>;
  creer(data: CreateRendezVousRequest): Promise<RendezVousResponse | string>;
  modifier(id: string, data: UpdateRendezVousRequest): Promise<RendezVousResponse | string>;
  supprimer(id: string): Promise<void | string>;
}
