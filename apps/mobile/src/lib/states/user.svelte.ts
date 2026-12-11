import type { PatientResponse } from "dr-house-shared/application/dto/patient-dto.js";

export class User {
  private _user = $state<PatientResponse | null>(null);

  get user(): PatientResponse | null {
    return this._user;
  }

  set user(user: PatientResponse | null) {
    this._user = user;
  }
}
