import type { Utilisateur } from "dr-house-shared/domaine/entites/utilisateur.js";

export interface LoginRequest {
  email: string;
  motDePasse: string;
}

export interface LoginResponse {
  token: string;
  utilisateur: Utilisateur;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  telephone: string;
  image?: string;
  rememberMe?: boolean;
  role: 'PATIENT' | 'MEDECIN' | 'ADMIN';
}
