import { type Utilisateur } from "$lib/domaine";

export class UserState {
  private _user = $state<Utilisateur | null>(null);

  get user(): Utilisateur | null {
    return this._user;
  }

  set user(user: Utilisateur | null) {
    this._user = user;
  }
}
