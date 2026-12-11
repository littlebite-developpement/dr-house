import type {
	CreateMedicamentRequest,
	MedicamentResponse,
	UpdateMedicamentRequest,
} from 'dr-house-shared/application/dto/medicament-dto.js';
import type {
	PaginatedResult,
	PaginationParams,
} from 'dr-house-shared/domaine/repositories/types.js';
import type { MedicamentService } from '#lib/domaine/service/medicament.service.ts';
import type { Fetch } from '#lib/utils/fetch.ts';

type MedicamentUseCaseContract = Pick<
	MedicamentService,
	'getMedicament' | 'getByNom' | 'getMedicaments'
>;

export class MedicamentUseCase implements MedicamentUseCaseContract {
	constructor(private readonly fetch: Fetch) {}

	async getMedicament(id: string): Promise<MedicamentResponse | string> {
		// TODO: GET /medicament/:id
		throw new Error('Non implémenté');
	}

	async getByNom(nom: string): Promise<MedicamentResponse | string> {
		// TODO: GET /medicament/nom/:nom
		throw new Error('Non implémenté');
	}

	async getMedicaments(
		params?: PaginationParams,
	): Promise<PaginatedResult<MedicamentResponse> | string> {
		// TODO: GET /medicament
		throw new Error('Non implémenté');
	}
}
