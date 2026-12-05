<script lang="ts">
	import MessageCircle from 'lucide-svelte/icons/message-circle';
	import Discussion from '$lib/components/Discussion.svelte';
	import Page from '$lib/components/Page.svelte'
</script>

<Page >
	<div class="mx-auto touch-none grid size-16 place-items-center rounded-full bg-primary/20 text-primary">
		<MessageCircle size={28} strokeWidth={1.75} />
	</div>

	<h1 class="mt-4 text-2xl font-bold tracking-tight">Messages</h1>
	<Discussion />
</Page>
