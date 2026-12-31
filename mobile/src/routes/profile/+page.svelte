<script lang="ts">
	import Page from '$lib/components/Page.svelte';
	import SheetX from '$lib/components/SheetX.svelte';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import SquarePen from '@lucide/svelte/icons/square-pen';

	// À remplacer par les vraies données lors du branchement
	const utilisateur = {
		name: 'Amadou Diamanka',
		email: 'diamankamadou9@gmail.com',
		location: 'Bambey, Sénégal',
		image: '',
		bio: ''
	};

	const initiales = utilisateur.name
		.split(' ')
		.filter(Boolean)
		.slice(0, 2)
		.map((mot) => mot[0]?.toUpperCase())
		.join('');

	let showCompte = $state(false);
	let showInfoPerso = $state(false);

	function openCompte() {
		showCompte = true;
	}
	function closeCompte() {
		showCompte = false;
	}

	function openInfoPerso() {
		showInfoPerso = true;
	}
	function closeInfoPerso() {
		showInfoPerso = false;
	}

	const menu = [
		{ label: 'Compte', onClick: openCompte },
		{ label: 'Information personnelle', onClick: openInfoPerso },
		{ label: "Paramètre de l'application" },
		{ label: "Conditions d'utilisateur" }
	];
</script>

<Page title="Profil" maxWidth="md" padding="md" bottomNav={true}>
	<section class="flex min-h-full flex-col pt-2">
		<!-- Bouton modifier -->
		<div class="flex items-center justify-between">
			<h1 class="text-2xl font-bold">Profile</h1>
			<button type="button" class="btn btn-ghost btn-circle btn-sm" aria-label="Modifier le profil">
				<SquarePen class="size-6" />
			</button>
		</div>

		<!-- Identité -->
		<header class="mt-2 flex flex-col items-center text-center">
			{#if utilisateur.image}
				<img
					src={utilisateur.image}
					alt={`Photo de ${utilisateur.name}`}
					class="size-40 rounded-full object-cover shadow-md ring-2 ring-base-100"
				/>
			{:else}
				<div
					class="flex size-40 items-center justify-center rounded-full bg-primary text-5xl font-bold text-primary-content shadow-md"
					aria-hidden="true"
				>
					{initiales}
				</div>
			{/if}

			<h1 class="mt-5 text-3xl font-bold text-base-content">{utilisateur.name}</h1>
			<p class="mt-1 text-base text-base-content/70">{utilisateur.email}</p>
			<p class="mt-1 text-base text-base-content/70">{utilisateur.location}</p>
		</header>

		<!-- Bio -->
		<div
			class="mt-8 flex min-h-28 items-center justify-center rounded-3xl bg-base-content/30 px-6 py-5 text-center text-lg text-base-100"
		>
			{utilisateur.bio?.trim() ? utilisateur.bio : 'Bios'}
		</div>

		<!-- Menu -->
		<nav class="mt-8 flex flex-col gap-4" aria-label="Paramètres du profil">
			{#each menu as item (item.label)}
				<button
					type="button"
					class="flex h-16 w-full items-center justify-between rounded-3xl bg-base-content/30 px-6 text-left text-lg text-base-100 transition active:scale-[0.98] cursor-pointer"
					onclick={item.onClick}
				>
					<span>{item.label}</span>
					<ChevronRight class="size-5 opacity-80" />
				</button>
			{/each}
		</nav>

		<!-- Sheet Compte -->
		<SheetX open={showCompte} onClose={closeCompte}>
		    {#snippet header()}
						<h2 class="font-semibold text-xl">Compte</h2>
			{/snippet}
			<div class="space-y-4">
				<p class="text-base-content/80">Gérez vos informations de compte.</p>
				<div class="grid grid-cols-2 gap-3">
					<button class="btn btn-outline btn-sm">Modifier le mot de passe</button>
					<button class="btn btn-outline btn-sm">Sécurité</button>
					<button class="btn btn-outline btn-sm">Connexion</button>
					<button class="btn btn-outline btn-sm">Déconnexion</button>
				</div>
				<div class="pt-4 border-t border-base-200">
					<button class="btn btn-primary w-full" onclick={closeCompte}>Fermer</button>
				</div>
			</div>
		</SheetX>

		<!-- Sheet Information personnelle -->
		<SheetX open={showInfoPerso} onClose={closeInfoPerso}>
            {#snippet header()}
                <h2 class="font-semibold text-xl">Infos Personnelles</h2>
		    {/snippet}
			<div class="space-y-4">
				<p class="text-base-content/80">Modifiez vos informations personnelles.</p>
				<div class="space-y-3">
					<div class="flex items-center justify-between">
						<span class="text-sm text-base-content/60">Nom complet</span>
						<input type="text" value={utilisateur.name} class="w-1/3 text-sm border rounded p-1" readonly />
					</div>
					<div class="flex items-center justify-between">
						<span class="text-sm text-base-content/60">Email</span>
						<input type="email" value={utilisateur.email} class="w-1/3 text-sm border rounded p-1" readonly />
					</div>
					<div class="flex items-center justify-between">
						<span class="text-sm text-base-content/60">Localisation</span>
						<input type="text" value={utilisateur.location} class="w-1/3 text-sm border rounded p-1" readonly />
					</div>
				</div>
				<div class="pt-4 border-t border-base-200">
					<button class="btn btn-primary w-full" onclick={closeInfoPerso}>Fermer</button>
				</div>
			</div>
		</SheetX>
	</section>
</Page>
