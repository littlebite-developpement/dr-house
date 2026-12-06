<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { Snippet } from 'svelte';
	import { fade, fly } from 'svelte/transition';
	import { cubicInOut, cubicOut } from 'svelte/easing';
	import { ChevronLeft } from 'lucide-svelte';

	let {
		open = false,
		children,
		onClose,
		class: className = '',
		closeOnBackdrop = true,
		closeOnEscape = true,
		zIndex = 50,
		showDragHandle = true,
		header,
	}: {
		open: boolean;
		children?: Snippet;
		onClose: () => void;
		header?: Snippet;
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
	let dragJustEnded = $state(false);

	/* distance (px) à parcourir avant de considérer un glissement.
	   En dessous, on laisse le clic natif et le défilement agir. */
	const DRAG_THRESHOLD = 10;

	/* historique pour le bouton retour système */
	let historyKey: string | null = null;
	let closingViaPopstate = $state(false);

	const pageTransition = $derived(
		isDragging || pageWidth === 0
			? 'none'
			: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
	);

	$effect(() => {
		if (open) {
			historyKey = crypto.randomUUID();
			history.pushState({ sheet: historyKey }, '');
			closingViaPopstate = false;
		} else if (historyKey && !closingViaPopstate) {
			history.back();
			historyKey = null;
		}
	});

	function handlePopState(event: PopStateEvent) {
		if (open && event.state?.sheet === historyKey) {
			closingViaPopstate = true;
			onClose?.();
		}
	}

	function handleBackdropClick() {
		if (dragJustEnded) {
			dragJustEnded = false;
			return;
		}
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
		const target = event.target as HTMLElement;
		// Ne pas démarrer le glissement sur un élément interactif
		if (target.closest('button, a, input, select, textarea, [role="button"]')) {
			return;
		}
		isDragging = true;
		startX = event.clientX;
		target.setPointerCapture(event.pointerId);
		window.addEventListener('pointermove', handleDragMove, { passive: false });
		window.addEventListener('pointerup', handleDragEnd);
		window.addEventListener('pointercancel', handleDragEnd);
	}

	function handleDragMove(event: PointerEvent) {
		if (!isDragging) return;

		const delta = event.clientX - startX;
		// On ne glisse que vers la droite (fermeture). En dessous du seuil,
		// on laisse le défilement/clic natif s'exécuter.
		if (delta < DRAG_THRESHOLD) return;

		event.preventDefault();
		// Drag right (positive) to close, max at pageWidth
		dragOffset = Math.max(0, Math.min(pageWidth, delta));
	}

	function handleDragEnd(event?: PointerEvent) {
		if (!isDragging) return;
		isDragging = false;
		const target = event?.target as HTMLElement | null;
		if (target && event) {
			target.releasePointerCapture(event.pointerId);
		}
		window.removeEventListener('pointermove', handleDragMove);
		window.removeEventListener('pointerup', handleDragEnd);
		window.removeEventListener('pointercancel', handleDragEnd);

		// Dragged past ~75% of the width → close; otherwise snap back
		if (dragOffset > pageWidth / 1.33) {
			onClose?.();
			dragOffset = 0;
			return;
		}

		dragOffset = 0;
		dragJustEnded = true;
		/* le clic du backdrop qui suit immédiatement un relâchement ne doit pas fermer */
		setTimeout(() => {
			dragJustEnded = false;
		}, 300);
	}

	onDestroy(() => {
		window.removeEventListener('pointermove', handleDragMove);
		window.removeEventListener('pointerup', handleDragEnd);
		window.removeEventListener('pointercancel', handleDragEnd);
	});
</script>

<svelte:window onkeydown={handleKeydown} onpopstate={handlePopState} />

{#if open}
	<div
		class="fixed touch-none inset-0 pt-8 z-50 overflow-hidden h-full w-full cursor-default"
		in:fade={{ duration: 200 }}
		out:fade={{ duration: 200 }}
		style:z-index={zIndex}
		role="dialog"
		aria-modal="true"
		tabindex="-1"
	>
		<!-- Reference layer for width measurement (no transition) -->
		<div class="pointer-events-none absolute inset-0" bind:clientWidth={pageWidth}>
			<!-- Content layer: draggable from anywhere except interactive elements -->
			<div
				class="pointer-events-auto absolute bg-base-100/25 backdrop-blur-sm inset-0 flex flex-col"
				style="touch-action: pan-y; transform: translateX({dragOffset}px); transition: {pageTransition}"
				in:fly={{ x: pageWidth || -300, duration: 320, easing: cubicOut }}
				out:fly={{ x: pageWidth || -300, duration: 220, easing: cubicInOut }}
				onpointerdown={handleDragStart}
				role="presentation"
			>
				<header class="p-2 mt-8 flex items-center justify-between">
<<<<<<< HEAD
								<button
									class="btn btn-primary btn-circle btn-sm"
									onclick={() => { onClose() }}
									aria-label="Retour"
								>
									<ChevronLeft size={40} />
								</button>
								{#if header }
									<div>
										{@render header()}
									</div>
								{/if}
								</header>
=======
							<button
								class="btn btn-primary btn-circle btn-sm"
								onclick={() => { onClose() }}
								aria-label="Retour"
							>
								<ChevronLeft size={40} />
							</button>
						    {#if header }
								<div>
						            {@render header()}
						        </div>
							{/if}
						</header>
>>>>>>> 828b20e743590bc1d5398f7738b55480602193f3
				<div class="relative flex-1 overflow-auto touch-pan-y {className}">
					{@render children?.()}
				</div>
			</div>
		</div>
	</div>
{/if}