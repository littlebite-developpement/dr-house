import type {
  CreatePharmacieRequest,
  PharmacieResponse,
  UpdatePharmacieRequest,
} from "dr-house-shared/application/dto/pharmacie-dto.js";
import type {
  PaginatedResult,
  PaginationParams,
} from "dr-house-shared/domaine/repositories/types.js";

export interface PharmacieService {
  getPharmacie(id: string): Promise<PharmacieResponse | string>;
  getPharmacies(params?: PaginationParams): Promise<PaginatedResult<PharmacieResponse> | string>;
  getPharmaciesDeGarde(): Promise<PharmacieResponse[] | string>;
  creer(data: CreatePharmacieRequest): Promise<PharmacieResponse | string>;
  modifier(id: string, data: UpdatePharmacieRequest): Promise<PharmacieResponse | string>;
  supprimer(id: string): Promise<void | string>;
}
