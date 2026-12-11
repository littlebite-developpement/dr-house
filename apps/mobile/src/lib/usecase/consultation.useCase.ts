import type { ConsultationResponse } from 'dr-house-shared/application/dto/consultation-dto.js';
import type {
	PaginatedResult,
	PaginationParams,
} from 'dr-house-shared/domaine/repositories/types.js';
import type { ConsultationService } from '#lib/domaine/service/consultation.service.ts';
import type { Fetch } from '#lib/utils/fetch.ts';

type ConsultationUseCaseContract = Pick<
	ConsultationService,
	'getConsultation' | 'getByPatient' | 'getByRdv'
>;

export class ConsultationUseCase implements ConsultationUseCaseContract {
	constructor(private readonly fetch: Fetch) {}

	async getConsultation(id: string): Promise<ConsultationResponse | string> {
		// TODO: GET /consult/:id
		throw new Error('Non implémenté');
	}

	async getByPatient(
		patientId: string,
		params?: PaginationParams,
	): Promise<PaginatedResult<ConsultationResponse> | string> {
		// TODO: GET /consult/patient/:patientId
		throw new Error('Non implémenté');
	}

	async getByRdv(rdvId: string): Promise<ConsultationResponse | string> {
		// TODO: GET /consult/rdv/:rdvId
		throw new Error('Non implémenté');
	}
}
