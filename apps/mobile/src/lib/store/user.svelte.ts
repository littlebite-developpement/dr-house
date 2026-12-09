import type { Utilisateur } from "$lib/domaine";
import type { LoginRequest, LoginResponse, RegisterRequest } from "dr-house-shared/application/dto/auth-dto.js";
import type { UserService } from "$lib/domaine/service/user.service";

class UserUseCase implements UserService {
  async login(data: LoginRequest): Promise<LoginResponse | string> {
    //todo
  }

  async register(data: RegisterRequest): Promise<LoginResponse | string> {
    // todo
  }

  logout(): void {
    // todo
  }
}
