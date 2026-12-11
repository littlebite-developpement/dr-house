import type {
	CreateTacheRequest,
	TacheResponse,
	UpdateTacheRequest,
} from 'dr-house-shared/application/dto/tache-dto.js';
import type {
	PaginatedResult,
	PaginationParams,
} from 'dr-house-shared/domaine/repositories/types.js';
import type { Fetch } from '#lib/utils/fetch.ts';

export interface TacheService {
	getTache(id: string): Promise<TacheResponse | string>;
	getByPatient(
		patientId: string,
		params?: PaginationParams,
	): Promise<PaginatedResult<TacheResponse> | string>;
	creer(data: CreateTacheRequest): Promise<TacheResponse | string>;
	modifier(id: string, data: UpdateTacheRequest): Promise<TacheResponse | string>;
	marquerFait(id: string, fait: boolean): Promise<TacheResponse | string>;
	supprimer(id: string): Promise<void | string>;
}

export class TacheUseCase implements TacheService {
	constructor(private readonly fetch: Fetch) {}

	async getTache(id: string): Promise<TacheResponse | string> {
		// TODO: GET /tache/:id
		throw new Error('Non implémenté');
	}

	async getByPatient(
		patientId: string,
		params?: PaginationParams,
	): Promise<PaginatedResult<TacheResponse> | string> {
		// TODO: GET /tache/patient/:patientId
		throw new Error('Non implémenté');
	}

	async creer(data: CreateTacheRequest): Promise<TacheResponse | string> {
		// TODO: POST /tache
		throw new Error('Non implémenté');
	}

	async modifier(id: string, data: UpdateTacheRequest): Promise<TacheResponse | string> {
		// TODO: PUT /tache/:id
		throw new Error('Non implémenté');
	}

	async marquerFait(id: string, fait: boolean): Promise<TacheResponse | string> {
		// TODO: PATCH /tache/:id/fait
		throw new Error('Non implémenté');
	}

	async supprimer(id: string): Promise<void | string> {
		// TODO: DELETE /tache/:id
		throw new Error('Non implémenté');
	}
}
