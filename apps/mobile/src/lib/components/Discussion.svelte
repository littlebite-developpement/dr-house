<script lang="ts">
<<<<<<< HEAD:apps/mobile/src/lib/components/Discussion.svelte
	import { Plus, Bot, Stethoscope } from 'lucide-svelte';
	import { chatStore } from '#lib/states/chat.svelte.ts';
	import Chat from '#lib/components/sheets/Chat.svelte'
	import SheetX from '#lib/components/SheetX.svelte';
=======
	import { Plus, Bot, Stethoscope } from '@lucide/svelte';
	import { chatStore } from '$lib/store/chat.svelte';
	import Chat from '$lib/components/sheets/Chat.svelte'
	import SheetX from '$lib/components/SheetX.svelte';
>>>>>>> 3b5e17d1aebd9451f81a8c7e0814b08f8c3db71b:mobile/src/lib/components/Discussion.svelte

	/** Route de la page de conversation : /messages/{id} */
	let slugId = $state<string>('');
	let chatFlag = $state(false);

	let filtre = $state<'toutes' | 'nonlues'>('toutes');

	const affichees = $derived(
		filtre === 'nonlues' ? chatStore.triees.filter((d) => d.unreadCount > 0) : chatStore.triees
	);

	const currentDiscussion = $derived(chatStore.discussions.find((d) => d.id === slugId));
	const chatTitle = $derived(currentDiscussion?.sender ?? '');

	function horodatage(date: Date) {
		const memeJour = date.toDateString() === new Date().toDateString();
		return memeJour
			? new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' }).format(date)
			: new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: '2-digit' }).format(date);
	}

	const openChat = (id: string) => {
	    console.log(id);
		chatFlag = true;
		slugId = id;
	}
	const closeChat = () => { chatFlag = false };
</script>

<div class="mx-auto flex min-h-full w-full max-w-md flex-col px-0 pb-28 pt-3">
	<!-- <h1 class="mb-3 text-xl font-bold text-base-content">Discussions</h1> -->

	<!-- Filtres -->
	<div class="mb-2 flex gap-2">
		<button
			type="button"
			class="btn btn-sm rounded-full {filtre === 'toutes' ? 'btn-primary' : 'btn-ghost bg-base-200'}"
			onclick={() => (filtre = 'toutes')}
		>
			Toutes
		</button>
		<button
			type="button"
			class="btn btn-sm rounded-full {filtre === 'nonlues' ? 'btn-primary' : 'btn-ghost bg-base-200'}"
			onclick={() => (filtre = 'nonlues')}
		>
			Non lues
			{#if chatStore.nonLusTotal > 0}
				<span class="badge badge-sm {filtre === 'nonlues' ? '' : 'badge-primary'}">
					{chatStore.nonLusTotal}
				</span>
			{/if}
		</button>
	</div>

	<!-- Liste -->
	{#if affichees.length === 0}
		<div class="flex flex-1 flex-col items-center justify-center py-24 text-center">
			<p class="text-sm text-base-content/50">Aucune discussion trouvée.</p>
		</div>
	{:else}
		<ul class="divide-y divide-base-content/10">
			{#each affichees as d (d.id)}
				{@const dernier = d.messages.at(-1)}
				<li>
					<button
						type="button"
						onclick={() => openChat(`${d.id}`)}
						class="flex w-full items-center gap-3 px-1 py-3 text-left transition active:bg-base-content/5"
					>
						{#if d.avatar}
							<img
								src={d.avatar}
								alt={d.sender}
								class="size-12 shrink-0 rounded-full object-cover"
							/>
						{:else}
							<div
								class="flex size-12 shrink-0 items-center justify-center rounded-full bg-base-content/30 text-base font-semibold text-base-100"
								aria-hidden="true"
							>
								{d.sender.trim().charAt(0).toUpperCase()}
							</div>
						{/if}

						<div class="min-w-0 flex-1">
							<div class="flex items-center justify-between gap-2">
								<p class="truncate text-sm font-semibold text-base-content">{d.sender}</p>
								{#if dernier}
									<span class="shrink-0 text-xs text-base-content/50">
										{horodatage(dernier.createdAt)}
									</span>
								{/if}
							</div>

							<div class="mt-0.5 flex items-center justify-between gap-2">
								<p
									class="truncate text-sm {d.unreadCount > 0
										? 'font-semibold text-base-content'
										: 'text-base-content/60'}"
								>
									{dernier?.message ?? 'Aucun message'}
								</p>
								{#if d.unreadCount > 0}
									<span class="badge badge-primary badge-sm shrink-0 font-bold">
										{d.unreadCount}
									</span>
								{/if}
							</div>
						</div>
					</button>
				</li>
			{/each}
		</ul>
	{/if}
</div>

<!-- Boutons flottants (actions à brancher plus tard) -->
<div class="fixed bottom-28 right-5 z-40 flex flex-col items-center gap-3">
	<button
		type="button"
		class="flex size-11 items-center justify-center rounded-full bg-base-100 text-warning shadow-md transition active:scale-95"
		aria-label="Assistant IA"
	>
		<Bot class="size-5" />
	</button>

	<button
		type="button"
		class="flex size-11 items-center justify-center rounded-full bg-base-100 text-primary shadow-md transition active:scale-95"
		aria-label="Médecin"
	>
		<Stethoscope class="size-5" />
	</button>

	<button type="button" class="btn btn-primary btn-circle size-14 shadow-lg" aria-label="Nouvelle discussion">
		<Plus class="size-7" />
	</button>
</div>
<SheetX open={chatFlag} onClose={closeChat}>
    {#snippet header()}
        <div class="flex items-center justify-items-end gap-3">
            <span class="text-lg font-semibold">{currentDiscussion?.sender}</span>
            {#if currentDiscussion?.avatar}
                <img
                    src={currentDiscussion.avatar}
                    alt={currentDiscussion.sender}
                    class="size-10 shrink-0 rounded-full object-cover"
                />
            {:else}
                <div
                    class="flex size-10 shrink-0 items-center justify-center rounded-full bg-base-content/30 text-base font-semibold text-base-100"
                    aria-hidden="true"
                >
                    {currentDiscussion?.sender?.trim().charAt(0).toUpperCase()}
                </div>
            {/if}
        </div>
    {/snippet}
    <Chat slugId={slugId} inSheet={true} />
</SheetX>
