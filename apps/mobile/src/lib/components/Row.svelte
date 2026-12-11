<script lang="ts">
    import { ChevronRight } from "lucide-svelte";
    import type { Snippet } from "svelte";
    import { cn } from "#lib/utils/cn.ts";

    let { children, onclick, className, chevron = true, ...props } : { children: Snippet, onclick: () => void, className?: string, chevron?: boolean } = $props();
</script>

<button
	type="button"
	class={cn(`flex h-16 w-full items-center justify-between bg-base-200 border border-base-300 rounded-3xl px-6 text-left text-lg transition active:scale-[0.98] cursor-pointer ${className}`)}
	onclick={() => onclick()}>
	{@render children()}
	{#if chevron}
		<ChevronRight class="size-5 opacity-80" />
	{/if}
</button>
