import Apple from 'lucide-svelte/icons/apple';
import Dumbbell from 'lucide-svelte/icons/dumbbell';

/** One entry of the "Tâches" list on the patient/routine screen. */
export enum TaskCategory {
		Sport = 'sport',
		Nutrition = 'nutrition',
		Traitement = 'traitement',
		Soins = 'soins',
		Autre = 'autre'
}

export enum TaskImportance {
		Obligatoire = 'obligatoire',
		Recommande = 'recommande',
		Optionnel = 'optionnel'
}

export enum JourSemaine {
		Lundi = 'lundi',
		Mardi = 'mardi',
		Mercredi = 'mercredi',
		Jeudi = 'jeudi',
		Vendredi = 'vendredi',
		Samedi = 'samedi',
		Dimanche = 'dimanche'
}

export type Recurrence =
		| { frequence: 'unique' }
		| { frequence: 'quotidien' }
		| { frequence: 'hebdomadaire'; jours: JourSemaine[] }
		| { frequence: 'intervalle'; toutes: number; unite: 'jour' | 'semaine' | 'mois' };

export type Task = {
	id: string;
	sourceId: string;
	title: string;
	subtitle?: string;
	categories: TaskCategory;
	importance: TaskImportance;
	done: boolean;
	dateDebut: Date;        // commencement
	echeance?: Date;        // dernier jour pour le faire
	heureCible?: string;    // ex '08:00'
	repetition: Recurrence;
	/** Glyph shown in the square thumbnail. */
	Icon?: typeof Dumbbell;
};

export const routineTasks: Task[] = [];
