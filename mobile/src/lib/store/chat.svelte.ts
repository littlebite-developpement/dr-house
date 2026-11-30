export type Message = {
	id: string;
	roomId: string;
	userId: string;
	message: string;
	createdAt: Date;
};

export type Discussion = {
	id: string;
	sender: string;
	avatar: string | null;
	messages: Message[];
	unreadCount: number;
};

/** Identifiant de l'utilisateur courant (à remplacer par la vraie session). */
const MOI = '1';

const ilYa = (minutes: number) => new Date(Date.now() - minutes * 60_000);

class ChatStore {
	moiId = MOI;

	// Données d'exemple pour le design : à remplacer par le chargement depuis l'API.
	discussions = $state<Discussion[]>([
		{
			id: '1',
			sender: 'Dr Sira Dieng',
			avatar: null,
			unreadCount: 2,
			messages: [
				{
					id: 'm1',
					roomId: '1',
					userId: MOI,
					message: 'Bonjour docteur, ma glycémie était à 1,4 g/L ce matin.',
					createdAt: ilYa(95)
				},
				{
					id: 'm2',
					roomId: '1',
					userId: '2',
					message: 'Bonjour. Merci de l’avoir notée, continuez à la mesurer chaque matin.',
					createdAt: ilYa(40)
				},
				{
					id: 'm3',
					roomId: '1',
					userId: '2',
					message: 'Nous en reparlerons lors de votre prochain rendez-vous.',
					createdAt: ilYa(38)
				}
			]
		},
		{
			id: '2',
			sender: 'Assistant Dr House',
			avatar: null,
			unreadCount: 0,
			messages: [
				{
					id: 'm4',
					roomId: '2',
					userId: MOI,
					message: 'Quels aliments dois-je éviter ?',
					createdAt: ilYa(300)
				},
				{
					id: 'm5',
					roomId: '2',
					userId: '2',
					message: 'Limitez les boissons sucrées et privilégiez les légumes et les fibres.',
					createdAt: ilYa(299)
				}
			]
		},
		{
			id: '3',
			sender: 'Pharmacie Centrale',
			avatar: null,
			unreadCount: 0,
			messages: [
				{
					id: 'm6',
					roomId: '3',
					userId: '2',
					message: 'Votre ordonnance est prête, vous pouvez passer la récupérer.',
					createdAt: ilYa(1500)
				}
			]
		},
        {
			id: '4',
			sender: 'Dr Racine Diop',
			avatar: null,
			unreadCount: 1,
			messages: [
				{
					id: 'm7',
					roomId: '4',
					userId: '2',
					message: 'Bonjour, j ai des questions sur mon traitement.',
					createdAt: ilYa(10)
				}
			]
		},
        {
            id: '5',
            sender: 'Dr Ebeidy Fall',
            avatar: null,
            unreadCount: 0,
            messages: [
                {
                    id: 'm8',
                    roomId: '5',
                    userId: '2',
                    message: 'Bonjour, j ai des questions sur mon traitement.',
                    createdAt: ilYa(10)
                }
            ]
        },
        {
            id: '6',
            sender: 'Dr Woury Diallo',
            avatar: null,
            unreadCount: 0,
            messages: [
                {
                    id: 'm9',
                    roomId: '6',
                    userId: '2',
                    message: 'Bonjour, j ai des questions sur mon traitement.',
                    createdAt: ilYa(10)
                }
            ]
        }
	]);

	/** Discussions triées par date du dernier message (la plus récente en premier). */
	get triees(): Discussion[] {
		const date = (d: Discussion) => {
			const dernier = d.messages.at(-1);
			return dernier ? dernier.createdAt.getTime() : 0;
		};
		return [...this.discussions].sort((a, b) => date(b) - date(a));
	}

	get nonLusTotal(): number {
		return this.discussions.reduce((total, d) => total + d.unreadCount, 0);
	}

	trouver(id: string) {
		return this.discussions.find((d) => d.id === id);
	}

	receiveMessage(discussionId: string, text: string) {
		const d = this.trouver(discussionId);
		if (!d) return;

		d.messages.push({
			id: crypto.randomUUID(),
			roomId: discussionId,
			userId: '2',
			message: text,
			createdAt: new Date()
		});
		d.unreadCount++;
	}

	sendMessage(discussionId: string, text: string) {
		const d = this.trouver(discussionId);
		const contenu = text.trim();
		if (!d || !contenu) return;

		d.messages.push({
			id: crypto.randomUUID(),
			roomId: discussionId,
			userId: this.moiId,
			message: contenu,
			createdAt: new Date()
		});
	}

	markAsRead(discussionId: string) {
		const d = this.trouver(discussionId);
		if (d) d.unreadCount = 0;
	}
}

export const chatStore = new ChatStore();