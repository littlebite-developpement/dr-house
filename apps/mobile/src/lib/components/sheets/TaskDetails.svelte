<script lang="ts">
	import Circle from 'lucide-svelte/icons/circle';
	import type { Task } from '#lib/utils/tasks.ts';

	let {
		task,
		onToggleDone
	}: {
		task: Task;
		onToggleDone?: (task: Task) => void;
	} = $props();

	const Icon = $derived(task.Icon ?? Circle);
	const done = $derived(task.done ?? false);
</script>

<div class="flex flex-col gap-6">
	<!-- résumé : icône, titre, contexte -->
	<div class="flex flex-col items-center gap-4 py-4 text-center">
		<span class="grid size-16 place-items-center rounded-2xl bg-base-content/15 text-base-content/70">
			<Icon size={30} strokeWidth={1.75} />
		</span>
		<div>
			<h2 class="text-xl font-semibold text-base-content">{task.title}</h2>
			{#if task.subtitle}
				<p class="text-sm text-base-content/60">{task.subtitle}</p>
			{/if}
		</div>
		<span class="badge {done ? 'badge-success' : 'badge-ghost'} text-sm text-base-content/70">
			{done ? 'Terminée' : 'En cours'}
		</span>
	</div>

	<div class="pt-4 border-t border-base-200">
		<button type="button" class="btn btn-primary w-full" onclick={() => onToggleDone?.(task)}>
			{done ? 'Rouvrir la tâche' : 'Marquer la tâche comme faite'}
		</button>
	</div>
</div>
