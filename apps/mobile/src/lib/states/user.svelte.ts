import { type Utilisateur } from "#lib/domaine";
import type { PatientResponse } from "dr-house-shared/application/dto/patient-dto.js";

export class UserStore {
  private _user = $state<Utilisateur | null>(null);

  get user(): Utilisateur | null {
    return this._user;
  }

  set user(user: Utilisateur | null) {
    this._user = user;
  }
}

class Patient {
  private _patient = $state<PatientResponse | null>(null);

  get patient(): PatientResponse | null {
    return this._patient;
  }

  set patient(patient: PatientResponse | null) {
    this._patient = patient;
  }
}
