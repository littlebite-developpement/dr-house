import type { HopitalResponse } from 'dr-house-shared/application/dto/hopital-dto.js';

export class HopitalStore {
	private _hopitaux = $state<HopitalResponse[]>([]);

	get hopitaux(): HopitalResponse[] {
		return this._hopitaux;
	}

	set hopitaux(hopitaux: HopitalResponse[]) {
		this._hopitaux = hopitaux;
	}
}
