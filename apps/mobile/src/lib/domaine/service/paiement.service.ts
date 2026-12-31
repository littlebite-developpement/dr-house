import type {
  CreatePaiementRequest,
  PaiementResponse,
  UpdatePaiementRequest,
} from "dr-house-shared/application/dto/paiement-dto.js";
import type {
  PaginatedResult,
  PaginationParams,
} from "dr-house-shared/domaine/repositories/types.js";

export interface PaiementService {
  getPaiement(id: string): Promise<PaiementResponse | string>;
  getByTransactionRef(ref: string): Promise<PaiementResponse | string>;
  getByPatient(patientId: string, params?: PaginationParams): Promise<PaginatedResult<PaiementResponse> | string>;
  getByRdv(rdvId: string): Promise<PaiementResponse | string>;
  getByConsultation(consultationId: string): Promise<PaiementResponse | string>;
  creer(data: CreatePaiementRequest): Promise<PaiementResponse | string>;
  modifier(id: string, data: UpdatePaiementRequest): Promise<PaiementResponse | string>;
  supprimer(id: string): Promise<void | string>;
}
