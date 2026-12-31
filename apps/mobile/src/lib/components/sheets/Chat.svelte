<script lang="ts">
	import { tick, untrack } from 'svelte';
<<<<<<< HEAD:apps/mobile/src/lib/components/sheets/Chat.svelte
	import { SendHorizontal } from 'lucide-svelte';
	import { chatStore } from '#lib/states/chat.svelte';
=======
	import { SendHorizontal } from '@lucide/svelte';
	import { chatStore } from '$lib/store/chat.svelte';
>>>>>>> 3b5e17d1aebd9451f81a8c7e0814b08f8c3db71b:mobile/src/lib/components/sheets/Chat.svelte

	const { slugId, inSheet = false } : { slugId: string; inSheet?: boolean } = $props()
	const currentDiscussion = $derived(chatStore.discussions.find((d) => d.id === slugId));
	const initiale = $derived(currentDiscussion?.sender.trim().charAt(0).toUpperCase() ?? '');
	const nombreMessages = $derived(currentDiscussion?.messages.length ?? 0);

	let newMessageText = $state('');
	let zone = $state<HTMLDivElement>();

	// Zone réellement visible (rétrécit quand le clavier s'ouvre) - seulement hors sheet.
	let hauteurVisible = $state<number | null>(null);
	let decalageHaut = $state(0);

	function descendre() {
		tick().then(() => zone?.scrollTo({ top: zone.scrollHeight }));
	}

	// Marque la discussion comme lue à l'ouverture.
	$effect(() => {
		const id = slugId;
		if (id) untrack(() => chatStore.markAsRead(id));
	});

	// Descend automatiquement sur le dernier message.
	$effect(() => {
		void nombreMessages;
		descendre();
	});

	// L'en-tête ne bouge jamais : le conteneur suit la zone visible de l'écran (seulement hors sheet).
	$effect(() => {
		if (inSheet) return;
		const vv = window.visualViewport;
		if (!vv) return;

		const maj = () => {
			hauteurVisible = vv.height;
			decalageHaut = vv.offsetTop;
			descendre();
		};

		maj();
		vv.addEventListener('resize', maj);
		vv.addEventListener('scroll', maj);

		return () => {
			vv.removeEventListener('resize', maj);
			vv.removeEventListener('scroll', maj);
		};
	});

	// Bloque le défilement de la page derrière la conversation (seulement hors sheet).
	$effect(() => {
		if (inSheet) return;
		const html = document.documentElement;
		const avant = html.style.overflow;
		html.style.overflow = 'hidden';

		return () => {
			html.style.overflow = avant;
		};
	});

	function heure(date: Date) {
		return new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' }).format(date);
	}

	function handleSend() {
		if (!newMessageText.trim() || !slugId) return;
		chatStore.sendMessage(slugId, newMessageText);
		newMessageText = '';
	}
</script>

{#if currentDiscussion !== undefined}
	{#if inSheet}
		<!-- Layout pour l'intérieur d'un SheetX : flex column, remplit l'espace dispo -->
		<div class="flex flex-col h-full max-w-md mx-auto">
			<!-- Messages (zone défilante) -->
			<div
				bind:this={zone}
				class="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
			>
				{#each currentDiscussion.messages as msg (msg.id)}
					{@const moi = msg.userId === chatStore.moiId}
					<div class="chat {moi ? 'chat-end' : 'chat-start'}">
						{#if !moi}
							<div class="chat-image avatar avatar-placeholder">
								<div class="size-8 rounded-full bg-base-content/30 text-base-100">
									<span class="text-xs">{initiale}</span>
								</div>
							</div>
						{/if}

						<div class="chat-bubble text-sm {moi ? 'chat-bubble-primary shadow-md' : 'shadow-sm'}">
							{msg.message}
						</div>

						<div class="chat-footer mt-1 text-xs opacity-50">{heure(msg.createdAt)}</div>
					</div>
				{/each}
			</div>

			<!-- Saisie -->
			<div class="border-t border-base-content/10 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
				<form
					class="flex items-center gap-2"
					onsubmit={(e) => {
						e.preventDefault();
						handleSend();
					}}
				>
					<input
						type="text"
						placeholder="Votre message..."
						class="input input-bordered flex-1 rounded-full"
						bind:value={newMessageText}
						autocomplete="off"
					/>
					<button
						type="submit"
						class="btn btn-primary btn-circle"
						aria-label="Envoyer"
						disabled={!newMessageText.trim()}
					>
						<SendHorizontal class="size-5" />
					</button>
				</form>
			</div>
		</div>
	{:else}
		<!-- Layout standalone (plein écran) : fixed + visualViewport -->
		<div
			class="fixed touch-none inset-x-0 top-0 mx-auto flex h-dvh max-w-md flex-col overflow-hidden"
			style:height={hauteurVisible !== null ? `${hauteurVisible}px` : undefined}
			style:top="{decalageHaut}px"
		>
			<!-- En-tête (fixe : ne bouge jamais) -->
			<header class="flex items-center gap-3 border-b border-base-content/10 px-3 pb-2 py-15">

				{#if currentDiscussion.avatar}
					<img
						src={currentDiscussion.avatar}
						alt={currentDiscussion.sender}
						class="size-10 rounded-full object-cover"
					/>
				{:else}
					<div
						class="flex size-10 items-center justify-center rounded-full bg-base-content/30 font-semibold text-base-100"
						aria-hidden="true"
					>
						{initiale}
					</div>
				{/if}

				<h1 class="truncate text-base font-bold text-base-content">{currentDiscussion.sender}</h1>
			</header>

			<!-- Messages (seule zone qui défile) -->
			<div
				bind:this={zone}
				class="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
			>
				{#each currentDiscussion.messages as msg (msg.id)}
					{@const moi = msg.userId === chatStore.moiId}
					<div class="chat {moi ? 'chat-end' : 'chat-start'}">
						{#if !moi}
							<div class="chat-image avatar avatar-placeholder">
								<div class="size-8 rounded-full bg-base-content/30 text-base-100">
									<span class="text-xs">{initiale}</span>
								</div>
							</div>
						{/if}

						<div class="chat-bubble text-sm {moi ? 'chat-bubble-primary shadow-md' : 'shadow-sm'}">
							{msg.message}
						</div>

						<div class="chat-footer mt-1 text-xs opacity-50">{heure(msg.createdAt)}</div>
					</div>
				{/each}
			</div>

			<!-- Saisie -->
			<div
				class="border-t border-base-content/10 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
			>
				<form
					class="flex items-center gap-2"
					onsubmit={(e) => {
						e.preventDefault();
						handleSend();
					}}
				>
					<input
						type="text"
						placeholder="Votre message..."
						class="input input-bordered flex-1 rounded-full"
						bind:value={newMessageText}
						autocomplete="off"
					/>
					<button
						type="submit"
						class="btn btn-primary btn-circle"
						aria-label="Envoyer"
						disabled={!newMessageText.trim()}
					>
						<SendHorizontal class="size-5" />
					</button>
				</form>
			</div>
		</div>
	{/if}
{:else}
	<div class="flex h-full flex-col items-center justify-center gap-2">
		<p class="text-base-content">Discussion introuvable.</p>
		<a href="/messages" class="btn btn-link btn-sm">Retour à la liste</a>
	</div>
{/if}

<style>
    * {
        touch-action: none;
    }
</style>
