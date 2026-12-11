import type {
	CreateHopitalRequest,
	HopitalResponse,
	UpdateHopitalRequest,
} from 'dr-house-shared/application/dto/hopital-dto.js';
import type {
	PaginatedResult,
	PaginationParams,
} from 'dr-house-shared/domaine/repositories/types.js';
import type { HopitalService } from '#lib/domaine/service/hopital.service.ts';
import type { Fetch } from '#lib/utils/fetch.ts';

type HopitalUseCaseContract = Pick<
	HopitalService,
	'getHopital' | 'getHospitaux'
>;

export class HopitalUseCase implements HopitalUseCaseContract {
	constructor(private readonly fetch: Fetch) {}

	async getHopital(id: string): Promise<HopitalResponse | string> {
		// TODO: GET /hopital/:id
		throw new Error('Non implémenté');
	}

	async getHospitaux(
		params?: PaginationParams,
	): Promise<PaginatedResult<HopitalResponse> | string> {
		// TODO: GET /hopital
		throw new Error('Non implémenté');
	}
}
