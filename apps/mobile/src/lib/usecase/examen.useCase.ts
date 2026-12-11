import type { ExamenResponse } from 'dr-house-shared/application/dto/examen-dto.js';
import type {
	PaginatedResult,
	PaginationParams,
} from 'dr-house-shared/domaine/repositories/types.js';
import type { ExamenService } from '#lib/domaine/service/examen.service.ts';
import type { Fetch } from '#lib/utils/fetch.ts';

type ExamenUseCaseContract = Pick<
	ExamenService,
	'getExamen' | 'getByPatient' | 'getByConsultation' | 'getByDossierMedical'
>;

export class ExamenUseCase implements ExamenUseCaseContract {
	constructor(private readonly fetch: Fetch) {}

	async getExamen(id: string): Promise<ExamenResponse | string> {
		// TODO: GET /examen/:id
		throw new Error('Non implémenté');
	}

	async getByPatient(
		patientId: string,
		params?: PaginationParams,
	): Promise<PaginatedResult<ExamenResponse> | string> {
		// TODO: GET /examen/patient/:patientId
		throw new Error('Non implémenté');
	}

	async getByConsultation(
		consultationId: string,
		params?: PaginationParams,
	): Promise<PaginatedResult<ExamenResponse> | string> {
		// TODO: GET /examen/consultation/:consultationId
		throw new Error('Non implémenté');
	}

	async getByDossierMedical(
		dossierMedicalId: string,
		params?: PaginationParams,
	): Promise<PaginatedResult<ExamenResponse> | string> {
		// TODO: GET /examen/dossier/:dossierMedicalId
		throw new Error('Non implémenté');
	}
}
