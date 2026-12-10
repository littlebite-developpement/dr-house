import type { LoginRequest, LoginResponse, RegisterRequest } from "dr-house-shared/application/dto/auth-dto.js";
import type { UserService } from "$lib/domaine/service/user.service";
import type { Fetch } from "$lib/utils/fetch";

class UserUseCase implements UserService {
  constructor(private readonly fetch: Fetch) {}

  async login(data: LoginRequest): Promise<LoginResponse | string> {
    //todo
  }

  async register(data: RegisterRequest): Promise<LoginResponse | string> {
    // todo
  }

  async logout(): Promise<void> {
    // todo
  }
}
