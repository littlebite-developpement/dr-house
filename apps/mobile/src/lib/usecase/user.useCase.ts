import type { LoginRequest, LoginResponse, RegisterRequest } from "dr-house-shared/application/dto/auth-dto.js";
import type { UserService } from "#lib/domaine/service/user.service.ts";
import type { Fetch } from "#lib/utils/fetch.ts";

export class UserUseCase implements UserService {
  constructor(private readonly fetch: Fetch) {}

  async login(data: LoginRequest): Promise<LoginResponse | string> {
    // TODO: POST /user/login
    throw new Error('Non implémenté');
  }

  async register(data: RegisterRequest): Promise<LoginResponse | string> {
    // TODO: POST /user/subscribe
    throw new Error('Non implémenté');
  }

  async refreshToken(): Promise<LoginResponse | string> {
    // TODO: POST /user/refresh
    throw new Error('Non implémenté');
  }

  async logout(): Promise<void> {
    // TODO: POST /user/logout
    throw new Error('Non implémenté');
  }
}
