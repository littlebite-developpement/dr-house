import type {
  CreateRappelRequest,
  RappelResponse,
} from "dr-house-shared/application/dto/rappel-dto.js";
import type {
  PaginatedResult,
  PaginationParams,
} from "dr-house-shared/domaine/repositories/types.js";

export interface RappelPriseService {
  getRappel(id: string): Promise<RappelResponse | string>;
  getByPatient(patientId: string, params?: PaginationParams): Promise<PaginatedResult<RappelResponse> | string>;
  getByDate(date: Date, patientId: string): Promise<RappelResponse[] | string>;
  getEnAttente(patientId: string): Promise<RappelResponse[] | string>;
  creer(data: CreateRappelRequest): Promise<RappelResponse | string>;
  marquerCommePris(id: string): Promise<RappelResponse | string>;
  supprimer(id: string): Promise<void | string>;
}
