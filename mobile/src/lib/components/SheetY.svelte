<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { Snippet } from 'svelte';
	import Container from './Container.svelte';
	import { fade, fly } from 'svelte/transition';
	import { cubicInOut, cubicOut } from 'svelte/easing';

	let {
		open = false,
		title = '',
		children,
		onClose,
		class: className = '',
		closeOnBackdrop = true,
		closeOnEscape = true,
		showDragHandle = true
	}: {
		open: boolean;
		title?: string;
		children: Snippet;
		onClose?: () => void;
		class?: string;
		closeOnBackdrop?: boolean;
		closeOnEscape?: boolean;
		showDragHandle?: boolean;
	} = $props();

	/* the sheet always opens at full height; dragging only moves it
	   down, and releasing past the midpoint closes it */
	let dragOffset = $state(0);
	let isDragging = $state(false);
	let startY = 0;
	/* height of the full-screen reference layer the sheet is sized against */
	let sheetHeight = $state(0);

	const currentHeight = $derived(sheetHeight + dragOffset);
	const sheetTransition = $derived(
		isDragging || sheetHeight === 0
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
		startY = event.clientY;
		window.addEventListener('pointermove', handleDragMove);
		window.addEventListener('pointerup', handleDragEnd);
		window.addEventListener('pointercancel', handleDragEnd);
	}

	function handleDragMove(event: PointerEvent) {
		if (!isDragging) return;
		event.preventDefault();

		const delta = startY - event.clientY;
		/* the sheet starts at full height and can only be dragged down */
		dragOffset = Math.max(-sheetHeight, Math.min(0, delta));
	}

	function handleDragEnd() {
		if (!isDragging) return;
		isDragging = false;
		window.removeEventListener('pointermove', handleDragMove);
		window.removeEventListener('pointerup', handleDragEnd);
		window.removeEventListener('pointercancel', handleDragEnd);

		/* dragged past the midpoint → close, otherwise snap back to full height */
		if (currentHeight < sheetHeight / 2) {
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
	<!-- the overlay stops right below the app header, which stays visible -->
	<div
		class="fixed inset-x-0 bottom-0 z-50 overflow-hidden"
		style="top: var(--app-header, 0px)"
		role="dialog"
		tabindex="-1"
		aria-labelledby={title ? 'bottomsheet-title' : undefined}
	>
		<!-- Blurred Backdrop (separate from content, like Modal) -->
		<button
			type="button"
			tabindex="-1"
			in:fade={{ duration: 200 }}
			out:fade={{ duration: 200 }}
			class="absolute inset-0 h-full w-full cursor-default bg-black/25 backdrop-blur-sm"
			aria-label="Fermer le panneau"
			onclick={handleBackdropClick}
		></button>

		<!-- full-height reference layer: the sheet fills it and drags against it -->
		<div
			class="pointer-events-none absolute inset-0"
			bind:clientHeight={sheetHeight}
			in:fly={{ y: '100%', duration: 320, easing: cubicOut }}
			out:fly={{ y: '100%', duration: 220, easing: cubicInOut }}
		>
			<div
				class="pointer-events-auto absolute inset-x-0 bottom-0"
				style="height: {sheetHeight}px; transform: translateY(calc(100% - {currentHeight}px)); transition: {sheetTransition}"
			>
				<Container
					class="glass flex h-full flex-col overflow-hidden rounded-t-2xl shadow-2xl {className}"
					reveal
				>
					<!-- Drag Handle (pointer only) -->
					{#if showDragHandle}
						<div
							class="flex cursor-grab justify-center pb-2 pt-3 touch-none active:cursor-grabbing"
							onpointerdown={handleDragStart}
							role="presentation"
						>
							<div class="h-1 w-10 rounded-full bg-base-content/20"></div>
						</div>
					{/if}

					{#if title}
						<header class="border-b border-base-200 px-6 pb-4">
							<h2 id="bottomsheet-title" class="text-lg font-semibold text-base-content">
								{title}
							</h2>
						</header>
					{/if}

					<div class="min-h-0 flex-1 overflow-y-auto px-6 py-4">
						{@render children()}
					</div>
				</Container>
			</div>
		</div>
	</div>
{/if}
