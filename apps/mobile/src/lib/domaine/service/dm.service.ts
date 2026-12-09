import type {
  CreateDossierMedicalRequest,
  DossierMedicalResponse,
  UpdateDossierMedicalRequest,
} from "dr-house-shared/application/dto/dossier-medical-dto.js";

export interface DossierMedicalService {
  getDossier(id: string): Promise<DossierMedicalResponse | string>;
  getByPatient(patientId: string): Promise<DossierMedicalResponse | string>;
  creer(data: CreateDossierMedicalRequest): Promise<DossierMedicalResponse | string>;
  modifier(id: string, data: UpdateDossierMedicalRequest): Promise<DossierMedicalResponse | string>;
  supprimer(id: string): Promise<void | string>;
}
