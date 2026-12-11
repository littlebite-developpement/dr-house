import type {
  CreateMedicamentRequest,
  MedicamentResponse,
  UpdateMedicamentRequest,
} from "dr-house-shared/application/dto/medicament-dto.js";
import type {
  PaginatedResult,
  PaginationParams,
} from "dr-house-shared/domaine/repositories/types.js";

export interface MedicamentService {
  getMedicament(id: string): Promise<MedicamentResponse | string>;
  getByNom(nom: string): Promise<MedicamentResponse | string>;
  getMedicaments(params?: PaginationParams): Promise<PaginatedResult<MedicamentResponse> | string>;
}
