import type { DossierMedicalResponse } from 'dr-house-shared/application/dto/dossier-medical-dto.js';
import type { DossierMedicalService } from '#lib/domaine/service/dm.service.ts';
import type { Fetch } from '#lib/utils/fetch.ts';

type DossierMedicalUseCaseContract = Pick<DossierMedicalService, 'getDossier' | 'getByPatient'>;

export class DossierMedicalUseCase implements DossierMedicalUseCaseContract {
	constructor(private readonly fetch: Fetch) {}

	async getDossier(id: string): Promise<DossierMedicalResponse | string> {
		// TODO: GET /medical/:id
		throw new Error('Non implémenté');
	}

	async getByPatient(patientId: string): Promise<DossierMedicalResponse | string> {
		// TODO: GET /medical/:patientId
		throw new Error('Non implémenté');
	}
}
