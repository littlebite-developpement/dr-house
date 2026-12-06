<script lang="ts">
    import ActivityChart from "../ActivityChart.svelte";
    let { close }: { close: () => void } = $props();

</script>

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
		<button class="btn btn-primary w-full" onclick={close}>Fermer</button>
	</div>
</div>
