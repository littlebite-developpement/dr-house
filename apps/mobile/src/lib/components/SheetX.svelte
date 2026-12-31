<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { Snippet } from 'svelte';
	import { cubicInOut, cubicOut } from 'svelte/easing';
<<<<<<< HEAD:apps/mobile/src/lib/components/SheetX.svelte
	import { ChevronLeft, LogOut } from 'lucide-svelte';
	import { pushState } from '$app/navigation';
	import { cn } from '#lib/utils/cn.ts';
=======
	import { ChevronLeft } from '@lucide/svelte';
>>>>>>> 3b5e17d1aebd9451f81a8c7e0814b08f8c3db71b:mobile/src/lib/components/SheetX.svelte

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

	const DRAG_THRESHOLD = 10;

	let historyKey: string | null = null;
	let closingViaPopstate = $state(false);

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
		const target = event.target as HTMLElement;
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
		if (delta < DRAG_THRESHOLD) return;

		event.preventDefault();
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

		if (dragOffset > pageWidth / 1.20) {
			onClose?.();
			dragOffset = 0;
			return;
		}

		dragOffset = 0;
		dragJustEnded = true;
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
	<div class="fixed inset-0 pt-8 z-50 overflow-hidden h-full w-full cursor-default" role="dialog" aria-modal="true" tabindex="-1">
		<div class="pointer-events-none absolute inset-0" bind:clientWidth={pageWidth}>
			<div class="pointer-events-auto absolute bg-base-100/25 backdrop-blur-sm inset-0 flex flex-col"
			 style="touch-action: pan-y"
			 role="presentation"
			>
				<header class="p-2 mt-8 flex items-center justify-between">
<<<<<<< HEAD:apps/mobile/src/lib/components/SheetX.svelte
					<button class="btn btn-primary btn-circle btn-sm" onclick={() => { onClose() }} aria-label="Retour">
						<ChevronLeft size={40} />
					</button>
					<button class="btn btn-square btn-circle bg-base-content/50 shadow-lg" onclick={() => { onClose() }} aria-label="Retour">
						<LogOut class="text-base-200" />
					</button>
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
				<div class="relative flex-1 overflow-auto touch-pan-y {className}">
					{@render children?.()}
				</div>
>>>>>>> 3b5e17d1aebd9451f81a8c7e0814b08f8c3db71b:mobile/src/lib/components/SheetX.svelte
			</div>
		</div>
	</div>
{/if}