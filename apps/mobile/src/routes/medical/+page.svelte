<script lang="ts">
	import RoutineBanner from '#lib/components/RoutineBanner.svelte';
	import Page from '#lib/components/Page.svelte';
	import SheetY from '#lib/components/SheetY.svelte';
	import SheetX from '#lib/components/SheetX.svelte';
	import Row from '#lib/components/Row.svelte';
	import Hello from '#lib/components/sheets/Hello.svelte';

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

	let sheetxFlag = $state(false);
	let sheetxRoute = $state('');

	let sheetyFlag = $state(false);
	let sheetyRoute = $state('');

	const rubriques = [
		{ label: 'Rappel et consultation', id: 'rc', component: Hello },
		{ label: 'Rendez-vous', id: 'rv', component: Hello },
		{ label: 'Dossier médical', id: 'dm', component: Hello }
	];

	let openSheetX = (id: string) => {
	  sheetxFlag = true;
	  sheetxRoute = id;
	}

	let closeSheetX = () => {
	  sheetxFlag = false;
	  sheetxRoute = '';
	}

	let openSheetY = (label: string) => {
	  sheetyFlag = true;
	  sheetyRoute = label;
	}

	let closeSheetY = () => {
	  sheetyFlag = false;
	  sheetyRoute = '';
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
						class="flex h-20 p-0.5 items-center justify-center rounded-2xl overflow-hidden text-base font-medium text-base-content border border-base-content/10 transition active:scale-[0.97]"
						style="background-image: url('{item.bg}'); background-size: cover; background-position: center;"
						onclick={() => openSheetX(item.label)}
					>
						<span class="bg-base-100/70 rounded-xl w-full h-full flex items-center justify-center text-center">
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
					<Row
					chevron={false}
					onclick={() => openSheetY(item.id)}>
					    <h2>{item.label}</h2>
					</Row>
				{/each}
			</nav>
		</div>
	</section>

	<!-- Sheet Acces Rapide -->
	<SheetY
		open={sheetyFlag}
		onClose={() => closeSheetY()}
	>
		<Hello />
	</SheetY>

	<!-- Sheet Rubrique -->
	<SheetX open={sheetxFlag} onClose={() => closeSheetX()}>
	    {#snippet header()}
			<h1>Horizontal Sheet</h1>
		{/snippet}
		<Hello />
	</SheetX>
</Page>
