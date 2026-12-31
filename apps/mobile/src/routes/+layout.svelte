<script lang="ts">
	import '../app.css';
<<<<<<< HEAD:apps/mobile/src/routes/+layout.svelte
	import Bell from 'lucide-svelte/icons/bell';
	import Moon from 'lucide-svelte/icons/moon';
	import Sun from 'lucide-svelte/icons/sun';
	import { LoaderCircle } from 'lucide-svelte';
	import Navbar from '#lib/components/Navbar.svelte';
	import { settingsStore } from '#lib/states/settings.svelte.ts';
=======
	import Bell from '@lucide/svelte/icons/bell';
	import Cross from '@lucide/svelte/icons/cross';
	import Moon from '@lucide/svelte/icons/moon';
	import Sun from '@lucide/svelte/icons/sun';
	import { LoaderCircle } from '@lucide/svelte';
	import Navbar from '$lib/components/Navbar.svelte';
    import { blur } from 'svelte/transition';
    import { cubicIn } from 'svelte/easing';
>>>>>>> 3b5e17d1aebd9451f81a8c7e0814b08f8c3db71b:mobile/src/routes/+layout.svelte

	let { children } = $props();

	/* real header height (safe-area included) is published as a CSS variable
	   so overlays such as Sheet can stop right below it */
	let headerHeight = $state(0);

	const dark = $derived(settingsStore.resolvedTheme === 'dark');

	$effect(() => {
		settingsStore.init();
	});

	function toggleTheme() {
		settingsStore.setTheme(dark ? 'light' : 'dark');
	}
</script>

<!-- mobile app shell: header on top, scrollable content, floating tab bar pinned to the bottom -->
<div
	class="flex h-dvh flex-col text-base-content"
	style="--app-header: {headerHeight}px"
>
	<header
		bind:clientHeight={headerHeight}
		class="navbar sticky top-0 z-20 border-b border-base-200 bg-base-100/25 px-4 backdrop-blur-xl"
		style="padding-top: calc(0.75rem + env(safe-area-inset-top, 0px))"
	>
		<div class="flex-1">
			<div class="flex aspect-square w-10 items-center gap-2">
				<img src="/favicon.png" alt="Logo" />
			</div>
		</div>

		<div class="flex-none flex items-center gap-1">
			<button class="btn btn-ghost btn-circle btn-sm relative" type="button" aria-label="Notifications">
				<Bell size={18} />
				<span class="badge badge-error badge-xs absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full p-0" aria-hidden="true"></span>
			</button>
			<button class="btn btn-ghost btn-circle btn-sm" type="button" aria-label="Toggle theme" onclick={toggleTheme}>
				{#if dark}
					<Sun size={18} />
				{:else}
					<Moon size={18} />
				{/if}
			</button>
			<button class="btn btn-ghost btn-circle btn-sm" type="button" onclick={() => window.location.reload()}>
			    <LoaderCircle size={18} />
			</button>
		</div>
	</header>

	<!-- bottom padding for the floating tab bar is handled by <Page bottomNav /> -->
	<main class="flex-1 overflow-y-auto overscroll-contain touch-pan-y">
		{@render children()}
	</main>

	<Navbar />
</div>
