import type {
	CreateRendezVousRequest,
	RendezVousResponse,
	UpdateRendezVousRequest,
} from 'dr-house-shared/application/dto/rendez-vous-dto.js';
import type {
	PaginatedResult,
	PaginationParams,
} from 'dr-house-shared/domaine/repositories/types.js';
import type { RendezVousService } from '#lib/domaine/service/rdv.service.ts';
import type { Fetch } from '#lib/utils/fetch.ts';

type RendezVousUseCaseContract = Pick<
	RendezVousService,
	'getRendezVous' | 'getByPatient' | 'getProchains' | 'creer' | 'modifier' | 'supprimer'
>;

export class RendezVousUseCase implements RendezVousUseCaseContract {
	constructor(private readonly fetch: Fetch) {}

	async getRendezVous(id: string): Promise<RendezVousResponse | string> {
		// TODO: GET /rdv/:id
		throw new Error('Non implémenté');
	}

	async getByPatient(
		patientId: string,
		params?: PaginationParams,
	): Promise<PaginatedResult<RendezVousResponse> | string> {
		// TODO: GET /rdv/patient/:patientId
		throw new Error('Non implémenté');
	}

	async getProchains(patientId: string): Promise<RendezVousResponse[] | string> {
		// TODO: GET /rdv/prochains?patientId=...
		throw new Error('Non implémenté');
	}

	async creer(data: CreateRendezVousRequest): Promise<RendezVousResponse | string> {
		// TODO: POST /rdv
		throw new Error('Non implémenté');
	}

	async modifier(id: string, data: UpdateRendezVousRequest): Promise<RendezVousResponse | string> {
		// TODO: PUT /rdv/:id
		throw new Error('Non implémenté');
	}

	async supprimer(id: string): Promise<void | string> {
		// TODO: DELETE /rdv/:id
		throw new Error('Non implémenté');
	}
}
