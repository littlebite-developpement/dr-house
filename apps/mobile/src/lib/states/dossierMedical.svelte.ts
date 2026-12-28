import type { DossierMedicalResponse } from 'dr-house-shared/application/dto/dossier-medical-dto.js';

export class DossierMedicalStore {
  private _dossier = $state<DossierMedicalResponse | null>(null);

  get dossier(): DossierMedicalResponse | null {
    return this._dossier;
  }

  set dossier(dossier: DossierMedicalResponse | null) {
    this._dossier = dossier;
  }
}
