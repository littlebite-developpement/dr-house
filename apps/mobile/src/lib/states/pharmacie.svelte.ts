import type { PharmacieResponse } from 'dr-house-shared/application/dto/pharmacie-dto.js';

export class PharmacieStore {
	private _pharmacies = $state<PharmacieResponse[]>([]);

	get pharmacies(): PharmacieResponse[] {
		return this._pharmacies;
	}

	set pharmacies(pharmacies: PharmacieResponse[]) {
		this._pharmacies = pharmacies;
	}
}
