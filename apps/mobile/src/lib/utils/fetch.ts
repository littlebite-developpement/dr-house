import { env } from "$env/dynamic/public";
import type { ApiResponse } from "dr-house-shared/application/dto/api-response.js";

export class Fetch {
  private url: string = env.PUBLIC_API_URL!;
  private token: string;

  constructor(token: string) {
    this.token = token;
  }

  async post<T, U>(endPoint: string, data: T) : Promise<ApiResponse<U>> {
    return await fetch(`${this.url}${endPoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.token}`,
      },
      body: JSON.stringify(data),
    }).then( async (raw) => raw.json<ApiResponse<U>>());
  }

  async get<T>(endPoint: string) : Promise<ApiResponse<T>> {
    return await fetch(`${this.url}${endPoint}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.token}`,
      },
    }).then((response) => response.json<ApiResponse<T>>());
  }

  async patch<T, U>(endPoint: string, data: T) : Promise<ApiResponse<U>> {
    return await fetch(`${this.url}${endPoint}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.token}`,
      },
      body: JSON.stringify(data),
    }).then((response) => response.json<ApiResponse<U>>());
  }

  async delete<T>(endPoint: string) {
    return await fetch(`${this.url}${endPoint}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.token}`,
      },
    }).then((response) => response.json<ApiResponse<T>>());
  }
}
