import type { PaiementResponse } from 'dr-house-shared/application/dto/paiement-dto.js';

export class PaiementStore {
  private _paiements = $state<PaiementResponse[]>([]);

  get paiements(): PaiementResponse[] {
    return this._paiements;
  }

  set paiements(paiements: PaiementResponse[]) {
    this._paiements = paiements;
  }
}
