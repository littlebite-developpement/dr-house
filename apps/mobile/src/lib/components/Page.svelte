<script lang="ts">
	import { onMount } from 'svelte';
    import { cubicIn, cubicOut } from 'svelte/easing';
    import { blur, fly, scale, slide } from 'svelte/transition';

	type Props = {
		/** Page title for accessibility */
		title?: string;
		/** Maximum content width */
		maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
		/** Padding variant */
		padding?: 'none' | 'sm' | 'md' | 'lg';
		/** Whether to add bottom padding for floating nav */
		bottomNav?: boolean;
		/** Whether content should fill available height */
		fullHeight?: boolean;
		/** Custom CSS classes */
		class?: string;
		/** Children content */
		children: import('svelte').Snippet;
	};

	let {
		title,
		maxWidth = 'md',
		padding = 'md',
		bottomNav = true,
		fullHeight = false,
		class: className = '',
		children
	}: Props = $props();

	let pageWidth = $state(0);

	// Responsive breakpoints
	const maxWidthClasses = {
		sm: 'max-w-sm',
		md: 'max-w-md',
		lg: 'max-w-lg',
		xl: 'max-w-xl',
		full: 'max-w-full'
	};

	const paddingClasses = {
		none: '',
		sm: 'px-3',
		md: 'px-4 md:px-6',
		lg: 'px-6 md:px-8'
	};

	const heightClass = $derived(fullHeight ? 'min-h-[calc(100dvh-var(--app-header,0px))]' : 'min-h-full');
	const bottomPaddingClass = $derived(bottomNav ? 'pb-28' : '');

	// Update document title if provided
	onMount(() => {
		if (title) {
			document.title = `${title} — Dr House`;
		}
	});
</script>

<div
    bind:clientWidth={pageWidth}
    in:scale={{ duration: 200, easing:cubicOut, start:0.7, delay: 50}}
    out:blur={{ duration: 150, easing:cubicIn }}
	class="mx-auto w-full touch-manipulation {maxWidthClasses[maxWidth]} {paddingClasses[padding]} {heightClass} {bottomPaddingClass} {className}"
>
	{#if title}
		<header class="sr-only">
			<h1>{title}</h1>
		</header>
	{/if}
	{@render children()}
</div>
