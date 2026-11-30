<script lang="ts">
	import { onMount } from 'svelte';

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
	class="mx-auto w-full {maxWidthClasses[maxWidth]} {paddingClasses[padding]} {heightClass} {bottomPaddingClass} {className}"
>
	{#if title}
		<header class="sr-only">
			<h1>{title}</h1>
		</header>
	{/if}
	{@render children()}
</div>