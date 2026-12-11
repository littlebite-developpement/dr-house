import type { PatientResponse, UpdatePatientRequest } from 'dr-house-shared/application/dto/patient-dto.js';
import type { PatientService } from '#lib/domaine/service/patient.service.ts';
import type { Fetch } from '#lib/utils/fetch.ts';

type PatientUseCaseContract = Pick<PatientService, 'getPatient' | 'modifier'>;

export class PatientUseCase implements PatientUseCaseContract {
	constructor(private readonly fetch: Fetch) {}

	async getPatient(id: string): Promise<PatientResponse | string> {
		// TODO: GET /patient/:id
		throw new Error('Non implémenté');
	}

	async modifier(id: string, data: UpdatePatientRequest): Promise<PatientResponse | string> {
		// TODO: PUT /patient/:id
		throw new Error('Non implémenté');
	}
}
