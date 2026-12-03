<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { Snippet } from 'svelte';
	import { blur, fly } from 'svelte/transition';
	import { cubicInOut, cubicOut } from 'svelte/easing';

	let {
		open = false,
		children,
		onClose,
		class: className = '',
		closeOnBackdrop = true,
		closeOnEscape = true,
		zIndex = 50,
		showDragHandle = true
	}: {
		open: boolean;
		children: Snippet;
		onClose?: () => void;
		class?: string;
		closeOnBackdrop?: boolean;
		closeOnEscape?: boolean;
		zIndex?: number;
		showDragHandle?: boolean;
	} = $props();

	let dragOffset = $state(0);
	let isDragging = $state(false);
	let startX = 0;
	let pageWidth = $state(0);

	const currentWidth = $derived(pageWidth + dragOffset);
	const pageTransition = $derived(
		isDragging || pageWidth === 0
			? 'none'
			: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
	);

	function handleBackdropClick() {
		if (closeOnBackdrop) {
			onClose?.();
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!open) return;
		if (closeOnEscape && event.key === 'Escape') {
			onClose?.();
		}
	}

	function handleDragStart(event: PointerEvent) {
		isDragging = true;
		startX = event.clientX;
		window.addEventListener('pointermove', handleDragMove);
		window.addEventListener('pointerup', handleDragEnd);
		window.addEventListener('pointercancel', handleDragEnd);
	}

	function handleDragMove(event: PointerEvent) {
		if (!isDragging) return;
		event.preventDefault();

		const delta = event.clientX - startX;
		// Drag right (positive) to close, max at pageWidth
		dragOffset = Math.max(0, Math.min(pageWidth, delta));
	}

	function handleDragEnd() {
		if (!isDragging) return;
		isDragging = false;
		window.removeEventListener('pointermove', handleDragMove);
		window.removeEventListener('pointerup', handleDragEnd);
		window.removeEventListener('pointercancel', handleDragEnd);

		// Dragged past midpoint (50%) → close
		if (dragOffset > pageWidth / 2) {
			onClose?.();
			dragOffset = 0;
			return;
		}

		dragOffset = 0;
	}

	onDestroy(() => {
		window.removeEventListener('pointermove', handleDragMove);
		window.removeEventListener('pointerup', handleDragEnd);
		window.removeEventListener('pointercancel', handleDragEnd);
	});
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<div
		class="fixed inset-0 z-50 overflow-hidden"
		style:z-index={zIndex}
		role="dialog"
		aria-modal="true"
		tabindex="-1"
	>
		<button
			type="button"
			tabindex="-1"
			in:blur={{ duration: 100, opacity: 0.5 }}
			out:blur={{ duration: 200, opacity: 0.5, delay: 50 }}
			class="absolute inset-0 h-full w-full cursor-default  transition-opacity duration-200"
			aria-label="Fermer la page"
			onclick={handleBackdropClick}
		></button>

		<!-- Reference layer for width measurement (no transition) -->
		<div class="pointer-events-none absolute inset-0" bind:clientWidth={pageWidth}>
			<!-- Content layer with fly transition -->
			<div
				class="pointer-events-auto absolute bg-black/25 backdrop-blur-sm inset-0 flex flex-col"
				style="transform: translateX({dragOffset}px); transition: {pageTransition}"
				in:fly={{ x: pageWidth || -300, duration: 320, easing: cubicOut }}
				out:fly={{ x: pageWidth || -300, duration: 220, easing: cubicInOut }}
			>
				{#if showDragHandle}
					<div
						class="absolute inset-y-0 left-0 w-8 cursor-grab flex items-center justify-center touch-none active:cursor-grabbing z-10"
						onpointerdown={handleDragStart}
						role="presentation"
						aria-label="Glisser pour fermer"
					>
						<div class="h-10 w-1 rounded-full bg-base-content/20"></div>
					</div>
				{/if}

				<div class="relative flex-1 overflow-auto {className}">
					{@render children()}
				</div>
			</div>
		</div>
	</div>
{/if}
