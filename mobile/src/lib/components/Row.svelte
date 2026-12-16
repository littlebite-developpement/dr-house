<script lang="ts">
    import { ChevronRight } from "@lucide/svelte";
    import type { Snippet } from "svelte";

    let { children, onclick: onClick } : { children: Snippet, onclick: () => void } = $props();
</script>

<button
	type="button"
	class="flex h-16 w-full items-center justify-between rounded-3xl bg-base-content/30 px-6 text-left text-lg text-base-100 transition active:scale-[0.98] cursor-pointer"
	onclick={onClick}>
	<span>{@render children()}</span>
	<ChevronRight class="size-5 opacity-80" />
</button>
