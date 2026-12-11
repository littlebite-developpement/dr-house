import type {
	CreatePaiementRequest,
	PaiementResponse,
} from 'dr-house-shared/application/dto/paiement-dto.js';
import type {
	PaginatedResult,
	PaginationParams,
} from 'dr-house-shared/domaine/repositories/types.js';
import type { PaiementService } from '#lib/domaine/service/paiement.service.ts';
import type { Fetch } from '#lib/utils/fetch.ts';

type PaiementUseCaseContract = Pick<
	PaiementService,
	'getPaiement' | 'getByPatient' | 'getByRdv' | 'getByConsultation' | 'creer'
>;

export class PaiementUseCase implements PaiementUseCaseContract {
	constructor(private readonly fetch: Fetch) {}

	async getPaiement(id: string): Promise<PaiementResponse | string> {
		// TODO: GET /paiement/:id
		throw new Error('Non implémenté');
	}

	async getByPatient(
		patientId: string,
		params?: PaginationParams,
	): Promise<PaginatedResult<PaiementResponse> | string> {
		// TODO: GET /paiement/patient/:patientId
		throw new Error('Non implémenté');
	}

	async getByRdv(rdvId: string): Promise<PaiementResponse | string> {
		// TODO: GET /paiement/rdv/:rdvId
		throw new Error('Non implémenté');
	}

	async getByConsultation(consultationId: string): Promise<PaiementResponse | string> {
		// TODO: GET /paiement/consultation/:consultationId
		throw new Error('Non implémenté');
	}

	async creer(data: CreatePaiementRequest): Promise<PaiementResponse | string> {
		// TODO: POST /paiement
		throw new Error('Non implémenté');
	}
}
