import type { RendezVousResponse } from 'dr-house-shared/application/dto/rendez-vous-dto.js';

export class RendezVousStore {
  private _rdvs = $state<RendezVousResponse[]>([]);

  get rdvs(): RendezVousResponse[] {
    return this._rdvs;
  }

  set rdvs(rdvs: RendezVousResponse[]) {
    this._rdvs = rdvs;
  }
}
