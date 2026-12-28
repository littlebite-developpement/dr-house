<script lang="ts">
	import Circle from 'lucide-svelte/icons/circle';
	import { Delete } from 'lucide-svelte/icons/delete';
	import type { Task } from '#lib/utils/tasks.ts';
	import Row from '#lib/components/Row.svelte'
	import { cn } from '#lib/utils/cn.ts';

	let {
		task,
		onclick,
		onDelete
	}:{
		task: Task;
		onclick?: () => void;
		onDelete?: (taskId: string) => void;
	} = $props();

	const Icon = $derived(task.Icon ?? Circle);
</script>

<Row
    chevron={false}
    className="flex items-center gap-2 justify-start p-1.5"
    onclick={() => onclick?.()}>
	<span
		class="h-full aspect-square flex items-center justify-center shrink-0 place-items-center rounded-2xl bg-base-content/15 text-base-content/70"
	>
		<Icon class={cn(``)} />
	</span>

	<div class="">
		<p
			class="truncate text-sm font-medium {task.done
				? 'text-base-content/40 line-through'
				: ''}"
		>
			{task.title}
		</p>
		{#if task.subtitle}
			<p class="truncate text-xs text-base-content/55">{task.subtitle}</p>
		{/if}
	</div>
	<div class="flex gap-2">
		<button
			onclick={(e) => { e.stopPropagation(); if(confirm('Supprimer cette tâche ?')) onDelete?.(task.id); }}
			class="p-1 roundedbg-primary/10 hover:bg-primary/20 text-xs font-medium text-primary transition"
			aria-label="Supprimer la tâche"
		>
			<Delete size={12} />
		</button>
	</div>
</Row>
