import type { OrdonnanceResponse } from 'dr-house-shared/application/dto/ordonnance-dto.js';
import type {
	PaginatedResult,
	PaginationParams,
} from 'dr-house-shared/domaine/repositories/types.js';
import type { OrdonnanceService } from '#lib/domaine/service/ordonnance.service.ts';
import type { Fetch } from '#lib/utils/fetch.ts';

type OrdonnanceUseCaseContract = Pick<
	OrdonnanceService,
	'getOrdonnance' | 'getByPatient' | 'getByConsultation'
>;

export class OrdonnanceUseCase implements OrdonnanceUseCaseContract {
	constructor(private readonly fetch: Fetch) {}

	async getOrdonnance(id: string): Promise<OrdonnanceResponse | string> {
		// TODO: GET /ordonnance/:id
		throw new Error('Non implémenté');
	}

	async getByPatient(
		patientId: string,
		params?: PaginationParams,
	): Promise<PaginatedResult<OrdonnanceResponse> | string> {
		// TODO: GET /ordonnance/patient/:patientId
		throw new Error('Non implémenté');
	}

	async getByConsultation(consultationId: string): Promise<OrdonnanceResponse | string> {
		// TODO: GET /ordonnance/consultation/:consultationId
		throw new Error('Non implémenté');
	}
}
