<script lang="ts">
	import Page from '#lib/components/Page.svelte';
	import SheetX from '#lib/components/SheetX.svelte';
	import Row from '#lib/components/Row.svelte';
	import AcountSheet from '#lib/components/sheets/profile/AcountSheet.svelte'
	import PersonalSheet from '#lib/components/sheets/profile/PersonalSheet.svelte'
	import AppSettings from '#lib/components/sheets/profile/AppSettings.svelte'
	import AppUsage from '#lib/components/sheets/profile/AppUsage.svelte'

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

	let sideXFlag = $state(false);
	let sideRoute = $state('');

	function openSheet(label: string) {
		sideRoute = label;
		sideXFlag = true;
	}
	function closeSheet() {
		sideRoute = '';
		sideXFlag = false;
	}

	const menu = [
		{ label: 'compte', title: 'Compte', onClick: openSheet, component:  AcountSheet },
		{ label: 'infos', title: 'Information personnelle', onClick: openSheet, component: PersonalSheet },
		{ label: 'setting', title: "Paramètre de l'application", onClick: openSheet, component: AppSettings },
		{ label: 'usage', title: "Conditions d'utilisateur", onClick: openSheet, component: AppUsage }
	];
</script>

<Page title="Profil" maxWidth="md" padding="md" bottomNav={true}>
	<section class="flex min-h-full flex-col pt-2 gap-8">

		<!-- Identité -->
		<header class="mt-2 flex flex-col gap-4 items-center text-center">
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
			<!-- User data -->
		<div>
			<h1 class="text-3xl font-bold text-base-content">{utilisateur.name}</h1>
			<p class="text-base text-base-content/70">{utilisateur.email}</p>
			<p class="text-base text-base-content/70">{utilisateur.location}</p>
		</div>
		<!-- Bio
		<div
		contenteditable="true"
			class="flex min-h-28  w-full items-start justify-start rounded-xl bg-base-200 border border-base-300 p-2 text-md"
		>
			{utilisateur.bio?.trim() ? utilisateur.bio : 'Bios'}
		</div>
		-->
		</header>


		<!-- Menu -->
		<nav class="flex flex-col gap-4" aria-label="Paramètres du profil">
			{#each menu as item (item.label)}
				<Row onclick={() => item.onClick(item.label)!} >
				    <span>{item.title}</span>
				</Row>
			{/each}
		</nav>

		<!-- Sheet Compte -->
		<SheetX open={sideXFlag} onClose={closeSheet}>
            {#snippet header()}
                <h2 class="font-semibold text-xl">{sideRoute}</h2>
            {/snippet}
		    {#each menu as item (item.label) }
				{#if item.label === sideRoute}
					<item.component close={closeSheet} />
				{/if}
			{/each}
		</SheetX>
	</section>
</Page>
