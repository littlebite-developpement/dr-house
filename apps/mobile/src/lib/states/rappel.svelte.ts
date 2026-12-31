import type { RappelResponse } from 'dr-house-shared/application/dto/rappel-dto.js';

export class RappelStore {
  private _rappels = $state<RappelResponse[]>([]);

  get rappels(): RappelResponse[] {
    return this._rappels;
  }

  set rappels(rappels: RappelResponse[]) {
    this._rappels = rappels;
  }
}
