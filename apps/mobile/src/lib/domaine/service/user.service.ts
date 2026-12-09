import type { LoginRequest, LoginResponse, RegisterRequest } from "dr-house-shared/application/dto/auth-dto.js";

export interface UserService {
  register(data: RegisterRequest): Promise<LoginResponse | string>;
  login(data: LoginRequest): Promise<LoginResponse | string>;
  logout(): void;
}
