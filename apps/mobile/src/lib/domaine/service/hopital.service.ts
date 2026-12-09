import type {
  CreateHopitalRequest,
  HopitalResponse,
  UpdateHopitalRequest,
} from "dr-house-shared/application/dto/hopital-dto.js";
import type {
  PaginatedResult,
  PaginationParams,
} from "dr-house-shared/domaine/repositories/types.js";

export interface HopitalService {
  getHopital(id: string): Promise<HopitalResponse | string>;
  getHospitaux(params?: PaginationParams): Promise<PaginatedResult<HopitalResponse> | string>;
  creer(data: CreateHopitalRequest): Promise<HopitalResponse | string>;
  modifier(id: string, data: UpdateHopitalRequest): Promise<HopitalResponse | string>;
  supprimer(id: string): Promise<void | string>;
}
