<script lang="ts">
	import RoutineBanner from '$lib/components/RoutineBanner.svelte';
	import Medicale from '$lib/components/Medicale.svelte';
	import Page from '$lib/components/Page.svelte';
</script>

<Page title="Médical" maxWidth="md" padding="md" bottomNav={true} fullHeight={true} class="pt-3">
	<RoutineBanner />

	<div class="my-4 h-px w-full bg-base-content/10"></div>

	<Medicale />
</Page>