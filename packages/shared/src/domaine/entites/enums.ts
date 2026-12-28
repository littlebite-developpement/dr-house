export enum Sexe {
  MASCULIN = 'M',
  FEMININ = 'F',
}

export enum GroupeSanguin {
  A_POSITIF = 'A+',
  A_NEGATIF = 'A-',
  B_POSITIF = 'B+',
  B_NEGATIF = 'B-',
  AB_POSITIF = 'AB+',
  AB_NEGATIF = 'AB-',
  O_POSITIF = 'O+',
  O_NEGATIF = 'O-',
}

export enum Role {
  PATIENT = 'PATIENT',
  MEDECIN = 'MEDECIN',
  ADMIN = 'ADMIN',
}

export enum StatutRendezVous {
  PLANIFIE = 'PLANIFIE',
  CONFIRME = 'CONFIRME',
  ANNULE = 'ANNULE',
  TERMINE = 'TERMINE',
}

export enum ModePaiement {
  WAVE = 'WAVE',
  ORANGE_MONEY = 'ORANGE_MONEY',
  CARTE_BANCAIRE = 'CARTE_BANCAIRE',
  ESPECES = 'ESPECES',
}

export enum StatutPaiement {
  EN_ATTENTE = 'EN_ATTENTE',
  PAYE = 'PAYE',
  ECHOUE = 'ECHOUE',
  REMBOURSE = 'REMBOURSE',
}

export enum CategorieTache {
  SPORT = 'sport',
  NUTRITION = 'nutrition',
  TRAITEMENT = 'traitement',
  SOINS = 'soins',
  AUTRE = 'autre',
}

export enum ImportanceTache {
  OBLIGATOIRE = 'obligatoire',
  RECOMMANDE = 'recommande',
  OPTIONNEL = 'optionnel',
}

export enum FrequenceTache {
  UNIQUE = 'unique',
  QUOTIDIEN = 'quotidien',
  HEBDOMADAIRE = 'hebdomadaire',
  INTERVALLE = 'intervalle',
}

export enum UniteIntervalle {
  JOUR = 'jour',
  SEMAINE = 'semaine',
  MOIS = 'mois',
}

export enum JourSemaine {
  LUNDI = 'lundi',
  MARDI = 'mardi',
  MERCREDI = 'mercredi',
  JEUDI = 'jeudi',
  VENDREDI = 'vendredi',
  SAMEDI = 'samedi',
  DIMANCHE = 'dimanche',
}
