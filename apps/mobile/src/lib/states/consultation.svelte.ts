import type { ConsultationResponse } from 'dr-house-shared/application/dto/consultation-dto.js';

export class ConsultationStore {
  private _consultations = $state<ConsultationResponse[]>([]);

  get consultations(): ConsultationResponse[] {
    return this._consultations;
  }

  set consultations(consultations: ConsultationResponse[]) {
    this._consultations = consultations;
  }
}
