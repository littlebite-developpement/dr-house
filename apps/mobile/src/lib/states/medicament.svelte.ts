import type { MedicamentResponse } from 'dr-house-shared/application/dto/medicament-dto.js';

export class MedicamentStore {
	private _medicaments = $state<MedicamentResponse[]>([]);

	get medicaments(): MedicamentResponse[] {
		return this._medicaments;
	}

	set medicaments(medicaments: MedicamentResponse[]) {
		this._medicaments = medicaments;
	}
}
