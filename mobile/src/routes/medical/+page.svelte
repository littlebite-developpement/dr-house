<script lang="ts">
	import RoutineBanner from '$lib/components/RoutineBanner.svelte';
	import Page from '$lib/components/Page.svelte';
	import SheetY from '$lib/components/SheetY.svelte';

	const raccourcis = [
		{
			label: 'Hôpital',
			bg: '/ads/pub-routine.svg',
			description: 'Trouvez les hôpital et services de soins près de chez vous.',
			actions: ['Urgences', 'Gardiennage', 'Laboratoires', 'Imagerie']
		},
		{
			label: 'Pharmacie',
			bg: '/ads/pub-glycemie.svg',
			description: 'Localisez une pharmacie et vérifiez vos ordonnances.',
			actions: ['De garde', 'Ordonnances', 'Génériques', 'Substituts']
		},
		{
			label: 'Ordonnance',
			bg: '/ads/pub-nutrition.svg',
			description: 'Consultez et renouvelez vos ordonnances en ligne.',
			actions: ['Nouvelle', 'Renouvellement', 'Historique', 'Documents']
		},
		{
			label: 'Médecin',
			bg: '/ads/pub-teleconsultation.svg',
			description: 'Prenez rendez-vous ou démarrez une téléconsultation.',
			actions: ['Rendez-vous', 'Téléconsultation', 'Praticiens', 'Comptes rendus']
		}
	];

	const rubriques = [
		{ label: 'Rappel et consultation', href: '#' },
		{ label: 'Rendez-vous', href: '#' },
		{ label: 'Dossier médical', href: '#' }
	];

	let showHospita = $state(false);
	let showPharmacie = $state(false);
	let showOrdonnance = $state(false);
	let showMedecin = $state(false);

	function openSheet(index: number) {
		if (index === 0) showHospita = true;
		else if (index === 1) showPharmacie = true;
		else if (index === 2) showOrdonnance = true;
		else if (index === 3) showMedecin = true;
	}
</script>

<Page title="Médical" maxWidth="md" padding="md" bottomNav={true} fullHeight={true} class="pt-3">
	<RoutineBanner />

	<div class="my-4 h-px w-full bg-base-content/10"></div>

	<section class="flex flex-col gap-5">
		<div>
			<h2 class="mb-2 text-xs font-semibold uppercase tracking-wide text-base-content/50">
				Accès rapide
			</h2>

			<div class="grid grid-cols-2 gap-3">
				{#each raccourcis as item, index (item.label)}
					<button
						type="button"
						class="flex h-20 items-center justify-center rounded-2xl overflow-hidden text-base font-medium text-base-content border border-base-content/10 transition active:scale-[0.97]"
						style="background-image: url('{item.bg}'); background-size: cover; background-position: center;"
						onclick={() => openSheet(index)}
					>
						<span class="px-3 py-1 rounded-lg bg-base-100/80 backdrop-blur-sm text-center">
							{item.label}
						</span>
					</button>
				{/each}
			</div>
		</div>

		<div>
			<h2 class="mb-2 text-xs font-semibold uppercase tracking-wide text-base-content/50">
				Mon suivi
			</h2>

			<nav class="flex flex-col gap-3" aria-label="Rubriques médicales">
				{#each rubriques as item (item.label)}
					<a
						href={item.href}
						class="flex h-16 items-center rounded-2xl bg-base-content/30 px-5 text-base text-base-100 transition active:scale-[0.98]"
					>
						{item.label}
					</a>
				{/each}
			</nav>
		</div>
	</section>

	<!-- Sheet Hôpital -->
	<SheetY
		open={showHospita}
		title={raccourcis[0].label}
		onClose={() => (showHospita = false)}
	>
		<div class="space-y-4">
			<p class="text-base-content/80">{raccourcis[0].description}</p>
			<div class="grid grid-cols-2 gap-3">
				{#each raccourcis[0].actions as action}
					<button class="btn btn-outline btn-sm">{action}</button>
				{/each}
			</div>
			<div class="pt-4 border-t border-base-200">
				<button class="btn btn-primary w-full" onclick={() => (showHospita = false)}>Fermer</button>
			</div>
		</div>
	</SheetY>

	<!-- Sheet Pharmacie -->
	<SheetY
		open={showPharmacie}
		title={raccourcis[1].label}
		onClose={() => (showPharmacie = false)}
	>
		<div class="space-y-4">
			<p class="text-base-content/80">{raccourcis[1].description}</p>
			<div class="grid grid-cols-2 gap-3">
				{#each raccourcis[1].actions as action}
					<button class="btn btn-outline btn-sm">{action}</button>
				{/each}
			</div>
			<div class="pt-4 border-t border-base-200">
				<button class="btn btn-primary w-full" onclick={() => (showPharmacie = false)}>Fermer</button>
			</div>
		</div>
	</SheetY>

	<!-- Sheet Ordonnance -->
	<SheetY
		open={showOrdonnance}
		title={raccourcis[2].label}
		onClose={() => (showOrdonnance = false)}
	>
		<div class="space-y-4">
			<p class="text-base-content/80">{raccourcis[2].description}</p>
			<div class="grid grid-cols-2 gap-3">
				{#each raccourcis[2].actions as action}
					<button class="btn btn-outline btn-sm">{action}</button>
				{/each}
			</div>
			<div class="pt-4 border-t border-base-200">
				<button class="btn btn-primary w-full" onclick={() => (showOrdonnance = false)}>Fermer</button>
			</div>
		</div>
	</SheetY>

	<!-- Sheet Médecin -->
	<SheetY
		open={showMedecin}
		title={raccourcis[3].label}
		onClose={() => (showMedecin = false)}
	>
		<div class="space-y-4">
			<p class="text-base-content/80">{raccourcis[3].description}</p>
			<div class="grid grid-cols-2 gap-3">
				{#each raccourcis[3].actions as action}
					<button class="btn btn-outline btn-sm">{action}</button>
				{/each}
			</div>
			<div class="pt-4 border-t border-base-200">
				<button class="btn btn-primary w-full" onclick={() => (showMedecin = false)}>Fermer</button>
			</div>
		</div>
	</SheetY>

</Page>
