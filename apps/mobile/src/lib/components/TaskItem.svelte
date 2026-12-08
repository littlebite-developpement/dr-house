<script lang="ts">
	import Circle from 'lucide-svelte/icons/circle';
	import type { Task } from '$lib/utils/tasks';
	import Row from '$lib/components/Row.svelte'
	import { cn } from '$lib/utils/cn';

	let {
		task,
		onclick
	}:{
		task: Task;
		onclick?: () => void;
	} = $props();

	const Icon = $derived(task.Icon ?? Circle);
</script>

<Row
    chevron={false}
	className="flex items-center gap-2 justify-start p-1 rounded-2xl"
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
</Row>
