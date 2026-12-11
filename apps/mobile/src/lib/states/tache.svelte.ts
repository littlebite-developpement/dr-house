import type { TacheResponse } from 'dr-house-shared/application/dto/tache-dto.js';

export class TacheStore {
  private _tasks = $state<TacheResponse[]>([]);

  get tasks(): TacheResponse[] {
    return this._tasks;
  }

  set tasks(tasks: TacheResponse[]) {
    this._tasks = tasks;
  }
}
