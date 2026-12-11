import type {
	CreatePharmacieRequest,
	PharmacieResponse,
	UpdatePharmacieRequest,
} from 'dr-house-shared/application/dto/pharmacie-dto.js';
import type {
	PaginatedResult,
	PaginationParams,
} from 'dr-house-shared/domaine/repositories/types.js';
import type { PharmacieService } from '#lib/domaine/service/pharmacie.service.ts';
import type { Fetch } from '#lib/utils/fetch.ts';

type PharmacieUseCaseContract = Pick<
	PharmacieService,
	'getPharmacie' | 'getPharmacies' | 'getPharmaciesDeGarde' | 'creer' | 'modifier' | 'supprimer'
>;

export class PharmacieUseCase implements PharmacieUseCaseContract {
	constructor(private readonly fetch: Fetch) {}

	async getPharmacie(id: string): Promise<PharmacieResponse | string> {
		// TODO: GET /pharmacie/:id
		throw new Error('Non implémenté');
	}

	async getPharmacies(
		params?: PaginationParams,
	): Promise<PaginatedResult<PharmacieResponse> | string> {
		// TODO: GET /pharmacie
		throw new Error('Non implémenté');
	}

	async getPharmaciesDeGarde(): Promise<PharmacieResponse[] | string> {
		// TODO: GET /pharmacie/garde
		throw new Error('Non implémenté');
	}

	async creer(data: CreatePharmacieRequest): Promise<PharmacieResponse | string> {
		// TODO: POST /pharmacie
		throw new Error('Non implémenté');
	}

	async modifier(id: string, data: UpdatePharmacieRequest): Promise<PharmacieResponse | string> {
		// TODO: PUT /pharmacie/:id
		throw new Error('Non implémenté');
	}

	async supprimer(id: string): Promise<void | string> {
		// TODO: DELETE /pharmacie/:id
		throw new Error('Non implémenté');
	}
}
