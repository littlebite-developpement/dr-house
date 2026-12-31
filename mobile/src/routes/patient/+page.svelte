<script lang="ts">
	import ClipboardList from '@lucide/svelte/icons/clipboard-list';
	import QuickActions from '$lib/components/QuickActions.svelte';
	import RoutineBanner from '$lib/components/RoutineBanner.svelte';
	import TasksSection from '$lib/components/TasksSection.svelte';
	import Page from '$lib/components/Page.svelte';
	import SheetY from '$lib/components/SheetY.svelte';
	import { routineTasks, type Task } from '$lib/utils/tasks';

	let slide = $state(0);
	let tasks = $state<Task[]>(routineTasks.map((task) => ({ ...task })));
	let showBottomSheet = $state(false);
	let activeKey = $state<'sport' | 'nutrition' | 'routine' | null>(null);

	function openSheet(key: 'sport' | 'nutrition' | 'routine') {
		activeKey = key;
		showBottomSheet = true;
	}
	function closeSheet() {
		showBottomSheet = false;
		activeKey = null;
	}

	function addTask() {
		tasks.push({
			id: crypto.randomUUID(),
			title: 'Nouvelle tâche',
			subtitle: 'À planifier',
			Icon: ClipboardList
		});
	}
</script>

<Page title="Patient" maxWidth="md" padding="md" bottomNav={true} fullHeight={true} class="pt-3">
	<RoutineBanner bind:index={slide} />

	<QuickActions onSelect={openSheet} />

	<div class="h-px w-full bg-base-content/10"></div>

	<TasksSection {tasks} onAdd={addTask} />
</Page>

{#if activeKey}
	<SheetY
		open={showBottomSheet}
		title={activeKey === 'sport' ? 'Sport' : activeKey === 'nutrition' ? 'Nourriture' : 'Routine'}
		onClose={closeSheet}
	>
		<div class="space-y-4">
			{#if activeKey === 'sport'}
				<p class="text-base-content/80">
					Bougez chaque jour : marche, étirements, cardio. Adaptez l’intensité à votre niveau.
				</p>
				<div class="grid grid-cols-2 gap-3">
					<button class="btn btn-outline btn-sm">Marche 30 min</button>
					<button class="btn btn-outline btn-sm">Étirements</button>
					<button class="btn btn-outline btn-sm">Cardio léger</button>
					<button class="btn btn-outline btn-sm">Renforcement</button>
				</div>
			{:else if activeKey === 'nutrition'}
				<p class="text-base-content/80">
					Mangez équilibré : fibres, légumes, protéines. Limitez les sucres rapides.
				</p>
				<div class="grid grid-cols-2 gap-3">
					<button class="btn btn-outline btn-sm">Petit-déjeuner</button>
					<button class="btn btn-outline btn-sm">Déjeuner</button>
					<button class="btn btn-outline btn-sm">Dîner</button>
					<button class="btn btn-outline btn-sm">Collations</button>
				</div>
			{:else}
				<p class="text-base-content/80">
					Votre routine santé : glycémie, traitement, hydratation, suivi médical.
				</p>
				<div class="grid grid-cols-2 gap-3">
					<button class="btn btn-outline btn-sm">Glycémie</button>
					<button class="btn btn-outline btn-sm">Traitement</button>
					<button class="btn btn-outline btn-sm">Hydratation</button>
					<button class="btn btn-outline btn-sm">Rendez-vous</button>
				</div>
			{/if}
			<div class="pt-4 border-t border-base-200">
				<button class="btn btn-primary w-full" onclick={closeSheet}>Fermer</button>
			</div>
		</div>
	</SheetY>
{/if}
