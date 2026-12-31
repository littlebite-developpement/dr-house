import type { RappelResponse } from 'dr-house-shared/application/dto/rappel-dto.js';
import type {
	PaginatedResult,
	PaginationParams,
} from 'dr-house-shared/domaine/repositories/types.js';
import type { RappelPriseService } from '#lib/domaine/service/rappel.service.ts';
import type { Fetch } from '#lib/utils/fetch.ts';

type RappelUseCaseContract = Pick<
	RappelPriseService,
	'getRappel' | 'getByPatient' | 'getByDate' | 'getEnAttente' | 'marquerCommePris'
>;

export class RappelUseCase implements RappelUseCaseContract {
	constructor(private readonly fetch: Fetch) {}

	async getRappel(id: string): Promise<RappelResponse | string> {
		// TODO: GET /rappel/:id
		throw new Error('Non implémenté');
	}

	async getByPatient(
		patientId: string,
		params?: PaginationParams,
	): Promise<PaginatedResult<RappelResponse> | string> {
		// TODO: GET /rappel/patient/:patientId
		throw new Error('Non implémenté');
	}

	async getByDate(date: Date, patientId: string): Promise<RappelResponse[] | string> {
		// TODO: GET /rappel/patient/:patientId?date=...
		throw new Error('Non implémenté');
	}

	async getEnAttente(patientId: string): Promise<RappelResponse[] | string> {
		// TODO: GET /rappel/waitlist?patientId=...
		throw new Error('Non implémenté');
	}

	async marquerCommePris(id: string): Promise<RappelResponse | string> {
		// TODO: PATCH /rappel/:id/pris
		throw new Error('Non implémenté');
	}
}
