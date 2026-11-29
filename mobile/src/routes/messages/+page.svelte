<script lang="ts">
	import MessageCircle from 'lucide-svelte/icons/message-circle';
	import Page from '$lib/components/Page.svelte';
</script>

<Page title="Messages" maxWidth="md" padding="md" bottomNav={true}>
	<div class="py-12 text-center">
		<div class="mx-auto grid size-16 place-items-center rounded-full bg-primary/20 text-primary">
			<MessageCircle size={28} strokeWidth={1.75} />
		</div>

		<h1 class="mt-5 text-2xl font-bold tracking-tight">Messages</h1>
		<p class="mt-1 text-sm text-base-content/60">
			Vos échanges avec l'équipe soignante apparaîtront ici.
		</p>
	</div>
</Page>
