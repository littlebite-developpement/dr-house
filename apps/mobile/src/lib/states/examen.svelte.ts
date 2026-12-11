import type { ExamenResponse } from 'dr-house-shared/application/dto/examen-dto.js';

export class ExamenStore {
  private _examens = $state<ExamenResponse[]>([]);

  get examens(): ExamenResponse[] {
    return this._examens;
  }

  set examens(examens: ExamenResponse[]) {
    this._examens = examens;
  }
}
