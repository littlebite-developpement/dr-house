<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { Snippet } from 'svelte';
	import Container from './Container.svelte';
	import { fade, fly } from 'svelte/transition';
	import { cubicInOut, cubicOut } from 'svelte/easing';
	import { pushState } from '$app/navigation';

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
		open?: boolean;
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
	/* height of the full-height reference layer the sheet is sized against */
	let sheetHeight = $state(0);
	let dragJustEnded = $state(false);

	/* racine de la feuille + zone scrollable : servent à distinguer un geste
	   sur le contenu d'un geste sur un espace libre de la feuille */
	let sheetEl = $state<HTMLDivElement>();
	let scrollEl = $state<HTMLDivElement>();
	let touchTracking = false;
	let touchEligible = false;
	let touchDirection: 'none' | 'down' | 'up' = 'none';
	let touchStartY = 0;

	/* distance (px) à parcourir avant de considérer un glissement.
	   En dessous, on laisse le clic natif et le défilement agir. */
	const DRAG_THRESHOLD = 10;

	/* historique pour le bouton retour système */
	let historyKey: string | null = null;
	let closingViaPopstate = $state(false);

	const currentHeight = $derived(sheetHeight + dragOffset);
	const sheetTransition = $derived(
		isDragging || sheetHeight === 0
			? 'none'
			: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
	);

	$effect(() => {
		if (open) {
			historyKey = crypto.randomUUID();
			pushState(window.location.pathname, { sheet: historyKey });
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
		/* le tactile est géré par les touch events : ils permettent d'annuler
		   le scroll natif quand on tire la feuille vers le bas */
		if (event.pointerType === 'touch') return;

		const target = event.target as HTMLElement;
		// Ne pas démarrer le glissement sur un élément interactif
		if (target.closest('button, a, input, select, textarea, [role="button"]')) {
			return;
		}
		isDragging = true;
		startY = event.clientY;
		target.setPointerCapture(event.pointerId);
		window.addEventListener('pointermove', handleDragMove, { passive: false });
		window.addEventListener('pointerup', handleDragEnd);
		window.addEventListener('pointercancel', handleDragEnd);
	}

	function handleDragMove(event: PointerEvent) {
		if (!isDragging) return;

		const delta = startY - event.clientY;
		/* Le panneau ne se déplace que vers le bas (doigt qui descend).
		   En dessous du seuil, on laisse le défilement/clic natif s'exécuter. */
		if (delta > -DRAG_THRESHOLD) return;

		event.preventDefault();
		/* the sheet starts at full height and can only be dragged down */
		dragOffset = Math.max(-sheetHeight, Math.min(0, delta));
	}

	function finishDrag() {
		isDragging = false;

		/* dragged past the midpoint → close, otherwise snap back to full height */
		if (currentHeight < sheetHeight / 1.20) {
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

	function handleDragEnd(event?: PointerEvent) {
		if (!isDragging) return;
		const target = event?.target as HTMLElement | null;
		if (target && event) {
			target.releasePointerCapture(event.pointerId);
		}
		window.removeEventListener('pointermove', handleDragMove);
		window.removeEventListener('pointerup', handleDragEnd);
		window.removeEventListener('pointercancel', handleDragEnd);
		finishDrag();
	}

	function isInteractiveTarget(target: HTMLElement) {
		return !!target.closest('button, a, input, select, textarea, [role="button"]');
	}

	function handleTouchStart(event: TouchEvent) {
		if (!open) return;
		const target = event.target as HTMLElement;
		const touch = event.touches[0];
		if (!target || !touch || isInteractiveTarget(target)) return;

		const inContent = scrollEl?.contains(target) ?? false;
		/* espace libre = le conteneur scrollable lui-même (padding, zones
		   vides entre les cartes). Quand le contenu est déjà scrollé, seuls
		   ces espaces peuvent démarrer la fermeture : le reste scrolle. */
		const freeSpace = inContent && target === scrollEl;
		touchEligible = !inContent || freeSpace || (scrollEl?.scrollTop ?? 0) === 0;

		touchTracking = true;
		touchDirection = 'none';
		touchStartY = touch.clientY;
	}

	function handleTouchMove(event: TouchEvent) {
		if (!touchTracking) return;
		const touch = event.touches[0];
		if (!touch) return;

		/* dy > 0 : le doigt descend (fermeture) ; dy < 0 : il monte (scroll) */
		const dy = touch.clientY - touchStartY;

		if (touchDirection === 'none') {
			/* dès les premiers pixels vers le bas sur une zone autorisée, on
			   bloque le scroll/rebond natif avant de verrouiller la direction */
			if (touchEligible && dy > 0) event.preventDefault();
			if (Math.abs(dy) < DRAG_THRESHOLD) return;
			touchDirection = dy > 0 ? 'down' : 'up';

			/* vers le haut ou zone non autorisée : on laisse le scroll natif */
			if (touchDirection === 'up' || !touchEligible) {
				touchTracking = false;
				return;
			}

			isDragging = true;
			dragOffset = 0;
		}

		if (touchDirection !== 'down') return;

		/* annule le scroll/overscroll natif : le doigt pilote la feuille */
		event.preventDefault();
		dragOffset = -Math.min(sheetHeight, Math.max(0, dy));
	}

	function handleTouchEnd() {
		const wasDragging = isDragging;
		touchTracking = false;
		touchDirection = 'none';
		if (!wasDragging) return;
		finishDrag();
	}

	/* touchmove doit être non-passif pour pouvoir bloquer le scroll natif */
	$effect(() => {
		const el = sheetEl;
		if (!el) return;

		const move = (event: TouchEvent) => handleTouchMove(event);
		el.addEventListener('touchmove', move, { passive: false });
		return () => el.removeEventListener('touchmove', move);
	});

	onDestroy(() => {
		window.removeEventListener('pointermove', handleDragMove);
		window.removeEventListener('pointerup', handleDragEnd);
		window.removeEventListener('pointercancel', handleDragEnd);
	});
</script>

<svelte:window onkeydown={handleKeydown} onpopstate={handlePopState} />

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
			class="absolute inset-0 h-full w-full cursor-default"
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
				bind:this={sheetEl}
				class="pointer-events-auto  absolute inset-x-0 bottom-0"
				style="touch-action: pan-y; height: {sheetHeight}px; transform: translateY(calc(100% - {currentHeight}px)); transition: {sheetTransition}"
				onpointerdown={handleDragStart}
				ontouchstart={handleTouchStart}
				ontouchend={handleTouchEnd}
				ontouchcancel={handleTouchEnd}
				role="presentation"
			>
				<Container
					class="flex h-full flex-col overflow-hidden rounded-t-2xl shadow-2xl bg-base-100/25 backdrop-blur-md {className}"
					reveal
				>
					{#if showDragHandle}
						<div class="flex shrink-0 justify-center pt-2 pb-1" aria-hidden="true">
							<span class="h-1.5 w-10 rounded-full bg-base-content/25"></span>
						</div>
					{/if}

					{#if title}
						<header class="border-b border-base-200 p-4">
							<div class="flex items-center justify-between">
								<h2 id="bottomsheet-title" class="text-lg font-semibold text-base-content">
									{title}
								</h2>
								<button
									class="btn btn-ghost btn-circle btn-sm"
									onclick={onClose}
									aria-label="Fermer"
								>
									<svg
										class="w-5 h-5"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M6 18L18 6M6 6l12 12"
										/>
									</svg>
								</button>
							</div>
						</header>
					{/if}

					<div
						bind:this={scrollEl}
						class="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-6 py-4"
					>
						{@render children()}
					</div>
				</Container>
			</div>
		</div>
	</div>
{/if}
