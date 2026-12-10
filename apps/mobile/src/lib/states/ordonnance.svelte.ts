import type { OrdonnanceResponse } from 'dr-house-shared/application/dto/ordonnance-dto.js';

export class OrdonnanceStore {
  private _ordonnances = $state<OrdonnanceResponse[]>([]);

  get ordonnances(): OrdonnanceResponse[] {
    return this._ordonnances;
  }

  set ordonnances(ordonnances: OrdonnanceResponse[]) {
    this._ordonnances = ordonnances;
  }
}
